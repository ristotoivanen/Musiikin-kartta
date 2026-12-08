#!/usr/bin/env python3
"""#225 / L5.5: koesivun tulosten (tulos.jsonl) yhteenveto selaimittain ja sarjoittain.

Käyttö: python3 -I yhteenveto.py <tulos.jsonl> [<tulos.jsonl> ...]
Tulostaa Markdown-taulukot: analyysitesti, E1 (offline) kuormatiloittain ja E2 (reaaliaika) sarjoittain sekä
jokaisen havaitun tapahtuman yksityiskohdat.
"""
import json
import math
import statistics
import sys
from collections import defaultdict


def load(paths):
    rows = []
    for path in paths:
        browser = None
        with open(path, encoding='utf-8') as handle:
            for line in handle:
                line = line.strip()
                if not line:
                    continue
                row = json.loads(line)
                if 'sarjoja' in row:
                    browser = f"{row['selain']} {row['versio']}"
                    continue
                row['_selain'] = browser or row.get('selain')
                rows.append(row)
    return rows


def offline_table(rows):
    groups = defaultdict(list)
    for row in rows:
        if row.get('koe') == 'offline' and 'haarat' not in row:
            groups[(row['_selain'], row['rate'], row['kuorma'])].append(row)
    if not groups:
        return
    order = ['ei', 'cpu', 'alloc', 'alloc-kosketus-gain', 'alloc-kosketus']
    print('### E1 (OfflineAudioContext)\n')
    print('| Selain | Taajuus | Kuorma | Renderöintejä | Lähdesekunteja | A-tapahtumia | / lähdetunti | Alkuviiveitä | Muita poikkeamia | Kierroksia | GC-havaintoja | Renderöinti ms (mediaani) |')
    print('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |')
    for key in sorted(groups, key=lambda k: (k[0], -k[1], order.index(k[2]) if k[2] in order else 99)):
        items = groups[key]
        renders = sum(r.get('renderointeja', 1) for r in items)
        seconds = sum(r.get('lahdesekunteja', 0) for r in items)
        events = sum(len(r['tapahtumat']) for r in items)
        delays = sum(len(r.get('alkuviiveet', [])) for r in items)
        other = sum(r.get('poikkeamia', 0) for r in items)
        rounds = sum(r.get('kierrokset', 0) for r in items)
        gc = sum(r.get('gcHavaittu', 0) for r in items)
        times = [t for r in items for t in r.get('renderMs', [])]
        rate = events / (seconds / 3600) if seconds else 0
        print(f"| {key[0]} | {key[1]} | {key[2]} | {renders} | {seconds} | {events} | {rate:.1f} | {delays} | {other} | {rounds} | {gc} | {statistics.median(times) if times else '-'} |")
    print()
    e1 = [r for r in rows if r.get('koe') == 'offline' and 'haarat' not in r]
    details = [(r['_selain'], r['rate'], r['kuorma'], e) for r in e1 for e in r['tapahtumat']]
    if details:
        lengths = defaultdict(int)
        lags = defaultdict(int)
        for *_, e in details:
            lengths[e['pituus']] += 1
            lags[e['jattamaJalkeen'] - e['jattamaEnnen']] += 1
        print(f"E1-tapahtumien pituudet: {dict(lengths)}; jättämän muutos: {dict(lags)}; kaikki alkavat jaksorajalta (analyysin ehto).\n")
        positions = [e['soitostaKehyksia'] for *_, e in details]
        print(f"Kohta soiton alusta (kehyksiä): min {min(positions)}, mediaani {statistics.median(positions)}, max {max(positions)}.\n")
    anomalies = [(r['_selain'], r['rate'], r['kuorma'], a) for r in e1 for a in r.get('poikkeamat', [])]
    for item in anomalies[:10]:
        print('- poikkeama:', json.dumps(item, ensure_ascii=False))
    delays = [(r['_selain'], r['rate'], r['kuorma'], a) for r in e1 for a in r.get('alkuviiveet', [])]
    for item in delays[:10]:
        print('- alkuviive:', json.dumps(item, ensure_ascii=False))
    print()
    load_comparison(e1, order)


def binomial_tail(k, n, p):
    """P(X >= k), X ~ Bin(n, p)."""
    return sum(math.comb(n, i) * p ** i * (1 - p) ** (n - i) for i in range(k, n + 1))


def load_comparison(rows, order):
    """Ennalta kirjattu vertailu: onko alloc-kosketus-tilassa enemmän A-tapahtumia kuin muissa, altistus huomioiden.

    Ehdollinen tarkka testi: kun tapahtumia on yhteensä n kahdessa ryhmässä, nollahypoteesin (sama taajuus
    lähdesekuntia kohti) alla alloc-kosketus-ryhmän määrä ~ Bin(n, osuus lähdesekunneista). Yksisuuntainen."""
    per_browser = defaultdict(lambda: defaultdict(lambda: [0, 0]))
    for row in rows:
        if row.get('koe') == 'offline':
            cell = per_browser[row['_selain']][row['kuorma']]
            cell[0] += len(row['tapahtumat'])
            cell[1] += row.get('lahdesekunteja', 0)
    for browser, loads in per_browser.items():
        total = sum(c[0] for c in loads.values())
        if not total or 'alloc-kosketus' not in loads:
            print(f"Kuormavertailu ({browser}): A-tapahtumia yhteensä {total}; testiä ei voi laskea.\n")
            continue
        k, s = loads['alloc-kosketus']
        print(f"Kuormavertailu ({browser}), yksisuuntainen ehdollinen binomitesti, alloc-kosketus ({k} tapahtumaa, {s} lähdesekuntia) vastaan:\n")
        for other in [o for o in order if o != 'alloc-kosketus' and o in loads] + ['muut yhteensä']:
            if other == 'muut yhteensä':
                k2 = sum(c[0] for o, c in loads.items() if o != 'alloc-kosketus')
                s2 = sum(c[1] for o, c in loads.items() if o != 'alloc-kosketus')
            else:
                k2, s2 = loads[other]
            n = k + k2
            p = binomial_tail(k, n, s / (s + s2)) if n else 1.0
            print(f"- {other}: {k2} tapahtumaa, {s2} lähdesekuntia; p = {p:.4g}")
        print()


def realtime_table(rows):
    """E2/E3b. Sivun oma luokitus (A-perhe, muu) tehdään ensimmäisestä havaitusta ikkunasta. Jälkiluokitus (classify)
    tarkentaa sen raaka-arvoista: kontrollipalan alkureuna on luokitteluartefakti, ja yhden jakson pudotus näkyy
    ikkunan viimeisenä jaksona (toisen lähteen ramppi yksin), jota seuraa jättämä palan loppuun asti."""
    groups = defaultdict(list)
    for row in rows:
        if row.get('koe') == 'realtime':
            series = row.get('param', {}).get('sarja', '?')
            groups[(row['_selain'], series)].append(row)
    if not groups:
        return
    print('### E2 ja E3b (reaaliaika, nollaparit, AnalyserNode)\n')
    print('| Selain | Sarja | Konteksti / puskuri | Ennakko | Kuorma | Viitteet | Kesto s | Raitapaloja | Kontrollit havaittu | '
          'Sivu: A-perhe / muu | Jälkiluokitus: A-perhe | Kontrollin reuna | Luokittelematon | Siirretty | Pienin ennakko s | '
          'GC-havaintoja | Kääreitä kerätty | Virheet |')
    print('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |')
    for key in sorted(groups):
        items = groups[key]
        ok = [r for r in items if 'virhe' not in r]
        first = ok[0] if ok else items[0].get('param', {})
        def total(name):
            return sum(r.get(name, 0) for r in ok)
        controls = f"{total('kontrolliHavaittu')}/{total('kontrolliPaloja')}" if total('kontrolliPaloja') else '-'
        margin = min((r.get('pieninEnnakkoS', 99) for r in ok), default='-')
        kinds = defaultdict(int)
        for r in ok:
            for d in r['havainnot']:
                kinds[classify(r, d)[0]] += 1
        refs = first.get('viitteet', '-') if 'viitteet' in first else '-'
        wrappers = f"{total('kaareitaKeratty')}/{total('kaareita')}" if total('kaareita') else '-'
        print(f"| {key[0]} | {key[1]} | {first.get('rate')} / {first.get('puskuriRate', first.get('rate'))} | {first.get('ennakko')} | "
              f"{first.get('kuorma')} | {refs} | {total('sekunnit')} | {total('raitapaloja')} | {controls} | {total('aPerhe')} / {total('muut')} | "
              f"{kinds['A-perhe']} | {kinds['kontrollin reuna']} | {kinds['luokittelematon']} | {total('siirrettyja')} | {margin} | "
              f"{total('gcHavaittu')} | {wrappers} | {len(items) - len(ok)} |")
    print()
    for row in rows:
        if row.get('koe') != 'realtime':
            continue
        if 'virhe' in row:
            print('- virhe:', row['_selain'], row.get('param'), row['virhe'][:300])
            continue
        for d in row['havainnot']:
            kind, note = classify(row, d)
            if kind != 'kontrolli':
                print('- havainto:', row['_selain'], row.get('param', {}).get('sarja'), json.dumps(d, ensure_ascii=False),
                      f'-> {kind}: {note}')
    print()


def classify(row, d):
    """Palauttaa (luokka, perustelu). Luokat: kontrolli, kontrollin reuna, A-perhe, luokittelematon."""
    if d['laji'] == 'kontrolli':
        return 'kontrolli', ''
    if control_edge(row, d):
        return 'kontrollin reuna', ('seuraavan kontrollipalan alku (nouseva +ramppi 1..128 ennen myöhästettyä vastalukua ja '
                                    'mahdollinen +128), kohdistui palojen rajan vuoksi edelliseen palaan; ei poikkeama')
    window_polls = 32768 / row['rate'] / 0.04   # montako 40 ms:n kyselyä jakso näkyy ikkunassa
    values = [v for v, _ in d.get('arvot', [])]
    ramp_values = [v for v, c in d.get('arvot', []) if c == 1 and abs(v) > 128]
    drop_quantum = (d.get('ikkunanViimeinen') == 32767 and len(ramp_values) == len(values) and len(values) >= 2
                    and all(abs(b - a) == 1 for a, b in zip(sorted(values), sorted(values)[1:]))
                    and d.get('nollastaPoikkeavia') == 128 and d.get('ikkunanEnsimmainen', -1) % 128 == 0)
    if d['laji'].startswith('A-perhe'):
        return 'A-perhe', 'vallitseva jäännös ±128 (jättämä 128) palan sisällä'
    if drop_quantum:
        if d.get('nakymia', 0) > window_polls + 1:
            source = '+lähde' if values[0] < 0 else 'vastaluku'
            return 'A-perhe', (f'ikkunan viimeinen jakso (128 kehystä, jaksorajalla) on toisen lähteen ramppi yksin: {source} '
                               f'vaikeni yhden jakson; jäännös pysyi {d["nakymia"]} kyselyä (> {window_polls:.0f}), eli jättämä jatkui')
        return 'luokittelematon', 'yhden jakson pudotus näkyvissä, mutta jättämän jatkumista ei voi todentaa kyselymäärästä'
    return 'luokittelematon', ''


def control_edge(row, d):
    """Kontrollisarjan havainto, joka on seuraavan kontrollipalan (indeksi % 4 == 3) alku backing-raidalla:
    arvot ovat kokonaislukuja 1..128 (ramppi ennen vastaluvun alkua ja sen jälkeen vakio 128), enintään kaksi jaksoa."""
    if not row.get('kontrolli') or d.get('pala') is None or (d['pala'] + 1) % 4 != 3 or d.get('raita') != 'backing':
        return False
    values = [v for v, _ in d.get('arvot', [])]
    return (0 < d.get('nollastaPoikkeavia', 0) <= 256 and bool(values)
            and all(float(v).is_integer() and 1 <= v <= 128 for v in values))


def binomial_cdf(k, n, p):
    """P(X <= k), X ~ Bin(n, p)."""
    return sum(math.comb(n, i) * p ** i * (1 - p) ** (n - i) for i in range(0, k + 1))


def arms_table(rows):
    """E3a: haaroittain (kaikki / ei / kuuntelija). Ennalta kirjattu päätössääntö README:ssä."""
    groups = defaultdict(lambda: defaultdict(lambda: {'renderointeja': 0, 'lahdesekunteja': 0, 'tapahtumia': 0, 'poikkeamia': 0,
                                                      'kaareita': 0, 'kerattyRenderoinninJalkeen': 0, 'k': defaultdict(int), 'kohdat': []}))
    for row in rows:
        if row.get('koe') != 'offline' or 'haarat' not in row:
            continue
        for arm, cell in row['haarat'].items():
            target = groups[(row['_selain'], row['rate'], row['kuorma'])][arm]
            for name in ('renderointeja', 'lahdesekunteja', 'tapahtumia', 'poikkeamia', 'kaareita', 'kerattyRenderoinninJalkeen'):
                target[name] += cell.get(name, 0)
        for e in row['tapahtumat']:
            target = groups[(row['_selain'], row['rate'], row['kuorma'])][e['haara']]
            target['k'][e['k']] += 1
            target['kohdat'].append(e['soitostaKehyksia'])
    if not groups:
        return
    print('### E3a (OfflineAudioContext, haarat vuorotellen)\n')
    print('| Selain | Taajuus | Kuorma | Haara | Renderöintejä | Lähdesekunteja | A-tapahtumia | Muita poikkeamia | '
          'Kääreitä kerätty renderöinnin jälkeen | Lähteet (k: määrä) | Kohta soiton alusta, mediaani |')
    print('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |')
    for key in sorted(groups):
        for arm in ('kaikki', 'ei', 'kuuntelija'):
            if arm not in groups[key]:
                continue
            c = groups[key][arm]
            ks = ', '.join(f'{k}: {v}' for k, v in sorted(c['k'].items()))
            median = statistics.median(c['kohdat']) if c['kohdat'] else '-'
            print(f"| {key[0]} | {key[1]} | {key[2]} | {arm} | {c['renderointeja']} | {c['lahdesekunteja']} | {c['tapahtumia']} | "
                  f"{c['poikkeamia']} | {c['kerattyRenderoinninJalkeen']}/{c['kaareita']} | {ks or '-'} | {median} |")
    print()
    for key in sorted(groups):
        arms = groups[key]
        if 'kaikki' not in arms or 'ei' not in arms:
            continue
        a, b = arms['kaikki'], arms['ei']
        n = a['tapahtumia'] + b['tapahtumia']
        share = b['lahdesekunteja'] / (a['lahdesekunteja'] + b['lahdesekunteja'])
        p = binomial_cdf(b['tapahtumia'], n, share) if n else 1.0
        if a['tapahtumia'] >= 10 and b['tapahtumia'] <= a['tapahtumia'] / 10 and p < 0.001:
            verdict = 'H-GC:n kääreehto todennettu (ennalta kirjattu sääntö täyttyy)'
        elif n and b['tapahtumia'] >= a['tapahtumia'] / 2:
            verdict = 'H-GC hylätty (ei-haarassa vähintään puolet kaikki-haaran määrästä)'
        else:
            verdict = 'epäselvä (sääntö ei täyty kumpaankaan suuntaan)'
        print(f"Päätössääntö ({key[0]}, {key[1]}, {key[2]}): kaikki {a['tapahtumia']}, ei {b['tapahtumia']}, "
              f"yksisuuntainen ehdollinen binomitesti P(ei <= {b['tapahtumia']} | n = {n}, osuus {share:.3f}) = {p:.3g} -> {verdict}")
        if 'kuuntelija' in arms:
            c = arms['kuuntelija']
            print(f"  kuuntelija-haara: {c['tapahtumia']} tapahtumaa (ennuste H-GC:n alla: kaikki-haaran tasoa).")
    print()


def main(paths):
    rows = load(paths)
    tests = [r for r in rows if r.get('koe') == 'analyysitesti']
    print('### Analyysitesti (synteettinen positiivinen kontrolli)\n')
    for r in tests:
        found = [(e['k'], e['kehys'], e['jattamaJalkeen']) for e in r['tapahtumat']]
        delays = [(a['k'], a['viive']) for a in r['alkuviiveet']]
        print(f"- {r['_selain']}: tapahtumat {found}, alkuviiveet {delays}, poikkeamia {r['poikkeamia']} (odotus: {r['odotus']})")
    print()
    offline_table(rows)
    arms_table(rows)
    realtime_table(rows)
    errors = [r for r in rows if 'virhe' in r and r.get('koe') != 'realtime']
    for r in errors:
        print('- virhe:', r['_selain'], json.dumps(r.get('param'), ensure_ascii=False), r['virhe'][:300])


if __name__ == '__main__':
    main(sys.argv[1:])
