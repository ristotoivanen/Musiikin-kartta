#!/usr/bin/env python3
"""#225 / L5.2: Playwrightin JSON-raporttien yhteenveto (saumatestit ja ennen/jälkeen-mittaus).

    python3 yhteenveto.py raportti.json [raportti2.json ...]

Tulostaa jokaisesta raportista tulokset, kestot, hylkäysperusteet ja liitteiden (l5-mittaus.json,
l52-mittaus.json) mittaukset: aloitusviive, purkuajat, esivalmistelu, pienin ajastusennakko, saumojen aukot,
renderöinnin suurin poikkeama, altaan koko ja raitojen yhteinen ajastus.
"""
import base64
import json
import re
import statistics
import sys
from collections import defaultdict

ANSI = re.compile(r'\x1b\[[0-9;]*m')


def walk(suite, titles=()):
    for spec in suite.get('specs', []):
        for test in spec['tests']:
            yield titles + (spec['title'],), test
    for child in suite.get('suites', []):
        yield from walk(child, titles + (child.get('title', ''),))


def pct(values, q):
    if not values:
        return None
    values = sorted(values)
    return values[min(len(values) - 1, int(round(q * (len(values) - 1))))]


def fmt(value, digits=0):
    return '–' if value is None else f'{value:.{digits}f}'


def attachments(result, name):
    for item in result.get('attachments', []):
        if item.get('name') == name and item.get('body'):
            yield json.loads(base64.b64decode(item['body']))


def summarize(path):
    report = json.load(open(path))
    counts = defaultdict(int)
    durations = []
    failures = []
    decode, prepare, leads, latency, gaps, worst_render, pools = [], [], [], defaultdict(list), [], [], []
    measure = defaultdict(lambda: defaultdict(list))
    measure_meta = []
    for top in report['suites']:
        for titles, test in walk(top, (top.get('title', ''),)):
            for result in test['results']:
                status = result['status']
                counts[status] += 1
                durations.append(result['duration'] / 1000)
                if status not in ('passed', 'skipped'):
                    message = ANSI.sub('', (result.get('error') or {}).get('message', ''))
                    reasons = re.findall(r'^\+\s+"(.*)",?$', message, re.M) or [message.split('\n')[0][:300]]
                    failures.append((test['projectName'], titles[-1][:90], reasons[:3]))
                for data in attachments(result, 'l5-mittaus.json'):
                    decode += [v for v in data.get('purkuMs', []) if isinstance(v, (int, float))]
                    prepare += [v for v in data.get('esivalmisteluMs', []) if isinstance(v, (int, float))]
                    pools.append(data.get('allasTavut') or 0)
                    for session in data.get('sessions', []):
                        if session.get('aloitusviiveMs') is not None:
                            latency[session['label']].append(session['aloitusviiveMs'])
                        for piece in session.get('palat', []):
                            if not piece.get('peruttu') and piece.get('ennakkoKehyksina') is not None:
                                leads.append(piece['ennakkoKehyksina'])
                        gaps += [s['aukkoKehyksina'] for s in session.get('saumat', [])]
                        worst_render += [r['worst'] for r in session.get('renderoity', []) if r.get('worst') is not None]
                for data in attachments(result, 'l52-mittaus.json'):
                    measure_meta.append({k: data.get(k) for k in ('versio', 'rate', 'allasTavut', 'paikat', 'jsKeko')})
                    for row in data['rows']:
                        key = (data.get('versio'), data['rate'], row['before'])
                        group = measure[key]
                        if row['aloitusviiveMs'] is not None:
                            group['viive'].append(row['aloitusviiveMs'])
                        group['esivalmistelu'].append(1 if row['esivalmistelu'] else 0)
                        group['alivuoto'].append(row['alivuoto'])
                        group['ennakko'] += row['ennakotKehyksina']
                        group['purku'] += [v for v in row['purkuMs'] if isinstance(v, (int, float))]
                        group['raidat'].append(1 if row['raidatSamassaKehyksessa'] else 0)
    total = sum(counts.values())
    print(f'## {path}')
    print(f'- testit {total}: ' + ', '.join(f'{k} {v}' for k, v in sorted(counts.items())))
    if durations:
        print(f'- kesto/testi: min {min(durations):.1f} s, mediaani {statistics.median(durations):.1f} s, max {max(durations):.1f} s, summa {sum(durations) / 60:.1f} min')
    if decode:
        print(f'- palan purku (3 raitaa) ms: n {len(decode)}, p50 {fmt(pct(decode, .5))}, p95 {fmt(pct(decode, .95))}, max {fmt(max(decode))}')
    if prepare:
        print(f'- esivalmistelu ms: n {len(prepare)}, p50 {fmt(pct(prepare, .5))}, p95 {fmt(pct(prepare, .95))}, max {fmt(max(prepare))}')
    if leads:
        print(f'- pienin ajastusennakko: {min(leads):.0f} kehystä (palat {len(leads)})')
    if gaps:
        print(f'- saumat {len(gaps)}: aukko 0 kehystä {sum(1 for g in gaps if g == 0)}, aukko > 0 {sum(1 for g in gaps if g > 0)}, päällekkäisyys {sum(1 for g in gaps if g < 0)}')
    if worst_render:
        print(f'- renderöity vs. malli, suurin poikkeama: {max(worst_render):.3g} (ikkunat {len(worst_render)})')
    if pools:
        print(f'- allas enintään {max(pools)} tavua')
    for label in sorted(latency):
        values = latency[label]
        print(f'  - aloitusviive {label}: n {len(values)}, p50 {fmt(pct(values, .5))} ms, max {fmt(max(values))} ms')
    if measure:
        print('- mittaus (versio, taajuus, ennen rajaa s): viive p50/p95/max ms | esivalmistelu | alivuodot | pienin ennakko | raidat samassa kehyksessä')
        for key in sorted(measure, key=lambda k: (str(k[0]), k[1], -k[2])):
            g = measure[key]
            print(f'  - {key[0]} {key[1]} {key[2]}: {fmt(pct(g["viive"], .5))}/{fmt(pct(g["viive"], .95))}/{fmt(max(g["viive"]) if g["viive"] else None)}'
                  f' | {sum(g["esivalmistelu"])}/{len(g["esivalmistelu"])} | {sum(g["alivuoto"])} | {min(g["ennakko"]) if g["ennakko"] else "–"}'
                  f' | {sum(g["raidat"])}/{len(g["raidat"])}')
        for meta in measure_meta:
            print(f'  - muisti {meta}')
    for project, title, reasons in failures:
        print(f'  - HYLÄTTY [{project}] {title}')
        for reason in reasons:
            print(f'      {reason[:400]}')
    print()


if __name__ == '__main__':
    for name in sys.argv[1:]:
        summarize(name)
