#!/usr/bin/env python3
"""#225 / L5.5 (kopio L5.4-finalista): purkaa lokiin.sh:n paketit GitHub Actionsin työlokista.

Käyttö: python3 -I lokista.py <loki.txt> <tunniste|*> <kohdehakemisto>
Lokirivien alussa oleva aikaleima poistetaan. Paketti puretaan hakemistoon <kohde>/<tunniste>/.
Tiedostopolut tarkistetaan: absoluuttisia polkuja tai '..'-osia ei pureta.
"""
import base64
import io
import os
import re
import sys
import tarfile

STAMP = re.compile(r'^\ufeff?\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d+Z ')


def packages(lines):
    current, chunks = None, []
    for raw in lines:
        line = STAMP.sub('', raw.rstrip('\n'))
        if line.startswith('=====ALKU-PAKETTI ') and line.endswith('====='):
            current, chunks = line[len('=====ALKU-PAKETTI '):-5], []
        elif line.startswith('=====LOPPU-PAKETTI ') and current is not None:
            yield current, base64.b64decode(''.join(chunks))
            current = None
        elif current is not None:
            chunks.append(line.strip())


def main(log, wanted, target):
    found = 0
    for tag, data in packages(open(log, encoding='utf-8', errors='replace')):
        if wanted not in ('*', tag):
            continue
        out = os.path.join(target, tag)
        os.makedirs(out, exist_ok=True)
        with tarfile.open(fileobj=io.BytesIO(data), mode='r:gz') as tar:
            members = [m for m in tar.getmembers() if not m.name.startswith('/') and '..' not in m.name.split('/')
                       and (m.isfile() or m.isdir())]
            tar.extractall(out, members=members)
        print(f'{tag}: {len(members)} kohdetta -> {out}')
        found += 1
    if not found:
        print('ei paketteja', file=sys.stderr)
        sys.exit(1)


if __name__ == '__main__':
    main(*sys.argv[1:4])
