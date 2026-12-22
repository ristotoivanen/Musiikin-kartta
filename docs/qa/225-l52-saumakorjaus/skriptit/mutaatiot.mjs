#!/usr/bin/env node
/**
 * #225 / L5.2: mutaatiokokeet D2-saumatesteille (tests/e2e/song-d2-saumat.spec.ts + song-d2-saumakorjaus.spec.ts).
 * Pohja: docs/qa/225-l5-saumat/skriptit/mutaatiot.mjs (#242). Lisäykset: V1/V2-korjauksen mutantit ja molemmat specit.
 *
 * Ajetaan ERILLISESSÄ työpuussa (ei PR:n työpuussa): skripti muuttaa harjoittelija/chunkPlayer.ts:ää, kääntää
 * bundlen lähdekoodista (npm run build), ajaa testit ja palauttaa versionhallitut tiedostot (git checkout -- .).
 *
 *   node mutaatiot.mjs <työpuu> <tulos-hakemisto> [--config <playwright-config>] [--project desktop] [--grep g] [tunnukset]
 *
 * Ilman mutaatiotunnuksia ajetaan kaikki, kontrolli (ei muutosta) ensin. Jokaisesta tallennetaan JSON-raportti,
 * bundlen SHA-256 ja kaatuneiden testien hylkäysperusteet. Portti: konfiguraation webServer (oletus 8765, yhteinen).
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
const MUTATIONS = {
  kontrolli: { kuvaus: 'Ei muutosta (sama työpuu ja käännös kuin mutanteilla).', muutokset: [] },
  'M-L5-1': {
    kuvaus: 'Yhden näytekehyksen ajoitusvirhe: when = (frame + 1) / rate, kun pala > 0 (pysäytys ennallaan).',
    odotus: '(a) sauman aukko 1 kehys ja sisällön jatkuvuus',
    muutokset: [['    const when = frame / rate;\n', '    const when = (session.items.length > 0 ? frame + 1 : frame) / rate;\n']],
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
      ['      source.start(when, offsetInSlot / this.rate);\n',
        '      source.start(when, (offsetInSlot + ((this as unknown as { mutSeek?: boolean }).mutSeek && session.items.length === 0 ? this.grid : 0)) / this.rate);\n'],
      ['    const item: Scheduled = { slot, frame, timelineStart: start, length, sources, done: false };\n',
        '    (this as unknown as { mutSeek?: boolean }).mutSeek = false;\n    const item: Scheduled = { slot, frame, timelineStart: start, length, sources, done: false };\n'],
    ],
  },
  'M-L5-4': {
    kuvaus: 'Liian lyhyt ennakko: LOOKAHEAD_SECONDS = 0.2.',
    odotus: '(e) myöhästyvä pala: alivuoto ja aukko saumassa',
    muutokset: [['export const LOOKAHEAD_SECONDS = 6;', 'export const LOOKAHEAD_SECONDS = 0.2;']],
  },
  'M-L5.2-0': {
    kuvaus: 'V1/V2:n alkuperäinen toteutus: esivalmistelu, tuoreen kellon odotus ja kellon viiveen kompensointi poistettu (ajoitus kuten beta 334d3a84).',
    odotus: 'g1: ennakko < 1024 kehystä (V1); g2 ja g4: alivuoto ja aukko saumassa (V2)',
    muutokset: [[FIX_CALL, ''], ['        let step = 0;\n        if (this.freshClockWait && this.startsFresh(session)) {\n          const observed = await this.freshClock(session);\n          if (observed === null) return;\n          step = observed;\n        }\n', ''], ['        this.schedule(session, slot, start, this.clockLag(clock0, wall0) + step);\n', '        this.schedule(session, slot, start);\n']],
  },
  'M-L5.2-f': {
    kuvaus: 'Tuoreen kellon odotus ja päivitysvälin marginaali poistettu (esivalmistelu ja viiveen kompensointi säilyvät).',
    odotus: 'vain Firefox kuormitettuna: tuore aloitus ilman purkua kierroksen myöhässä; Chromium/WebKit: ei eroa (ekvivalentti)',
    muutokset: [['        let step = 0;\n        if (this.freshClockWait && this.startsFresh(session)) {\n          const observed = await this.freshClock(session);\n          if (observed === null) return;\n          step = observed;\n        }\n', '        const step = 0;\n']],
  },
  'M-L5.2-e': {
    kuvaus: 'Kellon viiveen kompensointi poistettu (esivalmistelu ja tuoreen kellon odotus säilyvät).',
    odotus: 'vain Firefox (pääsäikeen kello jäljessä purun jälkeen): purun jälkeinen aloitus 288 kehystä myöhässä; Chromium/WebKit: ei eroa (ekvivalentti)',
    muutokset: [['        this.schedule(session, slot, start, this.clockLag(clock0, wall0) + step);\n', '        this.schedule(session, slot, start, step);\n']],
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
  'A-uusi': {
    kuvaus: 'Vertailuprototyyppi (ei toteutus): vaihtoehto A "uusi pala kelauskohdasta". Jos osuus soisi alle PREPARE_SECONDS eikä seuraava pala ole valmiina, kelauskohdasta puretaan uusi 10 s:n pala; saumat siirtyvät kelauskohdan mukaan. Kappaleen lopussa uutta palaa ei voi muodostaa.',
    odotus: 'c, g1–g3: sauma 10 s puuttuu (odotettu suunnitteluero, saumat siirtyvät); g4: loopin sauman alivuoto (vika jää)',
    muutokset: [
      ['        const slot = await this.obtain(start);\n', '        let slot = await this.obtain(start);\n'],
      [FIX_CALL, `        if (session.nextFrame === null && slot) {
          const end = slot.start + slot.length, gen = this.gen;
          const ready = this.slots.some(s => s.ready && s.gen === gen && end >= s.start && end < s.start + s.length);
          if ((end - start) / this.rate < PREPARE_SECONDS && end < this.length && !ready) {
            const fresh = await this.obtainFresh(start);
            if (this.session !== session) return;
            if (fresh) { slot = fresh; this.record('uusi-pala', { kohta: start / this.rate }); }
          }
        }
`],
      ['  private async fill(', `  private obtainFresh(start: number): Promise<Slot | null> {
    const gen = this.gen, data = this.data, slot = this.freeSlot();
    if (!slot || !data) return Promise.resolve(null);
    const length = Math.min(this.segmentLength, this.length - start);
    const entry: Pending = { gen, start, length, promise: Promise.resolve(null) };
    entry.promise = this.fill(slot, data, gen, start, length).finally(() => { this.pending = this.pending.filter(p => p !== entry); });
    this.pending.push(entry);
    return entry.promise;
  }

  private async fill(`],
    ],
  },
};

const args = process.argv.slice(2);
const option = (name, fallback) => { const i = args.indexOf(name); if (i < 0) return fallback; const [value] = args.splice(i, 2).slice(1); return value; };
const config = option('--config', 'playwright.config.ts');
const projects = option('--project', 'desktop').split(',');
const grep = option('--grep', '');
const [tree, outDir, ...ids] = args;
if (!tree || !outDir) { console.error('käyttö: node mutaatiot.mjs <työpuu> <tulos-hakemisto> [--config c] [--project p] [--grep g] [tunnukset]'); process.exit(2); }
const root = resolve(tree), out = resolve(outDir);
mkdirSync(out, { recursive: true });
const run = (cmd, argv, extra = {}) => spawnSync(cmd, argv, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 28, ...extra });
const git = (...argv) => run('git', argv);
const sha = file => createHash('sha256').update(readFileSync(join(root, file))).digest('hex').slice(0, 16);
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
  if (build.status === 0) {
    entry.bundle = sha(BUNDLE);
    const report = join(out, `${id}-${projects.join('+')}.json`);
    const argv = ['playwright', 'test', '-c', config, 'tests/e2e/song-d2-saumat.spec.ts', 'tests/e2e/song-d2-saumakorjaus.spec.ts', ...projects.flatMap(p => ['--project', p]),
      '--reporter=json', '--retries=0', ...(grep ? ['-g', grep] : [])];
    run('npx', argv, { env: { ...process.env, PLAYWRIGHT_JSON_OUTPUT_FILE: report } });
    const json = JSON.parse(readFileSync(report, 'utf8'));
    const walk = suite => [...(suite.specs ?? []).flatMap(spec => spec.tests.map(test => ({ spec, test }))), ...(suite.suites ?? []).flatMap(walk)];
    for (const { spec, test } of json.suites.flatMap(walk)) {
      const result = test.results[0] ?? {};
      const message = (result.error?.message ?? '').replace(/\x1b\[[0-9;]*m/g, '');
      // Hylkäysperusteet: valjaan failures-rivit (+ "...") tai expect-viestin ensimmäiset rivit.
      const reasons = [...message.matchAll(/^\+\s+"(.*)",?$/gm)].map(m => m[1]);
      entry.testit.push({ testi: spec.title, projekti: test.projectName, tila: result.status, kesto_ms: result.duration,
        perusteet: reasons.length ? reasons : message ? [message.split('\n').slice(0, 3).join(' / ').slice(0, 400)] : [] });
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
  for (const t of failed) console.log(`  HYLÄTTY ${t.projekti} ${t.testi}\n    ${t.perusteet.slice(0, 4).join('\n    ')}`);
  summary.push(entry);
}
writeFileSync(join(out, `yhteenveto-${projects.join('+')}.json`), JSON.stringify(summary.map(({ diff, ...rest }) => rest), null, 1));
