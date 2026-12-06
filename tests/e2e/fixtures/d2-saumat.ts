/**
 * #225 / L5: D2-kappalesoittimen äänipalojen saumojen mittausvaljas (tests/e2e/song-d2-saumat.spec.ts).
 *
 * Mitä mitataan ja mihin verrataan (ei soittimen omia laskelmia):
 * - Luotain kirjaa jokaisen AudioBufferSourceNoden start(when, offset)- ja stop(when)-kutsun sekä kontekstin kellon
 *   kutsuhetkellä. Raita tunnistetaan liitännästä soittimen raitatuloon (player.inputs).
 * - Puskurin sisällöstä otetaan kopio palan alusta ja lopusta heti ajastuksen yhteydessä, joten altaan paikan
 *   myöhempi uudelleenkäyttö ei vaikuta tulokseen.
 * - Sisältö verrataan saman MP3:n koko tiedoston purkuun erillisessä OfflineAudioContextissa (48 kHz), ei soittimen
 *   readRange-purkuun. Palan aikajanakohta haetaan vertailusta, ja sen on erotuttava ±1 näytteen siirroksesta.
 * - AudioWorklet-rengasnauhuri tallentaa raitatulojen todellisen renderöidyn äänen. Saumakohdan ääni verrataan
 *   ajastettujen puskurien lineaariseen interpolointiin (Chromium ja WebKit soittavat eri taajuuden puskurin niin).
 *
 * Mittauksen tarkkuus ja toleranssien perusteet: docs/qa/225-l5-saumat/README.md.
 */
export type Track = 'backing' | 'guitar' | 'vocals';
export const TRACKS: readonly Track[] = ['backing', 'guitar', 'vocals'];

export type SeamProbeOptions = {
  /** Verkkoportti: raidasta saapuu heti vain näin monen sekunnin osuus (koko kappale = songSeconds). */
  gateSeconds?: number;
  songSeconds?: number;
};

/** Init-skripti. Kaikki apufunktiot ovat sisällä, koska Playwright sarjallistaa funktion sivulle. */
export function installSeamProbe(options: SeamProbeOptions) {
  type Rec = {
    context: BaseAudioContext; input: unknown; buffer: AudioBuffer | null; label: string; argCount: number;
    when: number; offset: number; duration?: number; call: number; stop?: number; stoppedAt?: number;
    head?: Float32Array[]; headFrom?: number; tail?: Float32Array[]; tailFrom?: number;
  };
  const SNAP = 2048 + 4;
  const w = window as unknown as Record<string, unknown>;
  const originalFetch = window.fetch.bind(window);
  const probe = {
    label: '', sources: [] as Rec[], decodeDelayMs: 0, delayedDecodes: 0, fetch: originalFetch,
    gate: null as null | { limit: number; release(): void; fail(): void; requests: number },
    recorder: null as unknown,
  };
  w.__saumat = probe;

  /** Kopio puskurin kanavista väliltä [from, from + count) rajattuna puskuriin; palauttaa todellisen alun. */
  const snapshot = (buffer: AudioBuffer, from: number, count: number): [number, Float32Array[]] => {
    const start = Math.max(0, Math.min(buffer.length, from)), end = Math.max(start, Math.min(buffer.length, from + count));
    return [start, Array.from({ length: buffer.numberOfChannels }, (_, c) => {
      const out = new Float32Array(end - start);
      buffer.copyFromChannel(out, c, start);
      return out;
    })];
  };

  const create = BaseAudioContext.prototype.createBufferSource;
  BaseAudioContext.prototype.createBufferSource = function (this: BaseAudioContext) {
    const source = create.call(this);
    const rec: Rec = { context: this, input: null, buffer: null, label: '', argCount: 0, when: NaN, offset: NaN, call: NaN };
    const connect = source.connect, start = source.start, stop = source.stop;
    source.connect = function (this: AudioBufferSourceNode, ...args: unknown[]) {
      rec.input = args[0];
      return Reflect.apply(connect, this, args);
    } as typeof source.connect;
    source.start = function (this: AudioBufferSourceNode, ...args: [number?, number?, number?]) {
      const call = this.context.currentTime;
      Reflect.apply(start, this, args);
      const buffer = this.buffer;
      if (!buffer) return;
      Object.assign(rec, { buffer, label: probe.label, argCount: args.length, when: args[0] ?? 0, offset: args[1] ?? 0, duration: args[2], call });
      [rec.headFrom, rec.head] = snapshot(buffer, Math.round(rec.offset * buffer.sampleRate), SNAP);
      probe.sources.push(rec);
    };
    source.stop = function (this: AudioBufferSourceNode, ...args: [number?]) {
      const now = this.context.currentTime;
      Reflect.apply(stop, this, args);
      if (!rec.buffer) return;
      const when = args[0];
      if (when === undefined || when <= now) { rec.stoppedAt ??= now; return; }
      rec.stop = when;
      const ctxRate = this.context.sampleRate, rate = rec.buffer.sampleRate;
      // Soitettu sisältö näytteinä (ei pyöristetä tarkistusta varten; kopio kattaa pyöristetyn alueen).
      const played = Math.floor((when - rec.when) * ctxRate * rate / ctxRate + 1e-6);
      [rec.tailFrom, rec.tail] = snapshot(rec.buffer, rec.headFrom! + played - (SNAP - 2), SNAP);
    };
    return source;
  };

  // Hidas purku (e1): soittimen palapurku valmistuu viiveellä, kun decodeDelayMs > 0.
  const decode = BaseAudioContext.prototype.decodeAudioData;
  BaseAudioContext.prototype.decodeAudioData = function (this: BaseAudioContext, ...args: unknown[]) {
    const result = Reflect.apply(decode, this, args) as Promise<AudioBuffer>;
    const delay = probe.decodeDelayMs;
    if (!(delay > 0)) return result;
    probe.delayedDecodes++;
    return result.then(buffer => new Promise<AudioBuffer>(resolve => setTimeout(() => resolve(buffer), delay)));
  } as typeof decode;

  // Verkkoportti (e2, e3): kappaleen raidat virtana, josta saapuu aluksi vain gateSeconds-osuus.
  if (options.gateSeconds !== undefined) {
    const open = new Set<ReadableStreamDefaultController<Uint8Array>>();
    const wake = new Set<() => void>();
    const gate = {
      limit: options.gateSeconds / (options.songSeconds ?? 1), requests: 0,
      release() { gate.limit = Infinity; for (const push of [...wake]) push(); },
      fail() { for (const controller of open) controller.error(new Error('L5: yhteys katkesi')); open.clear(); },
    };
    probe.gate = gate;
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input instanceof Request ? input.url : input);
      if (!/-(saestys|kitara|laulu)\.mp3(\?|$)/.test(url)) return originalFetch(input, init);
      gate.requests++;
      const bytes = new Uint8Array(await (await originalFetch(url)).arrayBuffer());
      let sent = 0;
      const body = new ReadableStream<Uint8Array>({
        start(controller) {
          open.add(controller);
          init?.signal?.addEventListener('abort', () => {
            if (open.delete(controller)) controller.error(new DOMException('keskeytetty', 'AbortError'));
          });
          const push = () => {
            if (!open.has(controller)) { wake.delete(push); return; }
            const allowed = gate.limit === Infinity ? bytes.length : Math.floor(bytes.length * gate.limit);
            const end = Math.min(bytes.length, allowed, sent + 262144);
            if (end > sent) { controller.enqueue(bytes.slice(sent, end)); sent = end; }
            if (sent === bytes.length) { open.delete(controller); wake.delete(push); controller.close(); return; }
            if (end < Math.min(bytes.length, allowed) || allowed === bytes.length) setTimeout(push, 10);
            else wake.add(push); // Portti kiinni: odotetaan release()-kutsua, ei kyselyä.
          };
          push();
        },
      });
      return new Response(body, { headers: { 'Content-Length': String(bytes.length), 'Content-Type': 'audio/mpeg' } });
    };
  }
}

/**
 * Kytkee AudioWorklet-rengasnauhurin soittimen raitatuloihin. Nauhuri tallentaa jokaisen renderöintijakson
 * (128 kehystä) kanavan 0, ja dump() palauttaa pyydetyt kehysvälit, jos ne ovat vielä renkaassa.
 */
export async function attachSeamRecorder(ringSeconds: number) {
  const w = window as unknown as { __saumat: { recorder: unknown }; __kappaleD1: { context: AudioContext; player: { inputs: Record<string, AudioNode> } } };
  const { context, player } = w.__kappaleD1;
  const existing = w.__saumat.recorder as { context?: AudioContext } | null;
  if (existing?.context === context) return { rate: context.sampleRate, reused: true };
  const size = Math.ceil(ringSeconds * context.sampleRate / 128) * 128;
  // Kehys lasketaan itse (yksi process() = yksi 128 kehyksen jakso): Chromiumin currentFrame jäi mitatusti
  // kerran edellisen jakson arvoon, jolloin jakso tallentui väärään kohtaan (docs/qa/225-l5-saumat/README.md).
  // Jokainen jakso merkitään järjestysnumerollaan, ja dump() hylkää välin, jossa yksikin jakso puuttuu.
  const code = `class L5SeamRecorder extends AudioWorkletProcessor {
    constructor(options) {
      super();
      this.size = options.processorOptions.size;
      this.quanta = this.size / 128;
      this.rings = [0, 1, 2].map(() => new Float32Array(this.size));
      this.stamps = new Float64Array(this.quanta).fill(-1);
      this.first = -1; this.end = -1; this.stale = 0; this.jumps = 0;
      this.port.onmessage = event => {
        const { id, ranges } = event.data;
        const out = ranges.map(([from, to]) => {
          if (this.first < 0 || from < Math.max(this.first, this.end - this.size) || to > this.end || to <= from) return null;
          for (let q = Math.floor(from / 128); q * 128 < to; q++) if (this.stamps[q % this.quanta] !== q) return null;
          return this.rings.map(ring => { const a = new Float32Array(to - from); for (let f = from; f < to; f++) a[f - from] = ring[f % this.size]; return a; });
        });
        this.port.postMessage({ id, out, first: this.first, end: this.end, stale: this.stale, jumps: this.jumps });
      };
    }
    process(inputs) {
      let frame = currentFrame;
      if (this.end >= 0 && frame !== this.end) {
        if (frame < this.end) { this.stale++; frame = this.end; } else this.jumps++;
      }
      if (this.first < 0) this.first = frame;
      for (let k = 0; k < 3; k++) {
        const channel = inputs[k] && inputs[k][0];
        const ring = this.rings[k];
        for (let i = 0; i < 128; i++) ring[(frame + i) % this.size] = channel ? channel[i] : 0;
      }
      this.stamps[(frame / 128) % this.quanta] = frame / 128;
      this.end = frame + 128;
      return true;
    }
  }
  registerProcessor('l5-saumanauhuri', L5SeamRecorder);`;
  const url = URL.createObjectURL(new Blob([code], { type: 'application/javascript' }));
  await context.audioWorklet.addModule(url);
  const node = new AudioWorkletNode(context, 'l5-saumanauhuri', {
    numberOfInputs: 3, numberOfOutputs: 1, outputChannelCount: [1], processorOptions: { size },
  });
  const sink = context.createGain();
  sink.gain.value = 0;
  node.connect(sink).connect(context.destination);
  (['backing', 'guitar', 'vocals'] as const).forEach((track, index) => player.inputs[track].connect(node, 0, index));
  let next = 0;
  const pending = new Map<number, (value: unknown) => void>();
  node.port.onmessage = event => { pending.get(event.data.id)?.(event.data); pending.delete(event.data.id); };
  w.__saumat.recorder = {
    context, node, size,
    dump(ranges: [number, number][]) {
      const id = ++next;
      return new Promise(resolve => { pending.set(id, resolve); node.port.postMessage({ id, ranges }); });
    },
  };
  // Nauhuri on valmis vasta, kun se on renderöinyt ensimmäisen jakson.
  const started = performance.now();
  while (performance.now() - started < 5000) {
    const state = await (w.__saumat.recorder as { dump(r: [number, number][]): Promise<{ end: number }> }).dump([]);
    if (state.end > 0) return { rate: context.sampleRate, reused: false };
    await new Promise(resolve => setTimeout(resolve, 20));
  }
  throw new Error('L5: nauhuri ei käynnistynyt 5 s:ssa');
}

/**
 * Näytteistää { kontekstin kello, soittimen kohta } väliajoin, kunnes kohta >= until tai aikaraja täyttyy.
 * seek: kelaa soittimen ensin samassa kutsussa, jolloin ensimmäinen näyte on varmasti ennen istunnon ensimmäistä saumaa.
 */
export async function samplePositions({ until, intervalMs, timeoutMs, seek, label, click }: {
  until: number; intervalMs: number; timeoutMs: number; seek?: number; label?: string; click?: string;
}) {
  const w = window as unknown as { __saumat: { label: string }; __kappaleD1: { context: AudioContext; player: { position(t?: number): number; seek(at: number): void } } };
  const { context, player } = w.__kappaleD1;
  if (label !== undefined) w.__saumat.label = label;
  if (seek !== undefined) player.seek(seek);
  // Käyttöliittymän painallus (esim. jatko) samassa kutsussa: ensimmäinen näyte on ennen istunnon ensimmäistä palaa.
  if (click !== undefined) (document.querySelector(click) as HTMLElement).click();
  const samples: { t: number; p: number }[] = [];
  const started = performance.now();
  for (;;) {
    const t = context.currentTime;
    const p = player.position(t);
    samples.push({ t, p });
    if (p >= until) return { samples, reached: true };
    if (performance.now() - started > timeoutMs) return { samples, reached: false };
    await new Promise(resolve => setTimeout(resolve, intervalMs));
  }
}

export type SessionSpec = {
  label: string;
  /** Odotettu aloituskohta sekunteina (kelaus tai jatko). */
  start: number;
  /** Sallittu ero (MP3-näytteinä) ruudukkoon pyöristetystä aloituskohdasta. 0 = täsmälleen pyöristetty kohta. */
  startTolerance?: number;
  /** Aikajanan saumat (sekunteina), jotka istunnon on soitettava ja jotka tarkistetaan renderöidystä äänestä. */
  seams: number[];
  /** Palan odotus sauman yli on sallittu (e2): aukko kirjataan, mutta sisällön on jatkuttava saumasta. */
  allowWaitGap?: boolean;
};

export type SeamAnalysis = { failures: string[]; sessions: unknown[] };

/** Sivulla ajettava analyysi. Palauttaa hylkäysperusteet (tyhjä = hyväksytty) ja mitatut arvot liitteeksi. */
export async function analyzeSeams({ urls, sessions, positions, tolerance, renderTolerance }: {
  urls: Record<string, string>; sessions: SessionSpec[];
  positions: { label: string; samples: { t: number; p: number }[] }[];
  tolerance: number; renderTolerance: number;
}): Promise<SeamAnalysis> {
  type Rec = {
    context: BaseAudioContext; input: unknown; buffer: AudioBuffer; label: string; argCount: number; when: number; offset: number;
    duration?: number; call: number; stop?: number; stoppedAt?: number; head: Float32Array[]; headFrom: number; tail?: Float32Array[]; tailFrom?: number;
  };
  type Piece = { recs: Record<string, Rec>; when: number; F: number; E: number; o: number; L: number; T: number; cancelled: boolean; early: boolean; stoppedAt?: number };
  const w = window as unknown as {
    __saumat: { sources: Rec[]; decodeDelayMs: number; fetch: typeof fetch; recorder: { dump(r: [number, number][]): Promise<{ out: (Float32Array[] | null)[]; end: number; stale: number; jumps: number }> } | null };
    __kappaleD1: { context: AudioContext; player: { inputs: Record<string, AudioNode>; events: { kind: string }[] } };
  };
  const probe = w.__saumat;
  const { context, player } = w.__kappaleD1;
  const failures: string[] = [];
  const fail = (message: string) => failures.push(message);
  const tracks = ['backing', 'guitar', 'vocals'];
  const rate = context.sampleRate, MP3 = 48000;
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  const grid = MP3 / gcd(MP3, Math.round(rate));
  const N = 2048;
  const isInt = (x: number, eps = 1e-6) => Number.isFinite(x) && Math.abs(x - Math.round(x)) <= eps;
  const trackOf = (rec: Rec) => tracks.find(track => player.inputs[track] === rec.input);

  // Riippumaton vertailu: koko MP3:n purku (alku riittää: ensimmäiset 40 s).
  probe.decodeDelayMs = 0;
  const keep = 40 * MP3;
  const decoder = new OfflineAudioContext(2, 1, MP3);
  const ref: Record<string, Float32Array[]> = {};
  for (const track of tracks) {
    const response = await probe.fetch(urls[track], { cache: 'no-store' });
    const full = await decoder.decodeAudioData(await response.arrayBuffer());
    if (full.sampleRate !== MP3 || full.numberOfChannels !== 2) fail(`${track}: vertailupurku ${full.sampleRate} Hz / ${full.numberOfChannels} kanavaa`);
    ref[track] = [0, 1].map(c => full.getChannelData(Math.min(c, full.numberOfChannels - 1)).slice(0, keep));
  }
  // Selaimen resamplaus kalibroidaan offline-kontekstissa: Chromium ja WebKit interpoloivat lineaarisesti,
  // Firefox käyttää Speex-resampleria (mitattu ero 0,004–0,012 lineaariseen malliin 44,1 kHz:llä).
  let engineLinear = true, engineError = 0;
  if (Math.round(rate) !== MP3) {
    const offline = new OfflineAudioContext(1, 4096, rate);
    const buffer = offline.createBuffer(1, 8192, MP3), d = buffer.getChannelData(0);
    let seed = 1;
    for (let i = 0; i < d.length; i++) { seed = (seed * 16807) % 2147483647; d[i] = seed / 2147483647 - 0.5; }
    const source = offline.createBufferSource();
    source.buffer = buffer;
    source.connect(offline.destination);
    source.start(0, 480 / MP3);
    const out = (await offline.startRendering()).getChannelData(0);
    for (let f = 0; f < 2000; f++) {
      const pos = 480 + f * MP3 / rate, i0 = Math.floor(pos + 1e-9), frac = pos - i0;
      engineError = Math.max(engineError, Math.abs(out[f] - (frac < 1e-9 ? d[i0] : d[i0] + (d[i0 + 1] - d[i0]) * frac)));
    }
    engineLinear = engineError <= 1e-6;
  }
  /** Suurin poikkeama: puskurikopio (alkaen kohdasta at) vs. vertailu aikajanan kohdasta T alkaen, n näytettä. */
  const error = (copy: Float32Array[], at: number, track: string, T: number, n: number) => {
    let max = 0;
    for (let c = 0; c < 2; c++) {
      const a = copy[Math.min(c, copy.length - 1)], b = ref[track][c];
      if (T < 0 || T + n > b.length || at < 0 || at + n > a.length) return Infinity;
      for (let i = 0; i < n; i++) { const d = Math.abs(a[at + i] - b[T + i]); if (!(d <= max)) max = d; }
    }
    return max;
  };
  /** Sisältö vastaa kohtaa T (≤ tolerance) kaikilla raidoilla, ja ainakin yksi raita erottaa ±1 näytteen siirroksen. */
  const match = (piece: Piece, which: 'head' | 'tail', T: number) => {
    const n = Math.min(N, Math.floor(piece.L));
    let worst = 0, discrimination = 0;
    for (const track of tracks) {
      const rec = piece.recs[track];
      const copy = which === 'head' ? rec.head : rec.tail;
      if (!copy) return { ok: false, worst: Infinity, discrimination: 0, missing: true };
      // Virheellinen (ei-kokonainen) pituus on jo hylätty; indeksi pyöristetään, jotta poikkeama raportoidaan lukuna.
      const at = which === 'head' ? 0 : (piece.o + Math.floor(piece.L) - n) - rec.tailFrom!;
      const e0 = error(copy, at, track, T, n);
      worst = Math.max(worst, e0);
      discrimination = Math.max(discrimination, Math.min(error(copy, at, track, T - 1, n), error(copy, at, track, T + 1, n)));
    }
    return { ok: worst <= tolerance && discrimination >= 10 * tolerance, worst, discrimination, missing: false };
  };

  const all = probe.sources.filter(rec => rec.context === context && rec.buffer && trackOf(rec));
  const nowFrame = context.currentTime * rate;
  const report: unknown[] = [];
  let recorderState: unknown = null;
  const kinds = player.events.map(event => event.kind);

  for (const spec of sessions) {
    const recs = all.filter(rec => rec.label === spec.label);
    const pieces: Piece[] = [];
    for (const rec of recs) {
      let piece = pieces[pieces.length - 1];
      if (!piece || piece.when !== rec.when || piece.recs[trackOf(rec)!]) {
        piece = { recs: {}, when: rec.when, F: NaN, E: NaN, o: NaN, L: NaN, T: NaN, cancelled: false, early: false };
        pieces.push(piece);
      }
      piece.recs[trackOf(rec)!] = rec;
    }
    const where = (k: number) => `${spec.label} pala ${k}`;
    if (!pieces.length) { fail(`${spec.label}: ei yhtään ajastettua palaa`); continue; }
    for (const [k, piece] of pieces.entries()) {
      const list = tracks.map(track => piece.recs[track]);
      if (list.some(rec => !rec)) { fail(`${where(k)}: kaikkia kolmea raitaa ei ajastettu samaan kehykseen`); piece.cancelled = true; continue; }
      const [first] = list;
      if (list.some(rec => rec.argCount < 2)) fail(`${where(k)}: start() ilman eksplisiittistä aikaa ja kohtaa`);
      if (list.some(rec => rec.offset !== first.offset || rec.stop !== first.stop || rec.duration !== undefined))
        fail(`${where(k)}: raitojen offset/stop eroavat tai start() käyttää kestoa`);
      if (list.some(rec => rec.buffer.sampleRate !== MP3 || rec.buffer.numberOfChannels !== 2)) fail(`${where(k)}: puskurin muoto ei ole 48 kHz stereo`);
      if (new Set(list.map(rec => rec.buffer)).size !== 3) fail(`${where(k)}: raidat jakavat puskurin`);
      const stoppedAt = Math.min(...list.map(rec => rec.stoppedAt ?? Infinity));
      piece.stoppedAt = Number.isFinite(stoppedAt) ? stoppedAt : undefined;
      piece.cancelled = stoppedAt <= first.when;
      if (piece.cancelled) continue;
      const F = first.when * rate, o = first.offset * MP3;
      if (!isInt(F)) fail(`${where(k)}: alku ${F.toFixed(4)} ei ole kokonainen kehys`);
      if (!isInt(o)) fail(`${where(k)}: offset ${o.toFixed(4)} ei ole kokonainen MP3-näyte`);
      // Kehys ja näyte kokonaislukuina (tarkistettu yllä); liukulukujen pyöristysvirhe ei siirrä indeksiä.
      piece.F = Math.round(F);
      piece.o = Math.round(o);
      if ((first.when - first.call) * rate < 128) fail(`${where(k)}: ajastettu vain ${((first.when - first.call) * rate).toFixed(1)} kehystä kellon edelle`);
      if (first.stop === undefined) { fail(`${where(k)}: palalle ei ajastettu pysäytystä`); piece.cancelled = true; continue; }
      const E = first.stop * rate;
      if (!isInt(E)) fail(`${where(k)}: pysäytys ${E.toFixed(4)} ei ole kokonainen kehys`);
      piece.E = Math.round(E);
      piece.L = (E - F) * MP3 / rate;
      if (!isInt(piece.L)) fail(`${where(k)}: soitettu sisältö ${piece.L.toFixed(4)} MP3-näytettä ei ole kokonaisluku (pituus ei ole ruudukossa ${grid})`);
      else piece.L = Math.round(piece.L);
      if (piece.o + piece.L > first.buffer.length + 1e-6) fail(`${where(k)}: pala soittaa puskurin lopun yli (${(piece.o + piece.L).toFixed(1)} > ${first.buffer.length})`);
      piece.early = piece.stoppedAt !== undefined && piece.stoppedAt < first.stop;
    }
    const played = pieces.filter(piece => !piece.cancelled);
    if (!played.length) { fail(`${spec.label}: istunnon kaikki palat peruttiin ennen soittoa`); continue; }

    // Istunnon aloituskohta haetaan sisällöstä (ei soittimen kirjanpidosta).
    const expected = Math.round(spec.start * MP3 / grid) * grid;
    const range = Math.max(spec.startTolerance ?? 0, 3 * grid + 2);
    let T0 = NaN, best = { worst: Infinity, discrimination: 0 } as { worst: number; discrimination: number };
    for (let step = 0; step <= 2 * range; step++) {
      // Lähin ensin: expected, +1, −1, +2, …
      const T = expected + (step % 2 ? (step + 1) / 2 : -step / 2);
      const result = match(played[0], 'head', T);
      if (result.worst < best.worst) best = result;
      if (result.ok) { T0 = T; break; }
    }
    const startInfo = { odotettu: expected, mitattu: T0, ero: T0 - expected, paras: best };
    if (!Number.isFinite(T0)) fail(`${spec.label}: aloituksen sisältöä ei löytynyt ±${range} näytteen päästä kohdasta ${expected} (paras virhe ${best.worst}, erottelu ${best.discrimination})`);
    else if (Math.abs(T0 - expected) > (spec.startTolerance ?? 0) || Math.abs(T0 - spec.start * MP3) > grid)
      fail(`${spec.label}: soitto alkoi aikajanan kohdasta ${T0} (${(T0 / MP3).toFixed(6)} s), odotettu ${expected} (${spec.start} s, ruudukko ${grid})`);
    played[0].T = T0;

    // Saumat: ajoitus, sisällön jatkuvuus ja renderöity ääni.
    const seams: unknown[] = [];
    const windows: { label: string; from: number; to: number; seam?: number }[] = [];
    windows.push({ label: 'alku', from: played[0].F, to: played[0].F + 1024 });
    for (let k = 0; k + 1 < played.length; k++) {
      const a = played[k], b = played[k + 1];
      if (a.early) break;
      if (!Number.isFinite(a.T)) {
        // Aloitusta ei löytynyt (hylätty yllä): saumoista tarkistetaan vain ajoitus.
        if (!spec.allowWaitGap && b.F - a.E !== 0) fail(`${spec.label}: palojen ${k}–${k + 1} sauma: aukko ${(b.F - a.E).toFixed(3)} kehystä`);
        continue;
      }
      b.T = a.T + Math.round(a.L);
      const gap = b.F - a.E;
      const tail = match(a, 'tail', a.T + Math.floor(a.L) - Math.min(N, Math.floor(a.L)));
      const head = match(b, 'head', b.T);
      const info = { aikajana: b.T, sekunnit: b.T / MP3, aukkoKehyksina: gap, loppu: tail, alku: head, kehys: b.F };
      seams.push(info);
      if (!spec.allowWaitGap && gap !== 0) fail(`${spec.label}: sauma ${(b.T / MP3).toFixed(4)} s: ${gap > 0 ? 'aukko' : 'päällekkäisyys'} ${gap.toFixed(3)} kehystä`);
      if (spec.allowWaitGap && gap < 0) fail(`${spec.label}: sauma ${(b.T / MP3).toFixed(4)} s: päällekkäisyys ${gap.toFixed(3)} kehystä odotuksen jälkeen`);
      if (!tail.ok) fail(`${spec.label}: palan ${k} loppu ei vastaa aikajanaa ennen saumaa ${(b.T / MP3).toFixed(4)} s (virhe ${tail.worst}, erottelu ${tail.discrimination})`);
      if (!head.ok) fail(`${spec.label}: palan ${k + 1} alku ei jatka aikajanaa saumasta ${(b.T / MP3).toFixed(4)} s (virhe ${head.worst}, erottelu ${head.discrimination})`);
      if (gap === 0) windows.push({ label: 'sauma', from: a.E - 1024, to: a.E + 1024, seam: b.T });
      else { windows.push({ label: 'ennen aukkoa', from: a.E - 1024, to: a.E + 256 }); windows.push({ label: 'aukon jälkeen', from: b.F - 256, to: b.F + 1024, seam: b.T }); }
    }
    for (const seam of spec.seams) {
      const at = Math.round(seam * MP3);
      const piece = played.find(p => p.T === at);
      if (!piece) { fail(`${spec.label}: saumaa ${seam} s ei soitettu tässä istunnossa`); continue; }
      if (nowFrame < piece.F + 1024 + 256) fail(`${spec.label}: saumaa ${seam} s ei ollut vielä renderöity analyysihetkellä`);
    }

    // Renderöity ääni: tallennus vs. ajastettujen puskurien malli. Lineaarinen malli, jos selain resampleroi
    // lineaarisesti (kalibroitu yllä); muuten saman selaimen offline-renderöinti samoista paloista ja ajoista.
    const offlineModel = async (from: number, to: number) => {
      const active = played.filter(p => p.F < to && p.E > from);
      if (!active.length || active.some(p => p.early && p.stoppedAt! * rate < to)) return null;
      const base = Math.min(...active.map(p => p.F)), length = to - base;
      const offline = new OfflineAudioContext(3, length, rate);
      const merger = offline.createChannelMerger(3);
      merger.connect(offline.destination);
      for (const p of active) for (const [k, track] of tracks.entries()) {
        const rec = p.recs[track];
        const buffer = offline.createBuffer(1, rec.buffer.length, MP3);
        const channel = buffer.getChannelData(0);
        channel.set(rec.head[0], rec.headFrom);
        if (rec.tail) channel.set(rec.tail[0], rec.tailFrom!);
        const source = offline.createBufferSource();
        source.buffer = buffer;
        source.connect(merger, 0, k);
        source.start((p.F - base) / rate, p.o / MP3);
        source.stop((p.E - base) / rate);
      }
      const out = await offline.startRendering();
      return { base, data: tracks.map((_, k) => out.getChannelData(k)) };
    };
    const recorder = probe.recorder;
    if (!recorder) fail(`${spec.label}: nauhuria ei kytketty`);
    const rendered: unknown[] = [];
    const due = windows.filter(win => win.to <= nowFrame - 256);
    const dumped = recorder ? await recorder.dump(due.map(win => [Math.round(win.from), Math.round(win.to)])) : null;
    if (dumped) recorderState = { vanhentuneetKehysnumerot: dumped.stale, hypyt: dumped.jumps };
    for (const [i, win] of due.entries()) {
      const data = dumped?.out[i];
      if (!data) { fail(`${spec.label}: ${win.label} ${Math.round(win.from)}–${Math.round(win.to)} puuttuu nauhurista (ylikirjoitettu tai jakso puuttuu)`); continue; }
      const engine = engineLinear ? null : await offlineModel(Math.round(win.from), Math.round(win.to));
      if (!engineLinear && !engine) { fail(`${spec.label}: ${win.label}: offline-mallia ei voitu muodostaa`); continue; }
      let worst = 0, worstAt = -1, energy = 0, compared = 0, worstInfo: unknown = null;
      for (const [k, track] of tracks.entries()) {
        for (let f = Math.round(win.from); f < Math.round(win.to); f++) {
          let model = 0, unknown = false;
          if (engine) model = engine.data[k][f - engine.base];
          else for (const piece of played) {
            if (!(piece.F <= f && (f < piece.E || piece.early))) continue;
            if (piece.early && f >= piece.stoppedAt! * rate - 2048) { unknown = true; continue; }
            const rec = piece.recs[track];
            const pos = piece.o + (f - piece.F) * MP3 / rate;
            const i0 = Math.floor(pos + 1e-9), frac = pos - i0;
            const pick = (index: number) => {
              if (index >= rec.buffer.length) return 0;
              if (rec.head && index >= rec.headFrom && index < rec.headFrom + rec.head[0].length) return rec.head[0][index - rec.headFrom];
              if (rec.tail && index >= rec.tailFrom! && index < rec.tailFrom! + rec.tail[0].length) return rec.tail[0][index - rec.tailFrom!];
              unknown = true;
              return 0;
            };
            model += frac < 1e-9 ? pick(i0) : pick(i0) + (pick(i0 + 1) - pick(i0)) * frac;
          }
          if (unknown) continue;
          // Ennen istunnon ensimmäistä palaa edellisen istunnon välitön pysäytys voi vielä soida: ei verrata.
          if (f < played[0].F) continue;
          const actual = data[k][f - Math.round(win.from)];
          const d = Math.abs(actual - model);
          compared++;
          energy = Math.max(energy, Math.abs(model));
          if (!(d <= worst)) {
            worst = d; worstAt = f;
            const near = played.filter(p => Math.abs(p.F - f) < 4096 || Math.abs(p.E - f) < 4096).map(p => ({ F: p.F, E: p.E, o: p.o, L: p.L }));
            // Muut (toisten istuntojen) lähteet, jotka voivat vielä soida tässä kehyksessä: välitön pysäytys ei ole kehystarkka.
            const others = all.filter(rec => rec.label !== spec.label && trackOf(rec) === track && rec.when * rate <= f &&
              (rec.stop === undefined || rec.stop * rate > f) && (rec.stoppedAt === undefined || rec.stoppedAt * rate + 8192 > f))
              .map(rec => ({ label: rec.label, F: rec.when * rate, o: rec.offset * MP3, stop: rec.stop !== undefined ? rec.stop * rate : null,
                stoppedAt: rec.stoppedAt !== undefined ? rec.stoppedAt * rate : null }));
            worstInfo = { track, actual, model, near, others, around: Array.from(data[k].slice(Math.max(0, f - Math.round(win.from) - 3), f - Math.round(win.from) + 4)) };
          }
        }
      }
      if (!(worst <= renderTolerance) && worstInfo) {
        // Diagnostiikka: missä poikkeama alkaa ja loppuu, ja selittääkö sen toisen istunnon lähde, joka soi yhä
        // (välitön stop() toteutuu selaimessa myöhässä). Toisen lähteen sisältö arvioidaan vertailupurusta.
        const k = tracks.indexOf((worstInfo as { track: string }).track), track = tracks[k], from = Math.round(win.from);
        const residual = (f: number) => {
          let model = 0;
          if (engine) model = engine.data[k][f - engine.base];
          return data[k][f - from] - model;
        };
        let first = -1, last = -1;
        for (let f = Math.max(from, played[0].F); f < Math.round(win.to); f++) if (Math.abs(residual(f)) > 1e-3) { if (first < 0) first = f; last = f; }
        const interp = (arr: Float32Array, pos: number) => { const i = Math.floor(pos), fr = pos - i; return arr[i] + ((arr[i + 1] ?? 0) - arr[i]) * fr; };
        const others = all.filter(rec => rec.label !== spec.label && trackOf(rec) === track && rec.stoppedAt !== undefined && rec.when * rate < Math.round(win.to))
          .map(rec => {
            // Vanhan lähteen aikajana: kopion alku haetaan vertailusta (allaspaikan alku = T − o).
            let T = NaN;
            for (let c = -4000; c <= 4000 && !Number.isFinite(T); c++) {
              const at = Math.round(rec.offset * MP3) + c;
              if (at >= 0 && error(rec.head, 0, track, at, 512) <= tolerance) T = at;
            }
            let explained = NaN;
            if (Number.isFinite(T) && first >= 0) {
              explained = 0;
              for (let f = first; f <= last; f++) {
                const other = interp(ref[track][0], T + (f - rec.when * rate) * MP3 / rate);
                explained = Math.max(explained, Math.abs(residual(f) - other));
              }
            }
            return { label: rec.label, F: rec.when * rate, stoppedAt: rec.stoppedAt! * rate, T, jaannosMiinusVanha: explained };
          });
        (worstInfo as Record<string, unknown>).jaannos = { alku: first, loppu: last, muut: others };
      }
      rendered.push({ ...win, malli: engine ? 'offline' : 'lineaarinen', worst, worstAt, compared, energy, worstInfo });
      if (compared === 0) fail(`${spec.label}: ${win.label}: renderöityä ääntä ei voitu verrata`);
      else if (!(worst <= renderTolerance)) fail(`${spec.label}: ${win.label} kehyksessä ${worstAt}: renderöity ääni poikkeaa ajastetusta ${worst} ${JSON.stringify(worstInfo)}`);
    }
    for (const seam of spec.seams) {
      const at = Math.round(seam * MP3);
      if (!rendered.some(r => (r as { seam?: number; compared: number }).seam === at && (r as { compared: number }).compared > 0))
        fail(`${spec.label}: sauman ${seam} s renderöityä ääntä ei tarkistettu`);
    }

    // Toistokohta: monotoninen, oikea nopeus ja sama kuin ajastettu sisältö (kohta haettu sisällöstä).
    const sampleSets = positions.filter(set => set.label === spec.label);
    const positionReport: unknown[] = [];
    for (const { samples } of sampleSets) {
      let worstSlope = 0, worstModel = 0, crossed = false;
      for (let i = 0; i < samples.length; i++) {
        const { t, p } = samples[i];
        const frame = t * rate;
        let piece = played[0];
        for (const candidate of played) if (candidate.F <= frame && Number.isFinite(candidate.T)) piece = candidate;
        // Ennen istunnon ensimmäistä ajastusta soitin raportoi edellisen tilan (esim. tauon pyöristämättömän kohdan).
        // Sama renderöintijakso voi olla sekä ennen että jälkeen ajastuksen, joten vaaditaan kellon eteneminen.
        const scheduled = t > played[0].recs.backing.call;
        if (scheduled && Number.isFinite(piece.T) && (!piece.early || frame < piece.stoppedAt! * rate)) {
          const into = Math.max(0, Math.min((frame - piece.F) * MP3 / rate, piece.L));
          worstModel = Math.max(worstModel, Math.abs(p - (piece.T + into) / MP3));
        }
        if (i === 0) continue;
        const prev = samples[i - 1];
        if (played.some(piece => piece !== played[0] && prev.t * rate < piece.F && t * rate >= piece.F)) crossed = true;
        // Monotonisuus ja nopeus vasta ajastuksen jälkeen (jatko pyöristää tauon kohdan ruudukkoon, ±1 ruudukko sallittu).
        if (!(prev.t > played[0].recs.backing.call)) continue;
        if (p < prev.p) fail(`${spec.label}: toistokohta palasi taaksepäin ${prev.p} → ${p}`);
        const dt = t - prev.t;
        if (dt <= 0) { if (p !== prev.p) fail(`${spec.label}: kohta muuttui ilman kellon etenemistä`); continue; }
        const slope = (p - prev.p) / dt;
        // Nopeus mitataan vasta, kun istunnon ensimmäinen pala soi (ennen sitä kohta pysyy aloituksessa, mallivertailu yllä).
        const sounding = prev.t * rate >= played[0].F && (!played[0].early || t * rate < played[0].stoppedAt! * rate);
        if (!spec.allowWaitGap && sounding) worstSlope = Math.max(worstSlope, Math.abs(slope - 1));
      }
      positionReport.push({ count: samples.length, worstSlope, worstModel, crossed });
      if (worstSlope > 1e-3) fail(`${spec.label}: toistokohdan nopeus poikkesi ${worstSlope.toExponential(3)} (raja 1e-3)`);
      if (worstModel > 1 / rate + 1e-9) fail(`${spec.label}: soittimen kohta poikkesi ajastetusta sisällöstä ${(worstModel * rate).toFixed(3)} kehystä`);
      if (spec.seams.length && !crossed) fail(`${spec.label}: kohdan näytteet eivät ylittäneet saumaa`);
    }
    report.push({
      label: spec.label, rate, grid, aloitus: startInfo, saumat: seams, renderoity: rendered, kohta: positionReport,
      palat: pieces.map(piece => ({ F: piece.F, E: piece.E, o: piece.o, L: piece.L, T: piece.T, peruttu: piece.cancelled, keskeytetty: piece.early,
        ennakkoKehyksina: piece.recs.backing ? (piece.recs.backing.when - piece.recs.backing.call) * rate : null })),
    });
  }
  return { failures, sessions: report, events: kinds, nauhuri: recorderState,
    resamplaus: { lineaarinen: engineLinear, poikkeamaLineaarisesta: engineError } } as SeamAnalysis;
}
