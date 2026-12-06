#!/usr/bin/env python3
"""#225 R1: tutkimusajojen yhteenveto (r1-tulos.json, purkuajat.json, tauotus.json Playwrightin JSON-raporteista).

    python3 yhteenveto-r1.py raportti.json [...]
"""
import base64
import collections
import json
import re
import statistics
import sys

ANSI = re.compile(r'\x1b\[[0-9;]*m')


def walk(suite):
    for spec in suite.get('specs', []):
        for test in spec['tests']:
            for result in test['results']:
                yield spec['title'], test['projectName'], result
    for child in suite.get('suites', []):
        yield from walk(child)


def attachments(result, name):
    for item in result.get('attachments', []):
        if item.get('name') == name and item.get('body'):
            yield json.loads(base64.b64decode(item['body']))


for path in sys.argv[1:]:
    report = json.load(open(path))
    rows, decode, pause, failed = [], collections.defaultdict(list), collections.defaultdict(lambda: [0, 0]), []
    for top in report['suites']:
        for title, project, result in walk(top):
            if result['status'] not in ('passed', 'skipped'):
                failed.append((project, title[:70], ANSI.sub('', (result.get('error') or {}).get('message', '')).split('\n')[0][:200]))
            for item in attachments(result, 'r1-tulos.json'):
                rows.append(item)
            for item in attachments(result, 'purkuajat.json'):
                for level, values in item['purkuMs'].items():
                    decode[(project, item['rate'], level)] += values
            for item in attachments(result, 'tauotus.json'):
                for method, value in item['menetelmat'].items():
                    pause[(project, item['rate'], method)][0] += value['osumat']
                    pause[(project, item['rate'], method)][1] += value['n']
    print(f'## {path}')
    if failed:
        print(f'- hylätyt testit (esiehto tai ympäristö): {len(failed)}')
        for project, title, message in failed:
            print(f'    [{project}] {title}: {message}')
    if rows:
        print('- R1 (taajuus, kohde ms): luokat | jatkopalan ennakko kehyksinä (min–max) | alivuoto')
        groups = collections.defaultdict(list)
        for row in rows:
            groups[(row['rate'], row['kohdeMs'])].append(row)
        for key in sorted(groups, key=lambda k: (k[0], -k[1])):
            items = groups[key]
            classes = collections.Counter(item['luokka'] for item in items)
            leads = [item['ennakkoKehyksina'] for item in items if item['ennakkoKehyksina'] is not None]
            print(f'  - {key[0]} {key[1]} ms: {dict(classes)} | {min(leads):.0f}–{max(leads):.0f} | {sum(1 for i in items if i["alivuoto"])}/{len(items)}' if leads else f'  - {key}: {dict(classes)}')
        silent = [row for row in rows if row['luokka'] == 'HILJAINEN VIRHE']
        print(f'- HILJAISET VIRHEET: {len(silent)}/{len(rows)}')
        for row in silent:
            print(f'    {row["rate"]} kohde {row["kohdeMs"]} ms ennakko {row["ennakkoKehyksina"]:.0f} render {row["renderPahin"]:.3g} jäännös {row["jaannokset"]}')
        # Huom: alivuototapauksissa ennakko on uudelleenajastuksen (tuore aloitus) ennakko.
        bins = collections.defaultdict(collections.Counter)
        for row in rows:
            lead = row['ennakkoKehyksina']
            if lead is None:
                continue
            b = '<256' if lead < 256 else '256–1023' if lead < 1024 else '1024–2687' if lead < 2688 else '≥2688'
            bins[b][row['luokka']] += 1
        print('- ennakkoluokittain: ' + '; '.join(f'{b}: {dict(c)}' for b, c in sorted(bins.items())))
    for key in sorted(decode):
        values = decode[key]
        print(f'- purku {key[0]} {key[1]} {key[2]}: n {len(values)}, mediaani {statistics.median(values)}, max {max(values)} ms')
    for key in sorted(pause):
        print(f'- tauotus {key[0]} {key[1]} {key[2]}: {pause[key][0]}/{pause[key][1]} osumaa')
    print()
