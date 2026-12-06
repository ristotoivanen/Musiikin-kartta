import { test } from '@playwright/test';
import { writeFileSync } from 'node:fs';
/**
 * #225 L5 kontrollikoe ilman soitinta: kaksi AudioBufferSourcea peräkkäin (a: 50 ms, b alkaa a:n loppukehyksessä).
 * b.start() kutsutaan, kun pääsäikeen currentTime on `target` kehystä ennen saumaa. Nauhuri (oma kehyslaskuri)
 * laskee saumaa edeltävän ja seuraavan 1024 kehyksen nollanäytteet. Signaali 0,5 + 0,3·sin, ei koskaan nolla.
 */
for (const rate of [48000, 44100]) test(`ennakko ${rate}`, async ({ page }, info) => {
  test.setTimeout(240000);
  await page.goto('/index.html');
  const result = await page.evaluate(async rate => {
    const ctx = new AudioContext({ sampleRate: rate });
    await ctx.resume();
    const code = `class R extends AudioWorkletProcessor { constructor(o) { super(); this.size = o.processorOptions.size; this.ring = new Float32Array(this.size); this.end = -1;
      this.port.onmessage = e => { const [from, to] = e.data; const a = new Float32Array(to - from); for (let f = from; f < to; f++) a[f - from] = this.ring[f % this.size]; this.port.postMessage({ a, end: this.end }); }; }
      process(inputs) { let f = currentFrame; if (this.end >= 0 && f < this.end) f = this.end; const c = inputs[0] && inputs[0][0];
        for (let i = 0; i < 128; i++) this.ring[(f + i) % this.size] = c ? c[i] : 0; this.end = f + 128; return true; } }
      registerProcessor('r', R);`;
    await ctx.audioWorklet.addModule(URL.createObjectURL(new Blob([code], { type: 'application/javascript' })));
    const node = new AudioWorkletNode(ctx, 'r', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1], processorOptions: { size: rate * 20 } });
    const sink = ctx.createGain(); sink.gain.value = 0; node.connect(sink).connect(ctx.destination);
    const buf = ctx.createBuffer(1, 96000, 48000), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = 0.5 + 0.3 * Math.sin(2 * Math.PI * 441 * i / 48000);
    const yieldTask = () => new Promise(r => { const ch = new MessageChannel(); ch.port1.onmessage = r; ch.port2.postMessage(0); });
    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));
    const dump = (from: number, to: number) => new Promise<{ a: Float32Array; end: number }>(r => { node.port.onmessage = e => r(e.data); node.port.postMessage([from, to]); });
    const rows: unknown[] = [];
    for (const target of [96, 192, 320, 512, 768, 1024, 1280, 1536, 2048, 3072]) for (let rep = 0; rep < 6; rep++) {
      const Fa = Math.ceil((ctx.currentTime + 0.12) * rate), Ea = Fa + Math.round(0.05 * rate);
      const a = ctx.createBufferSource(); a.buffer = buf; a.connect(node); a.start(Fa / rate, 0); a.stop(Ea / rate);
      while (ctx.currentTime * rate < Ea - target) await yieldTask();
      const lead = Ea - ctx.currentTime * rate;
      const b = ctx.createBufferSource(); b.buffer = buf; b.connect(node); b.start(Ea / rate, 0.05); b.stop((Ea + Math.round(0.05 * rate)) / rate);
      while (ctx.currentTime * rate < Ea + 0.1 * rate) await sleep(5);
      const { a: out } = await dump(Ea - 1024, Ea + 1024);
      let before = 0, after = 0;
      for (let i = 0; i < 1024; i++) { if (out[i] === 0) before++; if (out[1024 + i] === 0) after++; }
      rows.push({ target, lead: Math.round(lead), before, after });
      await sleep(20);
    }
    // currentTime-askel pääsäikeessä (kuinka suurin harppauksin kello päivittyy)
    let last = ctx.currentTime, step = 0;
    const t0 = performance.now();
    while (performance.now() - t0 < 1000) { await yieldTask(); const now = ctx.currentTime; if (now !== last) { step = Math.max(step, Math.round((now - last) * rate)); last = now; } }
    return { rows, step, baseLatency: ctx.baseLatency, outputLatency: ctx.outputLatency };
  }, rate);
  writeFileSync(`qa225l5/ennakko-${info.project.name}-${rate}.json`, JSON.stringify(result, null, 1));
  console.log('ENNAKKO', info.project.name, rate, 'askel', result.step, 'baseLatency', result.baseLatency, 'outputLatency', result.outputLatency);
  for (const r of result.rows as { target: number; lead: number; before: number; after: number }[]) if (r.before || r.after) console.log('PUDOTUS', info.project.name, rate, JSON.stringify(r));
});
