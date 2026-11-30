// #225 A: vanhan soittimen Linux-WebKit-havainnot: element.muted GainNode-reitityksen jälkeen ja kelaus ilman Range-tukea.
import { createServer } from 'node:http';
import { readFileSync, statSync } from 'node:fs';
import { join, normalize } from 'node:path';
import * as pw from '@playwright/test';
const [root, ...names] = process.argv.slice(2);
function serve(range) {
  const server = createServer((req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    try {
      if (path === '/tyhja') { res.setHeader('Content-Type', 'text/html'); return res.end('<!doctype html><title>x</title><button id=b>b</button>'); }
      const data = readFileSync(join(root, path)); if (!statSync(join(root, path)).isFile()) throw 0;
      res.setHeader('Content-Type', 'audio/mpeg');
      const m = range && /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? '');
      if (range) res.setHeader('Accept-Ranges', 'bytes');
      if (m) { const a = +m[1], b = m[2] ? Math.min(+m[2], data.length - 1) : data.length - 1; res.statusCode = 206; res.setHeader('Content-Range', `bytes ${a}-${b}/${data.length}`); res.setHeader('Content-Length', b - a + 1); return res.end(data.subarray(a, b + 1)); }
      res.setHeader('Content-Length', data.length); res.end(data);
    } catch { res.statusCode = 404; res.end(); }
  }).listen(0, '127.0.0.1');
  return new Promise(r => server.once('listening', () => r(server)));
}
for (const name of names) for (const range of [false, true]) for (const gain of [true, false]) {
  const server = await serve(range);
  const browser = await pw[name].launch();
  const page = await browser.newPage(pw.devices['iPhone 13'] && name === 'webkit' ? pw.devices['iPhone 13'] : {});
  await page.goto('http://127.0.0.1:' + server.address().port + '/tyhja');
  await page.evaluate(gain => {
    document.getElementById('b').onclick = async () => {
      const out = window.out = { vaiheet: [] };
      const a = new Audio('/assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-kitara.mp3');
      a.preload = 'metadata';
      const c = new AudioContext(); await Promise.race([c.resume(), new Promise(r => setTimeout(r, 2000))]);
      out.tila = c.state; out.mutedEnnen = a.muted;
      const an = c.createAnalyser(); an.fftSize = 2048;
      if (gain) { const s = c.createMediaElementSource(a); const g = c.createGain(); s.connect(an); s.connect(g); g.connect(c.destination); }
      out.mutedReitityksenJalkeen = a.muted;
      const rms = async () => { let m = 0; for (let i = 0; i < 20; i++) { const d = new Float32Array(2048); an.getFloatTimeDomainData(d); m = Math.max(m, Math.sqrt(d.reduce((x, v) => x + v * v, 0) / 2048)); await new Promise(r => setTimeout(r, 60)); } return +m.toFixed(5); };
      const mark = async text => out.vaiheet.push({ text, t: +a.currentTime.toFixed(2), paused: a.paused, muted: a.muted, ready: a.readyState, seeking: a.seeking, rms: await rms(), ctx: +c.currentTime.toFixed(2) });
      try { await Promise.race([a.play(), new Promise((_, r) => setTimeout(() => r(new Error('play odottaa')), 5000))]); } catch (e) { out.play = String(e); }
      await mark('soitto');
      await new Promise(r => setTimeout(r, 1500)); await mark('soitto 2');
      a.pause(); await mark('tauko');
      a.currentTime = a.currentTime + 1.5; await mark('kelaus tauolla');
      try { await Promise.race([a.play(), new Promise((_, r) => setTimeout(() => r(new Error('play odottaa')), 5000))]); } catch (e) { out.play2 = String(e); }
      await mark('jatko'); await new Promise(r => setTimeout(r, 2500)); await mark('jatko 2');
      out.valmis = true;
    };
  }, gain);
  await page.click('#b');
  await page.waitForFunction(() => window.out?.valmis, null, { timeout: 60000 }).catch(() => {});
  console.log(name, 'range', range, 'gainnode', gain, JSON.stringify(await page.evaluate(() => window.out)));
  await browser.close(); server.close();
}
