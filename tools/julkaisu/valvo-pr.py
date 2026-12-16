#!/usr/bin/env python3
"""Tarkista elävä GitHub-PR luotetusta Git-versiosta. PR:n tiedostot luetaan Git-datana.

Käynnistä tuoreesta luotetusta kloonista eristettynä:  python3 -I -B tools/julkaisu/valvo-pr.py ...
"""
import sys
from pathlib import Path

if __name__ == '__main__':
    # R3: sama käynnistystarkistus kuin julkaise-hallitusti.py:ssä ennen julkaisuportin omia moduuleja.
    import atexit
    import shutil
    import tempfile
    if not sys.flags.isolated:
        print('PR-TARKISTUS KESKEYTYI: käynnistä eristettynä: python3 -I -B tools/julkaisu/valvo-pr.py ...',
              file=sys.stderr)
        raise SystemExit(2)
    sys.dont_write_bytecode = True
    sys.pycache_prefix = tempfile.mkdtemp(prefix='julkaisu-pycache-')
    atexit.register(shutil.rmtree, sys.pycache_prefix, True)
    sys.path.append(str(Path(__file__).resolve().parent))

import argparse  # noqa: E402
import base64  # noqa: E402
import http.client  # noqa: E402
import json  # noqa: E402
import os  # noqa: E402
import re  # noqa: E402
import subprocess  # noqa: E402
import tempfile  # noqa: E402
from dataclasses import dataclass  # noqa: E402

import julkaisuportti as portti  # noqa: E402
import luotettu_ajo as ajo  # noqa: E402
from julkaisuportti import HEX40, KOHTEET, TOOLS, Keskeytys, git  # noqa: E402

TUNNISTEET = ('JULKAISU_GITHUB_TOKEN', 'CLOUDFLARE_API_TOKEN')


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
        # R4: ei järjestelmän, käyttäjän eikä ympäristön Git-asetuksia. Paikalliset asetukset on rajattu
        # varmista_tyopuu()-tarkistuksessa, joten url.*.insteadOf ei voi ohjata hakua muualle.
        lisa = [('http.followRedirects', 'false'), ('credential.helper', '')]
        if self.token:
            secret = base64.b64encode(f'x-access-token:{self.token}'.encode()).decode()
            lisa.append(('http.https://github.com/.extraheader', f'AUTHORIZATION: basic {secret}'))
        result = subprocess.run(['/usr/bin/git', *args], cwd=portti.REPO, env=ajo.git_ymparisto(lisa=lisa),
                                capture_output=True, timeout=90)
        if result.returncode:
            raise Keskeytys(f'GitHubin Git-operaatio {args[0]} epäonnistui (exit {result.returncode})')
        return result.stdout.decode()

    def api(self):
        # R10: tunnisteellinen pyyntö ei seuraa uudelleenohjauksia eikä välityspalvelinasetuksia.
        headers = {'Accept': 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': ajo.UA}
        if self.token:
            headers['Authorization'] = f'Bearer {self.token}'
        url = f'https://api.github.com/repos/{self.repo}/pulls/{self.numero}'
        return ajo.lue_json(ajo.hae_json(url, headers), 'GitHubin PR-vastaus')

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
    event = ajo.lue_json(path.read_bytes(), 'PR-tapahtuma')
    pr = event['pull_request']
    if (event['repository']['full_name'].lower(), event['number'], pr['head']['sha'], pr['base']['ref'], pr['base'].get('sha')) != (
            github.repo.lower(), github.numero, tila.head, tila.kohde, tila.perusta):
        raise Keskeytys('tulos kuuluisi vanhalle HEADille, väärälle kohteelle tai eri PR:lle')


def varmista_tyopuu(args):
    """R3/R4: tuore luotettu klooni ilman ignoroituja tiedostoja ja sallimattomia Git-asetuksia."""
    if not HEX40.fullmatch(args.luotettu):
        raise Keskeytys('työkalujen HEAD ei vastaa annettua luotettua committia')
    ajo.tarkista_git_asetukset(portti.REPO)
    if git('rev-parse', 'HEAD') != args.luotettu:
        raise Keskeytys('työkalujen HEAD ei vastaa annettua luotettua committia')
    ajo.tarkista_puhdas(portti.REPO)
    return ajo.tarkista_tyokalut(portti.REPO, args.luotettu)


def aja(github, args, work, raportti):
    raportti['tyokalut_sha256'] = varmista_tyopuu(args)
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
        proc = subprocess.run(ajo.python_komento(TOOLS / cmd[0], *cmd[1:], '--tulos-json', path), cwd=portti.REPO,
                              env=ajo.python_ymparisto(poista=TUNNISTEET), stdout=subprocess.DEVNULL, check=False)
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
        ajo.tarkista_ymparisto()
        github = GitHub(args.repo, args.pr, os.environ.get('JULKAISU_GITHUB_TOKEN'))
        with tempfile.TemporaryDirectory(prefix='valvo-pr-') as tmp:
            aja(github, args, Path(tmp), raportti)
    except (Keskeytys, OSError, subprocess.SubprocessError, KeyError, TypeError, ValueError, AttributeError,
            http.client.HTTPException) as error:
        raportti['syy'] = str(error)
    args.tulos_json.write_text(json.dumps(raportti, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'PR #{args.pr}: {raportti["tulos"]} {raportti.get("syy", raportti.get("puu", ""))}')
    return 0 if raportti['tulos'] == 'HYVÄKSYTTY' else 1


if __name__ == '__main__':
    sys.exit(main())
