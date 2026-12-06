import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { test, expect, type Page } from '@playwright/test';
import type { writeStored } from '../../shared/storage-writes';

const source = ts.transpileModule(readFileSync('shared/storage-writes.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
}).outputText;
const key = 'audit:storage-writes';
const dbName = 'musiikin-kartta:tallennusjarjestys';
type AuditWindow = typeof window & { writeStored: typeof writeStored };

async function open(page: Page) {
  await page.goto('/book/index.html');
  await page.evaluate(async script => {
    const url = URL.createObjectURL(new Blob([script], { type: 'text/javascript' }));
    try { Object.assign(window, await import(url)); } finally { URL.revokeObjectURL(url); }
  }, source);
}

async function append(page: Page, entry: string, options: { stale?: string; failAfterWrite?: boolean } = {}) {
  return page.evaluate(async ({ key, entry, stale, failAfterWrite }) => {
    let calls = 0;
    let error = '';
    try {
      await (window as AuditWindow).writeStored(key, () => stale ?? localStorage.getItem(key), (raw, revision) => {
        calls++;
        const prior = JSON.parse(raw ?? '{"entries":[]}');
        const next = JSON.stringify({ entries: [...prior.entries, entry], writeRevision: revision });
        localStorage.setItem(key, next);
        if (failAfterWrite) throw new Error('Kirjoituksen jälkeinen koepoikkeus');
        return next;
      }, navigator.locks);
    } catch (problem) { error = String(problem); }
    return { calls, error, entries: JSON.parse(localStorage.getItem(key) ?? '{"entries":[]}').entries as string[] };
  }, { key, entry, ...options });
}

async function block(page: Page, api: 'locks' | 'indexedDB') {
  await page.addInitScript(api => Object.defineProperty(api === 'locks' ? navigator : window, api, { value: undefined }), api);
}

test('L43-AUD-02: ensimmäisen kirjoituksen tuntematon leima ja tunnistettava leimaamaton edeltäjä', async ({ context, page }) => {
  const other = await context.newPage();
  await Promise.all([open(page), open(other)]);
  const legacy = '{"entries":["vanha"]}';
  await page.evaluate(({ key, legacy }) => localStorage.setItem(key, legacy), { key, legacy });
  await append(page, 'ensimmäinen');
  // Selaimen oma IDB on käytössä. Viivästetään vain yhden LocalStorage-luvun näkyvyyttä.
  const second = await append(other, 'seuraava', { stale: legacy });
  expect(second.entries).toEqual(['vanha', 'ensimmäinen', 'seuraava']);
});

test('L43-AUD-03/06: leimaamaton muutos, LocalStoragen tyhjennys ja IDB:n poisto', async ({ context, page }) => {
  const other = await context.newPage();
  await Promise.all([open(page), open(other)]);
  await append(page, 'historia');
  await other.evaluate(key => localStorage.setItem(key, '{"entries":["H"]}'), key);
  expect((await append(other, 'uusi')).entries).toEqual(['H', 'uusi']);
  await other.evaluate(() => localStorage.clear());
  expect((await append(other, 'tyhjennyksen jälkeen')).entries).toEqual(['tyhjennyksen jälkeen']);
  await other.evaluate(name => new Promise<void>((resolve, reject) => {
    const request = indexedDB.deleteDatabase(name);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  }), dbName);
  expect((await append(other, 'IDB:n poiston jälkeen')).entries).toEqual(['tyhjennyksen jälkeen', 'IDB:n poiston jälkeen']);
});

test('L43-AUD-06: tuore kuittaus ei syrjäytä eri tallennusversiota', async ({ context, page }) => {
  const other = await context.newPage();
  await Promise.all([open(page), open(other)]);
  await append(page, 'eka');
  await append(page, 'toka');
  const future = '{"version":99,"writeRevision":1,"entries":["tuntematon"]}';
  await other.evaluate(({ key, future }) => localStorage.setItem(key, future), { key, future });
  const seen = await other.evaluate(async key => {
    let input: string | null = null;
    await (window as AuditWindow).writeStored(key, () => localStorage.getItem(key), raw => { input = raw; return undefined; }, navigator.locks);
    return input;
  }, key);
  expect(seen).toBe(future);
});

test('L43-AUD-04: apply-poikkeus välittyy ja jo tehtyä kirjoitusta ei toisteta', async ({ page }) => {
  await open(page);
  const interrupted = await append(page, 'osittainen', { failAfterWrite: true });
  expect(interrupted.calls).toBe(1);
  expect(interrupted.error).toContain('Kirjoituksen jälkeinen koepoikkeus');
  expect((await append(page, 'jatko')).entries).toEqual(['osittainen', 'jatko']);
});

for (const missing of ['locks', 'indexedDB', 'both', 'one tab'] as const) {
  test(`L43-AUD-05: käytettävissä oleva kirjoituspolku (${missing})`, async ({ context, page }) => {
    const other = await context.newPage();
    if (missing === 'locks' || missing === 'both') await Promise.all([block(page, 'locks'), block(other, 'locks')]);
    if (missing !== 'locks') await block(other, 'indexedDB');
    if (missing === 'indexedDB' || missing === 'both') await block(page, 'indexedDB');
    await Promise.all([open(page), open(other)]);
    expect(await append(page, 'eka')).toMatchObject({ calls: 1, error: '', entries: ['eka'] });
    await expect.poll(() => other.evaluate(key => JSON.parse(localStorage.getItem(key) ?? 'null')?.entries, key)).toEqual(['eka']);
    expect(await append(other, 'toka')).toMatchObject({ calls: 1, error: '', entries: ['eka', 'toka'] });
  });
}

test('L43-AUD-05: IDB-transaktio keskeytetään ennen apply-kutsua', async ({ page }) => {
  await open(page);
  await append(page, 'eka');
  await page.evaluate(() => {
    const transaction = IDBDatabase.prototype.transaction;
    IDBDatabase.prototype.transaction = function (...args) {
      const tx = transaction.apply(this, args);
      queueMicrotask(() => tx.abort());
      return tx;
    };
  });
  expect(await append(page, 'toka')).toMatchObject({ calls: 1, error: '', entries: ['eka', 'toka'] });
});

test('L43-AUD-05: jonossa olevan sivun sulkeminen vapauttaa kirjoitusvuoron', async ({ context, page }) => {
  const closing = await context.newPage();
  await Promise.all([open(page), open(closing)]);
  await append(page, 'eka');
  await page.evaluate(key => new Promise<void>(ready => {
    void navigator.locks.request(key, async () => {
      ready();
      await new Promise<void>(release => window.addEventListener('audit:release', () => release(), { once: true }));
    });
  }), key);
  const attempted = append(closing, 'suljettu').catch(() => undefined);
  await expect.poll(() => page.evaluate(async key => (await navigator.locks.query()).pending?.some(lock => lock.name === key), key)).toBe(true);
  await closing.close();
  await attempted;
  await page.evaluate(() => window.dispatchEvent(new Event('audit:release')));
  expect((await append(page, 'jatko')).entries).toEqual(['eka', 'jatko']);
});

test('UUSI-01: vastaamaton open vapauttaa lukon eikä myöhäinen yhteys kirjoita', async ({ context, page }) => {
  const other = await context.newPage();
  await Promise.all([open(page), open(other)]);
  await append(other, 'valmistelu');
  await other.evaluate(key => localStorage.removeItem(key), key);
  await page.evaluate(() => {
    const nativeOpen = IDBFactory.prototype.open;
    IDBFactory.prototype.open = function (...args) {
      const delayed: { result?: IDBDatabase; onsuccess?: () => void } = {};
      window.addEventListener('audit:release-open', () => {
        const request = nativeOpen.apply(this, args);
        request.onsuccess = () => {
          const db = request.result;
          const close = db.close.bind(db);
          db.close = () => { document.documentElement.dataset.auditLateOpen = 'closed'; close(); };
          delayed.result = db;
          delayed.onsuccess?.();
        };
      }, { once: true });
      return delayed as unknown as IDBOpenDBRequest;
    };
  });

  // Riippumaton aikaraja havaitsee myös vanhan version pysyvän odotuksen.
  const write = append(page, 'viivästynyt');
  const bound = page.evaluate(() => new Promise(resolve => setTimeout(() => resolve('odottaa'), 3_500)));
  const outcome = await Promise.race([write, bound]);
  expect(outcome, 'Tallennuksen pitää valmistua ennen riippumatonta aikarajaa').not.toBe('odottaa');
  expect(outcome).toMatchObject({
    calls: 0, error: expect.stringContaining('ei vastannut'), entries: [],
  });
  await other.evaluate(key => localStorage.removeItem(key), key);
  await page.evaluate(() => window.dispatchEvent(new Event('audit:release-open')));
  await expect(page.locator('html')).toHaveAttribute('data-audit-late-open', 'closed');
  expect(await append(other, 'uusi')).toMatchObject({ entries: ['uusi'] });
  const result = await page.evaluate(key => JSON.parse(localStorage.getItem(key)!).entries as string[], key);
  expect(result).toEqual(['uusi']);
});
