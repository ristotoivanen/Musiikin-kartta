#!/usr/bin/env python3
"""Tarkistaa julkaistun sivuston eheyden manifestia vasten (#225 L1).

    python3 tools/julkaisu/tarkista-julkaisu.py https://<julkaisu>.musiikin-kartta.pages.dev \\
        --revision <commit> --profiili tuotanto

Vertailumanifesti kootaan paikallisesti samasta commitista (tai annetaan --manifesti-valitsimella).
Tarkistus hakee jokaisen manifestin tiedoston yksi kerrallaan rajatulla rinnakkaisuudella, joten se on
kevyt lukeva savutesti eikä kuormitustesti. Cloudflare Web Analyticsin HTML-lisäys poistetaan ennen
tiivisteen laskemista. Lisäksi tarkistetaan äänitiedostojen Range-vastaukset, puuttuvan äänen 404
sekä se, etteivät julkaisuun kuulumattomat repon tiedostot ole saatavilla.
"""

import argparse
import concurrent.futures
import hashlib
import json
import re
import subprocess
import sys
import tempfile
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
ANALYTICS = re.compile(rb'<!-- Cloudflare Pages Analytics -->.*?<!-- Cloudflare Pages Analytics -->', re.S)
USER_AGENT = 'musiikin-kartta-julkaisutarkistus/1'
# Repon tiedostoja, joiden ei pidä olla julkisia. Näistä tarkistetaan vain lähteessä olevat.
SENTINELS = ['AGENTS.md', 'CLAUDE.md', 'README.md', 'package.json', 'package-lock.json', '.gitignore',
             'tests/site.test.ts', 'tools/julkaisu/kokoa-julkaisu.py', 'tools/julkaisu/julkaisualue.json',
             'functions/assets/audio/[[path]].ts', 'assets/harjoittelija/app.js.map', 'assets/riffikaiku/app.js.map',
             'harjoittelija/main.tsx', 'docs/qa/225-julkaisuehdokas/julkaisupoytakirja.md',
             'tests/e2e/fixtures/otelautaopas-beta.fixture', '.github/workflows/beta-regressio.yml']


def request(base, path, headers=None, method='GET', timeout=30):
    url = urllib.parse.urljoin(base.rstrip('/') + '/', urllib.parse.quote(path, safe='/'))
    req = urllib.request.Request(url, method=method, headers={'User-Agent': USER_AGENT, 'Cache-Control': 'no-cache',
                                                               **(headers or {})})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as response:
            return response.status, dict(response.headers), response.read()
    except urllib.error.HTTPError as error:
        return error.code, dict(error.headers), error.read()


def expected_manifest(args):
    if args.manifesti:
        return json.loads(Path(args.manifesti).read_text(encoding='utf-8'))
    if not (args.revision and args.profiili):
        raise SystemExit('Anna --manifesti tai --revision ja --profiili.')
    with tempfile.TemporaryDirectory() as tmp:
        target = Path(tmp) / 'julkaisu'
        manifest = Path(tmp) / 'manifesti.json'
        subprocess.run([sys.executable, str(REPO / 'tools/julkaisu/kokoa-julkaisu.py'), '--revision', args.revision,
                        '--profiili', args.profiili, '--tulos', str(target), '--manifesti', str(manifest)],
                       check=True, stdout=subprocess.DEVNULL)
        return json.loads(manifest.read_text(encoding='utf-8'))


def git_blob(commit, path):
    out = subprocess.run(['git', 'cat-file', 'blob', f'{commit}:{path}'], cwd=REPO, capture_output=True)
    return out.stdout if out.returncode == 0 else None


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('url')
    parser.add_argument('--manifesti')
    parser.add_argument('--revision')
    parser.add_argument('--profiili', choices=('tuotanto', 'esikatselu'))
    parser.add_argument('--rinnakkaisuus', type=int, default=4)
    args = parser.parse_args(argv)
    base = args.url
    expected = expected_manifest(args)
    failures = []
    notes = []

    status, _headers, body = request(base, 'julkaisu-manifesti.json')
    try:
        published = json.loads(body.decode('utf-8')) if status == 200 else None
    except (UnicodeDecodeError, json.JSONDecodeError):
        published = None
    if published is None:
        failures.append(f'julkaisu-manifesti.json: tila {status}, ei luettavaa manifestia')
    else:
        for key in ('versio', 'profiili', 'commit', 'tiedostoja', 'tavuja', 'tiedostot'):
            if published.get(key) != expected.get(key):
                failures.append(f'julkaisu-manifesti.json: {key} eroaa odotetusta')

    def fetch(item):
        path, meta = item
        status, headers, body = request(base, path)
        if status != 200:
            return f'{path}: tila {status}'
        if path.endswith('.html'):
            body = ANALYTICS.sub(b'', body)
        digest = hashlib.sha256(body).hexdigest()
        return None if digest == meta['sha256'] else f'{path}: sha256 {digest[:12]} ≠ {meta["sha256"][:12]}'

    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, min(args.rinnakkaisuus, 8))) as pool:
        for result in pool.map(fetch, sorted(expected['tiedostot'].items())):
            if result:
                failures.append(result)

    audio = sorted(p for p in expected['tiedostot'] if p.startswith('assets/audio/') and p.endswith('.mp3'))
    if audio:
        path = audio[0]
        size = expected['tiedostot'][path]['koko']
        status, headers, body = request(base, path, {'Range': 'bytes=100-199'})
        content_range = {k.lower(): v for k, v in headers.items()}.get('content-range')
        if status != 206 or content_range != f'bytes 100-199/{size}' or len(body) != 100:
            failures.append(f'{path}: Range 100-199 antoi {status} {content_range} {len(body)} tavua')
        status, _h, _b = request(base, path, {'Range': f'bytes={size + 10}-'})
        if status != 416:
            failures.append(f'{path}: alueen ulkopuolinen Range antoi {status}, odotettiin 416')
    status, _h, _b = request(base, 'assets/audio/ei-ole-olemassa-julkaisutarkistus.mp3')
    if status != 404:
        failures.append(f'puuttuva äänitiedosto antoi {status}, odotettiin 404')

    commit = expected['commit']
    for path in SENTINELS:
        if path in expected['tiedostot']:
            continue
        source = git_blob(commit, path)
        if source is None:
            continue
        status, _h, body = request(base, path)
        if status == 200 and ANALYTICS.sub(b'', body) == source:
            failures.append(f'{path}: julkaisuun kuulumaton repon tiedosto on saatavilla')
        notes.append(f'{path}: {status}, ei lähdetiedoston sisältöä')
    if expected.get('profiili') == 'tuotanto':
        status, _h, body = request(base, 'otelautaopas-beta.html')
        if b'Otelautaopas BETA' in body:
            failures.append('otelautaopas-beta.html: BETA-opas näkyy tuotantojulkaisussa')

    print(json.dumps({'url': base, 'commit': commit, 'profiili': expected.get('profiili'),
                      'tiedostoja': expected['tiedostoja'], 'virheet': failures, 'huomiot': notes},
                     ensure_ascii=False, indent=1))
    return 1 if failures else 0


if __name__ == '__main__':
    raise SystemExit(main())
