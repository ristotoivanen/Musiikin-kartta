#!/usr/bin/env python3
"""#225 / L5.4-final: Playwrightin JSON-raporttien tiivistelmä (selainmatriisi, negatiiviset kontrollit, A2, A4).

Käyttö: python3 -I matriisi-yhteenveto.py [--liitteet] [--json tulos.json] <raportti.json | hakemisto> ...

Hakemistosta luetaan rekursiivisesti kaikki Playwrightin JSON-raportit (tiedostot, joissa on 'suites' ja 'stats').
Tulostaa raporteittain:
- testimäärät projekti × tiedosto × taajuus (44,1 / 48 kHz testin nimestä) ja tiloittain;
- hylättyjen testien nimet, projektit ja virheiden alut (ANSI-koodit poistettu), L5.4-esiehdon hylkäykset ja
  c-testin kellovahtiesiehdot (#225 A4, 'esiehto: kellovahti');
- ohitetut testit syineen ja kestojen mediaanin.
--liitteet lisää hylättyjen testien JSON-liitteet (esim. l5-mittaus.json, a4-diagnostiikka.json) purettuina.
Hyväksyntärajoja tai luokittelua ei muuteta: skripti vain lukee raportit.
"""
import base64
import json
import os
import re
import statistics
import sys

ANSI = re.compile(r'\x1b\[[0-9;]*[A-Za-z]')


def walk(suite, path=()):
    for spec in suite.get('specs', []):
        for test in spec['tests']:
            yield path + (spec['title'],), spec.get('file') or suite.get('file') or '', test
    for child in suite.get('suites', []):
        yield from walk(child, path + (child.get('title', ''),))


def rate_of(title):
    if '44,1' in title:
        return '44,1'
    if '48 kHz' in title:
        return '48'
    return '-'


def attachments(result):
    out = {}
    for att in result.get('attachments', []):
        if att.get('contentType') != 'application/json' or 'body' not in att:
            continue
        try:
            out[att['name']] = json.loads(base64.b64decode(att['body']).decode('utf-8'))
        except (ValueError, UnicodeDecodeError):
            out[att['name']] = '<ei jäsennettävissä>'
    return out


def summarize(path, with_attachments):
    report = json.load(open(path))
    groups, failed, skipped, durations = {}, [], [], []
    precondition = 0
    clock_watch = 0
    for suite in report.get('suites', []):
        for titles, file, test in walk(suite):
            title = titles[-1]
            key = f"{test.get('projectName')} | {os.path.basename(file)} | {rate_of(title)}"
            group = groups.setdefault(key, {})
            group[test['status']] = group.get(test['status'], 0) + 1
            for result in test.get('results', []):
                durations.append(result.get('duration', 0) / 1000)
            if test['status'] in ('unexpected', 'flaky'):
                messages = []
                for result in test.get('results', []):
                    error = result.get('error') or {}
                    message = ANSI.sub('', error.get('message') or '')
                    if message:
                        messages.append(message[:3000])
                text = ' || '.join(messages)
                if 'L5.4-esiehto' in text:
                    precondition += 1
                if 'esiehto: kellovahti' in text:
                    clock_watch += 1
                entry = {'tila': test['status'], 'projekti': test.get('projectName'), 'tiedosto': os.path.basename(file),
                         'testi': title, 'virhe': text}
                if with_attachments:
                    entry['liitteet'] = [attachments(result) for result in test.get('results', [])]
                failed.append(entry)
            elif test['status'] == 'skipped':
                reasons = [a.get('description') for a in test.get('annotations', []) if a.get('type') == 'skip']
                skipped.append({'projekti': test.get('projectName'), 'testi': title, 'syy': reasons})
    stats = report.get('stats', {})
    return {
        'raportti': path,
        'stats': {k: stats.get(k) for k in ('expected', 'unexpected', 'skipped', 'flaky', 'duration')},
        'ryhmat': dict(sorted(groups.items())),
        'hylatyt': failed,
        'esiehtoHylkaykset': precondition,
        'kellovahtiEsiehto': clock_watch,
        'ohitetut': skipped,
        'kestoMediaaniS': round(statistics.median(durations), 1) if durations else None,
        'virheet': [ANSI.sub('', e.get('message', ''))[:1000] for e in report.get('errors', [])],
    }


def reports(args):
    for arg in args:
        if os.path.isdir(arg):
            for root, _, files in os.walk(arg):
                for name in sorted(files):
                    if name.endswith('.json'):
                        yield os.path.join(root, name)
        else:
            yield arg


def main(argv):
    with_attachments = '--liitteet' in argv
    argv = [a for a in argv if a != '--liitteet']
    target = None
    if '--json' in argv:
        target = argv[argv.index('--json') + 1]
        argv = argv[:argv.index('--json')] + argv[argv.index('--json') + 2:]
    out = []
    for path in reports(argv):
        try:
            head = json.load(open(path))
        except (ValueError, UnicodeDecodeError):
            continue
        if not isinstance(head, dict) or 'suites' not in head or 'stats' not in head:
            continue
        out.append(summarize(path, with_attachments))
    text = json.dumps(out, ensure_ascii=False, indent=1)
    if target:
        open(target, 'w').write(text + '\n')
    brief = [{k: v for k, v in entry.items() if k != 'hylatyt'} | {
        'hylatyt': [{k: (v[:600] if isinstance(v, str) else v) for k, v in f.items() if k != 'liitteet'} for f in entry['hylatyt']]}
        for entry in out]
    print(json.dumps(brief, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main(sys.argv[1:])
