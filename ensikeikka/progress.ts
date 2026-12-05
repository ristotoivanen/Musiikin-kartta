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

export function createProgressStore(order: readonly number[]) {
  let state: Progress = { completed: [], saved: true };

  function read(): Progress {
    try {
      state = { completed: storedSongs(window.localStorage.getItem(key)), saved: true };
    } catch {
      state = { ...state, saved: false };
    }
    return state;
  }

  // Saman originin yhteensopivat välilehdet lukevat ja kirjoittavat yhden lukon sisällä.
  function locked(change: () => Progress): Promise<Progress> {
    const locks = navigator.locks;
    return locks ? locks.request(key, change) : Promise.resolve(change());
  }

  return {
    read,
    subscribe(onChange: (progress: Progress) => void) {
      function sync(event: StorageEvent) {
        if (event.key !== key && event.key !== null) return;
        try {
          if (event.storageArea !== window.localStorage) return;
        } catch {
          return;
        }
        onChange(read());
      }
      window.addEventListener('storage', sync);
      return () => window.removeEventListener('storage', sync);
    },
    complete(song: number, canComplete: (completed: readonly number[]) => boolean) {
      return locked(() => {
        // Kirjoitusvirheen jälkeen pelataan tämän välilehden muistissa. Vanhaa levytilaa
        // ei yhdistetä siihen automaattisesti, koska toinen välilehti voi nollata pelin.
        const { completed, saved } = state.saved ? read() : state;
        if (completed.includes(song) || !canComplete(completed)) return state;
        const known = order.filter(id => id === song || completed.includes(id));
        state = { completed: [...known, ...completed.filter(id => !order.includes(id))], saved };
        if (saved) {
          try {
            window.localStorage.setItem(key, JSON.stringify({ version, completed: state.completed }));
          } catch {
            state = { ...state, saved: false };
          }
        }
        return state;
      });
    },
    reset() {
      return locked(() => {
        try {
          window.localStorage.removeItem(key);
          state = { completed: [], saved: true };
        } catch {
          state = { completed: [], saved: false };
        }
        return state;
      });
    },
  };
}
