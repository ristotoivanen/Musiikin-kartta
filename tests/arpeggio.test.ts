import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { QUALITIES } from '../assets/sointuotteet.js';
import { CHORDS, positionKey } from '../harjoittelija/music';
import { LEVELS, boardAreaOf, changedSteps, guidance, marks, nextTry, shows, toSound, toSteps, type Assessment, type LabelView, type Mode } from '../harjoittelija/arpeggio/model';
import { ROUTES, routeById, type Direction, type RouteId } from '../harjoittelija/arpeggio/routes';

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
      expect(marks(steps, { mode: 'learn', level: 4, labels: 'name' }, null).map(positionKey).sort()).toEqual(steps.map(step => positionKey(step.position)).sort());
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

describe('käden asema ja asemavaihdot', () => {
  // Käsin kirjoitettu: etusormen nauha jokaisen sävelen kohdalla soittosuunnassa.
  const HAND: Record<RouteId, Record<Direction, string>> = {
    R0: { up: '4444', down: '4444' },
    R1: { up: '444555555', down: '555555444' },
    R2: { up: '222222222', down: '222222222' },
    R2a: { up: '222222222', down: '222222222' },
  };
  it.each(ROUTES.map(route => route.id))('%s: asema on oikea nousussa ja laskussa', id => {
    for (const direction of ['up', 'down'] as const) {
      expect(guidance(routeById(id), direction).map(item => item.hand).join('')).toBe(HAND[id][direction]);
    }
  });
  it('asemavaihto näytetään vain kohdassa, jossa käsi siirtyy, ja eri kohdassa nousussa ja laskussa', () => {
    const shifts = ROUTES.flatMap(route => (['up', 'down'] as const).flatMap(direction =>
      guidance(route, direction).flatMap((item, order) => item.shift ? [`${route.id} ${direction} ${order} ${item.shift.from}→${item.shift.to}`] : [])));
    expect(shifts).toEqual(['R1 up 3 4→5', 'R1 down 6 5→4']);
    const up = guidance(routeById('R1'), 'up'), down = guidance(routeById('R1'), 'down');
    expect(up[3].text).toBe('Asemavaihto IV → V: siirrä käsi ennen tätä säveltä.');
    expect(down[6].text).toBe('Asemavaihto V → IV: siirrä käsi ennen tätä säveltä.');
    expect(up.filter(item => /Asemavaihto/.test(item.text))).toHaveLength(1);
    expect(up[0].text).toBe('Aloita: IV asema, etusormi 4. nauhan kohdalla.');
    expect(down[0].text).toBe('Aloita: V asema, etusormi 5. nauhan kohdalla.');
  });
  it('sormi, nauha ja asema täsmäävät; ainoa poikkeama on merkitty ulottuma', () => {
    const stretches: string[] = [];
    for (const route of ROUTES) for (const direction of ['up', 'down'] as const) {
      const guide = guidance(route, direction);
      toSteps(route, direction).forEach((step, order) => {
        if (step.finger === 0) return;
        const expected = guide[order].hand + step.finger - 1;
        if (guide[order].stretch) stretches.push(`${route.id} ${direction} ${spot(step.position)} ${step.position.fret - expected}`);
        else expect(step.position.fret, `${route.id} ${direction} ${order}`).toBe(expected);
      });
    }
    expect(stretches).toEqual(['R1 up A7 1']);
  });
  it('vain reitin A nousu on merkitty kokeilluksi', () => {
    expect(ROUTES.flatMap(route => route.fingeringTried.map(way => `${route.id} ${way}`))).toEqual(['R1 up']);
  });
});

describe('merkinnät ja häivytys', () => {
  const steps = toSteps(routeById('R1'), 'up');
  const labels = (mode: Mode, level: 1 | 2 | 3 | 4, view: LabelView = 'name') => marks(steps, { mode, level, labels: view }, null).map(mark => mark.label).join(' ');
  it('Opettele ja Harjoittele: nimet, asteet ja sormet, tasosta riippumatta', () => {
    for (const mode of ['learn', 'play'] as const) for (const level of LEVELS) {
      expect(labels(mode, level, 'name')).toBe('A C♯ E G A C♯ E G A');
      expect(labels(mode, level, 'degree')).toBe('1 3 5 ♭7 1 3 5 ♭7 1');
      expect(labels(mode, level, 'finger')).toBe('2 1 3 1 3 2 1 4 1');
    }
  });
  it('laskussa sormet tulevat laskun sormituksesta oikeisiin paikkoihin', () => {
    const down = marks(toSteps(routeById('R1'), 'down'), { mode: 'learn', level: 1, labels: 'finger' }, null);
    expect(down.map(mark => spot(mark) + '=' + mark.label).join(' ')).toBe('e5=1 B8=4 B5=1 G6=2 D7=3 D5=1 A7=4 A4=1 E5=2');
  });
  it('Soita muistista: merkkivalinta ei vaikuta, ja tasot näyttävät vain sallitun', () => {
    for (const view of ['name', 'degree', 'finger'] as const) {
      expect(labels('memory', 1, view)).toBe('A\n1 C♯\n3 E\n5 G\n♭7 A\n1 C♯\n3 E\n5 G\n♭7 A\n1');
      expect(labels('memory', 2, view)).toBe('1 3 5 ♭7 1 3 5 ♭7 1');
      expect(marks(steps, { mode: 'memory', level: 3, labels: view }, null).map(mark => spot(mark) + mark.label)).toEqual(['E51', 'D71', 'e51']);
      expect(marks(steps, { mode: 'memory', level: 4, labels: view }, null)).toEqual([]);
    }
  });
  it('näkyvyyssäännöt ovat yhdessä taulukossa', () => {
    const on = (mode: Mode, level: 1 | 2 | 3 | 4) => Object.entries(shows({ mode, level })).filter(([, value]) => value).map(([name]) => name).join(' ');
    for (const level of LEVELS) for (const mode of ['learn', 'play'] as const) expect(on(mode, level)).toBe('all degrees board active');
    expect(LEVELS.map(level => on('memory', level))).toEqual(['all degrees board active', 'degrees board active', 'board', '']);
  });
  it('aktiivinen sävel näkyy vain sallituilla tasoilla, eikä opeteltavaa säveltä väitetä soivaksi', () => {
    for (const mode of ['learn', 'play', 'memory'] as const) for (const level of LEVELS) for (let order = 0; order < steps.length; order++) {
      const active = marks(steps, { mode, level, labels: 'name' }, order).filter(mark => mark.kind === 'playing' || mark.kind === 'answer');
      expect(active.map(mark => positionKey(mark) + mark.kind)).toEqual(
        shows({ mode, level }).active ? [positionKey(steps[order].position) + (mode === 'learn' ? 'answer' : 'playing')] : []);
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

describe('itsearvion jatkosuositus', () => {
  const VALUES: Assessment[] = ['alone', 'peeked', 'notyet'];
  const both = (...ids: RouteId[]) => Object.fromEntries(ids.flatMap(id => ['up', 'down'].map(way => [`${id}:${way}`, 'alone' as const])));
  it('A-duurista jatketaan A7-sointuun uutena sointuna, ei saman soinnun toisena reittinä', () => {
    for (const direction of ['up', 'down'] as const) {
      const next = nextTry('R0', direction, 'alone', both('R0'));
      expect(next).toMatchObject({ route: 'R1', direction: 'up', mode: 'learn', button: 'Avaa Reitti A' });
      expect(next.text).toBe('Kokeile seuraavaksi A7-sointua. Siinä on yksi sävel enemmän kuin A-duurissa.');
      expect(next.text).not.toMatch(/sama|toista reittiä/);
    }
  });
  it('A-duuri ohjaa ensimmäiseen A7-reittiin, jota ei ole vielä arvioitu', () => {
    expect(nextTry('R0', 'up', 'alone', both('R0', 'R1')).route).toBe('R2');
  });
  it('A7-reiteillä suositellaan toista suuntaa ja sitten toista, vielä arvioimatonta reittiä', () => {
    expect(nextTry('R1', 'up', 'alone', { 'R1:up': 'alone' })).toMatchObject({ route: 'R1', direction: 'down', mode: 'memory', level: 4, button: 'Soita alas' });
    expect(nextTry('R1', 'down', 'alone', both('R1')).route).toBe('R2');
    expect(nextTry('R2', 'down', 'alone', both('R2')).route).toBe('R2a');
    expect(nextTry('R2a', 'down', 'alone', both('R2a')).route).toBe('R1');
    expect(nextTry('R2', 'down', 'alone', both('R1', 'R2')).route).toBe('R2a');
    expect(nextTry('R2', 'down', 'alone', both('R1', 'R2', 'R2a'))).toMatchObject({ route: 'R2', level: 4, text: expect.stringContaining('3–7 päivän') });
  });
  it('kesken jäänyt ohjaa Opetteluun ja kurkistus tasolle 3 samassa reitissä ja suunnassa', () => {
    for (const { id } of ROUTES) for (const direction of ['up', 'down'] as const) {
      expect(nextTry(id, direction, 'notyet', {})).toMatchObject({ route: id, direction, mode: 'learn' });
      expect(nextTry(id, direction, 'peeked', {})).toMatchObject({ route: id, direction, mode: 'memory', level: 3 });
    }
  });
  it('suositus ei paljasta säveliä tai paikkoja eikä väitä osaamista', () => {
    for (const { id } of ROUTES) for (const direction of ['up', 'down'] as const) for (const value of VALUES) for (const all of [{}, both(id), both('R0', 'R1', 'R2', 'R2a')]) {
      const { text, button } = nextTry(id, direction, value, all);
      expect(text + button).not.toMatch(/♯|♭|nauha|kiel|terssi|kvintti|septimi|hallitset|osaat|oikein|pistettä/i);
    }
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
