// A3: täyshaku – vastaako renderöity ikkuna minkä tahansa raidan mitä tahansa kohtaa (sama interpolointivaihe)?
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
const tap = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const ik = tap.sessions[0].renderoity[0].worstInfo.ikkuna, piece = tap.sessions[0].palat[0];
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('http://127.0.0.1:8782/index.html');
const out = await page.evaluate(async ({ actual, from, F, o }) => {
  const res = {};
  const rate = 44100, MP3 = 48000, n = actual.length - 256;
  for (const track of ['saestys', 'kitara', 'laulu']) {
    const url = `/assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-${track}.mp3`;
    const audio = await new OfflineAudioContext(2, 1, 48000).decodeAudioData(await (await fetch(url)).arrayBuffer());
    for (const ch of [0, 1]) {
      const g = audio.getChannelData(ch);
      const pos0 = o + (from - F) * MP3 / rate;
      const hits = [];
      for (let S = -Math.floor(pos0); S + pos0 + n * 1.1 < g.length; S++) {
        let worst = 0, i = 0;
        for (; i < n; i++) {
          const pos = S + o + (from + i - F) * MP3 / rate, k = Math.floor(pos + 1e-9), fr = pos - k;
          const d = Math.abs(actual[i] - (g[k] + (g[k + 1] - g[k]) * fr));
          if (d > 1e-3) break;
          if (d > worst) worst = d;
        }
        if (i === n) hits.push({ S, pahin: worst });
        if (hits.length > 5) break;
      }
      res[`${track}-${ch}`] = hits;
    }
  }
  // Osittainen: alkaako poikkeama vasta jostain kohdasta (alkuosa vastaa mallia)?
  return res;
}, { actual: ik.actual, from: ik.from, F: piece.F, o: piece.o });
console.log(JSON.stringify(out));
await browser.close();
