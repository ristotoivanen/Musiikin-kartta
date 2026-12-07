// SIM-225.2: toistettavat kokeet UUSI-01.6:n uusille havainnoille S2-01, S2-02 ja S2-04 sekä tallennusnäkymän näyttökoot.
//
//   node havainnot.mjs JULKAISU chromium|webkit [TULOSHAKEMISTO]
//
// JULKAISU on kokoa-julkaisu.py:n tuottama A- tai B-hakemisto. Skripti ajetaan A:n tai B:n työpuusta (node_modules/playwright).
// Jokainen koe tulostaa JSON-rivin: toistuu = true tarkoittaa, että havaittu poikkeama esiintyy tällä julkaisulla ja selaimella.
// Keinotekoiset virheet (Storage.setItem -> QuotaExceededError) asennetaan addInitScriptillä; ne eivät ole selaimen vikoja.
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { chromium, webkit } from 'playwright';

const [dir, engine = 'chromium', out = '.'] = process.argv.slice(2);
if (!dir || !{ chromium, webkit }[engine]) throw new Error('Anna julkaisuhakemisto ja chromium tai webkit.');
const root = resolve(dir);
const origin = 'https://audit.test';
const key = 'musiikin-kartta:harjoittelu';
const trainer = '/kitaraharjoittelija.html?vanha=1&kielet=6&alku=0&loppu=0';
const types = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json' };
const emit = (koe, tulos) => console.log(JSON.stringify({ selain: engine, julkaisu: root.split('/').pop(), koe, ...tulos }));
await mkdir(out, { recursive: true });

async function context(browser, viewport = { width: 390, height: 844 }) {
  const ctx = await browser.newContext({ viewport });
  ctx.setDefaultTimeout(15_000);
  await ctx.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort('blockedbyclient');
    const file = resolve(root, '.' + decodeURIComponent(url.pathname));
    if (!file.startsWith(root + '/')) return route.abort();
    try { return await route.fulfill({ contentType: types[extname(file)] ?? 'application/octet-stream', body: await readFile(file) }); }
    catch { return route.fulfill({ status: 404, body: '' }); }
  });
  await ctx.addInitScript(k => {
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (this === window.localStorage && name === k && window.sessionStorage.getItem('__kiintio') === '1') throw new DOMException('Koe: tallennustila täynnä', 'QuotaExceededError');
      return set.call(this, name, value);
    };
  }, key);
  return ctx;
}

async function page(ctx) {
  const p = await ctx.newPage();
  p.dialogs = [];
  p.on('dialog', d => { p.dialogs.push(d.message()); void d.accept(); });
  await p.goto(origin + trainer);
  await p.getByRole('button', { name: /^Aloita (harjoitus|uusi kierros)$/ }).waitFor();
  return p;
}

async function answer(p) {
  await p.getByRole('button', { name: /^Aloita (harjoitus|uusi kierros)$/ }).click();
  const fb = p.getByTestId('feedback');
  for (const s of [5, 4, 3, 2, 1, 0]) {
    await p.locator(`.practice-board button[data-string="${s}"][data-fret="0"]`).click();
    if (/Oikein/.test(await fb.innerText().catch(() => ''))) break;
  }
  await p.getByRole('button', { name: 'Lopeta harjoitus' }).click();
  await p.evaluate(k => navigator.locks.request(k, () => undefined), key);
}

async function settings(p) {
  const d = p.locator('details:has(> summary:text-is("Varmuuskopio ja tietojen poisto"))');
  if (!await d.evaluate(n => n.open)) await p.getByText('Varmuuskopio ja tietojen poisto', { exact: true }).click();
}

const journal = p => p.evaluate(k => new Promise(res => {
  const o = indexedDB.open('musiikin-kartta:tallennusjarjestys');
  o.onsuccess = () => { const db = o.result; const q = db.transaction('writes').objectStore('writes').get(k); q.onsuccess = () => { db.close(); res(q.result); }; };
}), key);
const count = raw => raw ? (JSON.parse(raw).recent ?? []).length : null;
const note = p => p.getByTestId('progress-note').innerText().catch(() => null);

const browser = await { chromium, webkit }[engine].launch({ args: engine === 'chromium' ? ['--mute-audio'] : [] });
try {
  // S2-01: nollauksen "peili odottaa" -ilmoitus jää näkyviin, vaikka Tarkista selaintallennus uudelleen korjasi peilin.
  {
    const ctx = await context(browser); const p = await page(ctx);
    await answer(p); await settings(p);
    await p.evaluate(() => sessionStorage.setItem('__kiintio', '1'));
    await p.getByRole('button', { name: 'Poista harjoitustulokset' }).click();
    await p.getByTestId('progress-note').filter({ hasText: 'selaintietokannasta' }).waitFor();
    const before = await note(p);
    await p.evaluate(() => sessionStorage.removeItem('__kiintio'));
    await p.getByRole('button', { name: 'Tarkista selaintallennus uudelleen' }).click();
    await p.getByRole('button', { name: 'Tarkista selaintallennus uudelleen' }).waitFor({ state: 'detached' });
    const j = await journal(p);
    const mirror = await p.evaluate(k => localStorage.getItem(k), key);
    const after = await note(p);
    emit('S2-01', { toistuu: mirror === j.confirmed.raw && /ei voitu vielä päivittää/.test(after ?? ''),
      peiliKorjattu: mirror === j.confirmed.raw, tuloksiaPeilissa: count(mirror), ilmoitusEnnen: before, ilmoitusJalkeen: after,
      tarkistaPainikeNakyvissa: await p.getByRole('button', { name: 'Tarkista selaintallennus uudelleen' }).count() });
    await p.screenshot({ path: join(out, `S2-01-${engine}.png`), fullPage: true });
    await ctx.close();
  }
  // S2-02: tuntemattoman version kopio ei poistu nollauksessa, jos peili on yhä tuntematon (a) tai tuloksia ei ole (b).
  for (const withResult of [true, false]) {
    const ctx = await context(browser); const p = await page(ctx);
    if (withResult) await answer(p);
    await p.evaluate(k => localStorage.setItem(k, JSON.stringify({ version: 99, recent: [{ id: 'uusi-versio', ms: 1 }] })), key);
    await p.reload(); await p.getByRole('button', { name: /^Aloita (harjoitus|uusi kierros)$/ }).waitFor();
    if (!withResult) await answer(p).catch(() => {}); // vastaus vahvistuu IDB:hen ja tallettaa tuntemattoman peilin kopioksi
    await settings(p);
    const reset = p.getByRole('button', { name: 'Poista harjoitustulokset' });
    let disabledBeforeReset = await reset.isDisabled();
    if (!withResult) {
      // (b) ilman tuloksia: poista ensin tulokset kerran, jolloin jäljelle jää vain kopio ja painike poistuu käytöstä
      if (!disabledBeforeReset) { await reset.click(); await p.waitForTimeout(800); }
      disabledBeforeReset = await reset.isDisabled();
    } else {
      await reset.click(); await p.waitForTimeout(800);
    }
    const j = await journal(p);
    const kept = (j?.kept ?? []).map(k => k.reason);
    const dialog = p.dialogs.find(d => /Poistetaanko/.test(d)) ?? null;
    emit(withResult ? 'S2-02a' : 'S2-02b', {
      toistuu: kept.includes('tuntematon'), kopiotNollauksenJalkeen: kept, nollauspainikePoisKaytosta: await reset.isDisabled(),
      vahvistusikkunaLupasiPoiston: dialog ? /kopio poistetaan/.test(dialog) : null,
      tuntematonTeksti: await p.getByTestId('unknown-copies').innerText().catch(() => null) });
    await p.screenshot({ path: join(out, `S2-02${withResult ? 'a' : 'b'}-${engine}.png`), fullPage: true });
    await ctx.close();
  }
  // S2-04: korvausikkunan sijamuoto ("sisältävä yhteensopivuuskopion").
  {
    const ctx = await context(browser); const p = await page(ctx);
    await answer(p);
    await p.evaluate(k => localStorage.setItem(k, JSON.stringify({ version: 99 })), key);
    await p.reload(); await p.getByRole('button', { name: /^Aloita (harjoitus|uusi kierros)$/ }).waitFor(); await settings(p);
    await p.getByRole('button', { name: /^Korvaa yhteensopivuuskopio/ }).click(); await p.waitForTimeout(500);
    const d = p.dialogs.find(x => /Korvataanko/.test(x)) ?? '';
    emit('S2-04', { toistuu: /sisältävä (yhteensopivuuskopion|tallenteen)/.test(d), ikkuna: d.slice(0, 120) });
    await ctx.close();
  }
  // Näyttökoot: tallennusilmoitukset (tuntematon kopio + nollauksen virheilmoitus) 320/375/768 px ja 200 % teksti.
  for (const [w, zoom] of [[320, 1], [375, 1], [768, 1], [390, 2]]) {
    const ctx = await context(browser, { width: w, height: 800 }); const p = await page(ctx);
    await answer(p);
    await p.evaluate(k => localStorage.setItem(k, JSON.stringify({ version: 99 })), key);
    await p.reload(); await p.getByRole('button', { name: /^Aloita (harjoitus|uusi kierros)$/ }).waitFor(); await settings(p);
    if (zoom !== 1) await p.addStyleTag({ content: `html{font-size:${zoom * 100}% !important; -webkit-text-size-adjust:${zoom * 100}%}` });
    await p.waitForTimeout(300);
    const m = await p.evaluate(() => {
      const panel = document.querySelector('[data-testid=storage-evidence]')?.closest('section,details,div') ?? document.body;
      const buttons = [...document.querySelectorAll('[data-testid=storage-evidence] button, details button')].map(b => { const r = b.getBoundingClientRect(); return { t: b.textContent.trim().slice(0, 30), w: Math.round(r.width), h: Math.round(r.height), ulos: r.right > innerWidth + 1 }; });
      return { leveys: innerWidth, vaakavieritys: document.documentElement.scrollWidth > innerWidth + 1, scrollWidth: document.documentElement.scrollWidth,
        ilmoitusLeveys: Math.round(document.querySelector('[data-testid=storage-evidence]')?.getBoundingClientRect().width ?? 0), painikkeet: buttons,
        pienetPainikkeet: buttons.filter(b => b.h < 24).length, ulosPainikkeet: buttons.filter(b => b.ulos).length, paneeli: !!panel };
    });
    emit(`naytto-${w}${zoom !== 1 ? '-teksti200' : ''}`, { toistuu: m.vaakavieritys || m.ulosPainikkeet > 0, ...m });
    await p.locator('[data-testid=storage-evidence]').first().screenshot({ path: join(out, `naytto-${w}${zoom !== 1 ? '-teksti200' : ''}-${engine}.png`) }).catch(() => {});
    await ctx.close();
  }
} finally {
  await browser.close();
}
