import { expect, test, type Page } from '@playwright/test';
import { mountBetaGuide } from './helpers/otelautaopas-beta';

// Työpaketti B (#225): tuotantojulkaisua edeltävän vakautuksen regressiot. Tiedosto ajetaan Chromiumissa,
// WebKitissä ja Firefoxissa, joten testit eivät tarvitse ääntä, mikrofonia eikä CDP-yhteyttä.
// Juurisyyt ja mittaukset: docs/qa/vakautus-225-b/raportti.md

const expandTopics = async (page: Page) => {
  const toggle = page.locator('#topic-toggle');
  if (await toggle.getAttribute('aria-expanded') !== 'true') await toggle.click();
};
const text200 = (page: Page) => page.addStyleTag({ content: 'html { font-size: 200% !important; }' });

test.describe('Osoitteen päivitysraja (#222, havainto 2)', () => {
  // Safari hylkää yli 100 history.replaceState-kutsua 10 sekunnissa. Testi estää kutsut kaikissa selaimissa.
  const blockUrlUpdates = (page: Page) => page.addInitScript(() => {
    const original = history.replaceState.bind(history);
    const state = { blocked: false, calls: 0 };
    (window as unknown as { __url: typeof state }).__url = state;
    history.replaceState = (...args: Parameters<typeof original>) => {
      state.calls++;
      if (state.blocked) throw new DOMException('Attempt to use history.replaceState() more than 100 times per 10 seconds', 'SecurityError');
      original(...args);
    };
  });
  const setBlocked = (page: Page, blocked: boolean) => page.evaluate(value => {
    const state = (window as unknown as { __url: { blocked: boolean; calls: number } }).__url;
    state.blocked = value;
    state.calls = 0;
  }, blocked);

  test('seiskasoinnun juurikieli ja otelauta vaihtuvat, vaikka selain estää osoitteen päivityksen', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await blockUrlUpdates(page);
    await page.goto('/otelautaharjoittelija.html?toonikka=G&sointu=maj7#soinnut');
    const forms = page.getByRole('group', { name: 'Ote', exact: true });
    const title = page.locator('#selection-title');
    await expect(title).toHaveText('Gmaj7 · E-juurinen ote');
    await setBlocked(page, true);

    await forms.getByRole('button', { name: 'A-juurinen' }).click();
    await expect(title).toHaveText('Gmaj7 · A-juurinen ote');
    await expect(forms.getByRole('button', { name: 'A-juurinen' })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#chord-help')).toContainText('x 10 12 11 12 x');
    await page.getByRole('combobox', { name: 'Soinnun perussävel' }).selectOption({ label: 'A♭' });
    await expect(title).toHaveText('A♭maj7 · A-juurinen ote');
    await expect(page.locator('#selection-notes')).toHaveText('Sointusävelet: A♭ · C · E♭ · G');
    expect(errors).toEqual([]);

    // Kun raja väistyy, osoite vastaa näkymää ilman uutta painallusta, ja uudelleenlataus palauttaa saman otteen.
    await setBlocked(page, false);
    await expect(page).toHaveURL(/ote=a-juurinen/);
    await expect(page).toHaveURL(/toonikka=A%E2%99%AD/);
    await page.reload();
    await expect(title).toHaveText('A♭maj7 · A-juurinen ote');
  });

  test('Otelautaoppaan BETA-näkymä piirtyy, vaikka selain estää osoitteen päivityksen', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await blockUrlUpdates(page);
    await mountBetaGuide(page);
    await page.goto('/otelautaopas-beta.html');
    const root = (pc: number) => page.locator(`#beta-roots [data-root="${pc}"]`);
    await setBlocked(page, true);
    for (const [pc, name] of [[7, 'G'], [2, 'D'], [4, 'E']] as const) {
      await root(pc).click();
      await expect(root(pc)).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#selection-title')).toHaveText(new RegExp(`^${name}\\b`));
    }
    expect(errors).toEqual([]);

    // Yksi painallus päivittää osoitteen enintään kerran: kaksinkertainen päivitys puolitti Safarin rajan.
    await setBlocked(page, false);
    await expect(page).toHaveURL(/toonikka=E/);
    await setBlocked(page, false);
    await root(0).click();
    await expect(page).toHaveURL(/toonikka=C/);
    expect(await page.evaluate(() => (window as unknown as { __url: { calls: number } }).__url.calls)).toBe(1);
  });

  for (const view of ['asteikot', 'oktaavit', 'soinnut']) {
    test(`Perus-tasolle siirtyminen tallentaa näkyvän valinnan kerran (${view})`, async ({ page }) => {
      await blockUrlUpdates(page);
      await mountBetaGuide(page);
      await page.goto(`/otelautaopas-beta.html?toonikka=A%E2%99%AD&asteikko=dorian&taso=laaja#${view}`);
      const basic = page.getByRole('button', { name: 'Perus', exact: true });
      const advanced = page.getByRole('button', { name: 'Laaja', exact: true });
      const root = page.locator('#beta-roots button[data-root="7"]');
      await expect(advanced).toHaveAttribute('aria-pressed', 'true');
      await setBlocked(page, false);

      await basic.click();
      await expect(basic).toHaveAttribute('aria-pressed', 'true');
      await expect(root).toHaveAttribute('aria-pressed', 'true');
      const url = new URL(page.url());
      expect(url.hash).toBe(`#${view}`);
      expect(url.searchParams.get('toonikka')).toBe('G');
      expect(url.searchParams.get('asteikko')).toBe('mp');
      expect(url.searchParams.has('taso')).toBe(false);
      expect(await page.evaluate(() => (window as unknown as { __url: { calls: number } }).__url.calls)).toBe(1);

      await page.reload();
      await expect(basic).toHaveAttribute('aria-pressed', 'true');
      await expect(root).toHaveAttribute('aria-pressed', 'true');
    });
  }
});

test.describe('Paluu etusivun aihekorttiin (#222, havainto 3)', () => {
  // WebKit vierittää osoitteen ankkuriin vielä noin 60 ms kortin palauttamisen jälkeen. Testi tekee saman kaikissa selaimissa.
  const lateAnchorScroll = (page: Page) => page.addInitScript(() => {
    addEventListener('pageshow', () => setTimeout(() => document.getElementById('aihe-kitara')?.scrollIntoView(), 80));
  });

  test('fokusoitu kortti pysyy näkyvissä, vaikka selain vierittää ankkuriin paluun jälkeen', async ({ page }) => {
    await lateAnchorScroll(page);
    await page.setViewportSize({ width: 390, height: 664 });
    await page.goto('/index.html#aihe-kitara');
    await expandTopics(page);
    const card = page.locator('#aihe-kappaleet');
    await card.press('Enter');
    await expect(page).toHaveURL('/oppi/kappaleet/index.html');
    await page.goBack();
    await expect(page).toHaveURL('/index.html#aihe-kitara');
    await expect(card).toBeFocused();
    await page.waitForTimeout(400);
    await expect(card).toBeInViewport({ ratio: .95 });
  });

  test('käyttäjän oma vieritys paluun jälkeen jää voimaan', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 664 });
    await page.goto('/index.html');
    await expandTopics(page);
    const card = page.locator('#aihe-kappaleet');
    await card.press('Enter');
    await expect(page).toHaveURL('/oppi/kappaleet/index.html');
    await page.goBack();
    await expect(card).toBeFocused();
    await page.evaluate(() => {
      window.dispatchEvent(new WheelEvent('wheel', { deltaY: -100 }));
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(200);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });
});

test.describe('Historia ja suorat osoitteet (#222, havainnot 1 ja 4)', () => {
  test('teoriaopas: Takaisin, sivun lataus uudelleen ja Eteenpäin', async ({ page }) => {
    await page.goto('/book/index.html');
    await page.locator('#kokonaisuus-1 summary').click();
    await page.locator('[data-part="osa-1"] a').click();
    await expect(page).toHaveURL(/\/book\/osa-1\.html$/);
    await page.locator('#pulssi-ja-komppi .done-toggle').click();
    await page.goBack();
    await expect(page).toHaveURL(/\/book\/index\.html$/);
    // Selaimen oma uudelleenlataus. Playwrightin page.reload() hukkaa Firefoxissa eteenpäin-historian myös tyhjällä sivulla.
    await page.evaluate(() => {
      (window as unknown as { __before: boolean }).__before = true;
      location.reload();
    });
    await page.waitForFunction(() => !(window as unknown as { __before?: boolean }).__before && document.readyState === 'complete');
    await expect(page.locator('#jatka')).toContainText('Seuraavana luku 2 · Neljä otetta ja ensimmäinen kappale');
    await page.goForward();
    await expect(page).toHaveURL(/\/book\/osa-1\.html$/);
    await expect(page.locator('#pulssi-ja-komppi .done-toggle')).toHaveAttribute('aria-pressed', 'true');
  });

  test('Ensikeikan harjoitus avautuu suorasta osoitteesta ja säilyy uudelleenlatauksessa', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('musiikin-kartta:ensikeikka', JSON.stringify({ version: 1, completed: [1, 2, 3, 4, 5] })));
    await page.goto('/pelit/ensikeikka/#harjoitus-3');
    for (let round = 0; round < 2; round++) {
      await expect(page).toHaveURL(/#harjoitus-3$/);
      await expect(page.getByRole('heading', { name: 'Kappale 3 – Melodia löytää perille' })).toBeVisible();
      await expect(page.getByText('Ensikeikka · Harjoittelu')).toBeVisible();
      await page.reload();
    }
    expect(await page.evaluate(() => localStorage.getItem('musiikin-kartta:ensikeikka'))).toBe('{"version":1,"completed":[1,2,3,4,5]}');
  });

  test('L4: Ensikeikan nollaus näkyy auki olevassa välilehdessä', async ({ page, context }) => {
    const path = '/pelit/ensikeikka/#keikkalista';
    const key = 'musiikin-kartta:ensikeikka';
    await page.goto(path);
    await page.evaluate(k => localStorage.setItem(k, JSON.stringify({ version: 1, completed: [1, 2, 6] })), key);
    await page.reload();
    const second = await context.newPage();
    try {
      await second.goto(path);
      await expect(second.getByText('1 / 4 kappaletta suoritettu')).toBeVisible();
      page.once('dialog', dialog => dialog.accept());
      await page.getByRole('button', { name: 'Aloita alusta' }).click();
      await expect(second.getByText('0 / 4 kappaletta suoritettu')).toBeVisible();
      await second.reload();
      await expect(second.getByText('0 / 5 kappaletta suoritettu')).toBeVisible();
      expect(await second.evaluate(k => localStorage.getItem(k), key)).toBeNull();
    } finally {
      await second.close();
    }
  });
});

test('L4.2: kaksi auki olevaa välilehteä säilyttää lukumerkinnät ja poiston', async ({ page, context }) => {
  const key = 'musiikin-kartta:luvut';
  const other = await context.newPage();
  const url = '/book/osa-1.html';
  await Promise.all([page.goto(url), other.goto(url)]);
  const first = page.locator('#pulssi-ja-komppi .done-toggle');
  const second = other.locator('#sointukierrot .done-toggle');
  await expect(first).toHaveAttribute('aria-pressed', 'false');
  await expect(second).toHaveAttribute('aria-pressed', 'false');

  // Käynnistä molemmat DOM-tapahtumat myös silloin, kun testiselaimessa on vain yksi aktiivinen ikkuna.
  await Promise.all([first.dispatchEvent('click'), second.dispatchEvent('click')]);
  const status = (tab: typeof page, id: string) => tab.evaluate(k => localStorage.getItem(k), key + ':v1:' + id);
  await expect.poll(() => status(page, 'pulssi-ja-komppi')).toBe('1');
  await expect.poll(() => status(other, 'sointukierrot')).toBe('1');
  await expect(first).toHaveAttribute('aria-pressed', 'true');
  await expect(second).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#sointukierrot .done-toggle')).toHaveAttribute('aria-pressed', 'true');
  await expect(other.locator('#pulssi-ja-komppi .done-toggle')).toHaveAttribute('aria-pressed', 'true');

  await first.click();
  await expect(other.locator('#pulssi-ja-komppi .done-toggle')).toHaveAttribute('aria-pressed', 'false');
  // Historiallinen välilehti kirjoittaa vanhan listan uudelleen omasta muististaan.
  await other.evaluate(k => localStorage.setItem(k, JSON.stringify(['pulssi-ja-komppi'])), key);
  await page.reload();
  await expect(first).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#sointukierrot .done-toggle')).toHaveAttribute('aria-pressed', 'true');
});

test.describe('Kaksoisnapautuszoom (#210)', () => {
  const pages = [
    '/index.html', '/kitaratreeni.html', '/otelautaharjoittelija.html', '/otelautaopas-beta.html', '/savelverkko.html',
    '/sointipaja-prototyyppi.html', '/riffikaiku.html?tila=peli', '/kitaraharjoittelija.html', '/pelit/ensikeikka/index.html#keikkalista',
    '/book/osa-2.html', '/book/osa-7.html',
    '/oppi/kitara/index.html', '/oppi/rytmi/index.html', '/oppi/savelnimet/index.html', '/oppi/otelauta/index.html', '/oppi/soinnut/index.html',
    '/oppi/korva/mika-aste-soi.html', '/oppi/asteikot/etsi-puoliaskeleet.html', '/oppi/kappaleet/mika-sointu-tulee.html',
  ];
  for (const path of pages) {
    test(`${path}: ohjaimet eivät zoomaa, sivu ja nipistys säilyvät`, async ({ page }) => {
      if (path === '/otelautaopas-beta.html') await mountBetaGuide(page);
      await page.goto(path);
      await expect(page.locator('h1').first()).toBeVisible();
      await page.evaluate(() => document.querySelectorAll('details').forEach(details => { details.open = true; }));
      const result = await page.evaluate(() => {
        const action = (element: Element) => getComputedStyle(element).touchAction;
        const controls = [...document.querySelectorAll('button, summary, select, label:has(input), [role="button"]')].filter(element => element.checkVisibility());
        return {
          count: controls.length,
          // Pysäyttävä arvo (none tai pinch-zoomin poistava pan-x/pan-y) ohjaimessa estäisi myös nipistyksen.
          wrong: controls.filter(element => action(element) !== 'manipulation').map(element => `${action(element)}: ${element.outerHTML.slice(0, 80)}`),
          page: [document.documentElement, document.body, document.querySelector('main')].map(element => element && action(element)),
          viewport: document.querySelector('meta[name="viewport"]')!.getAttribute('content'),
        };
      });
      expect(result.count).toBeGreaterThan(0);
      expect(result.wrong).toEqual([]);
      expect(result.page.every(value => value === null || value === 'auto')).toBe(true);
      expect(result.viewport).not.toMatch(/user-scalable|maximum-scale|minimum-scale/);
    });
  }
});

test.describe('Suurennettu teksti kapealla näytöllä', () => {
  /** Tekstille jäävä leveys kirjasinkoon kerrannaisina. Ei riipu käytetystä fontista. */
  const roomInEm = (page: Page, selector: string) => page.locator(selector).evaluateAll(elements => elements
    .filter(element => element.checkVisibility())
    .map(element => {
      const style = getComputedStyle(element);
      const room = element.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      return Math.round(room / parseFloat(style.fontSize) * 10) / 10;
    }));
  const openAll = (page: Page) => page.evaluate(() => document.querySelectorAll('details').forEach(details => { details.open = true; }));

  for (const [width, zoomed] of [[320, true], [360, true], [390, true], [195, false]] as const) {
    const label = zoomed ? `${width} px / 200 %` : `${width} px (390 px:n näyttö, 200 %:n sivuzoom)`;

    test(`etusivun aihekorttien otsikot ja kuvaukset pysyvät luettavina ${label}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/index.html');
      await expandTopics(page);
      if (zoomed) await text200(page);
      const title = await roomInEm(page, '.topic-title');
      const description = await roomInEm(page, '.topic-description');
      expect(title).toHaveLength(8);
      // Ennen korjausta 0–0,8 em: yksi kirjain riviä kohti, ja yksi kortti oli yli 4 000 px korkea.
      expect(Math.min(...title)).toBeGreaterThanOrEqual(4.5);
      expect(Math.min(...description)).toBeGreaterThanOrEqual(5);
      const overlap = await page.locator('.topic-card').evaluateAll(cards => cards.flatMap(card => {
        const box = (selector: string) => card.querySelector(selector)!.getBoundingClientRect();
        const icon = box('.topic-icon-box'), arrow = box('.topic-arrow'), title = box('.topic-title'), details = box('.topic-details');
        const own = card.getBoundingClientRect();
        // Teksti ei jää kuvakkeen tai nuolen alle, kumpikin asettelu kelpaa: vierekkäin tai päällekkäin riveillä.
        const clear = (a: DOMRect, b: DOMRect) => a.right <= b.left + 1 || b.right <= a.left + 1 || a.bottom <= b.top + 1 || b.bottom <= a.top + 1;
        return clear(icon, title) && clear(icon, details) && clear(arrow, title) && clear(arrow, details)
          && details.top >= title.bottom - 1 && details.bottom <= own.bottom + 1 ? [] : [card.id];
      }));
      expect(overlap).toEqual([]);
    });

    test(`Knoppitiedon otsikolla, Rytmin ruudukolla ja taputuskuvion nimellä on tilaa ${label}`, async ({ page }) => {
      test.setTimeout(60_000);
      await page.setViewportSize({ width, height: 800 });
      const check = async (path: string, selector: string, minimum: number) => {
        await page.goto(path);
        if (zoomed) await text200(page);
        await openAll(page);
        const room = await roomInEm(page, selector);
        expect(room.length, path).toBeGreaterThan(0);
        expect(Math.min(...room), `${path} ${selector}`).toBeGreaterThanOrEqual(minimum);
      };
      for (const path of ['/oppi/soinnut/kuule-ja-kokoa-sointu.html', '/oppi/otelauta/kuule-oktaavi.html', '/oppi/rytmi/loyda-pulssi-ja-ykkonen.html']) {
        await check(path, '.study-knoppi-sisalto > h3:first-child', 2.5);
      }
      await check('/oppi/rytmi/hiljaisuus-kuuluu-rytmiin.html', '.rytmi-isku-teko', 2);
      await check('/oppi/rytmi/index.html', '.rytmi-isku-teko', 2);
      await check('/oppi/kitara/index.html', '#clap-all', 3);
    });
  }

  for (const width of [320, 360, 390]) {
    test(`sivut eivät vieri vaakasuunnassa ${width} px / 200 %`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      for (const path of [
        '/index.html', '/oppi/kitara/index.html', '/oppi/rytmi/index.html', '/oppi/rytmi/loyda-pulssi-ja-ykkonen.html',
        '/oppi/rytmi/valmistaudu-seuraavaan-osaan.html', '/oppi/otelauta/otelauta.html', '/oppi/soinnut/index.html', '/oppi/kitara/sointukierrot.html', '/book/sanasto.html',
      ]) {
        await page.goto(path);
        await text200(page);
        await openAll(page);
        expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(width);
      }
    });
  }

  // WebKit jättää media queryt vanhaan leveyteen, jos sivulla on container-type-säiliö ja vw-mittoja sen ulkopuolella.
  // Siksi puhelimen kääntäminen voi rikkoa asettelun, vaikka sivu latautuisi oikein kummassakin asennossa.
  for (const path of ['/index.html', '/oppi/kitara/index.html', '/oppi/rytmi/index.html', '/oppi/soinnut/index.html', '/oppi/soinnut/sointukierto-ja-asteet.html']) {
    test(`${path}: asettelu vaihtuu, kun puhelin käännetään`, async ({ page }) => {
      const layout = () => page.evaluate(() => ['.site-top', 'main', 'h1'].map(selector => {
        const box = document.querySelector(selector)?.getBoundingClientRect();
        return box ? [Math.round(box.left), Math.round(box.width), selector === 'main' ? 0 : Math.round(box.height)] : null;
      }));
      const sizes = [{ width: 390, height: 844 }, { width: 844, height: 390 }, { width: 1280, height: 800 }];
      const fresh = [];
      for (const size of sizes) {
        await page.setViewportSize(size);
        await page.goto(path);
        await openAll(page);
        fresh.push(await layout());
      }
      await page.setViewportSize(sizes[0]);
      await page.goto(path);
      await openAll(page);
      for (const index of [1, 0, 2, 0]) {
        await page.setViewportSize(sizes[index]);
        await expect.poll(layout, `${sizes[index].width} px`).toEqual(fresh[index]);
      }
    });
  }

  test('korvaharjoituksen tasovalinta mahtuu näyttöön 320 px / 200 %', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto('/book/osa-7.html');
    await text200(page);
    const selects = page.locator('.et-level select');
    await expect(selects).toHaveCount(3);
    for (const box of await selects.evaluateAll(list => list.map(select => select.getBoundingClientRect().right))) {
      expect(box).toBeLessThanOrEqual(320);
    }
  });
});
