/**
 * Riffikaiun oma edistyminen. Erillinen avain: Kitaraharjoittelijan versio 3
 * (musiikin-kartta:harjoittelu) ei muutu. Raakaääntä ei tallenneta, eikä mitään lähetetä palvelimelle.
 *
 * Kotitreenit (koodissa ”level”): jokaisella vastaustavalla (mic / board) on oma meneillään oleva
 * kierros (run) ja omat suoritetut kotitreenit (levels). Kotitreeni suoritetaan, kun sen kolme riffiä on
 * soitettu virheettömästi (kaikki vihreinä) saman kierroksen aikana. Seuraavaan siirrytään vain
 * pelaajan valinnasta.
 *
 * Kentät lisättiin versioon 1 taaksepäin yhteensopivasti; mitään ei poisteta.
 *
 * Siirto 0.2:n nelitasoisesta rakenteesta (ei structure-kenttää): vanhat tasonumerot eivät vastaa
 * kotitreenejä (vanha taso 2 oli B-kieli, uusi Kotitreeni 2 on G-kieli), joten suoritettuja tasoja ei
 * siirretä eikä mitään merkitä läpäistyksi tasonumeron perusteella. Riffikohtaiset tilastot ja tulokset
 * säilyvät tunnisteittain (samat tunnisteet = samat sävelet). Kesken olleen tason 1 läpäistyt riffit
 * siirtyvät Kotitreeni 1:een vain, jos täsmälleen sama riffi kuuluu siihen. Vanhat tulokset merkitään
 * legacy-tunnisteella, koska niiden level-numero viittaa vanhaan rakenteeseen.
 */
import { forgetKept, readKept, recoverStored, replaceMirror, tagged, writeStored, type ShownEvidence, type StoreNotice,
  type StoreResult } from '../shared/storage-writes';
import type { AnswerInput } from './sequence';
import { LEVELS, TUTORIAL, levelOf, type Riff } from './riffs';

export const RIFF_STORAGE_KEY = 'musiikin-kartta:riffikaiku:v1';
const VERSIONS = [1] as const;
const INPUTS = ['mic', 'board'] as const;

export type RiffResult = {
  riff: string;
  input: AnswerInput;
  /** Avattiinko sävelvihje riffiyrityksen aikana. */
  hint: boolean;
  /** Vakaat väärät sävelet ja väärän oktaavin havainnot. */
  wrong: number;
  octave: number;
  /** Mallin uusintakuuntelut riffiyrityksen aikana. */
  replays: number;
  /** Vastausvuoron kesto ensimmäisestä kuuntelun alusta loppuun. */
  ms: number;
  at: number;
  /** Kaikki pallukat vihreinä. Puuttuu 0.1-version tuloksista. */
  passed?: boolean;
  level?: number;
  /** Tulos on tallennettu ennen kotitreenejä: level viittaa vanhaan nelitasoiseen rakenteeseen. */
  legacy?: boolean;
};

/** done: loppuun soitetut yritykset · passed: virheettömät · solo: virheettömät ilman vihjettä. */
export type RiffStat = { done: number; solo: number; passed?: number; lastAt: number; best?: number };
export type LevelRun = { level: number; passed: string[] };
export const STRUCTURE = 'kotitreenit';
export type RiffData = {
  version: 1;
  /** Harjoitusrakenne, johon run ja levels viittaavat. Puuttuu 0.1–0.2-tallennuksista. */
  structure: typeof STRUCTURE;
  tutorialDone: boolean;
  /** Viimeksi käytetty vastaustapa. */
  input: AnswerInput;
  /** 0.2: näytettiinkö koko otelauta. 0.3:sta alkaen koko otelauta näkyy aina; kenttä säilytetään. */
  fullBoard: boolean;
  /** Valittu äänitulo (selaimen deviceId); tyhjä = järjestelmän oletus. */
  device: string;
  /** Tilastot vastaustavoittain: mikrofonin ja otelaudan tulokset eivät sekoitu. */
  stats: Record<AnswerInput, Record<string, RiffStat>>;
  results: RiffResult[];
  run: Record<AnswerInput, LevelRun>;
  /** Läpäistyt tasot vastaustavoittain. */
  levels: Record<AnswerInput, number[]>;
};

export const freshRiffData = (): RiffData => ({ version: 1, structure: STRUCTURE, tutorialDone: false, input: 'mic', fullBoard: false, device: '',
  stats: { mic: {}, board: {} }, results: [], run: { mic: { level: 1, passed: [] }, board: { level: 1, passed: [] } }, levels: { mic: [], board: [] } });

const count = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0;
const isInput = (v: unknown): v is AnswerInput => v === 'mic' || v === 'board';
const levelNumber = (v: unknown): v is number => Number.isInteger(v) && LEVELS.some(l => l.number === v);
const validStat = (s: unknown): s is RiffStat => {
  const x = s as RiffStat;
  return !!x && typeof x === 'object' && count(x.done) && count(x.solo) && count(x.lastAt) && x.solo <= x.done &&
    (x.passed === undefined || count(x.passed) && x.passed <= x.done && x.solo <= x.passed);
};
const validResult = (r: unknown): r is RiffResult => {
  const x = r as RiffResult;
  return !!x && typeof x === 'object' && typeof x.riff === 'string' && isInput(x.input) && typeof x.hint === 'boolean' &&
    (['wrong', 'octave', 'replays', 'ms', 'at'] as const).every(k => count(x[k])) &&
    (x.passed === undefined || typeof x.passed === 'boolean') && (x.level === undefined || Number.isInteger(x.level) && x.level > 0);
};

/** Lukee tallennuksen. Virheellinen tai tuntematon data palautetaan tyhjänä, ei kaadu. */
export function decodeRiffData(raw: string | null): RiffData {
  const data = freshRiffData();
  if (!raw) return data;
  let parsed: unknown;
  try { parsed = JSON.parse(raw); } catch { return data; }
  const d = parsed as Partial<RiffData> | null;
  if (!d || d.version !== 1) return data;
  data.tutorialDone = d.tutorialDone === true;
  data.fullBoard = d.fullBoard === true;
  if (typeof d.device === 'string') data.device = d.device.slice(0, 256);
  if (isInput(d.input)) data.input = d.input;
  const legacy = d.structure !== STRUCTURE;
  for (const input of INPUTS) {
    const stats = d.stats?.[input];
    if (stats && typeof stats === 'object') for (const [id, s] of Object.entries(stats)) if (validStat(s)) data.stats[input][id] = { ...s };
    const run = d.run?.[input];
    if (legacy) {
      // Vain vanhan tason 1 kesken olleet, Kotitreeni 1:ssä täsmälleen samat riffit siirtyvät.
      if (run && run.level === 1 && Array.isArray(run.passed)) data.run[input] = { level: 1, passed: LEVELS[0].riffs.map(r => r.id).filter(id => run.passed.includes(id)) };
      continue;
    }
    if (run && levelNumber(run.level) && Array.isArray(run.passed)) {
      const ids = LEVELS.find(l => l.number === run.level)!.riffs.map(r => r.id);
      data.run[input] = { level: run.level, passed: ids.filter(id => run.passed.includes(id)) };
    }
    const levels = d.levels?.[input];
    if (Array.isArray(levels)) data.levels[input] = [...new Set(levels.filter(levelNumber))].sort((a, b) => a - b);
  }
  if (Array.isArray(d.results)) data.results = d.results.filter(validResult).slice(-300).map(r => legacy && !r.legacy ? { ...r, legacy: true } : r);
  return data;
}

export class RiffStore {
  data: RiffData;
  private warning = '';
  private listeners = new Set<() => void>();
  getWarning = () => this.warning;
  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  };
  private pendingWrites = 0;
  private initialization?: Promise<void>;
  private gameQueue = Promise.resolve();
  private unsavedGame = new Set<RiffResult>();
  get unconfirmed() { return [...this.unsavedGame]; }
  getUnconfirmedCount = () => this.unsavedGame.size;
  private memoryOnly = false;
  /** UUSI-01.4: talletetut eriävät kopiot, epäselvä vanha aie ja tuntematon versio. */
  private evidence: StoreNotice = { mirror: 'ajantasainen', kept: [] };
  private stored: string | null = null;
  getEvidence = () => this.evidence;

  constructor(private storage?: Pick<Storage, 'getItem' | 'setItem'>, private locks?: LockManager) {
    this.data = freshRiffData();
    this.data = this.read().data;
  }

  initialize() {
    return this.initialization ??= this.recover();
  }

  async recover() {
    if (!this.storage || !this.ordered) return;
    try {
      const current = await recoverStored(RIFF_STORAGE_KEY, this.storage, this.locks, { versions: VERSIONS });
      this.remember(current);
      const snapshot = this.read(current.raw);
      if (!snapshot.fields) { this.warnGame(); return; }
      if (!this.pendingWrites) this.data = snapshot.data;
      this.warning = this.mirrorWarning(current);
    } catch { this.warnGame(); }
    finally { this.listeners.forEach(listener => listener()); }
  }

  private remember(result: StoreResult) {
    const { mirror, kept, ambiguous, unknown } = result;
    // Julkaisun epäonnistuessa talletettuja kopioita ei luettu. Aiempi tieto niistä jää näkyviin.
    this.evidence = result.unread ? { ...this.evidence, mirror } : { mirror, kept, ambiguous, unknown };
    this.stored = result.raw;
  }

  private mirrorWarning(result: StoreResult) {
    return result.mirror === 'ajantasainen' || result.mirror === 'tuntematon' ? ''
      : 'Pelin edistyminen on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.';
  }

  /** Eriävät kopiot, epäselvä aie ja korvaamaton tuntematon tallenne vientitiedostoksi. */
  async evidenceExport() {
    const { copies, ambiguous } = await readKept(RIFF_STORAGE_KEY, this.locks);
    return { type: 'eriavat-selaintallenteet', key: RIFF_STORAGE_KEY, exportedAt: Date.now(),
      copies: copies.map(({ reason, at, revision, digest, raw }) => ({ reason, at, revision, digest, raw })),
      ambiguous: ambiguous ?? null, current: this.evidence.unknown?.where === 'tallenne' ? this.stored : null };
  }

  private async evidenceAction(action: (storage: Pick<Storage, 'getItem' | 'setItem'>) => Promise<StoreResult>) {
    const storage = this.storage;
    if (!storage || !this.ordered) return;
    await (this.gameQueue = this.gameQueue.then(async () => {
      try {
        const result = await action(storage);
        this.remember(result);
        if (!this.pendingWrites) this.data = this.read(result.raw).data;
        this.memoryOnly = false;
        this.warning = this.mirrorWarning(result);
      } catch { this.warnGame(); }
      finally { this.listeners.forEach(listener => listener()); }
    }));
  }

  /** Poistaa vain ilmoituksessa näytetyt kopiot ja epäselvän aikeen (UUSI-01.5). */
  forgetEvidence(shown: ShownEvidence) {
    return this.evidenceAction(storage => forgetKept(RIFF_STORAGE_KEY, storage, shown, this.locks, { versions: VERSIONS }));
  }

  /** Erikseen vahvistettu korvaus. Tuntematon alkuperäinen jää talteen eriävien kopioiden joukkoon. */
  replaceUnknown() {
    const unknown = this.evidence.unknown;
    if (!unknown) return Promise.resolve();
    if (unknown.where === 'peili') {
      return this.evidenceAction(storage => replaceMirror(RIFF_STORAGE_KEY, storage, unknown.digest, this.locks, { versions: VERSIONS }));
    }
    return this.evidenceAction(storage => writeStored(RIFF_STORAGE_KEY, storage,
      (_raw, revision, id) => JSON.stringify(tagged(freshRiffData(), revision, id)), this.locks,
      { versions: VERSIONS, replace: unknown.digest }));
  }

  private current(): string | null {
    if (!this.storage) return null;
    try { return this.storage.getItem(RIFF_STORAGE_KEY); }
    catch { this.warnGame(); return null; }
  }

  private read(raw = this.current()): { data: RiffData; fields: Record<string, unknown> | null } {
    if (!this.storage) return { data: this.data, fields: null };
    try {
      const old = raw === null ? {} : JSON.parse(raw);
      if (old && typeof old === 'object' && (raw === null || old.version === 1)) {
        return { data: decodeRiffData(raw), fields: old };
      }
    } catch { /* Vanha tai vioittunut tallenne jää koskematta. */ }
    return { data: this.data, fields: null };
  }

  private change<T>(edit: (data: RiffData) => T | undefined, completed?: (result: T, confirmed: boolean) => void): T | undefined {
    const snapshot = this.pendingWrites || this.memoryOnly ? null : this.read();
    if (snapshot) this.data = snapshot.data;
    const outcome = edit(this.data);
    if (outcome === undefined && !this.ordered) return;
    if (!this.ordered || !this.storage) {
      const raw = snapshot?.fields && this.gameRaw(snapshot.fields, this.data);
      let confirmed = false;
      if (raw && this.storage) {
        try { this.storage.setItem(RIFF_STORAGE_KEY, raw); confirmed = true; }
        catch { this.warnGame(); }
      } else if (this.storage || this.ordered) this.warnGame();
      if (outcome !== undefined) completed?.(outcome, confirmed);
      return outcome;
    }

    const storage = this.storage;
    this.pendingWrites++;
    let actual = outcome;
    this.gameQueue = this.gameQueue.then(async () => {
      try {
        const saved = await writeStored(RIFF_STORAGE_KEY, storage, (raw, revision, id) => {
          const current = this.read(raw);
          if (!current.fields) throw new Error('Pelin tallenne on tuntematon.');
          const updated = edit(current.data);
          if (updated === undefined) return;
          actual = updated;
          return this.gameRaw(current.fields, current.data, revision, id);
        }, this.locks, { versions: VERSIONS });
        this.memoryOnly = false;
        this.remember(saved);
        this.warning = this.mirrorWarning(saved);
        if (this.pendingWrites === 1) this.data = this.read(saved.raw).data;
        if (actual !== undefined) completed?.(actual, true);
      } catch {
        this.warnGame();
        if (actual !== undefined) completed?.(actual, false);
      } finally {
        this.pendingWrites--;
        this.listeners.forEach(listener => listener());
      }
    });
    return outcome;
  }

  private get ordered() { return !!this.locks || typeof window !== 'undefined'; }

  private warnGame() {
    this.memoryOnly = true;
    this.warning = 'Selain ei voinut tallentaa pelin edistymistä. Tämän sivun tuloksia voi ladata erikseen.';
    this.listeners.forEach(listener => listener());
  }

  private gameRaw(old: Record<string, unknown>, data: RiffData, revision?: number, id?: string) {
    // A säilyttää myös upotetun harjoituksen ja B:n kirjoittamat tuntemattomat kentät.
    return JSON.stringify(tagged({ ...old, ...data }, revision, id));
  }

  private changeSetting<K extends 'input' | 'fullBoard' | 'device'>(key: K, value: RiffData[K]) {
    this.change(data => {
      if (data[key] === value) return;
      data[key] = value;
      return true;
    });
  }
  setInput(input: AnswerInput) { this.changeSetting('input', input); }
  setFullBoard(on: boolean) { this.changeSetting('fullBoard', on); }
  setDevice(device: string) { this.changeSetting('device', device); }
  /** Tasot, jotka voi valita tasovalikosta: läpäistyt, nykyinen ja seuraava läpäisemätön. */
  unlockedLevels(input: AnswerInput): number[] {
    const top = Math.max(this.data.run[input].level, ...this.data.levels[input].map(n => n + 1));
    return LEVELS.map(l => l.number).filter(n => n <= top);
  }
  finishTutorial() {
    this.change(data => {
      if (data.tutorialDone) return;
      data.tutorialDone = true;
      return true;
    });
  }

  run(input: AnswerInput): LevelRun { return this.data.run[input]; }
  completedLevels(input: AnswerInput): number[] { return this.data.levels[input]; }
  level(input: AnswerInput) { return LEVELS.find(l => l.number === this.data.run[input].level)!; }
  /** Tasokierroksen seuraava läpäisemätön riffi, tai null kun kaikki kolme on läpäisty. */
  currentRiff(input: AnswerInput): Riff | null {
    const run = this.data.run[input];
    return this.level(input).riffs.find(r => !run.passed.includes(r.id)) ?? null;
  }
  /** Aloittaa tason alusta (uusi kierros). Läpäistyt tasot säilyvät. */
  startLevel(input: AnswerInput, level: number) {
    if (!levelNumber(level)) return;
    this.change(data => {
      data.run[input] = { level, passed: [] };
      return true;
    });
  }

  /**
   * Kirjaa yhden loppuun soitetun riffiyrityksen kerran. Opastus merkitään tehdyksi, mutta se ei ole
   * tasotulos. Palauttaa levelComplete = true sillä kirjauksella, jolla tason kolmas riffi läpäistiin,
   * ja tiedot uusista saavutuksista (ensimmäinen läpäisy, ensimmäinen tähti, uusi ennätys).
   */
  record(result: RiffResult, completed?: (outcome: RecordOutcome) => void): RecordOutcome {
    return this.change(data => {
      if (result.riff === TUTORIAL.id) {
        data.tutorialDone = true;
        return { levelComplete: false, firstPass: false, firstStar: false, newBest: false };
      }
      const { input } = result, passed = result.passed === true;
      const stats = data.stats[input];
      const prev = stats[result.riff] ?? { done: 0, solo: 0, passed: 0, lastAt: 0 };
      const solo = passed && !result.hint;
      const firstPass = passed && (prev.passed ?? 0) === 0, firstStar = solo && prev.solo === 0;
      // Ennätys: vähemmän vääriä säveliä kuin aiemmin. Ensimmäinen kirjaus (myös vanhassa tilastossa,
      // jossa ennätystä ei vielä seurattu) aloittaa seurannan, mutta ei ole ”uusi ennätys”.
      const newBest = prev.best !== undefined && result.wrong < prev.best;
      const best = prev.best === undefined ? result.wrong : Math.min(prev.best, result.wrong);
      stats[result.riff] = { ...prev, done: prev.done + 1, passed: (prev.passed ?? 0) + (passed ? 1 : 0),
        solo: prev.solo + (solo ? 1 : 0), lastAt: result.at, best };
      data.results = [...data.results, { ...result, level: result.level ?? levelOf(result.riff)?.number }].slice(-300);
      let levelComplete = false;
      const run = data.run[input], level = LEVELS.find(candidate => candidate.number === run.level)!;
      if (passed && level.riffs.some(r => r.id === result.riff) && !run.passed.includes(result.riff)) {
        run.passed = level.riffs.map(r => r.id).filter(id => id === result.riff || run.passed.includes(id));
        if (run.passed.length === level.riffs.length) {
          levelComplete = true;
          if (!data.levels[input].includes(level.number)) data.levels[input] = [...data.levels[input], level.number].sort((a, b) => a - b);
        }
      }
      return { levelComplete, firstPass, firstStar, newBest };
    }, (outcome, confirmed) => {
      if (!confirmed && this.ordered) {
        this.unsavedGame.add(result);
        this.listeners.forEach(listener => listener());
      }
      completed?.(outcome);
    })!;
  }

}

export type RecordOutcome = { levelComplete: boolean; firstPass: boolean; firstStar: boolean; newBest: boolean };
