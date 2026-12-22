// L5.4 minimikoe selaimittain: ajaa index.html:n trial()-kokeet. Kopio tiedostosta
// docs/qa/225-l54-a3/skriptit/minimikoe/koe.mjs (Chromium) lisättynä Firefoxilla ja WebKitillä.
// Käyttö: KOE_SELAIN=chromium|firefox|webkit node koe.mjs <url> <toistot> [taajuudet=44100,48000]
//         [tilat=laukaisu,kontrolli,korjattu,keskeytys] [jank=0|1] [raskas=0]
//         A2-tilat (2,5 s mittaus): pitka, kuormitus, pitka-sp, kuormitus-sp (ks. index.html).
// Palvelin: python3 -m http.server 8791 --bind 127.0.0.1 tässä hakemistossa.
// Chromium: samat käynnistysvalitsimet kuin playwright.config.ts; selain Playwrightin oletus tai PLAYWRIGHT_CHROME_EXECUTABLE.
// Firefox: samat automaattisen toiston asetukset kuin playwright.regressio-d2-firefox.config.ts.
// Koe käynnistetään painikkeen napsautuksella (WebKit sallii äänen käynnistyksen vain käyttäjän eleestä).
import { chromium, firefox, webkit } from '@playwright/test';

const [url, repeatsArg = '20', ratesArg = '44100,48000', modesArg = 'laukaisu,kontrolli,korjattu,keskeytys', jankArg = '1', heavyArg = '0'] =
  process.argv.slice(2);
const name = process.env.KOE_SELAIN || 'chromium';
const type = { chromium, firefox, webkit }[name];
if (!type) throw new Error(`Tuntematon selain ${name}`);
const options = name === 'chromium'
  ? { executablePath: process.env.PLAYWRIGHT_CHROME_EXECUTABLE || undefined, args: ['--mute-audio', '--disable-audio-output'] }
  : name === 'firefox' ? { firefoxUserPrefs: { 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0 } } : {};
const browser = await type.launch(options);
const page = await browser.newPage();
await page.goto(url);
await page.evaluate(on => window.setJank(on), jankArg === '1');
const summary = {};
for (let r = 0; r < Number(repeatsArg); r++) {
  for (const rate of ratesArg.split(',').map(Number)) {
    for (const mode of modesArg.split(',')) {
      await page.evaluate(param => { window.__param = param; window.__tulos = null; }, { rate, mode, heavy: Number(heavyArg) });
      await page.click('#aloita');
      const result = await page.evaluate(() => window.__tulos);
      const key = `${rate} ${mode}`;
      const top = result.slips[0]?.[0] ?? null;
      // L5.4-final (A2): myös kesken mittauksen syntyvä jättämä (toinen arvo) ja mitattujen näytteiden määrä.
      const nonZero = result.slips.some(([slip]) => slip !== 0);
      summary[key] ??= { kokeet: 0, jattamat: {}, nauhurinHypyt: 0, esilatausEnnenA: 0, todellinenTaajuus: {},
        jattamaKesken: 0, nollastaPoikkeava: 0, mitattujaNaytteitaMin: null, kuormaKierroksetMin: null };
      const s = summary[key];
      s.kokeet++;
      s.jattamat[top] = (s.jattamat[top] || 0) + 1;
      s.todellinenTaajuus[result.rate] = (s.todellinenTaajuus[result.rate] || 0) + 1;
      if (result.cfJumps > 0) s.nauhurinHypyt++;
      if (result.preloadBeforeA === true) s.esilatausEnnenA++;
      if ((result.slipChanges || []).length > 0) s.jattamaKesken++;
      if (nonZero) s.nollastaPoikkeava++;
      if (result.measured !== undefined) s.mitattujaNaytteitaMin = Math.min(s.mitattujaNaytteitaMin ?? Infinity, result.measured);
      if (result.loadRounds !== undefined) s.kuormaKierroksetMin = Math.min(s.kuormaKierroksetMin ?? Infinity, result.loadRounds);
      if (top !== 0 || nonZero || result.cfJumps > 0) console.log(JSON.stringify({ r, ...result }));
    }
  }
}
console.log(JSON.stringify({ selain: name, versio: browser.version(), jank: jankArg === '1', raskas: Number(heavyArg), summary }, null, 1));
await browser.close();
