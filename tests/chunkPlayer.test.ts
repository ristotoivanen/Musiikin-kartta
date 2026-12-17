import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { ProgressiveTrack } from '../harjoittelija/progressiveLoad';
import { START_LEAD_SECONDS } from '../harjoittelija/bufferPlayer';
import { ChunkSongPlayer, LOOKAHEAD_SECONDS, POOL_SLOTS, PREPARE_SECONDS, SEGMENT_SECONDS, type ChunkPlayerContext, type ClockKind } from '../harjoittelija/chunkPlayer';
import { parseMp3, planSegment, SAMPLES_PER_FRAME } from '../harjoittelija/mp3Layout';

const RATE = 48000, FRAME_BYTES = 576, SEG = SEGMENT_SECONDS * RATE;
const HEADER = [0xff, 0xfb, 0xb4, 0x00]; // MPEG-1 Layer III, 192 kbit/s, 48 kHz, stereo

/** Synteettinen MP3: ID3, Info-kehys (Lavc-viive ja -täyte) ja kehykset, joiden hyötykuorma kertoo kehyksen numeron. */
function synthMp3(frames: number, { id3 = 300, delay = 576, padding = 1080, info = true, version = 0 } = {}) {
  const bytes = new Uint8Array(10 + id3 + (info ? FRAME_BYTES : 0) + frames * FRAME_BYTES);
  bytes.set([0x49, 0x44, 0x33, 3, 0, 0, (id3 >> 21) & 127, (id3 >> 14) & 127, (id3 >> 7) & 127, id3 & 127]);
  let o = 10 + id3;
  if (info) {
    bytes.set(HEADER, o);
    bytes.set([...'Info'].map(c => c.charCodeAt(0)), o + 36);
    bytes[o + 36 + 7] = 0x0f;
    const lame = o + 36 + 120;
    bytes.set([...'Lavc61.19'].map(c => c.charCodeAt(0)), lame);
    bytes.set([delay >> 4, ((delay & 15) << 4) | (padding >> 8), padding & 255], lame + 21);
    o += FRAME_BYTES;
  }
  // Hyötykuorma: kehyksen numero (4 tavua) ja versiotunniste (kanava 1 = +p versiossa 1, −p versiossa 0).
  for (let f = 0; f < frames; f++) { bytes.set(HEADER, o); new DataView(bytes.buffer).setUint32(o + 4, f); bytes[o + 8] = version; o += FRAME_BYTES; }
  return bytes;
}

class FakeBuffer {
  readonly data: Float32Array[];
  constructor(readonly numberOfChannels: number, readonly length: number, readonly sampleRate: number) {
    this.data = Array.from({ length: numberOfChannels }, () => new Float32Array(length));
  }
  get duration() { return this.length / this.sampleRate; }
  getChannelData(c: number) { return this.data[c]; }
  copyToChannel(source: Float32Array, c: number, offset = 0) { this.data[c].set(source, offset); }
}

class FakeSource {
  buffer: FakeBuffer | null = null; started: [number, number] | null = null; stopped = false; connected: unknown = null;
  /** Ajastettu pysäytys (stop(when)); stopped kertoo välittömästä pysäytyksestä (stop()). */
  stopAt: number | null = null;
  onended: (() => void) | null = null;
  connect(target: unknown) { this.connected = target; } disconnect() { this.connected = null; }
  start(when: number, offset = 0) { this.started = [when, offset]; }
  stop(when?: number) { if (when === undefined) this.stopped = true; else this.stopAt = when; }
}

/**
 * Väärennetty AudioContext. Purku tulkitsee synteettiset kehykset: kehysmallin näyte p = kehys × 1152 + i
 * (kanava 1 negatiivinen). Raakakehykset (ei ID3:a): Applen tapaan kaksi ensimmäistä kehystä (paitsi tiedoston
 * alussa) ja viimeinen (paitsi lopussa) ovat roskaa (−1); extra > 0 jäljittelee FFmpegiä (dekooderiviive näkyy
 * siirtymänä, viimeinen kehys kunnossa). Tiedosto (ID3 + Info) puretaan aikajanan mukaan: alusta poistetaan viive.
 */
function fakeContext(totalFrames: number, { extra = 0, silent = false, silentFrames = 0, noise = false, rate = RATE } = {}) {
  const sources: FakeSource[] = [];
  const created: FakeBuffer[] = [];
  const decodes: { frames: number; resolve: () => void; reject: (e: Error) => void }[] = [];
  let manual = false, failNext = false;
  const gain = () => ({ gain: { value: 1, setTargetAtTime(value: number) { this.value = value; } }, connect() {}, disconnect() {} });
  function decode(data: ArrayBuffer): FakeBuffer {
    const bytes = new Uint8Array(data), view = new DataView(data);
    const file = bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33;
    const layout = file ? parseMp3(bytes) : null;
    const offsets = layout ? Array.from(layout.frameOffsets) : Array.from({ length: data.byteLength / FRAME_BYTES }, (_, k) => k * FRAME_BYTES);
    const frames = offsets.map(o => view.getUint32(o + 4)), n = frames.length, first = frames[0], sign = bytes[offsets[0] + 8] ? 1 : -1;
    const trim = layout ? layout.delay : 0, out = new FakeBuffer(2, n * SAMPLES_PER_FRAME - trim, RATE);
    for (let j = 0; j < out.length; j++) {
      let v: number;
      if (layout) v = first * SAMPLES_PER_FRAME + j + trim;
      else {
        const p = first * SAMPLES_PER_FRAME + j - extra, frame = Math.floor(p / SAMPLES_PER_FRAME);
        const garbage = (first > 0 && frame < first + 2) || (!extra && frame === frames[n - 1] && frame < totalFrames - 1);
        v = p < first * SAMPLES_PER_FRAME ? 0 : garbage ? -1 : p;
      }
      const p = layout ? first * SAMPLES_PER_FRAME + j + trim : first * SAMPLES_PER_FRAME + j - extra;
      if (silent || p < silentFrames * SAMPLES_PER_FRAME) v = 0;
      // Tuntematon dekooderi: raakapurku ei ole bittitarkka koko tiedoston purkuun nähden.
      if (noise && !layout && v > 0) v += 0.5;
      out.data[0][j] = v; out.data[1][j] = sign * v;
    }
    return out;
  }
  const context = {
    currentTime: 10, sampleRate: rate, destination: {} as AudioNode, outputLatency: 0, baseLatency: 0,
    createGain: () => gain() as unknown as GainNode,
    createBuffer: (channels: number, length: number, rate: number) => { const b = new FakeBuffer(channels, length, rate); created.push(b); return b as unknown as AudioBuffer; },
    createBufferSource: () => { const s = new FakeSource(); sources.push(s); return s as unknown as AudioBufferSourceNode; },
    decodeAudioData(data: ArrayBuffer) {
      const out = decode(data);
      if (failNext) { failNext = false; return Promise.reject(new Error('purku epäonnistui')); }
      if (!manual) return Promise.resolve(out as unknown as AudioBuffer);
      return new Promise<AudioBuffer>((resolve, reject) => decodes.push({ frames: out.length, resolve: () => resolve(out as unknown as AudioBuffer), reject }));
    },
  };
  return { context: context as unknown as ChunkPlayerContext & typeof context, sources, created, decodes,
    manual: () => { manual = true; }, failNext: () => { failNext = true; } };
}

type SetupOptions = { fetch?: (url: string, init?: RequestInit) => Promise<Response>; decoderDelay?: number; silent?: boolean;
  silentFrames?: number; noise?: boolean; rate?: number; files?: Record<string, Uint8Array>; progressive?: boolean; clock?: { t: number };
  freshClock?: boolean; yieldTask?: () => Promise<void>; clockKind?: ClockKind | null; clockProbe?: boolean;
  /** #225 / L5.6: kontekstilla on tila ja statechange-tapahtuma (oletuksena ei kumpaakaan, kuten aiemmissa testeissä). */
  stateEvents?: boolean };
function setup(frames = 8842, extra: SetupOptions = {}) {
  const fake = fakeContext(frames, { extra: extra.decoderDelay ?? 0, silent: extra.silent, silentFrames: extra.silentFrames, noise: extra.noise, rate: extra.rate });
  const mp3 = synthMp3(frames);
  const listeners = new Set<() => void>();
  if (extra.stateEvents) Object.assign(fake.context, { state: 'running',
    addEventListener: (type: string, callback: () => void) => { if (type === 'statechange') listeners.add(callback); },
    removeEventListener: (type: string, callback: () => void) => { listeners.delete(callback); } });
  const setState = (state: string) => { Object.assign(fake.context, { state }); for (const callback of [...listeners]) callback(); };
  // Ajastimet: pumppu (400 ms) ja #225 / L5.6:n elinkaari (50 ms). advance() ajaa kaikki.
  const timers = new Map<number, () => void>();
  let timerId = 0;
  const player = new ChunkSongPlayer(fake.context, {
    fetch: extra.fetch ?? (async (url: string) => new Response((extra.files?.[url] ?? mp3).slice())),
    decoderFor: () => fake.context,
    progressive: extra.progressive,
    // Seinäkello pysyy paikallaan, ellei testi aja omaa kelloaan: kontekstin kello ei etene itsestään, joten todellinen
    // seinäkello tekisi purun odotuksesta näennäisen kellon viiveen (clockLag).
    ...(extra.clock ? { now: () => extra.clock!.t, sleep: () => new Promise<void>(resolve => setTimeout(resolve, 0)) } : { now: () => 0 }),
    // Väärennetty kontekstin kello ei etene itsestään: tuoreen kellon odotus testataan erikseen (freshClock).
    freshClock: extra.freshClock ?? false, yieldTask: extra.yieldTask,
    // #225 / L5.3: aiemmat testit olettavat suoran kellon (raja LATE_FRAMES); null = laji mitataan kokeella.
    clockKind: extra.clockKind === null ? undefined : extra.clockKind ?? 'suora', clockProbe: extra.clockProbe ?? false,
    setInterval: callback => { timers.set(++timerId, callback); return timerId; }, clearInterval: id => { timers.delete(id as number); },
  });
  const flush = async () => { for (let i = 0; i < 20; i++) await Promise.resolve(); };
  /**
   * #225 / L5.6: renderöinti käsittelee pysäytykset kuten WebKit 26.0 (L56-1): stop()-kutsulla pysäytetty lähde päättyy
   * (ended), jos se on yhä kytkettynä; irrotettu ei päätty koskaan. Ajastetun lopun ended kutsutaan testeissä itse.
   */
  const renderStops = () => { for (const s of fake.sources) if (s.stopped && s.connected && s.onended && s.started) s.onended(); };
  const advance = async (to: number) => { fake.context.currentTime = to; renderStops(); for (const tick of [...timers.values()]) tick(); await flush(); };
  /** Kello etenee yli pysäytyksen vahvistusrajan (suora kello: 384 + 128 kehystä): pysäytetyt päättyvät, paikat vapautuvat. */
  const settleStops = () => advance(fake.context.currentTime + 0.05);
  const live = () => fake.sources.filter(s => !s.stopped && s.connected);
  return { ...fake, player, flush, advance, settleStops, renderStops, timers, live, listeners, setState, layout: parseMp3(mp3) };
}
const urls = { backing: 'b.mp3', guitar: 'g.mp3', vocals: 'v.mp3' };
const delay = 576;

describe('MP3-kehysrakenne (D2)', () => {
  it('jäsentää ID3:n, Info-kehyksen viiveen ja täytteen sekä kehysten sijainnit', () => {
    const layout = parseMp3(synthMp3(100));
    expect(layout).toMatchObject({ sampleRate: 48000, channels: 2, delay: 576, padding: 1080, length: 100 * 1152 - 576 - 1080 });
    expect(layout.frameOffsets).toHaveLength(100);
    expect(layout.frameOffsets[0]).toBe(10 + 300 + 576);
    const plain = parseMp3(synthMp3(10, { info: false }));
    expect(plain).toMatchObject({ delay: 0, padding: 0, length: 10 * 1152 });
  });

  it('jäsentää kappaleen oikeat raidat samoin kuin Applen afinfo (kelvolliset näytteet 10 184 328 / 11 200 008)', () => {
    for (const [version, frames, padding, valid] of [['normaali', 8842, 1080, 10184328], ['akustinen', 9724, 1464, 11200008]] as const) for (const track of ['saestys', 'kitara', 'laulu']) {
      const file = `assets/audio/kappaleet/yksi-sointu-kaksi-askelta-${version}/yksi-sointu-kaksi-askelta-${version}-${track}.mp3`;
      const layout = parseMp3(new Uint8Array(readFileSync(file)));
      expect(layout, file).toMatchObject({ sampleRate: 48000, channels: 2, delay: 576, padding, length: valid });
      expect(layout.frameOffsets).toHaveLength(frames);
    }
  });

  it('palan kehysalue: kaksi kehystä ennen ja yksi jälkeen, kopiointi alkaa oikeasta näytteestä', () => {
    const layout = parseMp3(synthMp3(8842));
    expect(planSegment(layout, 0, SEG)).toEqual({ firstFrame: 0, endFrame: Math.ceil((SEG + 576) / 1152) + 1, skip: 576 });
    expect(planSegment(layout, SEG, SEG)).toEqual({ firstFrame: 415, endFrame: 835, skip: SEG + 576 - 415 * 1152 });
    expect(planSegment(layout, layout.length - 1000, 1000).endFrame).toBe(8842);
  });
});

describe('D2: paloittainen purku kiinteästä altaasta (issue #9)', () => {
  it('lataa raidat, purkaa ensimmäisen palan valmiiksi ja kirjaa altaan ja pakatut koot', async () => {
    const { player, created } = setup();
    await expect(player.load(urls)).resolves.toBe('valmis');
    expect(player.duration).toBeCloseTo((8842 * 1152 - 1656) / RATE, 6);
    expect(created).toHaveLength(3);
    expect(player.bufferBytes).toBe(3 * SEG * 2 * 4);
    expect(player.compressedBytes).toBe(3 * synthMp3(8842).byteLength);
    expect(player.events.filter(e => e.kind === 'ladattu')).toHaveLength(3);
  });

  it('palan sisältö on aikajanan näytteet täsmälleen (viive huomioitu, roskakehykset ohitettu), kaikki raidat samaan kehykseen', async () => {
    const { player, sources } = setup();
    await player.load(urls);
    expect(player.play(0)).toBe(true);
    await Promise.resolve();
    expect(sources).toHaveLength(3);
    const frame = Math.ceil((10 + START_LEAD_SECONDS) * RATE);
    expect(sources.map(s => s.started)).toEqual([[frame / RATE, 0], [frame / RATE, 0], [frame / RATE, 0]]);
    const data = sources[0].buffer!.data;
    for (const i of [0, 1, 1151, 2000, SEG - 1]) { expect(data[0][i]).toBe(i + delay); expect(data[1][i]).toBe(-(i + delay)); }
    expect(new Set(sources.map(s => s.buffer)).size).toBe(3);
  });

  it('seuraava pala ajastetaan saumattomasti samaan kehykseen, kun ennakkoa on alle LOOKAHEAD_SECONDS', async () => {
    const { player, sources, advance } = setup();
    await player.load(urls);
    player.play(0);
    await Promise.resolve();
    const first = sources[0].started![0] * RATE;
    await advance(10 + START_LEAD_SECONDS + SEGMENT_SECONDS - LOOKAHEAD_SECONDS + 0.1);
    expect(sources).toHaveLength(6);
    const next = sources.slice(3);
    expect(next.map(s => Math.round(s.started![0] * RATE))).toEqual([first + SEG, first + SEG, first + SEG]);
    expect(next.every(s => s.started![1] === 0)).toBe(true);
    expect(next[0].buffer!.data[0][0]).toBe(SEG + delay);
    expect(next[0].buffer!.data[0][SEG - 1]).toBe(2 * SEG - 1 + delay);
    expect(next[0].buffer).not.toBe(sources[0].buffer);
  });

  it('aikajana seuraa ajastettuja paloja ja tauko palauttaa näytetarkan kohdan', async () => {
    const { player, sources, advance } = setup();
    await player.load(urls);
    player.play(2);
    await Promise.resolve();
    const when = sources[0].started![0];
    expect(sources[0].started![1]).toBeCloseTo(2, 9);
    expect(player.position(when + 1.25)).toBeCloseTo(3.25, 9);
    await advance(when + 3);
    expect(sources).toHaveLength(6);
    expect(Math.round(sources[3].started![0] * RATE)).toBe(Math.round(when * RATE) + SEG - 2 * RATE);
    expect(player.position(when + 9)).toBeCloseTo(11, 9);
    fakeAdvanceNoTick(player, when + 3.5);
    expect(player.pause()).toBeCloseTo(5.5, 9);
    expect(sources.every(s => s.stopped || s.started === null)).toBe(true);
    expect(player.playing).toBe(false);
  });

  it('jatko ja pieni kelaus käyttävät valmista palaa ilman uutta purkua; kaukainen kelaus purkaa palan kohdasta alkaen', async () => {
    const { player, sources, context, manual, decodes, flush } = setup();
    await player.load(urls);
    manual();
    player.play(0); await flush();
    context.currentTime = 12;
    const at = player.pause();
    player.play(at); await flush();
    expect(decodes).toHaveLength(0);
    const resumed = sources.slice(3);
    expect(resumed[0].buffer).toBe(sources[0].buffer);
    expect(resumed[0].started![1]).toBeCloseTo(Math.round(at * RATE) / RATE, 9);
    player.seek(100); await flush();
    expect(decodes).toHaveLength(3);
    decodes.splice(0).forEach(d => d.resolve()); await flush();
    const far = sources.slice(6);
    expect(far).toHaveLength(3);
    expect(far[0].started![1]).toBe(0);
    expect(far[0].buffer!.data[0][0]).toBe(100 * RATE + delay);
  });

  it('loop: kappaleen lopun jälkeen pala kohdasta 0 alkaa täsmälleen seuraavassa kehyksessä; pois kytkentä peruu sen', async () => {
    const frames = 30, { player, sources, flush, layout } = setup(frames);
    await player.load(urls);
    player.setLoop(true);
    player.play(0); await flush();
    const first = Math.round(sources[0].started![0] * RATE);
    // Lyhyt kappale: loopin kierroksia ajastetaan, kunnes ennakkoa on LOOKAHEAD_SECONDS.
    expect(sources.length).toBe(3 * Math.ceil((LOOKAHEAD_SECONDS + START_LEAD_SECONDS) / (layout.length / RATE)));
    expect(Math.round(sources[3].started![0] * RATE)).toBe(first + layout.length);
    expect(sources[3].started![1]).toBe(0);
    expect(player.position((first + layout.length + 480) / RATE)).toBeCloseTo(480 / RATE, 9);
    player.setLoop(false);
    expect(sources.slice(3).every(s => s.stopped)).toBe(true);
    expect(sources.slice(0, 3).some(s => s.stopped)).toBe(false);
  });

  it('soi loppuun ilman looppia: onEnded, kohta = kesto', async () => {
    const frames = 30, { player, sources, advance } = setup(frames);
    await player.load(urls);
    let ended = 0;
    player.onEnded = () => { ended++; };
    player.play(0); await Promise.resolve(); await advance(10.2);
    expect(sources).toHaveLength(3);
    sources[0].onended?.();
    expect(ended).toBe(1);
    expect(player.playing).toBe(false);
    expect(player.position()).toBeCloseTo(player.duration, 9);
  });

  it('allas ei kasva: koko kappaleen läpisoitto ja kymmenen versionvaihtoa käyttävät enintään POOL_SLOTS paikkaa', async () => {
    const { player, sources, created, advance, flush, context } = setup();
    // Yksi koko läpisoitto ja sen jälkeen kymmenen versionvaihtoa, joista jokainen soittaa kaksi palaa.
    for (let round = 0; round < 11; round++) {
      await player.load(urls);
      player.play(0); await flush();
      const begin = context.currentTime;
      let t = begin;
      while (player.playing && t < begin + (round === 0 ? 230 : 15)) {
        t += 1;
        // Soineet palat päättyvät: kutsutaan päättymiskäsittelijät ajassa.
        for (const s of sources) if (s.started && !s.stopped && s.onended && s.connected && s.started[0] + SEGMENT_SECONDS <= t) s.onended();
        await advance(t);
      }
      expect(player.playing).toBe(round > 0);
      player.release();
      await flush();
    }
    expect(created.length).toBeLessThanOrEqual(POOL_SLOTS * 3);
    expect(player.bufferBytes).toBeLessThanOrEqual(POOL_SLOTS * 3 * SEG * 2 * 4);
  }, 30000);

  it('raidan kytkentä ja äänenvoimakkuus ovat tasoja: lähteitä ei luoda uudelleen', async () => {
    const { player, sources } = setup();
    await player.load(urls);
    player.play(0); await Promise.resolve();
    player.setLevel('guitar', 0);
    player.setLevel('vocals', 0.5);
    expect(player.level('guitar')).toBe(0);
    expect(player.level('vocals')).toBe(0.5);
    expect(sources).toHaveLength(3);
    expect(sources[1].connected).toBe(player.inputs.guitar);
  });

  it('latauksen peruutus ja purkuvirhe soiton aikana', async () => {
    let release: (() => void) | null = null;
    const slow = setup(8842, { fetch: (_url, init) => new Promise<Response>((resolve, reject) => {
      release = () => resolve(new Response(synthMp3(10)));
      init?.signal?.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')));
    }) });
    const loading = slow.player.load(urls);
    expect(slow.player.state).toBe('ladataan');
    slow.player.cancel();
    await expect(loading).resolves.toBe('peruttu');
    expect(slow.player.state).toBe('tyhja');
    expect(release).not.toBeNull();

    const { player, advance, failNext } = setup();
    await player.load(urls);
    let message = '';
    player.onError = m => { message = m; };
    player.play(0); await Promise.resolve();
    failNext();
    await advance(10 + SEGMENT_SECONDS - LOOKAHEAD_SECONDS + 0.1);
    expect(message).toBe('purku epäonnistui');
    expect(player.state).toBe('virhe');
    expect(player.playing).toBe(false);
  });

  it('myöhästynyt pala (alivuoto) ajastetaan heti eikä menneisyyteen', async () => {
    const { player, sources, context, manual, decodes, flush, advance } = setup();
    await player.load(urls);
    player.play(0); await flush();
    manual();
    await advance(10 + SEGMENT_SECONDS - LOOKAHEAD_SECONDS + 0.1);
    expect(decodes).toHaveLength(3);
    context.currentTime = 10 + SEGMENT_SECONDS + 1;
    decodes.splice(0).forEach(d => d.resolve()); await flush();
    expect(player.events.some(e => e.kind === 'alivuoto')).toBe(true);
    expect(sources[3].started![0]).toBeGreaterThan(context.currentTime);
  });
});

describe('D2: dekooderin kalibrointi (Apple ja FFmpeg)', () => {
  for (const decoderDelay of [0, 529]) it(`dekooderiviive ${decoderDelay}: mitataan ja palat ovat silti täsmälleen aikajanan näytteet`, async () => {
    const { player, sources, advance, flush } = setup(8842, { decoderDelay });
    await player.load(urls);
    expect(player.events.find(e => e.kind === 'kalibroitu')?.dekooderiviive).toBe(decoderDelay);
    player.play(0); await Promise.resolve();
    const data = sources[0].buffer!.data;
    for (const i of [0, 1, 1151, 2000, SEG - 1]) expect(data[0][i]).toBe(i + delay);
    await advance(10 + START_LEAD_SECONDS + SEGMENT_SECONDS - LOOKAHEAD_SECONDS + 0.1);
    const next = sources[3].buffer!.data;
    for (const i of [0, 1, 777, SEG - 1]) expect(next[0][i]).toBe(SEG + i + delay);
    player.seek(123.456); await flush();
    const far = sources.at(-1)!;
    const at = Math.round(123.456 * RATE);
    expect(far.buffer!.data[0][Math.round(far.started![1] * RATE)]).toBe(at + delay);
  });

  it('hiljaisilla raidoilla kalibrointi päättyy hallittuun virheeseen eikä viivettä arvata', async () => {
    const { player, sources } = setup(8842, { silent: true });
    await expect(player.load(urls)).resolves.toBe('virhe');
    expect(player.state).toBe('virhe');
    expect(player.errorKind).toBe('kalibrointi');
    expect(player.events.find(e => e.kind === 'kalibrointi-epaonnistui')?.yritykset).toHaveLength(9);
    expect(player.play(0)).toBe(false);
    expect(sources).toHaveLength(0);
  });

  it('tuntematon dekooderi (ei bittitarkkaa vastaavuutta) → hallittu virhe', async () => {
    const { player } = setup(8842, { noise: true });
    await expect(player.load(urls)).resolves.toBe('virhe');
    expect(player.errorKind).toBe('kalibrointi');
  });

  it('hiljainen alku: kalibrointi käyttää myöhempää ikkunaa', async () => {
    const { player, sources, flush } = setup(8842, { silentFrames: 2000, decoderDelay: 529 });
    await expect(player.load(urls)).resolves.toBe('valmis');
    expect(player.events.find(e => e.kind === 'kalibroitu')).toMatchObject({ kehys: 3000, dekooderiviive: 529 });
    player.seek(100); player.play(100); await flush();
    expect(sources.at(-1)!.buffer!.data[0][0]).toBe(100 * RATE + delay);
  });

  it('lyhyt raita kalibroidaan kolmanneksen kohdalta', async () => {
    const { player } = setup(40, { decoderDelay: 529 });
    await expect(player.load(urls)).resolves.toBe('valmis');
    expect(player.events.find(e => e.kind === 'kalibroitu')).toMatchObject({ kehys: 13, dekooderiviive: 529 });
  });

  it('kalibroidaan vain kerran soittimen elinaikana', async () => {
    const { player } = setup();
    await player.load(urls); await player.load(urls);
    expect(player.events.filter(e => e.kind === 'kalibroitu')).toHaveLength(1);
  });
});

describe('D2: katselmoinnin korjaukset (loopin alku, näytetaajuus, kilpailutilanteet)', () => {
  type Internals = { slots: { users: number; filling: boolean; ready: boolean; start: number }[] };
  const slots = (player: ChunkSongPlayer) => (player as unknown as Internals).slots;
  const settle = async (fake: { decodes: { resolve: () => void }[] }, flush: () => Promise<void>) => {
    for (let i = 0; i < 20 && fake.decodes.length; i++) { fake.decodes.splice(0).forEach(d => d.resolve()); await flush(); }
  };

  it('loopin kytkentä aivan lopussa: loopin alku on purettu etukäteen ja jatkuu samasta kehyksestä ilman taukoa', async () => {
    const fake = setup(), { player, sources, flush, context, created, layout } = fake;
    await player.load(urls);
    // #225 / L5.6: käyttäjän toimintojen välissä kello etenee, joten pysäytettyjen palojen paikat vapautuvat.
    for (const at of [60, 100, 150, 190]) { player.play(at); await flush(); await fake.settleStops(); }
    expect(slots(player).some(s => s.ready && s.start === 0)).toBe(false);
    const d = player.duration, from = Math.round((d - 1) * RATE);
    player.play(d - 1); await flush();
    const last = sources.at(-3)!, endFrame = Math.round(last.started![0] * RATE) + layout.length - from;
    expect(slots(player).some(s => s.ready && s.start === 0)).toBe(true);
    const decodesBefore = player.events.filter(e => e.kind === 'pala').length;
    context.currentTime = (endFrame - 480) / RATE;
    player.setLoop(true); await flush();
    const wrap = sources.slice(-3);
    expect(wrap.map(s => Math.round(s.started![0] * RATE))).toEqual([endFrame, endFrame, endFrame]);
    expect(wrap.every(s => s.started![1] === 0)).toBe(true);
    expect(wrap[0].buffer!.data[0][0]).toBe(delay);
    expect(player.events.filter(e => e.kind === 'pala').length).toBe(decodesBefore);
    expect(player.events.some(e => e.kind === 'alivuoto')).toBe(false);
    expect(created.length).toBeLessThanOrEqual(POOL_SLOTS * 3);
  });

  it('jokainen pala pysähtyy täsmälleen loppukehykseensä: kappaleen lopun lyhyt pala ei soita altaan vanhaa dataa', async () => {
    const { player, sources, flush, layout } = setup();
    await player.load(urls);
    for (const at of [0, 60, 150]) { player.play(at); await flush(); }
    const d = player.duration, from = Math.round((d - 3) * RATE);
    player.setLoop(true);
    player.play(d - 3); await flush();
    const tail = sources.filter(s => s.started && !s.stopped && s.stopAt !== null);
    // Viimeinen pala: alkaa kohdasta d − 3 ja pysähtyy kappaleen loppuun (3 s), ei altaan paikan loppuun (10 s).
    const end = tail.filter(s => s.buffer && s.stopAt! - s.started![0] < 3.01);
    expect(end.length).toBeGreaterThanOrEqual(3);
    for (const s of end) expect(Math.round((s.stopAt! - s.started![0]) * RATE)).toBe(layout.length - from);
    // Loopin alku alkaa täsmälleen siitä kehyksestä, johon viimeinen pala pysähtyy.
    const wrap = tail.find(s => s.started![0] > end[0].started![0])!;
    expect(Math.round(wrap.started![0] * RATE)).toBe(Math.round(end[0].stopAt! * RATE));
    // Kaikki ajastetut palat: pysäytyskehys = alku + pituus kokonaisina kehyksinä.
    for (const s of tail) { const f = s.stopAt! * RATE; expect(Math.abs(f - Math.round(f))).toBeLessThan(1e-6); }
  });

  it('44,1 kHz:n konteksti: alut ja palat 160 näytteen ruudukossa, rajat kokonaisiin kehyksiin, aikajana oikein', async () => {
    const { player, sources, advance, flush } = setup(8842, { rate: 44100 });
    await expect(player.load(urls)).resolves.toBe('valmis');
    expect(player.events.find(e => e.kind === 'naytetaajuus-ero')).toMatchObject({ mp3: 48000, konteksti: 44100, ruudukko: 160 });
    expect(Math.round(player.duration * RATE) % 160).toBe(0);
    player.play(1.2345); await flush();
    const first = sources[0], start = Math.round(first.started![1] * RATE);
    expect(start % 160).toBe(0);
    expect(Math.abs(start - 1.2345 * RATE)).toBeLessThanOrEqual(80);
    const f0 = first.started![0] * 44100;
    expect(Math.abs(f0 - Math.round(f0))).toBeLessThan(1e-6);
    expect(player.position(first.started![0] + 2)).toBeCloseTo(start / RATE + 2, 6);
    await advance(first.started![0] + (SEG - start) / RATE - LOOKAHEAD_SECONDS + 0.1);
    await advance(first.started![0] + (2 * SEG - start) / RATE - LOOKAHEAD_SECONDS + 0.1);
    const frames = [0, 3, 6].map(i => sources[i].started![0] * 44100);
    expect(frames[1] - frames[0]).toBeCloseTo((SEG - start) * 44100 / RATE, 6);
    expect(Number.isInteger(Math.round((frames[1] - frames[0]) * 1e6) / 1e6)).toBe(true);
    expect(frames[2] - frames[1]).toBeCloseTo(441000, 6);
    expect(sources[3].buffer!.data[0][0]).toBe(SEG + delay);
  });

  it('kontekstin taajuus, jolle ei ole kohtuullista ruudukkoa (44 101 Hz) → hallittu virhe', async () => {
    const { player } = setup(8842, { rate: 44101 });
    await expect(player.load(urls)).resolves.toBe('virhe');
    expect(player.errorKind).toBe('naytetaajuus');
  });

  it('nopeat peräkkäiset kelaukset: vain viimeinen kohta puretaan ja soi, paikat vapautuvat', async () => {
    const fake = setup(), { player, sources, flush, manual, decodes } = fake;
    await player.load(urls);
    manual();
    player.play(0); await flush();
    for (const at of [50, 100, 150, 200]) player.seek(at);
    await flush();
    expect(decodes).toHaveLength(3);
    await settle(fake, flush);
    const scheduled = sources.slice(3).filter(s => s.started);
    expect(scheduled).toHaveLength(3);
    expect(scheduled[0].buffer!.data[0][0]).toBe(200 * RATE + delay);
    expect(player.events.filter(e => e.kind === 'pala').map(e => e.start)).toEqual([0, 50, 200]);
    player.pause();
    // #225 / L5.6: pysäytetty pala pitää paikkaansa, kunnes pysäytys on renderöity (kello etenee yli vahvistusrajan).
    expect(slots(player).some(s => s.users > 0)).toBe(true);
    await fake.settleStops();
    expect(slots(player).every(s => s.users === 0 && !s.filling)).toBe(true);
  });

  it('hylätyn kelauksen myöhäinen purkuvirhe ei pysäytä uutta toistoa', async () => {
    const fake = setup(), { player, sources, flush, manual, decodes } = fake;
    await player.load(urls);
    manual();
    player.play(50);
    await flush();
    const abandoned = decodes.splice(0);
    expect(abandoned).toHaveLength(3);

    player.seek(100);
    abandoned[0].reject(new Error('Hylätyn kelauksen purku epäonnistui'));
    for (const decode of abandoned.slice(1)) decode.resolve();
    await flush();
    await settle(fake, flush);

    expect(player.state).toBe('valmis');
    expect(player.playing).toBe(true);
    expect(sources).toHaveLength(3);
    expect(sources[0].buffer!.data[0][0]).toBe(100 * RATE + delay);
    expect(player.events.some(event => event.kind === 'virhe')).toBe(false);
  });

  it('loop pois aivan lopussa: kappale päättyy, vaikka viimeinen pala soi loppuun ennen lopetuksen päättämistä', async () => {
    const { player, sources, flush, context } = setup();
    let ended = 0;
    player.onEnded = () => { ended++; };
    await player.load(urls);
    player.setLoop(true);
    player.play(player.duration - 1); await flush();
    const last = sources[0], end = last.stopAt!;
    expect(sources).toHaveLength(6);
    context.currentTime = end - 0.1;
    player.setLoop(false); await flush();
    expect(sources.slice(3).every(s => s.stopped)).toBe(true);
    // Loppu tulee ennen seuraavaa ajastuskierrosta.
    context.currentTime = end + 0.01;
    last.onended!(); await flush();
    expect(ended).toBe(1);
    expect(player.playing).toBe(false);
    expect(player.position()).toBe(player.duration);
  });

  it('loop pois loopin alun purun aikana: kappale päättyy, vaikka viimeinen pala soi loppuun ennen purun valmistumista', async () => {
    const fake = setup(), { player, sources, flush, context, manual, decodes } = fake;
    let ended = 0;
    player.onEnded = () => { ended++; };
    await player.load(urls);
    // Alkupala poistuu altaasta, joten loopin alku puretaan uudelleen.
    // #225 / L5.6: käyttäjän toimintojen välissä kello etenee, joten pysäytettyjen palojen paikat vapautuvat.
    for (const at of [60, 100, 150, 190]) { player.play(at); await flush(); await fake.settleStops(); }
    player.setLoop(true);
    manual();
    const before = sources.length;
    player.play(player.duration - 1); await flush();
    decodes.splice(0).forEach(d => d.resolve()); await flush();
    expect(sources.length).toBe(before + 3);
    expect(decodes).toHaveLength(3);
    const tail = sources[before];
    context.currentTime = tail.stopAt! + 0.01;
    tail.onended!(); await flush();
    player.setLoop(false);
    await settle(fake, flush);
    expect(ended).toBe(1);
    expect(player.playing).toBe(false);
    expect(sources.length).toBe(before + 3);
  });

  it('sama pala pyydetään kahdesti ennen purun valmistumista → yksi purku', async () => {
    const { player, flush, manual, decodes } = setup();
    await player.load(urls);
    manual();
    player.play(100); await flush();
    player.play(100.5); await flush();
    expect(decodes).toHaveLength(3);
  });

  it('versionvaihto kesken palan purun: vanha purku ei ajastu eikä sotke uuden version allasta', async () => {
    const versionB = synthMp3(4000, { version: 1 });
    const fake = setup(8842, { files: { 'B1': versionB, 'B2': versionB, 'B3': versionB } }), { player, sources, flush, manual } = fake;
    await player.load(urls);
    manual();
    player.play(120); await flush();
    player.release();
    const loading = player.load({ backing: 'B1', guitar: 'B2', vocals: 'B3' });
    await settle(fake, flush);
    await expect(loading).resolves.toBe('valmis');
    expect(sources).toHaveLength(0);
    player.play(0); await settle(fake, flush);
    expect(sources).toHaveLength(3);
    expect(sources[0].buffer!.data[1][1000]).toBe(1000 + delay);
    expect(player.duration).toBeCloseTo((4000 * 1152 - 1656) / RATE, 6);
    expect(slots(player).every(s => !s.filling)).toBe(true);
  });

  it('peruutus ensimmäisen palan purun aikana ja heti uusi lataus: vain uusi versio valmistuu', async () => {
    const versionB = synthMp3(4000, { version: 1 });
    const fake = setup(8842, { files: { 'B1': versionB, 'B2': versionB, 'B3': versionB } }), { player, flush, manual, decodes } = fake;
    manual();
    const first = player.load(urls);
    for (let i = 0; i < 20 && player.state !== 'puretaan'; i++) await flush();
    while (decodes.length && !player.events.some(e => e.kind === 'kalibroitu')) { decodes.splice(0).forEach(d => d.resolve()); await flush(); }
    expect(player.state).toBe('puretaan');
    player.cancel();
    const second = player.load({ backing: 'B1', guitar: 'B2', vocals: 'B3' });
    await settle(fake, flush);
    await expect(first).resolves.toBe('peruttu');
    await expect(second).resolves.toBe('valmis');
    player.play(0); await settle(fake, flush);
    const src = fake.sources.at(-1)!;
    expect(src.buffer!.data[1][10]).toBe(10 + delay);
  });
});

/** Virtoina tarjoiltavat tiedostot: testi syöttää tavuja käsin (push) ja voi katkaista virran. */
function streamingFiles(files: Record<string, Uint8Array>, { contentLength = true } = {}) {
  const state: Record<string, { c: ReadableStreamDefaultController<Uint8Array>; sent: number; aborted: boolean }> = {};
  const fetch = async (url: string, init?: RequestInit) => {
    const bytes = files[url];
    const entry = { c: null as unknown as ReadableStreamDefaultController<Uint8Array>, sent: 0, aborted: false };
    const body = new ReadableStream<Uint8Array>({ start(c) { entry.c = c; }, cancel() { entry.aborted = true; } });
    state[url] = entry;
    init?.signal?.addEventListener('abort', () => { entry.aborted = true; try { entry.c.error(new DOMException('keskeytetty', 'AbortError')); } catch { /* suljettu */ } });
    return new Response(body, contentLength ? { headers: { 'Content-Length': String(bytes.length) } } : {});
  };
  const push = (n: number) => {
    for (const [url, entry] of Object.entries(state)) {
      if (entry.aborted || entry.sent >= files[url].length) continue;
      const end = Math.min(files[url].length, entry.sent + n);
      entry.c.enqueue(files[url].slice(entry.sent, end));
      entry.sent = end;
      if (end === files[url].length) entry.c.close();
    }
  };
  return { fetch, push, state };
}
const macro = () => new Promise(resolve => setTimeout(resolve, 0));

describe('Ensilataus (kokeilu): virtalataus D2:n syötteenä', () => {
  const mp3 = synthMp3(8842);
  const files = { 'b.mp3': mp3, 'g.mp3': mp3, 'v.mp3': mp3 };
  const progressiveUrls = { backing: 'b.mp3', guitar: 'g.mp3', vocals: 'v.mp3' };
  async function startPartial(extra: SetupOptions = {}) {
    const clock = { t: 0 }, net = streamingFiles(files);
    const fake = setup(8842, { fetch: net.fetch, progressive: true, clock, ...extra });
    const loading = fake.player.load(progressiveUrls);
    // 64 kt / 100 ms / raita ≈ 640 kt/s (selvästi toistoa nopeampi).
    for (let i = 0; i < 300 && fake.player.state !== 'valmis' && fake.player.state !== 'virhe'; i++) { net.push(65536); clock.t += 100; await macro(); await fake.flush(); }
    return { ...fake, net, clock, loading };
  }

  it('toisto voi alkaa ennen koko latausta, ja palat ovat samat aikajanan näytteet kuin koko latauksessa', async () => {
    const { player, sources, net, loading, flush } = await startPartial();
    await expect(loading).resolves.toBe('valmis');
    const sent = Object.values(net.state).map(e => e.sent);
    expect(Math.max(...sent)).toBeLessThan(mp3.length * 0.25);
    expect(player.downloadProgress).toBeLessThan(0.25);
    expect(player.events.some(e => e.kind === 'alku-valmis')).toBe(true);
    expect(player.duration).toBeCloseTo((8842 * 1152 - 1656) / RATE, 6);
    player.play(0); await flush();
    expect(sources).toHaveLength(3);
    for (const i of [0, 1151, SEG - 1]) expect(sources[0].buffer!.data[0][i]).toBe(i + delay);
  });

  it('kelaus lataamattomaan kohtaan odottaa tavuja (ilmoittaa odotuksesta) ja jatkaa täsmälleen oikeasta kohdasta', async () => {
    const { player, sources, net, clock, flush } = await startPartial();
    const waits: boolean[] = [];
    player.onWaitingChange = waiting => { waits.push(waiting); };
    player.play(0); await flush();
    player.seek(150); await flush();
    expect(sources.filter(s => s.started && !s.stopped)).toHaveLength(0);
    expect(player.waiting).toBe(true);
    for (let i = 0; i < 400 && player.waiting; i++) { net.push(65536); clock.t += 100; await macro(); await flush(); }
    const scheduled = sources.filter(s => s.started && !s.stopped);
    expect(scheduled).toHaveLength(3);
    expect(scheduled[0].buffer!.data[0][0]).toBe(150 * RATE + delay);
    expect(waits).toEqual([true, false]);
  });

  it('versionvaihto kesken taustalatauksen keskeyttää virrat ilman virhettä', async () => {
    const { player, net, flush } = await startPartial();
    player.play(0); await flush();
    player.release(); await flush(); await macro();
    expect(player.state).toBe('tyhja');
    expect(Object.values(net.state).every(e => e.aborted)).toBe(true);
    expect(player.events.some(e => e.kind === 'virhe')).toBe(false);
  });

  it('virran katkeaminen kesken soiton → hallittu virhe, kun puuttuvia tavuja tarvitaan', async () => {
    const { player, net, flush } = await startPartial();
    let message = '';
    player.onError = m => { message = m; };
    player.play(0); await flush();
    net.state['g.mp3'].c.error(new Error('yhteys katkesi'));
    player.seek(180); await flush(); await macro(); await flush();
    expect(message).toBe('yhteys katkesi');
    expect(player.state).toBe('virhe');
    expect(player.playing).toBe(false);
  });

  it('kelaus lataamattomasta kohdasta takaisin ladattuun soi heti eikä jää odottamaan lataamattoman kohdan tavuja', async () => {
    const { player, sources, flush } = await startPartial();
    const waits: boolean[] = [];
    player.onWaitingChange = waiting => { waits.push(waiting); };
    player.play(0); await flush();
    player.seek(150); await flush();
    expect(player.waiting).toBe(true);
    player.seek(2); await flush();
    const live = sources.filter(s => s.started && !s.stopped);
    expect(live.map(s => s.started![1])).toEqual([2, 2, 2]);
    expect(player.waiting).toBe(false);
    expect(waits).toEqual([true, false]);
  });

  it('tauko odotuksen aikana: jatko ladatusta kohdasta soi, eikä hylätty odotus varaa allaspaikkoja', async () => {
    const { player, sources, flush } = await startPartial();
    for (const at of [60, 90, 120, 150, 180]) { player.play(at); await flush(); expect(player.waiting).toBe(true); }
    player.pause();
    expect(player.waiting).toBe(false);
    player.play(2); await flush();
    expect(sources.filter(s => s.started && !s.stopped)).toHaveLength(3);
    expect(player.events.some(e => e.kind === 'allas-taynna')).toBe(false);
  });

  it('kaksi perättäistä odotusta: aiemman kohdan tavut eivät poista uudemman kohdan odotustilaa, ja vain uudempi soi', async () => {
    const { player, sources, net, clock, flush } = await startPartial();
    player.play(60); await flush();
    player.seek(180); await flush();
    expect(player.waiting).toBe(true);
    const sent = () => Object.values(net.state)[0].sent;
    for (let i = 0; i < 400 && sent() < mp3.length * 0.6; i++) { net.push(65536); clock.t += 100; await macro(); await flush(); }
    // Kohdan 60 s tavut ovat saapuneet, kohdan 180 s eivät.
    expect(player.waiting).toBe(true);
    expect(sources.filter(s => s.started)).toHaveLength(0);
    for (let i = 0; i < 400 && player.waiting; i++) { net.push(65536); clock.t += 100; await macro(); await flush(); }
    const started = sources.filter(s => s.started);
    expect(started).toHaveLength(3);
    expect(started[0].buffer!.data[0][0]).toBe(180 * RATE + delay);
  });

  it('hylätyt kelaukset vapauttavat odotuksensa pysähtyneestä virrasta', async () => {
    const { player, net, flush } = await startPartial();
    const wait = vi.spyOn(ProgressiveTrack.prototype, 'waitForBytes');
    let completed = 0;
    try {
      for (const at of [60, 90, 120, 150, 180]) {
        player.play(at); await flush();
        expect(player.waiting).toBe(true);
      }
      for (const { value } of wait.mock.results) void (value as Promise<void>).then(
        () => { completed++; }, () => { completed++; },
      );
      player.pause(); await flush();
      expect(wait).toHaveBeenCalledTimes(15);
      expect(completed, 'Vanhojen istuntojen odotukset ratkeavat ilman uusia verkkotavuja').toBe(15);
      expect(Object.values(net.state).every(entry => !entry.aborted)).toBe(true);
    } finally { wait.mockRestore(); player.release(); }
  });

  it('alkulatauksen peruminen vapauttaa keskeneräiset pakatut raidat', async () => {
    const clock = { t: 0 }, net = streamingFiles(files);
    const { player, flush } = setup(8842, { fetch: net.fetch, progressive: true, clock });
    const loading = player.load(progressiveUrls);
    await macro();
    net.push(300000);
    await macro(); await flush();
    expect(player.state).toBe('ladataan');
    expect(player.compressedBytes).toBeGreaterThan(0);
    player.cancel();
    await expect(loading).resolves.toBe('peruttu');
    expect(Object.values(net.state).every(entry => entry.aborted)).toBe(true);
    expect(player.compressedBytes).toBe(0);
    expect(player.downloadStatus).toEqual({ received: 0, total: null, complete: false });
    expect(player.duration).toBe(0);
  });

  it('hylätyn odotuksen virhe ei pysäytä uutta toistoa, mutta ladattu alku soi virran katkettuakin', async () => {
    const { player, sources, net, flush } = await startPartial();
    let message = '';
    player.onError = m => { message = m; };
    player.play(150); await flush();
    player.seek(2);
    net.state['g.mp3'].c.error(new Error('yhteys katkesi'));
    await macro(); await flush();
    expect(message).toBe('');
    expect(player.playing).toBe(true);
    expect(sources.filter(s => s.started && !s.stopped)).toHaveLength(3);
  });

  it('virran katkeaminen kesken soiton säilyttää soivan kohdan uutta yritystä varten', async () => {
    const { player, net, advance, context, flush } = await startPartial();
    let at = -1;
    player.onError = () => { at = player.position(); };
    player.play(1); await flush();
    const start = context.currentTime;
    net.state['g.mp3'].c.error(new Error('yhteys katkesi'));
    for (let t = 0.5; t < 30 && player.state !== 'virhe'; t += 0.5) { await advance(start + t); await macro(); await flush(); }
    expect(player.state).toBe('virhe');
    // Seuraavaa palaa tarvitaan LOOKAHEAD_SECONDS ennen ladatun äänen loppua: kohta on siinä, ei soiton alussa.
    expect(at).toBeGreaterThan(1 + SEGMENT_SECONDS - 1 - LOOKAHEAD_SECONDS - 0.6);
    expect(player.position()).toBe(at);
  });

  it('downloadStatus (vain luku): todelliset tavut ja koko latauksen aikana, valmis lopussa, nollautuu vapautuksessa', async () => {
    const { player, net, clock, flush } = await startPartial();
    const partial = player.downloadStatus;
    expect(partial.total).toBe(3 * mp3.length);
    expect(partial.received).toBe(Object.values(net.state).reduce((sum, e) => sum + e.sent, 0));
    expect(partial.complete).toBe(false);
    for (let i = 0; i < 400 && !player.downloadStatus.complete; i++) { net.push(262144); clock.t += 100; await macro(); await flush(); }
    expect(player.downloadStatus).toEqual({ received: 3 * mp3.length, total: 3 * mp3.length, complete: true });
    player.release();
    expect(player.downloadStatus).toEqual({ received: 0, total: null, complete: false });
  });

  it('downloadStatus ilman virtaa (ei Content-Lengthiä): valmis koko latauksen jälkeen', async () => {
    const clock = { t: 0 }, net = streamingFiles(files, { contentLength: false });
    const { player, flush } = setup(8842, { fetch: net.fetch, progressive: true, clock });
    const loading = player.load(progressiveUrls);
    expect(player.downloadStatus).toEqual({ received: 0, total: null, complete: false });
    for (let i = 0; i < 400 && player.state !== 'valmis'; i++) { net.push(262144); clock.t += 100; await macro(); await flush(); }
    await loading;
    expect(player.downloadStatus).toEqual({ received: 3 * mp3.length, total: 3 * mp3.length, complete: true });
  });

  it('ilman Content-Lengthiä ladataan koko tiedosto ensin kuten hyväksytyssä D2:ssa', async () => {
    const clock = { t: 0 }, net = streamingFiles(files, { contentLength: false });
    const { player, flush } = setup(8842, { fetch: net.fetch, progressive: true, clock });
    const loading = player.load(progressiveUrls);
    for (let i = 0; i < 400 && player.state !== 'valmis'; i++) { net.push(262144); clock.t += 100; await macro(); await flush(); }
    await expect(loading).resolves.toBe('valmis');
    expect(player.events.filter(e => e.kind === 'ladattu').every(e => e.virta === false)).toBe(true);
    expect(Object.values(net.state).every(e => e.sent === mp3.length)).toBe(true);
  });

  it('kun kaikki tavut ovat heti saatavilla (välimuisti), ajastus ja sisältö ovat samat kuin ilman virtaa', async () => {
    const run = async (progressive: boolean) => {
      const clock = { t: 0 }, net = streamingFiles(files);
      const fake = setup(8842, { fetch: progressive ? net.fetch : undefined, progressive, clock });
      const loading = fake.player.load(progressiveUrls);
      for (let i = 0; i < 20; i++) { net.push(mp3.length); clock.t += 100; await macro(); await fake.flush(); }
      await loading;
      fake.player.play(12.5); await fake.flush();
      return fake.sources.map(s => [s.started, s.buffer!.data[0][1000], s.buffer!.data[1][1000]]);
    };
    expect(await run(true)).toEqual(await run(false));
  });
});

describe('#225 / L5.2: kelaus tai jatko juuri ennen palan loppua (V1/V2)', () => {
  type Internals = { slots: { users: number; filling: boolean; ready: boolean; start: number }[] };
  const slots = (player: ChunkSongPlayer) => (player as unknown as Internals).slots;
  const settle = async (fake: { decodes: { resolve: () => void }[] }, flush: () => Promise<void>) => {
    for (let i = 0; i < 20 && fake.decodes.length; i++) { fake.decodes.splice(0).forEach(d => d.resolve()); await flush(); }
  };
  const frames = (list: FakeSource[]) => list.map(s => Math.round(s.started![0] * RATE));
  const kinds = (player: ChunkSongPlayer) => player.events.map(e => e.kind);

  it('kelaus 0,05 s ennen palan loppua: seuraava pala puretaan ennen aloitusta, ja molemmat ajastetaan saumattomasti', async () => {
    const fake = setup(), { player, sources, flush, manual, decodes, context } = fake;
    await player.load(urls);
    manual();
    player.play(0); await flush();
    expect(decodes).toHaveLength(0);
    player.seek(9.95); await flush();
    // Altaan pala 0–10 s kattaa kohdan, mutta osuus soisi vain 50 ms: mitään ei ajasteta ennen seuraavan palan purkua.
    expect(decodes).toHaveLength(3);
    expect(sources).toHaveLength(3);
    context.currentTime = 10.2;
    await settle(fake, flush);
    const [first, next] = [sources.slice(3, 6), sources.slice(6, 9)];
    expect(sources).toHaveLength(9);
    const start = Math.ceil((10.2 + START_LEAD_SECONDS) * RATE);
    expect(frames(first)).toEqual([start, start, start]);
    expect(first.every(s => Math.abs(s.started![1] - 9.95) < 1e-9 && s.stopAt === (start + 2400) / RATE)).toBe(true);
    expect(frames(next)).toEqual([start + 2400, start + 2400, start + 2400]);
    expect(next.every(s => s.started![1] === 0)).toBe(true);
    expect(next[0].buffer!.data[0][0]).toBe(SEG + delay);
    expect(first[0].buffer!.data[0][Math.round(9.95 * RATE)]).toBe(Math.round(9.95 * RATE) + delay);
    expect(kinds(player)).toContain('esivalmistelu');
    expect(kinds(player)).not.toContain('alivuoto');
    expect(player.position()).toBeCloseTo(9.95, 9);
  });

  it('seuraava pala jo valmiina tai osuus vähintään PREPARE_SECONDS: aloitus heti ilman purkua', async () => {
    const fake = setup(), { player, sources, flush, manual, decodes } = fake;
    await player.load(urls);
    manual();
    player.play(10 - PREPARE_SECONDS); await flush();
    // Osuus soi täsmälleen PREPARE_SECONDS: aloitus heti, seuraava pala puretaan rinnakkain kuten ennen.
    expect(sources).toHaveLength(3);
    expect(decodes).toHaveLength(3);
    await settle(fake, flush);
    expect(sources).toHaveLength(6);
    player.seek(9.97); await flush();
    expect(decodes).toHaveLength(0);
    expect(sources).toHaveLength(12);
    expect(kinds(player)).not.toContain('esivalmistelu');
  });

  it('kappaleen lopussa loopin alku puretaan ennen aloitusta, ja loopin sauma jatkuu samasta kehyksestä', async () => {
    const fake = setup(), { player, sources, flush, manual, decodes, layout } = fake;
    await player.load(urls);
    manual();
    // #225 / L5.6: käyttäjän toimintojen välissä kello etenee, joten pysäytettyjen palojen paikat vapautuvat.
    for (const at of [60, 100, 150, 190]) { player.play(at); await flush(); await settle(fake, flush); await fake.settleStops(); }
    expect(slots(player).some(s => s.ready && s.start === 0)).toBe(false);
    const d = player.duration, before = sources.length;
    player.setLoop(true);
    player.play(d - 0.05); await flush();
    expect(decodes).toHaveLength(3);
    await settle(fake, flush);
    const wrap = sources.slice(before);
    const from = Math.round((d - 0.05) * RATE), end = frames(wrap.slice(0, 3))[0] + layout.length - from;
    expect(frames(wrap.slice(3, 6))).toEqual([end, end, end]);
    expect(wrap.slice(3, 6).every(s => s.started![1] === 0 && s.buffer!.data[0][0] === delay)).toBe(true);
    expect(kinds(player)).toContain('esivalmistelu');
    expect(kinds(player)).not.toContain('alivuoto');
    expect(slots(player).length).toBeLessThanOrEqual(POOL_SLOTS);
  });

  it('kappaleen lopussa ilman looppia ei odoteta loopin alkua: lopun osuus soi heti purkunsa jälkeen', async () => {
    const fake = setup(), { player, sources, flush, manual, decodes } = fake;
    await player.load(urls);
    manual();
    // #225 / L5.6: käyttäjän toimintojen välissä kello etenee, joten pysäytettyjen palojen paikat vapautuvat.
    for (const at of [60, 100, 150, 190]) { player.play(at); await flush(); await settle(fake, flush); await fake.settleStops(); }
    const d = player.duration, before = sources.length;
    player.play(d - 0.05); await flush();
    expect(decodes).toHaveLength(3);
    decodes.splice(0).forEach(r => r.resolve()); await flush();
    expect(sources.length).toBe(before + 3);
    expect(kinds(player)).not.toContain('esivalmistelu');
  });

  it('kontekstin kello jäi purun aikana jälkeen (Firefox): tuore aloitus siirtyy viiveen verran, muuten ei', async () => {
    for (const advances of [false, true]) {
      const clock = { t: 0 };
      const fake = setup(8842, { clock }), { player, sources, flush, manual, decodes, context } = fake;
      await player.load(urls);
      manual();
      player.play(0); await flush();
      player.seek(9.95); await flush();
      expect(decodes).toHaveLength(3);
      // Purku kesti 60 ms seinäkellolla. Firefoxissa pääsäikeen kello voi jäädä paikalleen; muissa se etenee.
      clock.t += 60;
      if (advances) context.currentTime += 0.06;
      await settle(fake, flush);
      const first = sources.slice(3, 6), lag = advances ? 0 : 0.06;
      const start = Math.ceil((context.currentTime + START_LEAD_SECONDS + lag) * RATE);
      expect(frames(first)).toEqual([start, start, start]);
      expect(frames(sources.slice(6, 9))).toEqual([start + 2400, start + 2400, start + 2400]);
      expect(player.events.filter(e => e.kind === 'soitto').at(-1)!.kellonViive).toBe(advances ? 0 : 60);
    }
  });

  it('tuore aloitus odottaa kontekstin kellon päivitystä ja ajastaa päivitetystä kellosta päivitysvälin verran pidemmälle (Firefoxin kierros)', async () => {
    let yields = 0;
    const holder: { context?: { currentTime: number } } = {};
    // Ensimmäinen tehtävänvaihto: kello ei vielä päivity. Toinen: kello hyppää kokonaisen kierroksen (2688 kehystä).
    const yieldTask = async () => { yields++; if (yields === 2) holder.context!.currentTime += 2688 / RATE; };
    const fake = setup(8842, { freshClock: true, yieldTask }), { player, sources, flush, context } = fake;
    holder.context = context;
    await player.load(urls);
    player.play(2); await flush();
    expect(yields).toBe(2);
    // Ajastus päivitetystä kellosta, ennakkoon lisätään havaittu päivitysväli (graafi voi olla välin edellä).
    const expected = Math.ceil((10 + 2688 / RATE + START_LEAD_SECONDS + 2688 / RATE) * RATE);
    expect(frames(sources.slice(0, 3))).toEqual([expected, expected, expected]);
    // Jatkopala ei ole tuore aloitus: ei odotusta.
    const before = yields;
    context.currentTime += 5;
    await fake.advance(context.currentTime); await flush();
    expect(sources.length).toBe(6);
    expect(yields).toBe(before);
  });

  it('uusi kelaus esivalmistelun aikana: vanha istunto ei ajastu, ja paikat vapautuvat', async () => {
    const fake = setup(), { player, sources, flush, manual, decodes } = fake;
    await player.load(urls);
    manual();
    player.play(0); await flush();
    player.seek(9.95); await flush();
    expect(decodes).toHaveLength(3);
    expect(slots(player).some(s => s.users > 0)).toBe(true);
    player.seek(50); await flush();
    await settle(fake, flush);
    const scheduled = sources.slice(3).filter(s => s.started);
    expect(scheduled.length).toBe(3);
    expect(scheduled[0].buffer!.data[0][0]).toBe(50 * RATE + delay);
    player.pause();
    // #225 / L5.6: pysäytetty pala pitää paikkaansa, kunnes pysäytys on renderöity (kello etenee yli vahvistusrajan).
    expect(slots(player).some(s => s.users > 0)).toBe(true);
    await fake.settleStops();
    expect(slots(player).every(s => s.users === 0 && !s.filling)).toBe(true);
  });

  it('esivalmistelun purkuvirhe pysäyttää toiston hallitusti ja säilyttää kelauskohdan', async () => {
    const fake = setup(), { player, flush, manual, failNext } = fake;
    await player.load(urls);
    manual();
    player.play(0); await flush();
    failNext();
    player.seek(9.95); await flush(); await settle(fake, flush);
    expect(player.state).toBe('virhe');
    expect(player.playing).toBe(false);
    expect(player.position()).toBeCloseTo(9.95, 9);
    // #225 / L5.6: pysäytetty pala pitää paikkaansa, kunnes pysäytys on renderöity (kello etenee yli vahvistusrajan).
    expect(slots(player).some(s => s.users > 0)).toBe(true);
    await fake.settleStops();
    expect(slots(player).every(s => s.users === 0 && !s.filling)).toBe(true);
  });
});

describe('#225 / L5.3: R1-A – myöhästymisraja kontekstin kellon havaitun käyttäytymisen mukaan', () => {
  const frames = (list: FakeSource[]) => list.map(s => Math.round(s.started![0] * RATE));
  const underruns = (player: ChunkSongPlayer) => player.events.filter(e => e.kind === 'alivuoto');
  /**
   * Tilannekuvakello (Firefoxin kaltainen): kello muuttuu vain tehtävänvaihdossa (yieldTask), step kehystä kerrallaan.
   * Seinäkello etenee 1 ms jokaisella tehtävänvaihdolla. Jatkopalan purku jää odottamaan (manual).
   */
  async function nearSeam(kind: ClockKind | null, step: number) {
    const clock = { t: 0 }, frozen = { value: false };
    const holder: { context?: { currentTime: number } } = {};
    let yields = 0;
    const yieldTask = async () => { yields++; clock.t += 1; if (!frozen.value) holder.context!.currentTime += step / RATE; };
    const fake = setup(8842, { freshClock: true, yieldTask, clock, clockKind: kind });
    holder.context = fake.context;
    await fake.player.load(urls);
    fake.manual();
    fake.player.play(5); await fake.flush();
    // Ensimmäinen pala (5–10 s) ajastettiin tuoreena aloituksena; seuraavan palan purku odottaa.
    expect(fake.sources).toHaveLength(3);
    expect(fake.decodes).toHaveLength(3);
    const seam = frames(fake.sources)[0] + 5 * RATE;
    /**
     * Purku valmistuu, kun ennakko päätöshetkellä on lead kehystä. Tilannekuvakello odottaa päivityksen (step kehystä),
     * suora ei odota.
     */
    const finish = async (lead: number, waits = kind === 'suora' || frozen.value ? 0 : 1) => {
      fake.context.currentTime = (seam - lead - waits * step) / RATE;
      fake.decodes.splice(0).forEach(d => d.resolve());
      // Pysähtynyt kello: tuoreen kellon odotus kestää 100 tehtävänvaihtoa.
      for (let i = 0; i < 10; i++) await fake.flush();
    };
    return { ...fake, clock, frozen, seam, finish, yields: () => yields };
  }

  it('tilannekuvakello: jatkopala alle rajan (3 × päivitysväli + vanheneminen) on ilmoitettu alivuoto, rajan yli saumaton', async () => {
    // Raja Firefoxin päivitysvälillä 896: 256 + 3 × 896 + 1 ms:n vanheneminen (48 kehystä) = 2992.
    for (const [lead, late] of [[2900, true], [3100, false], [1500, true], [300, true]] as const) {
      const f = await nearSeam('tilannekuva', 896);
      const before = f.yields();
      await f.finish(lead);
      // Päätös tehtiin tuoreella kellolla: odotettiin yksi päivitys.
      expect(f.yields()).toBe(before + 1);
      const next = frames(f.sources.slice(3, 6));
      if (late) {
        const [event] = underruns(f.player);
        expect(event).toMatchObject({ raja: 2992, ennakko: lead, kello: 'tilannekuva' });
        // Tuore aloitus vähintään START_LEAD + päivitysväli (L5.2) ja vähintään raja.
        expect(next[0]).toBe(Math.ceil((f.context.currentTime + START_LEAD_SECONDS + 896 / RATE) * RATE));
        expect(next[0] - f.seam).toBeGreaterThan(0);
      } else {
        expect(underruns(f.player)).toHaveLength(0);
        expect(next).toEqual([f.seam, f.seam, f.seam]);
      }
    }
  });

  it('suora kello: jatkopala rajan (purske + 2 × 128) yli on saumaton eikä odota kelloa – ei tarpeettomia alivuotoja', async () => {
    // Yhden renderöintijakson purske: raja 384 (tilannekuvakellolla sama ennakko 2900 olisi alivuoto).
    for (const lead of [400, 1500, 2900]) {
      const f = await nearSeam('suora', 128);
      const before = f.yields();
      await f.finish(lead);
      expect(f.yields()).toBe(before);
      expect(underruns(f.player)).toHaveLength(0);
      expect(frames(f.sources.slice(3, 6))).toEqual([f.seam, f.seam, f.seam]);
    }
    // Suoran kellon myöhästynyt pala (ennakko < raja): tuore kello ja tuore aloitus kuten L5.2:ssa.
    const f = await nearSeam('suora', 128);
    const before = f.yields();
    await f.finish(300, 0);
    expect(f.yields()).toBe(before + 1);
    expect(underruns(f.player)[0]).toMatchObject({ raja: 384, ennakko: 300 - 128, kello: 'suora' });
  });

  it('raja seuraa havaittua päivitysväliä (mukautuva): pieni väli → pieni raja, suuri väli → suuri raja', async () => {
    const small = await nearSeam('tilannekuva', 128);
    await small.finish(900);
    // 256 + 3 × 128 + 48 = 688 < 900: saumaton.
    expect(underruns(small.player)).toHaveLength(0);
    const large = await nearSeam('tilannekuva', 2688);
    await large.finish(7000);
    // 256 + 3 × 2688 + 48 = 8368 > 7000: alivuoto, ja tuore aloitus vähintään rajan päähän.
    expect(underruns(large.player)[0]).toMatchObject({ raja: 8368 });
    const next = frames(large.sources.slice(3, 6))[0];
    expect(next - Math.ceil(large.context.currentTime * RATE)).toBeGreaterThanOrEqual(8368);
  });

  it('kello ei päivity odotuksen aikana (pysähdyksissä tai keskeytetty): oletusväli ja odotuksen kesto rajaan', async () => {
    const f = await nearSeam('tilannekuva', 896);
    f.frozen.value = true;
    await f.finish(6000);
    // 100 tehtävänvaihtoa à 1 ms: vanheneminen 100 ms (4800) + 3 × 25 ms (3600) + 256 = 8656.
    expect(underruns(f.player)[0]).toMatchObject({ raja: 8656, ennakko: 6000 });
  });

  it('vanhentunut havainto ei kelpaa: kello muuttui tai havainnosta on yli 5 ms → odotetaan tuore kello', async () => {
    const f = await nearSeam('tilannekuva', 896);
    // Tuore havainto ensimmäisestä aloituksesta on vanha (seinäkello eteni 10 ms), vaikka kello on ennallaan.
    f.clock.t += 10;
    const before = f.yields();
    await f.finish(3100);
    expect(f.yields()).toBe(before + 1);
    expect(underruns(f.player)).toHaveLength(0);
  });

  it('havainnon vanheneminen kasvattaa rajaa: pitkä väli edellisestä luvusta (pääsäikeen kuorma) → alivuoto', async () => {
    const clock = { t: 0 };
    const holder: { context?: { currentTime: number } } = {};
    let slow = false;
    // Kuormitettu pääsäie: tehtävänvaihto kestää 40 ms.
    const yieldTask = async () => { clock.t += slow ? 40 : 1; holder.context!.currentTime += 896 / RATE; };
    const fake = setup(8842, { freshClock: true, yieldTask, clock, clockKind: 'tilannekuva' });
    holder.context = fake.context;
    await fake.player.load(urls);
    fake.manual();
    fake.player.play(5); await fake.flush();
    const seam = frames(fake.sources)[0] + 5 * RATE;
    slow = true;
    fake.context.currentTime = (seam - 3100 - 896) / RATE;
    fake.decodes.splice(0).forEach(d => d.resolve()); await fake.flush();
    // Sama ennakko 3100 oli saumaton 1 ms:n välillä; 40 ms:n vanheneminen (1920) nostaa rajan 4864:ään.
    expect(underruns(fake.player)[0]).toMatchObject({ raja: 256 + 2688 + 1920, ennakko: 3100 });
  });

  it('esivalmisteltu pari samassa tehtävässä käyttää tuoretta havaintoa ilman uutta odotusta', async () => {
    const clock = { t: 0 };
    const holder: { context?: { currentTime: number } } = {};
    let yields = 0;
    const yieldTask = async () => { yields++; clock.t += 1; holder.context!.currentTime += 896 / RATE; };
    const fake = setup(8842, { freshClock: true, yieldTask, clock, clockKind: 'tilannekuva' });
    holder.context = fake.context;
    const { player, sources, flush, manual, decodes } = fake;
    await player.load(urls);
    manual();
    player.play(0); await flush();
    const before = yields;
    player.seek(9.99); await flush();
    for (let i = 0; i < 5 && decodes.length; i++) { decodes.splice(0).forEach(d => d.resolve()); await flush(); }
    const pair = sources.filter(s => s.started).slice(-6);
    const [a, b] = [frames(pair.slice(0, 3))[0], frames(pair.slice(3, 6))[0]];
    // Toinen pala jatkaa saumattomasti ensimmäisen perään (ennakko ≥ tuoreen aloituksen ennakko > raja).
    expect(b - a).toBe(Math.round(0.01 * RATE));
    expect(underruns(player)).toHaveLength(0);
    // Vain tuoreen aloituksen odotus; jatkopala käytti samaa havaintoa.
    expect(yields).toBe(before + 1);
  });

  /** Suora kello, jatkopala ennakolla lead: ensimmäisen raidan start() siirtää kelloa jump kehystä (äänisäikeen jakso). */
  async function raceAt(lead: number, jump: number) {
    const f = await nearSeam('suora', 128);
    const original = f.context.createBufferSource.bind(f.context);
    let raced = false;
    f.context.createBufferSource = () => {
      const source = original() as unknown as FakeSource;
      const start = source.start.bind(source);
      source.start = (when: number, offset?: number) => {
        start(when, offset);
        if (!raced) { raced = true; f.context.currentTime += jump / RATE; }
      };
      return source as unknown as AudioBufferSourceNode;
    };
    await f.finish(lead);
    return { ...f, attempt: f.sources.slice(3, 6), next: f.sources.slice(6, 9) };
  }

  it('suora kello etenee kesken start()-kutsujen: muut raidat jätetään käynnistämättä, pala alkaa tuoreena eikä mitään toistu', async () => {
    // Ennakko 400, kello etenee 200 kehystä ensimmäisen raidan jälkeen: toisen raidan ennakko 200 < raja 384.
    const f = await raceAt(400, 200);
    expect(f.attempt[0].started).not.toBeNull();
    expect(f.attempt.slice(1).every(s => s.started === null)).toBe(true);
    // Käynnistetty raita pysäytetään, kun palan alku on vielä yli renderöintijakson päässä: se ei ole soinut.
    // #225 / L5.6: käynnistetty raita jää pysäytettynä kytketyksi odottamaan omaa ended-tapahtumaansa (WebKit ei päätä
    // irrotettua lähdettä); käynnistämättömät irrotetaan heti. Renderöinnin jälkeen kaikki ovat irti.
    expect(f.attempt[0].stopped && f.attempt[0].connected !== null && f.attempt[0].onended !== null).toBe(true);
    expect(f.attempt.slice(1).every(s => !s.stopped && !s.connected && s.onended === null)).toBe(true);
    f.renderStops();
    expect(f.attempt.every(s => !s.connected && s.onended === null)).toBe(true);
    expect(underruns(f.player)[0]).toMatchObject({ kilpailu: true, raita: 1, ohitettu: 0, raja: 384, kello: 'suora', purske: 128 });
    // Kello eteni ajastuksen aikana 200 kehystä > purske 128: arvio nousee (jakson tarkkuudella) seuraavia päätöksiä varten.
    expect(f.player.clockBurst).toBe(256);
    expect(f.player.events.find(e => e.kind === 'purske')).toMatchObject({ purske: 256 });
    // Uusi aloitus kaikille raidoille samaan kehykseen ja samasta kohdasta (palan alku), aikajana oikein.
    const frames0 = frames(f.next);
    expect(new Set(frames0).size).toBe(1);
    expect(frames0[0]).toBe(Math.ceil((f.context.currentTime + START_LEAD_SECONDS) * RATE));
    expect(f.next.every(s => s.started![1] === 0)).toBe(true);
    expect(f.player.position(frames0[0] / RATE)).toBeCloseTo(10, 9);
  });

  it('suora kello ohittaa palan alun kesken start()-kutsujen: uusi aloitus ohittaa jo mahdollisesti soineen osuuden', async () => {
    // Ennakko 400, kello etenee 600 kehystä: ensimmäinen raita on voinut soida enintään nykyisen jakson loppuun.
    const f = await raceAt(400, 600);
    const [event] = underruns(f.player);
    // Kello 200 kehystä palan alun yli + renderöintijakso 128 = 328 näytettä ohitetaan (48 kHz: ruudukko 1).
    expect(event).toMatchObject({ kilpailu: true, raita: 1, ohitettu: 328 });
    expect(f.next.every(s => Math.abs(s.started![1] - 328 / RATE) < 1e-9)).toBe(true);
    const frames0 = frames(f.next);
    expect(new Set(frames0).size).toBe(1);
    expect(f.player.position(frames0[0] / RATE)).toBeCloseTo(10 + 328 / RATE, 9);
    // Seuraava pala jatkaa tästä palasta saumattomasti (palan loppu ennallaan).
    expect(f.next.every(s => Math.abs(s.stopAt! - (frames0[0] + 480000 - 328) / RATE) < 1e-9)).toBe(true);
  });

  it('kappaleen lopun lyhyen palan perä nollataan allaspaikassa (uudelleennäytteistin ei lue edellisen käytön dataa)', async () => {
    type Internals = { slots: { buffers: Record<string, FakeBuffer>; start: number; length: number }[] };
    const fake = setup(), { player, flush } = fake;
    await player.load(urls);
    // Allas täyteen kaukaisilla kohdilla: kappaleen lopun pala puretaan käytettyyn paikkaan.
    // #225 / L5.6: käyttäjän toimintojen välissä kello etenee, joten pysäytettyjen palojen paikat vapautuvat.
    for (const at of [60, 100, 150, 190]) { player.play(at); await flush(); await fake.settleStops(); }
    for (const slot of (player as unknown as Internals).slots) for (const b of Object.values(slot.buffers)) b.data.forEach(c => c.fill(0.25));
    player.play(player.duration - 0.05); await flush();
    const slot = (player as unknown as Internals).slots.find(s => s.length < SEG)!;
    for (const buffer of Object.values(slot.buffers)) {
      for (const channel of buffer.data) {
        expect(channel.subarray(slot.length, slot.length + 2048).every(v => v === 0)).toBe(true);
        expect(channel[slot.length + 2048]).toBe(0.25);
      }
    }
  });

  it('alivuoto ilmoitetaan käyttöliittymälle syyn kanssa (verkko-odotus vai purku) ja kirjataan diagnostiikkaan', async () => {
    const f = await nearSeam('suora', 128);
    const calls: { myohassa: number; verkko: boolean; kilpailu: boolean }[] = [];
    f.player.onUnderrun = info => calls.push(info);
    // Purku valmistui 100 ms sauman jälkeen; tuoreen kellon odotus lisää yhden päivityksen (128 kehystä ≈ 3 ms).
    await f.finish(-4800);
    expect(calls).toEqual([{ myohassa: 103, verkko: false, kilpailu: false }]);
    expect(underruns(f.player)[0]).toMatchObject({ myohassa: 103, verkko: false });
  });

  /**
   * Kellon lajin koe ensimmäisessä tuoreessa aloituksessa. Väärennetty kello: tehtävänvaihto (yieldTask) siirtää
   * seinäkelloa 1 ms ja kello etenee tehtävien välissä; synkroninen luku siirtää seinäkelloa 0,01 ms. live = kello
   * etenee myös luettaessa (äänisäikeen purskeet seinäkellon mukaan: quanta jaksoa 0,02 ms:n välein 10,7 ms:n jaksolla).
   */
  async function probed(mode: 'suora' | 'tilannekuva' | 'pysahtynyt', quanta = 1, state = 'running') {
    let wall = 0, value = 10, t0 = 0;
    const clock = { get t() { wall += 0.01; return wall; } };
    const live = () => { const t = wall - t0, k = Math.floor(t / 10.7), j = Math.min(quanta, Math.floor((t - k * 10.7) / 0.02) + 1); return (k * quanta + j) * 128 / RATE; };
    const yieldTask = async () => { wall += 1; if (mode === 'tilannekuva') value += 896 / RATE; };
    const fake = setup(8842, { freshClock: true, yieldTask, clock, clockKind: null, clockProbe: true });
    await fake.player.load(urls);
    (fake.context as { state?: string }).state = state;
    t0 = wall;
    Object.defineProperty(fake.context, 'currentTime', { configurable: true, set: v => { value = v; },
      get: () => value + (mode === 'suora' ? live() : 0) });
    fake.player.play(2); await fake.flush();
    return fake;
  }

  it('kellon lajin koe ennen ensimmäistä ajastusta: muutos saman tehtävän aikana → suora, vain välissä → tilannekuva', async () => {
    const live = await probed('suora');
    expect(live.player.clockKind).toBe('suora');
    expect(live.player.clockBurst).toBe(128);
    expect(live.player.events.map(e => e.kind).indexOf('kello')).toBeLessThan(live.player.events.map(e => e.kind).indexOf('soitto'));
    const snap = await probed('tilannekuva');
    expect(snap.player.clockKind).toBe('tilannekuva');
    expect(snap.player.events.find(e => e.kind === 'kello')).toMatchObject({ laji: 'tilannekuva' });
    // Koe vanhensi tilannekuvan: aloitus ajastetaan uudesta päivityksestä (kaksi odotusta, kello +2 × 896).
    expect(snap.sources.length).toBe(3);
  });

  it('kello ei etene (pysähtynyt) tai konteksti keskeytetty: lajia ei päätellä, koe toistetaan seuraavassa aloituksessa', async () => {
    const stopped = await probed('pysahtynyt');
    for (let i = 0; i < 10; i++) await stopped.flush();
    expect(stopped.player.clockKind).toBeNull();
    const suspended = await probed('tilannekuva', 1, 'suspended');
    expect(suspended.player.clockKind).toBeNull();
    expect(suspended.player.events.filter(e => e.kind === 'kello')).toHaveLength(0);
    (suspended.context as { state?: string }).state = 'running';
    suspended.player.pause();
    suspended.player.play(3); await suspended.flush();
    expect(suspended.player.clockKind).toBe('tilannekuva');
  });

  it('suoran kellon purske mitataan kokeessa: raja on purske + kaksi renderöintijaksoa', async () => {
    // Linux-Chromium: 4 × 128 kehystä 0,02 ms:n välein 10,7 ms:n jaksolla.
    const f = await probed('suora', 4);
    expect(f.player.clockKind).toBe('suora');
    expect(f.player.clockBurst).toBe(512);
    expect(f.player.events.find(e => e.kind === 'kello')).toMatchObject({ laji: 'suora', purske: 512 });
    expect((f.player as unknown as { lateLimit(): number }).lateLimit()).toBe(768);
  });

  it('tuntematon laji (ei koetta, ei historiaa) käsitellään varovasti kuten tilannekuva', async () => {
    const f = await nearSeam(null, 896);
    await f.finish(2900);
    expect(underruns(f.player)[0]).toMatchObject({ raja: 2992, kello: 'tuntematon' });
  });
});

/** Kello eteenpäin ilman ajastimen kierrosta (kohdan laskenta). */
function fakeAdvanceNoTick(player: ChunkSongPlayer, to: number) {
  (player as unknown as { context: { currentTime: number } }).context.currentTime = to;
}

describe('#225 / L5.6: lähteiden elinkaari (pysäytys ennen irrotusta, WebKit 26.0)', () => {
  type Internals = { slots: { users: number; filling: boolean; ready: boolean; start: number }[] };
  const slots = (player: ChunkSongPlayer) => (player as unknown as Internals).slots;
  const kinds = (player: ChunkSongPlayer) => player.events.map(e => e.kind);
  /** Soittaa kohdasta 0 kaksi palaa ajastettuna (nykyinen ja seuraava). */
  async function playing(options: SetupOptions = {}) {
    const fake = setup(8842, options);
    await fake.player.load(urls);
    fake.player.play(0); await fake.flush();
    await fake.advance(fake.context.currentTime + 5); // ennakko < LOOKAHEAD: seuraava pala ajastetaan
    expect(fake.sources.filter(s => s.started)).toHaveLength(6);
    return fake;
  }

  it('tauko: lähteet pysäytetään mutta jäävät kytketyiksi, kunnes niiden oma ended tulee; sitten irrotus', async () => {
    const f = await playing();
    f.player.pause();
    expect(f.sources.every(s => s.stopped)).toBe(true);
    expect(f.sources.every(s => s.connected !== null && s.onended !== null)).toBe(true);
    expect(f.player.lifecycle).toMatchObject({ retiring: 2, liveSources: 6, leases: 2 });
    f.sources[4].onended!();
    expect(f.sources[4].connected).toBeNull();
    expect(f.sources.filter(s => s.connected !== null)).toHaveLength(5);
    f.renderStops();
    expect(f.sources.every(s => s.connected === null && s.onended === null)).toBe(true);
    expect(f.player.lifecycle).toMatchObject({ retiring: 0, liveSources: 0, leases: 0, missingEnded: 0 });
    expect(slots(f.player).every(s => s.users === 0)).toBe(true);
  });

  it('siivous ei riipu soittoistunnon pumpusta: tauon jälkeen elinkaaren ajastin vapauttaa paikan renderöinnin edetessä', async () => {
    const f = await playing();
    f.player.pause();
    expect(f.timers.size).toBe(1); // pumppu pysäytetty, elinkaaren ajastin käynnissä
    // Ended ei vielä tule (esim. Firefoxin tapahtumaviive), mutta kello etenee yli vahvistusrajan: paikka vapautuu.
    f.context.currentTime += 0.011;
    for (const tick of [...f.timers.values()]) tick();
    expect(slots(f.player).every(s => s.users === 0)).toBe(true);
    expect(f.sources.every(s => s.connected !== null)).toBe(true);
    f.renderStops();
    expect(f.timers.size).toBe(0); // seurattavaa ei ole: ajastin pysähtyy
  });

  it('keskeytetty konteksti: varaus vapautuu heti, lähteet odottavat kytkettyinä jatkoon eikä puutetta kirjata', async () => {
    const f = await playing({ stateEvents: true });
    f.setState('suspended');
    f.player.pause();
    // Keskeytettynä renderöinti ei lue puskuria, ja pysäytys käsitellään ennen seuraavaa jaksoa.
    expect(slots(f.player).every(s => s.users === 0)).toBe(true);
    expect(f.timers.size).toBe(0); // kello ei etene: ei turhaa ajastinta
    f.listeners.forEach(callback => callback());
    expect(f.player.lifecycle).toMatchObject({ liveSources: 6, missingEnded: 0 });
    expect(f.sources.every(s => s.connected !== null)).toBe(true);
    f.setState('running');
    f.renderStops();
    expect(f.sources.every(s => s.connected === null)).toBe(true);
    expect(f.player.lifecycle).toMatchObject({ retiring: 0, missingEnded: 0 });
  });

  it('puuttuva ended käsitellään hallitusti: irrotus kontekstin kellon armonajan jälkeen ja kirjaus', async () => {
    const f = await playing();
    f.player.pause();
    const t = f.context.currentTime;
    // Ended ei tule (renderöintiä ei simuloida); kello etenee ajastimien kautta.
    const tick = (at: number) => { f.context.currentTime = at; for (const callback of [...f.timers.values()]) callback(); };
    tick(t + 0.4);
    expect(f.player.lifecycle).toMatchObject({ liveSources: 6, leases: 0 });
    tick(t + 10); // seuraavan palan ajastettu alku (~t + 5) + 0,5 s ylitetty
    expect(f.player.lifecycle).toMatchObject({ retiring: 0, liveSources: 0, missingEnded: 6 });
    expect(f.sources.every(s => s.connected === null && s.onended === null)).toBe(true);
    expect(kinds(f.player)).toContain('ended-puuttuu');
  });

  it('soivan palan raidan 0 ended puuttuu: pala päätetään pumpussa, toisto jatkuu', async () => {
    const f = await playing();
    const first = f.sources[0];
    // Ensimmäinen pala on soinut loppuun, mutta mikään ended ei tule.
    f.context.currentTime = first.stopAt! + 0.6;
    for (const tick of [...f.timers.values()]) tick();
    await f.flush();
    expect(kinds(f.player)).toContain('ended-puuttuu');
    expect(f.player.playing).toBe(true);
    expect(f.player.position()).toBeGreaterThan(SEGMENT_SECONDS);
    // Pala päätettiin: sen paikka vapautuu, ja seuraava pala ajastuu, kun ennakko jää alle LOOKAHEAD_SECONDS.
    await f.advance(first.stopAt! + SEGMENT_SECONDS - LOOKAHEAD_SECONDS + 1);
    expect(f.sources.filter(s => s.started).length).toBe(9);
    expect(kinds(f.player)).not.toContain('allas-taynna');
  });

  it('vanhat lähteet eivät kuulu uuteen istuntoon: edellisen istunnon ended ei päätä eikä pumppaa uutta', async () => {
    const f = await playing();
    let ended = 0;
    f.player.onEnded = () => { ended++; };
    const old = f.sources.slice(0, 6);
    f.player.play(100); await f.flush();
    const fresh = f.sources.slice(6);
    expect(fresh).toHaveLength(3);
    const before = f.sources.length;
    for (const s of old) s.onended!();
    await f.flush();
    expect(ended).toBe(0);
    expect(f.player.playing).toBe(true);
    expect(f.sources.length).toBe(before);
    expect(fresh.every(s => s.connected !== null && !s.stopped)).toBe(true);
    expect(f.player.position()).toBeCloseTo(100, 6);
  });

  it('dispose: raitojen solmut irrotetaan vasta, kun pysäytetyt lähteet ovat päättyneet; suljettu konteksti tyhjentää heti', async () => {
    for (const closed of [false, true]) {
      const f = await playing({ stateEvents: true });
      const graph = [...Object.values(f.player.inputs)] as unknown as { disconnect: () => void }[];
      let disconnects = 0;
      for (const node of graph) { const original = node.disconnect.bind(node); node.disconnect = () => { disconnects++; original(); }; }
      f.player.dispose();
      expect(disconnects).toBe(0);
      expect(f.sources.every(s => s.connected !== null)).toBe(true);
      if (closed) f.setState('closed');
      else f.renderStops();
      expect(disconnects).toBe(3);
      expect(f.player.lifecycle).toMatchObject({ retiring: 0, liveSources: 0 });
      expect(f.listeners.size).toBe(0);
    }
  });

  it('osittainen alustus: start() heittää kesken, käynnistetyt pysäytetään ja odottavat ended-tapahtumaa, muut irti', async () => {
    const f = setup();
    await f.player.load(urls);
    let calls = 0;
    const original = f.context.createBufferSource;
    f.context.createBufferSource = () => {
      const source = original() as unknown as FakeSource;
      const start = source.start.bind(source);
      source.start = (when: number, offset?: number) => { if (++calls === 2) throw new RangeError('start'); start(when, offset); };
      return source as unknown as AudioBufferSourceNode;
    };
    f.player.play(0); await f.flush();
    expect(f.player.state).toBe('virhe');
    expect(f.sources).toHaveLength(3);
    expect(f.sources[0].stopped && f.sources[0].connected !== null).toBe(true);
    expect(f.sources.slice(1).every(s => !s.stopped && s.connected === null && s.started === null)).toBe(true);
    // Ei orpoa soivaa lähdettä: ainoa käynnistetty on pysäytetty, ja se irrotetaan omasta ended-tapahtumastaan.
    f.renderStops();
    expect(f.sources.every(s => s.connected === null)).toBe(true);
    await f.settleStops();
    expect(slots(f.player).every(s => s.users === 0)).toBe(true);
  });

  it('osittainen alustus: createBufferSource heittää kesken, jo luodut irrotetaan', async () => {
    const f = setup();
    await f.player.load(urls);
    let calls = 0;
    const original = f.context.createBufferSource;
    f.context.createBufferSource = () => { if (++calls === 3) throw new Error('luonti'); return original(); };
    f.player.play(0); await f.flush();
    expect(f.player.state).toBe('virhe');
    expect(f.sources).toHaveLength(2);
    expect(f.sources.every(s => s.connected === null && s.started === null)).toBe(true);
  });

  it('allaspaikka ei vapaudu ennen vahvistusta: paikat täynnä → allas-odottaa, vahvistus pumppaa uudelleen', async () => {
    const f = setup();
    await f.player.load(urls);
    // Kello ei etene peräkkäisten aloitusten välissä: edelliset palat pitävät paikkansa.
    for (const at of [0, 50, 100, 150, 200]) { f.player.play(at); await f.flush(); }
    expect(kinds(f.player)).toContain('allas-odottaa');
    expect(kinds(f.player)).not.toContain('allas-taynna');
    const before = f.sources.length;
    await f.settleStops();
    const scheduled = f.sources.slice(before).filter(s => s.started);
    expect(scheduled).toHaveLength(3);
    expect(scheduled[0].buffer!.data[0][0]).toBe(200 * RATE + delay);
    expect(slots(f.player).length).toBeLessThanOrEqual(POOL_SLOTS);
  });

  it('pakotettu irrotus ei vapauta allaspaikkaa ennen renderöintiä', async () => {
    const f = setup();
    await f.player.load(urls);
    for (let i = 0; i < 17; i++) {
      f.player.play(0);
      await f.flush();
      f.player.pause();
    }

    expect(f.player.lifecycle).toMatchObject({ liveSources: 48, forced: 3, leases: 17 });
    expect(slots(f.player).find(slot => slot.ready && slot.start === 0)?.users).toBe(17);
    await f.settleStops();
    expect(f.player.lifecycle).toMatchObject({ retiring: 0, liveSources: 0, leases: 0 });
  });

  it('resurssit rajattuja: päättymistä odottavia lähteitä enintään 48, ylimenevät irrotetaan hallitusti ja kirjataan', async () => {
    const f = await playing({ stateEvents: true });
    f.setState('suspended');
    for (let i = 0; i < 20; i++) { f.player.play(i * 10); await f.flush(); f.player.pause(); }
    expect(f.player.lifecycle.liveSources).toBeLessThanOrEqual(48);
    expect(f.player.lifecycle.forced).toBeGreaterThan(0);
    expect(kinds(f.player)).toContain('elinkaari-pakotettu');
    f.setState('running');
    f.renderStops();
    expect(f.player.lifecycle).toMatchObject({ retiring: 0, liveSources: 0 });
  });
});
