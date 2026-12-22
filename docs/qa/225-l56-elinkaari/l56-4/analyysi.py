"""#225 L5.6 / L56-4: päätössäännöt 1–5 (README) tulos-JSONL-tiedostoihin.

Käyttö: python3 -I analyysi.py <tulos.jsonl> [<tulos.jsonl> ...]
Ehdollinen binomitesti: kun haaroissa on a ja b tapahtumaa ja altistukset e_a ja e_b (lähdesekunnit),
a ~ Bin(a + b, e_a / (e_a + e_b)) nollahypoteesilla (sama tapahtumataajuus).
"""
import json
import math
import sys


def binom_pmf(k, n, p):
    return math.comb(n, k) * p ** k * (1 - p) ** (n - k)


def p_le(k, n, p):
    return sum(binom_pmf(i, n, p) for i in range(0, k + 1))


def p_two(k, n, p):
    """Kaksisuuntainen tarkka testi (todennäköisyydet ≤ havaitun)."""
    if n == 0:
        return 1.0
    obs = binom_pmf(k, n, p)
    return min(1.0, sum(binom_pmf(i, n, p) for i in range(n + 1) if binom_pmf(i, n, p) <= obs * (1 + 1e-9)))


def clopper(k, n, alpha=0.05):
    """Osuuden k/n Clopper–Pearson-väli bisektiolla."""
    def solve(f, lo, hi):
        for _ in range(100):
            mid = (lo + hi) / 2
            if f(mid):
                hi = mid
            else:
                lo = mid
        return (lo + hi) / 2
    low = 0.0 if k == 0 else solve(lambda p: 1 - p_le(k - 1, n, p) >= alpha / 2, 0.0, 1.0)
    high = 1.0 if k == n else solve(lambda p: p_le(k, n, p) <= alpha / 2, 0.0, 1.0)
    return low, high


def main(files):
    arms, analysis, events = {}, [], []
    for path in files:
        for line in open(path, encoding='utf-8'):
            row = json.loads(line)
            if row.get('koe') == 'analyysitesti':
                analysis.append((len(row['tapahtumat']), len(row['alkuviiveet']), row['poikkeamia']))
            if row.get('koe') != 'l56-4':
                if row.get('virhe'):
                    print('VIRHE', path, row['virhe'][:200])
                continue
            for arm, cell in row['haarat'].items():
                acc = arms.setdefault(arm, {'renderointeja': 0, 'lahdesekunteja': 0, 'tapahtumia': 0, 'alkuviiveita': 0, 'poikkeamia': 0})
                for key in acc:
                    acc[key] += cell[key]
            events.extend(row['tapahtumat'])
    print('1. Kelpoisuus: analyysitestit (tapahtumia, alkuviiveitä, poikkeamia):', analysis,
          '→', 'täyttyy' if analysis and all(a == (3, 1, 0) for a in analysis) else 'EI täyty')
    other = sum(a['poikkeamia'] for a in arms.values())
    print('   Muut poikkeamat kokeessa:', other)
    for arm, acc in arms.items():
        print(f'   {arm}: {acc}')
    get = lambda arm: (arms.get(arm, {}).get('tapahtumia', 0), arms.get(arm, {}).get('lahdesekunteja', 0))
    (l5, e5), (l56, e56), (no, eno) = get('L5'), get('L5.6'), get('ei')
    n = no + l5
    p = eno / (eno + e5) if eno + e5 else 0.5
    p_sens = p_le(no, n, p) if n else 1.0
    sensitive = n > 0 and no <= l5 / 4 and p_sens < 0.01
    print(f'2. Herkkyys: ei {no} vs. L5 {l5}, yksisuuntainen p = {p_sens:.3g} →',
          'H-GC toistuu tällä koneella' if sensitive else 'EI herkkä (L5 vs. L5.6 -nollatulos tehoton)')
    total = l5 + l56
    if total < 10:
        print(f'3. L5.6 vs. L5: {l56} vs. {l5} (yhteensä {total} < 10) → riittämätön')
    else:
        q = e56 / (e56 + e5)
        pv = p_two(l56, total, q)
        lo, hi = clopper(l56, total)
        ratio = lambda x: (x / (1 - x)) * (e5 / e56) if x < 1 else math.inf
        verdict = 'lisää' if pv < 0.05 and l56 / e56 > l5 / e5 else 'vähentää' if pv < 0.05 else 'eroa ei havaittu'
        print(f'3. L5.6 vs. L5: {l56}/{e56} s vs. {l5}/{e5} s, kaksisuuntainen p = {pv:.3g}, '
              f'taajuussuhde {((l56 / e56) / (l5 / e5)) if l5 else math.inf:.3g} (95 % LV {ratio(lo):.3g}–{ratio(hi):.3g}) → {verdict}')
    early = {arm: sum(1 for e in events if e.get('haara') == arm and e.get('kelauksesta') is not None and e['kelauksesta'] < 0.2 * 48000)
             for arm in arms}
    print('4. Tapahtumat ensimmäisten 200 ms aikana kelauksesta haaroittain:', early,
          '; kaikki tapahtumat:', {arm: arms[arm]['tapahtumia'] for arm in arms})


if __name__ == '__main__':
    main(sys.argv[1:])
