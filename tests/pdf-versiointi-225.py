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
                    'pdf/musiikin-kartta.pdf', *v['tiiviste_pdft'](ROOT)):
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

    def test_linkitetty_puuttuu(self):
        (self.tmp / self.nykyinen).unlink()
        self.hylkaa('tiiviste-PDF puuttuu')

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


if __name__ == '__main__':
    unittest.main()
