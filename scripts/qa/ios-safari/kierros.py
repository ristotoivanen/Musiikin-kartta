#!/usr/bin/env python3
"""SIM-225 (SIM-2/SIM-5): sivukierros oikeassa iOS Safarissa tarkastinsillan kautta.

  kierros.py ULOS.jsonl [--linkit ALKUPOLKU | POLKU ...]

Jokaisella sivulla: siirtymä (location.href), latauksen tila ja tyyppi (navigate/reload/back_forward), vaakavieritys ja
ylittävät elementit (mittaukset/asettelu.js), kosketuskohteet (mittaukset/kosketuskohteet.js), tekstin kontrasti
(mittaukset/kontrasti.js), rikkinäiset kuvat ja sivun omat JS-virheet (tarkastimen konsoliloki ilman Cloudflaren
analytiikkamajakkaa ja omia evaluointeja). --linkit kerää sisäiset sivut (mittaukset/linkit.js) alkusivulta.
"""
import json
import os
import subprocess
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
STATE = os.path.abspath(os.environ.get('SIM_TILA', os.path.join(os.getcwd(), '.sim-tila')))


def sim(*args, timeout=90):
    r = subprocess.run([sys.executable, '-I', os.path.join(HERE, 'sim.py'), *args], capture_output=True, text=True, timeout=timeout)
    try:
        return json.loads(r.stdout.strip().split('\n')[-1])
    except (ValueError, IndexError):
        return {'__virhe': (r.stdout + r.stderr)[-300:]}


def console_errors(since):
    port = open(os.path.join(STATE, 'tarkastin.portti')).read().strip() if os.path.exists(os.path.join(STATE, 'tarkastin.portti')) else '8799'
    path = os.path.join(STATE, f'tarkastin-{port}.jsonl')
    out = []
    if not os.path.exists(path):
        return out
    for line in open(path):
        try:
            e = json.loads(line)
        except ValueError:
            continue
        if e.get('t', 0) < since or e.get('ev') != 'console' or e.get('level') != 'error':
            continue
        text, url = str(e.get('text', '')), str(e.get('url') or '')
        if 'cloudflareinsights' in text + url or url in ('undefined', '') and e.get('line') == 1 or 'favicon.ico' in url:
            continue
        out.append(text[:160])
    return out


def main():
    out_path, rest = sys.argv[1], sys.argv[2:]
    if rest and rest[0] == '--linkit':
        sim('siirry', rest[1])
        crawl = sim('mittaa', 'linkit.js', '120', timeout=180)
        pages = sorted({p for p, status in crawl if status == 200 and (p.endswith('.html') or p.endswith('/'))}) if isinstance(crawl, list) else []
    else:
        pages = rest
    out = open(out_path, 'a')
    for path in pages:
        since = time.time()
        nav = sim('siirry', path)
        time.sleep(0.8)
        row = {'polku': path, 'paatyi': nav, 'aika': time.strftime('%H:%M:%S')}
        row['lataus'] = sim('js', "(performance.getEntriesByType('navigation')[0]||{}).type || null", '5')
        row['asettelu'] = sim('mittaa', 'asettelu.js', '20')
        row['kohteet'] = sim('mittaa', 'kosketuskohteet.js', '20')
        row['kontrasti'] = sim('mittaa', 'kontrasti.js', '40')
        row['kuvat'] = sim('js', "[...document.images].filter(i=>i.complete&&!i.naturalWidth&&i.offsetParent).map(i=>i.getAttribute('src')).slice(0,5)", '5')
        row['jsVirheet'] = console_errors(since)
        out.write(json.dumps(row, ensure_ascii=False) + '\n')
        out.flush()
        a, k, c = row['asettelu'] or {}, row['kohteet'] or {}, row['kontrasti'] or {}
        print(f"{path[:60]:60} vaaka={a.get('vaakavieritys')} lev={a.get('leveys')} <24={k.get('lt24')} kontr<={c.get('alle')} virheet={len(row['jsVirheet'])} kuvat={len(row['kuvat']) if isinstance(row['kuvat'], list) else row['kuvat']}")


if __name__ == '__main__':
    main()
