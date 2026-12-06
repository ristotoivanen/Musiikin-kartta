import { test, expect, type Page } from '@playwright/test';

import { GRID, open, playButton, RATES, reach, slider, warmUp, type TestWindow } from '../tests/e2e/fixtures/d2-saumat-sivu';

/**
 * #225 R1 (tutkimus): #242:n d-testin tauotusesiehdon luotettavuus. Tavoite: tauko välillä [9,97, 10 − ruudukko)
 * (ruudukko 44,1 kHz:llä 160 näytettä), jotta jatko ylittää sauman 10 s. Menetelmät, 10 yritystä kukin:
 * A nykyinen (MessageChannel-kierto kunnes kohta ≥ 9,98, sitten painike), B sama kierto ja suora player.pause(),
 * C ajastin 30 ms ennen arvioitua hetkeä ja sitten kierto + painike, D tauko 9,7 s:ssa ja kelaus tauolla kohtaan 9,98.
 */
const METHODS = ['A', 'B', 'C', 'D'] as const;

async function trial(page: Page, method: typeof METHODS[number]) {
  await slider(page).fill('9.5');
  await playButton(page).click();
  await expect(playButton(page)).toHaveText(/Tauko/);
  await reach(page, method === 'D' ? 9.7 : method === 'C' ? 9.55 : 9.9);
  const at = await page.evaluate(async method => {
    const { context, player } = (window as unknown as TestWindow).__kappaleD1;
    const button = document.querySelector('.song-play') as HTMLButtonElement;
    const yieldTask = () => new Promise(resolve => { const channel = new MessageChannel(); channel.port1.onmessage = resolve; channel.port2.postMessage(0); });
    const target = 9.98;
    if (method === 'D') {
      button.click();
      player.seek(target);
      return player.position();
    }
    if (method === 'C') {
      const ms = (target - player.position(context.currentTime)) * 1000 - 30;
      if (ms > 0) await new Promise(resolve => setTimeout(resolve, ms));
    }
    const started = performance.now();
    while (player.position(context.currentTime) < target && performance.now() - started < 3000) await yieldTask();
    if (method === 'B') (player as unknown as { pause(): number }).pause();
    else button.click();
    return player.position();
  }, method);
  if (method === 'B') {
    // Suora pause ei päivitä käyttöliittymää: painike palautetaan tilaan Soita painamalla Tauko (soitin on jo pysähtynyt).
    if (await playButton(page).textContent().then(t => /Tauko/.test(t ?? ''))) await playButton(page).click();
  }
  await expect(playButton(page)).toHaveText(/Soita kappale/);
  return at;
}

for (const rate of RATES) {
  test(`tauotusesiehto ${rate}`, async ({ page }, testInfo) => {
    test.setTimeout(300000);
    await open(page, rate);
    await warmUp(page, rate);
    const upper = 10 - GRID[rate] / 48000;
    const tulos: Record<string, { osumat: number; n: number; kohdat: number[] }> = {};
    for (const method of METHODS) {
      const kohdat: number[] = [];
      for (let i = 0; i < 10; i++) kohdat.push(await trial(page, method));
      tulos[method] = { osumat: kohdat.filter(at => at >= 9.97 && at < upper).length, n: kohdat.length, kohdat };
    }
    const body = { rate, kuorma: process.env.L5_KUORMA ?? '', ikkuna: [9.97, upper], menetelmat: tulos };
    await testInfo.attach('tauotus.json', { contentType: 'application/json', body: JSON.stringify(body, null, 1) });
    console.log(JSON.stringify(body));
    expect(Object.keys(tulos)).toHaveLength(4);
  });
}
