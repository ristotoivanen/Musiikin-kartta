/**
 * #225 / L5.2: saumatestien yhteiset sivuapurit (tests/e2e/song-d2-saumakorjaus.spec.ts) ja hallittu kuormitus.
 *
 * Kuormitus valitaan ympäristömuuttujalla L5_KUORMA (pilkuin erotettuna, oletus: ei kuormaa):
 * - jank: pääsäie varataan 40 ms:ksi 100 ms:n välein kaikissa selaimissa (ajastimet, purun valmistuminen ja ajastus viivästyvät)
 * - cpu4: Chromiumin CDP-suoritinrajoitus 4× (vain Chromium; muissa selaimissa ohitetaan ja kirjataan liitteeseen)
 */
import { expect, type Page, type TestInfo } from '@playwright/test';

import { analyzeSeams, attachSeamRecorder, installSeamProbe, samplePositions, SAFE_LEAD_FRAMES, type SeamProbeOptions, type SessionSpec } from './d2-saumat';

export const SONG = '/kitaraharjoittelija.html?kappale=yksi-sointu-kaksi-askelta-normaali';
const DIR = '/assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-';
export const URLS = { backing: DIR + 'saestys.mp3', guitar: DIR + 'kitara.mp3', vocals: DIR + 'laulu.mp3' };
export const SONG_SECONDS = 212.17;
/** Samat rajat kuin L5:ssä (perusteet docs/qa/225-l5-saumat/menetelma.md). */
export const TOLERANCE = 1e-4;
export const RENDER_TOLERANCE = 1e-6;
export const FORBIDDEN = ['virhe', 'alivuoto', 'pala-lyhyt', 'allas-taynna', 'kalibrointi-epaonnistui'];
export const RATES = [48000, 44100] as const;
export const GRID = { 48000: 1, 44100: 160 } as const;
/** Altaan yläraja: 4 paikkaa × 3 raitaa × 480 000 näytettä × 2 kanavaa × 4 tavua. */
export const POOL_LIMIT_BYTES = 4 * 3 * 480000 * 2 * 4;

export type Hook = { context: AudioContext; player: {
  position(contextTime?: number): number; playing: boolean; state: string; waiting: boolean; seek(at: number): void;
  duration: number; bufferBytes: number; level(track: string): number; events: { kind: string; [key: string]: unknown }[];
} };
export type Probe = { label: string; sources: unknown[]; decodeDelayMs: number; delayedDecodes: number;
  decodeHold: null | { seamOffsetMs: number; withinMs: number }; heldDecodes: number; lateHeldDecodes: number;
  stallAfterFirstStart: null | { lead: number; maxMs: number }; stalls: number; stallLead: number; stallReached: boolean;
  gate: { requests: number; release(): void; fail(): void } | null;
  recorder: { dump(ranges: [number, number][]): Promise<{ out: (Float32Array[] | null)[] }> } };
export type TestWindow = Window & { __kappaleD1: Hook; __saumat: Probe };
export type Positions = { label: string; samples: { t: number; p: number }[]; startPerf?: number }[];

export const playButton = (page: Page) => page.locator('.song-play');
export const slider = (page: Page) => page.getByRole('slider', { name: 'Siirry kappaleessa' });
export const waitStatus = (page: Page) => page.getByRole('status').filter({ hasText: 'Ladataan valittua kohtaa…' });
export const snapshot = (page: Page) => page.evaluate(() => {
  const h = (window as unknown as TestWindow).__kappaleD1;
  return h ? { position: h.player.position(), playing: h.player.playing, state: h.player.state, waiting: h.player.waiting,
    rate: h.context.sampleRate, duration: h.player.duration, events: h.player.events.map(event => event.kind),
    levels: ['backing', 'guitar', 'vocals'].map(track => Math.round(h.player.level(track) * 1000) / 1000) } : null;
});
export const setLabel = (page: Page, label: string) => page.evaluate(value => { (window as unknown as TestWindow).__saumat.label = value; }, label);
export const setProbe = (page: Page, values: Partial<Pick<Probe, 'decodeDelayMs' | 'decodeHold' | 'stallAfterFirstStart'>>) =>
  page.evaluate(next => { Object.assign((window as unknown as TestWindow).__saumat, next); }, values);

/** Odottaa, kunnes soittimen kohta on vähintään at (kysely sivulla). Virheessä kerrotaan soittimen tila ja hälytys. */
export async function reach(page: Page, at: number, timeout = 10000) {
  try {
    await page.waitForFunction(value => (window as unknown as TestWindow).__kappaleD1.player.position() >= value, at, { timeout, polling: 10 });
  } catch (error) {
    const state = await snapshot(page).catch(() => null);
    const alert = await page.getByRole('alert').allTextContents().catch(() => []);
    throw new Error(`Kohta ei saavuttanut ${at} s:ia ${timeout} ms:ssa: ${JSON.stringify({ state: state && { ...state, events: state.events.slice(-12) }, alert })}`, { cause: error });
  }
}

/** Kuormitusvalinta ympäristömuuttujasta (ks. tiedoston alku). Palauttaa luotaimen asetukset. */
export async function withLoad(page: Page, options: SeamProbeOptions): Promise<SeamProbeOptions> {
  const load = (process.env.L5_KUORMA ?? '').split(',').filter(Boolean);
  const result = { ...options };
  if (load.includes('jank')) result.jank = { busyMs: 40, everyMs: 100 };
  // SIM-225 (SIM-0): nauhurista riippumaton varmennus (tutkimus, ei muuta hyväksyntää).
  if (process.env.SIM_RIIPPUMATON === '1') result.riippumaton = true;
  // L5.4 (#225, A3), tutkimuskytkimet. L54_A3_ESILATAUS=0 palauttaa aiemman käytöksen, jossa nauhurin addModule()
  // tehdään soiton aikana. L54_RENDERKUORMA=n lisää renderöintikuormaa. L54_A3_MUTANTTI=kehykset tuottaa
  // deterministisen jättämän (negatiivinen kontrolli).
  if (process.env.L54_A3_ESILATAUS === '0') result.worklettiHeti = false;
  if (process.env.L54_RENDERKUORMA) result.renderKuorma = Number(process.env.L54_RENDERKUORMA);
  if (process.env.L54_A3_MUTANTTI) result.jattamaMutantti = Number(process.env.L54_A3_MUTANTTI);
  if (load.includes('cpu4') && page.context().browser()?.browserType().name() === 'chromium') {
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  }
  return result;
}

export async function open(page: Page, rate: number, options: SeamProbeOptions = {}) {
  await page.addInitScript(installSeamProbe, await withLoad(page, options));
  await page.goto(SONG + (rate === 44100 ? '&naytetaajuus=44100' : ''));
}

/** Ensimmäinen pala puretaan latauksessa. Lyhyt soitto ja tauko, sitten nauhuri kytketään soittimen raitatuloihin. */
export async function warmUp(page: Page, rate: number) {
  await setLabel(page, 'lammittely');
  await playButton(page).click();
  await expect(playButton(page)).toHaveText(/Tauko/, { timeout: 20000 });
  await reach(page, 0.2);
  await playButton(page).click();
  await expect(playButton(page)).toHaveText(/Soita kappale/);
  const recorder = await page.evaluate(attachSeamRecorder, 30);
  expect(recorder.rate, 'äänikontekstin näytetaajuus').toBe(rate);
}

export type Analysis = { failures: string[]; events: string[]; purkuMs: number[]; esivalmisteluMs: number[]; allasTavut: number;
  pidatetytPurut: number; sessions: { aloitusviiveMs: number | null; saumat: { aukkoKehyksina: number }[];
    palat: { ennakkoKehyksina: number | null; peruttu: boolean }[] }[] };

export async function analyze(page: Page, testInfo: TestInfo, sessions: SessionSpec[], positions: Positions = []) {
  const result = await page.evaluate(analyzeSeams, { urls: URLS, sessions, positions, tolerance: TOLERANCE,
    renderTolerance: RENDER_TOLERANCE, safeLead: SAFE_LEAD_FRAMES });
  await testInfo.attach('l5-mittaus.json', { contentType: 'application/json', body: JSON.stringify({ ...result, kuorma: process.env.L5_KUORMA ?? '' }, null, 1) });
  return result as unknown as Analysis;
}

export const sample = (page: Page, until: number, timeoutMs = 8000) =>
  page.evaluate(samplePositions, { until, intervalMs: 50, timeoutMs });
