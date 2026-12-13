#!/usr/bin/env python3
"""Muodosta tai tarkista kiinnitetty historiallinen PDF-palautuskooste paikallisesti."""

import argparse
import hashlib
import importlib.util
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.append(str(Path(__file__).resolve().parent))
from julkaisuportti import KIINTEA, on_suojattu
from luotettu_ajo import Keskeytys, tarkista_git_asetukset, tarkista_tyokalut, python_komento, git_ymparisto, python_ymparisto

REPO = Path(__file__).resolve().parents[2]
TOOLS = Path(__file__).resolve().parent
SPEC = importlib.util.spec_from_file_location('kokoa_julkaisu', TOOLS / 'kokoa-julkaisu.py')
KOKOAJA = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(KOKOAJA)
CONFIG = KOKOAJA.CONFIG
LEDGER = 'pdf/painokset.json'
PDF_FUNCTION = 'functions/pdf/[[path]].ts'
FIXED = 'pdf/musiikin-kartta.pdf'
EDITION = re.compile(r'pdf/musiikin-kartta(?:-([0-9a-f]{10}))?\.pdf\Z')
SHA40 = re.compile(r'[0-9a-f]{40}\Z')
SHA64 = re.compile(r'[0-9a-f]{64}\Z')
# H8: ainoa johdannaiseen sallittu reittipäivitys. Historiakohteet ovat ennallaan.
ROUTE_SOURCE = 'cda7ba3392ad394a6877b60906210aa5c7d801c9'
PRIOR_ROUTE = ('100644', 'blob', '1969b7218061241d8ca0fc82af7b1b82409f222b')
HISTORICAL = {
    'A-R2': ROUTE_SOURCE,  # H8-A:n julkaistavat tavut ennen suojattujen työkalujen lisäystä
    'H': '01fc90923f817475e35f0cb23e1e86731fc495a4',
    'A': 'd62a4e1193c9bd4d57e4c26b81098fd009ebbfed',
    'A′': 'b67c1c8fc07a3014820d459b1789e68371817de8',
}


class Hylatty(ValueError):
    pass


def require(ok, message):
    if not ok:
        raise Hylatty(message)


def text(value):
    return isinstance(value, str) and bool(value.strip())


def sha(data):
    return hashlib.sha256(data).hexdigest()


def json_bytes(data):
    return (json.dumps(data, ensure_ascii=False, sort_keys=True, indent=2) + '\n').encode()


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, f'Kaksoisavain: {key}')
        result[key] = value
    return result


def pinned(path, expected):
    data = path.read_bytes()
    require(isinstance(expected, str) and sha(data) == expected, f'{path.name}: kiinnitetty SHA-256 ei täsmää')
    return json.loads(data, object_pairs_hook=unique)


def git(*args, data=None, index=None):
    env = {**git_ymparisto(), **KIINTEA, 'GIT_NO_REPLACE_OBJECTS': '1'}
    if index is not None:
        env['GIT_INDEX_FILE'] = str(index)
    return subprocess.run(['/usr/bin/git', *args], input=data, capture_output=True, check=True, cwd=REPO, env=env).stdout.strip()


def pdf_paths(rows):
    return {path for path in rows if path.lower().startswith('pdf/') and path.lower().endswith('.pdf')}


def ordinary(rows):
    require(all(mode in ('100644', '100755') and kind == 'blob' for mode, kind, _ in rows.values()),
            'Puussa on symbolinen linkki, alimoduuli tai muu poikkeava tiedosto')


def approved_source(record, dest):
    require(set(record) == {'commit', 'puu', 'manifesti_sha256'}
            and all(isinstance(value, str) for value in record.values()) and SHA64.fullmatch(record['manifesti_sha256']),
            'Puutteellinen lähdekiinnitys')
    revision = record['commit']
    require(isinstance(revision, str) and SHA40.fullmatch(revision), 'Lähde vaatii täyden commit-tunnisteen')
    source = KOKOAJA.GitSource(revision, REPO)
    require(source.commit == revision and git('rev-parse', revision + '^{tree}').decode() == record['puu'],
            'Kiinnitetty lähdepuu ei täsmää')
    ordinary(source.entries)
    manifest, raw = KOKOAJA.build(source, 'tuotanto', dest)
    require(sha(raw) == record['manifesti_sha256'], f'{revision}: kiinnitetty manifesti ei täsmää')
    require(LEDGER not in manifest['tiedostot'], 'Painosluettelo kuuluisi julkaisualueeseen')
    return source, manifest


def published(registry, active, target, active_manifest, sources):
    require(set(registry) == {'versio', 'luettelo', 'naytto'} and registry['versio'] == 1, 'Tuntematon julkaisurekisteri')
    ledger = registry['luettelo']
    require(ledger['versio'] == 1 and isinstance(ledger['painokset'], list), 'Tuntematon painosluettelo')
    editions = {row['polku']: row for row in ledger['painokset']}
    paths = set(editions)
    require(FIXED in paths and len(paths) == len(ledger['painokset']) and paths == set(registry['naytto']),
            'Painoksilta puuttuu yksilöivä julkaisunäyttö')
    # Julkaisematon, syrjäytetty ehdokas säilyy vain Gitissä. Sen tavut ja
    # koko luettelo ovat kiinnitetyn aktiivisen puun osia.
    archived = set()
    if LEDGER in active.entries:
        book = json.loads(active.read(LEDGER), object_pairs_hook=unique)
        for row in book['painokset']:
            if row['tila'] != 'syrjaytetty-ehdokas':
                continue
            path = row['polku']
            name = EDITION.fullmatch(path)
            require(name and name[1] and path not in paths | archived and path in active.entries
                    and active.entries[path][0] == '100644' and row['hyvaksynta'] is None
                    and row.get('julkaisu') is None and row['alkupera']['julkaisu'] is None,
                    'Virheellinen syrjäytetty painos')
            data = active.read(path)
            require(data.startswith(b'%PDF-') and sha(data).startswith(name[1])
                    and (sha(data), len(data)) == (row['sha256'], row['tavuja']),
                    'Syrjäytetyn painoksen tavut muuttuivat')
            archived.add(path)
    require(paths | archived == pdf_paths(active.entries) and paths == pdf_paths(active_manifest['tiedostot']),
            'Aktiivinen PDF-joukko ei vastaa julkaisurekisteriä')
    require(pdf_paths(target.entries) <= paths, 'Kohteessa on julkaisematon painos')
    for source in (active, target):
        if LEDGER not in source.entries:
            continue
        require(source.entries[LEDGER][0] == '100644', 'Painosluettelo ei ole tavallinen tiedosto')
        old_ledger = json.loads(source.read(LEDGER), object_pairs_hook=unique)
        if source is active:
            old_ledger['painokset'] = [r for r in old_ledger['painokset'] if r['tila'] != 'syrjaytetty-ehdokas']
            require(old_ledger == ledger, 'Aktiivinen painosluettelo ei vastaa julkaisurekisteriä')
        for row in old_ledger['painokset']:
            require(row['polku'] in editions and all(row[k] == editions[row['polku']][k]
                    for k in ('sha256', 'tavuja', 'alkupera')), 'Painoksen historia on muuttunut')

    for path, row in editions.items():
        name = EDITION.fullmatch(path)
        # Uuden painoksen alkuperä on muuttumaton. Julkaisunäyttö lisätään erilliseen kenttään.
        decision = row['hyvaksynta']
        if path == FIXED:
            approved = text(decision) and text(row['alkupera']['julkaisu'])
        else:
            approved = (isinstance(decision, dict) and text(decision.get('hyvaksyja'))
                        and text(decision.get('paiva')) and text(row.get('julkaisu')))
        require(name and row['tila'] == ('julkaistu-jaadytetty' if path == FIXED else 'julkaistu')
                and approved, f'Painoksen hyväksyntä tai julkaisu puuttuu: {path}')
        evidence = registry['naytto'][path]
        require(set(evidence) == {'manifesti_sha256', 'omistajan_paatos'} and text(evidence['omistajan_paatos']),
                f'Omistajan päätös puuttuu: {path}')
        require(evidence['manifesti_sha256'] in sources, f'Tuntematon julkaisumanifesti: {path}')
        original_source, original = sources[evidence['manifesti_sha256']]
        data = active.read(path)
        info = active_manifest['tiedostot'][path]
        require(data.startswith(b'%PDF-') and active.entries[path][0] == '100644'
                and (row['sha256'], row['tavuja']) == (sha(data), len(data)) == (info['sha256'], info['koko'])
                and (name[1] is None or row['sha256'].startswith(name[1]))
                and original['tiedostot'].get(path) == info
                and original_source.entries.get(path) == active.entries[path], f'Julkaistun PDF:n tavut eivät täsmää: {path}')
        if path in target.entries:
            require(target.entries[path] == active.entries[path], f'Historiallisen PDF:n tavut poikkeavat: {path}')
    return ledger, paths


def blob(data):
    return '100644', 'blob', git('hash-object', '-w', '--stdin', data=data).decode()


def derived_tree(active, target, target_manifest, active_manifest, function, ledger, paths, index):
    # Suojatut työkalut tulevat aktiivisesta versiosta kuten H2:ssa. Julkaisualue ja Functions tulevat
    # kiinnitetystä kohteesta, johon lisätään vain rekisterin PDF:t ja kiinnitetty PDF-reitti.
    def protected(path):
        return on_suojattu(path) and path != CONFIG and not path.startswith('functions/')

    rows = {p: row for p, row in target.entries.items() if not protected(p)}
    rows.update({p: row for p, row in active.entries.items() if protected(p)})
    rows.update({p: active.entries[p] for p in pdf_paths(active.entries)})
    rows[LEDGER] = active.entries[LEDGER] if LEDGER in active.entries else blob(json_bytes(ledger))
    pdf_source, pdf_manifest = function
    if PDF_FUNCTION in rows:
        require((target.commit == HISTORICAL['A′'] and rows[PDF_FUNCTION] == PRIOR_ROUTE)
                or (target.commit == ROUTE_SOURCE and rows[PDF_FUNCTION] == pdf_source.entries[PDF_FUNCTION]),
                'Kohteen PDF-Function poikkeaa kiinnitetystä')
    rows[PDF_FUNCTION] = pdf_source.entries[PDF_FUNCTION]
    pdf_meta = pdf_manifest['functions'][PDF_FUNCTION]
    require(rows[PDF_FUNCTION][0] == '100644' and pdf_meta['reitti'] == '/pdf/*', 'Väärä PDF-Function tai reitti')

    additions = paths - pdf_paths(target_manifest['tiedostot'])
    if additions:
        config = json.loads(target.read(CONFIG), object_pairs_hook=unique)
        config['juuritiedostot'] += sorted(additions)
        rows[CONFIG] = blob(json_bytes(config))
    ordinary(rows)
    git('read-tree', '--empty', index=index)
    git('update-index', '-z', '--index-info', index=index, data=b''.join(
        f'{mode} {oid}\t{path}\0'.encode() for path, (mode, _, oid) in sorted(rows.items())
    ))
    expected = {
        'tiedostot': {**target_manifest['tiedostot'], **{p: active_manifest['tiedostot'][p] for p in paths}},
        'functions': {**target_manifest['functions'], PDF_FUNCTION: pdf_meta},
    }
    return git('write-tree', index=index).decode(), expected


def run(args, work):
    tarkista_git_asetukset(REPO)
    tarkista_tyokalut(REPO, 'HEAD')
    pin = pinned(args.kiinnitys, args.kiinnitys_sha256)
    require(set(pin) == {'versio', 'paatospohja', 'historia', 'kohde', 'aktiivinen', 'pdf_function', 'julkaisut', 'rekisteri_sha256'}
            and pin['versio'] == 1 and text(pin['paatospohja']), 'Palautuksen päätöskiinnitys puuttuu')
    require(HISTORICAL.get(pin['historia']) == pin['kohde']['commit'], 'Tuntematon historiallinen palautuskohde')
    require(pin['pdf_function']['commit'] == ROUTE_SOURCE, 'Tuntematon PDF-Functionin lähde')
    registry = pinned(args.rekisteri, pin['rekisteri_sha256'])
    sources = {}
    directories = {}
    for number, record in enumerate([pin['kohde'], pin['aktiivinen'], pin['pdf_function'], *pin['julkaisut']]):
        digest = record['manifesti_sha256']
        if digest in sources:
            require(sources[digest][0].commit == record['commit']
                    and git('rev-parse', record['commit'] + '^{tree}').decode() == record['puu'], 'Ristiriitainen manifestikiinnitys')
        else:
            directories[digest] = work / str(number)
            sources[digest] = approved_source(record, directories[digest])
    target, target_manifest = sources[pin['kohde']['manifesti_sha256']]
    active, active_manifest = sources[pin['aktiivinen']['manifesti_sha256']]
    function = sources[pin['pdf_function']['manifesti_sha256']]
    ledger, paths = published(registry, active, target, active_manifest, sources)
    tree, expected = derived_tree(active, target, target_manifest, active_manifest, function, ledger, paths, work / 'index')
    message = f'[CF-Pages-Skip] #225 L-1 historiallinen palautuskooste\n\nKiinnitys SHA-256 {args.kiinnitys_sha256}\n'.encode()
    commit = git('commit-tree', tree, '-p', active.commit, data=message).decode()
    if args.ehdokas:
        require(args.ehdokas == commit, 'Ehdokkaan commit tai koko Git-puu poikkeaa johdetusta')
    _, raw = KOKOAJA.build(KOKOAJA.GitSource(commit, REPO), 'tuotanto', work / 'johdettu', expected)
    if args.manifesti:
        require(args.manifesti.read_bytes() == raw, 'Ehdokkaan manifesti poikkeaa johdetusta')

    old, new = directories[pin['aktiivinen']['manifesti_sha256']], work / 'johdettu'
    for tool, flags in (
        ('tarkista-js-versiot.py', [new, '--css', '--vertailu', old]),
        ('vertaa-mediamanifestit.py', ['--vanha', old, '--uusi', new]),
    ):
        result = subprocess.run(python_komento(TOOLS / tool, *flags, '--molemmat-suunnat',
                                 '--tulos-json', str(work / f'{tool}.json')), cwd=REPO, capture_output=True, text=True, env=python_ymparisto())
        require(result.returncode == 0, f'{tool} hylkäsi palautuksen: {result.stdout} {result.stderr}')
    args.tulos.mkdir(parents=True, exist_ok=False)
    for artifact in (new / KOKOAJA.MANIFEST, *sorted(work.glob('*.py.json'))):
        (args.tulos / artifact.name).write_bytes(artifact.read_bytes())
    report = {'commit': commit, 'puu': tree, 'manifesti_sha256': sha(raw), 'kiinnitys_sha256': args.kiinnitys_sha256,
              'rekisteri_sha256': pin['rekisteri_sha256'], 'kohde': target.commit, 'aktiivinen': active.commit,
              'painokset': sorted(paths), 'paatos': pin['paatospohja']}
    (args.tulos / 'palautus.json').write_bytes(json_bytes(report))
    return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--kiinnitys', type=Path, required=True)
    parser.add_argument('--kiinnitys-sha256', required=True, help='Luotetusta omistajan päätöksestä, eri kanavasta kuin syötteet')
    parser.add_argument('--rekisteri', type=Path, required=True)
    parser.add_argument('--ehdokas', help='Tarkista myös annetun ehdokkaan täysi commit')
    parser.add_argument('--manifesti', type=Path, help='Tarkista myös annetun ehdokkaan manifestin tavut')
    parser.add_argument('--tulos', type=Path, required=True)
    args = parser.parse_args()
    if bool(args.ehdokas) != bool(args.manifesti):
        parser.error('--ehdokas ja --manifesti annetaan yhdessä')
    try:
        require(SHA64.fullmatch(args.kiinnitys_sha256), 'Kiinnityksen SHA-256 on virheellinen')
        env = python_ymparisto()
        os.environ.clear()
        os.environ.update(env, GIT_NO_REPLACE_OBJECTS='1')
        with tempfile.TemporaryDirectory(prefix='palautuskooste-') as name:
            print(json.dumps(run(args, Path(name)), ensure_ascii=False))
    except (Keskeytys, ValueError, KeyError, TypeError, OSError, subprocess.CalledProcessError, KOKOAJA.JulkaisuVirhe) as error:
        print(f'Palautus hylättiin: {error}', file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
