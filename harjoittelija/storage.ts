import { tagged, writeStored } from '../shared/storage-writes';
import { defaults, sanitize, type Hints, type Settings } from './settings';
export const STORAGE_KEY = 'musiikin-kartta:harjoittelu';
export const STORAGE_VERSION = 3;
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
export class ProgressStore {
  data = freshData();
  warning = '';
  private writable = true;
  private saved: string | null = null;
  private listeners = new Set<() => void>();
  constructor(private storage?: Pick<Storage, 'getItem' | 'setItem'>, private locks?: LockManager) {
    this.refresh();
  }
  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  }
  private current() {
    try { return this.storage?.getItem(STORAGE_KEY) ?? null; }
    catch {
      this.writable = false;
      this.warning = 'Vanhaa harjoitustallennusta ei voitu lukea. Se säilytetään koskemattomana; tämän käynnin tulokset ovat vain muistissa.';
      return this.saved;
    }
  }
  private refresh(raw = this.current()) {
    if (!this.writable) return;
    try {
      if (raw !== this.saved) {
        this.data = decode(raw);
        this.saved = raw;
      }
    } catch {
      this.writable = false;
      this.warning = 'Vanhaa harjoitustallennusta ei voitu lukea. Se säilytetään koskemattomana; tämän käynnin tulokset ovat vain muistissa.';
    }
  }
  private save(revision?: number, id?: string) {
    if (!this.writable) return;
    try {
      if (!this.storage) throw new Error('Ei tallennusta');
      const raw = JSON.stringify(tagged(this.data, revision, id));
      this.storage.setItem(STORAGE_KEY, raw);
      this.saved = raw;
      this.warning = '';
      return raw;
    } catch {
      this.warning = 'Selaintallennus ei onnistu. Tämän käynnin tulokset säilyvät vain sivun aukiolon ajan. Voit ladata varmuuskopion.';
    }
  }
  private edit(change: () => boolean | void) {
    const apply = (raw: string | null, revision?: number, id?: string) => {
      this.refresh(raw);
      const saved = change() === false ? undefined : this.save(revision, id);
      this.listeners.forEach(listener => listener());
      return saved;
    };
    if (!this.storage || !this.locks && typeof window === 'undefined') { apply(this.current()); return; }
    return writeStored(STORAGE_KEY, () => this.current(), apply, this.locks).catch(() => {
      this.warning = 'Selaintallennusta ei voitu vahvistaa. Tarkista harjoitustulokset ennen sivulta poistumista.';
      this.listeners.forEach(listener => listener());
    });
  }
  settings(settings: Settings, previous = this.data.settings) {
    const changed = (Object.keys(settings) as (keyof Settings)[])
      .filter(key => JSON.stringify(settings[key]) !== JSON.stringify(previous[key]));
    const patch = Object.fromEntries(changed.map(key => [key, settings[key]]));
    return this.edit(() => { this.data.settings = sanitize({ ...this.data.settings, ...patch }); });
  }
  dismissNotice() { return this.edit(() => { delete this.data.notice; }); }
  record(r: Result, summarizeSession?: (replacedAt?: number) => Session | null) {
    return this.edit(() => {
      if (r.at <= (this.data.replacedAt ?? -1) || this.data.recent.some(old => old.id === r.id)) return false;
      const key = statKey(r);
      const s = this.data.stats[key] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0, lastSeen: 0 };
      const first = Number(r.first);
      const next: Stat = {
        attempts: s.attempts + 1, correct: s.correct + first, errors: s.errors + r.errors,
        totalMs: s.totalMs + r.ms, lastSeen: r.at,
        ema: s.attempts ? accuracy(s) + EMA * (first - accuracy(s)) : first,
        emaMs: s.attempts ? averageMs(s) + EMA * (r.ms - averageMs(s)) : r.ms,
      };
      // Null-prototype hazards from external storage cannot affect accumulation.
      Object.defineProperty(this.data.stats, key, { value: next, writable: true, configurable: true, enumerable: true });
      this.data.recent = [...this.data.recent, r].slice(-500);
      this.putSession(summarizeSession?.(this.data.replacedAt));
    });
  }
  private putSession(session?: Session | null) {
    if (!session) return false;
    this.data.sessions = [...this.data.sessions.filter(old => old.id !== session.id), session].slice(-200);
    return true;
  }
  session(session: Session | ((replacedAt?: number) => Session | null)) {
    return this.edit(() => this.putSession(typeof session === 'function' ? session(this.data.replacedAt) : session));
  }
  /** Korvaa tiedot varmuuskopiolla. Heittää virheen, jos tiedosto ei ole kelvollinen. */
  restore(raw: string) {
    if (!raw.trim()) throw new Error('Tyhjä tiedosto');
    const data = decode(raw);
    return this.edit(() => {
      this.data = { ...data, replacedAt: Date.now() }; this.writable = true; this.warning = '';
    });
  }
  /** Poistaa tulokset ja tilastot. Asetukset säilyvät. */
  clearProgress() {
    return this.edit(() => {
      this.data = { ...freshData(), settings: this.data.settings, replacedAt: Date.now() };
      this.writable = true;
    });
  }
}
