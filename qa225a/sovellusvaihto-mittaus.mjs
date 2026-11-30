// Mittaa sovellusvaihdon jälkeisen soiton todellisen aloituskohdan ("soitto"-tapahtuman offset) ja testin lukeman kohdan eron.
import { webkit, devices, expect } from '@playwright/test';
const [origin, label, count] = process.argv.slice(2);
const run = async i => {
  const browser = await webkit.launch();
  try {
    const { defaultBrowserType, ...desktop } = devices['Desktop Safari'];
    const page = await browser.newPage(desktop);
    await page.addInitScript(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => window.p === true });
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (window.p ? 'hidden' : 'visible') });
    });
    const hide = v => page.evaluate(v => { window.p = v; document.dispatchEvent(new Event('visibilitychange')); }, v);
    await page.goto(origin + '/kitaraharjoittelija.html?kappale=yksi-sointu-kaksi-askelta-normaali');
    const play = page.locator('.song-play');
    const pos = () => page.evaluate(() => window.__kappaleD1.player.position());
    await play.click(); await expect(play).toHaveText(/Tauko/, { timeout: 30000 });
    await expect.poll(pos, { timeout: 15000 }).toBeGreaterThan(2);
    await hide(true); await page.waitForTimeout(1000); await hide(false);
    await expect(play).toHaveText(/Soita kappale/);
    const saved = await pos();
    const t0 = Date.now(); await play.click(); await expect(play).toHaveText(/Tauko/, { timeout: 30000 });
    await page.evaluate(() => 1);
    const after = await page.evaluate(() => { const h = window.__kappaleD1, e = h.player.events.filter(e => e.kind === 'soitto'); return { position: h.player.position(), soitot: e.length, offset: e[0].offset, when: e[0].when, t: h.context.currentTime, valmis: h.player.events.find(e => e.kind === 'valmis').kesto }; });
    console.log('VAIHTO', label, i, JSON.stringify({ saved: +saved.toFixed(3), aloitus: +(after.offset - saved).toFixed(4), luettu: +(after.position - saved).toFixed(3), kellosta: +(after.t - after.when).toFixed(3), soitot: after.soitot, lataus: after.valmis, klikkauksesta: Date.now() - t0 }));
  } finally { await browser.close(); }
};
for (let i = 0; i < Number(count); i += 3) await Promise.all([i, i + 1, i + 2].map(k => run(k).catch(e => console.log('VAIHTO', label, k, 'virhe', String(e).slice(0, 200)))));
