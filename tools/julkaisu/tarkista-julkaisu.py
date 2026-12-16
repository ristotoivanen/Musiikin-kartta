#!/usr/bin/env python3
"""Tarkistaa julkaistun sivuston eheyden manifestia ja Gitin sisältöä vasten (#225 L1).

    python3 tools/julkaisu/tarkista-julkaisu.py https://<julkaisu>.musiikin-kartta.pages.dev \\
        --revision <commit> --profiili tuotanto

Vertailumanifesti kootaan paikallisesti samasta commitista. Tarkistin
  * vaatii, että julkaistu julkaisu-manifesti.json on täsmälleen sama kuin odotettu (myös Functions-osio),
  * hakee jokaisen manifestin tiedoston ja vertaa SHA-256:n. Jos HTML poikkeaa, se erotellaan koosteen
    odotetuista tavuista H4:n tiukalla säännöllä (cf_html.py): vain tunnetut Cloudflaren lohkot tunnetuissa
    kohdissa hyväksytään, kaikki muu (myös tuntematon lohko) hylätään. Erottelu vaatii koosteen: --revision
    kokoaa sen, --manifesti vaatii --kooste-hakemiston; ilman sitä poikkeava HTML keskeyttää tarkistuksen,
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
sys.path.append(str(Path(__file__).resolve().parent))
from luotettu_ajo import git_ymparisto, yksikasitteinen  # noqa: E402


REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(Path(__file__).resolve().parent))
import cf_html  # noqa: E402  (KOR3: H4:n tiukka erottelu, ei omaa väljää sääntöä)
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
        if old.path.startswith('/pdf/') or (old.scheme, old.netloc) != (new.scheme, new.netloc):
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


def expected_manifest(args, tmp):
    """Palauttaa (manifesti, koosteen hakemisto tai None). Kooste antaa HTML:n odotetut tavut erottelulle."""
    if args.manifesti:
        try:
            manifest = json.loads(Path(args.manifesti).read_text(encoding='utf-8'), object_pairs_hook=yksikasitteinen)
        except (OSError, json.JSONDecodeError) as error:
            raise Keskeytys(f'vertailumanifesti ei luettavissa: {error}')
        return manifest, (Path(args.kooste) if args.kooste else None)
    if args.kooste:
        raise Keskeytys('--kooste annetaan vain --manifesti-tilassa')
    if not (args.revision and args.profiili):
        raise Keskeytys('anna --manifesti tai --revision ja --profiili')
    manifest, kooste = Path(tmp) / 'manifesti.json', Path(tmp) / 'julkaisu'
    result = subprocess.run([sys.executable, '-I', '-B', str(REPO / 'tools/julkaisu/kokoa-julkaisu.py'), '--revision',
                             args.revision, '--profiili', args.profiili, '--tulos', str(kooste),
                             '--manifesti', str(manifest)], capture_output=True, text=True)
    if result.returncode != 0:
        raise Keskeytys('vertailumanifestin kokoaminen epäonnistui: ' + result.stderr.strip()[-500:])
    return json.loads(manifest.read_text(encoding='utf-8')), kooste


def odotetut_tavut(kooste, path, sha256):
    """Koosteen tiedosto, jonka SHA-256 on oltava manifestin mukainen; muuten tarkistus ei ole luotettava."""
    if kooste is None:
        raise Keskeytys(f'{path}: elävä HTML poikkeaa manifestista; tiukka erottelu vaatii koosteen (--kooste)')
    target = (kooste / path).resolve()
    if kooste.resolve() not in target.parents or not target.is_file():
        raise Keskeytys(f'{path}: koosteesta puuttuu tiedosto')
    data = target.read_bytes()
    if hashlib.sha256(data).hexdigest() != sha256:
        raise Keskeytys(f'{path}: koosteen tiedosto ei vastaa manifestia')
    return data


def git_blob(commit, path):
    out = subprocess.run(['/usr/bin/git', 'cat-file', 'blob', f'{commit}:{path}'], env=git_ymparisto(), cwd=REPO, capture_output=True)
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


def check_pdf(client, expected, commit, failures):
    if 'functions/pdf/[[path]].ts' not in expected['functions']:
        return
    paths = {p for p in expected['tiedostot'] if p.startswith('pdf/') and p.endswith('.pdf')}
    if 'pdf/musiikin-kartta.pdf' not in paths:
        raise Keskeytys('pysyvä PDF puuttuu manifestista')

    def pdf(headers):
        return headers.get('content-type', '').partition(';')[0].strip().lower() == 'application/pdf'

    for path in sorted(paths):
        source = git_blob(commit, path)
        digest = expected['tiedostot'][path]['sha256']
        if (not source or not source.startswith(b'%PDF-') or hashlib.sha256(source).hexdigest() != digest
                or path not in ('pdf/musiikin-kartta.pdf', f'pdf/musiikin-kartta-{digest[:10]}.pdf')):
            raise Keskeytys(f'{path}: PDF:n nimi tai tavut eivät vastaa Git-puuta')
        n = len(source)
        status, headers, body = client.get(path)
        tag = headers.get('etag', '')
        if status != 200 or not pdf(headers) or body != source or not re.fullmatch(r'"[^"\\s]+"', tag):
            failures.append(f'{path}: GET, PDF-tavut, tyyppi tai vahva ETag virheellinen')
            continue
        status, h, body = client.get(path, method='HEAD')
        if (status != 200 or body or not pdf(h) or h.get('etag') != tag
                or h.get('content-length') != str(n)):
            failures.append(f'{path}: virheellinen HEAD')
        for condition, code in (({}, 206), ({'If-Range': tag}, 206), ({'If-Range': '"h8-muu-' + digest + '"'}, 200)):
            status, h, body = client.get(path, {'Range': 'bytes=0-4', **condition})
            if (status != code or not pdf(h) or body != (source[:5] if code == 206 else source)
                    or h.get('content-range') != (f'bytes 0-4/{n}' if code == 206 else None)):
                failures.append(f'{path}: Range/If-Range {status}, odotettiin {code} ja täsmätavut')
        status, h, body = client.get(path, {'If-None-Match': tag})
        if status != 304 or body or h.get('etag') != tag:
            failures.append(f'{path}: If-None-Match ei antanut oikeaa 304-vastausta')
        status, h, _ = client.get(path, {'Range': f'bytes={n}-'})
        if status != 416 or h.get('content-range') != f'bytes */{n}':
            failures.append(f'{path}: virheellinen 416-vastaus')

    status, headers, _ = client.get('')
    if status != 200:
        raise Keskeytys(f'etusivu antoi {status} PDF-varavastauksen kokeessa')
    # F3 (#225 H9, H7-03): Cloudflare poistaa ETagin HTML:stä, jota se muokkaa (Pages Analytics, vyöhykkeen lisäykset),
    # sekä pages.dev- että omassa osoitteessa. Ilman etusivun ETagia varavastaus ei voi vastata If-None-Matchiin 304:llä,
    # joten koe ajetaan kiinteällä tunnisteella yhtä tiukkana: puuttuvan PDF:n on silti annettava 404 no-store.
    tag = headers.get('etag') or '"etusivulla-ei-etagia"'
    for path in ('pdf/painokset.json', 'pdf/musiikin-kartta-771cdc070e.pdf', 'pdf/musiikin-kartta-0000000000.pdf'):
        for method, extra in [('GET', {}), ('HEAD', {}), ('GET', {'Range': 'bytes=0-4'}),
                              ('GET', {'If-None-Match': tag}), ('GET', {'Range': 'bytes=999999999-'})]:
            status, h, body = client.get(path, extra, method)
            if (status != 404 or h.get('cache-control') != 'no-store' or (method == 'HEAD' and body)
                    or not h.get('content-type', '').lower().startswith('text/plain')):
                failures.append(f'{path}: {method} {list(extra)} antoi {status}, vaaditaan 404 no-store')


def run(args):
    with tempfile.TemporaryDirectory(prefix='julkaisutarkistus-') as tmp:
        return _run(args, tmp)


def _run(args, tmp):
    base = args.url
    parts = urllib.parse.urlsplit(base)
    if parts.scheme not in ('https', 'http') or not parts.netloc:
        raise Keskeytys(f'virheellinen osoite {base}')
    if parts.scheme == 'http' and parts.hostname not in ('127.0.0.1', 'localhost') and not args.salli_http:
        raise Keskeytys('http-osoite sallitaan vain paikallisesti (--salli-http)')
    host = parts.hostname
    client = Client(base, args.aikaraja, args.yritykset)
    expected, kooste = expected_manifest(args, tmp)
    for key in ('versio', 'profiili', 'commit', 'tiedostot', 'functions'):
        if key not in expected:
            raise Keskeytys(f'vertailumanifestista puuttuu {key}')
    commit = expected['commit']
    if args.revision:
        resolved = subprocess.run(['/usr/bin/git', 'rev-parse', '--verify', args.revision + '^{commit}'], env=git_ymparisto(), cwd=REPO,
                                  capture_output=True, text=True).stdout.strip()
        if resolved != commit:
            raise Keskeytys(f'vertailumanifestin commit {commit} ei vastaa revisiota {args.revision}')
    failures, notes, lohkot = [], [], {}

    status, _headers, body = client.get('julkaisu-manifesti.json')
    try:
        published = json.loads(body.decode('utf-8'), object_pairs_hook=yksikasitteinen) if status == 200 else None
    except (UnicodeDecodeError, ValueError):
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
            return f'{path}: tila {status}', []
        digest = hashlib.sha256(body).hexdigest()
        if digest == meta['sha256']:
            return None, []
        tyyppi = headers.get('content-type', '')
        if not tyyppi.lower().startswith('text/html'):
            return f'{path}: sha256 {digest[:12]} ≠ {meta["sha256"][:12]}', []
        sama, tunnistetut, syy = cf_html.vertaa(body, odotetut_tavut(kooste, path, meta['sha256']), host, tyyppi)
        return (None, tunnistetut) if sama else (f'{path}: sha256 {digest[:12]} ≠ {meta["sha256"][:12]} ({syy})', [])

    items = sorted(expected['tiedostot'].items())
    checked = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, min(args.rinnakkaisuus, 8))) as pool:
        for result, tunnistetut in pool.map(fetch, items):  # poikkeus (Keskeytys) katkaisee koko tarkistuksen
            checked += 1
            if result:
                failures.append(result)
            for nimi in tunnistetut:
                lohkot[nimi] = lohkot.get(nimi, 0) + 1
    if checked != len(items) or checked != expected.get('tiedostoja'):
        raise Keskeytys(f'tarkistettiin {checked}/{len(items)} tiedostoa')

    check_audio(client, expected, commit, failures)
    check_pdf(client, expected, commit, failures)

    for path in SENTINELS:
        if path in expected['tiedostot']:
            continue
        source = git_blob(commit, path)
        if source is None:
            continue
        status, h, body = client.get(path)
        if status == 200 and cf_html.vertaa(body, source, host, h.get('content-type', ''))[0]:
            failures.append(f'{path}: julkaisuun kuulumaton repon tiedosto on saatavilla')
        else:
            notes.append(f'{path}: {status}, ei lähdetiedoston sisältöä')
    if expected.get('profiili') == 'tuotanto':
        status, _h, body = client.get('otelautaopas-beta.html')
        if b'Otelautaopas BETA' in body:
            failures.append('otelautaopas-beta.html: BETA-opas näkyy tuotantojulkaisussa')
    if lohkot:
        notes.append('Cloudflaren tunnistetut HTML-lohkot (cf_html): '
                     + ', '.join(f'{nimi} {lkm}' for nimi, lkm in sorted(lohkot.items())))
    return expected, failures, notes


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('url')
    parser.add_argument('--manifesti')
    parser.add_argument('--revision')
    parser.add_argument('--profiili', choices=('tuotanto', 'esikatselu'))
    parser.add_argument('--kooste', help='--manifesti-tilassa: koottu julkaisuhakemisto HTML:n tiukkaa erottelua varten')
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
