import { readFileSync } from 'node:fs';
import { test, expect, type Page, type TestInfo } from '@playwright/test';

import { analyzeSeams, attachSeamRecorder, installSeamProbe, samplePositions, type SeamProbeOptions, type SessionSpec } from './fixtures/d2-saumat';
import { withLoad } from './fixtures/d2-saumat-sivu';

/**
 * #225 / L5: D2-kappalesoittimen äänipalojen saumojen regressiosuoja (auditointi issuecomment-7442869481).
 * Jokainen osa ajetaan 48 kHz:n (oletus) ja 44,1 kHz:n kontekstilla (palat ruudukossa 160 MP3-näytettä = 147 kehystä).
 *
 * Mittaus (fixtures/d2-saumat.ts): ajastukset luotaimella, palojen sisältö koko MP3:n erillistä purkua vasten ja
 * saumakohdan todellinen renderöity ääni AudioWorklet-nauhurilla. Testi ei käytä soittimen readRange-purkua eikä
 * sen kirjanpitoa vertailukohtana. Selainemulaatio ei korvaa fyysistä laite- eikä kuuntelukoetta.
 *
 * Kelaukset 9,95 ja 10,05 s tehdään soittimen seek()-kutsulla, koska liukusäätimen askel on 0,1 s; muut
 * kelaukset, tauot, jatkot ja raitojen kytkennät tehdään käyttöliittymästä.
 */
const SONG = '/kitaraharjoittelija.html?kappale=yksi-sointu-kaksi-askelta-normaali';
const DIR = '/assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-';
const URLS = { backing: DIR + 'saestys.mp3', guitar: DIR + 'kitara.mp3', vocals: DIR + 'laulu.mp3' };
const SONG_SECONDS = 212.17;
/**
 * Palan sisältö vs. koko tiedoston purku. Mitattu: macOS-Chromium ja -WebKit 0; Linux-Chromium ja Firefox 3,05e-5
 * (yksi 16-bittinen LSB saumassa 10 s). Sama raja kuin D2:n kalibroinnin bittitarkkuusehto (mp3Layout.ts).
 * ±1 näytteen siirroksen on erotuttava ≥ 10 × raja (mitattu ≥ 9,6e-3 istuntojen aluissa).
 */
const TOLERANCE = 1e-4;
/** Renderöity ääni vs. malli: lineaarinen interpolointi (Chromium, WebKit; mitattu ≤ 7,6e-9) tai selaimen offline-renderöinti. */
const RENDER_TOLERANCE = 1e-6;
const FORBIDDEN = ['virhe', 'alivuoto', 'pala-lyhyt', 'allas-taynna', 'kalibrointi-epaonnistui'];
const RATES = [48000, 44100] as const;
const GRID = { 48000: 1, 44100: 160 } as const;

type Hook = { context: AudioContext; player: {
  position(contextTime?: number): number; playing: boolean; state: string; waiting: boolean; seek(at: number): void;
  level(track: string): number; events: { kind: string; [key: string]: unknown }[];
} };
type Probe = { label: string; sources: unknown[]; decodeDelayMs: number; delayedDecodes: number;
  gate: { requests: number; release(): void; fail(): void } | null;
  recorder: { dump(ranges: [number, number][]): Promise<{ out: (Float32Array[] | null)[] }> } };
type TestWindow = Window & { __kappaleD1: Hook; __saumat: Probe };

const playButton = (page: Page) => page.locator('.song-play');
const slider = (page: Page) => page.getByRole('slider', { name: 'Siirry kappaleessa' });
const waitStatus = (page: Page) => page.getByRole('status').filter({ hasText: 'Ladataan valittua kohtaa…' });
const snapshot = (page: Page) => page.evaluate(() => {
  const h = (window as unknown as TestWindow).__kappaleD1;
  return h ? { position: h.player.position(), playing: h.player.playing, state: h.player.state, waiting: h.player.waiting,
    rate: h.context.sampleRate, events: h.player.events.map(event => event.kind),
    levels: ['backing', 'guitar', 'vocals'].map(track => Math.round(h.player.level(track) * 1000) / 1000) } : null;
});
const setLabel = (page: Page, label: string) => page.evaluate(value => { (window as unknown as TestWindow).__saumat.label = value; }, label);

/**
 * #225 A4: soittimen kellovahti (SongJourney.tsx, contextClock.ts; PR #92, D6) pysäyttää toiston ja näyttää hälytyksen,
 * kun äänikontekstin kello etenee soiton aikana alle puolet seinäkellon matkasta vähintään 1 s:n ikkunassa. Kelaus
 * tauolla ei jatka soittoa (suunniteltu). Jos vahti laukeaa testissä, soittimen toimintaa sen jälkeen ei testattu:
 * tulos on epäonnistunut esiehto, ei läpäisy eikä soittimen etenemisvirhe. Rajat ja aikarajat ennallaan, ei uusintoja.
 */
const CLOCK_WATCH_ALERT = 'Ääni pysähtyi';
const CLOCK_WATCH_PRECONDITION = 'esiehto: kellovahti keskeytti soiton (äänikello ei edennyt testiympäristössä)';
/** Kellovahdin hälytysteksti sivulla, tai null, jos vahti ei ole pysäyttänyt toistoa. */
async function clockWatchAlert(page: Page) {
  const alerts = await page.getByRole('alert').allTextContents();
  return alerts.find(text => text.includes(CLOCK_WATCH_ALERT)) ?? null;
}
/** Esiehto ennen soittimen väitteitä: kellovahti ei ole pysäyttänyt toistoa. Muuten tila liitetään ja testi hylätään esiehtona. */
async function expectClockWatchQuiet(page: Page, testInfo: TestInfo, step: string) {
  const alert = await clockWatchAlert(page);
  if (alert !== null) {
    const state = await snapshot(page).catch(() => null);
    await testInfo.attach('a4-kellovahti.json', { contentType: 'application/json',
      body: JSON.stringify({ vaihe: step, halytys: alert, tila: state && { ...state, events: state.events.slice(-12) } }, null, 1) });
  }
  expect(alert, `${CLOCK_WATCH_PRECONDITION} ennen vaihetta ${step} – soittimen toimintaa ei testattu`).toBeNull();
}

/** Odottaa, kunnes soittimen kohta on vähintään at (kysely sivulla, ei Playwrightin viivettä). */
async function reach(page: Page, at: number, timeout = 10000) {
  try {
    await page.waitForFunction(value => (window as unknown as TestWindow).__kappaleD1.player.position() >= value, at, { timeout, polling: 10 });
  } catch (error) {
    // Kerrotaan syy. #225 A4: kellovahdin pysäytys ("Ääni pysähtyi") on epäonnistunut esiehto, ei etenemisvirhe.
    const state = await snapshot(page).catch(() => null);
    const alert = await page.getByRole('alert').allTextContents().catch(() => []);
    const precondition = alert.some(text => text.includes(CLOCK_WATCH_ALERT)) ? `${CLOCK_WATCH_PRECONDITION} – soittimen toimintaa ei testattu. ` : '';
    throw new Error(`${precondition}Kohta ei saavuttanut ${at} s:ia ${timeout} ms:ssa: ${JSON.stringify({ state: state && { ...state, events: state.events.slice(-12) }, alert })}`, { cause: error });
  }
}

async function open(page: Page, rate: number, options: SeamProbeOptions = {}) {
  // L5.2: hallittu kuormitus ympäristömuuttujasta L5_KUORMA (fixtures/d2-saumat-sivu.ts); oletuksena ei kuormaa.
  await page.addInitScript(installSeamProbe, await withLoad(page, options));
  await page.goto(SONG + (rate === 44100 ? '&naytetaajuus=44100' : ''));
}

/** Ensimmäinen pala puretaan latauksessa. Lyhyt soitto ja tauko, sitten nauhuri kytketään soittimen raitatuloihin. */
async function warmUp(page: Page, rate: number) {
  await setLabel(page, 'lammittely');
  await playButton(page).click();
  await expect(playButton(page)).toHaveText(/Tauko/, { timeout: 20000 });
  await reach(page, 0.2);
  await playButton(page).click();
  await expect(playButton(page)).toHaveText(/Soita kappale/);
  const recorder = await page.evaluate(attachSeamRecorder, 30);
  expect(recorder.rate, 'äänikontekstin näytetaajuus').toBe(rate);
}

async function analyze(page: Page, testInfo: TestInfo, sessions: SessionSpec[],
  positions: { label: string; samples: { t: number; p: number }[] }[] = []) {
  const result = await page.evaluate(analyzeSeams, { urls: URLS, sessions, positions, tolerance: TOLERANCE, renderTolerance: RENDER_TOLERANCE });
  await testInfo.attach('l5-mittaus.json', { contentType: 'application/json', body: JSON.stringify(result, null, 1) });
  return result as typeof result & { events: string[]; sessions: { saumat: { aukkoKehyksina: number }[] }[] };
}

const sample = (page: Page, until: number, timeoutMs = 8000) =>
  page.evaluate(samplePositions, { until, intervalMs: 50, timeoutMs });

/**
 * d ja d2: tauon aikana kohta ei muutu eikä uusia lähteitä käynnistetä, jatko ylittää sauman, tauon aikana
 * renderöity ääni on hiljaa ja jatkon sauma, sisältö, renderöity ääni ja toistokohta ovat oikein (L5:n väitteet).
 */
async function pausedThenResumed(page: Page, testInfo: TestInfo, rate: number, grid: number, startLabel: string,
  paused: { at: number; time: number; playing: boolean; sources: number }) {
  expect(paused.playing, 'tauko pysäytti soiton').toBe(false);
  await expect(playButton(page)).toHaveText(/Soita kappale/);
  // Tauon aikana kohta ei muutu eikä uusia lähteitä käynnistetä.
  await page.waitForTimeout(2000);
  const during = await page.evaluate(() => ({ at: (window as unknown as TestWindow).__kappaleD1.player.position(),
    sources: (window as unknown as TestWindow).__saumat.sources.length }));
  expect(during).toEqual({ at: paused.at, sources: paused.sources });
  // Jatkon painallus ja ensimmäinen näyte samassa sivukutsussa: sauma on vain ~20 ms jatkokohdan jälkeen.
  const resumed = await page.evaluate(samplePositions, { until: 10.6, intervalMs: 50, timeoutMs: 8000, label: 'd-jatko', click: '.song-play' });
  await expect(playButton(page)).toHaveText(/Tauko/);
  expect(resumed.reached, 'jatko ylitti sauman').toBe(true);
  await playButton(page).click();
  // Tauon aikana renderöity ääni on hiljaa kaikilla raidoilla (pysäytyksen jälkeisestä jaksosta jatkon alkuun).
  const silence = await page.evaluate(async ({ pausedAt }) => {
    const w = window as unknown as TestWindow;
    const rate = w.__kappaleD1.context.sampleRate;
    const sources = w.__saumat.sources as { label: string; when: number }[];
    const resume = sources.find(source => source.label === 'd-jatko')!.when * rate;
    const from = Math.round(pausedAt * rate) + 4096, to = Math.round(resume) - 256;
    const { out } = await w.__saumat.recorder.dump([[from, to]]);
    if (!out[0]) return { from, to, ok: false, max: NaN };
    let max = 0;
    for (const channel of out[0]) for (const value of channel) max = Math.max(max, Math.abs(value));
    return { from, to, ok: true, max };
  }, { pausedAt: paused.time });
  expect(silence.ok, 'tauon ääni on nauhurissa').toBe(true);
  expect(silence.to - silence.from, 'tauon mitattu kesto kehyksinä').toBeGreaterThan(1.5 * rate);
  expect(silence.max, 'tauon aikana ei kuulu ääntä').toBe(0);
  const result = await analyze(page, testInfo, [
    { label: startLabel, start: 9.5, seams: [] },
    { label: 'd-jatko', start: paused.at, startTolerance: grid, seams: [10] },
  ], [{ label: 'd-jatko', samples: resumed.samples }]);
  expect(result.failures).toEqual([]);
  for (const kind of FORBIDDEN) expect(result.events, kind).not.toContain(kind);
}

for (const rate of RATES) {
  const name = rate === 48000 ? '48 kHz' : '44,1 kHz';
  const grid = GRID[rate];

  test.describe(`L5 D2-saumat ${name}`, () => {
    test(`a+b ${name}: saumat 10 s ja 20 s – kehysjatkuvuus, sisältö, renderöity ääni ja toistokohta kaikilla raidoilla`, async ({ page }, testInfo) => {
      await open(page, rate);
      await warmUp(page, rate);
      await slider(page).fill('9');
      await setLabel(page, 'a-10');
      await playButton(page).click();
      const at10 = await sample(page, 11);
      expect(at10.reached, 'kohta saavutti 11,0 s').toBe(true);
      // Pala 10–20 s on nyt altaassa: kelaus 19,5 s:iin soittaa sauman 20 s puolen sekunnin päästä.
      await setLabel(page, 'a-20');
      await slider(page).fill('19.5');
      const at20 = await sample(page, 20.6);
      expect(at20.reached, 'kohta saavutti 20,6 s').toBe(true);
      await playButton(page).click();
      const result = await analyze(page, testInfo, [
        { label: 'a-10', start: 9, seams: [10] },
        { label: 'a-20', start: 19.5, seams: [20] },
      ], [{ label: 'a-10', samples: at10.samples }, { label: 'a-20', samples: at20.samples }]);
      expect(result.failures).toEqual([]);
      for (const kind of FORBIDDEN) expect(result.events, kind).not.toContain(kind);
    });

    test(`c ${name}: kelaus soiton aikana kohtiin 9,95, 10,00 ja 10,05 s ja soitto 1 s`, async ({ page }, testInfo) => {
      await open(page, rate);
      await warmUp(page, rate);
      await playButton(page).click();
      await expect(playButton(page)).toHaveText(/Tauko/);
      const sessions: SessionSpec[] = [], positions: { label: string; samples: { t: number; p: number }[] }[] = [];
      for (const at of [9.95, 10, 10.05]) {
        const label = `c-${at.toFixed(2)}`;
        // Kelaus, istunnon merkintä ja ensimmäinen näyte samassa sivukutsussa: 9,95 s:n sauma on vain 0,1 s kelauksen jälkeen.
        const sampled = await page.evaluate(samplePositions, { until: at + 1, intervalMs: 50, timeoutMs: 8000, seek: at, label });
        // #225 A4: kellovahdin pysäytys ennen kelausta tai sen aikana on epäonnistunut esiehto, ei etenemisvirhe.
        await expectClockWatchQuiet(page, testInfo, label);
        expect(sampled.reached, `${label}: kohta saavutti ${at + 1} s`).toBe(true);
        sessions.push({ label, start: at, seams: at < 10 ? [10] : [] });
        positions.push({ label, samples: sampled.samples });
      }
      // Vahdin pysäyttämässä soitossa painallus käynnistäisi toiston uudelleen: analyysi jäisi silloin testaamatta.
      await expectClockWatchQuiet(page, testInfo, 'tauko ja analyysi');
      await playButton(page).click();
      const result = await analyze(page, testInfo, sessions, positions);
      expect(result.failures).toEqual([]);
      for (const kind of FORBIDDEN) expect(result.events, kind).not.toContain(kind);
    });

    // #225 L5.3 (omistajan päätös): d-testin esiehto on deterministinen menetelmä D. Tauko painetaan noin 9,7 s:ssa
    // ja kohta kelataan tauon aikana 9,98 s:iin (soittimen seek, jota käyttöliittymän liukusäädin kutsuu; liukusäätimen
    // askel 0,1 s ei salli kohtaa 9,98). Jatko kulkee saman polun kautta (play(offset)) ja ylittää sauman ~20 ms:n päästä.
    // Aiempi esiehto (tauko painetaan, kun kohta ohittaa 9,98 s) osui Firefoxissa 48/60 ja kuormassa 38–47/60
    // (docs/qa/225-r1-tutkimus/README.md, kohta 6); alkuperäinen taukopolku on testissä d2.
    test(`d ${name}: tauko ja kelaus tauolla juuri ennen saumaa (9,98 s), jatko 2 s:n kuluttua`, async ({ page }, testInfo) => {
      await open(page, rate);
      await warmUp(page, rate);
      await slider(page).fill('9.5');
      await setLabel(page, 'd-alku');
      await playButton(page).click();
      await reach(page, 9.5);
      // Odotus ja tauko samassa sivukutsussa: kuormitetulla macOS-runnerilla erillinen Playwright-kutsu vei kohdan
      // 9,7 s:sta yli 9,98 s:n (CI 47714901145).
      const paused = await page.evaluate(async target => {
        const w = window as unknown as TestWindow;
        const { context, player } = w.__kappaleD1;
        const yieldTask = () => new Promise(resolve => { const channel = new MessageChannel(); channel.port1.onmessage = resolve; channel.port2.postMessage(0); });
        const started = performance.now();
        while (player.position(context.currentTime) < 9.7 && performance.now() - started < 3000) await yieldTask();
        (document.querySelector('.song-play') as HTMLButtonElement).click();
        const stoppedAt = player.position();
        player.seek(target);
        return { stoppedAt, at: player.position(), time: context.currentTime, playing: player.playing, sources: w.__saumat.sources.length };
      }, 9.98);
      await expect(playButton(page)).toHaveText(/Soita kappale/);
      expect(paused.stoppedAt, 'tauko osui ennen kelauskohtaa').toBeLessThan(9.98);
      expect(paused.at, 'esiehto: kohta tauolla on 9,98 s').toBe(9.98);
      await pausedThenResumed(page, testInfo, rate, grid, 'd-alku', paused);
    });

    // Alkuperäinen taukopolku (L5): tauko painetaan soiton aikana, kun kohta ohittaa 9,85 s (äänikellon mukaan), ja
    // jatko ylittää sauman. Ikkuna [9,80, 10 − ruudukko) on leveämpi kuin pääsäikeen kellon harppaus (Firefox ≤ 75 ms)
    // ja kuormituksen varaus (40 ms), joten esiehto ei riipu kellon karkeudesta; jatko on yhä sauman viimeisellä
    // sekunnilla (esivalmistelu, L5.2). Ohitukset (enintään kaksi uutta yritystä) kirjataan liitteeseen.
    test(`d2 ${name}: tauko soiton aikana juuri ennen saumaa (≥ 9,80 s) ja jatko 2 s:n kuluttua`, async ({ page }, testInfo) => {
      await open(page, rate);
      await warmUp(page, rate);
      type Paused = { at: number; time: number; playing: boolean; sources: number };
      // Jatko pyöristää kohdan ruudukkoon: tauon on oltava vähintään ruudukon verran ennen saumaa, muuten jatko alkaa
      // tasan 10 s:sta eikä saumaa synny (44,1 kHz: 9,99833 s → 10,0 s; mitattu Firefox-CI:ssä L5.2).
      const upper = 10 - grid / 48000;
      let paused: Paused = { at: NaN, time: NaN, playing: true, sources: 0 };
      let startLabel = 'd2-alku';
      const misses: number[] = [];
      for (let attempt = 1; attempt <= 3; attempt++) {
        startLabel = attempt === 1 ? 'd2-alku' : `d2-alku-${attempt}`;
        await slider(page).fill('9.5');
        await setLabel(page, startLabel);
        await playButton(page).click();
        await reach(page, 9.7);
        paused = await page.evaluate(async target => {
          const { context, player } = (window as unknown as TestWindow).__kappaleD1;
          const yieldTask = () => new Promise(resolve => { const channel = new MessageChannel(); channel.port1.onmessage = resolve; channel.port2.postMessage(0); });
          const started = performance.now();
          while (player.position(context.currentTime) < target && performance.now() - started < 3000) await yieldTask();
          (document.querySelector('.song-play') as HTMLButtonElement).click();
          return { at: player.position(), time: context.currentTime, playing: player.playing, sources: (window as unknown as TestWindow).__saumat.sources.length };
        }, 9.85);
        await expect(playButton(page)).toHaveText(/Soita kappale/);
        if (paused.at >= 9.8 && paused.at < upper) break;
        misses.push(paused.at);
      }
      if (misses.length) await testInfo.attach('d2-esiehdon-ohitukset.json', { contentType: 'application/json', body: JSON.stringify({ misses }) });
      expect(paused.at, 'esiehto: tauko osui sauman edelle välille 9,80–10,00 s').toBeGreaterThanOrEqual(9.8);
      expect(paused.at, 'esiehto: tauko osui sauman edelle välille 9,80–10,00 s (ruudukko huomioiden)').toBeLessThan(upper);
      await pausedThenResumed(page, testInfo, rate, grid, startLabel, paused);
    });

    test(`e1 ${name}: hitaasti purkautuva pala ehtii saumaan, kun ennakko on riittävä`, async ({ page }, testInfo) => {
      await open(page, rate);
      await warmUp(page, rate);
      await slider(page).fill('8');
      // Seuraavan palan purku valmistuu 0,7 s myöhässä (hidas laite). 6 s:n ennakolla pala ehtii saumaan.
      await page.evaluate(() => Object.assign((window as unknown as TestWindow).__saumat, { decodeDelayMs: 700, delayedDecodes: 0 }));
      await setLabel(page, 'e1');
      await playButton(page).click();
      const sampled = await sample(page, 10.6, 10000);
      expect(sampled.reached, 'kohta ylitti sauman').toBe(true);
      const delayed = await page.evaluate(() => (window as unknown as TestWindow).__saumat.delayedDecodes);
      expect(delayed, 'sauman jälkeinen pala purettiin viivästettynä (kolme raitaa)').toBeGreaterThanOrEqual(3);
      await playButton(page).click();
      const result = await analyze(page, testInfo, [{ label: 'e1', start: 8, seams: [10] }], [{ label: 'e1', samples: sampled.samples }]);
      expect(result.failures).toEqual([]);
      for (const kind of FORBIDDEN) expect(result.events, kind).not.toContain(kind);
    });

    test(`e2 ${name}: palan tavut myöhästyvät sauman yli – odotus näkyy, kohta ei etene hiljaa ja jatko alkaa saumasta`, async ({ page }, testInfo) => {
      // Aluksi saapuu 17,5 s jokaisesta raidasta: aloitussääntö (16 s) täyttyy, mutta pala 10–20 s (tavut ~20,1 s:iin asti) puuttuu.
      await open(page, rate, { gateSeconds: 17.5, songSeconds: SONG_SECONDS });
      await warmUp(page, rate);
      await slider(page).fill('8');
      await setLabel(page, 'e2');
      await playButton(page).click();
      await expect(waitStatus(page)).toBeVisible({ timeout: 5000 });
      await reach(page, 10 - 0.5 / rate);
      // Odotus sauman yli: kohta pysyy saumassa, soitin on yhä soittotilassa ja ilmoittaa odotuksesta.
      const held = await sample(page, 10.001, 1000);
      expect(held.reached, 'kohta ei saa edetä sauman yli ilman ääntä').toBe(false);
      expect(Math.max(...held.samples.map(s => s.p)), 'kohta pysyy saumassa').toBeLessThanOrEqual(10);
      const waiting = (await snapshot(page))!;
      expect(waiting).toMatchObject({ playing: true, waiting: true });
      await expect(waitStatus(page)).toBeVisible();
      await expect(playButton(page)).toHaveText(/Tauko/);
      await page.evaluate(() => (window as unknown as TestWindow).__saumat.gate!.release());
      const resumed = await sample(page, 10.5);
      expect(resumed.reached, 'toisto jatkui tavujen saavuttua').toBe(true);
      await expect(waitStatus(page)).toBeHidden();
      const requests = await page.evaluate(() => (window as unknown as TestWindow).__saumat.gate!.requests);
      expect(requests, 'raitoja ei ladattu uudelleen').toBe(3);
      await playButton(page).click();
      const result = await analyze(page, testInfo, [{ label: 'e2', start: 8, seams: [10], allowWaitGap: true }],
        [{ label: 'e2', samples: [...held.samples, ...resumed.samples] }]);
      expect(result.failures).toEqual([]);
      expect(result.sessions[0].saumat[0].aukkoKehyksina, 'sauman yli odotettiin (aukko ennen jatkoa)').toBeGreaterThan(0);
      expect(result.events).toEqual(expect.arrayContaining(['odottaa-latausta', 'lataus-ehti']));
      for (const kind of ['virhe', 'pala-lyhyt', 'allas-taynna']) expect(result.events, kind).not.toContain(kind);
    });

    test(`e3 ${name}: verkkovirhe palassa k+1 – virhe näkyy, soitin ei jumiudu ja Soita jatkaa samasta kohdasta`, async ({ page }, testInfo) => {
      await open(page, rate, { gateSeconds: 17.5, songSeconds: SONG_SECONDS });
      await warmUp(page, rate);
      await slider(page).fill('8');
      await setLabel(page, 'e3-alku');
      await playButton(page).click();
      await reach(page, 8.3);
      await page.evaluate(() => (window as unknown as TestWindow).__saumat.gate!.fail());
      await expect(page.getByRole('alert')).toHaveText(/Toisto keskeytyi.*Paina Soita uudelleen/, { timeout: 5000 });
      await expect(playButton(page)).toHaveText(/Soita kappale/);
      const failed = (await snapshot(page))!;
      expect(failed).toMatchObject({ playing: false, state: 'virhe' });
      expect(failed.position).toBeGreaterThanOrEqual(8.3);
      expect(failed.position).toBeLessThan(10);
      await page.waitForTimeout(500);
      expect((await snapshot(page))!.position, 'kohta säilyy virheen jälkeen').toBe(failed.position);
      await page.evaluate(() => (window as unknown as TestWindow).__saumat.gate!.release());
      await setLabel(page, 'e3-jatko');
      await playButton(page).click();
      await expect(playButton(page)).toHaveText(/Tauko/, { timeout: 20000 });
      await expect(page.getByRole('alert')).toHaveCount(0);
      const resumed = await sample(page, 10.5);
      expect(resumed.reached, 'uusi Soita jatkoi sauman yli').toBe(true);
      const requests = await page.evaluate(() => (window as unknown as TestWindow).__saumat.gate!.requests);
      expect(requests, 'uusi yritys latasi raidat uudelleen').toBe(6);
      await playButton(page).click();
      const result = await analyze(page, testInfo, [{ label: 'e3-jatko', start: failed.position, startTolerance: grid, seams: [10] }],
        [{ label: 'e3-jatko', samples: resumed.samples }]);
      expect(result.failures).toEqual([]);
      const after = result.events.slice(result.events.lastIndexOf('lataus-alku'));
      for (const kind of FORBIDDEN) expect(after, `${kind} uuden latauksen jälkeen`).not.toContain(kind);
    });

    test(`f ${name}: kitaran ja laulun kytkentä sauman yli ei katkaise toistoa, ja kaikki raidat jatkuvat saumasta`, async ({ page }, testInfo) => {
      await open(page, rate);
      await warmUp(page, rate);
      await slider(page).fill('9');
      // L5.2: painallus ja ensimmäinen näyte samassa sivukutsussa (kuten d-jatko). macOS-CI:ssä erillinen näytteistys
      // alkoi kerran vasta sauman jälkeen, jolloin ylitystä ei voitu todeta (kohta ja nopeus olivat oikein).
      const sampling = page.evaluate(samplePositions, { until: 10.9, intervalMs: 50, timeoutMs: 8000, label: 'f', click: '.song-play' });
      const guitar = page.getByRole('checkbox', { name: 'Kitara kuuluu' }), vocals = page.getByRole('checkbox', { name: 'Laulu kuuluu' });
      await reach(page, 9.4);
      await guitar.uncheck();
      await reach(page, 9.6);
      await vocals.uncheck();
      await expect.poll(async () => (await snapshot(page))!.levels, { timeout: 2000 }).toEqual([0.85, 0, 0]);
      await reach(page, 10.3);
      await guitar.check();
      await reach(page, 10.5);
      await vocals.check();
      const sampled = await sampling;
      expect(sampled.reached, 'kohta saavutti 10,9 s').toBe(true);
      await expect.poll(async () => (await snapshot(page))!.levels, { timeout: 2000 }).toEqual([0.85, 0.78, 0.78]);
      const state = (await snapshot(page))!;
      expect(state.playing, 'toisto ei katkennut').toBe(true);
      await playButton(page).click();
      const result = await analyze(page, testInfo, [{ label: 'f', start: 9, seams: [10] }], [{ label: 'f', samples: sampled.samples }]);
      expect(result.failures).toEqual([]);
      // Kytkennät ovat tasoja: istunnossa yksi aloitus, eikä lähteitä käynnistetty uudelleen.
      const starts = result.events.slice(result.events.lastIndexOf('kelaus')).filter(kind => kind === 'soitto');
      expect(starts).toHaveLength(1);
      for (const kind of FORBIDDEN) expect(result.events, kind).not.toContain(kind);
    });
  });
}

/**
 * #225 A4: c-testin kellovahtiesiehdon kohdennetut kontrollit, 48 kHz (vahti ei riipu näytetaajuudesta).
 * Positiivinen: sovelluksen näkemä kontekstin kello pysäytetään tilassa running, kuten A4:n CI-havainnossa. Sovelluksen
 * oma kellovahti pysäyttää toiston, ja c-testin esiehto tunnistaa hälytyksen. Negatiivinen: toisto on pysähtynyt ilman
 * vahtia (tauko käyttöliittymästä). Kohta ei etene, mutta esiehto ei laukea, joten c-testi raportoisi etenemisvirheen.
 */
test.describe('L5 D2-saumat c-esiehdon kontrollit', () => {
  test('c-kontrolli positiivinen 48 kHz: pysäytetty äänikello laukaisee kellovahdin, ja c-testin esiehto tunnistaa pysäytyksen', async ({ page }) => {
    await open(page, 48000);
    await warmUp(page, 48000);
    await playButton(page).click();
    await expect(playButton(page)).toHaveText(/Tauko/);
    await page.evaluate(() => {
      const context = (window as unknown as TestWindow).__kappaleD1.context;
      const frozen = context.currentTime;
      Object.defineProperty(context, 'currentTime', { configurable: true, get: () => frozen });
    });
    // Sama kelaus ja näytteistys kuin c-testissä. Vahti laukeaa noin 1 s:ssa, joten kontrollille riittää 3 s.
    const sampled = await page.evaluate(samplePositions, { until: 10.95, intervalMs: 50, timeoutMs: 3000, seek: 9.95, label: 'c-kontrolli' });
    const alert = await clockWatchAlert(page);
    const state = await snapshot(page);
    await page.evaluate(() => { Reflect.deleteProperty((window as unknown as TestWindow).__kappaleD1.context, 'currentTime'); });
    expect(sampled.reached, 'kontrolli: kohta ei etene pysähtyneellä kellolla').toBe(false);
    expect(alert, 'positiivinen kontrolli: sovelluksen kellovahti laukesi, ja esiehto tunnisti hälytyksen').toContain(CLOCK_WATCH_ALERT);
    expect(state?.playing, 'kellovahti pysäytti toiston').toBe(false);
  });

  test('c-kontrolli negatiivinen 48 kHz: kohta ei etene ilman kellovahtia (tauko), eikä esiehto peitä etenemisvirhettä', async ({ page }) => {
    await open(page, 48000);
    await warmUp(page, 48000);
    await playButton(page).click();
    await expect(playButton(page)).toHaveText(/Tauko/);
    await playButton(page).click();
    await expect(playButton(page)).toHaveText(/Soita kappale/);
    const sampled = await page.evaluate(samplePositions, { until: 10.95, intervalMs: 50, timeoutMs: 2000, seek: 9.95, label: 'c-kontrolli' });
    expect(sampled.reached, 'kontrolli: kohta ei etene tauolla').toBe(false);
    expect(await clockWatchAlert(page), 'negatiivinen kontrolli: ilman kellovahtia esiehto ei laukea, joten c-testi raportoi etenemisvirheen').toBeNull();
  });
});

/**
 * Testipalvelin (http.server) ei tue Range-pyyntöjä, joten Chromium ei voi kelata <audio>-elementtiä: raita jää kohtaan 0.
 * Tuotannon Pages Function tukee Rangea (yksi alue → 206), joten varasoittimen koe palvelee MP3:t samoin.
 */
async function serveMp3WithRanges(page: Page) {
  const root = new URL('../../', import.meta.url);
  await page.route('**/*.mp3', async route => {
    const body = readFileSync(new URL('.' + decodeURIComponent(new URL(route.request().url()).pathname), root));
    const headers = { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes' };
    const range = /^bytes=(\d+)-(\d*)$/.exec(route.request().headers()['range'] ?? '');
    if (!range) return route.fulfill({ status: 200, body, headers: { ...headers, 'Content-Length': String(body.length) } });
    const from = Number(range[1]), to = range[2] ? Math.min(Number(range[2]), body.length - 1) : body.length - 1;
    return route.fulfill({ status: 206, body: body.subarray(from, to + 1),
      headers: { ...headers, 'Content-Range': `bytes ${from}-${to}/${body.length}`, 'Content-Length': String(to - from + 1) } });
  });
}

test('L5 varasoitin (?soitin=vanha): toistokohta etenee tasaisesti 10 ja 20 s:n yli eikä palalogiikkaa käytetä', async ({ page }, testInfo) => {
  await page.addInitScript(installSeamProbe, {});
  await serveMp3WithRanges(page);
  await page.goto(SONG + '&soitin=vanha');
  await expect(page.locator('.song-player audio')).toHaveCount(3);
  await playButton(page).click();
  await expect(playButton(page)).toHaveText(/Tauko/, { timeout: 20000 });
  type Sample = { ms: number; b: number; g: number; v: number; paused: boolean };
  const measure = (until: number) => page.evaluate(async until => {
    const [backing, guitar, vocals] = Array.from(document.querySelectorAll<HTMLAudioElement>('.song-player audio'));
    const samples: Sample[] = [];
    const started = performance.now();
    // Kelauksen ja käynnistyksen vakiintuminen (tahdistimen STARTUP_SETTLE_MS = 1,5 s) ennen mittausta.
    while (performance.now() - started < 1600) await new Promise(resolve => setTimeout(resolve, 50));
    while (performance.now() - started < 9000) {
      samples.push({ ms: performance.now(), b: backing.currentTime, g: guitar.currentTime, v: vocals.currentTime,
        paused: backing.paused || guitar.paused || vocals.paused });
      if (backing.currentTime >= until) break;
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    return samples;
  }, until);
  // Varasoittimella ei ole paloja: jatkuvuus = taustaraidan (soittimen aikajanan) tasainen eteneminen sauman kohdalla.
  const check = (samples: Sample[], seam: number) => {
    expect(samples.length).toBeGreaterThan(5);
    expect(samples[0].b, `mittaus alkaa ennen ${seam} s`).toBeLessThan(seam);
    expect(samples[samples.length - 1].b, `mittaus ylittää ${seam} s`).toBeGreaterThan(seam + 0.3);
    expect(samples.some(s => s.paused), 'kaikki raidat soivat').toBe(false);
    for (let i = 1; i < samples.length; i++) {
      const a = samples[i - 1], b = samples[i];
      expect(b.b, 'taustaraita ei palaa taaksepäin').toBeGreaterThanOrEqual(a.b);
      expect(b.b - a.b, 'taustaraita ei hyppää eteenpäin').toBeLessThanOrEqual((b.ms - a.ms) / 1000 + 0.1);
    }
    const first = samples[0], last = samples[samples.length - 1];
    const speed = (last.b - first.b) / ((last.ms - first.ms) / 1000);
    expect(speed, 'toistonopeus').toBeGreaterThan(0.97);
    expect(speed, 'toistonopeus').toBeLessThan(1.03);
    // Raitojen ero taustaan kirjataan liitteeseen (mediaelementtien tahdistus on varasoittimen tunnettu rajoite, issue #9).
    return { seam, speed, maxGuitar: Math.max(...samples.map(s => Math.abs(s.g - s.b))), maxVocals: Math.max(...samples.map(s => Math.abs(s.v - s.b))) };
  };
  await slider(page).fill('8');
  const at10 = await measure(11);
  const r10 = check(at10, 10);
  await slider(page).fill('18');
  const at20 = await measure(21);
  const r20 = check(at20, 20);
  await playButton(page).click();
  await testInfo.attach('l5-varasoitin.json', { contentType: 'application/json', body: JSON.stringify({ tulokset: [r10, r20], at10, at20 }, null, 1) });
  const d2 = await page.evaluate(() => ({ hook: '__kappaleD1' in window, sources: (window as unknown as TestWindow).__saumat.sources.length }));
  expect(d2, 'varasoitin ei käytä D2:ta eikä AudioBufferSource-paloja').toEqual({ hook: false, sources: 0 });
});
