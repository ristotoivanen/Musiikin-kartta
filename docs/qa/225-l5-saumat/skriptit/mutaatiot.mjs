#!/usr/bin/env node
/**
 * #225 / L5: mutaatiokokeet D2-saumatestille (tests/e2e/song-d2-saumat.spec.ts).
 *
 * Ajetaan ERILLISESSÄ työpuussa (ei PR:n työpuussa): skripti muuttaa harjoittelija/chunkPlayer.ts:ää, kääntää
 * bundlen lähdekoodista (npm run build), ajaa testit ja palauttaa versionhallitut tiedostot (git checkout -- .).
 *
 *   node mutaatiot.mjs <työpuu> <tulos-hakemisto> [--config <playwright-config>] [--project desktop] [M-L5-1 ...]
 *
 * Ilman mutaatiotunnuksia ajetaan kaikki, kontrolli (ei muutosta) ensin. Jokaisesta tallennetaan JSON-raportti,
 * bundlen SHA-256 ja kaatuneiden testien hylkäysperusteet. Portti 8765 on yhteinen: älä aja rinnakkain muiden kanssa.
 */
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const MUTATIONS = {
  kontrolli: { kuvaus: 'Ei muutosta (sama työpuu ja käännös kuin mutanteilla).', muutokset: [] },
  'M-L5-1': {
    kuvaus: 'Yhden näytekehyksen ajoitusvirhe: when = (frame + 1) / rate, kun pala > 0 (pysäytys ennallaan).',
    odotus: '(a) sauman aukko 1 kehys ja sisällön jatkuvuus',
    muutokset: [['    const when = frame / rate;\n', '    const when = (session.items.length > 0 ? frame + 1 : frame) / rate;\n']],
  },
  'M-L5-2': {
    kuvaus: 'Auditoinnin sanamuoto: segmentLength-laskussa Math.round Math.floorin tilalle.',
    odotus: 'auditointi: (a) 44,1 kHz:llä. Ennuste: ekvivalentti mutantti (480000 / 160 = 3000 tasan).',
    muutokset: [['return Math.floor(Math.round(SEGMENT_SECONDS * this.rate) / grid) * grid; }',
      'return Math.round(Math.round(SEGMENT_SECONDS * this.rate) / grid) * grid; }']],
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
    const argv = ['playwright', 'test', '-c', config, 'tests/e2e/song-d2-saumat.spec.ts', ...projects.flatMap(p => ['--project', p]),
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
