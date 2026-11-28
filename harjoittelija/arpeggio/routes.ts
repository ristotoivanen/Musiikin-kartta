import type { ChordType } from '../music';

/**
 * Arpeggioreitit (suunnitelma v0.2.2, liite A). Reitti tallentaa vain paikat ja sormitusehdotukset:
 * sävelkorkeus, sävelnimi ja aste lasketaan aina (model.ts), jotta ristiriitaisia totuuksia ei synny.
 * Kieli 0 = ohut e … 5 = paksu E, kuten koko harjoittelijassa.
 */
export type Spot = { string: number; fret: number };
/** 1 etusormi … 4 pikkusormi, 0 = vapaa kieli. */
export type Finger = 0 | 1 | 2 | 3 | 4;
export type Direction = 'up' | 'down';
export type RouteId = 'R0' | 'R1' | 'R2' | 'R2a';

export type Route = {
  id: RouteId;
  version: number;
  name: string;
  /** Reitin kuvaus valitsimessa. Ei saa paljastaa paikkoja, säveliä tai asteita. */
  blurb: string;
  chord: { rootPc: number; type: ChordType };
  /** Aina nousevassa järjestyksessä. */
  steps: readonly Spot[];
  /** Laskevan sormitus on soittojärjestyksessä eli ylimmästä sävelestä alkaen. */
  fingering: { up: readonly Finger[]; down: readonly Finger[] };
  /** Otelaudan näkyvä alue. Sama kaikilla tasoilla; B ja B2 käyttävät samaa aluetta, jotta vaihto erottuu. */
  view: { min: number; max: number };
  /** Soittovinkit suunnittain. Näkyvät vain tasolla 1. */
  tips: Record<Direction, string>;
  /** Suunnat, joiden sormitusehdotusta omistaja on ilmoittanut käyttäneensä kitaralla. Muut ovat tarkistamattomia. */
  fingeringTried: readonly Direction[];
  variantOf?: { id: RouteId; kind: 'one-note' };
};

const A = 9;
const spots = (text: string): Spot[] => text.split(' ').map(place => ({
  string: 'eBGDAE'.indexOf(place[0]), fret: Number(place.slice(1)),
}));

export const ROUTES: readonly Route[] = [
  {
    id: 'R0', version: 1, name: 'Duuri', blurb: 'Lyhyempi aloitus, neljä säveltä',
    chord: { rootPc: A, type: 'maj' },
    steps: spots('E5 A4 A7 D7'),
    fingering: { up: [2, 1, 4, 4], down: [4, 4, 1, 2] },
    view: { min: 4, max: 8 },
    tips: {
      up: 'Anna edellisen sävelen vaimentua, kun siirryt seuraavaan.',
      down: 'Anna edellisen sävelen vaimentua, kun siirryt seuraavaan.',
    },
    fingeringTried: [],
  },
  {
    id: 'R1', version: 1, name: 'Reitti A', blurb: 'Kaksi oktaavia kaulan keskeltä',
    chord: { rootPc: A, type: 'dom7' },
    steps: spots('E5 A4 A7 D5 D7 G6 B5 B8 e5'),
    fingering: { up: [2, 1, 3, 1, 3, 2, 1, 4, 1], down: [1, 4, 1, 2, 3, 1, 4, 1, 2] },
    view: { min: 4, max: 8 },
    tips: {
      up: 'Etusormi aloittaa 4. nauhan tasalta. Siirrä käsi yhtä nauhaa ylemmäs, kun tulet D-kielelle.',
      down: 'Laskun sormitusta ei ole vielä kokeiltu. Käytä omaasi, jos se tuntuu luontevammalta.',
    },
    fingeringTried: ['up'],
  },
  {
    id: 'R2', version: 1, name: 'Reitti B', blurb: 'Sama sävelkulku matalammalta',
    chord: { rootPc: A, type: 'dom7' },
    steps: spots('E5 A4 D2 D5 G2 B2 B5 e3 e5'),
    fingering: { up: [4, 3, 1, 4, 1, 1, 4, 2, 4], down: [4, 2, 4, 1, 1, 4, 1, 3, 4] },
    view: { min: 0, max: 5 },
    tips: {
      up: 'Reitti alkaa pikkusormella. G- ja B-kielen 2. nauha tulevat peräkkäin: kokeile, rullaatko etusormea vai käytätkö kahta sormea.',
      down: 'B- ja G-kielen 2. nauha tulevat peräkkäin: kokeile, rullaatko etusormea vai käytätkö kahta sormea.',
    },
    fingeringTried: [],
  },
  {
    id: 'R2a', version: 1, name: 'Reitti B2', blurb: 'Reitti B, yksi sävel toisesta paikasta',
    chord: { rootPc: A, type: 'dom7' },
    steps: spots('A0 A4 D2 D5 G2 B2 B5 e3 e5'),
    fingering: { up: [0, 3, 1, 4, 1, 1, 4, 2, 4], down: [4, 2, 4, 1, 1, 4, 1, 3, 0] },
    view: { min: 0, max: 5 },
    tips: {
      up: 'Vapaa A-kieli vaimenee, kun painat samalta kieleltä 4. nauhan. Tarkista, ettei mikään muu kieli jää soimaan päälle.',
      down: 'Viimeinen sävel on vapaa A-kieli: nosta sormi 4. nauhalta niin, ettei kieli ehdi soida tahattomasti.',
    },
    fingeringTried: [],
    variantOf: { id: 'R2', kind: 'one-note' },
  },
];

export const routeById = (id: RouteId): Route => ROUTES.find(route => route.id === id)!;
