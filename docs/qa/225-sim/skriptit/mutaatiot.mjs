#!/usr/bin/env node
/**
 * SIM-225 (SIM-0): kopio L5.3:n skriptistä (docs/qa/225-l53-r1-ajastus/skriptit/mutaatiot.mjs) kahdella lisäyksellä:
 * (1) M-L5.2-f2: tuoreen kellon odotus poistetaan vasta, kun kellon laji on mitattu (M-L5.2-f poistaa myös lajin
 * mittauksen, jolloin R1-testit kaatuvat kellon lajin tarkistukseen eivätkä tarkoitettuun äänivirheeseen);
 * (2) jokaisen hylkäysperusteen luokka (aani / ajoitus / esiehto / kellon-laji / alivuoto / muu) ja --repeat N.
 *
 * #225 / L5.3: mutaatiokokeet D2-saumatesteille ja R1:n regressiosuojalle (tests/e2e/song-d2-saumat.spec.ts,
 * song-d2-saumakorjaus.spec.ts ja song-d2-r1.spec.ts) sekä soittimen yksikkötesteille (--vitest).
 * Pohja: docs/qa/225-l52-saumakorjaus/skriptit/mutaatiot.mjs (#245). L5- ja L5.2-mutantit on kohdistettu L5.3:n
 * muuttuneeseen ajastuskoodiin (lähteet luodaan ennen kellon lukua, startSources, needsFreshClock); niiden virhe on
 * sama kuin ennen. Lisäykset: R1-A:n mutantit M-L5.3-*.
 *
 * Ajetaan ERILLISESSÄ työpuussa (ei PR:n työpuussa): skripti muuttaa harjoittelija/chunkPlayer.ts:ää, kääntää
 * bundlen lähdekoodista (npm run build), ajaa testit ja palauttaa versionhallitut tiedostot (git checkout -- .).
 *
 *   node mutaatiot.mjs <työpuu> <tulos-hakemisto> [--config c] [--project p] [--grep g] [--specs a,b] [--vitest] [tunnukset]
 *
 * Ilman mutaatiotunnuksia ajetaan kaikki, kontrolli (ei muutosta) ensin. Jokaisesta tallennetaan JSON-raportti,
 * bundlen SHA-256 ja kaatuneiden testien hylkäysperusteet. Portti: konfiguraation webServer.
 */
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const FIX_CALL = `        if (session.nextFrame === null) {
          const next = this.nextToPrepare(slot, start);
          if (next !== null && !(await this.prepareNext(session, slot, start, next))) return;
        }
`;
const FRESH_BLOCK = `        let step = 0;
        if (this.freshClockWait && this.needsFreshClock(session)) {
          const observed = await this.freshClock(session);
          if (observed === null) return;
          step = observed;
        } else if (this.freshClockWait && this.freshNow()) {
          // Tilannekuvakello: havainto on yhä tuore (sama tehtävä), joten myöhästynyt pala saa saman marginaalin.
          step = Math.min(FRESH_CLOCK_MAX_MS / 1000, this.fresh!.step);
        }
`;
const SCHEDULE_CALL = '        this.schedule(session, slot, start, this.clockLag(clock0, wall0), step);\n';
const START_LINE = '      source.start(frame / rate, offsetInSlot / this.rate);\n';
const CREATE_LINE = '    let sources = this.createSources(slot);\n';
const ITEM_LINE = '    const item: Scheduled = { slot, frame, timelineStart: start + skip, length: length - skip, sources, done: false };\n';
const MUTATIONS = {
  kontrolli: { kuvaus: 'Ei muutosta (sama työpuu ja käännös kuin mutanteilla).', muutokset: [] },
  'M-L5-1': {
    kuvaus: 'Yhden näytekehyksen ajoitusvirhe: alku frame + 1, kun pala > 0 (pysäytys ennallaan).',
    odotus: '(a) sauman aukko 1 kehys ja sisällön jatkuvuus',
    muutokset: [[CREATE_LINE, CREATE_LINE + '    (this as unknown as { mutShift: number }).mutShift = session.items.length > 0 ? 1 : 0;\n'],
      [START_LINE, '      source.start((frame + ((this as unknown as { mutShift?: number }).mutShift ?? 0)) / rate, offsetInSlot / this.rate);\n']],
  },
  'M-L5-2b': {
    kuvaus: 'Virheellinen segmenttipituuden pyöristys: kokonaisiin MP3-kehyksiin (1152) ruudukon (160) sijaan.',
    odotus: '(a) 44,1 kHz:llä: soitettu pituus ei ole kokonaisluku MP3-näytteinä, sisältö ja renderöinti',
    muutokset: [['return Math.floor(Math.round(SEGMENT_SECONDS * this.rate) / grid) * grid; }',
      'return Math.round(SEGMENT_SECONDS * this.rate / 1152) * 1152; }']],
  },
  'M-L5-3': {
    kuvaus: 'Virheellinen kelauksen offset: kelauksen jälkeisen ensimmäisen palan offset + 1 ruudukko.',
    odotus: '(c) aloituskohta ja sauman sisältö',
    muutokset: [
      ['    if (this.session) this.play(at);\n', '    (this as unknown as { mutSeek?: boolean }).mutSeek = true;\n    if (this.session) this.play(at);\n'],
      [CREATE_LINE, CREATE_LINE + '    (this as unknown as { mutFirst?: boolean }).mutFirst = (this as unknown as { mutSeek?: boolean }).mutSeek === true && session.items.length === 0;\n'],
      [START_LINE, '      source.start(frame / rate, (offsetInSlot + ((this as unknown as { mutFirst?: boolean }).mutFirst ? this.grid : 0)) / this.rate);\n'],
      [ITEM_LINE, '    (this as unknown as { mutSeek?: boolean }).mutSeek = false;\n' + ITEM_LINE],
    ],
  },
  'M-L5-4': {
    kuvaus: 'Liian lyhyt ennakko: LOOKAHEAD_SECONDS = 0.2.',
    odotus: '(e) myöhästyvä pala: alivuoto ja aukko saumassa',
    muutokset: [['export const LOOKAHEAD_SECONDS = 6;', 'export const LOOKAHEAD_SECONDS = 0.2;']],
  },
  'M-L5.2-0': {
    kuvaus: 'V1/V2:n alkuperäinen toteutus: esivalmistelu, tuoreen kellon odotus ja kellon viiveen kompensointi poistettu.',
    odotus: 'g1: ennakko < 1024 kehystä (V1); g2 ja g4: alivuoto ja aukko saumassa (V2)',
    muutokset: [[FIX_CALL, ''], [FRESH_BLOCK, '        const step = 0;\n'], [SCHEDULE_CALL, '        this.schedule(session, slot, start, 0, step);\n']],
  },
  'M-L5.2-f': {
    kuvaus: 'Tuoreen kellon odotus ja päivitysvälin marginaali poistettu (L5.3: myös saumaa lähellä olevan jatkopalan tuore kello).',
    odotus: 'Firefox kuormitettuna: tuore aloitus kierroksen myöhässä; R1: tilannekuvakellon päätös vanhalla kellolla',
    muutokset: [[FRESH_BLOCK, '        const step = 0;\n']],
  },
  'M-L5.2-f2': {
    kuvaus: 'Tuoreen kellon odotus poistettu, kun kellon laji on jo mitattu (lajin mittaus ensimmäisessä tuoreessa aloituksessa säilyy).',
    odotus: 'Firefox: tuore aloitus ja saumaa lähellä oleva jatkopala vanhalla tilannekuvalla → hiljainen äänivirhe tai ennakko alle rajan',
    muutokset: [['        if (this.freshClockWait && this.needsFreshClock(session)) {\n',
      '        if (this.freshClockWait && this.clockKind === null && this.needsFreshClock(session)) {\n']],
  },
  'M-L5.2-e': {
    kuvaus: 'Kellon viiveen kompensointi poistettu (esivalmistelu ja tuoreen kellon odotus säilyvät).',
    odotus: 'vain Firefox (pääsäikeen kello jäljessä purun jälkeen); Chromium/WebKit: ei eroa (ekvivalentti)',
    muutokset: [[SCHEDULE_CALL, '        this.schedule(session, slot, start, 0, step);\n']],
  },
  'M-L5.2-a': {
    kuvaus: 'Loopin alkua ei valmistella kappaleen lopussa.',
    odotus: 'g4: loopin sauman alivuoto (V2 loopin rajalla)',
    muutokset: [['      if (!this.looping) return null;\n', '      return null;\n']],
  },
  'M-L5.2-b': {
    kuvaus: 'Kynnys liian pieni: PREPARE_SECONDS = 0.04 (kelaus 9,95 s ei valmistele).',
    odotus: 'g1 (V1) ja g2 (V2)',
    muutokset: [['export const PREPARE_SECONDS = 1;', 'export const PREPARE_SECONDS = 0.04;']],
  },
  'M-L5.2-d': {
    kuvaus: 'Esivalmistelu odottaa myös puuttuvia tavuja (verkko-odotus ilman ilmoitusta).',
    odotus: 'g7: odotus ei näy, esivalmistelu puuttuvista tavuista',
    muutokset: [['    if (!this.pending.some(covers) && this.missingBytes(data, next, Math.min(this.segmentLength, this.length - next))) return null;\n', '']],
  },
  'M-L5.3-0': {
    kuvaus: 'Alkuperäinen kiinteä 256 kehyksen myöhästymisraja (#245): jatkopala päätetään ilman tuoretta kelloa rajalla LATE_FRAMES kaikilla kelloilla (raitakohtainen tarkistus samalla rajalla).',
    odotus: 'R1 (Firefox): hiljainen äänivirhe (renderöity ääni poikkeaa mallista ilman alivuotoa); suoralla kellolla rajan tarkistus; yksikkötestit',
    muutokset: [
      ["    if (this.clockKind === 'suora') return Math.max(LATE_FRAMES, (this.clockBurst ?? RENDER_QUANTUM) + 2 * RENDER_QUANTUM);\n",
        "    if (LATE_FRAMES > 0) return LATE_FRAMES;\n"],
      ["    if (this.clockKind === 'suora') return lead < this.lateLimit();\n", "    if (LATE_FRAMES > 0) return lead < LATE_FRAMES;\n"],
    ],
  },
  'M-L5.3-a': {
    kuvaus: 'Mukautuva marginaali poistettu: SNAPSHOT_STEPS = 0 (tilannekuvakellon raja vain 256 + kellon vanheneminen).',
    odotus: 'R1 (Firefox): hiljainen äänivirhe; yksikkötestit',
    muutokset: [['const SNAPSHOT_STEPS = 3;', 'const SNAPSHOT_STEPS = 0;']],
  },
  'M-L5.3-b': {
    kuvaus: 'Vanhentunut kellomittaus hyväksytään: ei tuoreen kellon odotusta saumaa lähellä, havainto kelpaa iästä ja kellon muutoksesta riippumatta, vanheneminen 0.',
    odotus: 'yksikkötestit (vanhentunut havainto, vanheneminen); R1 Firefox kuormitettuna: hiljainen äänivirhe',
    muutokset: [
      ['    return !this.freshNow();\n  }\n', '    return false;\n  }\n'],
      ['    const valid = fresh !== null && this.context.currentTime === fresh.clock;\n', '    const valid = fresh !== null;\n'],
      ['    const stale = valid ? (fresh.gap + Math.max(0, this.now() - fresh.wall)) / 1000 : FRESH_CLOCK_MAX_MS / 1000;\n', '    const stale = 0;\n'],
    ],
  },
  'M-L5.3-c': {
    kuvaus: 'Raitakohtainen tarkistus poistettu: jatkopalan raidat käynnistetään, vaikka kello olisi edennyt kesken start()-kutsujen.',
    odotus: 'r1-kilpailu (suora kello): myöhemmät raidat alkavat myöhässä, renderöity ääni ja raitojen kehys; yksikkötestit',
    muutokset: [['    const stopped = this.startSources(sources, frame, span, offsetInSlot, fresh ? 0 : limit);\n',
      '    const stopped = this.startSources(sources, frame, span, offsetInSlot, 0);\n']],
  },
  'M-L5.3-d': {
    kuvaus: 'Kellon lajin koe luokittelee kaikki kellot suoriksi.',
    odotus: 'R1 (Firefox): kellon laji ristiriidassa testin mittauksen kanssa (ja hiljainen äänivirhe)',
    muutokset: [["    this.setClockKind('tilannekuva', this.now() - wall, null);\n",
      "    this.setClockKind('suora', this.now() - wall, RENDER_QUANTUM);\n"]],
  },
  'M-L5.3-e': {
    kuvaus: 'Kellon lajin koe luokittelee kaikki kellot tilannekuviksi (varovainen raja kaikkialla).',
    odotus: 'R1 (Chromium, WebKit): kellon laji ristiriidassa testin mittauksen kanssa ja tarpeettomat alivuodot',
    muutokset: [['    if (this.spinUntilChange(clock, wall, CLOCK_PROBE_MS) !== null) {\n', '    if (this.spinUntilChange(clock, wall, CLOCK_PROBE_MS) !== null && wall < 0) {\n']],
  },
  'M-L5.3-f': {
    kuvaus: 'Mitattu renderöintipurske ohitetaan: suoran kellon raja kiinteä 256.',
    odotus: 'R1 (suora kello): alivuodon raja ristiriidassa mitatun purskeen kanssa; r1-kilpailu: tarkistus ei käynnisty',
    muutokset: [["    if (this.clockKind === 'suora') return Math.max(LATE_FRAMES, (this.clockBurst ?? RENDER_QUANTUM) + 2 * RENDER_QUANTUM);\n",
      "    if (this.clockKind === 'suora') return LATE_FRAMES;\n"]],
  },
  'M-L5.3-g': {
    kuvaus: 'Kappaleen lopun lyhyen palan perää ei nollata (allaspaikan vanha data jää).',
    odotus: 'R1 loppu ja loop (Firefox 44,1 kHz): palan viimeinen renderöity näyte poikkeaa; yksikkötesti',
    muutokset: [['          if (length < target.length) target.copyToChannel(new Float32Array(Math.min(TAIL_ZERO_SAMPLES, target.length - length)), c, length);\n', '']],
  },
};

const args = process.argv.slice(2);
const option = (name, fallback) => { const i = args.indexOf(name); if (i < 0) return fallback; const [value] = args.splice(i, 2).slice(1); return value; };
const config = option('--config', 'playwright.config.ts');
const projects = option('--project', 'desktop').split(',');
const grep = option('--grep', '');
// Oletuksena kaikki kolme D2-saumaspeciä; --specs pilkuin eroteltuna rajaa (esim. tests/e2e/song-d2-r1.spec.ts).
const specs = option('--specs', 'tests/e2e/song-d2-saumat.spec.ts,tests/e2e/song-d2-saumakorjaus.spec.ts,tests/e2e/song-d2-r1.spec.ts').split(',');
// Yksikkötestit (vitest) mutantilla: --vitest ajaa tests/chunkPlayer.test.ts:n ja kirjaa kaatuneet testit.
const repeat = option('--repeat', '1');
const vitest = args.includes('--vitest') ? (args.splice(args.indexOf('--vitest'), 1), true) : false;
const [tree, outDir, ...ids] = args;
if (!tree || !outDir) { console.error('käyttö: node mutaatiot.mjs <työpuu> <tulos-hakemisto> [--config c] [--project p] [--grep g] [tunnukset]'); process.exit(2); }
const root = resolve(tree), out = resolve(outDir);
mkdirSync(out, { recursive: true });
const run = (cmd, argv, extra = {}) => spawnSync(cmd, argv, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 28, ...extra });
const git = (...argv) => run('git', argv);
const sha = file => createHash('sha256').update(readFileSync(join(root, file))).digest('hex').slice(0, 16);
/**
 * Hylkäysperusteen luokka. Vain 'aani' (renderöity ääni, sisältö tai sauma) ja 'ajoitus' (ennakko, kehys, toistokohta)
 * lasketaan tarkoitetun äänivirheen havaitsemiseksi; esiehto, kellon laji ja muut ehdot eivät ole havaitsemisia.
 */
const classify = text => {
  if (/esiehto|precondition/i.test(text)) return 'esiehto';
  if (/kellon laji|clockKind|kello(n)? (suora|tilannekuva)/i.test(text)) return 'kellon-laji';
  if (/alivuodon ennakko|alivuoto kirjattiin|ilmoitettu alivuoto|alivuodosta|suoran kellon raja|raitakohtainen tarkistus/i.test(text)) return 'alivuoto';
  if (/renderöity ääni|ei vastaa aikajanaa|ei jatka aikajanaa|aloituksen sisältöä|soitto alkoi|ei päättynyt|aukko|päällekkäisyys/i.test(text)) return 'aani';
  if (/ennakko|kokonainen kehys|toistokohta|kohta poikkesi|nopeus poikkesi|palasi taaksepäin|ajastettu vain/i.test(text)) return 'ajoitus';
  return 'muu';
};
const SOURCE = 'harjoittelija/chunkPlayer.ts', BUNDLE = 'assets/harjoittelija/app.js';

const clean = () => git('status', '--porcelain').stdout.trim() === '';
if (!clean()) { console.error('Työpuu ei ole puhdas:\n' + git('status', '--short').stdout); process.exit(2); }
const head = git('rev-parse', 'HEAD').stdout.trim();
const summary = [];
for (const id of ids.length ? ids : Object.keys(MUTATIONS)) {
  const mutation = MUTATIONS[id];
  if (!mutation) throw new Error('Tuntematon mutaatio ' + id);
  let source = readFileSync(join(root, SOURCE), 'utf8');
  for (const [from, to] of mutation.muutokset) {
    const count = source.split(from).length - 1;
    if (count !== 1) throw new Error(`${id}: korvattava kohta löytyi ${count} kertaa: ${from.trim()}`);
    source = source.replace(from, to);
  }
  writeFileSync(join(root, SOURCE), source);
  const diff = git('diff', '--', SOURCE).stdout;
  const started = Date.now();
  const build = run('npm', ['run', 'build']);
  const entry = { id, kuvaus: mutation.kuvaus, odotus: mutation.odotus ?? '', head, diff, build: build.status, bundle: null, kesto_s: 0, testit: [] };
  if (build.status === 0 && vitest) {
    const unit = run('npx', ['vitest', 'run', 'tests/chunkPlayer.test.ts', '--reporter=json', '--outputFile', join(out, `${id}-vitest.json`)]);
    const json = JSON.parse(readFileSync(join(out, `${id}-vitest.json`), 'utf8'));
    entry.yksikkotestit = { tila: unit.status, kaatuneet: json.testResults.flatMap(r => r.assertionResults.filter(a => a.status === 'failed').map(a => a.fullName)) };
  }
  if (build.status === 0 && !(vitest && process.env.VAIN_YKSIKKO)) {
    entry.bundle = sha(BUNDLE);
    const report = join(out, `${id}-${projects.join('+')}.json`);
    const argv = ['playwright', 'test', '-c', config, ...specs, ...projects.flatMap(p => ['--project', p]),
      '--reporter=json', '--retries=0', '--workers=1', `--repeat-each=${repeat}`, ...(grep ? ['-g', grep] : [])];
    run('npx', argv, { env: { ...process.env, PLAYWRIGHT_JSON_OUTPUT_FILE: report } });
    const json = JSON.parse(readFileSync(report, 'utf8'));
    const walk = suite => [...(suite.specs ?? []).flatMap(spec => spec.tests.map(test => ({ spec, test }))), ...(suite.suites ?? []).flatMap(walk)];
    for (const { spec, test } of json.suites.flatMap(walk)) {
      const result = test.results[0] ?? {};
      const message = (result.error?.message ?? '').replace(/\x1b\[[0-9;]*m/g, '');
      // Hylkäysperusteet: valjaan failures-rivit (+ "...") tai expect-viestin ensimmäiset rivit.
      const reasons = [...message.matchAll(/^\+\s+"(.*)",?$/gm)].map(m => m[1]);
      const perusteet = reasons.length ? reasons : message ? [message.split('\n').slice(0, 3).join(' / ').slice(0, 400)] : [];
      for (const result of test.results) {
        const message = (result.error?.message ?? '').replace(/\x1b\[[0-9;]*m/g, '');
        const reasons = [...message.matchAll(/^\+\s+"(.*)",?$/gm)].map(m => m[1]);
        const perusteet = reasons.length ? reasons : message ? [message.split('\n').slice(0, 3).join(' / ').slice(0, 400)] : [];
        entry.testit.push({ testi: spec.title, projekti: test.projectName, tila: result.status, kesto_ms: result.duration,
          perusteet, luokat: [...new Set(perusteet.map(classify))] });
      }
      void perusteet;
    }
  } else entry.buildLoki = (build.stdout + build.stderr).slice(-3000);
  entry.kesto_s = Math.round((Date.now() - started) / 1000);
  // Palautus: versionhallitut tiedostot (lähde ja käännös) HEADin mukaisiksi.
  git('checkout', '--', '.');
  const leftovers = git('status', '--porcelain').stdout.trim();
  if (leftovers) throw new Error(`${id}: työpuuhun jäi muutoksia palautuksen jälkeen:\n${leftovers}`);
  entry.bundleHead = sha(BUNDLE);
  writeFileSync(join(out, `${id}-${projects.join('+')}-yhteenveto.json`), JSON.stringify(entry, null, 1));
  const failed = entry.testit.filter(t => t.tila !== 'passed' && t.tila !== 'skipped');
  console.log(`${id}: build ${entry.build}, bundle ${entry.bundle}, ${entry.testit.length - failed.length}/${entry.testit.length} läpi, ${entry.kesto_s} s`);
  if (entry.yksikkotestit) console.log(`  yksikkötestit: ${entry.yksikkotestit.kaatuneet.length} kaatui${entry.yksikkotestit.kaatuneet.length ? ': ' + entry.yksikkotestit.kaatuneet.join(' | ') : ''}`);
  for (const t of failed) console.log(`  HYLÄTTY ${t.projekti} ${t.testi}\n    ${t.perusteet.slice(0, 4).join('\n    ')}`);
  summary.push(entry);
}
writeFileSync(join(out, `yhteenveto-${projects.join('+')}.json`), JSON.stringify(summary.map(({ diff, ...rest }) => rest), null, 1));
