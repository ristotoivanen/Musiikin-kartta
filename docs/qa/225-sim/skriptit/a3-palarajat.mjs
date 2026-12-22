// A3: vastaako renderöity ikkuna kitararaidan sisältöä jonkin palarajan (k × 10 s) kohdalla (altaan paikan ylikirjoitus)?
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
const tap = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const win = tap.sessions[0].renderoity[0], ik = win.worstInfo.ikkuna, piece = tap.sessions[0].palat[0];
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('http://127.0.0.1:8782/index.html');
const out = await page.evaluate(async ({ actual, from, F, o, url, model, malliAlkaen }) => {
  const res = {};
  const rms = a => Math.sqrt(a.reduce((s, x) => s + (x ?? 0) * (x ?? 0), 0) / a.length);
  const mw = model.slice(from - malliAlkaen, from - malliAlkaen + actual.length);
  res.rmsActual = rms(actual.slice(0, actual.length - 256)); res.rmsMalli = rms(mw.slice(0, mw.length - 256));
  let dot = 0; for (let i = 0; i < actual.length - 256; i++) dot += actual[i] * (mw[i] ?? 0); res.korrelaatio = dot / ((actual.length - 256) * res.rmsActual * res.rmsMalli);
  for (const track of ['saestys', 'kitara', 'laulu']) {
  const buf = await (await fetch(url.replace('kitara', track))).arrayBuffer();
  const ctx = new OfflineAudioContext(2, 1, 48000);
  const audio = await ctx.decodeAudioData(buf);
  const g = audio.getChannelData(0);
  const rate = 44100, MP3 = 48000;
  const at = (S, f) => { const pos = S + o + (f - F) * MP3 / rate, i = Math.floor(pos + 1e-9), fr = pos - i; return (g[i] ?? 0) + ((g[i + 1] ?? 0) - (g[i] ?? 0)) * fr; };
  const results = [];
  const tail = actual.length - 256; // ennen E:tä (aukon kehykset hiljaa)
  for (let k = -1; k <= 21; k++) {
    const S = k * 480000;
    let worst = 0;
    for (let i = 0; i < tail; i++) worst = Math.max(worst, Math.abs(actual[i] - at(S, from + i)));
    results.push({ k, S, pahin: worst });
  }
  // Hienohaku parhaan ympäriltä ±2000 näytettä
  results.sort((a, b) => a.pahin - b.pahin);
  const best = results[0];
  let fine = { S: best.S, pahin: best.pahin };
  for (let d = -2000; d <= 2000; d++) {
    let worst = 0;
    for (let i = 0; i < tail && worst < fine.pahin; i += 1) worst = Math.max(worst, Math.abs(actual[i] - at(best.S + d, from + i)));
    if (worst < fine.pahin) fine = { S: best.S + d, pahin: worst };
  }
  res[track] = { parhaat: results.slice(0, 3), hieno: fine };
  }
  return res;
}, { actual: ik.actual, from: ik.from, F: piece.F, o: piece.o, model: ik.malli, malliAlkaen: ik.malliAlkaen, url: '/assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-kitara.mp3' });
console.log(JSON.stringify(out));
await browser.close();
