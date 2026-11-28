import { test } from '@playwright/test';

// Vain diagnostiikka: mihin "oppaan harjoituslinkit" -testin aika kuluu Linux-WebKitissä.
test.setTimeout(120000);
test('diag', async ({ page }, info) => {
  const out: string[] = [];
  let t = Date.now();
  const mark = (label: string) => { out.push(`${label}=${Date.now() - t}`); t = Date.now(); };
  const slow: string[] = [];
  page.on('requestfinished', r => { const x = r.timing(); if (x.responseEnd > 500) slow.push(`${new URL(r.url()).host}${new URL(r.url()).pathname} ${Math.round(x.responseEnd)}`); });
  page.on('requestfailed', r => slow.push(`FAILED ${r.url()} ${r.failure()?.errorText}`));
  for (const [part, name] of [['osa-5#otelauta', 'Harjoittele otelaudan säveliä'], ['osa-6#caged', 'Etsi C-duurin sointusävelet'], ['osa-5#otelauta', 'Harjoittele otelaudan säveliä']]) {
    await page.goto('/book/' + part.replace('#', '.html#'), { waitUntil: 'commit' }); mark('commit');
    await page.waitForLoadState('domcontentloaded'); mark('dcl');
    await page.waitForLoadState('load'); mark('load');
    const link = page.getByRole('link', { name });
    await link.waitFor(); mark('linkki-nakyy');
    await link.click({ trial: true }); mark('click-valmius');
    await link.click(); mark('click');
    await page.getByLabel('Harjoitus', { exact: true }).waitFor(); mark('harjoittelija');
    const timing = await page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming; return `dcl ${Math.round(n.domContentLoadedEventEnd)} load ${Math.round(n.loadEventEnd)}`; });
    mark('evaluate');
    console.log(`DIAG ${info.project.name} ${part}: ${out.splice(0).join(' ')} | selaimen oma: ${timing}`);
  }
  console.log(`DIAG ${info.project.name} hitaat pyynnöt: ${slow.join(' ; ') || 'ei'}`);
});
