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
 * #225 / L5.2 (docs/qa/225-l52-saumakorjaus/): ennakkoraja 1024 kehystä (Firefoxin mitattu tarve, V1), sauman suhteen
 * ajastettu purkuviive, loopin sauma, kappaleen loppu ja hallittu kuormitus.
 */
export type Track = 'backing' | 'guitar' | 'vocals';
export const TRACKS: readonly Track[] = ['backing', 'guitar', 'vocals'];
/**
 * Pienin sallittu ajastusennakko kontekstin kehyksinä (pääsäikeen kello start()-kutsussa). Kontrollikoe ilman soitinta
 * (#225 L5, havainnot.md): Firefox kadotti palan alusta jopa 1024 kehystä ennakolla 0–1023, ei kertaakaan ≥ 1024;
 * Chromium ei pudottanut ≥ 256. Raja koskee kaikkia selaimia, koska myöhäinen ajastus on V1:n juurisyy.
 */
export const SAFE_LEAD_FRAMES = 1024;

export type SeamProbeOptions = {
  /** Verkkoportti: raidasta saapuu heti vain näin monen sekunnin osuus (koko kappale = songSeconds). */
  gateSeconds?: number;
  songSeconds?: number;
  /** Hallittu kuormitus (L5.2): pääsäie varataan busyMs ajaksi everyMs välein kaikissa selaimissa. */
  jank?: { busyMs: number; everyMs: number };
  /**
   * SIM-225 (SIM-0, tutkimus): nauhurista riippumaton varmennus. Nauhurin kytkennässä samaan kontekstiin ajastetaan
   * pilottisignaali (arvo = kehysnumero), jota (1) erillinen AudioWorklet vertaa currentFrameen joka jaksossa ja
   * (2) ScriptProcessorNode kaappaa raitojen kanssa samasta näytteestä. Analyysi tarkistaa jokaisen ikkunan myös
   * pilotin kehysnumeroinnilla (ei vaikuta hyväksyntään).
   */
  riippumaton?: boolean;
  /**
   * #225 / L5.4 (A3): AudioWorklet esiladataan heti, kun sivu luo AudioContextin, ennen soittimen ensimmäistä lähdettä.
   * Chromium käynnistää renderöintikohteen uudelleen, kun soivaan kontekstiin rekisteröidään ensimmäinen
   * AudioWorklet-prosessori (BaseAudioContext::NotifyWorkletIsReady → RestartRendering). Kesken renderöintisilmukan
   * pysäytys nollaa jäljellä olevat jaksot ja siirtää kelloa, mutta ei vedä graafia. Soivat lähteet jäävät
   * N × 128 kehystä jälkeen, ja stop() leikkaa palan lopun (docs/qa/225-l54-a3/). Oletus true. false = aiempi käytös,
   * jossa nauhurin addModule() tehdään soiton aikana (tutkimuksen kontrolli).
   */
  worklettiHeti?: boolean;
  /** L5.4 (tutkimus, ei hyväksyntäajoihin): näin monta HRTF-panoroijaa jokaiseen AudioContextiin pidentää renderöintiä. */
  renderKuorma?: number;
  /**
   * L5.4 (tutkimus, negatiivinen kontrolli): kontekstin lähteet alkavat näin monta kehystä myöhässä, kunnes nauhuri
   * kytketään siihen. Koskee vain sivun toista ja myöhempiä konteksteja. stop() säilyy, ja luotain kirjaa alkuperäisen
   * ajastuksen. Mallintaa A3:n jättämän deterministisesti.
   */
  jattamaMutantti?: number;
};

/** Init-skripti. Kaikki apufunktiot ovat sisällä, koska Playwright sarjallistaa funktion sivulle. */
export function installSeamProbe(options: SeamProbeOptions) {
  type Rec = {
    context: BaseAudioContext; input: unknown; buffer: AudioBuffer | null; label: string; argCount: number;
    when: number; offset: number; duration?: number; call: number; perf: number; stop?: number; stoppedAt?: number;
    head?: Float32Array[]; headFrom?: number; tail?: Float32Array[]; tailFrom?: number; mutantti?: boolean;
  };
  // L5.2: 0,5 s, jotta hiljainen kohta (kappaleen alku, loopin sauma) erottaa ±1 näytteen siirroksen pidemmällä ikkunalla.
  const SNAP = 24000 + 4;
  const w = window as unknown as Record<string, unknown>;
  const originalFetch = window.fetch.bind(window);
  const probe = {
    label: '', sources: [] as Rec[], decodeDelayMs: 0, delayedDecodes: 0, fetch: originalFetch,
    /** L5.2: purku valmistuu vasta seamOffsetMs suhteessa istunnon seuraavaan saumaan, jos sauma on withinMs:n päässä. */
    decodeHold: null as null | { seamOffsetMs: number; withinMs: number }, heldDecodes: 0, jankTicks: 0,
    /** L5.3: pidätyksen alaiset purut, jotka valmistuivat vasta tavoitehetken jälkeen (sauma vielä tulossa tai ohi). */
    lateHeldDecodes: 0,
    /**
     * L5.3: seuraavan palan ensimmäisen raidan start()-kutsun jälkeen odotetaan (enintään maxMs), kunnes kello on alle
     * lead kehystä palan alun edellä. Soittimen raitakohtainen tarkistus (suora kello) käynnistyy silloin varmasti.
     */
    stallAfterFirstStart: null as null | { lead: number; maxMs: number }, stalls: 0,
    /** L5.3: valjaan odotuksen päättymisen ennakko (kehyksiä) ja saavuttiko kello tavoitteen (esiehto). */
    stallLead: NaN, stallReached: false,
    gate: null as null | { limit: number; release(): void; fail(): void; requests: number },
    recorder: null as unknown,
    /** SIM-225: riippumattoman varmennuksen valinta ja tila (attachSeamRecorder). */
    riippumaton: options.riippumaton === true, independent: null as unknown,
    /** L5.4: kontekstikohtainen AudioWorklet-esilataus. lahteitaEnnen = lähteet, jotka aloitettiin ennen valmistumista. */
    esilataus: new WeakMap<BaseAudioContext, { valmis: Promise<void>; valmisMs: number; lahteitaEnnen: number; virhe: string | null }>(),
    l54: { kontekstit: 0, ensimmainen: null as BaseAudioContext | null, mutantti: 0 },
  };
  w.__saumat = probe;

  // L5.4 (A3): AudioContext-kääre. Esilatausmoduulin on rekisteröitävä prosessori. Vasta rekisteröinti käynnistää
  // Chromiumissa renderöintikohteen uudelleen (AudioWorkletObjectProxy::SynchronizeProcessorInfoList). Lisäksi
  // uudelleenkäynnistys ajetaan pääsäikeen samassa jonossa ennen addModule()-lupauksen ratkaisua.
  const preload = options.worklettiHeti !== false;
  if ((preload || options.renderKuorma || options.jattamaMutantti) && typeof window.AudioContext === 'function') {
    const Original = window.AudioContext;
    const preloadURL = URL.createObjectURL(new Blob(["registerProcessor('l54-esilataus', class extends AudioWorkletProcessor { process() { return false; } });"],
      { type: 'application/javascript' }));
    class L54AudioContext extends Original {
      constructor(...args: ConstructorParameters<typeof AudioContext>) {
        super(...args);
        probe.l54.kontekstit++;
        probe.l54.ensimmainen ??= this;
        const load = options.renderKuorma ?? 0;
        if (load > 0) {
          const oscillator = this.createOscillator(), sink = this.createGain();
          sink.gain.value = 0;
          sink.connect(this.destination);
          for (let k = 0; k < load; k++) {
            const panner = this.createPanner();
            panner.panningModel = 'HRTF';
            panner.positionX.value = Math.sin(k);
            panner.positionZ.value = Math.cos(k);
            oscillator.connect(panner).connect(sink);
          }
          oscillator.start();
        }
        if (preload && this.audioWorklet) {
          const started = performance.now();
          const state = { valmis: Promise.resolve(), valmisMs: NaN, lahteitaEnnen: 0, virhe: null as string | null };
          state.valmis = this.audioWorklet.addModule(preloadURL).then(() => {
            state.valmisMs = performance.now() - started;
            state.lahteitaEnnen = probe.sources.filter(rec => rec.context === this).length;
          }, (error: unknown) => { state.virhe = String(error); });
          probe.esilataus.set(this, state);
        }
      }
    }
    window.AudioContext = L54AudioContext;
  }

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
    const rec: Rec = { context: this, input: null, buffer: null, label: '', argCount: 0, when: NaN, offset: NaN, call: NaN, perf: NaN };
    const connect = source.connect, start = source.start, stop = source.stop;
    source.connect = function (this: AudioBufferSourceNode, ...args: unknown[]) {
      rec.input = args[0];
      return Reflect.apply(connect, this, args);
    } as typeof source.connect;
    source.start = function (this: AudioBufferSourceNode, ...args: [number?, number?, number?]) {
      const call = this.context.currentTime, perf = performance.now();
      // L5.4 (negatiivinen kontrolli): myöhästetty alku vain sivun toisen ja myöhemmän reaaliaikaisen kontekstin
      // lähteille ennen nauhuria. Offline-kontekstit (vertailumalli, kalibrointi) eivät saa siirtyä mukana.
      const shift = options.jattamaMutantti ?? 0;
      const recorderHere = (probe.recorder as { context?: BaseAudioContext } | null)?.context === this.context;
      const mutate = shift > 0 && !!this.buffer && args.length > 0 && !(this.context instanceof OfflineAudioContext) &&
        this.context !== probe.l54.ensimmainen && !recorderHere;
      if (mutate) {
        probe.l54.mutantti++;
        Reflect.apply(start, this, [(args[0] ?? 0) + shift / this.context.sampleRate, ...args.slice(1)]);
      } else Reflect.apply(start, this, args);
      const buffer = this.buffer;
      if (!buffer) return;
      Object.assign(rec, { buffer, label: probe.label, argCount: args.length, when: args[0] ?? 0, offset: args[1] ?? 0, duration: args[2], call, perf,
        mutantti: mutate });
      // L5.3: kopio mikrotehtävässä (soittimen start()-kutsujen jälkeen, ennen seuraavaa tehtävää; altaan paikka ei muutu
      // välissä). Synkroninen kopio vei Linux-CI:ssä kolmen raidan start()-kutsuihin ~8 ms, jolloin suora kello ehti
      // palan alun ohi kesken ajastuksen (mittausvaljaan aiheuttama viive, ei soittimen).
      const offset = rec.offset;
      rec.headFrom = Math.max(0, Math.min(buffer.length, Math.round(offset * buffer.sampleRate)));
      queueMicrotask(() => { [rec.headFrom, rec.head] = snapshot(buffer, Math.round(offset * buffer.sampleRate), SNAP); });
      probe.sources.push(rec);
      // Vain jatkopala (alku = saman istunnon edellisen palan pysäytys): tuoreen aloituksen viive ei testaa tarkistusta.
      const stall = probe.stallAfterFirstStart;
      const continuation = probe.sources.some(other => other !== rec && other.label === rec.label && other.stop === rec.when);
      if (stall && continuation) {
        probe.stallAfterFirstStart = null;
        const rate = this.context.sampleRate, until = performance.now() + stall.maxMs;
        while ((rec.when - this.context.currentTime) * rate >= stall.lead && performance.now() < until) { /* kello etenee */ }
        probe.stallLead = (rec.when - this.context.currentTime) * rate;
        probe.stallReached = probe.stallLead < stall.lead;
        probe.stalls++;
      }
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
      const buffer = rec.buffer, from = rec.headFrom! + played - (SNAP - 2);
      queueMicrotask(() => { [rec.tailFrom, rec.tail] = snapshot(buffer, from, SNAP); });
    };
    return source;
  };

  // Hidas purku (e1): soittimen palapurku valmistuu viiveellä, kun decodeDelayMs > 0.
  // L5.2 (V1): decodeHold pidättää purun, kunnes istunnon seuraavaan saumaan on seamOffsetMs (negatiivinen = ennen).
  // Sauman seinäkelloaika lasketaan palan start()-kutsun hetkestä: perf + (stop − kello kutsussa).
  const decode = BaseAudioContext.prototype.decodeAudioData;
  BaseAudioContext.prototype.decodeAudioData = function (this: BaseAudioContext, ...args: unknown[]) {
    let result = Reflect.apply(decode, this, args) as Promise<AudioBuffer>;
    const delay = probe.decodeDelayMs;
    if (delay > 0) {
      probe.delayedDecodes++;
      result = result.then(buffer => new Promise<AudioBuffer>(resolve => setTimeout(() => resolve(buffer), delay)));
    }
    const hold = probe.decodeHold;
    if (!hold) return result;
    return result.then(buffer => {
      const open = probe.sources.filter(rec => rec.label === probe.label && rec.stop !== undefined && rec.stoppedAt === undefined);
      const last = open[open.length - 1];
      if (!last) return buffer;
      const target = last.perf + (last.stop! - last.call) * 1000 + hold.seamOffsetMs, now = performance.now();
      if (target - hold.seamOffsetMs - now > hold.withinMs) return buffer;
      if (target <= now) { probe.lateHeldDecodes++; return buffer; }
      probe.heldDecodes++;
      return new Promise<AudioBuffer>(resolve => {
        const check = () => { if (performance.now() >= target) resolve(buffer); else setTimeout(check, 1); };
        check();
      });
    });
  } as typeof decode;

  // Hallittu kuormitus: pääsäikeen varaus (ajastimet, purun valmistuminen ja ajastus viivästyvät).
  if (options.jank) {
    const { busyMs, everyMs } = options.jank;
    setInterval(() => {
      const end = performance.now() + busyMs;
      while (performance.now() < end) { /* pääsäie varattu */ }
      probe.jankTicks++;
    }, everyMs);
  }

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
  const w = window as unknown as { __saumat: { recorder: unknown; riippumaton?: boolean; independent?: unknown;
    esilataus?: WeakMap<BaseAudioContext, { valmis: Promise<void>; lahteitaEnnen: number; virhe: string | null }> };
    __kappaleD1: { context: AudioContext; player: { inputs: Record<string, AudioNode> } } };
  const { context, player } = w.__kappaleD1;
  const existing = w.__saumat.recorder as { context?: AudioContext } | null;
  if (existing?.context === context) return { rate: context.sampleRate, reused: true };
  // L5.4 (A3), esiehto: kontekstin ensimmäinen prosessorin rekisteröinti (uudelleenkäynnistys) tehtiin ennen
  // ensimmäistä lähdettä. Muuten nauhurin addModule() voi siirtää soivia lähteitä (worklettiHeti, installSeamProbe).
  const preload = w.__saumat.esilataus?.get(context);
  if (preload) {
    await preload.valmis;
    if (preload.virhe) throw new Error(`L5.4-esiehto: AudioWorkletin esilataus epäonnistui: ${preload.virhe}`);
    if (preload.lahteitaEnnen > 0) throw new Error(`L5.4-esiehto: ${preload.lahteitaEnnen} lähdettä aloitettiin ennen AudioWorkletin esilatausta`);
  }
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

  // SIM-225 (SIM-0, tutkimus): nauhurista riippumaton varmennus (SeamProbeOptions.riippumaton). Valmistelu ennen
  // nauhurin solmua, jotta nauhuri ja numerointivahti luodaan samassa tehtävässä (sama ensimmäinen jakso).
  const rate = context.sampleRate;
  let independent: null | { c: number; calibration: { arvo: number; [key: string]: number }; PILOT: number; pilotBuffer: AudioBuffer } = null;
  if (w.__saumat.riippumaton) {
    // Pilotin alkuhetken käsittely (pyöristys tai interpolointi) kalibroidaan saman moottorin offline-kontekstissa:
    // alku kehyksessä K + 0,5 → kehys f = v + K + c, missä v on pilotin arvo.
    const offline = new OfflineAudioContext(1, 2048, rate);
    const probeBuffer = offline.createBuffer(1, 1024, rate), pd = probeBuffer.getChannelData(0);
    for (let i = 0; i < pd.length; i++) pd[i] = i + 1;
    const probeSource = offline.createBufferSource();
    probeSource.buffer = probeBuffer;
    probeSource.connect(offline.destination);
    probeSource.start((300 + 0.5) / rate);
    const calOut = (await offline.startRendering()).getChannelData(0);
    const calFirst = calOut.findIndex(v => v > 0);
    const c = calFirst - calOut[calFirst] - 300;
    // Pilotti: arvo = kehys pilotin alusta + 1 (Float32 on tarkka 2^24:ään asti; 90 s silmukka).
    const PILOT = Math.round(90 * rate);
    const pilotBuffer = context.createBuffer(1, PILOT, rate), pv = pilotBuffer.getChannelData(0);
    for (let i = 0; i < PILOT; i++) pv[i] = i + 1;
    // Numerointivahti ja riippumaton rengas: (a) joka jakso currentFrame, pilotin ensimmäinen arvo ja nauhurin
    // numerointi samalla tilakoneella kuin l5-saumanauhuri; (b) raitojen vasen kanava renkaaseen pilotin kehysnumerolla.
    const watchCode = `class SimRiippumaton extends AudioWorkletProcessor {
      constructor(options) {
        super();
        const o = options.processorOptions;
        this.n = o.quanta; this.base = NaN; this.pilot = o.pilot; this.size = o.size; this.first = null;
        this.cf = new Float64Array(this.n); this.pv = new Float64Array(this.n); this.af = new Float64Array(this.n); this.count = 0;
        this.end = -1; this.stale = 0; this.jumps = 0;
        this.rings = [0, 1, 2].map(() => new Float32Array(this.size)); this.stamps = new Float64Array(this.size).fill(-1);
        this.last = NaN; this.gap = 0; this.wraps = 0; this.breaks = 0; this.maxFrame = -1;
        this.port.onmessage = event => {
          if (event.data.base !== undefined) { this.base = event.data.base; return; }
          const { id, ranges } = event.data;
          const out = (ranges || []).map(([from, to]) => {
            if (to <= from) return null;
            let missing = 0;
            const data = this.rings.map(ring => new Float32Array(to - from)), present = new Uint8Array(to - from);
            for (let f = from; f < to; f++) {
              const index = f % this.size;
              if (this.stamps[index] !== f) { missing++; continue; }
              present[f - from] = 1;
              for (let k = 0; k < 3; k++) data[k][f - from] = this.rings[k][index];
            }
            return { data, missing, present };
          });
          this.port.postMessage({ id, out, count: this.count, cf: this.cf.slice(), pv: this.pv.slice(), af: this.af.slice(),
            stale: this.stale, jumps: this.jumps, breaks: this.breaks, maxFrame: this.maxFrame, first: this.first });
        };
      }
      process(inputs) {
        const pilot = inputs[0] && inputs[0][0];
        const k = this.count % this.n;
        let frame = currentFrame;
        if (this.end >= 0 && frame !== this.end) { if (frame < this.end) { this.stale++; frame = this.end; } else this.jumps++; }
        this.end = frame + 128;
        this.cf[k] = currentFrame; this.pv[k] = pilot ? pilot[0] : -1; this.af[k] = frame;
        this.count++;
        if (!pilot) { this.last = NaN; return true; }
        for (let i = 0; i < pilot.length; i++) {
          const v = pilot[i];
          if (!(v > 0)) { this.last = NaN; continue; }
          // Pilotin ensimmäinen näyte: ajallaan käynnistyneen pilotin arvo on kalibroitu (interpoloiva moottori 1,5);
          // myöhässä ajastettu lähde alkaa heti arvosta 1 (kelpoisuustarkistus analyysissa).
          if (this.first === null) this.first = { cf: currentFrame, i, v };
          if (this.base !== this.base) continue;
          // Odotettu arvo viimeisestä hyvästä näytteestä: jatkuva, silmukan kierto (−pituus) tai katko. Silmukan
          // rajalla interpoloitu näyte ei vastaa kumpaakaan (katko, 1 näyte); kahden peräkkäisen katkon jälkeen
          // tahdistetaan uudelleen (pudotettu tai toistettu jakso).
          if (this.last === this.last) {
            const expected = this.last + this.gap + 1;
            if (Math.abs(v - expected) <= 1e-3) { /* jatkuva */ }
            else if (Math.abs(v - (expected - this.pilot)) <= 1e-3) this.wraps++;
            else if (this.gap < 1) { this.breaks++; this.gap++; continue; }
            else { this.breaks++; if (v < this.last - this.pilot / 2) this.wraps++; }
          }
          this.last = v; this.gap = 0;
          const f = Math.round(v + this.base + this.wraps * this.pilot), index = f % this.size;
          for (let t = 0; t < 3; t++) { const ch = inputs[t + 1] && inputs[t + 1][0]; this.rings[t][index] = ch ? ch[i] : 0; }
          this.stamps[index] = f;
          if (f > this.maxFrame) this.maxFrame = f;
        }
        return true;
      }
    }
    registerProcessor('sim-riippumaton', SimRiippumaton);`;
    await context.audioWorklet.addModule(URL.createObjectURL(new Blob([watchCode], { type: 'application/javascript' })));
    independent = { c, PILOT, pilotBuffer,
      calibration: { ensimmainen: calFirst - 300, arvo: calOut[calFirst], askel: calOut[calFirst + 1] - calOut[calFirst], c } };
  }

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

  if (independent) {
    const { c, PILOT, pilotBuffer, calibration } = independent;
    const pilot = context.createBufferSource();
    pilot.buffer = pilotBuffer;
    pilot.loop = true;
    const ringSize = Math.ceil(ringSeconds * rate);
    const watch = new AudioWorkletNode(context, 'sim-riippumaton', { numberOfInputs: 4, numberOfOutputs: 1, outputChannelCount: [1],
      processorOptions: { quanta: Math.ceil(ringSeconds * rate / 128) + 64, pilot: PILOT, size: ringSize } });
    const watchSink = context.createGain();
    watchSink.gain.value = 0;
    watch.connect(watchSink).connect(context.destination);
    pilot.connect(watch, 0, 0);
    (['backing', 'guitar', 'vocals'] as const).forEach((track, index) => player.inputs[track].connect(watch, 0, index + 1));
    // Toinen, täysin erillinen kaappaus: ScriptProcessorNode (pääsäie), kanavat [pilotti, säestys, kitara, laulu] (vasen kanava).
    const merger = context.createChannelMerger(4);
    pilot.connect(merger, 0, 0);
    (['backing', 'guitar', 'vocals'] as const).forEach((track, index) => {
      const splitter = context.createChannelSplitter(2);
      player.inputs[track].connect(splitter);
      splitter.connect(merger, 0, index + 1);
    });
    const capture = context.createScriptProcessor(2048, 4, 1);
    capture.channelInterpretation = 'discrete';
    const captureSink = context.createGain();
    captureSink.gain.value = 0;
    merger.connect(capture);
    capture.connect(captureSink).connect(context.destination);
    let watchNext = 0;
    const watchPending = new Map<number, (value: unknown) => void>();
    watch.port.onmessage = event => { watchPending.get(event.data.id)?.(event.data); watchPending.delete(event.data.id); };
    // Pilotin alku vasta kaikkien solmujen jälkeen ja 250 ms:n ennakolla (solmujen luonti voi pysäyttää äänisäikeen;
    // CI:ssä pilotti alkoi kerran 1279 kehystä myöhässä 46 ms:n ennakolla).
    const K = Math.ceil(context.currentTime * rate) + Math.round(0.25 * rate);
    const base = K + c;
    watch.port.postMessage({ base });
    const state = {
      context, rate, base, K, calibration, size: ringSize, pilotLength: PILOT,
      rings: [0, 1, 2].map(() => new Float32Array(ringSize)), stamps: new Float64Array(ringSize).fill(-1),
      maxFrame: -1, callbacks: 0, wraps: 0, last: NaN, gap: 0, breaks: [] as { at: number; from: number; to: number }[], breakCount: 0,
      watch: (ranges: [number, number][] = []) => new Promise(resolve => {
        const id = ++watchNext;
        watchPending.set(id, resolve);
        watch.port.postMessage({ id, ranges });
      }),
    };
    capture.onaudioprocess = event => {
      const input = event.inputBuffer, p = input.getChannelData(0), channels = [1, 2, 3].map(k => input.getChannelData(k));
      state.callbacks++;
      for (let i = 0; i < p.length; i++) {
        const v = p[i];
        if (!(v > 0)) { state.last = NaN; continue; }
        // Kuten numerointivahdissa: odotettu arvo viimeisestä hyvästä näytteestä; silmukan rajan interpoloitu
        // näyte ja kaappauksen katkot (pudotetut tai toistetut puskurit) eivät kohdistu.
        if (Number.isFinite(state.last)) {
          const expected = state.last + state.gap + 1;
          if (Math.abs(v - expected) <= 1e-3) { /* jatkuva */ } else if (Math.abs(v - (expected - PILOT)) <= 1e-3) state.wraps++;
          else {
            state.breakCount++;
            if (state.breaks.length < 50) state.breaks.push({ at: state.callbacks, from: state.last, to: v });
            if (state.gap < 1) { state.gap++; continue; }
            if (v < state.last - PILOT / 2) state.wraps++;
          }
        }
        state.last = v; state.gap = 0;
        const f = Math.round(v + base + state.wraps * PILOT);
        const index = f % ringSize;
        for (let k = 0; k < 3; k++) state.rings[k][index] = channels[k][i];
        state.stamps[index] = f;
        if (f > state.maxFrame) state.maxFrame = f;
      }
    };
    pilot.start((K + 0.5) / rate);
    w.__saumat.independent = state;
  }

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
export async function samplePositions({ until, intervalMs, timeoutMs, seek, label, click, afterWrap, releaseGate }: {
  until: number; intervalMs: number; timeoutMs: number; seek?: number; label?: string; click?: string;
  /** L5.3: verkkoportti avataan ensimmäisen näytteen jälkeen samassa kutsussa (näytteet alkavat varmasti ennen saumaa). */
  releaseGate?: boolean;
  /** L5.2: kohta saavutetaan vasta loopin kierron jälkeen (kohta pienenee ja on sitten ≥ until). */
  afterWrap?: boolean;
}) {
  const w = window as unknown as { __saumat: { label: string; gate: { release(): void } | null }; __kappaleD1: { context: AudioContext; player: { position(t?: number): number; seek(at: number): void } } };
  const { context, player } = w.__kappaleD1;
  if (label !== undefined) w.__saumat.label = label;
  const startPerf = performance.now();
  if (seek !== undefined) player.seek(seek);
  // Käyttöliittymän painallus (esim. jatko) samassa kutsussa: ensimmäinen näyte on ennen istunnon ensimmäistä palaa.
  if (click !== undefined) (document.querySelector(click) as HTMLElement).click();
  const samples: { t: number; p: number }[] = [];
  const started = performance.now();
  let wrapped = !afterWrap;
  for (;;) {
    const t = context.currentTime;
    const p = player.position(t);
    if (samples.length && p < samples[samples.length - 1].p) wrapped = true;
    samples.push({ t, p });
    if (releaseGate && samples.length === 1) w.__saumat.gate?.release();
    if (wrapped && p >= until) return { samples, reached: true, startPerf };
    if (performance.now() - started > timeoutMs) return { samples, reached: false, startPerf };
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
  /**
   * L5.2: renderöity ääni tarkistetaan vasta tästä kontekstin kehyksestä (nauhuri kytketään uuteen kontekstiin
   * sovellusvaihdon jälkeen). Aiemmat ikkunat ohitetaan; ajoitus ja sisältö tarkistetaan silti kaikista saumoista.
   */
  renderFromFrame?: number;
  /** L5.2: istunto soi kappaleen loppuun: viimeisen palan pysäytys tarkistetaan renderöidystä äänestä. */
  end?: boolean;
};

export type SeamAnalysis = { failures: string[]; sessions: unknown[] };

/** Sivulla ajettava analyysi. Palauttaa hylkäysperusteet (tyhjä = hyväksytty) ja mitatut arvot liitteeksi. */
export async function analyzeSeams({ urls, sessions, positions, tolerance, renderTolerance, safeLead = 1024 }: {
  urls: Record<string, string>; sessions: SessionSpec[];
  positions: { label: string; samples: { t: number; p: number }[]; startPerf?: number }[];
  tolerance: number; renderTolerance: number;
  /** Pienin ajastusennakko kehyksinä: oletus = SAFE_LEAD_FRAMES (literaali, koska funktio sarjallistetaan sivulle; L5:ssä 128). */
  safeLead?: number;
}): Promise<SeamAnalysis> {
  type Rec = {
    context: BaseAudioContext; input: unknown; buffer: AudioBuffer; label: string; argCount: number; when: number; offset: number;
    duration?: number; call: number; perf: number; stop?: number; stoppedAt?: number; head: Float32Array[]; headFrom: number; tail?: Float32Array[]; tailFrom?: number;
  };
  type Piece = { recs: Record<string, Rec>; when: number; F: number; E: number; o: number; L: number; T: number; cancelled: boolean; early: boolean; stoppedAt?: number };
  const w = window as unknown as {
    __saumat: { sources: Rec[]; decodeDelayMs: number; decodeHold: unknown; heldDecodes: number; jankTicks: number; fetch: typeof fetch;
      recorder: { dump(r: [number, number][]): Promise<{ out: (Float32Array[] | null)[]; end: number; stale: number; jumps: number }> } | null;
      independent: null | { context: BaseAudioContext; rate: number; base: number; size: number; pilotLength: number; rings: Float32Array[];
        stamps: Float64Array; maxFrame: number; callbacks: number; breakCount: number; breaks: unknown[];
        K: number; calibration: { arvo: number };
        watch(ranges?: [number, number][]): Promise<{ out: ({ data: Float32Array[]; missing: number; present: Uint8Array } | null)[]; count: number; cf: Float64Array;
          pv: Float64Array; af: Float64Array; stale: number; jumps: number; breaks: number; maxFrame: number; first: { cf: number; i: number; v: number } | null }> } };
    __kappaleD1: { context: AudioContext; player: { inputs: Record<string, AudioNode>; events: { kind: string; [key: string]: unknown }[];
      duration: number; bufferBytes: number } };
  };
  const probe = w.__saumat;
  const { context, player } = w.__kappaleD1;
  const failures: string[] = [];
  const fail = (message: string) => failures.push(message);
  const tracks = ['backing', 'guitar', 'vocals'];
  const rate = context.sampleRate, MP3 = 48000;
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  const grid = MP3 / gcd(MP3, Math.round(rate));
  const N = 2048, LONG = 24000;
  const isInt = (x: number, eps = 1e-6) => Number.isFinite(x) && Math.abs(x - Math.round(x)) <= eps;
  const trackOf = (rec: Rec) => tracks.find(track => player.inputs[track] === rec.input);

  // Riippumaton vertailu: koko MP3:n purku. Talteen alku (40 s) ja loppu (12 s, L5.2: kappaleen loppu ja loopin sauma).
  probe.decodeDelayMs = 0;
  probe.decodeHold = null;
  const songLength = Math.round(player.duration * MP3);
  const decoder = new OfflineAudioContext(2, 1, MP3);
  type Segment = { from: number; data: Float32Array[] };
  const ref: Record<string, Segment[]> = {};
  for (const track of tracks) {
    const response = await probe.fetch(urls[track], { cache: 'no-store' });
    const full = await decoder.decodeAudioData(await response.arrayBuffer());
    if (full.sampleRate !== MP3 || full.numberOfChannels !== 2) fail(`${track}: vertailupurku ${full.sampleRate} Hz / ${full.numberOfChannels} kanavaa`);
    const channel = (c: number) => full.getChannelData(Math.min(c, full.numberOfChannels - 1));
    const tailFrom = Math.max(40 * MP3, songLength - 12 * MP3);
    ref[track] = [{ from: 0, data: [0, 1].map(c => channel(c).slice(0, 40 * MP3)) },
      { from: tailFrom, data: [0, 1].map(c => channel(c).slice(tailFrom, songLength)) }];
  }
  /** Vertailun segmentti, joka kattaa välin [T, T + n), tai null. */
  const segment = (track: string, T: number, n: number) => ref[track].find(seg => T >= seg.from && T + n <= seg.from + seg.data[0].length) ?? null;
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
    const seg = segment(track, T, n);
    if (!seg) return Infinity;
    for (let c = 0; c < 2; c++) {
      const a = copy[Math.min(c, copy.length - 1)], b = seg.data[c], base = T - seg.from;
      if (T < 0 || at < 0 || at + n > a.length) return Infinity;
      for (let i = 0; i < n; i++) { const d = Math.abs(a[at + i] - b[base + i]); if (!(d <= max)) max = d; }
    }
    return max;
  };
  /**
   * Sisältö vastaa kohtaa (≤ tolerance) kaikilla raidoilla, ja ainakin yksi raita erottaa ±1 näytteen siirroksen.
   * edge = palan alun aikajanakohta (head) tai lopun kohta (tail, ei mukaan). Ikkuna 2048 näytettä; jos sisältö vastaa,
   * mutta hiljainen kohta ei erota siirrosta, ikkunaa pidennetään 24 000 näytteeseen (L5.2: loopin sauma kappaleen alussa).
   */
  const match = (piece: Piece, which: 'head' | 'tail', edge: number) => {
    let result = { ok: false, worst: Infinity, discrimination: 0, missing: false, n: 0 };
    for (const size of [N, LONG]) {
      const n = Math.min(size, Math.floor(piece.L));
      if (n <= result.n) break;
      let worst = 0, discrimination = 0;
      for (const track of tracks) {
        const rec = piece.recs[track];
        const copy = which === 'head' ? rec.head : rec.tail;
        if (!copy) return { ok: false, worst: Infinity, discrimination: 0, missing: true, n };
        // Virheellinen (ei-kokonainen) pituus on jo hylätty; indeksi pyöristetään, jotta poikkeama raportoidaan lukuna.
        const at = which === 'head' ? 0 : (piece.o + Math.floor(piece.L) - n) - rec.tailFrom!;
        const T = which === 'head' ? edge : edge - n;
        const e0 = error(copy, at, track, T, n);
        worst = Math.max(worst, e0);
        discrimination = Math.max(discrimination, Math.min(error(copy, at, track, T - 1, n), error(copy, at, track, T + 1, n)));
      }
      result = { ok: worst <= tolerance && discrimination >= 10 * tolerance, worst, discrimination, missing: false, n };
      if (result.ok || !(worst <= tolerance)) break;
    }
    return result;
  };

  const all = probe.sources.filter(rec => rec.context === context && rec.buffer && trackOf(rec));
  const nowFrame = context.currentTime * rate;
  const report: unknown[] = [];
  let recorderState: unknown = null;
  let independentSummary: unknown = null;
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
      if (list.some(rec => !rec)) {
        // L5.3: soittimen raitakohtainen tarkistus voi jättää osan raidoista käynnistämättä ja pysäyttää käynnistetyt
        // ennen niiden alkua. Pala on silloin peruttu eikä soinut, jos jokainen käynnistetty raita pysäytettiin vähintään
        // renderöintijakson (128 kehystä) ennen alkuaan; saumaikkunoiden renderöity ääni tarkistaa tämän.
        const present = list.filter(Boolean);
        if (!present.every(rec => rec.stoppedAt !== undefined && rec.stoppedAt * rate <= rec.when * rate - 128))
          fail(`${where(k)}: kaikkia kolmea raitaa ei ajastettu samaan kehykseen`);
        piece.cancelled = true;
        continue;
      }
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
      if ((first.when - first.call) * rate < safeLead) fail(`${where(k)}: ajastettu vain ${((first.when - first.call) * rate).toFixed(1)} kehystä kellon edelle (raja ${safeLead})`);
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
      // Loopin sauma: kappaleen lopun jälkeen aikajana jatkuu kohdasta 0.
      if (b.T === songLength) b.T = 0;
      const gap = b.F - a.E;
      const tail = match(a, 'tail', a.T + Math.floor(a.L));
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
    // Kappaleen loppu: viimeinen pala pysähtyy loppukehykseensä (ei altaan vanhaa dataa sen jälkeen).
    const lastPiece = played[played.length - 1];
    if (spec.end) {
      if (!Number.isFinite(lastPiece.T) || lastPiece.T + lastPiece.L !== songLength) fail(`${spec.label}: viimeinen pala ei päättynyt kappaleen loppuun (${lastPiece.T} + ${lastPiece.L} ≠ ${songLength})`);
      else windows.push({ label: 'loppu', from: lastPiece.E - 1024, to: lastPiece.E + 1024 });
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
    const due = windows.filter(win => win.to <= nowFrame - 256 && win.from >= (spec.renderFromFrame ?? -Infinity));
    const dumped = recorder ? await recorder.dump(due.map(win => [Math.round(win.from), Math.round(win.to)])) : null;
    if (dumped) recorderState = { vanhentuneetKehysnumerot: dumped.stale, hypyt: dumped.jumps };
    // SIM-225: riippumaton varmennus. B1 = numerointivahdin rengas (kehys pilotista, AudioWorklet), B2 = ScriptProcessor-
    // kaappaus (kehys pilotista, pääsäie). B2 odottaa, kunnes ikkunat on toimitettu (enintään 3 s).
    const ind = probe.independent && probe.independent.context === context ? probe.independent : null;
    const quantaTruth: { truth: number; cf: number; af: number }[] = [];
    let pilotValid = false;
    let watched: Awaited<ReturnType<NonNullable<typeof ind>['watch']>> | null = null;
    if (ind) {
      const need = Math.max(-1, ...due.map(win => Math.round(win.to)));
      const waitStart = performance.now();
      while (ind.maxFrame < need && performance.now() - waitStart < 3000) await new Promise(resolve => setTimeout(resolve, 20));
      watched = await ind.watch(due.map(win => [Math.round(win.from), Math.round(win.to)]));
      const n = watched.cf.length;
      for (let q = Math.max(0, watched.count - n); q < watched.count; q++) {
        const k = q % n, v = watched.pv[k], cf = watched.cf[k];
        if (!(v > 0)) continue;
        // Silmukan purku: lähin currentFramea vastaava kierros (virheet ovat muutamia jaksoja).
        let truth = Math.round(v + ind.base);
        truth += Math.round((cf - truth) / ind.pilotLength) * ind.pilotLength;
        quantaTruth.push({ truth, cf, af: watched.af[k] });
      }
      const odd = quantaTruth.filter(q => q.cf !== q.truth || q.af !== q.truth);
      // Pilotin kelpoisuus: ensimmäinen arvo on kalibroitu (ajallaan) ja alkaa odotetusta kehyksestä (K + 1;
      // currentFrame vain ristiintarkistuksena). Muuten B1/B2 ovat todentamattomia.
      const first = watched.first;
      pilotValid = !!first && Math.abs(first.v - ind.calibration.arvo) < 1e-6 && first.cf + first.i === ind.K + 1;
      const dumpedState = dumped as unknown as { stale: number; jumps: number } | null;
      independentSummary = { pilottiKelpaa: pilotValid, pilotinAlku: first && { arvo: first.v, kehys: first.cf + first.i, odotettu: ind.K + 1 }, kalibrointi: ind.calibration, kaappausKutsut: ind.callbacks, kaappausKatkot: ind.breakCount, katkot: ind.breaks.slice(0, 10),
        vahtiKatkot: watched.breaks, jaksot: quantaTruth.length, currentFramePoikkeaa: quantaTruth.filter(q => q.cf !== q.truth).length,
        nauhuriPoikkeaa: quantaTruth.filter(q => q.af !== q.truth).length,
        // Vahdin tilakone = nauhurin tilakone: samat laskurit osoittavat, että vahdin numerointi on nauhurin numerointi.
        tilakone: { nauhuri: dumpedState && { vanhentuneet: dumpedState.stale, hypyt: dumpedState.jumps }, vahti: { vanhentuneet: watched.stale, hypyt: watched.jumps } },
        poikkeamat: odd.slice(0, 40).map(q => ({ kehys: q.truth, currentFrame: q.cf - q.truth, nauhuri: q.af - q.truth })) };
    }
    /** Renderöity ääni riippumattomista kaappauksista (kehys pilotista); sama malli kuin nauhurin vertailussa. */
    const independentCheck = (i: number, win: { from: number; to: number }, engine: { base: number; data: Float32Array[] } | null) => {
      if (!ind || !watched) return null;
      const from = Math.round(win.from), to = Math.round(win.to);
      const b1 = watched.out[i];
      const result = (get: (k: number, f: number) => number | null) => {
        let worst = 0, worstAt = -1, compared = 0, missing = 0;
        for (const [k, track] of tracks.entries()) {
          for (let f = from; f < to; f++) {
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
            if (unknown || f < played[0].F) continue;
            const actual = get(k, f);
            if (actual === null) { missing++; continue; }
            const d = Math.abs(actual - model);
            compared++;
            if (!(d <= worst)) { worst = d; worstAt = f; }
          }
        }
        return { worst, worstAt, compared, puuttuvat: missing, ok: compared > 0 && missing === 0 && worst <= renderTolerance };
      };
      const worklet = b1 ? result((k, f) => (b1.present[f - from] ? b1.data[k][f - from] : null)) : null;
      const sp = result((k, f) => { const index = f % ind.size; return ind.stamps[index] === f ? ind.rings[k][index] : null; });
      // Nauhurin numerointi ikkunan jaksoissa: nauhurin kehys vs. pilotin kehys (sama renderöintijakso).
      const quanta = quantaTruth.filter(q => q.af + 128 > from && q.af < to);
      const shifts = [...new Set(quanta.map(q => q.af - q.truth))];
      return { ...(worklet ?? { worst: NaN, worstAt: -1, compared: 0, puuttuvat: NaN, ok: false }), pilottiKelpaa: pilotValid, B1puuttuvat: b1?.missing ?? null,
        B2: sp, numerointi: { jaksot: quanta.length, poikkeavat: quanta.filter(q => q.af !== q.truth).length, siirrot: shifts } };
    };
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
                const pos = T + (f - rec.when * rate) * MP3 / rate, seg = segment(track, Math.floor(pos), 2);
                const other = seg ? interp(seg.data[0], pos - seg.from) : NaN;
                explained = Math.max(explained, Math.abs(residual(f) - other));
              }
            }
            return { label: rec.label, F: rec.when * rate, stoppedAt: rec.stoppedAt! * rate, T, jaannosMiinusVanha: explained };
          });
        (worstInfo as Record<string, unknown>).jaannos = { alku: first, loppu: last, muut: others };
      }
      // L5.3 (diagnostiikka, ei vaikuta hyväksyntään): hylätyn ikkunan pahimman raidan renderöity ja mallinnettu ääni
      // liitteeseen, jotta poikkeama voidaan luokitella (aikasiirros vai sisältöero) jälkikäteen.
      if (!(worst <= renderTolerance) && worstInfo) {
        const k = tracks.indexOf((worstInfo as { track: string }).track), track = tracks[k], from = Math.round(win.from), to = Math.round(win.to);
        // Lineaarinen malli mielivaltaiselle kehykselle (kuten yllä); null, jos puskurin kopio ei kata kohtaa.
        const linear = (f: number, tr = track): number | null => {
          let model = 0;
          for (const piece of played) {
            if (!(piece.F <= f && f < piece.E)) continue;
            const rec = piece.recs[tr], pos = piece.o + (f - piece.F) * MP3 / rate, i0 = Math.floor(pos + 1e-9), frac = pos - i0;
            const pick = (index: number) => {
              if (index >= rec.buffer.length) return 0;
              if (rec.head && index >= rec.headFrom && index < rec.headFrom + rec.head[0].length) return rec.head[0][index - rec.headFrom];
              if (rec.tail && index >= rec.tailFrom! && index < rec.tailFrom! + rec.tail[0].length) return rec.tail[0][index - rec.tailFrom!];
              return NaN;
            };
            model += frac < 1e-9 ? pick(i0) : pick(i0) + (pick(i0 + 1) - pick(i0)) * frac;
          }
          return Number.isFinite(model) ? model : null;
        };
        const modelAt = (f: number, kk = k, tr = track) => engine ? (f >= engine.base && f - engine.base < engine.data[kk].length ? engine.data[kk][f - engine.base] : null) : linear(f, tr);
        const span: (number | null)[] = [];
        for (let f = from - 4096; f < to; f++) span.push(modelAt(f));
        (worstInfo as Record<string, unknown>).ikkuna = { from, actual: Array.from(data[k]), malliAlkaen: from - 4096, malli: span };
        // L5.4 (diagnostiikka, ei vaikuta hyväksyntään): jokaisen raidan paras kokonaislukusiirros s kontekstin kehyksinä
        // ja jäännös. Malli: palan sisältö myöhässä s kehystä ja leikattu ajastettuun pysäytykseen E (renderöity(f) =
        // malli(f − s), kun f < E, muuten malli(f)); s = −256…4096. A3:n tunnus: sama s = N × 128 kaikilla raidoilla.
        const jattama: Record<string, unknown> = {};
        const cut = played.find(p => p.E > from && p.E <= to)?.E ?? Infinity;
        for (const [kk, tr] of tracks.entries()) {
          const base = from - 4096, m: (number | null)[] = [];
          for (let f = base; f < to; f++) m.push(modelAt(f, kk, tr));
          const errorAt = (s: number) => {
            let e = 0, n = 0;
            for (let f = from; f < to; f++) {
              const mv = m[(f < cut ? f - s : f) - base];
              if (mv === null || mv === undefined) continue;
              e = Math.max(e, Math.abs(data[kk][f - from] - mv));
              n++;
            }
            return n >= (to - from) / 2 ? e : Infinity;
          };
          let best = 0, bestError = Infinity;
          for (let s = -256; s <= 4096; s++) { const e = errorAt(s); if (e < bestError) { bestError = e; best = s; } }
          let energy = 0;
          for (let i = 0; i < data[kk].length; i++) energy = Math.max(energy, Math.abs(data[kk][i]));
          jattama[tr] = { siirros: best, jaksoina: best / 128, jaannos: bestError, ilmanSiirrosta: errorAt(0), energia: energy };
        }
        (worstInfo as Record<string, unknown>).jattama = { leikkaus: Number.isFinite(cut) ? cut : null, ...jattama };
        // L5.4: ikkunan palojen puskurit analyysihetkellä vs. ajastushetken kopio (alku ja loppu). 0 = sisältö ei muuttunut
        // ajastuksen jälkeen (myohemmat = saman puskurin myöhemmät lähteet, eli altaan paikka on käytetty uudelleen).
        (worstInfo as Record<string, unknown>).sisaltoAnalyysissa = played.filter(p => p.F < to + 8192 && p.E > from - 8192).map(p => {
          const out: Record<string, unknown> = { F: p.F, E: p.E };
          for (const tr of tracks) {
            const rec = p.recs[tr];
            if (!rec) continue;
            const compare = (snap?: Float32Array[], at?: number) => {
              if (!snap || at === undefined) return null;
              let most = 0;
              snap.forEach((channel, c) => {
                const now = new Float32Array(channel.length);
                rec.buffer.copyFromChannel(now, c, at);
                for (let i = 0; i < now.length; i++) most = Math.max(most, Math.abs(now[i] - channel[i]));
              });
              return most;
            };
            out[tr] = { alku: compare(rec.head, rec.headFrom), loppu: compare(rec.tail, rec.tailFrom),
              myohemmat: probe.sources.filter(o => o !== rec && o.buffer === rec.buffer && o.perf > rec.perf).length };
          }
          return out;
        });
      }
      const indep = independentCheck(i, win, engine);
      rendered.push({ ...win, malli: engine ? 'offline' : 'lineaarinen', worst, worstAt, compared, energy, worstInfo, riippumaton: indep });
      // SIM-225: riippumattoman varmennuksen tulos hylkäysviestiin (ei muuta hyväksyntää).
      const tag = indep ? ` [riippumaton${indep.pilottiKelpaa ? '' : ' (PILOTTI EI KELPAA: todentamaton)'} B1: ${indep.ok ? 'vastaa mallia' : indep.compared ? `poikkeaa ${indep.worst}` : 'ei katettu'} (puuttuvat ${indep.B1puuttuvat}), B2: ${indep.B2.ok ? 'vastaa mallia' : indep.B2.compared ? `poikkeaa ${indep.B2.worst}` : 'ei katettu'} (puuttuvat ${indep.B2.puuttuvat}), nauhurin siirrot ${JSON.stringify(indep.numerointi.siirrot)}]` : '';
      if (compared === 0) fail(`${spec.label}: ${win.label}: renderöityä ääntä ei voitu verrata${tag}`);
      else if (!(worst <= renderTolerance)) fail(`${spec.label}: ${win.label} kehyksessä ${worstAt}: renderöity ääni poikkeaa ajastetusta ${worst}${tag} ${JSON.stringify(worstInfo)}`);
    }
    for (const seam of spec.seams) {
      const at = Math.round(seam * MP3);
      const piece = played.find(p => p.T === at);
      if (piece && spec.renderFromFrame !== undefined && piece.F - 1024 < spec.renderFromFrame) continue;
      if (!rendered.some(r => (r as { seam?: number; compared: number }).seam === at && (r as { compared: number }).compared > 0))
        fail(`${spec.label}: sauman ${seam} s renderöityä ääntä ei tarkistettu`);
    }

    // Toistokohta: monotoninen, oikea nopeus ja sama kuin ajastettu sisältö (kohta haettu sisällöstä).
    const sampleSets = positions.filter(set => set.label === spec.label);
    const positionReport: unknown[] = [];
    for (const { samples } of sampleSets) {
      let worstSlope = 0, worstModel = 0, crossed = false, wraps = 0;
      const songSeconds = songLength / MP3;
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
        // Loopin kierto: kohta palaa alkuun vain, jos loopin sauma (T = 0) ohitettiin näytteiden välissä.
        const loopSeam = played.some(piece => piece.T === 0 && piece !== played[0] && prev.t * rate < piece.F && t * rate >= piece.F);
        if (loopSeam && p < prev.p) wraps++;
        else if (p < prev.p) fail(`${spec.label}: toistokohta palasi taaksepäin ${prev.p} → ${p}`);
        const dt = t - prev.t;
        const step = p - prev.p + (loopSeam && p < prev.p ? songSeconds : 0);
        if (dt <= 0) { if (step !== 0) fail(`${spec.label}: kohta muuttui ilman kellon etenemistä`); continue; }
        const slope = step / dt;
        // Nopeus mitataan vasta, kun istunnon ensimmäinen pala soi (ennen sitä kohta pysyy aloituksessa, mallivertailu yllä).
        const sounding = prev.t * rate >= played[0].F && (!played[0].early || t * rate < played[0].stoppedAt! * rate) && t * rate <= lastPiece.E;
        if (!spec.allowWaitGap && sounding) worstSlope = Math.max(worstSlope, Math.abs(slope - 1));
      }
      positionReport.push({ count: samples.length, worstSlope, worstModel, crossed, loopinKierrot: wraps });
      if (worstSlope > 1e-3) fail(`${spec.label}: toistokohdan nopeus poikkesi ${worstSlope.toExponential(3)} (raja 1e-3)`);
      if (worstModel > 1 / rate + 1e-9) fail(`${spec.label}: soittimen kohta poikkesi ajastetusta sisällöstä ${(worstModel * rate).toFixed(3)} kehystä`);
      if (spec.seams.length && !crossed) fail(`${spec.label}: kohdan näytteet eivät ylittäneet saumaa`);
    }
    // Aloitusviive (L5.2, ennen/jälkeen): kelauksen tai painalluksen hetkestä ensimmäisen palan ajastettuun alkuun.
    const startSet = sampleSets.find(set => set.startPerf !== undefined);
    const firstRec = played[0].recs.backing;
    const aloitusviiveMs = startSet ? firstRec.perf + (firstRec.when - firstRec.call) * 1000 - startSet.startPerf! : null;
    report.push({
      label: spec.label, rate, grid, aloitus: startInfo, aloitusviiveMs, saumat: seams, renderoity: rendered, kohta: positionReport,
      palat: pieces.map(piece => ({ F: piece.F, E: piece.E, o: piece.o, L: piece.L, T: piece.T, peruttu: piece.cancelled, keskeytetty: piece.early,
        ennakkoKehyksina: piece.recs.backing ? (piece.recs.backing.when - piece.recs.backing.call) * rate : null })),
    });
  }
  const timed = (kind: string) => player.events.filter(event => event.kind === kind).map(event => event.kesto as number);
  // L5.4: esilatauksen tila nykyisessä kontekstissa (esiehto) ja tutkimuskytkinten vaikutus.
  const l54probe = probe as unknown as { esilataus?: WeakMap<BaseAudioContext, { valmisMs: number; lahteitaEnnen: number; virhe: string | null }>;
    l54?: { kontekstit: number; mutantti: number } };
  const preload = l54probe.esilataus?.get(context);
  const l54 = { esilataus: preload ? { valmisMs: preload.valmisMs, lahteitaEnnen: preload.lahteitaEnnen, virhe: preload.virhe } : null,
    kontekstit: l54probe.l54?.kontekstit ?? null, mutanttiLahteet: l54probe.l54?.mutantti ?? null,
    lahteet: probe.sources.filter(rec => rec.context === context).map(rec => ({ label: rec.label, raita: trackOf(rec) ?? null,
      F: rec.when * rate, stop: rec.stop !== undefined ? rec.stop * rate : null, stoppedAt: rec.stoppedAt !== undefined ? rec.stoppedAt * rate : null,
      o: rec.offset * MP3, kutsu: rec.call * rate, mutantti: (rec as unknown as { mutantti?: boolean }).mutantti === true })) };
  return { failures, sessions: report, events: kinds, nauhuri: recorderState, riippumaton: independentSummary, l54,
    resamplaus: { lineaarinen: engineLinear, poikkeamaLineaarisesta: engineError },
    purkuMs: timed('pala'), esivalmisteluMs: timed('esivalmistelu'), allasTavut: player.bufferBytes,
    pidatetytPurut: probe.heldDecodes, kuormitusjaksot: probe.jankTicks } as SeamAnalysis;
}
