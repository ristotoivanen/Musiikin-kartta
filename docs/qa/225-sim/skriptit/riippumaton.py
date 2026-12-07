#!/usr/bin/env python3
"""SIM-0: riippumattoman varmennuksen yhteenveto Playwrightin JSON-raporteista (l5-mittaus.json-liitteet).
A = nykyinen nauhuri (currentFrame-numerointi), B1 = pilottiin sidottu AudioWorklet-rengas, B2 = ScriptProcessor + pilotti."""
import base64, collections, json, sys
def walk(suite):
    for spec in suite.get('specs', []):
        for test in spec['tests']:
            for result in test['results']:
                yield spec['title'], test['projectName'], result
    for child in suite.get('suites', []):
        yield from walk(child)
def verdict(x, tol=1e-6):
    if not x: return 'puuttuu'
    if x['compared'] == 0: return 'ei katettu'
    if x['puuttuvat']: return 'osin katettu' + (' poikkeaa' if x['worst'] > tol else ' vastaa')
    return 'vastaa' if x['worst'] <= tol else 'poikkeaa'
verbose = '-v' in sys.argv
for path in [a for a in sys.argv[1:] if a != '-v']:
    report = json.load(open(path))
    classes = collections.Counter(); tests = collections.Counter(); cal = collections.Counter(); fsm = collections.Counter()
    cf_odd = rec_odd = quanta = sp_breaks = w_breaks = 0; examples = []
    for top in report['suites']:
        for title, project, result in walk(top):
            tests[result['status']] += 1
            for item in result.get('attachments', []):
                if item.get('name') != 'l5-mittaus.json' or not item.get('body'): continue
                data = json.loads(base64.b64decode(item['body']))
                ind = data.get('riippumaton')
                if ind:
                    c = ind['kalibrointi']; cal[(c['ensimmainen'], round(c['arvo'], 3), round(c['askel'], 3), round(c['c'], 3))] += 1
                    cf_odd += ind['currentFramePoikkeaa']; rec_odd += ind['nauhuriPoikkeaa']; quanta += ind['jaksot']
                    sp_breaks += ind['kaappausKatkot']; w_breaks += ind['vahtiKatkot']
                    t = ind['tilakone']; fsm['sama' if t['nauhuri'] == t['vahti'] else 'eri'] += 1
                    if ind['poikkeamat'] and len(examples) < 8: examples.append((project, title[:50], ind['poikkeamat'][:8], t))
                for session in data['sessions']:
                    for win in session['renderoity']:
                        b = win.get('riippumaton')
                        a = 'vastaa' if win['compared'] > 0 and win['worst'] <= 1e-6 else 'poikkeaa'
                        shift = b and b['numerointi']['poikkeavat']
                        cls = f"A {a} | B1 {verdict(b)} | B2 {verdict(b and b['B2'])}{' | nauhurin numerointi ' + str(b['numerointi']['siirrot']) if shift else ''}"
                        classes[cls] += 1
                        if verbose and (a != 'vastaa' or verdict(b) != 'vastaa' or shift):
                            print(f"   [{project}] {title[:60]} | {session['label']} {win['label']} {win['from']}: A {win['worst']:.3g} | B1 {b and (b['worst'], b['compared'], b['puuttuvat'])} | B2 {b and (b['B2']['worst'], b['B2']['compared'], b['B2']['puuttuvat'])} | {b and b['numerointi']}")
    print(f'## {path}\n- testit: {dict(tests)}\n- ikkunat:')
    for k, v in sorted(classes.items()): print(f'    {v:5d}  {k}')
    print(f'- kalibrointi (ensimmäinen, arvo, askel, c): {dict(cal)}; tilakone vahti=nauhuri: {dict(fsm)}')
    print(f'- jaksot {quanta}: currentFrame ≠ pilotti {cf_odd}, nauhurin numero ≠ pilotti {rec_odd}; katkot B1 {w_breaks}, B2 {sp_breaks}')
    for e in examples: print('   esim.', e)
