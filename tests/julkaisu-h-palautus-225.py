#!/usr/bin/env python3
"""#225 H2: H-palautustilan (--vaihe H) positiiviset ja negatiiviset kontrollit.

Synteettinen repo: H:n lähde -> rajauscommit (vain julkaisualue) ja H -> A (uusi sivu, uusi työnkulku, uusi työkalu,
muutettu Function). Palautusehdokas R = H:n rajauspuu, jonka suojatut polut ovat A:n paitsi julkaisualue ja
Functions, jotka ovat H:n. Ajo käyttää L1.5-sarjan kääreprosessia ja stub-Wrangleria (ei verkkoa, ei Cloudflarea).
"""
import io
import json
import runpy
import shutil
import subprocess
import sys
import tarfile
import unittest
from pathlib import Path

TESTS = Path(__file__).resolve().parent
cli = runpy.run_path(str(TESTS / 'julkaisuluottamus-cli-225.py'), run_name='h_palautus_pohja')
suite, gate, git, kirjoita = cli['suite'], cli['gate'], cli['git'], cli['kirjoita']
TOOLS = cli['TOOLS']
CONFIG = 'tools/julkaisu/julkaisualue.json'
KIINNITYS = 'tools/julkaisu/h-palautus.json'
H_FUNCTION = 'export const onRequest = () => new Response("H");'
A_FUNCTION = 'export const onRequest = () => new Response("A");'


def tar_arkisto(path, rajauscommit, rajauspuu, extra=None):
    with tarfile.open(path, 'w') as tar:
        for name, data in {'h/git/rajauscommit.txt': f'commit {rajauscommit}\ntree {rajauspuu}\nparent x\n',
                           **(extra or {})}.items():
            raw = data.encode()
            info = tarfile.TarInfo(name)
            info.size = len(raw)
            tar.addfile(info, io.BytesIO(raw))
    return path


def rivit(repo, rev):
    raw = subprocess.run(['git', 'ls-tree', '-r', '-z', '--full-tree', rev], cwd=repo, capture_output=True,
                         check=True).stdout
    out = {}
    for item in filter(None, raw.split(b'\0')):
        meta, _, path = item.partition(b'\t')
        out[path.decode()] = meta.decode().split(' ')
    return out


class HYmparisto(cli['Ymparisto']):
    """H -> A -> R (palautus) ja luotettu T = R + A-osoitin + H-kiinnitys."""

    def __init__(self):  # noqa: C901 - testiympäristön rakentaminen on suoraviivaista
        self.root = cli['yksityinen_juuri']()
        self.repo = suite['PorttiRepo'](self.root / 'repo')
        self.asennus = self.root / 'asennus'
        kiinnitys = cli['stub_asennus'](self.asennus)
        self.versio = kirjoita(self.root / 'bin/node-versio', 'v22.99.0\n')
        self.loki = self.root / 'wrangler-kutsut.log'
        self.node = kirjoita(self.root / 'bin/node', cli['NODE_STUB'].format(
            versio=self.versio, token=cli['TOKEN'], loki=self.loki), 0o755)
        tools = {f'tools/julkaisu/{name}': (TOOLS / name).read_bytes()
                 for name in ('julkaise-hallitusti.py', 'valvo-pr.py')}
        tools.update({'tools/julkaisu/wrangler/kiinnitys.json': json.dumps(kiinnitys, indent=2),
                      'tools/julkaisu/wrangler/package.json': (self.asennus / 'package.json').read_bytes(),
                      'tools/julkaisu/wrangler/package-lock.json': (self.asennus / 'package-lock.json').read_bytes(),
                      'functions/hello.ts': H_FUNCTION, '.gitignore': '__pycache__/\nnode_modules/\n',
                      '.github/workflows/vanha-h.yml': 'name: H:n vanha työnkulku\n'})
        r = self.repo
        js1, js2 = suite['JS1'], suite['JS2']
        # H:n lähde ilman julkaisualuetta (kuten 68b8a772) ja rajauscommit, joka lisää vain sen (kuten 01fc9092).
        self.h_lahde = r.commit(r.base, tools, remove=['otelautaopas-beta.html', CONFIG], message='H-lähde')
        self.h_alue = suite['julkaisualue'](preview=())
        self.h_rajaus = r.commit(self.h_lahde, {CONFIG: self.h_alue}, message='H-rajaus')
        # A: uusi sivu ja JS, uusi työnkulku ja työkalu, muutettu Function, laajempi julkaisualue.
        self.a = r.commit(self.h_lahde, {
            CONFIG: suite['julkaisualue'](preview=(), extra=('uusi.html',)), 'uusi.html': '<!doctype html><p>A</p>',
            'index.html': suite['index'](js2), 'assets/a.js': js2, 'functions/hello.ts': A_FUNCTION,
            '.github/workflows/uusi-a.yml': 'name: A:n työnkulku\n',
            'tools/julkaisu/a-tyokalu.py': 'print("A")\n',
            # K4 KM3: sisäkkäinen .gitattributes on suojattu polku suojatun hakemiston ulkopuolella.
            'docs/.gitattributes': '*.md text eol=lf\n'}, remove=['.github/workflows/vanha-h.yml'], message='A')
        self.r = self.palautus(self.a)
        out = self.root / 'A-artefakti'
        subprocess.run([sys.executable, '-B', str(r.root / 'tools/julkaisu/kokoa-vertailuartefakti.py'), self.a,
                        '--profiili', 'tuotanto', '--tulos', str(out)], cwd=r.root, check=True, capture_output=True)
        self.manifest = (out / 'julkaisu-manifesti.json').read_bytes()
        h_out = self.root / 'H-artefakti'
        subprocess.run([sys.executable, '-B', str(r.root / 'tools/julkaisu/kokoa-vertailuartefakti.py'), self.h_rajaus,
                        '--profiili', 'tuotanto', '--tulos', str(h_out)], cwd=r.root, check=True, capture_output=True)
        h_manifest = json.loads((h_out / 'julkaisu-manifesti.json').read_bytes())
        pointer = {'versio': 1, 'lahdecommit': self.a, 'asetus_commit': None, 'profiili': 'tuotanto',
                   'manifesti_sha256': suite['sha'](self.manifest), 'hyvaksyja': 'QA', 'hyvaksytty': '2026-12-07'}
        ev = self.root / 'evidence'
        ev.mkdir()
        self.rajauspuu = git(r.root, 'rev-parse', self.h_rajaus + '^{tree}')
        self.h_functions = {p: m['sha256'] for p, m in h_manifest['functions'].items()}
        self.koeraportti = kirjoita(ev / 'koeraportti.json', json.dumps(
            {'vaihe': 'B', 'ymparisto': 'koe', 'puu': self.rajauspuu, 'functions': self.h_functions}))
        self.arkisto = tar_arkisto(ev / 'h.tar', self.h_rajaus, self.rajauspuu)
        self.kiinnitys = {
            'versio': 1, 'kuvaus': 'synteettinen H', 'deployment': 'bbbbbbbb-1234-4234-8234-123456789abc',
            'lahdecommit': self.h_lahde, 'lahdepuu': git(r.root, 'rev-parse', self.h_lahde + '^{tree}'),
            'rajauscommit': self.h_rajaus, 'rajauspuu': self.rajauspuu,
            'arkisto_sha256': suite['sha'](self.arkisto.read_bytes()),
            'julkaisualue_sha256': suite['sha'](self.h_alue.encode()),
            'tiedostot_sha256': suite['sha'](json.dumps(h_manifest['tiedostot'], ensure_ascii=False, sort_keys=True,
                                                        separators=(',', ':')).encode()),
            'tiedostoja': len(h_manifest['tiedostot']), 'functions': self.h_functions,
            'koeraportti_sha256': suite['sha'](self.koeraportti.read_bytes()), 'hyvaksyja': 'QA',
            'hyvaksytty': '2026-12-08'}
        self.luotettu = self.luotettu_versio(self.r, self.kiinnitys, pointer)
        self.b = self.r  # pohjasarjan kääre käyttää self.b:tä elävänä mainina ja REST-vastauksena
        self.puu = git(r.root, 'rev-parse', self.r + '^{tree}')
        self.naytto = kirjoita(ev / 'naytto.json', '{"synteettinen": "A-deploymentin varmenne"}\n')
        manifest = json.loads(self.manifest)
        self.vertailu = kirjoita(ev / 'vertailu.json', json.dumps({
            **pointer, 'vaihe': 'A', 'deployment': cli['UUID'], 'deployment_url': cli['HASHURL'], 'alias': cli['ALIAS'],
            'functions': {p: m['sha256'] for p, m in manifest['functions'].items()},
            'todiste_sha256': suite['sha'](self.naytto.read_bytes())}))
        self.kaare = kirjoita(self.root / 'kaare.py', cli['KAARE'])
        self.laskuri = 0
        self.lupa = None

    def palautus(self, perusta, muutokset=None, poistot=()):
        """Rakentaa palautuscommitin perustan lapseksi: H:n rajauspuu + perustan suojatut polut (ei H:n sisältöä)."""
        r = self.repo
        h, a = rivit(r.root, self.h_rajaus), rivit(r.root, perusta)
        mod = runpy.run_path(str(TOOLS / 'julkaise-hallitusti.py'), run_name='h_apu')
        odotettu = {p: e for p, e in h.items() if not mod['suojattu'](p) or mod['h_sisalto'](p)}
        odotettu.update({p: e for p, e in a.items() if mod['suojattu'](p) and not mod['h_sisalto'](p)})
        files = {p: subprocess.run(['git', 'cat-file', 'blob', e[2]], cwd=r.root, capture_output=True, check=True).stdout
                 for p, e in odotettu.items() if a.get(p) != e}
        files.update(muutokset or {})
        remove = sorted((set(a) - set(odotettu)) | set(poistot))
        return r.commit(perusta, files, remove=remove, message='R: H-palautus')

    def luotettu_versio(self, rev, kiinnitys, pointer):
        files = {gate.TUOTANTO: json.dumps(pointer)}
        if kiinnitys is not None:
            files[KIINNITYS] = json.dumps(kiinnitys)
        c = self.repo.commit(rev, files, message='T: A-osoitin ja H-kiinnitys')
        git(self.repo.root, 'checkout', '-q', '--detach', c)
        return c

    def argv(self, toiminto, nimi, tyohakemisto=None, **muutokset):
        values = {'--vaihe': 'H', '--h-arkisto': self.arkisto, '--h-koeraportti': self.koeraportti}
        values.update({'--' + key.replace('_', '-'): value for key, value in muutokset.items()})
        base = super().argv(toiminto, nimi, tyohakemisto)
        out = [toiminto]
        pairs = dict(zip(base[1::2], base[2::2]))
        pairs.update({k: (str(v) if v is not None else None) for k, v in values.items()})
        for k, v in pairs.items():
            if v is not None:
                out += [k, v]
        return out


YMP = None


def setUpModule():
    global YMP
    YMP = HYmparisto()


def tearDownModule():
    if YMP:
        shutil.rmtree(YMP.root, ignore_errors=True)


class Pohja(cli['CliPohja']):
    def tarkista(self, nimi, **kw):
        return YMP.aja('tarkista', nimi, **kw)

    def ok(self, nimi, **kw):
        result = self.tarkista(nimi, **kw)
        self.assertEqual(result.code, 0, result.stderr)
        return json.loads(YMP.raportti(nimi).read_bytes())

    def uusi_kiinnitys(self, nimi, **muutokset):
        data = {**YMP.kiinnitys, **muutokset}
        for key in [k for k, v in muutokset.items() if v is ...]:
            del data[key]
        return data


class Positiivinen(Pohja):
    def test_palautus_hyvaksytaan_ja_sitoo_tiivisteet(self):
        report = self.ok('H-ok')
        h = report['h_palautus']
        self.assertEqual(report['vaihe'], 'H')
        self.assertEqual(h['rajauspuu'], YMP.rajauspuu)
        self.assertEqual(h['arkisto_sha256'], YMP.kiinnitys['arkisto_sha256'])
        self.assertEqual(h['koeraportti_sha256'], YMP.kiinnitys['koeraportti_sha256'])
        self.assertEqual(h['sallitut_suojatut'], ['functions/hello.ts', CONFIG])
        self.assertEqual(report['suojatut_muutokset'], ['functions/hello.ts', CONFIG])
        self.assertEqual(report['functions'], YMP.h_functions)
        # Työkalut ja työnkulut säilyvät A:n mukaisina, H:n vanha työnkulku ei palaa.
        r = rivit(YMP.repo.root, YMP.r)
        self.assertIn('.github/workflows/uusi-a.yml', r)
        self.assertIn('tools/julkaisu/a-tyokalu.py', r)
        self.assertNotIn('.github/workflows/vanha-h.yml', r)
        self.assertNotIn('uusi.html', r)

    def test_toistuu_ja_julkaisu_kutsuu_wrangleria_kerran(self):
        self.ok('H-1')
        lupa = suite['sha'](YMP.raportti('H-1').read_bytes())
        self.ok('H-2')
        self.assertEqual(suite['sha'](YMP.raportti('H-2').read_bytes()), lupa)
        tulos = YMP.aja('julkaise', 'H-j', lupa=lupa)
        self.assertEqual(tulos.code, 0, tulos.stderr)
        self.assertEqual(len(tulos.wrangler), 1)
        self.assertIn(f'--commit-hash {YMP.r}', tulos.wrangler[0])

    def test_b_tila_hylkaa_saman_ehdokkaan(self):
        """Ilman H-tilaa sama ehdokas ei kelpaa B:nä (yleistä poikkeusta ei ole); B:n vertailu on A."""
        b = YMP.aja('tarkista', 'H-B', vaihe='B', h_arkisto=None, h_koeraportti=None)
        self.assertEqual(b.code, 0, b.stderr)
        report = json.loads(YMP.raportti('H-B').read_bytes())
        self.assertNotIn('h_palautus', report)
        self.assertEqual(report['suojatut_muutokset'], ['functions/hello.ts', CONFIG],
                         'B kirjaa suojatut muutokset, ja ajokirjan ehto [] hylkää ne')


class Negatiiviset(Pohja):
    def kiinnitetty(self, nimi, kiinnitys, rev=None, **kw):
        pointer = json.loads(git(YMP.repo.root, 'show', f'{YMP.luotettu}:{gate.TUOTANTO}'))
        luotettu = YMP.luotettu_versio(rev or YMP.r, kiinnitys, pointer)
        try:
            return self.tarkista(nimi, luotettu=luotettu, **kw)
        finally:
            git(YMP.repo.root, 'checkout', '-q', '--detach', YMP.luotettu)

    def ehdokas(self, nimi, odotettu, **palautus):
        r = YMP.palautus(YMP.a, **palautus)
        git(YMP.repo.root, 'checkout', '-q', '--detach', YMP.luotettu)
        puu = git(YMP.repo.root, 'rev-parse', r + '^{tree}')
        pointer = json.loads(git(YMP.repo.root, 'show', f'{YMP.luotettu}:{gate.TUOTANTO}'))
        luotettu = YMP.luotettu_versio(r, YMP.kiinnitys, pointer)
        try:
            self.estetty(YMP.aja('tarkista', nimi, luotettu=luotettu, commit=r, puu=puu, git_main=[r],
                                 vastaukset={cli['REST']: [cli['vastaus'](200, 'application/json', YMP.rest(r))]}),
                         odotettu)
        finally:
            git(YMP.repo.root, 'checkout', '-q', '--detach', YMP.luotettu)

    def test_ehdokkaan_ylimaarainen_sisaltomuutos(self):
        self.ehdokas('N-sisalto', 'H-palautuksen Git-puu', muutokset={'index.html': '<!doctype html><p>muu</p>'})

    def test_ehdokkaan_ylimaarainen_suojattu_muutos(self):
        self.ehdokas('N-tyonkulku', 'H-palautuksen Git-puu',
                     muutokset={'.github/workflows/uusi-a.yml': 'name: muutettu\n'})
        self.ehdokas('N-tyokalu', 'H-palautuksen Git-puu', poistot=('tools/julkaisu/a-tyokalu.py',))

    def test_ehdokkaan_julkaisualue_tai_function_muutettu(self):
        self.ehdokas('N-alue', 'H-palautuksen Git-puu',
                     muutokset={CONFIG: suite['julkaisualue'](preview=(), extra=('uusi.html',))})
        self.ehdokas('N-func', 'H-palautuksen Git-puu', muutokset={'functions/hello.ts': A_FUNCTION})
        self.ehdokas('N-func2', 'H-palautuksen Git-puu', muutokset={'functions/uusi.ts': A_FUNCTION})

    def test_ehdokkaan_sisakkainen_gitattributes(self):
        """K4 KM3: perustan sisäkkäinen .gitattributes on suojattu ja säilyy; sen poisto tai muutos hylätään."""
        self.assertIn('docs/.gitattributes', rivit(YMP.repo.root, YMP.r))
        self.ehdokas('N-gitattr-pois', 'H-palautuksen Git-puu', poistot=('docs/.gitattributes',))
        self.ehdokas('N-gitattr-muutos', 'H-palautuksen Git-puu', muutokset={'docs/.gitattributes': '* binary\n'})

    def test_ehdokkaan_vanha_h_tyonkulku_palaa(self):
        self.ehdokas('N-vanha', 'H-palautuksen Git-puu',
                     muutokset={'.github/workflows/vanha-h.yml': 'name: H:n vanha työnkulku\n'})

    def test_kiinnitys_puuttuu_tai_on_vain_tyopuussa(self):
        self.estetty(self.kiinnitetty('N-ei-k', None), 'H-palautus vaatii luotettuun Git-versioon')
        # Overlay: kiinnitys vain työpuussa (ei luotetussa commitissa) hylätään puhtaustarkistuksessa.
        pointer = json.loads(git(YMP.repo.root, 'show', f'{YMP.luotettu}:{gate.TUOTANTO}'))
        ilman = YMP.luotettu_versio(YMP.r, None, pointer)
        (YMP.repo.root / KIINNITYS).write_text(json.dumps(YMP.kiinnitys))
        try:
            self.estetty(self.tarkista('N-overlay', luotettu=ilman), 'luotetussa työpuussa')
        finally:
            (YMP.repo.root / KIINNITYS).unlink()
            git(YMP.repo.root, 'checkout', '-q', '--detach', YMP.luotettu)

    def test_kiinnityksen_kentat(self):
        sha0 = '0' * 64
        tapaukset = [
            ('N-avain', {'ylimaarainen': 1}, 'H-palautus vaatii'),
            ('N-puuttuu', {'koeraportti_sha256': ...}, 'H-palautus vaatii'),
            ('N-versio', {'versio': 2}, 'H-palautus vaatii'),
            ('N-arkisto', {'arkisto_sha256': sha0}, 'H-arkiston SHA-256'),
            ('N-koe', {'koeraportti_sha256': sha0}, 'H-koeraportin SHA-256'),
            ('N-alue-sha', {'julkaisualue_sha256': sha0}, 'julkaisualue ei vastaa'),
            ('N-tiedostot', {'tiedostot_sha256': sha0}, 'kooste ei vastaa'),
            ('N-maara', {'tiedostoja': YMP.kiinnitys['tiedostoja'] + 1}, 'kooste ei vastaa'),
            ('N-func-sha', {'functions': {'functions/hello.ts': sha0}}, 'Functions eivät vastaa'),
            ('N-func-polku', {'functions': {'assets/x.ts': sha0}}, 'functions tai hyväksyjä'),
            ('N-func-ylim', {'functions': {**YMP.h_functions, 'functions/muu.ts': sha0}}, 'Functions eivät vastaa'),
            ('N-func-tyhja', {'functions': {}}, 'functions tai hyväksyjä'),
            ('N-rajauspuu', {'rajauspuu': YMP.puu}, 'rajaus- tai lähdecommit'),
            ('N-lahde', {'lahdecommit': YMP.a}, 'rajaus- tai lähdecommit'),
            # K4 KM1: kiinnityksen lahdepuu on sidottava lähdecommitin puuhun.
            ('N-lahdepuu', {'lahdepuu': YMP.rajauspuu}, 'rajaus- tai lähdecommit'),
            ('N-rajaus-a', {'rajauscommit': YMP.a, 'rajauspuu': git(YMP.repo.root, 'rev-parse', YMP.a + '^{tree}')},
             'saa muuttaa vain julkaisualuetta'),
            ('N-hyvaksyja', {'hyvaksyja': ' '}, 'functions tai hyväksyjä'),
            ('N-pvm', {'hyvaksytty': '8.12.2026'}, 'hyvaksytty'),
            ('N-uuid', {'deployment': 'abcd1234'}, 'deployment'),
            ('N-sha-lyhyt', {'lahdecommit': YMP.h_lahde[:12]}, 'ei ole täysi SHA'),
        ]
        for nimi, muutos, odotettu in tapaukset:
            with self.subTest(nimi):
                self.estetty(self.kiinnitetty(nimi, self.uusi_kiinnitys(nimi, **muutos)), odotettu)

    def test_rajauscommit_muuttaa_muutakin(self):
        r = YMP.repo
        huono = r.commit(YMP.h_lahde, {CONFIG: YMP.h_alue, 'index.html': '<p>x</p>'}, message='huono rajaus')
        git(r.root, 'checkout', '-q', '--detach', YMP.luotettu)
        k = self.uusi_kiinnitys('N-rajaus', rajauscommit=huono, rajauspuu=git(r.root, 'rev-parse', huono + '^{tree}'))
        self.estetty(self.kiinnitetty('N-rajaus', k), 'saa muuttaa vain julkaisualuetta')

    def test_lahdecommit_samalla_puulla_ei_ole_vanhempi(self):
        r = YMP.repo
        kaksonen = subprocess.run(['git', 'commit-tree', YMP.kiinnitys['lahdepuu'], '-m', 'sama puu, eri commit'],
                                  cwd=r.root, capture_output=True, text=True, check=True).stdout.strip()
        k = self.uusi_kiinnitys('N-kaksonen', lahdecommit=kaksonen)
        self.estetty(self.kiinnitetty('N-kaksonen', k), 'rajaus- tai lähdecommit')

    def test_arkisto_ja_koeraportti(self):
        ev = YMP.root / 'evidence'
        vaara_tar = tar_arkisto(ev / 'vaara.tar', YMP.a, YMP.rajauspuu)
        k = self.uusi_kiinnitys('N-tar', arkisto_sha256=suite['sha'](vaara_tar.read_bytes()))
        self.estetty(self.kiinnitetty('N-tar', k, h_arkisto=vaara_tar), 'rajauscommit tai puu ei vastaa')
        ei_tar = kirjoita(ev / 'ei.tar', b'ei tar')
        k = self.uusi_kiinnitys('N-eitar', arkisto_sha256=suite['sha'](ei_tar.read_bytes()))
        self.estetty(self.kiinnitetty('N-eitar', k, h_arkisto=ei_tar), 'tar')
        vaara_koe = kirjoita(ev / 'vaara-koe.json', json.dumps({'puu': YMP.puu, 'functions': YMP.h_functions}))
        k = self.uusi_kiinnitys('N-koe2', koeraportti_sha256=suite['sha'](vaara_koe.read_bytes()))
        self.estetty(self.kiinnitetty('N-koe2', k, h_koeraportti=vaara_koe), 'ei koske kiinnitettyä')
        self.estetty(self.tarkista('N-tar-muutettu', h_arkisto=kirjoita(ev / 'muutettu.tar',
                                                                     YMP.arkisto.read_bytes() + b'\0')),
                     'H-arkiston SHA-256')

    def test_argumentit(self):
        for nimi, kw in (('N-ei-arkistoa', {'h_arkisto': None}), ('N-ei-koetta', {'h_koeraportti': None})):
            with self.subTest(nimi):
                result = self.tarkista(nimi, **kw)
                self.assertEqual(result.code, 2)
                self.assertIn('--h-arkisto ja --h-koeraportti', result.stderr)
                self.assertEqual(result.wrangler, [])
        b = self.tarkista('N-b-arkisto', vaihe='B')
        self.assertEqual(b.code, 2)
        self.assertIn('--h-arkisto ja --h-koeraportti', b.stderr)

    def test_vertailu_ei_ole_nykyinen_tuotanto(self):
        data = json.loads(YMP.vertailu.read_text())
        data['vaihe'] = 'H'
        vertailu = kirjoita(YMP.root / 'evidence/vertailu-h.json', json.dumps(data))
        self.estetty(self.tarkista('N-vertailu', vertailu=vertailu), 'H:n vertailu on A tai B ja P:n vertailu on A, B tai P')

    def test_ehdokas_ei_ole_tuotannon_lapsi(self):
        r = YMP.repo
        orpo = r.commit(YMP.h_rajaus, {}, message='ei A:n lapsi')
        git(r.root, 'checkout', '-q', '--detach', YMP.luotettu)
        self.estetty(self.tarkista('N-orpo', commit=orpo, puu=git(r.root, 'rev-parse', orpo + '^{tree}'),
                                   git_main=[orpo],
                                   vastaukset={cli['REST']: [cli['vastaus'](200, 'application/json', YMP.rest(orpo))]}),
                     'edeltäjä')



def muodosta(luotettu, perusta):
    env = {'PATH': '/usr/bin:/bin', 'HOME': str(Path.home()), 'LANG': 'C.UTF-8'}
    return subprocess.run([sys.executable, '-I', '-B', str(YMP.repo.root / 'tools/julkaisu/julkaise-hallitusti.py'),
                           'muodosta-h', '--luotettu', luotettu, '--perusta', perusta],
                          cwd=YMP.repo.root, capture_output=True, text=True, env=env, timeout=120)


def refs():
    return git(YMP.repo.root, 'for-each-ref', '--format=%(refname) %(objectname)') + git(YMP.repo.root, 'rev-parse', 'HEAD')


class Muodostus(Pohja):
    def test_deterministinen_ja_tarkistus_hyvaksyy(self):
        ennen = refs()
        a, b = muodosta(YMP.luotettu, YMP.a), muodosta(YMP.luotettu, YMP.a)
        self.assertEqual(a.returncode, 0, a.stderr)
        self.assertEqual(a.stdout, b.stdout, 'sama syöte, sama commit')
        tulos = json.loads(a.stdout)
        self.assertEqual(refs(), ennen, 'muodostus ei siirrä haaroja eikä HEADia')
        self.assertEqual(subprocess.run(['git', 'status', '--porcelain', '--ignored'], cwd=YMP.repo.root,
                                        capture_output=True, text=True).stdout, '')
        self.assertEqual(tulos['puu'], YMP.puu, 'sama puu kuin testien palautus()-apurilla')
        self.assertEqual(git(YMP.repo.root, 'rev-parse', tulos['commit'] + '^'), YMP.a)
        self.assertEqual(tulos['sallitut_suojatut'], ['functions/hello.ts', CONFIG])
        r = tulos['commit']
        pointer = json.loads(git(YMP.repo.root, 'show', f'{YMP.luotettu}:{gate.TUOTANTO}'))
        luotettu = YMP.luotettu_versio(r, YMP.kiinnitys, pointer)
        try:
            ajo_ = YMP.aja('tarkista', 'M-ok', luotettu=luotettu, commit=r, puu=tulos['puu'], git_main=[r],
                           vastaukset={cli['REST']: [cli['vastaus'](200, 'application/json', YMP.rest(r))]})
            self.assertEqual(ajo_.code, 0, ajo_.stderr)
            raportti = json.loads(YMP.raportti('M-ok').read_bytes())
            self.assertEqual(raportti['h_palautus']['sallitut_suojatut'], tulos['sallitut_suojatut'])
        finally:
            git(YMP.repo.root, 'checkout', '-q', '--detach', YMP.luotettu)

    def test_kieltaytyy(self):
        pointer = json.loads(git(YMP.repo.root, 'show', f'{YMP.luotettu}:{gate.TUOTANTO}'))
        ilman = YMP.luotettu_versio(YMP.r, None, pointer)
        git(YMP.repo.root, 'checkout', '-q', '--detach', YMP.luotettu)
        for nimi, luotettu, perusta, odotettu in [
            ('väärä perusta (H:n lähde)', YMP.luotettu, YMP.h_lahde, 'perustan on oltava'),
            ('lyhyt SHA', YMP.luotettu, YMP.a[:12], 'täydet SHA:t'),
            ('HEAD ei ole luotettu', YMP.r, YMP.a, 'työkalujen HEAD'),
            ('ei kiinnitystä', ilman, YMP.a, 'H-palautus vaatii'),
        ]:
            with self.subTest(nimi):
                if nimi == 'ei kiinnitystä':
                    git(YMP.repo.root, 'checkout', '-q', '--detach', ilman)
                try:
                    r = muodosta(luotettu, perusta)
                finally:
                    git(YMP.repo.root, 'checkout', '-q', '--detach', YMP.luotettu)
                self.assertEqual(r.returncode, 2, r.stdout)
                self.assertIn('H-PALAUTUS KESKEYTYI', r.stderr)
                self.assertIn(odotettu, r.stderr)
                self.assertEqual(r.stdout, '')


    def test_ohjaavat_ymparistomuuttujat_estetaan(self):
        for nimi, arvo in (('GIT_DIR', '/tmp/x'), ('PYTHONPATH', '/tmp'), ('CF_API', 'x')):
            with self.subTest(nimi):
                env = {'PATH': '/usr/bin:/bin', 'HOME': str(Path.home()), 'LANG': 'C.UTF-8', nimi: arvo}
                r = subprocess.run([sys.executable, '-I', '-B', str(YMP.repo.root / 'tools/julkaisu/julkaise-hallitusti.py'),
                                    'muodosta-h', '--luotettu', YMP.luotettu, '--perusta', YMP.a],
                                   cwd=YMP.repo.root, capture_output=True, text=True, env=env, timeout=120)
                self.assertEqual(r.returncode, 2, r.stdout)
                self.assertIn('H-PALAUTUS KESKEYTYI', r.stderr)
                self.assertEqual(r.stdout, '')

class ABPolutEnnallaan(Pohja):
    """A/B-polku: B-raportti on tavulleen sama vanhalla (62ac5980) ja H-tilan työkalulla luotettu-kenttää lukuun ottamatta."""

    def test_b_raportti_vanhalla_ja_uudella_tyokalulla(self):
        vanha = subprocess.run(['git', 'show', '62ac5980fd846aeadd35b54919ef578b20ab2a2f:tools/julkaisu/julkaise-hallitusti.py'],
                               cwd=TESTS.parent, capture_output=True)
        if vanha.returncode:
            self.skipTest('62ac5980 ei ole saatavilla (matala klooni)')
        uusi = self.ok('AB-uusi', vaihe='B', h_arkisto=None, h_koeraportti=None)
        pointer = json.loads(git(YMP.repo.root, 'show', f'{YMP.luotettu}:{gate.TUOTANTO}'))
        c = YMP.repo.commit(YMP.luotettu, {'tools/julkaisu/julkaise-hallitusti.py': vanha.stdout}, message='vanha työkalu')
        try:
            tulos = YMP.aja('tarkista', 'AB-vanha', luotettu=c, vaihe='B', h_arkisto=None, h_koeraportti=None)
            self.assertEqual(tulos.code, 0, tulos.stderr)
            vanha_r = json.loads(YMP.raportti('AB-vanha').read_bytes())
        finally:
            git(YMP.repo.root, 'checkout', '-q', '--detach', YMP.luotettu)
        for key in ('tulkki', 'git_bin'):
            self.assertRegex(uusi['ajoymparisto'].pop(key)['sha256'], r'^[0-9a-f]{64}$')
        self.assertRegex(uusi['ajoymparisto'].pop('tyokalut_sha256'), r'^[0-9a-f]{64}$')
        for r in (uusi, vanha_r):
            r.pop('luotettu')
        self.assertEqual(json.dumps(uusi, sort_keys=True), json.dumps(vanha_r, sort_keys=True))

    def test_vertailun_vaiheet(self):
        mod = runpy.run_path(str(TOOLS / 'julkaise-hallitusti.py'), run_name='h_ab')
        data = json.loads(YMP.vertailu.read_text())
        for vaihe, sallitut in (('A', {'H'}), ('B', {'A'}), ('H', {'A', 'B'})):
            for evid in ('A', 'B', 'H'):
                polku = YMP.root / f'evidence/v-{vaihe}-{evid}.json'
                polku.write_text(json.dumps({**data, 'vaihe': evid}))
                with self.subTest(vaihe=vaihe, todiste=evid):
                    if evid in sallitut:
                        self.assertEqual(mod['lue_vertailu'](polku, YMP.naytto, vaihe)['vaihe'], evid)
                    else:
                        with self.assertRaises(mod['Keskeytys']):
                            mod['lue_vertailu'](polku, YMP.naytto, vaihe)



class APolkuPaastaPaahan(unittest.TestCase):
    """A-vaihe päästä päähän (J2): tarkista + julkaise stub-Wranglerilla ja A-raportti tavulleen sama 62ac5980:n työkalulla.

    Oma L1.5-sarjan ympäristö H → A → B. A:n vertailu on H:n todiste (vaihe H), ehdokas A, elävä main A, ja aktiivinen
    Pages-tuotanto on H:n deployment. A-vaiheessa luotettua osoitinta ei vaadita.
    """

    @classmethod
    def setUpClass(cls):
        cls.y = cli['Ymparisto']()
        y, r = cls.y, cls.y.repo
        out = y.root / 'H-artefakti-A'
        subprocess.run([sys.executable, '-B', str(r.root / 'tools/julkaisu/kokoa-vertailuartefakti.py'), y.h,
                        '--profiili', 'tuotanto', '--tulos', str(out)], cwd=r.root, check=True, capture_output=True)
        raw = (out / 'julkaisu-manifesti.json').read_bytes()
        m = json.loads(raw)
        cls.vertailu = kirjoita(y.root / 'evidence/vertailu-H.json', json.dumps({
            'versio': 1, 'lahdecommit': y.h, 'asetus_commit': None, 'profiili': 'tuotanto',
            'manifesti_sha256': suite['sha'](raw), 'hyvaksyja': 'QA', 'hyvaksytty': '2026-12-07', 'vaihe': 'H',
            'deployment': cli['UUID'], 'deployment_url': cli['HASHURL'], 'alias': cli['ALIAS'],
            'functions': {p: x['sha256'] for p, x in m['functions'].items()},
            'todiste_sha256': suite['sha'](y.naytto.read_bytes())}))
        cls.kw = dict(vaihe='A', commit=y.a, puu=git(r.root, 'rev-parse', y.a + '^{tree}'), vertailu=cls.vertailu,
                      git_main=[y.a])
        cls.rest = {cli['REST']: [cli['vastaus'](200, 'application/json', y.rest(y.a))]}

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(cls.y.root, ignore_errors=True)

    def test_tarkista_ja_julkaise(self):
        y = self.y
        t = y.aja('tarkista', 'A-t', vastaukset=self.rest, **self.kw)
        self.assertEqual(t.code, 0, t.stderr)
        raportti = json.loads(y.raportti('A-t').read_bytes())
        self.assertEqual((raportti['vaihe'], raportti['commit']), ('A', y.a))
        self.assertNotIn('h_palautus', raportti)
        lupa = suite['sha'](y.raportti('A-t').read_bytes())
        api = y.api(deployment={'deployment_trigger': {'metadata': {'branch': 'main', 'commit_dirty': False,
                                                                     'commit_hash': y.h}}})
        j = y.aja('julkaise', 'A-j', lupa=lupa, vastaukset={**self.rest, cli['API']: [cli['vastaus'](200, 'application/json', api)]},
                  **self.kw)
        self.assertEqual(j.code, 0, j.stderr)
        self.assertEqual(len(j.wrangler), 1)
        self.assertIn(f'--commit-hash {y.a}', j.wrangler[0])
        self.assertEqual(suite['sha'](y.raportti('A-j').read_bytes()), lupa, 'julkaisun raportti = hyväksytty raportti')

    def test_vaara_aktiivinen_tuotanto_pysayttaa_ennen_wrangleria(self):
        y = self.y
        self.assertEqual(y.aja('tarkista', 'A-t2', vastaukset=self.rest, **self.kw).code, 0)
        lupa = suite['sha'](y.raportti('A-t2').read_bytes())
        j = y.aja('julkaise', 'A-j2', lupa=lupa, vastaukset=self.rest, **self.kw)  # oletus-API: aktiivinen = A, ei H
        self.assertEqual(j.code, 2)
        self.assertEqual(j.wrangler, [])
        self.assertIn('aktiivinen Pages-tuotanto ei vastaa', j.stderr)

    def test_a_raportti_vanhalla_ja_uudella_tyokalulla(self):
        y = self.y
        vanha = subprocess.run(['git', 'show', '62ac5980fd846aeadd35b54919ef578b20ab2a2f:tools/julkaisu/julkaise-hallitusti.py'],
                               cwd=TESTS.parent, capture_output=True)
        if vanha.returncode:
            self.skipTest('62ac5980 ei ole saatavilla (matala klooni)')
        self.assertEqual(y.aja('tarkista', 'A-uusi', vastaukset=self.rest, **self.kw).code, 0)
        uusi = json.loads(y.raportti('A-uusi').read_bytes())
        c = y.repo.commit(y.luotettu, {'tools/julkaisu/julkaise-hallitusti.py': vanha.stdout}, message='vanha työkalu A')
        try:
            t = y.aja('tarkista', 'A-vanha', luotettu=c, vastaukset=self.rest, **self.kw)
            self.assertEqual(t.code, 0, t.stderr)
            vanha_r = json.loads(y.raportti('A-vanha').read_bytes())
        finally:
            git(y.repo.root, 'checkout', '-q', '--detach', y.luotettu)
        for key in ('tulkki', 'git_bin'):
            self.assertRegex(uusi['ajoymparisto'].pop(key)['sha256'], r'^[0-9a-f]{64}$')
        self.assertRegex(uusi['ajoymparisto'].pop('tyokalut_sha256'), r'^[0-9a-f]{64}$')
        for r in (uusi, vanha_r):
            r.pop('luotettu')
        self.assertEqual(json.dumps(uusi, sort_keys=True), json.dumps(vanha_r, sort_keys=True))

if __name__ == '__main__':
    unittest.main(verbosity=1)
