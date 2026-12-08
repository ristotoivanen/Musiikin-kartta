// #225 L5.5: ajaa index.html:n kokeet selaimessa ja tulostaa jokaisen sarjan tuloksen JSON-rivinä.
// Käyttö: KOE_SELAIN=webkit|chromium|firefox node koe.mjs <url> <sarjat.json> <tulos.jsonl>
// Palvelin: python3 -m http.server 8792 --bind 127.0.0.1 tässä hakemistossa.
// Koe käynnistetään painikkeen napsautuksella (WebKit sallii AudioContextin käynnistyksen vain käyttäjän eleestä).
// Käynnistysasetukset kuten L5.4:n minimikokeessa (docs/qa/225-l54-final/skriptit/minimikoe/koe.mjs).
import { appendFileSync, readFileSync } from 'node:fs';
import { chromium, firefox, webkit } from '@playwright/test';

const [url, seriesFile, outFile] = process.argv.slice(2);
const name = process.env.KOE_SELAIN || 'chromium';
const type = { chromium, firefox, webkit }[name];
if (!type || !url || !seriesFile || !outFile) throw new Error('Käyttö: KOE_SELAIN=… node koe.mjs <url> <sarjat.json> <tulos.jsonl>');
const options = name === 'chromium'
  ? { executablePath: process.env.PLAYWRIGHT_CHROME_EXECUTABLE || undefined, args: ['--mute-audio', '--disable-audio-output'] }
  : name === 'firefox' ? { firefoxUserPrefs: { 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0 } } : {};
const series = JSON.parse(readFileSync(seriesFile, 'utf8'));
const browser = await type.launch(options);
const header = { selain: name, versio: browser.version(), alku: new Date().toISOString(), sarjoja: series.length };
console.log(JSON.stringify(header));
appendFileSync(outFile, JSON.stringify(header) + '\n');
const page = await browser.newPage();
page.on('pageerror', error => console.log('[sivuvirhe]', error.message));
page.on('console', message => { if (message.type() === 'error') console.log('[konsoli]', message.text()); });
await page.goto(url);
for (const param of series) {
  const t0 = Date.now();
  await page.evaluate(p => { window.__param = p; window.__tulos = null; }, param);
  await page.click('#aloita');
  let result;
  try {
    const handle = await page.waitForFunction(() => window.__tulos, null, { timeout: ((param.sekunnit ?? 20) + 180) * 1000, polling: 500 });
    result = await handle.jsonValue();
  } catch (error) {
    result = { virhe: 'aikakatkaisu tai sivun virhe: ' + error.message, param };
  }
  const line = JSON.stringify({ selain: name, kestoS: Math.round((Date.now() - t0) / 100) / 10, param, ...result });
  console.log(line);
  appendFileSync(outFile, line + '\n');
}
await browser.close();
