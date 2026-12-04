import { expect, test, type Locator, type Page } from '@playwright/test';

const A7 = [45, 49, 52, 55, 57, 61, 64, 67, 69];
/** Reitti, paikat nousevasti, korkeudet, sormet nousussa ja laskussa (soittojärjestyksessä). Käsin liitteestä A. */
const ROUTES: [name: string, places: string, midi: number[], up: string, down: string][] = [
  ['Duuri', 'E5 A4 A7 D7', [45, 49, 52, 57], '2144', '4412'],
  ['Reitti A', 'E5 A4 A7 D5 D7 G6 B5 B8 e5', A7, '213132141', '141231412'],
  ['Reitti B', 'E5 A4 D2 D5 G2 B2 B5 e3 e5', A7, '431411424', '424114134'],
  ['Reitti B2', 'A0 A4 D2 D5 G2 B2 B5 e3 e5', A7, '031411424', '424114130'],
];
const NAMES: Record<number, string> = { 45: 'A', 49: 'C♯', 52: 'E', 55: 'G', 57: 'A', 61: 'C♯', 64: 'E', 67: 'G', 69: 'A' };
const DEGREES: Record<string, string> = { A: '1', 'C♯': '3', E: '5', G: '♭7' };
const STRINGS: Record<string, string> = { e: 'ohut E-kieli', B: 'B-kieli', G: 'G-kieli', D: 'D-kieli', A: 'A-kieli', E: 'paksu E-kieli' };
const FINGERS = ['', 'etusormi', 'keskisormi', 'nimetön', 'pikkusormi'];
type Heard = { midi: number; at: number };

async function open(page: Page) {
  // Cloudflare lisää esikatseluun analytiikan, jonka raporttiosoite vastaa esikatselualiakselle 404 ilman CORS-lupaa.
  // WebKit nostaa siitä sivuvirheen (Chromium vain konsolirivin). Estetään vain tuo skripti: sivuvirheitä ei
  // suodateta, joten sovelluksen omat virheet kaatavat testin edelleen.
  await page.route('https://static.cloudflareinsights.com/**', request => request.abort());
  // Kirjaa jokaisen ajastetun äänen korkeuden ja alkuhetken ilman äänilähtöä.
  await page.addInitScript(() => {
    const w = window as unknown as { heard: { midi: number; at: number }[]; stopped: number };
    w.heard = []; w.stopped = 0;
    const start = OscillatorNode.prototype.start, disconnect = GainNode.prototype.disconnect;
    OscillatorNode.prototype.start = function (when = 0) {
      w.heard.push({ midi: Math.round(69 + 12 * Math.log2(this.frequency.value / 440)), at: when });
      return start.call(this, when);
    };
    GainNode.prototype.disconnect = function (this: GainNode) { w.stopped++; return (disconnect as () => void).call(this); } as typeof disconnect;
  });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/arpeggiot-prototyyppi.html');
  await expect(page.locator('.arp-panel')).toBeVisible();
  return errors;
}
const heard = (page: Page) => page.evaluate(() => (window as unknown as { heard: Heard[] }).heard);
const inGroup = (page: Page, group: string) => page.getByRole('group', { name: group, exact: true });
const mode = (page: Page, name: 'Opettele' | 'Harjoittele' | 'Soita muistista') => inGroup(page, 'Toimintatapa').getByRole('button', { name, exact: true });
const route = (page: Page, name: string) => inGroup(page, 'Reitti').getByRole('button', { name, exact: true });
const direction = (page: Page, name: 'Ylös' | 'Alas') => inGroup(page, 'Suunta').getByRole('button', { name, exact: true });
const labels = (page: Page, name: 'Nimet' | 'Asteet' | 'Sormet' | 'Järjestys') => inGroup(page, 'Otelaudan merkit').getByRole('button', { name, exact: true });
const level = (page: Page, number: number) => inGroup(page, 'Merkinnät').getByRole('button').nth(number - 1);
const play = (page: Page) => page.locator('.arp-play');
const next = (page: Page) => page.getByRole('button', { name: 'Seuraava' });
const previous = (page: Page) => page.getByRole('button', { name: 'Edellinen' });
const info = (page: Page) => page.locator('.arp-info');
/** Myös aria-disabled-painike: Playwrightin click odottaisi sen vapautumista, vaikka painallus on sallittu ja tehoton. */
const tap = (button: Locator) => button.evaluate((element: HTMLElement) => element.click());
const pressed = (button: Locator) => expect(button).toHaveAttribute('aria-pressed', 'true');
const dots = (page: Page) => page.locator('.arp-board button:has(.dot)').evaluateAll(buttons => buttons.map(button =>
  'eBGDAE'[Number((button as HTMLElement).dataset.string)] + (button as HTMLElement).dataset.fret + ':' + button.querySelector('.dot')!.textContent!.replace(/\s+/g, '/')).sort());
/** Soittojärjestys piirretyistä numeroista: jokaiselle numerolle lähin otelaudan merkki. */
const drawnOrder = (page: Page) => page.evaluate(() => {
  const dots = [...document.querySelectorAll<HTMLElement>('.arp-board button:has(.dot)')].map(button => {
    const box = button.querySelector('.dot')!.getBoundingClientRect();
    return { place: 'eBGDAE'[Number(button.dataset.string)] + button.dataset.fret, x: box.right, y: box.top };
  });
  return [...document.querySelectorAll('.arp-order')].map(group => {
    const box = group.querySelector('circle')!.getBoundingClientRect();
    const near = dots.map(dot => ({ ...dot, d: Math.hypot(dot.x - box.left - 8, dot.y - box.top - 8) })).sort((a, b) => a.d - b.d)[0];
    return group.querySelector('text')!.textContent + '=' + (near.d < 14 ? near.place : '?');
  });
});
const tabPlaces = (page: Page) => page.locator('.arp-tab').evaluate(table => {
  const rows = [...table.querySelectorAll('tbody tr')];
  return [...rows[0].querySelectorAll('td')].map((_, column) => {
    const string = rows.findIndex(row => row.querySelectorAll('td')[column].querySelector('span:not(.arp-tab-empty)'));
    return 'eBGDAE'[string] + rows[string].querySelectorAll('td')[column].textContent;
  });
});
/** Aktiivinen paikka otelaudalla ja tabissa. */
const activePlaces = (page: Page) => page.evaluate(() => {
  const board = [...document.querySelectorAll<HTMLElement>('.arp-board .target button, .arp-board .playing button')].map(b => 'eBGDAE'[Number(b.dataset.string)] + b.dataset.fret);
  const tab = [...document.querySelectorAll('.arp-tab-active')].map(cell => 'eBGDAE'[[...document.querySelectorAll('.arp-tab tbody tr')].indexOf(cell.closest('tr')!)] + cell.textContent);
  const order = [...document.querySelectorAll('.arp-order-now text')].map(text => text.textContent);
  return { board, tab, order, info: document.querySelector('.arp-info')!.textContent! };
});
/** Kaikki, mitä sivulta voi lukea: teksti, saavutettavat nimet, otsikot, tiedot ja piirretyn järjestyksen. */
const everything = (page: Page) => page.locator('#arpeggiot').evaluate(root => [root.textContent,
  ...[root, ...root.querySelectorAll('*')].flatMap(element => [...element.attributes]
    .filter(attribute => /^(aria-|title|alt|data-changed|data-active|placeholder|value)/.test(attribute.name)).map(attribute => attribute.value))].join(' | '));

/** Suunnitelman TEK-3: mitä tasolla ei saa löytyä mistään. Koskee myös uusia toimintoja. */
async function expectHidden(page: Page, number: number, roots = ['D7:1', 'E5:1', 'e5:1']) {
  const text = await everything(page);
  await expect(page.locator('.arp-tab, .arp-text, .arp-compare, .arp-swap, .arp-extra, .arp-route-overlay, .arp-order, .arp-changed-note, .arp-board[data-changed], .arp-cue, .arp-place + .arp-cue')).toHaveCount(0);
  await expect(inGroup(page, 'Otelaudan merkit')).toHaveCount(0);
  expect(text).not.toMatch(/C♯|asemavaihto|⇢|⇄|\(ehdotus\)|kokeiltu ehdotus|etusormi [45]/i);
  await expect(page.locator('.target')).toHaveCount(0);
  if (number >= 3) {
    expect(text).not.toMatch(/♭7|terssi|kvintti|septimi|nyt soi/i);
    await expect(page.locator('.playing')).toHaveCount(0);
    expect(text.match(/\d\/\d/g)).toBeNull();
  }
  if (number === 3) expect(await dots(page)).toEqual(roots);
  if (number === 4) {
    await expect(page.locator('.practice-board, .dot')).toHaveCount(0);
    // "Näin harjoittelet" ja ohjetekstit ovat yleisiä: ne eivät saa nimetä reitin kieliä tai nauhoja.
    expect(await page.locator('.arp-panel').evaluate(panel => panel.textContent)).not.toMatch(/nauha|kieli/);
  }
}

test.describe('Opettele', () => {
  for (const [name, places, midi, up, down] of ROUTES) {
    for (const way of ['Ylös', 'Alas'] as const) {
      test(`${name} ${way}: jokaisella sävelellä paikka, nimi, aste, sormi, tabi, järjestys ja ääni täsmäävät`, async ({ page }) => {
        const errors = await open(page);
        await route(page, name).click();
        await direction(page, way).click();
        const order = places.split(' '), tones = [...midi], fingers = (way === 'Ylös' ? up : down).split('').map(Number);
        if (way === 'Alas') { order.reverse(); tones.reverse(); }
        expect(await tabPlaces(page)).toEqual(order);
        expect((await drawnOrder(page))).toEqual(order.map((place, i) => `${i + 1}=${place}`));
        for (let i = 0; i < order.length; i++) {
          expect(await activePlaces(page), `sävel ${i + 1}`).toMatchObject({ board: [order[i]], tab: [order[i]], order: [String(i + 1)] });
          const tone = NAMES[tones[i]], string = STRINGS[order[i][0]], fret = order[i].slice(1);
          await expect(info(page)).toContainText(`${i + 1}/${order.length} ${tone} ${DEGREES[tone]}`);
          await expect(info(page)).toContainText(fret === '0' ? `vapaa ${string}` : `${string}, ${fret}. nauha`);
          if (fingers[i]) await expect(info(page)).toContainText(FINGERS[fingers[i]]);
          if (fingers[i]) await expect(info(page)).toContainText(name === 'Reitti A' && way === 'Ylös' ? '(kokeiltu ehdotus)' : '(ehdotus)');
          const before = (await heard(page)).length;
          await page.getByRole('button', { name: 'Kuule', exact: false }).first().click();
          await expect.poll(async () => (await heard(page)).slice(before).map(note => note.midi)).toEqual([tones[i]]);
          if (i < order.length - 1) await next(page).click();
        }
        await expect(next(page)).toHaveAttribute('aria-disabled', 'true');
        expect(errors).toEqual([]);
      });
    }
  }

  test('edellinen, seuraava ja alkuun; rajat eivät riko mitään ja fokus säilyy', async ({ page }) => {
    await open(page);
    await expect(previous(page)).toHaveAttribute('aria-disabled', 'true');
    await tap(previous(page));
    await expect(info(page)).toContainText('1/9');
    for (let i = 0; i < 12; i++) await tap(next(page));
    await expect(info(page)).toContainText('9/9');
    await expect(info(page)).toContainText('Viimeinen sävel');
    await next(page).focus();
    await page.keyboard.press('Enter');
    await expect(next(page)).toBeFocused();
    await expect(info(page)).toContainText('9/9');
    await previous(page).click();
    await expect(info(page)).toContainText('8/9');
    await page.getByRole('button', { name: 'Alkuun' }).click();
    await expect(info(page)).toContainText('1/9');
    // Suunnan ja reitin vaihto aloittaa alusta, toimintatavassa käynti säilyttää kohdan.
    await next(page).click();
    await mode(page, 'Harjoittele').click();
    await mode(page, 'Opettele').click();
    await expect(info(page)).toContainText('2/9');
    await direction(page, 'Alas').click();
    await expect(info(page)).toContainText('1/9');
  });

  test('asemavaihto näkyy juuri oikeassa kohdassa, erikseen nousussa ja laskussa', async ({ page }) => {
    await open(page);
    const cues = async () => {
      const list: string[] = [];
      for (let i = 0; i < 9; i++) {
        if (await page.locator('.arp-cue-shift').count()) list.push(`${i + 1}: ${(await page.locator('.arp-cue-shift').textContent())!.replace('⇢ ', '')}`);
        await tap(next(page));
      }
      return list;
    };
    expect(await cues()).toEqual(['4: Asemavaihto IV → V: siirrä käsi ennen tätä säveltä.']);
    await expect(page.locator('.arp-tab thead th.arp-tab-shift')).toContainText('4');
    await expect(page.locator('.arp-segment-shift')).toHaveCount(1);
    await direction(page, 'Alas').click();
    expect(await cues()).toEqual(['7: Asemavaihto V → IV: siirrä käsi ennen tätä säveltä.']);
    await expect(page.locator('.arp-tab thead th.arp-tab-shift')).toContainText('7');
    for (const name of ['Duuri', 'Reitti B', 'Reitti B2']) {
      await route(page, name).click();
      await expect(page.locator('.arp-tab-shift, .arp-segment-shift')).toHaveCount(0);
    }
  });

  test('otelaudan nimet, asteet, sormet ja järjestys; sormet merkitään ehdotukseksi', async ({ page }) => {
    await open(page);
    expect(await dots(page)).toEqual(['A4:C♯', 'A7:E', 'B5:E', 'B8:G', 'D5:G', 'D7:A', 'E5:A', 'G6:C♯', 'e5:A'].sort());
    await labels(page, 'Asteet').click();
    expect(await dots(page)).toEqual(['A4:3', 'A7:5', 'B5:5', 'B8:♭7', 'D5:♭7', 'D7:1', 'E5:1', 'G6:3', 'e5:1'].sort());
    await labels(page, 'Sormet').click();
    expect(await dots(page)).toEqual(['A4:1', 'A7:3', 'B5:1', 'B8:4', 'D5:1', 'D7:3', 'E5:2', 'G6:2', 'e5:1'].sort());
    await expect(page.locator('.practice-board caption')).toContainText('Sormet (ehdotus)');
    await direction(page, 'Alas').click();
    expect(await dots(page)).toContain('A7:4');
    // Järjestys on oma kytkimensä, ja se näkyy myös Harjoittele-tavassa.
    await expect(page.locator('.arp-segment')).toHaveCount(8);
    await labels(page, 'Järjestys').click();
    await expect(page.locator('.arp-route-overlay')).toHaveCount(0);
    await labels(page, 'Järjestys').click();
    await mode(page, 'Harjoittele').click();
    await expect(page.locator('.arp-order')).toHaveCount(9);
    await pressed(labels(page, 'Sormet'));
  });

  test('nuolinäppäimet siirtävät säveltä, ja valittua säveltä ei väitetä soivaksi', async ({ page }) => {
    await open(page);
    await page.getByRole('button', { name: 'Kuule', exact: false }).first().focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await expect(info(page)).toContainText('3/9');
    await page.keyboard.press('ArrowLeft');
    await expect(info(page)).toContainText('2/9');
    expect(await everything(page)).not.toContain('nyt soi');
  });

  test('seuraava pysäyttää soivan sävelen ja nopea toisto ei kasaa ääniä', async ({ page }) => {
    await open(page);
    const listen = page.locator('.arp-listen');
    await listen.evaluate((button: HTMLElement) => { for (let i = 0; i < 5; i++) button.click(); });
    await expect.poll(async () => (await heard(page)).length).toBeGreaterThan(0);
    await page.waitForTimeout(200);
    // Vain viimeinen painallus ehtii ajastaa äänen tai aiemmat on katkaistu ennen sitä.
    const [sounds, stopped] = await page.evaluate(() => [(window as unknown as { heard: Heard[] }).heard.length, (window as unknown as { stopped: number }).stopped]);
    expect(sounds - stopped).toBeLessThanOrEqual(1);
    await next(page).click();
    expect(await page.evaluate(() => (window as unknown as { stopped: number }).stopped)).toBe(sounds);
  });
});

test.describe('Harjoittele', () => {
  test('jokaisen reitin malli soi oikein kumpaankin suuntaan ja otelauta ja tabi näyttävät samat paikat', async ({ page }) => {
    const errors = await open(page);
    await mode(page, 'Harjoittele').click();
    for (const [name, places, midi] of ROUTES) {
      await route(page, name).click();
      for (const way of ['Ylös', 'Alas'] as const) {
        await direction(page, way).click();
        const order = places.split(' '), tones = [...midi];
        if (way === 'Alas') { order.reverse(); tones.reverse(); }
        expect(await tabPlaces(page), `${name} ${way} tabi`).toEqual(order);
        expect((await dots(page)).map(dot => dot.split(':')[0]).sort()).toEqual([...order].sort());
        const before = (await heard(page)).length;
        await play(page).click();
        await expect.poll(async () => (await heard(page)).length - before).toBe(tones.length);
        const sound = (await heard(page)).slice(before);
        expect(sound.map(note => note.midi), `${name} ${way} ääni`).toEqual(tones);
        sound.slice(1).forEach((note, i) => expect(note.at - sound[i].at).toBeCloseTo(1, 3));
        await play(page).click();
        await expect(play(page)).toContainText('Soita malli');
      }
    }
    expect(errors).toEqual([]);
  });

  test('lauta, tabi, järjestys ja ohje etenevät samaan tahtiin ja malli päättyy itsestään', async ({ page }) => {
    await open(page);
    await mode(page, 'Harjoittele').click();
    for (let i = 0; i < 12; i++) await page.getByRole('button', { name: 'Nopeammin' }).click();
    await expect(page.locator('.arp-tempo output')).toContainText('120');
    await play(page).click();
    const seen: string[] = [];
    await expect.poll(async () => {
      const now = await activePlaces(page);
      if (now.board.length && now.tab.length) {
        const key = `${now.board}|${now.tab}|${now.order}|${/Asemavaihto/.test(now.info) ? 'vaihto' : ''}`;
        if (seen.at(-1) !== key) seen.push(key);
      }
      return seen;
    }, { intervals: [60], timeout: 9000 }).toEqual(['E5', 'A4', 'A7', 'D5', 'D7', 'G6', 'B5', 'B8', 'e5']
      .map((place, i) => `${place}|${place}|${i + 1}|${i === 3 ? 'vaihto' : ''}`));
    await expect(play(page)).toContainText('Soita malli', { timeout: 4000 });
    await expect(page.locator('.playing, .arp-tab-active, .arp-order-now')).toHaveCount(0);
  });

  test('tempo säätyy 40–120, muuttaa äänen väliä ja pysäyttää soivan mallin', async ({ page }) => {
    await open(page);
    await mode(page, 'Harjoittele').click();
    const slower = page.getByRole('button', { name: 'Hitaammin' }), faster = page.getByRole('button', { name: 'Nopeammin' });
    for (let i = 0; i < 6; i++) await tap(slower);
    await expect(page.locator('.arp-tempo output')).toContainText('40');
    await expect(slower).toHaveAttribute('aria-disabled', 'true');
    await play(page).click();
    await expect.poll(async () => (await heard(page)).length).toBe(9);
    const sound = await heard(page);
    expect(sound[1].at - sound[0].at).toBeCloseTo(1.5, 3);
    await faster.click();
    await expect(play(page)).toContainText('Soita malli');
    await expect(page.locator('.arp-tempo output')).toContainText('45');
  });

  test('Alusta käynnistää mallin heti uudelleen ensimmäisestä sävelestä', async ({ page }) => {
    await open(page);
    await mode(page, 'Harjoittele').click();
    await play(page).click();
    await expect(info(page)).toContainText('2/9', { timeout: 4000 });
    await page.getByRole('button', { name: 'Alusta' }).click();
    await expect(info(page)).toContainText('1/9');
    await expect(play(page)).toContainText('Pysäytä');
    await expect.poll(async () => (await heard(page)).length).toBe(18);
    await play(page).click();
    await expect(page.locator('.playing')).toHaveCount(0);
  });

  test('ääni pysähtyy reitin, suunnan ja tavan vaihtoon, taustalle siirtyessä ja nopeissa painalluksissa', async ({ page }) => {
    await open(page);
    await mode(page, 'Harjoittele').click();
    const idle = async () => {
      await expect(play(page)).toContainText('Soita malli');
      await page.waitForTimeout(1200);
      await expect(page.locator('.playing')).toHaveCount(0);
    };
    const start = async () => { await play(page).click(); await expect(page.locator('.playing')).toHaveCount(1); };
    await start(); await route(page, 'Reitti B').click(); await idle();
    await start(); await direction(page, 'Alas').click(); await idle();
    await start(); await mode(page, 'Opettele').click(); await mode(page, 'Harjoittele').click(); await idle();
    await start();
    const stopped = await page.evaluate(() => (window as unknown as { stopped: number }).stopped);
    const visibility = (hidden: boolean) => page.evaluate(value => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => value });
      document.dispatchEvent(new Event('visibilitychange'));
    }, hidden);
    await visibility(true);
    await idle();
    expect(await page.evaluate(() => (window as unknown as { stopped: number }).stopped)).toBeGreaterThan(stopped);
    // Taustalta paluu ei käynnistä ääntä itsestään.
    const before = (await heard(page)).length;
    await visibility(false);
    await page.waitForTimeout(400);
    expect((await heard(page)).length).toBe(before);
    await play(page).evaluate((button: HTMLElement) => { for (let i = 0; i < 6; i++) button.click(); });
    await idle();
  });

  test('epäonnistunut äänen käynnistys kerrotaan ja uusi yritys on mahdollinen', async ({ page }) => {
    await page.addInitScript(() => {
      const resume = AudioContext.prototype.resume;
      (window as unknown as { blocked: boolean }).blocked = true;
      Object.defineProperty(AudioContext.prototype, 'state', { configurable: true, get() { return (window as unknown as { blocked: boolean }).blocked ? 'suspended' : 'running'; } });
      AudioContext.prototype.resume = function () {
        return (window as unknown as { blocked: boolean }).blocked ? Promise.reject(new DOMException('estetty', 'NotAllowedError')) : resume.call(this);
      };
    });
    await open(page);
    await mode(page, 'Harjoittele').click();
    await play(page).click();
    await expect(page.getByRole('alert')).toContainText('esti äänentoiston');
    await expect(play(page)).toContainText('Soita malli');
    await page.evaluate(() => { (window as unknown as { blocked: boolean }).blocked = false; });
    await play(page).click();
    await expect(page.getByRole('alert')).toHaveCount(0);
    await expect(play(page)).toContainText('Pysäytä');
  });
});

test.describe('Soita muistista', () => {
  for (const number of [2, 3, 4]) {
    test(`taso ${number} ei paljasta piilotettua levossa, soiton aikana, pysäytyksen jälkeen eikä vaihdossa kesken soiton`, async ({ page }) => {
      await open(page);
      await mode(page, 'Soita muistista').click();
      await level(page, number).click();
      await expectHidden(page, number);
      if (number < 4) await play(page).click(); else await page.locator('.arp-first').click();
      await page.waitForTimeout(700);
      await expectHidden(page, number);
      if (number < 4) await play(page).click();
      await expectHidden(page, number);
      // Taso vaihtuu kesken mallin: ääni loppuu, eikä vanha ajastin tuo korostusta takaisin.
      await level(page, 1).click();
      await play(page).click();
      await expect(page.locator('.playing')).toHaveCount(1);
      await level(page, number).click();
      await page.waitForTimeout(1300);
      await expectHidden(page, number);
      await expect(page.getByText('Pysäytä')).toHaveCount(0);
    });
  }

  for (const [name, roots] of [['Duuri', ['D7:1', 'E5:1']], ['Reitti A', ['D7:1', 'E5:1', 'e5:1']], ['Reitti B', ['E5:1', 'G2:1', 'e5:1']], ['Reitti B2', ['A0:1', 'G2:1', 'e5:1']]] as const) {
    test(`${name}: uusien toimintojen tila ei vuoda piilotetuille tasoille kumpaankaan suuntaan`, async ({ page }) => {
      await open(page);
      for (const way of ['Ylös', 'Alas'] as const) {
        await mode(page, 'Opettele').click();
        await route(page, name).click();
        await direction(page, way).click();
        // Jätä Opetteluun mahdollisimman paljon näkyvää tilaa: sormet, järjestys, asemavaihdon kohta, avatut vastaukset.
        await labels(page, 'Sormet').click();
        for (let i = 0; i < 3; i++) await next(page).click();
        for (const button of ['Näytä vertailu', 'Näytä vaihto']) await page.getByRole('button', { name: button }).click();
        await page.getByText('Reitti tekstinä').click();
        await mode(page, 'Soita muistista').click();
        for (const number of [2, 3, 4]) {
          await level(page, number).click();
          await expectHidden(page, number, [...roots].sort());
          await page.keyboard.press('ArrowRight');
          await expectHidden(page, number, [...roots].sort());
        }
      }
    });
  }

  test('reitin tai suunnan vaihto tarkistuksen aikana palaa piilotetulle tasolle', async ({ page }) => {
    await open(page);
    await mode(page, 'Soita muistista').click();
    await level(page, 4).click();
    await page.locator('.arp-check').click();
    await expect(page.locator('.arp-tab')).toBeVisible();
    await route(page, 'Reitti B').click();
    await expectHidden(page, 4);
    await page.locator('.arp-check').click();
    await direction(page, 'Alas').click();
    await expectHidden(page, 4);
    await expect(page.getByText('Soita reitti B alas.')).toBeVisible();
  });

  test('Näytä ja tarkista palauttaa samalle tasolle ja pitää fokuksen', async ({ page }) => {
    await open(page);
    await mode(page, 'Soita muistista').click();
    for (const number of [2, 3, 4]) {
      await level(page, number).click();
      const check = page.locator('.arp-check');
      // Näppäimistöllä: Safari ei kohdista hiirellä tai sormella painettua painiketta.
      await check.focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('.arp-tab')).toBeVisible();
      await expect(page.locator('.arp-order')).toHaveCount(9);
      await expect(check).toBeFocused();
      await expect(check).toContainText(`Tasolle ${number}`);
      await check.click();
      await pressed(level(page, number));
      await expectHidden(page, number);
    }
  });

  test('itsearvio: jatkosuositukset A-duurille ja A7:lle, ei väitettä osaamisesta eikä tallennusta', async ({ page }) => {
    await open(page);
    const alone = page.getByRole('button', { name: 'Soitin koko reitin katsomatta' });
    await route(page, 'Duuri').click();
    await mode(page, 'Soita muistista').click();
    await level(page, 4).click();
    await expect(page.getByText('Soita A-duuri ylös.')).toBeVisible();
    await alone.click();
    await page.getByRole('button', { name: 'Soita alas' }).click();
    await expect(page.getByText('Soita A-duuri alas.')).toBeVisible();
    await alone.click();
    await expect(page.locator('.arp-next-text')).toHaveText('Kokeile seuraavaksi A7-sointua. Siinä on yksi sävel enemmän kuin A-duurissa.');
    await expectHidden(page, 4);
    await page.getByRole('button', { name: 'Avaa Reitti A' }).click();
    await pressed(mode(page, 'Opettele'));
    await pressed(route(page, 'Reitti A'));
    await pressed(direction(page, 'Ylös'));
    await expect(page.getByRole('heading', { name: 'A7, Reitti A, ylös. Opettele' })).toBeFocused();

    await mode(page, 'Soita muistista').click();
    await level(page, 4).click();
    await page.getByRole('button', { name: 'Katsoin välillä' }).click();
    await page.getByRole('button', { name: 'Kokeile tasolla 3' }).click();
    await pressed(level(page, 3));
    await level(page, 4).click();
    await page.getByRole('button', { name: 'En vielä' }).click();
    await page.getByRole('button', { name: 'Avaa Opettele' }).click();
    await pressed(mode(page, 'Opettele'));
    await mode(page, 'Soita muistista').click();
    await level(page, 4).click();
    await alone.click();
    await page.getByRole('button', { name: 'Soita alas' }).click();
    await alone.click();
    await expect(page.locator('.arp-next-text')).toContainText('samaa A7-sointua toista reittiä');
    await page.getByRole('button', { name: 'Avaa Reitti B' }).click();
    await pressed(route(page, 'Reitti B'));
    await expect(page.locator('#arpeggiot')).not.toContainText(/hallitset|pistettä|osaat/i);
    expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0]);
  });

  test('taso 3: otelauta ei vieri mallin mukana ja näkyvä alue pysyy samana', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await open(page);
    const head = () => page.locator('.arp-board thead').textContent();
    const all = await head();
    await mode(page, 'Soita muistista').click();
    for (const number of [1, 2, 3]) { await level(page, number).click(); expect(await head()).toBe(all); }
    const left = () => page.locator('.fret-scroll').evaluate(box => box.scrollLeft);
    const before = await left();
    await play(page).click();
    await page.waitForTimeout(2200);
    expect(await left()).toBe(before);
  });
});

test('toimintatavat ovat vapaasti valittavissa heti ilman suorituksia', async ({ page }) => {
  await open(page);
  for (const name of ['Soita muistista', 'Harjoittele', 'Opettele', 'Soita muistista'] as const) {
    await expect(mode(page, name)).toBeEnabled();
    await mode(page, name).click();
    await pressed(mode(page, name));
  }
  for (const number of [4, 1, 3, 2]) { await level(page, number).click(); await pressed(level(page, number)); }
});

test('yhden sävelen vaihto paljastuu vasta pyynnöstä ja näkyy reitissä B2', async ({ page }) => {
  await open(page);
  await expect(page.getByText(/→ vapaa A-kieli/)).toHaveCount(0);
  await page.getByRole('button', { name: 'Kuule etsittävä korkeus' }).click();
  await expect.poll(async () => (await heard(page)).map(note => note.midi)).toEqual([45]);
  await page.getByRole('button', { name: 'Näytä vaihto' }).click();
  await expect(page.getByText('paksu E-kieli, 5. nauha → vapaa A-kieli.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Avaa Reitti B2' }).click();
  await expect(page.getByRole('heading', { name: 'A7, Reitti B2, ylös. Opettele' })).toBeFocused();
  await expect(page.locator('.arp-board')).toHaveAttribute('data-changed', '4:0');
  await expect(page.locator('.arp-changed-note')).toContainText('paksu E-kieli, 5. nauha → vapaa A-kieli');
  await expect(page.locator('.arp-tab thead')).toContainText('vaihtunut paikka');
  expect(await dots(page)).toContain('A0:A');
});

test('vertailu näyttää yhdeksän samaa korkeutta kahdesta paikasta vasta pyynnöstä', async ({ page }) => {
  await open(page);
  await expect(page.locator('.arp-compare')).toHaveCount(0);
  await page.getByRole('button', { name: 'Näytä vertailu' }).click();
  await expect(page.locator('.arp-compare tbody th')).toHaveText(['A2', 'C♯3', 'E3', 'G3', 'A3', 'C♯4', 'E4', 'G4', 'A4']);
  await expect(page.locator('.arp-compare tbody tr.arp-same')).toHaveCount(5);
});

/** Kaikki näkymät, joiden välillä harjoittelija liikkuu. */
async function eachView(page: Page, visit: (where: string) => Promise<void>) {
  for (const name of ROUTES.map(([id]) => id)) {
    await route(page, name).click();
    for (const way of ['Ylös', 'Alas'] as const) {
      await direction(page, way).click();
      await mode(page, 'Opettele').click();
      const count = name === 'Duuri' ? 4 : 9;
      for (let i = 0; i < count; i++) { await visit(`${name} ${way} Opettele ${i + 1}`); await tap(next(page)); }
      await mode(page, 'Harjoittele').click();
      await visit(`${name} ${way} Harjoittele`);
      await mode(page, 'Soita muistista').click();
      for (const number of [1, 2, 3, 4]) { await level(page, number).click(); await visit(`${name} ${way} taso ${number}`); }
      for (const value of ['En vielä', 'Katsoin välillä', 'Soitin koko reitin katsomatta']) { await tap(page.getByRole('button', { name: value })); await visit(`${name} ${way} ${value}`); }
    }
  }
}

for (const [width, height] of [[320, 568], [360, 640], [390, 664], [402, 714], [750, 320], [844, 340]] as const) {
  test(`${width}×${height}: näkymä ei hyppää, ei vaakavieritystä, kohteet vähintään 44 px`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height });
    await open(page);
    const measure = () => page.evaluate(() => {
      const top = (selector: string) => Math.round(document.querySelector(selector)!.getBoundingClientRect().top + scrollY);
      const bar = document.querySelector('.arp-bar')!.getBoundingClientRect();
      return { board: top('.arp-board'), info: top('.arp-info'), slot: top('.arp-slot'), below: top('.arp-below'), scroll: scrollY, barBottom: Math.round(bar.bottom), wide: document.documentElement.scrollWidth,
        hint: document.querySelectorAll('.fret-scroll-hint').length,
        small: [...document.querySelectorAll<HTMLElement>('.arp button:not([data-string]), .arp summary')].map(element => ({ text: element.textContent, box: element.getBoundingClientRect() }))
          .filter(({ box }) => box.width > 0 && (box.width < 44 || box.height < 43.5)).map(({ text, box }) => `${text} ${box.width}×${box.height}`),
        clipped: [...document.querySelectorAll<HTMLElement>('.arp-top button, .arp-bar button, .arp-info p')].filter(element => element.scrollWidth > element.clientWidth + 1).map(element => element.textContent) };
    });
    const first = await measure();
    await eachView(page, async where => {
      const now = await measure();
      expect({ board: now.board, info: now.info, slot: now.slot }, where).toEqual({ board: first.board, info: first.info, slot: first.slot });
      // Pystynäytössä myös painikerivin paikka pysyy samana kaikissa tavoissa ja itsearvion jälkeen.
      if (width < 500) expect(now.below, where).toBe(first.below);
      expect(now.wide, where).toBeLessThanOrEqual(width);
      expect(now.hint, where).toBe(0);
      expect(now.small, where).toEqual([]);
      expect(now.clipped, where).toEqual([]);
      // Painikerivi on aina näkyvissä.
      expect(now.barBottom, where).toBeLessThanOrEqual(height + 1);
      expect(now.scroll, where).toBe(0);
    });
  });
}

for (const [width, height] of [[390, 664], [402, 714], [844, 340]] as const) {
  test(`${width}×${height}: valinnat, lauta, ohje, tabi ja painikkeet mahtuvat yhtä aikaa vierittämättä`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await open(page);
    for (const name of ['Opettele', 'Harjoittele'] as const) {
      await mode(page, name).click();
      const bar = (await page.locator('.arp-bar').boundingBox())!;
      for (const selector of ['.arp-modes', '.arp-routes', '.arp-labels', '.practice-board', '.arp-info', '.arp-tab']) {
        const box = (await page.locator(selector).boundingBox())!;
        expect(box.y, selector).toBeGreaterThanOrEqual(0);
        expect(box.y + box.height, selector).toBeLessThanOrEqual(bar.y + 1);
      }
      expect(bar.y + bar.height).toBeLessThanOrEqual(height + 1);
    }
  });
}

test('Safarin palkkien piiloutuminen (korkeus muuttuu) ei siirrä mitään', async ({ page }) => {
  await page.setViewportSize({ width: 402, height: 700 });
  await open(page);
  const tops = () => page.evaluate(() => ['.arp-top', '.arp-board', '.arp-info', '.arp-tab'].map(selector => Math.round(document.querySelector(selector)!.getBoundingClientRect().top + scrollY)));
  const first = await tops();
  for (const height of [760, 814, 660, 700]) {
    await page.setViewportSize({ width: 402, height });
    expect(await tops(), String(height)).toEqual(first);
  }
});

test('200 %:n teksti 320 px:n leveydellä: sivu rivittyy eikä toiminto katoa', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await open(page);
  for (const name of ['Opettele', 'Harjoittele', 'Soita muistista'] as const) {
    await mode(page, name).click();
    // Kaksinkertaistetaan jokaisen elementin laskettu tekstikoko. Otelauta ja tabi saavat vierittyä omassa alueessaan.
    await page.evaluate(() => {
      const all = [...document.querySelectorAll<HTMLElement>('main, main *')];
      all.forEach(element => { element.style.fontSize = ''; });
      const sizes = all.map(element => parseFloat(getComputedStyle(element).fontSize));
      all.forEach((element, i) => { element.style.fontSize = sizes[i] * 2 + 'px'; });
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth), name).toBeLessThanOrEqual(320);
    for (const button of await page.locator('.arp-bar button').all()) await expect(button).toBeVisible();
  }
});

test('201 px (200 %:n zoom puhelimessa): valittu sävel vierii otelaudalla näkyviin ja järjestys pysyy kohdallaan', async ({ page }) => {
  await page.setViewportSize({ width: 201, height: 437 });
  await open(page);
  for (let i = 0; i < 8; i++) {
    const inside = await page.evaluate(() => {
      const box = document.querySelector('.fret-scroll')!.getBoundingClientRect(), dot = document.querySelector('.target .dot')!.getBoundingClientRect();
      return dot.left >= box.left - 1 && dot.right <= box.right + 1;
    });
    expect(inside, `sävel ${i + 1}`).toBe(true);
    const aligned = await page.evaluate(() => {
      const dot = document.querySelector('.target .dot')!.getBoundingClientRect(), badge = document.querySelector('.arp-order-now circle')!.getBoundingClientRect();
      return Math.abs(badge.left + badge.width / 2 - (dot.left + dot.width / 2 + 14)) < 2;
    });
    expect(aligned, `sävel ${i + 1}`).toBe(true);
    await tap(next(page));
  }
});

test('koko kulku onnistuu näppäimistöllä', async ({ page, browserName }) => {
  // Safarin oletus ohittaa painikkeet Tabilla; Alt+Tab kulkee kaikkien kautta.
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  await open(page);
  const press = async (target: Locator, key = 'Enter') => { await target.focus(); await page.keyboard.press(key); };
  await press(route(page, 'Reitti B'));
  await press(direction(page, 'Alas'), 'Space');
  await press(next(page));
  await expect(info(page)).toContainText('2/9');
  await press(mode(page, 'Harjoittele'));
  await press(play(page));
  await expect(play(page)).toContainText('Pysäytä');
  await press(play(page), 'Space');
  await expect(play(page)).toContainText('Soita malli');
  await press(mode(page, 'Soita muistista'));
  await page.keyboard.press(tab);
  await expect(route(page, 'Duuri')).toBeFocused();
  await press(level(page, 4));
  await press(page.getByRole('button', { name: 'En vielä' }));
  await press(page.getByRole('button', { name: 'Avaa Opettele' }));
  await expect(page.getByRole('heading', { name: 'A7, Reitti B, alas. Opettele' })).toBeFocused();
});

test('kiinteä painikerivi ei peitä näppäimistöllä kohdistettua painiketta', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await open(page);
  await mode(page, 'Soita muistista').click();
  await level(page, 4).click();
  for (const name of ['Soitin koko reitin katsomatta', 'Katsoin välillä', 'En vielä']) {
    const button = page.getByRole('button', { name });
    await button.focus();
    const bar = (await page.locator('.arp-bar').boundingBox())!, box = (await button.boundingBox())!;
    expect(box.y + box.height, name).toBeLessThanOrEqual(bar.y + 1);
  }
});

test('lataus- ja JS-virhe näyttää ymmärrettävän tilan ja paluun', async ({ page }) => {
  await page.route('**/assets/arpeggiot/app.js*', request => request.abort());
  await page.goto('/arpeggiot-prototyyppi.html');
  await expect(page.locator('#arpeggiot')).toContainText('lataus ei onnistunut');
  await expect(page.locator('.main-nav').getByRole('link', { name: 'Kitaratreeni' })).toBeVisible();
});

test('sovelluksen oma sivuvirhe kaataa testin, vaikka analytiikka on estetty', async ({ page }) => {
  const errors = await open(page);
  await page.evaluate(() => { setTimeout(() => { throw new Error('oma virhe'); }, 0); });
  await expect.poll(() => errors.length).toBe(1);
  expect(errors[0]).toContain('oma virhe');
});
