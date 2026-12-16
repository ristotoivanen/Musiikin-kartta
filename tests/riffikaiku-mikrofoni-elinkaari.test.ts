// #225 V4-AUD-02: Riffikaiun mikrofonin sulkeminen sivulta poistuttaessa (pagehide) ja Back/Forward
// Cache -palautus. PracticeView kutsuu pagehide-tapahtumassa practice.dispose(); tämä testi kattaa sen
// polun ohjaintasolla sovitinrajapinnan kautta. Selaintaso: tests/e2e/riffikaiku-mikrofoni-elinkaari.spec.ts.
// Erillinen tiedosto, jotta muutos ei osu Codexin #238:n muokkaamaan tests/riffikaiku-practice.test.ts:ään.
import { describe, expect, it } from 'vitest';
import { MicController } from '../riffikaiku/mic';
import { RiffPractice } from '../riffikaiku/practice';
import { RiffStore } from '../riffikaiku/store';
import { fakeAudio, flush, memoryStorage } from './riffikaikuFakes';

function setup() {
  const audio = fakeAudio();
  const store = new RiffStore(memoryStorage());
  const mic = new MicController(audio, store, () => 0);
  const practice = new RiffPractice(audio, mic, store);
  const opensAndCloses = () => audio.calls.filter(c => c === 'open' || c === 'close');
  return { audio, mic, practice, opensAndCloses };
}

describe('Riffikaiku: mikrofoni ja sivulta poistuminen (V4-AUD-02)', () => {
  it('pagehide-polku (dispose) sulkee avoimen mikrofonin eksplisiittisesti', async () => {
    const t = setup();
    expect(await t.mic.start()).toBe(true);
    expect(t.mic.getState().status).toBe('on');
    t.practice.dispose();
    expect(t.opensAndCloses()).toEqual(['open', 'close']);
    expect(t.mic.getState().status).toBe('off');
  });

  it('pagehide kesken lupakyselyn sulkee odottavan avauksen, eikä myöhään myönnetty lupa avaa mikrofonia', async () => {
    const t = setup();
    t.audio.hold = () => {};
    const opening = t.mic.start();
    expect(t.mic.getState().status).toBe('permission');
    t.practice.dispose();
    expect(t.opensAndCloses()).toEqual(['open', 'close']);
    t.audio.hold?.();
    expect(await opening).toBe(false);
    await flush();
    expect(t.mic.getState().status).toBe('off');
  });

  it('Back/Forward Cache: palautetulla sivulla mikrofonin voi avata uudelleen, eikä vanhoja avauksia jää', async () => {
    const t = setup();
    expect(await t.mic.start()).toBe(true);
    t.practice.dispose();
    expect(await t.mic.start()).toBe(true);
    expect(t.mic.getState().status).toBe('on');
    expect(t.opensAndCloses()).toEqual(['open', 'close', 'open']);
    t.practice.dispose();
    expect(t.opensAndCloses()).toEqual(['open', 'close', 'open', 'close']);
  });
});
