import assert from 'node:assert/strict';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { expect } from '@playwright/test';
import { chromium, firefox, webkit } from 'playwright';

const [a, b, engine = 'chromium', mode] = process.argv.slice(2);
const type = { chromium, firefox, webkit }[engine];
if (!a || !b || !type) throw new Error('Anna A ja B sekä chromium, firefox tai webkit. Vanhalle parille --negatiivinen.');
const negative = mode === '--negatiivinen';
const origin = 'https://audit.test';
const dbName = 'musiikin-kartta:tallennusjarjestys';
const trainer = 'musiikin-kartta:harjoittelu';
const riff = 'musiikin-kartta:riffikaiku:v1';
const practice = 'musiikin-kartta:riffikaiku:harjoitus:v1';
const trainerPath = '/kitaraharjoittelija.html?vanha=1&kielet=6&alku=0&loppu=0';
const types = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.css': 'text/css' };
const warning = /Selaintallennusta ei voitu vahvistaa/;
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const emit = (scenario, evidence = {}) => console.log(JSON.stringify({ engine, scenario, ...evidence }));
const start = page => page.getByRole('button', { name: 'Aloita harjoitus', exact: true }).click();
const answer = page => page.locator('.practice-board button[data-string="5"][data-fret="0"]').click();
const feedback = page => expect(page.getByTestId('feedback')).toContainText('Oikein');
const settings = page => page.getByText('Varmuuskopio ja tietojen poisto', { exact: true }).click();
const idle = (page, key = trainer) => page.evaluate(key => navigator.locks.request(key, () => undefined), key);
const local = (page, key = trainer) => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
const count = data => data?.recent?.length ?? 0;
const timeout = { timeout: 12_000 };

async function fixture(context) {
  context.setDefaultTimeout(15_000);
  context.setDefaultNavigationTimeout(20_000);
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin || route.request().method() !== 'GET') return route.abort('blockedbyclient');
    if (url.pathname === '/observer') {
      return route.fulfill({ contentType: 'text/html', body: '<!doctype html><meta charset="utf-8"><title>Storage test</title>' });
    }
    const referer = route.request().headers().referer;
    const release = url.searchParams.get('release') ?? (referer && new URL(referer).searchParams.get('release'));
    if (release !== 'A' && release !== 'B') return route.fulfill({ status: 404 });
    const root = resolve(release === 'A' ? a : b);
    const file = resolve(root, '.' + url.pathname);
    if (!file.startsWith(root + '/')) return route.abort();
    try { return await route.fulfill({ contentType: types[extname(file)] ?? 'application/octet-stream', body: await readFile(file) }); }
    catch { return route.fulfill({ status: 404 }); }
  });
  return context;
}

async function pageAt(context, release = 'A', path = trainerPath) {
  const page = await context.newPage();
  const address = path + (path.includes('?') ? '&' : '?') + 'release=' + release;
  await page.goto(origin + address);
  if (path === trainerPath) await expect(page.getByRole('button', { name: 'Aloita harjoitus', exact: true })).toBeEnabled(timeout);
  return page;
}

async function observer(context) {
  const page = await context.newPage();
  await page.goto(origin + '/observer');
  return page;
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

async function interrupt(page, stage, key = trainer) {
  await page.evaluate(({ key, stage }) => {
    const tx = IDBDatabase.prototype.transaction;
    const set = Storage.prototype.setItem;
    const put = IDBObjectStore.prototype.put;
    window.cut = { hit: false, writes: 0, afterRelease: 0 };
    if (stage === 'before-transaction') {
      IDBDatabase.prototype.transaction = function (...args) {
        if (!window.cut.hit && args[1] === 'readwrite') {
          window.cut.hit = true;
          throw new DOMException('Koe: ennen transaktiota', 'AbortError');
        }
        return tx.apply(this, args);
      };
    }
    Storage.prototype.setItem = function (name, value) {
      if (stage === 'before-mirror' && name === key && !window.cut.hit) {
        window.cut.hit = true;
        throw new DOMException('Koe: ennen kopiota', 'AbortError');
      }
      const result = set.call(this, name, value);
      if (name === key) {
        window.cut.writes++;
        if (stage === 'after-mirror' && !window.cut.hit) {
          window.cut.hit = true;
          throw new DOMException('Koe: kopion jälkeen', 'AbortError');
        }
      }
      return result;
    };
    IDBObjectStore.prototype.put = function (value, name) {
      const req = put.call(this, value, name);
      if (name !== key || window.cut.hit) return req;
      const owner = value.confirmed && !value.confirmed.mirrored || value.intent;
      if (stage === 'during-transaction' && owner || stage === 'before-ack' && value.confirmed?.mirrored) {
        this.transaction.abort();
        window.cut.hit = true;
      }
      if (stage === 'after-commit' && owner) {
        const original = this.transaction.oncomplete;
        this.transaction.oncomplete = null;
        this.transaction.addEventListener('complete', event => {
          window.cut.hit = event.isTrusted;
          window.continuePublication = () => {
            IDBDatabase.prototype.transaction = function (...args) {
              const delayed = tx.apply(this, args);
              if (args[1] === 'readwrite') delayed.addEventListener('complete', () => window.cut.afterRelease++);
              return delayed;
            };
            original.call(event.target, event);
          };
        }, { once: true });
      }
      return req;
    };
  }, { key, stage });
}

async function train(page) {
  await start(page);
  await answer(page);
  await feedback(page);
}

async function verifyTrainer(page, expected) {
  await expect.poll(async () => count(await local(page)), timeout).toBe(expected);
  const data = await local(page);
  const state = await journal(page);
  assert.deepEqual(JSON.parse(state.confirmed.raw), data);
  assert.equal(state.confirmed.revision, data.writeRevision);
  assert.equal(state.confirmed.id, data.writeId);
  assert.match(data.writeId, uuid);
  assert.equal(data.writeRevision > 0, true);
  assert.equal(new Set(data.recent.map(row => row.id)).size, expected);
  assert.equal(new Set(data.sessions.map(row => row.id)).size, expected);
  assert.equal(Object.values(data.stats).reduce((sum, row) => sum + row.attempts, 0), expected);
  return data;
}

async function backupRoundTrip(context, data) {
  const page = await pageAt(context, 'B');
  await settings(page);
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Lataa varmuuskopio', exact: true }).click();
  const backup = await pending;
  const exported = JSON.parse(await readFile(await backup.path(), 'utf8'));
  assert.deepEqual(exported.recent, data.recent);
  assert.deepEqual(exported.sessions, data.sessions);
  assert.deepEqual(exported.stats, data.stats);
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button', { name: 'Poista harjoitustulokset' }).click();
  await expect(page.getByText('Harjoitustulokset poistettu.', { exact: true })).toBeVisible(timeout);
  const reset = await verifyTrainer(page, 0);
  assert.equal(reset.writeRevision, data.writeRevision + 1);
  assert.notEqual(reset.writeId, data.writeId);
  assert.ok(reset.replacedAt);
  await page.locator('input[type=file]').setInputFiles({
    name: 'varmuuskopio.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(exported)),
  });
  await expect(page.getByText('Varmuuskopio palautettu.', { exact: true })).toBeVisible(timeout);
  const restored = await verifyTrainer(page, count(data));
  assert.deepEqual(restored.recent, data.recent);
  assert.deepEqual(restored.sessions, data.sessions);
  assert.equal(restored.writeRevision, reset.writeRevision + 1);
  assert.notEqual(restored.writeId, reset.writeId);
  assert.ok(restored.replacedAt >= reset.replacedAt);
}

async function ownerCut(context, stage, disappear = page => page.close(), seedRelease = 'A') {
  const seed = await pageAt(context, seedRelease);
  await train(seed);
  await idle(seed);
  const previous = await local(seed);
  assert.equal(count(previous), 1);
  const owner = await pageAt(context, seedRelease === 'A' ? 'B' : 'A');
  await start(owner);
  await interrupt(owner, stage);
  await answer(owner);
  await owner.waitForFunction(() => window.cut.hit);
  const trace = await owner.evaluate(() => window.cut);
  const seen = await journal(seed);
  const committed = !['before-transaction', 'during-transaction'].includes(stage);
  assert.equal(count(await local(seed)), ['after-mirror', 'before-ack'].includes(stage) ? 2 : 1);
  if (negative) {
    assert.equal(seen.intent.revision, previous.writeRevision + 1);
    assert.equal(trace.writes, 0);
  } else {
    assert.equal(seen.confirmed.revision, previous.writeRevision + Number(committed));
    assert.equal(count(JSON.parse(seen.confirmed.raw)), 1 + Number(committed));
  }
  await disappear(owner);
  return { previous, seen, committed };
}

async function browserCases(browser) {
  const stages = negative ? ['after-commit'] :
    ['before-transaction', 'during-transaction', 'after-commit', 'before-mirror', 'after-mirror', 'before-ack'];
  for (const stage of stages) {
    emit('start-tab-cut', { stage });
    const context = await fixture(await browser.newContext({ serviceWorkers: 'block' }));
    try {
      const { previous, seen, committed } = await ownerCut(context, stage);
      const next = await pageAt(context, 'A');
      await train(next);
      await idle(next);
      if (negative) {
        await next.getByRole('button', { name: 'Lopeta harjoitus' }).click();
        await expect(next.locator('.progress-panel').getByText(warning)).toBeVisible(timeout);
        assert.equal(count(await local(next)), 1);
        assert.deepEqual((await journal(next)).intent, seen.intent);
        emit('negative-control', { stage, revision: previous.writeRevision, pending: seen.intent.revision });
      } else {
        const data = await verifyTrainer(next, committed ? 3 : 2);
        assert.equal(data.writeRevision, seen.confirmed.revision + 1);
        assert.notEqual(data.writeId, seen.confirmed.id);
        await backupRoundTrip(context, data);
        emit('tab-closed', { stage, committed, next: data.writeRevision, resetAndRestore: true });
      }
    } finally { await context.close(); }
  }
}

async function latePublication(browser) {
  const context = await fixture(await browser.newContext({ serviceWorkers: 'block' }));
  try {
    await context.addInitScript(() => Object.defineProperty(navigator, 'locks', { value: undefined }));
    const first = await pageAt(context, 'A');
    const next = await pageAt(context, 'B');
    await start(first);
    await interrupt(first, 'after-commit');
    await answer(first);
    await first.waitForFunction(() => window.cut.hit);
    await train(next);
    await expect.poll(async () => count(await local(next)), timeout).toBe(2);
    const data = await local(next);
    await first.evaluate(() => window.continuePublication());
    await expect.poll(() => first.evaluate(() => window.cut.afterRelease)).toBe(1);
    assert.equal(await first.evaluate(() => window.cut.writes), 0);
    assert.deepEqual(await verifyTrainer(next, 2), data);
    emit('delayed-publication', { revision: data.writeRevision, id: data.writeId, writesFromDelayed: 0 });
  } finally { await context.close(); }
}

async function concurrency(browser, n, locks) {
  const context = await fixture(await browser.newContext({ serviceWorkers: 'block' }));
  try {
    if (!locks) await context.addInitScript(() => Object.defineProperty(navigator, 'locks', { value: undefined }));
    const pages = [];
    for (let index = 0; index < n; index++) {
      const page = await pageAt(context, index % 2 ? 'B' : 'A');
      await page.evaluate(key => {
        const original = Storage.prototype.setItem;
        window.written = [];
        Storage.prototype.setItem = function (name, value) {
          const result = original.call(this, name, value);
          if (name === key) {
            const data = JSON.parse(value);
            window.written.push([data.writeRevision, data.writeId]);
          }
          return result;
        };
      }, trainer);
      await start(page);
      pages.push(page);
    }
    await Promise.all(pages.map(answer));
    await Promise.all(pages.map(feedback));
    await expect.poll(async () => count(await local(pages[0])), timeout).toBe(n);
    const verify = await pageAt(context, 'B');
    const data = await verifyTrainer(verify, n);
    const writes = (await Promise.all(pages.map(page => page.evaluate(() => window.written)))).flat();
    writes.sort((x, y) => x[0] - y[0]);
    // UUSI-01.4: julkaisu tarkistaa ennen setItemiä, että sen revisio on yhä vahvistettu. Jos toinen välilehti ehti
    // vahvistaa uudemman revision, vanhempaa ei julkaista lainkaan. Jokainen julkaistu revisio on silti vahvistettu,
    // yksilöllinen ja järjestyksessä, ja viimeinen on lopullinen vahvistettu tila.
    const revisions = writes.map(([rev]) => rev);
    assert.ok(revisions.length >= 1 && revisions.every((rev, index) => Number.isInteger(rev) && rev >= 1 && rev <= n && (index === 0 || rev > revisions[index - 1])),
      `julkaistut revisiot ${JSON.stringify(revisions)}`);
    assert.equal(new Set(writes.map(([, id]) => id)).size, writes.length);
    assert.equal(data.writeRevision, n);
    assert.deepEqual(writes.at(-1), [data.writeRevision, data.writeId]);
    emit('concurrent-writers', { n, locks, revisions, skipped: n - revisions.length });
  } finally { await context.close(); }
}

async function blockedDatabase(browser) {
  const context = await fixture(await browser.newContext({ serviceWorkers: 'block' }));
  try {
    const seed = await pageAt(context);
    await train(seed);
    await idle(seed);
    const first = await verifyTrainer(seed, 1);
    const holder = await observer(context);
    const upgrader = await observer(context);
    await holder.evaluate(dbName => new Promise((resolve, reject) => {
      const open = indexedDB.open(dbName, 2);
      open.onerror = () => reject(open.error);
      open.onsuccess = () => {
        window.blocker = open.result;
        // Jätä yhteys tarkoituksella eloon versionvaihtopyynnöstä huolimatta.
        window.blocker.onversionchange = () => { window.observedUpgrade = true; };
        resolve();
      };
    }), dbName);
    await upgrader.evaluate(dbName => new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('IDB:n versionvaihto ei ilmoittanut estosta.')), 8_000);
      const upgrade = indexedDB.open(dbName, 3);
      let blocked = false;
      upgrade.onblocked = () => {
        blocked = true;
        clearTimeout(timer);
        resolve();
      };
      upgrade.onupgradeneeded = () => upgrade.transaction.abort();
      window.upgradeAborted = new Promise((done, fail) => {
        upgrade.onerror = () => {
          clearTimeout(timer);
          if (!blocked) reject(new Error('IDB-versionvaihto ohitti avoimen yhteyden.'));
          if (upgrade.error.name === 'AbortError') done();
          else fail(upgrade.error);
        };
      });
    }), dbName);
    emit('indexeddb-upgrade-blocked', { nativeVersionChange: await holder.evaluate(() => window.observedUpgrade) });
    const tab = await pageAt(context, 'B');
    await train(tab);
    await expect(tab.getByRole('button', { name: 'Lataa vahvistamattomat vastaukset' })).toBeVisible(timeout);
    const downloading = tab.waitForEvent('download');
    await tab.getByRole('button', { name: 'Lataa vahvistamattomat vastaukset' }).click();
    const exported = JSON.parse(await readFile(await (await downloading).path(), 'utf8'));
    assert.equal(exported.results.length, 1);
    assert.notEqual(exported.results[0].result.id, first.recent[0].id);
    assert.deepEqual(await local(tab), first);
    await tab.getByRole('button', { name: 'Lopeta harjoitus' }).click();
    await expect(tab.getByTestId('round-summary')).toBeVisible(timeout);
    await holder.evaluate(() => window.blocker.close());
    await upgrader.evaluate(() => Promise.race([
      window.upgradeAborted,
      new Promise((_, reject) => setTimeout(() => reject(new Error('Estetty versionvaihto ei vapautunut.')), 8_000)),
    ]));
    await tab.getByRole('button', { name: 'Aloita uusi kierros' }).click();
    await answer(tab);
    await feedback(tab);
    await idle(tab);
    const saved = await verifyTrainer(tab, 2);
    assert.ok(!saved.recent.some(row => row.id === exported.results[0].result.id));
    await backupRoundTrip(context, saved);
    emit('indexeddb-block-released', { exportedDrafts: 1, sameProfile: true, revision: saved.writeRevision });
  } finally { await context.close(); }
}

async function legacyIntents(browser) {
  for (const matching of [true, false]) {
    const context = await fixture(await browser.newContext({ serviceWorkers: 'block' }));
    try {
      const prior = await observer(context);
      const legacy = { version: 3, stats: {}, recent: [], sessions: [], writeRevision: 4, writeId: 'legacy-id' };
      await prior.evaluate(({ key, dbName, legacy, matching }) => new Promise((resolve, reject) => {
        localStorage.setItem(key, JSON.stringify(legacy));
        const request = indexedDB.open(dbName, 1);
        request.onerror = () => reject(request.error);
        request.onupgradeneeded = () => request.result.createObjectStore('writes').put({
          intent: { revision: matching ? 4 : 5, id: matching ? 'legacy-id' : 'missing-id' },
        }, key);
        request.onsuccess = () => { request.result.close(); resolve(); };
      }), { key: trainer, dbName, legacy, matching });
      const page = await pageAt(context);
      await train(page);
      await idle(page);
      if (matching) {
        const saved = await verifyTrainer(page, 1);
        assert.equal(saved.writeRevision, 5);
        assert.equal((await journal(page)).intent, undefined);
      } else if (negative) {
        assert.deepEqual(await local(page), legacy);
        assert.deepEqual((await journal(page)).intent, { revision: 5, id: 'missing-id' });
        await expect(page.getByRole('button', { name: 'Lataa vahvistamattomat vastaukset' })).toBeVisible(timeout);
      } else {
        // UUSI-01.4: ristiriitainen vanha aie merkitään näkyvyysrajan jälkeen epäselväksi. Sitä ei poisteta
        // iän perusteella eikä tulkita onnistuneeksi, eikä se estä seuraavia tallennuksia.
        const saved = await verifyTrainer(page, 1);
        assert.equal(saved.writeRevision, 6);
        const state = await journal(page);
        assert.equal(state.intent, undefined);
        assert.deepEqual([state.ambiguous.kind, state.ambiguous.revision, state.ambiguous.id], ['aie', 5, 'missing-id']);
        await page.getByRole('button', { name: 'Lopeta harjoitus' }).click();
        await expect(page.getByTestId('storage-evidence')).toContainText('(revisio 5) jäi epäselväksi', timeout);
        await idle(page);
        const stopped = (await local(page)).writeRevision;
        await expect(page.getByRole('button', { name: 'Lataa vahvistamattomat vastaukset' })).toHaveCount(0);
        await page.getByRole('button', { name: 'Aloita uusi kierros' }).click();
        await answer(page);
        await feedback(page);
        await idle(page);
        const next = await verifyTrainer(page, 2);
        assert.equal(next.writeRevision, stopped + 1);
        assert.equal((await journal(page)).ambiguous.revision, 5);
        await page.getByRole('button', { name: 'Lopeta harjoitus' }).click();
        await idle(page);
        const finished = await verifyTrainer(page, 2);
        const downloading = page.waitForEvent('download');
        await page.getByRole('button', { name: 'Lataa eriävät kopiot' }).click();
        const exported = JSON.parse(await readFile(await (await downloading).path(), 'utf8'));
        assert.deepEqual([exported.type, exported.ambiguous.revision, exported.ambiguous.id], ['eriavat-selaintallenteet', 5, 'missing-id']);
        // Nollaus poistaa myös epäselvän aikeen merkinnän. Palautus ei tuo sitä takaisin.
        await backupRoundTrip(context, finished);
        assert.equal((await journal(page)).ambiguous, undefined);
      }
      emit('legacy-intent', { matching, preserved: true, ambiguous: !matching && !negative });
    } finally { await context.close(); }
  }
}

async function riffCases(browser) {
  for (const [key, mode, release] of [[riff, 'peli', 'A'], [riff, 'peli', 'B'], [practice, 'harjoitus', 'B']]) {
    const context = await fixture(await browser.newContext({ serviceWorkers: 'block' }));
    try {
      const watch = await observer(context);
      if (key === riff) await watch.evaluate(key => localStorage.setItem(key, JSON.stringify({
        version: 1, structure: 'kotitreenit', tutorialDone: true, input: 'board', stats: { mic: {}, board: {} },
      })), riff);
      const path = '/riffikaiku.html?tila=' + mode;
      const first = await pageAt(context, release, path);
      if (mode === 'peli') {
        if (release === 'A') {
          await first.getByRole('button', { name: /Virtuaalikitara/ }).click();
          await first.getByTestId('listen').click();
        } else {
          await first.locator('.riff-play-button').click();
          await first.getByRole('button', { name: 'Nyt riffataan!' }).click();
        }
        await expect(first.getByTestId('riff-status')).toContainText('Sinun vuorosi', timeout);
        await idle(first, key);
        await interrupt(first, 'after-commit', key);
        for (const fret of [0, 1, 3, 1]) {
          await first.locator(`.riff-board .practice-board button[data-string="1"][data-fret="${fret}"]`).click();
        }
      } else {
        await first.locator('.riff-set-item').filter({ hasText: 'Ensimmäinen kaiku' }).click();
        await idle(first, key);
        await interrupt(first, 'after-commit', key);
        await first.getByTestId('mark-practiced').click();
      }
      await first.waitForFunction(() => window.cut.hit);
      const seen = (await journal(watch, key)).confirmed;
      assert.equal((await first.evaluate(() => window.cut)).writes, 0);
      assert.notEqual((await local(watch, key))?.writeId, seen.id);
      await first.close();
      const next = await pageAt(context, 'B', path);
      await expect.poll(async () => (await local(next, key))?.writeId, timeout).toBe(seen.id);
      const published = await local(next, key);
      assert.deepEqual(published, JSON.parse(seen.raw));
      if (key === riff) {
        assert.equal(published.results.length, 1);
        assert.equal(published.stats.board['b-kaari'].best, 0);
      } else {
        assert.ok(published.marked['b-kaari']);
        await next.locator('.riff-set-item').filter({ hasText: 'Kaksi samaa' }).click();
        await next.getByTestId('mark-practiced').click();
        await expect.poll(async () => Object.keys((await local(next, key)).marked).length, timeout).toBe(2);
      }
      emit('riff-recovery', { release, mode, revision: seen.revision, id: seen.id });
    } finally { await context.close(); }
  }
}

async function processRestart() {
  const profile = await mkdtemp(join(tmpdir(), '225-keskeytys-chromium-'));
  const launch = async () => fixture(await chromium.launchPersistentContext(profile, { serviceWorkers: 'block' }));
  let context;
  try {
    // Sulje ensimmäinen prosessi normaalisti, jotta lähtötilan näkyvä kopio on jo levyllä.
    context = await launch();
    const base = await pageAt(context);
    await train(base);
    await idle(base);
    await verifyTrainer(base, 1);
    await context.close();
    context = await launch();
    const next = await pageAt(context, 'B');
    await start(next);
    await interrupt(next, 'after-commit');
    await answer(next);
    await next.waitForFunction(() => window.cut.hit);
    const before = (await journal(await observer(context))).confirmed;
    assert.equal(count(await local(next)), 1);
    const candidates = execFileSync('ps', ['-axo', 'pid=,command='], { encoding: 'utf8' }).split('\n')
      .filter(line => line.includes('--user-data-dir=' + profile) && line.includes('--remote-debugging-pipe') && !line.includes('--type='));
    assert.equal(candidates.length, 1);
    const closed = context.waitForEvent('close');
    process.kill(Number(candidates[0].trim().split(/\s+/)[0]), 'SIGKILL');
    await closed;
    context = await launch();
    const after = await pageAt(context);
    const repaired = await verifyTrainer(after, 2);
    assert.equal(repaired.writeId, before.id);
    await train(after);
    await idle(after);
    const data = await verifyTrainer(after, 3);
    await backupRoundTrip(context, data);
    emit('process-restarted', { signal: 'SIGKILL', recovered: before.revision, next: data.writeRevision });
  } finally {
    await context?.close().catch(() => undefined);
    await rm(profile, { recursive: true, force: true });
  }
}

const browser = await type.launch();
emit('environment', { version: browser.version(), negative });
try {
  await browserCases(browser);
  if (!negative) {
    await latePublication(browser);
    emit('start-indexeddb-block');
    await blockedDatabase(browser);
    emit('start-legacy-intents');
    await legacyIntents(browser);
    for (const n of [2, 3]) for (const locks of [true, false]) await concurrency(browser, n, locks);
    emit('start-riff-recovery');
    await riffCases(browser);
  }
} finally { await browser.close(); }
if (!negative && engine === 'chromium') await processRestart();
emit('pass');
