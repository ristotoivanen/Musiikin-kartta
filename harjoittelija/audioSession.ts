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
 */
type AudioSessionLike = { type: string };

/** WebKitin virhe, kun äänisession tyyppi estää kaappauksen. Sama nimi voi tulla myös muusta syystä. */
export function isAudioSessionCaptureError(error: unknown): boolean {
  return (error as { name?: unknown } | null)?.name === 'InvalidStateError';
}

function audioSessionOf(nav: unknown): AudioSessionLike | undefined {
  return (nav as { audioSession?: AudioSessionLike } | undefined)?.audioSession;
}

/** Asettaa tyypin ehdoitta. Tuntematon arvo tai upotetun kehyksen rajoitus ei saa estää mikrofonia. */
function setType(session: AudioSessionLike, type: string): boolean {
  try { session.type = type; return true; } catch { return false; }
}

export type CaptureSessionClaim = {
  /** Toinen yritys tyypillä play-and-record. false: rajapintaa ei ole tai mikrofoni on jo vapautettu. */
  retryWithPlayAndRecord(): boolean;
  /** Palauttaa sivun aiemman tyypin. Turvallinen kutsua useammin kuin kerran. */
  release(): void;
};

type PageEvents = Pick<EventTarget, 'addEventListener' | 'removeEventListener'>;

/**
 * Valmistelee äänisession mikrofonille. Kutsu juuri ennen getUserMediaa ja vapauta mikrofonin mukana.
 * Sivulta poistuminen (pagehide) vapauttaa myös: lupakyselyä odottava tai sulkematta jäänyt mikrofoni
 * ei saa jättää play-and-record-ohitusta seuraavien sivujen äänentoistolle.
 */
export function claimCaptureSession(nav: unknown = globalThis.navigator,
  page: PageEvents | undefined = globalThis as unknown as PageEvents): CaptureSessionClaim {
  const session = audioSessionOf(nav);
  if (!session) return { retryWithPlayAndRecord: () => false, release: () => {} };
  // Tämän sivun oma valinta. Toiselta sivulta periytynyt ohitus ei näy tässä (luetaan 'auto').
  const previous = session.type;
  setType(session, 'auto');
  let released = false;
  const release = () => {
    if (released) return;
    released = true;
    page?.removeEventListener?.('pagehide', release);
    // play-and-record ei saa jäädä seuraavien sivujen toistolle; muuten sivun oma valinta takaisin.
    setType(session, !previous || previous === 'play-and-record' ? 'auto' : previous);
  };
  page?.addEventListener?.('pagehide', release);
  return {
    retryWithPlayAndRecord: () => !released && setType(session, 'play-and-record'),
    release,
  };
}
