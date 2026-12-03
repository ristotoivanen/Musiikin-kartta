// Firefoxin AudioContext: kuinka pian kello etenee suspend()- ja resume()-kutsujen jälkeen (D2:n palautus odottaa 300 ms).
import { createServer } from 'node:http';
import * as pw from '@playwright/test';
const server = createServer((q, r) => { r.setHeader('Content-Type', 'text/html'); r.end('<!doctype html><button id=b>b</button>'); }).listen(0, '127.0.0.1');
await new Promise(r => server.once('listening', r));
for (const name of process.argv.slice(2)) {
  const browser = await pw[name].launch({ firefoxUserPrefs: { 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0 } });
  const page = await browser.newPage();
  await page.goto('http://127.0.0.1:' + server.address().port + '/');
  const result = page.evaluate(() => new Promise(done => { document.getElementById('b').onclick = async () => {
    const c = new AudioContext({ sampleRate: 48000 }); await c.resume();
    const o = c.createOscillator(); const g = c.createGain(); g.gain.value = 0; o.connect(g); g.connect(c.destination); o.start();
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const advance = async () => { const t0 = c.currentTime, w0 = performance.now(); await wait(300); return { kello: +((c.currentTime - t0) * 1000).toFixed(1), seinä: Math.round(performance.now() - w0) }; };
    const firstMove = async () => { const t0 = c.currentTime, w0 = performance.now(); while (performance.now() - w0 < 3000) { if (c.currentTime !== t0) return Math.round(performance.now() - w0); await wait(5); } return null; };
    const out = { alku: await advance(), kierrokset: [] };
    for (let i = 0; i < 5; i++) {
      await wait(500);
      const s0 = performance.now(); await c.suspend(); const suspendMs = Math.round(performance.now() - s0);
      const r0 = performance.now(); await c.resume(); const resumeMs = Math.round(performance.now() - r0);
      const liike = await firstMove(); const etenee = await advance();
      out.kierrokset.push({ suspendMs, resumeMs, tila: c.state, ensimmainenLiikeMs: liike, kello300: etenee });
    }
    out.outputLatency = c.outputLatency; out.baseLatency = c.baseLatency; done(out);
  }; }));
  await page.click('#b');
  console.log('KELLO', name, browser.version(), JSON.stringify(await result));
  await browser.close();
}
server.close();
