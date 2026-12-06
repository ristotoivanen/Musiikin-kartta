import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

function requestFixture() {
  const request = { onsuccess: () => {}, onerror: () => {}, onblocked: () => {}, onupgradeneeded: () => {} };
  const transaction = {
    abort: vi.fn(),
    objectStore: () => ({ get: () => read, put: vi.fn() }),
    oncomplete: () => {},
    onabort: () => {},
  };
  const read = { result: undefined, onsuccess: () => {} };
  const db = { close: vi.fn(), onversionchange: () => {}, transaction: vi.fn(() => transaction) };
  const open = vi.fn(() => ({ ...request, result: db }));
  vi.stubGlobal('indexedDB', { open });
  return { open, db, read, transaction, opened: () => open.mock.results[0].value };
}

function immediateLock() {
  return { request: async (_key: string, _options: LockOptions, callback: () => Promise<void>) => callback() } as LockManager;
}

describe('UUSI-01: pysähtynyt kirjoitus', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('ohittaa vastaamattoman avauksen vain lukon alla ja sulkee myöhäisen yhteyden', async () => {
    const { db, opened } = requestFixture();
    const { writeStored } = await import('../shared/storage-writes');
    const apply = vi.fn();
    const pending = writeStored('avain', () => null, apply, immediateLock());

    await vi.advanceTimersByTimeAsync(2_000);
    await pending;
    expect(apply).toHaveBeenCalledExactlyOnceWith(null, 1);
    opened().onsuccess();
    expect(db.close).toHaveBeenCalledOnce();
    expect(db.transaction).not.toHaveBeenCalled();
  });

  it('ei kirjoita lukitsematta, jos IDB ei vastaa ja Web Locks puuttuu', async () => {
    const { db, opened } = requestFixture();
    const { writeStored } = await import('../shared/storage-writes');
    const apply = vi.fn();
    const failure = expect(writeStored('avain', () => null, apply)).rejects.toThrow('ei vastannut');

    await vi.advanceTimersByTimeAsync(2_000);
    await failure;
    opened().onsuccess();
    expect(db.close).toHaveBeenCalledOnce();
    expect(apply).not.toHaveBeenCalled();
  });

  it.each(['onblocked', 'onerror'] as const)('käyttää varapolkua avauksen %s-tapahtumasta ja yrittää seuraavalla kerralla uudelleen', async event => {
    const { db, open, opened, read, transaction } = requestFixture();
    const { writeStored } = await import('../shared/storage-writes');
    const apply = vi.fn();
    const first = writeStored('avain', () => null, apply, immediateLock());
    opened()[event]();
    await first;
    expect(apply).toHaveBeenCalledOnce();

    const second = writeStored('avain', () => null, apply, immediateLock());
    open.mock.results[1].value.onsuccess();
    await vi.advanceTimersByTimeAsync(0);
    read.onsuccess();
    transaction.oncomplete();
    await second;
    db.onversionchange();
    expect(db.close).toHaveBeenCalledOnce();

    const third = writeStored('avain', () => null, apply, immediateLock());
    open.mock.results[2].value.onerror();
    await third;
    expect(open).toHaveBeenCalledTimes(3);
  });

  it.each([false, true])('keskeyttää vastaamattoman transaktion, apply ehti käynnistyä: %s', async wrote => {
    const { opened, transaction, read } = requestFixture();
    const { writeStored } = await import('../shared/storage-writes');
    let disk: string | null = null;
    const apply = vi.fn(() => { disk = '{"version":1}'; return disk; });
    const failure = expect(writeStored('avain', () => disk, apply, immediateLock())).rejects.toThrow('ei voitu vahvistaa');
    opened().onsuccess();
    await vi.advanceTimersByTimeAsync(0);
    if (wrote) read.onsuccess();

    await vi.advanceTimersByTimeAsync(2_000);
    await failure;
    expect(transaction.abort).toHaveBeenCalledOnce();
    disk = null; // Toinen välilehti nollaa kirjoituksen aikakatkaisun jälkeen.
    read.onsuccess();
    transaction.oncomplete();
    expect(apply).toHaveBeenCalledTimes(Number(wrote));
    expect(disk).toBeNull();
  });

  it('peruu jumittuneen Web Locks -vuoron eikä myöhäistä callbackia ajeta', async () => {
    const { open } = requestFixture();
    const { writeStored } = await import('../shared/storage-writes');
    const apply = vi.fn();
    const lockRequest = vi.fn<(key: string, options: LockOptions, callback: () => Promise<void>) => Promise<void>>(() => new Promise(() => {}));
    const locks = { request: lockRequest } as unknown as LockManager;
    const failure = expect(writeStored('avain', () => null, apply, locks)).rejects.toThrow('kirjoitusvuoroa');

    await vi.advanceTimersByTimeAsync(5_000);
    await failure;
    const [, options, lateCallback] = lockRequest.mock.calls[0];
    expect(options.signal?.aborted).toBe(true);
    await lateCallback();
    expect(apply).not.toHaveBeenCalled();
    expect(open).not.toHaveBeenCalled();
  });
});
