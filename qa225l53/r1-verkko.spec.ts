import { test, expect } from '@playwright/test';

import { samplePositions } from '../tests/e2e/fixtures/d2-saumat';
import { analyze, open, playButton, reach, RATES, setLabel, setProbe, slider, snapshot, SONG_SECONDS, warmUp,
  type TestWindow } from '../tests/e2e/fixtures/d2-saumat-sivu';

/**
 * #225 R1 (tutkimus, ei yhdistetä; L5.3:n ennen/jälkeen-vertailu, sama koe kuin qa/225-r1-tutkimus): verkko-odotuksen jälkeinen lyhyen ennakon ajastus.
 *
 * Soitin soittaa palaa 8–10 s, ja palan 10–20 s tavut puuttuvat (sivun virtaportti 17,5 s). Portti avataan, kun kohta
 * on 9,6 s; tavut saapuvat heti, ja seuraavan palan purku pidätetään valmistumaan `lead` ms ennen saumaa. Soitin
 * ajastaa palan silloin jatkopalana (ennakko ≥ LATE_FRAMES 256 kehystä) tai myöhästyneenä tuoreena aloituksena.
 * Mitataan ennakko, alivuotoilmoitus, ajastettu aukko ja saumaikkunan renderöity ääni. Testi ei hylkää soitinta:
 * se tarkistaa vain kokeen esiehdot ja kirjaa luokituksen liitteeseen r1-tulos.json.
 */
const LEADS_MS = [60, 40, 25, 18, 12, 8, 6, 4, 2];

for (const rate of RATES) {
  for (const lead of LEADS_MS) {
    test(`R1 ${rate}: purku valmis ${lead} ms ennen saumaa verkko-odotuksen jälkeen`, async ({ page }, testInfo) => {
      await open(page, rate, { gateSeconds: 17.5, songSeconds: SONG_SECONDS });
      await warmUp(page, rate);
      await slider(page).fill('8');
      await setLabel(page, 'r1');
      await playButton(page).click();
      await reach(page, 9.6);
      const before = (await snapshot(page))!;
      expect(before.waiting, 'esiehto: soitin odottaa palan 10–20 s tavuja').toBe(true);
      await setProbe(page, { decodeHold: { seamOffsetMs: -lead, withinMs: 1000 } });
      await page.evaluate(() => (window as unknown as TestWindow).__saumat.gate!.release());
      const sampled = await page.evaluate(samplePositions, { until: 10.8, intervalMs: 50, timeoutMs: 8000 });
      await playButton(page).click();
      const { heldDecodes: pidatetyt, lateHeldDecodes: myohassa } = await page.evaluate(() => (window as unknown as TestWindow).__saumat);
      // L5.3: kuormassa purku voi valmistua luonnostaan vasta tavoitehetken jälkeen (sama koe lyhyemmällä ennakolla).
      const held = pidatetyt + (myohassa ?? 0);
      const result = await analyze(page, testInfo, [{ label: 'r1', start: 8, seams: [10], allowWaitGap: true }],
        [{ label: 'r1', samples: sampled.samples }]);
      const session = result.sessions[0] as unknown as {
        palat: { ennakkoKehyksina: number | null; peruttu: boolean; F: number }[];
        saumat: { aukkoKehyksina: number }[];
        renderoity: { label: string; worst: number; worstInfo?: { jaannos?: { alku: number; loppu: number } } }[];
      };
      const pieces = session.palat.filter(p => !p.peruttu);
      const next = pieces[1];
      const seamWindows = session.renderoity.filter(w => w.label !== 'alku');
      const renderWorst = Math.max(0, ...seamWindows.map(w => w.worst));
      const underrun = result.events.includes('alivuoto');
      const gap = session.saumat[0]?.aukkoKehyksina ?? null;
      const renderOk = renderWorst <= 1e-6;
      const luokka = !next ? 'ei jatkopalaa'
        : renderOk && !underrun && gap === 0 ? 'saumaton'
        : renderOk && underrun ? 'ilmoitettu alivuoto'
        : !renderOk && !underrun ? 'HILJAINEN VIRHE'
        : 'muu';
      const tulos = { rate, kohdeMs: lead, ennakkoKehyksina: next?.ennakkoKehyksina ?? null,
        ennakkoMs: next?.ennakkoKehyksina != null ? Math.round(next.ennakkoKehyksina / rate * 100000) / 100 : null,
        alivuoto: underrun, aukkoKehyksina: gap, renderPahin: renderWorst, luokka, pidatetytPurut: held,
        jaannokset: seamWindows.filter(w => w.worst > 1e-6).map(w => ({ ikkuna: w.label, ...(w.worstInfo?.jaannos ?? {}) })),
        hylkaysperusteet: result.failures };
      await testInfo.attach('r1-tulos.json', { contentType: 'application/json', body: JSON.stringify(tulos, null, 1) });
      console.log(JSON.stringify(tulos));
      expect(held, 'esiehto: purku pidätettiin saumaan nähden').toBeGreaterThanOrEqual(3);
    });
  }
}
