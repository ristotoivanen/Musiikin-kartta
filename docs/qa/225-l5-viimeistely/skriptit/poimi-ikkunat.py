#!/usr/bin/env python3
"""#225 / L5-viimeistely: poimii mutaatiot.mjs:n yhteenvedon hylkäysperusteista renderöintipoikkeamien ikkunat a2-analyysi.py:n muotoon.

Käyttö: python3 -I poimi-ikkunat.py <mutantti-yhteenveto.json> <lähdetunniste> <ulos.json>
"""
import json
import re
import sys

src, label, target = sys.argv[1], sys.argv[2], sys.argv[3]
entry = json.load(open(src, encoding='utf-8'))
out = []
for test in entry['testit']:
    if test['tila'] in ('passed', 'skipped'):
        continue
    for reason in test['perusteet']:
        head = re.match(r'(\S+): (.+?) kehyksessä (\d+): renderöity ääni poikkeaa ajastetusta ([0-9.e-]+) ', reason)
        body = re.search(r'\{.*\}', reason)
        if not head or not body:
            continue
        data = json.loads(body.group(0).replace('\\"', '"'))
        ikkuna = data.get('ikkuna')
        if not ikkuna:
            continue
        out.append({'lahde': label, 'testi': test['testi'], 'ikkuna': f"{head.group(1)} {head.group(2)}", 'raita': data.get('track'),
                    'pahin': float(head.group(4)), 'pahinKehys': int(head.group(3)), 'near': data.get('near'),
                    'jattama': data.get('jattama'), 'others': data.get('others'), 'from': ikkuna['from'],
                    'malliAlkaen': ikkuna['malliAlkaen'], 'actual': ikkuna['actual'], 'malli': ikkuna['malli']})
open(target, 'w', encoding='utf-8').write(json.dumps(out, ensure_ascii=False) + '\n')
print(f'{len(out)} ikkunaa -> {target}')
for w in out:
    print(f"  {w['testi'][:50]} | {w['ikkuna']} | {w['raita']} | from {w['from']} n={len(w['actual'])} malliAlkaen {w['malliAlkaen']} n={len(w['malli'])} near {w['near']} others {w['others']}")
