#!/usr/bin/env python3
"""Kokoa ja varmista Pages-julkaisu. Vain erikseen hyväksytyn raportin tiiviste sallii julkaisun.

Käynnistä tuoreesta luotetusta kloonista eristettynä:  python3 -I -B tools/julkaisu/julkaise-hallitusti.py ...
"""
import sys
from pathlib import Path

if __name__ == '__main__':
    # R3: tarkistus ennen julkaisuportin omia moduuleja. Skripti itse käännetään aina lähteestä. Moduulien
    # tavukoodi ohjataan tyhjään väliaikaishakemistoon, joten työpuuhun istutettua .pyc:tä ei lueta. Hakemisto
    # lisätään polun loppuun, jottei työkaluhakemiston tiedosto voi peittää standardikirjaston moduulia.
    import atexit
    import shutil
    import tempfile
    if not sys.flags.isolated:
        print('JULKAISU KESKEYTYI: käynnistä eristettynä: python3 -I -B tools/julkaisu/julkaise-hallitusti.py ...',
              file=sys.stderr)
        raise SystemExit(2)
    sys.dont_write_bytecode = True
    sys.pycache_prefix = tempfile.mkdtemp(prefix='julkaisu-pycache-')
    atexit.register(shutil.rmtree, sys.pycache_prefix, True)
    sys.path.append(str(Path(__file__).resolve().parent))

import argparse  # noqa: E402
import fnmatch  # noqa: E402
import hashlib  # noqa: E402
import http.client  # noqa: E402
import json  # noqa: E402
import os  # noqa: E402
import platform  # noqa: E402
import re  # noqa: E402
import shutil  # noqa: E402
import subprocess  # noqa: E402
import tarfile  # noqa: E402
import tempfile  # noqa: E402
import urllib.parse  # noqa: E402
from datetime import date  # noqa: E402
from types import SimpleNamespace  # noqa: E402

import julkaisuportti as portti  # noqa: E402
import luotettu_ajo as ajo  # noqa: E402
from julkaisuportti import (HEX40, MANIFEST, TUOTANTO, Keskeytys, Portti, commit, git, show_json,  # noqa: E402
                           suojatut_muutokset, tarkista_osoitin)

OSOITINAVAIMET = {'versio', 'lahdecommit', 'asetus_commit', 'profiili', 'manifesti_sha256',
                 'hyvaksyja', 'hyvaksytty'}
TODISTEAVAIMET = {'vaihe', 'deployment', 'deployment_url', 'alias', 'functions', 'todiste_sha256'}
TUOTANTOPROJEKTI = 'musiikin-kartta'
KERTALUPA = re.compile(r'[A-Za-z0-9][A-Za-z0-9._-]{5,63}')


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def json_bytes(data):
    return (json.dumps(data, ensure_ascii=False, sort_keys=True, indent=2) + '\n').encode()


def https(url):
    parsed = urllib.parse.urlsplit(url)
    return (parsed.scheme == 'https' and parsed.hostname and not parsed.username and not parsed.password
            and not parsed.query and not parsed.fragment and parsed.path in ('', '/') and not parsed.port)


def lue_vertailu(path, naytto, vaihe):
    data = ajo.lue_json(path.read_bytes(), 'vertailutodiste')
    if not isinstance(data, dict) or set(data) != OSOITINAVAIMET | TODISTEAVAIMET:
        raise Keskeytys('vertailutodisteen kentät eivät vastaa skeemaa')
    vika = tarkista_osoitin({key: data[key] for key in OSOITINAVAIMET})
    if vika:
        raise Keskeytys(f'vertailutodiste: {vika}')
    # H (palautus arkistoidusta H:sta) korvaa nykyisen, varmennetun tuotannon, joka on A tai B.
    if data['vaihe'] not in {'A': {'H'}, 'B': {'A'}, 'H': {'A', 'B'}, 'P': {'A', 'B', 'P'}}[vaihe]:
        raise Keskeytys('A:n vertailu on H, B:n vertailu on A, H:n vertailu on A tai B ja P:n vertailu on A, B tai P')
    if not isinstance(data['deployment'], str) or not re.fullmatch(
            r'[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}', data['deployment']):
        raise Keskeytys('vertailudeploymentin UUID on virheellinen')
    if not all(isinstance(data[key], str) and https(data[key]) for key in ('deployment_url', 'alias')):
        raise Keskeytys('vertailutodiste vaatii HTTPS-osoitteet ilman polkua, porttia, tunnuksia tai kyselyä')
    if sha256(naytto.read_bytes()) != data['todiste_sha256'] or not isinstance(data['functions'], dict) or not data['functions']:
        raise Keskeytys('vertailu vaatii tiivisteeseen täsmäävän varmennusaineiston ja Function-tiivisteet')
    return data


def varmista_git(args):
    """R3/R4: luotettu klooni on puhdas myös ignoroiduista tiedostoista, ja sen Git-asetukset on rajattu."""
    if not all(isinstance(s, str) and HEX40.fullmatch(s) for s in (args.luotettu, args.commit, args.puu)):
        raise Keskeytys('anna täydet SHA:t työkaluille, commitille ja hyväksyttävälle puulle')
    ajo.tarkista_git_asetukset(portti.REPO)
    if git('rev-parse', 'HEAD') != args.luotettu:
        raise Keskeytys('työkalujen HEAD tai työpuu ei vastaa kiinnitettyä luotettua versiota')
    ajo.tarkista_puhdas(portti.REPO)
    if commit(args.commit, 'ehdokas') != args.commit or git('rev-parse', args.commit + '^{tree}') != args.puu:
        raise Keskeytys('julkaisucommitin Git-puu ei vastaa tarkastettavaa puuta')


def varmista_haara(args):
    """R4: Git-protokolla ilman käyttäjän asetuksia ja GitHubin REST-rajapinta."""
    ajo.varmista_elava_main(args.repo, args.commit, os.environ.get('JULKAISU_GITHUB_TOKEN'))


def varmista_wrangler(args):
    """R2: kiinnitys luetaan luotetusta Git-versiosta, ei asennuksen omista tiedostoista."""
    kiinnitys = show_json(args.luotettu, ajo.KIINNITYS)
    paketti = git('show', f'{args.luotettu}:{ajo.PAKETTI}', binary=True)
    lukko = git('show', f'{args.luotettu}:{ajo.LUKKO}', binary=True)
    return ajo.varmista_wrangler(args.wrangler_asennus, args.node, kiinnitys, paketti, lukko)


def hae(url, headers):
    return ajo.hae_json(url, headers)


def varmista_cloudflare(args, vertailu):
    token = os.environ.get('CLOUDFLARE_API_TOKEN')
    if not token:
        raise Keskeytys('Cloudflare-tunniste puuttuu')
    url = f'https://api.cloudflare.com/client/v4/accounts/{args.tili}/pages/projects/{args.projekti}'
    data = ajo.lue_json(hae(url, {'Authorization': f'Bearer {token}', 'Accept': 'application/json'}),
                        'Pages-projektin API-vastaus')
    if ajo.kentta(data, 'success', tyyppi=bool) is not True:
        raise Keskeytys('Pages-projektin API-vastaus ei onnistunut')

    def kentta(*polku, tyyppi=str):
        return ajo.kentta(data, 'result', *polku, tyyppi=tyyppi)

    config = ('source', 'config')
    preview = kentta(*config, 'preview_deployment_setting')
    lists = {}
    for key in ('preview_branch_includes', 'preview_branch_excludes'):
        lists[key] = kentta(*config, key, tyyppi=list) if key in kentta(*config, tyyppi=dict) else []
        if not all(isinstance(item, str) for item in lists[key]):
            raise Keskeytys(f'API-kenttä {key} on väärää tyyppiä')
    beta = preview == 'all' or (
        preview == 'custom' and 'beta' in lists['preview_branch_includes']
        and not any(fnmatch.fnmatchcase('beta', pattern) for pattern in lists['preview_branch_excludes']))
    if (kentta('name') != args.projekti or kentta('production_branch') != 'main' or kentta('source', 'type') != 'github'
            or f'{kentta(*config, "owner")}/{kentta(*config, "repo_name")}'.lower() != args.repo.lower()
            or kentta(*config, 'production_deployments_enabled', tyyppi=bool) is not False or not beta):
        raise Keskeytys('Pages-projektin Git-kytkentä, tuotantohaara tai beta-/tuotantoasetukset eivät täsmää')

    deployment_id = kentta('canonical_deployment', 'id')
    trigger = ('canonical_deployment', 'deployment_trigger', 'metadata')
    if (deployment_id != vertailu['deployment'] or kentta('canonical_deployment', 'environment') != 'production'
            or kentta('canonical_deployment', 'latest_stage', 'status') != 'success'
            or kentta('canonical_deployment', 'url').rstrip('/') != vertailu['deployment_url'].rstrip('/')
            or kentta(*trigger, 'commit_hash') != vertailu['lahdecommit'] or kentta(*trigger, 'branch') != 'main'
            or kentta(*trigger, 'commit_dirty', tyyppi=bool) is not False):
        raise Keskeytys('aktiivinen Pages-tuotanto ei vastaa varmennettua vertailudeploymentia')
    # R5: alias ja hash-osoite sidotaan saman API-vastauksen projektiin.
    subdomain = kentta('subdomain').lower()
    domains = kentta('domains', tyyppi=list)
    if not all(isinstance(item, str) for item in domains):
        raise Keskeytys('API-kenttä domains on väärää tyyppiä')
    alias = urllib.parse.urlsplit(vertailu['alias']).hostname
    pinned = urllib.parse.urlsplit(vertailu['deployment_url']).hostname
    if alias not in {subdomain, *(item.lower() for item in domains)} or alias == pinned:
        raise Keskeytys('vertailun alias ei ole Pages-projektin tuotantoalias')
    if pinned != f'{deployment_id[:8]}.{subdomain}':
        raise Keskeytys('vertailun hash-osoite ei kuulu Pages-projektin vertailudeploymentiin')
    if args.vaihe == 'A' and args.ymparisto == 'tuotanto':
        # H ei tarjoa manifestia. Tarkista molemmista osoitteista arkiston pysyvä PDF.
        path = 'pdf/musiikin-kartta.pdf'
        pdf = git('show', vertailu['lahdecommit'] + ':' + path, binary=True)
        for endpoint in (vertailu['deployment_url'], vertailu['alias']):
            request = {'Accept-Encoding': 'identity', 'User-Agent': ajo.UA}
            if ajo.hae_tavut(endpoint.rstrip('/') + '/' + path, request, len(pdf), 'application/pdf') != pdf:
                raise Keskeytys('elävän H:n PDF ei vastaa arkistoa')
    if args.vaihe in ('B', 'P') or (args.vaihe == 'H' and args.ymparisto == 'tuotanto'):
        for endpoint in (vertailu['deployment_url'], vertailu['alias']):
            url = endpoint.rstrip('/') + '/' + MANIFEST
            headers = {'User-Agent': ajo.UA, 'Accept-Encoding': 'identity'}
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


# --- H-palautustila (#225 H2) ------------------------------------------------------------------------
# H-palautus julkaisee arkistoidun H:n sisällön uutena julkaisuna nykyisen tuotannon (A tai B) päälle. Yleistä
# poikkeusta suojattuihin muutoksiin ei ole: ehdokkaan koko Git-puu lasketaan kiinnityksestä ja vertailusta, ja
# ainoat sallitut suojatut erot ovat H:n oma julkaisualue ja Functions, jotka on sidottu kiinnitettyihin tiivisteisiin.
# Kiinnitys luetaan vain luotetusta Git-versiosta (ei overlaysta), ja se sitoo arkiston, lähdepuun, rajauspuun,
# julkaisualueen, manifestin tiedostolistan, Function-tiivisteet ja hyväksytyn koeraportin.
H_KIINNITYS = 'tools/julkaisu/h-palautus.json'
H_AVAIMET = {'versio', 'kuvaus', 'deployment', 'lahdecommit', 'lahdepuu', 'rajauscommit', 'rajauspuu',
             'arkisto_sha256', 'julkaisualue_sha256', 'tiedostot_sha256', 'tiedostoja', 'functions',
             'koeraportti_sha256', 'hyvaksyja', 'hyvaksytty'}
HEX64 = re.compile(r'^[0-9a-f]{64}$')
UUID = re.compile(r'[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}')


def suojattu(path):
    """Sama predikaatti kuin portin suojatut_muutokset (yksi määritelmä, K4 KM3): HM4b:n ekvivalenssi edellyttää tätä."""
    return portti.on_suojattu(path)


def h_sisalto(path):
    """Suojattu polku, joka kuuluu H:n julkaisun sisältöön ja tulee siksi H:sta: julkaisualue ja Functions."""
    return path == portti.CONFIG or path == 'functions' or path.startswith('functions/')


def puun_rivit(rev):
    """Koko puu rekursiivisesti: polku -> (tila, tyyppi, objekti). Submoduulit ja symboliset linkit mukana."""
    raw = git('ls-tree', '-r', '-z', '--full-tree', rev, binary=True)
    rivit = {}
    for item in filter(None, raw.split(b'\0')):
        meta, _, path = item.partition(b'\t')
        mode, kind, obj = meta.decode().split(' ')
        rivit[path.decode('utf-8')] = (mode, kind, obj)
    return rivit


def tiedostot_sha256(manifest):
    return sha256(json.dumps(manifest['tiedostot'], ensure_ascii=False, sort_keys=True,
                             separators=(',', ':')).encode())


def lue_h_kiinnitys(args):
    data = show_json(args.luotettu, H_KIINNITYS)
    if not isinstance(data, dict) or set(data) != H_AVAIMET or data['versio'] != 1:
        raise Keskeytys(f'H-palautus vaatii luotettuun Git-versioon kiinnitetyn {H_KIINNITYS}:n')
    for key in ('lahdecommit', 'lahdepuu', 'rajauscommit', 'rajauspuu'):
        if not isinstance(data[key], str) or not HEX40.fullmatch(data[key]):
            raise Keskeytys(f'H-kiinnitys: {key} ei ole täysi SHA')
    for key in ('arkisto_sha256', 'julkaisualue_sha256', 'tiedostot_sha256', 'koeraportti_sha256'):
        if not isinstance(data[key], str) or not HEX64.fullmatch(data[key]):
            raise Keskeytys(f'H-kiinnitys: {key} ei ole SHA-256')
    if (not isinstance(data['deployment'], str) or not UUID.fullmatch(data['deployment'])
            or not isinstance(data['tiedostoja'], int) or isinstance(data['tiedostoja'], bool) or data['tiedostoja'] < 1
            or not isinstance(data['functions'], dict) or not data['functions']
            or not all(isinstance(k, str) and h_sisalto(k) and isinstance(v, str) and HEX64.fullmatch(v)
                       for k, v in data['functions'].items())
            or not isinstance(data['hyvaksyja'], str) or not data['hyvaksyja'].strip()
            or data['hyvaksyja'].strip().upper() == 'VAHVISTAMATTA'):
        raise Keskeytys('H-kiinnitys: deployment, tiedostoja, functions tai hyväksyjä on virheellinen')
    try:
        date.fromisoformat(data['hyvaksytty'])
    except (TypeError, ValueError):
        raise Keskeytys('H-kiinnitys: hyvaksytty ei ole päivämäärä') from None
    # Rajauscommit on lähdecommitin suora lapsi, joka lisää vain julkaisualueen; puut ja tavut täsmäävät.
    if (commit(data['rajauscommit'], 'H:n rajauscommit') != data['rajauscommit']
            or git('rev-parse', data['rajauscommit'] + '^{tree}') != data['rajauspuu']
            or git('rev-list', '--parents', '-n', '1', data['rajauscommit']).split()[1:] != [data['lahdecommit']]
            or git('rev-parse', data['lahdecommit'] + '^{tree}') != data['lahdepuu']):
        raise Keskeytys('H-kiinnitys: rajaus- tai lähdecommit ei vastaa kiinnitettyjä puita')
    muutos = git('diff', '--name-only', '--no-renames', '-z', data['lahdecommit'], data['rajauscommit'], '--', binary=True)
    if [p for p in muutos.decode('utf-8').split('\0') if p] != [portti.CONFIG]:
        raise Keskeytys('H-kiinnitys: rajauscommit saa muuttaa vain julkaisualuetta')
    if sha256(git('show', f'{data["rajauscommit"]}:{portti.CONFIG}', binary=True)) != data['julkaisualue_sha256']:
        raise Keskeytys('H-kiinnitys: rajauspuun julkaisualue ei vastaa kiinnitettyä tiivistettä')
    h_functions = {p: sha256(git('show', f'{data["rajauscommit"]}:{p}', binary=True))
                   for p, e in puun_rivit(data['rajauscommit']).items() if p.startswith('functions/') and e[1] == 'blob'}
    if h_functions != data['functions']:
        raise Keskeytys('H-kiinnitys: rajauspuun Functions eivät vastaa kiinnitettyjä tiivisteitä')
    return data, sha256(git('show', f'{args.luotettu}:{H_KIINNITYS}', binary=True))


def tarkista_h_aineisto(args, kiinnitys):
    """Arkisto ja hyväksytty koeraportti ovat omistajan hallussa; molemmat sidotaan tiivisteellä ja sisällöllä."""
    with open(args.h_arkisto, 'rb') as f:
        arkisto = f.read()
    if sha256(arkisto) != kiinnitys['arkisto_sha256']:
        raise Keskeytys('H-arkiston SHA-256 ei vastaa kiinnitystä')
    try:
        with tarfile.open(args.h_arkisto, 'r:') as tar:
            nimet = [m for m in tar.getmembers() if m.isfile() and m.name.endswith('/git/rajauscommit.txt')]
            if len(nimet) != 1:
                raise Keskeytys('H-arkistosta puuttuu yksiselitteinen git/rajauscommit.txt')
            rivit = tar.extractfile(nimet[0]).read().decode('utf-8').splitlines()
    except tarfile.TarError:
        raise Keskeytys('H-arkisto ei ole luettava tar') from None
    if rivit[:2] != [f'commit {kiinnitys["rajauscommit"]}', f'tree {kiinnitys["rajauspuu"]}']:
        raise Keskeytys('H-arkiston rajauscommit tai puu ei vastaa kiinnitystä')
    raaka = args.h_koeraportti.read_bytes()
    if sha256(raaka) != kiinnitys['koeraportti_sha256']:
        raise Keskeytys('hyväksytyn H-koeraportin SHA-256 ei vastaa kiinnitystä')
    koe = ajo.lue_json(raaka, 'H-koeraportti')
    if (not isinstance(koe, dict) or koe.get('puu') != kiinnitys['rajauspuu']
            or koe.get('functions') != kiinnitys['functions']):
        raise Keskeytys('hyväksytty H-koeraportti ei koske kiinnitettyä rajauspuuta ja Functionsia')


def h_odotettu(kiinnitys, perusta):
    """Palautuscommitin koko puu (polku -> tila, tyyppi, objekti) ja tarkka sallittujen suojattujen muutosten joukko.

    Sisältö (suojaamattomat polut) tulee H:n rajauspuusta. Suojatut polut tulevat nykyisestä tuotannosta (perusta),
    joten luotetut työkalut ja työnkulut säilyvät. Poikkeus: H:n julkaisun sisältöön kuuluvat suojatut polut
    (julkaisualue ja functions/**) tulevat rajauspuusta, ja ne ovat ainoat sallitut suojatut muutokset.
    Sama funktio sekä muodostaa (muodosta-h) että tarkistaa (--vaihe H) palautuksen.
    """
    h_rivit, a_rivit = puun_rivit(kiinnitys['rajauscommit']), puun_rivit(perusta)
    odotettu = {p: e for p, e in h_rivit.items() if not suojattu(p) or h_sisalto(p)}
    odotettu.update({p: e for p, e in a_rivit.items() if suojattu(p) and not h_sisalto(p)})
    sallitut = sorted(p for p in set(odotettu) | set(a_rivit)
                      if suojattu(p) and odotettu.get(p) != a_rivit.get(p))
    if any(not h_sisalto(p) for p in sallitut):  # rakenteellinen invariantti, ks. h-palautustila.md (HM4)
        raise Keskeytys('H-palautuksen laskettu puu muuttaisi muuta kuin H:n julkaisualuetta tai Functionsia')
    return odotettu, sallitut


def tarkista_h_puu(args, kiinnitys, perusta):
    """Ehdokkaan puu = h_odotettu. Tarkistetaan ennen kokoamista."""
    odotettu, sallitut = h_odotettu(kiinnitys, perusta)
    ehdokas = puun_rivit(args.commit)
    if ehdokas != odotettu:
        erot = sorted(set(ehdokas) ^ set(odotettu) | {p for p in set(ehdokas) & set(odotettu) if ehdokas[p] != odotettu[p]})
        raise Keskeytys(f'H-palautuksen Git-puu ei vastaa kiinnityksestä laskettua puuta ({len(erot)} eroa: '
                        + ', '.join(erot[:5]) + ')')
    if suojatut_muutokset(perusta, args.commit) != sallitut:
        raise Keskeytys('H-palautuksen suojatut muutokset eivät ole täsmälleen sallittu joukko')
    return sallitut


def muodosta_h(luotettu, perusta):
    """Deterministinen palautuscommit: sama luotettu versio ja perusta antavat aina saman commitin (KIINTEA-tekijä ja
    -aika, viesti kiinnityksestä). Ei siirrä haaroja: tulostaa commitin, jonka omistaja tarkistaa ja pushaa erikseen."""
    if not all(isinstance(x, str) and HEX40.fullmatch(x) for x in (luotettu, perusta)):
        raise Keskeytys('anna täydet SHA:t --luotettu ja --perusta')
    # Samat luotetun työpuun tarkistukset (Git-asetukset, HEAD, puhtaus, perustan puu) kuin julkaisutarkistuksessa.
    varmista_git(SimpleNamespace(luotettu=luotettu, commit=perusta, puu=git('rev-parse', perusta + '^{tree}')))
    kiinnitys, kiinnitys_sha = lue_h_kiinnitys(SimpleNamespace(luotettu=luotettu))
    osoitin = show_json(luotettu, TUOTANTO)
    if tarkista_osoitin(osoitin) or osoitin.get('lahdecommit') != perusta or commit(perusta, 'perusta') != perusta:
        raise Keskeytys('perustan on oltava luotetun version varmennettu nykyinen tuotanto (edellinen-tuotanto.json)')
    odotettu, sallitut = h_odotettu(kiinnitys, perusta)
    tmp = Path(tempfile.mkdtemp(prefix='h-palautus-'))
    try:
        env = {**ajo.git_ymparisto(), **portti.KIINTEA, 'GIT_INDEX_FILE': str(tmp / 'index')}

        def g(*a, syote=None):
            r = subprocess.run(['/usr/bin/git', *a], cwd=portti.REPO, input=syote, capture_output=True, env=env)
            if r.returncode:
                raise Keskeytys(f'git {a[0]}: {r.stderr.decode(errors="replace").strip()[:300]}')
            return r.stdout.decode().strip()
        g('read-tree', '--empty')
        g('update-index', '-z', '--index-info',
          syote=b''.join(f'{m} {o}\t{p}'.encode() + b'\0' for p, (m, _, o) in sorted(odotettu.items())))
        puu = g('write-tree')
        viesti = (f'[CF-Pages-Skip] H-palautus: {kiinnitys["deployment"]} arkistosta\n\n'
                  f'kiinnitys {kiinnitys_sha}\nperusta {perusta}\nrajauspuu {kiinnitys["rajauspuu"]}\n'
                  f'sallitut suojatut muutokset: {", ".join(sallitut) or "ei"}\n')
        tulos = g('commit-tree', puu, '-p', perusta, syote=viesti.encode())
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    if puun_rivit(tulos) != odotettu:
        raise Keskeytys('muodostettu palautuscommit ei vastaa laskettua puuta')
    return {'commit': tulos, 'puu': puu, 'perusta': perusta, 'kiinnitys_sha256': kiinnitys_sha,
            'sallitut_suojatut': sallitut}


def tarkista_h_kooste(kiinnitys, manifest):
    if (tiedostot_sha256(manifest) != kiinnitys['tiedostot_sha256'] or len(manifest['tiedostot']) != kiinnitys['tiedostoja']
            or functions(manifest) != kiinnitys['functions']):
        raise Keskeytys('H-palautuksen kooste ei vastaa kiinnitettyä tiedostolistaa tai Function-tiivisteitä')


def kokoa(args, vertailu, staging, h=None):
    previous = commit(vertailu['lahdecommit'], 'vertailu')
    if previous == args.commit or git('merge-base', '--is-ancestor', previous, args.commit, check=False).returncode:
        raise Keskeytys('vertailucommitin on oltava ehdokkaan edeltäjä')
    sallitut = tarkista_h_puu(args, h[0], previous) if h else None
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
    tarkista_functions_puu(args.commit, manifest['functions'])
    for name, digest in functions(manifest).items():
        # Kokoaja on jo varmistanut Function-polut ja Git-tiedostotyypit.
        data = git('show', f'{args.commit}:{name}', binary=True)
        if sha256(data) != digest:
            raise Keskeytys(f'Function ei vastaa manifestia: {name}')
        path = staging / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
    raportti_h = {}
    if h:
        kiinnitys, kiinnitys_sha = h
        tarkista_h_kooste(kiinnitys, manifest)
        raportti_h = {'h_palautus': {
            'kiinnitys_sha256': kiinnitys_sha, 'deployment': kiinnitys['deployment'],
            'lahdecommit': kiinnitys['lahdecommit'], 'rajauspuu': kiinnitys['rajauspuu'],
            'arkisto_sha256': kiinnitys['arkisto_sha256'], 'koeraportti_sha256': kiinnitys['koeraportti_sha256'],
            'tiedostot_sha256': kiinnitys['tiedostot_sha256'], 'sallitut_suojatut': sallitut}}
    return dist, {
        **raportti_h,
        'versio': 1, 'vaihe': args.vaihe, 'ymparisto': args.ymparisto, 'repo': args.repo,
        'tili': args.tili, 'projekti': args.projekti, 'haara': 'main', 'luotettu': args.luotettu,
        'commit': args.commit, 'puu': args.puu, 'vertailu': vertailu,
        'manifesti_sha256': gate.raportti['ehdokas']['manifesti_sha256'],
        'functions': functions(manifest), 'suojatut_muutokset': suojatut_muutokset(previous, args.commit),
        'tarkistukset': gate.vaiheet,
    }


def tarkista_functions_puu(rev, manifest_functions):
    """L1.6/P2: manifestin Functions-joukon on oltava täsmälleen Git-puun functions/-joukko (esim. export-ignore)."""
    puussa = set(filter(None, git('ls-tree', '-r', '-z', '--name-only', rev, '--', 'functions/',
                                  binary=True).decode('utf-8').split('\0')))
    if puussa != set(manifest_functions):
        raise Keskeytys('manifestin Functions ei vastaa Git-puuta: '
                        + ', '.join(sorted(puussa ^ set(manifest_functions)))[:300])


def varmista_palautus(args, vertailu, staging, raportti):
    """Toista johdanto luotetun version erillisestä päätöksestä ennen lupavertailua."""
    import palautuskooste
    pin = show_json(args.luotettu, 'tools/julkaisu/palautus.json')
    if not isinstance(pin, dict) or not HEX64.fullmatch(str(pin.get('kiinnitys_sha256'))):
        raise Keskeytys('johdetun palautuksen luotettu kiinnitys puuttuu')
    with tempfile.TemporaryDirectory(dir=staging.parent) as tmp:
        work = Path(tmp)
        spec = SimpleNamespace(kiinnitys=args.kiinnitys, kiinnitys_sha256=pin['kiinnitys_sha256'],
                               rekisteri=args.rekisteri, ehdokas=None, manifesti=None, tulos=work / 'tulos')
        result = palautuskooste.run(spec, work)
        raw = (spec.tulos / MANIFEST).read_bytes()
    if (result != pin or result['aktiivinen'] != vertailu['lahdecommit'] or result['puu'] != args.puu
            or result['manifesti_sha256'] != sha256(raw)):
        raise Keskeytys('johdettu palautus poikkeaa päätöksestä')
    # Suojattu main saa myös nimenomaisen PR-mergecommitin. Sallitaan vain
    # täsmälleen aktiivinen + johdettu, sama puu ja vain commit-kentältään eri manifesti.
    if args.commit != result['commit']:
        parents = git('show', '-s', '--format=%P', args.commit).split()
        if parents != [result['aktiivinen'], result['commit']]:
            raise Keskeytys('palautuksen mergecommitin vanhemmat eivät täsmää')
    actual = (staging / 'portti' / 'ehdokas' / MANIFEST).read_bytes()
    original = ajo.lue_json(raw, 'johdettu manifesti')
    if (sha256(actual) != raportti['manifesti_sha256']
            or ajo.lue_json(actual, 'palautusmanifesti') != {**original, 'commit': args.commit}):
        raise Keskeytys('palautus ei vastaa luotettua päätöstä, aktiivista julkaisua tai manifestia')
    raportti['palautus'] = result


def tuotantopaatos(args, raportti):
    """Omistaja kiinnittää erikseen koko ehdokkaan ja sallitut suojatut muutokset."""
    if platform.python_version() != '3.13.15':
        raise Keskeytys('tuotanto vaatii hyväksytyn Pythonin 3.13.15')
    pin = show_json(args.luotettu, 'tools/julkaisu/julkaisupaatos.json')
    keys = ('vaihe', 'commit', 'puu', 'manifesti_sha256', 'functions', 'suojatut_muutokset',
            'vertailu', 'kertalupa', 'ajoymparisto', 'projekti', 'tili')
    if (not isinstance(pin, dict) or set(pin) != {*keys, 'alkaa', 'paattyy', 'lupahakemisto'}
            or any(pin[k] != raportti[k] for k in keys)):
        raise Keskeytys('luotettu tuotantopäätös puuttuu tai ei vastaa julkaisua')
    tarkista_aika(pin)
    if args.vaihe == 'A':
        h, _ = lue_h_kiinnitys(args)
        if any(raportti['vertailu'][k] != h[k] for k in ('deployment', 'lahdecommit', 'functions')):
            raise Keskeytys('A:n aktiivinen H ei vastaa hyväksyttyä arkistoa')
    return pin


def tarkista_aika(pin):
    from datetime import datetime, timezone
    now = datetime.now(timezone.utc)
    if not datetime.fromisoformat(pin['alkaa']) <= now < datetime.fromisoformat(pin['paattyy']):
        raise Keskeytys('kertalupa ei ole voimassa')


def kuluta_lupa(pin, digest):
    """Yhden julkaisukoneen pysyvä yksityinen rekisteri. Epäonnistuminenkin kuluttaa luvan."""
    tarkista_aika(pin)
    root = ajo.yksityinen_hakemisto(Path(pin['lupahakemisto']))
    if root.is_relative_to(portti.REPO):
        raise Keskeytys('luparekisterin on oltava pysyvä ja työpuun ulkopuolella')
    try:
        with (root / sha256(pin['kertalupa'].encode())).open('xb') as f:
            f.write(digest.encode())
            f.flush()
            os.fsync(f.fileno())
    except FileExistsError:
        raise Keskeytys('kertalupa on jo käytetty') from None


def ajoymparisto():
    def tiedosto(path):
        real = Path(path).resolve(strict=True)
        return {'polku': str(real), 'sha256': ajo.sha256_tiedosto(real)}

    return {'alusta': ajo.alusta(), 'python': platform.python_version(), 'git': git('--version'),
            'tulkki': tiedosto(sys.executable), 'git_bin': tiedosto('/usr/bin/git'),
            'tyokalut_sha256': ajo.tarkista_tyokalut(portti.REPO, 'HEAD')}


def julkaise(args, dist, tyo, digest, wrangler, vertailu):
    """R1: yksityinen työhakemisto, asetustiedostojen tarkistus juuri ennen kutsua ja minimiympäristö.

    L1.6/P2: viimeinen Pages-tarkistus tehdään tässä, Wranglerin uudelleenvarmennuksen ja mainin toisen tarkistuksen
    jälkeen. Wrangler käynnistetään viimeisen varmennuksen palauttamasta kanonisesta polusta. GitHubin ja Pagesin
    välinen kilpailuikkuna ei poistu kokonaan: Wranglerin oma kesto jää, joten main ja Pages jäädytetään ajokirjan
    mukaisesti yhden julkaisuvuoron ajaksi.
    """
    staging = tyo / 'julkaisu'
    varmista_cloudflare(args, vertailu)
    ajo.tarkista_wrangler_asetukset(staging)
    env = ajo.wrangler_ymparisto(os.environ['CLOUDFLARE_API_TOKEN'], args.tili, tyo / 'koti', tyo / 'tmp', tyo)
    launcher = Path(wrangler['polku']) / 'node_modules/wrangler/bin/wrangler.js'
    cmd = [wrangler['node']['polku'], str(launcher), 'pages', 'deploy', str(dist), '--project-name', args.projekti,
           '--branch', 'main', '--commit-hash', args.commit, '--commit-dirty=false',
           '--commit-message', f'Hallittu julkaisu {args.kertalupa}, raportti {digest}']
    if args.ymparisto == 'tuotanto':
        kuluta_lupa(args.paatos, digest)
    result = subprocess.run(cmd, cwd=staging, env=env, check=False)
    if result.returncode:
        raise Keskeytys(f'Wrangler palautti exit {result.returncode}: lue aktiivinen deployment ennen uutta yritystä')


def aja(args, tyo):
    staging = tyo / 'julkaisu'
    for path in (staging, tyo / 'koti', tyo / 'tmp'):
        path.mkdir(mode=0o700)
    varmista_git(args)
    wrangler = varmista_wrangler(args)
    varmista_haara(args)
    vertailu = lue_vertailu(args.vertailu, args.naytto, args.vaihe)
    varmista_osoitin(args, vertailu)
    h = None
    if args.vaihe == 'H':
        h = lue_h_kiinnitys(args)
        tarkista_h_aineisto(args, h[0])
    dist, raportti = kokoa(args, vertailu, staging, h)
    # R2 ja R6: lupa sitoo Wrangler-asennuksen, ajoympäristön ja omistajan kertakäyttöisen lupatunnisteen.
    raportti.update(kertalupa=args.kertalupa, wrangler=wrangler, ajoymparisto=ajoymparisto())
    if args.vaihe == 'P':
        varmista_palautus(args, vertailu, staging, raportti)
    if args.ymparisto == 'tuotanto':
        args.paatos = tuotantopaatos(args, raportti)
        raportti['paatos_sha256'] = sha256(json_bytes(args.paatos))
    raw = json_bytes(raportti)
    digest = sha256(raw)
    if args.toiminto == 'julkaise':
        if args.lupa != digest:
            raise Keskeytys('erillinen julkaisulupa puuttuu tai raportin SHA-256 ei vastaa tätä julkaisua')
        varmista_cloudflare(args, vertailu)
    args.raportti.write_bytes(raw)
    if args.toiminto == 'julkaise':
        varmista_git(args)
        viimeinen = varmista_wrangler(args)
        if viimeinen != wrangler:
            raise Keskeytys('Wrangler-asennus tai sen polku muuttui ajon aikana')
    varmista_haara(args)
    print(f'Julkaisuraportin SHA-256 {digest}', flush=True)
    if args.toiminto == 'julkaise':
        julkaise(args, dist, tyo, digest, viimeinen, vertailu)


def muodosta_main(argv):
    parser = argparse.ArgumentParser(prog='julkaise-hallitusti.py muodosta-h',
                                     description='H-palautuscommitin deterministinen muodostus (ei julkaise, ei pushaa)')
    parser.add_argument('--luotettu', required=True)
    parser.add_argument('--perusta', required=True, help='nykyinen tuotantocommit (luotetun osoittimen lahdecommit)')
    args = parser.parse_args(argv)
    try:
        ajo.tarkista_ymparisto(os.environ)  # sama tarkistus kuin julkaisussa (oletusarvo on os.environ)
        print(json.dumps(muodosta_h(args.luotettu, args.perusta), ensure_ascii=False, sort_keys=True))
    except (Keskeytys, OSError, subprocess.SubprocessError, KeyError, TypeError, ValueError) as error:
        print(f'H-PALAUTUS KESKEYTYI: {error}', file=sys.stderr)
        return 2
    return 0


def main():
    if len(sys.argv) > 1 and sys.argv[1] == 'muodosta-h':
        return muodosta_main(sys.argv[2:])
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('toiminto', choices=('tarkista', 'julkaise'))
    parser.add_argument('--vaihe', choices=('A', 'B', 'H', 'P'), required=True)
    parser.add_argument('--ymparisto', choices=('koe', 'tuotanto'), required=True)
    for field in ('repo', 'tili', 'projekti', 'luotettu', 'commit', 'puu'):
        parser.add_argument('--' + field, required=True)
    parser.add_argument('--vertailu', type=Path, required=True)
    parser.add_argument('--naytto', type=Path, required=True)
    parser.add_argument('--raportti', type=Path, required=True)
    parser.add_argument('--kertalupa', required=True,
                        help='omistajan kertakäyttöinen lupatunniste, esim. B-20261208-1 (R6); ei koskaan uudelleen')
    parser.add_argument('--tyohakemisto', type=Path, required=True, help='omistajan oma 0700-hakemisto (R1)')
    parser.add_argument('--wrangler-asennus', type=Path, required=True,
                        help='npm ci -asennus tools/julkaisu/wrangler/-kiinnityksestä (R2)')
    parser.add_argument('--node', type=Path, required=True, help='Node.js:n absoluuttinen polku (R2)')
    parser.add_argument('--lupa', help='omistajan erikseen hyväksymän raportin SHA-256')
    parser.add_argument('--kiinnitys', type=Path)
    parser.add_argument('--rekisteri', type=Path)
    parser.add_argument('--h-arkisto', type=Path, help='H-palautus: kiinnitetty H-arkisto (tar)')
    parser.add_argument('--h-koeraportti', type=Path, help='H-palautus: hyväksytyn koejulkaisun raportti')
    args = parser.parse_args()
    if args.ymparisto == 'tuotanto' and globals().get('_ENNAKKO') != (args.luotettu, args.vaihe):
        parser.error('tuotanto vaatii kiinnitetyn Git-blobin kautta kirjatun ennakkotarkistuksen')
    if any((args.vaihe == 'P') != (p is not None) for p in (args.kiinnitys, args.rekisteri)):
        parser.error('--kiinnitys ja --rekisteri kuuluvat vain ja aina vaiheeseen P')
    if any((args.vaihe == 'H') != (p is not None) for p in (args.h_arkisto, args.h_koeraportti)):
        parser.error('--h-arkisto ja --h-koeraportti kuuluvat vain ja aina vaiheeseen H')
    if (not re.fullmatch(r'[A-Za-z0-9-]+/[A-Za-z0-9_.-]+', args.repo)
            or not re.fullmatch(r'[0-9a-f]{32}', args.tili)
            or not re.fullmatch(r'[a-z0-9][a-z0-9-]{0,57}', args.projekti)
            or not KERTALUPA.fullmatch(args.kertalupa)
            or (args.projekti == TUOTANTOPROJEKTI) != (args.ymparisto == 'tuotanto')
            or (args.ymparisto == 'tuotanto' and args.repo.lower() != 'ristotoivanen/musiikin-kartta')):
        parser.error('repo, tili, ympäristö, projekti tai kertalupa on virheellinen')
    try:
        ajo.tarkista_ymparisto()
        # Raportin ja vertailutodisteen on oltava omistajan hallussa työpuun ulkopuolella.
        repo = portti.REPO
        paths = (args.vertailu, args.naytto, args.raportti, args.tyohakemisto, args.wrangler_asennus,
                 *(p for p in (args.h_arkisto, args.h_koeraportti, args.kiinnitys, args.rekisteri) if p is not None))
        if any(Path(os.path.realpath(path)).is_relative_to(repo) for path in paths):
            raise Keskeytys('säilytä vertailutodiste, raportti, työhakemisto ja Wrangler luotetun työpuun ulkopuolella')
        if len({args.vertailu.resolve(), args.naytto.resolve(), args.raportti.resolve()}) != 3:
            raise Keskeytys('vertailutodiste, näyttö ja raportti vaativat eri polut')
        tyo = Path(tempfile.mkdtemp(prefix='pages-julkaisu-', dir=ajo.yksityinen_hakemisto(args.tyohakemisto)))
        try:
            aja(args, tyo)
        finally:
            shutil.rmtree(tyo, ignore_errors=True)
    except (Keskeytys, OSError, subprocess.SubprocessError, KeyError, TypeError, ValueError, AttributeError,
            http.client.HTTPException) as error:
        print(f'JULKAISU KESKEYTYI: {error}', file=sys.stderr)
        return 2
    return 0


if __name__ == '__main__':
    sys.exit(main())
