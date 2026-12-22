// #225 / L5.6 L56-3: soveltaa README:n ennalta kirjattuja ehtoja H1–H7 vertailuspekin tuloksiin (JSONL).
// Käyttö: node docs/qa/225-l56-elinkaari/l56-3/arviointi.mjs <tulos.jsonl> [<playwright-raportti.json>]
// Playwright-raportista luetaan skenaarioiden läpimeno: skenaario, joka kaatui ennen mittausta, ei tuota riviä.
import { readFileSync } from 'node:fs';

const [file, reportFile] = process.argv.slice(2);
const rows = readFileSync(file, 'utf8').split('\n').filter(Boolean).map(line => JSON.parse(line));
const SCENARIOS = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10', 'S11'];
const VERSIONS = ['L5', 'L5.6', 'L5.5'];
const POOL_BYTES = 4 * 3 * 10 * 48000 * 2 * 4;
const BAD = ['alivuoto', 'pala-lyhyt', 'allas-taynna', 'ended-puuttuu', 'elinkaari-pakotettu', 'kalibrointi-epaonnistui'];

const failures = new Map();
if (reportFile) {
  const report = JSON.parse(readFileSync(reportFile, 'utf8'));
  const walk = suite => {
    for (const spec of suite.specs ?? []) for (const t of spec.tests ?? []) {
      const result = t.results?.at(-1);
      if (result && result.status !== 'passed') failures.set(`${t.projectName}/${spec.title.split(' ')[0]}`, (result.error?.message ?? result.status).split('\n')[0]);
    }
    for (const child of suite.suites ?? []) walk(child);
  };
  for (const suite of report.suites ?? []) walk(suite);
}

const find = (version, scenario) => rows.filter(row => row.versio === version && row.skenaario === scenario).at(-1);
const events = row => Object.entries(row.tapahtumat).filter(([kind, n]) => n > 0 && kind !== 'allas-odottaa').map(([kind, n]) => `${kind} ${n}`).join(', ') || '–';

console.log('| Skenaario | ' + VERSIONS.map(v => `${v}: päättymättömiä / lähteitä; irrotettu ennen endediä; kytkettyjä`).join(' | ') + ' |');
console.log('| --- |' + VERSIONS.map(() => ' --- |').join(''));
for (const s of SCENARIOS) {
  const cells = VERSIONS.map(v => {
    const row = find(v, s);
    if (!row) return failures.has(`${v}/${s}`) ? `kaatui: ${failures.get(`${v}/${s}`).slice(0, 80)}` : 'ei ajettu';
    return `${row.paattymattomia} / ${row.lahteita}; ${row.irrotettuEnnenEndedia}; ${row.kytkettyjaLahteita}` +
      (row.orpoja !== null ? `; orpoja ${row.virheenJalkeen?.orpoja ?? row.orpoja}` : '') +
      (row.palasolmuja ? `; palasolmuja ${row.palasolmuja} (kytkettynä ${row.palasolmujaKytkettyna})` : '');
  });
  console.log(`| ${s} | ${cells.join(' | ')} |`);
}
console.log('\nTapahtumat (paitsi allas-odottaa) ja allas-odottaa-määrä:');
for (const s of SCENARIOS) console.log(`| ${s} | ` + VERSIONS.map(v => { const r = find(v, s); return r ? `${events(r)}; odottaa ${r.tapahtumat['allas-odottaa']}` : '–'; }).join(' | ') + ' |');

// Ehdot H1–H7 L5.6:lle.
const verdict = [];
const check = (id, ok, detail) => verdict.push({ id, ok, detail });
const l56 = SCENARIOS.map(s => [s, find('L5.6', s)]);
const missing = l56.filter(([, r]) => !r).map(([s]) => s);
check('H0 (kaikki skenaariot tuottivat mittauksen)', missing.length === 0, missing.length ? `puuttuu: ${missing.join(', ')}` : 'kaikki 11');
const present = l56.filter(([, r]) => r);
check('H1 päättymättömiä 0', present.every(([, r]) => r.paattymattomia === 0), present.map(([s, r]) => `${s} ${r.paattymattomia}`).join(', '));
check('H2 irrotettu ennen endediä 0', present.every(([, r]) => r.irrotettuEnnenEndedia === 0), present.map(([s, r]) => `${s} ${r.irrotettuEnnenEndedia}`).join(', '));
check('H3 elinkaari tyhjä, ei kytkettyjä lähteitä', present.every(([s, r]) => r.kytkettyjaLahteita === 0 &&
  (s === 'S7' || (r.elinkaari && r.elinkaari.retiring === 0 && r.elinkaari.liveSources === 0 && r.elinkaari.leases === 0))),
  present.map(([s, r]) => `${s} ${r.kytkettyjaLahteita}/${JSON.stringify(r.elinkaari)}`).join('; '));
check('H4 ei kiellettyjä tapahtumia', present.every(([s, r]) => BAD.every(k => r.tapahtumat[k] === 0) && (s === 'S8' || r.tapahtumat.virhe === 0)),
  present.map(([s, r]) => `${s}: ${events(r)}`).join('; '));
const s3 = find('L5.6', 'S3');
check('H4b S3 lopun soitto käynnistyi', Boolean(s3), s3 ? `kohta ${s3.soittoAlkoi}` : 'ei mittausta');
check('H5 allas', present.every(([, r]) => (r.altaanPaikat ?? 0) <= 4 && r.altaanTavut <= POOL_BYTES || r.altaanPaikat === 0),
  present.map(([s, r]) => `${s} ${r.altaanPaikat}/${r.altaanTavut}`).join(', '));
const s4 = find('L5.6', 'S4'), s5 = find('L5.6', 'S5'), s10 = find('L5.6', 'S10');
check('H6 S4 onEnded ja painike', Boolean(s4) && /Soita kappale/.test(s4.painike ?? '') && !s4.soi, s4 ? `${s4.painike}, kohta ${s4.kohtaLopussa}/${s4.kesto}` : '–');
check('H6 S5 sauma ilman alivuotoja', Boolean(s5) && s5.tapahtumat.alivuoto === 0, s5 ? `alivuoto ${s5.tapahtumat.alivuoto}` : '–');
check('H6 S10 sauma, kohta vs. kello < 50 ms', Boolean(s10) && s10.kierrokset === 1 && s10.suurinEroKellostaS < 0.05 && s10.tapahtumat.alivuoto === 0,
  s10 ? `kierroksia ${s10.kierrokset}, ero ${s10.suurinEroKellostaS} s, enintään ${s10.kytkettyjaEnintaan} kytkettyä` : '–');
const s8 = find('L5.6', 'S8');
check('H7 S8 ei orpoja, virhetila, uusi soitto', Boolean(s8) && s8.virheenJalkeen.orpoja === 0 && s8.virheenJalkeen.soitinTila === 'virhe' && s8.uusiSoittoAlkoi !== undefined,
  s8 ? `orpoja ${s8.virheenJalkeen.orpoja}, tila ${s8.virheenJalkeen.soitinTila}` : '–');
console.log('\nL5.6:n ehdot:');
for (const v of verdict) console.log(`- ${v.ok ? 'TÄYTTYY' : 'EI TÄYTY'}: ${v.id} – ${v.detail}`);

// Ennusteet vertailuversioille (eivät hyväksyntäehtoja).
const predicted = { L5: ['S1', 'S2', 'S3', 'S6', 'S7', 'S9'], 'L5.5': ['S7'] };
console.log('\nEnnusteet:');
for (const v of ['L5', 'L5.5']) {
  for (const s of SCENARIOS) {
    const r = find(v, s);
    if (!r) continue;
    const expectLeak = predicted[v].includes(s);
    const ok = expectLeak ? r.paattymattomia >= 1 : r.paattymattomia === 0;
    if (!ok || expectLeak) console.log(`- ${v} ${s}: ennuste ${expectLeak ? '≥ 1' : '0'} päättymätöntä, tulos ${r.paattymattomia} → ${ok ? 'toteutui' : 'EI toteutunut'}`);
  }
  const s8v = find(v, 'S8');
  if (s8v) console.log(`- ${v} S8: ennuste orpoja ≥ 1, tulos ${s8v.virheenJalkeen.orpoja} → ${s8v.virheenJalkeen.orpoja >= 1 ? 'toteutui' : 'EI toteutunut'}`);
}
