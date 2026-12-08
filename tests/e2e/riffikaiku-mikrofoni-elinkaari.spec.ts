import { test, expect, type Page } from '@playwright/test';

/**
 * #225 V4-AUD-02: Riffikaiun mikrofoni sivulta poistuttaessa (pagehide) ja Back/Forward Cache
 * -palautuksessa (pageshow, persisted). Tapahtumat lähetetään sivulle itse. Ne eivät jäädytä sivua
 * kuten oikea välimuisti, joten oikea BFCache todennetaan iOS-simulaattorin Safarissa (#237).
 * Selaimen getUserMedia ja AudioContext korvataan. Ei oikean kitaran, mikrofonin eikä puhelimen koe.
 * Erillinen tiedosto, jotta muutos ei osu Codexin #238/#241:n muokkaamaan riffikaiku.spec.ts:ään.
 */
type MicTest = { opens: number; stops: number; live: number; hold: boolean; pending: (() => void)[] };

async function mockMic(page: Page) {
  await page.addInitScript(() => {
    const s: MicTest = { opens: 0, stops: 0, live: 0, hold: false, pending: [] };
    Object.assign(window, { micTest: s });
    const track = () => {
      s.live++;
      const t = { label: 'Testimikrofoni', readyState: 'live',
        stop() { if (t.readyState === 'live') { s.stops++; s.live--; t.readyState = 'ended'; } },
        getSettings: () => ({ deviceId: 'builtin', channelCount: 1 }), addEventListener() {} };
      return t;
    };
    // WebKit voi luoda navigator.mediaDevices-olion uudelleen sivun elinkaaren aikana.
    Object.defineProperty(MediaDevices.prototype, 'getUserMedia', { configurable: true, value: () => {
      s.opens++;
      const stream = () => { const t = track(); return { getTracks: () => [t], getAudioTracks: () => [t] }; };
      if (!s.hold) return Promise.resolve(stream());
      return new Promise(resolve => s.pending.push(() => resolve(stream())));
    } });
    Object.defineProperty(MediaDevices.prototype, 'enumerateDevices', { configurable: true,
      value: async () => [{ kind: 'audioinput', deviceId: 'builtin', label: 'Testimikrofoni' }] });
    const node = () => ({ connect() {}, disconnect() {} });
    const param = () => ({ value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} });
    Object.defineProperty(window, 'AudioContext', { configurable: true, value: class {
      sampleRate = 48000; destination = {}; state = 'running'; currentTime = 0;
      resume() { return Promise.resolve(); } close() { this.state = 'closed'; return Promise.resolve(); } addEventListener() {}
      createMediaStreamSource() { return node(); } createChannelSplitter() { return node(); }
      createGain() { return { gain: param(), connect() {}, disconnect() {} }; } createPeriodicWave() { return {}; }
      createOscillator() { return { ...node(), frequency: param(), type: '', setPeriodicWave() {}, start() {}, stop() {} }; }
      createAnalyser() { return { fftSize: 8192, smoothingTimeConstant: 0, disconnect() {}, getFloatTimeDomainData(b: Float32Array) { b.fill(0); } }; }
    } });
  });
}
const state = (page: Page) => page.evaluate(() => { const s = (window as unknown as { micTest: MicTest }).micTest; return { opens: s.opens, stops: s.stops, live: s.live }; });
const transition = (page: Page, type: 'pagehide' | 'pageshow') =>
  page.evaluate(t => window.dispatchEvent(new PageTransitionEvent(t, { persisted: true })), type);

test.describe('Riffikaiku: mikrofoni ja sivulta poistuminen (V4-AUD-02)', () => {
  test('pagehide sulkee avoimen mikrofonin; palautuksen jälkeen mikrofonin voi avata uudelleen', async ({ page }) => {
    await mockMic(page);
    await page.goto('/riffikaiku.html?tila=harjoitus');
    await page.getByRole('button', { name: 'Ota mikrofoni käyttöön' }).click();
    await expect(page.getByTestId('mic-device')).toContainText('Käytössä: Testimikrofoni');
    expect(await state(page)).toEqual({ opens: 1, stops: 0, live: 1 });

    await transition(page, 'pagehide');
    expect(await state(page)).toEqual({ opens: 1, stops: 1, live: 0 });
    await transition(page, 'pageshow');
    await expect(page.getByTestId('mic-device')).toContainText('Mikrofoni ei ole auki.');

    await page.getByRole('button', { name: /^(Avaa mikrofoni|Ota mikrofoni uudelleen käyttöön)$/ }).first().click();
    await expect(page.getByTestId('mic-device')).toContainText('Käytössä: Testimikrofoni');
    expect(await state(page)).toEqual({ opens: 2, stops: 1, live: 1 });
  });

  test('pagehide kesken lupakyselyn: myöhään myönnetty lupa ei jätä mikrofonia auki', async ({ page }) => {
    await mockMic(page);
    await page.goto('/riffikaiku.html?tila=harjoitus');
    await page.evaluate(() => { (window as unknown as { micTest: MicTest }).micTest.hold = true; });
    await page.getByRole('button', { name: 'Ota mikrofoni käyttöön' }).click();
    await expect.poll(async () => (await state(page)).opens).toBe(1);

    await transition(page, 'pagehide');
    await page.evaluate(() => { const s = (window as unknown as { micTest: MicTest }).micTest; s.hold = false; s.pending.splice(0).forEach(grant => grant()); });
    await expect.poll(() => state(page)).toEqual({ opens: 1, stops: 1, live: 0 });
    await transition(page, 'pageshow');
    await expect(page.getByTestId('mic-device')).not.toContainText('Käytössä');
  });
});
