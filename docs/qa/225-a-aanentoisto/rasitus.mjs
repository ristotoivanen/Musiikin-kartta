// D2-soittimen rasituskoe (#225 A). Pohja: #224 bc400ee5, docs/qa/issue9-d2-production/stress.mjs.
// Lisätty: nopeat kelaukset, kymmenen taustakäyntiä (konteksti uusitaan) ja poistumisen jälkeinen tarkistus.
// Käyttö: palvele repo (esim. python3 -m http.server 8766) ja aja node docs/qa/225-a-aanentoisto/rasitus.mjs http://127.0.0.1:8766
// Vain Chromium ja Web Audio ilman äänilähtöä: ei kerro iPhonen muistista eikä kuuluvasta äänestä.
import assert from 'node:assert/strict';
import { chromium, devices, expect } from '@playwright/test';

const origin = new URL(process.argv[2] ?? 'http://127.0.0.1:8766');
const passage = Number(process.env.D2_STRESS_SECONDS ?? 180);
assert(passage >= 60 && passage <= 200);
const browser = await chromium.launch({ args: ['--mute-audio', '--disable-audio-output'] });
try {
  const page = await browser.newPage(devices['Desktop Chrome']);
  await page.addInitScript(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => window.piilossa === true });
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (window.piilossa ? 'hidden' : 'visible') });
    const create = AudioContext.prototype.createBufferSource;
    const disconnect = AudioBufferSourceNode.prototype.disconnect;
    const close = AudioContext.prototype.close;
    const opened = AudioContext.prototype.createGain;
    const contexts = new WeakSet();
    let created = 0;
    let closed = 0;
    let active = 0;
    const connected = new WeakSet();
    AudioContext.prototype.createGain = function (...args) {
      if (!contexts.has(this)) {
        contexts.add(this);
        created++;
      }
      return opened.apply(this, args);
    };
    AudioContext.prototype.close = async function (...args) {
      await close.apply(this, args);
      closed++;
    };
    AudioContext.prototype.createBufferSource = function (...args) {
      const source = create.apply(this, args);
      active++;
      connected.add(source);
      return source;
    };
    AudioBufferSourceNode.prototype.disconnect = function (...args) {
      if (connected.delete(this)) active--;
      return disconnect.apply(this, args);
    };
    window.d2Resources = () => ({ created, closed, active });
  });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  const heap = async () => {
    await cdp.send('HeapProfiler.collectGarbage');
    const { metrics } = await cdp.send('Performance.getMetrics');
    return metrics.find(metric => metric.name === 'JSHeapUsedSize').value;
  };
  const snapshot = () => page.evaluate(() => {
    const player = window.__kappaleD1?.player;
    return { ...window.d2Resources(), bytes: player?.bufferBytes ?? 0, at: player?.position() ?? 0,
      playing: player?.playing ?? false, problems: player?.events.filter(event =>
        ['alivuoto', 'virhe', 'allas-taynna', 'pala-lyhyt'].includes(event.kind)) ?? [] };
  });
  await page.goto(new URL('/kitaraharjoittelija.html', origin).href);
  await page.getByRole('button', { name: /Kappaleharjoittelu/ }).click();
  const play = page.locator('.song-play');
  const loop = page.getByLabel('Soita looppina');
  const seek = page.getByRole('slider', { name: 'Siirry kappaleessa' });
  const version = page.getByRole('combobox', { name: 'Versio' });
  const initialHeap = await heap();
  await play.click();
  await expect(play).toHaveText(/Tauko/, { timeout: 30000 });
  await expect.poll(async () => (await snapshot()).at, { timeout: 15000 }).toBeGreaterThan(1);
  const checkpoints = [];
  for (const at of [30, 60, 90, 120, 150, 180].filter(value => value < passage).concat(passage)) {
    await expect.poll(async () => (await snapshot()).at, { timeout: 45000, intervals: [250] }).toBeGreaterThan(at);
    const checkpoint = await snapshot();
    assert.equal(checkpoint.playing, true);
    assert.deepEqual(checkpoint.problems, []);
    assert(checkpoint.bytes <= 4 * 3 * 480000 * 2 * 4);
    checkpoints.push({ ...checkpoint, heap: await heap() });
    console.log(JSON.stringify(checkpoints.at(-1)));
  }
  await loop.check();
  for (let cycle = 0; cycle < 6; cycle++) {
    await seek.fill('210');
    await expect.poll(async () => (await snapshot()).at).toBeGreaterThan(210);
    await expect.poll(async () => (await snapshot()).at).toBeLessThan(3);
  }
  for (let count = 0; count < 15; count++) {
    await play.click();
    await expect(play).toHaveText(/Soita kappale/);
    await expect.poll(async () => (await snapshot()).active).toBe(0);
    await play.click();
    await expect(play).toHaveText(/Tauko/);
  }
  for (let count = 0; count < 10; count++) {
    await version.selectOption(count % 2 ? 'normal' : 'acoustic');
    await expect(play).toHaveText(/Soita kappale/);
    await expect.poll(async () => (await snapshot()).active).toBe(0);
    await play.click();
    await expect(play).toHaveText(/Tauko/, { timeout: 30000 });
    await expect.poll(async () => (await snapshot()).at, { timeout: 15000 }).toBeGreaterThan(0.1);
    const state = await snapshot();
    assert.deepEqual(state.problems, []);
    assert(state.bytes <= 4 * 3 * 480000 * 2 * 4);
  }
  await loop.uncheck();
  for (const at of [10, 180, 40, 120, 5, 200, 70, 150, 20, 90, 33, 166, 7, 111, 55, 188, 2, 140, 77, 60]) await seek.fill(String(at));
  await expect.poll(async () => (await snapshot()).at, { timeout: 15000 }).toBeGreaterThan(60);
  assert((await snapshot()).at < 70);
  assert((await snapshot()).bytes <= 4 * 3 * 480000 * 2 * 4);
  const beforeBackground = await heap();
  for (let count = 0; count < 10; count++) {
    const before = (await snapshot()).at;
    await page.evaluate(() => { window.piilossa = true; document.dispatchEvent(new Event('visibilitychange')); });
    await expect(play).toHaveText(/Soita kappale/);
    await expect.poll(async () => (await snapshot()).active).toBe(0);
    await page.evaluate(() => { window.piilossa = false; document.dispatchEvent(new Event('visibilitychange')); });
    await play.click();
    await expect(play).toHaveText(/Tauko/, { timeout: 30000 });
    await expect.poll(async () => (await snapshot()).at, { timeout: 15000 }).toBeGreaterThan(before);
    const state = await snapshot();
    assert.deepEqual(state.problems, []);
    assert.equal(state.created - state.closed, 1);
    assert(state.bytes <= 4 * 3 * 480000 * 2 * 4);
  }
  const afterBackground = await heap();
  await page.getByRole('button', { name: '← Oppimispolut' }).click();
  await expect.poll(snapshot).toMatchObject({ active: 0, bytes: 0, created: 11, closed: 11, playing: false });
  console.log(JSON.stringify({ initialHeap, beforeBackground, afterBackground, finalHeap: await heap(), loops: 6, pauses: 15, versions: 10,
    seeks: 20, backgrounds: 10, teardown: await snapshot() }));
} finally {
  await browser.close();
}
