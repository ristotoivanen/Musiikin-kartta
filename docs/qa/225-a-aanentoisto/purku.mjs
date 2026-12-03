// #225 A: selaimen MP3-purun kohdistuvuus (vain OfflineAudioContext, ei ääntä). Käyttö: node purku.mjs <juuri> <selain...>
import { createServer } from 'node:http';
import { readFileSync, statSync } from 'node:fs';
import { join, normalize } from 'node:path';
import * as pw from '@playwright/test';
const [root, ...names] = process.argv.slice(2);
const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try {
    if (path === '/tyhja') { res.setHeader('Content-Type', 'text/html'); return res.end('<!doctype html><title>x</title>'); }
    const file = join(root, path); if (!statSync(file).isFile()) throw 0;
    res.setHeader('Content-Type', 'audio/mpeg'); res.end(readFileSync(file));
  } catch { res.statusCode = 404; res.end(); }
}).listen(0, '127.0.0.1');
await new Promise(r => server.once('listening', r));
const origin = 'http://127.0.0.1:' + server.address().port;
for (const name of names) {
  let browser; try { browser = await pw[name].launch({ timeout: 60000 }); } catch (e) { console.log(name, 'ei käynnisty', String(e).slice(0, 200)); continue; }
  const page = await browser.newPage();
  await page.goto(origin + '/tyhja');
  console.log(name, browser.version());
  for (const track of ['kitara', 'saestys']) {
    const out = await page.evaluate(async url => {
      const bytes = new Uint8Array(await (await fetch(url)).arrayBuffer());
      const id3 = 10 + ((bytes[6] & 127) << 21 | (bytes[7] & 127) << 14 | (bytes[8] & 127) << 7 | (bytes[9] & 127));
      const offsets = []; for (let p = id3; p + 576 <= bytes.length; p += 576) offsets.push(p);
      const frames = offsets.slice(1); // Info-kehys pois
      const ctx = new OfflineAudioContext(2, 1, 48000);
      const decode = async part => { try { return await ctx.decodeAudioData(part.slice().buffer); } catch (e) { return { virhe: String(e) }; } };
      const summary = b => b.virhe ? b : { n: b.length, ch: b.numberOfChannels, hz: b.sampleRate };
      const res = { kehyksia: frames.length };
      const full = await decode(bytes); res.koko = summary(full);
      const from = 1000, end = 1060;
      const rawBytes = bytes.slice(frames[from], frames[end]);
      const raw = await decode(rawBytes), raw2 = await decode(rawBytes); res.raaka = summary(raw);
      const prefix = await decode(bytes.slice(0, frames[end])); res.alku = summary(prefix);
      if (raw.virhe || prefix.virhe || full.virhe) return res;
      const diff = (a, b, at, bt, n) => { let max = 0, sq = 0; for (let i = 0; i < n; i++) { const d = Math.abs(a[at + i] - b[bt + i]); if (!(d <= max)) max = d; sq += d * d; } return { max, rms: Math.sqrt(sq / n) }; };
      const R = raw.getChannelData(0), P = prefix.getChannelData(0), F = full.getChannelData(0);
      res.toistettavuus = diff(R, raw2.getChannelData(0), 0, 0, Math.min(R.length, raw2.length));
      res.alkuVsKoko = diff(P, F, 0, 0, Math.min(P.length, F.length) - 4096);
      let nonzero = 0, q16 = 0; for (let i = 5000; i < 15000; i++) if (R[i]) { nonzero++; if (Math.abs(R[i] * 32768 - Math.round(R[i] * 32768)) < 1e-4) q16++; }
      res.s16 = nonzero ? q16 / nonzero : null;
      // Paras viive: raw[j] ↔ full[from·1152 − 576 + j − d]
      const base = from * 1152 - 576, at = 4608, n = 4096; let best = null;
      for (let d = -4000; d <= 6000; d++) { let sq = 0; for (let j = at; j < at + n; j += 4) { const e = R[j] - F[base + j - d]; sq += e * e; } if (best === null || sq < best.sq) best = { d, sq }; }
      res.parasViive = best.d; res.virheParhaalla = diff(R, F, at, base + at - best.d, n);
      let energy = 0; for (let j = at; j < at + n; j++) energy += R[j] * R[j]; res.signaaliRms = Math.sqrt(energy / n);
      // Missä kohdassa raakapala alkaa vastata: jaksoittainen virhe parhaalla viiveellä.
      res.jaksot = []; for (let k = 0; k < 12; k++) res.jaksot.push(+diff(R, F, k * 1152 + 0, Math.max(0, base + k * 1152 - best.d), 1152).max.toExponential(1));
      res.nayte = Array.from(R.slice(20000, 20064), v => Math.round(v * 1e6));
      res.etsi = Array.from(R.slice(19000, 21200), v => Math.round(v * 1e6));
      return res;
    }, origin + `/assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-${track}.mp3`);
    if (out.etsi) {
      // Absoluuttinen viive suhteessa Chromiumin (FFmpeg) raakapurkuun, jonka viive 529 on varmennettu PCM-referenssillä.
      globalThis.vertailu ??= {};
      if (name === 'chromium') globalThis.vertailu[track] = out.etsi.slice(800, 1400);
      const ref = globalThis.vertailu[track]; let best = null;
      if (ref) for (let lag = 0; lag + ref.length <= out.etsi.length; lag++) { let e = 0; for (let i = 0; i < ref.length; i++) e = Math.max(e, Math.abs(ref[i] - out.etsi[lag + i])); if (!best || e < best.e) best = { siirto: lag - 800, e }; }
      out.siirtoChromiumiin = best; delete out.etsi; delete out.nayte;
    }
    console.log(track, JSON.stringify(out));
  }
  await browser.close();
}
server.close();
