import json, sys, time
lab, ver, out = sys.argv[1:4]
raw = sys.stdin.read()
try:
    d = json.loads(raw)
except Exception as e:
    d = {'__raaka': raw[-500:]}
if not isinstance(d, dict):
    d = {'__arvo': d}
d = {'askel': lab, 'versio': ver, 'kello': time.strftime('%H:%M:%S'), **d}
open(out, 'a').write(json.dumps(d, ensure_ascii=False) + '\n')
t = d.get('idb', {}).get('tietueet', {}) if isinstance(d.get('idb'), dict) else {}
def lyh(k):
    r = t.get(k) or {}
    if not r:
        return '-'
    v = r.get('vahvistettu') or {}
    y = v.get('yhteenveto') or {}
    sis = y.get('vastauksia', y.get('ennatykset', y.get('kuitatut')))
    return f"r{v.get('revisio')}/{sis}/peili={r.get('peiliSamaKuinVahvistettu')}/kept={[k2.get('syy') for k2 in r.get('kept', [])]}/amb={r.get('ambiguous')}"
ls = d.get('localStorage', {})
lsy = {k.replace('musiikin-kartta:', ''): (v.get('yhteenveto') or v.get('arvo') or v.get('lukuvirhe')) for k, v in ls.items()}
print(json.dumps({'askel': lab, 'versio': ver, 'virhe': d.get('virhe') or d.get('__error') or d.get('__thrown') or d.get('__raaka'),
                  'harj': lyh('musiikin-kartta:harjoittelu'), 'riffi': lyh('musiikin-kartta:riffikaiku:v1'),
                  'riffiharj': lyh('musiikin-kartta:riffikaiku:harjoitus:v1'), 'ls': lsy,
                  'ui': {k: v for k, v in (d.get('ui') or {}).items() if v}}, ensure_ascii=False))
