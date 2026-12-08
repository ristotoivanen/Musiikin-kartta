import { describe, expect, it } from 'vitest';
import { CLEAR_MIRROR_FIXED, CLEAR_NOTE, clearConfirm, clearNote } from '../harjoittelija/Progress';
import type { StoreNotice } from '../shared/storage-writes';

// #225 UUSI-01.7: SIM-225.2:n havainnot S2-01–S2-03. Ilmoitus kertoo luetun tallennustilan, ja vahvistusikkunan
// ohje ei riipu selaimen painikkeiden nimistä.
const copy = (digest: string, reason: 'tuntematon' | 'eriava' = 'tuntematon') => ({ digest, reason, at: 1, bytes: 2 });
const notice = (extra: Partial<StoreNotice> = {}): StoreNotice => ({ mirror: 'ajantasainen', kept: [], ...extra });
const read = (evidence: StoreNotice, evidenceRead = true) => ({ evidence, evidenceRead });

describe('UUSI-01.7 / S2-01: peili odottaa -ilmoitus seuraa luettua tilaa', () => {
  it('pysyy virheenä, kunnes peili on luettu ajantasaiseksi', () => {
    const pending = clearNote({ outcome: 'peili-odottaa', unknownBefore: 0 }, read(notice({ mirror: 'odottaa' })));
    expect(pending).toEqual({ text: CLEAR_NOTE['peili-odottaa'], error: true, settled: false });
    // Peili ajantasainen, mutta tilaa ei luettu (julkaisu epäonnistui): ei väitetä korjatuksi.
    expect(clearNote({ outcome: 'peili-odottaa', unknownBefore: 0 }, read(notice(), false)).settled).toBe(false);
    const fixed = clearNote({ outcome: 'peili-odottaa', unknownBefore: 0 }, read(notice()));
    expect(fixed).toEqual({ text: CLEAR_MIRROR_FIXED, error: false, settled: true });
    expect(fixed.text).not.toContain('ei voitu vielä päivittää');
  });
  it('tuntematon peili korjauksen jälkeen ei ole ajantasainen', () => {
    expect(clearNote({ outcome: 'peili-odottaa', unknownBefore: 0 }, read(notice({ mirror: 'tuntematon' }))).error).toBe(true);
  });
  it('epäonnistuneet nollaukset pysyvät ennallaan', () => {
    for (const outcome of ['ei-poistettu', 'epavarma'] as const) {
      expect(clearNote({ outcome, unknownBefore: 1 }, read(notice()))).toEqual({ text: CLEAR_NOTE[outcome], error: true, settled: true });
    }
  });
});

describe('UUSI-01.7 / S2-02: tuntemattoman version kopion poisto', () => {
  it('ilmoittaa poistosta vain, kun kopiot on luettu nollauksen jälkeen', () => {
    expect(clearNote({ outcome: 'poistettu', unknownBefore: 1 }, read(notice())).text)
      .toBe('Harjoitustulokset poistettu. Myös tuntemattoman tallennusversion kopio poistettiin.');
    const unread = clearNote({ outcome: 'peili-odottaa', unknownBefore: 1 }, read(notice({ mirror: 'odottaa', kept: [copy('x')] }), false));
    expect(unread.text).toContain('kopion poistoa ei voitu vielä tarkistaa');
    expect(unread.text).not.toContain('poistettiin.');
    expect(unread.settled).toBe(false);
  });
  it('kertoo, miksi kopio säilyi ja mikä poistotapa toimii', () => {
    const kept = clearNote({ outcome: 'poistettu', unknownBefore: 1 },
      read(notice({ mirror: 'tuntematon', kept: [copy('x')], unknown: { digest: 'x', where: 'peili' } })));
    expect(kept.text).toContain('kopio on yhä tallessa, koska selaimen yhteensopivuuskopiossa on edelleen sama tuntematon versio');
    expect(kept.text).toContain('valitse ensin Korvaa yhteensopivuuskopio ja sitten Poista harjoitustulokset');
    expect(kept.text).not.toMatch(/kopio poistettiin/);
    // Ilmoitus seuraa säilynyttä kopiota: korvauksen jälkeen syy ei enää pidä paikkaansa.
    expect(kept.settled).toBe(false);
    const replaced = clearNote({ outcome: 'poistettu', unknownBefore: 1 }, read(notice({ kept: [copy('x')] })));
    expect(replaced.text).toBe('Harjoitustulokset poistettu. Tuntemattoman tallennusversion kopio on yhä tallessa. Voit poistaa sen valitsemalla Poista harjoitustulokset tai ladata sen painikkeella Lataa eriävät kopiot.');
    expect(replaced.text).not.toContain('edelleen sama tuntematon versio');
    expect(replaced.settled).toBe(false);
  });
  it('vahvistusikkuna ei lupaa poistaa kopiota, jonka lähde on yhä selaimessa', () => {
    const text = clearConfirm(1, notice({ mirror: 'tuntematon', kept: [copy('x')], unknown: { digest: 'x', where: 'peili' } }));
    expect(text).not.toContain('kopio poistetaan');
    expect(text).toContain('Selaimen yhteensopivuuskopiossa on yhä tuntematon tallennusversio. Nollaus ei poista sitä');
    expect(text).toContain('valitse ensin Korvaa yhteensopivuuskopio ja sitten Poista harjoitustulokset');
    expect(text).toContain('lataa ne ensin painikkeella Lataa eriävät kopiot');
  });
  it('muut tuntemattoman version kopiot poistuvat ja ikkuna kertoo niistä', () => {
    const text = clearConfirm(1, notice({ mirror: 'tuntematon', kept: [copy('vanha'), copy('x')], unknown: { digest: 'x', where: 'peili' } }));
    expect(text).toContain('Myös tallessa oleva tuntemattoman tallennusversion kopio poistetaan.');
    expect(text).toContain('Nollaus ei poista sitä');
  });
  it('ilman tuloksia ikkuna kysyy kopion poistoa', () => {
    const text = clearConfirm(0, notice({ kept: [copy('x')] }));
    expect(text).toMatch(/^Harjoitustuloksia ei ole\. Poistetaanko tallessa oleva tuntemattoman tallennusversion kopio tästä selaimesta\? Asetukset säilyvät\./);
    expect(text).not.toContain('Myös tallessa oleva tuntemattoman');
  });
});

describe('UUSI-01.7 / S2-03: ohje ei riipu selaimen painikkeista', () => {
  it('ei mainitse Peruuta-, Kumoa- tai OK-painiketta', () => {
    for (const text of [clearConfirm(1, notice({ kept: [copy('a', 'eriava'), copy('b')] })), clearConfirm(1, notice())]) {
      expect(text).not.toMatch(/Peruuta|Kumoa|\bOK\b/);
    }
    expect(clearConfirm(1, notice({ kept: [copy('a', 'eriava')] }))).toContain('älä vahvista poistoa vaan lataa ne ensin');
  });
});
