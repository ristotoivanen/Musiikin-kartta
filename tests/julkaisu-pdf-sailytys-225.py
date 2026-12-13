#!/usr/bin/env python3
"""#225 KOR4: julkaisuportin L11 pysäyttää säilytettävän PDF-painoksen poiston tai muutoksen.

Säilytettävät: `pdf/musiikin-kartta.pdf` (jäädytetty pysyvä osoite) ja `pdf/musiikin-kartta-<10 hex>.pdf`.
Muiden tiedostojen L11-käytäntö (poisto = varoitus ilman --hylkaa-poistot, poikkeus ohittaa muutoksen) on ennallaan.
"""
import importlib.util
import shutil
import tempfile
import unittest
from pathlib import Path

TESTS = Path(__file__).resolve().parent
_spec = importlib.util.spec_from_file_location('julkaisusuojat_testit', TESTS / 'julkaisusuojat-225.py')
JS = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(JS)

H_PDF = b'%PDF-1.4 H-painos'
PAINOS_A = b'%PDF-1.4 painos A'
PAINOS_B = b'%PDF-1.4 painos B'
A_POLKU = 'pdf/musiikin-kartta-771cdc070e.pdf'
B_POLKU = 'pdf/musiikin-kartta-f9903fdfb4.pdf'
PERUS = {'index.html': b'<p>x</p>', 'pdf/musiikin-kartta.pdf': H_PDF, A_POLKU: PAINOS_A,
         'pdf/opas.pdf': b'%PDF muu', 'images/f.png': b'\x89PNG' + b'f' * 16}


class Sailytys(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix='pdf-sailytys-'))

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def pari(self, muutokset=None, poista=(), vanha=None):
        old = JS.write_artifact(self.tmp / 'vanha', dict(vanha or PERUS))
        files = dict(PERUS)
        files.update(muutokset or {})
        for path in poista:
            files.pop(path)
        new = JS.write_artifact(self.tmp / 'uusi', files)
        return old, new

    def l11(self, old, new, *extra):
        return JS.run(JS.L11, '--vanha', old, '--uusi', new, '--molemmat-suunnat', *extra)

    def test_kontrolli_ennallaan_ja_uusi_painos_hyvaksytaan(self):
        old, new = self.pari({B_POLKU: PAINOS_B})
        code, report, _ = self.l11(old, new)
        self.assertEqual(code, 0, report)
        # Palautussuunnassa uudempi painos saa puuttua (dokumentoitu H-rajoitus): vain varoitus.
        self.assertIn(('poistunut', B_POLKU), [(v['laji'], v['polku']) for v in report['varoitukset']])

    def test_jaadytetyn_osoitteen_poisto_hylataan_ilman_valitsinta(self):
        old, new = self.pari(poista=('pdf/musiikin-kartta.pdf',))
        code, report, _ = self.l11(old, new)
        self.assertEqual(code, 1, report)
        self.assertEqual(JS.kinds(report), ['sailytettava-pdf-poistunut'])

    def test_tiivistepainoksen_poisto_hylataan(self):
        old, new = self.pari(poista=(A_POLKU,))
        code, report, _ = self.l11(old, new)
        self.assertEqual(code, 1, report)
        self.assertEqual([(v['laji'], v['polku']) for v in report['virheet']], [('sailytettava-pdf-poistunut', A_POLKU)])

    def test_muutos_hylataan_myos_poikkeuksella(self):
        for polku in ('pdf/musiikin-kartta.pdf', A_POLKU):
            with self.subTest(polku=polku):
                shutil.rmtree(self.tmp / 'vanha', True)
                shutil.rmtree(self.tmp / 'uusi', True)
                muutettu = PERUS[polku] + b' muutettu'
                old, new = self.pari({polku: muutettu})
                code, report, _ = self.l11(old, new)
                self.assertEqual(code, 1, report)
                self.assertIn('sailytettava-pdf-muuttunut', JS.kinds(report))
                poikkeus = self.tmp / 'poikkeukset.json'
                poikkeus.write_text(JS.json.dumps({'versio': 1, 'poikkeukset': [{
                    'tunniste': 'PDF-X', 'tarkistin': 'L11', 'polku': polku, 'vanha_sha256': JS.sha(PERUS[polku]),
                    'uusi_sha256': JS.sha(muutettu), 'syy': 'koe: poikkeus ei saa ohittaa säilytystä',
                    'hyvaksyja': 'omistaja', 'hyvaksytty': '2026-12-09'}]}), encoding='utf-8')
                code, report, _ = self.l11(old, new, '--poikkeukset', str(poikkeus))
                self.assertEqual(code, 1, report)
                self.assertIn('sailytettava-pdf-muuttunut', JS.kinds(report))

    def test_muun_tiedoston_kaytanto_ennallaan(self):
        """Ei-säilytettävä PDF ja kuva: poisto on varoitus ilman --hylkaa-poistot (yleinen L11 ennallaan)."""
        old, new = self.pari(poista=('pdf/opas.pdf', 'images/f.png'))
        code, report, _ = self.l11(old, new)
        self.assertEqual(code, 0, report)
        self.assertEqual(sorted(v['polku'] for v in report['varoitukset'] if v['laji'] == 'poistunut'),
                         ['images/f.png', 'pdf/opas.pdf'])
        code, report, _ = self.l11(old, new, '--hylkaa-poistot')
        self.assertEqual(code, 1, report)
        self.assertEqual(JS.kinds(report), ['poistunut'])

    def test_nimimuoto_on_tarkka(self):
        """Vain täsmälleen tiivistemuotoiset nimet ovat säilytettäviä (ei kirjainkokomuunnelmia tai alihakemistoja)."""
        mod = JS.load(JS.L11, 'l11_moduuli')
        for polku, odotettu in (('pdf/musiikin-kartta.pdf', True), (A_POLKU, True), ('pdf/musiikin-kartta-771CDC070E.pdf', False),
                                ('pdf/musiikin-kartta-771cdc070.pdf', False), ('pdf/x/musiikin-kartta.pdf', False),
                                ('pdf/musiikin-kartta.pdf.bak', False), ('pdf/opas.pdf', False)):
            with self.subTest(polku=polku):
                self.assertEqual(mod.sailytettava(polku), odotettu)


if __name__ == '__main__':
    unittest.main()
