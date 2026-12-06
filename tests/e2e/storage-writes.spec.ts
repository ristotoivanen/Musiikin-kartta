import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { test, expect, type Page } from '@playwright/test';
import type { forgetKept, readKept, replaceMirror, sha256, StoreOptions, StoreResult, writeStored } from '../../shared/storage-writes';

const source = ts.transpileModule(readFileSync('shared/storage-writes.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
}).outputText;
const key = 'audit:storage-writes';
const dbName = 'musiikin-kartta:tallennusjarjestys';
type AuditWindow = typeof window & {
  writeStored: typeof writeStored; readKept: typeof readKept; forgetKept: typeof forgetKept;
  replaceMirror: typeof replaceMirror; sha256: typeof sha256;
};
type AppendOptions = { stale?: string; alwaysStale?: boolean; failPreparation?: boolean; locks?: boolean; failReads?: boolean } & StoreOptions;

async function open(page: Page) {
  await page.goto('/book/index.html');
  await page.evaluate(async script => {
    const url = URL.createObjectURL(new Blob([script], { type: 'text/javascript' }));
    try { Object.assign(window, await import(url)); } finally { URL.revokeObjectURL(url); }
  }, source);
}

async function append(page: Page, entry: string, options: AppendOptions = {}) {
  return page.evaluate(async ({ key, entry, options }) => {
    const { stale, alwaysStale, failPreparation, locks = true, failReads, ...store } = options;
    let calls = 0;
    let error = '';
    let result: StoreResult | undefined;
    try {
      let reads = 0;
      const storage = {
        getItem: (name: string) => {
          if (failReads) throw new DOMException('Koe: LocalStorage ei vastaa', 'UnknownError');
          return (alwaysStale || reads++ === 1) && stale !== undefined ? stale : localStorage.getItem(name);
        },
        setItem: (name: string, value: string) => localStorage.setItem(name, value),
      };
      result = await (window as AuditWindow).writeStored(key, storage, (raw, revision, id) => {
        calls++;
        // Erillinen korvaus aloittaa tyhjästä kuten sovellusten "korvaa tuntematon tallenne".
        let prior = { entries: [] as string[] };
        if (store.replace === undefined) prior = JSON.parse(raw ?? '{"entries":[]}');
        if (failPreparation) throw new Error('Valmistelun koepoikkeus');
        return JSON.stringify({ entries: [...(prior.entries ?? []), entry], writeRevision: revision, writeId: id });
      }, locks ? navigator.locks : undefined, store);
      if (!result.mirrored) error = 'Vahvistettu sisältö odottaa kopiointia';
    } catch (problem) { error = String(problem); }
    let entries: string[] | string;
    try { entries = JSON.parse(localStorage.getItem(key) ?? '{"entries":[]}').entries; } catch { entries = localStorage.getItem(key)!; }
    return { calls, error, entries, result };
  }, { key, entry, options });
}

type Saved = {
  confirmed?: { raw: string; revision: number; mirrored: boolean };
  kept?: { reason: string; raw: string }[];
  ambiguous?: { kind: string; revision: number; id?: string };
  intent?: unknown;
};

async function state(page: Page) {
  return page.evaluate(({ key, dbName }) => new Promise<Saved | undefined>((resolve, reject) => {
    const opening = indexedDB.open(dbName);
    // Tarkistus ei saa luoda tietokantaa, jota tallentaja ei ole luonut.
    opening.onupgradeneeded = () => opening.transaction!.abort();
    opening.onerror = () => opening.error?.name === 'AbortError' ? resolve(undefined) : reject(opening.error);
    opening.onsuccess = () => {
      const db = opening.result;
      if (!db.objectStoreNames.contains('writes')) { db.close(); resolve(undefined); return; }
      const request = db.transaction('writes', 'readonly').objectStore('writes').get(key);
      request.onsuccess = () => { db.close(); resolve(request.result); };
      request.onerror = () => { db.close(); reject(request.error); };
    };
  }), { key, dbName });
}

const confirmedEntries = async (page: Page) => JSON.parse((await state(page))!.confirmed!.raw).entries as string[];
const setLocal = (page: Page, value: string | null) => page.evaluate(({ key, value }) => {
  if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value);
}, { key, value });
const getLocal = (page: Page) => page.evaluate(name => localStorage.getItem(name), key);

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

test('UUSI-01.4 / L43-AUD-03: kelvollinen eriävä peili talletetaan ennen korjausta eikä estä kirjoitusta', async ({ context, page }) => {
  const other = await context.newPage();
  await Promise.all([open(page), open(other)]);
  await append(page, 'historia');
  const foreign = '{"entries":["H"]}';
  await setLocal(other, foreign);
  const next = await append(other, 'uusi');
  expect(next).toMatchObject({ calls: 1, error: '', entries: ['historia', 'uusi'] });
  expect(next.result?.kept.map(entry => entry.reason)).toEqual(['eriava']);
  expect((await state(page))?.kept?.map(entry => entry.raw)).toEqual([foreign]);
  // Talletettua kopiota ei omaksuta vahvistetuksi tilaksi.
  expect(await confirmedEntries(page)).toEqual(['historia', 'uusi']);
  await other.evaluate(() => localStorage.clear());
  expect(await append(other, 'jatko')).toMatchObject({ calls: 1, entries: ['historia', 'uusi', 'jatko'], error: '' });
  await setLocal(other, null);
  await other.evaluate(name => new Promise<void>((resolve, reject) => {
    const request = indexedDB.deleteDatabase(name);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  }), dbName);
  expect((await append(other, 'IDB:n poiston jälkeen')).entries).toEqual(['IDB:n poiston jälkeen']);
});

test('UUSI-01.4 / L43-AUD-06: tuntematon peiliversio säilyy, vahvistus jatkuu ja korvaus vaatii tiivisteen', async ({ context, page }) => {
  const other = await context.newPage();
  await Promise.all([open(page), open(other)]);
  const versions = [undefined];
  await append(page, 'eka', { versions });
  await append(page, 'toka', { versions });
  const future = '{"version":99,"writeRevision":1,"entries":["tuntematon"]}';
  await setLocal(other, future);
  const outcome = await append(other, 'vahvistuu', { versions });
  expect(outcome).toMatchObject({ calls: 1, entries: ['tuntematon'], error: 'Vahvistettu sisältö odottaa kopiointia' });
  expect(outcome.result).toMatchObject({ mirror: 'tuntematon', unknown: { where: 'peili' } });
  expect(await getLocal(other)).toBe(future);
  expect(await confirmedEntries(page)).toEqual(['eka', 'toka', 'vahvistuu']);
  expect((await state(page))?.kept?.map(entry => [entry.reason, entry.raw])).toEqual([['tuntematon', future]]);
  // Tavallinen tallennus ei korvaa tuntematonta peiliä.
  expect(await append(page, 'neljäs', { versions })).toMatchObject({ calls: 1, entries: ['tuntematon'] });
  // Väärä tiiviste ei korvaa. Oikea tiiviste on käyttäjän erillinen vahvistus.
  const wrong = await other.evaluate(name => (window as AuditWindow).replaceMirror(name, localStorage, '0'.repeat(64), navigator.locks, { versions: [undefined] }), key);
  expect(wrong.mirror).toBe('tuntematon');
  expect(await getLocal(other)).toBe(future);
  const replaced = await other.evaluate(([name, digest]) => (window as AuditWindow).replaceMirror(name, localStorage, digest, navigator.locks, { versions: [undefined] }),
    [key, outcome.result!.unknown!.digest]);
  expect(replaced.mirror).toBe('ajantasainen');
  expect(JSON.parse((await getLocal(other))!).entries).toEqual(['eka', 'toka', 'vahvistuu', 'neljäs']);
  expect((await state(page))?.kept?.map(entry => entry.raw)).toEqual([future]);
});

test('UUSI-01.4: tuntematon lähtötila hylkää tavallisen kirjoituksen ja nollauksen, erillinen korvaus säilyttää alkuperäisen', async ({ page }) => {
  await open(page);
  const versions = [undefined];
  const future = '{"version":99,"entries":["tuntematon"]}';
  await setLocal(page, future);
  for (const options of [{ versions }, { versions, forget: true }]) {
    expect(await append(page, 'ei saa korvata', options)).toMatchObject({
      calls: 0, entries: ['tuntematon'], error: expect.stringContaining('Tuntematonta tallennusversiota'),
    });
  }
  expect(await append(page, 'väärä', { versions, replace: 'f'.repeat(64) })).toMatchObject({ calls: 0, entries: ['tuntematon'] });
  const digest = await page.evaluate(raw => (window as AuditWindow).sha256(raw), future);
  expect(await append(page, 'korvattu', { versions, replace: digest })).toMatchObject({ calls: 1, error: '', entries: ['korvattu'] });
  expect((await state(page))?.kept?.map(entry => [entry.reason, entry.raw])).toEqual([['tuntematon', future]]);
});

test('UUSI-01.4: rikkinäinen peili talletetaan ja korjataan', async ({ page }) => {
  await open(page);
  await append(page, 'eka');
  await setLocal(page, '{rikki');
  expect(await append(page, 'toka')).toMatchObject({ calls: 1, error: '', entries: ['eka', 'toka'] });
  expect((await state(page))?.kept?.map(entry => [entry.reason, entry.raw])).toEqual([['rikkinainen', '{rikki']]);
});

for (const behind of [1, 2, 5]) {
  test(`UUSI-01.4 / C3-V2: oma ${behind} revisiota vanhempi peili korjataan ilman eriävää kopiota`, async ({ page }) => {
    await open(page);
    const mirrors: string[] = [];
    for (let index = 0; index <= behind; index++) {
      await append(page, 'r' + index);
      mirrors.push((await getLocal(page))!);
    }
    await setLocal(page, mirrors[0]);
    const next = await append(page, 'jatko');
    expect(next).toMatchObject({ calls: 1, error: '', entries: [...mirrors.map((_, index) => 'r' + index), 'jatko'] });
    expect(next.result?.kept).toEqual([]);
  });
}

test('UUSI-01.4 / C3-V2: puuttuva peili palautetaan ja alkuperäinen siirretty arvo tunnistetaan omaksi edeltäjäksi', async ({ page }) => {
  await open(page);
  const original = '{"entries":["alkuperäinen"]}';
  await setLocal(page, original);
  await append(page, 'eka');
  await setLocal(page, null);
  expect(await append(page, 'toka')).toMatchObject({ calls: 1, error: '', entries: ['alkuperäinen', 'eka', 'toka'] });
  await setLocal(page, original);
  const next = await append(page, 'kolmas');
  expect(next).toMatchObject({ calls: 1, error: '', entries: ['alkuperäinen', 'eka', 'toka', 'kolmas'] });
  expect(next.result?.kept).toEqual([]);
});

test('UUSI-01.4: eriävien kopioiden määrä on rajattu, poisto ja nollaus tyhjentävät ne', async ({ page }) => {
  await open(page);
  await append(page, 'eka');
  for (let index = 0; index < 5; index++) {
    await setLocal(page, JSON.stringify({ entries: ['vieras ' + index] }));
    await append(page, 'oma ' + index);
  }
  const kept = (await state(page))?.kept ?? [];
  expect(kept.map(entry => JSON.parse(entry.raw).entries[0])).toEqual(['vieras 2', 'vieras 3', 'vieras 4']);
  const exported = await page.evaluate(name => (window as AuditWindow).readKept(name, navigator.locks), key);
  expect(exported.copies.map(copy => copy.raw)).toEqual(kept.map(entry => entry.raw));
  const forgotten = await page.evaluate(name => (window as AuditWindow).forgetKept(name, localStorage, navigator.locks), key);
  expect(forgotten).toMatchObject({ kept: [], mirror: 'ajantasainen' });
  expect((await state(page))?.kept).toBeUndefined();
  // Poistettu kopio ei palaa: peili on vahvistetun sisällön kopio.
  expect(await append(page, 'poiston jälkeen')).toMatchObject({ calls: 1, error: '' });
  expect((await state(page))?.kept).toBeUndefined();
  await setLocal(page, JSON.stringify({ entries: ['vieras ennen nollausta'] }));
  const reset = await page.evaluate(name => (window as AuditWindow).writeStored(name, localStorage,
    (_raw, revision, id) => JSON.stringify({ entries: [], writeRevision: revision, writeId: id }), navigator.locks, { forget: true }), key);
  expect(reset).toMatchObject({ kept: [], mirror: 'ajantasainen' });
  expect(JSON.parse((await getLocal(page))!).entries).toEqual([]);
  expect((await state(page))?.kept).toBeUndefined();
});

for (const locks of [true, false]) {
  test(`UUSI-01.4: saman välilehden jonossa olevat kirjoitukset, Web Locks ${locks ? 'päällä' : 'pois'}`, async ({ page }) => {
    if (!locks) await block(page, 'locks');
    await open(page);
    const outcomes = await Promise.all(['a', 'b', 'c', 'd', 'e'].map(entry => append(page, entry, { locks })));
    expect(outcomes.map(outcome => [outcome.calls, outcome.error])).toEqual(Array(5).fill([1, '']));
    const final = await confirmedEntries(page);
    expect([...final].sort()).toEqual(['a', 'b', 'c', 'd', 'e']);
    if (locks) expect(final).toEqual(['a', 'b', 'c', 'd', 'e']);
    expect(JSON.parse((await getLocal(page))!).entries).toEqual(final);
    expect(JSON.parse((await state(page))!.confirmed!.raw).writeRevision).toBe(5);
    expect((await state(page))?.kept).toBeUndefined();
  });
}

test('UUSI-01.4 / N8: tilapäinen LocalStorage-lukuvirhe ei estä vahvistettua kirjoitusta eikä jää pysyväksi', async ({ page }) => {
  await open(page);
  // Ennen ensimmäistä vahvistusta lähtötila on luettava LocalStoragesta: kirjoitus epäonnistuu turvallisesti.
  expect(await append(page, 'ei lähtötilaa', { failReads: true })).toMatchObject({ calls: 0, error: expect.stringContaining('ei voitu vahvistaa') });
  expect(await append(page, 'eka')).toMatchObject({ calls: 1, error: '', entries: ['eka'] });
  const during = await append(page, 'lukuvirheen aikana', { failReads: true });
  expect(during).toMatchObject({ calls: 1, error: 'Vahvistettu sisältö odottaa kopiointia', entries: ['eka'] });
  expect(during.result?.mirror).toBe('lukuvirhe');
  expect(await confirmedEntries(page)).toEqual(['eka', 'lukuvirheen aikana']);
  expect(await append(page, 'virheen jälkeen')).toMatchObject({ calls: 1, error: '', entries: ['eka', 'lukuvirheen aikana', 'virheen jälkeen'] });
  expect((await state(page))?.kept).toBeUndefined();
});

for (const matching of [true, false]) {
  test(`UUSI-01.4 / C3-V3: vanha UUSI-01.2-aie, näkyvä arvo vastaa aietta: ${matching}`, async ({ page }) => {
    await open(page);
    const visible = JSON.stringify({ entries: ['vanha'], writeRevision: 4, writeId: 'vanha-id' });
    await page.evaluate(({ key, dbName, visible, matching }) => new Promise<void>((resolve, reject) => {
      localStorage.setItem(key, visible);
      const request = indexedDB.open(dbName, 1);
      request.onerror = () => reject(request.error);
      request.onupgradeneeded = () => request.result.createObjectStore('writes').put({
        last: { revision: matching ? 3 : 4, id: matching ? 'aiempi' : 'vanha-id', writtenAt: 1 },
        intent: { revision: matching ? 4 : 5, id: matching ? 'vanha-id' : 'kadonnut-id' },
      }, key);
      request.onsuccess = () => { request.result.close(); resolve(); };
    }), { key, dbName, visible, matching });
    const started = Date.now();
    const next = await append(page, 'jatko');
    expect(next).toMatchObject({ calls: 1, error: '', entries: ['vanha', 'jatko'] });
    const saved = await state(page);
    expect(saved?.intent).toBeUndefined();
    if (matching) {
      expect(saved?.ambiguous).toBeUndefined();
      expect(JSON.parse(saved!.confirmed!.raw).writeRevision).toBe(5);
      return;
    }
    // Ristiriitainen aie merkitään epäselväksi vasta näkyvyysrajan jälkeen. Sen tunnisteet säilyvät.
    expect(Date.now() - started).toBeGreaterThanOrEqual(2_000);
    expect(saved?.ambiguous).toMatchObject({ kind: 'aie', revision: 5, id: 'kadonnut-id' });
    expect(next.result?.ambiguous).toMatchObject({ revision: 5 });
    expect(JSON.parse(saved!.confirmed!.raw).writeRevision).toBe(6);
    const second = Date.now();
    expect(await append(page, 'ilman odotusta')).toMatchObject({ calls: 1, error: '' });
    expect(Date.now() - second).toBeLessThan(1_500);
    expect((await state(page))?.ambiguous).toMatchObject({ kind: 'aie', revision: 5 });
  });
}

test('L43-AUD-04: valmistelun poikkeus ei vahvista osittaista muutosta', async ({ page }) => {
  await open(page);
  const interrupted = await append(page, 'osittainen', { failPreparation: true });
  expect(interrupted.calls).toBe(1);
  expect(interrupted.error).toContain('Valmistelun koepoikkeus');
  expect((await append(page, 'jatko')).entries).toEqual(['jatko']);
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

test('UUSI-01.2: suljettu välilehti jättää vahvistetun sisällön, eikä jatkuvasti vanha luku ohita sitä', async ({ page, context }) => {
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
  // UUSI-01.4: jatkuvasti vanha luku on oma aiempi kopio. Vahvistus perustuu tietokantaan, eikä vanha arvo ohita sitä.
  expect(await append(next, 'vanhaan tilaan', { stale, alwaysStale: true })).toMatchObject({
    calls: 1, entries: ['vanha', 'varmistamaton', 'vanhaan tilaan'],
  });
  const result = await append(next, 'tuoreeseen tilaan');
  expect(result).toMatchObject({ calls: 1, error: '', entries: ['vanha', 'varmistamaton', 'vanhaan tilaan', 'tuoreeseen tilaan'] });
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
  expect(await append(page, 'vahvistettu IDB:hen')).toMatchObject({
    calls: 1, error: 'Vahvistettu sisältö odottaa kopiointia', entries: ['ennen virhettä'],
  });
  expect(await append(other, 'jatko')).toMatchObject({
    calls: 1, error: '', entries: ['ennen virhettä', 'vahvistettu IDB:hen', 'jatko'],
  });
});
