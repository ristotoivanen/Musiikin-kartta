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
import { forgetKept, readKept, recoverStored, replaceMirror, tagged, writeStored, type ShownEvidence, type StoreNotice,
  type StoreResult } from '../shared/storage-writes';
import type { AnswerInput } from './sequence';
import { LEVELS, RIFFS, TUTORIAL, levelOf, type Riff } from './riffs';

export const RIFF_STORAGE_KEY = 'musiikin-kartta:riffikaiku:v1';
export const PRACTICE_STORAGE_KEY = 'musiikin-kartta:riffikaiku:harjoitus:v1';
/** UUSI-01.4: molempien tallenteiden ainoa tunnettu versio. Muita ei korvata tavallisella tallennuksella. */
const VERSIONS = [1] as const;
type Kind = 'game' | 'practice';
const KEYS: Record<Kind, string> = { game: RIFF_STORAGE_KEY, practice: PRACTICE_STORAGE_KEY };
const MIRROR_WARNINGS: Record<Kind, string> = {
  game: 'Pelin edistyminen on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.',
  practice: 'Riffiharjoitus on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.',
};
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
type PracticeDraft =
  | { kind: 'mark'; riff: string; markedAt: number | null }
  | { kind: 'heard'; riff: string }
  | { kind: 'last'; riff: string; step: PracticeStep };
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
  private initialization?: Promise<void>;
  private gameQueue = Promise.resolve();
  private practiceQueue = Promise.resolve();
  private unsavedGame = new Set<RiffResult>();
  private unsavedPractice: PracticeDraft[] = [];
  private separatedPractice = false;
  /** UUSI-01.4: talletetut eriävät kopiot, epäselvä vanha aie ja tuntematon versio kummallekin tallenteelle. */
  private evidence: Record<Kind, StoreNotice> = { game: { mirror: 'ajantasainen', kept: [] }, practice: { mirror: 'ajantasainen', kept: [] } };
  private stored: Record<Kind, string | null> = { game: null, practice: null };
  getGameEvidence = () => this.evidence.game;
  getPracticeEvidence = () => this.evidence.practice;

  getWarning = () => [this.gameWarning, this.practiceWarning].filter(Boolean).join(' ');
  get unconfirmed() { return { game: [...this.unsavedGame], practice: this.unsavedPractice }; }
  getUnconfirmedCount = () => this.unsavedGame.size + this.unsavedPractice.length;

  /** Synkroninen alustus palvelee myös selaintallennuksetonta peliä ja muistissa ajettavia harjoituksia. */
  constructor(private storage?: Pick<Storage, 'getItem' | 'setItem'>, private locks?: LockManager) {
    this.data = freshRiffData();
    this.data = this.read().data;
    const snapshot = this.practiceSnapshot();
    this.showPractice(snapshot.value);
    if (!snapshot.writable && this.storage) this.warnPractice();
    if (!this.ordered && snapshot.writable) {
      if (snapshot.migrate) this.changePractice(() => false, { migrationOnly: true });
      else this.removeEmbeddedPractice();
    }
  }

  initialize() {
    return this.initialization ??= this.recover();
  }

  async recover() {
    if (!this.storage || !this.ordered) return;
    let game: string | null = null;
    try {
      const current = await recoverStored(RIFF_STORAGE_KEY, this.storage, this.locks, { versions: VERSIONS });
      this.remember('game', current);
      game = current.raw;
      const snapshot = this.read(game);
      if (snapshot.fields) {
        if (!this.pendingWrites) this.data = snapshot.data;
        this.gameWarning = this.mirrorWarning('game', current);
      } else this.warnGame();
    } catch { this.warnGame(); }
    try {
      const current = await recoverStored(PRACTICE_STORAGE_KEY, this.storage, this.locks, { versions: VERSIONS });
      this.remember('practice', current);
      const snapshot = this.practiceSnapshot(current.raw, game);
      if (!snapshot.writable) { this.warnPractice(); return; }
      this.separatedPractice = current.raw !== null && current.mirrored;
      this.showPractice(snapshot.value);
      this.practiceWarning = this.mirrorWarning('practice', current);
      if (snapshot.migrate) await this.changePractice(() => false, { migrationOnly: true, game });
      else if (this.separatedPractice && current.mirrored) await this.removeEmbeddedPractice();
    } catch { this.warnPractice(); }
    finally { this.practiceListeners.forEach(listener => listener()); }
  }

  private remember(kind: Kind, result: StoreResult) {
    const { mirror, kept, ambiguous, unknown } = result;
    // Julkaisun epäonnistuessa talletettuja kopioita ei luettu. Aiempi tieto niistä jää näkyviin.
    this.evidence[kind] = result.unread ? { ...this.evidence[kind], mirror } : { mirror, kept, ambiguous, unknown };
    this.stored[kind] = result.raw;
  }

  private mirrorWarning(kind: Kind, result: StoreResult) {
    return result.mirror === 'ajantasainen' || result.mirror === 'tuntematon' ? '' : MIRROR_WARNINGS[kind];
  }

  /** Eriävät kopiot, epäselvä aie ja korvaamaton tuntematon tallenne vientitiedostoksi. */
  async evidenceExport(kind: Kind) {
    const key = KEYS[kind];
    const { copies, ambiguous } = await readKept(key, this.locks);
    return { type: 'eriavat-selaintallenteet', key, exportedAt: Date.now(),
      copies: copies.map(({ reason, at, revision, digest, raw }) => ({ reason, at, revision, digest, raw })),
      ambiguous: ambiguous ?? null, current: this.evidence[kind].unknown?.where === 'tallenne' ? this.stored[kind] : null };
  }

  private async evidenceAction(kind: Kind, action: (storage: Pick<Storage, 'getItem' | 'setItem'>, key: string) => Promise<StoreResult>) {
    const storage = this.storage;
    if (!storage || !this.ordered) return;
    if (kind === 'game') {
      await (this.gameQueue = this.gameQueue.then(async () => {
        try {
          const result = await action(storage, RIFF_STORAGE_KEY);
          this.remember('game', result);
          const snapshot = this.read(result.raw);
          if (!snapshot.fields) { this.warnGame(); return; }
          if (!this.pendingWrites) this.data = snapshot.data;
          this.memoryOnly = false;
          this.gameWarning = this.mirrorWarning('game', result);
        } catch { this.warnGame(); }
        finally { this.practiceListeners.forEach(listener => listener()); }
      }));
      return;
    }
    await (this.practiceQueue = this.practiceQueue.then(async () => {
      try {
        const result = await action(storage, PRACTICE_STORAGE_KEY);
        this.remember('practice', result);
        const snapshot = this.practiceSnapshot(result.raw);
        if (!snapshot.writable) { this.warnPractice(); return; }
        this.practiceInMemory = false;
        this.separatedPractice = result.raw !== null && result.mirrored;
        this.showPractice(snapshot.value);
        this.practiceWarning = this.mirrorWarning('practice', result);
      } catch { this.warnPractice(); }
      finally { this.practiceListeners.forEach(listener => listener()); }
    }));
  }

  /** Poistaa vain ilmoituksessa näytetyt kopiot ja epäselvän aikeen (UUSI-01.5). */
  forgetEvidence(kind: Kind, shown: ShownEvidence) {
    return this.evidenceAction(kind, (storage, key) => forgetKept(key, storage, shown, this.locks, { versions: VERSIONS }));
  }

  /** Erikseen vahvistettu korvaus. Tuntematon alkuperäinen jää talteen eriävien kopioiden joukkoon. */
  replaceUnknown(kind: Kind) {
    const unknown = this.evidence[kind].unknown;
    if (!unknown) return Promise.resolve();
    if (unknown.where === 'peili') {
      return this.evidenceAction(kind, (storage, key) => replaceMirror(key, storage, unknown.digest, this.locks, { versions: VERSIONS }));
    }
    const fresh = (): Fields => {
      if (kind === 'practice') return { marked: {}, heard: {}, last: null, version: 1 };
      const game: Partial<RiffData> = freshRiffData();
      delete game.practice;
      return game;
    };
    return this.evidenceAction(kind, (storage, key) => writeStored(key, storage,
      (_raw, revision, id) => JSON.stringify(tagged(fresh(), revision, id)), this.locks, { versions: VERSIONS, replace: unknown.digest }));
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
        return { data: { ...decodeRiffData(raw), practice: this.data.practice }, fields: old };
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
        this.remember('game', saved);
        this.gameWarning = this.mirrorWarning('game', saved);
        if (this.pendingWrites === 1) this.data = this.read(saved.raw).data;
        if (actual !== undefined) completed?.(actual, true);
      } catch {
        this.warnGame();
        if (actual !== undefined) completed?.(actual, false);
      } finally {
        this.pendingWrites--;
        this.practiceListeners.forEach(listener => listener());
      }
    });
    return outcome;
  }

  private get ordered() { return !!this.locks || typeof window !== 'undefined'; }

  private warnGame() {
    this.memoryOnly = true;
    this.gameWarning = 'Selain ei voinut tallentaa pelin edistymistä. Tämän sivun tuloksia voi ladata erikseen.';
    this.practiceListeners.forEach(listener => listener());
  }

  private gameRaw(old: Fields, data: RiffData, revision?: number, id?: string) {
    const game: Partial<RiffData> = { ...data };
    delete game.practice;
    const next = { ...old, ...game };
    if (Object.hasOwn(next, 'practice') && (this.separatedPractice ||
      !this.ordered && readFields(this.storage?.getItem(PRACTICE_STORAGE_KEY) ?? null)?.version === 1)) {
      delete next.practice;
    }
    return JSON.stringify(tagged(next, revision, id));
  }

  private removeEmbeddedPractice() {
    const raw = this.current();
    const game = readFields(raw);
    if (game?.version !== 1 || !Object.hasOwn(game, 'practice') || !this.storage) return;
    const prepare = (current: string | null, revision?: number, id?: string) => {
      const old = readFields(current);
      if (old?.version !== 1 || !Object.hasOwn(old, 'practice')) return;
      delete old.practice;
      return JSON.stringify(tagged(old, revision, id));
    };
    if (!this.ordered) {
      try {
        if (readFields(this.storage.getItem(PRACTICE_STORAGE_KEY))?.version !== 1) return;
        const next = prepare(raw);
        if (next !== undefined) this.storage.setItem(RIFF_STORAGE_KEY, next);
      } catch { this.warnGame(); }
      return;
    }
    return writeStored(RIFF_STORAGE_KEY, this.storage, prepare, this.locks, { versions: VERSIONS }).then(result => {
      this.remember('game', result);
      const warning = this.mirrorWarning('game', result);
      if (warning) this.gameWarning = warning;
    }).catch(() => this.warnGame());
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
        this.practiceListeners.forEach(listener => listener());
      }
      completed?.(outcome);
    })!;
  }

  private practiceSnapshot(raw = this.currentPractice(), game = this.current()): { value: Fields; migrate: boolean; writable: boolean } {
    if (!this.storage) return { value: this.practiceFields, migrate: false, writable: false };
    try {
      if (raw !== null) {
        const saved = readFields(raw);
        if (saved?.version !== 1) return { value: {}, migrate: false, writable: false };
        return { value: saved, migrate: false, writable: true };
      }
      const legacy = readFields(game);
      const embedded = legacy?.version === 1 ? fields(legacy.practice) : null;
      return { value: embedded ?? {}, migrate: embedded !== null, writable: true };
    } catch {
      return { value: this.practiceFields, migrate: false, writable: false };
    }
  }

  private currentPractice() {
    if (!this.storage) return null;
    try { return this.storage.getItem(PRACTICE_STORAGE_KEY); }
    catch { this.warnPractice(); return null; }
  }

  private warnPractice() {
    this.practiceInMemory = true;
    this.practiceWarning = 'Selain ei voinut tallentaa riffiharjoitusta. Tämän sivun muutoksia voi ladata erikseen.';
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
    if (this.ordered && this.storage && cleared) {
      void this.recover();
      return;
    }
    if (cleared && this.storage) {
      try { if (this.storage.getItem(PRACTICE_STORAGE_KEY) !== null) return; }
      catch { this.warnPractice(); return; }
      this.practiceWarning = '';
      this.practiceInMemory = false;
      this.showPractice({});
      return;
    }
    if (!this.practiceInMemory) this.showPractice(this.practiceSnapshot().value);
  }

  private changePractice(change: (value: Fields) => boolean,
    { migrationOnly = false, game, draft }: { migrationOnly?: boolean; game?: string | null; draft?: PracticeDraft } = {}) {
    let migrated = false;
    const prepare = (raw: string | null, revision?: number, id?: string) => {
      const snapshot = this.practiceSnapshot(raw, game);
      if (!snapshot.writable) throw new Error('Riffiharjoituksen tallenne on tuntematon.');
      const value = { ...snapshot.value };
      const changed = change(value);
      if (!snapshot.migrate && (migrationOnly || !changed)) return;
      migrated = snapshot.migrate;
      return JSON.stringify(tagged({ marked: {}, heard: {}, last: null, ...value, version: 1 }, revision, id));
    };
    const remember = () => {
      const value = { ...this.practiceFields };
      if (change(value)) {
        if (draft) this.unsavedPractice.push(draft);
        this.showPractice(value);
      }
      this.warnPractice();
    };
    if (!this.ordered || !this.storage) {
      if (!this.storage) { remember(); return; }
      try {
        const raw = prepare(this.currentPractice());
        if (raw !== undefined) {
          this.storage.setItem(PRACTICE_STORAGE_KEY, raw);
          this.showPractice(readFields(raw) ?? {});
        }
        if (migrated) this.removeEmbeddedPractice();
      } catch { remember(); }
      return;
    }
    const storage = this.storage;
    this.practiceQueue = this.practiceQueue.then(async () => {
      try {
        const result = await writeStored(PRACTICE_STORAGE_KEY, storage, prepare, this.locks, { versions: VERSIONS });
        this.practiceInMemory = false;
        this.remember('practice', result);
        this.practiceWarning = this.mirrorWarning('practice', result);
        this.separatedPractice = result.raw !== null && result.mirrored;
        this.showPractice(this.practiceSnapshot(result.raw, game).value);
        if (migrated && result.mirrored) await this.removeEmbeddedPractice();
      } catch { remember(); }
    });
    return this.practiceQueue;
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
    }, { draft: { kind: 'mark', riff, markedAt: on ? at : null } });
  }
  /** Mikrofoni kuuli koko riffin oikeassa järjestyksessä. */
  addHeard(riff: string) {
    if (!knownRiff(riff)) return;
    this.changePractice(value => {
      const heard = fields(value.heard);
      const previous = heard?.[riff];
      value.heard = { ...heard, [riff]: (count(previous) ? previous : 0) + 1 };
      return true;
    }, { draft: { kind: 'heard', riff } });
  }
  setPracticeLast(riff: string, step: PracticeStep) {
    if (!knownRiff(riff)) return;
    this.changePractice(value => {
      const last = fields(value.last);
      if (last?.riff === riff && last.step === step) return false;
      value.last = { ...last, riff, step };
      return true;
    }, { draft: { kind: 'last', riff, step } });
  }
}

export type RecordOutcome = { levelComplete: boolean; firstPass: boolean; firstStar: boolean; newBest: boolean };
