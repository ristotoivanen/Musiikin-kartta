#!/usr/bin/env python3
"""#225 / L5-viimeistely: CI-ajon (47987931527) purettujen pakettien koonti (matriisi, negatiiviset, A4).

Käyttö: python3 -I koosta.py <purettu-hakemisto> <kohdehakemisto>
Lukee lokista.py:n purkamat paketit (viimeistely-matriisi-*, viimeistely-negatiivinen-*, viimeistely-a4-*) ja kirjoittaa
kohdehakemistoon matriisi.json, negatiiviset.json ja a4.json sekä tulostaa tiiviin yhteenvedon. Ei muuta luokittelua:
havaitseminen = hylätty testi, jonka peruste ei ole pelkkä esiehto (sama käytäntö kuin L5.3:ssa ja L5.4-finalissa; mutantin
tarkoitettu tunnusmerkki voi olla myös kellon laji, alivuoto tai muu ehto, ks. mutaatiot.mjs:n odotus). Lisäksi erikseen
hylätyt, joilla on luokka 'aani' tai 'ajoitus'.
"""
import collections
import glob
import json
import os
import sys

DETECT = {'aani', 'ajoitus'}


def load(path):
    with open(path, encoding='utf-8') as handle:
        return json.load(handle)


def short(title):
    return title.split(' ', 1)[0].rstrip(':')


def matrix(root):
    out = {}
    for path in sorted(glob.glob(os.path.join(root, 'viimeistely-matriisi-*', 'yhteenveto.json'))):
        tag = os.path.basename(os.path.dirname(path))[len('viimeistely-matriisi-'):]
        for entry in load(path):
            out[tag] = {
                'stats': entry['stats'],
                'ryhmat': entry['ryhmat'],
                'hylatyt': [{'projekti': f['projekti'], 'tiedosto': f['tiedosto'], 'testi': f['testi'], 'virhe': f['virhe'][:1500],
                             'liitteet': f.get('liitteet')} for f in entry['hylatyt']],
                'esiehtoHylkaykset': entry['esiehtoHylkaykset'],
                'kellovahtiEsiehto': entry.get('kellovahtiEsiehto'),
                'ohitetut': entry['ohitetut'],
                'kestoMediaaniS': entry['kestoMediaaniS'],
                'virheet': entry['virheet'],
            }
    return out


def negatives(root):
    out = []
    for pkg in sorted(glob.glob(os.path.join(root, 'viimeistely-negatiivinen-*'))):
        tag = os.path.basename(pkg)[len('viimeistely-'):]
        for path in sorted(glob.glob(os.path.join(pkg, 'mutaatiot', '*-yhteenveto.json'))):
            if os.path.basename(path).startswith('yhteenveto-'):
                continue
            entry = load(path)
            tests = entry.get('testit', [])
            states = collections.Counter(t['tila'] for t in tests)
            failed = [t for t in tests if t['tila'] not in ('passed', 'skipped')]
            classes = collections.Counter(c for t in failed for c in t['luokat'])
            precondition_only = [t for t in failed if set(t['luokat']) and set(t['luokat']) <= {'esiehto'}]
            detected = [t for t in failed if t not in precondition_only]
            sound_or_timing = [t for t in failed if DETECT & set(t['luokat'])]
            out.append({
                'tyo': tag, 'mutantti': entry['id'], 'testeja': len(tests), 'tilat': dict(states), 'luokat': dict(classes),
                'havaitut': len(detected), 'aaniTaiAjoitus': len(sound_or_timing), 'vainEsiehto': len(precondition_only),
                'hylatytTesteittain': dict(collections.Counter(short(t['testi']) for t in failed)),
                'havaitutTesteittain': dict(collections.Counter(short(t['testi']) for t in detected)),
                'kellovahtiEsiehto': sum(1 for t in failed if any('esiehto: kellovahti' in p for p in t['perusteet'])),
                'l54Esiehto': sum(1 for t in failed if any('L5.4-esiehto' in p for p in t['perusteet'])),
                'ckontrolli': [{'testi': t['testi'], 'tila': t['tila'], 'perusteet': t['perusteet'][:3]} for t in tests
                               if t['testi'].startswith('c-kontrolli')],
                'ohitetut': dict(collections.Counter(short(t['testi']) for t in tests if t['tila'] == 'skipped')),
                'head': entry['head'], 'bundle': (entry.get('bundle') or '')[:16], 'bundleHead': (entry.get('bundleHead') or '')[:16],
                'build': entry['build'],
                'hylatyt': [{'testi': t['testi'], 'luokat': t['luokat'], 'perusteet': t['perusteet'][:4]} for t in failed],
            })
    return out


def a4(root):
    out = {}
    for path in sorted(glob.glob(os.path.join(root, 'viimeistely-a4-*', 'yhteenveto.json'))):
        tag = os.path.basename(os.path.dirname(path))[len('viimeistely-a4-'):]
        for entry in load(path):
            out[tag] = {'stats': entry['stats'], 'ryhmat': entry['ryhmat'], 'kellovahtiEsiehto': entry.get('kellovahtiEsiehto'),
                        'esiehtoHylkaykset': entry['esiehtoHylkaykset'], 'kestoMediaaniS': entry['kestoMediaaniS'],
                        'hylatyt': [{'projekti': f['projekti'], 'testi': f['testi'], 'virhe': f['virhe'][:1500],
                                     'liitteet': f.get('liitteet')} for f in entry['hylatyt']]}
    return out


def main(src, dst):
    os.makedirs(dst, exist_ok=True)
    m, n, a = matrix(src), negatives(src), a4(src)
    for name, data in (('matriisi.json', m), ('negatiiviset.json', n), ('a4.json', a)):
        with open(os.path.join(dst, name), 'w', encoding='utf-8') as handle:
            handle.write(json.dumps(data, ensure_ascii=False, indent=1) + '\n')
    print('MATRIISI')
    for tag, e in m.items():
        s = e['stats']
        print(f"  {tag}: läpi {s['expected']}, hylätty {s['unexpected']}, ohitettu {s['skipped']}, epävakaa {s['flaky']}, "
              f"L5.4-esiehto {e['esiehtoHylkaykset']}, kellovahti {e['kellovahtiEsiehto']}, mediaani {e['kestoMediaaniS']} s")
        for f in e['hylatyt']:
            print(f"    HYLÄTTY {f['projekti']} {f['tiedosto']} :: {f['testi']}\n      {f['virhe'][:500]}")
        for o in e['ohitetut']:
            print(f"    ohitettu {o['projekti']} {o['testi'][:60]} :: {o['syy']}")
        for v in e['virheet']:
            print(f"    VIRHE {v[:300]}")
    print('NEGATIIVISET')
    for e in n:
        print(f"  {e['tyo']}: {e['tilat']} havaitut {e['havaitut']}/{e['testeja']} (aani/ajoitus {e['aaniTaiAjoitus']}) vainEsiehto {e['vainEsiehto']} "
              f"kellovahti {e['kellovahtiEsiehto']} L5.4 {e['l54Esiehto']} luokat {e['luokat']} head {e['head'][:8]} build {e['build']} "
              f"bundle {e['bundle']} ohitetut {e['ohitetut']}")
        print(f"    havaitutTesteittain {e['havaitutTesteittain']}")
        for c in e['ckontrolli']:
            print(f"    {c['tila']} {c['testi'][:40]} {c['perusteet'][:1]}")
    print('A4')
    for tag, e in a.items():
        print(f"  {tag}: {e['stats']} kellovahti {e['kellovahtiEsiehto']} L5.4 {e['esiehtoHylkaykset']} mediaani {e['kestoMediaaniS']} s")
        for k, v in e['ryhmat'].items():
            print(f"    {k}: {v}")
        for f in e['hylatyt']:
            print(f"    HYLÄTTY {f['testi'][:70]}\n      {f['virhe'][:700]}")


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
