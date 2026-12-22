// A3 minimikoe: ajaa index.html:n trial()-kokeet Chromiumissa samoilla käynnistysvalitsimilla kuin playwright.config.ts.
// Käyttö: node koe.mjs <url> <toistot> [taajuudet=44100,48000] [tilat=laukaisu,kontrolli,korjattu] [jank=0|1] [raskas=0]
// Palvelin: python3 -m http.server 8791 --bind 127.0.0.1 tässä hakemistossa. Selain: PLAYWRIGHT_CHROME_EXECUTABLE.
import { chromium } from '@playwright/test';
const [url, repeatsArg = '20', ratesArg = '44100,48000', modesArg = 'laukaisu,kontrolli', jankArg = '1', heavyArg = '0'] = process.argv.slice(2);
const executablePath = process.env.PLAYWRIGHT_CHROME_EXECUTABLE || undefined;
const browser = await chromium.launch({ executablePath, args: ['--mute-audio', '--disable-audio-output'] });
const page = await browser.newPage();
await page.goto(url);
await page.evaluate(on => window.setJank(on), jankArg === '1');
const summary = {};
for (let r = 0; r < Number(repeatsArg); r++) {
  for (const rate of ratesArg.split(',').map(Number)) {
    for (const mode of modesArg.split(',')) {
      const result = await page.evaluate(window_trial => window.trial(window_trial), { rate, mode, heavy: Number(heavyArg) });
      const key = `${rate} ${mode}`;
      const top = result.slips[0]?.[0] ?? null;
      summary[key] ??= { kokeet: 0, jattamat: {}, nauhurinHypyt: 0, esilatausEnnenA: 0 };
      summary[key].kokeet++;
      summary[key].jattamat[top] = (summary[key].jattamat[top] || 0) + 1;
      if (result.cfJumps > 0) summary[key].nauhurinHypyt++;
      if (result.preloadBeforeA === true) summary[key].esilatausEnnenA++;
      if (top !== 0 || result.cfJumps > 0) console.log(JSON.stringify({ r, ...result }));
    }
  }
}
console.log(JSON.stringify({ selain: browser.version(), jank: jankArg === '1', raskas: Number(heavyArg), summary }, null, 1));
await browser.close();
