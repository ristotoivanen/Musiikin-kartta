// #225 UUSI-01.5: V-poisto ja E3-K! oikeilla H-, A- ja B-julkaisuilla käyttöliittymän kautta.
//
//   node tools/julkaisu/koesta-poisto-ja-nollaus.mjs H A B chromium|firefox|webkit [--negatiivinen] [--vain=tunniste,...]
//
// H = historiallinen main-julkaisu (kirjoittaa LocalStorageen ilman leimoja), A ja B = koeteltavat julkaisut.
// --negatiivinen odottaa korjaamattoman UUSI-01.4:n käytöstä (A c1bc30cb, B 4660d8aa) ja todentaa, että koe havaitsee
// V-poiston ja E3-K!:n. Jokainen havainto tulostetaan JSON-rivinä. Mallin vastaesimerkit:
// docs/qa/225-uusi014-mallivarmennus/vastaesimerkit/u14-v-poisto-u-poisto.json (21 askelta) ja
// u14-e3-k-oma-nollauksen-julkaisu-kesken-u-nollaus-keskeytys.json (15 askelta).
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { expect } from '@playwright/test';
import { chromium, firefox, webkit } from 'playwright';

const args = process.argv.slice(2);
const options = args.filter(arg => arg.startsWith('--'));
const [h, a, b, engine = 'chromium'] = args.filter(arg => !arg.startsWith('--'));
const type = { chromium, firefox, webkit }[engine];
if (!h || !a || !b || !type) throw new Error('Anna H, A ja B sekä chromium, firefox tai webkit.');
const negative = options.includes('--negatiivinen');
const only = options.find(arg => arg.startsWith('--vain='))?.slice(7).split(',');
const roots = { H: resolve(h), A: resolve(a), B: resolve(b) };
const origin = 'https://audit.test';
const dbName = 'musiikin-kartta:tallennusjarjestys';
const trainer = 'musiikin-kartta:harjoittelu';
const trainerPath = '/kitaraharjoittelija.html?vanha=1&kielet=6&alku=0&loppu=0';
const types = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml' };
const warning = /Selaintallennusta ei voitu vahvistaa/;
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

const start = page => page.getByRole('button', { name: /^Aloita (harjoitus|uusi kierros)$/ });
const board = page => page.locator('.practice-board button[data-string="5"][data-fret="0"]');
const idle = (page, key = trainer) => page.evaluate(key => navigator.locks.request(key, () => undefined), key);
const local = (page, key = trainer) => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
const localRaw = (page, key = trainer) => page.evaluate(key => localStorage.getItem(key), key);
const pending = page => page.evaluate(async key => (await navigator.locks.query()).pending?.filter(lock => lock.name === key).length ?? 0, trainer);

async function pageAt(context, release, { wait = true } = {}) {
  const page = await context.newPage();
  page.dialogs = [];
  page.on('dialog', dialog => { page.dialogs.push(dialog.message()); void dialog.accept(); });
  await page.goto(origin + trainerPath + '&release=' + release);
  if (wait) await expect(start(page)).toBeEnabled(timeout);
  return page;
}

async function observer(context) {
  const page = await context.newPage();
  await page.goto(origin + '/observer');
  return page;
}

/** Yksi vastaus omana kierroksenaan (kuten koesta-peiliristiriita.mjs). */
async function answer(page) {
  await start(page).click();
  await expect(board(page)).toBeEnabled(timeout);
  const feedback = page.getByTestId('feedback');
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
      const tx = db.transaction('writes', 'readonly');
      const req = tx.objectStore('writes').get(key);
      tx.oncomplete = () => { db.close(); resolve(req.result); };
      tx.onabort = () => { db.close(); reject(tx.error); };
    };
  }), { key, dbName });
}

async function uiTotal(page) {
  const text = await page.locator('.progress-panel').innerText();
  const match = text.match(/(\d+) vastattua kysymystä/);
  return match ? Number(match[1]) : 0;
}

/** Tila tarkkailijasta (ei sovelluksen lukkoa) ja valinnaisesti näkyvä ilmoitus sivulta. */
async function snapshot(watch, label, page) {
  const state = await journal(watch);
  const raw = await localRaw(watch);
  const confirmed = state?.confirmed ? JSON.parse(state.confirmed.raw) : undefined;
  const evidence = {
    label,
    confirmedCount: count(confirmed),
    mirrorIsConfirmed: !!state?.confirmed && raw === state.confirmed.raw,
    kept: (state?.kept ?? []).map(entry => ({ reason: entry.reason, count: count(JSON.parse(entry.raw)) })),
    knownCount: state?.known?.length ?? 0,
  };
  if (page) {
    const panel = page.locator('.progress-panel');
    evidence.warning = await panel.getByText(warning).isVisible().catch(() => false);
    evidence.notice = await panel.getByTestId('storage-evidence').innerText().catch(() => '');
    evidence.uiTotal = await uiTotal(page);
  }
  emit('havainto', evidence);
  return { state, raw, confirmed, ...evidence };
}

async function openSettings(page) {
  const summary = page.getByText('Varmuuskopio ja tietojen poisto', { exact: true });
  if (!await page.locator('details:has(> summary:text-is("Varmuuskopio ja tietojen poisto"))').evaluate(node => node.open)) await summary.click();
}

/** A tallentaa, H kirjoittaa, A tallentaa: A:n ilmoituksessa on H:n ensimmäinen arvo kopiona. */
async function noticeWithFirstCopy(context) {
  const watch = await observer(context);
  const owner = await pageAt(context, 'A');
  await answer(owner);
  await idle(owner);
  const hTab = await pageAt(context, 'H');
  await answer(hTab);
  await expect.poll(async () => (await local(hTab))?.writeRevision ?? 'leimaton', timeout).toBe('leimaton');
  const first = await local(hTab);
  await answer(owner);
  await idle(owner);
  const shown = await snapshot(watch, 'A näyttää yhden kopion', owner);
  assert.equal(shown.kept.length, 1, 'H:n ensimmäinen arvo on kopiona');
  assert.match(shown.notice, /1 kpl/, 'ilmoitus näyttää yhden kopion');
  return { watch, owner, hTab, first };
}

/** H kirjoittaa toisen eriävän arvon. */
async function secondHWrite(hTab, first) {
  await answer(hTab);
  await expect.poll(async () => ids(await local(hTab)).length, timeout).toBeGreaterThan(count(first));
  return local(hTab);
}

function expectSecondKept(after, second) {
  if (negative) {
    assert.equal(after.kept.length, 0, 'vanha forgetKept poisti myös näyttämisen jälkeen talletetun kopion');
    return;
  }
  assert.equal(after.kept.length, 1, 'näyttämisen jälkeen talletettu kopio säilyi');
  assert.deepEqual(ids(JSON.parse(after.state.kept[0].raw)), ids(second), 'säilynyt kopio on H:n toinen kirjoitus');
}

/** V-poisto: A:n ilmoitus on vanhentunut, kun toinen välilehti on tallettanut H:n uuden arvon. */
async function vPoistoStale(browser) {
  const context = await fixture(await browser.newContext({ serviceWorkers: 'block' }));
  try {
    const { watch, owner, hTab, first } = await noticeWithFirstCopy(context);
    const second = await secondHWrite(hTab, first);
    const other = await pageAt(context, 'B');
    const both = await snapshot(watch, 'B talletti H:n toisen arvon', other);
    assert.equal(both.kept.length, 2);
    // A:n ilmoitus näyttää yhä yhden kopion. Käyttäjä vahvistaa sen poiston.
    await owner.getByRole('button', { name: 'Poista eriävät kopiot', exact: true }).click();
    await idle(owner);
    const after = await snapshot(watch, 'A poisti näytetyt kopiot', owner);
    expectSecondKept(after, second);
    if (!negative) {
      assert.match(owner.dialogs.at(-1), /poistetaanko tallessa oleva eriävä kopio/, 'vahvistus kertoo yhden kopion');
      assert.match(after.notice, /1 kpl/, 'jäljelle jäänyt kopio näkyy uudessa ilmoituksessa');
      assert.equal(after.confirmedCount, 2);
    }
    emit('v-poisto-vanhentunut', { removedUnseen: after.kept.length === 0, dialog: owner.dialogs.at(-1) });
  } finally { await context.close(); }
}

/** V-poisto, mallin 21 askelta: A:n poisto odottaa lukkoa, B on jonossa ensin ja tallettaa H:n välissä kirjoittaman arvon. */
async function vPoistoQueued(browser) {
  const context = await fixture(await browser.newContext({ serviceWorkers: 'block' }));
  try {
    const { watch, owner, hTab, first } = await noticeWithFirstCopy(context);
    await watch.evaluate(key => new Promise(ready => {
      void navigator.locks.request(key, () => new Promise(release => { ready(); window.release = release; }));
    }), trainer);
    const other = await pageAt(context, 'B', { wait: false });
    await expect.poll(() => pending(watch), timeout).toBeGreaterThanOrEqual(1);
    const before = await pending(watch);
    await owner.getByRole('button', { name: 'Poista eriävät kopiot', exact: true }).click();
    await expect.poll(() => pending(watch), timeout).toBe(before + 1);
    const second = await secondHWrite(hTab, first);
    await watch.evaluate(() => window.release());
    await expect(start(other)).toBeEnabled(timeout);
    await idle(owner);
    const after = await snapshot(watch, 'jonossa ollut poisto valmis', owner);
    expectSecondKept(after, second);
    emit('v-poisto-jonossa', { removedUnseen: after.kept.length === 0, queuedBefore: before });
  } finally { await context.close(); }
}

/** Vika nollauksen vahvistuksen ja julkaisun väliin. */
async function armReset(page, fault) {
  await page.evaluate(({ key, fault }) => {
    window.cut = { hit: false };
    if (fault === 'kiintio') {
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = function (name, value) {
        if (name === key) { window.cut.hit = true; throw new DOMException('Koe: tallennustila täynnä', 'QuotaExceededError'); }
        return set.call(this, name, value);
      };
      return;
    }
    if (fault === 'lukuvirhe') {
      const get = Storage.prototype.getItem;
      Storage.prototype.getItem = function (name) {
        if (name === key && !window.cut.restore) { window.cut.hit = true; throw new DOMException('Koe: LocalStorage ei vastaa', 'UnknownError'); }
        return get.call(this, name);
      };
      return;
    }
    const put = IDBObjectStore.prototype.put;
    const transaction = IDBDatabase.prototype.transaction;
    IDBObjectStore.prototype.put = function (value, name) {
      const request = put.call(this, value, name);
      if (name !== key || window.cut.armed || !(value?.confirmed && !value.confirmed.mirrored)) return request;
      window.cut.armed = true;
      if (fault === 'sulje') {
        // Vahvistus valmistuu, mutta julkaisua ei aloiteta: välilehti suljetaan tässä kohdassa.
        const original = this.transaction.oncomplete;
        this.transaction.oncomplete = null;
        this.transaction.addEventListener('complete', event => { window.cut.hit = event.isTrusted; void original; }, { once: true });
      } else {
        // Seuraava transaktio (julkaisu) keskeytetään.
        IDBDatabase.prototype.transaction = function (...args) {
          IDBDatabase.prototype.transaction = transaction;
          const tx = transaction.apply(this, args);
          window.cut.hit = true;
          queueMicrotask(() => tx.abort());
          return tx;
        };
      }
      return request;
    };
  }, { key: trainer, fault });
}

/** E3-K!: H kirjoittaa ennen nollausta, nollauksen julkaisu ei valmistu, seuraava välilehti julkaisee. */
async function e3k(browser, fault) {
  const context = await fixture(await browser.newContext({ serviceWorkers: 'block' }));
  try {
    const watch = await observer(context);
    const owner = await pageAt(context, 'A');
    await answer(owner);
    await answer(owner);
    await idle(owner);
    const hTab = await pageAt(context, 'H');
    await answer(hTab);
    await expect.poll(async () => (await local(hTab))?.writeRevision ?? 'leimaton', timeout).toBe('leimaton');
    const preReset = await localRaw(hTab);
    await hTab.close();
    assert.equal(count(JSON.parse(preReset)), 3, 'H:n arvossa on kaksi nollattavaa tulosta ja yksi oma');
    await openSettings(owner);
    await armReset(owner, fault);
    await owner.getByRole('button', { name: 'Poista harjoitustulokset' }).click();
    await owner.waitForFunction(() => window.cut.hit, null, timeout);
    if (fault === 'sulje') await owner.close();
    else await idle(owner);
    const cut = await snapshot(watch, `nollaus vahvistui, julkaisu jäi kesken (${fault})`);
    assert.equal(cut.confirmedCount, 0, 'nollaus on vahvistettu');
    assert.equal(cut.raw, preReset, 'peili on yhä nollausta edeltävä H:n arvo');
    assert.equal(cut.kept.length, 0, 'nollaus poisti kopiot');
    const next = await pageAt(context, 'B');
    const opened = await snapshot(watch, 'seuraava välilehti julkaisi', next);
    if (negative) {
      assert.equal(opened.kept.length, 1, 'korjaamaton UUSI-01.4 tallettaa nollausta edeltävän arvon kopioksi');
      assert.equal(opened.state.kept[0].raw, preReset);
    } else {
      assert.equal(opened.kept.length, 0, 'nollausta edeltävää arvoa ei talletettu kopioksi');
      assert.equal(opened.mirrorIsConfirmed, true, 'peili korjattiin nollattuun tilaan');
      assert.equal(opened.notice, '', 'ei ilmoitusta eriävästä kopiosta');
      assert.equal(opened.uiTotal, 0);
    }
    await answer(next);
    const saved = await snapshot(watch, 'tallennus nollauksen jälkeen', next);
    assert.equal(saved.confirmedCount, 1, 'nollaus ei estä uutta tallennusta');
    assert.equal(saved.warning, false);
    emit('e3-k', { fault, preResetCopy: opened.kept.length > 0, knownCount: cut.knownCount });
  } finally { await context.close(); }
}

/** E3-K!-jäännös: nollauksen vahvistuksessa LocalStorage-lukuvirhe. UUSI-01.5 hylkää nollauksen, UUSI-01.6 kertoo siitä. */
async function e3kRead(browser) {
  const context = await fixture(await browser.newContext({ serviceWorkers: 'block' }));
  try {
    const watch = await observer(context);
    const owner = await pageAt(context, 'A');
    await answer(owner);
    await idle(owner);
    const hTab = await pageAt(context, 'H');
    await answer(hTab);
    await expect.poll(async () => (await local(hTab))?.writeRevision ?? 'leimaton', timeout).toBe('leimaton');
    await hTab.close();
    await openSettings(owner);
    await armReset(owner, 'lukuvirhe');
    await owner.getByRole('button', { name: 'Poista harjoitustulokset' }).click();
    await owner.waitForFunction(() => window.cut.hit, null, timeout);
    await idle(owner);
    const failed = await snapshot(watch, 'nollaus lukuvirheen aikana', owner);
    let shown = '';
    if (negative) {
      await owner.evaluate(() => { window.cut.restore = true; });
      assert.equal(failed.confirmedCount, 0, 'korjaamaton UUSI-01.4 nollaa ilman peilin lukua');
    } else {
      assert.equal(failed.confirmedCount, 1, 'nollausta ei vahvistettu ilman peilin lukua');
      // UUSI-01.6, Y1: oma ilmoitus nollauksen hylkäyksestä, ei yleistä tallennusvaroitusta.
      const note = owner.getByTestId('progress-note');
      await expect(note).toContainText('Tuloksia ei poistettu', timeout);
      shown = await note.innerText();
      for (const part of ['Aiemmat tiedot ovat ennallaan.', 'Voit yrittää nollausta uudelleen.', 'Jos virhe toistuu']) {
        assert.ok(shown.includes(part), `ilmoitus kertoo: ${part}`);
      }
      await owner.evaluate(() => { window.cut.restore = true; });
      await owner.getByRole('button', { name: 'Poista harjoitustulokset' }).click();
      await expect(note).toHaveText('Harjoitustulokset poistettu.', timeout);
      await idle(owner);
      const retried = await snapshot(watch, 'nollaus uudelleen ilman vikaa', owner);
      assert.equal(retried.confirmedCount, 0);
      assert.equal(retried.mirrorIsConfirmed, true);
      assert.equal(retried.kept.length, 0);
    }
    emit('e3-k-lukuvirhe', { resetWithoutRead: failed.confirmedCount === 0, note: shown });
  } finally { await context.close(); }
}

/**
 * E3-K!, oikea kaatuminen (vain Chromium, pysyvä profiili): nollaus valmistuu, selainprosessi tapetaan ennen kuin
 * LocalStorage on levyllä. Levylle jää nollausta edeltävä H:n arvo. Seuraava käynnistys julkaisee.
 */
async function e3kCrash() {
  const profile = await mkdtemp(join(tmpdir(), '225-e3k-chromium-'));
  const launch = async () => fixture(await chromium.launchPersistentContext(profile, { serviceWorkers: 'block' }));
  let context;
  try {
    context = await launch();
    const owner = await pageAt(context, 'A');
    await answer(owner);
    await answer(owner);
    await idle(owner);
    const hTab = await pageAt(context, 'H');
    await answer(hTab);
    await expect.poll(async () => (await local(hTab))?.writeRevision ?? 'leimaton', timeout).toBe('leimaton');
    const preReset = await localRaw(hTab);
    await hTab.close();
    // Chromium vie LocalStoragen levylle ajastimella. Odotetaan, että H:n arvo ehtii levylle.
    await owner.waitForTimeout(15_000);
    await openSettings(owner);
    await owner.getByRole('button', { name: 'Poista harjoitustulokset' }).click();
    await idle(owner);
    const reset = await snapshot(owner, 'nollaus valmis ennen katkosta');
    assert.equal(reset.confirmedCount, 0);
    assert.equal(reset.mirrorIsConfirmed, true, 'nollauksen julkaisu korjasi peilin muistissa');
    const pids = execFileSync('ps', ['-axo', 'pid=,command='], { encoding: 'utf8' }).split('\n')
      .filter(line => line.includes('--user-data-dir=' + profile) && !line.includes('--type='));
    assert.equal(pids.length, 1, 'selaimen pääprosessi löytyy');
    const closed = context.waitForEvent('close');
    process.kill(Number(pids[0].trim().split(/\s+/)[0]), 'SIGKILL');
    await closed;
    context = await launch();
    const watch = await observer(context);
    const disk = await localRaw(watch);
    const lost = disk !== reset.state.confirmed.raw;
    emit('e3-k-sigkill-katkos', { mirrorOnDiskIsPreReset: disk === preReset, mirrorLost: lost });
    const next = await pageAt(context, 'B');
    const opened = await snapshot(watch, 'uudelleenkäynnistys julkaisi', next);
    assert.equal(opened.confirmedCount, 0, 'nollaus säilyi IndexedDB:ssä');
    if (lost && disk === preReset) {
      if (negative) assert.equal(opened.kept.length, 1, 'korjaamaton UUSI-01.4 tallettaa nollausta edeltävän arvon kopioksi');
      else {
        assert.equal(opened.kept.length, 0, 'nollausta edeltävää arvoa ei talletettu kopioksi');
        assert.equal(opened.mirrorIsConfirmed, true);
        assert.equal(opened.notice, '');
      }
    }
    emit('e3-k-sigkill', { mirrorLost: lost, diskWasPreReset: disk === preReset, preResetCopy: opened.kept.length > 0 });
  } finally {
    await context?.close().catch(() => undefined);
    await rm(profile, { recursive: true, force: true });
  }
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
  await run('v-poisto-vanhentunut', () => vPoistoStale(browser));
  await run('v-poisto-jonossa', () => vPoistoQueued(browser));
  for (const fault of ['sulje', 'keskeytys', 'kiintio']) await run('e3-k-' + fault, () => e3k(browser, fault));
  await run('e3-k-lukuvirhe', () => e3kRead(browser));
} finally { await browser.close(); }
if (engine === 'chromium') await run('e3-k-sigkill', e3kCrash);
emit('pass');
