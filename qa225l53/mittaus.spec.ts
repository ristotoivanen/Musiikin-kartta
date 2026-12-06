import { test, expect } from '@playwright/test';

import { open, playButton, RATES, warmUp, type TestWindow } from '../tests/e2e/fixtures/d2-saumat-sivu';

/**
 * #225 L5.3 (tutkimus, ei yhdistetä): ennen/jälkeen-mittaus (sama koe kuin L5.2:ssa, qa/225-l52-linux). 20 koetta palarajoilla 10–200 s: ensin kelaus tasarajalle
 * 10m (pala 10m…10m+10 altaaseen, seuraava ei vielä purettu), 0,3 s soittoa, sitten kelaus saman palan loppuun
 * 0,05 / 0,5 / 0,95 / 3 s ennen rajaa (luokka m mod 4) ja 0,6 s soittoa sauman yli. Kirjataan jälkimmäisen
 * kelauksen aloitusviive (kelauksesta ensimmäisen palan ajastettuun alkuun), esivalmistelu ja sen kesto, alivuodot,
 * purkuajat, pienin ennakko, raitojen yhteinen ajastus, altaan koko ja paikat sekä Chromiumin JS-keko.
 * Versio (ennen/jälkeen) tulee työnkulusta.
 */
for (const rate of RATES) {
  test(`mittaus ${rate}: aloitusviive, purku, ennakko ja muisti kelauksissa palarajojen lähellä`, async ({ page }, testInfo) => {
    await open(page, rate);
    await warmUp(page, rate);
    await playButton(page).click();
    await expect(playButton(page)).toHaveText(/Tauko/);
    const result = await page.evaluate(async () => {
      type Rec = { label: string; perf: number; when: number; call: number; offset: number; stop?: number; input: unknown };
      const w = window as unknown as TestWindow;
      const { context, player } = w.__kappaleD1;
      const probe = w.__saumat as unknown as { label: string; sources: Rec[] };
      const rate = context.sampleRate;
      const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
      const rows: unknown[] = [];
      const plan: { base: number; at: number; before: number }[] = [];
      const classes = [0.05, 0.5, 0.95, 3];
      for (let m = 0; m < 20; m++) { const before = classes[m % 4]; plan.push({ base: 10 * m, at: 10 * m + 10 - before, before }); }
      for (const [i, { base, at, before }] of plan.entries()) {
        probe.label = `pohja${i}`;
        player.seek(base);
        for (let n = 0; n < 600 && player.position() < base + 0.3; n++) await wait(5);
        const label = `m${i}`;
        probe.label = label;
        const last = player.events[player.events.length - 1];
        const t0 = performance.now();
        player.seek(at);
        let first: Rec | undefined;
        for (let n = 0; n < 600 && !(first = probe.sources.find(s => s.label === label)); n++) await wait(5);
        await wait(Math.max(400, before * 1000 + 600));
        const events = player.events.slice(player.events.lastIndexOf(last) + 1);
        const recs = probe.sources.filter(s => s.label === label);
        const pieces = new Map<number, Rec[]>();
        for (const rec of recs) pieces.set(rec.when, [...(pieces.get(rec.when) ?? []), rec]);
        rows.push({
          at, before,
          aloitusviiveMs: first ? first.perf + (first.when - first.call) * 1000 - t0 : null,
          esivalmistelu: events.some(e => e.kind === 'esivalmistelu'),
          esivalmisteluMs: events.filter(e => e.kind === 'esivalmistelu').map(e => e.kesto),
          alivuoto: events.filter(e => e.kind === 'alivuoto').length,
          purkuMs: events.filter(e => e.kind === 'pala').map(e => e.kesto),
          ennakotKehyksina: [...pieces.values()].map(list => Math.round((list[0].when - list[0].call) * rate)),
          raidatSamassaKehyksessa: [...pieces.values()].every(list => list.length === 3 && list.every(r => r.offset === list[0].offset && r.stop === list[0].stop)),
          palat: pieces.size,
        });
      }
      const memory = (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory;
      return { rows, allasTavut: player.bufferBytes, paikat: (player as unknown as { slots: unknown[] }).slots.length,
        jsKeko: memory ? memory.usedJSHeapSize : null, tapahtumat: player.events.map(e => e.kind) };
    });
    await playButton(page).click();
    await testInfo.attach('l53-mittaus.json', { contentType: 'application/json',
      body: JSON.stringify({ versio: process.env.L53_VERSIO ?? 'jalkeen', kuorma: process.env.L5_KUORMA ?? '', rate, ...result }, null, 1) });
    expect(result.rows).toHaveLength(20);
  });
}
