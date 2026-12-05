import { describe, expect, it } from 'vitest';
import { claimCaptureSession, isAudioSessionCaptureError } from '../harjoittelija/audioSession';
import { webkitAudioSession } from './webkitAudioSession';

describe('iOS Safarin äänisessio ennen mikrofonia (#225 V4)', () => {
  it('malli toistaa vian: uusi sivu lukee auto, joten ehdollinen palautus ei poista periytynyttä ohitusta', () => {
    const { model, audioSession, checkCapture } = webkitAudioSession({ inherited: 'playback' });
    expect(audioSession.type).toBe('auto');
    if (audioSession.type !== 'auto') audioSession.type = 'auto';
    expect(model.sets).toEqual([]);
    expect(checkCapture).toThrow(expect.objectContaining({ name: 'InvalidStateError' }));
  });

  it('asettaa auto ehdoitta, jolloin periytynyt playback ei enää estä kaappausta', () => {
    const { model, audioSession, checkCapture } = webkitAudioSession({ inherited: 'playback' });
    const claim = claimCaptureSession({ audioSession });
    expect(model.sets).toEqual(['auto']);
    expect(checkCapture).not.toThrow();
    claim.release();
    expect(model).toMatchObject({ override: 'auto', pageType: 'auto' });
  });

  it('palauttaa sivun oman tyypin: samalla sivulla soinut kappale jatkaa playback-tyypillä', () => {
    const { model, audioSession } = webkitAudioSession({ pageType: 'playback' });
    const claim = claimCaptureSession({ audioSession });
    expect(model.override).toBe('auto');
    claim.release();
    claim.release();
    expect(model.sets).toEqual(['auto', 'playback']);
  });

  it('toinen yritys play-and-record ei jää voimaan mikrofonin jälkeen', () => {
    const { model, audioSession, checkCapture } = webkitAudioSession({ inherited: 'playback', captureAllowed: ['play-and-record'] });
    const claim = claimCaptureSession({ audioSession });
    expect(checkCapture).toThrow();
    expect(claim.retryWithPlayAndRecord()).toBe(true);
    expect(checkCapture).not.toThrow();
    claim.release();
    expect(model.override).toBe('auto');
    expect(claim.retryWithPlayAndRecord()).toBe(false);
  });

  it('sivulta poistuminen kesken lupakyselyn vapauttaa play-and-record-varatilan', () => {
    const { model, audioSession } = webkitAudioSession({ inherited: 'playback', captureAllowed: ['play-and-record'] });
    const page = new EventTarget();
    const claim = claimCaptureSession({ audioSession }, page);
    claim.retryWithPlayAndRecord();
    expect(model.override).toBe('play-and-record');
    page.dispatchEvent(new Event('pagehide'));
    expect(model).toMatchObject({ override: 'auto', sets: ['auto', 'play-and-record', 'auto'] });
    claim.release();
    page.dispatchEvent(new Event('pagehide'));
    expect(model.sets).toHaveLength(3);
  });

  it('tavallinen vapautus poistaa sivulta poistumisen kuuntelijan', () => {
    const { model, audioSession } = webkitAudioSession({ pageType: 'playback' });
    const page = new EventTarget();
    claimCaptureSession({ audioSession }, page).release();
    page.dispatchEvent(new Event('pagehide'));
    expect(model.sets).toEqual(['auto', 'playback']);
  });

  it('päällekkäiset avaukset: sivun oma tyyppi palautetaan vasta viimeisen vapautuksen jälkeen', () => {
    const { model, audioSession } = webkitAudioSession({ pageType: 'playback' });
    const first = claimCaptureSession({ audioSession });
    const second = claimCaptureSession({ audioSession });
    first.release();
    expect(model.override).toBe('auto');
    expect(second.retryWithPlayAndRecord()).toBe(true);
    second.release();
    expect(model).toMatchObject({ override: 'playback', sets: ['auto', 'auto', 'play-and-record', 'playback'] });
    // Uusi avaus vapautuksen jälkeen lukee sivun tyypin uudelleen.
    claimCaptureSession({ audioSession }).release();
    expect(model.sets.slice(-2)).toEqual(['auto', 'playback']);
  });

  it('omistajuus: jos toinen toiminto vaihtoi tyypin mikrofonin aikana, sen valintaa ei kumota', () => {
    const { model, audioSession } = webkitAudioSession({ pageType: 'auto' });
    const claim = claimCaptureSession({ audioSession });
    audioSession.type = 'playback';
    claim.release();
    expect(model).toMatchObject({ override: 'playback', sets: ['auto', 'playback'] });
  });

  it('sivulta poistuminen merkitsee kaikki avaukset vapautetuiksi', () => {
    const { audioSession } = webkitAudioSession({ inherited: 'playback' });
    const page = new EventTarget();
    const first = claimCaptureSession({ audioSession }, page), second = claimCaptureSession({ audioSession }, page);
    expect(first.released || second.released).toBe(false);
    page.dispatchEvent(new Event('pagehide'));
    expect(first.released && second.released).toBe(true);
    expect(second.retryWithPlayAndRecord()).toBe(false);
  });

  it('ilman rajapintaa tai asetuksen poikkeuksella mikrofonia ei estetä', () => {
    const none = claimCaptureSession({});
    expect(none.retryWithPlayAndRecord()).toBe(false);
    expect(() => none.release()).not.toThrow();
    const throwing = { get type() { return 'auto'; }, set type(_value: string) { throw new TypeError('ei tuettu'); } };
    const claim = claimCaptureSession({ audioSession: throwing });
    expect(claim.retryWithPlayAndRecord()).toBe(false);
    expect(() => claim.release()).not.toThrow();
  });

  // V4-AUD-01: sama nimi InvalidStateError tulee getUserMediasta myös muista syistä. Viestit WebKitin
  // MediaDevices.cpp:stä (r. 164 ja 172) ja simulaattorin Safari 27.2:sta.
  const safari = { audioSession: { type: 'auto' } };
  it.each([
    ['AudioSession category is not compatible with audio capture.', true, true],
    ['Document is not fully active', true, false],
    ['Document is not fully active or does not have focus', true, false],
    // Toinen Safari-versio voi muotoilla viestin toisin: Audio Session API:a tukevassa selaimessa tunnistetaan.
    ['The audio session could not be configured for capture.', true, true],
    ['', true, true],
    // Ilman Audio Session API:a (Chrome, Firefox, vanha Safari) ristiriitaa ei voi syntyä.
    ['AudioSession category is not compatible with audio capture.', false, false],
  ])('InvalidStateError "%s", Audio Session API %s → äänisession ristiriita %s', (message, api, expected) => {
    expect(isAudioSessionCaptureError(new DOMException(message, 'InvalidStateError'), api ? safari : {})).toBe(expected);
  });

  it('V4-AUD-02: 200 avausta ja sulkemista ei jätä pagehide-kuuntelijoita eikä muuta sivun tyyppiä', () => {
    const { model, audioSession } = webkitAudioSession({ pageType: 'playback' });
    const page = new EventTarget();
    let listeners = 0;
    const counted = {
      addEventListener: (type: string, fn: EventListenerOrEventListenerObject) => { listeners++; page.addEventListener(type, fn); },
      removeEventListener: (type: string, fn: EventListenerOrEventListenerObject) => { listeners--; page.removeEventListener(type, fn); },
    };
    for (let i = 0; i < 200; i++) {
      const claim = claimCaptureSession({ audioSession }, counted);
      if (i % 3 === 0) claim.retryWithPlayAndRecord();
      if (i % 5 === 0) page.dispatchEvent(new Event('pagehide')); else claim.release();
      claim.release();
    }
    expect(listeners).toBe(0);
    expect(model).toMatchObject({ override: 'playback', pageType: 'playback' });
  });

  it('muut virhenimet eivät ole äänisession ristiriitoja', () => {
    expect(isAudioSessionCaptureError(new DOMException('AudioSession category', 'NotAllowedError'), safari)).toBe(false);
    expect(isAudioSessionCaptureError(null, safari)).toBe(false);
  });
});
