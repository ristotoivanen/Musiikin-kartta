// Beta-regressio (#222): CI-skriptien omat testit. Aja: node --test tools/ci/ci.test.mjs
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { vertaa } from './kooste.mjs';
import { luokittele, onDokumentti, paata } from './luokittele.mjs';
import { AINA, RASKAAT, arvioi, kooste } from './portti.mjs';
import { versiopoikkeama } from './tarkista-bundlet.mjs';

const tyonkulku = readFileSync(new URL('../../.github/workflows/beta-regressio.yml', import.meta.url), 'utf8');

describe('luokittelu', () => {
  it('tunnistaa dokumentaation', () => {
    for (const polku of ['README.md', 'CLAUDE.md', 'docs/qa/x/raportti.md', 'docs/qa/x/kuva.png', 'docs/x/mittaus.json',
      'reviews/katselmus.md', 'auditoinnit/2026/loki.log', 'harjoittelija/README.md']) assert.ok(onDokumentti(polku), polku);
  });
  it('vaatii täyden ajon koodille, testeille, työnkuluille, buildille ja skripteille myös dokumenttikansioissa', () => {
    for (const polku of ['.github/workflows/beta-regressio.yml', '.github/OHJE.md', 'package.json', 'package-lock.json', 'playwright.config.ts',
      'vite.config.ts', 'tests/site.test.ts', 'tests/fixtures/issue-117-legacy-urls.json', 'tools/ci/portti.mjs', 'assets/otelauta.js',
      'assets/audio/soinnut/x.m4a', 'pelit/ensikeikka/index.html', 'index.html', 'book/osa-1.html', 'images/kuva.png', 'pdf/musiikin-kartta.pdf',
      'docs/qa/x/mittaa.mjs', 'docs/qa/x/mittaa.cjs', 'docs/x.py', 'docs/x.html', 'docs/x.yml', 'docs/aani.m4a', 'docs', 'reviews/x.ts']) {
      assert.ok(!onDokumentti(polku), polku);
    }
  });
  it('yksikin koodimuutos riittää täyteen ajoon, ja tyhjä joukko on täysi ajo', () => {
    assert.equal(luokittele(['docs/a.md', 'README.md']).kevyt, true);
    assert.deepEqual(luokittele(['docs/a.md', 'assets/a.css']).vaativat, ['assets/a.css']);
    assert.equal(luokittele(['docs/a.md', 'assets/a.css']).kevyt, false);
    assert.equal(luokittele([]).kevyt, false);
  });
  const valeGit = (vanhemmat, polut) => (komento, ...args) => {
    if (komento === 'rev-list') return ['yhdistelma', ...vanhemmat].join(' ') + '\n';
    assert.deepEqual([komento, ...args], ['diff', '--name-only', '-z', '--no-renames', 'HEAD^1', 'HEAD']);
    return polut.map(polku => polku + '\0').join('');
  };
  it('lukee PR:n muutokset yhdistelmäcommitista', () => {
    const pr = polut => paata({ tapahtuma: 'pull_request', prHead: 'kärki', git: valeGit(['beta', 'kärki'], polut) });
    assert.equal(pr(['docs/ä ö.md']).kevyt, true);
    assert.equal(pr(['docs/a.md', 'musapelit.html']).kevyt, false);
  });
  it('siirretty lähdetiedosto näkyy vanhalla polullaan ja vaatii täyden ajon', () => {
    assert.equal(luokittele(['harjoittelija/audio.ts', 'docs/audio.md']).kevyt, false);
  });
  it('käsin käynnistetty ajo ja epäselvä checkout ovat aina täysiä ajoja', () => {
    assert.equal(paata({ tapahtuma: 'workflow_dispatch', prHead: '', git: () => assert.fail('git ei kuulu kutsua') }).kevyt, false);
    assert.equal(paata({ tapahtuma: 'pull_request', prHead: 'kärki', git: valeGit(['beta'], ['docs/a.md']) }).kevyt, false);
    assert.equal(paata({ tapahtuma: 'pull_request', prHead: 'kärki', git: valeGit(['beta', 'toinen'], ['docs/a.md']) }).kevyt, false);
  });
});

describe('portti', () => {
  const tarpeet = (kevyt, muutokset = {}) => Object.fromEntries([...AINA, ...RASKAAT].map(tyo => [tyo, {
    result: muutokset[tyo] ?? (kevyt === 'true' && RASKAAT.includes(tyo) ? 'skipped' : 'success'),
    outputs: tyo === 'luokittelu' ? { kevyt } : {},
  }]));
  it('hyväksyy täyden vihreän ajon ja kevyen polun', () => {
    assert.equal(arvioi(tarpeet('false')).ok, true);
    assert.equal(arvioi(tarpeet('true')).ok, true);
  });
  it('hylkää jokaisen työn jokaisen muun lopputuloksen täydessä ajossa', () => {
    for (const tyo of [...AINA, ...RASKAAT]) for (const tulos of ['failure', 'cancelled', 'skipped', 'timed_out', '', 'tuntematon']) {
      assert.equal(arvioi(tarpeet('false', { [tyo]: tulos })).ok, false, `${tyo}: ${tulos}`);
    }
  });
  it('kevyt polku sallii raskaille töille vain ohituksen eikä koskaan ohita aina ajettavia', () => {
    for (const tyo of RASKAAT) for (const tulos of ['failure', 'cancelled']) assert.equal(arvioi(tarpeet('true', { [tyo]: tulos })).ok, false);
    for (const tyo of AINA) for (const tulos of ['skipped', 'cancelled', 'failure']) assert.equal(arvioi(tarpeet('true', { [tyo]: tulos })).ok, false);
  });
  it('hylkää puuttuvan työn, puuttuvan luokittelun ja tuntemattoman työn', () => {
    for (const tyo of [...AINA, ...RASKAAT]) { const t = tarpeet('false'); delete t[tyo]; assert.equal(arvioi(t).ok, false, tyo); }
    for (const kevyt of [undefined, '', 'kyllä', 'True']) assert.equal(arvioi(tarpeet(kevyt)).ok, false);
    assert.equal(arvioi({ ...tarpeet('false'), uusi: { result: 'success', outputs: {} } }).ok, false);
    assert.equal(arvioi({}).ok, false);
  });
  it('kooste kertoo hylkäyksen, kevyen polun ja uusinta-ajon', () => {
    assert.match(kooste(arvioi(tarpeet('false'))), /^## Beta-regressioportti: LÄPI\n/);
    assert.match(kooste(arvioi(tarpeet('true'))), /LÄPI \(kevyt dokumentaatiopolku\)/);
    assert.match(kooste(arvioi(tarpeet('false', { pdf: 'cancelled' }))), /HYLÄTTY[\s\S]*\| pdf \| cancelled \| \*\*hylätty\*\*/);
    assert.doesNotMatch(kooste(arvioi(tarpeet('false')), '1'), /Uusinta-ajo/);
    assert.match(kooste(arvioi(tarpeet('false')), '2'), /Uusinta-ajo \(yritys 2\)/);
  });
  it('tuntee täsmälleen työnkulun työt', () => {
    const tyot = [...tyonkulku.split(/^jobs:$/m)[1].matchAll(/^ {2}([a-z]+):$/gm)].map(osuma => osuma[1]);
    assert.deepEqual(tyot.filter(tyo => tyo !== 'portti').sort(), [...AINA, ...RASKAAT].sort());
    const needs = tyonkulku.split(/^ {2}portti:$/m)[1].match(/needs: \[([^\]]+)\]/)[1].split(',').map(tyo => tyo.trim());
    assert.deepEqual(needs.sort(), [...AINA, ...RASKAAT].sort());
  });
});

describe('työnkulku', () => {
  it('ei pyydä kirjoitusoikeutta, ei pushaa eikä ohita virheitä', () => {
    assert.match(tyonkulku, /^permissions:\n {2}contents: read$/m);
    assert.equal(tyonkulku.match(/permissions:/g).length, 1);
    for (const kielletty of [/: write\b/, /git push/, /git commit/, /continue-on-error/, /pull_request_target/, /secrets\./, /--pass-with-no-tests/, /paths(-ignore)?:/, /max-failures/]) {
      assert.doesNotMatch(tyonkulku, kielletty);
    }
    for (const retry of tyonkulku.matchAll(/--retries=(\d+)/g)) assert.equal(retry[1], '0');
  });
  it('vain PR-ajo tuottaa portin vaadittavaksi tarkoitetun nimen', () => {
    const portti = tyonkulku.split(/^ {2}portti:$/m)[1];
    assert.match(portti, /name: \$\{\{ github\.event_name == 'pull_request' && 'Beta-regressioportti' \|\| 'Beta-regressioportti \(käsin\)' \}\}/);
    assert.match(portti, /if: \$\{\{ always\(\) \}\}/);
  });
  it('kiinnittää actionit commitiin ja Noden täsmälliseen versioon', () => {
    for (const [, viite] of tyonkulku.matchAll(/uses: (\S+)/g)) assert.match(viite, /^actions\/[a-z-]+@[0-9a-f]{40}$/);
    assert.match(tyonkulku, /^ {2}NODE_VERSION: '\d+\.\d+\.\d+'$/m);
  });
});

describe('selainkooste', () => {
  const spec = (title, line, projects) => ({ title, file: 'a.spec.ts', line, tests: projects.map(([projectName, status, results]) => ({ projectName, status, results })) });
  const raportti = (...specs) => ({ suites: [{ title: 'a.spec.ts', file: 'a.spec.ts', specs, suites: [] }], errors: [] });
  const ajo = (...tilat) => tilat.map((status, retry) => ({ status, retry, duration: 1000 }));
  const luettelo = raportti(spec('yksi', 1, [['desktop', 'skipped', []], ['phone', 'skipped', []]]), spec('kaksi', 9, [['desktop', 'skipped', []]]));
  const vihrea = raportti(spec('yksi', 1, [['desktop', 'expected', ajo('passed')], ['phone', 'skipped', ajo('skipped')]]), spec('kaksi', 9, [['desktop', 'expected', ajo('passed')]]));
  it('hyväksyy täyden ajon ja laskee ohitukset erikseen', () => {
    const tulos = vertaa(luettelo, vihrea);
    assert.deepEqual([tulos.ok, tulos.odotettu, tulos.ryhmat.lapi.length, tulos.ryhmat.ohitetut.length], [true, 3, 2, 1]);
  });
  it('ei riipu raportoidusta rivinumerosta, mutta erottaa saman otsikon eri ryhmissä ja tiedostoissa', () => {
    const siirretty = raportti(spec('yksi', 40, [['desktop', 'expected', ajo('passed')], ['phone', 'skipped', ajo('skipped')]]), spec('kaksi', 148, [['desktop', 'expected', ajo('passed')]]));
    assert.equal(vertaa(luettelo, siirretty).ok, true);
    const ryhmissa = (...nimet) => ({ suites: [{ title: 'a.spec.ts', file: 'a.spec.ts', specs: [], suites: nimet.map(title => ({ title, file: 'a.spec.ts', specs: [spec('yksi', 1, [['desktop', 'expected', ajo('passed')]])] })) }], errors: [] });
    assert.equal(vertaa(ryhmissa('A', 'B'), ryhmissa('A', 'B')).ok, true);
    assert.equal(vertaa(ryhmissa('A', 'B'), ryhmissa('A', 'C')).ok, false);
    assert.equal(vertaa(ryhmissa('A', 'B'), ryhmissa('A')).ok, false);
    assert.equal(vertaa(ryhmissa('A'), ryhmissa('A', 'A')).ok, false);
  });
  it('hylkää kadonneen shardin, kaatuneen, epävakaan, uusitun ja ajamatta jääneen testin', () => {
    const muutettu = (...projektit) => raportti(spec('yksi', 1, projektit), spec('kaksi', 9, [['desktop', 'expected', ajo('passed')]]));
    const desktop = ['desktop', 'expected', ajo('passed')];
    for (const tulos of [
      raportti(spec('kaksi', 9, [['desktop', 'expected', ajo('passed')]])),
      muutettu(desktop, ['phone', 'unexpected', ajo('failed')]),
      muutettu(desktop, ['phone', 'flaky', ajo('failed', 'passed')]),
      muutettu(desktop, ['phone', 'expected', ajo('failed', 'passed')]),
      muutettu(desktop, ['phone', 'skipped', []]),
      muutettu(desktop),
      { ...vihrea, errors: [{ message: 'palvelin ei käynnistynyt' }] },
      raportti(),
    ]) assert.equal(vertaa(luettelo, tulos).ok, false);
    const kesken = vertaa(luettelo, muutettu(desktop, ['phone', 'skipped', []])).ryhmat;
    assert.deepEqual([kesken.ohitetut.length, kesken.ajamatta.length], [0, 1]);
    assert.equal(vertaa(raportti(), raportti()).ok, false);
    assert.equal(vertaa(raportti(), vihrea).ok, false);
  });
});

describe('versiotunniste', () => {
  const kaannos = Buffer.from('x'), tiiviste = createHash('sha256').update(kaannos).digest('hex').slice(0, 12);
  it('hyväksyy vain käännöksen oman tiivisteen', () => {
    const polku = 'assets/harjoittelija/app.js';
    assert.equal(versiopoikkeama('a.html', `import '${polku}?v=${tiiviste}'`, kaannos, polku), null);
    for (const html of ['', `import '${polku}'`, `import '${polku}?v=000000000000'`, `import '${polku}?v=${tiiviste}0'`, `import '${polku}?v=${tiiviste.slice(0, 6)}'`]) {
      assert.match(versiopoikkeama('a.html', html, kaannos, polku), /odotettiin/);
    }
  });
});
