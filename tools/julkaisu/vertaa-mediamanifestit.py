#!/usr/bin/env python3
"""L11: median välimuistieheys – kahden julkaisun manifestien vertailu (#225).

    python3 tools/julkaisu/vertaa-mediamanifestit.py --vanha <artefakti|manifesti> --uusi <artefakti|manifesti>
        [--molemmat-suunnat] [--poikkeukset tools/julkaisu/julkaisusuojat-poikkeukset.json] [--hylkaa-poistot]
        [--tulos-json tulos.json]

Selain ja Cloudflare säilyttävät median URL:n mukaan, ja ääni sekä PDF ladataan usein Range-pyynnöin.
Jos samassa URL:ssä on uusi sisältö, selain voi yhdistää vanhan version välimuistissa olevia tavualueita
uuden version tavuihin. Siksi tarkistin hylkää jokaisen median, jonka polku on molemmissa julkaisuissa
ja jonka SHA-256 on muuttunut. Ainoa ohitus on omistajan kirjaama poikkeus, joka kiinnittää polun sekä
vanhan ja uuden sisällön tiivisteen.

Media: ääni (mp3, ogg, oga, opus, wav, aac, m4a, flac), kuvat (svg, png, jpg, jpeg, webp, gif, avif, ico),
video (mp4, webm) ja PDF. Uudet tiedostot raportoidaan huomioina. Poistuneet raportoidaan varoituksina,
ja --hylkaa-poistot tekee niistä hylkäyksen (vain julkaisusuunnassa).

--molemmat-suunnat tarkistaa samalla ajolla julkaisun (vanha -> uusi) ja palautuksen (uusi -> vanha).
Silloin jokaisen L11-poikkeuksen on tultava käytetyksi jommassakummassa suunnassa. Yhden suunnan ajossa
vastakkaisen suunnan poikkeus on passiivinen huomio; muut käyttämättömät poikkeukset hylkäävät.
Julkaisuportti käyttää aina molempia suuntia.

Säilytettävät PDF-painokset (KOR4, docs/julkaisu/pdf-versiointi.md säännöt 1–3): jokainen edellisessä
julkaisussa ollut `pdf/musiikin-kartta.pdf` (jäädytetty pysyvä osoite) ja `pdf/musiikin-kartta-<10 hex>.pdf`
(sisältötiivisteinen painos) on oltava uudessa julkaisussa samoilla tavuilla. Poisto tai muutos on julkaisu-
suunnassa aina hylkäys: --hylkaa-poistot ei vaikuta siihen, eikä L11-poikkeus ohita sitä. Muiden tiedostojen
poisto- ja poikkeuskäytäntö on ennallaan. Palautussuunnassa (uusi -> vanha) uudemmat painokset saavat puuttua
(dokumentoitu H-rajoitus), mutta saman polun muuttunut sisältö hylätään kuten muulla medialla.

Hakemistosyötteen tiedostot verrataan sen julkaisu-manifesti.json:iin, jos se on mukana.
Tulos: exit 0 HYVÄKSYTTY, 1 HYLÄTTY, 2 KESKEYTYI. JSON-raportti tulostetaan stdoutiin.
"""

import argparse
import re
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
SAILYTETTAVA_PDF = re.compile(r'pdf/musiikin-kartta(?:-[0-9a-f]{10})?\.pdf')


def sailytettava(path):
    return bool(SAILYTETTAVA_PDF.fullmatch(path))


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


def vertaa(vanha, uusi, poikkeukset, hylkaa_poistot=False, suunta='julkaisu'):
    """Vertaa yhteen suuntaan. Käyttämättömät poikkeukset arvioidaan erikseen (Poikkeukset.luokittele)."""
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
        entry = {'laji': 'sama-url-muuttunut', 'suunta': suunta, 'polku': path, 'media': laji(path),
                 'vanha_sha256': a, 'uusi_sha256': b}
        if suunta == 'julkaisu' and sailytettava(path):
            virheet.append({**entry, 'laji': 'sailytettava-pdf-muuttunut',
                            'selitys': f'{suunta}: {path}: julkaistu PDF-painos on säilytettävä samoilla tavuilla; '
                                       'muutosta ei voi hyväksyä poikkeuksella (uusi painos = uusi tiivisteosoite)'})
            continue
        item = poikkeukset.hae(path, uusi_sha=b, vanha_sha=a)
        if item:
            tilasto['poikkeus'] += 1
            huomiot.append({**entry, 'poikkeus': item['tunniste'],
                            'selitys': f'{suunta}: {path}: muuttunut, hyväksytty poikkeuksella {item["tunniste"]}'})
            continue
        virheet.append({**entry, 'selitys': f'{suunta}: {path}: sama URL, eri sisältö ({laji(path)}); vaihda URL '
                                            '(uusi tiedostonimi tai versio) tai kirjaa omistajan poikkeus'})
    for path in sorted(set(new) - set(old)):
        tilasto['uusi'] += 1
        twin = lower_old.get(path.lower())
        if twin:
            varoitukset.append({'laji': 'kirjainkoko-muuttunut', 'suunta': suunta, 'polku': path, 'media': laji(path),
                                'selitys': f'{suunta}: {path}: vain kirjainkoko eroaa vanhasta {twin}'})
        huomiot.append({'laji': 'uusi', 'suunta': suunta, 'polku': path, 'media': laji(path),
                        'selitys': f'{suunta}: {path}: uusi tiedosto'})
    for path in sorted(set(old) - set(new)):
        tilasto['poistunut'] += 1
        entry = {'laji': 'poistunut', 'suunta': suunta, 'polku': path, 'media': laji(path),
                 'selitys': f'{suunta}: {path}: poistunut; auki olevat vanhat sivut saavat 404:n tai SPA-paluun'}
        if suunta == 'julkaisu' and sailytettava(path):
            virheet.append({**entry, 'laji': 'sailytettava-pdf-poistunut',
                            'selitys': f'{suunta}: {path}: julkaistu PDF-painos on säilytettävä; poisto on aina hylkäys'})
            continue
        (virheet if hylkaa_poistot else varoitukset).append(entry)
    return virheet, varoitukset, huomiot, tilasto


def _lookup(artefakti):
    return lambda path: artefakti.sha(path) if path in artefakti.tiedostot else None


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--vanha', required=True, help='edellinen julkaisu: artefakti tai manifesti')
    parser.add_argument('--uusi', required=True, help='tarkistettava julkaisu: artefakti tai manifesti')
    parser.add_argument('--poikkeukset', help='julkaisusuojat-poikkeukset.json')
    parser.add_argument('--molemmat-suunnat', action='store_true', help='tarkista myös palautus uusi -> vanha')
    parser.add_argument('--hylkaa-poistot', action='store_true', help='poistunut media on hylkäys (julkaisusuunta)')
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
        eheys = uusi.varmista_manifesti()
        if eheys and args.molemmat_suunnat:
            raise Keskeytys('uusi artefakti ei vastaa omaa manifestiaan, joten palautussuuntaa ei voi verrata: '
                            + '; '.join(eheys[:3]))
        virheet, varoitukset, huomiot, tilasto = vertaa(vanha, uusi, poikkeukset, args.hylkaa_poistot)
        tilastot = {'julkaisu': tilasto}
        suunnat = [(_lookup(vanha), _lookup(uusi))]
        if args.molemmat_suunnat:
            v2, w2, h2, t2 = vertaa(uusi, vanha, poikkeukset, False, suunta='palautus')
            virheet += v2
            varoitukset += w2
            huomiot += h2
            tilastot['palautus'] = t2
            suunnat.append((_lookup(uusi), _lookup(vanha)))
        p_virheet, p_huomiot = poikkeukset.luokittele(suunnat)
        virheet += p_virheet
        huomiot = p_huomiot + huomiot
        for ongelma in eheys:
            virheet.insert(0, {'laji': 'artefakti-ei-vastaa-manifestia', 'polku': None, 'selitys': ongelma})
        raportti.update(tulos='HYLÄTTY' if virheet else 'HYVÄKSYTTY',
                        suunnat=list(tilastot),
                        vanha_commit=(vanha.manifesti or {}).get('commit'),
                        uusi_commit=(uusi.manifesti or {}).get('commit'),
                        tilasto=tilasto, tilastot=tilastot, virheet=virheet, varoitukset=varoitukset,
                        huomiot=huomiot[:500], poikkeukset_kaytetty=sorted(poikkeukset.kaytetyt))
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
