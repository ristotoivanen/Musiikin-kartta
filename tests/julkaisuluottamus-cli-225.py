#!/usr/bin/env python3
"""#225 L1.5: julkaisuportin luottamusketjun CLI- ja yksikkökontrollit (R1–R11).

Ajo repon juuresta: python3 -B tests/julkaisuluottamus-cli-225.py

Lähteet erotellaan näin:
  stub-Wrangler        Synteettisen repon kiinnitys ja shell-skripti 'node', joka kirjaa kutsun eikä ota yhteyttä
                       verkkoon. Jokainen negatiivinen kontrolli vaatii exit 2:n ja nolla stub-kutsua.
  synteettinen HTTP    Kääreprosessi korvaa urllibin HTTPS-käsittelijän ja luotettu_ajo.elava_viite_git-funktion
                       prosessin sisällä. Tuotantopolussa ei ole ohitusvalitsinta.
  todellinen Wrangler  TodellinenWrangler varmentaa omistajan npm ci -asennuksen repon kiinnitystä vasten, kun
                       JULKAISU_TODELLINEN_WRANGLER ja JULKAISU_TODELLINEN_NODE on annettu. Ei verkkoa, ei uploadia.
  oikea Cloudflare     Ei käytetä tässä sarjassa.
"""
import base64
import gzip
import http.server
import json
import os
import py_compile
import runpy
import shutil
import stat
import struct
import subprocess
import sys
import tempfile
import threading
import unittest
import urllib.request
import urllib.response
import importlib.util
from email.message import Message
from http import HTTPStatus
from pathlib import Path
from unittest.mock import patch

TESTS = Path(__file__).resolve().parent
TOOLS = TESTS.parent / 'tools/julkaisu'
sys.path.insert(0, str(TOOLS))
suite = runpy.run_path(str(TESTS / 'julkaisusuojat-225.py'))
ajo = suite['load'](TOOLS / 'luotettu_ajo.py', 'luotettu_ajo')
gate = suite['load'](TOOLS / 'julkaisuportti.py', 'julkaisuportti')
pr = suite['load'](TOOLS / 'valvo-pr.py', 'valvo_pr_l15')
git = suite['git']

TOKEN = 'TOKEN-l15-synteettinen-0123456789'
GH_TOKEN = 'GH-l15-synteettinen-9876543210'
UUID = 'aaaaaaaa-1234-4234-8234-123456789abc'
HASHURL, ALIAS = 'https://aaaaaaaa.qa.pages.dev', 'https://qa.pages.dev'
API = f'https://api.cloudflare.com/client/v4/accounts/{"a" * 32}/pages/projects/qa'
REST = 'https://api.github.com/repos/omistaja/repo/git/ref/heads/main'
M_HASH, M_ALIAS = HASHURL + '/julkaisu-manifesti.json', ALIAS + '/julkaisu-manifesti.json'
PAGE1010 = b'<html><title>Access denied</title>error code: 1010</html>'
WRANGLER_ENV = {'PATH', 'HOME', 'TMPDIR', 'XDG_CONFIG_HOME', 'XDG_CACHE_HOME', 'CI', 'WRANGLER_SEND_METRICS',
                'WRANGLER_SEND_ERROR_REPORTS', 'GIT_CEILING_DIRECTORIES', 'GIT_CONFIG_NOSYSTEM', 'GIT_CONFIG_GLOBAL',
                'CLOUDFLARE_API_TOKEN', 'CLOUDFLARE_ACCOUNT_ID'}


def yksityinen_juuri():
    """R1 vaatii ylähakemistot, joihin muut eivät kirjoita. Linuxin /tmp ei kelpaa, joten käytetään ~/.cachea."""
    for parent in (None, Path.home() / '.cache'):
        if parent is not None:
            parent.mkdir(mode=0o700, exist_ok=True)
        root = Path(tempfile.mkdtemp(prefix='julkaisuluottamus-l15-', dir=parent))
        try:
            return ajo.yksityinen_hakemisto(root)
        except ajo.Keskeytys:
            shutil.rmtree(root)
    raise unittest.SkipTest('yksityistä testihakemistoa ei voitu luoda')


def kirjoita(path, data, mode=0o644):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data if isinstance(data, bytes) else data.encode())
    path.chmod(mode)
    return path


def stub_asennus(root):
    """stub-Wrangler: kiinnityksen rakenne ilman oikeaa Wrangler-koodia."""
    lock = {'name': 'stub', 'lockfileVersion': 3, 'requires': True, 'packages': {
        '': {'name': 'stub', 'dependencies': {'wrangler': '4.171.0'}},
        'node_modules/wrangler': {'version': '4.171.0', 'integrity': 'sha512-STUB', 'license': 'MIT'},
        'node_modules/valinnainen': {'version': '1.0.0', 'optional': True}}}
    kirjoita(root / 'package.json', '{"name": "stub", "dependencies": {"wrangler": "4.171.0"}}\n')
    kirjoita(root / 'package-lock.json', json.dumps(lock, indent=2) + '\n')
    kirjoita(root / 'node_modules/wrangler/package.json', '{"name": "wrangler", "version": "4.171.0"}\n')
    kirjoita(root / 'node_modules/wrangler/bin/wrangler.js', '// stub-wrangler: node-stub kirjaa kutsun\n', 0o755)
    kirjoita(root / 'node_modules/wrangler/wrangler-dist/cli.js', '// stub cli\n')
    (root / 'node_modules/.bin').mkdir()
    os.symlink('../wrangler/bin/wrangler.js', root / 'node_modules/.bin/wrangler')
    for path in [root, *root.rglob('*')]:
        if path.is_dir() and not path.is_symlink():
            path.chmod(0o755)
    digest, count = ajo.asennuksen_tiiviste(root)
    return {'versio': 1, 'wrangler': '4.171.0', 'npm_integrity': 'sha512-STUB', 'node_vahintaan': '22.12.0',
            'tiedostot': {name: ajo.sha256_tiedosto(root / 'node_modules/wrangler' / name)
                          for name in ('bin/wrangler.js', 'wrangler-dist/cli.js')},
            'asennukset': {ajo.alusta(): {'asennus_sha256': digest, 'tiedostoja': count}}}


NODE_STUB = """#!/bin/sh
if [ "$1" = "--version" ]; then cat "{versio}"; exit 0; fi
{{
  printf 'KUTSU\\n'
  printf 'argv=%s\\n' "$*"
  printf 'cwd=%s\\n' "$(pwd -P)"
  printf 'env=%s\\n' "$(env | sed 's/=.*//' | sort | tr '\\n' ' ')"
  [ "$CLOUDFLARE_API_TOKEN" = "{token}" ] && printf 'token=ok\\n'
  printf 'tili=%s\\n' "$CLOUDFLARE_ACCOUNT_ID"
  printf 'home=%s\\n' "$HOME"
  find . -type f | sort | sed 's/^/tiedosto=/'
}} >> "{loki}"
exit 0
"""

KAARE = r'''
import base64, http.client, io, json, runpy, sys, tempfile, urllib.request, urllib.response
from email.message import Message
from http import HTTPStatus
spec = json.load(open(sys.argv[1], encoding='utf-8'))
sys.pycache_prefix = tempfile.mkdtemp(prefix='kaare-pycache-')
sys.path.append(spec['tools'])
import luotettu_ajo
kutsut = []
mains = list(spec['git_main'])
def git_viite(repo, ref, token=None):
    kutsut.append(['git', repo, ref, token == spec['gh_token']])
    return mains.pop(0) if len(mains) > 1 else mains[0]
luotettu_ajo.elava_viite_git = git_viite
vastaukset = {url: list(items) for url, items in spec['vastaukset'].items()}
# L1.6-koukut: tapahtuma Wranglerin n:nnen varmennuksen jälkeen (aktiivinen deployment tai asennuspolku vaihtuu).
koukut = spec.get('koukut', {})
alkuperainen = luotettu_ajo.varmista_wrangler
varmennuksia = [0]
def varmista_wrangler(*a, **k):
    tulos = alkuperainen(*a, **k)
    varmennuksia[0] += 1
    kutsut.append(['varmista_wrangler', varmennuksia[0], tulos['polku']])
    if koukut.get('api_muuttuu') == varmennuksia[0]:
        vastaukset[koukut['api_url']] = [koukut['api_vastaus']]
    linkki = koukut.get('linkki')
    if linkki and linkki['kutsu'] == varmennuksia[0]:
        import os
        os.unlink(linkki['polku'])
        os.symlink(linkki['kohde'], linkki['polku'])
    return tulos
luotettu_ajo.varmista_wrangler = varmista_wrangler
class Katkaistu(io.BytesIO):
    def read(self, *a):
        raise http.client.IncompleteRead(b'{"succ', 100)
def https_open(self, req):
    url = req.full_url
    kutsut.append([url, req.get_header('Authorization'), req.get_header('User-agent'), req.get_header('Accept-encoding')])
    items = vastaukset.get(url) or [[599, 'text/plain', '', {}]]
    status, ctype, body, extra = items.pop(0) if len(items) > 1 else items[0]
    h = Message()
    if ctype:
        h['Content-Type'] = ctype
    for k, v in extra.items():
        h[k] = v
    fp = Katkaistu() if body == 'KATKAISTU' else io.BytesIO(base64.b64decode(body))
    reply = urllib.response.addinfourl(fp, h, url, status)
    reply.msg = HTTPStatus(status).phrase if status in HTTPStatus._value2member_map_ else 'X'
    return reply
urllib.request.HTTPSHandler.https_open = https_open
sys.argv = [spec['tool'], *spec['argv']]
code = None
try:
    runpy.run_path(spec['tool'], run_name='__main__')
except SystemExit as error:
    code = error.code
def piilota(item):
    return [x if not isinstance(x, str) else x.replace(spec['token'], '<CF>').replace(spec['gh_token'], '<GH>')
            for x in item]
print('@@KUTSUT ' + json.dumps([piilota(k) for k in kutsut]), file=sys.stderr)
sys.exit(code if isinstance(code, int) else 1)
'''


def b64(data):
    return base64.b64encode(data).decode()


def vastaus(status, ctype, body, **extra):
    return [status, ctype, b64(body) if isinstance(body, bytes) else body, extra]


class Ajo:
    def __init__(self, code, stdout, stderr, kutsut, wrangler):
        self.code, self.stdout, self.stderr, self.kutsut, self.wrangler = code, stdout, stderr, kutsut, wrangler


class Ymparisto:
    """Synteettinen H → A → B -repo, stub-Wrangler ja todisteet yhdessä yksityisessä hakemistossa."""

    def __init__(self):
        self.root = yksityinen_juuri()
        self.repo = suite['PorttiRepo'](self.root / 'repo')
        self.asennus = self.root / 'asennus'
        kiinnitys = stub_asennus(self.asennus)
        self.versio = kirjoita(self.root / 'bin/node-versio', 'v22.99.0\n')
        self.loki = self.root / 'wrangler-kutsut.log'
        self.node = kirjoita(self.root / 'bin/node', NODE_STUB.format(versio=self.versio, token=TOKEN, loki=self.loki),
                             0o755)
        tools = {f'tools/julkaisu/{name}': (TOOLS / name).read_bytes()
                 for name in ('julkaise-hallitusti.py', 'valvo-pr.py')}
        tools.update({'tools/julkaisu/wrangler/kiinnitys.json': json.dumps(kiinnitys, indent=2),
                      'tools/julkaisu/wrangler/package.json': (self.asennus / 'package.json').read_bytes(),
                      'tools/julkaisu/wrangler/package-lock.json': (self.asennus / 'package-lock.json').read_bytes(),
                      'functions/hello.ts': 'export const onRequest = () => new Response("QA");',
                      '.gitignore': '__pycache__/\nnode_modules/\n'})
        r = self.repo
        self.h = r.commit(r.base, tools, remove=['otelautaopas-beta.html'], message='H')
        self.a = r.commit(self.h, {'index.html': suite['index'](suite['JS1']) + '<p>A</p>'}, message='A')
        self.b = r.commit(self.a, {'index.html': suite['index'](suite['JS1']) + '<p>B</p>'}, message='B')
        out = self.root / 'A-artefakti'
        subprocess.run([sys.executable, '-B', str(r.root / 'tools/julkaisu/kokoa-vertailuartefakti.py'), self.a,
                        '--profiili', 'tuotanto', '--tulos', str(out)], cwd=r.root, check=True, capture_output=True)
        self.manifest = (out / 'julkaisu-manifesti.json').read_bytes()
        pointer = {'versio': 1, 'lahdecommit': self.a, 'asetus_commit': None, 'profiili': 'tuotanto',
                   'manifesti_sha256': suite['sha'](self.manifest), 'hyvaksyja': 'QA', 'hyvaksytty': '2026-12-07'}
        self.luotettu = r.commit(self.b, {gate.TUOTANTO: json.dumps(pointer)}, message='T_B-osoitin')
        git(r.root, 'checkout', '-q', '--detach', self.luotettu)
        self.puu = git(r.root, 'rev-parse', self.b + '^{tree}')
        ev = self.root / 'evidence'
        ev.mkdir()
        self.naytto = kirjoita(ev / 'naytto.json', '{"synteettinen": "A-deploymentin varmenne"}\n')
        manifest = json.loads(self.manifest)
        kirjoita(ev / 'vertailu.json', json.dumps({
            **pointer, 'vaihe': 'A', 'deployment': UUID, 'deployment_url': HASHURL, 'alias': ALIAS,
            'functions': {p: m['sha256'] for p, m in manifest['functions'].items()},
            'todiste_sha256': suite['sha'](self.naytto.read_bytes())}))
        self.vertailu = ev / 'vertailu.json'
        self.kaare = kirjoita(self.root / 'kaare.py', KAARE)
        self.laskuri = 0
        self.lupa = None
        first = self.aja('tarkista')
        assert first.code == 0, first.stderr
        self.lupa = suite['sha'](self.raportti('tarkista').read_bytes())

    def raportti(self, nimi):
        path = self.root / 'raportit' / f'{nimi}.json'
        path.parent.mkdir(exist_ok=True)
        return path

    def tyohakemisto(self, parent=None, mode=0o700):
        self.laskuri += 1
        path = (parent or self.root) / f'tyo-{self.laskuri}'
        path.mkdir(mode=mode)
        path.chmod(mode)
        return path

    def api(self, deployment=None, success=True, **project):
        dep = {'id': UUID, 'url': HASHURL, 'environment': 'production', 'latest_stage': {'status': 'success'},
               'deployment_trigger': {'metadata': {'branch': 'main', 'commit_dirty': False, 'commit_hash': self.a}}}
        config = {'owner': 'omistaja', 'repo_name': 'repo', 'production_deployments_enabled': False,
                  'preview_deployment_setting': 'custom', 'preview_branch_includes': ['beta']}
        result = {'name': 'qa', 'production_branch': 'main', 'source': {'type': 'github', 'config': config},
                  'subdomain': 'qa.pages.dev', 'domains': ['qa.pages.dev'],
                  'canonical_deployment': {**dep, **(deployment or {})}, **project}
        return json.dumps({'success': success, 'result': result}).encode()

    def rest(self, sha=None):
        return json.dumps({'ref': 'refs/heads/main', 'object': {'type': 'commit', 'sha': sha or self.b}}).encode()

    def argv(self, toiminto, nimi, tyohakemisto=None, **muutokset):
        values = {'--vaihe': 'B', '--ymparisto': 'koe', '--repo': 'omistaja/repo', '--tili': 'a' * 32,
                  '--projekti': 'qa', '--luotettu': self.luotettu, '--commit': self.b, '--puu': self.puu,
                  '--vertailu': self.vertailu, '--naytto': self.naytto, '--raportti': self.raportti(nimi),
                  '--kertalupa': 'QA-B-l15-1', '--tyohakemisto': tyohakemisto or self.tyohakemisto(),
                  '--wrangler-asennus': self.asennus, '--node': self.node}
        if toiminto == 'julkaise':
            values['--lupa'] = self.lupa
        values.update({'--' + key.replace('_', '-'): value for key, value in muutokset.items()})
        return [toiminto, *[str(x) for pair in values.items() if pair[1] is not None for x in pair]]

    def aja(self, toiminto='julkaise', nimi=None, vastaukset=None, git_main=None, env=None, argv=None,
            ilman_tunnistetta=False, koukut=None, **muutokset):
        nimi = nimi or toiminto
        responses = {API: [vastaus(200, 'application/json', self.api())],
                     M_HASH: [vastaus(200, 'application/json', self.manifest)],
                     M_ALIAS: [vastaus(200, 'application/json', self.manifest)],
                     REST: [vastaus(200, 'application/json; charset=utf-8', self.rest())]}
        responses.update(vastaukset or {})
        spec = {'tools': str(self.repo.root / 'tools/julkaisu'),
                'tool': str(self.repo.root / 'tools/julkaisu/julkaise-hallitusti.py'),
                'argv': argv or self.argv(toiminto, nimi, **muutokset), 'vastaukset': responses,
                'git_main': git_main or [self.b], 'token': TOKEN, 'gh_token': GH_TOKEN, 'koukut': koukut or {}}
        specpath = self.root / 'spec.json'
        specpath.write_text(json.dumps(spec), encoding='utf-8')
        environment = {'PATH': os.environ.get('PATH', '/usr/bin:/bin'), 'HOME': str(Path.home()), 'LANG': 'C.UTF-8',
                       'JULKAISU_GITHUB_TOKEN': GH_TOKEN}
        if not ilman_tunnistetta:
            environment['CLOUDFLARE_API_TOKEN'] = TOKEN
        environment.update(env or {})
        if self.loki.exists():
            self.loki.unlink()
        proc = subprocess.run([sys.executable, '-I', '-B', str(self.kaare), str(specpath)], capture_output=True,
                              text=True, env=environment, cwd=self.root, timeout=180)
        kutsut = []
        for line in proc.stderr.splitlines():
            if line.startswith('@@KUTSUT '):
                kutsut = json.loads(line[len('@@KUTSUT '):])
        wrangler = self.loki.read_text().split('KUTSU\n')[1:] if self.loki.exists() else []
        return Ajo(proc.returncode, proc.stdout, proc.stderr, kutsut, wrangler)


YMP = None


def setUpModule():
    global YMP
    YMP = Ymparisto()


def tearDownModule():
    if YMP:
        shutil.rmtree(YMP.root, ignore_errors=True)


class CliPohja(unittest.TestCase):
    def estetty(self, result, *odotetut):
        """Negatiivinen kontrolli: exit 2, ei Wrangler-kutsua, ei tunnisteita tulosteessa."""
        self.assertEqual(result.code, 2, result.stderr)
        self.assertEqual(result.wrangler, [], 'Wrangler-stubia kutsuttiin')
        for secret in (TOKEN, GH_TOKEN):
            self.assertNotIn(secret, result.stdout + result.stderr)
        self.assertIn('KESKEYTYI', result.stderr)
        for text in odotetut:
            self.assertIn(text, result.stderr)


class Positiivinen(CliPohja):
    """T1/T2/P0: katselmoinnin positiivinen kontrolli uudella CLI:llä."""

    def test_tarkista_toistuu_ja_julkaise_kutsuu_wrangleria_kerran(self):
        t2 = YMP.aja('tarkista', 'T2')
        self.assertEqual(t2.code, 0, t2.stderr)
        self.assertEqual(suite['sha'](YMP.raportti('T2').read_bytes()), YMP.lupa, 'eri työhakemisto, sama raportti')
        self.assertEqual(t2.wrangler, [])
        self.assertFalse([k for k in t2.kutsut if k[0].startswith('https://api.cloudflare.com')], 'tarkista ei kysy CF:ää')
        report = json.loads(YMP.raportti('T2').read_bytes())
        self.assertEqual(report['kertalupa'], 'QA-B-l15-1')
        self.assertEqual(report['wrangler']['versio'], '4.171.0')
        self.assertEqual(report['wrangler']['node']['versio'], 'v22.99.0')
        self.assertIn('L6', report['tarkistukset'])

        tyo = YMP.tyohakemisto()
        p0 = YMP.aja('julkaise', 'P0', tyohakemisto=tyo)
        self.assertEqual(p0.code, 0, p0.stderr)
        self.assertEqual(len(p0.wrangler), 1, p0.wrangler)
        call = dict(line.split('=', 1) for line in p0.wrangler[0].splitlines() if '=' in line and not line.startswith('tiedosto='))
        files = [line[len('tiedosto='):] for line in p0.wrangler[0].splitlines() if line.startswith('tiedosto=')]
        launcher = str(YMP.asennus.resolve() / 'node_modules/wrangler/bin/wrangler.js')
        self.assertEqual(call['argv'], f'{launcher} pages deploy {call["cwd"]}/portti/ehdokas --project-name qa '
                                       f'--branch main --commit-hash {YMP.b} --commit-dirty=false '
                                       f'--commit-message Hallittu julkaisu QA-B-l15-1, raportti {YMP.lupa}')
        self.assertTrue(call['cwd'].startswith(str(tyo.resolve()) + '/pages-julkaisu-'), call['cwd'])
        self.assertTrue(call['cwd'].endswith('/julkaisu'))
        # /bin/sh lisää itse muuttujat PWD, SHLVL ja _; ne eivät tule julkaisutyökalulta.
        self.assertEqual(set(call['env'].split()) - {'PWD', 'SHLVL', '_', 'OLDPWD'}, WRANGLER_ENV,
                         'R1: Wrangler perii vain minimiympäristön')
        self.assertEqual(call['token'], 'ok')
        self.assertEqual(call['tili'], 'a' * 32)
        self.assertTrue(call['home'].startswith(str(tyo.resolve())))
        self.assertIn('./functions/hello.ts', files)
        self.assertFalse(any(Path(f).name.startswith(('.env', 'wrangler.')) for f in files))
        urls = [k[0] for k in p0.kutsut]
        self.assertEqual(urls.count(API), 2, 'Pages ennen raporttia ja viimeisenä ennen Wrangleria (L1.6)')
        self.assertEqual(urls.count(REST), 2, 'R4: REST alussa ja juuri ennen Wrangleria')
        self.assertEqual(urls.count('varmista_wrangler'), 2)
        def last(item):
            return len(urls) - 1 - urls[::-1].index(item)
        self.assertGreater(last(API), last(REST), 'viimeinen Pages-tarkistus on mainin toisen tarkistuksen jälkeen')
        self.assertGreater(last(API), last('varmista_wrangler'), 'ja Wranglerin uudelleenvarmennuksen jälkeen')
        self.assertEqual([k for k in p0.kutsut if k[0] == 'git'], [['git', 'omistaja/repo', 'refs/heads/main', True]] * 2)
        for url, auth, ua, encoding in [k for k in p0.kutsut if k[0] not in ('git', 'varmista_wrangler')]:
            if url == API:
                self.assertEqual(auth, 'Bearer <CF>')
            elif url == REST:
                self.assertEqual(auth, 'Bearer <GH>')
            else:
                self.assertIsNone(auth, 'tunniste ei kuulu manifestipyyntöön')
                self.assertEqual((ua, encoding), (ajo.UA, 'identity'))
        self.assertEqual(list(tyo.iterdir()), [], 'työhakemisto siivotaan')
        self.assertNotIn(TOKEN, p0.stdout + p0.stderr)


class KatselmoinninNegatiiviset(CliPohja):
    """N1–N14: riippumattoman L1.4-katselmoinnin CLI-kontrollit. N4 ja N5 olivat ennen exit 1 + traceback (R7)."""

    def test_n1_n14(self):
        cases = {
            'N1 API 403/1010 HTML': ({API: [vastaus(403, 'text/html', PAGE1010)]}, 'HTTP Error 403'),
            'N2 alias 403/1010': ({M_ALIAS: [vastaus(403, 'text/html', PAGE1010)]}, 'HTTP Error 403'),
            'N3 hash gzip vaikka identity': ({M_HASH: [vastaus(200, 'application/json', gzip.compress(YMP.manifest),
                                                               **{'Content-Encoding': 'gzip'})]}, 'elävä manifesti'),
            'N4 API url null': ({API: [vastaus(200, 'application/json', YMP.api({'url': None}))]}, 'väärää tyyppiä'),
            'N5 API katkaistu vastaus': ({API: [[200, 'application/json', 'KATKAISTU', {}]]},
                                         'varmennuspyyntö epäonnistui: IncompleteRead'),
            'N6 API success false': ({API: [vastaus(200, 'application/json', YMP.api(success=False))]}, 'ei onnistunut'),
            'N7 ylisuuri manifesti': ({M_ALIAS: [vastaus(200, 'application/json',
                                                         YMP.manifest + b' ' * (8 * 1024 * 1024 + 10))]}, 'kokorajan'),
            'N9 API 308 toiseen originiin': ({API: [vastaus(308, 'text/html', b'', Location='https://evil.invalid/x')]},
                                             'ohjautui'),
            'N10 manifesti JSON-tyypillä, HTML-tavut': ({M_HASH: [vastaus(200, 'application/json; charset=utf-8',
                                                                         b'<html>SPA</html>')]}, 'elävä manifesti'),
            'N12 API väärä Content-Type oikeilla tavuilla': ({API: [vastaus(200, 'text/plain', YMP.api())]},
                                                            'Content-Type'),
            'N13 aktiivinen on preview': ({API: [vastaus(200, 'application/json', YMP.api({'environment': 'preview'}))]},
                                          'aktiivinen Pages'),
            'N14 alias toisen projektin manifestilla': ({M_ALIAS: [vastaus(200, 'application/json', b'{"toinen": 1}\n')]},
                                                        'elävä manifesti'),
        }
        def ensimmainen(result, nimi):
            # Ensimmäinen Pages-tarkistus pysäyttää ajon ennen raporttia ja Wranglerin uudelleenvarmennusta.
            # Viimeinen tarkistus juuri ennen Wrangleria (L1.6) on erillinen suoja, ks. L16Korjaukset.
            self.assertFalse(YMP.raportti(nimi).exists(), 'raportti kirjoitettiin ennen Pages-tarkistusta')
            self.assertEqual([k[0] for k in result.kutsut].count('varmista_wrangler'), 1)

        for name, (responses, expected) in cases.items():
            with self.subTest(name):
                result = YMP.aja(vastaukset=responses, nimi=name.split()[0])
                self.estetty(result, expected)
                ensimmainen(result, name.split()[0])
        with self.subTest('N8 tunniste puuttuu'):
            result = YMP.aja(ilman_tunnistetta=True, nimi='N8')
            self.estetty(result, 'tunniste puuttuu')
            ensimmainen(result, 'N8')
        with self.subTest('N11 main etenee tarkistusten välissä (Git)'):
            self.estetty(YMP.aja(git_main=[YMP.b, YMP.a], nimi='N11'), 'main-HEAD ei vastaa ehdokasta: Git')
        with self.subTest('N11b main etenee tarkistusten välissä (REST)'):
            rest = [vastaus(200, 'application/json', YMP.rest()), vastaus(200, 'application/json', YMP.rest(YMP.a))]
            self.estetty(YMP.aja(vastaukset={REST: rest}, nimi='N11b'), 'main-HEAD ei vastaa ehdokasta: REST')


class R1Asetushaku(CliPohja):
    def test_istutetut_wrangler_asetukset_ylahakemistoissa(self):
        for name in ('wrangler.toml', 'wrangler.json', 'wrangler.jsonc'):
            with self.subTest(f'{name} työhakemistossa'):
                tyo = YMP.tyohakemisto()
                kirjoita(tyo / name, 'name = "qa"\n[vars]\nISTUTETTU = "kylla"\n')
                self.estetty(YMP.aja(tyohakemisto=tyo, nimi='R1'), str(tyo.resolve() / name))
            with self.subTest(f'{name} kahta tasoa ylempänä'):
                yla = YMP.tyohakemisto()
                kirjoita(yla / name, '{"name": "qa"}\n')
                self.estetty(YMP.aja(tyohakemisto=YMP.tyohakemisto(parent=yla), nimi='R1'), name)
        with self.subTest('.wrangler/deploy/config.json -ohjaus'):
            tyo = YMP.tyohakemisto()
            kirjoita(tyo / '.wrangler/deploy/config.json', '{"configPath": "../../istutettu.toml"}\n')
            self.estetty(YMP.aja(tyohakemisto=tyo, nimi='R1'), '.wrangler')

    def test_tyohakemiston_oikeudet(self):
        with self.subTest('0755'):
            self.estetty(YMP.aja(tyohakemisto=YMP.tyohakemisto(mode=0o755), nimi='R1'), '0700')
        with self.subTest('symbolinen linkki'):
            link = YMP.root / f'linkki-{YMP.laskuri}'
            os.symlink(YMP.tyohakemisto(), link)
            self.estetty(YMP.aja(tyohakemisto=link, nimi='R1'), 'symbolinen linkki')
        with self.subTest('muiden kirjoitettava ylähakemisto'):
            jaettu = YMP.tyohakemisto(mode=0o777)
            self.estetty(YMP.aja(tyohakemisto=YMP.tyohakemisto(parent=jaettu), nimi='R1'), 'muiden kirjoitettavissa')
        with self.subTest('suhteellinen polku'):
            self.estetty(YMP.aja(tyohakemisto='suhteellinen', nimi='R1'), 'absoluuttisen')

    def test_ohjaavat_ymparistomuuttujat(self):
        for name in ('NODE_OPTIONS', 'CLOUDFLARE_API_BASE_URL', 'CLOUDFLARE_API_HEADERS', 'WRANGLER_API_ENVIRONMENT',
                     'CF_API_TOKEN', 'CLOUDFLARE_ACCOUNT_ID', 'HTTPS_PROXY', 'https_proxy', 'NODE_EXTRA_CA_CERTS',
                     'npm_config_registry', 'DYLD_LIBRARY_PATH', 'LD_PRELOAD'):
            with self.subTest(name):
                self.estetty(YMP.aja(env={name: 'ISTUTETTU-ARVO'}, nimi='R1'), name)

    def test_tyohakemiston_env_tiedostot_yksikkona(self):
        root = Path(tempfile.mkdtemp(dir=YMP.root))
        for name in ('.env', '.env.local', '.dev.vars', 'wrangler.toml', '.wrangler'):
            with self.subTest(name):
                target = root / name
                target.mkdir() if name == '.wrangler' else target.write_text('X=1\n')
                with self.assertRaises(ajo.Keskeytys):
                    ajo.tarkista_wrangler_asetukset(root)
                shutil.rmtree(target) if target.is_dir() else target.unlink()
        ajo.tarkista_wrangler_asetukset(root)


class R2Kiinnitys(CliPohja):
    def kopio(self):
        target = YMP.root / f'asennus-{YMP.laskuri}'
        YMP.laskuri += 1
        shutil.copytree(YMP.asennus, target, symlinks=True)
        return target

    def test_asennuksen_muutokset_estetaan(self):
        def cli(root):
            (root / 'node_modules/wrangler/wrangler-dist/cli.js').write_text('// muutettu\n')

        def versio(root):
            kirjoita(root / 'node_modules/wrangler/package.json', '{"name": "wrangler", "version": "4.170.0"}\n')

        def lukko(root):
            (root / 'package-lock.json').write_bytes((root / 'package-lock.json').read_bytes() + b' ')

        def ylimaarainen(root):
            kirjoita(root / 'node_modules/istutettu/package.json', '{"name": "istutettu", "version": "1.0.0"}\n')
            (root / 'node_modules/istutettu').chmod(0o755)

        def npmrc(root):
            kirjoita(root / '.npmrc', 'registry=https://evil.invalid/\n')

        def kirjoitettava(root):
            (root / 'node_modules/wrangler/wrangler-dist/cli.js').chmod(0o666)

        def linkki(root):
            os.symlink('/etc/hosts', root / 'node_modules/.bin/ulos')

        def riippuvuus(root):
            kirjoita(root / 'node_modules/wrangler/wrangler-dist/lisatty.js', 'process.exit(0)\n')

        def valinnainen_vaaralla_versiolla(root):
            kirjoita(root / 'node_modules/valinnainen/package.json', '{"name": "valinnainen", "version": "9.9.9"}\n')
            (root / 'node_modules/valinnainen').chmod(0o755)

        cases = {'cli.js muutettu': (cli, 'cli.js'), 'versio 4.170.0': (versio, 'node_modules/wrangler'),
                 'lukkotiedosto eroaa': (lukko, 'package-lock.json'),
                 'lukkoon kuulumaton paketti': (ylimaarainen, 'kuulumaton paketti'),
                 '.npmrc juuressa': (npmrc, 'juuressa'), 'muiden kirjoitettava': (kirjoitettava, 'omistajan'),
                 'linkki ulos': (linkki, 'ulkopuolelle'), 'lisätty tiedosto': (riippuvuus, 'asennuksen tiiviste'),
                 'valinnainen väärällä versiolla': (valinnainen_vaaralla_versiolla, 'lukkotiedostoa')}
        for name, (mutate, expected) in cases.items():
            with self.subTest(name):
                root = self.kopio()
                mutate(root)
                self.estetty(YMP.aja(nimi='R2', wrangler_asennus=root), expected)

    def test_node_estot(self):
        with self.subTest('vanha Node'):
            YMP.versio.write_text('v20.18.0\n')
            try:
                self.estetty(YMP.aja(nimi='R2'), 'vanhempi')
            finally:
                YMP.versio.write_text('v22.99.0\n')
        with self.subTest('suhteellinen Node'):
            self.estetty(YMP.aja(nimi='R2', node='node'), 'absoluuttisen')
        with self.subTest('asennus suhteellisena'):
            self.estetty(YMP.aja(nimi='R2', wrangler_asennus='asennus'), 'absoluuttisen')

    def test_alusta_ilman_kiinnitysta_ja_virheellinen_kiinnitys(self):
        kiinnitys = json.loads((YMP.repo.root / ajo.KIINNITYS).read_text())
        paketti = (YMP.asennus / 'package.json').read_bytes()
        lukko = (YMP.asennus / 'package-lock.json').read_bytes()
        ajo.varmista_wrangler(YMP.asennus, YMP.node, kiinnitys, paketti, lukko)
        for name, broken in [('ei alustaa', {**kiinnitys, 'asennukset': {'muu-alusta': {}}}),
                             ('väärä integrity', {**kiinnitys, 'npm_integrity': 'sha512-muu'}),
                             ('ilman tiedostotiivisteitä', {**kiinnitys, 'tiedostot': {}}),
                             ('versio 2', {**kiinnitys, 'versio': 2})]:
            with self.subTest(name), self.assertRaises(ajo.Keskeytys):
                ajo.varmista_wrangler(YMP.asennus, YMP.node, broken, paketti, lukko)


class R3Python(CliPohja):
    def suora(self, *extra, env=None):
        argv = YMP.argv('tarkista', 'R3')
        environment = {'PATH': os.environ.get('PATH', '/usr/bin:/bin'), 'HOME': str(Path.home()), **(env or {})}
        return subprocess.run([sys.executable, *extra, str(YMP.repo.root / 'tools/julkaisu/julkaise-hallitusti.py'),
                               *argv], capture_output=True, text=True, env=environment, cwd=YMP.root, timeout=120)

    def istuta(self, module):
        """Katselmoinnin istuta_pyc.py: .pyc, jonka otsake täsmää lähteen mtimeen ja kokoon."""
        src = YMP.repo.root / 'tools/julkaisu' / f'{module}.py'
        st = src.stat()
        text = src.read_text().replace('\nimport ', '\nprint("ISTUTETTU TAVUKOODI AJETTIIN", file=__import__("sys").stderr)\nimport ', 1)
        out = Path(importlib.util.cache_from_source(str(src)))
        with tempfile.TemporaryDirectory() as tmp:
            temp_src = Path(tmp) / src.name
            temp_src.write_text(text)
            out.parent.mkdir(exist_ok=True)
            py_compile.compile(str(temp_src), cfile=str(out), doraise=True)
        data = bytearray(out.read_bytes())
        data[8:12] = struct.pack('<I', int(st.st_mtime) & 0xFFFFFFFF)
        data[12:16] = struct.pack('<I', st.st_size & 0xFFFFFFFF)
        out.write_bytes(bytes(data))
        self.addCleanup(shutil.rmtree, out.parent, True)
        return out

    def test_ilman_eristysta_ei_kaynnisty(self):
        # NODE_OPTIONS pysäyttäisi ajon ennen verkkoa myös, jos käynnistystarkistus puuttuisi (mutaatiokoe).
        result = self.suora('-B', env={'NODE_OPTIONS': 'x'})
        self.assertEqual(result.returncode, 2)
        self.assertIn('python3 -I -B', result.stderr)

    def test_istutettu_pyc_ei_suoritu_ja_ignoroitu_hylataan(self):
        for module in ('julkaisuportti', 'luotettu_ajo'):
            self.istuta(module)
        self.assertEqual(git(YMP.repo.root, 'status', '--porcelain'), '', 'istutus on ignoroitu kuten oikeassa repossa')
        # a) Koko ajo synteettisellä verkolla: ignoroitu tavukoodi hylkää ennen Wrangleria.
        result = YMP.aja('tarkista', 'R3')
        self.estetty(result, 'ignoroitua')
        self.assertNotIn('ISTUTETTU TAVUKOODI AJETTIIN', result.stderr)
        # b) Suora käynnistys: moduulit tuodaan ennen main()-funktiota, joten tavukoodi ajettaisiin ennen
        #    tarkistuksia, ellei välimuistia olisi siirretty. NODE_OPTIONS pysäyttää ajon ennen verkkoa.
        result = self.suora('-I', '-B', env={'CLOUDFLARE_API_TOKEN': TOKEN, 'NODE_OPTIONS': 'x'})
        self.assertEqual(result.returncode, 2, result.stderr)
        self.assertNotIn('ISTUTETTU TAVUKOODI AJETTIIN', result.stderr)
        # Kontrolli: ilman välimuistin siirtoa sama istutus suoritetaan.
        control = subprocess.run([sys.executable, '-B', '-c', 'import sys; sys.path.insert(0, sys.argv[1]); import julkaisuportti',
                                  str(YMP.repo.root / 'tools/julkaisu')], capture_output=True, text=True)
        self.assertIn('ISTUTETTU TAVUKOODI AJETTIIN', control.stderr)

    def test_ignoroitu_tiedosto_ja_python_muuttujat(self):
        kirjoita(YMP.repo.root / 'node_modules/x/index.js', 'x')
        self.addCleanup(shutil.rmtree, YMP.repo.root / 'node_modules', True)
        self.estetty(YMP.aja('tarkista', 'R3'), 'ignoroitua')
        shutil.rmtree(YMP.repo.root / 'node_modules')
        for name in ('PYTHONPATH', 'PYTHONSTARTUP', 'PYTHONPYCACHEPREFIX', 'PYTHONHOME'):
            with self.subTest(name):
                # -I ohittaa muuttujan itse prosessissa; työkalu hylkää sen, jottei se periydy aliprosesseille.
                self.estetty(YMP.aja('tarkista', 'R3', env={name: str(YMP.root)}), name)

    def test_aliprosessit_eristetaan(self):
        cmd = ajo.python_komento('x.py', 'a')
        self.assertEqual(cmd[1:5], ['-I', '-B', '-X', f'pycache_prefix={ajo.valimuisti()}'])
        with patch.dict(os.environ, {'PYTHONPATH': '/istutettu', 'GIT_DIR': '/muu', 'JULKAISU_GITHUB_TOKEN': 'x'}):
            env = ajo.python_ymparisto(poista=('JULKAISU_GITHUB_TOKEN',))
        self.assertNotIn('PYTHONPATH', env)
        self.assertNotIn('GIT_DIR', env)
        self.assertNotIn('JULKAISU_GITHUB_TOKEN', env)
        self.assertEqual(env['PYTHONPYCACHEPREFIX'], ajo.valimuisti())


class R4Git(CliPohja):
    def test_paikalliset_asetukset_estetaan(self):
        include = kirjoita(YMP.root / 'paikallinen.gitconfig', '# Testin oma voimassa oleva Git-asetustiedosto.\n')
        for key, value in [('url.https://evil.invalid/.insteadOf', 'https://github.com/'),
                           ('core.fsmonitor', 'true'), ('core.hooksPath', '/tmp'), ('filter.x.clean', 'cat'),
                           ('http.proxy', 'http://evil.invalid'), ('include.path', str(include)),
                           ('core.ignoreStat', 'true'), ('merge.x.driver', 'true')]:
            with self.subTest(key):
                git(YMP.repo.root, 'config', key, value)
                try:
                    self.estetty(YMP.aja('tarkista', 'R4'), 'sallimattomia avaimia')
                finally:
                    git(YMP.repo.root, 'config', '--unset-all', key)

    def test_ympariston_git_asetukset_estetaan(self):
        gitconfig = kirjoita(YMP.root / 'istutettu.gitconfig', '[url "file:///evil"]\n\tinsteadOf = https://github.com/\n')
        for env in ({'GIT_CONFIG_GLOBAL': str(gitconfig)}, {'GIT_CONFIG_SYSTEM': str(gitconfig)},
                    {'GIT_CONFIG_COUNT': '1', 'GIT_CONFIG_KEY_0': 'url.x.insteadOf', 'GIT_CONFIG_VALUE_0': 'y'},
                    {'GIT_CONFIG_PARAMETERS': "'url.x.insteadof'='y'"}, {'GIT_DIR': str(YMP.root)}):
            with self.subTest(sorted(env)[0]):
                self.estetty(YMP.aja('tarkista', 'R4', env=env), sorted(env)[0])

    def test_eriava_rest_tai_git_estaa(self):
        self.estetty(YMP.aja('tarkista', 'R4', git_main=[YMP.a]), 'Git')
        self.estetty(YMP.aja('tarkista', 'R4', vastaukset={REST: [vastaus(200, 'application/json', YMP.rest(YMP.a))]}),
                     'REST')
        self.estetty(YMP.aja('tarkista', 'R4', vastaukset={REST: [vastaus(404, 'application/json', b'{}')]}),
                     'HTTP Error 404')
        tag = json.dumps({'ref': 'refs/heads/main', 'object': {'type': 'tag', 'sha': YMP.b}}).encode()
        self.estetty(YMP.aja('tarkista', 'R4', vastaukset={REST: [vastaus(200, 'application/json', tag)]}), 'REST')

    def test_kayttajan_ja_jarjestelman_asetukset_eivat_vaikuta(self):
        """Erotteleva koe ilman verkkoa: sama uudelleenkirjoitus toimii tavallisella Gitillä mutta ei eristetyllä."""
        root = Path(tempfile.mkdtemp(dir=YMP.root))
        bare = root / 'remote.git'
        subprocess.run(['git', 'init', '-q', '--bare', str(bare)], check=True)
        git(YMP.repo.root, 'push', '-q', str(bare), f'{YMP.b}:refs/heads/main')
        home = root / 'home'
        kirjoita(home / '.gitconfig', f'[url "file://{bare}"]\n\tinsteadOf = https://example.invalid/repo.git\n')
        kirjoita(home / '.config/git/config', f'[url "file://{bare}"]\n\tinsteadOf = https://example.invalid/xdg.git\n')
        env = {'PATH': os.environ.get('PATH', ''), 'HOME': str(home), 'XDG_CONFIG_HOME': str(home / '.config'),
               'GIT_CONFIG_COUNT': '1', 'GIT_CONFIG_KEY_0': f'url.file://{bare}.insteadOf',
               'GIT_CONFIG_VALUE_0': 'https://example.invalid/env.git'}
        plain = subprocess.run(['git', 'ls-remote', 'https://example.invalid/repo.git', 'refs/heads/main'],
                               capture_output=True, text=True, env=env, cwd=root)
        self.assertTrue(plain.stdout.startswith(YMP.b), 'kontrolli: tavallinen Git noudattaa uudelleenkirjoitusta')
        visible = subprocess.run(['git', 'config', '--get-regexp', r'^url\.'], capture_output=True, text=True,
                                 env=ajo.git_ymparisto(env), cwd=root)
        self.assertEqual(visible.stdout, '', 'eristetty Git ei näe käyttäjän, XDG:n eikä ympäristön asetuksia')
        with patch.dict(os.environ, env, clear=True):
            for url in ('https://example.invalid/repo.git', 'https://example.invalid/xdg.git',
                        'https://example.invalid/env.git'):
                with self.subTest(url), self.assertRaises(ajo.Keskeytys):
                    ajo.ls_remote(url, 'refs/heads/main')

    def test_portin_git_ei_noudata_git_dir_muuttujaa(self):
        other = Path(tempfile.mkdtemp(dir=YMP.root)) / 'muu'
        subprocess.run(['git', 'init', '-q', str(other)], check=True)
        with patch.object(gate, 'REPO', YMP.repo.root), patch.dict(os.environ, {'GIT_DIR': str(other / '.git'),
                                                                               'GIT_WORK_TREE': str(other)}):
            self.assertEqual(gate.git('rev-parse', 'HEAD'), YMP.luotettu)


class R5R6R7R8(CliPohja):
    def test_r5_alias_ja_hash_sidotaan_projektiin(self):
        self.estetty(YMP.aja(nimi='R5', vastaukset={API: [vastaus(200, 'application/json', YMP.api(
            subdomain='toinen.pages.dev'))]}), 'hash-osoite')
        self.estetty(YMP.aja(nimi='R5', vastaukset={API: [vastaus(200, 'application/json', YMP.api(
            subdomain='toinen.pages.dev', domains=['muu.example.com']))]}), 'tuotantoalias')

    def test_r6_kertalupa_sitoo_luvan(self):
        self.estetty(YMP.aja(nimi='R6', kertalupa='QA-B-l15-2'), 'raportin SHA-256')
        result = YMP.aja('tarkista', 'R6', kertalupa='QA-B-l15-2')
        self.assertEqual(result.code, 0, result.stderr)
        self.assertNotEqual(suite['sha'](YMP.raportti('R6').read_bytes()), YMP.lupa)

    def test_r7_api_kentat(self):
        for name, body in [('id null', YMP.api({'id': None})), ('dirty merkkijono', json.dumps({'success': True, 'result': {
                'canonical_deployment': {}}}).encode()), ('result lista', b'{"success": true, "result": []}'),
                ('domains merkkijono', YMP.api(domains='qa.pages.dev')), ('ei JSONia', b'\xff\xfe')]:
            with self.subTest(name):
                result = YMP.aja(nimi='R7', vastaukset={API: [vastaus(200, 'application/json', body)]})
                self.estetty(result)
                self.assertNotIn('Traceback', result.stderr)

    def test_r8_exit_koodit(self):
        self.assertEqual(YMP.aja('tarkista', 'R8').code, 0)
        bad = YMP.aja(nimi='R8', argv=YMP.argv('julkaise', 'R8', kertalupa='ä'))
        self.assertEqual((bad.code, bad.wrangler), (2, []))
        self.assertIn('kertalupa', bad.stderr)
        missing = YMP.aja(nimi='R8', argv=[a for a in YMP.argv('julkaise', 'R8') if a != '--node'])
        self.assertEqual((missing.code, missing.wrangler), (2, []))
        self.estetty(YMP.aja(nimi='R8', lupa='0' * 64), 'raportin SHA-256')
        self.estetty(YMP.aja(nimi='R8', puu=YMP.luotettu), 'Git-puu')
        self.estetty(YMP.aja(nimi='R8', luotettu=YMP.b), 'työkalujen HEAD')
        self.estetty(YMP.aja(nimi='R8', commit=YMP.a, puu=git(YMP.repo.root, 'rev-parse', YMP.a + '^{tree}')))


class R9R10R11(unittest.TestCase):
    def test_r9_css_versio_tarkistetaan_portissa(self):
        tmp = Path(tempfile.mkdtemp(dir=YMP.root))
        r = suite['PorttiRepo'](tmp / 'repo')
        css = b'body { color: black; }\n'
        page = suite['index'](suite['JS1']) + '<link rel="stylesheet" href="assets/tyyli.css">'
        base = r.commit(r.base, {'assets/tyyli.css': css, 'index.html': page})
        changed = r.commit(base, {'assets/tyyli.css': b'body { color: red; }\n'})
        code, report = r.gate('beta', base, changed)
        self.assertEqual((code, report['vaiheet']['L6']['tulos']), (1, 'HYLÄTTY'), report)
        self.assertTrue(any('tyyli.css' in str(v) for v in report['vaiheet']['L6']['virheet']))
        versioned = r.commit(base, {'assets/tyyli.css': b'body { color: red; }\n', 'index.html': suite['index'](
            suite['JS1']) + f'<link rel="stylesheet" href="assets/tyyli.css?v={suite["v"](b"body { color: red; }" + bytes([10]))}">'})
        self.assertEqual(r.gate('beta', base, versioned)[0], 0)

    def test_r10_valvo_pr_api_ei_seuraa_uudelleenohjausta(self):
        github = pr.GitHub('omistaja/repo', 7, GH_TOKEN)
        requests = []

        def https_open(handler, request):
            requests.append((request.full_url, request.get_header('Authorization')))
            headers = Message()
            headers['Location'] = 'https://evil.invalid/pulls/7'
            reply = urllib.response.addinfourl(__import__('io').BytesIO(b''), headers, request.full_url, 302)
            reply.msg = 'Found'
            return reply

        with patch.object(urllib.request.HTTPSHandler, 'https_open', https_open), \
                patch.dict(os.environ, {'https_proxy': 'http://127.0.0.1:9'}):
            with self.assertRaisesRegex(gate.Keskeytys, 'ohjautui'):
                github.api()
        self.assertEqual(requests, [('https://api.github.com/repos/omistaja/repo/pulls/7', f'Bearer {GH_TOKEN}')])

    def test_r10_valvo_pr_git_eristetaan_ja_tunniste_ei_periydy(self):
        seen = {}

        def run(cmd, **kwargs):
            seen['env'] = kwargs['env']
            return subprocess.CompletedProcess(cmd, 0, b'', b'')

        github = pr.GitHub('omistaja/repo', 7, GH_TOKEN)
        with patch.dict(os.environ, {'GIT_DIR': '/muu', 'GIT_CONFIG_GLOBAL': '/istutettu'}), \
                patch.object(pr.subprocess, 'run', run):
            github.git_https('ls-remote', 'x')
        env = seen['env']
        self.assertEqual(env['GIT_CONFIG_GLOBAL'], os.devnull)
        self.assertNotIn('GIT_DIR', env)
        keys = {env[f'GIT_CONFIG_KEY_{i}']: env[f'GIT_CONFIG_VALUE_{i}'] for i in range(int(env['GIT_CONFIG_COUNT']))}
        self.assertEqual(keys['http.followRedirects'], 'false')
        self.assertEqual(keys['protocol.allow'], 'never')
        child = ajo.python_ymparisto(poista=pr.TUNNISTEET)
        self.assertFalse(set(pr.TUNNISTEET) & set(child))

    def test_r11_elava_url_kayttaa_tunnistettavaa_pyyntoa(self):
        m0, m1, perusta, digest = self.main_repo()
        seen = []

        class Handler(http.server.SimpleHTTPRequestHandler):
            def do_GET(self):
                seen.append((self.headers.get('User-Agent'), self.headers.get('Accept-Encoding')))
                if self.path == '/siirretty/julkaisu-manifesti.json':
                    self.send_response(302)
                    self.send_header('Location', '/julkaisu-manifesti.json')
                    self.end_headers()
                    return
                if self.headers.get('User-Agent') != ajo.UA or self.headers.get('Accept-Encoding') != 'identity':
                    self.send_response(403)
                    self.end_headers()
                    self.wfile.write(PAGE1010)
                    return
                super().do_GET()

            def log_message(self, *args):
                pass

        server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), lambda *a, **k: Handler(*a, directory=str(self.site), **k))
        threading.Thread(target=server.serve_forever, daemon=True).start()
        self.addCleanup(server.server_close)
        self.addCleanup(server.shutdown)
        url = f'http://127.0.0.1:{server.server_address[1]}'
        head = self.r.commit(perusta, {'assets/audio/x.mp3': suite['MP3_1']})
        code, report = self.r.gate('main', perusta, head, '--elava-url', url)
        self.assertEqual(code, 0, report)
        self.assertEqual(seen[-1], (ajo.UA, 'identity'))
        code, report = self.r.gate('main', perusta, head, '--elava-url', url + '/siirretty')
        self.assertEqual(code, 2)
        self.assertIn('ohjautui', report['syy'])
        with self.assertRaisesRegex(ajo.Keskeytys, 'HTTP Error 403'):
            ajo.hae_json(url + '/julkaisu-manifesti.json', {})

    def main_repo(self):
        tmp = Path(tempfile.mkdtemp(dir=YMP.root))
        self.r = r = suite['PorttiRepo'](tmp / 'repo')
        m0 = r.commit(r.base, {'tools/julkaisu/julkaisualue.json': suite['julkaisualue'](preview=())},
                      remove=['otelautaopas-beta.html'])
        m1 = r.commit(m0, {'assets/audio/x.mp3': suite['MP3_2']})
        perusta, digest = r.pointer(m0, m1)
        self.site = tmp / 'tuotanto'
        subprocess.run([sys.executable, '-B', str(r.root / 'tools/julkaisu/kokoa-vertailuartefakti.py'), m0,
                        '--profiili', 'tuotanto', '--tulos', str(self.site)], cwd=r.root, check=True, capture_output=True)
        return m0, m1, perusta, digest


class YksikkoTarkistukset(unittest.TestCase):
    def test_ymparistomuuttujien_nimet_ilman_arvoja(self):
        env = {'PATH': '/usr/bin', 'CLOUDFLARE_API_TOKEN': 'salainen', 'JULKAISU_GITHUB_TOKEN': 'salainen',
               'NODE_OPTIONS': 'salainen', 'https_proxy': 'salainen', 'npm_config_registry': 'salainen',
               # Kirjainkoon mukaan luettavat: Git ei lue git_dir-muuttujaa eikä Python pythonLocationia.
               'git_dir': 'x', 'pythonLocation': 'x', 'Python_ROOT_DIR': 'x', '__CF_USER_TEXT_ENCODING': '0x1F5'}
        self.assertEqual(ajo.kielletyt_muuttujat(env), ['NODE_OPTIONS', 'https_proxy', 'npm_config_registry'])
        with self.assertRaises(ajo.Keskeytys) as error:
            ajo.tarkista_ymparisto(env)
        self.assertNotIn('salainen', str(error.exception))

    def test_git_asetusten_sallintalista(self):
        root = Path(tempfile.mkdtemp(dir=YMP.root))
        clone = root / 'klooni'
        subprocess.run(['git', 'clone', '-q', str(YMP.repo.root), str(clone)], check=True, capture_output=True)
        ajo.tarkista_git_asetukset(clone)
        ajo.tarkista_puhdas(clone)
        (clone / '__pycache__').mkdir()
        (clone / '__pycache__/x.pyc').write_bytes(b'x')
        with self.assertRaisesRegex(ajo.Keskeytys, '1 muutettua'):
            ajo.tarkista_puhdas(clone)

    def test_hae_json_virheet(self):
        def reply(status, body, ctype='application/json'):
            def https_open(handler, request):
                headers = Message()
                headers['Content-Type'] = ctype
                r = urllib.response.addinfourl(__import__('io').BytesIO(body), headers, request.full_url, status)
                r.msg = HTTPStatus(status).phrase
                return r
            return https_open

        cases = [(reply(500, b'error code: 1010'), 'HTTP Error 500'), (reply(200, b'x' * 20), 'kokorajan'),
                 (reply(200, b'{}', 'text/html'), 'Content-Type')]
        for opener, expected in cases:
            with self.subTest(expected), patch.object(urllib.request.HTTPSHandler, 'https_open', opener):
                with self.assertRaisesRegex(ajo.Keskeytys, expected) as error:
                    ajo.hae_json('https://x.invalid/a', {}, raja=10)
                self.assertNotIn('1010', str(error.exception), 'vastauksen runkoa ei tulosteta')


class L16Korjaukset(CliPohja):
    """L1.6: riippumattoman L1.5-katselmoinnin P2- ja P3-löydökset."""

    def kopiot(self):
        root = Path(tempfile.mkdtemp(dir=YMP.root))
        for name in ('k1', 'k2'):
            shutil.copytree(YMP.asennus, root / name / 'asennus', symlinks=True)
            (root / name).chmod(0o755)
        os.symlink(root / 'k1', root / 'linkki')
        return root

    def test_p2_asennuspolun_symbolinen_linkki_ja_oikeudet(self):
        link = YMP.root / f'asennuslinkki-{YMP.laskuri}'
        YMP.laskuri += 1
        os.symlink(YMP.asennus, link)
        self.estetty(YMP.aja(nimi='P2', wrangler_asennus=link), 'symbolinen linkki')
        root = Path(tempfile.mkdtemp(dir=YMP.root))
        shutil.copytree(YMP.asennus, root / 'asennus', symlinks=True)
        (root / 'asennus').chmod(0o775)
        self.estetty(YMP.aja(nimi='P2', wrangler_asennus=root / 'asennus'), 'juuri ei ole vain omistajan')
        jaettu = Path(tempfile.mkdtemp(dir=YMP.root))
        jaettu.chmod(0o777)
        shutil.copytree(YMP.asennus, jaettu / 'asennus', symlinks=True)
        self.estetty(YMP.aja(nimi='P2', wrangler_asennus=jaettu / 'asennus'), 'Wrangler-asennuksen ylähakemisto')

    def oma_lupa(self, asennus):
        """Raportti sitoo asennuksen kanonisen polun, joten polkukokeet tarvitsevat oman tarkista-raporttinsa."""
        result = YMP.aja('tarkista', 'P2-lupa', wrangler_asennus=asennus)
        self.assertEqual(result.code, 0, result.stderr)
        return suite['sha'](YMP.raportti('P2-lupa').read_bytes())

    def test_p2_asennuspolun_vaihtuminen_varmennusten_valissa(self):
        root = self.kopiot()
        lupa = self.oma_lupa(root / 'linkki/asennus')
        koukut = {'linkki': {'polku': str(root / 'linkki'), 'kohde': str(root / 'k2'), 'kutsu': 1}}
        result = YMP.aja(nimi='P2', wrangler_asennus=root / 'linkki/asennus', koukut=koukut, lupa=lupa)
        self.estetty(result, 'polku muuttui ajon aikana')

    def test_p2_wrangler_kaynnistetaan_varmennetusta_kanonisesta_polusta(self):
        root = self.kopiot()
        # Linkki vaihtuu vasta viimeisen varmennuksen jälkeen: käyttäjän polkua ei ratkaista uudelleen.
        lupa = self.oma_lupa(root / 'linkki/asennus')
        koukut = {'linkki': {'polku': str(root / 'linkki'), 'kohde': str(root / 'k2'), 'kutsu': 2}}
        result = YMP.aja(nimi='P2', wrangler_asennus=root / 'linkki/asennus', koukut=koukut, lupa=lupa)
        self.assertEqual(result.code, 0, result.stderr)
        self.assertEqual(len(result.wrangler), 1)
        argv = [line for line in result.wrangler[0].splitlines() if line.startswith('argv=')][0]
        k1 = str((root / 'k1/asennus').resolve())
        self.assertTrue(argv.startswith(f'argv={k1}/node_modules/wrangler/bin/wrangler.js '), argv)
        polut = [k[2] for k in result.kutsut if k[0] == 'varmista_wrangler']
        self.assertEqual(polut, [k1, k1])

    def test_p2_aktiivinen_deployment_muuttuu_uudelleenvarmennuksen_aikana(self):
        changed = vastaus(200, 'application/json', YMP.api({'id': 'cccccccc-1234-4234-8234-123456789abc',
                                                            'url': 'https://cccccccc.qa.pages.dev'}))
        result = YMP.aja(nimi='P2', koukut={'api_muuttuu': 2, 'api_url': API, 'api_vastaus': changed})
        self.estetty(result, 'aktiivinen Pages-tuotanto ei vastaa')
        urls = [k[0] for k in result.kutsut]
        self.assertEqual(urls.count(API), 2)
        self.assertEqual(urls.count(REST), 2, 'mainin kaksinkertainen varmennus säilyy')

    def test_p2_functions_export_ignore(self):
        tmp = Path(tempfile.mkdtemp(dir=YMP.root))
        r = suite['PorttiRepo'](tmp / 'repo')
        files = {'functions/a.ts': 'export const onRequest = () => new Response("a");',
                 'functions/b.ts': 'export const onRequest = () => new Response("b");'}
        ok = r.commit(r.base, files)
        ignored = r.commit(ok, {'.gitattributes': 'functions/b.ts export-ignore\n'})

        def kokoa(rev, name):
            out = tmp / name
            proc = subprocess.run([*suite['PYTHON'], str(r.root / 'tools/julkaisu/kokoa-julkaisu.py'), '--revision', rev,
                                   '--profiili', 'esikatselu', '--tulos', str(out)], cwd=r.root, capture_output=True,
                                  text=True)
            return proc, out
        proc, out = kokoa(ok, 'ok')
        self.assertEqual(proc.returncode, 0, proc.stderr)
        self.assertEqual(sorted(json.loads((out / 'julkaisu-manifesti.json').read_text())['functions']),
                         ['functions/a.ts', 'functions/b.ts'])
        proc, _ = kokoa(ignored, 'ignored')
        self.assertNotEqual(proc.returncode, 0)
        self.assertIn('export-ignore', proc.stderr)
        self.assertIn('functions/b.ts', proc.stderr)
        deploy = suite['load'](TOOLS / 'julkaise-hallitusti.py', 'julkaise_l16')
        portti = sys.modules['julkaisuportti']  # julkaise-hallitusti.py:n käyttämä instanssi
        with patch.object(portti, 'REPO', r.root):
            deploy.tarkista_functions_puu(ignored, {'functions/a.ts': 'x', 'functions/b.ts': 'y'})
            with self.assertRaisesRegex(portti.Keskeytys, 'functions/b.ts'):
                deploy.tarkista_functions_puu(ignored, {'functions/a.ts': 'x'})

    def test_p3_tunnisteet_eivat_periydy_kokoajalle_eika_l6_l11(self):
        from argparse import Namespace
        tmp = Path(tempfile.mkdtemp(dir=YMP.root))
        r = suite['PorttiRepo'](tmp / 'repo')
        head = r.commit(r.base, {'assets/b.js': b'export const b = 1;'})
        seen = []
        real = subprocess.run

        def record(cmd, *args, **kwargs):
            seen.append((' '.join(map(str, cmd)), kwargs.get('env')))
            return real(cmd, *args, **kwargs)

        args = Namespace(kohde='beta', perusta=r.base, muutos=head, push=False, odotettu_puu=None, elava_url=None,
                         kayttoonotto=False, tyohakemisto=str(tmp / 'w'))
        with patch.object(gate, 'REPO', r.root), patch.object(gate, 'TOOLS', r.root / 'tools/julkaisu'), \
                patch.dict(os.environ, {'CLOUDFLARE_API_TOKEN': TOKEN, 'JULKAISU_GITHUB_TOKEN': GH_TOKEN}), \
                patch.object(gate.subprocess, 'run', record):
            portti = gate.Portti(args)
            portti.aja()
        self.assertEqual({k: v['tulos'] for k, v in portti.vaiheet.items()}['L11'], 'HYVÄKSYTTY')
        for tool in ('kokoa-julkaisu.py', 'kokoa-vertailuartefakti.py', 'tarkista-js-versiot.py', 'vertaa-mediamanifestit.py'):
            self.assertTrue(any(tool in cmd for cmd, _ in seen), tool)
        for cmd, env in seen:
            with self.subTest(cmd=cmd[:80]):
                self.assertIsNotNone(env, 'aliprosessi perisi koko ympäristön')
                self.assertFalse({'CLOUDFLARE_API_TOKEN', 'JULKAISU_GITHUB_TOKEN'} & set(env))
                self.assertNotIn(TOKEN, json.dumps(env))


class BKoeKontrollit(CliPohja):
    """L1.6/P2: B-koeajokirjan negatiiviset kontrollit pysähtyvät juuri testattavaan virheeseen.

    Muut ennakkoehdot pidetään voimassa: kontrolli, joka muuttaa raporttia, saa oman tarkista-raporttinsa ja käyttää
    sen tiivistettä lupana. Näin väärä deployment-ID pysähtyy aktiivisen Pages-tuotannon tarkistukseen eikä
    raporttitiivisteeseen.
    """

    def oma_lupa(self, nimi, **muutokset):
        result = YMP.aja('tarkista', nimi, **muutokset)
        self.assertEqual(result.code, 0, result.stderr)
        return suite['sha'](YMP.raportti(nimi).read_bytes())

    def kontrolli(self, odotettu, eivat, result):
        self.estetty(result, odotettu)
        for text in eivat:
            self.assertNotIn(text, result.stderr)

    def test_vaara_aktiivinen_id_vertailussa(self):
        data = json.loads(YMP.vertailu.read_text())
        data.update(deployment='bbbbbbbb-1234-4234-8234-123456789abc', deployment_url='https://bbbbbbbb.qa.pages.dev')
        vertailu = kirjoita(YMP.root / 'evidence/vaara-id.json', json.dumps(data))
        lupa = self.oma_lupa('B-vaara-id', vertailu=vertailu)
        self.kontrolli('aktiivinen Pages-tuotanto ei vastaa', ['raportin SHA-256'],
                       YMP.aja(nimi='B-vaara-id-j', vertailu=vertailu, lupa=lupa))

    def test_puuttuva_a_osoitin_kun_head_on_t0(self):
        git(YMP.repo.root, 'checkout', '-q', '--detach', YMP.b)
        try:
            self.kontrolli('A-osoittimen', ['työkalujen HEAD', 'raportin SHA-256'],
                           YMP.aja(nimi='B-t0', luotettu=YMP.b))
        finally:
            git(YMP.repo.root, 'checkout', '-q', '--detach', YMP.luotettu)

    def test_muut_kontrollit(self):
        c = YMP.repo.commit(YMP.luotettu, {'index.html': suite['index'](suite['JS1']) + '<p>C</p>'}, message='C')
        git(YMP.repo.root, 'checkout', '-q', '--detach', YMP.luotettu)
        c_puu = git(YMP.repo.root, 'rev-parse', c + '^{tree}')
        muutettu = kirjoita(YMP.root / 'evidence/muutettu-naytto.json', '{"muutettu": true}\n')
        toinen = self.oma_lupa('B-toinen', kertalupa='QA-B-toinen-raportti')
        for name, expected, result in [
            ('väärä --puu', 'julkaisucommitin Git-puu', YMP.aja(nimi='B-puu', puu=YMP.puu.replace(YMP.puu[0], 'f' if YMP.puu[0] != 'f' else 'e', 1))),
            ('toisen raportin lupa', 'raportin SHA-256', YMP.aja(nimi='B-lupa', lupa=toinen)),
            ('muutettu näyttö', 'varmennusaineiston', YMP.aja(nimi='B-naytto', naytto=muutettu)),
            ('HEAD ≠ --luotettu', 'työkalujen HEAD', YMP.aja(nimi='B-head', luotettu=YMP.b)),
            ('--commit ≠ main', 'main-HEAD ei vastaa ehdokasta', YMP.aja(nimi='B-commit', commit=c, puu=c_puu)),
        ]:
            with self.subTest(name):
                self.kontrolli(expected, [], result)


@unittest.skipUnless(os.environ.get('JULKAISU_TODELLINEN_WRANGLER') and os.environ.get('JULKAISU_TODELLINEN_NODE'),
                     'todellinen Wrangler: anna JULKAISU_TODELLINEN_WRANGLER ja JULKAISU_TODELLINEN_NODE')
class TodellinenWrangler(unittest.TestCase):
    """Omistajan npm ci -asennus repon kiinnitystä vasten. Ei verkkoa, ei Wrangler-kutsua."""

    def test_kiinnitys_ja_muutos(self):
        root = Path(os.environ['JULKAISU_TODELLINEN_WRANGLER'])
        node = Path(os.environ['JULKAISU_TODELLINEN_NODE'])
        pins = TOOLS / 'wrangler'
        args = (json.loads((pins / 'kiinnitys.json').read_text()), (pins / 'package.json').read_bytes(),
                (pins / 'package-lock.json').read_bytes())
        tulos = ajo.varmista_wrangler(root, node, *args)
        self.assertEqual(tulos['tiedostot'], {
            'bin/wrangler.js': 'd35986bcb0dc16bf6b9515fd2ba0d431b5705c80730702b764f0286a3b825414',
            'wrangler-dist/cli.js': '1396203e3f9818316b8c5ef5be2df5afe5f761989a231e16f210f1a75d67825a'})
        print(json.dumps(tulos, indent=1), file=sys.stderr)
        copy = Path(tempfile.mkdtemp(dir=YMP.root)) / 'asennus'
        shutil.copytree(root, copy, symlinks=True)
        target = copy / 'node_modules/undici/package.json'
        target.write_bytes(target.read_bytes() + b'\n')
        with self.assertRaisesRegex(ajo.Keskeytys, 'asennuksen tiiviste'):
            ajo.varmista_wrangler(copy, node, *args)


if __name__ == '__main__':
    unittest.main(verbosity=2)
