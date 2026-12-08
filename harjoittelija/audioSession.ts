/**
 * Mikrofonin ja iOS Safarin äänisession yhteensopivuus (#225 V4).
 *
 * Safari (WebKit) tallentaa `navigator.audioSession.type`-arvon sivukohtaisesti. Asetus muuttaa
 * kuitenkin samalla koko WebContent-prosessin yhteisen kategoriaohituksen
 * (`AudioSession::categoryOverride`). Uusi sivu lukee tyypiksi `auto`, vaikka edellisen sivun
 * `playback` on yhä voimassa. Ohitus säilyy myös sivun uudelleenlatauksessa ja nollautuu vasta
 * uudessa välilehdessä tai Safarin uudelleenkäynnistyksessä. `getUserMedia` hylätään heti ilman
 * lupakyselyä (`InvalidStateError`, "AudioSession category is not compatible with audio capture"),
 * jos ohitus on muu kuin `auto` tai `play-and-record`.
 *
 * Siksi tyyppi asetetaan ennen mikrofonia **ehdoitta**. Ehto `if (type !== 'auto')` ei tekisi
 * mitään, koska uusi sivu jo lukee `auto`. Asetus `auto` poistaa vanhentuneen ohituksen eikä
 * pakota kategoriaa. Kun kaappaus alkaa, WebKit valitsee itse PlayAndRecord-kategorian kuten
 * suoraan avatulla sivulla. Jos selain silti hylkää kaappauksen, kutsuja voi yrittää kerran
 * tyypillä `play-and-record`, joka on sallittu kaappaukselle kaikissa tunnetuissa versioissa.
 * Mikrofonin sulkeutuessa palautetaan sivun oma aiempi valinta: esimerkiksi samalla sivulla soinut
 * kappale (`playback`) jatkaa iPhonen äänettömässä tilassa kuten ennen.
 *
 * Palautuksen omistajuus: sivulla on yksi yhteinen omistaja. Päällekkäiset avaukset (esimerkiksi
 * laitteen vaihto lupakyselyn aikana) palauttavat tyypin vasta viimeisen vapautuksen jälkeen.
 * Jos jokin muu toiminto on mikrofonin aikana vaihtanut tyypin, sen valinta jää voimaan.
 *
 * Rajoitus (V4-AUD-03): upotetussa kehyksessä, jonka Permissions-Policy estää mikrofonin, WebKit ei
 * muuta tyyppiä eikä heitä virhettä. Silloin periytynyt ohitus jää voimaan ja kaappaus hylätään.
 * Sivuston nykyiset mikrofonisivut eivät ole upotettuja kehyksiä.
 */
type AudioSessionLike = { type: string };

/** WebKitin viesti äänisession ristiriidasta: "AudioSession category is not compatible with audio capture." */
const SESSION_CONFLICT_MESSAGE = /audio\s*session|category/i;
/** getUserMedian saman nimen muut syyt, esim. WebKitin "Document is not fully active". */
const OTHER_INVALID_STATE_MESSAGE = /fully active|not active|inactive|focus|detached/i;

/**
 * Onko virhe WebKitin äänisession ristiriita (V4-AUD-01)? Sama nimi `InvalidStateError` tulee myös
 * muista syistä, joten tunnistus vaatii lisäksi Audio Session API:n (muissa selaimissa ristiriitaa ei
 * synny) ja ettei viesti kerro muusta tunnetusta syystä. Tunnettu viesti tunnistetaan suoraan. Tuntematon
 * viesti hyväksytään vain Audio Session API:a tukevassa selaimessa, koska Safari-versiot voivat muotoilla
 * tekstin toisin. Väärä tulkinta maksaa korkeintaan yhden ylimääräisen yrityksen ennen lupakyselyä.
 */
export function isAudioSessionCaptureError(error: unknown, nav: unknown = globalThis.navigator): boolean {
  const e = error as { name?: unknown; message?: unknown } | null;
  if (e?.name !== 'InvalidStateError' || !audioSessionOf(nav)) return false;
  const message = typeof e.message === 'string' ? e.message : '';
  if (SESSION_CONFLICT_MESSAGE.test(message)) return true;
  return !OTHER_INVALID_STATE_MESSAGE.test(message);
}

function audioSessionOf(nav: unknown): AudioSessionLike | undefined {
  return (nav as { audioSession?: AudioSessionLike } | undefined)?.audioSession;
}

/** Asettaa tyypin ehdoitta. Tuntematon arvo tai upotetun kehyksen rajoitus ei saa estää mikrofonia. */
function setType(session: AudioSessionLike, type: string): boolean {
  try { session.type = type; return true; } catch { return false; }
}
function readType(session: AudioSessionLike): string {
  try { return session.type; } catch { return ''; }
}

export type CaptureSessionClaim = {
  /** Toinen yritys tyypillä play-and-record. false: rajapintaa ei ole tai mikrofoni on jo vapautettu. */
  retryWithPlayAndRecord(): boolean;
  /** Vapauttaa tämän avauksen. Turvallinen kutsua useammin kuin kerran. */
  release(): void;
  /** Avaus on vapautettu tai sivulta on poistuttu: myöhässä saapuva äänivirta on suljettava heti. */
  readonly released: boolean;
};

type PageEvents = Pick<EventTarget, 'addEventListener' | 'removeEventListener'>;
type Owner = {
  session: AudioSessionLike; page?: PageEvents;
  /** Sivun oma tyyppi ennen ensimmäistä avausta. */
  previous: string;
  /** Viimeksi tästä asetettu tyyppi: jos tyyppi on vapautettaessa muu, joku muu on ottanut session. */
  expected: string;
  holders: number; ended: boolean; leave: () => void;
};
let owner: Owner | null = null;

function finish(o: Owner) {
  if (o.ended) return;
  o.ended = true;
  if (owner === o) owner = null;
  o.page?.removeEventListener?.('pagehide', o.leave);
  if (readType(o.session) !== o.expected) return;
  // play-and-record ei saa jäädä seuraavien sivujen toistolle; muuten sivun oma valinta takaisin.
  setType(o.session, !o.previous || o.previous === 'play-and-record' ? 'auto' : o.previous);
}

/**
 * Valmistelee äänisession mikrofonille. Kutsu juuri ennen getUserMediaa ja vapauta mikrofonin mukana.
 * Sivulta poistuminen (pagehide) vapauttaa kaikki avaukset: lupakyselyä odottava tai sulkematta jäänyt
 * mikrofoni ei saa jättää play-and-record-ohitusta seuraavien sivujen äänentoistolle.
 */
export function claimCaptureSession(nav: unknown = globalThis.navigator,
  page: PageEvents | undefined = globalThis as unknown as PageEvents): CaptureSessionClaim {
  const session = audioSessionOf(nav);
  if (!session) {
    let done = false;
    return { retryWithPlayAndRecord: () => false, release: () => { done = true; }, get released() { return done; } };
  }
  let current = owner;
  if (!current || current.ended || current.session !== session) {
    // Tämän sivun oma valinta. Toiselta sivulta periytynyt ohitus ei näy tässä (luetaan 'auto').
    const fresh: Owner = { session, page, previous: readType(session), expected: '', holders: 0, ended: false, leave: () => finish(fresh) };
    page?.addEventListener?.('pagehide', fresh.leave);
    current = owner = fresh;
  }
  const o = current;
  o.holders++;
  if (setType(session, 'auto')) o.expected = 'auto';
  let released = false;
  return {
    retryWithPlayAndRecord: () => {
      if (released || o.ended || !setType(session, 'play-and-record')) return false;
      o.expected = 'play-and-record';
      return true;
    },
    release: () => {
      if (released) return;
      released = true;
      if (!o.ended && --o.holders <= 0) finish(o);
    },
    get released() { return released || o.ended; },
  };
}
