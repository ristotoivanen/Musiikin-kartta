import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { test, expect, type Page, type TestInfo } from '@playwright/test';
import type { forgetKept, readKept, recoverStored, replaceMirror, sha256, ShownEvidence, shownEvidence, StoreOptions, StoreResult,
  writeStored } from '../../shared/storage-writes';

// Negatiivinen kontrolli: STORAGE_WRITES_SOURCE osoittaa korjaamattomaan tallentajaan (esim. UUSI-01.4, blob 866ce738).
const source = ts.transpileModule(readFileSync(process.env.STORAGE_WRITES_SOURCE ?? 'shared/storage-writes.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
}).outputText;
const key = 'audit:storage-writes';
const dbName = 'musiikin-kartta:tallennusjarjestys';
type AuditWindow = typeof window & {
  writeStored: typeof writeStored; readKept: typeof readKept; forgetKept: typeof forgetKept;
  replaceMirror: typeof replaceMirror; sha256: typeof sha256; recoverStored: typeof recoverStored;
  shownEvidence: typeof shownEvidence;
};
type AppendOptions = { stale?: string; alwaysStale?: boolean; failPreparation?: boolean; locks?: boolean; failReads?: boolean;
  /** H7: kirjaa sivun sisäisen kutsujärjestyksen (arrived) ja valmistelujärjestyksen (prepared) ikkunaan `h7Order`. */
  record?: boolean } & StoreOptions;
type Order = { arrived: string[]; prepared: string[] };

async function open(page: Page) {
  await page.goto('/book/index.html');
  await page.evaluate(async script => {
    const url = URL.createObjectURL(new Blob([script], { type: 'text/javascript' }));
    try { Object.assign(window, await import(url)); } finally { URL.revokeObjectURL(url); }
  }, source);
}

async function append(page: Page, entry: string, options: AppendOptions = {}) {
  return page.evaluate(async ({ key, entry, options }) => {
    const { stale, alwaysStale, failPreparation, locks = true, failReads, record, ...store } = options;
    const order = (window as typeof window & { h7Order?: Order }).h7Order ??= { arrived: [], prepared: [] };
    // Ensimmäinen lause: kirjaa saapumisen ennen writeStored-kutsua, joka pyytää lukon synkronisesti.
    if (record) order.arrived.push(entry);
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
        if (record) order.prepared.push(entry);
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
  kept?: { reason: string; raw: string; digest: string }[];
  known?: { revision: number; digest: string }[];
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
  const forgotten = await page.evaluate(([name, digests]) => (window as AuditWindow).forgetKept(name, localStorage, { digests }, navigator.locks),
    [key, kept.map(entry => entry.digest)] as const);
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

/**
 * H7: viisi rinnakkaista page.evaluate-kutsua eivät takaa sivun sisäistä kutsujärjestystä, joten järjestystä verrataan
 * sivulla kirjattuun saapumisjärjestykseen eikä testin lähettämään järjestykseen. Chromium tarkistaa lisäksi
 * tallennusoikeuden dokumentin ensimmäisillä Web Locks -kutsuilla asynkronisesti (LockManager::CheckStorageAccessAllowed),
 * jolloin ensimmäiset lukkopyynnöt voivat lähteä selaimelle eri järjestyksessä kuin ne kutsuttiin. Järjestyskoe tekee
 * siksi ensin yhden odotetun Web Locks -kyselyn. Ensikäyttö koetellaan erikseen ilman järjestysväitettä.
 */
async function queued(page: Page, locks: boolean, testInfo: TestInfo, label: string) {
  const outcomes = await Promise.all(['a', 'b', 'c', 'd', 'e'].map(entry => append(page, entry, { locks, record: true })));
  const order = await page.evaluate(() => (window as typeof window & { h7Order?: Order }).h7Order!);
  const final = await confirmedEntries(page);
  const local = await getLocal(page);
  // Jokainen yritys säilyttää oman järjestysnäyttönsä myös onnistuessaan.
  await testInfo.attach(`${label}-jarjestys.json`, { contentType: 'application/json',
    body: JSON.stringify({ order, final, local, outcomes: outcomes.map(({ calls, error }) => ({ calls, error })) }, null, 2) });
  expect(outcomes.map(outcome => [outcome.calls, outcome.error])).toEqual(Array(5).fill([1, '']));
  expect([...order.arrived].sort()).toEqual(['a', 'b', 'c', 'd', 'e']);
  expect(order.prepared).toEqual(final);
  expect([...final].sort()).toEqual(['a', 'b', 'c', 'd', 'e']);
  expect(JSON.parse(local!).entries).toEqual(final);
  expect(JSON.parse((await state(page))!.confirmed!.raw).writeRevision).toBe(5);
  expect((await state(page))?.kept).toBeUndefined();
  return { order, final };
}

for (const locks of [true, false]) {
  test(`UUSI-01.4: saman välilehden jonossa olevat kirjoitukset, Web Locks ${locks ? 'päällä' : 'pois'}`, async ({ page }, testInfo) => {
    if (!locks) await block(page, 'locks');
    await open(page);
    if (locks) await page.evaluate(() => navigator.locks.query());
    const { order, final } = await queued(page, locks, testInfo, 'jono');
    if (locks) expect(final).toEqual(order.arrived);
  });
}

test('UUSI-01.4 / H7: Web Locksin ensikäyttö ei kadota eikä monista kirjoituksia', async ({ page }, testInfo) => {
  await open(page);
  const { order, final } = await queued(page, true, testInfo, 'ensikaytto');
  // Järjestys voi poiketa kutsujärjestyksestä vain ensikäytössä. Poikkeama kirjataan, mutta se ei kaada koetta.
  if (final.join('') !== order.arrived.join('')) {
    testInfo.annotations.push({ type: 'H7-ensikaytto', description: `saapui ${order.arrived.join('')}, vahvistui ${final.join('')}` });
  }
});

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

// ---------------------------------------------------------------- UUSI-01.5: V-poisto ja E3-K!
// Mallivarmennus docs/qa/225-uusi014-mallivarmennus.md, kohdat 5.1 ja 5.2. Ajetaan myös negatiivisena kontrollina
// korjaamattomalla tallentajalla (STORAGE_WRITES_SOURCE), jolloin näiden testien on kaaduttava.
const foreign = (label: string, more: string[] = []) => JSON.stringify({ entries: [...more, label] });
const keptLabels = async (page: Page) => ((await state(page))?.kept ?? []).map(entry => JSON.parse(entry.raw).entries.at(-1) as string);

/** H kirjoittaa peiliin, ja välilehti tallentaa: H:n arvo talletetaan eriäväksi kopioksi. */
async function keepForeign(page: Page, label: string) {
  await setLocal(page, foreign(label));
  return append(page, 'oma ' + label);
}

/** Sama poiston kohde kuin StorageEvidence muodostaa ilmoituksesta (shownEvidence, vitest tarkistaa sen erikseen). */
function shownOf(result: StoreResult): ShownEvidence {
  const shown: ShownEvidence = { digests: result.kept.filter(entry => entry.reason !== 'tuntematon').map(entry => entry.digest) };
  if (result.ambiguous) shown.ambiguous = { kind: result.ambiguous.kind, revision: result.ambiguous.revision, id: result.ambiguous.id };
  return shown;
}

/** Avautuvan välilehden ilmoitus (recoverStored) ja siitä muodostettu poiston kohde. */
async function notice(page: Page, options: StoreOptions = {}) {
  const result = await page.evaluate(([name, options]) => (window as AuditWindow).recoverStored(name, localStorage, navigator.locks, options),
    [key, options] as const);
  return { result, shown: shownOf(result) };
}

/** Poista eriävät kopiot. Korjaamaton tallentaja ei ota kohdetta vastaan (forgetKept(key, storage, locks)). */
function forget(page: Page, shown: ShownEvidence, options: StoreOptions = {}) {
  return page.evaluate(([name, shown, options]) => {
    const remove = (window as AuditWindow).forgetKept as (...args: unknown[]) => Promise<StoreResult>;
    return remove.length >= 4 ? remove(name, localStorage, shown, navigator.locks, options) : remove(name, localStorage, navigator.locks, options);
  }, [key, shown, options] as const);
}

async function holdLock(page: Page) {
  await page.evaluate(name => new Promise<void>(ready => {
    void navigator.locks.request(name, async () => {
      ready();
      await new Promise<void>(release => window.addEventListener('audit:release', () => release(), { once: true }));
    });
  }), key);
}
const releaseLock = (page: Page) => page.evaluate(() => window.dispatchEvent(new Event('audit:release')));
const waiting = (page: Page) => page.evaluate(async name => (await navigator.locks.query()).pending?.filter(lock => lock.name === name).length ?? 0, key);

test('UUSI-01.5 / V-poisto: mallin 21 askeleen vastaesimerkki – näyttämisen jälkeen talletettu H:n tulos säilyy', async ({ context, page }) => {
  // T0 = page näyttää ilmoituksen ja poistaa, T1 = other avautuu, H = holder kirjoittaa ja pitää vuoroa.
  const other = await context.newPage();
  const holder = await context.newPage();
  await Promise.all([open(page), open(other), open(holder)]);
  await append(page, 'vahvistettu');
  await keepForeign(page, 'H63');
  // Askeleet 1–8: T0 avautuu, näkee yhden kopion ja lataa sen.
  const shown = await notice(page);
  expect(shown.result.kept).toHaveLength(1);
  const exported = await page.evaluate(name => (window as AuditWindow).readKept(name, navigator.locks), key);
  expect(exported.copies.map(copy => copy.digest)).toEqual(shown.shown.digests);
  // Askeleet 9–12: T1 pyytää vuoroa ennen kuin T0 vahvistaa poiston. Vuoro pidetään, kunnes H on kirjoittanut.
  await holdLock(holder);
  const opening = other.evaluate(name => (window as AuditWindow).recoverStored(name, localStorage, navigator.locks), key);
  await expect.poll(() => waiting(holder)).toBe(1);
  const removal = forget(page, shown.shown);
  await expect.poll(() => waiting(holder)).toBe(2);
  // Askel 14: H tallentaa tuloksen 104 koko muistitilansa päälle.
  await setLocal(holder, foreign('H104', ['vahvistettu']));
  await releaseLock(holder);
  // Askeleet 15–18: T1 tallettaa H:n arvon ja korjaa peilin. Askel 21: T0:n poisto koskee vain näytettyä kopiota.
  const [opened, removed] = await Promise.all([opening, removal]);
  expect(opened.kept).toHaveLength(2);
  expect(await keptLabels(page)).toEqual(['H104']);
  expect(removed).toMatchObject({ mirror: 'ajantasainen' });
  expect(removed.kept).toHaveLength(1);
  expect(await confirmedEntries(page)).toEqual(['vahvistettu', 'oma H63']);
});

test('UUSI-01.5 / V-poisto: normaali poisto ja toisen välilehden ilmoituksen jälkeen lisäämä kopio', async ({ context, page }) => {
  const other = await context.newPage();
  await Promise.all([open(page), open(other)]);
  await append(page, 'eka');
  await keepForeign(page, 'A');
  const shown = await notice(page);
  await keepForeign(other, 'B');
  const removed = await forget(page, shown.shown);
  expect(await keptLabels(page)).toEqual(['B']);
  expect(removed.kept).toHaveLength(1);
  // Normaali poisto: tuore ilmoitus poistaa jäljelle jääneen kopion, ja peili on vahvistettu sisältö.
  const fresh = await notice(page);
  expect(await forget(page, fresh.shown)).toMatchObject({ kept: [], mirror: 'ajantasainen' });
  expect((await state(page))?.kept).toBeUndefined();
  expect(await getLocal(page)).toBe((await state(page))?.confirmed?.raw);
  expect(await confirmedEntries(page)).toEqual(['eka', 'oma A', 'oma B']);
});

test('UUSI-01.5 / V-poisto: uusi H-kirjoitus vahvistuksen ja poiston välissä talletetaan', async ({ page }) => {
  await open(page);
  await append(page, 'eka');
  await keepForeign(page, 'A');
  const shown = await notice(page);
  await setLocal(page, foreign('H-uusi', ['eka']));
  const removed = await forget(page, shown.shown);
  // Poisto koski vain kopiota A. Julkaisu tallettaa H:n uuden arvon ennen peilin korjausta.
  expect(await keptLabels(page)).toEqual(['H-uusi']);
  expect(removed).toMatchObject({ mirror: 'ajantasainen' });
  expect(await getLocal(page)).toBe((await state(page))?.confirmed?.raw);
});

test('UUSI-01.5 / V-poisto: vanhentunut tilannekuva ei poista syrjäytyneen tilalle tulleita kopioita', async ({ context, page }) => {
  const other = await context.newPage();
  await Promise.all([open(page), open(other)]);
  await append(page, 'eka');
  await keepForeign(page, 'A');
  const stale = await notice(page);
  for (const label of ['B', 'C', 'D']) await keepForeign(other, label);
  // A syrjäytyi kopiorajassa. Vanha ilmoitus ei kohdistu mihinkään jäljellä olevaan kopioon.
  expect(await keptLabels(page)).toEqual(['B', 'C', 'D']);
  const removed = await forget(page, stale.shown);
  expect(removed.kept).toHaveLength(3);
  expect(await keptLabels(page)).toEqual(['B', 'C', 'D']);
});

for (const locks of [true, false]) {
  test(`UUSI-01.5 / V-poisto: rinnakkaiset poistot, Web Locks ${locks ? 'päällä' : 'pois'}`, async ({ context, page }) => {
    const other = await context.newPage();
    if (!locks) await Promise.all([block(page, 'locks'), block(other, 'locks')]);
    await Promise.all([open(page), open(other)]);
    await append(page, 'eka', { locks });
    for (const label of ['A', 'B', 'C']) {
      await setLocal(page, foreign(label));
      await append(page, 'oma ' + label, { locks });
    }
    const digests = (await state(page))!.kept!.map(entry => entry.digest);
    const remove = (tab: Page, chosen: string[]) => tab.evaluate(([name, digests, locks]) => {
      const remove = (window as AuditWindow).forgetKept as (...args: unknown[]) => Promise<StoreResult>;
      const lockManager = locks ? navigator.locks : undefined;
      return remove.length >= 4 ? remove(name, localStorage, { digests }, lockManager) : remove(name, localStorage, lockManager);
    }, [key, chosen, locks] as const);
    // Eri välilehdet poistavat eri kopiot samanaikaisesti. Kumpikaan ei poista kopiota C.
    const results = await Promise.all([remove(page, [digests[0]]), remove(other, [digests[1]])]);
    expect(results.map(result => result.mirror)).toEqual(['ajantasainen', 'ajantasainen']);
    expect(await keptLabels(page)).toEqual(['C']);
    // Sama kohde kahdesti samanaikaisesti: kumpikin onnistuu.
    await Promise.all([remove(page, [digests[2]]), remove(other, [digests[2]])]);
    expect((await state(page))?.kept).toBeUndefined();
  });
}

test('UUSI-01.5 / V-poisto: epäselvä aie poistuu vain, jos sama aie näytettiin', async ({ page }) => {
  await open(page);
  // Vanha UUSI-01.2-aie, jonka kirjoitus ei näy. Näkyvyysrajan jälkeen aie merkitään epäselväksi.
  await page.evaluate(({ key, dbName }) => new Promise<void>((resolve, reject) => {
    localStorage.setItem(key, JSON.stringify({ entries: ['vanha'], writeRevision: 4, writeId: 'vanha-id' }));
    const request = indexedDB.open(dbName, 1);
    request.onerror = () => reject(request.error);
    request.onupgradeneeded = () => request.result.createObjectStore('writes').put({
      last: { revision: 4, id: 'vanha-id', writtenAt: 1 }, intent: { revision: 5, id: 'kadonnut-id' },
    }, key);
    request.onsuccess = () => { request.result.close(); resolve(); };
  }), { key, dbName });
  const before = await notice(page);
  expect(before.result.ambiguous).toBeUndefined();
  await append(page, 'jatko');
  expect((await state(page))?.ambiguous).toMatchObject({ kind: 'aie', revision: 5, id: 'kadonnut-id' });
  // Ilmoitus näytettiin ennen kuin aie merkittiin epäselväksi: poisto ei koske sitä.
  await forget(page, before.shown);
  expect((await state(page))?.ambiguous).toMatchObject({ kind: 'aie', revision: 5 });
  const shown = await notice(page);
  expect(shown.shown.ambiguous).toEqual({ kind: 'aie', revision: 5, id: 'kadonnut-id' });
  // Synteettinen vaihto: tietueen aie korvataan toisella ennen poistoa. Näytetty aie ei vastaa sitä.
  const replaced = { kind: 'kuittaus', revision: 7, id: 'toinen-id', mirror: null, at: 1 };
  await page.evaluate(({ key, dbName, replaced }) => new Promise<void>((resolve, reject) => {
    const request = indexedDB.open(dbName);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction('writes', 'readwrite');
      const store = tx.objectStore('writes');
      const read = store.get(key);
      read.onsuccess = () => store.put({ ...read.result, ambiguous: replaced }, key);
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onabort = () => { db.close(); reject(tx.error); };
    };
  }), { key, dbName, replaced });
  await forget(page, shown.shown);
  expect((await state(page))?.ambiguous).toMatchObject({ kind: 'kuittaus', revision: 7, id: 'toinen-id' });
  // Näytetty ja tallessa oleva aie ovat samat: aie poistuu.
  const current = await notice(page);
  await forget(page, current.shown);
  expect((await state(page))?.ambiguous).toBeUndefined();
  expect(await confirmedEntries(page)).toEqual(['vanha', 'jatko']);
});

test('UUSI-01.5 / V-poisto: tuntemattoman version kopio ja tuntematon peili eivät kuulu eriävien kopioiden poistoon', async ({ context, page }) => {
  const other = await context.newPage();
  await Promise.all([open(page), open(other)]);
  const versions = [undefined];
  await append(page, 'eka', { versions });
  const future = '{"version":99,"entries":["tuntematon"]}';
  await setLocal(page, future);
  const unknown = await append(page, 'toka', { versions });
  expect(unknown.result).toMatchObject({ mirror: 'tuntematon', unknown: { where: 'peili' } });
  // Käyttäjä korvaa tuntemattoman peilin erikseen. Alkuperäinen jää kopioksi (syy tuntematon).
  await other.evaluate(([name, digest]) => (window as AuditWindow).replaceMirror(name, localStorage, digest, navigator.locks, { versions: [undefined] }),
    [key, unknown.result!.unknown!.digest]);
  await setLocal(page, foreign('H'));
  await append(page, 'kolmas', { versions });
  expect((await state(page))?.kept?.map(entry => entry.reason)).toEqual(['tuntematon', 'eriava']);
  const shown = await notice(page, { versions });
  expect(shown.shown.digests).toHaveLength(1);
  await forget(page, shown.shown, { versions });
  expect((await state(page))?.kept?.map(entry => [entry.reason, entry.raw])).toEqual([['tuntematon', future]]);
  // Tuntematon peili on yhä paikallaan: poisto ei korvaa sitä.
  const later = '{"version":99,"entries":["myöhempi"]}';
  await setLocal(page, later);
  const visible = await notice(page, { versions });
  expect(visible.result).toMatchObject({ mirror: 'tuntematon', unknown: { where: 'peili' } });
  expect(await forget(page, visible.shown, { versions })).toMatchObject({ mirror: 'tuntematon' });
  expect(await getLocal(page)).toBe(later);
  expect((await state(page))?.kept?.map(entry => entry.raw)).toEqual([future, later]);
});

type ResetFault = 'sulje' | 'keskeytys' | 'kiintio' | 'lukuvirhe';

/**
 * Nollaus (forget) niin, että vika osuu vahvistuksen ja julkaisun väliin. sulje: välilehti suljetaan, kun
 * vahvistus on valmis ja julkaisu alkaa. keskeytys: julkaisutransaktio keskeytyy. kiintio: setItem epäonnistuu.
 * lukuvirhe: vahvistuksen LocalStorage-luku epäonnistuu.
 */
async function reset(page: Page, fault?: ResetFault, options: StoreOptions = {}) {
  return page.evaluate(async ({ key, fault, options }) => {
    let reads = 0;
    const storage = {
      getItem: (name: string) => {
        if (fault === 'lukuvirhe' && reads++ === 0) throw new DOMException('Koe: LocalStorage ei vastaa', 'UnknownError');
        return localStorage.getItem(name);
      },
      setItem: (name: string, value: string) => {
        if (fault === 'kiintio') throw new DOMException('Koe: tallennustila täynnä', 'QuotaExceededError');
        localStorage.setItem(name, value);
      },
    };
    if (fault === 'sulje' || fault === 'keskeytys') {
      const transaction = IDBDatabase.prototype.transaction;
      let calls = 0;
      IDBDatabase.prototype.transaction = function (...args) {
        if (++calls < 2) return transaction.apply(this, args);
        IDBDatabase.prototype.transaction = transaction;
        if (fault === 'sulje') {
          window.close();
          throw new DOMException('Koe: välilehti suljettiin', 'AbortError');
        }
        const tx = transaction.apply(this, args);
        queueMicrotask(() => tx.abort());
        return tx;
      };
    }
    try {
      return await (window as AuditWindow).writeStored(key, storage,
        (_raw, revision, id) => JSON.stringify({ entries: [], writeRevision: revision, writeId: id }), navigator.locks, { ...options, forget: true });
    } catch (problem) { return String(problem); }
  }, { key, fault, options });
}

/** Välilehti, jonka skripti avasi: window.close() sulkee sen oikeasti. */
async function popup(page: Page) {
  const opened = page.waitForEvent('popup');
  await page.evaluate(() => { window.open('/book/index.html', '_blank'); });
  const tab = await opened;
  await open(tab);
  return tab;
}

for (const fault of ['sulje', 'keskeytys', 'kiintio'] as const) {
  test(`UUSI-01.5 / E3-K!: nollauksen julkaisu jää kesken (${fault}), seuraava välilehti ei talleta nollattua arvoa`, async ({ context, page }) => {
    await open(page);
    const tab = fault === 'sulje' ? await popup(page) : page;
    await append(page, 'eka');
    await keepForeign(page, 'H-vanha');
    // H kirjoittaa ennen nollausta. Arvo sisältää nollattavia tuloksia.
    const before = foreign('H101', ['eka', 'oma H-vanha']);
    await setLocal(page, before);
    if (fault === 'sulje') {
      const closed = tab.waitForEvent('close');
      await reset(tab, fault).catch(() => undefined);
      await closed;
    } else {
      const outcome = await reset(tab, fault);
      expect(outcome).toMatchObject({ mirror: 'odottaa' });
    }
    // Nollaus vahvistui, mutta peili on yhä nollausta edeltävä H:n arvo.
    expect(await confirmedEntries(page)).toEqual([]);
    expect(await getLocal(page)).toBe(before);
    const saved = await state(page);
    expect(saved?.kept).toBeUndefined();
    const digests = await page.evaluate(values => values.map(value => (window as AuditWindow).sha256(value)), [before, foreign('H-vanha')]);
    expect(saved?.known?.map(entry => entry.digest)).toEqual(expect.arrayContaining(digests));
    // Seuraava välilehti julkaisee: peili korjataan ilman kopiota ja ilman ilmoitusta.
    const next = await context.newPage();
    await open(next);
    const opened = await notice(next);
    expect(opened.result).toMatchObject({ mirror: 'ajantasainen', kept: [] });
    expect((await state(next))?.kept).toBeUndefined();
    expect(JSON.parse((await getLocal(next))!).entries).toEqual([]);
    // Nollaus ei estä uusia tallennuksia, eikä nollattu tieto palaa.
    expect(await append(next, 'nollauksen jälkeen')).toMatchObject({ calls: 1, error: '', entries: ['nollauksen jälkeen'] });
    // Nollauksen jälkeen kirjoitettu uusi H-arvo on tarkoituksellinen tallennus: se talletetaan kopioksi (E3-K).
    await setLocal(next, foreign('H-nollauksen-jälkeen'));
    expect(await append(next, 'jatko')).toMatchObject({ calls: 1, error: '', entries: ['nollauksen jälkeen', 'jatko'] });
    expect(await keptLabels(next)).toEqual(['H-nollauksen-jälkeen']);
  });
}

test('UUSI-01.5 / E3-K!: nollaus ei käynnisty, jos peiliä ei voida lukea, ja onnistuu virheen poistuttua', async ({ page }) => {
  await open(page);
  await append(page, 'eka');
  const before = foreign('H101', ['eka']);
  await setLocal(page, before);
  expect(await reset(page, 'lukuvirhe')).toContain('ei voitu vahvistaa');
  expect(await confirmedEntries(page)).toEqual(['eka']);
  expect(await getLocal(page)).toBe(before);
  expect(await reset(page)).toMatchObject({ mirror: 'ajantasainen', kept: [] });
  expect(await confirmedEntries(page)).toEqual([]);
  expect((await state(page))?.kept).toBeUndefined();
});

test('UUSI-01.5 / E3-K!: keskeytynyt nollaus ei korvaa tuntematonta versiota eikä riko rajoja', async ({ context, page }) => {
  await open(page);
  const versions = [undefined];
  await append(page, 'eka', { versions });
  for (const label of ['A', 'B', 'C']) {
    await setLocal(page, foreign(label));
    await append(page, 'oma ' + label, { versions });
  }
  const future = '{"version":99,"entries":["tuntematon"]}';
  await setLocal(page, future);
  expect(await reset(page, 'keskeytys', { versions })).toMatchObject({ mirror: 'odottaa' });
  const saved = await state(page);
  expect(saved?.kept).toBeUndefined();
  expect(saved!.known!.length).toBeLessThanOrEqual(16);
  const unknownDigest = await page.evaluate(raw => (window as AuditWindow).sha256(raw), future);
  expect(saved?.known?.map(entry => entry.digest)).not.toContain(unknownDigest);
  // Tuntematon versio ei ole omaa historiaa: seuraava välilehti tallettaa sen eikä korvaa sitä.
  const next = await context.newPage();
  await open(next);
  const opened = await notice(next, { versions });
  expect(opened.result).toMatchObject({ mirror: 'tuntematon', unknown: { where: 'peili', digest: unknownDigest } });
  expect(await getLocal(next)).toBe(future);
  expect((await state(next))?.kept?.map(entry => [entry.reason, entry.raw])).toEqual([['tuntematon', future]]);
  for (let index = 0; index < 20; index++) await append(next, 'r' + index, { versions });
  const later = await state(next);
  expect(later!.known!.length).toBe(16);
  expect(later!.kept!.length).toBeLessThanOrEqual(3);
});
