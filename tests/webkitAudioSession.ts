/**
 * WebKitin äänisession malli testeihin (#225 V4, lähde: WebKit DOMAudioSession.cpp ja MediaDevices.cpp).
 * - `type` luetaan sivukohtaisesti: uusi sivu lukee 'auto'.
 * - Asetus muuttaa myös prosessikohtaisen ohituksen, joka säilyy sivulta toiselle.
 * - getUserMedia hylätään heti (InvalidStateError), jos ohitus ei ole sallittu kaappaukselle.
 * Malli ei ole oikea Safari: todellinen käytös on varmennettu simulaattorissa ja vaatii laitekokeen.
 */
export function webkitAudioSession(options: { inherited?: string; pageType?: string; captureAllowed?: string[] } = {}) {
  const allowed = options.captureAllowed ?? ['auto', 'play-and-record'];
  const model = { override: options.inherited ?? options.pageType ?? 'auto', pageType: options.pageType ?? 'auto', sets: [] as string[] };
  const audioSession = {
    get type() { return model.pageType; },
    set type(value: string) { model.pageType = value; model.override = value; model.sets.push(value); },
  };
  /** getUserMedian alussa tehtävä tarkistus. */
  const checkCapture = () => {
    if (!allowed.includes(model.override)) {
      throw new DOMException('AudioSession category is not compatible with audio capture.', 'InvalidStateError');
    }
  };
  return { model, audioSession, checkCapture };
}
