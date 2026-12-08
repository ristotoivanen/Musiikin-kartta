import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { chromium, firefox, webkit } from 'playwright';
import { expect } from '@playwright/test';

const [a, b, ...options] = process.argv.slice(2);
const engines = { chromium, webkit, firefox };
const selected = options.find(option => option.startsWith('--selain='))?.split('=')[1];
if (!a || !b || selected && !engines[selected]) {
  throw new Error('Anna A- ja B-julkaisuhakemistot sekä vanhoille bundleille --negatiivinen.');
}
const releases = { A: resolve(a), B: resolve(b) };
const negative = options.includes('--negatiivinen');
const wrongId = options.includes('--tunniste');
const key = 'musiikin-kartta:harjoittelu';
const path = '/kitaraharjoittelija.html?vanha=1&kielet=6&alku=0&loppu=0';
const types = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.css': 'text/css' };
const origin = 'https://audit.test';
const url = origin + path;
const observerPath = '/selaintallennuksen-tarkistus';
const start = page => page.getByRole('button', { name: 'Aloita harjoitus', exact: true }).click();
const answer = page => page.locator('.practice-board button[data-string="5"][data-fret="0"]').click();
const read = page => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
const settled = page => page.evaluate(key => navigator.locks.request(key, () => undefined), key);
const ids = data => data.recent.map(r => r.id);
const warning = page => page.getByText('Selaintallennusta ei voitu vahvistaa.', { exact: false });

async function abortReceipt(page) {
  await page.evaluate(key => {
    const put = IDBObjectStore.prototype.put;
    const set = Storage.prototype.setItem;
    window.auditWrites = 0;
    window.auditAborts = 0;
    Storage.prototype.setItem = function (name, value) {
      if (name === key) window.auditWrites++;
      return set.call(this, name, value);
    };
    IDBObjectStore.prototype.put = function (value, name) {
      const request = put.call(this, value, name);
      if (name === key && window.auditWrites === 1 && window.auditAborts === 0) {
        window.auditAborts++;
        this.transaction.abort();
      }
      return request;
    };
  }, key);
}

async function staleRead(page, previous) {
  await page.evaluate(({ key, previous }) => {
    const getIdb = IDBObjectStore.prototype.get;
    const getLocal = Storage.prototype.getItem;
    let active = false;
    window.auditStaleReads = 0;
    Storage.prototype.getItem = function (name) {
      if (active && name === key && window.auditStaleReads === 0) {
        window.auditStaleReads++;
        return JSON.stringify(previous);
      }
      return getLocal.call(this, name);
    };
    IDBObjectStore.prototype.get = function (name) {
      const request = getIdb.call(this, name);
      if (name === key) {
        const onsuccess = Object.getOwnPropertyDescriptor(IDBRequest.prototype, 'onsuccess');
        Object.defineProperty(request, 'onsuccess', {
          set(callback) {
            onsuccess.set.call(this, function (event) {
              active = true;
              try { return callback.call(this, event); } finally { active = false; }
            });
          },
        });
      }
      return request;
    };
  }, { key, previous });
}

async function run(browser, from, to, { fault, stale, operation }) {
  const context = await browser.newContext({ serviceWorkers: 'block' });
  let release = from;
  const open = async (page, version) => {
    release = version;
    await page.goto(url, { waitUntil: 'domcontentloaded' });
  };
  await context.route('**/*', async route => {
    const requested = new URL(route.request().url());
    if (requested.origin !== origin || route.request().method() !== 'GET') return route.abort('blockedbyclient');
    const { pathname } = requested;
    if (pathname === observerPath) {
      return route.fulfill({ contentType: 'text/html; charset=utf-8', body: '<!doctype html><title>Tallennuksen tarkistus</title>' });
    }
    try {
      const body = await readFile(resolve(releases[release], '.' + pathname));
      await route.fulfill({ contentType: types[extname(pathname)] ?? 'application/octet-stream', body });
    } catch { await route.fulfill({ status: 404 }); }
  });
  try {
    const seed = await context.newPage();
    await open(seed, from);
    await start(seed);
    await answer(seed);
    await expect.poll(async () => (await read(seed))?.recent.length).toBe(1);
    await settled(seed);
    const previous = await read(seed);
    const first = await context.newPage();
    const second = await context.newPage();
    await open(first, from);
    await open(second, to);
    await start(second);
    if (operation === 'tulos') await start(first);
    if (fault) await abortReceipt(first);
    if (operation === 'tulos') {
      await answer(first);
    } else {
      await first.getByText('Varmuuskopio ja tietojen poisto', { exact: true }).click();
      first.once('dialog', dialog => dialog.accept());
      if (operation === 'nollaus') {
        await first.getByRole('button', { name: 'Poista harjoitustulokset' }).click();
      } else {
        const backup = { ...previous, recent: previous.recent.map(r => ({ ...r, id: 'varmuuskopion-vastaus' })) };
        await first.locator('input[type="file"]').setInputFiles({
          name: 'varmuuskopio.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(backup)),
        });
      }
    }
    const beforeCount = { tulos: 2, nollaus: 0, palautus: 1 }[operation];
    await expect.poll(async () => (await read(first)).recent.length).toBe(beforeCount);
    if (operation === 'palautus') {
      await expect.poll(async () => ids(await read(first))).toEqual(['varmuuskopion-vastaus']);
    }
    await settled(first);
    if (fault) {
      assert.deepEqual(await first.evaluate(() => [window.auditWrites, window.auditAborts]), [1, 1]);
      // UUSI-01.4: sisältö on vahvistettu IndexedDB:hen, vain peilin kuittaus puuttuu. Käyttäjä näkee eron.
      if (operation !== 'tulos') await expect(negative ? warning(first) : first.getByText('Yhteensopivuuskopio odottaa päivitystä.', { exact: false })).toBeVisible();
    }
    const before = await read(first);
    if (stale) await staleRead(second, wrongId ? { ...previous, writeRevision: before.writeRevision } : previous);
    await answer(second);
    await expect(second.getByTestId('feedback')).toContainText('Oikein');
    await settled(second);
    if (stale) assert.equal(await second.evaluate(() => window.auditStaleReads), 1);
    const next = await context.newPage();
    // Uusi välilehti tarkistaa tallenteen käynnistämättä sovelluksen omaa kopion korjausta.
    await next.goto(origin + observerPath, { waitUntil: 'domcontentloaded' });
    const after = await read(next);
    const check = () => {
      assert.ok(after.writeRevision > before.writeRevision, 'Revisio ei edennyt');
      if (wrongId) {
        assert.equal(before.writeRevision, previous.writeRevision + 1);
        assert.equal(after.writeRevision, before.writeRevision + 1);
        assert.equal(new Set([previous.writeId, before.writeId, after.writeId]).size, 3);
      }
      const expected = [...ids(before), ids(after).at(-1)];
      assert.deepEqual(ids(after), expected, 'Edellisen kirjoituksen vastaukset katosivat tai kahdentuivat');
      assert.equal(new Set(ids(after)).size, expected.length, 'Sama vastaus tallentui kahdesti');
      assert.equal(after.replacedAt, before.replacedAt, 'Nollaus tai palautus kumoutui');
      assert.equal(after.sessions.length, before.sessions.length + 1, 'Harjoituskerta katosi');
      assert.equal(Object.values(after.stats)[0].attempts, expected.length, 'Tilasto ei vastaa kirjauksia');
    };
    return { check, rows: [previous.recent.length, before.recent.length, after.recent.length],
      revisions: [previous.writeRevision, before.writeRevision, after.writeRevision] };
  } finally { await context.close(); }
}

let accepted = 0;
let rejected = 0;
const browsers = selected ? [[selected, engines[selected]]] : [['chromium', chromium], ['webkit', webkit]];
for (const [engine, type] of browsers) {
  for (const [from, to] of [['A', 'B'], ['B', 'A']]) {
    const browser = await type.launch();
    try {
      for (const operation of (wrongId ? ['tulos'] : ['tulos', 'nollaus', ...(negative ? [] : ['palautus'])])) {
        for (const [fault, stale] of (wrongId ? [[true, true]] : [[false, true], [true, false], [true, true]])) {
          const label = { engine, direction: from + ' → ' + to, operation, fault, stale };
          const { check, rows, revisions } = await run(browser, from, to, { fault, stale, operation });
          if (negative && fault && stale) {
            assert.throws(check, assert.AssertionError);
            assert.deepEqual(rows, operation === 'tulos' ? [1, 2, 2] : [1, 0, 2]);
            assert.deepEqual(revisions, [1, 2, 2]);
            rejected++;
          } else {
            check();
            accepted++;
          }
          console.log(JSON.stringify({ ...label, outcome: negative && fault && stale ? 'hylätty' : 'läpi', rows, revisions }));
        }
      }
    } finally { await browser.close(); }
  }
}
const n = browsers.length;
assert.deepEqual([accepted, rejected], wrongId ? [2 * n, 0] : negative ? [8 * n, 4 * n] : [18 * n, 0]);
