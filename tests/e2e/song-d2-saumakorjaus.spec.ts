import { test, expect, type Page } from '@playwright/test';

import { attachSeamRecorder, samplePositions } from './fixtures/d2-saumat';
import { analyze, FORBIDDEN, GRID, open, playButton, POOL_LIMIT_BYTES, RATES, reach, sample, setLabel, setProbe, slider, snapshot,
  SONG_SECONDS, waitStatus, warmUp, type TestWindow } from './fixtures/d2-saumat-sivu';

/**
 * #225 / L5.2: D2:n saumavikojen V1/V2 korjauksen regressiosuoja (docs/qa/225-l52-saumakorjaus/).
 *
 * V1 (Firefox): pala, joka ajastetaan alle 1024 kehystä ennen alkuaan, menettää alustaan jopa 1024 kehystä ilman
 * ilmoitusta. V2: kelaus juuri ennen palan loppua jätti seuraavan palan purulle vain osuuden ja aloitusviiveen verran
 * aikaa (alivuoto). Korjaus purkaa seuraavan palan ennen aloitusta, jos ensimmäinen osuus soisi alle PREPARE_SECONDS.
 *
 * Jokainen ajastettu pala tarkistetaan: ennakko ≥ 1024 kehystä (kaikki selaimet), kehysjatkuvuus, sisältö koko MP3:n
 * erillistä purkua vasten ja saumojen todellinen renderöity ääni (fixtures/d2-saumat.ts). Alkuperäisen 9,95 s:n
 * kelauskokeen (L5 c) lisäksi V1 ja V2 toistetaan deterministisesti: purku valmistuu vasta juuri ennen saumaa (V1)
 * tai hitaasti (V2). Selainemulaatio ei korvaa fyysistä laite- eikä kuuntelukoetta.
 */

const levels = (page: Page) => snapshot(page).then(state => state!.levels);
const startsSinceSeek = (events: string[]) => events.slice(events.lastIndexOf('kelaus')).filter(kind => kind === 'soitto').length;

for (const rate of RATES) {
  const name = rate === 48000 ? '48 kHz' : '44,1 kHz';
  const grid = GRID[rate];

  test.describe(`L5.2 D2-saumakorjaus ${name}`, () => {
    test(`g1 ${name}: V1 – kelaus 9,95 s, seuraavan palan purku valmistuu vasta 18 ms ennen saumaa: ei myöhäistä ajastusta`, async ({ page }, testInfo) => {
      await open(page, rate);
      await warmUp(page, rate);
      await playButton(page).click();
      await expect(playButton(page)).toHaveText(/Tauko/);
      // Alkuperäinen toteutus ajastaa 50 ms:n osuuden ja purkaa seuraavan palan vasta sitten: purku pidätetään 18 ms:ään
      // ennen saumaa, jolloin pala ajastuu ~10 ms (~500 kehystä) etukäteen. Firefox kadottaa tällöin palan alun (V1).
      await setProbe(page, { decodeHold: { seamOffsetMs: -18, withinMs: 1000 } });
      const sampled = await page.evaluate(samplePositions, { until: 11, intervalMs: 50, timeoutMs: 8000, seek: 9.95, label: 'g1' });
      expect(sampled.reached, 'kohta saavutti 11 s').toBe(true);
      await playButton(page).click();
      const result = await analyze(page, testInfo, [{ label: 'g1', start: 9.95, seams: [10] }], [{ label: 'g1', ...sampled }]);
      expect(result.failures).toEqual([]);
      for (const kind of FORBIDDEN) expect(result.events, kind).not.toContain(kind);
    });

    test(`g2 ${name}: V2 – kelaus 9,95 s hitaalla purulla (+300 ms) ja kitaran kytkentä odotuksen aikana`, async ({ page }, testInfo) => {
      await open(page, rate);
      await warmUp(page, rate);
      await playButton(page).click();
      await expect(playButton(page)).toHaveText(/Tauko/);
      // Alkuperäinen toteutus soittaa 50 ms ja jää odottamaan purkua: saumaan tulee ~300 ms:n alivuoto (V2).
      await setProbe(page, { decodeDelayMs: 300 });
      const sampling = page.evaluate(samplePositions, { until: 11, intervalMs: 50, timeoutMs: 8000, seek: 9.95, label: 'g2' });
      await page.getByRole('checkbox', { name: 'Kitara kuuluu' }).uncheck();
      const sampled = await sampling;
      expect(sampled.reached, 'kohta saavutti 11 s').toBe(true);
      await expect.poll(() => levels(page), { timeout: 2000 }).toEqual([0.85, 0, 0.78]);
      await playButton(page).click();
      const result = await analyze(page, testInfo, [{ label: 'g2', start: 9.95, seams: [10] }], [{ label: 'g2', ...sampled }]);
      expect(result.failures).toEqual([]);
      for (const kind of FORBIDDEN) expect(result.events, kind).not.toContain(kind);
      expect(startsSinceSeek(result.events), 'kytkentä ei käynnistänyt soittoa uudelleen').toBe(1);
    });

    test(`g3 ${name}: toistuvat nopeat kelaukset sekä tauko ja jatko saumojen lähellä – ei alivuotoa, allas ≤ 4 paikkaa`, async ({ page }, testInfo) => {
      await open(page, rate);
      await warmUp(page, rate);
      await playButton(page).click();
      await expect(playButton(page)).toHaveText(/Tauko/);
      const ops = await page.evaluate(async () => {
        const w = window as unknown as TestWindow;
        const { player } = w.__kappaleD1;
        const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
        w.__saumat.label = 'g3-valiaika';
        for (const at of [9.9, 9.97, 19.95, 9.99, 29.96]) { player.seek(at); await wait(40); }
        const button = document.querySelector('.song-play') as HTMLButtonElement;
        for (let i = 0; i < 2; i++) { button.click(); await wait(60); button.click(); await wait(60); }
        return { playing: player.playing };
      });
      expect(ops.playing, 'viimeinen jatko soittaa').toBe(true);
      const sampled = await page.evaluate(samplePositions, { until: 10.6, intervalMs: 50, timeoutMs: 8000, seek: 9.95, label: 'g3' });
      expect(sampled.reached, 'kohta saavutti 10,6 s').toBe(true);
      await playButton(page).click();
      const result = await analyze(page, testInfo, [{ label: 'g3', start: 9.95, seams: [10] }], [{ label: 'g3', ...sampled }]);
      expect(result.failures).toEqual([]);
      for (const kind of FORBIDDEN) expect(result.events, kind).not.toContain(kind);
      expect(result.allasTavut, 'allas enintään 4 paikkaa').toBeLessThanOrEqual(POOL_LIMIT_BYTES);
    });

    test(`g4 ${name}: loopin raja – kelaus 0,05 s ennen kappaleen loppua, loopin alku ei altaassa, hidas purku`, async ({ page }, testInfo) => {
      await open(page, rate);
      await warmUp(page, rate);
      await page.getByRole('checkbox', { name: 'Soita looppina' }).check();
      await playButton(page).click();
      await expect(playButton(page)).toHaveText(/Tauko/);
      // Neljä kaukaista kohtaa täyttävät altaan, jolloin loopin alku (pala 0–10 s) poistuu siitä.
      for (const at of [50, 80, 110, 140]) {
        await page.evaluate(value => (window as unknown as TestWindow).__kappaleD1.player.seek(value), at);
        await reach(page, at + 0.2);
      }
      await setProbe(page, { decodeDelayMs: 200 });
      const duration = (await snapshot(page))!.duration;
      expect(Math.abs(duration - SONG_SECONDS), 'kappaleen kesto').toBeLessThan(0.01);
      const sampled = await page.evaluate(samplePositions, { until: 0.6, afterWrap: true, intervalMs: 50, timeoutMs: 8000, seek: duration - 0.05, label: 'g4' });
      expect(sampled.reached, 'loopin kierto ja kohta 0,6 s').toBe(true);
      await playButton(page).click();
      const result = await analyze(page, testInfo, [{ label: 'g4', start: duration - 0.05, seams: [0] }], [{ label: 'g4', ...sampled }]);
      expect(result.failures).toEqual([]);
      for (const kind of FORBIDDEN) expect(result.events, kind).not.toContain(kind);
    });

    test(`g5 ${name}: kappaleen loppu ilman looppia – kelaus 0,05 s ennen loppua soi loppuun ja pysähtyy kehystarkasti`, async ({ page }, testInfo) => {
      await open(page, rate);
      await warmUp(page, rate);
      await playButton(page).click();
      await expect(playButton(page)).toHaveText(/Tauko/);
      const duration = (await snapshot(page))!.duration;
      const sampled = await page.evaluate(samplePositions, { until: duration, intervalMs: 50, timeoutMs: 8000, seek: duration - 0.05, label: 'g5' });
      expect(sampled.reached, 'kappale soi loppuun').toBe(true);
      await expect(playButton(page)).toHaveText(/Soita kappale/);
      const state = (await snapshot(page))!;
      expect(state).toMatchObject({ playing: false, position: duration });
      // Renderöity loppu tarkistetaan, kun pysäytyksen jälkeistä ääntä on nauhurissa.
      await page.waitForTimeout(200);
      const result = await analyze(page, testInfo, [{ label: 'g5', start: duration - 0.05, seams: [], end: true }], [{ label: 'g5', ...sampled }]);
      expect(result.failures).toEqual([]);
      expect(result.events).toContain('loppu');
      for (const kind of FORBIDDEN) expect(result.events, kind).not.toContain(kind);
    });

    test(`g6 ${name}: sovellusvaihto juuri ennen saumaa – uusi äänikonteksti jatkaa samasta kohdasta ja todellinen sauma on jatkuva`, async ({ page }, testInfo) => {
      test.setTimeout(60000);
      await page.addInitScript(() => {
        const w = window as unknown as { __piilossa?: boolean };
        Object.defineProperty(document, 'hidden', { configurable: true, get: () => w.__piilossa === true });
        Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (w.__piilossa ? 'hidden' : 'visible') });
      });
      await open(page, rate);
      await warmUp(page, rate);
      await slider(page).fill('9.5');
      await setLabel(page, 'g6-alku');
      await playButton(page).click();
      await reach(page, 9.9);
      // Sivu piiloutuu (sovellusvaihto), kun kohta ohittaa 9,97 s.
      await page.evaluate(async target => {
        const w = window as unknown as TestWindow & { __piilossa: boolean; __vanhaKonteksti: AudioContext };
        const { context, player } = w.__kappaleD1;
        const yieldTask = () => new Promise(resolve => { const channel = new MessageChannel(); channel.port1.onmessage = resolve; channel.port2.postMessage(0); });
        const started = performance.now();
        while (player.position(context.currentTime) < target && performance.now() - started < 3000) await yieldTask();
        w.__vanhaKonteksti = context;
        w.__piilossa = true;
        document.dispatchEvent(new Event('visibilitychange'));
      }, 9.97);
      await page.waitForTimeout(500);
      await page.evaluate(() => { (window as unknown as { __piilossa: boolean }).__piilossa = false; document.dispatchEvent(new Event('visibilitychange')); });
      await expect(playButton(page)).toHaveText(/Soita kappale/);
      const saved = (await snapshot(page))!.position;
      expect(saved, 'esiehto: sovellusvaihto sauman lähellä').toBeGreaterThanOrEqual(9.9);
      expect(saved, 'esiehto: sovellusvaihto sauman lähellä').toBeLessThan(10.2);
      await setLabel(page, 'g6');
      const startPerf = await page.evaluate(() => performance.now());
      await playButton(page).click();
      // Nauhuri kytketään uuteen kontekstiin, kun uusi istunto on soinut 0,3 s (kuten muissa testeissä käynnissä olevaan
      // kontekstiin): WebKitin juuri luodussa kontekstissa nauhurin kehysnumerointi hyppäsi mitatusti yhden jakson (128)
      // liikaa. Renderöinti tarkistetaan 250 ms:n kuluttua kytkennästä; ajoitus ja sisältö kaikista saumoista.
      await page.waitForFunction(at => {
        const w = window as unknown as TestWindow & { __vanhaKonteksti: AudioContext };
        return w.__kappaleD1 && w.__kappaleD1.context !== w.__vanhaKonteksti && w.__kappaleD1.player.playing && w.__kappaleD1.player.position() >= at;
      }, Math.min(saved + 0.3, 10.3), { timeout: 20000, polling: 10 });
      await page.evaluate(attachSeamRecorder, 30);
      await page.waitForTimeout(250);
      const recordedFrom = await page.evaluate(async () => ((await (window as unknown as TestWindow).__saumat.recorder.dump([])) as unknown as { end: number }).end);
      // Uusi soitin purkaa latauksessa palan 0–10 s. Jatko ennen 10 s:ia käyttää sen loppua ja esivalmistelua (saumat
      // 10 ja 20 s). Jos sovellusvaihto osui 10 s:iin tai yli (kuormitettu kone), uusi pala puretaan jatkokohdasta.
      const start = Math.round(saved * 48000 / grid) * grid;
      const seams = start < 480000 ? [10, 20] : [(start + 480000) / 48000];
      const sampled = await page.evaluate(samplePositions, { until: Math.max(...seams) + 0.6, intervalMs: 50, timeoutMs: 20000 });
      expect(sampled.reached, `uusi konteksti soitti saumojen ${seams.join(', ')} s yli`).toBe(true);
      await playButton(page).click();
      const result = await analyze(page, testInfo, [{ label: 'g6', start: saved, startTolerance: grid, seams, renderFromFrame: recordedFrom }],
        [{ label: 'g6', samples: sampled.samples, startPerf }]);
      expect(result.failures).toEqual([]);
      const after = result.events.slice(result.events.lastIndexOf('lataus-alku'));
      for (const kind of FORBIDDEN) expect(after, kind).not.toContain(kind);
    });

    test(`g7 ${name}: hidas yhteys – kelaus 9,95 s, kun seuraavan palan tavut puuttuvat: odotus näkyy eikä kohta etene hiljaa`, async ({ page }, testInfo) => {
      await open(page, rate, { gateSeconds: 17.5, songSeconds: SONG_SECONDS });
      await warmUp(page, rate);
      await playButton(page).click();
      await expect(playButton(page)).toHaveText(/Tauko/);
      const held = await page.evaluate(samplePositions, { until: 10.001, intervalMs: 50, timeoutMs: 1500, seek: 9.95, label: 'g7' });
      expect(held.reached, 'kohta ei saa edetä sauman yli ilman ääntä').toBe(false);
      expect(Math.max(...held.samples.map(s => s.p)), 'kohta pysyy saumassa').toBeLessThanOrEqual(10);
      expect((await snapshot(page))!).toMatchObject({ playing: true, waiting: true });
      await expect(waitStatus(page)).toBeVisible();
      await page.evaluate(() => (window as unknown as TestWindow).__saumat.gate!.release());
      const resumed = await sample(page, 10.5);
      expect(resumed.reached, 'toisto jatkui tavujen saavuttua').toBe(true);
      await expect(waitStatus(page)).toBeHidden();
      await playButton(page).click();
      const result = await analyze(page, testInfo, [{ label: 'g7', start: 9.95, seams: [10], allowWaitGap: true }],
        [{ label: 'g7', samples: [...held.samples, ...resumed.samples], startPerf: held.startPerf }]);
      expect(result.failures).toEqual([]);
      expect(result.events).toEqual(expect.arrayContaining(['odottaa-latausta', 'lataus-ehti']));
      // Puuttuvia tavuja ei odoteta hiljaa ennen aloitusta: verkko-odotus näkyy käyttäjälle.
      expect(result.events, 'ei esivalmistelua puuttuvista tavuista').not.toContain('esivalmistelu');
      for (const kind of ['virhe', 'pala-lyhyt', 'allas-taynna']) expect(result.events, kind).not.toContain(kind);
    });

    test(`g8 ${name}: verkkovirhe kelauksen odotuksessa – virhe näkyy, kohta säilyy ja Soita jatkaa saumattomasti`, async ({ page }, testInfo) => {
      await open(page, rate, { gateSeconds: 17.5, songSeconds: SONG_SECONDS });
      await warmUp(page, rate);
      await playButton(page).click();
      await expect(playButton(page)).toHaveText(/Tauko/);
      await page.evaluate(async () => {
        const w = window as unknown as TestWindow;
        w.__saumat.label = 'g8-alku';
        w.__kappaleD1.player.seek(9.95);
        await new Promise(resolve => setTimeout(resolve, 20));
        w.__saumat.gate!.fail();
      });
      await expect(page.getByRole('alert')).toHaveText(/Toisto keskeytyi.*Paina Soita uudelleen/, { timeout: 5000 });
      await expect(playButton(page)).toHaveText(/Soita kappale/);
      const failed = (await snapshot(page))!;
      expect(failed).toMatchObject({ playing: false, state: 'virhe' });
      expect(failed.position).toBeGreaterThanOrEqual(9.95 - 1e-9);
      expect(failed.position).toBeLessThan(10);
      await page.evaluate(() => (window as unknown as TestWindow).__saumat.gate!.release());
      // Painallus ja ensimmäinen näyte samassa sivukutsussa: sauma on vain ~50 ms jatkokohdan jälkeen.
      const resumed = await page.evaluate(samplePositions, { until: 10.5, intervalMs: 20, timeoutMs: 15000, label: 'g8', click: '.song-play' });
      expect(resumed.reached, 'uusi Soita jatkoi sauman yli').toBe(true);
      await expect(playButton(page)).toHaveText(/Tauko/);
      await expect(page.getByRole('alert')).toHaveCount(0);
      await playButton(page).click();
      const result = await analyze(page, testInfo, [{ label: 'g8', start: failed.position, startTolerance: grid, seams: [10] }],
        [{ label: 'g8', ...resumed }]);
      expect(result.failures).toEqual([]);
      const after = result.events.slice(result.events.lastIndexOf('lataus-alku'));
      for (const kind of FORBIDDEN) expect(after, `${kind} uuden latauksen jälkeen`).not.toContain(kind);
    });
  });
}
