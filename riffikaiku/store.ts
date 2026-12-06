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
 * Kaksi käyttötapaa, kaksi erillistä edistymistä (0.4):
 * - **Riffikaiku-peli – virtuaalikitara** käyttää `board`-kenttiä: todelliset läpäisyt (`run.board`,
 *   `levels.board`, `stats.board`, `results`). Ennätys `stats.board[riffi].best` = vähiten vääriä säveliä
 *   loppuun soitetussa yrityksessä; puuttuu ennen 0.4:ää tallennetuista tilastoista.
 * - **Riffiharjoitus – oikea kitara** käyttää erillistä harjoitustallennetta: itse kuitatut riffit (`marked`)
 *   ja kerrat, jolloin mikrofoni kuuli koko riffin oikeassa järjestyksessä (`heard`). Nämä eivät ole
 *   läpäisyjä, eikä niitä näytetä samalla nimellä.
 * - Vanhat mikrofonipelin tulokset (`run.mic`, `levels.mic`, `stats.mic`, `input: 'mic'`) säilyvät
 *   sellaisinaan. Niitä ei muuteta harjoituksen kuittauksiksi: virheetön mikrofonipelin läpäisy ei kerro,
 *   että pelaaja itse pitää riffiä harjoiteltuna. Ne näytetään harjoitusnäkymässä erikseen.
 *
 * Siirto 0.2:n nelitasoisesta rakenteesta (ei structure-kenttää): vanhat tasonumerot eivät vastaa
 * kotitreenejä (vanha taso 2 oli B-kieli, uusi Kotitreeni 2 on G-kieli), joten suoritettuja tasoja ei
 * siirretä eikä mitään merkitä läpäistyksi tasonumeron perusteella. Riffikohtaiset tilastot ja tulokset
 * säilyvät tunnisteittain (samat tunnisteet = samat sävelet). Kesken olleen tason 1 läpäistyt riffit
 * siirtyvät Kotitreeni 1:een vain, jos täsmälleen sama riffi kuuluu siihen. Vanhat tulokset merkitään
 * legacy-tunnisteella, koska niiden level-numero viittaa vanhaan rakenteeseen.
 */
import { tagged, writeStored } from '../shared/storage-writes';
import type { AnswerInput } from './sequence';
import { LEVELS, RIFFS, TUTORIAL, levelOf, type Riff } from './riffs';

export const RIFF_STORAGE_KEY = 'musiikin-kartta:riffikaiku:v1';
export const PRACTICE_STORAGE_KEY = 'musiikin-kartta:riffikaiku:harjoitus:v1';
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
export type RiffStat = { done: number; solo: number; passed?: number; lastAt: number;
  /** Vähiten vääriä säveliä yhdessä loppuun soitetussa yrityksessä (ennätys). Puuttuu ennen 0.4:ää. */
  best?: number };
/** Harjoitustilan vaiheet: kuuntele, opettele, kokeile muistista. */
export type PracticeStep = 'listen' | 'learn' | 'recall';
export const PRACTICE_STEPS: readonly PracticeStep[] = ['listen', 'learn', 'recall'];
export type PracticeData = {
  /** Itse kuitatut riffit: tunniste → kuittauksen aika. */
  marked: Record<string, number>;
  /** Kuinka monta kertaa mikrofoni kuuli koko riffin oikeassa järjestyksessä (Kokeile muistista). */
  heard: Record<string, number>;
  /** Viimeksi harjoiteltu riffi ja vaihe (Jatka-painike). */
  last: { riff: string; step: PracticeStep } | null;
};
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
  /** Oikean kitaran riffiharjoitus (0.4). Puuttuu vanhoista tallennuksista. */
  practice: PracticeData;
};

export const freshRiffData = (): RiffData => ({ version: 1, structure: STRUCTURE, tutorialDone: false, input: 'mic', fullBoard: false, device: '',
  stats: { mic: {}, board: {} }, results: [], run: { mic: { level: 1, passed: [] }, board: { level: 1, passed: [] } }, levels: { mic: [], board: [] },
  practice: { marked: {}, heard: {}, last: null } });

const count = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0;
const isInput = (v: unknown): v is AnswerInput => v === 'mic' || v === 'board';
const levelNumber = (v: unknown): v is number => Number.isInteger(v) && LEVELS.some(l => l.number === v);
const validStat = (s: unknown): s is RiffStat => {
  const x = s as RiffStat;
  return !!x && typeof x === 'object' && count(x.done) && count(x.solo) && count(x.lastAt) && x.solo <= x.done &&
    (x.passed === undefined || count(x.passed) && x.passed <= x.done && x.solo <= x.passed) && (x.best === undefined || count(x.best));
};
const knownRiff = (id: string) => RIFFS.some(r => r.id === id);
type Fields = Record<string, unknown>;
const fields = (value: unknown): Fields | null =>
  value && typeof value === 'object' && !Array.isArray(value) ? value as Fields : null;
function readFields(raw: string | null): Fields | null {
  try { return fields(JSON.parse(raw ?? 'null')); } catch { return null; }
}
/** Harjoitustilan kentät: vain tunnetut riffit ja kelvolliset luvut. */
function decodePractice(raw: unknown): PracticeData {
  const out: PracticeData = { marked: {}, heard: {}, last: null };
  const p = raw as Partial<PracticeData> | null;
  if (!p || typeof p !== 'object') return out;
  for (const key of ['marked', 'heard'] as const) {
    const map = p[key];
    if (map && typeof map === 'object') for (const [id, v] of Object.entries(map)) if (knownRiff(id) && count(v)) out[key][id] = v;
  }
  const last = p.last;
  if (last && typeof last === 'object' && typeof last.riff === 'string' && knownRiff(last.riff) && PRACTICE_STEPS.includes(last.step)) out.last = { riff: last.riff, step: last.step };
  return out;
}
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
  data.practice = decodePractice(d.practice);
  if (Array.isArray(d.results)) data.results = d.results.filter(validResult).slice(-300).map(r => legacy && !r.legacy ? { ...r, legacy: true } : r);
  return data;
}

export class RiffStore {
  data: RiffData;
  private pendingWrites = 0;
  private memoryOnly = false;
  private practiceFields: Fields = {};
  private practiceListeners = new Set<() => void>();
  private practiceInMemory = false;
  private practiceWarning = '';
  private gameWarning = '';
  private migration?: Promise<void>;

  getWarning = () => this.practiceWarning || this.gameWarning;
  /** storage puuttuu tai heittää (yksityinen ikkuna, estetty tallennus): peli toimii ilman tallennusta. */
  constructor(private storage?: Pick<Storage, 'getItem' | 'setItem'>, private locks?: LockManager) {
    this.data = freshRiffData();
    this.data = this.read().data;
    const snapshot = this.practiceSnapshot();
    this.showPractice(snapshot.value);
    if (!snapshot.writable && this.storage) this.warnPractice();
    if (snapshot.migrate) {
      const migration = this.changePractice(() => false, true);
      if (migration) this.migration = migration;
    } else if (snapshot.writable) {
      this.removeEmbeddedPractice();
    }
  }

  private current(): string | null {
    if (!this.storage || this.memoryOnly) return null;
    try { return this.storage.getItem(RIFF_STORAGE_KEY); }
    catch { this.warnGame(); return null; }
  }

  private read(raw = this.current()): { data: RiffData; fields: Record<string, unknown> | null } {
    if (!this.storage || this.memoryOnly) return { data: this.data, fields: null };
    try {
      const old = raw === null ? {} : JSON.parse(raw);
      if (old && typeof old === 'object' && (raw === null || old.version === 1)) {
        return { data: { ...decodeRiffData(raw), practice: this.data.practice }, fields: old };
      }
    } catch { /* Vanha tai vioittunut tallenne jää koskematta. */ }
    return { data: this.data, fields: null };
  }

  private change<T>(edit: (data: RiffData) => T | undefined, completed?: (result: T) => void): T | undefined {
    const snapshot = this.pendingWrites ? null : this.read();
    if (snapshot) this.data = snapshot.data;
    const outcome = edit(this.data);
    if (outcome === undefined) return;
    if (!this.ordered || !this.storage || this.memoryOnly) {
      this.save(snapshot?.fields ?? null, this.data);
      completed?.(outcome);
      return outcome;
    }

    this.pendingWrites++;
    let actual = outcome;
    let committed: RiffData | undefined;
    const commit = (raw: string | null, revision: number, id: string) => {
      const current = this.read(raw);
      const updated = current.fields ? edit(current.data) : undefined;
      if (updated === undefined) {
        if (!current.fields) this.warnGame();
        else committed = current.data;
        return;
      }
      actual = updated;
      const saved = this.save(current.fields, current.data, revision, id);
      if (saved !== undefined) committed = current.data;
      return saved;
    };
    const persist = () => writeStored(RIFF_STORAGE_KEY, () => this.current(), commit, this.locks);
    const operation = this.migration ? this.migration.then(persist) : persist();
    void operation.catch(() => this.warnGame()).then(() => {
      this.pendingWrites--;
      if (!this.pendingWrites && !this.memoryOnly && committed) this.data = { ...committed, practice: this.data.practice };
      completed?.(actual);
    });
    return outcome;
  }

  private get ordered() { return !!this.locks || typeof window !== 'undefined'; }

  private warnGame() {
    this.memoryOnly = true;
    this.gameWarning = 'Selain ei voinut tallentaa pelin edistymistä. Tämän sivun tulokset voivat kadota, kun suljet sivun.';
    this.practiceListeners.forEach(listener => listener());
  }

  private save(old: Fields | null, data: RiffData, revision?: number, id?: string) {
    if (!old || !this.storage) { this.warnGame(); return; }
    try {
      const game: Partial<RiffData> = { ...data };
      delete game.practice;
      const next = { ...old, ...game };
      // Poista vanha kenttä vasta, kun siirretty tallenne on vahvistettu.
      if (Object.hasOwn(next, 'practice')) {
        if (readFields(this.storage.getItem(PRACTICE_STORAGE_KEY))?.version !== 1) {
          this.warnGame();
          return;
        }
        delete next.practice;
      }
      const raw = JSON.stringify(tagged(next, revision, id));
      this.storage.setItem(RIFF_STORAGE_KEY, raw);
      return raw;
    } catch { this.warnGame(); }
  }

  private removeEmbeddedPractice() {
    const raw = this.current();
    const game = readFields(raw);
    if (game?.version !== 1 || !Object.hasOwn(game, 'practice') || !this.storage) return;
    const apply = (current: string | null, revision?: number, id?: string) => {
      const old = readFields(current);
      if (old?.version !== 1 || !Object.hasOwn(old, 'practice') || !this.storage) return;
      try {
        if (readFields(this.storage.getItem(PRACTICE_STORAGE_KEY))?.version !== 1) return;
        delete old.practice;
        const raw = JSON.stringify(tagged(old, revision, id));
        this.storage.setItem(RIFF_STORAGE_KEY, raw);
        return raw;
      } catch { this.warnGame(); }
    };
    if (!this.ordered) { apply(raw); return; }
    return writeStored(RIFF_STORAGE_KEY, () => this.current(), apply, this.locks).catch(() => this.warnGame());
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
    }, completed)!;
  }

  private practiceSnapshot(raw = this.currentPractice()): { value: Fields; migrate: boolean; writable: boolean } {
    if (!this.storage || this.practiceInMemory) return { value: this.practiceFields, migrate: false, writable: false };
    try {
      if (raw !== null) {
        const saved = readFields(raw);
        if (saved?.version !== 1) return { value: {}, migrate: false, writable: false };
        return { value: saved, migrate: false, writable: true };
      }
      const legacy = readFields(this.storage.getItem(RIFF_STORAGE_KEY));
      const embedded = legacy?.version === 1 ? fields(legacy.practice) : null;
      return { value: embedded ?? {}, migrate: embedded !== null, writable: true };
    } catch {
      return { value: this.practiceFields, migrate: false, writable: false };
    }
  }

  private currentPractice() {
    if (!this.storage || this.practiceInMemory) return null;
    try { return this.storage.getItem(PRACTICE_STORAGE_KEY); }
    catch { this.warnPractice(); return null; }
  }

  private warnPractice() {
    this.practiceInMemory = true;
    this.practiceWarning = 'Selain ei voinut tallentaa riffiharjoitusta. Tämän sivun muutokset voivat kadota, kun suljet sivun.';
    this.practiceListeners.forEach(listener => listener());
  }

  private showPractice(value: Fields) {
    this.practiceFields = value;
    this.data.practice = decodePractice(value);
    this.practiceListeners.forEach(listener => listener());
  }

  getPractice = () => this.data.practice;
  subscribePractice = (listener: () => void) => {
    this.practiceListeners.add(listener);
    return () => { this.practiceListeners.delete(listener); };
  };
  refreshPractice(cleared = false) {
    if (cleared && this.storage) {
      try {
        if (this.storage.getItem(PRACTICE_STORAGE_KEY) !== null) return;
      } catch { this.warnPractice(); return; }
      this.practiceWarning = '';
      this.practiceInMemory = false;
      this.showPractice({});
      return;
    }
    this.showPractice(this.practiceSnapshot().value);
  }

  private changePractice(change: (value: Fields) => boolean, migrationOnly = false) {
    let migrated = false;
    const apply = (raw: string | null, revision?: number, id?: string) => {
      const snapshot = this.practiceSnapshot(raw);
      const value = { ...snapshot.value };
      const changed = change(value);
      if (!snapshot.migrate && (migrationOnly || !changed)) {
        this.showPractice(value);
        return;
      }
      let written: string | undefined;
      if (snapshot.writable && this.storage) {
        try {
          written = JSON.stringify(tagged({ marked: {}, heard: {}, last: null, ...value, version: 1 }, revision, id));
          this.storage.setItem(PRACTICE_STORAGE_KEY, written);
          migrated = snapshot.migrate;
        } catch { written = undefined; this.warnPractice(); }
      } else {
        this.warnPractice();
      }
      this.showPractice(value);
      return written;
    };
    if (!this.ordered || !this.storage || this.practiceInMemory) {
      apply(this.currentPractice());
      if (migrated) this.removeEmbeddedPractice();
      return;
    }
    return writeStored(PRACTICE_STORAGE_KEY, () => this.currentPractice(), apply, this.locks)
      .then(() => { if (migrated) return this.removeEmbeddedPractice(); })
      .catch(() => this.warnPractice());
  }

  // ---- oikean kitaran riffiharjoitus ----
  /** Itse kuitattu (true) tai kuittaus poistettu (false). */
  setMarked(riff: string, on: boolean, at = Date.now()) {
    if (!knownRiff(riff)) return;
    this.changePractice(value => {
      const marked = { ...fields(value.marked) };
      if (on ? count(marked[riff]) : !Object.hasOwn(marked, riff)) return false;
      if (on) marked[riff] = at; else delete marked[riff];
      value.marked = marked;
      return true;
    });
  }
  /** Mikrofoni kuuli koko riffin oikeassa järjestyksessä. */
  addHeard(riff: string) {
    if (!knownRiff(riff)) return;
    this.changePractice(value => {
      const heard = fields(value.heard);
      const previous = heard?.[riff];
      value.heard = { ...heard, [riff]: (count(previous) ? previous : 0) + 1 };
      return true;
    });
  }
  setPracticeLast(riff: string, step: PracticeStep) {
    if (!knownRiff(riff)) return;
    this.changePractice(value => {
      const last = fields(value.last);
      if (last?.riff === riff && last.step === step) return false;
      value.last = { ...last, riff, step };
      return true;
    });
  }
}

export type RecordOutcome = { levelComplete: boolean; firstPass: boolean; firstStar: boolean; newBest: boolean };
