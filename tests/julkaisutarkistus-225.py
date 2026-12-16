#!/usr/bin/env python3
"""#225 L1: julkaisun eheystarkistimen regressiot.

Ajo repon juuresta: python3 tests/julkaisutarkistus-225.py
Testit kokoavat pienen Git-repon julkaisualueen ja palvelevat sen paikallisella palvelimella, joka
jäljittelee Cloudflare Pagesia (.html-ohjaukset, SPA-paluu, äänten Function ja Analytics-lisäys).
Vikatilat varmistavat, että poikkeama tai epäluotettava tarkistus ei koskaan johda hyväksyntään.
"""

import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import threading
import time
import unittest
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
TOOLS = REPO / 'tools' / 'julkaisu'
TOKEN = '0123456789abcdef0123456789abcdef'
BEACON = ('<!-- Cloudflare Pages Analytics --><script defer src=\'https://static.cloudflareinsights.com/beacon.min.js\' '
          'data-cf-beacon=\'{"token": "' + TOKEN + '"}\'></script><!-- Cloudflare Pages Analytics -->')
# KOR3: tuotannon aliaksella havaitut muut lohkot (H4, synteettiset tunnisteet).
sys.path.insert(0, str(Path(__file__).resolve().parent))
from importlib import util as _util  # noqa: E402
_spec = _util.spec_from_file_location('cf_html_testit', Path(__file__).resolve().parent / 'julkaisu-cf-html-225.py')
CFT = _util.module_from_spec(_spec)
_spec.loader.exec_module(CFT)
VAARA_RUM = CFT.RUM.replace(b'crossorigin="anonymous"', b'crossorigin="anonymous" onload="x()"')
PAIKALLINEN = b'127.0.0.1'


def noise(seed, size):
    out, x = bytearray(), seed
    while len(out) < size:
        x = (x * 1103515245 + 12345) & 0x7fffffff
        out.append(x % 251)
    return bytes(out)


FILES = {
    'LICENSE': b'Unlicense',
    'pdf/musiikin-kartta.pdf': b'%PDF-' + noise(3, 2500),
    'functions/pdf/[[path]].ts': b'export const onRequest = () => null;',
    'index.html': b'<!doctype html><html><body><a href="sivu.html">s</a><audio src="assets/audio/raita.mp3"></audio></body></html>',
    'sivu.html': b'<!doctype html><html><body><a href="index.html">koti</a></body></html>',
    'assets/audio/raita.mp3': b'ID3' + noise(1, 3000),
    'assets/audio/laulu-kokonainen.mp3': b'ID3' + noise(2, 2500),
    'assets/audio/LISENSSI.md': b'oma',
    'functions/assets/audio/[[path]].ts': b'export const onRequest = () => null;\n',
    'package.json': b'{"name": "koe"}\n',
    '.gitignore': b'/dist/\n',
    'tools/julkaisu/julkaisualue.json': json.dumps({
        'versio': 1, 'juuritiedostot': ['LICENSE', 'index.html', 'sivu.html', 'pdf/musiikin-kartta.pdf'],
        'lisenssit': ['assets/audio/LISENSSI.md'], 'vain_esikatselu': ['beta.html']}).encode(),
}


FILES['opas.html'] = CFT.SIVU  # H4:n mutaatiotestien sivu (KOR3)
FILES['assets/a.js'] = b'var a = 1;\n'
FILES['assets/app.js'] = b'var b = 2;\n'
_alue = json.loads(FILES['tools/julkaisu/julkaisualue.json'])
_alue['juuritiedostot'].append('opas.html')
FILES['tools/julkaisu/julkaisualue.json'] = json.dumps(_alue).encode()


class PagesHandler(BaseHTTPRequestHandler):
    """Pagesin dokumentoitu käyttäytyminen ja repon Functionin semantiikka, valinnaisin vikatiloin."""
    server_version = 'koe'

    def log_message(self, *args):
        pass

    def send(self, status, headers, body):
        self.send_response(status)
        for key, value in headers.items():
            self.send_header(key, value)
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(body)

    def static(self, path):
        dist, faults = self.server.dist, self.server.faults
        target = dist / path.lstrip('/')
        if 'vuoto' in faults and (self.server.repo / path.lstrip('/')).is_file() and not target.exists():
            return 200, {'Content-Type': 'text/plain'}, (self.server.repo / path.lstrip('/')).read_bytes()
        if path.endswith('.html') and target.is_file():
            return 308, {'Location': path[:-5]}, b''
        for candidate in (target, Path(str(target) + '.html'), target / 'index.html'):
            if candidate.is_file():
                body = candidate.read_bytes()
                if candidate.suffix == '.html':
                    if 'analytics-lisa' in faults:
                        # Analytics-merkkien väliin piilotettu vieras skripti ei saa kelvata.
                        block = '<!-- Cloudflare Pages Analytics --><script>x()</script><!-- Cloudflare Pages Analytics -->'
                    else:
                        block = BEACON
                    if 'cf-lohkot' in faults or 'cf-vaarennetty' in faults:
                        # Tuotannon aliaksen havaittu muoto: PA + haaste + RUM ja bottisuojan piilolinkki.
                        rum = VAARA_RUM if 'cf-vaarennetty' in faults and candidate.name == 'sivu.html' else CFT.RUM
                        body = body.replace(b'</body>', block.encode() + CFT.CH + rum + b'</body>')
                        ankkuri = CFT.ANKKURI.replace(CFT.ISANTA.encode(), b'127.0.0.1')
                        body = body.replace(b'<body>', b'<body>' + ankkuri, 1)
                    elif 'analytics-paikka' in faults:
                        body = body.replace(b'<html>', b'<html>' + block.encode())
                    else:
                        body = body.replace(b'</body>', block.encode() + b'</body>')
                if candidate.name == 'opas.html' and getattr(self.server, 'opas', None) is not None:
                    body = self.server.opas
                if 'peukaloi' in faults and candidate.name == 'sivu.html':
                    body = body.replace(b'koti', b'KOTI')
                headers = {'Content-Type': 'text/html' if candidate.suffix == '.html' else 'application/octet-stream',
                           'ETag': '"' + hashlib.sha1(body).hexdigest() + '"'}
                if 'html-ilman-etagia' in faults and candidate.suffix == '.html':
                    # F3: oikea Cloudflare poistaa ETagin HTML:stä, johon se lisää Pages Analyticsin (H7-03, 16.12.2026).
                    del headers['ETag']
                return 200, headers, body
        return 200, {'Content-Type': 'text/html'}, (dist / 'index.html').read_bytes()  # SPA-paluu

    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        faults = self.server.faults
        path = self.path.split('?')[0]
        if 'jumi' in faults and path.endswith('sivu'):
            time.sleep(3)
        if 'vieras-ohjaus' in faults and path == '/sivu':
            # Toinen origin (localhost vs 127.0.0.1) palvelee oikean sisällön: vain origin-tarkistus voi hylätä.
            self.send(302, {'Location': f'http://localhost:{self.server.server_address[1]}/sivu-ulkoinen'}, b'')
            return
        if path == '/sivu-ulkoinen':
            path = '/sivu'
        if 'katkaise' in faults and path == '/sivu':
            self.connection.close()
            return
        if 'manifesti' in faults and path == '/julkaisu-manifesti.json':
            self.send(200, {'Content-Type': 'application/json'}, b'{"versio": 2}')
            return
        status, headers, body = self.static(path)
        if path.startswith('/pdf/'):
            if 'pdf-html' in faults:
                self.send(200, {'Content-Type': 'text/html'}, b'<html>')
                return
            if headers['Content-Type'] == 'text/html':
                self.send(404, {'Cache-Control': 'no-store', 'Content-Type': 'text/plain'}, b'')
                return
            headers['Content-Type'] = 'application/pdf'
            if self.headers.get('If-None-Match') == headers['ETag']:
                self.send(304, headers, b'')
                return
        elif not path.startswith('/assets/audio/'):
            self.send(status, headers, body)
            return
        # Function /assets/audio/*: 404 HTML-paluulle, Range, If-Range, HEAD ja latausotsake.
        if headers.get('Content-Type') == 'text/html':
            self.send(404, {'Content-Type': 'text/plain; charset=utf-8'}, 'Tiedostoa ei löydy.'.encode())
            return
        extra = {'Accept-Ranges': 'bytes'}
        name = path.rsplit('/', 1)[1]
        if re.fullmatch(r'[a-z0-9-]+-kokonainen\.mp3', name):
            extra['Content-Disposition'] = f'attachment; filename="{name}"'
        rng, if_range = self.headers.get('Range'), self.headers.get('If-Range')
        applies = rng and (not if_range or if_range == headers.get('ETag')) and 'ei-range' not in faults
        match = re.fullmatch(r'bytes=(\d*)-(\d*)', rng.strip()) if applies else None
        if self.command == 'HEAD' or not match or match.groups() == ('', ''):
            self.send(200, {**headers, **extra}, body)
            return
        size = len(body)
        a, b = match.groups()
        start, end = (size - int(b), size - 1) if a == '' else (int(a), min(int(b), size - 1) if b else size - 1)
        if start >= size or start > end:
            self.send(416, {'Content-Range': f'bytes */{size}', **extra}, b'')
            return
        part = body[start:end + 1]
        if 'range-tavut' in faults:
            part = bytes(len(part))
        self.send(206, {**headers, **extra, 'Content-Range': f'bytes {start}-{end}/{size}'}, part)


class PagesServer(ThreadingHTTPServer):
    def handle_error(self, request, client_address):
        if not isinstance(sys.exc_info()[1], (BrokenPipeError, ConnectionResetError)):
            super().handle_error(request, client_address)


class Tarkistin(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.dir = Path(tempfile.mkdtemp(prefix='julkaisutarkistus-'))
        cls.repo = cls.dir / 'repo'
        for path, data in FILES.items():
            target = cls.repo / path
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)
        for name in ('luotettu_ajo.py', 'kokoa-julkaisu.py', 'tarkista-julkaisu.py', 'cf_html.py'):
            shutil.copy(TOOLS / name, cls.repo / 'tools' / 'julkaisu' / name)
        git = lambda *a: subprocess.run(['git', *a], cwd=cls.repo, check=True, capture_output=True)
        git('init', '-q', '-b', 'main')
        git('add', '-A')
        git('-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-q', '-m', 'alku')
        cls.dist = cls.dir / 'dist'
        subprocess.run([sys.executable, str(cls.repo / 'tools/julkaisu/kokoa-julkaisu.py'), '--revision', 'HEAD',
                        '--profiili', 'tuotanto', '--tulos', str(cls.dist)], check=True, capture_output=True)
        cls.server = PagesServer(('127.0.0.1', 0), PagesHandler)
        cls.server.dist, cls.server.repo, cls.server.faults = cls.dist, cls.repo, set()
        cls.server.opas = None
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.url = f'http://127.0.0.1:{cls.server.server_address[1]}'

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        shutil.rmtree(cls.dir, ignore_errors=True)

    def check(self, *faults, url=None, extra=()):
        self.server.faults = set(faults)
        result = subprocess.run([sys.executable, str(self.repo / 'tools/julkaisu/tarkista-julkaisu.py'), url or self.url,
                                 '--revision', 'HEAD', '--profiili', 'tuotanto', '--aikaraja', '1', '--yritykset', '1',
                                 *extra], cwd=self.repo, capture_output=True, text=True)
        report = json.loads(result.stdout) if result.stdout.strip().startswith('{') else {}
        return result.returncode, report

    def test_ehja_julkaisu_hyvaksytaan(self):
        code, report = self.check()
        self.assertEqual((code, report.get('tulos')), (0, 'HYVÄKSYTTY'), report)
        self.assertEqual(report['functions'], ['functions/assets/audio/[[path]].ts', 'functions/pdf/[[path]].ts'])

    def test_sisaltopoikkeamat_hylataan(self):
        for fault, text in (('pdf-html', 'pdf/musiikin-kartta.pdf'), ('peukaloi', 'sivu.html: sha256'), ('range-tavut', 'eri tavut kuin Gitin'),
                            ('ei-range', 'odotettiin 206'), ('vuoto', 'julkaisuun kuulumaton'),
                            ('manifesti', 'eroaa odotetusta'), ('analytics-lisa', 'sivu.html'),
                            ('analytics-paikka', 'sivu.html')):
            with self.subTest(fault=fault):
                code, report = self.check(fault)
                self.assertEqual((code, report.get('tulos')), (1, 'HYLÄTTY'), report)
                self.assertTrue(any(text in v for v in report['virheet']), report['virheet'])

    def test_html_ilman_etagia_hyvaksytaan(self):
        """F3: Cloudflare ei anna ETagia muokatulle HTML:lle. Ehjä julkaisu hyväksytään eikä koe keskeydy."""
        code, report = self.check('html-ilman-etagia')
        self.assertEqual((code, report.get('tulos')), (0, 'HYVÄKSYTTY'), report)

    def test_html_ilman_etagia_pdf_varavastaus_hylataan(self):
        """F3: ilman etusivun ETagia PDF-varavastauksen koe pysyy yhtä tiukkana: HTML-paluu puuttuvalle PDF:lle hylätään."""
        code, report = self.check('html-ilman-etagia', 'pdf-html')
        self.assertEqual((code, report.get('tulos')), (1, 'HYLÄTTY'), report)
        for path in ('pdf/painokset.json', 'pdf/musiikin-kartta-0000000000.pdf'):
            self.assertTrue(any(v.startswith(f'{path}: GET') and 'vaaditaan 404 no-store' in v for v in report['virheet']),
                            report['virheet'])

    def test_cf_lohkot_tunnistetaan_tiukasti(self):
        """KOR3: PA + haaste + RUM + piilolinkki hyväksytään ja kirjataan; väärennetty RUM hylätään."""
        code, report = self.check('cf-lohkot')
        self.assertEqual((code, report.get('tulos')), (0, 'HYVÄKSYTTY'), report)
        self.assertTrue(any('haastekoodi' in h and 'rum' in h and 'bottisuojan-linkki' in h for h in report['huomiot']),
                        report['huomiot'])
        code, report = self.check('cf-vaarennetty')
        self.assertEqual((code, report.get('tulos')), (1, 'HYLÄTTY'), report)
        self.assertEqual([v for v in report['virheet'] if v.startswith('sivu.html')], report['virheet'], report)

    def test_h4_mutaatiot_integroidussa_jalkivarmennuksessa(self):
        """KOR3: H4:n mutaatiot (tests/julkaisu-cf-html-225.py) ajetaan tarkista-julkaisu.py:n läpi elävää
        palvelinta vastaan. Kontrolli (oikeat lohkot ja piilolinkki) hyväksytään, jokainen mutaatio hylätään."""
        paikallinen = lambda b: b.replace(CFT.ISANTA.encode(), PAIKALLINEN)
        mutaatiot = {n: v for n, v in CFT.Mutaatiot().mutaatiot().items() if v is not None}
        self.assertGreaterEqual(len(mutaatiot), 25)
        try:
            self.server.opas = paikallinen(CFT.elava(ankkuri=True))
            code, report = self.check()
            self.assertEqual((code, report.get('tulos')), (0, 'HYVÄKSYTTY'), report)
            for nimi, (live, _vanha_peitti) in mutaatiot.items():
                with self.subTest(nimi):
                    self.server.opas = paikallinen(live)
                    code, report = self.check()
                    self.assertEqual((code, report.get('tulos')), (1, 'HYLÄTTY'), report)
                    self.assertTrue(report['virheet'] and all(v.startswith('opas.html') for v in report['virheet']),
                                    report['virheet'])
        finally:
            self.server.opas = None

    def test_manifesti_ilman_koostetta_ei_hyvaksy_poikkeavaa_htmlaa(self):
        """KOR3: --manifesti-tilassa poikkeava HTML vaatii koosteen; ilman sitä tarkistus keskeytyy."""
        manifesti, kooste = self.dir / 'm.json', self.dir / 'kooste'
        subprocess.run([sys.executable, str(self.repo / 'tools/julkaisu/kokoa-julkaisu.py'), '--revision', 'HEAD',
                        '--profiili', 'tuotanto', '--tulos', str(kooste), '--manifesti', str(manifesti)],
                       check=True, capture_output=True)
        self.server.faults = set()
        aja = lambda *x: subprocess.run([sys.executable, str(self.repo / 'tools/julkaisu/tarkista-julkaisu.py'),
                                         self.url, '--manifesti', str(manifesti), *x],
                                        cwd=self.repo, capture_output=True, text=True)
        ilman = aja()
        self.assertEqual(ilman.returncode, 2, ilman.stdout)
        self.assertIn('--kooste', json.loads(ilman.stdout)['syy'])
        kanssa = aja('--kooste', str(kooste))
        self.assertEqual(kanssa.returncode, 0, kanssa.stdout)
        (kooste / 'sivu.html').write_bytes(b'muutettu')
        vaara = aja('--kooste', str(kooste))
        self.assertEqual(vaara.returncode, 2, vaara.stdout)
        self.assertIn('ei vastaa manifestia', json.loads(vaara.stdout)['syy'])
        shutil.rmtree(kooste)

    def test_epaluotettava_tarkistus_keskeytyy(self):
        for fault in ('jumi', 'vieras-ohjaus', 'katkaise'):
            with self.subTest(fault=fault):
                code, report = self.check(fault)
                self.assertEqual((code, report.get('tulos')), (2, 'KESKEYTYI'), report)

    def test_palvelin_ei_vastaa(self):
        code, report = self.check(url='http://127.0.0.1:9')
        self.assertEqual((code, report.get('tulos')), (2, 'KESKEYTYI'), report)

    def test_vertailuaineisto_puuttuu_tai_ei_vastaa(self):
        code, report = self.check(extra=('--revision', 'ei-olemassa'))
        self.assertEqual(code, 2, report)
        bad = self.dir / 'vaara.json'
        bad.write_text('{"versio": 2}', encoding='utf-8')
        self.server.faults = set()
        result = subprocess.run([sys.executable, str(self.repo / 'tools/julkaisu/tarkista-julkaisu.py'), self.url,
                                 '--manifesti', str(bad)], cwd=self.repo, capture_output=True, text=True)
        self.assertEqual(result.returncode, 2, result.stdout)

    def test_odottamaton_virhe_keskeyttaa(self):
        broken = self.dir / 'rikki.json'
        broken.write_text(json.dumps({'versio': 2, 'profiili': 'tuotanto', 'commit': 'x', 'tiedostoja': 1,
                                      'tavuja': 1, 'tiedostot': {'index.html': {}}, 'functions': {}}), encoding='utf-8')
        self.server.faults = set()
        result = subprocess.run([sys.executable, str(self.repo / 'tools/julkaisu/tarkista-julkaisu.py'), self.url,
                                 '--manifesti', str(broken)], cwd=self.repo, capture_output=True, text=True)
        self.assertEqual(result.returncode, 2, result.stdout)
        self.assertEqual(json.loads(result.stdout)['tulos'], 'KESKEYTYI')

    def test_etainen_http_vaatii_luvan(self):
        code, report = self.check(url='http://example.invalid')
        self.assertEqual(code, 2, report)
        self.assertIn('http', report.get('syy', ''))


if __name__ == '__main__':
    unittest.main(verbosity=2)
