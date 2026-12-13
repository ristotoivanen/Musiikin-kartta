#!/usr/bin/env python3
"""Kokoaa vertailuartefaktin myös commitista, josta kokoajan julkaisualue.json puuttuu (#225 L6/L11).

    python3 tools/julkaisu/kokoa-vertailuartefakti.py <commit> --profiili tuotanto --tulos /tmp/mk-H \\
        [--asetus <julkaisualue.json> | --asetus-commit <commit>] [--manifesti /tmp/mk-H.json]

Historiallinen tuotanto (H, main ennen A:ta) ei sisällä kokoajaa. Vertailu L6- ja L11-tarkistimille tarvitsee
silti saman rajauksen mukaisen artefaktin. Työkalu muodostaa väliaikaisen indeksin avulla commitin,
jonka puu on <commit> + annettu julkaisualue.json, ja ajaa tämän repon kokoajan sitä vasten.
Työpuuhun, haaroihin tai etärepoon ei kosketa; apucommit jää viittaamattomaksi Git-objektiksi.

--asetus-commit lukee julkaisualue.json:n annetusta commitista (esim. A:n rajaus H:lle), joten vertailu
voidaan toistaa pelkillä commit-tunnisteilla (edellinen-tuotanto.json).

Jos commitissa on jo julkaisualue.json eikä asetusta anneta, kokoaja ajetaan commitille sellaisenaan.
Apucommit muodostetaan kiinteillä tekijä- ja aikatiedoilla, joten sama lähde ja asetus tuottavat aina saman
apucommitin ja tavu tavulta saman manifestin. Manifestin commit-kenttä on apucommit; alkuperäinen commit ja puu
tulostetaan.
"""

import argparse
import subprocess
import sys
import tempfile
from pathlib import Path
sys.path.append(str(Path(__file__).resolve().parent))
from luotettu_ajo import git_ymparisto, yksikasitteinen  # noqa: E402


REPO = Path(__file__).resolve().parents[2]
CONFIG = 'tools/julkaisu/julkaisualue.json'
KOKOAJA = Path(__file__).resolve().parent / 'kokoa-julkaisu.py'


def git(*args, env=None, input_bytes=None):
    result = subprocess.run(['/usr/bin/git', *args], cwd=REPO, capture_output=True, env=env or git_ymparisto(), input=input_bytes)
    if result.returncode != 0:
        raise SystemExit(f'git {" ".join(args)}: {result.stderr.decode(errors="replace").strip()}')
    return result.stdout.decode().strip()


def git_bytes(*args):
    result = subprocess.run(['/usr/bin/git', *args], env=git_ymparisto(), cwd=REPO, capture_output=True)
    if result.returncode != 0:
        raise SystemExit(f'git {" ".join(args)}: {result.stderr.decode(errors="replace").strip()}')
    return result.stdout


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('commit')
    parser.add_argument('--profiili', required=True, choices=('tuotanto', 'esikatselu'))
    parser.add_argument('--tulos', required=True)
    group = parser.add_mutually_exclusive_group()
    group.add_argument('--asetus', help='julkaisualue.json, joka liitetään commitiin')
    group.add_argument('--asetus-commit', help='commit, jonka tools/julkaisu/julkaisualue.json liitetään')
    parser.add_argument('--manifesti')
    args = parser.parse_args(argv)
    commit = git('rev-parse', '--verify', '--end-of-options', args.commit + '^{commit}')
    tree = git('rev-parse', commit + '^{tree}')
    has_config = subprocess.run(['/usr/bin/git', 'cat-file', '-e', f'{commit}:{CONFIG}'], env=git_ymparisto(), cwd=REPO,
                                stderr=subprocess.DEVNULL).returncode == 0
    revision = commit
    config_bytes = None
    if args.asetus:
        config_bytes = Path(args.asetus).read_bytes()
    elif args.asetus_commit:
        config_bytes = git_bytes('show', f'{args.asetus_commit}:{CONFIG}')
    if config_bytes is not None or not has_config:
        if config_bytes is None:
            print(f'{commit}: {CONFIG} puuttuu; anna --asetus tai --asetus-commit (esim. A:n rajaus)', file=sys.stderr)
            return 1
        with tempfile.TemporaryDirectory() as tmp:
            env = {**git_ymparisto(), 'GIT_INDEX_FILE': str(Path(tmp) / 'index'), 'GIT_AUTHOR_NAME': 'vertailu',
                   'GIT_AUTHOR_EMAIL': 'vertailu@invalid', 'GIT_COMMITTER_NAME': 'vertailu',
                   'GIT_COMMITTER_EMAIL': 'vertailu@invalid', 'GIT_AUTHOR_DATE': '2000-01-01T00:00:00Z',
                   'GIT_COMMITTER_DATE': '2000-01-01T00:00:00Z'}
            git('read-tree', commit, env=env)
            blob = git('hash-object', '-w', '--stdin', input_bytes=config_bytes)
            git('update-index', '--add', '--cacheinfo', f'100644,{blob},{CONFIG}', env=env)
            overlay_tree = git('write-tree', env=env)
            revision = git('commit-tree', overlay_tree, '-p', commit, '-m', f'Vertailuartefakti: {commit} + {CONFIG}',
                           env=env)
    cmd = [sys.executable, '-I', '-B', str(KOKOAJA), '--revision', revision, '--profiili', args.profiili, '--tulos', args.tulos]
    if args.manifesti:
        cmd += ['--manifesti', args.manifesti]
    result = subprocess.run(cmd, cwd=REPO)
    if result.returncode == 0:
        print(f'Vertailuartefakti: lähdecommit {commit}, lähdepuu {tree}, koottu revisio {revision}')
    return result.returncode


if __name__ == '__main__':
    raise SystemExit(main())
