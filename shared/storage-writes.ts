/** Sarjallistaa yhteensopivien välilehtien kirjoitukset. LocalStorage on julkinen tallenne. */
type Receipt = { revision: number; raw: string; predecessor?: string; writtenAt: number };
type Read = () => string | null;
type Apply = (raw: string | null, revision: number) => string | undefined;
const catalog = 'writes';
const stamp = 'writeRevision';
const bridgeMs = 2_000;
let database: Promise<IDBDatabase | null> | undefined;

function connect(): Promise<IDBDatabase | null> {
  if (database) return database;
  const opening = new Promise<IDBDatabase | null>(resolve => {
    try {
      const request = indexedDB.open('musiikin-kartta:tallennusjarjestys', 1);
      let blocked = false;
      request.onupgradeneeded = () => request.result.createObjectStore(catalog);
      request.onsuccess = () => {
        const db = request.result;
        if (blocked) { db.close(); return; }
        db.onversionchange = db.onclose = () => { db.close(); database = undefined; };
        resolve(db);
      };
      request.onerror = () => resolve(null);
      request.onblocked = () => { blocked = true; resolve(null); };
    } catch { resolve(null); }
  });
  database = opening;
  void opening.then(db => { if (!db && database === opening) database = undefined; });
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

export async function writeStored(key: string, read: Read, apply: Apply, locks?: LockManager) {
  let entered = false;
  let applied = false;
  function write(raw: string | null, revision: number) {
    applied = true;
    return apply(raw, revision);
  }
  async function ordered() {
    entered = true;
    const db = await connect();
    if (db) await new Promise<void>((resolve, reject) => {
      try {
        const tx = db.transaction(catalog, 'readwrite');
        let savedRevision: number | undefined;
        tx.oncomplete = () => {
          if (savedRevision !== undefined) forget(db, key, savedRevision);
          resolve();
        };
        tx.onabort = () => resolve();
        const store = tx.objectStore(catalog);
        const request = store.get(key);
        request.onsuccess = () => {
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
            const raw = write(stale ? last.raw : local, revision);
            if (raw !== undefined) {
              const predecessor = stale ? last.predecessor : seen === undefined ? local ?? undefined : undefined;
              store.put({ revision, raw, predecessor, writtenAt: now } satisfies Receipt, key);
              savedRevision = revision;
            } else if (last && (!recent || local === null)) store.delete(key);
          } catch (error) {
            reject(error);
            tx.abort();
          }
        };
      } catch { resolve(); }
    });
    if (!applied) {
      const raw = read();
      write(raw, (metadata(raw).revision ?? 0) + 1);
    }
  }
  if (!locks) return ordered();
  try { await locks.request(key, ordered); }
  catch (error) {
    // Lukon hankintavirheen jälkeen voi vielä käyttää IDB:tä. Sovellusmuutosta
    // ei toisteta, jos callback ehti alkaa tai LocalStorage saattoi jo muuttua.
    if (entered) throw error;
    await ordered();
  }
}
