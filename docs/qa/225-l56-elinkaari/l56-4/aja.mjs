// #225 L5.6 / L56-4: ajaa index.html:n sarjat selaimessa ja kirjoittaa jokaisen sarjan tuloksen JSON-rivinä.
// Pohja: docs/qa/225-l55-webkit-a2/koe/koe.mjs. Käyttö: KOE_SELAIN=webkit|chromium node aja.mjs <url> <sarjat.json> <tulos.jsonl>
import { appendFileSync, readFileSync } from 'node:fs';
import { chromium, webkit } from '@playwright/test';

const [url, seriesFile, outFile] = process.argv.slice(2);
const name = process.env.KOE_SELAIN || 'webkit';
const type = { chromium, webkit }[name];
if (!type || !url || !seriesFile || !outFile) throw new Error('Käyttö: KOE_SELAIN=… node aja.mjs <url> <sarjat.json> <tulos.jsonl>');
const options = name === 'chromium' ? { args: ['--mute-audio', '--disable-audio-output'] } : {};
const series = JSON.parse(readFileSync(seriesFile, 'utf8'));
const browser = await type.launch(options);
const header = { selain: name, versio: browser.version(), alku: new Date().toISOString(), sarjoja: series.length };
console.log(JSON.stringify(header));
appendFileSync(outFile, JSON.stringify(header) + '\n');
const page = await browser.newPage();
page.on('pageerror', error => console.log('[sivuvirhe]', error.message));
await page.goto(url);
for (const param of series) {
  const t0 = Date.now();
  await page.evaluate(p => { window.__param = p; window.__tulos = null; }, param);
  await page.click('#aloita');
  let result;
  try {
    const handle = await page.waitForFunction(() => window.__tulos, null, { timeout: 20 * 60 * 1000, polling: 500 });
    result = await handle.jsonValue();
  } catch (error) {
    result = { virhe: 'aikakatkaisu tai sivun virhe: ' + error.message, param };
  }
  const line = JSON.stringify({ selain: name, kestoS: Math.round((Date.now() - t0) / 100) / 10, param, ...result });
  const h = result.haarat ? Object.entries(result.haarat).map(([a, c]) => `${a} ${c.tapahtumia}/${c.lahdesekunteja}s`).join(', ') : '';
  console.log(`${param.sarja} ${Math.round((Date.now() - t0) / 1000)} s: tapahtumia ${result.tapahtumat?.length}, alkuviiveitä ${result.alkuviiveet?.length}, poikkeamia ${result.poikkeamia} ${h}`);
  appendFileSync(outFile, line + '\n');
}
await browser.close();
