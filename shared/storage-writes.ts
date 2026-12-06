/** IndexedDB vahvistaa sisällön. LocalStorage on taaksepäin yhteensopiva kopio. */
type Mark = { revision: number; id?: string };
type Intent = Mark & { id: string };
type Receipt = Mark & { version?: unknown; raw?: string; predecessor?: string; writtenAt: number };
type Legacy = { last?: Receipt; intent?: Intent };
type Confirmed = Intent & { raw: string; predecessor: string | null; mirrored: boolean };
type State = Legacy & { confirmed?: Confirmed };
type Prepare = (raw: string | null, revision: number, id: string) => string | undefined;
export type StoreResult = { raw: string | null; mirrored: boolean };
type StorageAccess = Pick<Storage, 'getItem' | 'setItem'>;
const catalog = 'writes';
const stamp = 'writeRevision';
const token = 'writeId';
const databaseWaitMs = 2_000;
const lockWaitMs = 5_000;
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

class ChangedMirror extends Error {}

async function sample(storage: StorageAccess, key: string) {
  const raw = storage.getItem(key);
  if (raw === null) return { raw, digest: null };
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
  const digest = Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');
  return { raw, digest };
}

function protectedBase(state: State, local: string | null) {
  const seen = metadata(local);
  if (state.intent) {
    if (matches(state.intent, seen)) return local;
    throw new ChangedMirror();
  }
  const last = state.last;
  if (!last || matches(last, seen)) return local;
  // Vain vanhan protokollan itse kirjaama tarkka edeltäjä kelpaa väliaikaisen kopion rinnalle.
  if (last.raw !== undefined && matches(last, metadata(last.raw)) && local === last.predecessor) return last.raw;
  throw new ChangedMirror();
}

function isKnownMirror(value: Confirmed, local: string | null, digest: string | null) {
  return local === value.raw || local === null || digest === value.predecessor;
}

async function retryMirror<T>(deadline: number, operation: () => Promise<T>): Promise<T> {
  while (true) {
    try { return await operation(); }
    catch (error) {
      if (!(error instanceof ChangedMirror)) throw error;
      if (Date.now() + 25 >= deadline) {
        throw new Error('Selaintallennuksen tilaa ei voitu varmistaa. Eriävää kopiota ei korvattu.');
      }
      await new Promise(resolve => setTimeout(resolve, 25));
    }
  }
}

async function publish(db: IDBDatabase, key: string, storage: StorageAccess, deadline: number): Promise<StoreResult> {
  // Lue aina transaktion uusin vahvistus. Vanha julkaisija voi täydentää vain uusimman kopion.
  const before = await sample(storage, key).catch(() => undefined);
  return inTransaction(db, key, deadline, (state, store) => {
    const value = state.confirmed;
    if (!value) {
      if (!before) throw unconfirmed();
      const local = storage.getItem(key);
      const raw = protectedBase(state, local);
      return { raw, mirrored: raw === local };
    }
    const result = { raw: value.raw, mirrored: false };
    if (!before) return result;
    const local = storage.getItem(key);
    if (local !== value.raw) {
      if (local !== before.raw) throw new ChangedMirror();
      if (!isKnownMirror(value, local, before.digest)) return result;
      try { storage.setItem(key, value.raw); } catch { return result; }
    }
    if (!value.mirrored) store.put({ confirmed: { ...value, mirrored: true } } satisfies State, key);
    return { ...result, mirrored: true };
  });
}

export function recoverStored(key: string, storage: StorageAccess, locks?: LockManager) {
  return ordered(key, async () => {
    const db = await connect();
    const deadline = Date.now() + databaseWaitMs;
    return retryMirror(deadline, () => publish(db, key, storage, deadline));
  }, locks);
}

export function writeStored(key: string, storage: StorageAccess, prepare: Prepare, locks?: LockManager) {
  return ordered(key, async () => {
    const db = await connect();
    const deadline = Date.now() + databaseWaitMs;
    const id = crypto.randomUUID();
    const raw = await retryMirror(deadline, async () => {
      const before = await sample(storage, key);
      const prepared = await inTransaction(db, key, deadline, (state, store) => {
        const local = storage.getItem(key);
        if (local !== before.raw) throw new ChangedMirror();
        const value = state.confirmed;
        if (value && local !== value.raw) return;

        const previous = value ? value.raw : protectedBase(state, local);
        const revision = Math.max(value?.revision ?? 0, state.last?.revision ?? 0, metadata(previous).revision ?? 0) + 1;
        if (!Number.isSafeInteger(revision)) throw unconfirmed();
        const next = prepare(previous, revision, id);
        if (next === undefined) return { raw: previous };
        if (!matches({ revision, id }, metadata(next))) throw unconfirmed();
        store.put({ confirmed: { revision, id, raw: next, predecessor: before.digest, mirrored: false } } satisfies State, key);
        return { raw: next };
      });
      if (prepared) return prepared.raw;
      await publish(db, key, storage, deadline);
      throw new ChangedMirror();
    });
    try {
      return await retryMirror(deadline, () => publish(db, key, storage, deadline));
    } catch {
      return { raw, mirrored: false };
    }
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
