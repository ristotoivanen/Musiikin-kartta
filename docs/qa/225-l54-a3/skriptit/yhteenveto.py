#!/usr/bin/env python3
"""#225 / L5.4 (A3): Playwrightin JSON-raporttien yhteenveto r1-sovellusvaihto-ajoista.

Käyttö: python3 -I yhteenveto.py <tunniste>=<glob> [<tunniste>=<glob> ...] [--json tulos.json]
       (lisäksi --poimi <hakemisto>: hylättyjen testien tiiviit tietueet hakemistoon;
        --testit <tiedosto>: jokaisen testin nimi, tila ja kesto haaroittain)
       python3 -I yhteenveto.py --alkuperaiset <SIM-225-tapaus.json> <L5.3-ikkuna.json> [tulos.json]

Jokaisesta testistä luetaan l5-mittaus.json-liite (valjaan analyysi). Hylkäykset luokitellaan:
- A3: ikkuna 'ennen aukkoa' poikkeaa, ja renderöity ääni on malli myöhästettynä täsmälleen N × 128 kehystä ja
  leikattuna ajastettuun pysäytykseen (jäännös ≤ 1e-6) kaikilla soivilla raidoilla (energia > 1e-3), sama N.
  Uudessa valjaassa jättämä tulee liitteen worstInfo.jattama-kentästä. Vanhassa valjaassa (ennen 3ce03c4) se
  lasketaan pahimman raidan worstInfo.ikkuna-kentästä samalla haulla (vain yksi raita).
- esiehto: L5.4-esiehto tai muu esiehto-viesti.
- muu: kaikki muut hylkäykset (viestin alku kirjataan).
Kirjataan testimäärät, A3-esiintymät, jättämä (kehyksinä ja ms), sijainti (kehys ja etäisyys palan loppuun),
amplitudi sekä menetelmien A, B1 ja B2 tulokset.
"""
import base64
import glob
import json
import re
import sys

RESIDUAL = 1e-6
ENERGY = 1e-3


def results(path):
    report = json.load(open(path))

    def walk(suite):
        for spec in suite.get('specs', []):
            for test in spec['tests']:
                yield spec['title'], test
        for child in suite.get('suites', []):
            yield from walk(child)

    for suite in report['suites']:
        for title, test in walk(suite):
            for result in test['results']:
                attachment = None
                for a in result.get('attachments', []):
                    if a['name'] == 'l5-mittaus.json' and a.get('body'):
                        attachment = json.loads(base64.b64decode(a['body']))
                    if a['name'] == 'r1-tulos.json' and a.get('body'):
                        r1 = json.loads(base64.b64decode(a['body']))
                        (attachment or {}).setdefault('_r1', r1) if attachment is not None else None
                        result['_r1'] = r1
                message = re.sub(r'\x1b\[[0-9;]*m', '', (result.get('error') or {}).get('message', '') or '')
                yield title, result['status'], result['duration'], attachment, message, result.get('_r1')


def slip_from_window(info):
    """Vanha valjas: paras kokonaislukujättämä s pahimman raidan ikkunasta (malli alkaa 4096 kehystä aiemmin)."""
    window = info.get('ikkuna')
    if not window:
        return None
    actual, model, start, frm = window['actual'], window['malli'], window['malliAlkaen'], window['from']
    near = [p for p in info.get('near', []) if frm < p['E'] <= frm + len(actual)]
    cut = near[0]['E'] if near else None
    best, best_error = None, float('inf')
    for s in range(-256, 4097):
        error, n = 0.0, 0
        for i, value in enumerate(actual):
            f = frm + i
            j = (f - s if cut is None or f < cut else f) - start
            if 0 <= j < len(model) and model[j] is not None:
                error = max(error, abs(value - model[j]))
                n += 1
        if n >= len(actual) / 2 and error < best_error:
            best, best_error = s, error
    energy = max(abs(v) for v in actual)
    return {'leikkaus': cut, info['track']: {'siirros': best, 'jaksoina': best / 128 if best is not None else None,
                                             'jaannos': best_error, 'energia': energy}}


def classify(attachment, message, rate=44100):
    if attachment is None:
        kind = 'esiehto' if re.search(r'esiehto', message) else 'muu'
        return {'luokka': kind, 'viesti': message.split('\n')[0][:300]}
    failures = attachment.get('failures', [])
    if not failures:
        return None
    out = []
    for session in attachment.get('sessions', []):
        for window in session.get('renderoity', []):
            info = window.get('worstInfo') or {}
            if window.get('worst') is None or not info:
                continue
            slips = info.get('jattama') or slip_from_window(info)
            if not slips:
                continue
            tracks = {k: v for k, v in slips.items() if k != 'leikkaus' and isinstance(v, dict)}
            sounding = {k: v for k, v in tracks.items() if v.get('energia', 0) > ENERGY}
            values = {v['siirros'] for v in sounding.values()}
            exact = all(v['jaannos'] <= RESIDUAL for v in sounding.values())
            a3 = (window['label'] == 'ennen aukkoa' and len(values) == 1 and exact
                  and next(iter(values)) > 0 and next(iter(values)) % 128 == 0)
            indep = window.get('riippumaton') or {}
            cut = slips.get('leikkaus')
            out.append({
                'luokka': 'A3' if a3 else 'muu-ikkuna', 'ikkuna': window['label'], 'kehys': window['worstAt'],
                'leikkaus': cut, 'ennenLoppua': (cut - window['worstAt']) if cut is not None else None,
                'raita': info.get('track'), 'amplitudi': window['worst'],
                'jattama': {k: v['siirros'] for k, v in sounding.items()},
                'jattamaMs': {k: round(v['siirros'] / rate * 1000, 2) for k, v in sounding.items()},
                'jaannos': {k: v['jaannos'] for k, v in sounding.items()},
                'hiljaiset': sorted(set(tracks) - set(sounding)),
                'B1': indep.get('worst'), 'B1ok': indep.get('ok'),
                'B2': (indep.get('B2') or {}).get('worst'), 'B2ok': (indep.get('B2') or {}).get('ok'),
                'numerointi': indep.get('numerointi'),
                'sisaltoAnalyysissa': info.get('sisaltoAnalyysissa'),
            })
    if not out:
        return {'luokka': 'esiehto' if any('esiehto' in f for f in failures) else 'muu', 'viesti': failures[0][:300]}
    return out


def originals(sim_path, l53_path):
    """Alkuperäiset A3-tapaukset tallennetuista ikkunoista: SIM-225 (CI) ja L5.3."""
    out = {}
    sim = json.load(open(sim_path))
    for session in sim.get('sessions', []):
        for window in session.get('renderoity', []):
            info = window.get('worstInfo') or {}
            if info.get('ikkuna'):
                out['SIM-225'] = {'ikkuna': window['label'], 'kehys': window['worstAt'], 'amplitudi': window['worst'],
                                  'raita': info.get('track'), **slip_from_window(info)}
    l53 = json.load(open(l53_path))
    # L5.3:n tiedostossa on pelkkä ikkuna 'ennen aukkoa'. d2-saumat.ts: from = E − 1024, to = E + 256,
    # joten palan loppu (ajastettu stop()) on from + 1024.
    info = {'ikkuna': l53, 'track': 'tallennettu', 'near': []}
    out['L5.3 ilman leikkausta'] = slip_from_window(info)
    info['near'] = [{'E': l53['from'] + 1024}]
    out['L5.3'] = slip_from_window(info)
    return out


def compact(value):
    """Pitkät näytetaulukot 9 merkitsevällä numerolla (Float32-arvot säilyvät tarkasti), muut arvot ennallaan."""
    if isinstance(value, list) and len(value) > 64 and all(isinstance(v, (int, float)) or v is None for v in value):
        return [float('%.9g' % v) if isinstance(v, float) else v for v in value]
    if isinstance(value, list):
        return [compact(v) for v in value]
    if isinstance(value, dict):
        return {k: compact(v) for k, v in value.items()}
    return value


def case_record(title, status, attachment, r1, verdict):
    """Hylätyn testin tiivis tietue: liitteet ilman toistettuja ikkunatulosteita (virheviestit lyhennetään)."""
    l5 = dict(attachment or {})
    l5['failures'] = [f[:400] for f in l5.get('failures', [])]
    r1c = dict(r1 or {})
    if isinstance(r1c.get('hylkaysperusteet'), list):
        r1c['hylkaysperusteet'] = [h[:400] for h in r1c['hylkaysperusteet']]
    return compact({'testi': title, 'tila': status, 'luokitus': verdict, 'l5-mittaus': l5, 'r1-tulos': r1c})


def main(argv):
    if argv[:1] == ['--alkuperaiset']:
        text = json.dumps(originals(argv[1], argv[2]), indent=1, ensure_ascii=False)
        if len(argv) > 3:
            open(argv[3], 'w').write(text + '\n')
        print(text)
        return
    target = None
    cases_dir = None
    tests_target = None
    if '--testit' in argv:
        tests_target = argv[argv.index('--testit') + 1]
        argv = argv[:argv.index('--testit')] + argv[argv.index('--testit') + 2:]
    if '--poimi' in argv:
        cases_dir = argv[argv.index('--poimi') + 1]
        argv = argv[:argv.index('--poimi')] + argv[argv.index('--poimi') + 2:]
    if '--json' in argv:
        target = argv[argv.index('--json') + 1]
        argv = argv[:argv.index('--json')] + argv[argv.index('--json') + 2:]
    summary = {}
    per_test = {}
    for arg in argv:
        tag, pattern = arg.split('=', 1)
        files = sorted(glob.glob(pattern))
        entry = {'tiedostot': len(files), 'testit': 0, 'lapi': 0, 'hylatty': 0, 'muut_tilat': {}, 'A3': 0,
                 'jattamat': {}, 'esilatausMs': [], 'lahteitaEnnenEsilatausta': 0,
                 'aloitusviiveMs': [], 'ensimmainenAloitusF': [], 'allasTavut': [], 'purkuMs': [],
                 'ennenAukkoaVerrattu': [],
                 'r1': {'kello': {}, 'purske': {}, 'luokka': {}, 'alivuodot': {}, 'ensimmainenEnnakko': [], 'aukot': []},
                 'kestoS': [], 'tapaukset': [], 'muut': []}
        for path in files:
            for title, status, duration, attachment, message, r1 in results(path):
                per_test.setdefault(tag, []).append({'tiedosto': path.split('/')[-1], 'testi': title, 'tila': status,
                                                     'kestoS': round(duration / 1000, 2)})
                entry['testit'] += 1
                entry['kestoS'].append(duration / 1000)
                if r1:
                    for key, value in (('kello', r1.get('kello')), ('purske', r1.get('purske')), ('luokka', r1.get('luokka')),
                                       ('alivuodot', len(r1.get('alivuodot') or []))):
                        entry['r1'][key][str(value)] = entry['r1'][key].get(str(value), 0) + 1
                    if r1.get('ennakot'):
                        entry['r1']['ensimmainenEnnakko'].append(r1['ennakot'][0])
                    entry['r1']['aukot'].extend(r1.get('aukotKehyksina') or [])
                if attachment:
                    entry['aloitusviiveMs'].extend(x['aloitusviiveMs'] for x in attachment.get('sessions', [])
                                                   if isinstance(x.get('aloitusviiveMs'), (int, float)))
                    # Kontekstin luonnista ensimmäisen palan aloitukseen (kehyksinä): aloitusviiveen sijaismittari R1-testeissä.
                    entry['ensimmainenAloitusF'].extend(x['palat'][0]['F'] for x in attachment.get('sessions', [])
                                                        if x.get('palat') and isinstance(x['palat'][0].get('F'), (int, float)))
                    # Havaitsimen kattavuus: A3:n ikkuna 'ennen aukkoa' tarkistettiin (verrattuja näytteitä kaikilta raidoilta).
                    entry['ennenAukkoaVerrattu'].extend(w.get('compared') or 0 for x in attachment.get('sessions', [])
                                                        for w in x.get('renderoity', []) if w.get('label') == 'ennen aukkoa')
                    if isinstance(attachment.get('allasTavut'), (int, float)):
                        entry['allasTavut'].append(attachment['allasTavut'])
                    entry['purkuMs'].extend(m for m in attachment.get('purkuMs') or [] if isinstance(m, (int, float)))
                if attachment and attachment.get('l54') and attachment['l54'].get('esilataus'):
                    pre = attachment['l54']['esilataus']
                    entry['esilatausMs'].append(pre.get('valmisMs'))
                    if pre.get('lahteitaEnnen'):
                        entry['lahteitaEnnenEsilatausta'] += 1
                if status == 'passed':
                    entry['lapi'] += 1
                    continue
                if status not in ('failed', 'timedOut'):
                    entry['muut_tilat'][status] = entry['muut_tilat'].get(status, 0) + 1
                    continue
                entry['hylatty'] += 1
                verdict = classify(attachment, message)
                cases = verdict if isinstance(verdict, list) else [verdict]
                if cases_dir:
                    name = f"{cases_dir}/{tag}-{path.split('/')[-1][:-5]}-{entry['hylatty']}.json"
                    open(name, 'w').write(json.dumps(case_record(title, status, attachment, r1, verdict), ensure_ascii=False) + '\n')
                if any(c and c['luokka'] == 'A3' for c in cases):
                    entry['A3'] += 1
                    case = next(c for c in cases if c['luokka'] == 'A3')
                    n = next(iter(case['jattama'].values()))
                    entry['jattamat'][str(n)] = entry['jattamat'].get(str(n), 0) + 1
                    entry['tapaukset'].append({'tiedosto': path.split('/')[-1], **case})
                else:
                    entry['muut'].append({'tiedosto': path.split('/')[-1], 'tila': status, 'tapaukset': cases})
        ms = [m for m in entry['esilatausMs'] if isinstance(m, (int, float))]
        entry['esilatausMs'] = {'n': len(ms), 'min': min(ms), 'max': max(ms)} if ms else None
        def stats(values):
            values = sorted(values)
            return ({'n': len(values), 'min': values[0], 'mediaani': values[len(values) // 2], 'max': values[-1]}
                    if values else None)
        for key in ('ensimmainenEnnakko', 'aukot'):
            entry['r1'][key] = stats(entry['r1'][key])
        for key in ('aloitusviiveMs', 'ensimmainenAloitusF', 'allasTavut', 'purkuMs', 'ennenAukkoaVerrattu'):
            entry[key] = stats(entry[key])
        durations = sorted(entry['kestoS'])
        entry['kestoS'] = {'mediaani': round(durations[len(durations) // 2], 2), 'max': round(durations[-1], 2)} if durations else None
        summary[tag] = entry
    text = json.dumps(summary, indent=1, ensure_ascii=False)
    if tests_target:
        open(tests_target, 'w').write(json.dumps(per_test, indent=1, ensure_ascii=False) + '\n')
    if target:
        open(target, 'w').write(text + '\n')
    for tag, entry in summary.items():
        print(f"{tag}: testit {entry['testit']}, läpi {entry['lapi']}, hylätty {entry['hylatty']}, A3 {entry['A3']} "
              f"{entry['jattamat']}, muut {len(entry['muut'])}, esilataus {entry['esilatausMs']}, "
              f"lähteitä ennen esilatausta {entry['lahteitaEnnenEsilatausta']}\n  r1 {json.dumps(entry['r1'], ensure_ascii=False)} kesto {entry['kestoS']}"
              f"\n  aloitusviiveMs {entry['aloitusviiveMs']} ensimmainenAloitusF {entry['ensimmainenAloitusF']} "
              f"allasTavut {entry['allasTavut']} purkuMs {entry['purkuMs']} ennenAukkoaVerrattu {entry['ennenAukkoaVerrattu']}")


if __name__ == '__main__':
    main(sys.argv[1:])
