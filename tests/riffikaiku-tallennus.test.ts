import { describe, expect, it } from 'vitest';
import { freshRiffData, PRACTICE_STORAGE_KEY, RIFF_STORAGE_KEY, RiffStore } from '../riffikaiku/store';

const practice = { marked: { 'b-kaari': 10 }, heard: { 'b-kaari': 2 }, last: { riff: 'b-kaari', step: 'recall' } };

function disk(entries: [string, string][] = []) {
  const contents = new Map(entries);
  return {
    contents,
    getItem: (key: string) => contents.get(key) ?? null,
    setItem: (key: string, value: string) => { contents.set(key, value); },
  };
}

describe('Riffiharjoituksen yhteensopiva tallennus', () => {
  it('siirtää kaikki kolme kenttää ennen vanhan pelin ylikirjoitusta', () => {
    const storage = disk([[RIFF_STORAGE_KEY, JSON.stringify({ ...freshRiffData(), practice })]]);
    expect(new RiffStore(storage).data.practice).toEqual(practice);
    expect(JSON.parse(storage.getItem(PRACTICE_STORAGE_KEY)!)).toMatchObject({ version: 1, ...practice });
    expect(JSON.parse(storage.getItem(RIFF_STORAGE_KEY)!)).not.toHaveProperty('practice');
    const oldGame: Record<string, unknown> = { ...freshRiffData(), input: 'board' };
    delete oldGame.practice;
    storage.setItem(RIFF_STORAGE_KEY, JSON.stringify(oldGame));
    const returned = new RiffStore(storage);
    expect(returned.data.practice).toEqual(practice);
    expect(returned.data.input).toBe('board');
  });

  it('lukee tuoreet tiedot, säilyttää vieraat kentät ja pitää poistetun kuittauksen poissa', () => {
    const original = {
      ...practice, version: 1, future: ['data'],
      marked: { ...practice.marked, 'tuleva-riffi': 20 }, last: { ...practice.last, future: true },
    };
    const storage = disk([
      [RIFF_STORAGE_KEY, JSON.stringify({ ...freshRiffData(), practice, future: { score: 10 } })],
      [PRACTICE_STORAGE_KEY, JSON.stringify(original)],
    ]);
    const first = new RiffStore(storage);
    const second = new RiffStore(storage);
    first.addHeard('b-kaari');
    second.addHeard('b-kaari');
    first.setMarked('b-kaari', false);
    second.setMarked('g-hyppy', true, 30);
    second.setInput('board');
    const returned = new RiffStore(storage);
    expect(returned.data.practice).toEqual({
      marked: { 'g-hyppy': 30 }, heard: { 'b-kaari': 4 }, last: practice.last,
    });
    expect(JSON.parse(storage.getItem(PRACTICE_STORAGE_KEY)!)).toMatchObject({
      future: original.future, marked: { 'tuleva-riffi': 20 }, last: { future: true },
    });
    expect(JSON.parse(storage.getItem(RIFF_STORAGE_KEY)!)).toMatchObject({ future: { score: 10 } });
  });

  it('kirjoittaa kaikki kentät ensimmäisellä mikrofonin kuulemalla suorituksella', () => {
    const storage = disk();
    new RiffStore(storage).addHeard('b-kaari');
    expect(JSON.parse(storage.getItem(PRACTICE_STORAGE_KEY)!)).toEqual({
      version: 1, marked: {}, heard: { 'b-kaari': 1 }, last: null,
    });
  });

  it('ei palauta migroitua harjoitusta, kun vain harjoitusavain poistetaan', () => {
    const storage = disk([[RIFF_STORAGE_KEY, JSON.stringify({ ...freshRiffData(), practice })]]);
    const store = new RiffStore(storage);
    storage.contents.delete(PRACTICE_STORAGE_KEY);
    store.refreshPractice(true);
    expect(store.getPractice()).toEqual({ marked: {}, heard: {}, last: null });
    expect(new RiffStore(storage).getPractice()).toEqual(store.getPractice());
  });

  it('noudattaa koko selaintallennuksen tyhjennystä ja säilyttää vieraan version tavut', () => {
    const storage = disk([[PRACTICE_STORAGE_KEY, JSON.stringify({ version: 1, ...practice })]]);
    const store = new RiffStore(storage);
    storage.contents.clear();
    store.refreshPractice(true);
    expect(store.getPractice()).toEqual({ marked: {}, heard: {}, last: null });
    expect(new RiffStore(storage).getPractice()).toEqual(store.getPractice());

    const future = JSON.stringify({ version: 2, history: [1, 2] });
    storage.setItem(PRACTICE_STORAGE_KEY, future);
    new RiffStore(storage).setMarked('b-kaari', true);
    expect(storage.getItem(PRACTICE_STORAGE_KEY)).toBe(future);
  });
});
