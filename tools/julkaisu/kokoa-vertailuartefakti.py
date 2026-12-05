#!/usr/bin/env python3
"""Kokoaa vertailuartefaktin myös commitista, josta kokoajan julkaisualue.json puuttuu (#225 L6/L11).

    python3 tools/julkaisu/kokoa-vertailuartefakti.py <commit> --profiili tuotanto --tulos /tmp/mk-H \\
        [--asetus <julkaisualue.json>] [--manifesti /tmp/mk-H.json]

Historiallinen tuotanto (H, main ennen A:ta) ei sisällä kokoajaa. Vertailu L6- ja L11-tarkistimille tarvitsee
silti saman rajauksen mukaisen artefaktin. Työkalu muodostaa väliaikaisen indeksin avulla commitin,
jonka puu on <commit> + annettu julkaisualue.json, ja ajaa tämän repon kokoajan sitä vasten.
Työpuuhun, haaroihin tai etärepoon ei kosketa; apucommit jää viittaamattomaksi Git-objektiksi.

Jos commitissa on jo julkaisualue.json eikä --asetusta anneta, kokoaja ajetaan commitille sellaisenaan.
Manifestin commit-kenttä on silloin apucommit; alkuperäinen commit ja puu tulostetaan.
"""

import argparse
import os
import subprocess
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
CONFIG = 'tools/julkaisu/julkaisualue.json'
KOKOAJA = Path(__file__).resolve().parent / 'kokoa-julkaisu.py'


def git(*args, env=None, input_bytes=None):
    result = subprocess.run(['git', *args], cwd=REPO, capture_output=True, env=env, input=input_bytes)
    if result.returncode != 0:
        raise SystemExit(f'git {" ".join(args)}: {result.stderr.decode(errors="replace").strip()}')
    return result.stdout.decode().strip()


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('commit')
    parser.add_argument('--profiili', required=True, choices=('tuotanto', 'esikatselu'))
    parser.add_argument('--tulos', required=True)
    parser.add_argument('--asetus', help='julkaisualue.json, joka liitetään commitiin')
    parser.add_argument('--manifesti')
    args = parser.parse_args(argv)
    commit = git('rev-parse', '--verify', '--end-of-options', args.commit + '^{commit}')
    tree = git('rev-parse', commit + '^{tree}')
    has_config = subprocess.run(['git', 'cat-file', '-e', f'{commit}:{CONFIG}'], cwd=REPO,
                                stderr=subprocess.DEVNULL).returncode == 0
    revision = commit
    if args.asetus or not has_config:
        if not args.asetus:
            print(f'{commit}: {CONFIG} puuttuu; anna --asetus (esim. A:n julkaisualue.json)', file=sys.stderr)
            return 1
        with tempfile.TemporaryDirectory() as tmp:
            env = {**os.environ, 'GIT_INDEX_FILE': str(Path(tmp) / 'index'), 'GIT_AUTHOR_NAME': 'vertailu',
                   'GIT_AUTHOR_EMAIL': 'vertailu@invalid', 'GIT_COMMITTER_NAME': 'vertailu',
                   'GIT_COMMITTER_EMAIL': 'vertailu@invalid', 'GIT_AUTHOR_DATE': '2000-01-01T00:00:00Z',
                   'GIT_COMMITTER_DATE': '2000-01-01T00:00:00Z'}
            git('read-tree', commit, env=env)
            blob = git('hash-object', '-w', '--stdin', input_bytes=Path(args.asetus).read_bytes())
            git('update-index', '--add', '--cacheinfo', f'100644,{blob},{CONFIG}', env=env)
            overlay_tree = git('write-tree', env=env)
            revision = git('commit-tree', overlay_tree, '-p', commit, '-m', f'Vertailuartefakti: {commit} + {CONFIG}',
                           env=env)
    cmd = [sys.executable, str(KOKOAJA), '--revision', revision, '--profiili', args.profiili, '--tulos', args.tulos]
    if args.manifesti:
        cmd += ['--manifesti', args.manifesti]
    result = subprocess.run(cmd, cwd=REPO)
    if result.returncode == 0:
        print(f'Vertailuartefakti: lähdecommit {commit}, lähdepuu {tree}, koottu revisio {revision}')
    return result.returncode


if __name__ == '__main__':
    raise SystemExit(main())
