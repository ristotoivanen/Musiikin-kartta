#!/usr/bin/env python3
"""Julkaise koottu PDF sisältötiivisteelliseen osoitteeseen ja päivitä linkit (#225 H5).

    python3 tools/pdf/rakenna-pdf.py --out /tmp/musiikin-kartta.pdf
    python3 tools/pdf/versioi-pdf.py /tmp/musiikin-kartta.pdf      # kirjoittaa pdf/musiikin-kartta-<sha256:10>.pdf
    python3 tools/pdf/versioi-pdf.py --tarkista                    # vain luku: testit ja CI
    python3 tools/pdf/versioi-pdf.py --tarkista --vertaa-ref origin/main   # + painosluettelo vain kasvaa

Säännöt:
- Pysyvä osoite pdf/musiikin-kartta.pdf on jäädytetty H:n tavuihin (SHA-256 7294a90d…). Työkalu ei koskaan kirjoita sitä,
  ja --tarkista hylkää muutoksen. Näin vanhat kirjanmerkit ja palautukset eivät koskaan saa eri tavuja samasta URL:sta.
- Uusi sisältö saa uuden nimen. Aiemmin julkaistuja tiiviste-PDF:iä ei poisteta, jotta niihin kopioidut linkit
  toimivat myös myöhemmissä versioissa (L11: ei poistoja).
- Linkit index.html, book/index.html ja README.md sekä julkaisualueen luettelo osoittavat uusimpaan PDF:ään.
- Painosluettelo pdf/painokset.json (KOR4) luettelee jokaisen painoksen täydellä SHA-256:lla, tavumäärällä ja
  alkuperällä. Jokaisen pdf/musiikin-kartta*.pdf-tiedoston on oltava luettelossa ja vastattava sitä tavulleen.
  Luettelo vain kasvaa: --vertaa-ref vaatii, että viitteen jokainen rivi on yhä mukana samoilla polulla,
  tiivisteellä, tavumäärällä ja alkuperällä, ja tiedosto on olemassa. Julkaisuportin L11 pysäyttää lisäksi
  julkaistun painoksen poiston tai muutoksen (tools/julkaisu/vertaa-mediamanifestit.py).
"""
import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
JAADYTETTY = 'pdf/musiikin-kartta.pdf'
JAADYTETTY_SHA256 = '7294a90d39e2e757da3c77f9fbbd9c59cb1bbe46450acb0e9ec82b27e1b40cc2'
NIMI = re.compile(r'^pdf/musiikin-kartta-([0-9a-f]{10})\.pdf$')
LINKKI = re.compile(r'((?:\.\./)?pdf/musiikin-kartta(?:-[0-9a-f]{10})?\.pdf)')
LINKKITIEDOSTOT = ('index.html', 'book/index.html', 'README.md')
ALUE = 'tools/julkaisu/julkaisualue.json'
PAINOKSET = 'pdf/painokset.json'
KAIKKI_PDFT = re.compile(r'^pdf/musiikin-kartta(?:-[0-9a-f]{10})?\.pdf$')
SAILYVAT_KENTAT = ('polku', 'sha256', 'tavuja', 'alkupera')
SYRJAYTETTY = 'syrjaytetty-ehdokas'
JULKAISTUT = {'julkaistu', 'julkaistu-jaadytetty'}


class Virhe(Exception):
    pass


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def tiiviste_pdft(root):
    return sorted(str(p.relative_to(root)) for p in (root / 'pdf').glob('musiikin-kartta-*.pdf'))


def lue_painokset(teksti, kuvaus):
    try:
        data = json.loads(teksti)
    except ValueError:
        raise Virhe(f'{kuvaus}: painosluettelo ei ole JSONia') from None
    if not isinstance(data, dict) or data.get('versio') != 1 or not isinstance(data.get('painokset'), list):
        raise Virhe(f'{kuvaus}: painosluettelon rakenne ei ole odotettu (versio 1, painokset)')
    rivit = {}
    for rivi in data['painokset']:
        if (not isinstance(rivi, dict) or not isinstance(rivi.get('polku'), str)
                or not KAIKKI_PDFT.fullmatch(rivi['polku'])
                or not re.fullmatch(r'[0-9a-f]{64}', str(rivi.get('sha256')))
                or not isinstance(rivi.get('tavuja'), int) or isinstance(rivi.get('tavuja'), bool)
                or not isinstance(rivi.get('alkupera'), dict)):
            raise Virhe(f'{kuvaus}: virheellinen painosrivi {rivi!r:.120}')
        if rivi['polku'] in rivit:
            raise Virhe(f'{kuvaus}: {rivi["polku"]} on luettelossa kahdesti')
        rivit[rivi['polku']] = rivi
    return data, rivit


def tarkista_painokset(root, vertaa_ref=None):
    """Painosluettelo vastaa repon PDF-tiedostoja tavulleen ja (vertaa_ref) on vain kasvanut viitteestä."""
    polku = root / PAINOKSET
    if not polku.is_file():
        raise Virhe(f'{PAINOKSET} puuttuu')
    _, rivit = lue_painokset(polku.read_text(encoding='utf-8'), PAINOKSET)
    tiedostot = sorted([JAADYTETTY] if (root / JAADYTETTY).is_file() else []) + tiiviste_pdft(root)
    luetteloimattomat = [p for p in tiedostot if p not in rivit]
    if luetteloimattomat:
        raise Virhe(f'painosluettelosta puuttuu: {luetteloimattomat}')
    for p, rivi in rivit.items():
        tiedosto = root / p
        if rivi.get('tila') == SYRJAYTETTY and (p == JAADYTETTY or rivi.get('hyvaksynta') is not None
                                               or rivi.get('julkaisu') is not None
                                               or rivi['alkupera'].get('julkaisu') is not None):
            raise Virhe(f'{p}: hyväksyttyä tai julkaistua painosta ei voi syrjäyttää')
        if not tiedosto.is_file():
            raise Virhe(f'{p}: painosluettelon painos puuttuu (painoksia ei saa poistaa)')
        data = tiedosto.read_bytes()
        if sha256(data) != rivi['sha256'] or len(data) != rivi['tavuja']:
            raise Virhe(f'{p}: tiedosto ei vastaa painosluettelon SHA-256:ta tai tavumäärää')
    if rivit.get(JAADYTETTY, {}).get('sha256') != JAADYTETTY_SHA256:
        raise Virhe(f'painosluettelossa on oltava jäädytetty {JAADYTETTY} ({JAADYTETTY_SHA256[:8]}…)')
    if vertaa_ref:
        vanha = subprocess.run(['git', 'show', f'{vertaa_ref}:{PAINOKSET}'], cwd=root, capture_output=True)
        if vanha.returncode != 0:
            raise Virhe(f'{vertaa_ref}: painosluetteloa ei voitu lukea vertailua varten')
        _, vanhat = lue_painokset(vanha.stdout.decode('utf-8'), f'{vertaa_ref}:{PAINOKSET}')
        for p, rivi in vanhat.items():
            if p not in rivit:
                raise Virhe(f'{p}: painos poistettu luettelosta viitteeseen {vertaa_ref} nähden')
            if rivi.get('tila') in JULKAISTUT and rivit[p].get('tila') not in JULKAISTUT:
                raise Virhe(f'{p}: julkaistua painosta ei voi palauttaa ehdokastilaan')
            muuttuneet = [k for k in SAILYVAT_KENTAT if rivit[p].get(k) != rivi.get(k)]
            if muuttuneet:
                raise Virhe(f'{p}: painosluettelon kenttiä {muuttuneet} muutettu viitteeseen {vertaa_ref} nähden')
    return rivit


def linkit(root):
    out = {}
    for name in LINKKITIEDOSTOT:
        text = (root / name).read_text(encoding='utf-8')
        out[name] = sorted(set(m.group(1).removeprefix('../') for m in LINKKI.finditer(text)))
    return out


def tarkista(root=ROOT, vertaa_ref=None):
    """Palauttaa uusimman tiiviste-PDF:n polun; Virhe, jos jokin sääntö ei täyty."""
    if sha256((root / JAADYTETTY).read_bytes()) != JAADYTETTY_SHA256:
        raise Virhe(f'{JAADYTETTY} on jäädytetty H:n tavuihin; sen sisältö muuttui')
    pdft = tiiviste_pdft(root)
    if not pdft:
        raise Virhe('tiiviste-PDF puuttuu')
    for path in pdft:
        m = NIMI.match(path)
        if not m or not sha256((root / path).read_bytes()).startswith(m.group(1)):
            raise Virhe(f'{path}: nimi ei vastaa sisällön SHA-256:ta')
    kaytossa = {p for paths in linkit(root).values() for p in paths}
    if len(kaytossa) != 1 or not NIMI.match(next(iter(kaytossa))):
        raise Virhe(f'linkkien on osoitettava yhteen tiiviste-PDF:ään: {sorted(kaytossa)}')
    uusin = next(iter(kaytossa))
    if uusin not in pdft:
        raise Virhe(f'linkitettyä PDF:ää {uusin} ei ole')
    puuttuu = [name for name, paths in linkit(root).items() if paths != [uusin]]
    if puuttuu:
        raise Virhe(f'linkki puuttuu tiedostosta: {puuttuu}')
    alue = json.loads((root / ALUE).read_text(encoding='utf-8'))
    juuri = alue['juuritiedostot']
    rivit = tarkista_painokset(root, vertaa_ref)
    arkistoidut = {path for path, row in rivit.items() if row.get('tila') == SYRJAYTETTY}
    if uusin in arkistoidut or arkistoidut.intersection(juuri):
        raise Virhe('syrjäytettyä ehdokasta ei linkitetä eikä oteta julkaisualueeseen')
    if JAADYTETTY not in juuri or any(p not in juuri and p not in arkistoidut for p in pdft):
        raise Virhe('julkaisualueesta puuttuu jäädytetty tai tiiviste-PDF (aiempia ei saa poistaa)')
    return uusin


def versioi(lahde, root=ROOT):
    data = Path(lahde).read_bytes()
    if not data.startswith(b'%PDF-'):
        raise Virhe(f'{lahde} ei ole PDF')
    digest = sha256(data)
    if digest == JAADYTETTY_SHA256:
        raise Virhe('sisältö on jäädytetyn PDF:n sisältö; uutta versiota ei tarvita')
    uusi = f'pdf/musiikin-kartta-{digest[:10]}.pdf'
    target = root / uusi
    if target.exists() and target.read_bytes() != data:
        raise Virhe(f'{uusi} on olemassa eri sisällöllä (tiivisteen etuliitteen törmäys)')
    target.write_bytes(data)
    for name in LINKKITIEDOSTOT:
        path = root / name
        text = path.read_text(encoding='utf-8')
        prefix = '../' if name.startswith('book/') else ''
        path.write_text(LINKKI.sub(lambda m: prefix + uusi if m.group(1).startswith(prefix) else m.group(1), text),
                        encoding='utf-8')
    alue_path = root / ALUE
    alue = json.loads(alue_path.read_text(encoding='utf-8'))
    if uusi not in alue['juuritiedostot']:
        alue['juuritiedostot'].append(uusi)
        alue_path.write_text(json.dumps(alue, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    luettelo_path = root / PAINOKSET
    luettelo, rivit = lue_painokset(luettelo_path.read_text(encoding='utf-8'), PAINOKSET)
    if uusi not in rivit:
        epoch = os.environ.get('SOURCE_DATE_EPOCH')
        luettelo['painokset'].append({
            'polku': uusi, 'sha256': digest, 'tavuja': len(data), 'sivuja': None,
            'alkupera': {'source_date_epoch': int(epoch) if epoch and epoch.isdigit() else None,
                         'koontiymparisto': None, 'toistettava': None},
            'tila': 'uusi-katselmoimaton', 'hyvaksynta': None})
        luettelo_path.write_text(json.dumps(luettelo, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    tarkista(root)
    return uusi


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument('pdf', nargs='?', type=Path, help='rakenna-pdf.py:n koostama PDF')
    parser.add_argument('--tarkista', action='store_true', help='vain luku: tarkista säännöt')
    parser.add_argument('--vertaa-ref', help='Git-viite, johon nähden painosluettelon on vain kasvettava')
    parser.add_argument('--juuri', type=Path, default=ROOT, help=argparse.SUPPRESS)
    args = parser.parse_args(argv)
    if args.tarkista == bool(args.pdf):
        parser.error('anna joko PDF tai --tarkista')
    try:
        if args.vertaa_ref and not args.tarkista:
            parser.error('--vertaa-ref vain --tarkista-tilassa')
        print(tarkista(args.juuri, args.vertaa_ref) if args.tarkista else versioi(args.pdf, args.juuri))
    except (Virhe, OSError, KeyError, ValueError) as error:
        print(f'PDF-VERSIOINTI HYLÄTTY: {error}', file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
