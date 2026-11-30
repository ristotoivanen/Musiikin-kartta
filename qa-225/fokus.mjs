// Havainto 3: WebKit-puhelin, paluu aiheesta etusivulle jättää kortin näkymän ulkopuolelle.
import { devices, webkit, chromium } from '@playwright/test';
const base = 'http://127.0.0.1:8765';
for (const [name, kind] of [['webkit', webkit], ['chromium', chromium]]) {
  const browser = await kind.launch(); console.log('##', name, browser.version());
  for (let round = 0; round < 6; round++) for (const start of ['/index.html#aihe-rytmi', '/index.html']) {
    const { defaultBrowserType, ...phone } = devices['iPhone 13'];
    const ctx = await browser.newContext(phone); const page = await ctx.newPage();
    await page.addInitScript(() => {
      const t0 = performance.now(); const log = [];
      window.__log = log; const add = what => { const r = document.getElementById('aihe-soinnut')?.getBoundingClientRect(); log.push(`${Math.round(performance.now() - t0)} ${what} y=${Math.round(scrollY)} h=${document.documentElement.scrollHeight} kortti=${r ? Math.round(r.top) : '-'} fokus=${document.activeElement?.id}`); };
      addEventListener('DOMContentLoaded', () => add('DOMContentLoaded')); addEventListener('load', () => add('load'));
      addEventListener('pageshow', e => { add('pageshow persisted=' + e.persisted); requestAnimationFrame(() => add('raf1')); });
      addEventListener('scroll', () => add('scroll')); addEventListener('focusin', () => add('focusin'));
      const si = Element.prototype.scrollIntoView; Element.prototype.scrollIntoView = function (...a) { add('ennen scrollIntoView'); si.apply(this, a); add('jälkeen scrollIntoView'); };
    });
    await page.goto(base + start); await page.waitForTimeout(300);
    const toggle = page.locator('[aria-controls][aria-expanded]').first();
    console.log(name, start, 'kierros', round, 'alku y', await page.evaluate(() => [scrollY, history.scrollRestoration].join(' ')));
    const more = page.getByRole('button', { name: /aih|kaikki/i });
    if (await more.count()) { const b = more.first(); if (await b.getAttribute('aria-expanded') !== 'true') await b.click(); }
    await page.locator('#aihe-soinnut').press('Enter');
    await page.waitForURL(/oppi\/soinnut/);
    await page.goBack(); await page.waitForTimeout(2500);
    console.log('  ', (await page.evaluate(() => window.__log)).join('\n   '));
    console.log('  lopussa', await page.evaluate(() => { const r = document.getElementById('aihe-soinnut').getBoundingClientRect(); return JSON.stringify({ y: scrollY, top: r.top, bottom: r.bottom, ih: innerHeight, vv: visualViewport?.height, fokus: document.activeElement?.id, state: history.state }); }));
    await ctx.close();
  }
  await browser.close();
}
