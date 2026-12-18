/*
 * Tallenne: localStorage['musiikin-kartta:ensikeikka'] = { version: 1, completed: number[] }.
 *
 * Kappaleiden tunnisteet ovat koko pelissä yksilöllisiä (keikka 1: 1–5, keikka 2: 6–9).
 * Palautusjulkaisun pitää käyttää tätä kirjoituslogiikkaa: historiallinen tuotantoversio
 * korvaa saman avaimen ja kadottaa myöhempien keikkojen tunnisteet kirjoittaessaan.
 */
const key = 'musiikin-kartta:ensikeikka';
const version = 1;

/** Tallenteen kokonaislukutunnisteet ensimmäisessä järjestyksessään. Virheellinen tallenne on tyhjä. */
export function storedSongs(raw: string | null): number[] {
  try {
    const data: unknown = JSON.parse(raw ?? 'null');
    if (!data || typeof data !== 'object' || !('version' in data) || data.version !== version
      || !('completed' in data) || !Array.isArray(data.completed)) return [];
    return [...new Set((data.completed as unknown[]).filter((id): id is number => Number.isInteger(id)))];
  } catch {
    return [];
  }
}

/** Yhden keikan suoritetut kappaleet. Kappaleet avautuvat järjestyksessä, joten vain alusta yhtenäinen osa lasketaan. */
export function decodeProgress<Song>(raw: string | null, songs: readonly Song[]): Song[] {
  return completedPrefix(storedSongs(raw), songs);
}

export function completedPrefix<Song>(completed: readonly unknown[], songs: readonly Song[]): Song[] {
  const firstMissing = songs.findIndex(song => !completed.includes(song));
  return songs.slice(0, firstMissing === -1 ? songs.length : firstMissing);
}

type Progress = { completed: number[]; saved: boolean };

function isUnknownVersion(raw: string | null): boolean {
  try {
    const stored = JSON.parse(raw ?? 'null');
    return typeof stored?.version === 'number' && stored.version !== version;
  } catch { return false; }
}

export function createProgressStore(order: readonly number[]) {
  let state: Progress = { completed: [], saved: true };
  // Muistimuutosten saa kirjoittaa vain sen tallenteen päälle, jonka aikana ne tehtiin.
  let base: string | null | undefined;

  function read(): Progress {
    if (!state.saved) return state;
    try {
      const raw = window.localStorage.getItem(key);
      state = { completed: storedSongs(raw), saved: !isUnknownVersion(raw) };
    } catch { state = { ...state, saved: false }; }
    return state;
  }

  async function locked(change: (persist: boolean) => Progress): Promise<Progress> {
    let entered = false;
    try {
      const locks = navigator.locks;
      if (locks) return await locks.request(key, () => { entered = true; return change(true); });
    } catch {
      if (entered) return state = { ...state, saved: false };
      return change(false);
    }
    return change(true);
  }

  return {
    read,
    subscribe(onChange: (progress: Progress) => void) {
      function sync(event: StorageEvent) {
        if (event.key !== key && event.key !== null) return;
        try {
          if (event.storageArea !== window.localStorage) return;
          if (!state.saved && event.newValue === null) {
            // Vain voimassa oleva poisto nollaa muistin. Vanha jonossa ollut tapahtuma
            // ei saa poistaa nollauksen jälkeen toisessa välilehdessä tehtyä suoritusta.
            if (window.localStorage.getItem(key) === null) {
              base = null;
              state = { completed: [], saved: false };
            }
          }
        } catch { return; }
        onChange(read());
      }
      window.addEventListener('storage', sync);
      return () => window.removeEventListener('storage', sync);
    },
    complete(song: number, canComplete: (completed: readonly number[]) => boolean) {
      return locked(persist => {
        let raw: string | null | undefined;
        try { raw = window.localStorage.getItem(key); } catch { /* Jatka muistissa. */ }
        if (state.saved) {
          base = raw;
          if (raw !== undefined) state = { ...state, completed: storedSongs(raw) };
        } else if (raw === null && typeof base === 'string') {
          base = null;
          state = { completed: [], saved: false };
        }
        const { completed } = state;
        const write = persist && raw !== undefined && raw === base && !isUnknownVersion(raw);
        if (!completed.includes(song) && canComplete(completed)) {
          const known = order.filter(id => id === song || completed.includes(id));
          state = { completed: [...known, ...completed.filter(id => !order.includes(id))], saved: false };
        }
        if (!state.saved && write) {
          try {
            window.localStorage.setItem(key, JSON.stringify({ version, completed: state.completed }));
            state = { ...state, saved: true };
          } catch { /* Varoitus säilyy, kunnes tallennus onnistuu. */ }
        }
        return state;
      });
    },
    reset() {
      return locked(persist => {
        base = undefined;
        state = { completed: [], saved: false };
        try {
          const raw = window.localStorage.getItem(key);
          if (persist && !isUnknownVersion(raw)) {
            window.localStorage.removeItem(key);
            state = { completed: [], saved: true };
          }
        } catch { /* Tallennus jäi ennalleen. */ }
        return state;
      });
    },
  };
}
