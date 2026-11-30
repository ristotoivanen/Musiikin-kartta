// #225 A: jokainen korjaus poistetaan vuorollaan, ja vähintään yhden regressiotestin pitää kaatua.
// Ajo työpuun juuresta: node docs/qa/225-a-aanentoisto/mutaatiot.mjs [nimi ...]
// Työpuuta ei muuteta: HEAD puretaan väliaikaishakemistoon ja node_modules linkitetään.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const P = 'harjoittelija/chunkPlayer.ts', S = 'harjoittelija/SongJourney.tsx';
const unit = ['tests/chunkPlayer.test.ts', 'tests/contextClock.test.ts'];
const SPEC = 'song-d2-tuotantovalmius.spec.ts', USE = 'song-d2-kaytto.spec.ts';
/** [tiedosto, korvattava, tilalle, testit]: yksikkötestit tai [spec, otsikko]. */
const mutations = {
  'odotus-varaa-pumpun': [P, 'if (this.awaitBytes(session, start)) return;', '', unit],
  'odotustila-puuttuu': [P, 'session.awaitingBytes = true;\n    this.setWaiting(true);', 'session.awaitingBytes = true;', unit],
  'vanha-odotus-jatkaa': [P, 'missing().then(() => {\n      if (this.session !== session) return;', 'missing().then(() => {', unit],
  'vanhan-odotuksen-virhe': [P, 'error => { if (this.session === session) this.fail(error); });', 'error => { this.fail(error); });', unit],
  'vanhan-purun-virhe': [P, '} catch (error) {\n      if (this.session === session) this.fail(error);', '} catch (error) {\n      this.fail(error);', unit],
  'loppu-ajastuksessa': [P, "this.obtain(0).catch(() => this.record('alku-esipurku-virhe'));\n            this.endIfFinished(session);", "this.obtain(0).catch(() => this.record('alku-esipurku-virhe'));", unit],
  'loppu-purun-aikana': [P, 'session.ending = true;\n          this.endIfFinished(session);\n          return;', 'session.ending = true;\n          return;', unit],
  'virhe-hukkaa-kohdan': [P, 'this.stopSession();\n    this.offset = at;', 'this.stopSession();\n    void at;', unit],
  'resume-ilman-aikarajaa': ['harjoittelija/contextClock.ts', "await withTimeout(context.resume(), timeoutMs, 'resume'); } catch { /* tila", "await context.resume(); void timeoutMs; } catch { /* tila", unit],
  'uusi-soitin-ilman-miksausta': [S, 'applyLevels();\n      player.setLoop(loopOn);\n      if (EXPOSE', 'player.setLoop(loopOn);\n      if (EXPOSE', [USE, 'MP3-lataus kesken toiston']],
  'uusi-soitin-ilman-looppia': [S, 'applyLevels();\n      player.setLoop(loopOn);\n      if (EXPOSE', 'applyLevels();\n      if (EXPOSE', ['song-d2-sovellusvaihto.spec.ts', 'paluun jälkeen Soita luo uuden']],
  'aloitushetken-miksaus': [S, 'if (pendingSeek.current !== null) { player.seek(pendingSeek.current)', 'applyLevels(); player.setLoop(loopOn);\n    if (pendingSeek.current !== null) { player.seek(pendingSeek.current)', [USE, 'latauksen aikana tehdyt']],
  'kelaus-ei-vapauta-odottavaa': [S, "{ pendingSeek.current = null; player.seek(at); }", '{ player.seek(at); }', [SPEC, 'uusin kelaus voittaa']],
  'virheen-kohta-unohtuu': [S, 'const at = player.position();\n        pendingSeek.current = at;', 'const at = player.position();', [SPEC, 'katkeaminen kesken soiton']],
  'palautus-unohtaa-kohdan': [S, 'const at = pendingSeek.current ?? d1.current?.player.position() ?? 0;', 'const at = d1.current?.player.position() ?? 0;', [SPEC, 'epäonnistunut palautus ensimmäisen']],
  'peruutus-aloittaa-alusta': [S, "if (loading && (loading.state === 'ladataan' || loading.state === 'puretaan')) {", 'if (loading && !freshContextNeeded.current && (loading.state === \'ladataan\' || loading.state === \'puretaan\')) {', [SPEC, 'Peruuta lataus peruu']],
  'soitto-taustalla': [S, "if (freshContextNeeded.current) {\n        setRecoveryNote('Soitin oli taustalla. Paina", "if (freshContextNeeded.current && false as boolean) {\n        setRecoveryNote('Soitin oli taustalla. Paina", [SPEC, 'piiloutuminen äänen palautuksen']],
  'resume-jaa-odottamaan': [S, 'Promise.resolve() : resumeContext(context);', 'Promise.resolve() : (resumeContext, context.resume());', [SPEC, 'ratkeamaton resume']],
  'vanha-konteksti-keskeyttaa': [S, 'current.context.onstatechange = null;', '', [SPEC, 'suljetun vanhan kontekstin']],
  'vanha-ohje-jaa': [S, "setLegacyOffer(false);\n    setRecoveryNote('');\n    setVersion", 'setLegacyOffer(false);\n    setVersion', [SPEC, 'versionvaihto poistaa']],
  'julkinen-koukku': [S, 'const EXPOSE_PLAYER_HOOK = D2_MODE && typeof', "const EXPOSE_PLAYER_HOOK = D2_MODE && PARAMS.has('valjas') || D2_MODE && typeof", [SPEC, 'diagnostiikka- ja mittausparametrit']],
  'julkinen-naytetaajuus': [S, "EXPOSE_PLAYER_HOOK && PARAMS.get('naytetaajuus') === '44100' ? 44100 : 48000", "Number(PARAMS.get('naytetaajuus')) || 48000", [SPEC, 'diagnostiikka- ja mittausparametrit']],
  'arvattu-kalibrointi': [P, 'if (delay !== null) {\n        this.decoderDelay = delay;', 'if (delay !== null || true) {\n        this.decoderDelay = delay ?? 0;', [SPEC, 'MP3-purkua ei voi kohdistaa']],
};

const root = process.cwd();
const dir = mkdtempSync(join(tmpdir(), 'd2-mutaatiot-'));
const port = 20000 + (process.pid % 20000);
const requested = process.argv.slice(2);
try {
  execFileSync('/bin/sh', ['-c', 'git archive HEAD | tar -x -C "$0"', dir], { cwd: root });
  symlinkSync(join(root, 'node_modules'), join(dir, 'node_modules'));
  writeFileSync(join(dir, 'playwright.mutaatio.config.ts'), `import base from './playwright.config';
export default { ...base, projects: base.projects!.filter(p => p.name === 'desktop'), use: { ...base.use, trace: 'off' as const, baseURL: 'http://127.0.0.1:${port}' },
  webServer: { command: 'python3 -m http.server ${port} --bind 127.0.0.1', url: 'http://127.0.0.1:${port}', reuseExistingServer: false, stderr: 'ignore' as const } };
`);
  const run = (script, args) => spawnSync(process.execPath, [script, ...args], { cwd: dir, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, env: { ...process.env, FORCE_COLOR: undefined, NO_COLOR: '1' } });
  const plain = text => text.replace(/\x1b\[[0-9;]*[A-Za-z]/g, '');
  const build = () => { const r = run('node_modules/vite/bin/vite.js', ['build', '--logLevel', 'error']); if (r.status) throw new Error('käännös: ' + r.stderr + r.stdout); };
  const test = target => (target === unit
    ? run('node_modules/vitest/vitest.mjs', ['run', ...unit])
    : run('node_modules/@playwright/test/cli.js', ['test', '-c', 'playwright.mutaatio.config.ts', target[0], '--grep', target[1], '--retries=0', '--reporter=line']));
  for (const [name, [file, from, to, target]] of Object.entries(mutations)) {
    if (requested.length && !requested.includes(name)) continue;
    const path = join(dir, file), source = readFileSync(path, 'utf8');
    if (source.split(from).length !== 2) throw new Error(`${name}: korvattava kohta ei ole yksikäsitteinen`);
    if (target !== unit) { build(); const clean = test(target); if (clean.status) throw new Error(`${name}: testi ei mene läpi ilman mutaatiota\n${clean.stdout}`); }
    writeFileSync(path, source.replace(from, to));
    if (target !== unit) build();
    const result = test(target);
    const executed = target === unit ? /Tests\s+\d+ failed/.test(plain(result.stdout)) : /\b1 failed\b/.test(plain(result.stdout));
    const rejected = result.status === 1 && executed;
    console.log(JSON.stringify({ mutaatio: name, hylatty: rejected, testi: target === unit ? 'vitest' : target.join(': ') }));
    if (!rejected) { process.exitCode = 1; console.error(result.stdout.slice(-1500), result.stderr.slice(-500)); }
    writeFileSync(path, source);
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
