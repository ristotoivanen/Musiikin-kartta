#!/usr/bin/env python3
"""#225 JS-AUD-04–09. Git- ja julkaisukontrollit synteettisillä syötteillä."""
import json
import os
import runpy
import sys
import tempfile
import unittest
from argparse import Namespace
from dataclasses import replace
from pathlib import Path
from unittest.mock import Mock, patch

TESTS = Path(__file__).parent
TOOLS = TESTS.parent / 'tools/julkaisu'
sys.path.insert(0, str(TOOLS))
suite = runpy.run_path(str(TESTS / 'julkaisusuojat-225.py'))
pr = suite['load'](TOOLS / 'valvo-pr.py', 'valvo_pr225')
deploy = suite['load'](TOOLS / 'julkaise-hallitusti.py', 'julkaise225')
gate = sys.modules['julkaisuportti']
git = suite['git']
Temp = suite['Temp']
SHA = 'a' * 40


class Suojatut(Temp):
    def test_suojatut_polut_ja_samanniminen_tarkistus(self):
        repo = suite['PorttiRepo'](self.path('repo'))
        paths = {'.github/workflows/julkaisusuojat.yml': 'name: varsinainen',
                 'tools/julkaisu/julkaisusuojat-poikkeukset.json': '{"versio":1,"poikkeukset":[]}'}
        base = repo.commit(repo.base, paths)
        trials = [
            ({}, ('.github/workflows/julkaisusuojat.yml',)),
            ({'.github/workflows/toinen.yml': 'jobs:\n  toinen:\n    name: L9, L6 ja L11 – luotettu PR-koe'}, ()),
            ({'tools/julkaisu/julkaisuportti.py': '# Ehdokkaan työkalu'}, ()),
            ({'.github/CODEOWNERS': '* @muu'}, ()),
            ({'assets/.gitattributes': '* export-ignore'}, ()),
            ({'CODEOWNERS': '* @muu'}, ()),
            ({'tools/julkaisu/rc-kiinnitykset.json': '{"versio":1,"rc":[]}'}, ()),
            ({'tools/julkaisu/edellinen-tuotanto.json': '{}'}, ()),
            ({'tools/julkaisu/julkaisualue.json': suite['julkaisualue'](preview=())}, ()),
            ({'tools/julkaisu/julkaisusuojat-poikkeukset.json': '{}'}, ()),
            ({'functions/dummy.ts': '// ehdokkaan funktio'}, ()),
        ]
        for files, removed in trials:
            with self.subTest(paths=list(files) + list(removed)):
                head = repo.commit(base, files, remove=removed)
                git(repo.root, 'checkout', '-q', '--detach', base)
                code, report = repo.gate('beta', base, head)
                self.assertEqual((code, report['tulos']), (1, 'HYLÄTTY'), report)
                self.assertEqual(report['suojatut_muutokset'], sorted([*files, *removed]))
                self.assertNotEqual(report['vaiheet']['L11']['tulos'], 'HYVÄKSYTTY')


class RC(Temp):
    def tarkista(self, history, head, branch, pins):
        event = self.path('event.json')
        event.write_text(json.dumps({'number': 7, 'pull_request': {'base': {'ref': 'beta', 'sha': history.beta},
                      'head': {'ref': branch, 'sha': head}, 'labels': [{'name': 'salli-rc-historia'},
                                                                      {'name': 'salli-beta-poisto'}]}}))
        return suite['run'](suite['L9'], '--repo', history.root, '--tapahtuma', event, '--tapahtumalaji',
                            'pull_request_target', '--rc-kiinnitykset', pins)

    def test_rc_sailyy_nimen_poiston_etenemisen_ja_mainin_yli(self):
        h = suite['Historia'](self.path('historia'))
        pins = self.path('pins.json')
        pins.write_text(json.dumps({'versio': 1, 'rc': [h.rc]}))
        git(h.root, 'checkout', '-q', 'release/2026-12')
        h.write({'rc.txt': 'kärki eteni'})
        h.commit('julkaisukärki etenee')
        git(h.root, 'checkout', '-q', 'beta')
        checks = [('kopio', h.rc), ('main', h.main_after)]
        for state in ('edennyt', 'uudelleennimetty', 'poistettu'):
            if state == 'uudelleennimetty':
                git(h.root, 'branch', '-m', 'release/2026-12', 'arkisto')
            if state == 'poistettu':
                git(h.root, 'branch', '-D', 'arkisto')
            for branch, head in checks:
                with self.subTest(state=state, branch=branch):
                    code, report, _ = self.tarkista(h, head, branch, pins)
                    self.assertEqual(code, 1, report)
                    self.assertIn('R3', [item['sääntö'] for item in report['virheet']])
                    self.assertIn('kiinnitetty RC', json.dumps(report, ensure_ascii=False))
        pins.write_text('{"versio":1,"rc":["' + SHA + '"]}')
        self.assertEqual(self.tarkista(h, h.feature, 'feature', pins)[0], 2)


class ElavaPR(Temp):
    def setUp(self):
        super().setUp()
        self.tila = pr.Tila('beta', 'b' * 40, 'c' * 40, 'ominaisuus', 'd' * 40, (), ())
        self.gh = Mock(numero=42, repo='omistaja/repo')
        self.gh.hae.return_value = SHA
        self.args = Namespace(luotettu=SHA, tapahtuma=None, odotettu_puu=SHA)

    def portti(self, states, expected=SHA, report=True):
        self.args.odotettu_puu = expected
        self.gh.tila.side_effect = states

        def check(argv, **kwargs):
            if report:
                Path(argv[-1]).write_text('{"tulos":"HYVÄKSYTTY"}')
            return Namespace(returncode=0)

        output = {'tulos': 'KESKEYTYI', 'tarkistukset': {}}
        with patch.object(pr, 'git', side_effect=[SHA, '']), patch.object(pr.subprocess, 'run', side_effect=check):
            with tempfile.TemporaryDirectory(dir=self.path('.')) as tmp:
                pr.aja(self.gh, self.args, Path(tmp), output)
        return output

    def test_vanha_hyvaksynta_ei_kelpaa_kohteen_muututtua(self):
        with self.assertRaisesRegex(gate.Keskeytys, 'muuttui'):
            self.portti([self.tila, replace(self.tila, perusta='e' * 40)])
        with self.assertRaisesRegex(gate.Keskeytys, 'erikseen annettua puuta'):
            self.portti([self.tila], expected='0' * 40)
        with self.assertRaisesRegex(gate.Keskeytys, 'raportti puuttuu'):
            self.portti([self.tila], report=False)
        self.assertEqual(self.portti([self.tila, self.tila])['tulos'], 'HYVÄKSYTTY')

    def test_tapahtuman_vanha_head_tai_vaara_kohde_hylataan(self):
        path = self.path('event.json')
        source = {'repository': {'full_name': self.gh.repo}, 'number': self.gh.numero,
                  'pull_request': {'base': {'ref': 'beta'}, 'head': {'sha': self.tila.head}}}
        for field, update in [('number', 43), ('pull_request', {'base': {'ref': 'main'}, 'head': {'sha': self.tila.head}}),
                              ('pull_request', {'base': {'ref': 'beta'}, 'head': {'sha': SHA}})]:
            path.write_text(json.dumps({**source, field: update}))
            with self.assertRaisesRegex(gate.Keskeytys, 'väärälle kohteelle'):
                pr.varmista_tapahtuma(path, self.gh, self.tila)

    def test_githubin_api_ja_git_lahteiden_ristiriita_pysayttaa(self):
        gh = pr.GitHub(self.gh.repo, self.gh.numero, None)
        api = {'number': self.gh.numero, 'state': 'open', 'mergeable': True, 'merge_commit_sha': self.tila.yhdistetty,
               'base': {'ref': 'beta', 'sha': self.tila.perusta, 'repo': {'full_name': self.gh.repo}},
               'head': {'ref': self.tila.lahdehaara, 'sha': self.tila.head}, 'labels': []}
        refs = dict(zip(gh.refnames('beta'), ('e' * 40, self.tila.head, self.tila.yhdistetty)))
        with patch.object(gh, 'api', return_value=api), patch.object(gh, 'viitteet', return_value=refs):
            with self.assertRaisesRegex(gate.Keskeytys, 'eivät vastaa'):
                gh.tila()


class HallittuJulkaisu(Temp):
    def setUp(self):
        super().setUp()
        repo = suite['PorttiRepo'](self.path('repo'))
        h = repo.commit(repo.base, {'functions/hello.ts': 'export const onRequest = () => new Response("QA");'},
                        remove=['otelautaopas-beta.html'])
        a = repo.commit(h, {'index.html': suite['index'](suite['JS1']) + '<p>A-koe</p>'})
        self.repo = repo
        self.h = h
        self.a = a
        self.naytto = self.path('H-varmennus.txt')
        self.naytto.write_text('Synteettinen H-deploymentin varmenne')
        self.ticket = self.path('vertailu.json')
        with patch.object(gate, 'REPO', repo.root), patch.object(gate, 'TOOLS', repo.root / 'tools/julkaisu'):
            out = self.path('H')
            p = gate.Portti(Namespace(kohde='main', kayttoonotto=False, tyohakemisto=self.path('prep')))
            self.assertEqual(p.kokoa_vertailu(h, 'tuotanto', out).returncode, 0)
        raw = (out / gate.MANIFEST).read_bytes()
        self.vertailu = {'versio': 1, 'vaihe': 'H', 'deployment': '12345678-1234-1234-1234-123456789abc',
                         'deployment_url': 'https://12345678.qa.pages.dev', 'alias': 'https://qa.pages.dev',
                         'lahdecommit': h, 'asetus_commit': None, 'profiili': 'tuotanto',
                         'manifesti_sha256': deploy.sha256(raw), 'hyvaksyja': 'QA', 'hyvaksytty': '2026-12-07',
                         'functions': deploy.functions(json.loads(raw)), 'todiste_sha256': deploy.sha256(self.naytto.read_bytes())}
        self.ticket.write_text(json.dumps(self.vertailu))
        self.args = Namespace(toiminto='tarkista', vaihe='A', ymparisto='koe', repo='omistaja/repo', tili='a' * 32,
                              projekti='qa', luotettu=a, commit=a, puu=git(repo.root, 'rev-parse', a + '^{tree}'),
                              vertailu=self.ticket, naytto=self.naytto, raportti=self.path('raportti.json'), lupa=None)
        for obj, attr, val in [(gate, 'REPO', repo.root), (gate, 'TOOLS', repo.root / 'tools/julkaisu'),
                               (deploy, 'varmista_haara', Mock()), (deploy, 'varmista_cloudflare', Mock()),
                               (deploy, 'julkaise', Mock())]:
            context = patch.object(obj, attr, val)
            context.start()
            self.addCleanup(context.stop)

    def aja(self):
        with tempfile.TemporaryDirectory(dir=self.path('.')) as tmp:
            return deploy.aja(self.args, Path(tmp))

    def test_hyvaksynta_sidotaan_tarkkaan_puuhun_ja_uusi_ajo_kootaan(self):
        self.aja()
        self.args.lupa = deploy.sha256(self.args.raportti.read_bytes())
        self.args.toiminto = 'julkaise'
        # Eri, sinänsä kelvollinen A-puu ja päivitetty HEAD.
        a2 = self.repo.commit(self.a, {'index.html': suite['index'](suite['JS1']) + '<p>A2-koe</p>'})
        first = self.args.commit, self.args.puu, self.args.luotettu
        self.args.commit = self.args.luotettu = a2
        self.args.puu = git(self.repo.root, 'rev-parse', a2 + '^{tree}')
        with self.assertRaisesRegex(gate.Keskeytys, 'raportin SHA-256'):
            self.aja()
        deploy.julkaise.assert_not_called()
        self.args.commit, self.args.puu, self.args.luotettu = first
        git(self.repo.root, 'checkout', '-q', '--detach', self.a)
        self.aja()
        deploy.julkaise.assert_called_once()

    def test_l11_hylkays_pysayttaa_komennon_ja_naytto_varmennetaan(self):
        bad = self.repo.commit(self.a, {'assets/audio/x.mp3': suite['MP3_2']})
        self.args.commit = self.args.luotettu = bad
        self.args.puu = git(self.repo.root, 'rev-parse', bad + '^{tree}')
        self.args.toiminto = 'julkaise'
        self.args.lupa = '0' * 64
        with self.assertRaisesRegex(gate.Keskeytys, 'L11 hylkäsi'):
            self.aja()
        self.naytto.write_text('Muuttunut todiste')
        with self.assertRaisesRegex(gate.Keskeytys, 'varmennusaineiston'):
            self.aja()
        deploy.varmista_cloudflare.assert_not_called()
        deploy.julkaise.assert_not_called()

    def test_cloudflaren_verkkotarkistus_estaa_julkaisukomennon(self):
        self.aja()
        self.args.lupa = deploy.sha256(self.args.raportti.read_bytes())
        self.args.toiminto = 'julkaise'
        deploy.varmista_cloudflare.side_effect = gate.Keskeytys('QA: eri deployment')
        with self.assertRaisesRegex(gate.Keskeytys, 'eri deployment'):
            self.aja()
        deploy.julkaise.assert_not_called()


class PagesPreflight(unittest.TestCase):
    def test_vain_oikea_projekti_ja_varmennettu_a_kelpaa(self):
        args = Namespace(tili='a' * 32, projekti='qa', repo='omistaja/repo', vaihe='B')
        manifest = b'QA A manifest'
        evidence = {'deployment': 'QA A UUID', 'deployment_url': 'https://a.qa.pages.dev',
                    'alias': 'https://qa.pages.dev', 'lahdecommit': SHA, 'manifesti_sha256': deploy.sha256(manifest)}
        settings = {'owner': 'omistaja', 'repo_name': 'repo', 'production_deployments_enabled': False,
                    'preview_deployment_setting': 'custom', 'preview_branch_includes': ['beta']}
        actual = {'id': evidence['deployment'], 'url': evidence['deployment_url'], 'environment': 'production',
                  'latest_stage': {'status': 'success'}, 'deployment_trigger': {
                      'metadata': {'branch': 'main', 'commit_dirty': False, 'commit_hash': SHA}}}
        project = {'name': 'qa', 'production_branch': 'main', 'source': {'type': 'github', 'config': settings},
                   'canonical_deployment': actual}
        calls = []

        def hae(url, headers):
            calls.append(url)
            if url.startswith('https://api.cloudflare.com/'):
                return json.dumps({'success': True, 'result': project}).encode()
            return manifest

        with patch.object(deploy, 'hae', side_effect=hae), patch.dict(os.environ, {'CLOUDFLARE_API_TOKEN': 'qa-fixture'}):
            deploy.varmista_cloudflare(args, evidence)
            self.assertEqual(calls[-2:], ['https://a.qa.pages.dev/' + gate.MANIFEST,
                                          'https://qa.pages.dev/' + gate.MANIFEST])
            with self.assertRaisesRegex(gate.Keskeytys, 'manifesti'):
                deploy.varmista_cloudflare(args, {**evidence, 'manifesti_sha256': '0' * 64})
            for key, wrong in [('production_deployments_enabled', True), ('preview_branch_includes', []),
                               ('repo_name', 'muu')]:
                saved = settings[key]
                settings[key] = wrong
                with self.assertRaisesRegex(gate.Keskeytys, 'asetukset'):
                    deploy.varmista_cloudflare(args, evidence)
                settings[key] = saved
            with self.assertRaisesRegex(gate.Keskeytys, 'aktiivinen Pages'):
                deploy.varmista_cloudflare(args, {**evidence, 'deployment': 'muu'})

    def test_b_vaatii_a_osoittimen_luotetusta_commitista(self):
        args = Namespace(vaihe='B', luotettu=SHA)
        pointer = {'versio': 1, 'lahdecommit': 'b' * 40, 'asetus_commit': None, 'profiili': 'tuotanto',
                   'manifesti_sha256': 'a' * 64, 'hyvaksyja': 'QA', 'hyvaksytty': '2026-12-07'}
        with patch.object(deploy, 'show_json', return_value=pointer) as show:
            deploy.varmista_osoitin(args, pointer)
            show.assert_called_once_with(SHA, gate.TUOTANTO)
            with self.assertRaisesRegex(gate.Keskeytys, 'ei vastaa'):
                deploy.varmista_osoitin(args, {**pointer, 'manifesti_sha256': '0' * 64})
        with patch.object(deploy, 'show_json', return_value=None):
            with self.assertRaisesRegex(gate.Keskeytys, 'A-osoittimen'):
                deploy.varmista_osoitin(args, pointer)


if __name__ == '__main__':
    unittest.main(verbosity=2)
