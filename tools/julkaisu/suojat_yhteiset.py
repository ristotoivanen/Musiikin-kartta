"""Julkaisusuojien (L6, L11) yhteiset osat: manifestit, artefaktit, poikkeukset ja tulosraportti.

Vain Pythonin vakiokirjasto. Moduulia käyttävät tarkista-js-versiot.py ja vertaa-mediamanifestit.py.

Tulokoodit ovat samat kuin tarkista-julkaisu.py:ssä:
  0 = HYVÄKSYTTY, 1 = HYLÄTTY (poikkeama), 2 = KESKEYTYI (syötettä ei voitu tarkistaa luotettavasti).
Molemmat nollasta poikkeavat ovat hylkäyksiä.
"""

import hashlib
import json
import re
import sys
from datetime import date
from pathlib import Path

MANIFEST = 'julkaisu-manifesti.json'
HYVAKSYTTY, HYLATTY, KESKEYTYI = 0, 1, 2
SHA256 = re.compile(r'^[0-9a-f]{64}$')
POIKKEUS_AVAIMET = {
    'tunniste', 'tarkistin', 'polku', 'vanha_sha256', 'uusi_sha256', 'ulkoinen', 'syy', 'hyvaksyja', 'hyvaksytty',
    'julkaisu',
}
PAKOLLISET = {'tunniste', 'tarkistin', 'polku', 'syy', 'hyvaksyja', 'hyvaksytty'}


class Keskeytys(Exception):
    """Syöte puuttuu, on virheellinen tai epäluotettava: tarkistusta ei voitu tehdä."""


def sha256(data):
    return hashlib.sha256(data).hexdigest()


class Artefakti:
    """Julkaisualue hakemistona tai pelkkänä manifestina.

    tiedostot: polku -> sha256. Hakemistosta luetaan tavut vain pyydettäessä (bytes()).
    Jos hakemistossa on julkaisu-manifesti.json, tiedostojen on vastattava sitä täsmälleen.
    """

    def __init__(self, polku, manifesti=None):
        self.polku = Path(polku)
        self.hakemisto = None
        self.manifesti = None
        self._tavut = {}
        if self.polku.is_dir():
            self.hakemisto = self.polku
            self.tiedostot = {}
            for path in sorted(self.polku.rglob('*')):
                if path.is_symlink():
                    raise Keskeytys(f'{path}: symlinkki artefaktissa')
                if path.is_file():
                    rel = path.relative_to(self.polku).as_posix()
                    if rel != MANIFEST:
                        self.tiedostot[rel] = None
            own = self.polku / MANIFEST
            if manifesti is None and own.is_file():
                manifesti = own
        elif self.polku.is_file():
            manifesti = self.polku
        else:
            raise Keskeytys(f'{polku}: ei hakemistoa eikä manifestia')
        if manifesti is not None:
            self.manifesti = lue_manifesti(manifesti)
        if self.hakemisto is None:
            self.tiedostot = {p: m['sha256'] for p, m in self.manifesti['tiedostot'].items()}

    def bytes(self, path):
        if self.hakemisto is None:
            raise Keskeytys(f'{path}: sisältöä ei ole, koska syöte on pelkkä manifesti')
        if path not in self._tavut:
            self._tavut[path] = (self.hakemisto / path).read_bytes()
        return self._tavut[path]

    def sha(self, path):
        if self.tiedostot.get(path) is None:
            self.tiedostot[path] = sha256(self.bytes(path))
        return self.tiedostot[path]

    def varmista_manifesti(self):
        """Palauttaa poikkeamat hakemiston ja manifestin välillä (tyhjä = vastaavat)."""
        if self.hakemisto is None or self.manifesti is None:
            return []
        odotettu = self.manifesti['tiedostot']
        ongelmat = []
        for path in sorted(set(odotettu) - set(self.tiedostot)):
            ongelmat.append(f'{path}: manifestissa, mutta puuttuu artefaktista')
        for path in sorted(set(self.tiedostot) - set(odotettu)):
            ongelmat.append(f'{path}: artefaktissa, mutta puuttuu manifestista')
        for path in sorted(set(odotettu) & set(self.tiedostot)):
            if self.sha(path) != odotettu[path].get('sha256'):
                ongelmat.append(f'{path}: sha256 ei vastaa manifestia')
        if self.manifesti.get('tiedostoja') not in (None, len(odotettu)):
            ongelmat.append('manifestin tiedostoja-kenttä ei vastaa tiedostoluetteloa')
        return ongelmat

    def kuvaus(self):
        commit = (self.manifesti or {}).get('commit')
        return f'{self.polku}' + (f' (commit {commit})' if commit else '')


def lue_manifesti(path):
    try:
        data = json.loads(Path(path).read_text(encoding='utf-8'))
    except (OSError, UnicodeDecodeError, json.JSONDecodeError) as error:
        raise Keskeytys(f'{path}: manifestia ei voi lukea: {error}')
    tiedostot = data.get('tiedostot') if isinstance(data, dict) else None
    if not isinstance(tiedostot, dict) or not tiedostot:
        raise Keskeytys(f'{path}: manifestista puuttuu tiedostot-osio')
    for polku, meta in tiedostot.items():
        if not isinstance(meta, dict) or not SHA256.match(str(meta.get('sha256', ''))):
            raise Keskeytys(f'{path}: {polku}: virheellinen sha256')
    return data


class Poikkeukset:
    """Omistajan hyväksymät, tarkasti rajatut poikkeukset yhdelle tarkistimelle.

    Jokainen poikkeus kiinnittää polun ja sisällön (sha256), joten se ei kata myöhempää muutosta.
    Käyttämätön poikkeus on hylkäys, jotta luettelo pysyy ajantasaisena.
    """

    def __init__(self, path, tarkistin):
        self.tarkistin = tarkistin
        self.kaikki = []
        self.kaytetyt = set()
        if path is None:
            return
        try:
            data = json.loads(Path(path).read_text(encoding='utf-8'))
        except (OSError, UnicodeDecodeError, json.JSONDecodeError) as error:
            raise Keskeytys(f'{path}: poikkeustiedostoa ei voi lukea: {error}')
        if not isinstance(data, dict) or data.get('versio') != 1 or not isinstance(data.get('poikkeukset'), list):
            raise Keskeytys(f'{path}: odotettiin {{"versio": 1, "poikkeukset": [...]}}')
        if set(data) - {'versio', 'kuvaus', 'poikkeukset'}:
            raise Keskeytys(f'{path}: tuntemattomat avaimet {sorted(set(data) - {"versio", "kuvaus", "poikkeukset"})}')
        nahdyt = set()
        for item in data['poikkeukset']:
            if not isinstance(item, dict):
                raise Keskeytys(f'{path}: poikkeus ei ole objekti')
            tunniste = item.get('tunniste')
            vika = tarkista_poikkeus(item)
            if vika:
                raise Keskeytys(f'{path}: poikkeus {tunniste!r}: {vika}')
            if tunniste in nahdyt:
                raise Keskeytys(f'{path}: tunniste {tunniste!r} toistuu')
            nahdyt.add(tunniste)
            if item['tarkistin'] == tarkistin:
                self.kaikki.append(item)

    def hae(self, polku, uusi_sha=None, vanha_sha=None, ulkoinen=False):
        """Palauttaa täsmälleen sopivan poikkeuksen tai None."""
        for item in self.kaikki:
            if item['polku'] != polku or bool(item.get('ulkoinen')) != ulkoinen:
                continue
            if not ulkoinen and item.get('uusi_sha256') != uusi_sha:
                continue
            if 'vanha_sha256' in item and item['vanha_sha256'] != vanha_sha:
                continue
            self.kaytetyt.add(item['tunniste'])
            return item
        return None

    def kayttamattomat(self):
        return [item['tunniste'] for item in self.kaikki if item['tunniste'] not in self.kaytetyt]

    def luokittele(self, suunnat):
        """Arvioi käyttämättömät poikkeukset ajon jälkeen (JS-AUD-02).

        suunnat: lista (vanha, uusi) -funktiopareja, jotka palauttavat polun sha256:n tai Nonen; yksi pari
        kutakin tässä ajossa tarkistettua vertailusuuntaa kohden.

        Yhden suunnan ajossa vastakkaisen suunnan poikkeus (hyväksytty sisältö on vertailun vanhalla puolella)
        ei ole aktiivinen: se raportoidaan huomiona eikä hylkää. Kaikki muut käyttämättömät poikkeukset
        (väärä tiiviste, puuttuva polku, ei muutosta, ulkoinen osoite ilman viitettä) hylkäävät. Kun ajossa
        tarkistetaan molemmat suunnat, jokaisen poikkeuksen on tultava käytetyksi jommassakummassa.
        Palauttaa (virheet, huomiot).
        """
        virheet, huomiot = [], []
        for item in self.kaikki:
            tunniste = item['tunniste']
            if tunniste in self.kaytetyt:
                continue
            if len(suunnat) == 1 and not item.get('ulkoinen') and _vastasuunta(item, *suunnat[0]):
                huomiot.append({'laji': 'vastasuunnan-poikkeus', 'polku': item['polku'], 'poikkeus': tunniste,
                                'selitys': f'poikkeus {tunniste} koskee vastakkaista suuntaa; ei aktiivinen tässä '
                                           'vertailussa (tarkista molemmat suunnat yhdessä: --molemmat-suunnat)'})
                continue
            virheet.append({'laji': 'kayttamaton-poikkeus', 'polku': item['polku'], 'poikkeus': tunniste,
                            'selitys': f'poikkeus {tunniste} ei vastannut yhtään havaintoa: '
                                       f'{_syy(item, suunnat)}; poista tai päivitä se'})
        return virheet, huomiot


def _vastasuunta(item, vanha, uusi):
    polku = item['polku']
    if vanha(polku) != item['uusi_sha256']:
        return False
    return 'vanha_sha256' not in item or uusi(polku) == item['vanha_sha256']


def _syy(item, suunnat):
    if item.get('ulkoinen'):
        return 'ulkoista osoitetta ei viitattu'
    polku = item['polku']
    osat = []
    for vanha, uusi in suunnat:
        a, b = vanha(polku), uusi(polku)
        if a is None and b is None:
            osat.append('polkua ei ole kummassakaan julkaisussa')
        elif b != item['uusi_sha256']:
            osat.append(f'uusi sisältö {str(b)[:12]} ≠ poikkeuksen {item["uusi_sha256"][:12]}')
        elif 'vanha_sha256' in item and a != item['vanha_sha256']:
            osat.append(f'vanha sisältö {str(a)[:12]} ≠ poikkeuksen {item["vanha_sha256"][:12]}')
        else:
            osat.append('sisältö vastaa, mutta poikkeusta ei tarvittu')
    return '; '.join(osat)


def tarkista_poikkeus(item):
    tuntemattomat = set(item) - POIKKEUS_AVAIMET
    if tuntemattomat:
        return f'tuntemattomat avaimet {sorted(tuntemattomat)}'
    puuttuvat = PAKOLLISET - set(item)
    if puuttuvat:
        return f'pakolliset avaimet puuttuvat {sorted(puuttuvat)}'
    if item['tarkistin'] not in ('L6', 'L11'):
        return 'tarkistin on L6 tai L11'
    for key in ('tunniste', 'polku', 'syy', 'hyvaksyja'):
        if not isinstance(item[key], str) or not item[key].strip():
            return f'{key} on tyhjä'
    if len(item['syy'].strip()) < 20:
        return 'syy on liian lyhyt: kirjaa peruste'
    try:
        date.fromisoformat(item['hyvaksytty'])
    except (TypeError, ValueError):
        return 'hyvaksytty ei ole päivämäärä VVVV-KK-PP'
    if item.get('ulkoinen'):
        if item['tarkistin'] != 'L6' or not re.match(r'^https://[^/\s]+/\S*$', item['polku']):
            return 'ulkoinen poikkeus koskee vain L6:ta ja täyttä https-osoitetta'
        if 'uusi_sha256' in item or 'vanha_sha256' in item:
            return 'ulkoiselle resurssille ei kirjata tiivistettä'
        return None
    if not SHA256.match(str(item.get('uusi_sha256', ''))):
        return 'uusi_sha256 puuttuu tai ei ole 64 heksamerkkiä'
    if item['tarkistin'] == 'L11' and not SHA256.match(str(item.get('vanha_sha256', ''))):
        return 'L11-poikkeus vaatii vanha_sha256:n'
    if 'vanha_sha256' in item and not SHA256.match(str(item['vanha_sha256'])):
        return 'vanha_sha256 ei ole 64 heksamerkkiä'
    if item.get('vanha_sha256') == item['uusi_sha256']:
        return 'vanha_sha256 ja uusi_sha256 ovat samat: poikkeus ei hyväksy mitään muutosta'
    return None


def tulosta(raportti, tulos_json=None):
    """Kirjoittaa JSON-raportin stdoutiin (ja tiedostoon) sekä tiiviin yhteenvedon stderriin."""
    text = json.dumps(raportti, ensure_ascii=False, indent=1)
    print(text)
    if tulos_json:
        Path(tulos_json).write_text(text + '\n', encoding='utf-8')
    otsikko = f'{raportti.get("tarkistin", "?")}: {raportti.get("tulos")}'
    if raportti.get('syy'):
        otsikko += f' – {raportti["syy"]}'
    print(otsikko, file=sys.stderr)
    for virhe in raportti.get('virheet', [])[:50]:
        print(f'  VIRHE {virhe.get("laji")}: {virhe.get("selitys")}', file=sys.stderr)
