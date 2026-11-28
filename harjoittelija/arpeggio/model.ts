import type { Area, Mark } from '../engine';
import { CHORDS, at, octaveOf, pc, positionKey, spell, type Position } from '../music';
import type { Direction, Finger, Route } from './routes';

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

/** Soivan sävelen saa näyttää vain tasoilla 1–2: liikkuva korostus paljastaisi piilotetut paikat. */
export const showsPlaying = (level: Level) => level <= 2;

/** Tason otelautamerkit. Piilotettua säveltä ei palauteta lainkaan, joten sitä ei voi päätyä sivulle. */
export function marks(steps: readonly Step[], level: Level, activeOrder: number | null): Mark[] {
  if (level === 4) return [];
  return steps.filter(step => level < 3 || step.degree === '1').map(step => ({
    ...step.position,
    label: level === 1 ? `${step.name}\n${step.degree}` : step.degree,
    kind: showsPlaying(level) && activeOrder !== null && steps[activeOrder] === step ? 'playing' as const
      : step.degree === '1' ? 'anchor' as const : 'shape' as const,
  }));
}

/** Näkyvä alue ei riipu tasosta, ja kaikki kielet ovat aina mukana: rajaus ei vihjaa piilotettuja kieliä. */
export const boardAreaOf = (route: Route): Area => ({ strings: [0, 1, 2, 3, 4, 5], ...route.view, fixed: 'box' });

/** Askeleet, joiden paikka eroaa kahden saman sävelkulun reitin välillä. */
export function changedSteps(from: Route, to: Route): { index: number; from: Step; to: Step }[] {
  const a = toSteps(from, 'up'), b = toSteps(to, 'up');
  return a.flatMap((step, index) =>
    positionKey(step.position) === positionKey(b[index].position) ? [] : [{ index, from: step, to: b[index] }]);
}
