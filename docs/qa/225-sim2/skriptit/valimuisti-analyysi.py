import json, hashlib, os, collections, sys
E = sys.argv[1]
rows = [json.loads(l) for l in open(E + '/lokit/palvelin-ketju.jsonl')]
cache = {}
def h(v, p):
    f = os.path.join(E, 'julkaisut', v, p.split('?')[0].lstrip('/'))
    if (v, f) not in cache:
        cache[(v, f)] = hashlib.sha1(open(f, 'rb').read()).hexdigest()[:10] if os.path.isfile(f) else None
    return cache[(v, f)]
seen = collections.defaultdict(list)
for r in rows:
    p = r['polku']
    base = p.split('?')[0]
    if r['tila'] in (200, 304, 206) and '.' in base.rsplit('/', 1)[-1] and not base.startswith('/assets/audio/'):
        seen[p].append((r['versio'], r['tila']))
print('pyyntöjä', len(rows), 'tiedostopolkuja', len(seen))
for p, l in sorted(seen.items()):
    if '?v=' in p:
        continue
    hs = {v: h(v, p) for v in 'HAB'}
    diff = len({x for x in hs.values() if x}) > 1
    print(('EROAA ' if diff else 'sama  ') + p[:70], 'pyydetty:', sorted(set(l)), hs)
