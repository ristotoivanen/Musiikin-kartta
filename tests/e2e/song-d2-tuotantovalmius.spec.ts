import { test, expect, type Page } from '@playwright/test';

/**
 * Issue #225, työpaketti A: D2-soittimen tuotantovalmius. Jokainen toistokoe epäonnistui betassa 2668ebe4.
 * Verkkoa ohjataan sivulla (fetch + ReadableStream), joten kokeet eivät tarvitse Chromiumin CDP:tä ja ajetaan myös WebKitissä.
 * Sivun piilotus, kellon pysähdys ja äänisessio ovat simulointeja: fyysinen laite testataan erikseen (docs/qa/225-a-aanentoisto).
 */
const SONG = '/kitaraharjoittelija.html?kappale=yksi-sointu-kaksi-askelta-normaali';

type Hook = { context: AudioContext; player: { position(): number; playing: boolean; state: string; waiting: boolean; looping: boolean;
  events: { kind: string }[] } };
const hook = (page: Page) => page.evaluate(() => {
  const h = (window as unknown as { __kappaleD1?: Hook }).__kappaleD1;
  return h ? { position: h.player.position(), playing: h.player.playing, state: h.player.state, waiting: h.player.waiting,
    soitot: h.player.events.filter(e => e.kind === 'soitto').length } : null;
});
const position = async (page: Page) => (await hook(page))?.position ?? -1;

type Net = { limit: number; pyynnot: number; katkaise(): void };
/** MP3-virta enintään `limit` tavua raitaa kohden (Infinity = koko tiedosto); katkaise() päättää keskeneräiset virrat virheeseen. */
async function controlledNetwork(page: Page, limit: number) {
  await page.addInitScript(initial => {
    const original = window.fetch.bind(window);
    const open = new Set<ReadableStreamDefaultController<Uint8Array>>();
    const net: Net = { limit: initial < 0 ? Infinity : initial, pyynnot: 0,
      katkaise() { for (const controller of open) controller.error(new Error('yhteys katkesi')); open.clear(); } };
    (window as unknown as { __verkko: Net }).__verkko = net;
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input instanceof Request ? input.url : input);
      if (!/-(saestys|kitara|laulu)\.mp3/.test(url)) return original(input, init);
      net.pyynnot++;
      const bytes = new Uint8Array(await (await original(url)).arrayBuffer());
      let sent = 0;
      const body = new ReadableStream<Uint8Array>({
        start(controller) {
          open.add(controller);
          init?.signal?.addEventListener('abort', () => {
            if (!open.delete(controller)) return;
            controller.error(new DOMException('keskeytetty', 'AbortError'));
          });
          const push = () => {
            if (!open.has(controller)) return;
            const end = Math.min(bytes.length, net.limit, sent + 262144);
            if (end > sent) { controller.enqueue(bytes.slice(sent, end)); sent = end; }
            if (sent === bytes.length) { open.delete(controller); controller.close(); return; }
            setTimeout(push, 20);
          };
          push();
        },
      });
      return new Response(body, { headers: { 'Content-Length': String(bytes.length), 'Content-Type': 'audio/mpeg' } });
    };
  }, Number.isFinite(limit) ? limit : -1);
}
const setLimit = (page: Page, limit: number) => page.evaluate(value => {
  (window as unknown as { __verkko: Net }).__verkko.limit = value < 0 ? Infinity : value;
}, Number.isFinite(limit) ? limit : -1);
const breakStreams = (page: Page) => page.evaluate(() => (window as unknown as { __verkko: Net }).__verkko.katkaise());

async function hideable(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { __piilossa?: boolean };
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => w.__piilossa === true });
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (w.__piilossa ? 'hidden' : 'visible') });
  });
}
const setHidden = (page: Page, hidden: boolean) => page.evaluate(value => {
  (window as unknown as { __piilossa: boolean }).__piilossa = value;
  document.dispatchEvent(new Event('visibilitychange'));
}, hidden);

type Clock = { seis: boolean; suspendViive: number };
/** Kontekstin kello voidaan pysäyttää tilassa running (PR #92, D6). suspendViive >= 0: suspend() vapauttaa kellon viiveellä. */
async function freezableClock(page: Page) {
  await page.addInitScript(() => {
    const clock: Clock = { seis: false, suspendViive: -1 };
    (window as unknown as { __kello: Clock }).__kello = clock;
    const time = Object.getOwnPropertyDescriptor(BaseAudioContext.prototype, 'currentTime')!;
    const frozen = new WeakMap<object, number>();
    Object.defineProperty(BaseAudioContext.prototype, 'currentTime', {
      configurable: true,
      get() {
        if (!clock.seis) { frozen.delete(this); return time.get!.call(this); }
        if (!frozen.has(this)) frozen.set(this, time.get!.call(this));
        return frozen.get(this);
      },
    });
    const suspend = AudioContext.prototype.suspend;
    AudioContext.prototype.suspend = function (this: AudioContext) {
      if (clock.suspendViive < 0) return suspend.call(this);
      return new Promise<void>(resolve => setTimeout(() => { clock.seis = false; resolve(suspend.call(this)); }, clock.suspendViive));
    };
  });
}

/** Siirtyy sointukartan osaan (toimii myös ennen latausta, jolloin kelaussäädin ei ole käytössä). */
async function jumpToSection(page: Page, index: number) {
  const panel = page.locator('.song-chord-panel');
  if (!await panel.isVisible()) await page.locator('details.song-chart-collapse > summary').click();
  await panel.getByRole('combobox', { name: 'Harjoiteltava osa' }).selectOption({ index });
}
const shownTime = async (page: Page) => ((await page.locator('.song-time').textContent()) ?? '').split(' / ')[0];

test.describe('Virtalataus ja kelaus', () => {
  test('kelaus lataamattomasta kohdasta takaisin ladattuun soi heti, vaikka lataus ei etene', async ({ page }) => {
    test.setTimeout(60000);
    // Puolet jokaisesta raidasta (noin 104 s) saapuu heti, minkä jälkeen yhteys ei etene.
    await controlledNetwork(page, 2_500_000);
    await page.goto(SONG);
    const play = page.locator('.song-play');
    await play.click();
    await expect(play).toHaveText(/Tauko/, { timeout: 30000 });
    await page.locator('input[aria-label="Siirry kappaleessa"]').fill('200');
    await expect(page.getByRole('status').filter({ hasText: 'Ladataan valittua kohtaa…' })).toBeVisible({ timeout: 5000 });
    const before = (await hook(page))!.soitot;
    await page.locator('input[aria-label="Siirry kappaleessa"]').fill('10');
    await expect(page.getByText('Ladataan valittua kohtaa…')).toBeHidden({ timeout: 5000 });
    await expect.poll(() => position(page), { timeout: 5000 }).toBeGreaterThan(10.3);
    expect((await hook(page))!.soitot).toBe(before + 1);
    expect(await position(page)).toBeLessThan(16);
  });

  test('yhteyden katkeaminen kesken soiton: virhe näkyy, kohta säilyy ja uusi Soita jatkaa siitä', async ({ page }) => {
    test.setTimeout(60000);
    await controlledNetwork(page, 2_500_000);
    await page.goto(SONG);
    const play = page.locator('.song-play');
    await play.click();
    await expect(play).toHaveText(/Tauko/, { timeout: 30000 });
    await page.locator('input[aria-label="Siirry kappaleessa"]').fill('70');
    await expect.poll(() => position(page), { timeout: 10000 }).toBeGreaterThan(70.5);
    await breakStreams(page);
    // Ladattu ääni soi, kunnes puuttuvia tavuja tarvitaan.
    await page.locator('input[aria-label="Siirry kappaleessa"]').fill('150');
    await expect(page.getByRole('alert')).toHaveText(/Toisto keskeytyi.*Paina Soita uudelleen/, { timeout: 10000 });
    await expect(play).toHaveText(/Soita kappale/);
    expect(await shownTime(page)).toBe('2:30');
    await setLimit(page, Infinity);
    await play.click();
    await expect(play).toHaveText(/Tauko/, { timeout: 30000 });
    await expect(page.getByRole('alert')).toHaveCount(0);
    await expect.poll(() => position(page), { timeout: 10000 }).toBeGreaterThan(150.2);
    expect(await position(page)).toBeLessThan(156);
  });

  test('uusin kelaus voittaa latauksen aikana tehdyn kelauksen, kun soitto aloitetaan vasta myöhemmin', async ({ page }) => {
    test.setTimeout(60000);
    await hideable(page);
    await controlledNetwork(page, 0);
    await page.goto(SONG);
    const play = page.locator('.song-play');
    await play.click();
    await expect(play).toHaveText(/Peruuta lataus/);
    await jumpToSection(page, 2);
    // Taustakäynti latauksen aikana: soitto ei ala itsestään, ja käyttäjä ehtii kelata valmista soitinta.
    await setHidden(page, true);
    await setHidden(page, false);
    await setLimit(page, Infinity);
    await expect(page.getByText('Soitin oli taustalla latauksen aikana. Paina Soita aloittaaksesi.')).toBeVisible({ timeout: 30000 });
    await page.locator('input[aria-label="Siirry kappaleessa"]').fill('150');
    await play.click();
    await expect(play).toHaveText(/Tauko/, { timeout: 30000 });
    expect(await position(page)).toBeGreaterThanOrEqual(149.9);
    expect(await position(page)).toBeLessThan(156);
  });

  test('versionvaihto poistaa edellisen version taustakäyntiohjeen', async ({ page }) => {
    await hideable(page);
    await controlledNetwork(page, 0);
    await page.goto(SONG);
    await page.locator('.song-play').click();
    await expect(page.locator('.song-play')).toHaveText(/Peruuta lataus/);
    await setHidden(page, true);
    await setHidden(page, false);
    await setLimit(page, Infinity);
    const note = page.getByText('Soitin oli taustalla latauksen aikana. Paina Soita aloittaaksesi.');
    await expect(note).toBeVisible({ timeout: 30000 });
    await page.locator('#song-version-select').selectOption('acoustic');
    await expect(note).toBeHidden();
  });
});

test.describe('Äänikontekstin palautuminen', () => {
  test('Peruuta lataus peruu latauksen myös taustakäynnin jälkeen eikä aloita sitä alusta', async ({ page }) => {
    await hideable(page);
    await controlledNetwork(page, 0);
    await page.goto(SONG);
    const play = page.locator('.song-play');
    await play.click();
    await expect(play).toHaveText(/Peruuta lataus/);
    await setHidden(page, true);
    await setHidden(page, false);
    await play.click();
    await expect(play).toHaveText(/Soita kappale/);
    const requests = () => page.evaluate(() => (window as unknown as { __verkko: Net }).__verkko.pyynnot);
    expect(await requests()).toBe(3);
    await setLimit(page, Infinity);
    await page.waitForTimeout(1000);
    expect(await requests()).toBe(3);
    expect((await hook(page))!.playing).toBe(false);
    // Seuraava Soita lataa uudelleen ja soi.
    await play.click();
    await expect(play).toHaveText(/Tauko/, { timeout: 30000 });
  });

  test('sivun piiloutuminen äänen palautuksen aikana ei käynnistä toistoa taustalla', async ({ page }) => {
    test.setTimeout(60000);
    await hideable(page);
    await freezableClock(page);
    await page.goto(SONG);
    const play = page.locator('.song-play');
    await play.click();
    await expect(play).toHaveText(/Tauko/, { timeout: 30000 });
    await expect.poll(() => position(page), { timeout: 15000 }).toBeGreaterThan(1);
    await page.evaluate(() => Object.assign((window as unknown as { __kello: Clock }).__kello, { seis: true, suspendViive: 1000 }));
    await expect(page.getByRole('alert')).toHaveText(/Ääni pysähtyi/, { timeout: 5000 });
    const { position: saved, soitot } = (await hook(page))!;
    await play.click();
    await expect(page.getByRole('status').filter({ hasText: 'Palautetaan ääntä…' })).toBeVisible();
    await setHidden(page, true);
    await expect(page.getByText('Palautetaan ääntä…')).toBeHidden({ timeout: 10000 });
    await page.waitForTimeout(500);
    const hidden = (await hook(page))!;
    expect(hidden.playing).toBe(false);
    expect(hidden.soitot).toBe(soitot);
    await setHidden(page, false);
    await expect(page.getByText('Soitin oli taustalla. Paina Soita jatkaaksesi samasta kohdasta.')).toBeVisible();
    await page.evaluate(() => Object.assign((window as unknown as { __kello: Clock }).__kello, { seis: false, suspendViive: -1 }));
    await play.click();
    await expect(play).toHaveText(/Tauko/, { timeout: 30000 });
    expect(await position(page)).toBeGreaterThanOrEqual(saved - 0.05);
    expect(await position(page)).toBeLessThan(saved + 2);
  });

  test('epäonnistunut palautus ensimmäisen soiton alla säilyttää latauksen aikana valitun kohdan', async ({ page }) => {
    test.setTimeout(60000);
    await freezableClock(page);
    await controlledNetwork(page, 0);
    await page.goto(SONG);
    const play = page.locator('.song-play');
    await play.click();
    await expect(play).toHaveText(/Peruuta lataus/);
    await page.evaluate(() => { (window as unknown as { __kello: Clock }).__kello.seis = true; });
    await jumpToSection(page, 2);
    const chosen = await shownTime(page);
    expect(chosen).not.toBe('0:00');
    await page.waitForTimeout(1000);
    await setLimit(page, Infinity);
    await expect(page.getByRole('alert')).toHaveText(/Ääntä ei saatu palautettua/, { timeout: 30000 });
    expect(await shownTime(page)).toBe(chosen);
    await page.evaluate(() => { (window as unknown as { __kello: Clock }).__kello.seis = false; });
    await play.click();
    await expect(play).toHaveText(/Tauko/, { timeout: 30000 });
    const [minutes, seconds] = chosen.split(':').map(Number);
    expect(await position(page)).toBeGreaterThanOrEqual(minutes * 60 + seconds - 0.1);
    expect(await position(page)).toBeLessThan(minutes * 60 + seconds + 5);
  });

  test('suljetun vanhan kontekstin myöhäinen keskeytys ei pysäytä eikä uusi nykyistä kontekstia', async ({ page }) => {
    test.setTimeout(60000);
    await hideable(page);
    await page.addInitScript(() => {
      const all: AudioContext[] = [];
      (window as unknown as { __kontekstit: AudioContext[] }).__kontekstit = all;
      const Original = window.AudioContext;
      window.AudioContext = class extends Original {
        constructor(options?: AudioContextOptions) { super(options); all.push(this); }
      };
    });
    await page.goto(SONG);
    const play = page.locator('.song-play');
    await play.click();
    await expect(play).toHaveText(/Tauko/, { timeout: 30000 });
    await setHidden(page, true);
    await setHidden(page, false);
    await play.click();
    await expect(play).toHaveText(/Tauko/, { timeout: 30000 });
    // iOS voi ilmoittaa keskeytyksestä vasta, kun vanha konteksti on jo suljettu ja uusi soi.
    await page.evaluate(() => {
      const old = (window as unknown as { __kontekstit: AudioContext[] }).__kontekstit[0];
      Object.defineProperty(old, 'state', { configurable: true, get: () => 'interrupted' });
      old.dispatchEvent(new Event('statechange'));
    });
    await expect(play).toHaveText(/Tauko/);
    await play.click();
    await play.click();
    await expect(play).toHaveText(/Tauko/);
    expect(await page.evaluate(() => (window as unknown as { __kontekstit: AudioContext[] }).__kontekstit.length)).toBe(2);
  });

  test('ratkeamaton resume() näyttää ohjeen eikä jätä Soita-painallusta ilman palautetta', async ({ page }) => {
    await page.addInitScript(() => {
      AudioContext.prototype.resume = () => new Promise(() => {});
      Object.defineProperty(BaseAudioContext.prototype, 'state', { configurable: true, get: () => 'suspended' });
    });
    await page.goto(SONG);
    await page.locator('.song-play').click();
    await expect(page.getByRole('alert')).toHaveText(/Ääni ei käynnistynyt .*Paina Soita uudelleen/, { timeout: 20000 });
    await expect(page.locator('.song-play')).toHaveText(/Soita kappale/);
  });
});

test.describe('Julkinen käyttö: diagnostiikka, testikoukut ja palautusvaihtoehdot', () => {
  test('diagnostiikka- ja mittausparametrit eivät vaikuta tavalliseen käyttäjään', async ({ page }) => {
    test.setTimeout(60000);
    await page.addInitScript(() => {
      Object.defineProperty(Navigator.prototype, 'webdriver', { configurable: true, get: () => false });
      const rates: (number | undefined)[] = [];
      (window as unknown as { __taajuudet: typeof rates }).__taajuudet = rates;
      const Original = window.AudioContext;
      window.AudioContext = class extends Original {
        constructor(options?: AudioContextOptions) { super(options); rates.push(options?.sampleRate); }
      };
    });
    // Sama tuettu testitaajuus myös julkisessa kokeessa, jotta WebDriver-rajauksen
    // poistaminen näkyisi todellisena taajuusmuutoksena.
    await page.goto(SONG + '&diag=1&valjas=1&naytetaajuus=44100&soitin=d1');
    await page.locator('.song-play').click();
    await expect(page.locator('.song-play')).toHaveText(/Tauko/, { timeout: 30000 });
    expect(await page.evaluate(() => '__kappaleD1' in window)).toBe(false);
    expect(await page.evaluate(() => (window as unknown as { __taajuudet: unknown[] }).__taajuudet)).toEqual([48000]);
    await expect(page.locator('.song-journey pre')).toHaveCount(0);
    await expect(page.locator('.song-player')).not.toContainText(/konteksti|outputLatency|äänisessio/);
    await expect(page.locator('.song-player audio')).toHaveCount(0);
  });

  test('selain, jonka MP3-purkua ei voi kohdistaa, saa virheen ja toimivan linkin vanhaan soittimeen', async ({ page }) => {
    test.setTimeout(60000);
    await page.addInitScript(() => {
      // Raakakehysten purku poikkeaa koko tiedoston purusta (kuten Linux-WebKitin GStreamer): kalibrointi ei saa arvata.
      const decode = BaseAudioContext.prototype.decodeAudioData;
      BaseAudioContext.prototype.decodeAudioData = async function (this: BaseAudioContext, data: ArrayBuffer) {
        const head = new Uint8Array(data, 0, 3);
        const raw = !(head[0] === 0x49 && head[1] === 0x44 && head[2] === 0x33);
        const buffer = await decode.call(this, data);
        if (raw) for (let c = 0; c < buffer.numberOfChannels; c++) { const x = buffer.getChannelData(c); for (let i = 0; i < x.length; i += 8) x[i] += 0.01; }
        return buffer;
      } as typeof decode;
    });
    await page.goto(SONG);
    await page.locator('.song-play').click();
    const alert = page.getByRole('alert');
    await expect(alert).toContainText('Soitin ei voi purkaa kappaleen ääntä tässä selaimessa', { timeout: 30000 });
    await expect(page.locator('.song-play')).toHaveText(/Soita kappale/);
    await alert.getByRole('link', { name: /Käytä\s+vanhaa soitinta/ }).click();
    await expect(page).toHaveURL(/soitin=vanha/);
    await expect(page).toHaveURL(/kappale=yksi-sointu-kaksi-askelta-normaali/);
    await expect(page.locator('.song-player audio')).toHaveCount(3);
    await expect(page.locator('.song-play')).toHaveText(/Soita kappale/);
  });

  test('?lataus=koko lataa kaikki raidat ennen soittoa ja soi', async ({ page }) => {
    test.setTimeout(60000);
    await controlledNetwork(page, 2_500_000);
    await page.goto(SONG + '&lataus=koko');
    const play = page.locator('.song-play');
    await play.click();
    await page.waitForTimeout(2000);
    await expect(play).toHaveText(/Peruuta lataus/);
    await setLimit(page, Infinity);
    await expect(play).toHaveText(/Tauko/, { timeout: 30000 });
    await expect.poll(() => position(page), { timeout: 10000 }).toBeGreaterThan(0.5);
    await expect(page.getByRole('alert')).toHaveCount(0);
  });
});
