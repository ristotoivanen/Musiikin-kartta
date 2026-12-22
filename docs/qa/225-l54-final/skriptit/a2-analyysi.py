#!/usr/bin/env python3
"""#225 / L5.4-final (A2): WebKitin N × 128 -poikkeamien ikkuna-analyysi tallennetuista näytteistä.

Käyttö:
  python3 -I a2-analyysi.py --poimi <raakadata.json> <tapaus.json> [...] --ulos ikkunat.json
      Poimii hylättyjen testien pahimpien ikkunoiden näytteet (actual, malli) tiiviiseen tiedostoon.
      raakadata.json = matriisi-yhteenveto.py --liitteet -tuloste (L5.3:n alkuperäiset A1/A2),
      tapaus.json = yhteenveto.py --poimi -tietue (L5.4-final, jossa myös raitakohtainen jattama).
  python3 -I a2-analyysi.py ikkunat.json [--json tulos.json]
      Analysoi poimitut ikkunat.

Analyysi (jokainen ikkuna, pahin raita):
- segmentit: jokainen kehys luokitellaan '0' (vastaa mallia ilman siirrosta), '128' (vastaa mallia 128 kehystä
  myöhästettynä), 'Z' (digitaalinen hiljaisuus, |x| ≤ 1e-9, ei vastaa kumpaakaan) tai 'X' (ei mikään edellisistä).
  Toleranssi 1e-6 (valjaan renderTolerance-luokkaa; Float32-pyöristys ~1e-8).
- puhdas siirros: max |actual(f) − malli(f − 128)| koko ikkunassa (nauhurin numeroinnin pysyvä +128-virhe
  ennustaa tätä: koko signaali, myös pysäytyksen jälkeinen häntä, siirtyy).
- leikkausmalli: max |actual(f) − (f < E ? malli(f − 128) : malli(f))| alkaen jättämän alusta (renderöidyn lähteen
  jättämä ja absoluuttinen stop(E) leikkaa hännän).
- pudotusmalli (koko ikkuna): malli(f) ennen jättämän alkua A, hiljaisuus A ≤ f < A + 128, malli(f − 128) siitä
  pysäytykseen E ja malli(f) E:stä alkaen (lähde ohittaa yhden renderöintijakson etenemättä). Jos jättämä alkoi jo
  ennen ikkunaa (ikkunan alku on valmiiksi '128'), A = None ja pudotusmalli = leikkausmalli koko ikkunassa.
"""
import json
import sys

TOL = 1e-6
ZERO = 1e-9


def compact(values):
    return [None if v is None else float('%.9g' % v) for v in values]


def windows_from_l5(l5, source, test):
    out = []
    for session in l5.get('sessions', []):
        for window in session.get('renderoity', []):
            info = window.get('worstInfo') or {}
            ikkuna = info.get('ikkuna')
            if not ikkuna:
                continue
            out.append({'lahde': source, 'testi': test, 'ikkuna': window['label'], 'raita': info.get('track'),
                        'pahin': window.get('worst'), 'pahinKehys': window.get('worstAt'),
                        'near': info.get('near'), 'jattama': info.get('jattama'),
                        'from': ikkuna['from'], 'malliAlkaen': ikkuna['malliAlkaen'],
                        'actual': compact(ikkuna['actual']), 'malli': compact(ikkuna['malli'])})
    return out


def extract(raw_path, case_paths, target):
    result = []
    raw = json.load(open(raw_path))
    for report in raw:
        for rejected in report.get('hylatyt', []):
            for attachment in rejected.get('liitteet') or []:
                if isinstance(attachment, dict) and isinstance(attachment.get('l5-mittaus.json'), dict):
                    result += windows_from_l5(attachment['l5-mittaus.json'], report['raportti'], rejected['testi'])
    for path in case_paths:
        case = json.load(open(path))
        result += windows_from_l5(case.get('l5-mittaus') or {}, path.split('/')[-1], case.get('testi'))
    open(target, 'w').write(json.dumps(result, ensure_ascii=False) + '\n')
    print(f'{len(result)} ikkunaa -> {target}')


def analyse(window):
    actual, model, start, frm = window['actual'], window['malli'], window['malliAlkaen'], window['from']

    def model_at(f):
        j = f - start
        return model[j] if 0 <= j < len(model) else None

    to = frm + len(actual)
    cuts = [p['E'] for p in window.get('near') or [] if frm < p['E'] <= to]
    cut = cuts[0] if cuts else None
    segments = []
    for i, value in enumerate(actual):
        f = frm + i
        m0, m128 = model_at(f), model_at(f - 128)
        if m0 is not None and abs(value - m0) <= TOL:
            kind = '0'
        elif m128 is not None and abs(value - m128) <= TOL:
            kind = '128'
        elif abs(value) <= ZERO:
            kind = 'Z'
        else:
            kind = 'X'
        if segments and segments[-1][0] == kind:
            segments[-1][2] = f
        else:
            segments.append([kind, f, f])
    # Jättämän alku: ensimmäinen kehys, josta alkaen mikään ei enää vastaa mallia ilman siirrosta ennen leikkausta.
    first_dev = next((s[1] for s in segments if s[0] != '0' and (cut is None or s[1] < cut)), None)
    # Alku ikkunan sisällä vain, jos sitä edeltää mallia vastaava jakso; muuten jättämä alkoi ennen ikkunaa.
    onset = first_dev if (first_dev is not None and segments[0][0] == '0' and first_dev > frm) else None
    drop = 0.0
    for i, value in enumerate(actual):
        f = frm + i
        if cut is not None and f >= cut:
            expected = model_at(f)
        elif onset is not None and f < onset:
            expected = model_at(f)
        elif onset is not None and f < onset + 128:
            expected = 0.0
        elif onset is not None or first_dev is not None:
            expected = model_at(f - 128)
        else:
            expected = model_at(f)
        if expected is not None:
            drop = max(drop, abs(value - expected))
    pure, cut_model = 0.0, 0.0
    for i, value in enumerate(actual):
        f = frm + i
        if first_dev is None or f < first_dev:
            continue
        m128 = model_at(f - 128)
        if m128 is not None:
            pure = max(pure, abs(value - m128))
        expected = m128 if (cut is None or f < cut) else model_at(f)
        if expected is not None:
            cut_model = max(cut_model, abs(value - expected))
    zero_runs = [(a, b - a + 1, a % 128) for kind, a, b in segments if kind == 'Z']
    return {'lahde': window['lahde'], 'testi': window['testi'], 'ikkuna': window['ikkuna'], 'raita': window['raita'],
            'pahin': window['pahin'], 'pahinKehys': window['pahinKehys'], 'from': frm, 'to': to,
            'leikkausE': cut, 'EmodRenderjakso': (cut % 128) if cut is not None else None,
            'jattamanAlku': onset, 'jattamanAlkuModRenderjakso': (onset % 128) if onset is not None else None,
            'jattamaAlkoiEnnenIkkunaa': first_dev is not None and onset is None,
            'pudotusmalliJaannos': drop,
            'segmentit': [(k, a, b, b - a + 1) for k, a, b in segments if b - a + 1 > 1 or k in ('Z', 'X')][:40],
            'hiljaisetJaksot': zero_runs,
            'puhdasSiirrosJaannos': pure if first_dev is not None else None,
            'leikkausmalliJaannos': cut_model if first_dev is not None else None,
            'raitakohtainenJattama': {k: v.get('siirros') for k, v in (window.get('jattama') or {}).items()
                                      if isinstance(v, dict)} or None}


def main(argv):
    if argv[:1] == ['--poimi']:
        target = argv[argv.index('--ulos') + 1]
        paths = [a for a in argv[1:argv.index('--ulos')]]
        extract(paths[0], paths[1:], target)
        return
    target = None
    if '--json' in argv:
        target = argv[argv.index('--json') + 1]
        argv = argv[:argv.index('--json')]
    out = [analyse(w) for w in json.load(open(argv[0]))]
    text = json.dumps(out, indent=1, ensure_ascii=False)
    if target:
        open(target, 'w').write(text + '\n')
    for r in out:
        print(f"{r['testi'][:58]} | {r['ikkuna']} | {r['raita']} | E={r['leikkausE']} (mod 128 = {r['EmodRenderjakso']}) "
              f"jättämän alku {r['jattamanAlku']} (mod 128 = {r['jattamanAlkuModRenderjakso']}, ennen ikkunaa: "
              f"{r['jattamaAlkoiEnnenIkkunaa']}) pudotusmalli {r['pudotusmalliJaannos']}\n"
              f"   hiljaiset jaksot {r['hiljaisetJaksot']} puhdas siirros {r['puhdasSiirrosJaannos']} "
              f"leikkausmalli {r['leikkausmalliJaannos']} raitakohtainen {r['raitakohtainenJattama']}\n"
              f"   segmentit {r['segmentit'][:8]}")


if __name__ == '__main__':
    main(sys.argv[1:])
