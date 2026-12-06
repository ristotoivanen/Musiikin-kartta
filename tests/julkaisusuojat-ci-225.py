#!/usr/bin/env python3
"""#225 JS-AUD-01 ja JS-AUD-03: julkaisusuojat-työnkulkujen rakennetarkistus ja sen negatiiviset kontrollit.

Ajo: python3 tests/julkaisusuojat-ci-225.py

Estää portin heikentämisen huomaamatta: pull_request_target ilman PR:n koodin suorittamista, lukuoikeus,
ei salaisuuksia, fail closed (ei continue-on-error, || true tai job-tason ehtoja) ja käyttöönottokokeen
erottaminen portista. Jokaisesta säännöstä on negatiivinen kontrolli: muutettu työnkulku on hylättävä.
Toimii ilman PyYAML:ia; jos PyYAML on saatavilla, rakenne tarkistetaan myös jäsennettynä.
"""

import re
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
PORTTI = REPO / '.github' / 'workflows' / 'julkaisusuojat.yml'
KAYTTOONOTTO = REPO / '.github' / 'workflows' / 'julkaisusuojat-kayttoonotto.yml'
LUOTETTU = "LUOTETTU: ${{ github.event_name == 'push' && github.event.before || github.event.pull_request.base.sha }}"


def steps(text):
    return re.split(r'\n      - ', text)[1:]


def portin_ongelmat(text):
    """Palauttaa listan rikotuista säännöistä (tyhjä = kunnossa)."""
    p = []
    if '\non:\n' not in text or '\njobs:' not in text:
        return ['rakenne: on/jobs puuttuu']
    on = text.split('\non:\n', 1)[1].split('\npermissions:', 1)[0]
    head, jobs = text.split('\njobs:', 1)
    if 'pull_request_target:' not in on:
        p.append('trigger: pull_request_target puuttuu')
    if re.search(r'\n  pull_request:\n', '\n' + on):
        p.append('trigger: pull_request ajaisi PR:n oman työnkulun')
    if 'branches: [beta, main]' not in on:
        p.append('trigger: kohdehaarat beta ja main')
    if not re.search(r'\npermissions:\n  contents: read\n', text) or text.count('permissions:') != 1:
        p.append('oikeudet: vain työnkulun contents: read')
    if re.search(r'\bwrite\b', head.split('permissions:', 1)[-1].split('\n\n', 1)[0]):
        p.append('oikeudet: kirjoitusoikeus')
    if 'secrets.' in text or 'GITHUB_TOKEN' in text:
        p.append('salaisuudet tai token käytössä')
    if LUOTETTU not in text:
        p.append('checkout: luotettu SHA ei ole kohdehaaran base.sha tai pushin before')
    checkouts = [s for s in steps(text) if 'actions/checkout@' in s]
    if len(checkouts) != 2:
        p.append(f'checkout: odotettiin 2, löytyi {len(checkouts)}')
    for step in checkouts:
        if not re.search(r'uses: actions/checkout@[0-9a-f]{40}', step):
            p.append('checkout: versio ei ole kiinnitetty SHA')
        if 'ref: ${{ env.LUOTETTU }}' not in step:
            p.append('checkout: ref ei ole luotettu kohdehaara')
        if 'persist-credentials: false' not in step:
            p.append('checkout: tunnukset jäävät työpuuhun')
    if re.search(r'ref: \$\{\{ github\.event\.pull_request\.head', text) or 'refs/pull/$PR/merge' in text:
        p.append('checkout: PR:n koodi')
    for forbidden in ('npm ', 'npx ', 'pip ', 'make ', './', 'bash -c', 'sh -c', 'git checkout', 'git switch',
                      'git worktree', 'source ', 'actions/setup-'):
        if forbidden in jobs:
            p.append(f'suoritus: {forbidden.strip()} voisi ajaa PR:n koodia')
    for script in re.findall(r'python3 (\S+)', jobs):
        if not script.startswith('tools/julkaisu/'):
            p.append(f'suoritus: {script} ei ole luotettu työkalu')
    if 'shell: bash' not in head:
        p.append('fail closed: bash -eo pipefail puuttuu')
    for forbidden in ('continue-on-error', '|| true', '|| exit 0', 'set +e', '--kayttoonotto'):
        if forbidden in text:
            p.append(f'fail closed: {forbidden}')
    if re.search(r'\n    if:', jobs):
        p.append('fail closed: job-tason ehto raportoi ohitetun työn onnistuneeksi')
    if any('if:' in s and 'upload-artifact' not in s for s in steps(text)):
        p.append('fail closed: vain raporttien tallennus saa olla ehdollinen')
    if len(re.findall(r'\n {12}exit 2\n', text)) != 2:
        p.append('fail closed: puuttuva luotettu työkalu ei keskeytä')
    if len([s for s in steps(text) if 'julkaisuportti.py "${args[@]}"' in s]) != 1:
        p.append('portti: julkaisuportti.py-ajo puuttuu')
    for report in ('l9.json', 'portti.json'):
        if f'jq -e \'.tulos == "HYVÄKSYTTY"\' "$RUNNER_TEMP/{report}" > /dev/null' not in text:
            p.append(f'fail closed: {report}-raportin HYVÄKSYTTY-tulosta ei vaadita')
    return p


def kayttoonoton_ongelmat(text):
    p = []
    if '\n  pull_request:\n' not in text or 'pull_request_target' in text:
        p.append('trigger: käyttöönottokoe kuuluu pull_request-tapahtumaan')
    if not re.search(r'\npermissions:\n  contents: read\n', text) or 'secrets.' in text:
        p.append('oikeudet')
    if 'julkaisuportti.py --kayttoonotto' not in text:
        p.append('käyttöönottokoe ei käytä --kayttoonotto-tilaa')
    if 'ei julkaisuportti' not in text.splitlines()[0]:
        p.append('nimi ei kerro, ettei kyse ole julkaisuportista')
    return p


MUTAATIOT = {
    'pull_request-trigger': ('  pull_request_target:\n', '  pull_request:\n'),
    'kirjoitusoikeus': ('  contents: read\n', '  contents: write\n'),
    'salaisuus': ('ELAVA_URL: ${{ vars.TUOTANTO_URL }}', 'ELAVA_URL: ${{ secrets.TUOTANTO_URL }}'),
    'pr-checkout': ("|| github.event.pull_request.base.sha }}\n  PR:", "|| github.event.pull_request.head.sha }}\n  PR:"),
    'push-pushattu-koodi': ("LUOTETTU: ${{ github.event_name == 'push' && github.event.before",
                            "LUOTETTU: ${{ github.event_name == 'push' && github.sha"),
    'raporttia-ei-vaadita': ('          jq -e \'.tulos == "HYVÄKSYTTY"\' "$RUNNER_TEMP/portti.json" > /dev/null\n', ''),
    'tunnukset-jaavat': ('persist-credentials: false', 'persist-credentials: true'),
    'npm-asennus': ('git cat-file -e "$PERUSTA^{commit}"', 'git cat-file -e "$PERUSTA^{commit}"\n          npm ci'),
    'pr-skripti': ('python3 tools/julkaisu/julkaisuportti.py "${args[@]}"', 'python3 pr/julkaisuportti.py "${args[@]}"'),
    'continue-on-error': ('    timeout-minutes: 30\n', '    timeout-minutes: 30\n    continue-on-error: true\n'),
    'or-true': ('"${args[@]}" > /dev/null', '"${args[@]}" > /dev/null || true'),
    'job-ehto': ('    timeout-minutes: 30\n', "    timeout-minutes: 30\n    if: github.event_name == 'push'\n"),
    'askel-ehto': ('      - name: Julkaisuportti (', "      - if: env.KOHDE == 'main'\n        name: Julkaisuportti ("),
    'ei-pipefail': ('    shell: bash   # bash -eo pipefail', '    shell: sh'),
    'puuttuva-tyokalu-ohitetaan': ('Luotettu julkaisuportti puuttuu kohdehaarasta: ei hyväksyntää."\n            exit 2',
                                   'Luotettu julkaisuportti puuttuu kohdehaarasta: ei hyväksyntää."\n            exit 0'),
    'kayttoonotto-portissa': ('--kohde "$KOHDE" --perusta', '--kayttoonotto --kohde "$KOHDE" --perusta'),
}


class Portti(unittest.TestCase):
    text = PORTTI.read_text(encoding='utf-8')

    def test_tyonkulku_on_kunnossa(self):
        self.assertEqual(portin_ongelmat(self.text), [])

    def test_negatiiviset_kontrollit(self):
        for name, (old, new) in MUTAATIOT.items():
            with self.subTest(name=name):
                self.assertIn(old, self.text, 'mutaation lähtökohta puuttuu')
                self.assertNotEqual(portin_ongelmat(self.text.replace(old, new, 1)), [], name)

    def test_jasennetty_rakenne(self):
        try:
            import yaml
        except ImportError:
            self.skipTest('PyYAML ei ole saatavilla; tekstitarkistukset riittävät')
        data = yaml.safe_load(self.text)
        triggers = data.get('on', data.get(True))
        self.assertEqual(set(triggers), {'pull_request_target', 'push'})
        self.assertEqual(data['permissions'], {'contents': 'read'})
        self.assertEqual(set(data['jobs']), {'rc-kohde', 'portti'})
        for job in data['jobs'].values():
            for key in ('if', 'permissions', 'continue-on-error'):
                self.assertNotIn(key, job)
            for step in job['steps']:
                self.assertNotIn('continue-on-error', step)


class Kayttoonotto(unittest.TestCase):
    text = KAYTTOONOTTO.read_text(encoding='utf-8')

    def test_erillaan_portista(self):
        self.assertEqual(kayttoonoton_ongelmat(self.text), [])
        self.assertNotEqual(kayttoonoton_ongelmat(self.text.replace('  pull_request:\n', '  pull_request_target:\n', 1)), [])
        self.assertNotEqual(kayttoonoton_ongelmat(self.text.replace('--kayttoonotto ', '')), [])


if __name__ == '__main__':
    unittest.main(verbosity=2)
