#!/usr/bin/env python3
"""#225 L1: rajatun julkaisualueen kokoajan regressiot.

Ajo repon juuresta: python3 tests/julkaisualue-225.py
Testit rakentavat pieniä Git-repoja väliaikaishakemistoon eivätkä koske työpuuhun.
"""

import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
TOOL = REPO / 'tools' / 'julkaisu' / 'kokoa-julkaisu.py'
CONFIG = {
    'versio': 1,
    'juuritiedostot': ['LICENSE', 'index.html'],
    'lisenssit': ['assets/audio/LISENSSI.md'],
    'vain_esikatselu': ['beta.html'],
}
BASE = {
    'LICENSE': 'MIT',
    'index.html': '<!doctype html><link rel="stylesheet" href="assets/s.css?v=1"><script src="assets/a.js?v=2"></script>'
                  '<a href="book/osa-1.html#x">1</a><a href="book/">kirja</a><audio src="assets/audio/x.mp3"></audio>',
    'book/index.html': '<a href="../index.html">koti</a>',
    'book/osa-1.html': '<a href="../">koti</a><a href="/book/index">kirja</a>',
    'assets/s.css': 'body{background:url(kuva.svg)}',
    'assets/kuva.svg': '<svg/>',
    'assets/a.js': "import { b } from './b.js?v=3';",
    'assets/b.js': 'export const b = 1;',
    'assets/a.js.map': '{}',
    'assets/x.d.ts': 'export {};',
    'assets/README.md': 'sisäinen',
    'assets/audio/x.mp3': 'ID3',
    'assets/audio/LISENSSI.md': 'CC0',
    'docs/sisainen.html': '<p>sisäinen</p>',
    'tests/testi.ts': 'test',
    'tools/julkaisu/julkaisualue.json': json.dumps(CONFIG),
    'functions/assets/audio/[[path]].ts': 'export const onRequest = () => {}',
    '.github/x.yml': 'on: push',
    'package.json': '{}',
    '.gitignore': '/dist/\n',
}


def run(cmd, cwd, env=None, check=True):
    return subprocess.run(cmd, cwd=cwd, env=env, capture_output=True, text=True, check=check)


class Repo:
    def __init__(self, files):
        self.dir = Path(tempfile.mkdtemp(prefix='julkaisualue-'))
        self.root = self.dir / 'repo'
        self.root.mkdir()
        tool = self.root / 'tools' / 'julkaisu'
        tool.mkdir(parents=True)
        shutil.copy(TOOL, tool / 'kokoa-julkaisu.py')
        for path, text in files.items():
            target = self.root / path
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(text, encoding='utf-8')
        run(['git', 'init', '-q', '-b', 'main'], self.root)
        run(['git', 'add', '-A'], self.root)
        run(['git', '-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-q', '-m', 'alku'], self.root)
        self.commit = run(['git', 'rev-parse', 'HEAD'], self.root).stdout.strip()

    def build(self, *args, env=None, cwd=None):
        full_env = {k: v for k, v in os.environ.items() if not k.startswith(('CF_PAGES', 'JULKAISU_'))}
        full_env.update(env or {})
        return run([sys.executable, str(self.root / 'tools/julkaisu/kokoa-julkaisu.py'), *args],
                   cwd or self.root, env=full_env, check=False)

    def manifest(self, out):
        return json.loads((Path(out) / 'julkaisu-manifesti.json').read_text(encoding='utf-8'))

    def cleanup(self):
        shutil.rmtree(self.dir, ignore_errors=True)


class Kokoaminen(unittest.TestCase):
    def setUp(self):
        self.repo = Repo(BASE)
        self.addCleanup(self.repo.cleanup)

    def out(self, name='out'):
        return str(self.repo.dir / name)

    def test_tuotanto_julkaisee_vain_sallitut(self):
        result = self.repo.build('--revision', 'HEAD', '--profiili', 'tuotanto', '--tulos', self.out())
        self.assertEqual(result.returncode, 0, result.stderr)
        manifest = self.repo.manifest(self.out())
        self.assertEqual(sorted(manifest['tiedostot']), [
            'LICENSE', 'assets/a.js', 'assets/audio/LISENSSI.md', 'assets/audio/x.mp3', 'assets/b.js', 'assets/kuva.svg',
            'assets/s.css', 'book/index.html', 'book/osa-1.html', 'index.html'])
        self.assertEqual(manifest['commit'], self.repo.commit)
        self.assertEqual(manifest['profiili'], 'tuotanto')
        written = sorted(p.relative_to(self.out()).as_posix() for p in Path(self.out()).rglob('*') if p.is_file())
        self.assertEqual(written, sorted([*manifest['tiedostot'], 'julkaisu-manifesti.json']))

    def test_kokoaminen_on_toistettava(self):
        self.repo.build('--revision', 'HEAD', '--profiili', 'tuotanto', '--tulos', self.out('a'))
        self.repo.build('--revision', 'HEAD', '--profiili', 'tuotanto', '--tulos', self.out('b'))
        a = (Path(self.out('a')) / 'julkaisu-manifesti.json').read_bytes()
        b = (Path(self.out('b')) / 'julkaisu-manifesti.json').read_bytes()
        self.assertEqual(a, b)

    def commit(self, files, remove=()):
        for path, text in files.items():
            target = self.repo.root / path
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(text, encoding='utf-8')
        for path in remove:
            (self.repo.root / path).unlink()
        run(['git', 'add', '-A'], self.repo.root)
        run(['git', '-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-q', '-m', 'muutos'], self.repo.root)

    def assertRejected(self, result, text):
        self.assertEqual(result.returncode, 1, result.stdout)
        self.assertIn('JULKAISUALUE HYLÄTTY', result.stderr)
        self.assertIn(text, result.stderr)
        self.assertFalse(Path(self.out()).exists(), 'Hylätty kokoaminen ei saa luoda tulosta')

    def test_beta_sivu_vain_esikatselussa(self):
        self.commit({'beta.html': '<a href="index.html">x</a>'})
        self.assertRejected(self.repo.build('--revision', 'HEAD', '--profiili', 'tuotanto', '--tulos', self.out()),
                            'vain esikatseluun')
        result = self.repo.build('--revision', 'HEAD', '--profiili', 'esikatselu', '--tulos', self.out())
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn('beta.html', self.repo.manifest(self.out())['tiedostot'])

    def test_tuotantosivu_ei_saa_linkittaa_beta_sivuun(self):
        self.commit({'book/index.html': '<a href="../beta.html">beta</a><a href="../index.html">x</a>'})
        result = self.repo.build('--revision', 'HEAD', '--profiili', 'tuotanto', '--tulos', self.out())
        self.assertRejected(result, 'beta.html')

    def test_tuotantosivun_skripti_ei_saa_ohjata_beta_sivulle(self):
        # Viitetarkistus ei näe skriptin merkkijonoa; vuototarkistus näkee.
        self.commit({'book/index.html': '<a href="../index.html">x</a><script>location.assign("beta.html")</script>'})
        result = self.repo.build('--revision', 'HEAD', '--profiili', 'tuotanto', '--tulos', self.out())
        self.assertRejected(result, 'viittaavat vain esikatseluun kuuluvaan sivuun')

    def test_listaamaton_juurisivu_hylataan(self):
        self.commit({'kokeilu.html': '<p>uusi</p>'})
        self.assertRejected(self.repo.build('--revision', 'HEAD', '--profiili', 'esikatselu', '--tulos', self.out()),
                            'kokeilu.html: juuren HTML-sivu puuttuu')

    def test_puuttuva_pakollinen_tiedosto_hylataan(self):
        self.commit({}, remove=['LICENSE'])
        self.assertRejected(self.repo.build('--revision', 'HEAD', '--profiili', 'tuotanto', '--tulos', self.out()),
                            'LICENSE: luettelossa, mutta puuttuu')

    def test_rikkinainen_viite_hylataan(self):
        self.commit({'book/osa-1.html': '<script src="../assets/puuttuu.js?v=1"></script>'})
        self.assertRejected(self.repo.build('--revision', 'HEAD', '--profiili', 'tuotanto', '--tulos', self.out()),
                            'assets/puuttuu.js')

    def test_julkaisualueen_ulkopuolinen_viite_hylataan(self):
        self.commit({'book/osa-1.html': '<a href="../docs/sisainen.html">sisäinen</a>'})
        self.assertRejected(self.repo.build('--revision', 'HEAD', '--profiili', 'tuotanto', '--tulos', self.out()),
                            'docs/sisainen.html')

    def test_moduulituonnin_kohde_tarkistetaan(self):
        self.commit({'assets/a.js': "import { c } from './c.js?v=4';"})
        self.assertRejected(self.repo.build('--revision', 'HEAD', '--profiili', 'tuotanto', '--tulos', self.out()),
                            'assets/c.js')

    def test_symlinkki_hylataan(self):
        os.symlink('b.js', self.repo.root / 'assets' / 'linkki.js')
        self.commit({})
        self.assertRejected(self.repo.build('--revision', 'HEAD', '--profiili', 'tuotanto', '--tulos', self.out()),
                            'ei tavallinen tiedosto')

    def test_tulos_ei_saa_olla_olemassa(self):
        Path(self.out()).mkdir()
        result = self.repo.build('--revision', 'HEAD', '--profiili', 'tuotanto', '--tulos', self.out())
        self.assertEqual(result.returncode, 1)
        self.assertIn('on jo olemassa', result.stderr)

    def test_repon_sisainen_tulos_vain_ignoroituun_hakemistoon(self):
        result = self.repo.build('--revision', 'HEAD', '--profiili', 'tuotanto', '--tulos', 'julkaisu')
        self.assertEqual(result.returncode, 1)
        self.assertIn('.gitignoressa', result.stderr)
        result = self.repo.build('--revision', 'HEAD', '--profiili', 'tuotanto', '--tulos', 'dist')
        self.assertEqual(result.returncode, 0, result.stderr)

    def test_pages_profiili_haarasta(self):
        for branch, profile in (('main', 'tuotanto'), ('beta', 'esikatselu'), ('claude/x', 'esikatselu')):
            shutil.rmtree(self.repo.root / 'dist', ignore_errors=True)
            env = {'CF_PAGES': '1', 'CF_PAGES_BRANCH': branch, 'CF_PAGES_COMMIT_SHA': self.repo.commit}
            result = self.repo.build(env=env)
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertEqual(self.repo.manifest(self.repo.root / 'dist')['profiili'], profile, branch)
        shutil.rmtree(self.repo.root / 'dist')
        env = {'CF_PAGES': '1', 'CF_PAGES_BRANCH': 'julkaisu', 'JULKAISU_TUOTANTOHAARA': 'julkaisu'}
        self.assertEqual(self.repo.build(env=env).returncode, 0)
        self.assertEqual(self.repo.manifest(self.repo.root / 'dist')['profiili'], 'tuotanto')

    def test_pages_ilman_haaraa_ja_paikallisesti_ilman_profiilia_hylataan(self):
        self.assertEqual(self.repo.build(env={'CF_PAGES': '1'}).returncode, 1)
        self.assertEqual(self.repo.build('--revision', 'HEAD', '--tulos', self.out()).returncode, 1)

    def test_pages_muuttunut_tyopuu_hylataan(self):
        (self.repo.root / 'assets' / 'b.js').write_text('export const b = 2;', encoding='utf-8')
        env = {'CF_PAGES': '1', 'CF_PAGES_BRANCH': 'main'}
        result = self.repo.build(env=env)
        self.assertEqual(result.returncode, 1)
        self.assertIn('työpuun tavut eivät vastaa commitia', result.stderr)
        self.assertFalse((self.repo.root / 'dist').exists())

    def test_pages_committoimaton_tiedosto_ei_julkaistu(self):
        (self.repo.root / 'assets' / 'uusi.js').write_text('1', encoding='utf-8')
        result = self.repo.build(env={'CF_PAGES': '1', 'CF_PAGES_BRANCH': 'main'})
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertNotIn('assets/uusi.js', self.repo.manifest(self.repo.root / 'dist')['tiedostot'])

    def test_pages_commit_ristiriita_hylataan(self):
        env = {'CF_PAGES': '1', 'CF_PAGES_BRANCH': 'main', 'CF_PAGES_COMMIT_SHA': '0' * 40}
        result = self.repo.build(env=env)
        self.assertEqual(result.returncode, 1)
        self.assertIn('ei vastaa työpuun HEADia', result.stderr)

    def test_ilman_gitia_sama_julkaisualue(self):
        self.repo.build('--revision', 'HEAD', '--profiili', 'tuotanto', '--tulos', self.out('git'))
        plain = self.repo.dir / 'plain'
        archive = run(['git', 'archive', '--format=tar', 'HEAD'], self.repo.root).stdout
        plain.mkdir()
        subprocess.run(['tar', '-x', '-C', str(plain)], input=subprocess.run(
            ['git', 'archive', 'HEAD'], cwd=self.repo.root, capture_output=True).stdout, check=True)
        self.assertTrue(archive)
        tool = [sys.executable, str(plain / 'tools/julkaisu/kokoa-julkaisu.py')]
        base_env = {k: v for k, v in os.environ.items() if not k.startswith(('CF_PAGES', 'JULKAISU_'))}
        env = {**base_env, 'CF_PAGES': '1', 'CF_PAGES_BRANCH': 'main', 'CF_PAGES_COMMIT_SHA': self.repo.commit,
               'GIT_CEILING_DIRECTORIES': str(self.repo.dir)}
        result = subprocess.run(tool, cwd=plain, env=env, capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(self.repo.manifest(plain / 'dist'), self.repo.manifest(self.out('git')))
        shutil.rmtree(plain / 'dist')
        result = subprocess.run(tool, cwd=plain, env={**env, 'JULKAISU_VAADI_GIT': '1'}, capture_output=True, text=True)
        self.assertEqual(result.returncode, 1)
        self.assertIn('JULKAISU_VAADI_GIT', result.stderr)


class NykyinenPuu(unittest.TestCase):
    """Kokoaa tämän repon HEADin ja tarkistaa julkaisualueen rajauksen."""

    def test_head_julkaisualue(self):
        profile = 'esikatselu' if (REPO / 'otelautaopas-beta.html').exists() else 'tuotanto'
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / 'julkaisu'
            result = run([sys.executable, str(TOOL), '--revision', 'HEAD', '--profiili', profile, '--tulos', str(out)],
                         REPO, check=False)
            self.assertEqual(result.returncode, 0, result.stderr)
            manifest = json.loads((out / 'julkaisu-manifesti.json').read_text(encoding='utf-8'))
            files = manifest['tiedostot']
            for path in files:
                top = path.split('/')[0]
                self.assertNotIn(top, {'docs', 'tests', 'tools', 'auditoinnit', 'functions', '.github'}, path)
                self.assertFalse(path.endswith(('.map', '.ts', '.tsx', '.py')), path)
            self.assertIn('index.html', files)
            self.assertIn('assets/harjoittelija/app.js', files)
            self.assertEqual(profile == 'esikatselu', 'otelautaopas-beta.html' in files)


if __name__ == '__main__':
    unittest.main(verbosity=2)
