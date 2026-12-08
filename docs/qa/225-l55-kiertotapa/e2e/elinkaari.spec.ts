import { test, expect, type Page } from '@playwright/test';

/**
 * #225 / L5.5 P2b: D2-soittimen AudioBufferSourceNode-lähteiden elinkaari sovelluksessa
 * (docs/qa/225-l55-kiertotapa/README.md, kohta 3). QA-koe, ei osa julkaisuporttia.
 *
 * Mittaus ilman D2-valjaita. Init-skripti kirjaa jokaisen lähteen WeakRefinä (ei vahvaa viitettä) ja sen start()- ja
 * stop()-ajat prototyyppimetodien kautta. Lähteeseen ei lisätä kenttiä, eikä kuuntelijaa testissä 1.
 *
 * 1. Kääreet: soiton aikana pääsäie tekee allokointikuormaa, joka käynnistää roskienkeruun. Lasketaan, monenko
 *    parhaillaan soivan sovelluslähteen kääre on kerätty.
 *    - Positiivinen kontrolli: omat viittaamattomat soivat lähteet. Esiehto on, että vähintään yksi kerätään.
 *    - Negatiivinen kontrolli: omat viitatut soivat lähteet. Yhtään ei saa kerätä.
 * 2. Vapautuminen: tauko, jatko ja kaksi kelausta, lähteisiin ended-kuuntelija. Kun kaikkien lähteiden ajastettu loppu
 *    on ohi, lasketaan päättymättä jääneet lähteet.
 * 3. Pitkä soitto: 60 s loopin sauman yli. Ei alivuotoja eikä virheitä, ja kohta seuraa kontekstin kelloa. Lopuksi
 *    lasketaan päättymättä jääneet lähteet kuten testissä 2.
 *
 * Variantti (P2B_VARIANTTI) on prototyyppi (oletus) tai ehdokas (042f78f5:n bundle).
 * - Testien 1 ja 2 variantin mukaiset väitteet koskevat vain WebKitiä. Muissa selaimissa luvut raportoidaan.
 * - WebKitissä kääre pysyy elossa vain JS-viitteen tai ended-kuuntelijan varassa (README, kohta 1).
 *   Chromium pitää soivan lähteen kääreen elossa itse.
 */
const SONG = '/kitaraharjoittelija.html?kappale=yksi-sointu-kaksi-askelta-normaali';
const VARIANT = process.env.P2B_VARIANTTI === 'ehdokas' ? 'ehdokas' : 'prototyyppi';
const FORBIDDEN = ['virhe', 'alivuoto', 'pala-lyhyt', 'allas-taynna', 'kalibrointi-epaonnistui'];

type Rec = { ref: WeakRef<AudioBufferSourceNode>; ctx: BaseAudioContext; group: string; when: number; stop: number;
  stoppedAt: number; started: boolean; ended: boolean };
type State = { records: Rec[]; group: string; keep: AudioNode[] };
type Hook = { context: AudioContext; player: { position(): number; seek(at: number): void; duration: number;
  events: { kind: string; [key: string]: unknown }[]; gateTrack?: unknown } };
type P2bWindow = Window & typeof globalThis & { __p2b: State; __kappaleD1: Hook };
type Count = { started: number; playing: number; clearedPlaying: number; cleared: number; unended: number; now: number };

/** Init-skripti (sarjallistetaan sivulle): kaikki apufunktiot ovat sisällä. */
function install(options: { ended: boolean }) {
  const state: State = { records: [], group: 'sovellus', keep: [] };
  (window as unknown as P2bWindow).__p2b = state;
  const byNode = new WeakMap<AudioBufferSourceNode, Rec>();
  const create = BaseAudioContext.prototype.createBufferSource;
  BaseAudioContext.prototype.createBufferSource = function (this: BaseAudioContext) {
    const source = create.call(this);
    const rec: Rec = { ref: new WeakRef(source), ctx: this, group: state.group, when: NaN, stop: Infinity, stoppedAt: Infinity,
      started: false, ended: false };
    byNode.set(source, rec);
    state.records.push(rec);
    // Vain testeissä 2 ja 3: kuuntelija pitää WebKitissä kääreen elossa lähteen päättymiseen asti.
    if (options.ended) source.addEventListener('ended', () => { rec.ended = true; });
    return source;
  };
  const start = AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start = function (this: AudioBufferSourceNode, ...args: [number?, number?, number?]) {
    const result = Reflect.apply(start, this, args);
    const rec = byNode.get(this);
    if (rec) {
      rec.started = true;
      rec.when = args[0] ?? 0;
      if (args[2] !== undefined) rec.stop = rec.when + args[2];
    }
    return result;
  } as typeof AudioBufferSourceNode.prototype.start;
  const stop = AudioScheduledSourceNode.prototype.stop;
  AudioBufferSourceNode.prototype.stop = function (this: AudioBufferSourceNode, ...args: [number?]) {
    const now = this.context.currentTime;
    const result = Reflect.apply(stop, this, args);
    const rec = byNode.get(this);
    if (rec) {
      const at = args[0];
      if (at === undefined || at <= now) rec.stoppedAt = Math.min(rec.stoppedAt, now);
      else rec.stop = Math.min(rec.stop, at);
    }
    return result;
  } as typeof AudioBufferSourceNode.prototype.stop;
}

/** Ryhmien luvut soittimen kontekstissa (sivulla). */
function countAll(): Record<string, Count> {
  const w = window as unknown as P2bWindow;
  const ctx = w.__kappaleD1.context;
  const now = ctx.currentTime;
  const out: Record<string, Count> = {};
  for (const group of ['sovellus', 'vapaa', 'viitattu']) {
    const recs = w.__p2b.records.filter(rec => rec.group === group && rec.started && rec.ctx === ctx);
    const playing = recs.filter(rec => rec.when <= now && now < Math.min(rec.stop, rec.stoppedAt));
    out[group] = { started: recs.length, playing: playing.length,
      clearedPlaying: playing.filter(rec => rec.ref.deref() === undefined).length,
      cleared: recs.filter(rec => rec.ref.deref() === undefined).length,
      unended: recs.filter(rec => !rec.ended).length, now };
  }
  return out;
}

const playButton = (page: Page) => page.locator('.song-play');
/** Esiehto: sivulla on pyydetty variantti (prototyypillä on porttikartta player.gateTrack, ehdokkaalla ei). */
async function checkVariant(page: Page) {
  await page.waitForFunction(() => '__kappaleD1' in window, null, { timeout: 20000 });
  const gates = await page.evaluate(() => (window as unknown as P2bWindow).__kappaleD1.player.gateTrack !== undefined);
  expect(gates ? 'prototyyppi' : 'ehdokas', 'esiehto: ladattu bundle vastaa varianttia').toBe(VARIANT);
}
async function play(page: Page) {
  await playButton(page).click();
  await expect(playButton(page)).toHaveText(/Tauko/, { timeout: 20000 });
}
async function pause(page: Page) {
  await playButton(page).click();
  await expect(playButton(page)).toHaveText(/Soita kappale/);
}
async function reach(page: Page, at: number, timeout = 15000) {
  await page.waitForFunction(value => (window as unknown as P2bWindow).__kappaleD1.player.position() >= value, at, { timeout, polling: 20 });
}
const seek = (page: Page, at: number) => page.evaluate(value => (window as unknown as P2bWindow).__kappaleD1.player.seek(value), at);

/** Odottaa, kunnes jokaisen sovelluslähteen ajastettu tai pysäytetty loppu on ohi + 2 s (kontekstin kello). */
async function drain(page: Page) {
  const end = await page.evaluate(() => {
    const w = window as unknown as P2bWindow;
    const ctx = w.__kappaleD1.context;
    const ends = w.__p2b.records.filter(rec => rec.started && rec.ctx === ctx).map(rec => Math.min(rec.stop, rec.stoppedAt))
      .filter(Number.isFinite);
    return Math.max(ctx.currentTime, ...ends);
  });
  await page.waitForFunction(value => (window as unknown as P2bWindow).__kappaleD1.context.currentTime >= value, end + 2,
    { timeout: 60000, polling: 250 });
  return end;
}

function report(testInfo: { attach(name: string, options: { body: string; contentType: string }): Promise<void> }, name: string, data: unknown) {
  const body = JSON.stringify({ variantti: VARIANT, ...data as object }, null, 1);
  console.log(`[p2b] ${name} ${JSON.stringify({ variantti: VARIANT, ...data as object })}`);
  return testInfo.attach(name, { body, contentType: 'application/json' });
}

test('1 kääreet: soivien sovelluslähteiden JS-kääreet roskienkeruun aikana', async ({ page, browserName }, testInfo) => {
  await page.addInitScript(install, { ended: false });
  await page.goto(SONG);
  await play(page);
  await checkVariant(page);
  await reach(page, 1);
  // Kontrollit: omat soivat lähteet vaimennettuun väylään. Viittaamattomiin ei jää JS-viitettä.
  await page.evaluate(() => {
    const w = window as unknown as P2bWindow;
    const ctx = w.__kappaleD1.context;
    const buffer = ctx.createBuffer(1, Math.round(ctx.sampleRate * 30), ctx.sampleRate);
    const mute = ctx.createGain();
    mute.gain.value = 0;
    mute.connect(ctx.destination);
    w.__p2b.keep.push(mute);
    for (const group of ['vapaa', 'viitattu']) {
      w.__p2b.group = group;
      for (let i = 0; i < 3; i++) {
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(mute);
        source.start(ctx.currentTime + 0.05);
        source.stop(ctx.currentTime + 25);
        if (group === 'viitattu') w.__p2b.keep.push(source);
      }
    }
    w.__p2b.group = 'sovellus';
  });
  // Allokointikuorma 8 s: lyhytikäisiä olioita, välissä tauko soittimen ajastimille.
  const load = await page.evaluate(async ms => {
    const end = performance.now() + ms;
    let junk: unknown[] = [], rounds = 0, allocated = 0;
    while (performance.now() < end) {
      for (let i = 0; i < 50000; i++) junk.push({ i, text: 'p2b-' + i, list: [i, i + 1] });
      allocated += junk.length;
      junk = [];
      rounds++;
      await new Promise(resolve => setTimeout(resolve, 10));
    }
    return { rounds, allocated };
  }, 8000);
  const counts = await page.evaluate(countAll);
  const events = await page.evaluate(() => (window as unknown as P2bWindow).__kappaleD1.player.events.map(event => event.kind));
  await report(testInfo, 'kaareet.json', { selain: browserName, kuorma: load, luvut: counts,
    kielletytTapahtumat: events.filter(kind => FORBIDDEN.includes(kind)) });
  expect(counts.sovellus.playing, 'esiehto: sovellus soi testihetkellä').toBeGreaterThanOrEqual(3);
  expect(counts.viitattu.playing, 'esiehto: kontrollit soivat').toBe(3);
  expect(counts.viitattu.clearedPlaying, 'menetelmä: viitattua soivaa kääretta ei kerätä').toBe(0);
  if (browserName !== 'webkit') return;
  expect(counts.vapaa.clearedPlaying, 'esiehto: roskienkeruu keräsi viittaamattoman soivan kääreen').toBeGreaterThanOrEqual(1);
  if (VARIANT === 'prototyyppi') {
    expect(counts.sovellus.clearedPlaying, 'prototyyppi: soivan sovelluslähteen kääre on kerättävissä').toBeGreaterThanOrEqual(1);
  } else {
    expect(counts.sovellus.clearedPlaying, 'ehdokas: soittimen viite pitää soivien lähteiden kääreet elossa').toBe(0);
  }
});

test('2 vapautuminen: tauon, jatkon ja kelausten jälkeen lähteet päättyvät', async ({ page, browserName }, testInfo) => {
  test.setTimeout(150000);
  await page.addInitScript(install, { ended: true });
  await page.goto(SONG);
  await play(page);
  await checkVariant(page);
  await reach(page, 1.5);
  await pause(page);
  await page.waitForTimeout(500);
  await play(page);
  await reach(page, 2.5);
  await seek(page, 60);
  await reach(page, 61);
  await seek(page, 120);
  await reach(page, 121);
  await pause(page);
  const end = await drain(page);
  const counts = await page.evaluate(countAll);
  const events = await page.evaluate(() => (window as unknown as P2bWindow).__kappaleD1.player.events.map(event => event.kind));
  await report(testInfo, 'vapautuminen.json', { selain: browserName, viimeinenLoppu: end, luvut: counts.sovellus,
    kielletytTapahtumat: events.filter(kind => FORBIDDEN.includes(kind)) });
  expect(counts.sovellus.started, 'esiehto: lähteitä ajastettiin').toBeGreaterThanOrEqual(9);
  if (browserName !== 'webkit') return;
  if (VARIANT === 'prototyyppi') expect(counts.sovellus.unended, 'prototyyppi: kaikki lähteet päättyvät').toBe(0);
  else expect(counts.sovellus.unended, 'ehdokas: stop() + disconnect() jättää lähteitä päättymättä (WebKit 26.0)').toBeGreaterThanOrEqual(1);
});

test('3 pitkä soitto: 60 s loopin sauman yli ilman alivuotoja, kohta seuraa kelloa, lähteet päättyvät', async ({ page, browserName }, testInfo) => {
  test.setTimeout(180000);
  await page.addInitScript(install, { ended: true });
  await page.goto(SONG);
  await page.getByRole('checkbox', { name: 'Soita looppina' }).check();
  await play(page);
  await checkVariant(page);
  await reach(page, 0.5);
  await seek(page, 185);
  await reach(page, 186);
  // Kohdan ja kontekstin kellon näytteet 2 s:n välein 60 s ajan (sivulla, ei Playwrightin viiveitä mittauksessa).
  const samples = await page.evaluate(async () => {
    const { context, player } = (window as unknown as P2bWindow).__kappaleD1;
    const out: { t: number; p: number }[] = [];
    const t0 = context.currentTime;
    while (context.currentTime < t0 + 60) {
      out.push({ t: context.currentTime, p: player.position() });
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
    out.push({ t: context.currentTime, p: player.position() });
    return out;
  });
  const duration = await page.evaluate(() => (window as unknown as P2bWindow).__kappaleD1.player.duration);
  // Peräkkäisten näytteiden ero: kohta etenee kuten kello (loopin kohdalla kappaleen pituuden verran taaksepäin).
  const steps = samples.slice(1).map((sample, i) => {
    const dt = sample.t - samples[i].t, dp = sample.p - samples[i].p;
    return Math.round((dp < -duration / 2 ? dp + duration - dt : dp - dt) * 1000) / 1000;
  });
  const wraps = samples.slice(1).filter((sample, i) => sample.p < samples[i].p).length;
  await pause(page);
  const end = await drain(page);
  const counts = await page.evaluate(countAll);
  const events = await page.evaluate(() => (window as unknown as P2bWindow).__kappaleD1.player.events.map(event => event.kind));
  await report(testInfo, 'pitka-soitto.json', { selain: browserName, kesto: duration, kierrokset: wraps, erotKellosta: steps,
    viimeinenLoppu: end, luvut: counts.sovellus, kielletytTapahtumat: events.filter(kind => FORBIDDEN.includes(kind)) });
  expect(wraps, 'esiehto: loopin sauma ylitettiin kerran').toBe(1);
  expect(events.filter(kind => FORBIDDEN.includes(kind)), 'ei alivuotoja eikä virheitä').toEqual([]);
  expect(Math.max(...steps.map(Math.abs)), 'kohta etenee kontekstin kellon mukana (s)').toBeLessThan(0.05);
  if (browserName === 'webkit' && VARIANT === 'prototyyppi') expect(counts.sovellus.unended, 'prototyyppi: kaikki lähteet päättyvät').toBe(0);
});
