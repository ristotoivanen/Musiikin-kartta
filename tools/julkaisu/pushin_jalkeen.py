"""#225 H1: Pages-tilan tarkistus main-pushin jälkeen, kun automaattinen tuotantojulkaisu on pois.

Cloudflare Pages luo main-pushista deployment-tietueen myös silloin, kun `production_deployments_enabled` on false.
Tietue on ohitettu (`is_skipped: true`, tyyppi `github:push`, kaikki vaiheet `idle`), eikä se käännä tai julkaise
mitään. H-ARK P4 (8.12.2026) osoitti, että pelkkä "commitille ei ole tietuetta" -ehto on siksi ylitiukka.

Tämä moduuli hyväksyy pushin jälkeisen tilan vain, kun kaikki seuraavat pätevät (fail closed):
- molemmat API-vastaukset ovat onnistuneita ja kentät oikeaa tyyppiä;
- projekti on odotettu, tuotantohaara main ja automaattinen tuotantojulkaisu pois (`False`, ei puuttuva);
- aktiivinen (canonical) tuotantojulkaisu on yhä vertailudeployment: production, success, ei ohitettu;
- listaus on **koko** tuotantolistaus (`env=production`): kaikki sivut 1..N järjestyksessä, ja jokaisen sivun
  `result_info` (`page`, `per_page`, `count`, `total_count`, valinnainen `total_pages`) täsmää tietueiden määrään;
  puuttuva, katkaistu, väärin numeroitu tai ristiriitainen sivutus hylätään (K1 P3-1);
- listassa ei ole päällekkäisiä ID:itä ja se sisältää vertailun, jolloin kaikki pushin jälkeen syntyneet tietueet
  ovat näkyvissä;
- aikaleimat ovat muotoa `YYYY-MM-DDTHH:MM:SS[.f]Z` ja niitä verrataan aikoina, ei merkkijonoina (K1 P4-1);
- jokainen vertailua uudempi tietue on ehdokascommitin ohitettu push-tietue: `is_skipped: true`, tyyppi
  `github:push`, haara main, ei likainen, kaikki viisi tunnettua vaihetta kertaalleen; `latest_stage` ja
  jokainen vaihe ovat idle ja niiden molemmat aikakentät ovat eksplisiittisesti null;
- ehdokascommitilla ei ole muita tietueita (esim. vertailua vanhempia tai `ad_hoc`-julkaisuja).

Vähintään yksi ehdokkaan ohitettu push on todettava.
Moduuli ei hae mitään verkosta: kutsuja antaa API-vastaukset (GET /pages/projects/<p> ja jokainen sivu
GET /pages/projects/<p>/deployments?env=production&page=<n>). Tunnisteet eivät kulje tämän moduulin kautta.
"""
import re
from datetime import datetime, timezone

HEX40 = re.compile(r'^[0-9a-f]{40}$')
AIKA = re.compile(r'^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2})(?:\.(\d{1,9}))?Z$')
IDLE = 'idle'
# API:n tunnetut vaiheet. Varmista ohitetun tietueen täydellinen muoto aidosta fixturesta ennen käyttöönottoa.
ODOTETUT_VAIHEET = {'queued', 'initialize', 'clone_repo', 'build', 'deploy'}


class Hylatty(Exception):
    """Pushin jälkeinen tila ei ole todennetusti turvallinen."""


def _kentta(data, *polku, tyyppi):
    value = data
    for key in polku:
        if not isinstance(value, dict) or key not in value:
            raise Hylatty(f'API-vastauksesta puuttuu {".".join(map(str, polku))}')
        value = value[key]
    if not isinstance(value, tyyppi) or (tyyppi in (int, str) and isinstance(value, bool)):
        raise Hylatty(f'API-kenttä {".".join(map(str, polku))} on väärää tyyppiä')
    return value


def _onnistunut(vastaus, kuvaus):
    if not isinstance(vastaus, dict) or _kentta(vastaus, 'success', tyyppi=bool) is not True:
        raise Hylatty(f'{kuvaus}: API-vastaus ei onnistunut')
    if vastaus.get('errors'):
        raise Hylatty(f'{kuvaus}: API-vastauksessa on virheitä')


def _aika(arvo, kuvaus):
    """ISO 8601 UTC -aikaleima vertailukelpoiseksi (sekunti, nanosekunnit); muu muoto hylätään."""
    m = AIKA.fullmatch(arvo)
    if not m:
        raise Hylatty(f'{kuvaus}: aikaleima {arvo!r} ei ole muotoa YYYY-MM-DDTHH:MM:SS[.f]Z')
    try:
        sekunti = datetime.strptime(m.group(1), '%Y-%m-%dT%H:%M:%S').replace(tzinfo=timezone.utc)
    except ValueError:
        raise Hylatty(f'{kuvaus}: aikaleima {arvo!r} ei ole kelvollinen') from None
    return sekunti, int((m.group(2) or '0').ljust(9, '0'))


def _kokonaisluku(info, avain, kuvaus, *, pienin):
    if avain not in info:
        raise Hylatty(f'{kuvaus}: sivutustiedosta puuttuu {avain}')
    arvo = info[avain]
    if not isinstance(arvo, int) or isinstance(arvo, bool) or arvo < pienin:
        raise Hylatty(f'{kuvaus}: sivutustieto {avain} ei ole kelvollinen')
    return arvo


def _koko_listaus(sivut):
    """Kokoaa listauksen sivuista 1..N; hyväksyy vain täydellisen, ristiriidattoman tietuejoukon (K1 P3-1)."""
    if isinstance(sivut, dict):
        sivut = [sivut]
    if not isinstance(sivut, list) or not sivut:
        raise Hylatty('deployment-listauksen sivut puuttuvat')
    lista, yhteiset = [], None
    for numero, sivu in enumerate(sivut, start=1):
        kuvaus = f'deployment-listauksen sivu {numero}'
        _onnistunut(sivu, kuvaus)
        tulos = _kentta(sivu, 'result', tyyppi=list)
        info = _kentta(sivu, 'result_info', tyyppi=dict)
        page = _kokonaisluku(info, 'page', kuvaus, pienin=1)
        per_page = _kokonaisluku(info, 'per_page', kuvaus, pienin=1)
        count = _kokonaisluku(info, 'count', kuvaus, pienin=0)
        total = _kokonaisluku(info, 'total_count', kuvaus, pienin=0)
        total_pages = (_kokonaisluku(info, 'total_pages', kuvaus, pienin=0) if 'total_pages' in info else None)
        if page != numero:
            raise Hylatty(f'{kuvaus}: sivunumero on {page}; listauksen on alettava sivulta 1 ja jatkuttava järjestyksessä')
        if count != len(tulos):
            raise Hylatty(f'{kuvaus}: count {count} ei vastaa tietueiden määrää {len(tulos)} (katkaistu vastaus?)')
        if yhteiset is None:
            yhteiset = (per_page, total, total_pages)
        elif yhteiset != (per_page, total, total_pages):
            raise Hylatty(f'{kuvaus}: per_page, total_count tai total_pages poikkeaa aiemmista sivuista')
        lista.extend(tulos)
    per_page, total, total_pages = yhteiset
    odotetut_sivut = max(1, -(-total // per_page))
    if len(sivut) != odotetut_sivut or (total_pages is not None and total_pages != -(-total // per_page)):
        raise Hylatty(f'listauksessa on {len(sivut)} sivua, total_count {total} / per_page {per_page} edellyttää '
                      f'{odotetut_sivut}; tietuejoukko ei ole täydellinen')
    for numero, sivu in enumerate(sivut[:-1], start=1):
        if len(sivu['result']) != per_page:
            raise Hylatty(f'deployment-listauksen sivu {numero} ei ole täysi, vaikka sitä seuraa sivu')
    if len(lista) != total:
        raise Hylatty(f'listauksessa on {len(lista)} tietuetta, total_count on {total}; tietuejoukko ei ole täydellinen')
    return lista


def _tietue(d):
    """Normalisoi yhden deployment-tietueen tarkistettavat kentät; puuttuva tai väärä tyyppi hylätään."""
    vaiheet = _kentta(d, 'stages', tyyppi=list)
    if not vaiheet:
        raise Hylatty(f'tietueella {d.get("id")!r} ei ole vaiheita')
    for v in vaiheet:
        _kentta(v, 'name', tyyppi=str)
        _kentta(v, 'status', tyyppi=str)
    return {
        'id': _kentta(d, 'id', tyyppi=str),
        'created_on': _aika(_kentta(d, 'created_on', tyyppi=str), f'tietue {d.get("id")!r}'),
        'environment': _kentta(d, 'environment', tyyppi=str),
        'is_skipped': _kentta(d, 'is_skipped', tyyppi=bool),
        'type': _kentta(d, 'deployment_trigger', 'type', tyyppi=str),
        'branch': _kentta(d, 'deployment_trigger', 'metadata', 'branch', tyyppi=str),
        'commit': _kentta(d, 'deployment_trigger', 'metadata', 'commit_hash', tyyppi=str),
        'dirty': _kentta(d, 'deployment_trigger', 'metadata', 'commit_dirty', tyyppi=bool),
        'latest': _kentta(d, 'latest_stage', 'status', tyyppi=str),
        'latest_name': _kentta(d, 'latest_stage', 'name', tyyppi=str),
        'aikakentat': all('started_on' in v and 'ended_on' in v for v in vaiheet),
        'latest_ajat': (_kentta(d, 'latest_stage', tyyppi=dict).get('started_on'),
                         _kentta(d, 'latest_stage', tyyppi=dict).get('ended_on')),
        'latest_aikakentat': all(k in d['latest_stage'] for k in ('started_on', 'ended_on')),
        'vaiheet': [(v['name'], v['status'], v.get('started_on'), v.get('ended_on')) for v in vaiheet],
    }


def _ohitettu_push(t, commit):
    """Palauttaa hylkäyssyyn tai None, jos tietue on ehdokkaan ohitettu push-tietue."""
    if t['commit'] != commit:
        return f'vertailun jälkeen syntyi tuotantotietue toiselle commitille ({t["id"]}, {t["commit"][:8]})'
    if t['is_skipped'] is not True:
        return f'ehdokkaalla on todellinen (ei ohitettu) tietue {t["id"]}'
    if t['type'] != 'github:push' or t['branch'] != 'main' or t['dirty'] is not False:
        return f'ohitettu tietue {t["id"]} ei ole puhdas main-push ({t["type"]}, {t["branch"]})'
    names = [nimi for nimi, *_ in t['vaiheet']]
    if (len(names) != len(ODOTETUT_VAIHEET) or set(names) != ODOTETUT_VAIHEET
            or not t['aikakentat'] or t['latest_name'] not in ODOTETUT_VAIHEET
            or not t['latest_aikakentat']):
        return f'tietueen {t["id"]} vaiheluettelo tai aikakentät eivät ole täydelliset'
    if t['latest'] != IDLE or t['latest_ajat'] != (None, None) or any(status != IDLE or alku is not None or loppu is not None
                                  for _, status, alku, loppu in t['vaiheet']):
        return f'tietueen {t["id"]} vaihe ei ole idle (käynnissä, valmis tai epäonnistunut)'
    return None


def tarkista(projekti, deployments, *, commit, vertailu_id, projektinimi):
    """Palauttaa yhteenvedon, jos tila on hyväksyttävä; muuten Hylatty.

    `deployments` on listauksen kaikkien sivujen vastaukset järjestyksessä (lista) tai yksi sivu (dict), jonka
    sivutustiedon on silloin osoitettava, että se on koko listaus."""
    if not isinstance(commit, str) or not HEX40.fullmatch(commit):
        raise Hylatty('ehdokascommit ei ole 40-merkkinen SHA-1')
    _onnistunut(projekti, 'Pages-projekti')
    p = _kentta(projekti, 'result', tyyppi=dict)
    if _kentta(p, 'name', tyyppi=str) != projektinimi or _kentta(p, 'production_branch', tyyppi=str) != 'main':
        raise Hylatty('Pages-projekti tai tuotantohaara ei ole odotettu')
    if _kentta(p, 'source', 'config', 'production_deployments_enabled', tyyppi=bool) is not False:
        raise Hylatty('automaattinen tuotantojulkaisu on päällä')
    canonical = _tietue(_kentta(p, 'canonical_deployment', tyyppi=dict))
    if (canonical['id'] != vertailu_id or canonical['environment'] != 'production' or canonical['latest'] != 'success'
            or canonical['is_skipped'] is not False):
        raise Hylatty('aktiivinen tuotantojulkaisu on vaihtunut tai ei ole onnistunut vertailudeployment')

    lista = [_tietue(d) for d in _koko_listaus(deployments)]
    ids = [t['id'] for t in lista]
    if len(ids) != len(set(ids)):
        raise Hylatty('deployment-listauksessa on päällekkäisiä ID:itä')
    if any(t['environment'] != 'production' for t in lista):
        raise Hylatty('listaus ei ole pelkkä tuotantolistaus (käytä env=production)')
    if vertailu_id not in ids:
        raise Hylatty('listaus ei ulotu vertailudeploymentiin asti; pushin jälkeisiä tietueita ei voi todentaa')
    vertailu = lista[ids.index(vertailu_id)]
    if vertailu != canonical:
        raise Hylatty('vertailudeploymentin tiedot ovat ristiriidassa projektin aktiivisen julkaisun kanssa')
    if any(a['created_on'] < b['created_on'] for a, b in zip(lista, lista[1:])):
        raise Hylatty('listaus ei ole uusin ensin -järjestyksessä')

    if any(t['id'] != vertailu_id and t['created_on'] == vertailu['created_on'] for t in lista):
        raise Hylatty('aikaleima ei ole vertailua uudempi tai vanhempi; järjestys on epäselvä')
    uudemmat = lista[:ids.index(vertailu_id)]
    for t in uudemmat:
        if t['created_on'] <= vertailu['created_on']:
            raise Hylatty(f'tietueen {t["id"]} aikaleima ei ole vertailua uudempi')
        syy = _ohitettu_push(t, commit)
        if syy:
            raise Hylatty(syy)
    vanhemmat = [t for t in lista[ids.index(vertailu_id) + 1:] if t['commit'] == commit]
    if vanhemmat or vertailu['commit'] == commit:
        raise Hylatty('ehdokascommitilla on tietue ennen pushia tai se on jo aktiivinen; tila on ristiriitainen')
    if not uudemmat:
        raise Hylatty('ehdokkaan ohitettu push puuttuu')
    return {'tulos': 'HYVÄKSYTTY', 'aktiivinen': vertailu_id, 'ohitetut': [t['id'] for t in uudemmat]}
