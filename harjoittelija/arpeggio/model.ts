import type { Area, Mark } from '../engine';
import { CHORDS, at, octaveOf, pc, positionKey, spell, type Position } from '../music';
import { routeById, type Direction, type Finger, type Route, type RouteId } from './routes';

/** 1 kaikki · 2 vain asteet · 3 vain perussävelet · 4 ei merkintöjä. */
export type Level = 1 | 2 | 3 | 4;
export const LEVELS: readonly Level[] = [1, 2, 3, 4];

export type Step = {
  position: Position;
  /** Sävelen järjestysnumero reitissä nousevasti 0…n−1, suunnasta riippumatta. */
  index: number;
  degree: string;
  name: string;
  octave: number;
  finger: Finger;
  beat: number;
  duration: number;
};

export const ROLE: Record<string, string> = {
  '1': 'perussävel', '3': 'terssi', '5': 'kvintti', '♭7': 'pieni septimi',
};

/** Soittotapahtumat yhdessä suunnassa. Otelauta, tabulatuuri ja ääni saavat kaikki tämän saman listan. */
export function toSteps(route: Route, direction: Direction): Step[] {
  const { rootPc, type } = route.chord;
  const rising = route.steps.map((spot, index) => {
    const position = at(spot.string, spot.fret);
    const interval = pc(position.midi - rootPc);
    const tone = CHORDS[type].tones.find(([semitones]) => semitones === interval);
    if (!tone) throw new Error(`Reitti ${route.id}: paikka ${positionKey(spot)} ei kuulu sointuun.`);
    const name = spell(rootPc, interval, tone[1]);
    return { position, index, degree: tone[1], name, octave: octaveOf(position.midi, name) };
  });
  const played = direction === 'up' ? rising : [...rising].reverse();
  return played.map((step, order) => ({ ...step, finger: route.fingering[direction][order], beat: order, duration: 1 }));
}

export const toSound = (steps: readonly Step[]) =>
  steps.map(({ position, beat, duration }) => ({ midi: position.midi, beat, duration }));

/** Opettele sävel kerrallaan · harjoittele koko reittiä mallin kanssa · soita muistista neljällä häivytystasolla. */
export type Mode = 'learn' | 'play' | 'memory';
/** Otelaudan merkit Opettele- ja Harjoittele-tavoissa. */
export type LabelView = 'name' | 'degree' | 'finger';
export type View = { mode: Mode; level: Level; labels: LabelView };

/**
 * Häivytys on yhdessä paikassa: kaikki näkymän osat kysyvät täältä, mitä saa piirtää. Häivytystaso koskee
 * vain Soita muistista -tapaa, jonka taso 1 näyttää kaiken. Piilotettu jätetään kokonaan piirtämättä.
 */
export function shows({ mode, level }: Pick<View, 'mode' | 'level'>) {
  const all = mode !== 'memory' || level === 1;
  return {
    /** Sävelnimet, sormitus, tabulatuuri, järjestys ja soitto-ohjeet. */
    all,
    degrees: all || level === 2,
    board: all || level < 4,
    /** Soiva tai aktiivinen sävel: liikkuva korostus paljastaisi piilotetut paikat. */
    active: all || level === 2,
  };
}

/** Otelautamerkit. Piilotettua säveltä ei palauteta lainkaan, joten sitä ei voi päätyä sivulle. */
export function marks(steps: readonly Step[], view: View, active: number | null): Mark[] {
  const show = shows(view);
  if (!show.board) return [];
  const label = (step: Step) => !show.degrees || !show.all ? step.degree
    : view.mode === 'memory' ? `${step.name}\n${step.degree}`
    : view.labels === 'name' ? step.name : view.labels === 'degree' ? step.degree : String(step.finger);
  return steps.filter(step => show.degrees || step.degree === '1').map(step => ({
    ...step.position,
    label: label(step),
    // Opettelussa valittu sävel ei välttämättä soi, joten se ei saa Board-merkkiä "nyt soi".
    kind: show.active && active !== null && steps[active] === step ? (view.mode === 'learn' ? 'answer' as const : 'playing' as const)
      : step.degree === '1' ? 'anchor' as const : 'shape' as const,
  }));
}

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
export const positionName = (fret: number) => ROMAN[fret] + ' asema';

export type Guidance = {
  /** Käden asema sävelen kohdalla (etusormen nauha). */
  hand: number;
  shift: { from: number; to: number } | null;
  /** Sävelen kohdalla näytettävä ohje. Ensimmäisellä sävelellä lähtöasema, muuten asemavaihto tai soittovinkki. */
  text: string;
  stretch: boolean;
};

/** Soitto-ohje jokaiselle sävelelle soittosuunnassa. Nousun ja laskun asemavaihdot ovat eri kohdissa. */
export function guidance(route: Route, direction: Direction): Guidance[] {
  const { start, cues } = route.hand[direction];
  let hand = start;
  return route.steps.map((_, order) => {
    const shift = cues.find(cue => cue.order === order && cue.kind === 'shift');
    const other = cues.find(cue => cue.order === order && cue.kind !== 'shift');
    const from = hand;
    if (shift?.kind === 'shift') hand = shift.to;
    const texts = [
      order === 0 && `Aloita: ${positionName(start)}, etusormi ${start}. nauhan kohdalla.`,
      hand !== from && `Asemavaihto ${ROMAN[from]} → ${ROMAN[hand]}: siirrä käsi ennen tätä säveltä.`,
      other && other.kind !== 'shift' && other.text,
    ].filter(Boolean);
    return { hand, shift: hand !== from ? { from, to: hand } : null, text: texts.join(' '), stretch: other?.kind === 'stretch' };
  });
}

export type Assessment = 'alone' | 'peeked' | 'notyet';
export type NextTry = { text: string; button: string; route: RouteId; direction: Direction; mode: Mode; level: Level };
export const assessmentKey = (route: RouteId, direction: Direction) => `${route}:${direction}`;

/**
 * Itsearvion jälkeen yksi hyödyllinen kokeilu. Se on ehdotus, ei portti eikä väite osaamisesta. Teksti näkyy
 * myös tasolla 4, joten siinä ei saa olla sävelnimiä, asteita eikä paikkoja.
 */
export function nextTry(route: RouteId, direction: Direction, value: Assessment, all: Readonly<Record<string, Assessment>>): NextTry {
  const here = { route, direction, mode: 'memory' as const };
  const other: Direction = direction === 'up' ? 'down' : 'up';
  if (value === 'notyet') return { ...here, mode: 'learn', level: 4, text: 'Käy reitti rauhassa läpi sävel kerrallaan.', button: 'Avaa Opettele' };
  if (value === 'peeked') return { ...here, level: 3, text: 'Kokeile kerran niin, että näet vain perussävelten paikat.', button: 'Kokeile tasolla 3' };
  if (all[assessmentKey(route, other)] !== 'alone') {
    return { ...here, direction: other, level: 4, text: 'Soita seuraavaksi sama reitti toiseen suuntaan. Nousu ja lasku ovat kaksi eri asiaa.', button: other === 'up' ? 'Soita ylös' : 'Soita alas' };
  }
  const played = (id: RouteId) => (['up', 'down'] as const).every(way => all[assessmentKey(id, way)] === 'alone');
  const a7: RouteId[] = ['R1', 'R2', 'R2a'];
  const from = a7.indexOf(route);
  const next = [...a7.slice(from + 1), ...a7.slice(0, Math.max(from, 0))].find(id => !played(id));
  if (!next) {
    return { ...here, level: 4, direction: 'up', text: 'Palaa 3–7 päivän päästä ja aloita suoraan ilman merkintöjä.', button: 'Soita vielä ylös' };
  }
  // A-duuri on eri sointu kuin A7: siitä ei jatketa "samaa sointua toista reittiä".
  return { route: next, direction: 'up', mode: 'learn', level: 4, button: `Avaa ${routeById(next).name}`,
    text: route === 'R0' ? 'Kokeile seuraavaksi A7-sointua. Siinä on yksi sävel enemmän kuin A-duurissa.'
      : 'Opettele samaa A7-sointua toista reittiä. Palaa tähän reittiin 3–7 päivän päästä.' };
}

/** Näkyvä alue ei riipu tasosta, ja kaikki kielet ovat aina mukana: rajaus ei vihjaa piilotettuja kieliä. */
export const boardAreaOf = (route: Route): Area => ({ strings: [0, 1, 2, 3, 4, 5], ...route.view, fixed: 'box' });

/** Askeleet, joiden paikka eroaa kahden saman sävelkulun reitin välillä. */
export function changedSteps(from: Route, to: Route): { index: number; from: Step; to: Step }[] {
  const a = toSteps(from, 'up'), b = toSteps(to, 'up');
  return a.flatMap((step, index) =>
    positionKey(step.position) === positionKey(b[index].position) ? [] : [{ index, from: step, to: b[index] }]);
}
