/** Serialisoi kahden selainprosessin kirjoitukset. LocalStorage säilyy julkisena tallenteena. */
type Receipt = { revision: number; raw: string; writtenAt: number };
type Read = () => string | null;
type Apply = (raw: string | null, revision?: number) => string | undefined;
const catalog = 'writes';
const stamp = 'writeRevision';
let database: Promise<IDBDatabase | null> | undefined;

function connect(): Promise<IDBDatabase | null> {
  return database ??= new Promise(resolve => {
    try {
      const request = indexedDB.open('musiikin-kartta:tallennusjarjestys', 1);
      request.onupgradeneeded = () => request.result.createObjectStore(catalog);
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => { db.close(); database = undefined; };
        resolve(db);
      };
      request.onerror = request.onblocked = () => resolve(null);
    } catch { resolve(null); }
  });
}

function revisionOf(raw: string | null): number | undefined {
  try {
    const n = raw === null ? undefined : JSON.parse(raw)?.[stamp];
    return Number.isSafeInteger(n) && n > 0 ? n : undefined;
  } catch { return undefined; }
}

export function tagged<T extends object>(data: T, revision?: number) {
  return revision === undefined ? data : { ...data, [stamp]: revision };
}

export async function writeStored(key: string, read: Read, apply: Apply, locks: LockManager) {
  const startedAt = Date.now();
  const db = await connect();
  let applied = false;
  if (db) {
    await new Promise<void>(resolve => {
      try {
        const tx = db.transaction(catalog, 'readwrite');
        tx.oncomplete = tx.onabort = tx.onerror = () => resolve();
        const store = tx.objectStore(catalog);
        const request = store.get(key);
        request.onsuccess = () => {
          const last = request.result as Receipt | undefined;
          const local = read();
          const seen = revisionOf(local);
          // Toinen prosessi voi vielä nähdä kirjoitusta edeltäneen LocalStorage-arvon.
          // Historiallisen sovelluksen muuttama arvo hyväksytään uutena lähtötilana.
          const stale = last && (seen !== undefined
            ? seen < last.revision : startedAt <= last.writtenAt);
          const revision = Math.max(last?.revision ?? 0, seen ?? 0) + 1;
          applied = true;
          const raw = apply(stale ? last.raw : local, revision);
          if (raw !== undefined) {
            store.put({ revision, raw, writtenAt: Date.now() }, key);
          }
        };
      } catch { resolve(); }
    });
  }
  if (!applied) {
    const fallback = () => {
      applied = true;
      apply(read());
    };
    await locks.request(key, fallback).catch(() => { if (!applied) fallback(); });
  }
}
