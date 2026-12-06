import { test, expect } from '@playwright/test';

import { open, playButton, RATES, warmUp, type TestWindow } from '../tests/e2e/fixtures/d2-saumat-sivu';

/**
 * #225 R1 (tutkimus): palan purkuajat (3 raitaa × 10 s). 8 kaukaista kelausta (35–175 s), jokainen purkaa uuden palan.
 * Chromiumissa myös CDP-suoritinrajoitus 4× ja 6× (hitaan laitteen jäljitelmä). Kuorma L5_KUORMA kuten saumatesteissä.
 * Kynnyksen PREPARE_SECONDS (1 s) peruste: purun on valmistuttava alle noin 1,03 s:ssa.
 */
for (const rate of RATES) {
  test(`purkuajat ${rate}`, async ({ page, browserName }, testInfo) => {
    test.setTimeout(240000);
    await open(page, rate);
    await warmUp(page, rate);
    await playButton(page).click();
    await expect(playButton(page)).toHaveText(/Tauko/);
    const levels = browserName === 'chromium' ? [1, 4, 6] : [1];
    const cdp = browserName === 'chromium' ? await page.context().newCDPSession(page) : null;
    const tulokset: Record<string, number[]> = {};
    for (const cpu of levels) {
      if (cdp) await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
      tulokset[`cpu${cpu}`] = await page.evaluate(async () => {
        const { player } = (window as unknown as TestWindow).__kappaleD1;
        const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
        const kestot: number[] = [];
        for (const at of [35, 55, 75, 95, 115, 135, 155, 175]) {
          const last = player.events[player.events.length - 1];
          player.seek(at);
          for (let i = 0; i < 500 && player.position() < at + 0.2; i++) await wait(10);
          const fresh = player.events.slice(player.events.lastIndexOf(last) + 1);
          kestot.push(...fresh.filter(e => e.kind === 'pala').map(e => e.kesto as number));
        }
        return kestot;
      });
    }
    if (cdp) await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    await playButton(page).click();
    const tulos = { rate, selain: browserName, kuorma: process.env.L5_KUORMA ?? '', purkuMs: tulokset };
    await testInfo.attach('purkuajat.json', { contentType: 'application/json', body: JSON.stringify(tulos, null, 1) });
    console.log(JSON.stringify(tulos));
    for (const values of Object.values(tulokset)) expect(values.length, 'jokainen kelaus purki palan').toBeGreaterThanOrEqual(8);
  });
}
