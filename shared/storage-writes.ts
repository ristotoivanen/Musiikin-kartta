/** Sarjallistaa yhteensopivien välilehtien kirjoitukset. LocalStorage on julkinen tallenne. */
type Mark = { revision: number; id?: string };
type Intent = Mark & { id: string };
type Receipt = Mark & { version?: unknown; raw?: string; predecessor?: string; writtenAt: number };
type Journal = { last?: Receipt; intent?: Intent };
type Read = () => string | null;
type Apply = (raw: string | null, revision: number, id: string) => string | undefined;
const catalog = 'writes';
const stamp = 'writeRevision';
const token = 'writeId';
const bridgeMs = 2_000;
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
      const request = indexedDB.open('musiikin-kartta:tallennusjarjestys', 1);
      request.onupgradeneeded = () => {
        if (pending) request.result.createObjectStore(catalog);
        else request.transaction?.abort();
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

function journal(value: Journal | Receipt | undefined): Journal {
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
  visit: (state: Journal, store: IDBObjectStore) => T): Promise<T> {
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

function compact(last: Receipt): Receipt {
  return { revision: last.revision, id: last.id, version: last.version, writtenAt: last.writtenAt };
}

function forget(db: IDBDatabase, key: string, written: Receipt) {
  setTimeout(() => {
    void inTransaction(db, key, Date.now() + databaseWaitMs, (state, store) => {
      if (state.last && matches(state.last, written)) store.put({ ...state, last: compact(state.last) }, key);
    }).catch(() => { /* Vanhentunutta kopiota ei käytetä vaikka siivous keskeytyisi. */ });
  }, bridgeMs);
}

function currentRaw(local: string | null, last?: Receipt) {
  if (!last) return local;
  // Tyhjä arvo voi olla poisto tai näkymätön kirjoitus. Älä palauta kuittausta tyhjän päälle.
  if (local === null) return undefined;
  const seen = metadata(local);
  const stale = seen.revision === undefined ? local === last.predecessor
    : seen.revision < last.revision || seen.revision === last.revision && !matches(last, seen);
  if (!stale) return local;
  if (seen.version !== last.version) return undefined;
  const age = Date.now() - last.writtenAt;
  if (last.raw !== undefined && age >= 0 && age <= bridgeMs) return last.raw;
}

async function writeWithJournal(db: IDBDatabase, key: string, read: Read, apply: Apply) {
  const deadline = Date.now() + databaseWaitMs;
  const id = crypto.randomUUID();
  let intent: Intent | undefined;
  while (!intent) {
    intent = await inTransaction(db, key, deadline, (state, store) => {
      const local = read();
      const seen = metadata(local);
      let last = state.last;
      if (state.intent) {
        // Vain odotettu tunniste todistaa, että keskeytynyt kirjoitus ehti LocalStorageen.
        if (!matches(state.intent, seen)) return;
        last = { ...state.intent, version: seen.version, writtenAt: Date.now() };
      }
      const raw = currentRaw(local, last);
      if (raw === undefined) return;
      const revision = Math.max(last?.revision ?? 0, metadata(raw).revision ?? 0) + 1;
      if (!Number.isSafeInteger(revision)) throw unconfirmed();
      const next = { revision, id };
      store.put({ last, intent: next } satisfies Journal, key);
      return next;
    });
    if (!intent) {
      // Ilman Web Locksia toinen välilehti voi parhaillaan julkaista aiettaan.
      // Lue uudelleen, mutta älä koskaan ohita aietta aikarajan perusteella.
      await new Promise(resolve => setTimeout(resolve, 25));
    }
  }

  let applied = false;
  try {
    const written = await inTransaction(db, key, deadline, (state, store) => {
      if (state.intent?.id !== intent.id) throw unconfirmed();
      const local = read();
      const raw = currentRaw(local, state.last);
      if (raw === undefined) throw unconfirmed();
      const seen = metadata(raw);
      if ((seen.revision ?? 0) >= intent.revision) throw unconfirmed();
      applied = true;
      const next = apply(raw, intent.revision, intent.id);
      if (next === undefined) {
        store.put({ last: state.last } satisfies Journal, key);
        return;
      }
      const meta = metadata(next);
      if (!matches(intent, meta)) throw unconfirmed();
      const predecessor = raw !== local ? state.last?.predecessor
        : seen.revision === undefined ? local ?? undefined : undefined;
      const receipt: Receipt = { ...intent, raw: next, predecessor, version: meta.version, writtenAt: Date.now() };
      store.put({ last: receipt } satisfies Journal, key);
      return receipt;
    });
    if (written) forget(db, key, written);
  } catch (error) {
    if (!applied) {
      // Kun oma callback ei käynnistynyt, aie voidaan poistaa. Viivästynyt
      // callback on pysäytetty ja tunniste estää poistamasta toisen aietta.
      void inTransaction(db, key, Date.now() + databaseWaitMs, (state, store) => {
        if (state.intent?.id === intent.id) store.put({ last: state.last } satisfies Journal, key);
      }).catch(() => { /* Epävarma aie jää estämään ylikirjoituksen. */ });
    }
    throw error;
  }
}

export async function writeStored(key: string, read: Read, apply: Apply, locks?: LockManager) {
  async function ordered() {
    // Ilman IDB:tä emme voi tietää, onko toisella välilehdellä epävarma aie.
    await writeWithJournal(await connect(), key, read, apply);
  }
  if (!locks) return ordered();

  const wait = new AbortController();
  let entered = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await new Promise<void>((resolve, reject) => {
      timer = setTimeout(() => {
        reject(new Error('Selaintallennuksen kirjoitusvuoroa ei saatu.'));
        wait.abort();
      }, lockWaitMs);
      void locks.request(key, { signal: wait.signal }, () => {
        if (wait.signal.aborted) return;
        entered = true;
        clearTimeout(timer);
        return ordered().then(resolve, reject);
      }).catch(reject);
    });
  } catch (error) {
    clearTimeout(timer);
    if (entered || wait.signal.aborted) throw error;
    await ordered();
  }
}
