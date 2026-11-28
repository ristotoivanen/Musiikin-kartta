import { expect, test, type Page } from '@playwright/test';

const A7 = [45, 49, 52, 55, 57, 61, 64, 67, 69];
type Heard = { midi: number; at: number };

async function open(page: Page) {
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
  await expect(page.getByRole('heading', { name: 'A7 · Reitti A' })).toBeVisible();
  return errors;
}
const heard = (page: Page) => page.evaluate(() => (window as unknown as { heard: Heard[] }).heard);
const level = (page: Page, number: number) => page.getByRole('group', { name: 'Merkinnät' }).getByRole('button').nth(number - 1);
const route = (page: Page, name: string) => page.getByRole('group', { name: 'Reitti' }).getByRole('button', { name, exact: true });
const direction = (page: Page, name: RegExp) => page.getByRole('group', { name: 'Suunta' }).getByRole('button', { name });
const play = (page: Page) => page.locator('.arp-play');
const dots = (page: Page) => page.locator('.arp-board button:has(.dot)').evaluateAll(buttons => buttons.map(button =>
  'eBGDAE'[Number((button as HTMLElement).dataset.string)] + (button as HTMLElement).dataset.fret + ':' + button.querySelector('.dot')!.textContent!.replace(/\s+/g, '/')).sort());
/** Kaikki, mitä sivulta voi lukea: teksti, saavutettavat nimet, otsikot ja tiedot. */
const everything = (page: Page) => page.locator('#arpeggiot').evaluate(root => [root.textContent,
  ...[root, ...root.querySelectorAll('*')].flatMap(element => [...element.attributes]
    .filter(attribute => /^(aria-|title|alt|data-changed|placeholder|value)/.test(attribute.name)).map(attribute => attribute.value))].join(' | '));

async function expectHidden(page: Page, number: number) {
  const text = await everything(page);
  if (number >= 2) {
    expect(text).not.toContain('C♯');
    await expect(page.locator('.arp-tab, .arp-text, .arp-compare')).toHaveCount(0);
  }
  if (number >= 3) {
    expect(text).not.toMatch(/♭7|terssi|kvintti|septimi|nyt soi|Nyt soi/);
    await expect(page.locator('.playing')).toHaveCount(0);
    await expect(page.locator('.arp-board[data-changed]')).toHaveCount(0);
  }
  if (number === 3) expect(await dots(page)).toEqual(['D7:1', 'E5:1', 'e5:1']);
  if (number === 4) {
    await expect(page.locator('.practice-board, .dot')).toHaveCount(0);
    expect(text).not.toMatch(/nauha|kieli/);
  }
}

test('jokaisen reitin malli soi oikein kumpaankin suuntaan ja otelauta ja tabi näyttävät samat paikat', async ({ page }) => {
  const errors = await open(page);
  const expected: [string, string, number[]][] = [
    ['Duuri', 'E5 A4 A7 D7', [45, 49, 52, 57]],
    ['Reitti A', 'E5 A4 A7 D5 D7 G6 B5 B8 e5', A7],
    ['Reitti B', 'E5 A4 D2 D5 G2 B2 B5 e3 e5', A7],
    ['Reitti B2', 'A0 A4 D2 D5 G2 B2 B5 e3 e5', A7],
  ];
  await page.getByLabel('Tempo').selectOption('90');
  for (const [name, places, midi] of expected) {
    await route(page, name).click();
    for (const way of ['up', 'down'] as const) {
      await direction(page, way === 'up' ? /Ylös/ : /Alas/).click();
      const order = places.split(' '), tones = [...midi];
      if (way === 'down') { order.reverse(); tones.reverse(); }
      const tab = await page.locator('.arp-tab').evaluate(table => {
        const rows = [...table.querySelectorAll('tbody tr')];
        return [...rows[0].querySelectorAll('td')].map((_, column) => {
          const string = rows.findIndex(row => row.querySelectorAll('td')[column].querySelector('span:not(.arp-tab-empty)'));
          return 'eBGDAE'[string] + rows[string].querySelectorAll('td')[column].textContent;
        });
      });
      expect(tab, `${name} ${way} tabi`).toEqual(order);
      expect((await dots(page)).map(dot => dot.split(':')[0]).sort()).toEqual([...order].sort());
      const before = (await heard(page)).length;
      await play(page).click();
      await expect.poll(async () => (await heard(page)).length - before).toBe(tones.length);
      const sound = (await heard(page)).slice(before);
      expect(sound.map(note => note.midi), `${name} ${way} ääni`).toEqual(tones);
      sound.slice(1).forEach((note, i) => expect(note.at - sound[i].at).toBeCloseTo(60 / 90, 3));
      await play(page).click();
      await expect(play(page)).toContainText('Kuuntele malli');
    }
  }
  expect(errors).toEqual([]);
});

test('soiva sävel etenee otelaudalla ja tabissa samaan tahtiin ja malli päättyy itsestään', async ({ page }) => {
  await open(page);
  await route(page, 'Duuri').click();
  await page.getByLabel('Tempo').selectOption('90');
  await play(page).click();
  const seen: string[] = [];
  await expect.poll(async () => {
    const now = await page.evaluate(() => {
      const board = document.querySelector<HTMLElement>('.arp-board .playing button'), tab = document.querySelector('.arp-tab-playing');
      return board && tab ? 'eBGDAE'[Number(board.dataset.string)] + board.dataset.fret + '=' + tab.textContent : '';
    });
    if (now && seen.at(-1) !== now) seen.push(now);
    return seen;
  }, { intervals: [60], timeout: 8000 }).toEqual(['E5=5', 'A4=4', 'A7=7', 'D7=7']);
  await expect(play(page)).toContainText('Kuuntele malli', { timeout: 4000 });
  await expect(page.locator('.playing, .arp-tab-playing')).toHaveCount(0);
});

for (const number of [2, 3, 4]) {
  test(`taso ${number} ei paljasta piilotettua levossa, soiton aikana, pysäytyksen jälkeen eikä vaihdossa kesken soiton`, async ({ page }) => {
    await open(page);
    await level(page, number).click();
    await expectHidden(page, number);
    const control = number === 4 ? page.locator('.arp-first') : play(page);
    await control.click();
    await expect(control).toContainText('Pysäytä');
    await page.waitForTimeout(700);
    await expectHidden(page, number);
    await control.click();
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

test('taso 3: otelauta ei vieri mallin mukana ja näkyvä alue pysyy samana kaikilla tasoilla', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await open(page);
  const head = () => page.locator('.arp-board thead').textContent();
  const all = await head();
  for (const number of [2, 3]) { await level(page, number).click(); expect(await head()).toBe(all); }
  const left = () => page.locator('.fret-scroll').evaluate(box => box.scrollLeft);
  const before = await left();
  await play(page).click();
  await page.waitForTimeout(2200);
  expect(await left()).toBe(before);
});

test('Näytä ja tarkista palauttaa samalle tasolle, ja itsearvio antaa yhden seuraavan kokeilun', async ({ page }) => {
  await open(page);
  await level(page, 4).click();
  await expect(page.getByText('Soita reitti A ylös.')).toBeVisible();
  const check = page.locator('.arp-check');
  // Näppäimistöllä: Safari ei kohdista hiirellä tai sormella painettua painiketta.
  await check.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.arp-tab')).toBeVisible();
  await expect(check).toBeFocused();
  await check.click();
  await expect(level(page, 4)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.practice-board')).toHaveCount(0);

  await page.getByRole('button', { name: 'En vielä' }).click();
  await expect(page.getByRole('button', { name: 'Jatka tasolla 2' })).toBeVisible();
  await page.getByRole('button', { name: 'Katsoin välillä' }).click();
  await page.getByRole('button', { name: 'Kokeile tasolla 3' }).click();
  await expect(level(page, 3)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('heading', { name: 'A7 · Reitti A' })).toBeFocused();

  await level(page, 4).click();
  await page.getByRole('button', { name: 'Soitin koko reitin katsomatta' }).click();
  await page.getByRole('button', { name: 'Soita alas' }).click();
  await expect(page.getByText('Soita reitti A alas.')).toBeVisible();
  await page.getByRole('button', { name: 'Soitin koko reitin katsomatta' }).click();
  await page.getByRole('button', { name: 'Avaa Reitti B' }).click();
  await expect(page.getByRole('heading', { name: 'A7 · Reitti B', exact: true })).toBeFocused();
  // Ei väitettä hallinnasta, pisteitä eikä tallennusta.
  await expect(page.locator('#arpeggiot')).not.toContainText(/hallitset|pistettä|osaat/i);
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0]);
});

test('yhden sävelen vaihto paljastuu vasta pyynnöstä ja näkyy reitissä B2', async ({ page }) => {
  await open(page);
  await expect(page.getByText(/→ vapaa A-kieli/)).toHaveCount(0);
  await page.getByRole('button', { name: 'Kuule etsittävä korkeus' }).click();
  await expect.poll(async () => (await heard(page)).map(note => note.midi)).toEqual([45]);
  await page.getByRole('button', { name: 'Näytä vaihto' }).click();
  await expect(page.getByText('paksu E-kieli, 5. nauha → vapaa A-kieli.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Avaa Reitti B2' }).click();
  await expect(page.locator('.arp-board')).toHaveAttribute('data-changed', '4:0');
  await expect(page.locator('.arp-changed-note')).toContainText('paksu E-kieli, 5. nauha → vapaa A-kieli');
  await expect(page.locator('.arp-tab thead')).toContainText('vaihtunut paikka');
  expect(await dots(page)).toContain('A0:A/1');
  // B2:ssa vaihtunut paikka ei vuoda tasoille 3–4.
  for (const number of [3, 4]) {
    await level(page, number).click();
    expect(await everything(page)).not.toMatch(/Vaihtunut|→ vapaa/);
    await expect(page.locator('[data-changed]')).toHaveCount(0);
  }
});

test('vertailu näyttää yhdeksän samaa korkeutta kahdesta paikasta vasta pyynnöstä', async ({ page }) => {
  await open(page);
  await expect(page.locator('.arp-compare')).toHaveCount(0);
  await page.getByRole('button', { name: 'Näytä vertailu' }).click();
  await expect(page.locator('.arp-compare tbody tr')).toHaveCount(9);
  await expect(page.locator('.arp-compare tbody th')).toHaveText(['A2', 'C♯3', 'E3', 'G3', 'A3', 'C♯4', 'E4', 'G4', 'A4']);
  await expect(page.locator('.arp-compare tbody tr.arp-same')).toHaveCount(5);
});

test('ääni pysähtyy reitin, suunnan ja tempon vaihtoon, taustalle siirtyessä ja nopeissa painalluksissa', async ({ page }) => {
  await open(page);
  const idle = async () => {
    await expect(play(page)).toContainText('Kuuntele malli');
    await page.waitForTimeout(1200);
    await expect(page.locator('.playing')).toHaveCount(0);
  };
  const start = async () => { await play(page).click(); await expect(page.locator('.playing')).toHaveCount(1); };
  await start(); await route(page, 'Reitti B').click(); await idle();
  await start(); await direction(page, /Alas/).click(); await idle();
  await start(); await page.getByLabel('Tempo').selectOption('75'); await idle();
  await start();
  const stopped = await page.evaluate(() => (window as unknown as { stopped: number }).stopped);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await idle();
  expect(await page.evaluate(() => (window as unknown as { stopped: number }).stopped)).toBeGreaterThan(stopped);
  // Taustalta paluu ei käynnistä ääntä itsestään.
  const before = (await heard(page)).length;
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.waitForTimeout(400);
  expect((await heard(page)).length).toBe(before);
  // Nopeat uusintapainallukset: lopputila on aina joko yksi soiva malli tai hiljaisuus.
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
  await play(page).click();
  await expect(page.getByRole('alert')).toContainText('esti äänentoiston');
  await expect(play(page)).toContainText('Kuuntele malli');
  await page.evaluate(() => { (window as unknown as { blocked: boolean }).blocked = false; });
  await play(page).click();
  await expect(page.getByRole('alert')).toHaveCount(0);
  await expect(play(page)).toContainText('Pysäytä');
});

for (const width of [320, 360, 390]) {
  test(`${width} px: ei sivutason vaakavieritystä ja painikkeet vähintään 44 px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    await open(page);
    for (const name of ['Duuri', 'Reitti A', 'Reitti B', 'Reitti B2']) {
      await level(page, 1).click();
      await route(page, name).click();
      for (const number of [1, 2, 3, 4]) {
        await level(page, number).click();
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `${name} ${number}`).toBeLessThanOrEqual(width);
        await expect(page.locator('.fret-scroll-hint'), `${name} ${number}`).toHaveCount(0);
        const small = await page.locator('.arp button:not([data-string]), .arp select, .arp summary').evaluateAll(list => list
          .map(element => ({ text: element.textContent, box: element.getBoundingClientRect() }))
          .filter(({ box }) => box.width > 0 && (box.width < 44 || box.height < 44)).map(({ text, box }) => `${text} ${box.width}×${box.height}`));
        expect(small).toEqual([]);
      }
    }
  });
}

test('200 %:n teksti 320 px:n leveydellä: sivu rivittyy eikä toiminto katoa', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await open(page);
  for (const number of [1, 2, 3, 4]) {
    await level(page, number).click();
    // Kaksinkertaistetaan jokaisen elementin laskettu tekstikoko. Otelauta ja tabi saavat vierittyä omassa alueessaan.
    await page.evaluate(() => {
      const all = [...document.querySelectorAll<HTMLElement>('main, main *')];
      all.forEach(element => { element.style.fontSize = ''; });
      const sizes = all.map(element => parseFloat(getComputedStyle(element).fontSize));
      all.forEach((element, i) => { element.style.fontSize = sizes[i] * 2 + 'px'; });
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `taso ${number}`).toBeLessThanOrEqual(320);
    await expect(page.locator('.arp-first')).toBeVisible();
  }
});

test('koko kulku onnistuu näppäimistöllä', async ({ page, browserName }) => {
  // Safarin oletus ohittaa painikkeet Tabilla; Alt+Tab kulkee kaikkien kautta.
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  await open(page);
  const press = async (target: ReturnType<Page['locator']>, key = 'Enter') => { await target.focus(); await page.keyboard.press(key); };
  await press(route(page, 'Reitti B'));
  await press(direction(page, /Alas/), 'Space');
  await press(play(page));
  await expect(play(page)).toContainText('Pysäytä');
  await press(play(page), 'Space');
  await expect(play(page)).toContainText('Kuuntele malli');
  await press(page.getByRole('button', { name: /Kokeile vähemmillä merkinnöillä/ }));
  await expect(page.getByRole('heading', { name: 'A7 · Reitti B', exact: true })).toBeFocused();
  // Otsikosta sarkain vie suuntaan ja siitä soittopainikkeeseen.
  await page.keyboard.press(tab);
  await expect(direction(page, /Ylös/)).toBeFocused();
  await page.keyboard.press(tab);
  await page.keyboard.press(tab);
  await expect(play(page)).toBeFocused();
  await press(level(page, 4));
  await press(page.getByRole('button', { name: 'En vielä' }));
  await expect(page.getByRole('button', { name: 'Jatka tasolla 2' })).toBeVisible();
});

test('tason vaihto pitää tasonapit samassa kohdassa näyttöä', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await open(page);
  await page.evaluate(() => scrollTo(0, 380));
  const top = () => level(page, 3).evaluate(button => Math.round(button.getBoundingClientRect().top));
  const before = await top();
  await level(page, 2).evaluate((button: HTMLElement) => button.click());
  expect(Math.abs(await top() - before)).toBeLessThanOrEqual(2);
});

for (const width of [320, 390]) {
  test(`${width} px: otelauta pysyy paikallaan, kun merkintöjä vähennetään tai reitti vaihtuu`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    await open(page);
    const offset = () => page.evaluate(() => Math.round(document.querySelector('.arp-board')!.getBoundingClientRect().top
      - document.querySelector('.arp-levels')!.getBoundingClientRect().top));
    const first = await offset();
    for (const number of [2, 3, 1]) { await level(page, number).click(); expect(await offset(), `taso ${number}`).toBe(first); }
    for (const name of ['Reitti B', 'Reitti B2']) { await route(page, name).click(); expect(await offset(), name).toBe(first); }
  });
}

test('lataus- ja JS-virhe näyttää ymmärrettävän tilan ja paluun', async ({ page }) => {
  await page.route('**/assets/arpeggiot/app.js*', request => request.abort());
  await page.goto('/arpeggiot-prototyyppi.html');
  await expect(page.locator('#arpeggiot')).toContainText('lataus ei onnistunut');
  await expect(page.getByRole('link', { name: /Kitaratreeni: Soinnut/ })).toBeVisible();
});
