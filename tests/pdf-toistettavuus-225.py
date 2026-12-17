#!/usr/bin/env python3
"""#225 J9: PDF-koonnin toistettavuus ja koontipäivän kiinnitys (SOURCE_DATE_EPOCH).

    python3 -B tests/pdf-toistettavuus-225.py                              # päivätason testit (täysi historia)
    PDF_TOISTETTAVUUS_KOONTI=1 python3 -B tests/pdf-toistettavuus-225.py   # + Chrome-koonnit tavuvertailuna

Varmistaa, että koontipäivä ei riipu kloonin syvyydestä: matala klooni ilman SOURCE_DATE_EPOCH-arvoa pysähtyy,
samalla arvolla täysi ja matala klooni antavat saman päivän (ja PDF:n), eikä myöhempi muu commit muuta päivää.
"""
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOOL = 'tools/pdf/rakenna-pdf.py'
ENV = {k: v for k, v in os.environ.items() if k != 'SOURCE_DATE_EPOCH'}
CI = os.environ.get('GITHUB_ACTIONS') == 'true'
KOONTIKOE = CI or os.environ.get('PDF_TOISTETTAVUUS_KOONTI') == '1'


def git(*a, cwd, env=None):
    return subprocess.run(['git', *a], cwd=cwd, capture_output=True, text=True, check=True, env=env).stdout.strip()


def ymparisto(epoch=None):
    return dict(ENV, **({'SOURCE_DATE_EPOCH': epoch} if epoch else {}))


def aja(cwd, *a, epoch=None):
    return subprocess.run([sys.executable, '-B', TOOL, *a], cwd=cwd, capture_output=True, text=True,
                          env=ymparisto(epoch))


def paiva(cwd, epoch=None):
    koodi = "import runpy; print(runpy.run_path('tools/pdf/rakenna-pdf.py', run_name='x')['koontipaiva']())"
    return subprocess.run([sys.executable, '-B', '-c', koodi], cwd=cwd, capture_output=True, text=True,
                          env=ymparisto(epoch))



class Kiinnitys(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        if CI and not os.environ.get('CHROME'):
            raise RuntimeError('CI vaatii kiinnitetyn CHROME-binäärin.')
        if git('rev-parse', '--is-shallow-repository', cwd=ROOT) != 'false':
            raise RuntimeError('Toistettavuuskoe vaatii täyden historian (fetch-depth: 0).')
        cls.tmp = Path(tempfile.mkdtemp(prefix='pdf-toistettavuus-'))
        cls.addClassCleanup(shutil.rmtree, cls.tmp, ignore_errors=True)
        head = git('rev-parse', 'HEAD', cwd=ROOT)
        cls.taysi = cls.tmp / 'taysi'
        git('clone', '-q', '--no-local', '--no-checkout', f'file://{ROOT}', str(cls.taysi), cwd=cls.tmp)
        git('checkout', '-q', head, cwd=cls.taysi)
        git('branch', '-f', 'toistettavuus-koe', head, cwd=cls.taysi)
        cls.matala = cls.tmp / 'matala'
        git('clone', '-q', '--depth', '1', '--no-local', '--branch', 'toistettavuus-koe', f'file://{cls.taysi}',
            str(cls.matala), cwd=cls.tmp)
        epoch = aja(cls.taysi, '--lahteiden-epoch')
        if epoch.returncode != 0 or not epoch.stdout.strip().isdigit():
            raise RuntimeError(f'Epochin määritys epäonnistui: {epoch.stderr[-500:]}')
        cls.epoch = epoch.stdout.strip()
        if KOONTIKOE:
            pinned = os.environ.get('SOURCE_DATE_EPOCH')
            if (CI or pinned is not None) and pinned != cls.epoch:
                raise RuntimeError('CI:n kiinnitetty epoch ei vastaa täyden kloonin epochia.')

    def test_epoch_on_lahteiden_viimeisin_commit(self):
        self.assertTrue(self.epoch.isdigit(), self.epoch)
        self.assertEqual(git('rev-parse', '--is-shallow-repository', cwd=self.matala), 'true')

    def test_matala_klooni_ilman_epochia_pysahtyy(self):
        for r in (aja(self.matala, '--lahteiden-epoch'), paiva(self.matala)):
            self.assertNotEqual(r.returncode, 0, r.stdout)
            self.assertIn('Matala Git-klooni', r.stderr)

    def test_matala_pdf_koonti_pysahtyy_ennen_chromea(self):
        r = aja(self.matala, '--out', str(self.tmp / 'ei-synny.pdf'))
        self.assertNotEqual(r.returncode, 0)
        self.assertIn('Matala Git-klooni', r.stderr)
        self.assertFalse((self.tmp / 'ei-synny.pdf').exists())

    def test_lahdetestit_toimivat_matalassa_ilman_epochia(self):
        """Lähde-HTML ei ole julkaistava PDF: #151 --source-only ja #117 toimivat matalissa CI-klooneissa ennallaan."""
        for args in (['tests/issue-151-pdf.py', '--source-only'], ['tests/issue-117-pdf-sources.py']):
            r = subprocess.run([sys.executable, '-B', *args], cwd=self.matala, capture_output=True, text=True,
                               env=ymparisto())
            self.assertEqual(r.returncode, 0, r.stderr[-400:])

    def test_sama_epoch_sama_paiva_taydessa_ja_matalassa(self):
        a, b = paiva(self.taysi, self.epoch), paiva(self.matala, self.epoch)
        self.assertEqual((a.returncode, b.returncode), (0, 0), a.stderr + b.stderr)
        self.assertEqual(a.stdout, b.stdout)
        self.assertEqual(paiva(self.taysi).stdout, a.stdout, 'täysi klooni ilman epochia = lähteiden epoch')

    def test_myohempi_muu_commit_ei_muuta_paivaa(self):
        kopio = self.tmp / 'myohempi'
        shutil.copytree(self.taysi, kopio, symlinks=True)
        (kopio / 'README.md').write_text((kopio / 'README.md').read_text() + '\nkoe\n')
        env = dict(ENV, GIT_AUTHOR_DATE='2030-01-01T00:00:00Z', GIT_COMMITTER_DATE='2030-01-01T00:00:00Z')
        git('-c', 'user.name=koe', '-c', 'user.email=koe@invalid', 'commit', '-qam', 'koe', cwd=kopio, env=env)
        self.assertEqual(aja(kopio, '--lahteiden-epoch').stdout.strip(), self.epoch)

    @unittest.skipUnless(KOONTIKOE, 'Chrome-koonti: PDF_TOISTETTAVUUS_KOONTI=1')
    def test_pdf_tavulleen_sama_taydessa_ja_matalassa(self):
        tulokset = []
        for nimi, juuri in (('taysi-1', self.taysi), ('taysi-2', self.taysi), ('matala', self.matala)):
            ulos = self.tmp / f'{nimi}.pdf'
            r = aja(juuri, '--out', str(ulos), epoch=self.epoch)
            self.assertEqual(r.returncode, 0, r.stderr[-500:])
            data = ulos.read_bytes()
            self.assertTrue(data.startswith(b'%PDF-'), 'kooste ei ole PDF')
            tulokset.append(data)
        self.assertEqual(tulokset[0], tulokset[1], 'sama klooni kahdesti')
        self.assertEqual(tulokset[0], tulokset[2], 'täysi ja matala klooni samalla epochilla')


if __name__ == '__main__':
    ohjelma = unittest.main(exit=False)
    tulos = ohjelma.result
    if CI and tulos.wasSuccessful():
        odotetut = unittest.defaultTestLoader.loadTestsFromTestCase(Kiinnitys).countTestCases()
        if tulos.testsRun != odotetut:
            sys.exit('CI vaatii koko PDF-toistettavuussarjan.')
    if KOONTIKOE and tulos.skipped:
        sys.exit('Pakollinen tavutason toistettavuuskoe ohitettiin.')
    sys.exit(0 if tulos.wasSuccessful() else 1)
