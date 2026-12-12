#!/usr/bin/env python3
"""#225 H1: pushin jälkeinen Pages-tarkistus. Synteettiset API-vastaukset H-ARK P4:n havaitun rakenteen mukaan."""
import copy
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

TESTS = Path(__file__).parent
TOOLS = TESTS.parent / 'tools/julkaisu'
sys.path.insert(0, str(TOOLS))
import pushin_jalkeen as pj  # noqa: E402

PROJEKTI = 'koeprojekti'
EHDOKAS = '4' * 40
VERTAILU_COMMIT = 'a' * 40
VERTAILU = '024d06cf-0000-4000-8000-000000000001'
OHITETTU = '32a9e623-0000-4000-8000-000000000002'
VAIHEET = ('queued', 'initialize', 'clone_repo', 'build', 'deploy')


def vaiheet(tila=None, **poikkeukset):
    tulos = []
    for nimi in VAIHEET:
        status = poikkeukset.get(nimi, tila or 'idle')
        aika = None if status == 'idle' else '2026-12-08T10:14:20Z'
        tulos.append({'name': nimi, 'status': status, 'started_on': aika, 'ended_on': aika})
    return tulos


def tietue(id_, commit, created, *, skipped, tyyppi, stages, latest=None, env='production', branch='main'):
    return {'id': id_, 'created_on': created, 'environment': env, 'is_skipped': skipped,
            'deployment_trigger': {'type': tyyppi, 'metadata': {'branch': branch, 'commit_hash': commit,
                                                                 'commit_dirty': False}},
            'latest_stage': {'name': stages[-1]['name'] if latest is None else latest[0],
                             'status': stages[-1]['status'] if latest is None else latest[1],
                             'started_on': None, 'ended_on': None},
            'stages': stages}


def vertailu():
    return tietue(VERTAILU, VERTAILU_COMMIT, '2026-12-07T09:00:00Z', skipped=False, tyyppi='ad_hoc',
                  stages=vaiheet('success'))


def ohitettu(id_=OHITETTU, created='2026-12-08T10:14:14Z', commit=EHDOKAS):
    return tietue(id_, commit, created, skipped=True, tyyppi='github:push', stages=vaiheet('idle'),
                  latest=('queued', 'idle'))


def vanha(i):
    return tietue(f'0000000{i}-0000-4000-8000-00000000000{i}', f'{i}' * 40, f'2026-12-0{i}T08:00:00Z',
                  skipped=False, tyyppi='ad_hoc', stages=vaiheet('success'))


def projekti(canonical=None, enabled=False):
    return {'success': True, 'errors': [], 'result': {
        'name': PROJEKTI, 'production_branch': 'main',
        'source': {'type': 'github', 'config': {'production_deployments_enabled': enabled}},
        'canonical_deployment': canonical or vertailu()}}


def sivu(tietueet, page=1, per_page=25, total=None, **info):
    tulos = list(tietueet)
    ri = {'page': page, 'per_page': per_page, 'count': len(tulos), 'total_count': len(tulos) if total is None else total}
    ri.update(info)
    return {'success': True, 'errors': [], 'result': tulos, 'result_info': ri}


def listaus(*tietueet):
    """Koko listaus yhtenä sivuna (sivutustieto osoittaa, ettei muita sivuja ole)."""
    return sivu(tietueet)


def sivut(tietueet, per_page):
    """Koko listaus sivuina 1..N, kuten API palauttaa ne."""
    tietueet = list(tietueet)
    osat = [tietueet[i:i + per_page] for i in range(0, len(tietueet), per_page)] or [[]]
    return [sivu(osa, page=n, per_page=per_page, total=len(tietueet), total_pages=len(osat))
            for n, osa in enumerate(osat, start=1)]


def tarkista(p, d, commit=EHDOKAS):
    return pj.tarkista(p, d, commit=commit, vertailu_id=VERTAILU, projektinimi=PROJEKTI)


class Hyvaksytaan(unittest.TestCase):
    def test_ohitettu_tietue_kaikki_idle_aktiivinen_ennallaan(self):
        tulos = tarkista(projekti(), listaus(ohitettu(), vertailu(), vanha(1)))
        self.assertEqual(tulos['ohitetut'], [OHITETTU])

    def test_ei_tietuetta_ollenkaan(self):
        self.assertEqual(tarkista(projekti(), listaus(vertailu(), vanha(1)))['ohitetut'], [])

    def test_kaksi_ohitettua_samasta_commitista(self):
        toinen = ohitettu('32a9e624-0000-4000-8000-000000000003', '2026-12-08T10:20:00Z')
        self.assertEqual(len(tarkista(projekti(), listaus(toinen, ohitettu(), vertailu()))['ohitetut']), 2)


class Hylataan(unittest.TestCase):
    def hylkaa(self, p, d, osa, commit=EHDOKAS):
        with self.assertRaises(pj.Hylatty) as e:
            tarkista(p, d, commit)
        self.assertIn(osa, str(e.exception))

    def test_todellinen_julkaisu_ad_hoc(self):
        julkaisu = tietue('fe58c583-0000-4000-8000-000000000004', EHDOKAS, '2026-12-08T13:07:34Z', skipped=False,
                          tyyppi='ad_hoc', stages=vaiheet('idle', queued='active', deploy='success'))
        self.hylkaa(projekti(), listaus(julkaisu, ohitettu(), vertailu()), 'todellinen')

    def test_todellinen_julkaisu_pushista(self):
        julkaisu = tietue('fe58c583-0000-4000-8000-000000000005', EHDOKAS, '2026-12-08T10:14:14Z', skipped=False,
                          tyyppi='github:push', stages=vaiheet('success'))
        self.hylkaa(projekti(), listaus(julkaisu, vertailu()), 'todellinen')

    def test_kaynnissa_oleva_build(self):
        for kentta, tila in (('build', 'active'), ('initialize', 'success'), ('deploy', 'failure'),
                             ('queued', 'active'), ('clone_repo', 'canceled')):
            with self.subTest(kentta=kentta, tila=tila):
                t = ohitettu()
                t['stages'] = vaiheet('idle', **{kentta: tila})
                self.hylkaa(projekti(), listaus(t, vertailu()), 'ei ole idle')

    def test_latest_stage_ei_idle(self):
        t = ohitettu()
        t['latest_stage'] = {'name': 'build', 'status': 'active', 'started_on': None, 'ended_on': None}
        self.hylkaa(projekti(), listaus(t, vertailu()), 'ei ole idle')

    def test_idle_vaiheella_aikaleima(self):
        t = ohitettu()
        t['stages'][0]['started_on'] = '2026-12-08T10:14:15Z'
        self.hylkaa(projekti(), listaus(t, vertailu()), 'ei ole idle')

    def test_aktiivinen_julkaisu_vaihtunut(self):
        uusi = tietue('99999999-0000-4000-8000-000000000006', EHDOKAS, '2026-12-08T13:00:00Z', skipped=False,
                      tyyppi='ad_hoc', stages=vaiheet('success'))
        self.hylkaa(projekti(uusi), listaus(uusi, ohitettu(), vertailu()), 'vaihtunut')

    def test_aktiivinen_ei_onnistunut(self):
        c = vertailu()
        c['latest_stage']['status'] = 'failure'
        self.hylkaa(projekti(c), listaus(ohitettu(), c), 'vaihtunut')

    def test_useita_tietueita_joista_yksi_todellinen(self):
        todellinen = tietue('fe58c583-0000-4000-8000-000000000007', EHDOKAS, '2026-12-08T11:00:00Z', skipped=False,
                            tyyppi='github:push', stages=vaiheet('success'))
        for jarjestys in ((todellinen, ohitettu()), ):
            self.hylkaa(projekti(), listaus(*jarjestys, vertailu()), 'todellinen')
        uudempi_ohitettu = ohitettu('32a9e625-0000-4000-8000-000000000008', '2026-12-08T12:00:00Z')
        self.hylkaa(projekti(), listaus(uudempi_ohitettu, todellinen, ohitettu(), vertailu()), 'todellinen')

    def test_ohitettu_tietue_kaynnissa_olevan_seassa(self):
        kesken = ohitettu('32a9e626-0000-4000-8000-000000000009', '2026-12-08T10:30:00Z')
        kesken['is_skipped'] = False
        kesken['stages'] = vaiheet('idle', queued='active')
        self.hylkaa(projekti(), listaus(kesken, ohitettu(), vertailu()), 'todellinen')

    def test_ohitettu_tietue_mutta_ei_push(self):
        t = ohitettu()
        t['deployment_trigger']['type'] = 'ad_hoc'
        self.hylkaa(projekti(), listaus(t, vertailu()), 'ei ole puhdas main-push')

    def test_ohitettu_tietue_toiselle_commitille(self):
        self.hylkaa(projekti(), listaus(ohitettu(commit='b' * 40), vertailu()), 'toiselle commitille')

    def test_automaattinen_julkaisu_paalla(self):
        self.hylkaa(projekti(enabled=True), listaus(ohitettu(), vertailu()), 'päällä')

    def test_ehdokas_jo_aktiivinen_tai_vanha_tietue(self):
        vanha_t = tietue('11111111-0000-4000-8000-00000000000a', EHDOKAS, '2026-12-01T08:00:00Z', skipped=False,
                         tyyppi='ad_hoc', stages=vaiheet('success'))
        self.hylkaa(projekti(), listaus(ohitettu(), vertailu(), vanha_t), 'ristiriitainen')


class PuuttuvaTaiRistiriitainen(unittest.TestCase):
    def hylkaa(self, p, d, commit=EHDOKAS):
        with self.assertRaises(pj.Hylatty):
            tarkista(p, d, commit)

    def test_epaonnistunut_tai_virheellinen_vastaus(self):
        for muuta in (lambda v: v.update(success=False), lambda v: v.update(errors=[{'code': 1}]),
                      lambda v: v.pop('success'), lambda v: v.update(success='true')):
            for kumpi in ('p', 'd'):
                with self.subTest(kumpi=kumpi):
                    p, d = projekti(), listaus(ohitettu(), vertailu())
                    muuta(p if kumpi == 'p' else d)
                    self.hylkaa(p, d)

    def test_puuttuvat_kentat(self):
        polut = [('id',), ('is_skipped',), ('created_on',), ('environment',), ('stages',),
                 ('deployment_trigger', 'type'), ('deployment_trigger', 'metadata', 'commit_hash'),
                 ('deployment_trigger', 'metadata', 'commit_dirty'), ('latest_stage', 'status')]
        for polku in polut:
            with self.subTest(polku=polku):
                t = ohitettu()
                kohde = t
                for avain in polku[:-1]:
                    kohde = kohde[avain]
                del kohde[polku[-1]]
                self.hylkaa(projekti(), listaus(t, vertailu()))

    def test_vaarat_tyypit(self):
        for avain, arvo in (('is_skipped', 'true'), ('is_skipped', 1), ('is_skipped', None), ('stages', {}),
                            ('stages', []), ('id', 7)):
            with self.subTest(avain=avain, arvo=arvo):
                t = ohitettu()
                t[avain] = arvo
                self.hylkaa(projekti(), listaus(t, vertailu()))

    def test_asetus_puuttuu_tai_ei_bool(self):
        for arvo in (None, 'false', 0):
            p = projekti()
            p['result']['source']['config']['production_deployments_enabled'] = arvo
            self.hylkaa(p, listaus(ohitettu(), vertailu()))
        p = projekti()
        del p['result']['source']['config']['production_deployments_enabled']
        self.hylkaa(p, listaus(ohitettu(), vertailu()))

    def test_listaus_ei_ulotu_vertailuun(self):
        self.hylkaa(projekti(), listaus(ohitettu()))

    def test_listaus_ei_ole_tuotantolistaus(self):
        # Vertailua vanhempi esikatselu: vain env-ehto voi hylätä (muuten listaus ei olisi env=production).
        esikatselu = tietue('22222222-0000-4000-8000-00000000000b', 'c' * 40, '2026-12-06T11:00:00Z', skipped=False,
                            tyyppi='github:push', stages=vaiheet('success'), env='preview', branch='beta')
        self.hylkaa(projekti(), listaus(ohitettu(), vertailu(), esikatselu))

    def test_paallekkaiset_idt(self):
        self.hylkaa(projekti(), listaus(ohitettu(), ohitettu(), vertailu()))

    def test_listan_ja_projektin_vertailu_ristiriidassa(self):
        lista_v = vertailu()
        lista_v['deployment_trigger']['metadata']['commit_hash'] = 'd' * 40
        self.hylkaa(projekti(), listaus(ohitettu(), lista_v))

    def test_jarjestys_tai_aikaleima_ristiriitainen(self):
        self.hylkaa(projekti(), listaus(vertailu(), ohitettu()))
        self.hylkaa(projekti(), listaus(ohitettu(created='2026-12-06T00:00:00Z'), vertailu()))

    def test_sama_aikaleima_kuin_vertailulla(self):
        """Järjestys on kunnossa (sama aikaleima säilyttää järjestyksen), mutta tietue ei ole vertailua uudempi."""
        self.hylkaa(projekti(), listaus(ohitettu(created='2026-12-07T09:00:00Z'), vertailu()))

    def test_virheellinen_ehdokas_ilman_tietueita(self):
        """Ehdokkaan muoto tarkistetaan, vaikka listassa ei ole yhtään ehdokkaan tietuetta."""
        for commit in ('A' * 40, 'g' * 40, '4' * 39, '4' * 40 + '\n'):
            self.hylkaa(projekti(), listaus(vertailu(), vanha(1)), commit=commit)

    def test_vaara_projekti_tai_haara(self):
        p = projekti()
        p['result']['name'] = 'musiikin-kartta'
        self.hylkaa(p, listaus(ohitettu(), vertailu()))
        p = projekti()
        p['result']['production_branch'] = 'beta'
        self.hylkaa(p, listaus(ohitettu(), vertailu()))

    def test_vaara_ehdokas(self):
        for commit in ('4072a286', 'A' * 40, 'g' * 40, EHDOKAS + '\n', '', None):
            self.hylkaa(projekti(), listaus(ohitettu(), vertailu()), commit=commit)

    def test_syotteet_eivat_muutu(self):
        p, d = projekti(), listaus(ohitettu(), vertailu())
        ennen = copy.deepcopy((p, d))
        tarkista(p, d)
        self.assertEqual((p, d), ennen)


def todellinen(id_='fe58c583-0000-4000-8000-0000000000aa', created='2026-12-08T11:00:00Z'):
    return tietue(id_, EHDOKAS, created, skipped=False, tyyppi='github:push', stages=vaiheet('success'))


class Sivutus(unittest.TestCase):
    """K1 P3-1: hyväksyntä perustuu koko tuotantolistaukseen, ei yksittäiseen, mahdollisesti puutteelliseen sivuun."""

    def hylkaa(self, d, osa):
        with self.assertRaises(pj.Hylatty) as e:
            tarkista(projekti(), d)
        self.assertIn(osa, str(e.exception))

    def test_monisivuinen_ohitettu_ja_aktiivinen_ennallaan_hyvaksytaan(self):
        kaikki = [ohitettu(), vertailu(), vanha(3), vanha(2), vanha(1)]
        for per_page in (1, 2, 3, 5, 25):
            with self.subTest(per_page=per_page):
                self.assertEqual(tarkista(projekti(), sivut(kaikki, per_page))['ohitetut'], [OHITETTU])

    def test_vaara_sivunumero_yksittainen_sivu_2(self):
        """K1:n vastakoe H1-V1: sivu 2 yksin (sivun 1 todellinen tietue ei näy) → hylätään."""
        kaikki = [todellinen(), ohitettu(), vertailu(), vanha(1)]
        s = sivut(kaikki, 2)
        self.hylkaa(s[1], 'sivunumero on 2')
        self.hylkaa([s[1]], 'sivunumero on 2')

    def test_todellinen_deployment_myohemmalla_sivulla(self):
        """Kaikki sivut annettu: myöhemmän sivun todellinen tietue pysäyttää (ennen vertailua tai sen jälkeen)."""
        uudempi = [ohitettu('32a9e623-0000-4000-8000-0000000000b1', '2026-12-08T12:00:00Z'), todellinen(), vertailu()]
        self.hylkaa(sivut(uudempi, 1), 'todellinen')
        vanhempi = tietue('11111111-0000-4000-8000-0000000000b2', EHDOKAS, '2026-12-01T08:00:00Z', skipped=False,
                          tyyppi='ad_hoc', stages=vaiheet('success'))
        self.hylkaa(sivut([ohitettu(), vertailu(), vanha(3), vanhempi], 2), 'ristiriitainen')

    def test_myohemman_sivun_tietue_puuttuu_jos_sivu_jatetaan_pois(self):
        """Viimeinen sivu (jossa ehdokkaan vanha tietue) jätetään pois → sivumäärä ei täsmää."""
        vanhempi = tietue('11111111-0000-4000-8000-0000000000b3', EHDOKAS, '2026-12-01T08:00:00Z', skipped=False,
                          tyyppi='ad_hoc', stages=vaiheet('success'))
        s = sivut([ohitettu(), vertailu(), vanha(3), vanhempi], 2)
        self.hylkaa(s[:1], 'ei ole täydellinen')

    def test_puuttuva_sivutustieto(self):
        for poista in ('result_info', 'page', 'per_page', 'count', 'total_count'):
            with self.subTest(poista=poista):
                d = listaus(ohitettu(), vertailu())
                if poista == 'result_info':
                    del d['result_info']
                else:
                    del d['result_info'][poista]
                self.hylkaa(d, 'puuttuu')

    def test_vaaran_tyyppinen_sivutustieto(self):
        for avain, arvo in (('page', '1'), ('page', 0), ('page', True), ('per_page', 0), ('count', -1),
                            ('total_count', None), ('total_pages', '1')):
            with self.subTest(avain=avain, arvo=arvo):
                d = listaus(ohitettu(), vertailu())
                d['result_info'][avain] = arvo
                with self.assertRaises(pj.Hylatty):
                    tarkista(projekti(), d)

    def test_ristiriitainen_tietuemaara(self):
        d = listaus(ohitettu(), vertailu())
        d['result_info']['total_count'] = 3
        self.hylkaa(d, 'ei ole täydellinen')
        d = listaus(ohitettu(), vertailu())
        d['result_info']['total_pages'] = 2
        self.hylkaa(d, 'ei ole täydellinen')
        s = sivut([ohitettu(), vertailu(), vanha(1)], 2)
        s[1]['result_info']['total_count'] = 4
        self.hylkaa(s, 'poikkeaa aiemmista')
        s = sivut([ohitettu(), vertailu(), vanha(1)], 2)
        s[1]['result_info']['per_page'] = 1
        self.hylkaa(s, 'poikkeaa aiemmista')

    def test_katkaistu_tai_puutteellinen_vastaus(self):
        """Sivulta puuttuu tietue: count ei täsmää, tai count on korjattu mutta kokonaismäärä ei täsmää."""
        s = sivut([ohitettu(), vertailu(), vanha(2), vanha(1)], 2)
        s[1]['result'].pop()
        self.hylkaa(s, 'katkaistu')
        s = sivut([ohitettu(), vertailu(), vanha(2), vanha(1)], 2)
        s[0]['result'].pop(0)
        s[0]['result_info']['count'] = 1
        self.hylkaa(s, 'ei ole täysi')
        s = sivut([ohitettu(), vertailu(), vanha(2), vanha(1)], 2)
        s[1]['result'].pop()
        s[1]['result_info']['count'] = 1
        self.hylkaa(s, 'ei ole täydellinen')

    def test_sivujen_jarjestys_tai_toisto(self):
        s = sivut([ohitettu(), vertailu(), vanha(2), vanha(1)], 2)
        self.hylkaa([s[1], s[0]], 'sivunumero')
        self.hylkaa([s[0], s[0]], 'sivunumero')

    def test_epaonnistunut_myohempi_sivu(self):
        s = sivut([ohitettu(), vertailu(), vanha(2), vanha(1)], 2)
        s[1]['success'] = False
        self.hylkaa(s, 'sivu 2')

    def test_tyhja_sivulista(self):
        for d in ([], None, 'x'):
            with self.subTest(d=d):
                with self.assertRaises(pj.Hylatty):
                    tarkista(projekti(), d)


class Aikaleimat(unittest.TestCase):
    """K1 P4-1: aikaleimat jäsennetään ja niitä verrataan aikoina."""

    def test_murto_osat_vertaillaan_aikoina(self):
        """K1:n vastakoe H1-V2: '…14.500000Z' vertailussa ja '…14Z' tietueessa → tietue on vanhempi → hylätään."""
        v = vertailu()
        v['created_on'] = '2026-12-08T10:14:14.500000Z'
        t = ohitettu(created='2026-12-08T10:14:14Z')
        with self.assertRaises(pj.Hylatty):
            tarkista(projekti(v), listaus(t, v))
        t = ohitettu(created='2026-12-08T10:14:14.6Z')
        self.assertEqual(tarkista(projekti(v), listaus(t, v))['ohitetut'], [OHITETTU])

    def test_virheellinen_aikaleima(self):
        """K1:n vastakoe H1-V3: 'zzzz' ja muut muodot → hylätään."""
        for arvo in ('zzzz', '2026-12-08 10:14:14Z', '2026-12-08T10:14:14+00:00', '2026-13-08T10:14:14Z',
                     '2026-12-08T10:14:14.1234567890Z', ''):
            with self.subTest(arvo=arvo):
                with self.assertRaises(pj.Hylatty):
                    tarkista(projekti(), listaus(ohitettu(created=arvo), vertailu()))


class TaydentavatVastakokeet(unittest.TestCase):
    """CHAT-H1: epäselvä tai puutteellinen ohitettu tietue ei voi hyväksyä pushia."""

    def hylkaa(self, tietue):
        with self.assertRaises(pj.Hylatty):
            tarkista(projekti(), listaus(tietue, vertailu()))

    def test_puuttuva_vaihe(self):
        for nimi in VAIHEET:
            with self.subTest(nimi=nimi):
                t = ohitettu()
                t['stages'] = [v for v in t['stages'] if v['name'] != nimi]
                self.hylkaa(t)

    def test_vaihe_toistuu(self):
        t = ohitettu()
        t['stages'][-1] = dict(t['stages'][0])
        self.hylkaa(t)

    def test_tuntematon_vaihe(self):
        t = ohitettu()
        t['stages'][-1]['name'] = 'muu'
        self.hylkaa(t)

    def test_vaiheen_aikakentta_puuttuu(self):
        for k in ('started_on', 'ended_on'):
            t = ohitettu()
            del t['stages'][0][k]
            self.hylkaa(t)

    def test_latest_aikakentta_puuttuu(self):
        for k in ('started_on', 'ended_on'):
            t = ohitettu()
            del t['latest_stage'][k]
            self.hylkaa(t)

    def test_latest_aika_ei_null(self):
        for k in ('started_on', 'ended_on'):
            for arvo in ('2026-12-08T10:14:15Z', '', False, 0):
                with self.subTest(k=k, arvo=arvo):
                    t = ohitettu()
                    t['latest_stage'][k] = arvo
                    self.hylkaa(t)

    def test_latest_tuntematon(self):
        t = ohitettu()
        t['latest_stage']['name'] = 'muu'
        self.hylkaa(t)

    def test_sama_aika_riippumatta_murto_osan_esityksesta(self):
        v = vertailu()
        t = vanha(1)
        t['created_on'] = v['created_on'][:-1] + '.000Z'
        for records in ((t, v), (v, t)):
            with self.assertRaises(pj.Hylatty):
                tarkista(projekti(), listaus(*records))

    def test_tasatulos_sivurajalla(self):
        v = vertailu()
        t = vanha(1)
        t['created_on'] = v['created_on']
        with self.assertRaises(pj.Hylatty):
            tarkista(projekti(), sivut([ohitettu(), v, t], 2))

    def test_ohitussyy_ei_korvaa_vaiheiden_tarkistusta(self):
        for reason in ('commit_message', 'production_deployments_disabled'):
            t = ohitettu()
            t['skip_reason'] = reason
            self.assertEqual(tarkista(projekti(), listaus(t, vertailu()))['ohitetut'], [OHITETTU])
            t['stages'][-1]['status'] = 'success'
            self.hylkaa(t)

class P4Arkistoprojektio(unittest.TestCase):
    # P4:n poikkeama-vaihe4.json, testiprojektin canonical ja ohitettu T_H.
    # Vaiheiden kentät ja laukaisun rakenne ovat arkistosta. Tunnisteet, SHA:t,
    # absoluuttiset ajat, projektin nimi ja sivutuskuori ovat testiarvoja.
    _rivit = json.loads('''[
  {
    "environment": "production",
    "is_skipped": false,
    "latest_stage": {
      "name": "deploy",
      "status": "success",
      "started_on": null,
      "ended_on": "2020-01-01T00:00:00Z"
    },
    "stages": [
      {
        "name": "queued",
        "status": "active",
        "started_on": "2020-01-01T00:00:00Z",
        "ended_on": null
      },
      {
        "name": "initialize",
        "status": "idle",
        "started_on": null,
        "ended_on": null
      },
      {
        "name": "clone_repo",
        "status": "idle",
        "started_on": null,
        "ended_on": null
      },
      {
        "name": "build",
        "status": "idle",
        "started_on": null,
        "ended_on": null
      },
      {
        "name": "deploy",
        "status": "success",
        "started_on": null,
        "ended_on": "2020-01-01T00:00:00Z"
      }
    ],
    "deployment_trigger": {
      "type": "ad_hoc",
      "metadata": {
        "branch": "main",
        "commit_dirty": false
      }
    }
  },
  {
    "environment": "production",
    "is_skipped": true,
    "latest_stage": {
      "name": "queued",
      "status": "idle",
      "started_on": null,
      "ended_on": null
    },
    "stages": [
      {
        "name": "queued",
        "status": "idle",
        "started_on": null,
        "ended_on": null
      },
      {
        "name": "initialize",
        "status": "idle",
        "started_on": null,
        "ended_on": null
      },
      {
        "name": "clone_repo",
        "status": "idle",
        "started_on": null,
        "ended_on": null
      },
      {
        "name": "build",
        "status": "idle",
        "started_on": null,
        "ended_on": null
      },
      {
        "name": "deploy",
        "status": "idle",
        "started_on": null,
        "ended_on": null
      }
    ],
    "deployment_trigger": {
      "type": "github:push",
      "metadata": {
        "branch": "main",
        "commit_dirty": false
      }
    }
  }
]''')

    def aineisto(self):
        aktiivinen, ohitettu = copy.deepcopy(self._rivit)
        for rivi, tunniste, commit, aika in (
            (aktiivinen, VERTAILU, VERTAILU_COMMIT, '2020-01-01T00:00:01Z'),
            (ohitettu, OHITETTU, EHDOKAS, '2020-01-01T00:00:02Z'),
        ):
            rivi.update(id=tunniste, created_on=aika)
            rivi['deployment_trigger']['metadata']['commit_hash'] = commit
        return projekti(aktiivinen), aktiivinen, ohitettu

    def test_arkistoidut_vaiheet_ja_laukaisut(self):
        p, aktiivinen, ohitettu = self.aineisto()
        tulos = tarkista(p, sivut([ohitettu, aktiivinen], 1))
        self.assertEqual(tulos['aktiivinen'], VERTAILU)
        self.assertEqual(tulos['ohitetut'], [OHITETTU])

    def test_arkistoidun_laukaisun_tyyppi_on_pakollinen(self):
        p, aktiivinen, ohitettu = self.aineisto()
        del ohitettu['deployment_trigger']['type']
        with self.assertRaisesRegex(pj.Hylatty, r'deployment_trigger\.type'):
            tarkista(p, sivut([ohitettu, aktiivinen], 1))

    def test_arkistoidun_listauksen_toisen_sivun_puuttuminen(self):
        p, aktiivinen, ohitettu = self.aineisto()
        with self.assertRaisesRegex(pj.Hylatty, 'ei ole täydellinen'):
            tarkista(p, sivut([ohitettu, aktiivinen], 1)[:1])

    def test_arkistoidun_aktiivisen_tietueen_ristiriita(self):
        p, aktiivinen, ohitettu = self.aineisto()
        eri = copy.deepcopy(aktiivinen)
        eri['latest_stage']['ended_on'] = '2020-01-01T00:00:03Z'
        with self.assertRaisesRegex(pj.Hylatty, 'ristiriidassa'):
            tarkista(p, sivut([ohitettu, eri], 1))


class Komentorivi(unittest.TestCase):
    def aja(self, p, *dd):
        with tempfile.TemporaryDirectory() as tmp:
            pp = Path(tmp, 'p.json')
            pp.write_text(json.dumps(p) if not isinstance(p, str) else p)
            polut = []
            for i, d in enumerate(dd, start=1):
                dp = Path(tmp, f'd{i}.json')
                dp.write_text(json.dumps(d) if not isinstance(d, str) else d)
                polut.append(str(dp))
            return subprocess.run([sys.executable, '-I', '-B', str(TOOLS / 'tarkista-pushin-jalkeen.py'),
                                   '--projekti-json', str(pp), '--deployments-json', *polut, '--projekti', PROJEKTI,
                                   '--commit', EHDOKAS, '--vertailu', VERTAILU], capture_output=True, text=True)

    def test_monisivuinen_komentorivi(self):
        s = sivut([ohitettu(), vertailu(), vanha(2), vanha(1)], 2)
        ok = self.aja(projekti(), *s)
        self.assertEqual(ok.returncode, 0, ok.stderr)
        ei = self.aja(projekti(), s[1])
        self.assertEqual(ei.returncode, 2)
        self.assertIn('sivunumero on 2', ei.stderr)
        ei = self.aja(projekti(), s[0])
        self.assertEqual(ei.returncode, 2)
        self.assertIn('ei ole täydellinen', ei.stderr)

    def test_hyvaksytty_ja_hylatty(self):
        ok = self.aja(projekti(), listaus(ohitettu(), vertailu()))
        self.assertEqual(ok.returncode, 0, ok.stderr)
        self.assertEqual(json.loads(ok.stdout)['ohitetut'], [OHITETTU])
        t = ohitettu()
        t['is_skipped'] = False
        ei = self.aja(projekti(), listaus(t, vertailu()))
        self.assertEqual(ei.returncode, 2)
        self.assertIn('PYSÄYTETTY', ei.stderr)
        self.assertEqual(ei.stdout, '')

    def test_rikkinainen_json(self):
        r = self.aja('{', listaus(ohitettu(), vertailu()))
        self.assertEqual(r.returncode, 2)
        self.assertNotIn('Traceback', r.stderr)


if __name__ == '__main__':
    unittest.main()
