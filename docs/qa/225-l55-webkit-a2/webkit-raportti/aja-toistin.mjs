// #225 L5.5 / P2: ajaa toistin.html:n Playwrightilla ja kirjoittaa JSON-raportin.
// Käyttö: KOE_SELAIN=webkit|chromium|firefox node aja-toistin.mjs <url> <raportti.json>
// Käynnistysasetukset kuten koe/koe.mjs:ssä. Toistin käyttää vain OfflineAudioContextia, joten äänilaitetta ei tarvita.
import { writeFileSync } from 'node:fs';
import { chromium, firefox, webkit } from '@playwright/test';

const [url, outFile] = process.argv.slice(2);
const name = process.env.KOE_SELAIN || 'chromium';
const type = { chromium, firefox, webkit }[name];
if (!type || !url || !outFile) throw new Error('Käyttö: KOE_SELAIN=… node aja-toistin.mjs <url> <raportti.json>');
const options = name === 'chromium'
  ? { executablePath: process.env.PLAYWRIGHT_CHROME_EXECUTABLE || undefined, args: ['--mute-audio', '--disable-audio-output'] }
  : {};
const browser = await type.launch(options);
const page = await browser.newPage();
page.on('pageerror', error => console.log('[sivuvirhe]', error.message));
await page.goto(url);
const selfTest = await page.$eval('#out', element => element.textContent.split('\n')[0]);
console.log(name, browser.version(), selfTest);
await page.click('#run');
const handle = await page.waitForFunction(() => window.__result, null, { timeout: 30 * 60 * 1000, polling: 1000 });
const report = await handle.jsonValue();
report.browser = { name, version: browser.version() };
writeFileSync(outFile, JSON.stringify(report) + '\n');
for (const [arm, cell] of Object.entries(report.arms ?? {})) {
  console.log(`${arm}: renders ${cell.renders}, source-seconds ${Math.round(cell.sourceSeconds)}, drops ${cell.drops.length}, ` +
    `other anomalies ${cell.anomalies.length}, wrappers collected ${cell.collected}/${cell.wrappers}`);
}
if (report.retentionCheck) {
  const { ok, collected, wrappers } = report.retentionCheck;
  console.log(`retention check (referenced arm): ${ok ? 'OK' : 'FAILED'} (${collected}/${wrappers} collected)`);
}
if (report.error) console.log('virhe:', report.error);
await browser.close();
