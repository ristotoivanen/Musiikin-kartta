#!/usr/bin/env python3
"""Luotetun PR-työnkulun ja erillisen käyttöönottokokeen rakenneregressiot."""
import re
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
PORTTI = REPO / '.github/workflows/julkaisusuojat.yml'
KAYTTOONOTTO = REPO / '.github/workflows/julkaisusuojat-kayttoonotto.yml'

VAADITUT = (
    '\n  pull_request_target:\n', 'branches: [beta, main]', 'shell: bash',
    '\npermissions:\n  contents: read\n  pull-requests: read\n', 'ref: ${{ github.workflow_sha }}',
    'fetch-depth: 0', 'persist-credentials: false', 'JULKAISU_GITHUB_TOKEN: ${{ github.token }}',
    '--no-replace-objects cat-file blob "${LUOTETTU}:tools/julkaisu/luotettu_ajo.py"',
    '/usr/bin/python3 -I -S -B - "$LUOTETTU"',
    'python3 -I -B tools/julkaisu/valvo-pr.py --repo "$GITHUB_REPOSITORY" --pr "$PR" --luotettu "$LUOTETTU"',
    '--tapahtuma "$GITHUB_EVENT_PATH" --tulos-json "$RUNNER_TEMP/portti.json"',
    'jq -e \'.tulos == "HYVÄKSYTTY"\' "$RUNNER_TEMP/portti.json"',
)
KIELLETYT = (
    '\n  pull_request:\n', '\n  push:\n', 'secrets.', 'continue-on-error', '|| true',
    '|| exit 0', 'set +e', '--kayttoonotto', 'npm ', 'npx ', 'pip ', 'git checkout',
    'git worktree', 'bash -c', 'sh -c', 'source ', '\n    if:',
)


def ongelmat(text):
    errors = [item for item in VAADITUT if item not in text] + [item for item in KIELLETYT if item in text]
    if text.count('permissions:') != 1 or text.count('github.token') != 1:
        errors.append('oikeudet ja tokenin rajaus')
    if not re.search(r'uses: actions/checkout@[a-f0-9]{40}(?:\s|$)', text):
        errors.append('checkoutin SHA')
    if len(re.findall(r'^        if:', text, re.M)) != 1 or not re.search(
            r'        if: \$\{\{ !cancelled\(\) \}\}\n        uses: actions/upload-artifact@', text):
        errors.append('vain raportin tallennus voi olla ehdollinen')
    return errors


MUTAATIOT = {
    'pull_request': ('  pull_request_target:', '  pull_request:'),
    'push': ('  pull_request_target:', '  push:'),
    'kirjoitusoikeus': ('  contents: read', '  contents: write'),
    'salaisuus': ('github.token', 'secrets.TOKEN'),
    'ylimaarainen-token': ('PR: ${{ github.event.pull_request.number }}', 'PR: ${{ github.token }}'),
    'pr-checkout': ('ref: ${{ github.workflow_sha }}', 'ref: ${{ github.event.pull_request.head.sha }}'),
    'tag-checkout': ('3d3c42e5aac5ba805825da76410c181273ba90b1', 'v7'),
    'tunnukset': ('persist-credentials: false', 'persist-credentials: true'),
    'tapahtuma': ('--tapahtuma "$GITHUB_EVENT_PATH"', ''),
    'raportti': ('jq -e', 'jq'),
    'npm': ('          python3', '          npm ci\n          python3'),
    'pr-skripti': ('tools/julkaisu/valvo-pr.py', 'pr/valvo.py'),
    'ohitettu-virhe': ('> /dev/null', '> /dev/null || true'),
    'continue-on-error': ('    timeout-minutes: 30', '    timeout-minutes: 30\n    continue-on-error: true'),
    'job-ehto': ('    timeout-minutes: 30', '    timeout-minutes: 30\n    if: false'),
    'askel-ehto': ('        env:', '        if: false\n        env:'),
}


class Portti(unittest.TestCase):
    text = PORTTI.read_text(encoding='utf-8')

    def test_tyonkulku_on_kunnossa(self):
        self.assertEqual(ongelmat(self.text), [])

    def test_negatiiviset_kontrollit(self):
        for name, (old, new) in MUTAATIOT.items():
            with self.subTest(name=name):
                self.assertIn(old, self.text)
                self.assertTrue(ongelmat(self.text.replace(old, new, 1)))

    def test_jasennetty_rakenne(self):
        try:
            import yaml
        except ImportError:
            self.skipTest('PyYAML ei ole saatavilla')
        data = yaml.safe_load(self.text)
        self.assertEqual(set(data.get('on', data.get(True))), {'pull_request_target'})
        self.assertEqual(data['permissions'], {'contents': 'read', 'pull-requests': 'read'})
        job = data['jobs']['portti']
        self.assertTrue({'if', 'permissions', 'continue-on-error'}.isdisjoint(job))
        self.assertEqual(len(job['steps']), 3)
        self.assertEqual(job['steps'][0]['with']['ref'], '${{ github.workflow_sha }}')
        self.assertEqual(set(job['steps'][1]['env']), {'LUOTETTU', 'PR', 'JULKAISU_GITHUB_TOKEN'})


class Kayttoonotto(unittest.TestCase):
    def test_erillaan_portista(self):
        text = KAYTTOONOTTO.read_text(encoding='utf-8')
        self.assertIn('\n  pull_request:\n', text)
        self.assertNotIn('pull_request_target', text)
        self.assertNotIn('secrets.', text)
        self.assertIn('\npermissions:\n  contents: read\n', text)
        self.assertIn('julkaisuportti.py --kayttoonotto', text)
        self.assertIn('ei julkaisuportti', text.splitlines()[0])


if __name__ == '__main__':
    unittest.main(verbosity=2)
