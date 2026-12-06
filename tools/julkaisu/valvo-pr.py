#!/usr/bin/env python3
"""Tarkista elävä GitHub-PR luotetusta Git-versiosta. PR:n tiedostot luetaan Git-datana."""
import argparse
import base64
import json
import os
import re
import subprocess
import sys
import tempfile
import urllib.request
from dataclasses import dataclass
from pathlib import Path

from julkaisuportti import HEX40, KOHTEET, REPO, TOOLS, Keskeytys, git


@dataclass(frozen=True)
class Tila:
    kohde: str
    perusta: str
    head: str
    lahdehaara: str
    yhdistetty: str
    release: tuple
    tunnisteet: tuple


class GitHub:
    def __init__(self, repo, numero, token):
        if not re.fullmatch(r'[A-Za-z0-9-]+/[A-Za-z0-9_.-]+', repo) or numero <= 0:
            raise Keskeytys('GitHub-repo tai PR-numero on virheellinen')
        self.repo = repo
        self.numero = numero
        self.token = token
        self.remote = f'https://github.com/{repo}.git'

    def git_https(self, *args):
        env = {**os.environ, 'GIT_TERMINAL_PROMPT': '0'}
        if self.token:
            secret = base64.b64encode(f'x-access-token:{self.token}'.encode()).decode()
            env.update(GIT_CONFIG_COUNT='1', GIT_CONFIG_KEY_0='http.https://github.com/.extraheader',
                       GIT_CONFIG_VALUE_0=f'AUTHORIZATION: basic {secret}')
        result = subprocess.run(['git', *args], cwd=REPO, env=env, capture_output=True, timeout=90)
        if result.returncode:
            raise Keskeytys(f'GitHubin Git-operaatio {args[0]} epäonnistui (exit {result.returncode})')
        return result.stdout.decode()

    def api(self):
        headers = {'Accept': 'application/vnd.github+json', 'Cache-Control': 'no-cache'}
        if self.token:
            headers['Authorization'] = f'Bearer {self.token}'
        url = f'https://api.github.com/repos/{self.repo}/pulls/{self.numero}'
        with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=30) as reply:
            return json.load(reply)

    def viitteet(self, kohde):
        base, head, merge = self.refnames(kohde)
        text = self.git_https('ls-remote', '--refs', self.remote, base, head, merge, 'refs/heads/release/*')
        refs = {ref: sha for sha, ref in (line.split('\t', 1) for line in text.splitlines())}
        if not all(HEX40.fullmatch(refs.get(ref, '')) for ref in (base, head, merge)):
            raise Keskeytys('kohde-, PR- tai testiyhdistelyviite puuttuu GitHubista')
        return refs

    def refnames(self, kohde):
        return f'refs/heads/{kohde}', f'refs/pull/{self.numero}/head', f'refs/pull/{self.numero}/merge'

    def tila(self):
        pr = self.api()
        base, head = pr['base'], pr['head']
        if pr['number'] != self.numero or pr['state'] != 'open' or base['repo']['full_name'].lower() != self.repo.lower():
            raise Keskeytys('PR-numero, PR:n tila tai kohderepo ei vastaa tarkistusta')
        kohde = base['ref']
        if kohde not in KOHTEET:
            raise Keskeytys(f'tuntematon PR:n kohdehaara {kohde!r}')
        refs = self.viitteet(kohde)
        b, h, m = (refs[name] for name in self.refnames(kohde))
        if (b, h, m) != (base['sha'], head['sha'], pr['merge_commit_sha']) or pr['mergeable'] is not True:
            raise Keskeytys('GitHubin PR-data ja elävät Git-viitteet eivät vastaa samaa yhdistettävää tilaa')
        release = tuple(sorted((ref, sha) for ref, sha in refs.items() if ref.startswith('refs/heads/release/')))
        return Tila(kohde, b, h, head['ref'], m, release, tuple(sorted(label['name'] for label in pr['labels'])))

    def hae(self, tila):
        refs = self.refnames(tila.kohde)
        refspecs = [f'+{source}:refs/julkaisusuoja/{self.numero}/{name}'
                    for source, name in zip(refs, ('base', 'head', 'merge'))]
        self.git_https('fetch', '--atomic', '--prune', '--no-tags', '--no-write-fetch-head', self.remote,
                       *refspecs, '+refs/heads/release/*:refs/remotes/julkaisusuoja/release/*')
        akt = [git('rev-parse', f'refs/julkaisusuoja/{self.numero}/{name}') for name in ('base', 'head', 'merge')]
        local_release = git('for-each-ref', '--format=%(refname) %(objectname)',
                            'refs/remotes/julkaisusuoja/release/').splitlines()
        release = tuple(sorted((ref.replace('refs/remotes/julkaisusuoja/', 'refs/heads/', 1), sha)
                               for ref, sha in (line.split() for line in local_release)))
        if akt != [tila.perusta, tila.head, tila.yhdistetty] or release != tila.release:
            raise Keskeytys('GitHubin PR- tai release-viitteet muuttuivat haun aikana')
        vanhemmat = git('show', '-s', '--format=%P', tila.yhdistetty).split()
        if vanhemmat != [tila.perusta, tila.head]:
            raise Keskeytys('GitHubin testimerge ei yhdistä elävää kohdetta ja PR:n HEADia')
        return git('rev-parse', tila.yhdistetty + '^{tree}')


def varmista_tapahtuma(path, github, tila):
    event = json.loads(path.read_text(encoding='utf-8'))
    pr = event['pull_request']
    if (event['repository']['full_name'].lower(), event['number'], pr['head']['sha'], pr['base']['ref']) != (
            github.repo.lower(), github.numero, tila.head, tila.kohde):
        raise Keskeytys('tulos kuuluisi vanhalle HEADille, väärälle kohteelle tai eri PR:lle')


def aja(github, args, work, raportti):
    if not HEX40.fullmatch(args.luotettu) or git('rev-parse', 'HEAD') != args.luotettu:
        raise Keskeytys('työkalujen HEAD ei vastaa annettua luotettua committia')
    if git('status', '--porcelain', '--untracked-files=all'):
        raise Keskeytys('luotetun työkaluversion työpuun on oltava puhdas')
    tila = github.tila()
    if args.tapahtuma:
        varmista_tapahtuma(args.tapahtuma, github, tila)
    puu = github.hae(tila)
    raportti.update(kohde=tila.kohde, perusta=tila.perusta, head=tila.head, testimerge=tila.yhdistetty, puu=puu)
    if args.odotettu_puu and args.odotettu_puu != puu:
        raise Keskeytys('GitHubin yhdistetty puu ei vastaa erikseen annettua puuta')

    event = {'action': 'opened', 'number': github.numero, 'pull_request': {
        'number': github.numero, 'base': {'ref': tila.kohde, 'sha': tila.perusta},
        'head': {'ref': tila.lahdehaara, 'sha': tila.head}, 'labels': [{'name': s} for s in tila.tunnisteet]}}
    eventpath = work / 'l9-event.json'
    eventpath.write_text(json.dumps(event), encoding='utf-8')
    commands = {
        'L9': ['tarkista-rc-kohde.py', '--tapahtuma', str(eventpath), '--tapahtumalaji', 'pull_request'],
        'L6/L11': ['julkaisuportti.py', '--kohde', tila.kohde, '--perusta', tila.perusta, '--muutos', tila.head,
                   '--odotettu-puu', puu],
    }
    for nimi, cmd in commands.items():
        path = work / (cmd[0] + '.json')
        env = {k: v for k, v in os.environ.items() if k != 'JULKAISU_GITHUB_TOKEN'}
        proc = subprocess.run([sys.executable, '-B', str(TOOLS / cmd[0]), *cmd[1:], '--tulos-json', str(path)],
                              cwd=REPO, env=env, stdout=subprocess.DEVNULL, check=False)
        if not path.is_file():
            raise Keskeytys(f'{nimi}: tarkistusraportti puuttuu')
        raportti['tarkistukset'][nimi] = result = json.loads(path.read_text(encoding='utf-8'))
        if proc.returncode != 0 or result.get('tulos') != 'HYVÄKSYTTY':
            raise Keskeytys(f'{nimi}: tarkistus ei hyväksynyt ehdokasta')
    if github.tila() != tila:
        raise Keskeytys('PR, kohde tai testiyhdistelmä muuttui tarkistuksen aikana')
    raportti['tulos'] = 'HYVÄKSYTTY'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo', required=True)
    parser.add_argument('--pr', type=int, required=True)
    parser.add_argument('--luotettu', required=True)
    parser.add_argument('--tapahtuma', type=Path)
    parser.add_argument('--odotettu-puu')
    parser.add_argument('--tulos-json', type=Path, required=True)
    args = parser.parse_args()
    raportti = {'repo': args.repo, 'pr': args.pr, 'luotettu': args.luotettu,
                'tulos': 'KESKEYTYI', 'tarkistukset': {}}
    try:
        github = GitHub(args.repo, args.pr, os.environ.get('JULKAISU_GITHUB_TOKEN'))
        with tempfile.TemporaryDirectory(prefix='valvo-pr-') as tmp:
            aja(github, args, Path(tmp), raportti)
    except (Keskeytys, OSError, subprocess.SubprocessError, KeyError, TypeError, ValueError) as error:
        raportti['syy'] = str(error)
    args.tulos_json.write_text(json.dumps(raportti, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'PR #{args.pr}: {raportti["tulos"]} {raportti.get("syy", raportti.get("puu", ""))}')
    return 0 if raportti['tulos'] == 'HYVÄKSYTTY' else 1


if __name__ == '__main__':
    sys.exit(main())
