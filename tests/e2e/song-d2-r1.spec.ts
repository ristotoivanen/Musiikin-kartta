import { test, expect, type Page, type TestInfo } from '@playwright/test';

import { analyzeSeams, attachSeamRecorder, samplePositions, type SessionSpec } from './fixtures/d2-saumat';
import { open, playButton, reach, RATES, RENDER_TOLERANCE, setLabel, setProbe, slider, snapshot, SONG_SECONDS, TOLERANCE, URLS,
  waitStatus, warmUp, type Analysis, type Positions, type TestWindow } from './fixtures/d2-saumat-sivu';

/**
 * #225 / L5.3: R1:n pysyvä regressiosuoja (docs/qa/225-l53-r1-ajastus/README.md).
 *
 * R1 (docs/qa/225-r1-tutkimus/): kun seuraavan palan purku valmistuu juuri ennen saumaa, soitin ajastaa sen jatkopalaksi
 * samaan kehykseen, johon edellinen pala päättyy. Jos äänigraafi on jo renderöinyt sen kohdan, alku jää soimatta tai
 * siirtyy ilman ilmoitusta (Firefox: hiljainen 17–21 ms:n katko). R1-A ajastaa tällaisen palan tuoreena aloituksena
 * (ilmoitettu alivuoto), kun ennakko on alle kellon havaitun käyttäytymisen mukaisen rajan.
 *
 * Pakollinen invariantti kaikissa selaimissa, taajuuksilla ja kuormissa: ei yhtään hiljaista äänivirhettä. Jokaisen
 * sauman renderöity ääni (AudioWorklet-nauhuri) on täsmälleen ajastettu malli: saumaton tai ilmoitettu alivuoto, jonka
 * jälkeen toisto jatkuu oikeasta kohdasta, sisältöä ei katoa eikä toistu, raidat pysyvät samassa kehyksessä,
 * toistokohta ja näytön aika vastaavat ääntä ja verkko-odotuksesta kerrotaan käyttäjälle.
 *
 * Tarpeettomat katkokset: suoralla kellolla (muuttuu saman tehtävän aikana; Chromium ja WebKit mitatusti) alivuoto on
 * sallittu vain, jos ennakko oli alle soittimen mittaaman renderöintipurskeen + 2 × 128 kehystä (vähintään 256).
 * Kellon laji mitataan testissä erikseen samalla menetelmällä, eikä testi tunnista selainta nimeltä.
 *
 * #225 A1/A2 (WebKit, avoin; docs/qa/225-l54-valjas/README.md): yksi lähde pudottaa yhden 128 kehyksen jakson ja jää
 * 128 kehystä jälkeen palan loppuun. Nykyiset rajat hylkäävät sen. Hylkäys on portin hylkäys: sitä ei hyväksytä
 * uusinnalla, vaan se kirjataan issueen #225.
 */
const RENDER_QUANTUM = 128;
const LATE_FRAMES = 256;
/** Purun valmistuminen ennen saumaa (ms). R1-tutkimuksessa Firefoxin hiljaiset virheet 10–40 ms:ssä, kuormassa kaikilla. */
const NETWORK_LEADS_MS = [100, 60, 40, 25, 12, 6, 2];
type PlayerEvent = { kind: string; ennakko?: number; raja?: number; kello?: string; kilpailu?: boolean; laji?: string; [key: string]: unknown };
type R1Window = TestWindow & { __kappaleD1: { player: { clockKind: string | null; clockBurst: number | null; audiblePosition(): number } } };
/** Suoran kellon raja soittimen mittaamasta purskeesta (sama kaava kuin soittimessa). */
const liveLimit = (burst: number | null) => Math.max(LATE_FRAMES, (burst ?? RENDER_QUANTUM) + 2 * RENDER_QUANTUM);

/** Kellon laji testin omalla mittauksella: muuttuuko currentTime 60 ms:n synkronisen luvun aikana (kello käy). */
async function measureClockKind(page: Page): Promise<'suora' | 'tilannekuva' | 'ei kayntia'> {
  return page.evaluate(async () => {
    const { context } = (window as unknown as TestWindow).__kappaleD1;
    const base = context.currentTime, waited = performance.now();
    while (context.currentTime === base && performance.now() - waited < 500) await new Promise(resolve => setTimeout(resolve, 1));
    if (context.currentTime === base) return 'ei kayntia' as const;
    const clock = context.currentTime, spun = performance.now();
    while (performance.now() - spun < 60) if (context.currentTime !== clock) return 'suora' as const;
    return 'tilannekuva' as const;
  });
}

/**
 * Esiehto: seuraavan palan purku oli pidätyksen alainen (kaikki 3 raitaa). Kuormassa purku voi valmistua luonnostaan
 * vasta tavoitehetken jälkeen; silloin sauma päätetään vielä lyhyemmällä ennakolla (tai sen jälkeen), mikä on sama koe.
 */
async function holdPrecondition(page: Page) {
  const { heldDecodes: held, lateHeldDecodes: late } = await page.evaluate(() => (window as unknown as TestWindow).__saumat);
  expect(held + late, `esiehto: purku pidätettiin tai valmistui tavoitehetken jälkeen (pidätetty ${held}, myöhässä ${late})`).toBeGreaterThanOrEqual(3);
  return { pidatetyt: held, myohassa: late };
}

const playerEvents = (page: Page) => page.evaluate(() => (window as unknown as TestWindow).__kappaleD1.player.events as PlayerEvent[]);

/**
 * Analyysi ja R1:n väitteet yhdelle istunnolle. Valjaan ennakkoraja on yksi renderöintijakso (128 kehystä): lyhyen
 * ennakon jatkopala on R1:ssä tarkoituksellinen, ja todellinen ääni ratkaisee (renderöintivertailu).
 */
async function checkR1(page: Page, testInfo: TestInfo, spec: SessionSpec, positions: Positions, options: { notice: boolean; kind: string }) {
  const burst = await page.evaluate(() => (window as unknown as R1Window).__kappaleD1.player.clockBurst);
  const result = await page.evaluate(analyzeSeams, { urls: URLS, sessions: [spec], positions, tolerance: TOLERANCE,
    renderTolerance: RENDER_TOLERANCE, safeLead: RENDER_QUANTUM }) as unknown as Analysis;
  const events = await playerEvents(page);
  const session = result.sessions[0] as unknown as {
    palat: { ennakkoKehyksina: number | null; peruttu: boolean }[]; saumat: { aukkoKehyksina: number }[];
    renderoity: { label: string; worst: number; compared: number }[]; kohta: { worstModel: number }[];
  };
  const underruns = events.filter(event => event.kind === 'alivuoto');
  const gaps = session.saumat.map(seam => seam.aukkoKehyksina);
  const renderWorst = Math.max(0, ...session.renderoity.map(win => win.worst));
  const luokka = result.failures.length ? (underruns.length ? 'muu' : 'HILJAINEN VIRHE tai muu virhe')
    : underruns.length ? 'ilmoitettu alivuoto' : 'saumaton';
  const tulos = { kuorma: process.env.L5_KUORMA ?? '', luokka, kello: options.kind, purske: burst, alivuodot: underruns,
    aukotKehyksina: gaps, renderPahin: renderWorst, ennakot: session.palat.filter(p => !p.peruttu).map(p => p.ennakkoKehyksina),
    pidatetytPurut: result.pidatetytPurut, hylkaysperusteet: result.failures, aloitusviiveMs: (result.sessions[0] as { aloitusviiveMs: number | null }).aloitusviiveMs };
  await testInfo.attach('r1-tulos.json', { contentType: 'application/json', body: JSON.stringify(tulos, null, 1) });
  await testInfo.attach('l5-mittaus.json', { contentType: 'application/json', body: JSON.stringify(result, null, 1) });

  // Ei hiljaisia äänivirheitä: ajoitus, sisältö (ei katoa eikä toistu), raitojen yhteinen kehys, renderöity ääni ja
  // toistokohta (±1 kehys) ovat valjaan tarkistuksia; jokainen poikkeama on hylkäysperuste.
  expect(result.failures, 'R1: renderöity ääni, sisältö, raidat ja toistokohta').toEqual([]);
  for (const kind of ['virhe', 'pala-lyhyt', 'allas-taynna', 'kalibrointi-epaonnistui']) expect(result.events, kind).not.toContain(kind);
  // Alivuoto vain rajan alla, ja suoralla kellolla raja on 256 kehystä (ei tarpeettomia katkoksia).
  for (const event of underruns) {
    expect(event.ennakko!, `alivuodon ennakko alle rajan ${JSON.stringify(event)}`).toBeLessThan(event.raja!);
    // Raja lasketaan purskeesta, jolla soitin päätti (purske voi kasvaa myöhemmin havaitun mukaan).
    if (event.kello === 'suora') expect(event.raja, `suoran kellon raja ${JSON.stringify(event)}`).toBe(liveLimit(event.purske as number));
    // Raitakohtainen tarkistus ei saa ohittaa sisältöä (ohitus vain, jos kello etenisi yli jakson yhden start()-kutsun aikana).
    if (event.kilpailu) expect(event.ohitettu, `raitakohtainen tarkistus ohitti sisältöä ${JSON.stringify(event)}`).toBe(0);
  }
  // Ilmoitetun alivuodon aukko on saumassa (ei päällekkäisyyttä), ja saumaton sauma on aukoton.
  if (!underruns.length) expect(gaps.every(gap => gap === 0), 'saumaton sauma ilman aukkoa').toBe(true);
  else expect(gaps.some(gap => gap > 0), 'ilmoitettu alivuoto näkyy aukkona saumassa').toBe(true);
  // Käyttäjä: ei virheilmoitusta, verkko-odotuksen ilmoitus on poistunut, soitto jatkuu (tarkistetaan ennen pysäytystä).
  if (options.notice) await expect(waitStatus(page)).toBeHidden();
  await expect(page.getByRole('alert')).toHaveCount(0);
  // Omistajan päätös: yksittäisestä lyhyestä alivuodosta ei näytetä ilmoitusta (vain diagnostiikka).
  if (underruns.length < 3 && underruns.every(event => (event.myohassa as number) < 250))
    await expect(page.locator('.song-interruption'), 'lyhyestä yksittäisestä alivuodosta ei ilmoitusta').toHaveCount(0);
  return { result, events, underruns, luokka };
}

/** Näytön aika (mm:ss) vastaa soittimen kuuluvaa kohtaa (päivitys ≥ 4 krt/s). Kutsutaan soiton aikana. */
async function checkDisplay(page: Page) {
  const shown = await page.evaluate(() => {
    const { player } = (window as unknown as R1Window).__kappaleD1;
    const text = document.querySelector('.song-time')?.textContent ?? '';
    const [m, s] = text.split('/')[0].trim().split(':').map(Number);
    return { text, seconds: m * 60 + s, audible: player.audiblePosition(), position: (window as unknown as TestWindow).__kappaleD1.player.position() };
  });
  expect(shown.seconds, `näytön aika ${shown.text} vs. kuuluva kohta ${shown.audible}`).toBeGreaterThanOrEqual(Math.floor(shown.audible - 0.35));
  expect(shown.seconds, `näytön aika ${shown.text} vs. soittimen kohta ${shown.position}`).toBeLessThanOrEqual(Math.floor(shown.position));
}

/** Kellon laji: soittimen mittaus vastaa testin omaa mittausta (koe ajetaan ensimmäisen tuoreen aloituksen jälkeen). */
async function checkClockKind(page: Page) {
  const measured = await measureClockKind(page);
  expect(measured, 'esiehto: äänikonteksti käy').not.toBe('ei kayntia');
  await page.waitForFunction(() => (window as unknown as R1Window).__kappaleD1.player.clockKind !== null, undefined, { timeout: 3000 });
  const kind = await page.evaluate(() => (window as unknown as R1Window).__kappaleD1.player.clockKind);
  expect(kind, 'soittimen mittaama kellon laji vastaa testin mittausta').toBe(measured);
  return measured;
}

for (const rate of RATES) {
  const name = rate === 48000 ? '48 kHz' : '44,1 kHz';

  test.describe(`L5.3 R1 ${name}`, () => {
    // Verkko-odotus: palan 10–20 s tavut puuttuvat (portti 17,5 s), soitto 8 s:sta. Portti avataan 9,6 s:ssa, ja purku
    // pidätetään valmistumaan lead ms ennen saumaa (R1-tutkimuksen pyyhkäisy).
    for (const lead of NETWORK_LEADS_MS) {
      test(`r1-verkko ${name}: purku valmis ${lead} ms ennen saumaa verkko-odotuksen jälkeen`, async ({ page }, testInfo) => {
        await open(page, rate, { gateSeconds: 17.5, songSeconds: SONG_SECONDS });
        await warmUp(page, rate);
        await slider(page).fill('8');
        await setLabel(page, 'r1');
        await playButton(page).click();
        const kind = await checkClockKind(page);
        await reach(page, 9.6);
        expect((await snapshot(page))!.waiting, 'esiehto: soitin odottaa palan 10–20 s tavuja').toBe(true);
        await expect(waitStatus(page), 'verkko-odotuksesta kerrotaan käyttäjälle').toBeVisible();
        await setProbe(page, { decodeHold: { seamOffsetMs: -lead, withinMs: 1000 } });
        // Portti avataan ensimmäisen näytteen jälkeen samassa kutsussa (kuormassa erillinen kutsu viivästyi sauman yli).
        const sampled = await page.evaluate(samplePositions, { until: 10.8, intervalMs: 50, timeoutMs: 8000, releaseGate: true });
        expect(sampled.reached, 'soitto jatkui sauman yli').toBe(true);
        await expect(playButton(page)).toHaveText(/Tauko/);
        await checkDisplay(page);
        await playButton(page).click();
        await holdPrecondition(page);
        await checkR1(page, testInfo, { label: 'r1', start: 8, seams: [10], allowWaitGap: true }, [{ label: 'r1', samples: sampled.samples }],
          { notice: true, kind });
      });
    }

    // Raitakohtainen tarkistus (suora kello): seuraavan palan ensimmäisen raidan start()-kutsun jälkeen valjas odottaa,
    // kunnes kello on alle rajan (purske + 2 × 128) palan alun edellä. Soitin jättää muut raidat käynnistämättä, pysäyttää
    // ensimmäisen ennen kuin se soi ja aloittaa palan tuoreena. Renderöity ääni osoittaa, ettei mitään toistu eikä raitojen välille
    // synny eroa. Tilannekuvakellolle ei sovellu: kello ei etene tehtävän aikana, ja odotus viivästäisi start-viestiä.
    test(`r1-kilpailu ${name}: kello etenee kesken jatkopalan start()-kutsujen – ei toistoa, raidat samassa kehyksessä`, async ({ page }, testInfo) => {
      await open(page, rate, { gateSeconds: 17.5, songSeconds: SONG_SECONDS });
      await warmUp(page, rate);
      await slider(page).fill('8');
      await setLabel(page, 'r1r');
      await playButton(page).click();
      const kind = await checkClockKind(page);
      test.skip(kind !== 'suora', 'Tilannekuvakello ei etene saman tehtävän aikana: raitakohtainen tarkistus ei käynnisty.');
      await reach(page, 9.6);
      expect((await snapshot(page))!.waiting, 'esiehto: soitin odottaa palan 10–20 s tavuja').toBe(true);
      const burst = await page.evaluate(() => (window as unknown as R1Window).__kappaleD1.player.clockBurst);
      // Purku valmis 100 ms ennen saumaa: jatkopala päätetään rajan yläpuolella myös kuormassa (40 ms jäi CI:n kuormassa
      // rajan alle, jolloin pala oli tavallinen alivuoto eikä tarkistusta tarvittu).
      await setProbe(page, { decodeHold: { seamOffsetMs: -100, withinMs: 1000 }, stallAfterFirstStart: { lead: liveLimit(burst), maxMs: 500 } });
      const sampled = await page.evaluate(samplePositions, { until: 10.8, intervalMs: 50, timeoutMs: 8000, releaseGate: true });
      expect(sampled.reached, 'soitto jatkui sauman yli').toBe(true);
      await checkDisplay(page);
      await playButton(page).click();
      await holdPrecondition(page);
      const stall = await page.evaluate(() => { const p = (window as unknown as TestWindow).__saumat; return { stalls: p.stalls, lead: p.stallLead, reached: p.stallReached }; });
      expect(stall.stalls, 'esiehto: jatkopala ajastettiin ja valjas odotti sen ensimmäisen raidan jälkeen (ei tuoretta aloitusta)').toBe(1);
      // Kuormitetulla macOS-runnerilla kello ei aina edennyt 200 ms:n odotuksessa: silloin tarkistusta ei voitu laukaista
      // (pala soi saumattomasti). Esiehto erotetaan soittimen väitteistä.
      expect(stall.reached, `esiehto: kello eteni valjaan odotuksessa rajan alle (ennakko ${Math.round(stall.lead)})`).toBe(true);
      const { underruns } = await checkR1(page, testInfo, { label: 'r1r', start: 8, seams: [10], allowWaitGap: true },
        [{ label: 'r1r', samples: sampled.samples }], { notice: true, kind });
      const race = underruns.find(event => event.kilpailu);
      expect(race, 'raitakohtainen tarkistus aloitti palan tuoreena').toBeTruthy();
      expect(race!.raita, 'vain osa raidoista ehdittiin käynnistää').toBeGreaterThanOrEqual(1);
    });

    // Merkittävä katkos (omistajan päätös): purku valmistuu vasta ~1,5 s sauman jälkeen. Hillitty, syytä vastaava
    // tilailmoitus näkyy, soitto jatkuu ja ääni jatkuu oikeasta kohdasta.
    test(`r1-ilmoitus ${name}: merkittävä katkos näyttää hillityn tilailmoituksen ja ääni jatkuu oikeasta kohdasta`, async ({ page }, testInfo) => {
      test.setTimeout(45000);
      await open(page, rate);
      await warmUp(page, rate);
      await slider(page).fill('5');
      await setLabel(page, 'r1i');
      await setProbe(page, { decodeDelayMs: 6500 });
      await playButton(page).click();
      const kind = await checkClockKind(page);
      const sampled = await page.evaluate(samplePositions, { until: 12, intervalMs: 50, timeoutMs: 15000 });
      expect(sampled.reached, 'soitto jatkui katkoksen jälkeen').toBe(true);
      const notice = page.locator('.song-interruption');
      await expect(notice).toHaveAttribute('role', 'status');
      await expect(notice).toHaveText('Toisto katkesi hetkeksi, koska laite ei ehtinyt valmistella ääntä ajoissa.');
      await expect(playButton(page)).toHaveText(/Tauko/);
      await playButton(page).click();
      const result = await page.evaluate(analyzeSeams, { urls: URLS, sessions: [{ label: 'r1i', start: 5, seams: [10], allowWaitGap: true }],
        positions: [{ label: 'r1i', samples: sampled.samples }], tolerance: TOLERANCE, renderTolerance: RENDER_TOLERANCE, safeLead: RENDER_QUANTUM }) as unknown as Analysis;
      await testInfo.attach('l5-mittaus.json', { contentType: 'application/json', body: JSON.stringify({ ...result, kello: kind }, null, 1) });
      expect(result.failures, 'katkoksen jälkeen: sisältö, raidat, renderöity ääni ja toistokohta').toEqual([]);
      const events = await playerEvents(page);
      const [underrun] = events.filter(event => event.kind === 'alivuoto');
      expect(underrun, 'alivuoto kirjattiin diagnostiikkaan').toMatchObject({ verkko: false });
      expect(underrun.myohassa as number).toBeGreaterThanOrEqual(250);
      await expect(page.getByRole('alert')).toHaveCount(0);
    });

    // Purku juuri ennen saumaa ilman verkko-odotusta: soitto 8,5 s:sta, seuraavan palan purku pidätetään.
    for (const lead of [40, 12, 4]) {
      test(`r1-purku ${name}: seuraavan palan purku valmis ${lead} ms ennen saumaa ilman verkko-odotusta`, async ({ page }, testInfo) => {
        await open(page, rate);
        await warmUp(page, rate);
        await slider(page).fill('8.5');
        await setLabel(page, 'r1p');
        await setProbe(page, { decodeHold: { seamOffsetMs: -lead, withinMs: 3000 } });
        await playButton(page).click();
        const kind = await checkClockKind(page);
        const sampled = await page.evaluate(samplePositions, { until: 10.8, intervalMs: 50, timeoutMs: 8000 });
        expect(sampled.reached, 'soitto jatkui sauman yli').toBe(true);
        await checkDisplay(page);
        await playButton(page).click();
        await holdPrecondition(page);
        await checkR1(page, testInfo, { label: 'r1p', start: 8.5, seams: [10], allowWaitGap: true }, [{ label: 'r1p', samples: sampled.samples }],
          { notice: false, kind });
      });
    }

    // Kappaleen loppu ja loopin raja: altaan täyttö kaukaisilla kohdilla, jolloin palat puretaan (L5.2 g4/g5).
    for (const loop of [false, true]) {
      for (const lead of [40, 4]) {
        const what = loop ? 'r1-loop' : 'r1-loppu';
        test(`${what} ${name}: ${loop ? 'loopin alun' : 'viimeisen palan'} purku valmis ${lead} ms ennen saumaa`, async ({ page }, testInfo) => {
          await open(page, rate);
          await warmUp(page, rate);
          if (loop) await page.getByRole('checkbox', { name: 'Soita looppina' }).check();
          await playButton(page).click();
          await expect(playButton(page)).toHaveText(/Tauko/);
          const kind = await checkClockKind(page);
          for (const at of [50, 80, 110, 140]) {
            await page.evaluate(value => (window as unknown as TestWindow).__kappaleD1.player.seek(value), at);
            await reach(page, at + 0.2);
          }
          const duration = (await snapshot(page))!.duration;
          expect(Math.abs(duration - SONG_SECONDS), 'kappaleen kesto').toBeLessThan(0.01);
          // Pala puretaan kelauskohdasta (10 s). Loop: viimeinen osuus (alle 10 s) ja loopin alku puretaan. Ilman looppia
          // pala 201–211 s puretaan ensin, ja kelaus sen loppuun (209,5 s) jättää sauman 211 s ja kappaleen lopun.
          if (!loop) {
            await page.evaluate(value => (window as unknown as TestWindow).__kappaleD1.player.seek(value), 201);
            await reach(page, 201.2);
          }
          const from = loop ? duration - 1.5 : 209.5;
          await setProbe(page, { decodeHold: { seamOffsetMs: -lead, withinMs: 3000 } });
          const sampled = await page.evaluate(samplePositions, loop
            ? { until: 0.6, afterWrap: true, intervalMs: 50, timeoutMs: 8000, seek: from, label: what }
            : { until: duration, intervalMs: 50, timeoutMs: 8000, seek: from, label: what });
          expect(sampled.reached, loop ? 'loopin kierto ja kohta 0,6 s' : 'kappale soi loppuun').toBe(true);
          if (loop) {
            await checkDisplay(page);
            await playButton(page).click();
          } else await expect(playButton(page)).toHaveText(/Soita kappale/);
          await holdPrecondition(page);
          const { events } = await checkR1(page, testInfo, { label: what, start: from, seams: loop ? [0] : [211], allowWaitGap: true, end: !loop },
            [{ label: what, ...sampled }], { notice: false, kind });
          if (!loop) expect(events.map(event => event.kind), 'kappale päättyi').toContain('loppu');
        });
      }
    }

    // Nopeat kelaukset verkko-odotuksen aikana: hylätyt odotukset eivät jää voimaan, ja viimeisen kelauksen sauma
    // päätetään tuoreella kellolla.
    test(`r1-kelaukset ${name}: nopeat kelaukset verkko-odotuksen aikana, purku valmis 12 ms ennen saumaa`, async ({ page }, testInfo) => {
      await open(page, rate, { gateSeconds: 17.5, songSeconds: SONG_SECONDS });
      await warmUp(page, rate);
      await slider(page).fill('8');
      await playButton(page).click();
      const kind = await checkClockKind(page);
      await reach(page, 9.0);
      for (const at of [9.3, 8.7, 9.45, 9.1]) await page.evaluate(value => (window as unknown as TestWindow).__kappaleD1.player.seek(value), at);
      await setLabel(page, 'r1k');
      await page.evaluate(value => (window as unknown as TestWindow).__kappaleD1.player.seek(value), 9.4);
      await reach(page, 9.6);
      expect((await snapshot(page))!.waiting, 'esiehto: soitin odottaa palan 10–20 s tavuja').toBe(true);
      await expect(waitStatus(page)).toBeVisible();
      await setProbe(page, { decodeHold: { seamOffsetMs: -12, withinMs: 1000 } });
      const sampled = await page.evaluate(samplePositions, { until: 10.8, intervalMs: 50, timeoutMs: 8000, releaseGate: true });
      expect(sampled.reached).toBe(true);
      await checkDisplay(page);
      await playButton(page).click();
      await checkR1(page, testInfo, { label: 'r1k', start: 9.4, seams: [10], allowWaitGap: true }, [{ label: 'r1k', samples: sampled.samples }],
        { notice: true, kind });
    });

    // Sovellusvaihto ennen verkko-odotusta: uusi äänikonteksti ja uusi soitin (kellon laji mitataan uudelleen, ei
    // historiaa), jatko samasta kohdasta, ja verkko-odotuksen sauma heti uuden aloituksen jälkeen.
    test(`r1-sovellusvaihto ${name}: sovellusvaihto ja uusi soitin, verkko-odotus ja purku 12 ms ennen saumaa`, async ({ page }, testInfo) => {
      test.setTimeout(60000);
      await page.addInitScript(() => {
        const w = window as unknown as { __piilossa?: boolean };
        Object.defineProperty(document, 'hidden', { configurable: true, get: () => w.__piilossa === true });
        Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (w.__piilossa ? 'hidden' : 'visible') });
      });
      await open(page, rate, { gateSeconds: 17.5, songSeconds: SONG_SECONDS });
      await warmUp(page, rate);
      await slider(page).fill('8');
      await setLabel(page, 'r1s-alku');
      await playButton(page).click();
      await checkClockKind(page);
      await reach(page, 8.3);
      await page.evaluate(() => {
        const w = window as unknown as TestWindow & { __piilossa: boolean; __vanhaKonteksti: AudioContext };
        w.__vanhaKonteksti = w.__kappaleD1.context;
        w.__piilossa = true;
        document.dispatchEvent(new Event('visibilitychange'));
      });
      await page.waitForTimeout(500);
      await page.evaluate(() => { (window as unknown as { __piilossa: boolean }).__piilossa = false; document.dispatchEvent(new Event('visibilitychange')); });
      await expect(playButton(page)).toHaveText(/Soita kappale/);
      const saved = (await snapshot(page))!.position;
      expect(saved, 'esiehto: sovellusvaihto ennen saumaa').toBeGreaterThanOrEqual(8.2);
      expect(saved, 'esiehto: sovellusvaihto ennen saumaa').toBeLessThan(9.2);
      await setLabel(page, 'r1s');
      await playButton(page).click();
      await page.waitForFunction(at => {
        const w = window as unknown as TestWindow & { __vanhaKonteksti: AudioContext };
        return w.__kappaleD1 && w.__kappaleD1.context !== w.__vanhaKonteksti && w.__kappaleD1.player.playing && w.__kappaleD1.player.position() >= at;
      }, saved + 0.3, { timeout: 20000, polling: 10 });
      // Nauhuri uuteen kontekstiin (kuten L5.2 g6); renderöinti tarkistetaan kytkennän jälkeen.
      await page.evaluate(attachSeamRecorder, 30);
      await page.waitForTimeout(250);
      const recordedFrom = await page.evaluate(async () => ((await (window as unknown as TestWindow).__saumat.recorder.dump([])) as unknown as { end: number }).end);
      const kind = await checkClockKind(page);
      await reach(page, 9.6);
      expect((await snapshot(page))!.waiting, 'esiehto: uusi soitin odottaa palan 10–20 s tavuja').toBe(true);
      await expect(waitStatus(page)).toBeVisible();
      await setProbe(page, { decodeHold: { seamOffsetMs: -12, withinMs: 1000 } });
      const sampled = await page.evaluate(samplePositions, { until: 10.8, intervalMs: 50, timeoutMs: 8000, releaseGate: true });
      expect(sampled.reached).toBe(true);
      await checkDisplay(page);
      await playButton(page).click();
      const grid = rate === 48000 ? 1 : 160;
      await checkR1(page, testInfo, { label: 'r1s', start: saved, startTolerance: grid, seams: [10], allowWaitGap: true, renderFromFrame: recordedFrom },
        [{ label: 'r1s', samples: sampled.samples }], { notice: true, kind });
    });
  });
}
