#!/usr/bin/env python3
"""Julkaise koottu PDF sisältötiivisteelliseen osoitteeseen ja päivitä linkit (#225 H5).

    python3 tools/pdf/rakenna-pdf.py --out /tmp/musiikin-kartta.pdf
    python3 tools/pdf/versioi-pdf.py /tmp/musiikin-kartta.pdf      # kirjoittaa pdf/musiikin-kartta-<sha256:10>.pdf
    python3 tools/pdf/versioi-pdf.py --tarkista                    # vain luku: testit ja CI

Säännöt:
- Pysyvä osoite pdf/musiikin-kartta.pdf on jäädytetty H:n tavuihin (SHA-256 7294a90d…). Työkalu ei koskaan kirjoita sitä,
  ja --tarkista hylkää muutoksen. Näin vanhat kirjanmerkit ja palautukset eivät koskaan saa eri tavuja samasta URL:sta.
- Uusi sisältö saa uuden nimen. Aiemmin julkaistuja tiiviste-PDF:iä ei poisteta, jotta niihin kopioidut linkit
  toimivat myös myöhemmissä versioissa (L11: ei poistoja).
- Linkit index.html, book/index.html ja README.md sekä julkaisualueen luettelo osoittavat uusimpaan PDF:ään.
"""
import argparse
import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
JAADYTETTY = 'pdf/musiikin-kartta.pdf'
JAADYTETTY_SHA256 = '7294a90d39e2e757da3c77f9fbbd9c59cb1bbe46450acb0e9ec82b27e1b40cc2'
NIMI = re.compile(r'^pdf/musiikin-kartta-([0-9a-f]{10})\.pdf$')
LINKKI = re.compile(r'((?:\.\./)?pdf/musiikin-kartta(?:-[0-9a-f]{10})?\.pdf)')
LINKKITIEDOSTOT = ('index.html', 'book/index.html', 'README.md')
ALUE = 'tools/julkaisu/julkaisualue.json'


class Virhe(Exception):
    pass


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def tiiviste_pdft(root):
    return sorted(str(p.relative_to(root)) for p in (root / 'pdf').glob('musiikin-kartta-*.pdf'))


def linkit(root):
    out = {}
    for name in LINKKITIEDOSTOT:
        text = (root / name).read_text(encoding='utf-8')
        out[name] = sorted(set(m.group(1).removeprefix('../') for m in LINKKI.finditer(text)))
    return out


def tarkista(root=ROOT):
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
    if JAADYTETTY not in juuri or any(p not in juuri for p in pdft):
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
    tarkista(root)
    return uusi


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument('pdf', nargs='?', type=Path, help='rakenna-pdf.py:n koostama PDF')
    parser.add_argument('--tarkista', action='store_true', help='vain luku: tarkista säännöt')
    parser.add_argument('--juuri', type=Path, default=ROOT, help=argparse.SUPPRESS)
    args = parser.parse_args(argv)
    if args.tarkista == bool(args.pdf):
        parser.error('anna joko PDF tai --tarkista')
    try:
        print(tarkista(args.juuri) if args.tarkista else versioi(args.pdf, args.juuri))
    except (Virhe, OSError, KeyError, ValueError) as error:
        print(f'PDF-VERSIOINTI HYLÄTTY: {error}', file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
