// Havainto 4: Takaisin → uudelleenlataus → Eteenpäin. Vertailu: sovellus ja kaksi tyhjää sivua.
import { chromium, firefox, webkit } from '@playwright/test';
const base = 'http://127.0.0.1:8765';
const kinds = { firefox, webkit, chromium };
for (const name of process.argv.slice(2)) {
  const browser = await kinds[name].launch();
  console.log('##', name, browser.version());
  const cases = {
    sovellus: { start: '/book/index.html', go: async p => { await p.locator('#kokonaisuus-1 summary').click(); await p.locator('[data-part="osa-1"] a').click(); await p.waitForURL(/osa-1/); } },
    mini: { start: '/docs/qa/vakautus-225-b/skriptit/mini/a.html', go: async p => { await p.locator('#l').click(); await p.waitForURL(/b\.html/); } },
  };
  for (const [label, c] of Object.entries(cases)) {
    for (const interact of [false, true]) for (const wait of [0, 1500]) for (const reload of ['none', 'pw', 'js', 'key']) for (const fwd of ['pw', 'js']) {
      const ctx = await browser.newContext(); const p = await ctx.newPage(); p.setDefaultTimeout(5000);
      let out = '';
      try {
        await p.goto(base + c.start); await c.go(p);
        if (interact) await p.locator('button').first().click();
        await p.goBack(); const afterBack = p.url().split('/').pop();
        await p.waitForTimeout(wait);
        if (reload === 'pw') await p.reload();
        if (reload === 'js') { await p.evaluate(() => { window.__old = 1; location.reload(); }); await p.waitForFunction(() => !window.__old && document.readyState === 'complete'); }
        if (reload === 'key') { await p.evaluate(() => { window.__old = 1; }); await p.keyboard.press('F5'); await p.waitForTimeout(800); }
        const reloaded = await p.evaluate(() => !window.__old);
        const len = await p.evaluate(() => history.length);
        const type = await p.evaluate(() => performance.getEntriesByType('navigation')[0].type);
        if (fwd === 'pw') { const r = await p.goForward().catch(e => e.message.split('\n')[0]); out += ' goForward=' + (r === null ? 'null' : typeof r === 'string' ? r : r.status()); }
        else await p.evaluate(() => history.forward());
        await p.waitForTimeout(1200);
        out = `${afterBack} → [${type}, history ${len}, ladattu ${reloaded}]${out} → ${p.url().split('/').pop()}`;
      } catch (e) { out = 'VIRHE ' + e.message.split('\n')[0]; }
      console.log(`${label} painallus=${interact} odotus=${wait} lataus=${reload} eteen=${fwd}: ${out}`);
      await ctx.close();
    }
  }
  await browser.close();
}
