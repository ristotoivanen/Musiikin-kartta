// #225 UUSI-01.4: C3-V1–V3 oikeilla H-, A-, B- ja UUSI-01.2-julkaisuilla.
//
//   node tools/julkaisu/koesta-peiliristiriita.mjs H A B U chromium|firefox|webkit [--negatiivinen] [--vain=tunniste,...]
//
// H = historiallinen main-julkaisu, A ja B = koeteltavat julkaisut, U = UUSI-01.2-julkaisu (orvon aikeen
// luomiseen). --negatiivinen odottaa vanhan C3-protokollan pysyvää estoa ja todentaa, että koe havaitsee sen.
// Jokainen havainto tulostetaan JSON-rivinä. Ilman --negatiivinen kaikki kohdat odottavat korjattua protokollaa.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { expect } from '@playwright/test';
import { chromium, firefox, webkit } from 'playwright';

const args = process.argv.slice(2);
const options = args.filter(arg => arg.startsWith('--'));
const [h, a, b, u, engine = 'chromium'] = args.filter(arg => !arg.startsWith('--'));
const type = { chromium, firefox, webkit }[engine];
if (!h || !a || !b || !u || !type) throw new Error('Anna H, A, B ja UUSI-01.2 sekä chromium, firefox tai webkit.');
const negative = options.includes('--negatiivinen');
const only = options.find(arg => arg.startsWith('--vain='))?.slice(7).split(',');
const roots = { H: resolve(h), A: resolve(a), B: resolve(b), U: resolve(u) };
const origin = 'https://audit.test';
const dbName = 'musiikin-kartta:tallennusjarjestys';
const trainer = 'musiikin-kartta:harjoittelu';
const riff = 'musiikin-kartta:riffikaiku:v1';
const trainerPath = '/kitaraharjoittelija.html?vanha=1&kielet=6&alku=0&loppu=0';
const types = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml' };
const warning = /Selaintallennusta ei voitu vahvistaa/;
const conflictNotice = /eriävä|Eriävä/;
const timeout = { timeout: 12_000 };
const emit = (scenario, evidence = {}) => console.log(JSON.stringify({ engine, negative, scenario, ...evidence }));
const count = data => data?.recent?.length ?? 0;
const ids = data => (data?.recent ?? []).map(row => row.id);

async function fixture(context) {
  context.setDefaultTimeout(15_000);
  context.setDefaultNavigationTimeout(20_000);
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin || route.request().method() !== 'GET') return route.abort('blockedbyclient');
    if (url.pathname === '/observer') {
      return route.fulfill({ contentType: 'text/html', body: '<!doctype html><meta charset="utf-8"><title>Tarkkailija</title>' });
    }
    const referer = route.request().headers().referer;
    const release = url.searchParams.get('release') ?? (referer && new URL(referer).searchParams.get('release'));
    const root = roots[release];
    if (!root) return route.fulfill({ status: 404 });
    const file = resolve(root, '.' + url.pathname);
    if (!file.startsWith(root + '/')) return route.abort();
    try { return await route.fulfill({ contentType: types[extname(file)] ?? 'application/octet-stream', body: await readFile(file) }); }
    catch { return route.fulfill({ status: 404 }); }
  });
  return context;
}

async function pageAt(context, release, path = trainerPath) {
  const page = await context.newPage();
  page.on('dialog', dialog => dialog.accept());
  await page.goto(origin + path + (path.includes('?') ? '&' : '?') + 'release=' + release);
  if (path === trainerPath) await expect(start(page)).toBeEnabled(timeout);
  return page;
}

async function observer(context) {
  const page = await context.newPage();
  await page.goto(origin + '/observer');
  return page;
}

const start = page => page.getByRole('button', { name: /^Aloita (harjoitus|uusi kierros)$/ });
const board = page => page.locator('.practice-board button[data-string="5"][data-fret="0"]');
const idle = (page, key = trainer) => page.evaluate(key => navigator.locks.request(key, () => undefined), key);
const local = (page, key = trainer) => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
const localRaw = (page, key = trainer) => page.evaluate(key => localStorage.getItem(key), key);

/** Yksi vastaus omana kierroksenaan. Kierroksen lopetus palauttaa näkyviin edistymisen ja tallennusvaroitukset. */
async function answer(page) {
  await start(page).click();
  await expect(board(page)).toBeEnabled(timeout);
  const feedback = page.getByTestId('feedback');
  // Kysymys voi nollauksen jälkeen kohdistua toiseen avoimeen kieleen. Kokeillaan kielet, kunnes vastaus on oikein.
  for (const string of [5, 4, 3, 2, 1, 0]) {
    await page.locator(`.practice-board button[data-string="${string}"][data-fret="0"]`).click();
    if (await expect(feedback).toContainText('Oikein', { timeout: 1_500 }).then(() => true, () => false)) break;
  }
  await expect(feedback).toContainText('Oikein', timeout);
  await page.getByRole('button', { name: 'Lopeta harjoitus' }).click();
  await expect(start(page)).toBeVisible(timeout);
}

async function journal(page, key = trainer) {
  return page.evaluate(({ key, dbName }) => new Promise((resolve, reject) => {
    const opening = indexedDB.open(dbName);
    opening.onupgradeneeded = () => opening.transaction.abort();
    opening.onerror = () => opening.error.name === 'AbortError' ? resolve(undefined) : reject(opening.error);
    opening.onsuccess = () => {
      const db = opening.result;
      const version = db.version;
      const tx = db.transaction('writes', 'readonly');
      const req = tx.objectStore('writes').get(key);
      tx.oncomplete = () => { db.close(); resolve(req.result && { ...req.result, dbVersion: version }); };
      tx.onabort = () => { db.close(); reject(tx.error); };
    };
  }), { key, dbName });
}

const confirmedData = state => state?.confirmed ? JSON.parse(state.confirmed.raw) : undefined;

async function uiTotal(page) {
  const panel = page.locator('.progress-panel');
  const text = await panel.innerText();
  const match = text.match(/(\d+) vastattua kysymystä/);
  return match ? Number(match[1]) : 0;
}

async function snapshot(page, label) {
  await idle(page);
  const state = await journal(page);
  const mirror = await local(page);
  const confirmed = confirmedData(state);
  const panel = page.locator('.progress-panel');
  const evidence = {
    label,
    confirmedRevision: state?.confirmed?.revision ?? null,
    confirmedCount: count(confirmed),
    mirrorRevision: mirror?.writeRevision ?? null,
    mirrorCount: count(mirror),
    mirrorIsConfirmed: !!state?.confirmed && JSON.stringify(mirror) === state.confirmed.raw,
    kept: (state?.kept ?? []).map(entry => ({ reason: entry.reason, count: count(JSON.parse(entry.raw)) })),
    ambiguous: state?.ambiguous ?? null,
    warning: await panel.getByText(warning).isVisible().catch(() => false),
    conflictNotice: await panel.getByText(conflictNotice).first().isVisible().catch(() => false),
    ambiguousNotice: await panel.getByText(/keskeneräinen tallennus \(revisio \d+\) jäi epäselväksi/).isVisible().catch(() => false),
    uiTotal: await uiTotal(page),
    pendingExport: await page.getByRole('button', { name: 'Lataa vahvistamattomat vastaukset' }).first().isVisible(),
  };
  emit('havainto', evidence);
  return { state, mirror, confirmed, ...evidence };
}

async function openSettings(page) {
  const summary = page.getByText('Varmuuskopio ja tietojen poisto', { exact: true });
  if (!await page.locator('details:has(> summary:text-is("Varmuuskopio ja tietojen poisto"))').evaluate(node => node.open)) await summary.click();
}

async function download(page, name) {
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name, exact: true }).click();
  return JSON.parse(await readFile(await (await pending).path(), 'utf8'));
}

/** Nollaus ja varmuuskopion palautus samassa profiilissa. Palauttaa onnistuiko kumpikin. */
async function resetAndRestore(page, backup) {
  await openSettings(page);
  await page.getByRole('button', { name: 'Poista harjoitustulokset' }).click();
  await idle(page);
  const afterReset = await snapshot(page, 'nollauksen jälkeen');
  const reset = afterReset.confirmedCount === 0 && afterReset.mirrorCount === 0 && !afterReset.warning;
  await page.locator('input[type=file]').setInputFiles({
    name: 'varmuuskopio.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(backup)),
  });
  await idle(page);
  const afterRestore = await snapshot(page, 'palautuksen jälkeen');
  const restored = afterRestore.confirmedCount === count(backup) && afterRestore.mirrorIsConfirmed && !afterRestore.warning;
  return { reset, restored, afterReset, afterRestore };
}

function expectBlocked(seen, previous) {
  assert.equal(seen.confirmedCount, previous, 'vanha C3 ei saa vahvistaa uutta tulosta');
  assert.equal(seen.warning, true, 'vanhan C3:n esto näkyy varoituksena');
}

function expectSaved(seen, expected) {
  assert.equal(seen.confirmedCount, expected, 'vahvistettu tulos tallentuu');
  assert.equal(seen.warning, false, 'tallennus ei jää varoitukseen');
  assert.equal(seen.uiTotal, expected, 'käyttöliittymä näyttää vahvistetut tulokset');
}

/** C3-V1: H kirjoittaa kelvollisen ristiriitaisen sisällön. */
async function v1(browser, variant) {
  const context = await fixture(await browser.newContext({ serviceWorkers: 'block' }));
  try {
    let hTab;
    if (variant === 'ennen') hTab = await pageAt(context, 'H');
    const owner = await pageAt(context, 'A');
    if (variant === 'ennen-peilia') {
      await armHeldPublication(owner);
      await answer(owner);
      await owner.waitForFunction(() => window.cut.hit);
      hTab = await pageAt(context, 'H');
    } else {
      await answer(owner);
      await idle(owner);
      const first = await snapshot(owner, 'A:n ensimmäinen tulos');
      assert.equal(first.confirmedCount, 1);
      assert.equal(first.mirrorIsConfirmed, true);
      hTab ??= await pageAt(context, 'H');
    }
    await answer(hTab);
    await expect.poll(async () => (await local(hTab))?.writeRevision ?? 'leimaton', timeout).toBe('leimaton');
    const hValue = await local(hTab);
    const hIds = ids(hValue);
    emit('h-kirjoitti', { variant, hCount: count(hValue), hasStamp: 'writeRevision' in (hValue ?? {}) });
    if (variant === 'ennen-peilia') {
      await owner.evaluate(() => window.continuePublication());
      await idle(owner);
    }
    const afterH = await snapshot(owner, 'H:n kirjoituksen jälkeen');
    assert.equal(afterH.confirmedCount, 1, 'A:n vahvistettu tulos on IndexedDB:ssä');
    await answer(owner);
    const second = await snapshot(owner, 'A:n seuraava tallennus H auki');
    if (negative) expectBlocked(second, 1);
    else {
      expectSaved(second, 2);
      assert.equal(second.mirrorIsConfirmed, true, 'peili korjattiin vahvistetuksi sisällöksi');
      assert.equal(second.conflictNotice, true, 'ristiriidasta kerrotaan käyttäjälle');
      assert.equal(second.kept.length, 1, 'H:n sisältö säilyi yhtenä eriävänä kopiona');
      assert.deepEqual(ids(JSON.parse(second.state.kept[0].raw)), hIds, 'eriävä kopio on täsmälleen H:n kirjoitus');
      assert.ok(!hIds.some(id => ids(second.confirmed).includes(id) && !ids(afterH.confirmed).includes(id)),
        'H:n tulosta ei omaksuttu automaattisesti vahvistetuksi');
    }
    await hTab.close();
    await answer(owner);
    const closed = await snapshot(owner, 'H suljettu, A tallentaa');
    if (negative) expectBlocked(closed, 1); else expectSaved(closed, 3);
    await owner.reload();
    await expect(start(owner)).toBeEnabled(timeout);
    const reloaded = await snapshot(owner, 'uudelleenlataus');
    if (negative) assert.equal(reloaded.warning, true);
    else {
      assert.equal(reloaded.uiTotal, 3);
      assert.equal(reloaded.conflictNotice, true, 'tallessa oleva eriävä kopio näkyy myös uudelleenlatauksen jälkeen');
    }
    const fresh = await pageAt(context, 'B');
    await answer(fresh);
    const tab = await snapshot(fresh, 'uusi B-välilehti tallentaa');
    if (negative) expectBlocked(tab, 1); else expectSaved(tab, 4);
    let exported;
    if (!negative) {
      exported = await download(fresh, 'Lataa eriävät kopiot');
      assert.equal(exported.type, 'eriavat-selaintallenteet');
      assert.deepEqual(ids(JSON.parse(exported.copies[0].raw)), hIds, 'H:n sisältö on vietävissä');
    }
    await openSettings(fresh);
    const backup = await download(fresh, 'Lataa varmuuskopio');
    assert.equal(count(backup), negative ? 1 : 4, 'varmuuskopio sisältää näkyvät vahvistetut tulokset');
    const recovery = await resetAndRestore(fresh, backup);
    if (negative) assert.equal(recovery.reset || recovery.restored, false, 'vanha C3 estää nollauksen ja palautuksen');
    else {
      assert.equal(recovery.reset, true, 'nollaus onnistuu');
      assert.equal(recovery.afterReset.kept.length, 0, 'nollaus poistaa eriävät kopiot');
      assert.equal(recovery.restored, true, 'palautus onnistuu');
      assert.equal(recovery.afterRestore.kept.length, 0, 'palautus ei tuo eriävää kopiota takaisin');
      assert.equal(recovery.afterRestore.conflictNotice, false);
    }
    emit('c3-v1', { variant, blocked: negative, reset: recovery.reset, restored: recovery.restored, exported: !!exported });
  } finally { await context.close(); }
}

/** K4b: avoin H-välilehti kirjoittaa nollauksen jälkeen vanhan muistitilansa. Nollattu tieto ei saa palata. */
async function hAfterReset(browser) {
  const context = await fixture(await browser.newContext({ serviceWorkers: 'block' }));
  try {
    const owner = await pageAt(context, 'A');
    await answer(owner);
    await answer(owner);
    const before = await snapshot(owner, 'ennen nollausta');
    assert.equal(before.confirmedCount, 2);
    const hTab = await pageAt(context, 'H');
    await openSettings(owner);
    await owner.getByRole('button', { name: 'Poista harjoitustulokset' }).click();
    await idle(owner);
    const reset = await snapshot(owner, 'nollauksen jälkeen');
    assert.equal(reset.confirmedCount, 0);
    // Nollaus palauttaa näkymään tallennetut asetukset, eivät osoitteen kieli- ja nauharajauksia. Avataan A samalla
    // osoitteella uudelleen ennen H:n kirjoitusta, jotta seuraava kysymys on taas avoin E-kieli. Nollaus on jo vahvistettu.
    await owner.goto(origin + trainerPath + '&release=A');
    await expect(start(owner)).toBeEnabled(timeout);
    await answer(hTab);
    await expect.poll(async () => (await local(hTab))?.writeRevision ?? 'leimaton', timeout).toBe('leimaton');
    const hValue = await local(hTab);
    const restoredByH = ids(hValue).filter(id => ids(before.confirmed).includes(id));
    emit('h-kirjoitti-nollauksen-jalkeen', { hCount: count(hValue), preResetIds: restoredByH.length });
    await answer(owner);
    const after = await snapshot(owner, 'A tallentaa H:n kirjoituksen jälkeen');
    if (negative) expectBlocked(after, 0);
    else {
      expectSaved(after, 1);
      assert.equal(after.mirrorIsConfirmed, true, 'peili palautettiin nollattuun tilaan');
      assert.ok(!ids(after.confirmed).some(id => ids(before.confirmed).includes(id)), 'nollattu tieto ei palannut');
      assert.equal(after.kept.length, 1, 'H:n kirjoitus on yksi eriävä kopio');
      assert.deepEqual(ids(JSON.parse(after.state.kept[0].raw)), ids(hValue));
      assert.equal(after.conflictNotice, true, 'käyttäjä näkee ilmoituksen');
    }
    await hTab.close();
    if (!negative) {
      await owner.getByRole('button', { name: 'Poista eriävät kopiot', exact: true }).click();
      await idle(owner);
      const cleared = await snapshot(owner, 'eriävät kopiot poistettu');
      assert.equal(cleared.kept.length, 0);
      assert.equal(cleared.conflictNotice, false);
      assert.equal(cleared.confirmedCount, 1);
      await owner.reload();
      await expect(start(owner)).toBeEnabled(timeout);
      const reloaded = await snapshot(owner, 'uudelleenlataus');
      assert.equal(reloaded.uiTotal, 1);
      assert.equal(reloaded.conflictNotice, false, 'poistettu kopio ei palannut');
    }
    emit('k4b', { blocked: negative, preResetIdsInH: restoredByH.length });
  } finally { await context.close(); }
}

async function armHeldPublication(page, key = trainer) {
  await page.evaluate(key => {
    const put = IDBObjectStore.prototype.put;
    const tx = IDBDatabase.prototype.transaction;
    window.cut = { hit: false };
    IDBObjectStore.prototype.put = function (value, name) {
      const req = put.call(this, value, name);
      if (name !== key || window.cut.hit || !(value?.confirmed && !value.confirmed.mirrored)) return req;
      const original = this.transaction.oncomplete;
      this.transaction.oncomplete = null;
      this.transaction.addEventListener('complete', event => {
        window.cut.hit = event.isTrusted;
        window.continuePublication = () => {
          IDBDatabase.prototype.transaction = tx;
          original.call(event.target, event);
        };
      }, { once: true });
      return req;
    };
  }, key);
}

/** C3-V2: kaksi vahvistusta, kaatuminen ennen kuin LocalStorage-kopio on levyllä. */
async function v2Crash() {
  const profile = await mkdtemp(join(tmpdir(), '225-v2-chromium-'));
  const launch = async () => fixture(await chromium.launchPersistentContext(profile, { serviceWorkers: 'block' }));
  let context;
  try {
    context = await launch();
    const page = await pageAt(context, 'A');
    await answer(page);
    await idle(page);
    // Chromium kirjoittaa LocalStoragen levylle ajastimella. Odotetaan, että ensimmäinen kopio ehtii levylle.
    await page.waitForTimeout(15_000);
    const flushed = await localRaw(page);
    await answer(page);
    await idle(page);
    await answer(page);
    await idle(page);
    const beforeCut = await snapshot(page, 'kaksi vahvistusta ennen katkosta');
    assert.equal(beforeCut.confirmedCount, 3);
    const pids = execFileSync('ps', ['-axo', 'pid=,command='], { encoding: 'utf8' }).split('\n')
      .filter(line => line.includes('--user-data-dir=' + profile) && !line.includes('--type='));
    assert.equal(pids.length, 1, 'selaimen pääprosessi löytyy');
    const closed = context.waitForEvent('close');
    process.kill(Number(pids[0].trim().split(/\s+/)[0]), 'SIGKILL');
    await closed;
    context = await launch();
    const watch = await observer(context);
    const diskMirror = await localRaw(watch);
    const disk = JSON.parse(diskMirror);
    const lost = diskMirror !== beforeCut.state.confirmed.raw;
    emit('c3-v2-katkos', {
      mirrorOnDiskRevision: disk?.writeRevision ?? null, mirrorOnDiskCount: count(disk),
      sameAsFirstMirror: diskMirror === flushed, confirmedRevision: beforeCut.confirmedRevision, mirrorLost: lost,
    });
    const after = await pageAt(context, 'A');
    const recovered = await snapshot(after, 'uudelleenkäynnistys');
    assert.equal(recovered.confirmedCount, 3, 'IndexedDB:n vahvistukset säilyivät');
    await answer(after);
    const next = await snapshot(after, 'seuraava tallennus katkoksen jälkeen');
    if (negative && lost) expectBlocked(next, 3);
    else if (!negative) {
      expectSaved(next, 4);
      assert.equal(next.mirrorIsConfirmed, true);
      assert.equal(new Set(ids(next.confirmed)).size, 4, 'jokainen vahvistettu tulos tasan kerran');
      assert.equal(next.kept.length, 0, 'oma vanhempi kopio ei ole ristiriita');
      assert.equal(next.conflictNotice, false);
    }
    emit('c3-v2', { mode: 'sigkill', mirrorLost: lost, blocked: negative && lost && next.confirmedCount === 3 });
  } finally {
    await context?.close().catch(() => undefined);
    await rm(profile, { recursive: true, force: true });
  }
}

/** C3-V2, hallittu muunnelma: oma, behind revisiota vanhempi kopio palautetaan LocalStorageen ilman kaatumista. */
async function v2Controlled(browser, behind) {
  const context = await fixture(await browser.newContext({ serviceWorkers: 'block' }));
  try {
    const page = await pageAt(context, 'A');
    await page.evaluate(key => {
      const set = Storage.prototype.setItem;
      window.mirrors = [];
      Storage.prototype.setItem = function (name, value) {
        set.call(this, name, value);
        if (name === key) window.mirrors.push(value);
      };
    }, trainer);
    while ((await page.evaluate(() => window.mirrors.length)) <= behind) {
      await answer(page);
      await idle(page);
    }
    const mirrors = await page.evaluate(() => window.mirrors);
    const old = mirrors.at(-1 - behind);
    const before = await snapshot(page, 'ennen vanhemman kopion palautusta');
    assert.equal(before.mirrorRevision - JSON.parse(old).writeRevision, behind);
    await (await observer(context)).evaluate(([key, value]) => localStorage.setItem(key, value), [trainer, old]);
    await page.close();
    const after = await pageAt(context, 'B');
    const recovered = await snapshot(after, `oma kopio ${behind} revisiota jäljessä`);
    await answer(after);
    const next = await snapshot(after, 'seuraava tallennus vanhemman kopion jälkeen');
    const expected = before.confirmedCount + 1;
    if (negative) {
      if (behind === 1) assert.equal(next.confirmedCount, expected, 'yksi revisio jäljessä korjautuu jo C3:ssa');
      else expectBlocked(next, before.confirmedCount);
    } else {
      expectSaved(next, expected);
      assert.equal(next.mirrorIsConfirmed, true);
      assert.equal(next.kept.length, 0);
      assert.equal(recovered.mirrorIsConfirmed, true, 'avaus korjasi oman vanhemman kopion');
    }
    emit('c3-v2-hallittu', { behind, blocked: next.confirmedCount === before.confirmedCount });
  } finally { await context.close(); }
}

/** C3-V3: oikea UUSI-01.2 jättää ristiriitaisen orvon aikeen; A päivittää tietokannan versioon 2. */
async function v3(browser, variant) {
  const context = await fixture(await browser.newContext({ serviceWorkers: 'block' }));
  try {
    const old = await pageAt(context, 'U');
    await answer(old);
    await idle(old);
    const base = await local(old);
    assert.equal(count(base), 1);
    await armHeldIntent(old);
    await answer(old);
    await old.waitForFunction(() => window.cut.hit);
    const orphan = await journal(old);
    assert.equal(orphan.intent.revision, base.writeRevision + 1);
    assert.equal(orphan.dbVersion, 1);
    if (variant === 'suljettu') await old.close();
    const owner = await pageAt(context, 'A');
    const upgraded = await journal(owner);
    if (variant === 'auki') {
      // Vanhan välilehden kesken jäänyt kirjoitus yrittää jatkaa suljetulla yhteydellä.
      await old.evaluate(() => window.continuePublication());
      await old.waitForTimeout(500);
      emit('c3-v3-vanha-valilehti', {
        mirrorRevision: (await local(owner))?.writeRevision ?? null,
        oldWarning: await old.getByText(/Selaintallennus|Selaintallennusta/).first().isVisible().catch(() => false),
      });
    }
    const opened = await snapshot(owner, `A avautuu orvon aikeen jälkeen (${variant})`);
    assert.equal(upgraded?.dbVersion ?? opened.state?.dbVersion, 2, 'A päivitti tietokannan versioon 2');
    await answer(owner);
    const next = await snapshot(owner, 'A:n tallennus orvon aikeen jälkeen');
    if (negative) expectBlocked(next, 0);
    else {
      expectSaved(next, 2);
      assert.ok(next.confirmedRevision > orphan.intent.revision, 'uusi revisio ohittaa epäselvän aikeen');
      assert.equal(next.ambiguous?.revision, orphan.intent.revision, 'epäselvän aikeen tunniste säilyy');
      assert.equal(next.ambiguous?.id, orphan.intent.id);
      assert.equal(next.state.intent, undefined, 'aietta ei tulkita onnistuneeksi eikä se estä');
      assert.equal(next.ambiguousNotice, true, 'epäselvästä aikeesta kerrotaan käyttäjälle');
      assert.equal(next.mirrorIsConfirmed, true);
    }
    if (variant === 'auki') {
      // Vanha UUSI-01.2-välilehti ei voi enää kirjoittaa versioon 2 päivitettyyn tietokantaan.
      const before = await journal(owner);
      await answer(old).catch(() => undefined);
      await old.waitForTimeout(2_500);
      const after = await journal(owner);
      assert.deepEqual(after.confirmed, before.confirmed, 'vanha välilehti ei muuttanut vahvistettua sisältöä');
      emit('c3-v3-vanha-kirjoitus', { lockedOut: true, mirrorRevision: (await local(owner))?.writeRevision ?? null });
    }
    emit('c3-v3', { variant, blocked: next.confirmedCount === 0, intent: orphan.intent.revision, next: next.confirmedRevision });
  } finally { await context.close(); }
}

async function armHeldIntent(page, key = trainer) {
  await page.evaluate(key => {
    const put = IDBObjectStore.prototype.put;
    window.cut = { hit: false };
    IDBObjectStore.prototype.put = function (value, name) {
      const req = put.call(this, value, name);
      if (name !== key || window.cut.hit || !value?.intent) return req;
      const original = this.transaction.oncomplete;
      this.transaction.oncomplete = null;
      this.transaction.addEventListener('complete', event => {
        window.cut.hit = event.isTrusted;
        window.continuePublication = () => original.call(event.target, event);
      }, { once: true });
      return req;
    };
  }, key);
}

const browser = await type.launch();
emit('ymparisto', { version: browser.version(), releases: roots });
const run = async (name, task) => {
  if (only && !only.includes(name)) return;
  emit('alkaa', { name });
  await task();
  emit('valmis', { name });
};
try {
  for (const variant of ['jalkeen', 'ennen', 'ennen-peilia']) await run('v1-' + variant, () => v1(browser, variant));
  await run('h-nollaus', () => hAfterReset(browser));
  for (const behind of [1, 2, 3]) await run('v2-hallittu-' + behind, () => v2Controlled(browser, behind));
  for (const variant of ['suljettu', 'auki']) await run('v3-' + variant, () => v3(browser, variant));
} finally { await browser.close(); }
if (engine === 'chromium') await run('v2-sigkill', v2Crash);
emit('pass');
