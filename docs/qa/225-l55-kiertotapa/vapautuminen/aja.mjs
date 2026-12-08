// #225 L5.5 / P2b: ajaa vapautuminen/index.html:n Playwrightilla ja kirjoittaa JSON-raportin.
// Käyttö: KOE_SELAIN=webkit|chromium|firefox node aja.mjs <url> <raportti.json>
// Käynnistysasetukset kuten docs/qa/225-l55-webkit-a2/koe/koe.mjs:ssä (reaaliaikainen AudioContext napsautuksesta).
import { writeFileSync } from 'node:fs';
import { chromium, firefox, webkit } from '@playwright/test';

const [url, outFile] = process.argv.slice(2);
const name = process.env.KOE_SELAIN || 'chromium';
const type = { chromium, firefox, webkit }[name];
if (!type || !url || !outFile) throw new Error('Käyttö: KOE_SELAIN=… node aja.mjs <url> <raportti.json>');
const options = name === 'chromium'
  ? { executablePath: process.env.PLAYWRIGHT_CHROME_EXECUTABLE || undefined, args: ['--mute-audio', '--disable-audio-output'] }
  : name === 'firefox' ? { firefoxUserPrefs: { 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0 } } : {};
const browser = await type.launch(options);
const page = await browser.newPage();
page.on('pageerror', error => console.log('[sivuvirhe]', error.message));
await page.goto(url);
await page.click('#aja');
const handle = await page.waitForFunction(() => window.__tulos, null, { timeout: 5 * 60 * 1000, polling: 500 });
const report = await handle.jsonValue();
report.selain = { nimi: name, versio: browser.version() };
writeFileSync(outFile, JSON.stringify(report) + '\n');
console.log(name, browser.version(), 'näytetaajuus', report.sampleRate, 'tila', report.tila, report.virhe ?? '');
for (const [kuvio, e] of Object.entries(report.kuviot ?? {})) {
  const part = kind => e[kind] ? `${kind} ${e[kind].ended}/${e[kind].yksikoita} viive ${JSON.stringify(e[kind].viiveMs)}` : '';
  console.log(`${kuvio}: ${part('src')} ${part('cs')} – ${e.kuvaus}`);
}
await browser.close();
