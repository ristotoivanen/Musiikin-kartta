import { afterEach, expect, it, vi } from 'vitest';
import { completedPrefix, createProgressStore, decodeProgress } from '../ensikeikka/progress';

it.each([null, '{', 'null', '[]', '{"version":2,"completed":[1,2]}', '{"version":1,"completed":"1"}', '{"version":1,"completed":[2]}'])('aloittaa turvallisesti tyhjästä virheellisellä tallenteella %s', raw => {
  expect(decodeProgress(raw, [1, 2])).toEqual([]);
});

it('palauttaa setin järjestyksessä ja sivuuttaa tuntemattomat tai toistuvat tunnisteet', () => {
  expect(decodeProgress('{"version":1,"completed":[2,1,1,99,"1"]}', [1, 2])).toEqual([1, 2]);
  expect(decodeProgress('{"version":1,"completed":[1,3]}', [1, 2])).toEqual([1]);
});

const v1 = (completed: number[]) => JSON.stringify({ version: 1, completed });
const firstGig = [1, 2, 3, 4, 5];
const allSongs = [...firstGig, 6, 7, 8, 9];
const nextIn = (songs: number[], song: number) => (saved: readonly number[]) =>
  songs[completedPrefix(saved, songs).length] === song;

function storage(initial: string | null) {
  let raw = initial;
  const localStorage = {
    getItem: vi.fn(() => raw),
    setItem: vi.fn((_key: string, value: string) => { raw = value; }),
    removeItem: vi.fn(() => { raw = null; }),
  };
  let queue = Promise.resolve();
  vi.stubGlobal('window', { localStorage, addEventListener: vi.fn(), removeEventListener: vi.fn() });
  vi.stubGlobal('navigator', {
    locks: { request: (_key: string, change: () => void) => {
      const result = queue.then(change);
      queue = result.then(() => {});
      return result;
    } },
  });
  return localStorage;
}

afterEach(() => vi.unstubAllGlobals());

it('säilyttää v1-tallenteen uudet ja vieraat kappaleet vanhan keikan kirjoittaessa', async () => {
  const disk = storage(v1([1, 2, 6, 99]));
  const rollback = createProgressStore(firstGig);
  expect(rollback.read().completed).toEqual([1, 2, 6, 99]);
  expect(disk.setItem).not.toHaveBeenCalled();
  await rollback.complete(3, nextIn(firstGig, 3));
  expect(createProgressStore(allSongs).read().completed).toEqual([1, 2, 3, 6, 99]);
});

it('sarjallistaa eri välilehtien suoritukset ja estää nollausta edeltäneen tilan yhdistämisen', async () => {
  const disk = storage(v1([1, 2]));
  const oldTab = createProgressStore(firstGig);
  const newTab = createProgressStore(allSongs);
  oldTab.read();
  newTab.read();

  await Promise.all([oldTab.complete(3, nextIn(firstGig, 3)), newTab.complete(6, nextIn([6, 7, 8, 9], 6))]);
  expect(disk.getItem()).toEqual(v1([1, 2, 3, 6]));

  await Promise.all([newTab.reset(), oldTab.complete(4, nextIn(firstGig, 4))]);
  expect(disk.getItem()).toBeNull();
  await oldTab.complete(1, nextIn(firstGig, 1));
  expect(newTab.read().completed).toEqual([1]);
});

it('pitää etenemisen muistissa täydessä tallennustilassa ja nollaa vanhan levytallenteen', async () => {
  const disk = storage(v1([1, 2]));
  disk.setItem.mockImplementation(() => { throw new DOMException('Täynnä', 'QuotaExceededError'); });
  const store = createProgressStore(firstGig);
  expect(await store.complete(3, nextIn(firstGig, 3))).toEqual({ completed: [1, 2, 3], saved: false });
  expect(await store.complete(4, nextIn(firstGig, 4))).toEqual({ completed: [1, 2, 3, 4], saved: false });
  expect(disk.getItem()).toEqual(v1([1, 2]));
  expect(await store.reset()).toEqual({ completed: [], saved: true });
  expect(disk.getItem()).toBeNull();
});

it('jatkaa estetyllä tallennuksella muistissa ja ilmoittaa epäonnistuneesta nollauksesta', async () => {
  storage(null);
  Object.defineProperty(window, 'localStorage', {
    get: () => { throw new DOMException('Estetty', 'SecurityError'); },
  });
  const store = createProgressStore(firstGig);
  expect(store.read()).toEqual({ completed: [], saved: false });
  expect(await store.complete(1, nextIn(firstGig, 1))).toEqual({ completed: [1], saved: false });
  expect(await store.reset()).toEqual({ completed: [], saved: false });
});

it('kirjoittaa virheellisen tallenteen tilalle validin tallenteen käyttäjän suorittaessa kappaleen', async () => {
  const disk = storage('{');
  const store = createProgressStore(firstGig);
  expect(store.read()).toEqual({ completed: [], saved: true });
  expect(disk.setItem).not.toHaveBeenCalled();
  expect(await store.complete(1, nextIn(firstGig, 1))).toEqual({ completed: [1], saved: true });
  expect(disk.getItem()).toEqual(v1([1]));
});


it('säilyttää tallentamattoman suorituksen ja varoituksen toisen välilehden kirjoituksen yli', async () => {
  const disk = storage(v1([1, 2]));
  const write = disk.setItem.getMockImplementation()!;
  disk.setItem.mockImplementationOnce(() => { throw new DOMException('Täynnä', 'QuotaExceededError'); });
  const store = createProgressStore(allSongs);
  const changed = vi.fn();
  store.subscribe(changed);
  const sync = vi.mocked(window.addEventListener).mock.calls[0][1] as (event: Partial<StorageEvent>) => void;
  const key = 'musiikin-kartta:ensikeikka';
  await store.complete(3, nextIn(firstGig, 3));
  write(key, v1([1, 2, 6]));
  sync({ key, newValue: v1([1, 2, 6]), storageArea: window.localStorage });
  expect(changed).toHaveBeenLastCalledWith({ completed: [1, 2, 3], saved: false });
  expect(store.read()).toEqual({ completed: [1, 2, 3], saved: false });
  disk.removeItem();
  sync({ key, newValue: null, storageArea: window.localStorage });
  expect(changed).toHaveBeenLastCalledWith({ completed: [], saved: false });
  expect(await store.complete(1, nextIn(firstGig, 1))).toEqual({ completed: [1], saved: true });
  expect(disk.getItem()).toEqual(v1([1]));
});

it('tallentaa muistissa kertyneet suoritukset, kun kirjoitus onnistuu samaan lähtötilaan', async () => {
  const disk = storage(v1([1, 2]));
  disk.setItem.mockImplementationOnce(() => { throw new DOMException('Täynnä', 'QuotaExceededError'); });
  const store = createProgressStore(firstGig);
  expect(await store.complete(3, nextIn(firstGig, 3))).toEqual({ completed: [1, 2, 3], saved: false });
  expect(await store.complete(4, nextIn(firstGig, 4))).toEqual({ completed: [1, 2, 3, 4], saved: true });
  expect(disk.getItem()).toEqual(v1([1, 2, 3, 4]));
});

it('säilyttää tuntemattoman version myös nollatessa', async () => {
  const future = '{"version":2,"completed":[10]}';
  const disk = storage(future);
  const store = createProgressStore(firstGig);
  expect(await store.complete(1, nextIn(firstGig, 1))).toEqual({ completed: [1], saved: false });
  expect(await store.reset()).toEqual({ completed: [], saved: false });
  expect(disk.getItem()).toBe(future);
});

it('jatkaa muistissa, kun Web Locks hylkää pyynnön ennen kirjoitusta', async () => {
  const disk = storage(v1([1]));
  vi.stubGlobal('navigator', { locks: { request: () => Promise.reject(new DOMException('Estetty', 'SecurityError')) } });
  const store = createProgressStore(firstGig);
  expect(await store.complete(2, nextIn(firstGig, 2))).toEqual({ completed: [1, 2], saved: false });
  expect(await store.reset()).toEqual({ completed: [], saved: false });
  expect(disk.getItem()).toEqual(v1([1]));
});
