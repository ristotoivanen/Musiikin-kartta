// #225 A: muuttuuko mykistämättömän audioelementin muted Linux-WebKitissä, kun toinen elementti mykistetään?
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { join, normalize } from 'node:path';
import * as pw from '@playwright/test';
const [root, ...names] = process.argv.slice(2);
const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (path === '/tyhja') { res.setHeader('Content-Type', 'text/html'); return res.end('<!doctype html><button id=b>b</button>'); }
  try { const d = readFileSync(join(root, path)); res.setHeader('Content-Type', 'audio/mpeg'); res.setHeader('Content-Length', d.length); res.end(d); } catch { res.statusCode = 404; res.end(); }
}).listen(0, '127.0.0.1');
await new Promise(r => server.once('listening', r));
for (const name of names) for (const device of ['Desktop Safari', 'iPhone 13']) for (const route of [false, true]) for (const mute of [false, true]) {
  const browser = await pw[name].launch();
  const { defaultBrowserType, ...opts } = pw.devices[device];
  const page = await browser.newPage(opts);
  await page.goto('http://127.0.0.1:' + server.address().port + '/tyhja');
  const run = page.evaluate(([route, mute]) => new Promise(done => {
    document.getElementById('b').onclick = async () => {
      const dir = '/assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-';
      const out = { tapahtumat: [], tilat: [] };
      const els = ['saestys', 'kitara', 'laulu'].map(t => { const a = new Audio(dir + t + '.mp3'); a.preload = 'metadata'; document.body.append(a); a.addEventListener('volumechange', () => out.tapahtumat.push(t + ':' + a.muted + '/' + a.volume.toFixed(3))); return a; });
      const state = text => out.tilat.push(text + ' ' + els.map(a => a.muted).join(','));
      const wait = ms => new Promise(r => setTimeout(r, ms));
      els.forEach((a, i) => { a.volume = [.2975, .273, .273][i]; });
      if (mute) { els[1].muted = true; els[2].muted = true; }
      state('heti'); await wait(1500); state('1,5 s');
      if (route) { const c = new AudioContext(); void c.resume(); els.forEach(a => { const s = c.createMediaElementSource(a), g = c.createGain(); s.connect(g); g.connect(c.destination); }); state('reititys'); }
      await wait(2500); state('lopussa');
      done(out);
    };
  }), [route, mute]);
  await page.click('#b');
  console.log('MYK', name, device, 'reititys', route, 'mykistä kitara+laulu', mute, JSON.stringify(await run));
  await browser.close();
}
server.close();
