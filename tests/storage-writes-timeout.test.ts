import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

function requestFixture() {
  let saved: unknown;
  const transactions: ReturnType<typeof transaction>[] = [];
  function transaction() {
    const read = { result: saved, onsuccess: () => {} };
    let next = saved;
    const tx = {
      abort: vi.fn(),
      objectStore: () => ({ get: () => read, put: (value: unknown) => { next = value; } }),
      oncomplete: () => {},
      onabort: () => {},
    };
    return { tx, read, complete() { saved = next; tx.oncomplete(); } };
  }
  const db = { close: vi.fn(), onversionchange: () => {}, transaction: vi.fn(() => {
    const fixture = transaction();
    transactions.push(fixture);
    return fixture.tx;
  }) };
  const makeRequest = () => ({ onsuccess: () => {}, onerror: () => {}, onblocked: () => {},
    onupgradeneeded: () => {}, result: db });
  const open = vi.fn(makeRequest);
  vi.stubGlobal('indexedDB', { open });
  return { open, db, transactions, request: (index = 0) => open.mock.results[index].value };
}

const empty = { getItem: () => null, setItem: vi.fn() };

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

  it.each([false, true])('ei kirjoita vastaamattoman avauksen jälkeen, lukko: %s', async locked => {
    const { db, request } = requestFixture();
    const { writeStored } = await import('../shared/storage-writes');
    const apply = vi.fn();
    const failure = expect(writeStored('avain', empty, apply, locked ? immediateLock() : undefined)).rejects.toThrow('ei vastannut');

    await vi.advanceTimersByTimeAsync(2_000);
    await failure;
    request().onsuccess();
    expect(db.close).toHaveBeenCalledOnce();
    expect(db.transaction).not.toHaveBeenCalled();
    expect(apply).not.toHaveBeenCalled();
  });

  it.each(['onblocked', 'onerror'] as const)('pysäyttää kirjoituksen avauksen %s-tapahtumasta ja yrittää seuraavalla kerralla uudelleen', async event => {
    const { db, open, request, transactions } = requestFixture();
    const { writeStored } = await import('../shared/storage-writes');
    const apply = vi.fn();
    const first = expect(writeStored('avain', empty, apply, immediateLock())).rejects.toThrow('ei voitu avata');
    request()[event]();
    await first;
    expect(apply).not.toHaveBeenCalled();

    const second = writeStored('avain', empty, apply, immediateLock());
    request(1).onsuccess();
    await vi.advanceTimersByTimeAsync(0);
    transactions[0].read.onsuccess();
    transactions[0].complete();
    await vi.advanceTimersByTimeAsync(0);
    transactions[1].read.onsuccess();
    transactions[1].complete();
    await second;
    expect(apply).toHaveBeenCalledOnce();
    db.onversionchange();
    expect(db.close).toHaveBeenCalledOnce();

    const third = expect(writeStored('avain', empty, apply, immediateLock())).rejects.toThrow('ei voitu avata');
    request(2).onerror();
    await third;
    expect(open).toHaveBeenCalledTimes(3);
  });

  it.each([false, true])('keskeyttää vahvistustransaktion, valmistelu ehti käynnistyä: %s', async prepared => {
    const { request, transactions } = requestFixture();
    const { tagged, writeStored } = await import('../shared/storage-writes');
    const storage = { getItem: () => null, setItem: vi.fn() };
    const prepare = vi.fn((_raw, revision, id) => JSON.stringify(tagged({ version: 1 }, revision, id)));
    const failure = expect(writeStored('avain', storage, prepare, immediateLock())).rejects.toThrow('ei voitu vahvistaa');
    request().onsuccess();
    await vi.advanceTimersByTimeAsync(0);
    if (prepared) transactions[0].read.onsuccess();

    await vi.advanceTimersByTimeAsync(2_000);
    await failure;
    expect(transactions[0].tx.abort).toHaveBeenCalledOnce();
    transactions[0].read.onsuccess();
    transactions[0].tx.oncomplete();
    expect(prepare).toHaveBeenCalledTimes(Number(prepared));
    expect(storage.setItem).not.toHaveBeenCalled();
    expect(transactions).toHaveLength(1);
  });

  it('ei valmistele muutosta, kun vahvistustransaktio keskeytetään ennen lukua', async () => {
    const { request, transactions } = requestFixture();
    const { writeStored } = await import('../shared/storage-writes');
    const apply = vi.fn();
    const failure = expect(writeStored('avain', empty, apply, immediateLock())).rejects.toThrow('ei voitu vahvistaa');
    request().onsuccess();
    await vi.advanceTimersByTimeAsync(0);
    transactions[0].tx.onabort();
    transactions[0].read.onsuccess();
    await failure;
    expect(apply).not.toHaveBeenCalled();
    expect(transactions).toHaveLength(1);
  });

  it('peruu jumittuneen Web Locks -vuoron eikä myöhäistä callbackia ajeta', async () => {
    const { open } = requestFixture();
    const { writeStored } = await import('../shared/storage-writes');
    const apply = vi.fn();
    const lockRequest = vi.fn<(key: string, options: LockOptions, callback: () => Promise<void>) => Promise<void>>(() => new Promise(() => {}));
    const locks = { request: lockRequest } as unknown as LockManager;
    const failure = expect(writeStored('avain', empty, apply, locks)).rejects.toThrow('kirjoitusvuoroa');

    await vi.advanceTimersByTimeAsync(5_000);
    await failure;
    const [, options, lateCallback] = lockRequest.mock.calls[0];
    expect(options.signal?.aborted).toBe(true);
    await lateCallback();
    expect(apply).not.toHaveBeenCalled();
    expect(open).not.toHaveBeenCalled();
  });
});
