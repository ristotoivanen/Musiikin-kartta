#!/usr/bin/env python3
"""#225 L6, L9 ja L11: julkaisusuojien regressiot ja negatiiviset kontrollit.

Ajo repon juuresta: python3 tests/julkaisusuojat-225.py
Testit luovat pieniä artefakteja ja Git-repoja väliaikaishakemistoon eivätkä koske työpuuhun.
Jokaisella hylkäyssäännöllä on negatiivinen kontrolli: rikottu syöte, jonka tarkistimen on hylättävä.
"""

import hashlib
import importlib.util
import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

# L1.6/P1: tämän prosessin moduulilataukset ja testien Python-aliprosessit eivät kirjoita tavukoodia. Ulkoiseen
# PYTHONDONTWRITEBYTECODE-muuttujaan ei luoteta: GitHub Actions ei aseta sitä, ja ilman tätä L1.5:n sisarmoduulin
# .pyc päätyi fixture-repoihin ja git add -A otti sen seuraavaan committiin.
sys.dont_write_bytecode = True
PYTHON = (sys.executable, '-B')
VALIMUISTI = ('__pycache__/', '.pyc', '.pyo')

REPO = Path(__file__).resolve().parents[1]
TOOLS = REPO / 'tools' / 'julkaisu'
L6 = TOOLS / 'tarkista-js-versiot.py'
L9 = TOOLS / 'tarkista-rc-kohde.py'
PORTTI = TOOLS / 'julkaisuportti.py'
L11 = TOOLS / 'vertaa-mediamanifestit.py'
VERTAILU = TOOLS / 'kokoa-vertailuartefakti.py'


def load(path, name):
    sys.path.insert(0, str(TOOLS))
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def sha(data):
    return hashlib.sha256(data).hexdigest()


def v(data, n=10):
    return sha(data)[:n]


def write_artifact(root, files, manifest=True):
    root = Path(root)
    for path, data in files.items():
        target = root / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data if isinstance(data, bytes) else data.encode('utf-8'))
    if manifest:
        entries = {}
        for path in sorted(files):
            data = (root / path).read_bytes()
            entries[path] = {'sha256': sha(data), 'git': hashlib.sha1(b'blob %d\0' % len(data) + data).hexdigest(),
                             'koko': len(data)}
        (root / 'julkaisu-manifesti.json').write_text(json.dumps(
            {'versio': 2, 'profiili': 'tuotanto', 'commit': '0' * 40, 'tiedostoja': len(entries), 'tavuja': 0,
             'tiedostot': entries, 'functions': {}}), encoding='utf-8')
    return root


def run(tool, *args, cwd=None, env=None):
    result = subprocess.run([*PYTHON, str(tool), *map(str, args)], cwd=cwd or REPO, capture_output=True,
                            text=True, env=env)
    try:
        report = json.loads(result.stdout)
    except json.JSONDecodeError:
        report = None
    return result.returncode, report, result.stderr


def kinds(report, key='virheet'):
    return sorted({item['laji'] for item in report.get(key, [])})


class Temp(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix='julkaisusuojat-'))
        self.addCleanup(shutil.rmtree, self.tmp, True)

    def path(self, name):
        return self.tmp / name

    def exceptions(self, items, name='poikkeukset.json'):
        target = self.path(name)
        target.write_text(json.dumps({'versio': 1, 'poikkeukset': items}), encoding='utf-8')
        return target


# --- L6 ----------------------------------------------------------------------------------------------

A_JS = b'export const a = 1;\n'
DEP = b'export const dep = 2;\n'
MOD = b"import { dep } from './dep.js?v=" + v(DEP).encode() + b"';\nexport const m = dep;\n"
WORKER = b'self.onmessage = () => {};\n'
HELPER = b'export const helper = 3;\n'
LIB = b'self.lib = 1;\n'
SW = b'self.addEventListener("fetch", () => {});\n'
APP = (b"// import('./puuttuu-kommentissa.js')\n"
       b"const teksti = \"import('./puuttuu-merkkijonossa.js')\";\n"
       b"const re = /['\"]import\\(/g;\n"
       b"const w = new Worker('assets/worker.js?v=" + v(WORKER).encode() + b"');\n"
       b"const u = new Worker(new URL('./helper.js?v=" + v(HELPER).encode() + b"', import.meta.url));\n"
       b"navigator.serviceWorker.register('sw.js?v=" + v(SW).encode() + b"');\n"
       b"const later = () => import('./mod.js?v=" + v(MOD).encode() + b"');\n"
       b"const t = `pohja ${teksti} ./ei-viite.js`;\n")
WORKER_WITH_IMPORT = b"importScripts('./lib.js?v=" + v(LIB).encode() + b"');\n"
HASHED = b'console.log("vite");\n'


def site():
    app = APP
    return {
        'index.html': ('<!doctype html><script src="assets/a.js?v=' + v(A_JS) + '"></script>'
                       '<link rel="modulepreload" href="assets/mod.js?v=' + v(MOD) + '">'
                       '<script type="module" src="assets/app.js?v=' + v(app) + '"></script>'
                       '<script type="module">import { m } from "./assets/mod.js?v=' + v(MOD) + '";\n'
                       "const dev = false;\nimport(/* @vite-ignore */ dev ? './src/main.tsx' : './assets/a.js?v=" + v(A_JS)
                       + "');</script>"
                       '<script type="application/json">{"x": "assets/ei-skripti.js"}</script>'),
        'book/osa-1.html': '<script src="../assets/a.js?v=' + v(A_JS) + '"></script>',
        'pelit/peli/index.html': '<script type="module" crossorigin src="./assets/index-BVbTZb00.js"></script>',
        'pelit/peli/assets/index-BVbTZb00.js': HASHED,
        'assets/a.js': A_JS,
        'assets/dep.js': DEP,
        'assets/mod.js': MOD,
        'assets/app.js': app,
        'assets/worker.js': WORKER_WITH_IMPORT,
        'assets/lib.js': LIB,
        'assets/helper.js': HELPER,
        'sw.js': SW,
    }


class L6Tarkistin(Temp):
    def artifact(self, name='uusi', changes=None, remove=(), manifest=True):
        files = site()
        files.update(changes or {})
        for path in remove:
            files.pop(path)
        return write_artifact(self.path(name), files, manifest)

    def test_ehja_artefakti_hyvaksytaan(self):
        # worker.js sisältää importScripts-viitteen, joten sen oma versio lasketaan sen sisällöstä.
        files = site()
        files['assets/app.js'] = APP.replace(v(WORKER).encode(), v(WORKER_WITH_IMPORT).encode())
        files['index.html'] = files['index.html'].replace(v(APP), v(files['assets/app.js']))
        write_artifact(self.path('ok'), files)
        code, report, err = run(L6, self.path('ok'))
        self.assertEqual(code, 0, report)
        stats = report['tilasto']
        self.assertGreaterEqual(stats['versioitu'], 10)
        self.assertEqual(stats['tiivistenimi-ei-vertailua'], 1)

    def ok_artifact(self, name='uusi', changes=None, remove=()):
        files = site()
        files['assets/app.js'] = APP.replace(v(WORKER).encode(), v(WORKER_WITH_IMPORT).encode())
        files['index.html'] = files['index.html'].replace(v(APP), v(files['assets/app.js']))
        files.update(changes or {})
        for path in remove:
            files.pop(path)
        return write_artifact(self.path(name), files)

    def test_vanhentunut_versio_hylataan(self):
        root = self.ok_artifact(changes={'assets/a.js': b'export const a = 2; // muutettu\n'})
        code, report, _ = run(L6, root)
        self.assertEqual(code, 1)
        self.assertIn('vanhentunut-versiotunniste', kinds(report))
        pages = {item['tiedosto'].split(':')[0] for item in report['virheet']}
        self.assertTrue({'index.html', 'book/osa-1.html'} <= pages, pages)

    def test_muuttunut_riippuvuus_ilman_paivitettya_tunnistetta_hylataan(self):
        root = self.ok_artifact(changes={'assets/dep.js': b'export const dep = 99;\n'})
        code, report, _ = run(L6, root)
        self.assertEqual(code, 1)
        self.assertEqual([i['tiedosto'].split(':')[0] for i in report['virheet']], ['assets/mod.js'])

    def test_virheelliset_tunnisteet_hylataan(self):
        for query in ('v=xyz', 'v=abc12', 'v=' + v(A_JS) + '&x=1', 't=1', 'v=', 'V=' + v(A_JS)):
            with self.subTest(query=query):
                root = self.ok_artifact(name='q' + str(abs(hash(query))),
                                        changes={'extra.html': f'<script src="assets/a.js?{query}"></script>'})
                code, report, _ = run(L6, root)
                self.assertEqual(code, 1)
                self.assertEqual(kinds(report), ['virheellinen-versiotunniste'])

    def test_puuttuvat_resurssit_hylataan(self):
        cases = {
            'script': {'extra.html': '<script src="assets/puuttuu.js?v=0123456789"></script>'},
            'alihakemisto': {'book/osa-2.html': '<script src="assets/a.js?v=' + v(A_JS) + '"></script>'},
            'modulepreload': {'extra.html': '<link rel="modulepreload" href="assets/puuttuu.js">'},
            'inline-import': {'extra.html': '<script type="module">import "./assets/puuttuu.js";</script>'},
            'inline-dynaaminen': {'extra.html': "<script>import('./assets/puuttuu.js')</script>"},
            'preload': {'extra.html': '<link rel="preload" as="script" href="assets/puuttuu.js">'},
            'js-import': {'assets/x.js': b"export * from './puuttuu.js';", 'x.html': '<script type="module" src="assets/x.js?v='
                          + v(b"export * from './puuttuu.js';") + '"></script>'},
            'worker': {'assets/w.js': b"new SharedWorker('assets/puuttuu.js');", 'w.html': '<script src="assets/w.js?v='
                       + v(b"new SharedWorker('assets/puuttuu.js');") + '"></script>'},
            'dedicated-worker': {'assets/d.js': b"new Worker('assets/puuttuu.js');", 'd.html': '<script src="assets/d.js?v='
                                 + v(b"new Worker('assets/puuttuu.js');") + '"></script>'},
            'url-import-meta': {'assets/u.js': b"new Worker(new URL('./puuttuu.js', import.meta.url));",
                                'u.html': '<script type="module" src="assets/u.js?v='
                                + v(b"new Worker(new URL('./puuttuu.js', import.meta.url));") + '"></script>'},
            'importScripts': {'assets/i.js': b"importScripts('./puuttuu.js');"},
            'serviceworker': {'s.html': "<script>navigator.serviceWorker.register('/puuttuu-sw.js')</script>"},
        }
        for name, changes in cases.items():
            with self.subTest(name=name):
                root = self.ok_artifact(name='p-' + name, changes=changes)
                code, report, _ = run(L6, root)
                self.assertEqual(code, 1, report)
                self.assertIn('puuttuva-resurssi', kinds(report))

    def test_workerin_vanhentunut_versio_hylataan(self):
        root = self.ok_artifact(changes={'assets/worker.js': b"importScripts('./lib.js?v=" + v(LIB).encode() + b"'); // uusi\n"})
        code, report, _ = run(L6, root)
        self.assertEqual(code, 1)
        self.assertEqual([(i['laji'], i['kohde']) for i in report['virheet']],
                         [('vanhentunut-versiotunniste', 'assets/worker.js')])

    def test_poistettu_viitattu_tiedosto_hylataan(self):
        root = self.ok_artifact(remove=('assets/lib.js',))
        code, report, _ = run(L6, root)
        self.assertEqual(code, 1)
        self.assertEqual([i['kohde'] for i in report['virheet']], ['assets/lib.js'])

    def test_kommentit_merkkijonot_ja_regex_eivat_ole_viitteita(self):
        root = self.ok_artifact()
        code, report, _ = run(L6, root)
        self.assertEqual(code, 0, report)
        text = json.dumps(report, ensure_ascii=False)
        self.assertNotIn('puuttuu-kommentissa', text)
        self.assertNotIn('puuttuu-merkkijonossa', text)
        self.assertNotIn('ei-viite', text)
        self.assertNotIn('src/main.tsx', json.dumps(report['virheet']))

    def test_versioimaton_tarvitsee_vertailun_tai_poikkeuksen(self):
        changes = {'old.html': '<script src="assets/a.js"></script>'}
        root = self.ok_artifact(changes=changes)
        code, report, _ = run(L6, root)
        self.assertEqual(code, 1)
        self.assertEqual(kinds(report), ['versioimaton-ei-vertailua'])
        ref = self.ok_artifact(name='vanha', changes=changes)
        code, report, _ = run(L6, root, '--vertailu', ref)
        self.assertEqual(code, 0, report)
        self.assertEqual(report['tilasto']['historiallinen-muuttumaton'], 1)

    def test_versioimaton_muuttunut_hylataan_negatiivinen_kontrolli(self):
        changes = {'old.html': '<script src="assets/a.js"></script>'}
        ref = self.ok_artifact(name='vanha', changes=changes)
        new_a = b'export const a = 3;\n'
        root = self.ok_artifact(changes={**changes, 'assets/a.js': new_a,
                                         'index.html': site()['index.html'].replace(v(A_JS), v(new_a)),
                                         'book/osa-1.html': site()['book/osa-1.html'].replace(v(A_JS), v(new_a))})
        root_index = (root / 'index.html').read_text().replace(v(APP), v((root / 'assets/app.js').read_bytes()))
        (root / 'index.html').write_text(root_index)
        write_artifact(root, {p.relative_to(root).as_posix(): p.read_bytes() for p in root.rglob('*')
                              if p.is_file() and p.name != 'julkaisu-manifesti.json'})
        code, report, _ = run(L6, root, '--vertailu', ref)
        self.assertEqual(code, 1, report)
        self.assertEqual(kinds(report), ['versioimaton-muuttunut'])
        # Pelkkä manifesti vertailuna on varovainen: viittaamattomuutta ei voi päätellä.
        code, report, _ = run(L6, root, '--vertailu', ref / 'julkaisu-manifesti.json')
        self.assertEqual(code, 1)
        # Omistajan poikkeus kiinnittää vanhan ja uuden sisällön.
        good = self.exceptions([{'tunniste': 'P-1', 'tarkistin': 'L6', 'polku': 'assets/a.js', 'uusi_sha256': sha(new_a),
                                 'vanha_sha256': sha(A_JS), 'syy': 'Testi: hyväksytty versioimaton muutos.',
                                 'hyvaksyja': 'omistaja', 'hyvaksytty': '2026-12-06'}])
        code, report, _ = run(L6, root, '--vertailu', ref, '--poikkeukset', good)
        self.assertEqual(code, 0, report)
        self.assertEqual(report['poikkeukset_kaytetty'], ['P-1'])
        wrong = self.exceptions([{'tunniste': 'P-2', 'tarkistin': 'L6', 'polku': 'assets/a.js', 'uusi_sha256': sha(b'x'),
                                  'syy': 'Testi: väärä tiiviste ei saa kelvata.', 'hyvaksyja': 'omistaja',
                                  'hyvaksytty': '2026-12-06'}], 'vaara.json')
        code, report, _ = run(L6, root, '--vertailu', ref, '--poikkeukset', wrong)
        self.assertEqual(code, 1)
        self.assertEqual(kinds(report), ['kayttamaton-poikkeus', 'versioimaton-muuttunut'])

    def test_vertailu_ilman_versioimatonta_viitetta_antaa_varoituksen(self):
        ref = self.ok_artifact(name='vanha')
        new_a = b'export const a = 4;\n'
        files = site()
        files.update({'assets/a.js': new_a, 'old.html': '<script src="assets/a.js"></script>'})
        for page in ('index.html', 'book/osa-1.html'):
            files[page] = files[page].replace(v(A_JS), v(new_a))
        files['assets/app.js'] = APP.replace(v(WORKER).encode(), v(WORKER_WITH_IMPORT).encode())
        files['index.html'] = files['index.html'].replace(v(APP), v(files['assets/app.js']))
        root = write_artifact(self.path('uusi2'), files)
        code, report, _ = run(L6, root, '--vertailu', ref)
        self.assertEqual(code, 0, report)
        self.assertEqual(kinds(report, 'varoitukset'), ['versioimaton-muuttunut-ei-viitattu'])

    def test_tiivistenimen_sisallon_muutos_hylataan(self):
        ref = self.ok_artifact(name='vanha')
        root = self.ok_artifact(changes={'pelit/peli/assets/index-BVbTZb00.js': b'console.log("muutettu");'})
        code, report, _ = run(L6, root, '--vertailu', ref)
        self.assertEqual(code, 1)
        self.assertEqual(kinds(report), ['tiivistenimi-muuttunut'])

    def test_ulkoiset_resurssit(self):
        root = self.ok_artifact(changes={'e.html': '<script src="https://cdn.example.com/x.js"></script>',
                                         'p.html': '<script src="//cdn.example.com/y.js"></script>'})
        code, report, _ = run(L6, root)
        self.assertEqual(code, 1)
        self.assertEqual(len([i for i in report['virheet'] if i['laji'] == 'ulkoinen-resurssi']), 2)
        allow = self.exceptions([{'tunniste': 'U-1', 'tarkistin': 'L6', 'polku': 'https://cdn.example.com/x.js',
                                  'ulkoinen': True, 'syy': 'Testi: sallittu ulkoinen skripti.', 'hyvaksyja': 'omistaja',
                                  'hyvaksytty': '2026-12-06'}])
        code, report, _ = run(L6, root, '--poikkeukset', allow)
        self.assertEqual(code, 1)
        self.assertEqual([i['viite'] for i in report['virheet']], ['//cdn.example.com/y.js'])

    def test_paljas_moduulimaarite_hylataan(self):
        bare = b"import x from 'lodash/x.js';"
        root = self.ok_artifact(changes={'assets/b.js': bare, 'b.html': '<script type="module" src="assets/b.js?v='
                                         + v(bare) + '"></script>'})
        code, report, _ = run(L6, root)
        self.assertEqual(code, 1)
        self.assertEqual(kinds(report), ['paljas-maarite'])

    def test_base_href_ja_css_valinnainen(self):
        css = b'body{}'
        root = self.ok_artifact(changes={'osa/sivu.html': '<base href="/"><script src="assets/a.js?v=' + v(A_JS) + '"></script>'
                                         '<link rel="stylesheet" href="/tyyli.css?v=0000000000">', 'tyyli.css': css})
        code, report, _ = run(L6, root)
        self.assertEqual(code, 0, report)
        code, report, _ = run(L6, root, '--css')
        self.assertEqual(code, 1)
        self.assertEqual(kinds(report), ['vanhentunut-versiotunniste'])

    def test_artefakti_ei_vastaa_manifestia(self):
        root = self.ok_artifact()
        (root / 'assets/lib.js').write_bytes(b'self.lib = 2;')
        code, report, _ = run(L6, root)
        self.assertEqual(code, 1)
        self.assertIn('artefakti-ei-vastaa-manifestia', kinds(report))

    def test_keskeytys_virheellisella_syotteella(self):
        root = self.ok_artifact()
        bad = self.path('bad.json')
        bad.write_text('{"versio": 1, "poikkeukset": [{"tunniste": "x"}]}')
        for args in ([self.path('ei-ole')], [root, '--poikkeukset', bad], [root / 'julkaisu-manifesti.json'],
                     [root, '--vertailu', self.path('ei-ole')]):
            with self.subTest(args=args):
                code, report, _ = run(L6, *args)
                self.assertEqual(code, 2, report)
                self.assertEqual(report['tulos'], 'KESKEYTYI')

    def test_leksikaalinen_analyysi(self):
        module = load(L6, 'l6')
        refs, notes = module.js_references(
            "a = b / c; d = /'\"/.test(x); import{a as b}from\"./x.js?v=0123456789\";"
            "const t = `x ${`y ${z}`} './no.js'`; export * from './y.js'; f(import.meta.url);"
            "import(name); x = y++ / 2; s = 'import(\"./no2.js\")';")
        self.assertEqual([r[1] for r in refs], ['./x.js?v=0123456789', './y.js'])
        self.assertTrue(any('import()' in n for n in notes))


# --- L11 ---------------------------------------------------------------------------------------------

MEDIA = {
    'assets/audio/a.mp3': b'ID3' + b'a' * 64, 'assets/audio/b.ogg': b'OggS' + b'b' * 64,
    'assets/audio/c.wav': b'RIFF' + b'c' * 64, 'assets/audio/d.aac': b'\xff\xf1' + b'd' * 64,
    'assets/audio/e.m4a': b'ftyp' + b'e' * 64, 'assets/kuva.svg': b'<svg/>', 'images/f.png': b'\x89PNG' + b'f' * 16,
    'images/g.jpg': b'\xff\xd8' + b'g' * 16, 'images/h.webp': b'RIFFWEBP' + b'h' * 8, 'pdf/opas.pdf': b'%PDF-1.7 opas',
    'index.html': b'<p>sivu</p>',
}


class L11Tarkistin(Temp):
    def pair(self, new_changes=None, remove=(), manifest=True):
        old = write_artifact(self.path('vanha'), MEDIA, manifest)
        files = dict(MEDIA)
        files.update(new_changes or {})
        for path in remove:
            files.pop(path)
        new = write_artifact(self.path('uusi'), files, manifest)
        return old, new

    def test_ennallaan_hyvaksytaan(self):
        old, new = self.pair({'index.html': b'<p>muuttunut sivu ei ole mediaa</p>'})
        code, report, _ = run(L11, '--vanha', old, '--uusi', new)
        self.assertEqual(code, 0, report)
        self.assertEqual(report['tilasto']['ennallaan'], len(MEDIA) - 1)

    def test_jokaisen_mediatyypin_muutos_hylataan(self):
        for path in [p for p in MEDIA if p != 'index.html']:
            with self.subTest(path=path):
                shutil.rmtree(self.path('vanha'), True)
                shutil.rmtree(self.path('uusi'), True)
                old, new = self.pair({path: MEDIA[path] + b'-muutettu'})
                code, report, _ = run(L11, '--vanha', old, '--uusi', new)
                self.assertEqual(code, 1, report)
                self.assertEqual([(i['laji'], i['polku']) for i in report['virheet']], [('sama-url-muuttunut', path)])

    def test_mp3_muutos_ei_hyvaksy_hiljaa_edes_saman_koon_kanssa(self):
        changed = b'ID3' + b'z' * 64
        self.assertEqual(len(changed), len(MEDIA['assets/audio/a.mp3']))
        old, new = self.pair({'assets/audio/a.mp3': changed})
        code, report, _ = run(L11, '--vanha', old / 'julkaisu-manifesti.json', '--uusi', new / 'julkaisu-manifesti.json')
        self.assertEqual(code, 1)

    def test_uudet_ja_poistuneet(self):
        old, new = self.pair({'assets/audio/uusi.mp3': b'ID3new', 'images/F.png': b'\x89PNG' + b'f' * 16},
                             remove=('images/f.png', 'images/g.jpg'))
        code, report, _ = run(L11, '--vanha', old, '--uusi', new)
        self.assertEqual(code, 0, report)
        self.assertEqual(report['tilasto']['uusi'], 2)
        self.assertEqual(kinds(report, 'varoitukset'), ['kirjainkoko-muuttunut', 'poistunut'])
        self.assertEqual(report['tilasto']['poistunut'], 2)
        code, report, _ = run(L11, '--vanha', old, '--uusi', new, '--hylkaa-poistot')
        self.assertEqual(code, 1)
        self.assertEqual(kinds(report), ['poistunut'])
        self.assertEqual(len(report['virheet']), 2)

    def test_poikkeus_kiinnittaa_suunnan_ja_sisallon(self):
        changed = MEDIA['pdf/opas.pdf'] + b' uusi painos'
        old, new = self.pair({'pdf/opas.pdf': changed})
        item = {'tunniste': 'PDF-1', 'tarkistin': 'L11', 'polku': 'pdf/opas.pdf', 'vanha_sha256': sha(MEDIA['pdf/opas.pdf']),
                'uusi_sha256': sha(changed), 'syy': 'PDF päivitetään samaan osoitteeseen, omistajan päätös.',
                'hyvaksyja': 'omistaja', 'hyvaksytty': '2026-12-06'}
        allow = self.exceptions([item])
        code, report, _ = run(L11, '--vanha', old, '--uusi', new, '--poikkeukset', allow)
        self.assertEqual(code, 0, report)
        self.assertEqual(report['poikkeukset_kaytetty'], ['PDF-1'])
        code, report, _ = run(L11, '--vanha', new, '--uusi', old, '--poikkeukset', allow)
        self.assertEqual(code, 1, 'palautussuunta vaatii oman poikkeuksen')
        self.assertEqual(kinds(report), ['sama-url-muuttunut'])
        self.assertIn('vastasuunnan-poikkeus', kinds(report, 'huomiot'))
        other = self.exceptions([{**item, 'vanha_sha256': sha(b'muu')}], 'muu.json')
        code, report, _ = run(L11, '--vanha', old, '--uusi', new, '--poikkeukset', other)
        self.assertEqual(code, 1)

    def test_virheellinen_poikkeus_keskeyttaa(self):
        old, new = self.pair()
        base = {'tunniste': 'X', 'tarkistin': 'L11', 'polku': 'pdf/opas.pdf', 'vanha_sha256': sha(b'a'),
                'uusi_sha256': sha(b'b'), 'syy': 'Riittävän pitkä peruste poikkeukselle.', 'hyvaksyja': 'omistaja',
                'hyvaksytty': '2026-12-06'}
        broken = [
            {k: val for k, val in base.items() if k != 'vanha_sha256'},
            {**base, 'syy': 'lyhyt'},
            {**base, 'tuntematon': 1},
            {**base, 'hyvaksytty': '6.12.2026'},
            {**base, 'uusi_sha256': 'abc'},
            {**base, 'tarkistin': 'L7'},
        ]
        for index, item in enumerate(broken):
            with self.subTest(index=index):
                code, report, _ = run(L11, '--vanha', old, '--uusi', new, '--poikkeukset', self.exceptions([item], f'b{index}.json'))
                self.assertEqual(code, 2, report)
        code, report, _ = run(L11, '--vanha', old, '--uusi', new, '--poikkeukset', self.exceptions([base, base], 'dup.json'))
        self.assertEqual(code, 2)

    def test_artefaktin_ja_manifestin_ristiriita(self):
        old, new = self.pair()
        (new / 'assets/audio/a.mp3').write_bytes(b'ID3 vaihdettu manifestin jalkeen')
        code, report, _ = run(L11, '--vanha', old, '--uusi', new)
        self.assertEqual(code, 1)
        self.assertIn('artefakti-ei-vastaa-manifestia', kinds(report))
        code, report, _ = run(L11, '--vanha', new, '--uusi', old)
        self.assertEqual(code, 2, 'epäluotettava vertailuaineisto keskeyttää')

    def test_hakemisto_ilman_manifestia(self):
        old, new = self.pair({'assets/audio/b.ogg': b'OggS muutettu'}, manifest=False)
        code, report, _ = run(L11, '--vanha', old, '--uusi', new)
        self.assertEqual(code, 1)
        self.assertEqual(report['virheet'][0]['polku'], 'assets/audio/b.ogg')


# --- L9 ----------------------------------------------------------------------------------------------

def lisaa_kaikki(cwd):
    """git add -A fixture-repoon. Välimuistitiedosto lavalla on testiapurin virhe, ei hyväksyttävä fixture."""
    git(cwd, 'add', '-A')
    staged = git(cwd, 'diff', '--cached', '--name-only', '--no-renames').splitlines()
    leaked = [path for path in staged if any(mark in path or path.endswith(mark) for mark in VALIMUISTI)]
    if leaked:
        raise AssertionError(f'tavukoodia päätyi fixture-committiin: {leaked}')


def git(cwd, *args):
    return subprocess.run(['git', *args], cwd=cwd, check=True, capture_output=True, text=True).stdout.strip()


class Historia:
    """Pieni repo: main, beta (BETA-sivu), release/rc (poistaa BETA-sivun), feature ja main-synkronointi."""

    def __init__(self, root):
        self.root = Path(root)
        self.root.mkdir()
        git(self.root, 'init', '-q', '-b', 'main')
        git(self.root, 'config', 'user.name', 't')
        git(self.root, 'config', 'user.email', 't@t')
        self.write({'index.html': 'koti', 'tools/julkaisu/julkaisualue.json': json.dumps(
            {'versio': 1, 'juuritiedostot': ['index.html'], 'lisenssit': [], 'vain_esikatselu': ['otelautaopas-beta.html',
                                                                                                   'kokeilu-beta.html']})})
        self.main0 = self.commit('alku')
        git(self.root, 'checkout', '-q', '-b', 'beta')
        self.write({'otelautaopas-beta.html': 'Otelautaopas BETA', 'kokeilu-beta.html': 'kokeilu'})
        self.beta = self.commit('beta-sisältö')
        git(self.root, 'checkout', '-q', '-b', 'release/2026-12')
        (self.root / 'otelautaopas-beta.html').unlink()
        (self.root / 'kokeilu-beta.html').unlink()
        self.rc = self.commit('RC: poista BETA')
        git(self.root, 'checkout', '-q', '-b', 'kopio', self.rc)
        git(self.root, 'checkout', '-q', '-b', 'feature', self.beta)
        self.write({'uusi.html': 'uusi'})
        self.feature = self.commit('ominaisuus')
        git(self.root, 'checkout', '-q', '-b', 'poistaja', self.beta)
        git(self.root, 'mv', 'otelautaopas-beta.html', 'opas.html')
        self.renamer = self.commit('nimeä BETA-opas')
        git(self.root, 'checkout', '-q', 'main')
        git(self.root, 'merge', '-q', '--no-ff', '-m', "Merge branch 'release/2026-12'", 'release/2026-12')
        self.main_after = git(self.root, 'rev-parse', 'HEAD')
        git(self.root, 'checkout', '-q', 'beta')

    def write(self, files):
        for path, text in files.items():
            target = self.root / path
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(text)

    def commit(self, message):
        lisaa_kaikki(self.root)
        git(self.root, 'commit', '-q', '-m', message)
        return git(self.root, 'rev-parse', 'HEAD')


class L9Tarkistin(Temp):
    @classmethod
    def setUpClass(cls):
        cls.base_tmp = Path(tempfile.mkdtemp(prefix='julkaisusuojat-l9-'))
        cls.h = Historia(cls.base_tmp / 'repo')

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(cls.base_tmp, True)

    def event(self, base, base_sha, head, head_sha, labels=(), action='opened', name='pr.json'):
        target = self.path(name)
        target.write_text(json.dumps({'action': action, 'number': 7, 'pull_request': {
            'number': 7, 'base': {'ref': base, 'sha': base_sha}, 'head': {'ref': head, 'sha': head_sha},
            'labels': [{'name': label} for label in labels]}}))
        return target

    def check(self, event, kind='pull_request', *extra):
        code, report, err = run(L9, '--repo', self.h.root, '--tapahtuma', event, '--tapahtumalaji', kind, *extra)
        rules = sorted(item['sääntö'] for item in (report or {}).get('virheet', []))
        return code, rules, report

    def test_release_haara_betaan_hylataan(self):
        code, rules, report = self.check(self.event('beta', self.h.beta, 'release/2026-12', self.h.rc))
        self.assertEqual(code, 1)
        self.assertEqual(rules, ['R1', 'R3', 'R4'])
        deleted = sorted(p['polku'] for p in report['virheet'][-1]['poistot'])
        self.assertEqual(deleted, ['kokeilu-beta.html', 'otelautaopas-beta.html'])

    def test_rc_toisella_nimella_ja_mainin_kautta_hylataan(self):
        code, rules, _ = self.check(self.event('beta', self.h.beta, 'kopio', self.h.rc))
        self.assertEqual((code, rules), (1, ['R3', 'R4']))
        code, rules, _ = self.check(self.event('beta', self.h.beta, 'main', self.h.main_after))
        self.assertEqual((code, rules), (1, ['R3', 'R4']))

    def test_rc_tunniste_betaan_hylataan(self):
        code, rules, _ = self.check(self.event('beta', self.h.beta, 'feature', self.h.feature, labels=['tuotanto-rc']),
                                    'pull_request', '--rc-tunniste', 'tuotanto-rc')
        self.assertEqual((code, rules), (1, ['R2']))

    def test_beta_sivun_poisto_tai_uudelleennimeys_hylataan(self):
        code, rules, report = self.check(self.event('beta', self.h.beta, 'poistaja', self.h.renamer))
        self.assertEqual((code, rules), (1, ['R4']))
        self.assertEqual(report['virheet'][0]['poistot'][0]['tila'][0], 'R')

    def test_ohitustunnisteet(self):
        code, rules, _ = self.check(self.event('beta', self.h.beta, 'poistaja', self.h.renamer, labels=['salli-beta-poisto']))
        self.assertEqual((code, rules), (1, ['R4']))
        code, rules, _ = self.check(self.event('beta', self.h.beta, 'kopio', self.h.rc,
                                               labels=['salli-rc-historia', 'salli-beta-poisto']))
        self.assertEqual((code, rules), (1, ['R3', 'R4']))
        code, rules, _ = self.check(self.event('beta', self.h.beta, 'release/2026-12', self.h.rc,
                                               labels=['salli-rc-historia', 'salli-beta-poisto']))
        self.assertEqual((code, rules), (1, ['R1', 'R3', 'R4']), 'release/* betaan ei ohitu')

    def test_sallitut(self):
        cases = {
            'tavallinen beta-PR': self.event('beta', self.h.beta, 'feature', self.h.feature),
            'RC mainiin': self.event('main', self.h.main0, 'release/2026-12', self.h.rc),
            'BETA-poisto mainiin': self.event('main', self.h.main0, 'poistaja', self.h.renamer),
            'muu kohde': self.event('dev', self.h.beta, 'release/2026-12', self.h.rc),
            'suljettu': self.event('beta', self.h.beta, 'release/2026-12', self.h.rc, action='closed'),
        }
        for name, event in cases.items():
            with self.subTest(name=name):
                code, rules, report = self.check(event)
                self.assertEqual((code, rules), (0, []), report)

    def test_push_betaan(self):
        def push(before, after, ref='refs/heads/beta', name='push.json'):
            target = self.path(name)
            target.write_text(json.dumps({'ref': ref, 'before': before, 'after': after}))
            return target
        code, rules, _ = self.check(push(self.h.beta, self.h.rc), 'push')
        self.assertEqual((code, rules), (1, ['R3', 'R4']))
        code, rules, _ = self.check(push(self.h.beta, self.h.feature), 'push')
        self.assertEqual((code, rules), (0, []))
        code, rules, report = self.check(push('0' * 40, self.h.rc), 'push')
        self.assertEqual((code, rules), (0, []))
        self.assertIn('uusi haara', json.dumps(report, ensure_ascii=False))
        code, rules, _ = self.check(push(self.h.beta, self.h.rc, ref='refs/heads/feature'), 'push')
        self.assertEqual((code, rules), (0, []))

    def test_keskeytykset(self):
        event = self.event('beta', self.h.beta, 'feature', self.h.feature)
        code, _, report = self.check(event, 'workflow_dispatch')
        self.assertEqual(code, 2)
        code, _, report = self.check(self.event('beta', self.h.beta, 'feature', 'f' * 40, name='puuttuu.json'))
        self.assertEqual(code, 2, report)
        broken = self.path('rikki.json')
        broken.write_text('{"pull_request": {}}')
        code, _, report = self.check(broken)
        self.assertEqual(code, 2)
        env = {k: val for k, val in os.environ.items() if not k.startswith('GITHUB_EVENT')}
        code, _, report = run(L9, '--repo', self.h.root, env=env)
        self.assertEqual(code, 2)

    def test_logiikka_valeoliolla(self):
        module = load(L9, 'l9')

        class Vale:
            def __init__(self, karjet=(), poistot=(), viestit=()):
                self._k, self._p, self._v = list(karjet), list(poistot), list(viestit)

            def merge_base(self, a, b):
                return 'mb'

            def esivanhempi(self, a, b):
                return b != 'base'

            def vain_esikatselu(self, commit):
                return []

            def poistot(self, base, head, suojatut):
                return [p for p in self._p if p['polku'] in suojatut]

            def rc_karjet(self, mallit):
                return self._k

            def yhdistysviestit(self, base, head):
                return self._v

        settings = {'beta': 'beta', 'main': 'main', 'rc_haarat': ['release/*'], 'rc_tunnisteet': [],
                    'suojatut': ['otelautaopas-beta.html'], 'salli_poisto': 'salli-beta-poisto',
                    'salli_rc': 'salli-rc-historia'}
        pr = {'pull_request': {'base': {'ref': 'beta', 'sha': 'base'}, 'head': {'ref': 'x', 'sha': 'head'}}}
        virheet, _, _ = module.arvioi('pull_request', pr, Vale(viestit=[{'commit': 'c', 'viesti': 'Merge'}]), settings)
        self.assertEqual([v['sääntö'] for v in virheet], ['R3'])
        virheet, _, _ = module.arvioi('pull_request', pr, Vale(poistot=[{'polku': 'muu.html', 'tila': 'D'}]), settings)
        self.assertEqual(virheet, [])
        self.assertEqual(module.RELEASE_MERGE.search('Merge pull request #233 from ristotoivanen/release/2026-12') is not None,
                         True)


# --- Vertailuartefakti ja nykyinen puu ------------------------------------------------------------------

class Vertailuartefakti(Temp):
    def test_historiallinen_commit_ilman_asetusta(self):
        repo = self.path('repo')
        repo.mkdir()
        (repo / 'tools' / 'julkaisu').mkdir(parents=True)
        for name in ('luotettu_ajo.py', 'kokoa-julkaisu.py', 'kokoa-vertailuartefakti.py'):
            shutil.copy(TOOLS / name, repo / 'tools' / 'julkaisu' / name)
        git(repo, 'init', '-q', '-b', 'main')
        git(repo, 'config', 'user.name', 't')
        git(repo, 'config', 'user.email', 't@t')
        (repo / 'index.html').write_text('<script src="assets/a.js"></script>')
        (repo / 'assets').mkdir()
        (repo / 'assets' / 'a.js').write_text('1')
        lisaa_kaikki(repo)
        git(repo, 'commit', '-q', '-m', 'historia')
        config = self.path('asetus.json')
        config.write_text(json.dumps({'versio': 1, 'juuritiedostot': ['index.html'], 'lisenssit': [], 'vain_esikatselu': []}))
        tool = repo / 'tools' / 'julkaisu' / 'kokoa-vertailuartefakti.py'
        code, _, err = run(tool, 'HEAD', '--profiili', 'tuotanto', '--tulos', self.path('ilman'))
        self.assertEqual(code, 1)
        self.assertIn('--asetus', err)
        result = subprocess.run([*PYTHON, str(tool), 'HEAD', '--profiili', 'tuotanto', '--tulos', str(self.path('h')),
                                 '--asetus', str(config)], cwd=repo, capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        manifest = json.loads((self.path('h') / 'julkaisu-manifesti.json').read_text())
        self.assertEqual(sorted(manifest['tiedostot']), ['assets/a.js', 'index.html'])
        self.assertEqual(git(repo, 'status', '--porcelain'), '')


# --- JS-AUD-02: suuntakohtaiset poikkeukset ------------------------------------------------------------

PDF_A = b'%PDF-1.7 painos A'
PDF_B = b'%PDF-1.7 painos B, uusi sisalto'


def pdf_item(tunniste, old, new, **extra):
    return {'tunniste': tunniste, 'tarkistin': 'L11', 'polku': 'pdf/opas.pdf', 'vanha_sha256': sha(old),
            'uusi_sha256': sha(new), 'syy': 'PDF julkaistaan samaan osoitteeseen, omistajan päätös.',
            'hyvaksyja': 'omistaja', 'hyvaksytty': '2026-12-06', **extra}


class Poikkeussuunnat(Temp):
    def setUp(self):
        super().setUp()
        self.a = write_artifact(self.path('A'), {**MEDIA, 'pdf/opas.pdf': PDF_A})
        self.b = write_artifact(self.path('B'), {**MEDIA, 'pdf/opas.pdf': PDF_B})

    def l11(self, old, new, items, *extra):
        return run(L11, '--vanha', old, '--uusi', new, '--poikkeukset', self.exceptions(items, f'p{len(os.listdir(self.tmp))}.json'),
                   *extra)

    def test_molemmat_suunnat_samassa_tiedostossa(self):
        items = [pdf_item('A-B', PDF_A, PDF_B), pdf_item('B-A', PDF_B, PDF_A)]
        code, report, _ = self.l11(self.a, self.b, items)
        self.assertEqual(code, 0, report)
        self.assertEqual(report['poikkeukset_kaytetty'], ['A-B'])
        self.assertIn('vastasuunnan-poikkeus', kinds(report, 'huomiot'))
        code, report, _ = self.l11(self.b, self.a, items)
        self.assertEqual((code, report['poikkeukset_kaytetty']), (0, ['B-A']))
        code, report, _ = self.l11(self.a, self.b, items, '--molemmat-suunnat')
        self.assertEqual(code, 0, report)
        self.assertEqual(report['poikkeukset_kaytetty'], ['A-B', 'B-A'])
        self.assertEqual(report['suunnat'], ['julkaisu', 'palautus'])
        self.assertNotIn('vastasuunnan-poikkeus', kinds(report, 'huomiot'))

    def test_vain_julkaisusuunta_hylkaa_palautuksen(self):
        code, report, _ = self.l11(self.a, self.b, [pdf_item('A-B', PDF_A, PDF_B)])
        self.assertEqual(code, 0)
        code, report, _ = self.l11(self.a, self.b, [pdf_item('A-B', PDF_A, PDF_B)], '--molemmat-suunnat')
        self.assertEqual(code, 1)
        self.assertEqual([(v['laji'], v['suunta']) for v in report['virheet']], [('sama-url-muuttunut', 'palautus')])

    def test_vaaran_suunnan_poikkeus_ei_hyvaksy(self):
        code, report, _ = self.l11(self.a, self.b, [pdf_item('B-A', PDF_B, PDF_A)])
        self.assertEqual(code, 1)
        self.assertEqual(kinds(report), ['sama-url-muuttunut'])

    def test_vaara_tiiviste_ei_hyvaksy_ja_hylkaa_poikkeuksen(self):
        for items in ([pdf_item('X', PDF_A, b'jokin muu')], [pdf_item('X', b'jokin muu', PDF_B)]):
            for extra in ((), ('--molemmat-suunnat',)):
                with self.subTest(items=items[0]['uusi_sha256'][:6], extra=extra):
                    code, report, _ = self.l11(self.a, self.b, items, *extra)
                    self.assertEqual(code, 1)
                    self.assertEqual(kinds(report), ['kayttamaton-poikkeus', 'sama-url-muuttunut'])

    def test_vanhentunut_ja_tarpeeton_hylataan_kaikissa_tiloissa(self):
        stale = pdf_item('VANHA', b'H-painos', PDF_A)
        items = [pdf_item('A-B', PDF_A, PDF_B), pdf_item('B-A', PDF_B, PDF_A), stale]
        for extra in ((), ('--molemmat-suunnat',)):
            with self.subTest(extra=extra):
                code, report, _ = self.l11(self.a, self.b, items, *extra)
                self.assertEqual(code, 1)
                self.assertEqual([v['poikkeus'] for v in report['virheet']], ['VANHA'])
        same = write_artifact(self.path('A2'), {**MEDIA, 'pdf/opas.pdf': PDF_A})
        code, report, _ = self.l11(self.a, same, [pdf_item('A-B', PDF_A, PDF_B)], '--molemmat-suunnat')
        self.assertEqual((code, kinds(report)), (1, ['kayttamaton-poikkeus']), 'muuttumaton PDF ei tarvitse poikkeusta')

    def test_vanha_ja_uusi_samat_keskeyttaa(self):
        code, report, _ = self.l11(self.a, self.b, [pdf_item('SAMA', PDF_A, PDF_A)])
        self.assertEqual(code, 2)

    def test_l6_molemmat_suunnat(self):
        old_js, new_js = b'export const a = 1;\n', b'export const a = 2;\n'
        page = '<script src="assets/a.js"></script>'
        ref = write_artifact(self.path('l6a'), {'index.html': page, 'assets/a.js': old_js})
        new = write_artifact(self.path('l6b'), {'index.html': page, 'assets/a.js': new_js})
        item = lambda t, o, n: {'tunniste': t, 'tarkistin': 'L6', 'polku': 'assets/a.js', 'vanha_sha256': sha(o),
                                'uusi_sha256': sha(n), 'syy': 'Testi: versioimaton muutos hyväksytty.', 'hyvaksyja': 'o',
                                'hyvaksytty': '2026-12-06'}
        both = self.exceptions([item('J', old_js, new_js), item('P', new_js, old_js)], 'l6.json')
        code, report, _ = run(L6, new, '--vertailu', ref, '--poikkeukset', both)
        self.assertEqual((code, report['poikkeukset_kaytetty']), (0, ['J']))
        code, report, _ = run(L6, new, '--vertailu', ref, '--poikkeukset', both, '--molemmat-suunnat')
        self.assertEqual((code, report['poikkeukset_kaytetty']), (0, ['J', 'P']), report)
        one = self.exceptions([item('J', old_js, new_js)], 'l6b.json')
        code, report, _ = run(L6, new, '--vertailu', ref, '--poikkeukset', one, '--molemmat-suunnat')
        self.assertEqual(code, 1)
        self.assertEqual([(v['laji'], v['suunta']) for v in report['virheet']], [('versioimaton-muuttunut', 'palautus')])
        code, report, _ = run(L6, new, '--vertailu', ref / 'julkaisu-manifesti.json', '--molemmat-suunnat')
        self.assertEqual(code, 2)


# --- JS-AUD-01 ja JS-AUD-03: julkaisuportti ------------------------------------------------------------

PORTIN_TYOKALUT = ('kokoa-julkaisu.py', 'kokoa-vertailuartefakti.py', 'suojat_yhteiset.py', 'tarkista-js-versiot.py',
                   'vertaa-mediamanifestit.py', 'julkaisuportti.py', 'luotettu_ajo.py')
JS1, JS2 = b'export const versio = 1;\n', b'export const versio = 2;\n'
MP3_1, MP3_2 = b'ID3 ensimmainen', b'ID3 toinen ver'


def julkaisualue(preview=('otelautaopas-beta.html',), extra=()):
    return json.dumps({'versio': 1, 'juuritiedostot': ['index.html', *extra], 'lisenssit': [],
                       'vain_esikatselu': list(preview)})


def index(js):
    return f'<!doctype html><script src="assets/a.js?v={v(js)}"></script><audio src="assets/audio/x.mp3"></audio>'


class PorttiRepo:
    """Väliaikainen repo, jossa on portin työkalut ja pieni julkaisualue."""

    def __init__(self, root, config=None):
        self.root = Path(root)
        self.root.mkdir()
        git(self.root, 'init', '-q', '-b', 'beta')
        git(self.root, 'config', 'user.name', 't')
        git(self.root, 'config', 'user.email', 't@t')
        files = {'index.html': index(JS1), 'assets/a.js': JS1, 'assets/audio/x.mp3': MP3_1,
                 'otelautaopas-beta.html': '<h1>Otelautaopas BETA</h1>'}
        if config is not False:
            files['tools/julkaisu/julkaisualue.json'] = config or julkaisualue()
        for name in PORTIN_TYOKALUT:
            files[f'tools/julkaisu/{name}'] = (TOOLS / name).read_bytes()
        self.base = self.commit(None, files)

    def commit(self, parent, files=None, remove=(), message='muutos'):
        if parent:
            git(self.root, 'checkout', '-q', '--detach', parent)
        for path in remove:
            git(self.root, 'rm', '-q', path)
        for path, data in (files or {}).items():
            target = self.root / path
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data if isinstance(data, bytes) else data.encode())
        lisaa_kaikki(self.root)
        git(self.root, 'commit', '-q', '--allow-empty', '-m', message)
        return git(self.root, 'rev-parse', 'HEAD')

    def gate(self, kohde, perusta, muutos, *extra, work=None):
        args = ['--kohde', kohde, '--perusta', perusta, '--muutos', muutos, *extra]
        if work:
            args += ['--tyohakemisto', work]
        code, report, err = run(self.root / 'tools/julkaisu/julkaisuportti.py', *args, cwd=self.root)
        assert report is not None, err
        return code, report

    def pointer(self, source, base, manifest_sha=None, asetus=None):
        out = self.root.parent / f'tuotanto-{source[:8]}'
        cmd = [*PYTHON, str(self.root / 'tools/julkaisu/kokoa-vertailuartefakti.py'), source, '--profiili',
               'tuotanto', '--tulos', str(out)]
        subprocess.run(cmd, cwd=self.root, check=True, capture_output=True)
        digest = manifest_sha or sha((out / 'julkaisu-manifesti.json').read_bytes())
        shutil.rmtree(out)
        data = {'versio': 1, 'lahdecommit': source, 'asetus_commit': asetus, 'profiili': 'tuotanto',
                'manifesti_sha256': digest, 'hyvaksyja': 'omistaja', 'hyvaksytty': '2026-12-06'}
        return self.commit(base, {'tools/julkaisu/edellinen-tuotanto.json': json.dumps(data)}, message='osoitin'), digest


def stages(report):
    return {name: item['tulos'] for name, item in report['vaiheet'].items()}


class Julkaisuportti(Temp):
    def setUp(self):
        super().setUp()
        self.r = PorttiRepo(self.path('repo'))

    def test_ehja_muutos_hyvaksytaan_ja_kaikki_vaiheet_ajetaan(self):
        head = self.r.commit(self.r.base, {'assets/b.js': b'export const b = 1;', 'index.html':
                                            index(JS1) + f'<script src="assets/b.js?v={v(b"export const b = 1;")}"></script>'})
        code, report = self.r.gate('beta', self.r.base, head)
        self.assertEqual(code, 0, report)
        self.assertEqual(set(stages(report).values()), {'HYVÄKSYTTY'})
        self.assertEqual(sorted(stages(report)), sorted(['ehdokas', 'julkaisualue', 'kokoaja', 'vertailu', 'L6', 'L11']))
        self.assertEqual(report['vaiheet']['L11']['suunnat'], ['julkaisu', 'palautus'])
        tree = git(self.r.root, 'merge-tree', '--write-tree', self.r.base, head).split()[0]
        self.assertEqual(report['ehdokas']['puu'], tree)

    def test_yhdistetty_puu_eika_pelkka_pr_head(self):
        moved = self.r.commit(self.r.base, {'assets/a.js': JS2, 'index.html': index(JS2)}, message='beta etenee')
        pr = self.r.commit(self.r.base, {'book/osa-1.html': f'<script src="../assets/a.js?v={v(JS1)}"></script>'})
        code, report = self.r.gate('beta', self.r.base, pr, '--push')
        self.assertEqual(code, 0, 'PR:n HEAD yksinään on ehjä')
        code, report = self.r.gate('beta', moved, pr)
        self.assertEqual(code, 1, report)
        self.assertEqual(stages(report)['L6'], 'HYLÄTTY')
        self.assertTrue(any('book/osa-1.html' in str(v) for v in report['vaiheet']['L6']['virheet']))

    def test_ristiriita_keskeyttaa(self):
        one = self.r.commit(self.r.base, {'index.html': index(JS1) + '<p>yksi</p>'})
        two = self.r.commit(self.r.base, {'index.html': index(JS1) + '<p>kaksi</p>'})
        code, report = self.r.gate('beta', one, two)
        self.assertEqual((code, report['tulos']), (2, 'KESKEYTYI'))
        self.assertIn('ristiriit', report['syy'])

    def test_puuttuva_vertailu_keskeyttaa_fail_closed(self):
        old = PorttiRepo(self.path('vanha'), config=False)
        head = old.commit(old.base, {'tools/julkaisu/julkaisualue.json': julkaisualue()})
        code, report = old.gate('beta', old.base, head)
        self.assertEqual((code, report['tulos']), (2, 'KESKEYTYI'), report)
        self.assertNotEqual(stages(report)['L11'], 'HYVÄKSYTTY')
        # Vertailun kokoaminen epäonnistuu (luettelematon juurisivu kohdehaarassa).
        broken = self.r.commit(self.r.base, {'luettelematon.html': '<p>x</p>'})
        fixed = self.r.commit(broken, remove=['luettelematon.html'])
        code, report = self.r.gate('beta', broken, fixed)
        self.assertEqual((code, report['tulos']), (2, 'KESKEYTYI'), 'kohdehaaran koonti epäonnistuu -> keskeytys')
        self.assertIn('vertailuartefaktia ei voitu koota', report['syy'])
        self.assertEqual(stages(report)['L11'], 'KESKEYTYI')

    def test_kayttoonotto_ei_ole_koskaan_hyvaksynta(self):
        old = PorttiRepo(self.path('vanha'), config=False)
        head = old.commit(old.base, {'tools/julkaisu/julkaisualue.json': julkaisualue()})
        code, report = old.gate('beta', old.base, head, '--kayttoonotto')
        self.assertEqual(code, 0, report)
        self.assertEqual(report['tulos'], 'KÄYTTÖÖNOTTOKOE – EI JULKAISUHYVÄKSYNTÄ')
        self.assertIn('ei ajettu', report['vaiheet']['L11']['selitys'])
        code, report = self.r.gate('beta', self.r.base, self.r.commit(self.r.base, {'x.html': 'x'}), '--kayttoonotto')
        self.assertEqual(code, 1)
        self.assertNotEqual(report['tulos'], 'HYVÄKSYTTY')

    def test_hylatty_ehdokas_ei_nayta_muita_hyvaksytyilta(self):
        head = self.r.commit(self.r.base, {'luettelematon.html': '<p>x</p>'})
        code, report = self.r.gate('beta', self.r.base, head)
        self.assertEqual(code, 1)
        self.assertEqual({k: v for k, v in stages(report).items() if k in ('vertailu', 'L6', 'L11')},
                         {'vertailu': 'HYLÄTTY', 'L6': 'HYLÄTTY', 'L11': 'HYLÄTTY'})

    def test_luettelon_heikennys_ja_beta_sivu_tuotannossa(self):
        weak = self.r.commit(self.r.base, {'tools/julkaisu/julkaisualue.json': julkaisualue(preview=(),
                                                                                           extra=('otelautaopas-beta.html',))})
        code, report = self.r.gate('beta', self.r.base, weak)
        self.assertEqual((code, stages(report)['julkaisualue']), (1, 'HYLÄTTY'))
        self.assertIn('tools/julkaisu/julkaisualue.json', report['suojatut_muutokset'])
        main = self.r.commit(self.r.base, remove=['otelautaopas-beta.html'])
        perusta, _ = self.r.pointer(main, main)
        code, report = self.r.gate('main', perusta, self.r.commit(perusta, {
            'otelautaopas-beta.html': '<h1>Otelautaopas BETA</h1>'}))
        self.assertEqual((code, stages(report)['kokoaja']), (1, 'HYLÄTTY'), report)

    def main_repo(self):
        """main: tuotanto M0 (MP3_1) ja julkaisematon muutos M1 (MP3_2), osoitin -> M0."""
        m0 = self.r.commit(self.r.base, {'tools/julkaisu/julkaisualue.json': julkaisualue(preview=())},
                           remove=['otelautaopas-beta.html'])
        m1 = self.r.commit(m0, {'assets/audio/x.mp3': MP3_2}, message='julkaisematon muutos mainissa')
        perusta, digest = self.r.pointer(m0, m1)
        return m0, m1, perusta, digest

    def test_tuotanto_vertaa_varmennettuun_tuotantoon_eika_haaraan(self):
        m0, m1, perusta, digest = self.main_repo()
        head = self.r.commit(perusta, {'assets/b.js': b'1'})
        code, report = self.r.gate('beta', perusta, head)
        self.assertEqual(code, 0, 'pelkkä haarojen vertailu ei näe muutosta')
        code, report = self.r.gate('main', perusta, head)
        self.assertEqual(code, 1, report)
        self.assertEqual(stages(report)['L11'], 'HYLÄTTY')
        self.assertEqual(report['edellinen_tuotanto']['manifesti_sha256'], digest)
        self.assertTrue(all('x.mp3' in v for v in report['vaiheet']['L11']['virheet']))

    def test_osoitin_luetaan_kohdehaarasta_eika_muutoksesta(self):
        m0, m1, perusta, _ = self.main_repo()
        bypass, _ = self.r.pointer(m1, perusta)
        code, report = self.r.gate('main', perusta, bypass)
        self.assertEqual(code, 1, report)
        self.assertEqual(stages(report)['julkaisualue'], 'HYLÄTTY')
        self.assertNotIn('edellinen_tuotanto', report)
        self.assertIn('tools/julkaisu/edellinen-tuotanto.json', report['suojatut_muutokset'])

    def test_osoitin_puuttuu_tai_ei_tasmaa(self):
        m0, m1, perusta, _ = self.main_repo()
        code, report = self.r.gate('main', m1, self.r.commit(m1, {'assets/b.js': b'1'}))
        self.assertEqual((code, report['tulos']), (2, 'KESKEYTYI'))
        self.assertIn('edellinen-tuotanto.json', report['syy'])
        bad, _ = self.r.pointer(m0, m1, manifest_sha='0' * 64)
        code, report = self.r.gate('main', bad, self.r.commit(bad, {'assets/b.js': b'1'}))
        self.assertEqual(code, 2)
        self.assertIn('≠ osoittimen', report['syy'])

    def test_elava_tuotanto(self):
        import http.server
        import threading
        m0, m1, perusta, digest = self.main_repo()
        head = self.r.commit(perusta, {'assets/audio/x.mp3': MP3_1})
        site = self.path('tuotanto-palvelin')
        subprocess.run([*PYTHON, str(self.r.root / 'tools/julkaisu/kokoa-vertailuartefakti.py'), m0, '--profiili',
                        'tuotanto', '--tulos', str(site)], cwd=self.r.root, check=True, capture_output=True)
        handler = lambda *a, **k: http.server.SimpleHTTPRequestHandler(*a, directory=str(site), **k)
        server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        self.addCleanup(server.server_close)
        self.addCleanup(server.shutdown)
        url = f'http://127.0.0.1:{server.server_address[1]}'
        code, report = self.r.gate('main', perusta, head, '--elava-url', url)
        self.assertEqual(code, 0, report)
        self.assertIn('täsmää', report['edellinen_tuotanto']['elava_tuotanto'])
        (site / 'julkaisu-manifesti.json').write_text('{"muu": 1}')
        code, report = self.r.gate('main', perusta, head, '--elava-url', url)
        self.assertEqual(code, 2)
        code, report = self.r.gate('main', perusta, head, '--elava-url', 'http://127.0.0.1:9')
        self.assertEqual(code, 2)

    def test_poikkeukset_ehdokkaasta_ja_virheellinen_tiedosto(self):
        good = {'versio': 1, 'poikkeukset': [{'tunniste': 'U-1', 'tarkistin': 'L6', 'polku': 'https://cdn.example.com/x.js',
                                              'ulkoinen': True, 'syy': 'Testi: ulkoinen skripti hyväksytty.',
                                              'hyvaksyja': 'omistaja', 'hyvaksytty': '2026-12-06'}]}
        head = self.r.commit(self.r.base, {'tools/julkaisu/julkaisusuojat-poikkeukset.json': json.dumps(good),
                                           'index.html': index(JS1) + '<script src="https://cdn.example.com/x.js"></script>'})
        code, report = self.r.gate('beta', self.r.base, head)
        self.assertEqual((code, stages(report)['julkaisualue']), (1, 'HYLÄTTY'))
        self.assertIn('tools/julkaisu/julkaisusuojat-poikkeukset.json', report['suojatut_muutokset'])
        code, report = self.r.gate('beta', self.r.base, head, '--kayttoonotto')
        self.assertEqual(code, 0, report)
        self.assertEqual([p['tunniste'] for p in report['uudet_poikkeukset']], ['U-1'])
        self.assertNotEqual(report['tulos'], 'HYVÄKSYTTY')
        broken = self.r.commit(self.r.base, {'tools/julkaisu/julkaisusuojat-poikkeukset.json': '{"versio": 1}'})
        code, report = self.r.gate('beta', broken, self.r.commit(broken, {'index.html': index(JS1) + '<!-- QA -->'}))
        self.assertEqual((code, stages(report)['L6'], stages(report)['L11']), (2, 'KESKEYTYI', 'KESKEYTYI'))

    def test_odotettu_puu_ja_push(self):
        head = self.r.commit(self.r.base, {'assets/b.js': b'1'})
        tree = git(self.r.root, 'rev-parse', head + '^{tree}')
        self.assertEqual(self.r.gate('beta', self.r.base, head, '--odotettu-puu', tree)[0], 0)
        code, report = self.r.gate('beta', self.r.base, head, '--odotettu-puu', '0' * 40)
        self.assertEqual((code, stages(report)['ehdokas']), (1, 'HYLÄTTY'))
        self.assertEqual(self.r.gate('beta', self.r.base, head, '--push')[0], 0)
        side = self.r.commit(self.r.base, {'assets/c.js': b'2'})
        self.assertEqual(self.r.gate('beta', head, side, '--push')[0], 2, 'ei eteenpäin kelaus')
        self.assertEqual(self.r.gate('dev', self.r.base, head)[0], 2)
        self.assertEqual(self.r.gate('beta', '0' * 40, head)[0], 2)


class TestiapurinValimuisti(Temp):
    """L1.6/P1: portin ajo ei jätä tavukoodia fixture-repoon, ja git add -A -vartija hylkää välimuistitiedostot."""

    def test_portti_ei_kirjoita_tavukoodia_fixtureen(self):
        from unittest.mock import patch
        repo = PorttiRepo(self.path('repo'))
        head = repo.commit(repo.base, {'assets/b.js': b'1'})
        # Kuten GitHub Actionsissa: ympäristö ei estä tavukoodin kirjoitusta.
        env = {k: v for k, v in os.environ.items() if not k.startswith('PYTHON')}
        with patch.dict(os.environ, env, clear=True):
            code, report = repo.gate('beta', repo.base, head)
            self.assertEqual(code, 0, report)
            self.assertEqual(sorted(str(p) for p in repo.root.rglob('*.pyc')), [])
            following = repo.commit(head, {'assets/c.js': b'2'})
            self.assertEqual(git(repo.root, 'diff', '--name-only', head, following).split(), ['assets/c.js'])
            self.assertEqual(repo.gate('beta', head, following)[0], 0)

    def test_vartija_hylkaa_valimuistitiedoston(self):
        repo = PorttiRepo(self.path('repo'))
        cache = repo.root / 'tools/julkaisu/__pycache__'
        cache.mkdir()
        (cache / 'luotettu_ajo.cpython-312.pyc').write_bytes(b'x')
        with self.assertRaisesRegex(AssertionError, 'tavukoodia'):
            repo.commit(repo.base, {'assets/b.js': b'1'})


class Julkaisualue234Kontrollit(unittest.TestCase):
    """#234:n HTTP-tarkistimen lisäkontrollit samalla Pages-mallilla kuin tests/julkaisutarkistus-225.py.

    Mallipalvelin antaa puuttuvalle tiedostolle index.html:n tilalla 200 (Pagesin SPA-paluu) ja äänen
    Functionille 404:n. Tarkistimen on hylättävä molemmat sekä tuotantoon päätynyt BETA-sivu.
    """

    @classmethod
    def setUpClass(cls):
        cls.mod = load(REPO / 'tests' / 'julkaisutarkistus-225.py', 'julkaisutarkistus225')
        cls.mod.Tarkistin.setUpClass.__func__(cls)

    @classmethod
    def tearDownClass(cls):
        cls.mod.Tarkistin.tearDownClass.__func__(cls)

    def check(self, *faults):
        return self.mod.Tarkistin.check(self, *faults)

    def hidden(self, path):
        target = self.dist / path
        aside = self.dir / ('piilossa-' + target.name)
        target.rename(aside)
        self.addCleanup(aside.rename, target)

    def test_spa_paluu_ei_peita_puuttuvaa_sivua(self):
        self.hidden('sivu.html')
        code, report = self.check()
        self.assertEqual((code, report.get('tulos')), (1, 'HYLÄTTY'), report)
        self.assertTrue(any(v.startswith('sivu.html') for v in report['virheet']), report['virheet'])

    def test_puuttuva_aani_hylataan(self):
        self.hidden('assets/audio/raita.mp3')
        code, report = self.check()
        self.assertEqual(code, 1, report)
        self.assertTrue(any('raita.mp3' in v for v in report['virheet']))

    def test_beta_sivu_tuotantojulkaisussa_hylataan(self):
        target = self.dist / 'otelautaopas-beta.html'
        target.write_text('<h1>Otelautaopas BETA</h1>')
        self.addCleanup(target.unlink)
        code, report = self.check()
        self.assertEqual(code, 1, report)
        self.assertTrue(any('BETA' in v for v in report['virheet']))


class NykyinenPuu(unittest.TestCase):
    """Kokoaa tämän repon HEADin ja ajaa L6:n ja L11:n sen artefaktille (ei saa keskeytyä)."""

    def test_head_artefakti(self):
        profile = 'esikatselu' if (REPO / 'otelautaopas-beta.html').exists() else 'tuotanto'
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / 'julkaisu'
            result = subprocess.run([*PYTHON, str(TOOLS / 'kokoa-julkaisu.py'), '--revision', 'HEAD', '--profiili',
                                     profile, '--tulos', str(out)], cwd=REPO, capture_output=True, text=True)
            self.assertEqual(result.returncode, 0, result.stderr)
            code, report, err = run(L6, out, '--poikkeukset', TOOLS / 'julkaisusuojat-poikkeukset.json')
            self.assertIn(code, (0, 1), err)
            self.assertIn(report['tulos'], ('HYVÄKSYTTY', 'HYLÄTTY'))
            code, report, err = run(L11, '--vanha', out, '--uusi', out)
            self.assertEqual(code, 0, err)


if __name__ == '__main__':
    unittest.main(verbosity=2)
