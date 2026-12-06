import { test, expect } from '@playwright/test';

import { open, playButton, RATES, warmUp, type TestWindow } from '../tests/e2e/fixtures/d2-saumat-sivu';

/**
 * #225 L5.3 (tutkimus, ei yhdistetä): AudioContextin pääsäikeen kellon päivityskäyttäytyminen D2-soiton aikana.
 * 3 s tiheää näytteistystä (MessageChannel): jokaisesta currentTime-muutoksesta kellon harppaus (kehyksinä) ja
 * seinäkellon väli. Lisäksi baseLatency/outputLatency ja getOutputTimestamp. Kuorma L5_KUORMA kuten saumatesteissä.
 */
for (const rate of RATES) {
  test(`kellon päivitysväli ${rate}`, async ({ page, browserName }, testInfo) => {
    await open(page, rate);
    await warmUp(page, rate);
    await playButton(page).click();
    await expect(playButton(page)).toHaveText(/Tauko/);
    const tulos = await page.evaluate(async () => {
      const { context } = (window as unknown as TestWindow).__kappaleD1;
      const yieldTask = () => new Promise(resolve => { const c = new MessageChannel(); c.port1.onmessage = resolve; c.port2.postMessage(0); });
      const steps: [number, number][] = [];
      let last = context.currentTime, lastWall = performance.now(), reads = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 3000) {
        await yieldTask();
        reads++;
        const c = context.currentTime;
        if (c !== last) {
          const w = performance.now();
          steps.push([Math.round((c - last) * context.sampleRate), Math.round((w - lastWall) * 10) / 10]);
          last = c; lastWall = w;
        }
      }
      const stamp = context.getOutputTimestamp?.();
      return { reads, steps, baseLatency: context.baseLatency, outputLatency: context.outputLatency,
        stamp: stamp ? { contextTime: stamp.contextTime, performanceTime: stamp.performanceTime, currentTime: context.currentTime, now: performance.now() } : null };
    });
    await playButton(page).click();
    const frames = tulos.steps.map(s => s[0]).sort((a, b) => a - b);
    const q = (p: number) => frames[Math.min(frames.length - 1, Math.floor(p * (frames.length - 1)))];
    const yhteenveto = { selain: browserName, rate, kuorma: process.env.L5_KUORMA ?? '', lukuja: tulos.reads, muutoksia: frames.length,
      harppausKehyksina: { min: frames[0], p50: q(0.5), p90: q(0.9), p99: q(0.99), max: frames[frames.length - 1] },
      baseLatency: tulos.baseLatency, outputLatency: tulos.outputLatency, stamp: tulos.stamp };
    await testInfo.attach('kello.json', { contentType: 'application/json', body: JSON.stringify({ ...yhteenveto, steps: tulos.steps }, null, 1) });
    console.log(JSON.stringify(yhteenveto));
    expect(frames.length).toBeGreaterThan(10);
  });
}
