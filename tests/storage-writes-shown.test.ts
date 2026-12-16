import { describe, expect, it } from 'vitest';
import { shownEvidence, type StoreNotice } from '../shared/storage-writes';

// #225 UUSI-01.5 (V-poisto): Poista eriävät kopiot kohdistuu ilmoitukseen, jonka käyttäjä näki. Kohde muodostetaan
// ilmoituksen tiivisteistä ja aikeen tunnisteista. Selaintestit (storage-writes.spec.ts) tarkistavat itse poiston.
describe('#225 UUSI-01.5: poiston kohde näytetystä ilmoituksesta', () => {
  const notice: StoreNotice = {
    mirror: 'ajantasainen',
    kept: [
      { digest: 'a'.repeat(64), reason: 'eriava', at: 1, bytes: 10 },
      { digest: 'b'.repeat(64), reason: 'tuntematon', at: 2, bytes: 20 },
      { digest: 'c'.repeat(64), reason: 'rikkinainen', at: 3, bytes: 5 },
    ],
    ambiguous: { kind: 'aie', revision: 5, id: 'kadonnut-id', mirror: 'd'.repeat(64), at: 1234 },
  };

  it('sisältää eriävät ja rikkinäiset kopiot sekä aikeen tunnisteet, ei tuntematonta versiota', () => {
    expect(shownEvidence(notice)).toEqual({
      digests: ['a'.repeat(64), 'c'.repeat(64)],
      ambiguous: { kind: 'aie', revision: 5, id: 'kadonnut-id' },
    });
  });

  it('ilman kopioita ja aietta kohde on tyhjä', () => {
    expect(shownEvidence({ mirror: 'ajantasainen', kept: [] })).toEqual({ digests: [] });
  });
});
