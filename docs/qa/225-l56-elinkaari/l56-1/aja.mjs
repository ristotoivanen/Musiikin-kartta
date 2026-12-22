// #225 L5.6 / L56-1: ajaa päättymis- ja natiivikokeen Playwrightin WebKitillä (tai Chromiumilla) ja kirjoittaa JSON-raportin.
// Käyttö (repon juuresta, palvelin käynnissä):
//   KOE_SELAIN=webkit node docs/qa/225-l56-elinkaari/l56-1/aja.mjs paattyminen <perus-url> <raportti.json>
//   KOE_SELAIN=webkit node docs/qa/225-l56-elinkaari/l56-1/aja.mjs natiivi <perus-url> <raportti.json> [kuviot,pilkulla] [k]
// Natiivikoe mittaa sisältöprosessin muistijalanjäljen macOS:n footprint-työkalulla (vain WebKit macOS).
import { writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { chromium, webkit } from '@playwright/test';

const [mode, base, outFile, patternArg, kArg] = process.argv.slice(2);
const name = process.env.KOE_SELAIN || 'webkit';
const type = { chromium, webkit }[name];
if (!type || !base || !outFile || !['paattyminen', 'natiivi'].includes(mode)) throw new Error('Käyttö: ks. tiedoston alku');
const options = name === 'chromium' ? { args: ['--mute-audio'] } : {};

/** Playwrightin WebKitin sisältöprosessit (polku ms-playwright/webkit-*). */
function contentPids() {
  try {
    return execFileSync('pgrep', ['-f', 'ms-playwright/webkit-[0-9]+/com.apple.WebKit.WebContent']).toString().split('\n').filter(Boolean);
  } catch { return []; }
}
function footprintOnce(pid) {
  const text = execFileSync('footprint', ['-p', pid, '-f', 'bytes', '--noCategories']).toString();
  const match = text.match(/Footprint:\s*([\d.]+)\s*B/);
  return match ? Number(match[1]) : NaN;
}
/** Ajo 2: kolmen mittauksen mediaani 500 ms:n välein. */
async function footprint(pid) {
  const values = [];
  for (let i = 0; i < 3; i++) { if (i) await new Promise(resolve => setTimeout(resolve, 500)); values.push(footprintOnce(pid)); }
  return values.sort((a, b) => a - b)[1];
}

async function paattyminen() {
  const browser = await type.launch(options);
  const page = await browser.newPage();
  page.on('pageerror', error => console.log('[sivuvirhe]', error.message));
  await page.goto(base + '/paattyminen.html');
  await page.click('#aja');
  let report;
  try {
    const handle = await page.waitForFunction(() => window.__tulos, null, { timeout: 4 * 60 * 1000, polling: 500 });
    report = await handle.jsonValue();
  } catch (error) {
    const vaihe = await Promise.race([page.evaluate(() => window.__vaihe ?? null).catch(() => null),
      new Promise(resolve => setTimeout(() => resolve('evaluate ei vastannut 10 s:ssa'), 10000))]);
    report = { virhe: 'aikakatkaisu: ' + error.message.split('\n')[0], vaihe };
  }
  report.selain = { nimi: name, versio: browser.version() };
  await Promise.race([browser.close(), new Promise(resolve => setTimeout(resolve, 15000))]);
  for (const [key, e] of Object.entries(report.kuviot ?? {})) console.log(`${key.padEnd(16)} ended ${e.ended}/${e.yksikoita} viive ${JSON.stringify(e.viiveMs)}`);
  return report;
}

async function natiivi() {
  if (name !== 'webkit') throw new Error('natiivikoe vain WebKitillä (sisältöprosessin footprint)');
  const patterns = (patternArg ?? 'X0,N,S,B,BL,BE,E,EB,D').split(',');
  const k = Number(kArg ?? 100);
  const rows = [];
  let version = '';
  for (const pattern of patterns) {
    const before = new Set(contentPids());
    const browser = await type.launch(options);
    version = browser.version();
    const page = await browser.newPage();
    page.on('pageerror', error => console.log('[sivuvirhe]', error.message));
    await page.goto(`${base}/natiivi.html?kuvio=${pattern}&k=${k}`);
    await page.click('#aja');
    const setup = await (await page.waitForFunction(() => window.__setup, null, { timeout: 20000 })).jsonValue();
    const pids = contentPids().filter(pid => !before.has(pid));
    if (setup.virhe || pids.length !== 1) {
      rows.push({ kuvio: pattern, virhe: setup.virhe ?? `sisältöprosesseja ${pids.length}` });
      await browser.close();
      continue;
    }
    const pid = pids[0];
    const g0 = await page.evaluate(() => window.__koe.garbage());
    const m0 = await footprint(pid);
    const run = await page.evaluate(() => window.__koe.phaseRun());
    const g1a = await page.evaluate(() => window.__koe.garbage());
    const g1 = await page.evaluate(() => window.__koe.garbage());
    const m1 = await footprint(pid);
    const closed = await page.evaluate(() => window.__koe.close());
    const g2 = await page.evaluate(() => window.__koe.garbage());
    const m2 = await footprint(pid);
    const mb = bytes => Math.round(bytes / 1048576 * 10) / 10;
    const row = { kuvio: pattern, k, tavutYksikko: run.tavutYksikko, M0: m0, M1: m1, M2: m2,
      kasvuMt: mb(m1 - m0), sulkeminenVapauttiMt: mb(m1 - m2), yksikoitaVastaa: Math.round((m1 - m2) / run.tavutYksikko),
      keratty: { ennen: g0, vaiheenJalkeen: [g1a, g1], sulkemisenJalkeen: g2 }, suljettu: closed.suljettu };
    rows.push(row);
    console.log(`${pattern.padEnd(3)} kasvu ${row.kasvuMt} Mt, sulkeminen vapautti ${row.sulkeminenVapauttiMt} Mt (≈ ${row.yksikoitaVastaa} yksikköä), kerätty lähteitä ${g1.kerattyLahteita}/${k}, puskureita ${g1.kerattyPuskureita}/${k}; sulkemisen jälkeen ${g2.kerattyLahteita}/${g2.kerattyPuskureita}`);
    await Promise.race([browser.close(), new Promise(resolve => setTimeout(resolve, 15000))]);
  }
  return { koe: 'natiivi', selain: { nimi: name, versio: version }, k, rivit: rows };
}

const report = mode === 'paattyminen' ? await paattyminen() : await natiivi();
report.aika = new Date().toISOString();
writeFileSync(outFile, JSON.stringify(report, null, 1) + '\n');
process.exit(0);
