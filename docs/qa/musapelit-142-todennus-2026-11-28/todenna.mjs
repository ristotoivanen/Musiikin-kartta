// Issue #142: toistettava vertailu. Aja repon juuresta.
//
//   node docs/qa/musapelit-142-todennus-2026-11-28/todenna.mjs --beta=<hakemisto> --ennen=<hakemisto> [--tulos=<hakemisto>]
//
// Mittaa Musapelit kolmessa puussa: tämä työpuu (korjattu), muuttamaton beta 9600d05 (--beta, sisältää
// PR #147:n) ja PR #147:ää edeltävä 5a89056 (--ennen). Selaimet valitaan muuttujalla SELAIMET
// (oletus "chromium,webkit"); CHROMIUM_POLKU ohittaa Playwrightin oman Chromiumin.
import { chromium, webkit, devices } from '@playwright/test';
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
const root = process.cwd();
if (!arg('beta') || !arg('ennen')) throw new Error('Anna --beta ja --ennen');
const out = resolve(arg('tulos') ?? 'test-results/musapelit-142-todennus');
mkdirSync(out, { recursive: true });

const WIDTHS = [320, 360, 390];
const ROUTES = ['', '#pelit', '#aihe-korva', '#aihe-otelauta', '#aihe-soinnut', '#aihe-kappaleet']
  .map((hash) => '/musapelit.html' + hash);
// root200 = aito 200 % (juurifontti). testi200 = olemassa olevan regression tapa, jossa
// body-teksti kertautuu noin 400 prosenttiin ja rem-mitoitettu teksti on 200 %.
const MODES = {
  100: '',
  root200: 'html { font-size: 200% !important; }',
  testi200: 'html { font-size: 200% !important; } body { font-size: 200%; }',
};
const FONTS = ['oletus', 'DejaVu Sans'];

const servers = [];
async function serve(directory, port) {
  const child = spawn('python3', ['-I', '-m', 'http.server', String(port), '--bind', '127.0.0.1', '--directory', directory],
    { stdio: 'ignore' });
  servers.push(child);
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 100; i += 1) {
    try { if ((await fetch(base + '/musapelit.html')).ok) return base; } catch { /* käynnistyy */ }
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error('Palvelin ei käynnistynyt: ' + directory);
}

async function newContext(browser, device, extra = {}) {
  const phone = { ...devices['iPhone 13'] };
  delete phone.defaultBrowserType;
  const desktop = devices[browser.browserType().name() === 'webkit' ? 'Desktop Safari' : 'Desktop Chrome'];
  return browser.newContext({ ...(device === 'phone' ? phone : desktop), ...extra });
}

async function open(page, url, mode, font) {
  await page.goto(url);
  if (MODES[mode]) await page.addStyleTag({ content: MODES[mode] });
  if (font !== 'oletus') await page.addStyleTag({ content: `html body, html body * { font-family: "${font}" !important; }` });
  await page.evaluate(() => document.fonts.ready);
}

function measure() {
  const vw = document.documentElement.clientWidth;
  const label = (e) => e.tagName.toLowerCase() + (e.classList[0] ? '.' + e.classList[0] : '');
  const shown = (e) => !e.closest('.mode-sr') && e.checkVisibility({ visibilityProperty: true });
  const elements = [...document.body.querySelectorAll('*')].filter(shown);
  const offenders = elements
    .map((e) => ({ e, r: e.getBoundingClientRect() }))
    // Ohituslinkki ym. näkymän ulkopuolelle vasemmalle sijoitetut eivät luo vieritystä.
    .filter(({ r }) => r.width > 0 && r.left >= -0.5 && r.right > vw + 0.5)
    .map(({ e, r }) => ({ element: label(e), left: +r.left.toFixed(1), right: +r.right.toFixed(1) }));
  // Piilotettu tai leikattu sisältö: overflow hidden/clip, jonka sisältö ei mahdu.
  const clipped = elements.filter((e) => {
    const s = getComputedStyle(e);
    return (['hidden', 'clip'].includes(s.overflowX) && e.scrollWidth > e.clientWidth + 1)
      || (['hidden', 'clip'].includes(s.overflowY) && e.scrollHeight > e.clientHeight + 1);
  }).map(label);
  // Tekstirivit näkymän ulkopuolella sekä kesken sanan katkeavat sanat.
  const textOutside = [];
  const broken = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement;
    if (!parent || !shown(parent)) continue;
    for (const match of node.textContent.matchAll(/[^\s\-–]+/g)) {
      const range = document.createRange();
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      const rects = [...range.getClientRects()].filter((r) => r.width > 0.5);
      if (rects.some((r) => r.left >= -0.5 && r.right > vw + 0.5)) textOutside.push(match[0]);
      if (new Set(rects.map((r) => Math.round(r.top))).size > 1) {
        broken.push({ word: match[0], in: parent.closest('.game-filter') ? 'aiherajaus' : label(parent) });
      }
    }
  }
  const outsidePill = [];
  const chips = [...document.querySelectorAll('.game-filter a')].map((a) => {
    const r = a.getBoundingClientRect();
    const radius = Math.min(parseFloat(getComputedStyle(a).borderTopLeftRadius), r.height / 2, r.width / 2);
    const texts = document.createTreeWalker(a, NodeFilter.SHOW_TEXT);
    for (let node = texts.nextNode(); node; node = texts.nextNode()) {
      if (!shown(node.parentElement)) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const t of [...range.getClientRects()].filter((x) => x.width > 0.5)) {
        // Tekstilaatikon ylin ja alin 18 % ovat rivin tyhjää tilaa, eivät merkkejä.
        const inset = t.height * 0.18;
        const outside = [t.left, t.right].some((x) => [t.top + inset, t.bottom - inset].some((y) => Math.hypot(
          x - Math.min(Math.max(x, r.left + radius), r.right - radius),
          y - Math.min(Math.max(y, r.top + radius), r.bottom - radius)) > radius + 0.5));
        if (outside) outsidePill.push(node.textContent.trim());
      }
    }
    return { href: a.getAttribute('href'), x: +r.left.toFixed(1), y: +r.top.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) };
  });
  return {
    vw, scrollWidth: document.documentElement.scrollWidth, offenders: offenders.slice(0, 6),
    clipped: [...new Set(clipped)], textOutside: [...new Set(textOutside)], broken, chips, outsidePill,
  };
}

async function keyboard(browser, base) {
  const context = await newContext(browser, 'desktop', { viewport: { width: 320, height: 800 } });
  const page = await context.newPage();
  await open(page, base + '/musapelit.html', 'root200', 'DejaVu Sans');
  const results = [];
  const isChromium = browser.browserType().name() === 'chromium';
  const hrefs = await page.locator('.game-filter a').evaluateAll((list) => list.map((a) => a.getAttribute('href')));
  if (isChromium) {
    // Aito sarkainkierto: kaikki viisi rajauslinkkiä järjestyksessä.
    const seen = [];
    for (let i = 0; i < 40 && seen.length < hrefs.length; i += 1) {
      await page.keyboard.press('Tab');
      const item = await page.evaluate(() => {
        const e = document.activeElement;
        if (!e?.closest('.game-filter')) return null;
        const r = e.getBoundingClientRect();
        return { href: e.getAttribute('href'), outline: getComputedStyle(e).outlineStyle,
          inView: r.left >= 0 && r.right <= innerWidth + 0.5 && r.top >= 0 && r.bottom <= innerHeight + 0.5 };
      });
      if (item) seen.push(item);
    }
    results.push({ check: 'sarkainjärjestys', ok: JSON.stringify(seen.map((s) => s.href)) === JSON.stringify(hrefs) });
    results.push({ check: 'fokus näkyvissä ja näkymässä', ok: seen.every((s) => s.outline === 'solid' && s.inView), seen });
  }
  for (const href of [...hrefs.slice(1), hrefs[0]]) {
    await page.locator(`.game-filter a[href="${href}"]`).focus();
    await page.keyboard.press('Enter');
    await page.waitForURL((url) => url.hash === href);
    // osiot.js päivittää aria-currentin hashchange-tapahtumassa, joten odotetaan tilaa.
    const ok = await page.locator(`.game-filter a[href="${href}"][aria-current]`)
      .waitFor({ timeout: 5000 }).then(() => true, () => false);
    results.push({ check: `Enter ${href}`, ok });
  }
  await context.close();
  return results;
}

// Jokaisen rajausnäkymän jokainen pelikortti: avaa, varmista kohde, palaa selaimen Takaisin-toiminnolla.
// Jokainen kortti saa oman sivunsa, jotta yhden kohteen virhe tai kaatuminen näkyy oikealla rivillä.
async function navigation(browser, base, device) {
  const context = await newContext(browser, device, { viewport: { width: 320, height: 800 } });
  const results = [];
  for (const hash of ['#pelit', '#aihe-korva', '#aihe-otelauta', '#aihe-soinnut', '#aihe-kappaleet']) {
    const list = await context.newPage();
    await list.goto(base + '/musapelit.html' + hash);
    const hrefs = await list.locator(`${hash} .game-card`).evaluateAll((cards) => cards.map((c) => c.getAttribute('href')));
    await list.close();
    for (const [i, href] of hrefs.entries()) {
      const page = await context.newPage();
      const failures = [];
      page.on('pageerror', (error) => failures.push(error.message));
      page.on('crash', () => failures.push('sivu kaatui'));
      let phase = 'Musapelit';
      let heading;
      try {
        await open(page, base + '/musapelit.html' + hash, 'root200', 'DejaVu Sans');
        const card = page.locator(`${hash} .game-card`).nth(i);
        const target = new URL(href, base + '/musapelit.html');
        const path = (url) => url.pathname.replace(/index\.html$/, '');
        phase = 'avaus';
        if (device === 'phone') await card.tap(); else await card.click();
        await page.waitForURL((url) => path(url) === path(target));
        heading = (await page.locator('h1:visible').first().textContent())?.trim();
        phase = 'paluu';
        await page.goBack();
        await page.waitForURL((url) => url.pathname === '/musapelit.html' && url.hash === hash);
        await page.locator(`${hash} .game-card`).nth(i).waitFor({ state: 'visible' });
        phase = 'valmis';
      } catch (error) {
        failures.push(error.message.split('\n')[0]);
      }
      results.push({ hash, href, heading, phase, ok: phase === 'valmis' && Boolean(heading) && failures.length === 0, failures });
      await page.close().catch(() => {});
    }
  }
  await context.close();
  return results;
}

const variants = [
  { name: 'korjattu', base: await serve(root, 8811) },
  { name: 'beta', base: await serve(resolve(arg('beta')), 8812) },
  { name: 'ennen', base: await serve(resolve(arg('ennen')), 8813) },
];

const report = { measurements: [], accessibility: [], keyboard: [], navigation: [] };
const problems = [];
const expect = (ok, text) => { if (!ok) problems.push(text); };
try {
  for (const name of (process.env.SELAIMET ?? 'chromium,webkit').split(',')) {
    const type = { chromium, webkit }[name];
    const executablePath = name === 'chromium' ? process.env.CHROMIUM_POLKU : undefined;
    const browser = await type.launch(executablePath ? { executablePath } : {});
    console.log(`\n### ${name} ${browser.version()}`);
    for (const variant of variants) {
      for (const device of ['desktop', 'phone']) {
        const context = await newContext(browser, device);
        const page = await context.newPage();
        for (const font of FONTS) for (const width of WIDTHS) for (const mode of Object.keys(MODES)) for (const route of ROUTES) {
          await page.setViewportSize({ width, height: 800 });
          // about:blank välissä, jotta pelkkä ankkurinvaihto ei säilytä edellisen mittauksen tyylejä.
          await page.goto('about:blank');
          await open(page, variant.base + route, mode, font);
          report.measurements.push({ browser: name, variant: variant.name, device, font, width, mode, route, ...(await page.evaluate(measure)) });
          if (width === 320 && mode === 'root200' && font === 'DejaVu Sans' && route.endsWith('#aihe-korva')) {
            await page.locator('.game-filter').screenshot({ path: `${out}/${name}-${device}-${variant.name}.png` });
          }
        }
        await page.setViewportSize({ width: 320, height: 800 });
        await page.goto('about:blank');
        await open(page, variant.base + '/musapelit.html#aihe-korva', 'root200', 'DejaVu Sans');
        report.accessibility.push({ browser: name, variant: variant.name, device,
          snapshot: await page.getByRole('navigation', { name: 'Rajaa pelit aiheen mukaan' }).ariaSnapshot() });
        await context.close();
      }
    }
    report.keyboard.push(...(await keyboard(browser, variants[0].base)).map((r) => ({ browser: name, ...r })));
    // Navigointi myös muuttamattomalla betalla, jotta mahdollinen virhe voidaan erottaa korjauksesta.
    for (const variant of variants.slice(0, 2)) for (const device of ['desktop', 'phone']) {
      report.navigation.push(...(await navigation(browser, variant.base, device))
        .map((r) => ({ browser: name, variant: variant.name, device, ...r })));
    }
    await browser.close();

    const of = (v) => report.measurements.filter((r) => r.browser === name && r.variant === v);
    for (const variant of variants) {
      const rows = of(variant.name);
      const overflow = rows.filter((r) => r.scrollWidth > r.width);
      const count = (key) => rows.filter((r) => r[key].length).length;
      const small = rows.filter((r) => r.chips.some((c) => c.h < 44 || c.x < -0.5 || c.x + c.w > r.width + 0.5)).length;
      const words = new Map();
      for (const r of rows) for (const b of r.broken.filter((x) => x.in === 'aiherajaus')) words.set(b.word, (words.get(b.word) ?? 0) + 1);
      console.log(`${variant.name}: ${rows.length} mittausta; scrollWidth-ylityksiä ${overflow.length}; ylittäviä elementtejä ${count('offenders')}; `
        + `leikattua sisältöä ${count('clipped')}; tekstiä näkymän ulkopuolella ${count('textOutside')}; `
        + `rajauslinkki < 44 px tai näkymän yli ${small}; teksti pillerin reunan yli ${count('outsidePill')}; `
        + `rajauksen katkenneet sanat ${JSON.stringify(Object.fromEntries(words))}`);
      for (const r of overflow) console.log(`   ${r.device} [${r.font}] ${r.width}px ${r.mode} ${r.route} → ${r.scrollWidth}px ${JSON.stringify(r.offenders[0])}`);
      if (variant.name === 'korjattu') {
        expect(!overflow.length && !count('offenders') && !count('clipped') && !count('textOutside') && !small
          && !count('outsidePill') && !words.size, `${name}: korjatussa puussa löydöksiä`);
      }
      if (name === 'chromium' && variant.name === 'beta') expect(words.has('04'), 'beta: numeron katkeaminen ei toistunut');
      if (name === 'chromium' && variant.name === 'ennen') expect(overflow.length, 'ennen: vaakavieritys ei toistunut');
    }
    // Korjattu vs. beta: normaalikoon asettelu, rajauksen ulkopuoliset rivitykset ja saavutettavuuspuu.
    const beta = of('beta');
    let layout = 0; let elsewhere = 0;
    of('korjattu').forEach((r, i) => {
      if (r.mode === '100' && JSON.stringify(r.chips) !== JSON.stringify(beta[i].chips)) layout += 1;
      const rest = (x) => JSON.stringify(x.broken.filter((b) => b.in !== 'aiherajaus'));
      if (rest(r) !== rest(beta[i])) elsewhere += 1;
    });
    console.log(`korjattu vs. beta: 100 %:n rajauslinkkien geometria eroaa ${layout} mittauksessa; rivitys muualla eroaa ${elsewhere}`);
    expect(!layout, `${name}: normaalikoon asettelu muuttui`);
    expect(!elsewhere, `${name}: rivitys muuttui rajauksen ulkopuolella`);
    const others = [...new Set(of('korjattu').filter((r) => r.mode === 'root200')
      .flatMap((r) => r.broken.filter((b) => b.in !== 'aiherajaus').map((b) => b.word)))];
    console.log(`pelikorteissa aidolla 200 %:lla kesken sanan katkeavat (ennallaan betaan nähden): ${others.join(', ')}`);
    const tree = (v) => JSON.stringify(report.accessibility.filter((a) => a.browser === name && a.variant === v).map((a) => a.snapshot));
    console.log(`saavutettavuuspuu (aiherajaus) korjattu = beta: ${tree('korjattu') === tree('beta')}`);
    expect(tree('korjattu') === tree('beta'), `${name}: saavutettavuuspuu muuttui`);
    console.log(report.accessibility.find((a) => a.browser === name && a.variant === 'korjattu').snapshot);
    const nav = (v) => report.navigation.filter((r) => r.browser === name && r.variant === v);
    for (const [title, mine] of [['näppäimistö', report.keyboard.filter((r) => r.browser === name)],
      ['pelikorttien navigointi (korjattu)', nav('korjattu')], ['pelikorttien navigointi (beta)', nav('beta')]]) {
      const failed = mine.filter((r) => !r.ok);
      console.log(`${title}: ${mine.length - failed.length}/${mine.length} läpi`);
      for (const f of failed) { console.log('   ' + JSON.stringify(f)); problems.push(`${name}: ${title}`); }
    }
  }
} finally {
  for (const child of servers) child.kill();
  writeFileSync(`${out}/mittaukset.json`, JSON.stringify(report, null, 1));
}
console.log(problems.length ? `\nPOIKKEAMAT: ${[...new Set(problems)].join('; ')}` : '\nEi poikkeamia.');
process.exitCode = problems.length ? 1 : 0;
