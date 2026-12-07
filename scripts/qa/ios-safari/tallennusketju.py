#!/usr/bin/env python3
"""SIM-225 (SIM-7): versionvaihtoketju H → A → B → A → B samassa originissa, Safari-profiilissa ja lämpimässä välimuistissa.

  tallennusketju.py ULOS.jsonl PORTTI JUURILINKKI H-HAKEMISTO A-HAKEMISTO B-HAKEMISTO

Palvelin (sim.py palvelin PORTTI JUURILINKKI) palvelee symbolisen linkin kohdetta; versio vaihdetaan linkkiä kääntämällä
(sama origin). Välilehti "uusi" ladataan jokaisessa vaiheessa uudelleen; välilehti "vanha" avataan H:ssa eikä sitä ladata
uudelleen (vanha avoin välilehti, ajokirjan ketju 5 / R5). Jokaisen vaiheen jälkeen kirjataan tallennuskuva.
Koe-ehdokkaat on merkittävä raporttiin; tulos ei ole lopullinen julkaisuvarmennus.
"""
import json
import os
import subprocess
import sys
import time
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
out_path, port, link, H, A, B = sys.argv[1:7]
STATE = os.path.abspath(os.environ.get('SIM_TILA', '.sim-tila'))
WIR = open(os.path.join(STATE, 'tarkastin.portti')).read().strip()
BASE = f'http://localhost:{port}'
out = open(out_path, 'a')


def sim(*args, timeout=90):
    r = subprocess.run([sys.executable, '-I', os.path.join(HERE, 'sim.py'), *args], capture_output=True, text=True, timeout=timeout)
    try:
        return json.loads(r.stdout.strip().split('\n')[-1])
    except (ValueError, IndexError):
        return {'__virhe': (r.stdout + r.stderr)[-300:]}


def tab(marker):
    urllib.request.urlopen(f'http://127.0.0.1:{WIR}/reconnect?url={marker}', timeout=20).read()
    time.sleep(1)


def version(name, path):
    os.symlink(path, link + '.uusi')
    os.replace(link + '.uusi', link)
    log({'vaihe': 'versio', 'versio': name, 'juuri': path})


def log(row):
    row['aika'] = time.strftime('%H:%M:%S')
    out.write(json.dumps(row, ensure_ascii=False) + '\n')
    out.flush()
    print(json.dumps({k: v for k, v in row.items() if k not in ('localStorage', 'indexedDB')}, ensure_ascii=False)[:300])


def step(label, path, toimi='kuva'):
    sim('siirry', path)
    time.sleep(1.5)
    r = sim('skenaario', 'tallennus.js', json.dumps({'toimi': toimi}), '60')
    if isinstance(r, dict):
        r['vaihe'] = label
    log(r if isinstance(r, dict) else {'vaihe': label, 'tulos': r})


PAGES = ['/book/osa-1.html?uusi=1', '/riffikaiku.html?tila=harjoitus&uusi=1', '/kitaraharjoittelija.html?kappale=yksi-sointu-kaksi-askelta-normaali&uusi=1']

version('H', H)
# Uusi välilehti: tuore Safari-prosessi ja osoite merkinnällä uusi=1 (tarkastimen sivusuodatin).
subprocess.run(['xcrun', 'simctl', 'terminate', os.environ['SIM_UDID'], 'com.apple.mobilesafari'])
time.sleep(1)
subprocess.run(['xcrun', 'simctl', 'openurl', os.environ['SIM_UDID'], f'{BASE}/index.html?uusi=1'])
time.sleep(4)
tab('uusi=1')
step('H: luku osa-1', PAGES[0], 'luku')
step('H: riffi kuitattu', PAGES[1], 'riffi')
step('H: äänenvoimakkuus 37', PAGES[2], 'aani')
# Vanha välilehti (R5) erillisenä vaiheena: iOS Safari keskeyttää taustavälilehden ajastimet, joten etualalle
# avattu toinen välilehti pysäyttäisi tämän ketjun (simctl openurl avaa uuden välilehden etualalle). Ks. --r5.
for name, path in (('A', A), ('B', B), ('A', A), ('B', B)):
    version(name, path)
    tab('uusi=1')
    for p in PAGES:
        step(f'{name}: kuva', p)
    if name == 'B':
        step(f'{name}: luku osa-3', '/book/osa-3.html?uusi=1', 'luku')
