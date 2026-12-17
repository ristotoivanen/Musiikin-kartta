#!/usr/bin/env python3
"""#225 H5: sisältötiivisteellisen PDF-osoitteen generaattori ja sen säännöt (väliaikainen kopio repon tiedostoista)."""
import hashlib
import json
import runpy
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOOL = ROOT / 'tools/pdf/versioi-pdf.py'
v = runpy.run_path(str(TOOL), run_name='versioi_pdf')


class Pohja(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix='pdf-versiointi-'))
        for rel in ('index.html', 'book/index.html', 'README.md', 'tools/julkaisu/julkaisualue.json',
                    'pdf/musiikin-kartta.pdf', 'pdf/painokset.json', *v['tiiviste_pdft'](ROOT)):
            (self.tmp / rel).parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(ROOT / rel, self.tmp / rel)
        self.nykyinen = v['tarkista'](self.tmp)

    def tearDown(self):
        shutil.rmtree(self.tmp)

    def hylkaa(self, osa):
        with self.assertRaises(v['Virhe']) as e:
            v['tarkista'](self.tmp)
        self.assertIn(osa, str(e.exception))

    def uusi_pdf(self, sisalto=b'%PDF-1.7\nuusi painos\n'):
        path = self.tmp / 'uusi.pdf'
        path.write_bytes(sisalto)
        return path


class Tarkistus(Pohja):
    def test_repon_tila_hyvaksytaan(self):
        self.assertRegex(self.nykyinen, r'^pdf/musiikin-kartta-[0-9a-f]{10}\.pdf$')

    def test_jaadytetty_muuttuu(self):
        (self.tmp / 'pdf/musiikin-kartta.pdf').write_bytes(b'%PDF-uusi')
        self.hylkaa('jäädytetty')

    def test_nimi_ei_vastaa_sisaltoa(self):
        (self.tmp / self.nykyinen).write_bytes(b'%PDF-muutettu')
        self.hylkaa('nimi ei vastaa')

    def test_linkki_vanhaan_osoitteeseen(self):
        p = self.tmp / 'book/index.html'
        p.write_text(p.read_text().replace(self.nykyinen, 'pdf/musiikin-kartta.pdf'))
        self.hylkaa('yhteen tiiviste-PDF:ään')

    def test_linkki_puuttuu_tiedostosta(self):
        p = self.tmp / 'README.md'
        p.write_text(p.read_text().replace(self.nykyinen, 'pdf/'))
        self.hylkaa('linkki puuttuu')

    def test_vaarat_osoitteet_linkissa(self):
        for vaara in (self.nykyinen.replace('.pdf', '.PDF'), self.nykyinen[:-5] + '.pdf',
                      self.nykyinen.replace(self.nykyinen[20:30], self.nykyinen[20:30].upper()), 'pdf/musiikin-kartta-0000000000.pdf'):
            with self.subTest(vaara=vaara):
                p = self.tmp / 'index.html'
                alkuperainen = p.read_text()
                p.write_text(alkuperainen.replace(self.nykyinen, vaara))
                with self.assertRaises(v['Virhe']):
                    v['tarkista'](self.tmp)
                p.write_text(alkuperainen)

    def test_linkitetty_puuttuu(self):
        (self.tmp / self.nykyinen).unlink()
        self.hylkaa('linkitettyä PDF:ää' if v['tiiviste_pdft'](self.tmp) else 'tiiviste-PDF puuttuu')

    def test_julkaisualueesta_puuttuu(self):
        p = self.tmp / 'tools/julkaisu/julkaisualue.json'
        data = json.loads(p.read_text())
        data['juuritiedostot'].remove(self.nykyinen)
        p.write_text(json.dumps(data))
        self.hylkaa('julkaisualueesta')


class Versiointi(Pohja):
    def test_uusi_painos(self):
        sisalto = b'%PDF-1.7\nuusi painos\n'
        uusi = v['versioi'](self.uusi_pdf(sisalto), self.tmp)
        self.assertEqual(uusi, f'pdf/musiikin-kartta-{hashlib.sha256(sisalto).hexdigest()[:10]}.pdf')
        self.assertEqual((self.tmp / uusi).read_bytes(), sisalto)
        self.assertTrue((self.tmp / self.nykyinen).exists(), 'aiempaa tiiviste-PDF:ää ei poisteta')
        self.assertEqual(hashlib.sha256((self.tmp / 'pdf/musiikin-kartta.pdf').read_bytes()).hexdigest(),
                         v['JAADYTETTY_SHA256'])
        self.assertIn(f'href="{uusi}"', (self.tmp / 'index.html').read_text())
        self.assertIn(f'href="../{uusi}"', (self.tmp / 'book/index.html').read_text())
        self.assertIn(uusi, (self.tmp / 'README.md').read_text())
        juuri = json.loads((self.tmp / 'tools/julkaisu/julkaisualue.json').read_text())['juuritiedostot']
        self.assertIn(uusi, juuri)
        self.assertIn(self.nykyinen, juuri)
        self.assertIn('pdf/musiikin-kartta.pdf', juuri)
        rivit = {r['polku']: r for r in json.loads((self.tmp / 'pdf/painokset.json').read_text())['painokset']}
        self.assertEqual((rivit[uusi]['sha256'], rivit[uusi]['tila']), (hashlib.sha256(sisalto).hexdigest(),
                                                                       'uusi-katselmoimaton'))
        self.assertIn(self.nykyinen, rivit)
        self.assertEqual(v['tarkista'](self.tmp), uusi)

    def test_sama_painos_uudelleen_on_idempotentti(self):
        uusi = v['versioi'](self.uusi_pdf(), self.tmp)
        ennen = {p: p.read_bytes() for p in self.tmp.rglob('*') if p.is_file()}
        self.assertEqual(v['versioi'](self.uusi_pdf(), self.tmp), uusi)
        self.assertEqual({p: p.read_bytes() for p in self.tmp.rglob('*') if p.is_file()}, ennen)

    def test_hylkaa_ei_pdf_ja_jaadytetyn_sisallon(self):
        with self.assertRaises(v['Virhe']):
            v['versioi'](self.uusi_pdf(b'<html>'), self.tmp)
        with self.assertRaises(v['Virhe']):
            v['versioi'](self.uusi_pdf((ROOT / 'pdf/musiikin-kartta.pdf').read_bytes()), self.tmp)

    def test_tiivisteen_torma(self):
        sisalto = b'%PDF-1.7\ntormays\n'
        nimi = f'pdf/musiikin-kartta-{hashlib.sha256(sisalto).hexdigest()[:10]}.pdf'
        (self.tmp / nimi).write_bytes(b'%PDF-toinen')
        with self.assertRaises(v['Virhe']):
            v['versioi'](self.uusi_pdf(sisalto), self.tmp)

    def test_komentorivi(self):
        ok = subprocess.run([sys.executable, '-I', '-B', str(TOOL), '--tarkista', '--juuri', str(self.tmp)],
                            capture_output=True, text=True)
        self.assertEqual((ok.returncode, ok.stdout.strip()), (0, self.nykyinen))
        (self.tmp / 'pdf/musiikin-kartta.pdf').write_bytes(b'%PDF-x')
        ei = subprocess.run([sys.executable, '-I', '-B', str(TOOL), '--tarkista', '--juuri', str(self.tmp)],
                            capture_output=True, text=True)
        self.assertEqual(ei.returncode, 1)
        self.assertIn('PDF-VERSIOINTI HYLÄTTY', ei.stderr)



class Toistettavuus(unittest.TestCase):
    """rakenna-pdf.py: koontipäivä ja PDF:n päiväykset eivät riipu koontihetkestä (#225 J3)."""

    def setUp(self):
        self.r = runpy.run_path(str(ROOT / 'tools/pdf/rakenna-pdf.py'), run_name='rakenna_pdf')

    def test_paivaykset_vakioidaan_saman_pituisina(self):
        import datetime
        pdf = b"%PDF-1.4\n<</CreationDate (D:20261208160548+00'00')\n/ModDate (D:20261208160548+00'00')>>\nxref"
        out = self.r['vakioi_paivaykset'](pdf, datetime.date(2026, 11, 14))
        self.assertEqual(len(out), len(pdf))
        self.assertEqual(out.count(b"(D:20261114000000+00'00')"), 2)
        for huono in (pdf.replace(b'/ModDate', b'/Mod'), pdf.replace(b"+00'00'", b"+02'00'")):
            with self.assertRaises(SystemExit):
                self.r['vakioi_paivaykset'](huono, datetime.date(2026, 11, 14))

    def test_source_date_epoch(self):
        import os
        vanha = os.environ.get('SOURCE_DATE_EPOCH')
        os.environ['SOURCE_DATE_EPOCH'] = '1763164800'
        try:
            self.assertEqual(str(self.r['koontipaiva']()), '2025-11-15')
        finally:
            if vanha is None:
                del os.environ['SOURCE_DATE_EPOCH']
            else:
                os.environ['SOURCE_DATE_EPOCH'] = vanha

    def test_paiva_ei_riipu_rootista_eika_tyohakemistosta(self):
        """#151:n lähdetesti korvaa ROOTin tyhjällä hakemistolla; päivä tulee silti lähteistä (CI 48127816523)."""
        import os, tempfile
        from unittest.mock import patch
        odotettu = self.r['koontipaiva']()
        g = self.r['koontipaiva'].__globals__
        vanha_cwd = os.getcwd()
        with tempfile.TemporaryDirectory() as tmp, patch.dict(g, {'ROOT': Path(tmp)}):
            os.chdir(tmp)
            try:
                self.assertEqual(self.r['koontipaiva'](), odotettu)
            finally:
                os.chdir(vanha_cwd)

    def test_lahteet_gitin_ulkopuolella_vaativat_epochin(self):
        import os, shutil, tempfile
        from unittest.mock import patch
        g = self.r['koontipaiva'].__globals__
        with tempfile.TemporaryDirectory() as tmp:
            kopio = Path(tmp) / 'tools' / 'pdf'
            kopio.mkdir(parents=True)
            vanha = os.environ.pop('SOURCE_DATE_EPOCH', None)
            try:
                with patch.dict(g, {'HERE': kopio, 'BOOK': Path(tmp) / 'book'}):
                    with self.assertRaises(SystemExit):
                        self.r['koontipaiva']()
                    os.environ['SOURCE_DATE_EPOCH'] = '1796688000'
                    self.assertEqual(str(self.r['koontipaiva']()), '2026-12-08')
            finally:
                os.environ.pop('SOURCE_DATE_EPOCH', None)
                if vanha is not None:
                    os.environ['SOURCE_DATE_EPOCH'] = vanha

    def test_paiva_ei_riipu_linkkisivuista(self):
        lahde = (ROOT / 'tools/pdf/rakenna-pdf.py').read_text()
        self.assertNotIn("'book/index.html'", lahde)
        self.assertNotIn('versioi-pdf.py', lahde.split('def lahteiden_epoch')[1].split('\ndef ')[0].split('lahteet = ')[1])


if __name__ == '__main__':
    unittest.main()
