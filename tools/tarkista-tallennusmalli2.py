#!/usr/bin/env python3
"""#225 tallennusmalli 2: UUSI-01.5:n mallintarkistus (nopea ja perusteellinen tila).

Ajo (Python 3.10+, ei riippuvuuksia):

    python3 tools/tarkista-tallennusmalli2.py --tila nopea
    python3 tools/tarkista-tallennusmalli2.py --tila perusteellinen --rinnakkain 4

Tulosteet: ``--tulokset`` (JSON) ja ``--vastaesimerkit`` (hakemisto, yksi JSON-tiedosto vastaesimerkkiä kohden).
Testattava protokolla on UUSI-01.5 (``U15``). Paluuarvo: 1, jos UUSI-01.5:llä on luokittelematon rike, haku katkesi,
yksikkötesti epäonnistui, UUSI-01.3-kontrolli ei toista C3-V1–V3:a, UUSI-01.4-kontrolli ei toista V-poistoa ja E3-K!:ta,
UUSI-01.5:llä on rike, jota UUSI-01.4:llä ei samassa haussa ole, tai jokin mutaatio ei riko odotettua vaatimusta.
Muuten 2, jos luokiteltuja uusia virheitä on, ja 0, jos niitä ei ole.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import time
from concurrent.futures import ProcessPoolExecutor

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from tallennusmalli2 import testit  # noqa: E402
from tallennusmalli2.arvot import OLETUS_CFG  # noqa: E402
from tallennusmalli2.luokitus import U14_KONTROLLI, VAATIMUKSET, luokittele  # noqa: E402
from tallennusmalli2.skenaariot import MUTAATION_ODOTUS, SKENAARIOT, hae  # noqa: E402
from tallennusmalli2.tutkija import tutki, vastaesimerkki  # noqa: E402

KOKOONPANOT = {
    'lukot': dict(locks=True, ls_atomic=False),
    'ei-lukkoja': dict(locks=False, ls_atomic=False),
    'sama-prosessi': dict(locks=True, ls_atomic=True),
}
# U13 ajetaan nopeassa tilassa vain oletuskokoonpanossa; UUSI-01.5, UUSI-01.4 ja mutaatiot aina kaikissa kokoonpanoissa,
# koska mutaation havainto lasketaan vain, jos sitä ei ole saman kokoonpanon UUSI-01.5-perustasossa.
TILAT = {
    'nopea': dict(kokoonpanot=['lukot', 'ei-lukkoja', 'sama-prosessi'], u13=['lukot'], lisaviat=False,
                  maxtiloja=400_000, ohita={'U-kopioraja'}, suuret_vain={'U-kopioraja-H': ['lukot']}),
    'perusteellinen': dict(kokoonpanot=['lukot', 'ei-lukkoja', 'sama-prosessi'], u13=['lukot', 'ei-lukkoja', 'sama-prosessi'],
                           lisaviat=True, maxtiloja=3_000_000, ohita=set(), suuret_vain={}),
}
LISAVIAT = dict(close=1, txabort=1, lsread=1)
C3_KONTROLLI = {'C3-V1', 'C3-V1b', 'C3-V2', 'C3-V3'}
KP_ETUSIJA = ['lukot', 'sama-prosessi', 'ei-lukkoja']   # vastaesimerkiksi valitaan ensisijaisesti oletuskokoonpano
TESTATTAVA = 'U15'


def tyot(tila):
    asetus = TILAT[tila]
    out = []
    for sc in SKENAARIOT:
        if sc.tunniste in asetus['ohita']:
            continue
        protot = list(sc.protokollat) + [f'{TESTATTAVA}!{m}' for m in sc.mutaatiot]
        for kp in asetus['suuret_vain'].get(sc.tunniste, asetus['kokoonpanot']):
            for proto in protot:
                if proto == 'U13' and kp not in asetus['u13']:
                    continue
                out.append((sc.tunniste, proto, kp, False))
                if asetus['lisaviat'] and '!' not in proto and sc.tunniste not in ('U-kopioraja', 'U-kopioraja-H'):
                    out.append((sc.tunniste, proto, kp, True))
    return out


def aja_tyo(args):
    tunniste, proto, kp, lisaviat, tila = args
    sc = hae(tunniste).kaytossa(proto)
    if lisaviat:
        sc = sc.lisaa_viat(**LISAVIAT)
    cfg = OLETUS_CFG._replace(late=sc.late, **KOKOONPANOT[kp])
    r = tutki(sc, cfg, maxtiloja=TILAT[tila]['maxtiloja'])
    rikkeet = {}
    for v, rike in sorted(r.rikkeet.items()):
        ve = vastaesimerkki(sc, cfg, v, rike, proto, tila)
        ve['kokoonpano'] = kp
        ve['skenaario_tunnus'] = tunniste
        ve['lisaviat'] = lisaviat
        rikkeet[v] = {'havainto': rike[1], 'askelia': len(ve['polku']), 'vastaesimerkki': ve}
    return {'skenaario': tunniste, 'perhe': sc.perhe, 'protokolla': proto, 'kokoonpano': kp, 'lisaviat': lisaviat,
            'tiloja': r.tiloja, 'siirtymia': r.siirtymia, 'lopputiloja': r.lopputiloja, 'katkaistu': r.katkaistu,
            'kesto_s': round(r.kesto, 2), 'rikkeet': rikkeet}


def arvioi(tulokset):
    """Luokittelee UUSI-01.5:n rikkeet, vertaa UUSI-01.4:ään ja tarkistaa negatiiviset kontrollit."""
    odottamattomat, luokat, kontrollit, mutaatiot = [], {}, {}, {}
    vertailu = {'poistuneet': {}, 'uudet': {}}
    u14 = {}
    perus = {(t['skenaario'], t['kokoonpano'], t['lisaviat']): set(t['rikkeet']) for t in tulokset if t['protokolla'] == TESTATTAVA}
    vanha = {(t['skenaario'], t['kokoonpano'], t['lisaviat']): set(t['rikkeet']) for t in tulokset if t['protokolla'] == 'U14'}
    for t in tulokset:
        proto = t['protokolla']
        avain = f"{t['skenaario']}/{t['kokoonpano']}{'+viat' if t['lisaviat'] else ''}"
        if proto == TESTATTAVA:
            for v in t['rikkeet']:
                luokka, selitys = luokittele(TESTATTAVA, v, t['kokoonpano'])
                luokat.setdefault(v, {'luokka': luokka, 'selitys': selitys, 'skenaariot': set()})['skenaariot'].add(avain)
                if luokka == 'odottamaton':
                    odottamattomat.append((t['skenaario'], t['kokoonpano'], t['lisaviat'], v))
            pohja = vanha.get((t['skenaario'], t['kokoonpano'], t['lisaviat']))
            if pohja is not None:
                for v in sorted(pohja - set(t['rikkeet'])):
                    vertailu['poistuneet'].setdefault(v, []).append(avain)
                for v in sorted(set(t['rikkeet']) - pohja):
                    vertailu['uudet'].setdefault(v, []).append(avain)
        elif proto == 'U14':
            for v in t['rikkeet']:
                u14.setdefault(v, set()).add(avain)
            odotus = U14_KONTROLLI.get(t['skenaario'])
            if odotus and t['kokoonpano'] == 'lukot' and not t['lisaviat']:
                kontrollit[f"U14:{t['skenaario']}"] = odotus in t['rikkeet']
        elif proto == 'U13' and t['skenaario'] in C3_KONTROLLI and t['kokoonpano'] == 'lukot' and not t['lisaviat']:
            kontrollit[f"U13:{t['skenaario']}"] = 'L1' in t['rikkeet']
        elif proto.startswith(TESTATTAVA + '!'):
            m = proto.split('!', 1)[1]
            uudet = set(t['rikkeet']) - perus.get((t['skenaario'], t['kokoonpano'], t['lisaviat']), set())
            loytyi = bool(MUTAATION_ODOTUS[m] & uudet)
            k = mutaatiot.setdefault(m, {'odotus': sorted(MUTAATION_ODOTUS[m]), 'havaittu': set(), 'skenaariot': {}})
            k['skenaariot'][f"{t['skenaario']}/{t['kokoonpano']}"] = {'rikkeet': sorted(t['rikkeet']),
                                                                       'uudet_perustasoon_nahden': sorted(uudet)}
            if loytyi:
                k['havaittu'].add(f"{t['skenaario']}/{t['kokoonpano']}")
    for v in luokat.values():
        v['skenaariot'] = sorted(v['skenaariot'])
    for m in mutaatiot.values():
        m['havaittu'] = sorted(m['havaittu'])
    u14 = {v: {'luokka': luokittele('U14', v, 'lukot')[0], 'skenaariot': sorted(p)} for v, p in sorted(u14.items())}
    return odottamattomat, luokat, kontrollit, mutaatiot, vertailu, u14


def tallenna_vastaesimerkit(tulokset, hakemisto):
    os.makedirs(hakemisto, exist_ok=True)
    perus = {(t['skenaario'], t['kokoonpano'], t['lisaviat']): set(t['rikkeet']) for t in tulokset if t['protokolla'] == TESTATTAVA}
    valitut = {}
    for t in tulokset:
        proto = t['protokolla']
        for v, r in t['rikkeet'].items():
            if proto == TESTATTAVA:
                avain = (TESTATTAVA, v)     # lyhin per vaatimus kaikista skenaarioista
            elif proto == 'U14':
                if U14_KONTROLLI.get(t['skenaario']) != v:
                    continue
                avain = ('U14', t['skenaario'], v)   # UUSI-01.4 kontrollina: korjattu löydös toistuu
            elif proto == 'U13':
                if t['skenaario'] not in C3_KONTROLLI or v not in ('L1', 'L2'):
                    continue
                avain = ('U13', t['skenaario'], v)
            else:
                m = proto.split('!', 1)[1]
                if v not in MUTAATION_ODOTUS[m] or v in perus.get((t['skenaario'], t['kokoonpano'], t['lisaviat']), set()):
                    continue
                avain = (proto, v)
            jarjestys = (KP_ETUSIJA.index(t['kokoonpano']), t['lisaviat'], r['askelia'])
            if avain not in valitut or jarjestys < valitut[avain][0]:
                valitut[avain] = (jarjestys, r)
    nimet = []
    for avain, (_, r) in sorted(valitut.items()):
        ve = r['vastaesimerkki']
        perus_nimi = (f"{ve['protokolla'].replace('!', '-').replace('+', '-')}-{ve['vaatimus'].replace('!', '-oma')}-"
                      f"{ve['skenaario_tunnus']}").lower().replace('ä', 'a').replace('ö', 'o')
        nimi = re.sub(r'[^a-z0-9]+', '-', perus_nimi)
        nimi = re.sub(r'-+', '-', nimi).strip('-')[:90] + '.json'
        with open(os.path.join(hakemisto, nimi), 'w', encoding='utf-8') as f:
            json.dump(ve, f, ensure_ascii=False, indent=1)
            f.write('\n')
        nimet.append(nimi)
    return nimet


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n\n')[0])
    ap.add_argument('--tila', choices=sorted(TILAT), default='nopea')
    ap.add_argument('--rinnakkain', type=int, default=max(1, (os.cpu_count() or 2) - 1))
    ap.add_argument('--tulokset', default=None, help='JSON-tulostiedosto')
    ap.add_argument('--vastaesimerkit', default=None, help='hakemisto vastaesimerkeille')
    ap.add_argument('--skenaario', action='append', help='aja vain nämä skenaariot')
    a = ap.parse_args()

    t0 = time.time()
    yksikot = testit.aja()
    for y in yksikot:
        print(f"{'OK  ' if y['ok'] else 'VIRHE'} {y['testi']}: {y['kuvaus']}")
    lista = [x + (a.tila,) for x in tyot(a.tila) if not a.skenaario or x[0] in a.skenaario]
    print(f'\n{len(lista)} tilaavaruushakua, tila {a.tila}, rinnakkain {a.rinnakkain}')
    with ProcessPoolExecutor(max_workers=a.rinnakkain) as ex:
        tulokset = list(ex.map(aja_tyo, lista))

    for t in tulokset:
        lv = '+viat' if t['lisaviat'] else ''
        print(f"{t['skenaario']:22} {t['protokolla']:16} {t['kokoonpano']:13} {lv:6} {t['tiloja']:8} tilaa "
              f"{t['kesto_s']:7.1f} s {'KATKAISTU ' if t['katkaistu'] else ''}{', '.join(sorted(t['rikkeet'])) or '–'}")

    odottamattomat, luokat, kontrollit, mutaatiot, vertailu, u14 = arvioi(tulokset)
    katkaistut = [(t['skenaario'], t['protokolla'], t['kokoonpano']) for t in tulokset if t['katkaistu']]
    print('\nUUSI-01.5:n havainnot:')
    for v, k in sorted(luokat.items()):
        print(f"  {v:32} {k['luokka']:48} {', '.join(k['skenaariot'])}")
    print('\nNegatiiviset kontrollit (U13 toistaa C3:n L1:n, U14 toistaa V-poiston ja E3-K!:n):')
    for k, v in sorted(kontrollit.items()):
        print(f'  {k:28} {"toistuu" if v else "EI TOISTU"}')
    print('Mutaatiot (UUSI-01.5:n negatiiviset kontrollit):')
    for m, k in sorted(mutaatiot.items()):
        print(f"  {m:16} odotus {'/'.join(k['odotus']):46} havaittu: {', '.join(k['havaittu']) or 'EI'}")
    print('\nUUSI-01.5 verrattuna UUSI-01.4:ään samoissa hauissa:')
    for v, paikat in sorted(vertailu['poistuneet'].items()):
        print(f'  poistui {v:34} {len(paikat):3} hakua')
    for v, paikat in sorted(vertailu['uudet'].items()):
        print(f'  UUSI    {v:34} {", ".join(paikat)}')
    ok = (not odottamattomat and all(kontrollit.values()) and all(k['havaittu'] for k in mutaatiot.values())
          and all(y['ok'] for y in yksikot) and not katkaistut and not vertailu['uudet'])
    uudet_virheet = sorted(v for v, k in luokat.items() if k['luokka'] == 'uusi virhe')
    if odottamattomat:
        print('\nODOTTAMATTOMAT RIKKEET:', odottamattomat)
    if katkaistut:
        print('\nKATKAISTUT HAUT:', katkaistut)
    if vertailu['uudet']:
        print('\nUUSI-01.5:LLÄ ON RIKKEITÄ, JOITA UUSI-01.4:LLÄ EI OLE:', vertailu['uudet'])
    kesto = time.time() - t0
    tila_teksti = ('tarkistus kelpaa: ei odottamattomia rikkeitä, kontrollit toimivat' if ok
                   else 'TARKISTUS EI KELPAA (odottamaton rike, katkaistu haku tai kontrolli ei toiminut)')
    print(f'\nYhteensä {sum(t["tiloja"] for t in tulokset)} tilaa, {kesto:.0f} s. {tila_teksti}.')
    print(f'Luokitellut uudet virheet UUSI-01.5:ssä: {", ".join(uudet_virheet) or "ei"}')

    if a.vastaesimerkit:
        nimet = tallenna_vastaesimerkit(tulokset, a.vastaesimerkit)
        print(f'{len(nimet)} vastaesimerkkiä hakemistoon {a.vastaesimerkit}')
    if a.tulokset:
        os.makedirs(os.path.dirname(os.path.abspath(a.tulokset)), exist_ok=True)
        kevyt = [{**t, 'rikkeet': {v: {'havainto': r['havainto'], 'askelia': r['askelia']} for v, r in t['rikkeet'].items()}}
                 for t in tulokset]
        with open(a.tulokset, 'w', encoding='utf-8') as f:
            json.dump({'tila': a.tila, 'python': sys.version.split()[0], 'kesto_s': round(kesto, 1),
                       'tarkistus_kelpaa': ok, 'uudet_virheet': uudet_virheet,
                       'testattava': TESTATTAVA, 'vaatimukset': VAATIMUKSET, 'yksikkotestit': yksikot,
                       'luokitus_uusi015': luokat, 'uusi014_havainnot': u14, 'kontrollit': kontrollit,
                       'mutaatiot': mutaatiot, 'vertailu_uusi014': vertailu,
                       'odottamattomat': odottamattomat, 'katkaistut': katkaistut, 'haut': kevyt},
                      f, ensure_ascii=False, indent=1)
            f.write('\n')
    return 1 if not ok else (2 if uudet_virheet else 0)


if __name__ == '__main__':
    sys.exit(main())
