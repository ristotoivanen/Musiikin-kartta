#!/usr/bin/env python3
"""#225 L5.3: QA-ajojen yhteenveto Playwrightin JSON-raporteista.

    python3 yhteenveto-l53.py raportti.json [...]

Tunnistaa liitteet:
- r1-tulos.json, regressiosuoja (song-d2-r1.spec.ts): luokka, alivuodot (ennakko, raja, kello), aukot, renderöinti
- r1-tulos.json, R1-pyyhkäisy (qa225l53/r1-verkko.spec.ts, ennen/jälkeen): luokka, jatkopalan ennakko, aukko
- l53-mittaus.json (qa225l53/mittaus.spec.ts): aloitus- ja kelausviive, alivuodot, purku, allas, JS-keko
Lisäksi testien tila spec-tiedostoittain (myös d- ja d2-testit) ja hylkäysperusteet.
"""
import base64
import collections
import json
import re
import statistics
import sys

ANSI = re.compile(r'\x1b\[[0-9;]*m')


def walk(suite, file=None):
    file = suite.get('file', file)
    for spec in suite.get('specs', []):
        for test in spec['tests']:
            for result in test['results']:
                yield spec.get('file', file), spec['title'], test['projectName'], result
    for child in suite.get('suites', []):
        yield from walk(child, file)


def attachments(result, name):
    for item in result.get('attachments', []):
        if item.get('name') == name and item.get('body'):
            yield json.loads(base64.b64decode(item['body']))


def stats(values):
    values = [v for v in values if v is not None]
    if not values:
        return '–'
    return f'n {len(values)}, mediaani {statistics.median(values):.1f}, p90 {sorted(values)[int(0.9 * (len(values) - 1))]:.1f}, max {max(values):.1f}'


for path in sys.argv[1:]:
    report = json.load(open(path))
    status = collections.defaultdict(collections.Counter)
    failed = []
    regression, sweep, measure = [], [], []
    for top in report['suites']:
        for file, title, project, result in walk(top):
            key = file.split('/')[-1]
            if key == 'song-d2-saumat.spec.ts' and re.match(r'd2? ', title):
                key += ' (' + title.split(' ')[0] + ')'
            status[key][result['status']] += 1
            if result['status'] not in ('passed', 'skipped'):
                message = ANSI.sub('', (result.get('error') or {}).get('message', ''))
                reasons = [m for m in re.findall(r'^\+\s+"(.*)",?$', message, re.M)] or [message.split('\n')[0]]
                failed.append((project, title[:90], ' | '.join(reasons)[:300]))
            for item in attachments(result, 'r1-tulos.json'):
                (regression if 'alivuodot' in item else sweep).append({**item, 'testi': title, 'projekti': project})
            for item in attachments(result, 'l53-mittaus.json'):
                measure.append(item)
    print(f'## {path}')
    for key in sorted(status):
        print(f'- {key}: ' + ', '.join(f'{k} {v}' for k, v in sorted(status[key].items())))
    if failed:
        print(f'- hylätyt: {len(failed)}')
        for project, title, reason in failed:
            print(f'    [{project}] {title}: {reason}')
    if regression:
        classes = collections.Counter(item['luokka'] for item in regression)
        kinds = collections.Counter(item['kello'] for item in regression)
        print(f'- R1-regressio: {dict(classes)}; kellon laji {dict(kinds)}')
        under = [a for item in regression for a in item['alivuodot']]
        gaps = [g for item in regression if item['alivuodot'] for g in item['aukotKehyksina'] if g > 0]
        pairs = sorted((a['ennakko'], a['raja'], a.get('kello'), bool(a.get('kilpailu'))) for a in under)
        print(f'    alivuodot {len(under)} (ennakko, raja, kello, kilpailu): {pairs[:40]}')
        print(f'    aukko kehyksinä (ilmoitetut): {stats(gaps)}')
        bad = [item for item in regression if any(a['ennakko'] >= a['raja'] for a in item['alivuodot'])]
        if bad:
            print(f'    RISTIRIITA (alivuoto rajan yli): {len(bad)}')
    if sweep:
        groups = collections.defaultdict(list)
        for row in sweep:
            groups[(row['rate'], row['kohdeMs'])].append(row)
        total = collections.Counter(row['luokka'] for row in sweep)
        print(f'- R1-pyyhkäisy: {dict(total)}')
        for key in sorted(groups, key=lambda k: (k[0], -k[1])):
            items = groups[key]
            print(f'    {key[0]} {key[1]} ms: {dict(collections.Counter(i["luokka"] for i in items))}')
        gaps = [row['aukkoKehyksina'] / row['rate'] * 1000 for row in sweep if row['alivuoto'] and row['aukkoKehyksina']]
        print(f'    ilmoitetun alivuodon aukko ms: {stats(gaps)}')
    for item in measure:
        rows = item['rows']
        latency = collections.defaultdict(list)
        for row in rows:
            latency[row['before']].append(row['aloitusviiveMs'])
        print(f'- mittaus {item["versio"]} {item["kuorma"] or "normaali"} {item["rate"]}: alivuodot {sum(r["alivuoto"] for r in rows)}, '
              f'raidat samassa kehyksessä {sum(r["raidatSamassaKehyksessa"] for r in rows)}/{len(rows)}, allas {item["allasTavut"]} t / {item["paikat"]} paikkaa, '
              f'JS-keko {item["jsKeko"]}')
        for before in sorted(latency):
            print(f'    kelaus {before} s ennen rajaa: aloitusviive {stats(latency[before])} ms')
        leads = [lead for row in rows for lead in row['ennakotKehyksina']]
        print(f'    pienin ennakko {min(leads) if leads else "–"} kehystä; purku {stats([k for r in rows for k in r["purkuMs"]])} ms')
    print()
