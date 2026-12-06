import { test, expect } from '@playwright/test';

/**
 * #225 L5.2 (tutkimus, ei yhdistetä): myöhästyykö palan aloitus, kun se ajastetaan heti purun ja altaaseen
 * kopioinnin jälkeen? Ilman soitinta: kolmen raidan ~10 s:n MP3-viipaleet puretaan (kuten fill), kopioidaan
 * 480 000 näytteen puskureihin ja askelsignaali (128 × 1,0) ajastetaan start(when). AudioWorklet-nauhuri (oma
 * kehyslaskuri) kertoo todellisen alkukehyksen; myöhästyminen = todellinen − ajastettu kehys.
 * Muunnelmat: A nykyinen (ennakko 50 ms heti purun jatkossa), B tehtävänvaihto (setTimeout 0) ennen ajastusta,
 * C ennakko 100 ms, K kontrolli (ei purkua, ajastus omassa tehtävässään, 50 ms).
 */
const DIR = '/assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-';
const VARIANTS = [
  { name: 'A', lead: 0.05, decode: true, yieldTask: false },
  { name: 'B', lead: 0.05, decode: true, yieldTask: true },
  { name: 'C', lead: 0.1, decode: true, yieldTask: false },
  { name: 'K', lead: 0.05, decode: false, yieldTask: true },
];

for (const rate of [48000, 44100]) {
  test(`aloituksen myöhästyminen purun jälkeen ${rate}`, async ({ page }, testInfo) => {
    test.setTimeout(400000);
    await page.goto('/kitaraharjoittelija.html');
    const rows = await page.evaluate(async ({ DIR, VARIANTS, rate, trials }) => {
      const ctx = new AudioContext({ sampleRate: rate });
      await ctx.resume();
      const code = `class R extends AudioWorkletProcessor {
        constructor(o) { super(); this.size = o.processorOptions.size; this.ring = new Float32Array(this.size); this.end = -1;
          this.port.onmessage = e => { const { id, from, to } = e.data; let hit = -1;
            if (this.end >= 0 && from >= this.end - this.size) for (let f = from; f < Math.min(to, this.end); f++) if (Math.abs(this.ring[f % this.size]) > 0.5) { hit = f; break; }
            this.port.postMessage({ id, hit, end: this.end }); }; }
        process(inputs) { let frame = currentFrame; if (this.end >= 0 && frame !== this.end) frame = Math.max(frame, this.end);
          const ch = inputs[0] && inputs[0][0]; for (let i = 0; i < 128; i++) this.ring[(frame + i) % this.size] = ch ? ch[i] : 0;
          this.end = frame + 128; return true; } }
        registerProcessor('l52-aloitus', R);`;
      await ctx.audioWorklet.addModule(URL.createObjectURL(new Blob([code], { type: 'application/javascript' })));
      const node = new AudioWorkletNode(ctx, 'l52-aloitus', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1], processorOptions: { size: rate * 20 } });
      const mute = ctx.createGain(); mute.gain.value = 0; node.connect(mute).connect(ctx.destination);
      let next = 0; const pending = new Map<number, (v: { hit: number; end: number }) => void>();
      node.port.onmessage = e => { pending.get(e.data.id)!(e.data); pending.delete(e.data.id); };
      const find = (from: number, to: number) => new Promise<{ hit: number; end: number }>(resolve => { const id = ++next; pending.set(id, resolve); node.port.postMessage({ id, from, to }); });
      const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
      const decoder = rate === 48000 ? ctx : new OfflineAudioContext(1, 1, 48000);
      const bytes = await Promise.all(['saestys', 'kitara', 'laulu'].map(async t => new Uint8Array(await (await fetch(DIR + t + '.mp3')).arrayBuffer())));
      // MPEG-1 Layer III -kehysten alut (ID3 ohitetaan): Firefox purkaa vain kehyksen otsakkeesta alkavan viipaleen.
      const frames = (b: Uint8Array) => {
        let pos = b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33 ? 10 + ((b[6] << 21) | (b[7] << 14) | (b[8] << 7) | b[9]) : 0;
        const rates = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], srs = [44100, 48000, 32000];
        const out: number[] = [];
        while (pos + 4 <= b.length && b[pos] === 0xff && (b[pos + 1] & 0xe0) === 0xe0) {
          out.push(pos);
          const br = rates[b[pos + 2] >> 4], sr = srs[(b[pos + 2] >> 2) & 3], pad = (b[pos + 2] >> 1) & 1;
          if (!br || !sr) break;
          pos += Math.floor(144000 * br / sr) + pad;
        }
        return out;
      };
      const offsets = bytes.map(frames);
      const pool = [0, 1, 2].map(() => ctx.createBuffer(2, 480000, 48000));
      const step = ctx.createBuffer(1, 4800, 48000); step.getChannelData(0).fill(1);
      const out: unknown[] = [];
      for (let trial = 0; trial < trials; trial++) for (const v of VARIANTS) {
        const first = 1000 + ((trial * 7919) % 6000);
        let copyMs = 0, decodeMs = 0;
        if (v.decode) {
          const d0 = performance.now();
          const decoded = await Promise.all(bytes.map((b, k) => decoder.decodeAudioData(b.slice(offsets[k][first], offsets[k][first + 420]).buffer)));
          decodeMs = performance.now() - d0;
          const c0 = performance.now();
          decoded.forEach((d, k) => { for (let c = 0; c < 2; c++) pool[k].copyToChannel(d.getChannelData(Math.min(c, d.numberOfChannels - 1)).subarray(0, Math.min(480000, d.length)), c, 0); });
          copyMs = performance.now() - c0;
        }
        if (v.yieldTask) await wait(0);
        const call = ctx.currentTime;
        const when = Math.ceil((call + v.lead) * ctx.sampleRate) / ctx.sampleRate;
        const source = ctx.createBufferSource(); source.buffer = step; source.connect(node); source.start(when);
        await wait(v.lead * 1000 + 350);
        const target = Math.round(when * ctx.sampleRate);
        const found = await find(target - 8192, target + 16384);
        out.push({ v: v.name, trial, lead: v.lead, decodeMs: Math.round(decodeMs), copyMs: Math.round(copyMs * 10) / 10, late: found.hit < 0 ? null : found.hit - target });
        source.disconnect();
      }
      await ctx.close();
      return out;
    }, { DIR, VARIANTS, rate, trials: 30 });
    const summary: Record<string, unknown> = {};
    for (const v of VARIANTS) {
      const mine = (rows as { v: string; late: number | null; copyMs: number; decodeMs: number }[]).filter(r => r.v === v.name);
      const lates = mine.map(r => r.late).filter((x): x is number => x !== null);
      summary[v.name] = { n: mine.length, myohassa: lates.filter(x => x > 0).length, puuttuu: mine.filter(r => r.late === null).length,
        maxKehyksia: Math.max(0, ...lates), aikaisin: Math.min(0, ...lates), kopioMsMax: Math.max(...mine.map(r => r.copyMs)), purkuMsMax: Math.max(...mine.map(r => r.decodeMs)) };
    }
    await testInfo.attach('l52-aloitus.json', { contentType: 'application/json', body: JSON.stringify({ rate, summary, rows }, null, 1) });
    console.log(rate, JSON.stringify(summary));
    expect(rows).toHaveLength(120);
  });
}
