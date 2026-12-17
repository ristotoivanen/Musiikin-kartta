#!/usr/bin/env python3
"""#225 KOR4: PDF-painosluettelo pdf/painokset.json – täydellinen SHA-256, kattavuus ja vain kasvava historia."""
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
PAINOS = 'pdf/musiikin-kartta-771cdc070e.pdf'
PAINOS_SHA256 = '771cdc070e94dd6c3d13df87db62926d08a7fd9262fec765190f68780faa70d3'


def git(*a, cwd):
    return subprocess.run(['git', '-c', 'user.name=koe', '-c', 'user.email=koe@invalid', *a], cwd=cwd,
                          capture_output=True, text=True, check=True).stdout.strip()


class Painokset(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix='pdf-painokset-'))
        for rel in ('index.html', 'book/index.html', 'README.md', 'tools/julkaisu/julkaisualue.json',
                    'pdf/musiikin-kartta.pdf', 'pdf/painokset.json', *v['tiiviste_pdft'](ROOT)):
            (self.tmp / rel).parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(ROOT / rel, self.tmp / rel)
        git('init', '-q', cwd=self.tmp)
        git('add', '-A', cwd=self.tmp)
        git('commit', '-qm', 'pohja', cwd=self.tmp)

    def tearDown(self):
        shutil.rmtree(self.tmp)

    def luettelo(self):
        return json.loads((self.tmp / 'pdf/painokset.json').read_text())

    def kirjoita(self, data):
        (self.tmp / 'pdf/painokset.json').write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')

    def hylkaa(self, osa, ref=None):
        with self.assertRaises(v['Virhe']) as e:
            v['tarkista'](self.tmp, ref)
        self.assertIn(osa, str(e.exception))

    def test_repon_luettelo_ja_jaadytettava_painos(self):
        rivit = {r['polku']: r for r in json.loads((ROOT / 'pdf/painokset.json').read_text())['painokset']}
        self.assertEqual(rivit['pdf/musiikin-kartta.pdf']['sha256'], v['JAADYTETTY_SHA256'])
        self.assertEqual(rivit[PAINOS]['sha256'], PAINOS_SHA256)
        self.assertEqual((rivit[PAINOS]['tavuja'], rivit[PAINOS]['sivuja']), (2610156, 69))
        self.assertIn(v['tarkista'](self.tmp, 'HEAD'), rivit)

    def test_painoksen_hyvaksyntamerkinta_vastaa_tilaa(self):
        rivi = next(r for r in self.luettelo()['painokset'] if r['polku'] == PAINOS)
        self.assertIn(rivi['tila'], {'julkaistava-ehdokas', v['SYRJAYTETTY'], 'julkaistu', 'julkaistu-jaadytetty'})
        if rivi['tila'] in {'julkaistava-ehdokas', v['SYRJAYTETTY']}:
            self.assertIsNone(rivi['hyvaksynta'])
        else:
            hyv = rivi['hyvaksynta']
            self.assertIsInstance(hyv, dict, 'julkaistu painos tarvitsee omistajan hyväksyntämerkinnän')
            for kentta in ('hyvaksyja', 'paiva'):
                self.assertIsInstance(hyv.get(kentta), str)
                self.assertTrue(hyv[kentta].strip())

    def test_luettelo_puuttuu(self):
        (self.tmp / 'pdf/painokset.json').unlink()
        self.hylkaa('painokset.json puuttuu')

    def test_luetteloimaton_painos(self):
        data = self.luettelo()
        data['painokset'] = [r for r in data['painokset'] if r['polku'] != PAINOS]
        self.kirjoita(data)
        self.hylkaa('painosluettelosta puuttuu')

    def test_vaara_tiiviste_tai_koko(self):
        for kentta, arvo in (('sha256', PAINOS_SHA256[:-1] + '0'), ('tavuja', 2610155)):
            with self.subTest(kentta=kentta):
                data = self.luettelo()
                next(r for r in data['painokset'] if r['polku'] == PAINOS)[kentta] = arvo
                self.kirjoita(data)
                self.hylkaa('ei vastaa painosluettelon')

    def test_luetteloitu_painos_poistettu(self):
        (self.tmp / PAINOS).unlink()
        with self.assertRaises(v['Virhe']):
            v['tarkista'](self.tmp)

    def test_kahdesti_ja_virheellinen_rivi(self):
        data = self.luettelo()
        data['painokset'].append(dict(data['painokset'][1]))
        self.kirjoita(data)
        self.hylkaa('kahdesti')
        for rivi in ({'polku': 'pdf/muu.pdf', 'sha256': '0' * 64, 'tavuja': 1, 'alkupera': {}},
                     {'polku': PAINOS, 'sha256': PAINOS_SHA256[:10], 'tavuja': 1, 'alkupera': {}},
                     {'polku': PAINOS, 'sha256': PAINOS_SHA256, 'tavuja': True, 'alkupera': {}}):
            with self.subTest(rivi=rivi):
                data = self.luettelo()
                data['painokset'] = [data['painokset'][0], rivi]
                self.kirjoita(data)
                self.hylkaa('virheellinen painosrivi')

    def test_vain_kasvava_poisto_luettelosta(self):
        """Uusi painos julkaistaan, ja vanha poistetaan yhdessä (tiedosto, rivi ja alue): vain viitevertailu havaitsee."""
        uusi_pdf = self.tmp / 'uusi.pdf'
        uusi_pdf.write_bytes(b'%PDF-1.7\nseuraava\n')
        v['versioi'](uusi_pdf, self.tmp)
        uusi_pdf.unlink()
        git('add', '-A', cwd=self.tmp)
        git('commit', '-qm', 'seuraava painos', cwd=self.tmp)
        data = self.luettelo()
        data['painokset'] = [r for r in data['painokset'] if r['polku'] != PAINOS]
        self.kirjoita(data)
        (self.tmp / PAINOS).unlink()
        alue_polku = self.tmp / 'tools/julkaisu/julkaisualue.json'
        alue = json.loads(alue_polku.read_text())
        if PAINOS in alue['juuritiedostot']:
            alue['juuritiedostot'].remove(PAINOS)
        alue_polku.write_text(json.dumps(alue, ensure_ascii=False, indent=2) + '\n')
        v['tarkista'](self.tmp)  # ilman viitettä paikallinen tila on sisäisesti johdonmukainen
        self.hylkaa('poistettu luettelosta', 'HEAD')

    def test_syrjaytetyn_ehdokkaan_tavut_sailyvat_julkaisualueen_ulkopuolella(self):
        data = self.luettelo()
        old = next(row for row in data['painokset'] if row['polku'] == PAINOS)
        active = v['tarkista'](self.tmp)
        if active == PAINOS:
            new_pdf = self.tmp / 'uusi.pdf'
            new_pdf.write_bytes(b'%PDF-1.7\nuusi\n')
            active = v['versioi'](new_pdf, self.tmp)
            data = self.luettelo()
            old = next(row for row in data['painokset'] if row['polku'] == PAINOS)
        old['tila'] = v['SYRJAYTETTY']
        self.kirjoita(data)
        area_path = self.tmp / 'tools/julkaisu/julkaisualue.json'
        area = json.loads(area_path.read_text())
        if PAINOS in area['juuritiedostot']:
            area['juuritiedostot'].remove(PAINOS)
        area_path.write_text(json.dumps(area))
        self.assertEqual(v['tarkista'](self.tmp), active)
        self.assertEqual(v['sha256']((self.tmp / PAINOS).read_bytes()), PAINOS_SHA256)

        area['juuritiedostot'].append(PAINOS)
        area_path.write_text(json.dumps(area))
        self.hylkaa('syrjäytettyä ehdokasta')
        old['tila'] = 'julkaistu'
        old['hyvaksynta'] = {'hyvaksyja': 'koe', 'paiva': '2026-12-12'}
        self.kirjoita(data)
        git('add', '-A', cwd=self.tmp)
        git('commit', '-qm', 'julkaistu painos', cwd=self.tmp)
        old['tila'] = v['SYRJAYTETTY']
        self.kirjoita(data)
        self.hylkaa('hyväksyttyä tai julkaistua painosta ei voi syrjäyttää')
        old['hyvaksynta'] = None
        self.kirjoita(data)
        self.hylkaa('julkaistua painosta ei voi palauttaa', 'HEAD')

    def test_vain_kasvava_kenttamuutos(self):
        for kentta, arvo in (('alkupera', {'koonticommit': 'muutettu'}), ('tavuja', 1), ('sha256', '0' * 64)):
            with self.subTest(kentta=kentta):
                data = json.loads(git('show', 'HEAD:pdf/painokset.json', cwd=self.tmp))
                next(r for r in data['painokset'] if r['polku'] == PAINOS)[kentta] = arvo
                self.kirjoita(data)
                with self.assertRaises(v['Virhe']):
                    v['tarkista'](self.tmp, 'HEAD')

    def test_tila_ja_hyvaksynta_saavat_taydentya(self):
        active = v['tarkista'](self.tmp)
        data = self.luettelo()
        rivi = next(r for r in data['painokset'] if r['polku'] == active)
        rivi['tila'], rivi['hyvaksynta'] = 'julkaistu', {'hyvaksyja': 'omistaja', 'paiva': '2026-12-31'}
        rivi['julkaisu'] = 'LAB'
        self.kirjoita(data)
        self.assertEqual(v['tarkista'](self.tmp, 'HEAD'), active)

    def test_uusi_painos_lisataan_luetteloon_ja_vanhat_sailyvat(self):
        uusi_pdf = self.tmp / 'uusi.pdf'
        vanhat = {r['polku'] for r in self.luettelo()['painokset']}
        uusi_pdf.write_bytes(b'%PDF-1.7\nkoe\n')
        uusi = v['versioi'](uusi_pdf, self.tmp)
        rivit = {r['polku']: r for r in self.luettelo()['painokset']}
        self.assertEqual(set(rivit), vanhat | {uusi})
        self.assertEqual(v['tarkista'](self.tmp, 'HEAD'), uusi)

    def test_komentorivi_vertaa_ref(self):
        ok = subprocess.run([sys.executable, '-I', '-B', str(TOOL), '--tarkista', '--vertaa-ref', 'HEAD',
                             '--juuri', str(self.tmp)], capture_output=True, text=True)
        self.assertEqual(ok.returncode, 0, ok.stderr)
        ei = subprocess.run([sys.executable, '-I', '-B', str(TOOL), '--tarkista', '--vertaa-ref', 'ei-olemassa',
                             '--juuri', str(self.tmp)], capture_output=True, text=True)
        self.assertEqual(ei.returncode, 1)


if __name__ == '__main__':
    unittest.main()
