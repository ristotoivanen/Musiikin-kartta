"""Varmista H9-PR:n koontipuu ennen ehdokkaan testejä. Omistaja vertaa tulosta lupaan."""
import json
import sys
import os
import subprocess
from pathlib import Path


def git(*args):
    return subprocess.check_output(['git', '--no-replace-objects', *args], text=True).strip()


repo = 'ristotoivanen/Musiikin-kartta'
beta = ('beta', '334d3a84468e7349adda7a02407e2a59bf7a8408')
bases = {
    'qa/225-h9-a': ('codex/225-storage-reliability-a', 'd62a4e1193c9bd4d57e4c26b81098fd009ebbfed'),
    'qa/225-h9-portti': beta,
    'qa/225-h9-b': beta,
}
event = json.loads(Path(os.environ['GITHUB_EVENT_PATH']).read_bytes())
pr = event['pull_request']
base, head = pr['base'], pr['head']
if (os.environ['GITHUB_EVENT_NAME'] != 'pull_request' or event['action'] not in ('opened', 'synchronize', 'reopened')
        or not pr['draft'] or head['repo']['full_name'] != repo or base['repo']['full_name'] != repo
        or bases.get(head['ref']) != (base['ref'], base['sha'])):
    raise SystemExit('Odottamaton H9-tapahtuma')
merge = git('rev-parse', 'HEAD')
tree = git('rev-parse', 'HEAD^{tree}')
pins = [line.strip() for line in (pr['body'] or '').splitlines() if line.strip().startswith('H9 ')]
if (pins != [f"H9 {head['sha']} {tree}"] or merge != os.environ['GITHUB_SHA']
        or git('show', '-s', '--format=%P', merge) != f"{base['sha']} {head['sha']}"
        or git('merge-tree', '--write-tree', base['sha'], head['sha']) != tree
        or git('rev-parse', head['sha'] + '^{tree}') != tree
        or git('status', '--porcelain', '--ignored')):
    raise SystemExit('H9-kiinnitys tai testipuu poikkeaa')
blob = subprocess.check_output(['git', '--no-replace-objects', 'cat-file', 'blob',
                                merge + ':tools/julkaisu/luotettu_ajo.py'])
subprocess.run([sys.executable, '-I', '-S', '-B', '-', merge], input=blob, check=True,
               env={'PATH': '/usr/bin:/bin'})
print(head['ref'], base['sha'], head['sha'], merge, tree)
