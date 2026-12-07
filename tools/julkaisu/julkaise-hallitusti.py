#!/usr/bin/env python3
"""Kokoa ja varmista Pages-julkaisu. Vain erikseen hyväksytyn raportin tiiviste sallii julkaisun."""
import argparse
import fnmatch
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
import urllib.parse
import urllib.request
from pathlib import Path
from types import SimpleNamespace

from julkaisuportti import (HEX40, HEX64, MANIFEST, REPO, TUOTANTO, Keskeytys, Portti, commit, git,
                           show_json, suojatut_muutokset, tarkista_osoitin)

OSOITINAVAIMET = {'versio', 'lahdecommit', 'asetus_commit', 'profiili', 'manifesti_sha256',
                 'hyvaksyja', 'hyvaksytty'}
TODISTEAVAIMET = {'vaihe', 'deployment', 'deployment_url', 'alias', 'functions', 'todiste_sha256'}
TUOTANTOPROJEKTI = 'musiikin-kartta'


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def json_bytes(data):
    return (json.dumps(data, ensure_ascii=False, sort_keys=True, indent=2) + '\n').encode()


def https(url):
    parsed = urllib.parse.urlsplit(url)
    return (parsed.scheme == 'https' and parsed.hostname and not parsed.username and not parsed.password
            and not parsed.query and not parsed.fragment and parsed.path in ('', '/'))


def lue_vertailu(path, naytto, vaihe):
    data = json.loads(path.read_text(encoding='utf-8'))
    if not isinstance(data, dict) or set(data) != OSOITINAVAIMET | TODISTEAVAIMET:
        raise Keskeytys('vertailutodisteen kentät eivät vastaa skeemaa')
    vika = tarkista_osoitin({key: data[key] for key in OSOITINAVAIMET})
    if vika:
        raise Keskeytys(f'vertailutodiste: {vika}')
    if data['vaihe'] != {'A': 'H', 'B': 'A'}[vaihe]:
        raise Keskeytys('A:n vertailu on H ja B:n vertailu on A')
    if not re.fullmatch(r'[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}', data['deployment']):
        raise Keskeytys('vertailudeploymentin UUID on virheellinen')
    if not all(https(data[key]) for key in ('deployment_url', 'alias')):
        raise Keskeytys('vertailutodiste vaatii HTTPS-osoitteet ilman polkua, tunnuksia tai kyselyä')
    if sha256(naytto.read_bytes()) != data['todiste_sha256'] or not isinstance(data['functions'], dict) or not data['functions']:
        raise Keskeytys('vertailu vaatii tiivisteeseen täsmäävän varmennusaineiston ja Function-tiivisteet')
    return data


def varmista_git(args):
    if not all(HEX40.fullmatch(s) for s in (args.luotettu, args.commit, args.puu)):
        raise Keskeytys('anna täydet SHA:t työkaluille, commitille ja hyväksyttävälle puulle')
    if git('rev-parse', 'HEAD') != args.luotettu or git('status', '--porcelain', '--untracked-files=all'):
        raise Keskeytys('työkalujen HEAD tai työpuu ei vastaa kiinnitettyä luotettua versiota')
    if commit(args.commit, 'ehdokas') != args.commit or git('rev-parse', args.commit + '^{tree}') != args.puu:
        raise Keskeytys('julkaisucommitin Git-puu ei vastaa tarkastettavaa puuta')


def varmista_haara(args):
    url = f'https://github.com/{args.repo}.git'
    ref = 'refs/heads/main'
    if git('ls-remote', '--exit-code', '--refs', url, ref) != f'{args.commit}\t{ref}':
        raise Keskeytys('todellinen main-HEAD ei vastaa ehdokasta')


class EiUudelleenohjausta(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        fp.close()
        raise Keskeytys('varmennusosoite ohjautui uudelleen')


def hae(url, headers):
    request = urllib.request.Request(url, headers={**headers, 'Cache-Control': 'no-cache'})
    opener = urllib.request.build_opener(EiUudelleenohjausta())
    with opener.open(request, timeout=30) as reply:
        if reply.geturl() != url:
            raise Keskeytys('varmennusosoite ohjautui uudelleen')
        if reply.headers.get_content_type() != 'application/json':
            raise Keskeytys('varmennusvastauksen Content-Type ei ole application/json')
        return reply.read(8 * 1024 * 1024 + 1)


def varmista_cloudflare(args, vertailu):
    token = os.environ.get('CLOUDFLARE_API_TOKEN')
    if not token:
        raise Keskeytys('Cloudflare-tunniste puuttuu')
    url = f'https://api.cloudflare.com/client/v4/accounts/{args.tili}/pages/projects/{args.projekti}'
    data = json.loads(hae(url, {'Authorization': f'Bearer {token}', 'Accept': 'application/json'}))
    project = data['result']
    source = project['source']
    config = source['config']
    preview = config['preview_deployment_setting']
    beta = preview == 'all' or (
        preview == 'custom'
        and 'beta' in config.get('preview_branch_includes', ())
        and not any(fnmatch.fnmatchcase('beta', pattern) for pattern in config.get('preview_branch_excludes', ())))
    if (data.get('success') is not True or project['name'] != args.projekti or project['production_branch'] != 'main'
            or source['type'] != 'github' or f'{config["owner"]}/{config["repo_name"]}'.lower() != args.repo.lower()
            or config['production_deployments_enabled'] is not False or not beta):
        raise Keskeytys('Pages-projektin Git-kytkentä, tuotantohaara tai beta-/tuotantoasetukset eivät täsmää')
    deployment = project['canonical_deployment']
    metadata = deployment['deployment_trigger']['metadata']
    if (deployment['id'] != vertailu['deployment'] or deployment['environment'] != 'production'
            or deployment['latest_stage']['status'] != 'success'
            or deployment['url'].rstrip('/') != vertailu['deployment_url'].rstrip('/')
            or metadata['commit_hash'] != vertailu['lahdecommit'] or metadata['branch'] != 'main'
            or metadata['commit_dirty'] is not False):
        raise Keskeytys('aktiivinen Pages-tuotanto ei vastaa varmennettua vertailudeploymentia')
    if args.vaihe == 'B':
        for endpoint in (vertailu['deployment_url'], vertailu['alias']):
            url = endpoint.rstrip('/') + '/' + MANIFEST
            headers = {'User-Agent': 'musiikin-kartta-julkaisuportti/1', 'Accept-Encoding': 'identity'}
            if sha256(hae(url, headers)) != vertailu['manifesti_sha256']:
                raise Keskeytys(f'A:n elävä manifesti ei vastaa varmennettua manifestia: {endpoint}')


def varmista_osoitin(args, vertailu):
    if args.vaihe == 'A':
        return
    osoitin = show_json(args.luotettu, TUOTANTO)
    if tarkista_osoitin(osoitin) or vertailu['asetus_commit'] is not None:
        raise Keskeytys('B vaatii luotettuun Git-versioon varmennetun A-osoittimen ilman overlayta')
    for key in ('lahdecommit', 'asetus_commit', 'profiili', 'manifesti_sha256'):
        if osoitin.get(key) != vertailu[key]:
            raise Keskeytys(f'B:n luotetun osoittimen {key} ei vastaa varmennettua A:ta')


def functions(manifest):
    return {path: meta['sha256'] for path, meta in manifest['functions'].items()}


def kokoa(args, vertailu, staging):
    previous = commit(vertailu['lahdecommit'], 'vertailu')
    if previous == args.commit or git('merge-base', '--is-ancestor', previous, args.commit, check=False).returncode:
        raise Keskeytys('vertailucommitin on oltava ehdokkaan edeltäjä')
    gate = Portti(SimpleNamespace(kohde='main', kayttoonotto=False, tyohakemisto=staging / 'portti'))
    gate.raportti['ehdokas'] = {'commit': args.commit, 'puu': args.puu}
    dist, code = gate.kokoa(args.commit, 'tuotanto')
    if code:
        raise Keskeytys(gate.vaiheet['kokoaja']['selitys'])
    old = staging / 'vertailu'
    result = gate.kokoa_vertailu(previous, 'tuotanto', old, vertailu['asetus_commit'])
    if result.returncode:
        raise Keskeytys('vertailuartefaktia ei voitu koota')
    old_bytes = (old / MANIFEST).read_bytes()
    if sha256(old_bytes) != vertailu['manifesti_sha256'] or functions(json.loads(old_bytes)) != vertailu['functions']:
        raise Keskeytys('vertailun manifesti tai Functions eivät vastaa varmennettua aineistoa')
    gate.tarkistimet(args.commit, dist, old)
    for name in ('L6', 'L11'):
        if gate.vaiheet[name]['exit'] != 0:
            raise Keskeytys(f'{name} hylkäsi: {gate.vaiheet[name]}')
    manifest = json.loads((dist / MANIFEST).read_bytes())
    if manifest['commit'] != args.commit or not manifest['functions']:
        raise Keskeytys('artefaktin commit tai Functions puuttuvat')
    for name, digest in functions(manifest).items():
        # Kokoaja on jo varmistanut Function-polut ja Git-tiedostotyypit.
        data = git('show', f'{args.commit}:{name}', binary=True)
        if sha256(data) != digest:
            raise Keskeytys(f'Function ei vastaa manifestia: {name}')
        path = staging / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
    return dist, {
        'versio': 1, 'vaihe': args.vaihe, 'ymparisto': args.ymparisto, 'repo': args.repo,
        'tili': args.tili, 'projekti': args.projekti, 'haara': 'main', 'luotettu': args.luotettu,
        'commit': args.commit, 'puu': args.puu, 'vertailu': vertailu,
        'manifesti_sha256': gate.raportti['ehdokas']['manifesti_sha256'],
        'functions': functions(manifest), 'suojatut_muutokset': suojatut_muutokset(previous, args.commit),
        'tarkistukset': gate.vaiheet,
    }


def julkaise(args, dist, staging):
    wrangler = args.wrangler
    if wrangler is None or not wrangler.is_absolute() or not wrangler.is_file():
        raise Keskeytys('julkaisu vaatii omistajan kiinnittämän Wrangler-asennuksen absoluuttisen polun')
    subprocess.run([str(wrangler), 'pages', 'deploy', str(dist), '--project-name', args.projekti,
                    '--branch', 'main', '--commit-hash', args.commit, '--commit-dirty=false'],
                   cwd=staging, env={**os.environ, 'CLOUDFLARE_ACCOUNT_ID': args.tili}, check=True)


def aja(args, staging):
    varmista_git(args)
    varmista_haara(args)
    vertailu = lue_vertailu(args.vertailu, args.naytto, args.vaihe)
    varmista_osoitin(args, vertailu)
    dist, raportti = kokoa(args, vertailu, staging)
    raw = json_bytes(raportti)
    digest = sha256(raw)
    if args.toiminto == 'julkaise':
        if args.lupa != digest:
            raise Keskeytys('erillinen julkaisulupa puuttuu tai raportin SHA-256 ei vastaa tätä julkaisua')
        varmista_cloudflare(args, vertailu)
    args.raportti.write_bytes(raw)
    varmista_haara(args)
    print(f'Julkaisuraportin SHA-256 {digest}', flush=True)
    if args.toiminto == 'julkaise':
        julkaise(args, dist, staging)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('toiminto', choices=('tarkista', 'julkaise'))
    parser.add_argument('--vaihe', choices=('A', 'B'), required=True)
    parser.add_argument('--ymparisto', choices=('koe', 'tuotanto'), required=True)
    for field in ('repo', 'tili', 'projekti', 'luotettu', 'commit', 'puu'):
        parser.add_argument('--' + field, required=True)
    parser.add_argument('--vertailu', type=Path, required=True)
    parser.add_argument('--naytto', type=Path, required=True)
    parser.add_argument('--raportti', type=Path, required=True)
    parser.add_argument('--lupa', help='omistajan erikseen hyväksymän raportin SHA-256')
    parser.add_argument('--wrangler', type=Path)
    args = parser.parse_args()
    if (not re.fullmatch(r'[A-Za-z0-9-]+/[A-Za-z0-9_.-]+', args.repo)
            or not re.fullmatch(r'[0-9a-f]{32}', args.tili)
            or not re.fullmatch(r'[a-z0-9][a-z0-9-]{0,57}', args.projekti)
            or (args.projekti == TUOTANTOPROJEKTI) != (args.ymparisto == 'tuotanto')
            or (args.ymparisto == 'tuotanto' and args.repo.lower() != 'ristotoivanen/musiikin-kartta')):
        parser.error('repo, tili, ympäristö tai projekti on virheellinen')
    try:
        # Raportin ja vertailutodisteen on oltava omistajan hallussa työpuun ulkopuolella.
        if any(path.resolve().is_relative_to(REPO) for path in (args.vertailu, args.naytto, args.raportti)):
            raise Keskeytys('säilytä vertailutodiste ja raportti luotetun työpuun ulkopuolella')
        if len({args.vertailu.resolve(), args.naytto.resolve(), args.raportti.resolve()}) != 3:
            raise Keskeytys('vertailutodiste, näyttö ja raportti vaativat eri polut')
        with tempfile.TemporaryDirectory(prefix='pages-julkaisu-') as tmp:
            aja(args, Path(tmp))
    except (Keskeytys, OSError, subprocess.SubprocessError, KeyError, TypeError, ValueError) as error:
        print(f'JULKAISU KESKEYTYI: {error}', file=sys.stderr)
        return 2
    return 0


if __name__ == '__main__':
    sys.exit(main())
