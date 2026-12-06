/** Sarjallistaa yhteensopivien välilehtien kirjoitukset. LocalStorage on julkinen tallenne. */
type Receipt = { revision: number; raw: string; predecessor?: string; writtenAt: number };
type Read = () => string | null;
type Apply = (raw: string | null, revision: number) => string | undefined;
const catalog = 'writes';
const stamp = 'writeRevision';
const bridgeMs = 2_000;
const databaseWaitMs = 2_000;
const lockWaitMs = 5_000;
let database: Promise<IDBDatabase | null> | undefined;

class OpenTimeout extends Error {}

function connect(): Promise<IDBDatabase | null> {
  if (database) return database;
  const opening = new Promise<IDBDatabase | null>((resolve, reject) => {
    let pending = true;
    const stop = () => {
      pending = false;
      clearTimeout(timer);
    };
    const timer = setTimeout(() => {
      stop();
      reject(new OpenTimeout('Selaintietokanta ei vastannut.'));
    }, databaseWaitMs);
    const unavailable = () => { stop(); resolve(null); };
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
  const retry = () => { if (database === opening) database = undefined; };
  void opening.then(db => { if (!db) retry(); }, retry);
  return opening;
}

function metadata(raw: string | null): { revision?: number; version?: unknown } {
  try {
    const value = JSON.parse(raw ?? 'null');
    const stampValue = value?.[stamp];
    return { version: value?.version, revision: Number.isSafeInteger(stampValue) && stampValue > 0 ? stampValue : undefined };
  } catch { return {}; }
}

export function tagged<T extends object>(data: T, revision?: number) {
  return revision === undefined ? data : { ...data, [stamp]: revision };
}

// Yhteensopivuuskopio tarvitaan vain toiseen prosessiin matkalla olevalle muutokselle.
// Poisto tarkistaa leiman, jotta se ei puutu myöhäisempään kirjoitukseen.
function forget(db: IDBDatabase, key: string, revision: number) {
  setTimeout(() => {
    try {
      const tx = db.transaction(catalog, 'readwrite');
      const store = tx.objectStore(catalog);
      const request = store.get(key);
      request.onsuccess = () => {
        if (request.result?.revision === revision) store.delete(key);
      };
    } catch { /* Suljettu yhteys tai estetty tietokanta. Vanha kuittaus ei kelpaa seuraavassa kirjoituksessa. */ }
  }, bridgeMs);
}

function inTransaction(db: IDBDatabase, key: string, read: Read, apply: Apply): Promise<boolean> {
  return new Promise((resolve, reject) => {
    let tx: IDBTransaction;
    try { tx = db.transaction(catalog, 'readwrite'); }
    catch { resolve(false); return; }

    let pending = true;
    let applied = false;
    let savedRevision: number | undefined;
    const stop = () => {
      pending = false;
      clearTimeout(timer);
    };
    const abort = () => {
      try { tx.abort(); } catch { /* Transaktio voi olla jo päättynyt. */ }
    };
    const timer = setTimeout(() => {
      stop();
      abort();
      // Älä ohita jumittunutta kirjoitusjonoa. LocalStorage on voinut jo muuttua.
      reject(new Error('Selaintietokannan kirjoitusta ei voitu vahvistaa.'));
    }, databaseWaitMs);

    tx.oncomplete = () => {
      if (!pending) return;
      stop();
      if (savedRevision !== undefined) forget(db, key, savedRevision);
      resolve(applied);
    };
    tx.onabort = () => {
      if (!pending) return;
      stop();
      if (applied) reject(tx.error ?? new Error('Kirjoituksen vahvistus keskeytyi.'));
      else resolve(false);
    };

    try {
      const store = tx.objectStore(catalog);
      const request = store.get(key);
      request.onsuccess = () => {
        if (!pending) return;
        try {
          const last = request.result as Receipt | undefined;
          const local = read();
          const { revision: seen, version } = metadata(local);
          const now = Date.now();
          const recent = last && now >= last.writtenAt && now - last.writtenAt <= bridgeMs;
          // Tyhjä tallenne voi olla tarkoituksellinen poisto. Vanha tuntematon
          // leimaamaton kirjoitus on aina uusi lähtötila, ellei se ole edeltäjä.
          const stale = recent && local !== null && (seen === undefined ? local === last.predecessor
            : seen < last.revision && version === metadata(last.raw).version);
          const revision = Math.max(last?.revision ?? 0, seen ?? 0) + 1;
          applied = true;
          const raw = apply(stale ? last.raw : local, revision);
          if (raw !== undefined) {
            const predecessor = stale ? last.predecessor : seen === undefined ? local ?? undefined : undefined;
            store.put({ revision, raw, predecessor, writtenAt: now } satisfies Receipt, key);
            savedRevision = revision;
          } else if (last && (!recent || local === null)) store.delete(key);
        } catch (error) {
          stop();
          abort();
          reject(error);
        }
      };
    } catch {
      stop();
      abort();
      resolve(false);
    }
  });
}

export async function writeStored(key: string, read: Read, apply: Apply, locks?: LockManager) {
  async function ordered(locked: boolean) {
    const db = await connect().catch((error: unknown) => {
      // Aikakatkaisussa käytetään LocalStoragea vain yhteisen lukon alla.
      if (locked && error instanceof OpenTimeout) return null;
      throw error;
    });
    if (db && await inTransaction(db, key, read, apply)) return;
    const raw = read();
    apply(raw, (metadata(raw).revision ?? 0) + 1);
  }
  if (!locks) return ordered(false);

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
        return ordered(true).then(resolve, reject);
      }).catch(reject);
    });
  } catch (error) {
    clearTimeout(timer);
    // Lukon hankintavirheen jälkeen voi käyttää IDB:tä. Jonon aikakatkaisussa
    // toinen sivu voi edelleen pitää lukkoa, joten jonon ohi ei kirjoiteta.
    if (entered || wait.signal.aborted) throw error;
    await ordered(false);
  }
}
