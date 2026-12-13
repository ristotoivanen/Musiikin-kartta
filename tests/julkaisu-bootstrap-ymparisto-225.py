#!/usr/bin/env python3
"""#225 KOR2: bootstrapin (`tools/julkaisu/varmista-bootstrap.sh`) käynnistysympäristön negatiiviset kontrollit.

Jokainen kontrolli ajaa tarkistimen ilman argumentteja: ympäristön tarkistukset tehdään ennen argumenttien
tarkistusta, joten hyväksytty ympäristö pysähtyy vasta viestiin "anna BETA HEAD …" eikä mitään haeta verkosta.

Testit osoittavat myös rajan: kun ketju ohitetaan, BASH_ENV ajetaan ennen tarkistimen ensimmäistä riviä.
Tarkistin havaitsee sen jälkikäteen, mutta ei voi estää sitä. Suoja syntyy luotetusta käynnistysketjusta.
"""
import os
import shutil
import stat
import subprocess
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKRIPTI = ROOT / 'tools/julkaisu/varmista-bootstrap.sh'
KIINTEA_PATH = '/usr/bin:/bin:/usr/sbin:/sbin'
TYOKALUT = ('/bin/bash', '/usr/bin/env', '/usr/bin/git', '/usr/bin/jq', '/usr/bin/shasum', '/usr/bin/awk',
            '/usr/bin/grep', '/usr/bin/tr', '/usr/bin/sort', '/usr/bin/stat')
ARGUMENTTIVIRHE = 'anna BETA HEAD TESTIMERGE PUU'


@unittest.skipUnless(all(os.path.isfile(t) for t in TYOKALUT), 'järjestelmätyökalut puuttuvat (bootstrap ajetaan macOS:llä)')
class Kaynnistysketju(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix='bootstrap-ymparisto-'))
        self.gh = self.tmp / 'gh-kanoninen'
        self.gh.write_text('#!/bin/sh\nexit 0\n')
        self.gh.chmod(0o755)
        self.merkki = self.tmp / 'suoritettiin'

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def ketju(self, **lisa):
        """Dokumentoitu ketju: env -i, kiinteä PATH, /bin/bash --noprofile --norc. Lisämuuttujat menevät ulompaan
        ympäristöön (kuin omistajan shellistä), eivät tarkistimelle."""
        ulompi = dict(os.environ, **lisa)
        return subprocess.run(['/usr/bin/env', '-i', f'HOME={os.environ.get("HOME", "/")}', f'PATH={KIINTEA_PATH}',
                               f'KMK_GH={self.gh}', '/bin/bash', '--noprofile', '--norc', str(SKRIPTI)],
                              cwd=ROOT, env=ulompi, capture_output=True, text=True)

    def suoraan(self, ymparisto, *, bash='/bin/bash'):
        """Ketju ohitettu: tarkistin saa annetun ympäristön sellaisenaan."""
        return subprocess.run([bash, str(SKRIPTI)], cwd=ROOT, env=ymparisto, capture_output=True, text=True)

    def puhdas(self, **muutokset):
        ymp = {'HOME': os.environ.get('HOME', '/'), 'PATH': KIINTEA_PATH, 'KMK_GH': str(self.gh)}
        ymp.update(muutokset)
        return ymp

    def pysahtyy(self, r, osa):
        self.assertEqual(r.returncode, 1, r.stdout + r.stderr)
        self.assertIn('BOOTSTRAP KESKEYTYI', r.stderr)
        self.assertIn(osa, r.stderr)
        self.assertNotIn(ARGUMENTTIVIRHE, r.stderr, 'ympäristövirheen on pysäytettävä ennen argumentteja')

    def bash_env_tiedosto(self):
        polku = self.tmp / 'bash_env.sh'
        polku.write_text(f': > {self.merkki}\n')
        return str(polku)

    # --- kontrolli ---
    def test_kontrolli_luotettu_ketju_hyvaksyy_ympariston(self):
        r = self.ketju()
        self.assertEqual(r.returncode, 1)
        self.assertIn(ARGUMENTTIVIRHE, r.stderr)
        for tyokalu in ('/bin/bash', '/usr/bin/git', '/usr/bin/jq', '/usr/bin/shasum', str(self.gh)):
            self.assertRegex(r.stderr, rf'Käynnistysketju: {tyokalu} [0-9a-f]{{64}}\n')

    def test_kontrolli_suora_ajo_puhtaalla_ymparistolla(self):
        r = self.suoraan(self.puhdas())
        self.assertIn(ARGUMENTTIVIRHE, r.stderr)

    # --- BASH_ENV ja ENV ---
    def test_bash_env_ketjussa_ei_suoriteta(self):
        r = self.ketju(BASH_ENV=self.bash_env_tiedosto())
        self.assertIn(ARGUMENTTIVIRHE, r.stderr)
        self.assertFalse(self.merkki.exists(), 'env -i -ketjun on pudotettava BASH_ENV')

    def test_bash_env_ilman_ketjua_suoritetaan_ennen_tarkistusta(self):
        """Raja: tarkistin havaitsee BASH_ENV:n, mutta sen koodi on jo ajettu (ei suojaa ilman ketjua)."""
        r = self.suoraan(self.puhdas(BASH_ENV=self.bash_env_tiedosto()))
        self.pysahtyy(r, 'BASH_ENV')
        self.assertTrue(self.merkki.exists(), 'BASH_ENV ajetaan ennen tarkistimen ensimmäistä riviä')

    def test_env_muuttuja(self):
        self.pysahtyy(self.suoraan(self.puhdas(ENV='/dev/null')), 'ENV')

    # --- viedyt funktiot ---
    def test_viety_funktio_jq(self):
        r = self.suoraan(self.puhdas(**{'BASH_FUNC_jq%%': '() {  return 0\n}'}))
        self.pysahtyy(r, 'bash-funktioita')

    def test_viety_funktio_compgen_ei_ohita_tarkistusta(self):
        """K1 P3-2: BASH_FUNC_compgen%% ohitti aiemmin ympäristötarkistuksen."""
        r = self.suoraan(self.puhdas(GIT_DIR='/x', **{'BASH_FUNC_compgen%%': '() {  :\n}'}))
        self.pysahtyy(r, 'bash-funktioita')

    def test_viety_funktio_ketjussa_ei_periydy(self):
        r = self.ketju(**{'BASH_FUNC_jq%%': '() {  return 0\n}', 'BASH_FUNC_compgen%%': '() {  :\n}'})
        self.assertIn(ARGUMENTTIVIRHE, r.stderr)

    # --- PATH ja suoritustiedostot ---
    def vaarennetut_tyokalut(self):
        hak = self.tmp / 'vaara-bin'
        hak.mkdir()
        for nimi in ('git', 'jq', 'shasum', 'gh', 'awk', 'grep', 'tr', 'sort', 'stat'):
            t = hak / nimi
            t.write_text(f'#!/bin/sh\n: > {self.merkki}\nexit 0\n')
            t.chmod(0o755)
        return hak

    def test_path_manipulointi_pysaytetaan(self):
        hak = self.vaarennetut_tyokalut()
        r = self.suoraan(self.puhdas(PATH=f'{hak}:{KIINTEA_PATH}'))
        self.pysahtyy(r, 'PATH ei ole kiinteä')
        self.assertFalse(self.merkki.exists(), 'väärennettyä työkalua ei saa ajaa')

    def test_tyokalut_absoluuttisista_poluista(self):
        """Lähde ei kutsu git-, jq-, shasum-, awk-, grep-, tr- tai sort-komentoa PATH-haulla."""
        teksti = SKRIPTI.read_text()
        koodi = '\n'.join(rivi for rivi in teksti.splitlines() if not rivi.lstrip().startswith('#'))
        import re
        for nimi in ('git', 'jq', 'gh', 'shasum', 'awk', 'grep', 'tr', 'sort', 'stat'):
            with self.subTest(nimi=nimi):
                self.assertNotRegex(koodi, rf'(^|[\s(|$]){nimi}\s+-', f'{nimi} kutsutaan ilman absoluuttista polkua')

    def test_kmk_gh_puuttuu_tai_ei_kanoninen(self):
        self.pysahtyy(self.suoraan(self.puhdas(KMK_GH='')), 'KMK_GH')
        self.pysahtyy(self.suoraan(self.puhdas(KMK_GH='gh')), 'KMK_GH')
        linkki = self.tmp / 'gh-linkki'
        linkki.symlink_to(self.gh)
        self.pysahtyy(self.suoraan(self.puhdas(KMK_GH=str(linkki))), 'KMK_GH')

    def test_kmk_gh_ryhman_kirjoitettava(self):
        self.gh.chmod(0o775)
        self.pysahtyy(self.suoraan(self.puhdas()), 'kirjoitettavissa')
        self.gh.chmod(0o757)
        self.pysahtyy(self.suoraan(self.puhdas()), 'kirjoitettavissa')

    # --- muut ohjaavat muuttujat ---
    def test_sallimattomat_muuttujat(self):
        for nimi, arvo in (('PERL5OPT', '-Mstrict'), ('PERL5LIB', '/tmp'), ('GIT_DIR', '/x'), ('GH_TOKEN', 'x'),
                           ('HTTPS_PROXY', 'http://x'), ('LANG', 'C'),
                           ('JQ_COLORS', '0'), ('CDPATH', '/')):
            with self.subTest(nimi=nimi):
                self.pysahtyy(self.suoraan(self.puhdas(**{nimi: arvo})), nimi)

    def test_dyld_ei_vaikuta(self):
        """macOS:n SIP poistaa DYLD_*-muuttujat ennen suojatun /bin/bashin käynnistystä, joten tarkistin ei näe niitä.
        Hyväksytään kumpi tahansa: tarkistin pysäyttää nimeämällä muuttujan, tai muuttuja ei päässyt ympäristöön."""
        r = self.suoraan(self.puhdas(DYLD_INSERT_LIBRARIES='/ei-olemassa.dylib'))
        self.assertEqual(r.returncode, 1)
        self.assertTrue('DYLD_INSERT_LIBRARIES' in r.stderr or ARGUMENTTIVIRHE in r.stderr, r.stderr)

    def test_shebang_ei_hae_bashia_pathista(self):
        self.assertTrue(SKRIPTI.read_text().startswith('#!/bin/bash\n'))
        self.assertTrue(os.access(SKRIPTI, os.R_OK))
        self.assertFalse(SKRIPTI.stat().st_mode & (stat.S_IWGRP | stat.S_IWOTH))


if __name__ == '__main__':
    unittest.main()
