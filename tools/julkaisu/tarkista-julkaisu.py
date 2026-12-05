#!/usr/bin/env python3
"""Tarkistaa julkaistun sivuston eheyden manifestia ja Gitin sisältöä vasten (#225 L1).

    python3 tools/julkaisu/tarkista-julkaisu.py https://<julkaisu>.musiikin-kartta.pages.dev \\
        --revision <commit> --profiili tuotanto

Vertailumanifesti kootaan paikallisesti samasta commitista. Tarkistin
  * vaatii, että julkaistu julkaisu-manifesti.json on täsmälleen sama kuin odotettu (myös Functions-osio),
  * hakee jokaisen manifestin tiedoston ja vertaa SHA-256:n (Cloudflare Web Analyticsin tarkka
    HTML-lisäys poistetaan ensin, muut erot hylätään),
  * testaa Pages Functionin käyttäytymisen: Range-vastausten tavut verrataan Gitin alkuperäiseen
    tiedostoon, lisäksi 416, HEAD, If-Range, monialuepyyntö, latausotsake ja puuttuvan äänen 404,
  * varmistaa, etteivät julkaisuun kuulumattomat repon tiedostot ole saatavilla.

Tulos: exit 0 = HYVÄKSYTTY, 1 = HYLÄTTY (poikkeama), 2 = KESKEYTYI (tarkistusta ei voitu tehdä
luotettavasti, esim. verkkovirhe, aikakatkaisu, vieras uudelleenohjaus tai puuttuva vertailuaineisto).
Molemmat nollasta poikkeavat tulokset ovat hylkäyksiä. Pyynnöt tehdään rajatulla rinnakkaisuudella.
"""

import argparse
import concurrent.futures
import hashlib
import http.client
import json
import re
import socket
import subprocess
import sys
import tempfile
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
# Cloudflare Pages Web Analytics lisää täsmälleen tämän lohkon ennen </body>-tagia (havaittu 5.12.2026).
ANALYTICS = re.compile(
    rb'<!-- Cloudflare Pages Analytics --><script defer src=\'https://static\.cloudflareinsights\.com/beacon\.min\.js\' '
    rb'data-cf-beacon=\'\{"token": "[0-9a-f]{32}"\}\'></script><!-- Cloudflare Pages Analytics -->(?=</body>)')
USER_AGENT = 'musiikin-kartta-julkaisutarkistus/2'
SENTINELS = ['AGENTS.md', 'CLAUDE.md', 'README.md', 'package.json', 'package-lock.json', '.gitignore',
             'tests/site.test.ts', 'tools/julkaisu/kokoa-julkaisu.py', 'tools/julkaisu/julkaisualue.json',
             'functions/assets/audio/[[path]].ts', 'assets/harjoittelija/app.js.map', 'assets/riffikaiku/app.js.map',
             'harjoittelija/main.tsx', 'docs/julkaisu/julkaisuprosessi.md',
             'tests/e2e/fixtures/otelautaopas-beta.fixture', '.github/workflows/beta-regressio.yml']


class Keskeytys(Exception):
    """Tarkistusta ei voitu tehdä luotettavasti."""


class SameOriginRedirect(urllib.request.HTTPRedirectHandler):
    """Pagesin .html-ohjaukset sallitaan vain saman originin sisällä."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        old, new = urllib.parse.urlsplit(req.full_url), urllib.parse.urlsplit(urllib.parse.urljoin(req.full_url, newurl))
        if (old.scheme, old.netloc) != (new.scheme, new.netloc):
            raise Keskeytys(f'uudelleenohjaus toiseen originiin: {req.full_url} -> {newurl}')
        return super().redirect_request(req, fp, code, msg, headers, newurl)


OPENER = urllib.request.build_opener(SameOriginRedirect)


class Client:
    def __init__(self, base, timeout, attempts):
        self.base = base.rstrip('/') + '/'
        self.timeout = timeout
        self.attempts = attempts

    def get(self, path, headers=None, method='GET'):
        url = urllib.parse.urljoin(self.base, urllib.parse.quote(path, safe='/'))
        last = None
        for _ in range(self.attempts):
            request = urllib.request.Request(url, method=method, headers={
                'User-Agent': USER_AGENT, 'Cache-Control': 'no-cache', 'Accept-Encoding': 'identity', **(headers or {})})
            try:
                with OPENER.open(request, timeout=self.timeout) as response:
                    return response.status, {k.lower(): v for k, v in response.headers.items()}, response.read()
            except urllib.error.HTTPError as error:
                try:
                    body = error.read()
                except (OSError, http.client.HTTPException):
                    body = b''
                return error.code, {k.lower(): v for k, v in error.headers.items()}, body
            except Keskeytys:
                raise
            except (urllib.error.URLError, OSError, http.client.HTTPException, socket.timeout, ValueError) as error:
                last = error  # verkkovirhe: yritetään uudelleen rajatusti
        raise Keskeytys(f'{path}: verkkovirhe {type(last).__name__}: {last}')


def strip_analytics(body):
    stripped, count = ANALYTICS.subn(b'', body)
    if count > 1:
        raise ValueError('useampi Analytics-lisäys')
    return stripped


def expected_manifest(args):
    if args.manifesti:
        try:
            return json.loads(Path(args.manifesti).read_text(encoding='utf-8'))
        except (OSError, json.JSONDecodeError) as error:
            raise Keskeytys(f'vertailumanifesti ei luettavissa: {error}')
    if not (args.revision and args.profiili):
        raise Keskeytys('anna --manifesti tai --revision ja --profiili')
    with tempfile.TemporaryDirectory() as tmp:
        manifest = Path(tmp) / 'manifesti.json'
        result = subprocess.run([sys.executable, str(REPO / 'tools/julkaisu/kokoa-julkaisu.py'), '--revision',
                                 args.revision, '--profiili', args.profiili, '--tulos', str(Path(tmp) / 'julkaisu'),
                                 '--manifesti', str(manifest)], capture_output=True, text=True)
        if result.returncode != 0:
            raise Keskeytys('vertailumanifestin kokoaminen epäonnistui: ' + result.stderr.strip()[-500:])
        return json.loads(manifest.read_text(encoding='utf-8'))


def git_blob(commit, path):
    out = subprocess.run(['git', 'cat-file', 'blob', f'{commit}:{path}'], cwd=REPO, capture_output=True)
    return out.stdout if out.returncode == 0 else None


def check_audio(client, expected, commit, failures):
    """Pages Function: tavualueet ja otsakkeet verrataan Gitin alkuperäiseen tiedostoon."""
    mp3s = sorted(p for p in expected['tiedostot'] if p.startswith('assets/audio/') and p.endswith('.mp3'))
    if not mp3s:
        if expected.get('functions'):
            raise Keskeytys('manifestissa on Functions, mutta ei MP3-tiedostoa Range-kokeeseen')
        return
    download = [p for p in mp3s if p.endswith('-kokonainen.mp3')]
    targets = [mp3s[0]] + download[:1]
    for path in targets:
        original = git_blob(commit, path)
        if original is None or hashlib.sha256(original).hexdigest() != expected['tiedostot'][path]['sha256']:
            raise Keskeytys(f'{path}: alkuperäistä tiedostoa ei saatu Gitistä commitista {commit}')
        size = len(original)
        mid = size // 2
        ranges = [(f'bytes=100-199', 100, 199), (f'bytes={mid}-{mid + 999}', mid, mid + 999),
                  ('bytes=-100', size - 100, size - 1), (f'bytes={size - 50}-', size - 50, size - 1)]
        for header, start, end in ranges:
            status, headers, body = client.get(path, {'Range': header})
            if status != 206:
                failures.append(f'{path}: {header} antoi tilan {status}, odotettiin 206')
            elif headers.get('content-range') != f'bytes {start}-{end}/{size}':
                failures.append(f'{path}: {header} Content-Range {headers.get("content-range")}')
            elif body != original[start:end + 1]:
                failures.append(f'{path}: {header} palautti eri tavut kuin Gitin tiedosto')
        status, headers, body = client.get(path, {'Range': f'bytes={size + 10}-'})
        if status != 416 or headers.get('content-range') != f'bytes */{size}':
            failures.append(f'{path}: alueen ulkopuolinen pyyntö antoi {status} {headers.get("content-range")}')
        status, headers, body = client.get(path, {'Range': 'bytes=0-1,5-6'})
        if status != 200 or body != original:
            failures.append(f'{path}: monialuepyyntö antoi {status}, odotettiin koko tiedosto 200')
        status, headers, body = client.get(path, {'Range': 'bytes=0-99', 'If-Range': '"vanhentunut"'})
        if status != 200 or body != original:
            failures.append(f'{path}: vanhentunut If-Range antoi {status}, odotettiin koko tiedosto 200')
        status, headers, body = client.get(path, method='HEAD')
        if status != 200 or headers.get('accept-ranges') != 'bytes' or body:
            failures.append(f'{path}: HEAD antoi {status}, Accept-Ranges {headers.get("accept-ranges")}')
        disposition = headers.get('content-disposition')
        name = path.rsplit('/', 1)[1]
        if path.endswith('-kokonainen.mp3') and disposition != f'attachment; filename="{name}"':
            failures.append(f'{path}: latausotsake {disposition!r}')
        if not path.endswith('-kokonainen.mp3') and disposition:
            failures.append(f'{path}: soittimen raidalla ei saa olla latausotsaketta ({disposition!r})')
    status, headers, body = client.get('assets/audio/ei-ole-olemassa-julkaisutarkistus.mp3')
    if status != 404 or not headers.get('content-type', '').startswith('text/plain'):
        failures.append(f'puuttuva äänitiedosto antoi {status} {headers.get("content-type")}, odotettiin 404 text/plain')


def run(args):
    base = args.url
    parts = urllib.parse.urlsplit(base)
    if parts.scheme not in ('https', 'http') or not parts.netloc:
        raise Keskeytys(f'virheellinen osoite {base}')
    if parts.scheme == 'http' and parts.hostname not in ('127.0.0.1', 'localhost') and not args.salli_http:
        raise Keskeytys('http-osoite sallitaan vain paikallisesti (--salli-http)')
    client = Client(base, args.aikaraja, args.yritykset)
    expected = expected_manifest(args)
    for key in ('versio', 'profiili', 'commit', 'tiedostot', 'functions'):
        if key not in expected:
            raise Keskeytys(f'vertailumanifestista puuttuu {key}')
    commit = expected['commit']
    if args.revision:
        resolved = subprocess.run(['git', 'rev-parse', '--verify', args.revision + '^{commit}'], cwd=REPO,
                                  capture_output=True, text=True).stdout.strip()
        if resolved != commit:
            raise Keskeytys(f'vertailumanifestin commit {commit} ei vastaa revisiota {args.revision}')
    failures, notes = [], []

    status, _headers, body = client.get('julkaisu-manifesti.json')
    try:
        published = json.loads(body.decode('utf-8')) if status == 200 else None
    except (UnicodeDecodeError, json.JSONDecodeError):
        published = None
    if published is None:
        failures.append(f'julkaisu-manifesti.json: tila {status}, ei luettavaa manifestia')
    elif published != expected:
        diff = [k for k in sorted(set(published) | set(expected)) if published.get(k) != expected.get(k)]
        failures.append(f'julkaisu-manifesti.json eroaa odotetusta: {diff}')

    def fetch(item):
        path, meta = item
        status, headers, body = client.get(path)
        if status != 200:
            return f'{path}: tila {status}'
        if path.endswith('.html'):
            try:
                body = strip_analytics(body)
            except ValueError as error:
                return f'{path}: {error}'
        digest = hashlib.sha256(body).hexdigest()
        return None if digest == meta['sha256'] else f'{path}: sha256 {digest[:12]} ≠ {meta["sha256"][:12]}'

    items = sorted(expected['tiedostot'].items())
    checked = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, min(args.rinnakkaisuus, 8))) as pool:
        for result in pool.map(fetch, items):  # poikkeus (Keskeytys) katkaisee koko tarkistuksen
            checked += 1
            if result:
                failures.append(result)
    if checked != len(items) or checked != expected.get('tiedostoja'):
        raise Keskeytys(f'tarkistettiin {checked}/{len(items)} tiedostoa')

    check_audio(client, expected, commit, failures)

    for path in SENTINELS:
        if path in expected['tiedostot']:
            continue
        source = git_blob(commit, path)
        if source is None:
            continue
        status, _h, body = client.get(path)
        try:
            body = strip_analytics(body)
        except ValueError:
            pass
        if status == 200 and body == source:
            failures.append(f'{path}: julkaisuun kuulumaton repon tiedosto on saatavilla')
        else:
            notes.append(f'{path}: {status}, ei lähdetiedoston sisältöä')
    if expected.get('profiili') == 'tuotanto':
        status, _h, body = client.get('otelautaopas-beta.html')
        if b'Otelautaopas BETA' in body:
            failures.append('otelautaopas-beta.html: BETA-opas näkyy tuotantojulkaisussa')
    return expected, failures, notes


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('url')
    parser.add_argument('--manifesti')
    parser.add_argument('--revision')
    parser.add_argument('--profiili', choices=('tuotanto', 'esikatselu'))
    parser.add_argument('--rinnakkaisuus', type=int, default=4)
    parser.add_argument('--aikaraja', type=float, default=30.0, help='sekuntia pyyntöä kohden')
    parser.add_argument('--yritykset', type=int, default=2, help='yritykset verkkovirheen sattuessa (ei sisältövirheille)')
    parser.add_argument('--salli-http', action='store_true')
    parser.add_argument('--tulos-json', help='kirjoita tulos myös tiedostoon')
    args = parser.parse_args(argv)
    report = {'url': args.url}
    try:
        expected, failures, notes = run(args)
        report.update(commit=expected['commit'], profiili=expected['profiili'], tiedostoja=expected['tiedostoja'],
                      functions=sorted(expected['functions']), virheet=failures, huomiot=notes,
                      tulos='HYLÄTTY' if failures else 'HYVÄKSYTTY')
        code = 1 if failures else 0
    except Keskeytys as error:
        report.update(tulos='KESKEYTYI', syy=str(error))
        code = 2
    except Exception as error:  # odottamaton virhe ei saa näyttää hyväksynnältä
        report.update(tulos='KESKEYTYI', syy=f'odottamaton {type(error).__name__}: {error}')
        code = 2
    text = json.dumps(report, ensure_ascii=False, indent=1)
    print(text)
    if args.tulos_json:
        Path(args.tulos_json).write_text(text + '\n', encoding='utf-8')
    return code


if __name__ == '__main__':
    raise SystemExit(main())
