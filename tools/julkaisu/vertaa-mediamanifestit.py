#!/usr/bin/env python3
"""L11: median välimuistieheys – kahden julkaisun manifestien vertailu (#225).

    python3 tools/julkaisu/vertaa-mediamanifestit.py --vanha <artefakti|manifesti> --uusi <artefakti|manifesti>
        [--poikkeukset tools/julkaisu/julkaisusuojat-poikkeukset.json] [--hylkaa-poistot] [--tulos-json tulos.json]

Selain ja Cloudflare säilyttävät median URL:n mukaan, ja ääni sekä PDF ladataan usein Range-pyynnöin.
Jos samassa URL:ssä on uusi sisältö, selain voi yhdistää vanhan version välimuistissa olevia tavualueita
uuden version tavuihin. Siksi tarkistin hylkää jokaisen median, jonka polku on molemmissa julkaisuissa
ja jonka SHA-256 on muuttunut. Ainoa ohitus on omistajan kirjaama poikkeus, joka kiinnittää polun sekä
vanhan ja uuden sisällön tiivisteen.

Media: ääni (mp3, ogg, oga, opus, wav, aac, m4a, flac), kuvat (svg, png, jpg, jpeg, webp, gif, avif, ico),
video (mp4, webm) ja PDF. Uudet tiedostot raportoidaan huomioina. Poistuneet raportoidaan varoituksina,
ja --hylkaa-poistot tekee niistä hylkäyksen. Palautuksessa vertaa myös suuntaan uusi -> vanha.

Hakemistosyötteen tiedostot verrataan sen julkaisu-manifesti.json:iin, jos se on mukana.
Tulos: exit 0 HYVÄKSYTTY, 1 HYLÄTTY, 2 KESKEYTYI. JSON-raportti tulostetaan stdoutiin.
"""

import argparse
import sys
from pathlib import Path, PurePosixPath

sys.path.insert(0, str(Path(__file__).resolve().parent))
from suojat_yhteiset import (HYLATTY, HYVAKSYTTY, KESKEYTYI, Artefakti, Keskeytys, Poikkeukset,  # noqa: E402
                             tulosta)

AUDIO = {'.mp3', '.ogg', '.oga', '.opus', '.wav', '.aac', '.m4a', '.flac'}
IMAGE = {'.svg', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif', '.ico'}
VIDEO = {'.mp4', '.webm'}
DOCUMENT = {'.pdf'}
MEDIA = AUDIO | IMAGE | VIDEO | DOCUMENT


def laji(path):
    suffix = PurePosixPath(path).suffix.lower()
    if suffix in AUDIO:
        return 'ääni'
    if suffix in IMAGE:
        return 'kuva'
    if suffix in VIDEO:
        return 'video'
    if suffix in DOCUMENT:
        return 'pdf'
    return None


def vertaa(vanha, uusi, poikkeukset, hylkaa_poistot=False):
    virheet, varoitukset, huomiot = [], [], []
    tilasto = {'vanhan_media': 0, 'uuden_media': 0, 'ennallaan': 0, 'muuttunut': 0, 'poikkeus': 0, 'uusi': 0,
               'poistunut': 0}
    old = {p: s for p, s in vanha.tiedostot.items() if laji(p)}
    new = {p: s for p, s in uusi.tiedostot.items() if laji(p)}
    tilasto['vanhan_media'], tilasto['uuden_media'] = len(old), len(new)
    lower_old = {p.lower(): p for p in old}
    for path in sorted(set(old) & set(new)):
        a, b = vanha.sha(path), uusi.sha(path)
        if a == b:
            tilasto['ennallaan'] += 1
            continue
        tilasto['muuttunut'] += 1
        item = poikkeukset.hae(path, uusi_sha=b, vanha_sha=a)
        entry = {'laji': 'sama-url-muuttunut', 'polku': path, 'media': laji(path), 'vanha_sha256': a, 'uusi_sha256': b}
        if item:
            tilasto['poikkeus'] += 1
            huomiot.append({**entry, 'poikkeus': item['tunniste'],
                            'selitys': f'{path}: muuttunut, hyväksytty poikkeuksella {item["tunniste"]}'})
            continue
        virheet.append({**entry, 'selitys': f'{path}: sama URL, eri sisältö ({laji(path)}); vaihda URL '
                                            '(uusi tiedostonimi tai versio) tai kirjaa omistajan poikkeus'})
    for path in sorted(set(new) - set(old)):
        tilasto['uusi'] += 1
        twin = lower_old.get(path.lower())
        if twin:
            varoitukset.append({'laji': 'kirjainkoko-muuttunut', 'polku': path, 'media': laji(path),
                                'selitys': f'{path}: vain kirjainkoko eroaa vanhasta {twin}'})
        huomiot.append({'laji': 'uusi', 'polku': path, 'media': laji(path), 'selitys': f'{path}: uusi tiedosto'})
    for path in sorted(set(old) - set(new)):
        tilasto['poistunut'] += 1
        entry = {'laji': 'poistunut', 'polku': path, 'media': laji(path),
                 'selitys': f'{path}: poistunut; auki olevat vanhat sivut saavat 404:n tai SPA-paluun'}
        (virheet if hylkaa_poistot else varoitukset).append(entry)
    for tunniste in poikkeukset.kayttamattomat():
        virheet.append({'laji': 'kayttamaton-poikkeus', 'polku': None,
                        'selitys': f'poikkeus {tunniste} ei vastannut yhtään muutosta: poista tai päivitä se'})
    return virheet, varoitukset, huomiot, tilasto


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--vanha', required=True, help='edellinen julkaisu: artefakti tai manifesti')
    parser.add_argument('--uusi', required=True, help='tarkistettava julkaisu: artefakti tai manifesti')
    parser.add_argument('--poikkeukset', help='julkaisusuojat-poikkeukset.json')
    parser.add_argument('--hylkaa-poistot', action='store_true', help='poistunut media on hylkäys')
    parser.add_argument('--tulos-json', help='kirjoita raportti myös tiedostoon')
    args = parser.parse_args(argv)
    raportti = {'tarkistin': 'L11', 'vanha': args.vanha, 'uusi': args.uusi}
    try:
        vanha = Artefakti(args.vanha)
        uusi = Artefakti(args.uusi)
        ongelmat = vanha.varmista_manifesti()
        if ongelmat:
            raise Keskeytys('vanha artefakti ei vastaa omaa manifestiaan: ' + '; '.join(ongelmat[:3]))
        poikkeukset = Poikkeukset(args.poikkeukset, 'L11')
        virheet, varoitukset, huomiot, tilasto = vertaa(vanha, uusi, poikkeukset, args.hylkaa_poistot)
        for ongelma in uusi.varmista_manifesti():
            virheet.insert(0, {'laji': 'artefakti-ei-vastaa-manifestia', 'polku': None, 'selitys': ongelma})
        raportti.update(tulos='HYLÄTTY' if virheet else 'HYVÄKSYTTY',
                        vanha_commit=(vanha.manifesti or {}).get('commit'),
                        uusi_commit=(uusi.manifesti or {}).get('commit'),
                        tilasto=tilasto, virheet=virheet, varoitukset=varoitukset, huomiot=huomiot[:500],
                        poikkeukset_kaytetty=sorted(poikkeukset.kaytetyt))
        code = HYLATTY if virheet else HYVAKSYTTY
    except Keskeytys as error:
        raportti.update(tulos='KESKEYTYI', syy=str(error))
        code = KESKEYTYI
    except Exception as error:  # odottamaton virhe ei saa näyttää hyväksynnältä
        raportti.update(tulos='KESKEYTYI', syy=f'odottamaton {type(error).__name__}: {error}')
        code = KESKEYTYI
    tulosta(raportti, args.tulos_json)
    return code


if __name__ == '__main__':
    raise SystemExit(main())
