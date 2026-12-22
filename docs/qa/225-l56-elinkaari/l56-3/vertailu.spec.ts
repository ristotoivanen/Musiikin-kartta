import { appendFileSync } from 'node:fs';
import { test, type Page } from '@playwright/test';

/**
 * #225 / L5.6 L56-3: L5, L5.6 ja L5.5 samoilla skenaarioilla (docs/qa/225-l56-elinkaari/README.md, L56-3).
 * QA-koe, ei osa julkaisuporttia. Spekki ei tee hyväksyntäpäätöksiä: jokainen skenaario kirjaa mittauksensa
 * JSONL-tiedostoon (L56_TULOS), ja arviointi.mjs soveltaa ennalta kirjattuja ehtoja H1–H7.
 *
 * Instrumentointi (init-skripti): sovelluksen AudioBufferSourceNode-lähteiden luonti, start(), stop(), ended
 * (addEventListener) ja disconnect() sekä soittimen kontekstissa luodut GainNode- ja ConstantSourceNode-solmut ja niiden
 * kytkennät. Ended-kuuntelija pitää WebKitissä kääreen elossa lähteen päättymiseen asti, mutta ei vaikuta siihen,
 * päättyykö lähde (L56-1, sääntö 4). Tätä spekkiä ei käytetä GC-kokeeseen (L56-4).
 */
const SONG = '/kitaraharjoittelija.html?kappale=yksi-sointu-kaksi-askelta-normaali';
const OUT = process.env.L56_TULOS ?? 'l56-3-tulokset.jsonl';
const EVENTS = ['virhe', 'alivuoto', 'pala-lyhyt', 'allas-taynna', 'allas-odottaa', 'ended-puuttuu', 'elinkaari-pakotettu',
  'kalibrointi-epaonnistui'];

type Rec = { ctx: BaseAudioContext; started: boolean; when: number; stopEnd: number; earlyStop: number | null; ended: boolean;
  connected: boolean; disconnectedBeforeEnded: boolean };
type NodeRec = { ctx: BaseAudioContext; kind: string; connected: boolean; createdAt: number };
type Fail = { armed: boolean; nth: number; count: number; at: number | null };
type State = { recs: Rec[]; nodes: NodeRec[]; fail: Fail };
type Player = { position(): number; seek(at: number): void; play(at?: number): boolean; pause(): number; dispose(): void;
  setLoop(on: boolean): void; duration: number; playing: boolean; state: string; bufferBytes: number;
  events: { kind: string; [key: string]: unknown }[];
  lifecycle?: { retiring: number; liveSources: number; leases: number; missingEnded: number; forced: number } };
type Hook = { context: AudioContext; player: Player };
type L56Window = Window & typeof globalThis & { __l56: State; __kappaleD1: Hook };

/** Init-skripti (sarjallistetaan sivulle). */
function install() {
  const state: State = { recs: [], nodes: [], fail: { armed: false, nth: 2, count: 0, at: null } };
  (window as unknown as L56Window).__l56 = state;
  const bySource = new WeakMap<AudioNode, Rec>(), byNode = new WeakMap<AudioNode, NodeRec>();
  const proto = BaseAudioContext.prototype;
  const createSource = proto.createBufferSource;
  proto.createBufferSource = function (this: BaseAudioContext) {
    const source = createSource.call(this);
    const rec: Rec = { ctx: this, started: false, when: NaN, stopEnd: Infinity, earlyStop: null, ended: false, connected: false,
      disconnectedBeforeEnded: false };
    bySource.set(source, rec);
    state.recs.push(rec);
    source.addEventListener('ended', () => { rec.ended = true; });
    return source;
  };
  for (const [name, kind] of [['createGain', 'gain'], ['createConstantSource', 'constant']] as const) {
    const original = proto[name] as (this: BaseAudioContext) => AudioNode;
    (proto as unknown as Record<string, unknown>)[name] = function (this: BaseAudioContext) {
      const node = original.call(this);
      const rec: NodeRec = { ctx: this, kind, connected: false, createdAt: performance.now() };
      byNode.set(node, rec);
      state.nodes.push(rec);
      return node;
    };
  }
  const connect = AudioNode.prototype.connect as (...args: unknown[]) => unknown;
  AudioNode.prototype.connect = function (this: AudioNode, ...args: unknown[]) {
    const result = Reflect.apply(connect, this, args);
    const rec = bySource.get(this) ?? byNode.get(this);
    if (rec) rec.connected = true;
    return result;
  } as typeof AudioNode.prototype.connect;
  const disconnect = AudioNode.prototype.disconnect as (...args: unknown[]) => unknown;
  AudioNode.prototype.disconnect = function (this: AudioNode, ...args: unknown[]) {
    const result = Reflect.apply(disconnect, this, args);
    const source = bySource.get(this);
    if (source) { if (source.connected && !source.ended && source.started) source.disconnectedBeforeEnded = true; source.connected = false; }
    const node = byNode.get(this);
    if (node && args.length === 0) node.connected = false;
    return result;
  } as typeof AudioNode.prototype.disconnect;
  const start = AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start = function (this: AudioBufferSourceNode, ...args: [number?, number?, number?]) {
    const fail = state.fail;
    if (fail.armed && ++fail.count === fail.nth) {
      fail.armed = false;
      fail.at = this.context.currentTime;
      throw new RangeError('L56-3 S8: start() epäonnistuu tarkoituksella');
    }
    const result = Reflect.apply(start, this, args);
    const rec = bySource.get(this);
    if (rec) { rec.started = true; rec.when = args[0] ?? 0; }
    return result;
  } as typeof AudioBufferSourceNode.prototype.start;
  const stop = AudioScheduledSourceNode.prototype.stop;
  AudioBufferSourceNode.prototype.stop = function (this: AudioBufferSourceNode, ...args: [number?]) {
    const now = this.context.currentTime;
    const result = Reflect.apply(stop, this, args);
    const rec = bySource.get(this);
    if (rec) {
      const at = args[0];
      if (at === undefined || at <= now) rec.earlyStop = rec.earlyStop ?? now;
      else rec.stopEnd = Math.min(rec.stopEnd, at);
    }
    return result;
  } as typeof AudioBufferSourceNode.prototype.stop;
}

/** Mittaukset soittimen kontekstista (sivulla). */
function measure(errorAt: number | null) {
  const w = window as unknown as L56Window;
  const { context, player } = w.__kappaleD1;
  const recs = w.__l56.recs.filter(rec => rec.ctx === context && rec.started);
  // Soittimen pysyvät 6 solmua (raitojen tulot ja tasot) luodaan ensimmäisinä; muut ovat palakohtaisia (L5.5).
  const nodes = w.__l56.nodes.filter(rec => rec.ctx === context);
  const perChunk = nodes.slice(6);
  const internals = player as unknown as { slots?: unknown[] };
  return {
    kello: context.currentTime, tila: context.state,
    lahteita: recs.length,
    paattymattomia: recs.filter(rec => !rec.ended).length,
    irrotettuEnnenEndedia: recs.filter(rec => rec.disconnectedBeforeEnded).length,
    kytkettyjaLahteita: recs.filter(rec => rec.connected).length,
    ennenaikaisestiPysaytettyja: recs.filter(rec => rec.earlyStop !== null).length,
    orpoja: errorAt === null ? null : recs.filter(rec => rec.earlyStop === null && rec.when <= errorAt + 1 && rec.stopEnd > errorAt + 0.5).length,
    palasolmuja: perChunk.length, palasolmujaKytkettyna: perChunk.filter(rec => rec.connected).length,
    tapahtumat: Object.fromEntries(['virhe', 'alivuoto', 'pala-lyhyt', 'allas-taynna', 'allas-odottaa', 'ended-puuttuu',
      'elinkaari-pakotettu', 'kalibrointi-epaonnistui'].map(kind => [kind, player.events.filter(event => event.kind === kind).length])),
    altaanPaikat: internals.slots?.length ?? null, altaanTavut: player.bufferBytes,
    elinkaari: player.lifecycle ?? null, soitinTila: player.state, soi: player.playing,
  };
}

const playButton = (page: Page) => page.locator('.song-play');
async function hook(page: Page) { await page.waitForFunction(() => '__kappaleD1' in window, null, { timeout: 20000 }); }
async function play(page: Page) {
  await playButton(page).click();
  await page.waitForFunction(() => (window as unknown as L56Window).__kappaleD1?.player.playing === true, null, { timeout: 20000 });
}
async function pause(page: Page) {
  await playButton(page).click();
  await page.waitForFunction(() => (window as unknown as L56Window).__kappaleD1.player.playing === false, null, { timeout: 10000 });
}
async function reach(page: Page, at: number, timeout = 20000) {
  await page.waitForFunction(value => (window as unknown as L56Window).__kappaleD1.player.position() >= value, at, { timeout, polling: 20 });
}
const position = (page: Page) => page.evaluate(() => (window as unknown as L56Window).__kappaleD1.player.position());
const seek = (page: Page, at: number) => page.evaluate(value => (window as unknown as L56Window).__kappaleD1.player.seek(value), at);
const ctxTime = (page: Page) => page.evaluate(() => (window as unknown as L56Window).__kappaleD1.context.currentTime);
async function waitCtx(page: Page, until: number, timeout = 60000) {
  await page.waitForFunction(value => (window as unknown as L56Window).__kappaleD1.context.currentTime >= value, until, { timeout, polling: 100 });
}
/** Kello yli 2 s viimeisen ajastetun tai pysäytetyn lopun jälkeen. */
async function drain(page: Page) {
  const end = await page.evaluate(() => {
    const w = window as unknown as L56Window;
    const ctx = w.__kappaleD1.context;
    const ends = w.__l56.recs.filter(rec => rec.started && rec.ctx === ctx).map(rec => Math.min(rec.stopEnd, rec.earlyStop ?? Infinity))
      .filter(Number.isFinite);
    return Math.max(ctx.currentTime, ...ends);
  });
  await waitCtx(page, end + 2);
}

async function record(page: Page, version: string, name: string, extra: Record<string, unknown> = {}, errorAt: number | null = null) {
  const data = await page.evaluate(measure, errorAt);
  const line = { versio: version, skenaario: name, ...data, ...extra, aika: new Date().toISOString() };
  appendFileSync(OUT, JSON.stringify(line) + '\n');
  console.log(`[l56] ${version} ${name} päättymättömiä ${data.paattymattomia}/${data.lahteita} irrotettuEnnen ${data.irrotettuEnnenEndedia} ` +
    `kytkettyjä ${data.kytkettyjaLahteita} orpoja ${data.orpoja} tapahtumat ${JSON.stringify(data.tapahtumat)}`);
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(install);
  page.on('pageerror', error => console.log('[sivuvirhe]', error.message));
});

test('S1 tauko ja jatko', async ({ page }, info) => {
  await page.goto(SONG); await play(page); await hook(page);
  await reach(page, 1.5); await pause(page);
  await page.waitForTimeout(500);
  await play(page); await reach(page, 3); await pause(page);
  await drain(page);
  await record(page, info.project.name, 'S1');
});

test('S2 toistuvat kelaukset', async ({ page }, info) => {
  test.setTimeout(90000);
  await page.goto(SONG); await play(page); await hook(page);
  await reach(page, 1);
  for (const at of [30, 60, 90, 120, 150]) { await seek(page, at); await reach(page, at + 0.5); }
  await pause(page); await drain(page);
  await record(page, info.project.name, 'S2');
});

test('S3 nopeat play/pause/seek-sarjat', async ({ page }, info) => {
  test.setTimeout(90000);
  await page.goto(SONG); await play(page); await hook(page);
  await reach(page, 1);
  const ops = await page.evaluate(async () => {
    const { player } = (window as unknown as L56Window).__kappaleD1;
    const sequence: [string, number?][] = [['seek', 40], ['pause'], ['play'], ['seek', 70], ['seek', 20], ['pause'], ['play', 90],
      ['seek', 15], ['pause'], ['seek', 120], ['play'], ['seek', 60], ['pause'], ['play'], ['seek', 10], ['seek', 150], ['pause'],
      ['play', 30], ['seek', 45], ['pause'], ['play'], ['seek', 80], ['seek', 81], ['pause']];
    for (const [op, at] of sequence) {
      if (op === 'seek') player.seek(at!);
      else if (op === 'play') player.play(at);
      else player.pause();
      await new Promise(resolve => setTimeout(resolve, 30));
    }
    return sequence.length;
  });
  // Sarja ohjasi soitinta suoraan, joten sovelluksen painike voi yhä näyttää Tauko (ajo 1 kaatui tähän kaikissa
  // versioissa): painike ensin pysäytystilaan, sitten tavallinen soitto painikkeesta. Viimeinen kelaus 81 s.
  if (/Tauko/.test(await playButton(page).textContent() ?? '')) await pause(page);
  const before = await position(page);
  await play(page);
  const from = await position(page);
  await reach(page, from + 1);
  await pause(page); await drain(page);
  await record(page, info.project.name, 'S3', { toimintoja: ops, kohtaEnnenSoittoa: before, soittoAlkoi: from });
});

test('S4 luonnollinen päättyminen', async ({ page }, info) => {
  test.setTimeout(60000);
  await page.goto(SONG); await play(page); await hook(page);
  await reach(page, 0.5);
  const duration = await page.evaluate(() => (window as unknown as L56Window).__kappaleD1.player.duration);
  await seek(page, duration - 3);
  await page.waitForFunction(() => (window as unknown as L56Window).__kappaleD1.player.playing === false, null, { timeout: 20000 });
  const button = await playButton(page).textContent();
  const pos = await position(page);
  await drain(page);
  await record(page, info.project.name, 'S4', { painike: button, kohtaLopussa: pos, kesto: duration });
});

test('S5 loopin sauma', async ({ page }, info) => {
  test.setTimeout(60000);
  await page.goto(SONG);
  await page.getByRole('checkbox', { name: 'Soita looppina' }).check();
  await play(page); await hook(page);
  await reach(page, 0.5);
  const duration = await page.evaluate(() => (window as unknown as L56Window).__kappaleD1.player.duration);
  await seek(page, duration - 2);
  await reach(page, duration - 1.5);
  await page.waitForFunction(() => (window as unknown as L56Window).__kappaleD1.player.position() < 1, null, { timeout: 10000, polling: 20 });
  await reach(page, 2);
  await pause(page); await drain(page);
  await record(page, info.project.name, 'S5', { saumaYlitetty: true });
});

test('S6 AudioContextin suspend ja resume', async ({ page }, info) => {
  await page.goto(SONG); await play(page); await hook(page);
  await reach(page, 1);
  const states = await page.evaluate(async () => {
    const { context } = (window as unknown as L56Window).__kappaleD1;
    await context.suspend();
    // Sovelluksen onstatechange pysäyttää soittimen keskeytetyssä tilassa.
    await new Promise(resolve => setTimeout(resolve, 300));
    const during = context.state;
    await context.resume();
    return { during, after: context.state };
  });
  await page.waitForFunction(() => (window as unknown as L56Window).__kappaleD1.player.playing === false, null, { timeout: 5000 });
  const from = await position(page);
  await play(page); await reach(page, from + 1); await pause(page);
  await drain(page);
  await record(page, info.project.name, 'S6', { tilat: states });
});

test('S7 soittimen dispose ilman kontekstin sulkemista', async ({ page }, info) => {
  await page.goto(SONG); await play(page); await hook(page);
  await reach(page, 1);
  const at = await ctxTime(page);
  await page.evaluate(() => (window as unknown as L56Window).__kappaleD1.player.dispose());
  await waitCtx(page, at + 2);
  await drain(page);
  await record(page, info.project.name, 'S7');
});

test('S8 osittainen lähteiden alustuksen epäonnistuminen', async ({ page }, info) => {
  test.setTimeout(60000);
  await page.goto(SONG); await play(page); await hook(page);
  await reach(page, 1.5);
  await page.evaluate(() => { const fail = (window as unknown as L56Window).__l56.fail; fail.armed = true; fail.count = 0; fail.nth = 2; });
  await seek(page, 50);
  await page.waitForFunction(() => (window as unknown as L56Window).__kappaleD1.player.state === 'virhe', null, { timeout: 10000 });
  const errorAt = await page.evaluate(() => (window as unknown as L56Window).__l56.fail.at);
  const atError = await page.evaluate(measure, errorAt);
  // Uusi yritys painikkeesta (sovellus lataa version uudelleen ja jatkaa katkenneesta kohdasta).
  await play(page);
  const from = await position(page);
  await reach(page, from + 1);
  await pause(page); await drain(page);
  await record(page, info.project.name, 'S8', { virhehetki: errorAt, virheenJalkeen: { orpoja: atError.orpoja, soitinTila: atError.soitinTila },
    uusiSoittoAlkoi: from }, errorAt);
});

test('S9 puskurialtaan uudelleenkäyttö', async ({ page }, info) => {
  test.setTimeout(90000);
  await page.goto(SONG); await play(page); await hook(page);
  await reach(page, 0.5);
  for (const at of [20, 140, 60, 180, 100, 30, 160, 80, 200, 120]) { await seek(page, at); await reach(page, at + 0.3); }
  await pause(page); await drain(page);
  await record(page, info.project.name, 'S9');
});

test('S10 pitkäkestoinen soitto', async ({ page }, info) => {
  test.setTimeout(150000);
  await page.goto(SONG);
  await page.getByRole('checkbox', { name: 'Soita looppina' }).check();
  await play(page); await hook(page);
  await reach(page, 0.5);
  const duration = await page.evaluate(() => (window as unknown as L56Window).__kappaleD1.player.duration);
  await seek(page, duration - 30);
  await reach(page, duration - 29.5);
  const samples = await page.evaluate(async () => {
    const w = window as unknown as L56Window;
    const { context, player } = w.__kappaleD1;
    const out: { t: number; p: number; kytketty: number }[] = [];
    const t0 = context.currentTime;
    const live = () => w.__l56.recs.filter(rec => rec.ctx === context && rec.connected).length;
    while (context.currentTime < t0 + 60) {
      out.push({ t: context.currentTime, p: player.position(), kytketty: live() });
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
    out.push({ t: context.currentTime, p: player.position(), kytketty: live() });
    return out;
  });
  const steps = samples.slice(1).map((sample, i) => {
    const dt = sample.t - samples[i].t, dp = sample.p - samples[i].p;
    return Math.round((dp < -duration / 2 ? dp + duration - dt : dp - dt) * 1000) / 1000;
  });
  const wraps = samples.slice(1).filter((sample, i) => sample.p < samples[i].p).length;
  await pause(page); await drain(page);
  await record(page, info.project.name, 'S10', { kierrokset: wraps, suurinEroKellostaS: Math.max(...steps.map(Math.abs)),
    kytkettyjaEnintaan: Math.max(...samples.map(sample => sample.kytketty)) });
});

test('S11 mikrofonin ja kappalesoittimen vuorottelu', async ({ page }, info) => {
  test.setTimeout(60000);
  await page.goto(SONG); await play(page); await hook(page);
  await reach(page, 1); await pause(page);
  const mic = await page.evaluate(async () => {
    let stream: MediaStream | null = null, kind = 'getUserMedia';
    const helper: AudioContext[] = [];
    try {
      stream = await Promise.race([navigator.mediaDevices.getUserMedia({ audio: true }),
        new Promise<never>((_, reject) => setTimeout(() => reject(new Error('aikaraja')), 3000))]);
    } catch (error) {
      kind = 'korvike (' + (error instanceof Error ? error.message : String(error)) + ')';
      const source = new AudioContext();
      helper.push(source);
      const osc = source.createOscillator();
      const dest = source.createMediaStreamDestination();
      osc.connect(dest); osc.start();
      stream = dest.stream;
    }
    const micContext = new AudioContext();
    const analyser = micContext.createAnalyser();
    micContext.createMediaStreamSource(stream!).connect(analyser);
    const data = new Float32Array(analyser.fftSize);
    await new Promise(resolve => setTimeout(resolve, 2000));
    analyser.getFloatTimeDomainData(data);
    for (const track of stream!.getTracks()) track.stop();
    await micContext.close();
    for (const ctx of helper) await ctx.close();
    const { context } = (window as unknown as L56Window).__kappaleD1;
    await context.suspend();
    await context.resume();
    return { kind, tila: context.state };
  });
  const from = await position(page);
  await play(page); await reach(page, from + 1); await pause(page);
  await drain(page);
  await record(page, info.project.name, 'S11', { mikrofoni: mic });
});
