import json, sys
rows = [json.loads(l) for l in open(sys.argv[1])]
K = 'musiikin-kartta:'
print('| Askel | Versio | Harjoittelija (rev / vastauksia / peili) | Riffikaiku-ennätykset (rev) | Riffiharjoitus-kuittaukset | Luvut | Äänenv. | Sointuvihjeet (näytä/taso) | Ensikeikka | Kopiot | UI |')
print('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |')
for d in rows:
    ls = d.get('localStorage') or {}
    t = (d.get('idb') or {}).get('tietueet') or {}
    def rec(k):
        r = t.get(K + k)
        if not r: return None
        v = r.get('vahvistettu') or {}
        return r, v, v.get('yhteenveto') or {}
    h = rec('harjoittelu')
    lsh = (ls.get(K + 'harjoittelu') or {}).get('yhteenveto') or {}
    harj = f"r{h[1].get('revisio')} / {h[2].get('vastauksia')} / {'ok' if h[0].get('peiliSamaKuinVahvistettu') else 'EROAA'}" if h else f"– (LS {lsh.get('vastauksia')})"
    r = rec('riffikaiku:v1'); lsr = (ls.get(K + 'riffikaiku:v1') or {}).get('yhteenveto') or {}
    riffi = f"{','.join(f'{a}={b}' for a,b in (r[2].get('ennatykset') or {}).items())} (r{r[1].get('revisio')})" if r else (f"LS: tuloksia {lsr.get('tuloksia')}" if lsr else '–')
    p = rec('riffikaiku:harjoitus:v1')
    harjoitus = ','.join(p[2].get('kuitatut') or []) + f" (r{p[1].get('revisio')})" if p else '–'
    luvut = (ls.get(K + 'luvut') or {}).get('arvo') or '–'
    vol = (ls.get(K + 'kappale-aanenvoimakkuus:v1') or {}).get('arvo') or '–'
    try:
        sv = json.loads((ls.get(K + 'kappale-sointuvihjeet:v1') or {}).get('arvo') + '}' if False else '{}')
    except Exception:
        sv = {}
    raw = (ls.get(K + 'kappale-sointuvihjeet:v1') or {}).get('arvo') or ''
    import re
    m = re.search(r'"showChords":(\w+),"level":(\d+)', raw)
    vihje = f"{m.group(1)}/{m.group(2)}" if m else '–'
    ek = (ls.get(K + 'ensikeikka') or {}).get('arvo') or '–'
    ek = re.search(r'\[[^\]]*\]', ek).group(0) if ek != '–' else ek
    kept = [k['syy'] for v in t.values() if v for k in v.get('kept', [])]
    ui = d.get('ui') or {}
    uit = 'ilmoitus' if ui.get('ilmoitukset') else ''
    if ui.get('edistymisilmoitus'): uit += (' ' if uit else '') + ui['edistymisilmoitus'][:40]
    print(f"| {d['askel']} | {d['versio']} | {harj} | {riffi} | {harjoitus} | {luvut.count(',')+1 if luvut!='–' else '–'} | {vol} | {vihje} | {ek} | {','.join(kept) or '–'} | {uit or '–'} |")
