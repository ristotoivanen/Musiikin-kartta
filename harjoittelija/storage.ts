import { forgetKept, readKept, recoverStored, replaceMirror, ResetChanged, tagged, writeStored, type ShownEvidence, type StoreNotice,
  type StoreOptions, type StoreResult } from '../shared/storage-writes';
import { defaults, sanitize, type Hints, type Settings } from './settings';
export const STORAGE_KEY = 'musiikin-kartta:harjoittelu';
export const STORAGE_VERSION = 3;
/** Versiot, jotka decode lukee. Muut kelvolliset arvot ovat tuntemattomia eikä niitä korvata tavallisesti. */
const VERSIONS = [1, 2, STORAGE_VERSION] as const;
const STORE_OPTIONS = { versions: VERSIONS, observeReset: true };
export type Result = {
  id: string; item: string; mode: string; input: string; check: string;
  expected: number; played: number; first: boolean; errors: number; ms: number;
  /** Käytettiinkö tehtävässä vihjettä. Vihjeen piilottaminen ei palauta arvoa. */
  hint: boolean; at: number; position?: string;
  /** 0 = ei vihjettä, 1 = apupiste, 2 = vastaus näkyvissä. Puuttuu v2-tuloksista. */
  hintLevel?: number;
  /** Mikrofonin vakaat mutta tehtävästä eriävät havainnot, joita ei vahvistettu virheiksi. */
  mismatches?: number;
};
export type Stat = {
  attempts: number; correct: number; errors: number; totalMs: number; lastSeen: number;
  /** Liukuva arvio viimeisimmistä vastauksista: heti oikein -osuus ja vastausaika. */
  ema?: number; emaMs?: number;
};
export type Session = {
  id: string; mode: string; count: number; first: number; ms: number; at: number; complete: boolean;
  /** Ilman vihjettä vastatut ja niistä heti oikein menneet. Puuttuvat v2-kierroksista. */
  solo?: number; soloFirst?: number; hints?: Hints;
};
export type Notice = 'hints-default';
export type Data = { version: 3; settings: Settings; stats: Record<string, Stat>; recent: Result[]; sessions: Session[]; notice?: Notice; replacedAt?: number };
export const freshData = (): Data => ({ version: STORAGE_VERSION, settings: { ...defaults }, stats: {}, recent: [], sessions: [] });
export const statKey = (r: Pick<Result, 'input' | 'check' | 'item' | 'hint'>) => `${r.input}:${r.check}:${r.hint ? 'guided' : 'solo'}:${r.item}`;
const nonNegative = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0;
function validStat(s: Stat): boolean {
  return !!s && ['attempts','correct','totalMs','lastSeen'].every(k => nonNegative(s[k as keyof Stat])) &&
    s.correct <= s.attempts && (s.errors === undefined || nonNegative(s.errors)) &&
    (s.ema === undefined || nonNegative(s.ema) && s.ema <= 1) && (s.emaMs === undefined || nonNegative(s.emaMs));
}
function validSession(s: Session): boolean {
  return !!s && typeof s.id === 'string' && nonNegative(s.count) && nonNegative(s.first) && s.first <= s.count &&
    nonNegative(s.ms) && nonNegative(s.at) && (s.solo === undefined || nonNegative(s.solo) && s.solo <= s.count) &&
    (s.soloFirst === undefined || nonNegative(s.soloFirst) && s.soloFirst <= (s.solo ?? s.count));
}
/**
 * Lukee versiot 1–3. Versioiden 1–2 oletus oli vähenevät vihjeet, jota ei voi erottaa
 * käyttäjän omasta valinnasta. Se vaihdetaan tapaan Testaa osaamistasi ja käyttäjälle
 * näytetään kerran ilmoitus. Valinnat ”näytä aina” ja ”piilota” sekä kaikki tulokset säilyvät.
 */
export function decode(raw: string | null): Data {
  if (!raw) return freshData();
  const d = JSON.parse(raw);
  if (!d || ![1,2,3].includes(d.version) || !d.stats || typeof d.stats !== 'object' || Array.isArray(d.stats)) throw new Error('Tuntematon tallennusmuoto');
  if (Object.values(d.stats).some(s => !validStat(s as Stat))) throw new Error('Virheellisiä tilastoja');
  if (d.recent !== undefined && (!Array.isArray(d.recent) || d.recent.some((r: Result) => !r || typeof r.id !== 'string' || !nonNegative(r.ms)))) throw new Error('Virheellisiä tuloksia');
  if (d.sessions !== undefined && (!Array.isArray(d.sessions) || d.sessions.some((s: Session) => !validSession(s)))) throw new Error('Virheellisiä kierroksia');
  const old = d.version < 3;
  const settings = sanitize(d.settings ?? {});
  const changedHints = old && d.settings?.hints !== 'always' && d.settings?.hints !== 'off';
  if (changedHints) settings.hints = 'off';
  const data: Data = { version: STORAGE_VERSION, settings,
    stats: Object.fromEntries(Object.entries(d.stats).map(([k,s]) => [k, { ...(s as Stat), errors: (s as Stat).errors ?? 0 }])),
    recent: (d.recent ?? []).slice(-500), sessions: (d.sessions ?? []).slice(-200) };
  if (changedHints || d.notice === 'hints-default') data.notice = 'hints-default';
  if (nonNegative(d.replacedAt)) data.replacedAt = d.replacedAt;
  return data;
}
/** Nopeuspisteet: enintään 2,5 s on sujuva, vähintään 8 s ei tuo nopeuspisteitä. */
export const FAST_MS = 2500, SLOW_MS = 8000;
const EMA = .3;
export const accuracy = (s: Stat) => s.ema ?? s.correct / s.attempts;
export const averageMs = (s: Stat) => s.emaMs ?? s.totalMs / s.attempts;
/**
 * Osaamisarvio 0–1: 65 % heti oikein -osuutta ja 35 % nopeutta. Arvio painottaa
 * viimeisimpiä vastauksia, jotta vanhat virheet eivät paina sitä loputtomasti.
 */
export function proficiency(s?: Stat): number | null {
  if (!s?.attempts) return null;
  const speed = Math.max(0, Math.min(1, 1 - (averageMs(s) - FAST_MS) / (SLOW_MS - FAST_MS)));
  return accuracy(s) * .65 + speed * .35;
}
export function weight(s?: Stat): number {
  if (!s || s.attempts < 3) return 3;
  return .25 + (1 - proficiency(s)!) * 3;
}
/**
 * Nollauksen lopputulos käyttäjälle (#225 UUSI-01.6, Y1). poistettu = vahvistettu ja julkaistu,
 * peili-odottaa = vahvistettu IndexedDB:hen, mutta yhteensopivuuskopio on yhä nollausta edeltävä,
 * ei-poistettu = mitään ei kirjoitettu, epavarma = epäonnistumisen jälkeen tilaa ei voitu lukea.
 */
export type ClearOutcome = 'poistettu' | 'peili-odottaa' | 'ei-poistettu' | 'epavarma' | 'muuttunut' | 'poistettu-tila-muuttui';
export class ProgressStore {
  data = freshData();
  warning = '';
  /** Talletetut eriävät kopiot, epäselvä vanha aie ja tuntematon versio (UUSI-01.4). */
  evidence: StoreNotice = { mirror: 'ajantasainen', kept: [] };
  /**
   * Luettiinko `evidence` viimeksi IndexedDB:stä (UUSI-01.7, S2-02). false = julkaisu tai luku epäonnistui, joten
   * kopioiden tila voi olla vanhentunut, eikä niiden poistumista saa ilmoittaa.
   */
  evidenceRead = false;
  resetSnapshot?: string;
  private cached: string | null = null;
  private stored: string | null = null;
  private listeners = new Set<() => void>();
  private pending = new Map<string, { result: Result; failed: boolean }>();
  private queue = Promise.resolve();
  readonly ready: Promise<void>;
  loading = false;

  constructor(private storage?: Pick<Storage, 'getItem' | 'setItem'>, private locks?: LockManager) {
    try { this.show(storage?.getItem(STORAGE_KEY) ?? null); }
    catch { this.warn(); }
    this.loading = this.ordered;
    this.ready = this.loading ? this.recover().finally(() => {
      this.loading = false;
      this.notify();
    }) : Promise.resolve();
  }

  private get ordered() { return !!this.storage && (!!this.locks || typeof window !== 'undefined'); }
  private notify() { this.listeners.forEach(listener => listener()); }
  private warn() {
    this.evidenceRead = false;
    this.resetSnapshot = undefined;
    this.warning = 'Selaintallennusta ei voitu vahvistaa. Auki olevan kierroksen vahvistamattomat vastaukset voi ladata erikseen.';
  }
  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  }
  get unconfirmedResults() {
    return [...this.pending.values()].filter(({ failed, result }) =>
      failed && result.at > (this.data.replacedAt ?? -1) && !this.data.recent.some(row => row.id === result.id))
      .map(({ result }) => ({ result }));
  }
  private show(raw: string | null) {
    this.data = decode(raw);
    this.cached = raw;
  }
  private applyResult(result: StoreResult) {
    const { mirror, kept, ambiguous, unknown } = result;
    // Julkaisun epäonnistuessa talletettuja kopioita ei luettu. Aiempi tieto niistä jää näkyviin.
    this.evidence = result.unread ? { ...this.evidence, mirror } : { mirror, kept, ambiguous, unknown };
    this.evidenceRead = !result.unread;
    this.resetSnapshot = result.resetSnapshot;
    this.stored = result.raw;
    try { this.show(result.raw); }
    catch {
      this.warning = 'Selaimessa on tuntematon tai vioittunut harjoitustallenne. Sitä ei korvata tavallisella tallennuksella. Tämän käynnin vastaukset voi ladata erikseen.';
      return;
    }
    for (const [id, pending] of this.pending) {
      if (pending.result.at <= (this.data.replacedAt ?? -1) || this.data.recent.some(row => row.id === id)) this.pending.delete(id);
    }
    this.warning = mirror === 'ajantasainen' || mirror === 'tuntematon' ? ''
      : 'Tiedot ovat selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.';
  }
  /** Lukee vahvistetun sisällön. false = lukua ei saatu vahvistettua. */
  private async recovered() {
    if (!this.storage) return false;
    try {
      this.applyResult(await recoverStored(STORAGE_KEY, this.storage, this.locks, STORE_OPTIONS));
      return true;
    } catch {
      this.warn();
      return false;
    }
  }
  private async recover() { await this.recovered(); }
  private evidenceAction(action: (storage: Pick<Storage, 'getItem' | 'setItem'>) => Promise<StoreResult>) {
    const storage = this.storage;
    if (!storage || !this.ordered) return Promise.resolve();
    this.queue = this.queue.then(async () => {
      try { this.applyResult(await action(storage)); } catch { this.warn(); }
      this.notify();
    });
    return this.queue;
  }
  /** Eriävät kopiot, epäselvä aie ja korvaamaton tuntematon tallenne yhtenä vientitiedostona. */
  async evidenceExport() {
    const { copies, ambiguous } = await readKept(STORAGE_KEY, this.locks);
    return { type: 'eriavat-selaintallenteet', key: STORAGE_KEY, exportedAt: Date.now(),
      copies: copies.map(({ reason, at, revision, digest, raw }) => ({ reason, at, revision, digest, raw })),
      ambiguous: ambiguous ?? null,
      current: this.evidence.unknown?.where === 'tallenne' ? this.stored : null };
  }
  /** Käyttäjä poistaa ilmoituksessa näytetyt kopiot ja epäselvän aikeen. Myöhemmin talletetut säilyvät. */
  forgetEvidence(shown: ShownEvidence) {
    return this.evidenceAction(storage => forgetKept(STORAGE_KEY, storage, shown, this.locks, STORE_OPTIONS));
  }
  /** Erikseen vahvistettu korvaus: tuntematon yhteensopivuuskopio korvataan vahvistetulla sisällöllä. */
  replaceUnknownMirror() {
    const digest = this.evidence.unknown?.where === 'peili' ? this.evidence.unknown.digest : undefined;
    if (!digest) return Promise.resolve();
    return this.evidenceAction(storage => replaceMirror(STORAGE_KEY, storage, digest, this.locks, STORE_OPTIONS));
  }
  /** Erikseen vahvistettu korvaus: tuntematon tallenne korvataan tyhjillä tuloksilla. Alkuperäinen jää talteen. */
  replaceUnknownStored() {
    const digest = this.evidence.unknown?.where === 'tallenne' ? this.evidence.unknown.digest : undefined;
    if (!digest) return Promise.resolve();
    const replacedAt = Date.now();
    return this.edit(data => ({ ...freshData(), settings: data.settings, replacedAt }), undefined, true, { replace: digest });
  }
  retryStorage() {
    this.queue = this.queue.then(async () => { await this.recover(); this.notify(); });
    return this.queue;
  }

  private edit(change: (data: Data) => Data | undefined, resultId?: string, replaceDamaged = false, options: StoreOptions = {},
    failed?: (error: unknown) => void) {
    const keepPending = (error?: unknown) => {
      const row = resultId && this.pending.get(resultId);
      if (row) row.failed = true;
      this.warn();
      failed?.(error);
    };
    const prepare = (raw: string | null, revision?: number, id?: string) => {
      let previous: Data;
      try { previous = decode(raw); }
      catch (error) {
        if (!replaceDamaged) throw error;
        let version: unknown;
        try { version = JSON.parse(raw ?? 'null')?.version; } catch { /* Rikkinäinen tiedosto korvataan käyttäjän pyynnöstä. */ }
        if (version !== undefined && !VERSIONS.includes(version as 1) && options.replace === undefined) throw error;
        previous = this.data;
      }
      const next = change(previous);
      return next && JSON.stringify(tagged(next, revision, id));
    };
    if (!this.ordered || !this.storage) {
      try {
        const raw = prepare(this.storage?.getItem(STORAGE_KEY) ?? this.cached);
        if (raw !== undefined && this.storage) {
          this.storage.setItem(STORAGE_KEY, raw);
          this.show(raw);
        } else if (raw !== undefined && typeof window === 'undefined') this.show(raw);
        else if (!this.storage && typeof window !== 'undefined') keepPending();
        if (resultId && (this.storage || typeof window === 'undefined')) this.pending.delete(resultId);
      } catch (error) { keepPending(error); }
      this.notify();
      return;
    }
    const storage = this.storage;
    this.queue = this.queue.then(async () => {
      await this.ready;
      try {
        this.applyResult(await writeStored(STORAGE_KEY, storage, prepare, this.locks, { ...STORE_OPTIONS, ...options }));
        if (resultId) this.pending.delete(resultId);
      } catch (error) { keepPending(error); }
      this.notify();
    });
    return this.queue;
  }
  settings(settings: Settings, previous = this.data.settings) {
    const changed = (Object.keys(settings) as (keyof Settings)[])
      .filter(key => JSON.stringify(settings[key]) !== JSON.stringify(previous[key]));
    const patch = Object.fromEntries(changed.map(key => [key, settings[key]]));
    return this.edit(data => ({ ...data, settings: sanitize({ ...data.settings, ...patch }) }));
  }
  dismissNotice() { return this.edit(data => { delete data.notice; return data; }); }
  record(r: Result, summarizeSession?: (replacedAt?: number, confirmed?: Result[]) => Session | null) {
    this.pending.set(r.id, { result: r, failed: false });
    this.notify();
    return this.edit(data => {
      if (r.at <= (data.replacedAt ?? -1) || data.recent.some(old => old.id === r.id)) return;
      const key = statKey(r);
      const s = data.stats[key] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0, lastSeen: 0 };
      const first = Number(r.first);
      const next: Stat = {
        attempts: s.attempts + 1, correct: s.correct + first, errors: s.errors + r.errors,
        totalMs: s.totalMs + r.ms, lastSeen: r.at,
        ema: s.attempts ? accuracy(s) + EMA * (first - accuracy(s)) : first,
        emaMs: s.attempts ? averageMs(s) + EMA * (r.ms - averageMs(s)) : r.ms,
      };
      Object.defineProperty(data.stats, key, { value: next, writable: true, configurable: true, enumerable: true });
      data.recent = [...data.recent, r].slice(-500);
      this.putSession(data, summarizeSession?.(data.replacedAt, data.recent));
      return data;
    }, r.id);
  }
  private putSession(data: Data, session?: Session | null) {
    if (!session) return;
    data.sessions = [...data.sessions.filter(old => old.id !== session.id), session].slice(-200);
    return data;
  }
  session(session: Session | ((replacedAt?: number, confirmed?: Result[]) => Session | null)) {
    return this.edit(data => this.putSession(data, typeof session === 'function' ? session(data.replacedAt, data.recent) : session));
  }
  /** Korvaa tiedot varmuuskopiolla. Heittää virheen, jos tiedosto ei ole kelvollinen. */
  restore(raw: string) {
    if (!raw.trim()) throw new Error('Tyhjä tiedosto');
    const data = decode(raw);
    const replacedAt = Date.now();
    return this.edit(() => ({ ...data, replacedAt }), undefined, true);
  }
  /**
   * Poistaa tulokset ja tilastot. Asetukset säilyvät. Epäonnistumisen jälkeen vahvistettu sisältö luetaan uudelleen,
   * jotta käyttäjälle ei kerrota tietojen säilyneen, jos nollaus ehti vahvistua (UUSI-01.6, Y1).
   */
  async clearProgress(shown?: string): Promise<ClearOutcome> {
    if (this.ordered && !shown) {
      await this.retryStorage();
      return 'muuttunut';
    }
    const reset = shown ? { snapshot: shown, id: crypto.randomUUID() } : undefined;
    const replacedAt = Date.now();
    let failed = false;
    let changed = false;
    await this.edit(data => ({ ...freshData(), settings: data.settings, replacedAt }), undefined, true, { forget: true, reset },
      error => { failed = true; changed = error instanceof ResetChanged; });
    const mirrorPending = () => this.evidence.mirror === 'odottaa' || this.evidence.mirror === 'lukuvirhe';
    const isReset = () => {
      try { return JSON.parse(this.stored ?? 'null')?.writeId === reset?.id; }
      catch { return false; }
    };
    if (!failed) {
      if (reset && !isReset()) return 'poistettu-tila-muuttui';
      return this.ordered && mirrorPending() ? 'peili-odottaa' : 'poistettu';
    }
    if (!this.ordered || !this.storage) return 'ei-poistettu';
    let read = false;
    this.queue = this.queue.then(async () => {
      read = await this.recovered();
      this.notify();
    });
    await this.queue;
    if (changed) return 'muuttunut';
    if (!read) return 'epavarma';
    if (!isReset()) return 'ei-poistettu';
    return mirrorPending() ? 'peili-odottaa' : 'poistettu';
  }
}
