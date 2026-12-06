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
      await (window as AuditWindow).writeStored(key, () => stale ?? localStorage.getItem(key), (raw, revision, id) => {
        calls++;
        const prior = JSON.parse(raw ?? '{"entries":[]}');
        const next = JSON.stringify({ entries: [...prior.entries, entry], writeRevision: revision, writeId: id });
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
  // Pelkkää tyhjää LocalStorage-arvoa ei voi erottaa näkymättömästä kirjoituksesta.
  expect(await append(other, 'epävarma')).toMatchObject({ calls: 0, entries: [], error: expect.stringContaining('ei voitu vahvistaa') });
  expect(await other.evaluate(key => localStorage.getItem(key), key)).toBeNull();
  await other.evaluate(name => new Promise<void>((resolve, reject) => {
    const request = indexedDB.deleteDatabase(name);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  }), dbName);
  expect((await append(other, 'IDB:n poiston jälkeen')).entries).toEqual(['IDB:n poiston jälkeen']);
});

test('L43-AUD-06: tuore kuittaus ei syrjäytä eri tallennusversiota', async ({ context, page }) => {
  const other = await context.newPage();
  await Promise.all([open(page), open(other)]);
  await append(page, 'eka');
  await append(page, 'toka');
  const future = '{"version":99,"writeRevision":1,"entries":["tuntematon"]}';
  await other.evaluate(({ key, future }) => localStorage.setItem(key, future), { key, future });
  const outcome = await append(other, 'ei saa korvata');
  expect(outcome).toMatchObject({ calls: 0, entries: ['tuntematon'], error: expect.stringContaining('ei voitu vahvistaa') });
  expect(await other.evaluate(key => localStorage.getItem(key), key)).toBe(future);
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
    const first = await append(page, 'eka');
    const second = await append(other, 'toka');
    if (missing === 'locks') {
      expect(first).toMatchObject({ calls: 1, error: '', entries: ['eka'] });
      expect(second).toMatchObject({ calls: 1, error: '', entries: ['eka', 'toka'] });
    } else {
      const expected = missing === 'one tab' ? ['eka'] : [];
      expect(first.entries).toEqual(expected);
      expect(second).toMatchObject({ calls: 0, error: expect.stringContaining('ei voitu avata'), entries: expected });
      if (missing !== 'one tab') expect(first.calls).toBe(0);
    }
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
  expect(await append(page, 'toka')).toMatchObject({ calls: 0, error: expect.stringContaining('ei voitu vahvistaa'), entries: ['eka'] });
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
        request.onupgradeneeded = () => request.result.createObjectStore('writes');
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
  expect(await other.evaluate(key => localStorage.getItem(key), key)).toBeNull();
  // Tyhjennetään myös päiväkirja ennen kuin aloitetaan selaimen tallennus alusta.
  await other.evaluate(name => new Promise<void>((resolve, reject) => {
    const request = indexedDB.deleteDatabase(name);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  }), dbName);
  await page.evaluate(() => window.dispatchEvent(new Event('audit:release-open')));
  await expect(page.locator('html')).toHaveAttribute('data-audit-late-open', 'closed');
  expect(await append(other, 'uusi')).toMatchObject({ entries: ['uusi'] });
  const result = await page.evaluate(key => JSON.parse(localStorage.getItem(key)!).entries as string[], key);
  expect(result).toEqual(['uusi']);
});

test('UUSI-01.2: IDB yksin sarjallistaa kolme samanaikaista kirjoittajaa', async ({ context }) => {
  const tabs = await Promise.all([context.newPage(), context.newPage(), context.newPage()]);
  await Promise.all(tabs.map(tab => block(tab, 'locks')));
  await Promise.all(tabs.map(open));
  const results = await Promise.all(tabs.map((tab, index) => append(tab, String(index))));
  expect(results.map(result => [result.calls, result.error])).toEqual([[1, ''], [1, ''], [1, '']]);
  const final = await tabs[0].evaluate(key => JSON.parse(localStorage.getItem(key)!).entries as string[], key);
  expect(final.sort()).toEqual(['0', '1', '2']);
});

test('UUSI-01.2: suljettu välilehti jättää aikeen, eikä jatkuvasti vanha luku ohita sitä', async ({ page, context }) => {
  await open(page);
  // Selaimet sallivat window.close()-kutsun sivulle, jonka skripti avasi.
  const popup = page.waitForEvent('popup');
  await page.evaluate(() => { window.open('/book/index.html', '_blank'); });
  const closing = await popup;
  const next = await context.newPage();
  await Promise.all([open(closing), open(next)]);
  await append(page, 'vanha');
  const stale = await page.evaluate(key => localStorage.getItem(key)!, key);
  await closing.evaluate(key => {
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (value, name) {
      if (name === key && localStorage.getItem(key)?.includes('varmistamaton')) {
        this.transaction.abort();
        window.close();
        throw new DOMException('Koekeskeytys', 'AbortError');
      }
      return put.call(this, value, name);
    };
  }, key);
  const closed = closing.waitForEvent('close');
  await append(closing, 'varmistamaton').catch(() => undefined);
  await closed;
  await expect.poll(() => page.evaluate(key => localStorage.getItem(key), key)).toContain('varmistamaton');
  expect(await append(next, 'vanhaan tilaan', { stale })).toMatchObject({
    calls: 0, error: expect.stringContaining('ei voitu vahvistaa'),
    entries: ['vanha', 'varmistamaton'],
  });
  const result = await append(next, 'tuoreeseen tilaan');
  expect(result).toEqual({ calls: 1, error: '', entries: ['vanha', 'varmistamaton', 'tuoreeseen tilaan'] });
});

test('UUSI-01.2: LocalStorage-kirjoituksen virhe ei jätä uutta aietta estämään tuoretta kirjoitusta', async ({ page, context }) => {
  const other = await context.newPage();
  await Promise.all([open(page), open(other)]);
  await append(page, 'ennen virhettä');
  await page.evaluate(key => {
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (name === key) throw new DOMException('Tallennus täynnä', 'QuotaExceededError');
      set.call(this, name, value);
    };
  }, key);
  const failed = await page.evaluate(async key => {
    try {
      await (window as AuditWindow).writeStored(key, () => localStorage.getItem(key), () => {
        // Sovellusten tallentajat käsittelevät quota-virheen paikallisesti ja ilmoittavat varoituksen.
        try { localStorage.setItem(key, 'erillinen koearvo'); }
        catch (error) { if (error instanceof DOMException && error.name === 'QuotaExceededError') return undefined; throw error; }
        throw new Error('Kirjoituksen olisi pitänyt epäonnistua');
      }, navigator.locks);
      return localStorage.getItem(key);
    } catch (error) { return String(error); }
  }, key);
  expect(failed).toContain('ennen virhettä');
  expect(await append(other, 'virheen jälkeen')).toEqual({
    calls: 1, error: '', entries: ['ennen virhettä', 'virheen jälkeen'],
  });
});
