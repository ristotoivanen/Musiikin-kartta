/**
 * IndexedDB vahvistaa sisällön. LocalStorage on yhteensopivuuskopio (#225 UUSI-01.4, korjaukset UUSI-01.5).
 *
 * Uusi revisio vahvistetaan aina IndexedDB:n vahvistetun sisällön päälle. Peilin tila ei estä
 * vahvistusta: oma vanhempi tai puuttuva kopio korjataan, eriävä tai rikkinäinen kopio talletetaan
 * ensin IndexedDB:hen ja korjataan vasta sitten, ja tuntematon tallennusversio jätetään ennalleen.
 * Kopioiden poisto koskee vain käyttäjälle näytettyjä kopioita, ja nollauksen poistamat arvot jäävät
 * omaan historiaan, jotta keskeytynyt nollaus ei talleta niitä uudelleen.
 */
type Mark = { revision: number; id?: string };
type Intent = Mark & { id: string };
type Receipt = Mark & { version?: unknown; raw?: string; predecessor?: string; writtenAt: number };
type Confirmed = Intent & { raw: string; predecessor: string | null; mirrored: boolean; digest?: string };
type Known = { revision: number; digest: string };
export type KeptReason = 'eriava' | 'tuntematon' | 'rikkinainen';
/** Talletettu eriävä LocalStorage-arvo tai korvattu tallenne. Enintään {@link maxKept} uusinta avainta kohden. */
export type Kept = { digest: string; raw: string; reason: KeptReason; at: number; revision: number };
/** Vanhan protokollan aie tai kuittaus, jonka kirjoitusta ei löytynyt. Säilytetään, ei tulkita onnistuneeksi. */
export type Ambiguous = { kind: 'aie' | 'kuittaus'; revision: number; id?: string; mirror: string | null; at: number };
type State = { confirmed?: Confirmed; last?: Receipt; intent?: Intent; known?: Known[]; kept?: Kept[]; ambiguous?: Ambiguous };
type Prepare = (raw: string | null, revision: number, id: string) => string | undefined;
/** ajantasainen = peili vastaa vahvistettua, odottaa = korjataan myöhemmin, tuntematon = jätetty ennalleen. */
export type MirrorState = 'ajantasainen' | 'odottaa' | 'tuntematon' | 'lukuvirhe';
export type StoreNotice = {
  mirror: MirrorState;
  kept: { digest: string; reason: KeptReason; at: number; bytes: number }[];
  ambiguous?: Ambiguous;
  /** Tuntematon tallennusversio peilissä tai vahvistamattomassa lähtötilassa. Korvaus vaatii tämän tiivisteen. */
  unknown?: { digest: string; where: 'peili' | 'tallenne' };
};
/**
 * Poiston kohde: käyttäjälle ilmoituksessa näytettyjen kopioiden tiivisteet ja näytetty epäselvä aie.
 * Ilmoituksen jälkeen talletettu kopio tai vaihtunut aie ei kuulu poistoon (UUSI-01.5).
 */
export type ShownEvidence = { digests: readonly string[]; ambiguous?: Pick<Ambiguous, 'kind' | 'revision' | 'id'> };
export type StoreResult = StoreNotice & {
  raw: string | null; mirrored: boolean;
  resetSnapshot?: string;
  /** Sisältö vahvistettiin, mutta julkaisu ja talletettujen kopioiden luku epäonnistuivat. Aiempi ilmoitus on voimassa. */
  unread?: true;
};
export type StoreOptions = {
  /** Sovelluksen tuntemat tallennusversiot. Muut kelvolliset JSON-arvot ovat tuntemattomia. */
  versions?: readonly unknown[];
  /** Käyttäjän erikseen vahvistama korvaus: tuntemattoman arvon SHA-256-tiiviste. */
  replace?: string;
  /**
   * Nollaus: talletetut kopiot ja epäselvä aie poistetaan samassa vahvistuksessa. Poistettujen kopioiden ja
   * eriävän peilin tiivisteet kirjataan omaan historiaan. Nollaus edellyttää, että peili voidaan lukea.
   */
  forget?: boolean;
  /** Palauta nollausvahvistusta varten nähty tila. */
  observeReset?: boolean;
  reset?: { snapshot: string; id: string };
};
type StorageAccess = Pick<Storage, 'getItem' | 'setItem'>;
type MirrorClass = { kind: 'ajantasainen' | 'puuttuu' | 'vanhempi' | 'talletettu' | KeptReason; digest?: string };
const catalog = 'writes';
const stamp = 'writeRevision';
const token = 'writeId';
const databaseWaitMs = 2_000;
const lockWaitMs = 5_000;
/** Vanhan protokollan kirjoituksen näkyvyysraja ennen kuin aie merkitään epäselväksi. */
const bridgeMs = 2_000;
export const maxKept = 3;
const maxKnown = 16;
let database: Promise<IDBDatabase> | undefined;

function connect(): Promise<IDBDatabase> {
  if (database) return database;
  const opening = new Promise<IDBDatabase>((resolve, reject) => {
    let pending = true;
    const stop = () => {
      pending = false;
      clearTimeout(timer);
    };
    const fail = (message: string) => {
      stop();
      reject(new Error(message));
    };
    const timer = setTimeout(() => fail('Selaintietokanta ei vastannut.'), databaseWaitMs);
    const unavailable = () => fail('Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.');
    try {
      const request = indexedDB.open('musiikin-kartta:tallennusjarjestys', 2);
      request.onupgradeneeded = event => {
        if (!pending) request.transaction?.abort();
        else if (event.oldVersion === 0) request.result.createObjectStore(catalog);
      };
      request.onsuccess = () => {
        const db = request.result;
        if (!pending) { db.close(); return; }
        stop();
        db.onversionchange = db.onclose = () => {
          db.close();
          if (database === opening) database = undefined;
        };
        resolve(db);
      };
      request.onerror = request.onblocked = unavailable;
    } catch { unavailable(); }
  });
  database = opening;
  void opening.catch(() => { if (database === opening) database = undefined; });
  return opening;
}

const roundConstants = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

/**
 * SHA-256 UTF-8-tavuista heksana. Synkroninen, jotta tiiviste voidaan laskea IDB-transaktion sisällä.
 * Tulos on sama kuin crypto.subtle.digest('SHA-256', ...), jolla UUSI-01.3 kirjasi edeltäjän.
 */
export function sha256(text: string): string {
  const bytes = new TextEncoder().encode(text);
  const blocks = (bytes.length + 9 + 63) >>> 6;
  const words = new Uint32Array(blocks * 16);
  for (let index = 0; index < bytes.length; index++) words[index >>> 2] |= bytes[index] << (24 - (index & 3) * 8);
  words[bytes.length >>> 2] |= 0x80 << (24 - (bytes.length & 3) * 8);
  const bits = bytes.length * 8;
  words[blocks * 16 - 1] = bits >>> 0;
  words[blocks * 16 - 2] = Math.floor(bits / 0x1_0000_0000);
  const hash = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
  const w = new Uint32Array(64);
  for (let block = 0; block < blocks; block++) {
    for (let t = 0; t < 16; t++) w[t] = words[block * 16 + t];
    for (let t = 16; t < 64; t++) {
      const x = w[t - 15], y = w[t - 2];
      w[t] = w[t - 16] + ((x >>> 7 | x << 25) ^ (x >>> 18 | x << 14) ^ (x >>> 3)) + w[t - 7]
        + ((y >>> 17 | y << 15) ^ (y >>> 19 | y << 13) ^ (y >>> 10));
    }
    let a = hash[0], b = hash[1], c = hash[2], d = hash[3], e = hash[4], f = hash[5], g = hash[6], h = hash[7];
    for (let t = 0; t < 64; t++) {
      const t1 = (h + ((e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7)) + ((e & f) ^ (~e & g))
        + roundConstants[t] + w[t]) | 0;
      const t2 = (((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    hash[0] += a; hash[1] += b; hash[2] += c; hash[3] += d; hash[4] += e; hash[5] += f; hash[6] += g; hash[7] += h;
  }
  return Array.from(hash, word => word.toString(16).padStart(8, '0')).join('');
}

function metadata(raw: string | null): { revision?: number; id?: string; version?: unknown } {
  try {
    const value = JSON.parse(raw ?? 'null');
    const revision = value?.[stamp];
    return { version: value?.version, id: value?.[token],
      revision: Number.isSafeInteger(revision) && revision > 0 ? revision : undefined };
  } catch { return {}; }
}

export function tagged<T extends object>(data: T, revision?: number, id?: string) {
  return revision === undefined ? data : { ...data, [stamp]: revision, [token]: id };
}

function journal(value: State | Receipt | undefined): State {
  if (!value) return {};
  if ('revision' in value) return { last: { ...value, version: metadata(value.raw ?? null).version } };
  return value;
}

function matches(mark: Mark, seen: ReturnType<typeof metadata>) {
  return mark.revision === seen.revision && mark.id === seen.id;
}

export class ResetChanged extends Error {}

function unconfirmed() {
  return new Error('Selaintietokannan kirjoitusta ei voitu vahvistaa.');
}

function inTransaction<T>(db: IDBDatabase, key: string, deadline: number,
  visit: (state: State, store: IDBObjectStore) => T): Promise<T> {
  return new Promise((resolve, reject) => {
    const remaining = deadline - Date.now();
    if (remaining <= 0) { reject(unconfirmed()); return; }
    const tx = db.transaction(catalog, 'readwrite', { durability: 'strict' });
    let pending = true;
    let result: T;
    const stop = () => {
      pending = false;
      clearTimeout(timer);
    };
    const fail = (error: unknown) => {
      if (!pending) return;
      stop();
      try { tx.abort(); } catch { /* Transaktio voi olla jo päättynyt. */ }
      reject(error);
    };
    const timer = setTimeout(() => fail(unconfirmed()), remaining);
    tx.oncomplete = () => {
      if (!pending) return;
      stop();
      resolve(result);
    };
    tx.onabort = () => {
      if (!pending) return;
      stop();
      reject(tx.error ?? unconfirmed());
    };
    try {
      const store = tx.objectStore(catalog);
      const request = store.get(key);
      request.onsuccess = () => {
        if (!pending) return;
        if (Date.now() >= deadline) { fail(unconfirmed()); return; }
        try { result = visit(journal(request.result), store); }
        catch (error) { fail(error); }
      };
    } catch (error) { fail(error); }
  });
}

/** Sisällön luokka: null = tyhjä, muuten tunnettu, tuntematon versio tai rikkinäinen. */
function content(raw: string | null, versions?: readonly unknown[]): 'tyhja' | 'tunnettu' | 'tuntematon' | 'rikkinainen' {
  if (raw === null) return 'tyhja';
  let value: unknown;
  try { value = JSON.parse(raw); } catch { return 'rikkinainen'; }
  if (!value || typeof value !== 'object' || Array.isArray(value)) return 'rikkinainen';
  if (!versions) return 'tunnettu';
  return versions.includes((value as { version?: unknown }).version) ? 'tunnettu' : 'tuntematon';
}

function knownDigests(state: State, legacyPredecessor?: string) {
  const known = new Set((state.known ?? []).map(entry => entry.digest));
  const predecessor = state.confirmed?.predecessor;
  if (predecessor) known.add(predecessor);
  if (legacyPredecessor !== undefined) known.add(sha256(legacyPredecessor));
  return known;
}

/** Peilin suhde vahvistettuun sisältöön. Vain oma aiempi kopio tai jo talletettu arvo saa korvautua suoraan. */
function classify(state: State, confirmed: string, local: string | null, versions?: readonly unknown[],
  legacyPredecessor?: string): MirrorClass {
  if (local === confirmed) return { kind: 'ajantasainen' };
  if (local === null) return { kind: 'puuttuu' };
  const digest = sha256(local);
  if (knownDigests(state, legacyPredecessor).has(digest)) return { kind: 'vanhempi', digest };
  const kept = state.kept?.find(entry => entry.digest === digest);
  if (kept) return { kind: kept.reason === 'tuntematon' ? 'tuntematon' : 'talletettu', digest };
  const kind = content(local, versions);
  return { kind: kind === 'tunnettu' ? 'eriava' : kind === 'tyhja' ? 'puuttuu' : kind, digest };
}

const keepable = (kind: MirrorClass['kind']): kind is KeptReason =>
  kind === 'eriava' || kind === 'tuntematon' || kind === 'rikkinainen';

function keep(kept: Kept[] | undefined, raw: string, digest: string, reason: KeptReason, revision: number): Kept[] {
  const list = kept ?? [];
  if (list.some(entry => entry.digest === digest)) return list;
  return [...list, { digest, raw, reason, at: Date.now(), revision }].slice(-maxKept);
}

function remember(known: Known[] | undefined, ...entries: (Known | undefined)[]): Known[] {
  let list = known ?? [];
  for (const entry of entries) {
    if (entry && !list.some(old => old.digest === entry.digest)) list = [...list, entry];
  }
  return list.slice(-maxKnown);
}

function summary(state: State, mirror: MirrorState, raw: string | null, unknown?: StoreNotice['unknown']): StoreResult {
  const result: StoreResult = {
    raw, mirrored: mirror === 'ajantasainen', mirror,
    kept: (state.kept ?? []).map(({ digest, reason, at, raw }) => ({ digest, reason, at, bytes: raw.length })),
  };
  if (state.ambiguous) result.ambiguous = state.ambiguous;
  if (unknown) result.unknown = unknown;
  return result;
}

function clean(state: State): State {
  const next: State = {};
  for (const [name, value] of Object.entries(state) as [keyof State, unknown][]) {
    if (value !== undefined && !(Array.isArray(value) && !value.length)) (next as Record<string, unknown>)[name] = value;
  }
  return next;
}

type Legacy = { raw: string | null; floor: number; ambiguous?: Ambiguous; wait?: true; predecessor?: string; authoritative?: true };

/**
 * Lähtötila ennen ensimmäistä UUSI-01.4-vahvistusta (UUSI-01- ja UUSI-01.2-päiväkirja tai pelkkä LocalStorage).
 * Aie hyväksytään, kun näkyvä arvo vastaa sitä. Ristiriitainen aie merkitään näkyvyysrajan jälkeen epäselväksi:
 * sen tunnisteet säilyvät, mutta se ei estä seuraavia kirjoituksia eikä sitä tulkita onnistuneeksi.
 */
function legacyBase(state: State, local: string | null, since: number): Legacy {
  const seen = metadata(local);
  const intent = state.intent;
  let ambiguous = state.ambiguous;
  const floor = Math.max(state.last?.revision ?? 0, intent?.revision ?? 0, seen.revision ?? 0);
  const elapsed = Date.now() - since >= bridgeMs;
  if (intent && matches(intent, seen)) return { raw: local, floor, ambiguous };
  if (intent) {
    if (!elapsed) return { raw: local, floor, ambiguous, wait: true };
    ambiguous = { kind: 'aie', revision: intent.revision, id: intent.id, mirror: local === null ? null : sha256(local), at: Date.now() };
  }
  const last = state.last;
  if (!last || matches(last, seen)) return { raw: local, floor, ambiguous };
  if (last.raw !== undefined && matches(last, metadata(last.raw))) {
    // Kuitattu sisältö on vahvistettu. Näkyvä arvo on sen edeltäjä tai protokollan ohi kirjoitettu.
    return { raw: last.raw, floor, ambiguous, predecessor: last.predecessor, authoritative: true };
  }
  if (!elapsed) return { raw: local, floor, ambiguous, wait: true };
  ambiguous ??= { kind: 'kuittaus', revision: last.revision, id: last.id, mirror: local === null ? null : sha256(local), at: Date.now() };
  return { raw: local, floor, ambiguous };
}

const waiting = Symbol('näkyvyysraja');

function readLocal(storage: StorageAccess, key: string): string | null | undefined {
  try { return storage.getItem(key); } catch { return undefined; }
}


function resetSnapshot(state: State, raw: string | null, local: string | null, ambiguous = state.ambiguous) {
  // Peilin tila, vanhan protokollan aikeet ja kopiot voivat vaihtua ilman vahvistetun sisällön uutta revisiota.
  // Epäselvän aikeen havaintoaika voi vaihtua pelkästä lukemisesta.
  return sha256(JSON.stringify([
    state.confirmed?.revision, state.confirmed?.id, raw, local,
    state.last, state.intent, state.kept,
    ambiguous && [ambiguous.kind, ambiguous.revision, ambiguous.id, ambiguous.mirror],
  ]));
}

function confirmVisit(state: State, store: IDBObjectStore, key: string, storage: StorageAccess, prepare: Prepare,
  id: string, since: number, options: StoreOptions): { raw: string | null } | typeof waiting {
  const local = readLocal(storage, key);
  // Nollaus korvaa eriävän peilin tallettamatta sitä. Arvo on nähtävä, jotta se voidaan kirjata omaan historiaan.
  if (options.forget && local === undefined) throw unconfirmed();
  const value = state.confirmed;
  let { kept, known, ambiguous } = state;
  let base: string | null;
  let floor: number;
  if (value) {
    base = value.raw;
    floor = value.revision;
    if (local !== undefined) {
      const seen = classify(state, value.raw, local, options.versions);
      if (keepable(seen.kind)) kept = keep(kept, local!, seen.digest!, seen.kind, value.revision);
    }
    known = remember(known, { revision: value.revision, digest: value.digest ?? sha256(value.raw) },
      value.predecessor ? { revision: 0, digest: value.predecessor } : undefined);
  } else {
    // Ilman vahvistettua sisältöä lähtötila on luettava LocalStoragesta.
    if (local === undefined) throw unconfirmed();
    const legacy = legacyBase(state, local, since);
    if (legacy.wait) return waiting;
    ({ raw: base, floor, ambiguous } = legacy);
    if (legacy.authoritative) {
      const seen = classify(state, base!, local, options.versions, legacy.predecessor);
      if (keepable(seen.kind)) kept = keep(kept, local!, seen.digest!, seen.kind, floor);
    }
  }
  if (options.reset && (local === undefined || resetSnapshot(state, base, local, ambiguous) !== options.reset.snapshot)) {
    throw new ResetChanged();
  }
  const predecessor = base === null ? null : (options.reset ? undefined : value?.digest) ?? sha256(base);
  if (!value && predecessor) known = remember(known, { revision: metadata(base).revision ?? 0, digest: predecessor });
  const kind = content(base, options.versions);
  if (options.replace !== undefined ? options.replace !== predecessor : kind === 'tuntematon') {
    throw new Error('Tuntematonta tallennusversiota ei korvata ilman erillistä vahvistusta.');
  }
  const revision = Math.max(floor, metadata(base).revision ?? 0, ambiguous?.revision ?? 0) + 1;
  if (!Number.isSafeInteger(revision)) throw unconfirmed();
  const next = prepare(base, revision, id);
  if (next === undefined) {
    // Sisältö ei muuttunut. Uusi näyttö ja aikeen ratkaisu tallennetaan silti.
    const unchanged = value
      ? clean({ ...state, kept, known: state.known })
      : clean({ ...state, intent: ambiguous && state.intent ? undefined : state.intent, ambiguous, kept });
    if (JSON.stringify(unchanged) !== JSON.stringify(clean(state))) store.put(unchanged, key);
    return { raw: base };
  }
  if (!matches({ revision, id }, metadata(next))) throw unconfirmed();
  if (base !== null && (kind === 'tuntematon' || kind === 'rikkinainen')) kept = keep(kept, base, predecessor!, kind, floor);
  if (options.forget) {
    // Poistetut kopiot ja eriävä peili jäävät omaan historiaan. Jos nollauksen julkaisu ei valmistu, seuraava
    // julkaisu korvaa ne ilman uutta kopiota. Tuntematonta versiota ei kirjata, joten sitä ei korvata (UUSI-01.5).
    const erased = [...(state.kept ?? []), ...(kept ?? [])].filter(entry => entry.reason !== 'tuntematon');
    known = remember(known, ...erased.map(entry => ({ revision: 0, digest: entry.digest })));
    kept = undefined; ambiguous = undefined;
  }
  store.put(clean({
    confirmed: { revision, id, raw: next, predecessor, mirrored: false, digest: sha256(next) },
    known, kept, ambiguous,
  }), key);
  return { raw: next };
}

const again = Symbol('julkaise uudelleen');

function publishVisit(state: State, store: IDBObjectStore, key: string, storage: StorageAccess,
  options: StoreOptions, since: number): StoreResult | typeof again | typeof waiting {
  const value = state.confirmed;
  const local = readLocal(storage, key);
  const observed = (journal: State, mirror: MirrorState, raw: string | null, visible: string | null, unknown?: StoreNotice['unknown']) => {
    const result = summary(journal, mirror, raw, unknown);
    if (options.observeReset) result.resetSnapshot = resetSnapshot(journal, raw, visible);
    return result;
  };
  if (!value) {
    if (local === undefined) throw unconfirmed();
    const legacy = legacyBase(state, local, since);
    const kind = content(legacy.raw, options.versions);
    const unknown = kind === 'tuntematon' && legacy.raw !== null ? { digest: sha256(legacy.raw), where: 'tallenne' as const } : undefined;
    if (legacy.wait && options.observeReset) return waiting;
    return observed({ ...state, ambiguous: legacy.wait ? state.ambiguous : legacy.ambiguous },
      legacy.raw === local ? 'ajantasainen' : 'odottaa', legacy.raw, local, unknown);
  }
  if (local === undefined) return summary(state, 'lukuvirhe', value.raw);
  const seen = classify(state, value.raw, local, options.versions);
  if (keepable(seen.kind) && !state.kept?.some(entry => entry.digest === seen.digest)) {
    // Talleta eriävä arvo ensin. Peili korjataan vasta, kun talletus on vahvistettu. Nollaus poistaa sen.
    store.put(clean({ ...state, kept: keep(state.kept, local!, seen.digest!, seen.kind, value.revision) }), key);
    return again;
  }
  if (seen.kind === 'tuntematon' && options.replace !== seen.digest) {
    return observed(state, 'tuntematon', value.raw, local, { digest: seen.digest!, where: 'peili' });
  }
  if (seen.kind !== 'ajantasainen') {
    try { storage.setItem(key, value.raw); } catch { return observed(state, 'odottaa', value.raw, local); }
  }
  const next = value.mirrored ? state : { ...state, confirmed: { ...value, mirrored: true } };
  if (next !== state) store.put(clean(next), key);
  return observed(next, 'ajantasainen', value.raw, value.raw);
}

async function publish(db: IDBDatabase, key: string, storage: StorageAccess, deadline: number, options: StoreOptions = {}) {
  const since = Date.now();
  for (let round = 0; round < 3;) {
    const outcome = await inTransaction(db, key, deadline, (state, store) => publishVisit(state, store, key, storage, options, since));
    if (outcome === waiting) {
      deadline = Math.max(deadline, since + bridgeMs + databaseWaitMs);
      await pause(25);
    } else if (outcome === again) round++;
    else return outcome;
  }
  throw unconfirmed();
}

const pause = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/** Avautuva sivu: lukee uusimman vahvistetun sisällön ja korjaa peilin säännöillä. */
export function recoverStored(key: string, storage: StorageAccess, locks?: LockManager, options: StoreOptions = {}) {
  return ordered(key, async () => {
    const db = await connect();
    return publish(db, key, storage, Date.now() + databaseWaitMs, { versions: options.versions, observeReset: options.observeReset });
  }, locks);
}

export function writeStored(key: string, storage: StorageAccess, prepare: Prepare, locks?: LockManager, options: StoreOptions = {}) {
  return ordered(key, async () => {
    const db = await connect();
    const since = Date.now();
    let deadline = since + databaseWaitMs;
    const id = options.reset?.id ?? crypto.randomUUID();
    let committed: { raw: string | null } | undefined;
    while (!committed) {
      const outcome = await inTransaction(db, key, deadline,
        (state, store) => confirmVisit(state, store, key, storage, prepare, id, since, options));
      if (outcome !== waiting) committed = outcome;
      else {
        // Vanhan protokollan kirjoitus voi vielä näkyä. Odota näkyvyysraja, älä ohita aietta heti.
        deadline = Math.max(deadline, since + bridgeMs + databaseWaitMs);
        await pause(25);
      }
    }
    try {
      return await publish(db, key, storage, Math.max(deadline, Date.now() + 500), options);
    } catch {
      return { ...summary({}, 'odottaa', committed.raw), unread: true as const };
    }
  }, locks);
}

/** Talletetut kopiot ja epäselvä aie vientiä varten. */
export function readKept(key: string, locks?: LockManager) {
  return ordered(key, async () => {
    const db = await connect();
    return inTransaction(db, key, Date.now() + databaseWaitMs, state => ({ copies: state.kept ?? [], ambiguous: state.ambiguous }));
  }, locks);
}

/** Ilmoituksen poistettavat kohteet: eriävät ja rikkinäiset kopiot sekä epäselvä aie. Tuntematon versio ei kuulu niihin. */
export function shownEvidence(notice: StoreNotice): ShownEvidence {
  const shown: ShownEvidence = { digests: notice.kept.filter(entry => entry.reason !== 'tuntematon').map(entry => entry.digest) };
  if (notice.ambiguous) {
    const { kind, revision, id } = notice.ambiguous;
    shown.ambiguous = { kind, revision, id };
  }
  return shown;
}

const sameAmbiguous = (left: Ambiguous, right: NonNullable<ShownEvidence['ambiguous']>) =>
  left.kind === right.kind && left.revision === right.revision && left.id === right.id;

/**
 * Käyttäjä poistaa ilmoituksessa näytetyt kopiot ja epäselvän aikeen. Poisto on sidottu näytettyihin tiivisteisiin ja
 * aikeen tunnisteisiin: näyttämisen jälkeen talletetut kopiot ja vaihtunut aie säilyvät (UUSI-01.5, V-poisto).
 * Tuntematon peili talletetaan uudelleen, jos se on yhä paikallaan.
 */
export function forgetKept(key: string, storage: StorageAccess, shown: ShownEvidence, locks?: LockManager, options: StoreOptions = {}) {
  return ordered(key, async () => {
    const db = await connect();
    const deadline = Date.now() + databaseWaitMs;
    const digests = new Set(shown.digests);
    await inTransaction(db, key, deadline, (state, store) => {
      const kept = state.kept?.filter(entry => !digests.has(entry.digest));
      const ambiguous = state.ambiguous && shown.ambiguous && sameAmbiguous(state.ambiguous, shown.ambiguous)
        ? undefined : state.ambiguous;
      if (kept?.length !== state.kept?.length || ambiguous !== state.ambiguous) store.put(clean({ ...state, kept, ambiguous }), key);
    });
    return publish(db, key, storage, deadline, { versions: options.versions, observeReset: options.observeReset });
  }, locks);
}

/** Korvaa tuntemattoman peilin vahvistetulla sisällöllä, jos peili on yhä täsmälleen käyttäjän näkemä arvo. */
export function replaceMirror(key: string, storage: StorageAccess, digest: string, locks?: LockManager, options: StoreOptions = {}) {
  return ordered(key, async () => {
    const db = await connect();
    return publish(db, key, storage, Date.now() + databaseWaitMs, { versions: options.versions, observeReset: options.observeReset, replace: digest });
  }, locks);
}

async function ordered<T>(key: string, operation: () => Promise<T>, locks?: LockManager): Promise<T> {
  if (!locks) return operation();

  const wait = new AbortController();
  let entered = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await new Promise<T>((resolve, reject) => {
      timer = setTimeout(() => {
        reject(new Error('Selaintallennuksen kirjoitusvuoroa ei saatu.'));
        wait.abort();
      }, lockWaitMs);
      void locks.request(key, { signal: wait.signal }, () => {
        if (wait.signal.aborted) return;
        entered = true;
        clearTimeout(timer);
        return operation().then(resolve, reject);
      }).catch(reject);
    });
  } catch (error) {
    clearTimeout(timer);
    if (entered || wait.signal.aborted) throw error;
    return operation();
  }
}
