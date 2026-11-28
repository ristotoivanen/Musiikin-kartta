import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { QUALITIES } from '../assets/sointuotteet.js';
import { CHORDS, positionKey } from '../harjoittelija/music';
import { LEVELS, boardAreaOf, changedSteps, marks, showsPlaying, toSound, toSteps } from '../harjoittelija/arpeggio/model';
import { ROUTES, routeById, type RouteId } from '../harjoittelija/arpeggio/routes';

// Odotukset on kirjoitettu käsin suunnitelman v0.2.2 liitteestä A, jotta laskenta ei hyväksy itseään.
const A7 = [45, 49, 52, 55, 57, 61, 64, 67, 69];
const EXPECTED: Record<RouteId, { midi: number[]; names: string; degrees: string; up: string; down: string; fingersUp: string; fingersDown: string; tabUp: string[]; tabDown: string[] }> = {
  R0: { midi: [45, 49, 52, 57], names: 'A2 C♯3 E3 A3', degrees: '1 3 5 1', up: 'E5 A4 A7 D7', down: 'D7 A7 A4 E5', fingersUp: '2144', fingersDown: '4412',
    tabUp: ['----', '----', '----', '---7', '-47-', '5---'], tabDown: ['----', '----', '----', '7---', '-74-', '---5'] },
  R1: { midi: A7, names: 'A2 C♯3 E3 G3 A3 C♯4 E4 G4 A4', degrees: '1 3 5 ♭7 1 3 5 ♭7 1',
    up: 'E5 A4 A7 D5 D7 G6 B5 B8 e5', down: 'e5 B8 B5 G6 D7 D5 A7 A4 E5', fingersUp: '213132141', fingersDown: '141231412',
    tabUp: ['--------5', '------58-', '-----6---', '---57----', '-47------', '5--------'],
    tabDown: ['5--------', '-85------', '---6-----', '----75---', '------74-', '--------5'] },
  R2: { midi: A7, names: 'A2 C♯3 E3 G3 A3 C♯4 E4 G4 A4', degrees: '1 3 5 ♭7 1 3 5 ♭7 1',
    up: 'E5 A4 D2 D5 G2 B2 B5 e3 e5', down: 'e5 e3 B5 B2 G2 D5 D2 A4 E5', fingersUp: '431411424', fingersDown: '424114134',
    tabUp: ['-------35', '-----25--', '----2----', '--25-----', '-4-------', '5--------'],
    tabDown: ['53-------', '--52-----', '----2----', '-----52--', '-------4-', '--------5'] },
  R2a: { midi: A7, names: 'A2 C♯3 E3 G3 A3 C♯4 E4 G4 A4', degrees: '1 3 5 ♭7 1 3 5 ♭7 1',
    up: 'A0 A4 D2 D5 G2 B2 B5 e3 e5', down: 'e5 e3 B5 B2 G2 D5 D2 A4 A0', fingersUp: '031411424', fingersDown: '424114130',
    tabUp: ['-------35', '-----25--', '----2----', '--25-----', '04-------', '---------'],
    tabDown: ['53-------', '--52-----', '----2----', '-----52--', '-------40', '---------'] },
};
const spot = (p: { string: number; fret: number }) => 'eBGDAE'[p.string] + p.fret;

describe('arpeggioreitit', () => {
  it('prototyypissä ovat juuri omistajan valitsemat reitit', () => {
    expect(ROUTES.map(route => route.id)).toEqual(['R0', 'R1', 'R2', 'R2a']);
  });

  it.each(ROUTES.map(route => route.id))('%s: korkeudet, nimet, asteet, paikat, sormet ja tabi kumpaankin suuntaan', id => {
    const want = EXPECTED[id], route = routeById(id);
    for (const direction of ['up', 'down'] as const) {
      const up = direction === 'up', order = <T>(list: T[]) => up ? list : [...list].reverse();
      const steps = toSteps(route, direction);
      expect(steps.map(step => step.position.midi)).toEqual(order(want.midi));
      expect(steps.map(step => step.name + step.octave)).toEqual(order(want.names.split(' ')));
      expect(steps.map(step => step.degree)).toEqual(order(want.degrees.split(' ')));
      expect(steps.map(step => spot(step.position)).join(' ')).toBe(up ? want.up : want.down);
      expect(steps.map(step => step.finger).join('')).toBe(up ? want.fingersUp : want.fingersDown);
      // Tabulatuuri, otelauta ja ääni tulevat samoista askelista.
      const tab = [0, 1, 2, 3, 4, 5].map(string => steps.map(step => step.position.string === string ? step.position.fret : '-').join(''));
      expect(tab).toEqual(up ? want.tabUp : want.tabDown);
      expect(toSound(steps)).toEqual(order(want.midi).map((midi, beat) => ({ midi, beat, duration: 1 })));
      expect(marks(steps, 1, null).map(positionKey).sort()).toEqual(steps.map(step => positionKey(step.position)).sort());
    }
  });

  it('vapaalla kielellä on sormi 0 ja painetulla nauhalla 1–4', () => {
    for (const route of ROUTES) for (const direction of ['up', 'down'] as const) {
      for (const step of toSteps(route, direction)) expect(step.finger === 0, `${route.id} ${direction}`).toBe(step.position.fret === 0);
    }
  });

  it('vaihtopari B ja B2 eroaa tasan yhdessä askelessa, jossa korkeus säilyy', () => {
    const changes = changedSteps(routeById('R2'), routeById('R2a'));
    expect(changes).toHaveLength(1);
    expect(changes[0].index).toBe(0);
    expect([changes[0].from, changes[0].to].map(step => spot(step.position))).toEqual(['E5', 'A0']);
    expect([changes[0].from, changes[0].to].map(step => step.position.midi)).toEqual([45, 45]);
  });

  it('reitit A ja B ovat samaa sävelkulkua eri paikoista', () => {
    const changes = changedSteps(routeById('R1'), routeById('R2'));
    expect(changes.map(change => change.index)).toEqual([2, 4, 5, 7]);
    expect(changes.every(change => change.from.position.midi === change.to.position.midi)).toBe(true);
  });

  it('soinnun sävelet ovat samat kuin Otelautaoppaan sointutaulukossa', () => {
    const tones = (id: string) => QUALITIES.find(quality => quality.id === id)!.tones;
    expect(CHORDS.maj.tones).toEqual(tones('maj'));
    expect(CHORDS.dom7.tones).toEqual(tones('7'));
  });
});

describe('merkintöjen häivytys', () => {
  const steps = toSteps(routeById('R1'), 'up');
  it('tasot näyttävät vain sallitun tiedon', () => {
    expect(marks(steps, 1, null).map(mark => mark.label)).toContain('C♯\n3');
    expect(marks(steps, 2, null).map(mark => mark.label)).toEqual(['1', '3', '5', '♭7', '1', '3', '5', '♭7', '1']);
    expect(marks(steps, 3, null).map(mark => spot(mark) + mark.label)).toEqual(['E51', 'D71', 'e51']);
    expect(marks(steps, 4, null)).toEqual([]);
  });
  it('soiva sävel näkyy vain tasoilla 1–2', () => {
    for (const level of LEVELS) for (let order = 0; order < steps.length; order++) {
      const playing = marks(steps, level, order).filter(mark => mark.kind === 'playing');
      expect(playing.map(positionKey)).toEqual(showsPlaying(level) ? [positionKey(steps[order].position)] : []);
    }
  });
  it('näkyvä alue kattaa reitin, ei rajaa kieliä ja on vaihtoparilla sama', () => {
    for (const route of ROUTES) {
      const area = boardAreaOf(route);
      expect(area.strings).toEqual([0, 1, 2, 3, 4, 5]);
      expect(route.steps.every(step => step.fret >= area.min && step.fret <= area.max), route.id).toBe(true);
    }
    expect(boardAreaOf(routeById('R2'))).toEqual(boardAreaOf(routeById('R2a')));
  });
  it('reittivalitsimen tekstit eivät paljasta säveliä, asteita tai nauhoja', () => {
    for (const route of ROUTES) expect(route.blurb).not.toMatch(/♯|♭|\d|nauha|kiel[ie]/);
  });
});

it('prototyyppisivu on rajattu: ei hakukoneisiin, ei sisältöluetteloihin eikä linkkejä muualta', () => {
  const read = (file: string) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
  expect(read('arpeggiot-prototyyppi.html')).toContain('<meta name="robots" content="noindex">');
  // Rekisterissä on vain päävalikon korostus, ei sisältömerkintää.
  const { sivujen_osiot: sections, ...content } = JSON.parse(read('tools/oppimiskartta/sisaltorekisteri.json'));
  expect(sections['arpeggiot-prototyyppi.html']).toBe('kitara');
  expect(JSON.stringify(content)).not.toContain('arpeggiot-prototyyppi');
  for (const file of ['index.html', 'kitaratreeni.html', 'musapelit.html', 'soittopakki.html', 'assets/oppimistapa.js']) {
    expect(read(file), file).not.toContain('arpeggiot-prototyyppi');
  }
});
