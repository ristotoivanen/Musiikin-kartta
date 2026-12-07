#!/usr/bin/env python3
"""SIM-225 / SIM-1: uudelleenkäytettävä iOS Safari -testausympäristö Xcode Simulatorille.

Komennot (tila hakemistossa $SIM_TILA, oletus ./.sim-tila; oletuslaite $SIM_UDID tai --laite):

  inventaario                      Xcode-, iOS-, Safari- ja simulaattoriversiot JSON-muodossa
  kaynnista LAITE                  käynnistää simulaattorin (nimi tai UDID) ja odottaa käynnistyksen
  palvelin PORTTI HAKEMISTO        oma staattinen testipalvelin (Range-tuki, ei välimuistia) taustalle
  tarkastin [PORTTI] [URL-OSA]     Web Inspector -silta (wird.py) taustalle tälle laitteelle
  avaa URL [--tuore]               avaa osoitteen oikeassa Safarissa (--tuore: Safari suljetaan ensin = uusi prosessi)
  js 'LAUSEKE' [AIKARAJA]          arvioi lausekkeen aktiivisella välilehdellä (async, JSON-tulos)
  mittaa TIEDOSTO.js [...]         ajaa mittausskriptin (mittaukset/) ja tulostaa JSON-tuloksen
  koukku [VALJAS.js] [--lataa]     asentaa mittauskoukun (bootstrap.js, valinnaisesti valjas) ennen sivun omia skriptejä
  skenaario TIEDOSTO 'PARAMS'      ajaa skenaarion (skenaariot/), __PARAMS__ korvataan JSONilla
  siirry POLKU                     location.href = POLKU ja odotus, kunnes dokumentti on valmis
  nappi REGEX [N]                  vierittää ohjaimen näkyviin ja antaa napautuskoordinaatit (pt) pystysuunnassa
  kuva TIEDOSTO                    kuvakaappaus (simctl io)
  muisti                           tämän laitteen WebContent- ja GPU-prosessien RSS (Macin prosesseina)
  ulkoasu light|dark               vaalea/tumma tila
  siivous [--sammuta]              pysäyttää tämän ympäristön omat palvelimet ja sillat (--sammuta: myös omat simulaattorit)

Kosketus (napautus, pyyhkäisy, kääntö, HOME/LOCK) tehdään simulaattorin ohjaustyökalulla tai käsin: komentorivi ei
lähetä kosketuksia (idb/AppleScript vaatisivat uusia järjestelmäkomponentteja tai käyttöoikeuksia).
"""
import json
import os
import plistlib
import re
import signal
import subprocess
import sys
import time
import urllib.parse
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
STATE = os.path.abspath(os.environ.get('SIM_TILA', os.path.join(os.getcwd(), '.sim-tila')))
os.makedirs(STATE, exist_ok=True)


def sh(*argv, check=False):
    r = subprocess.run(argv, capture_output=True, text=True)
    if check and r.returncode:
        sys.exit(f'{" ".join(argv)}: {r.stderr.strip()}')
    return r.stdout


def devices():
    data = json.loads(sh('xcrun', 'simctl', 'list', 'devices', '--json', check=True))
    out = []
    for runtime, items in data['devices'].items():
        for d in items:
            if d.get('isAvailable'):
                out.append({**d, 'runtime': runtime})
    return out


def resolve(name):
    for d in devices():
        if name in (d['udid'], d['name']):
            return d
    sys.exit(f'laitetta ei löydy: {name}')


def current(args):
    if '--laite' in args:
        i = args.index('--laite')
        name = args[i + 1]
        del args[i:i + 2]
        return resolve(name)
    udid = os.environ.get('SIM_UDID')
    if udid:
        return resolve(udid)
    booted = [d for d in devices() if d['state'] == 'Booted']
    if len(booted) == 1:
        return booted[0]
    sys.exit('valitse laite: SIM_UDID tai --laite (käynnissä %d)' % len(booted))


def wir_port():
    return int(open(os.path.join(STATE, 'tarkastin.portti')).read()) if os.path.exists(os.path.join(STATE, 'tarkastin.portti')) else 8799


def post(path, body, timeout=40, headers=None):
    req = urllib.request.Request(f'http://127.0.0.1:{wir_port()}{path}', data=body.encode(), headers=headers or {})
    return json.loads(urllib.request.urlopen(req, timeout=timeout).read().decode(), strict=False)


def evaluate(expr, timeout=30):
    return post('/eval', expr, timeout + 10, {'X-Timeout': str(timeout)})


def remember(kind, pid, extra=''):
    with open(os.path.join(STATE, 'prosessit.txt'), 'a') as f:
        f.write(f'{kind} {pid} {extra}\n')


def safari_version(runtime_id):
    """MobileSafarin versio jokaisesta simulaattoriajonaikaisesta (simctl list runtimes: runtimeRoot)."""
    out = []
    for r in json.loads(sh('xcrun', 'simctl', 'list', 'runtimes', '--json'))['runtimes']:
        plist = os.path.join(r.get('runtimeRoot') or '', 'Applications/MobileSafari.app/Info.plist')
        if os.path.exists(plist):
            info = plistlib.load(open(plist, 'rb'))
            out.append({'runtime': r.get('buildversion'), 'versio': info.get('CFBundleShortVersionString'), 'build': info.get('CFBundleVersion')})
    return out


def cmd_inventaario(args):
    xcode = sh('xcodebuild', '-version').split('\n')
    runtimes = json.loads(sh('xcrun', 'simctl', 'list', 'runtimes', '--json'))['runtimes']
    out = {
        'macOS': sh('sw_vers', '-productVersion').strip(),
        'xcode': [x for x in xcode if x],
        'runtimet': [{k: r.get(k) for k in ('name', 'version', 'buildversion', 'identifier', 'isAvailable')} for r in runtimes],
        'safari': safari_version(None),
        'laitteet': [{k: d.get(k) for k in ('name', 'udid', 'state', 'deviceTypeIdentifier', 'runtime')} for d in devices()],
        'safaridriver': 'ei toimi simulaattorissa (Etäautomaatio-asetus puuttuu iOS 27.2:sta); käytä tarkastinsiltaa',
    }
    print(json.dumps(out, ensure_ascii=False, indent=1))


def cmd_kaynnista(args):
    d = resolve(args[0])
    if d['state'] != 'Booted':
        sh('xcrun', 'simctl', 'boot', d['udid'], check=True)
        remember('simulaattori', d['udid'], d['name'])
    sh('xcrun', 'simctl', 'bootstatus', d['udid'], '-b')
    sh('open', '-a', 'Simulator', '--args', '-CurrentDeviceUDID', d['udid'])
    print(json.dumps({'laite': d['name'], 'udid': d['udid'], 'tila': 'Booted'}, ensure_ascii=False))


def cmd_palvelin(args):
    port, root = args[0], os.path.abspath(args[1])
    log = open(os.path.join(STATE, f'palvelin-{port}.log'), 'a')
    p = subprocess.Popen([sys.executable, '-I', os.path.join(HERE, 'palvelin.py'), port, root], stdout=log, stderr=log, start_new_session=True)
    remember('palvelin', p.pid, f'{port} {root}')
    time.sleep(0.5)
    print(json.dumps({'palvelin': f'http://localhost:{port}/', 'hakemisto': root, 'pid': p.pid}, ensure_ascii=False))


def cmd_tarkastin(args):
    d = current(args)
    port = args[0] if args else '8799'
    part = args[1] if len(args) > 1 else 'localhost'
    log = os.path.join(STATE, f'tarkastin-{port}.jsonl')
    out = open(os.path.join(STATE, f'tarkastin-{port}.out'), 'a')
    env = {**os.environ, 'SIM_UDID': d['udid']}
    p = subprocess.Popen([sys.executable, '-I', os.path.join(HERE, 'wird.py'), log, port, part], stdout=out, stderr=out, env=env, start_new_session=True)
    open(os.path.join(STATE, 'tarkastin.portti'), 'w').write(port)
    remember('tarkastin', p.pid, f'{port} {d["udid"]}')
    print(json.dumps({'tarkastin': port, 'loki': log, 'pid': p.pid, 'laite': d['name']}, ensure_ascii=False))


def cmd_avaa(args):
    d = current(args)
    fresh = '--tuore' in args
    url = [a for a in args if not a.startswith('--')][0]
    if fresh:
        sh('xcrun', 'simctl', 'terminate', d['udid'], 'com.apple.mobilesafari')
        time.sleep(1)
    sh('xcrun', 'simctl', 'openurl', d['udid'], url, check=True)
    if fresh:
        time.sleep(3)
        # Uusi Safari-prosessi: tarkastin liitetään uudelleen ja sivusuodatin vaihdetaan avatun osoitteen palvelimeen.
        host = urllib.parse.urlsplit(url).netloc
        try:
            urllib.request.urlopen(f'http://127.0.0.1:{wir_port()}/reconnect?url={host}', timeout=15).read()
        except Exception:
            pass
    for _ in range(8):
        try:
            r = evaluate('location.href', 5)
            if isinstance(r, str) and r.startswith('http'):
                print(json.dumps({'url': r}))
                return
        except Exception:
            pass
        time.sleep(1)
    print(json.dumps({'url': None, 'huom': 'tarkastin ei vielä liittynyt'}))


def cmd_js(args):
    print(json.dumps(evaluate(args[0], float(args[1]) if len(args) > 1 else 30), ensure_ascii=False))


def cmd_mittaa(args):
    path = args[0] if os.path.exists(args[0]) else os.path.join(HERE, 'mittaukset', args[0])
    print(json.dumps(evaluate(open(path).read(), float(args[1]) if len(args) > 1 else 60), ensure_ascii=False))


def cmd_koukku(args):
    """koukku [VALJAS.js ...] [--lataa]: bootstrap.js (+ valjaat) ennen sivun skriptejä; --lataa lataa sivun uudelleen."""
    src = open(os.path.join(HERE, 'bootstrap.js')).read()
    for extra in [a for a in args if not a.startswith('--')]:
        src += '\n' + open(extra).read()
    calls = [('Page.enable', {}), ('Page.setBootstrapScript', {'source': src})]
    if '--lataa' in args:
        calls.append(('Page.reload', {}))
    for method, params in calls:
        r = post('/cmd', json.dumps({'method': method, 'params': params}))
        print(method, 'virhe' if 'error' in r else 'ok')


def cmd_skenaario(args):
    """skenaario TIEDOSTO.js 'PARAMS-JSON' [AIKARAJA]: korvaa __PARAMS__ ja ajaa skenaarion (palauttaa JSON:n)."""
    path = args[0] if os.path.exists(args[0]) else os.path.join(HERE, 'skenaariot', args[0])
    src = open(path).read().replace('__PARAMS__', args[1] if len(args) > 1 else '{}')
    r = evaluate(src, float(args[2]) if len(args) > 2 else 120)
    try:
        r = json.loads(r) if isinstance(r, str) else r
    except ValueError:
        pass
    print(json.dumps(r, ensure_ascii=False))


def cmd_siirry(args):
    path = args[0]
    evaluate(f'setTimeout(()=>{{location.href={json.dumps(path)}}},30) && 1', 5)
    time.sleep(2)
    for _ in range(15):
        try:
            if evaluate('document.readyState', 5) == 'complete':
                break
        except Exception:
            pass
        time.sleep(1)
    print(json.dumps(evaluate('location.pathname + location.search + location.hash', 5)))


def cmd_nappi(args):
    rx, n = json.dumps(args[0]), int(args[1]) if len(args) > 1 else 0
    # Pystysuunnassa osoitepalkki on alhaalla: ruudun y = CSS y + selaimen yläreuna (visualViewport ja safe area).
    expr = (f"(()=>{{const re=new RegExp({rx});const b=[...document.querySelectorAll('button,a,[role=button],[role=tab],summary,input,select,label')]"
            f".filter(e=>re.test((e.getAttribute('aria-label')||e.textContent||e.value||'').trim()))[{n}];if(!b)return null;b.scrollIntoView({{block:'center'}});"
            "const r=b.getBoundingClientRect();return {x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2),w:Math.round(r.width),h:Math.round(r.height),"
            "teksti:(b.getAttribute('aria-label')||b.textContent||b.value||'').trim().replace(/\\s+/g,' ').slice(0,40),pois:!!b.disabled,"
            "ylareuna:Math.round(screen.height-innerHeight>0?(screen.height-innerHeight)/2:0),zoom:visualViewport.scale,leveys:innerWidth}})()")
    print(json.dumps(evaluate(expr, 10), ensure_ascii=False))


def cmd_kuva(args):
    d = current(args)
    sh('xcrun', 'simctl', 'io', d['udid'], 'screenshot', '--type=png', args[0], check=True)
    print(json.dumps({'kuva': os.path.abspath(args[0])}))


def cmd_muisti(args):
    """Laitteen launchd_sim-prosessin jälkeläisistä WebContent-, GPU-, Networking- ja Safari-prosessien RSS (Mt)."""
    d = current(args)
    procs = {}
    for line in sh('ps', '-axo', 'pid=,ppid=,rss=,command=').splitlines():
        pid, ppid, rss, command = line.split(None, 3)
        procs[int(pid)] = (int(ppid), int(rss), command)
    roots = [pid for pid, (_, _, cmd) in procs.items() if 'launchd_sim' in cmd and d['udid'] in cmd]
    def under(pid):
        while pid in procs and pid > 1:
            if pid in roots:
                return True
            pid = procs[pid][0]
        return False
    names = ('com.apple.WebKit.WebContent', 'com.apple.WebKit.GPU', 'com.apple.WebKit.Networking', 'MobileSafari.app/MobileSafari')
    rows = [{'pid': pid, 'rss_mt': round(rss / 1024, 1), 'prosessi': next(n for n in names if n in cmd).split('/')[-1].replace('com.apple.WebKit.', '')}
            for pid, (ppid, rss, cmd) in procs.items() if under(pid) and any(n in cmd for n in names)]
    print(json.dumps({'laite': d['name'], 'aika': time.strftime('%H:%M:%S'), 'prosessit': rows}, ensure_ascii=False))


def cmd_ulkoasu(args):
    d = current(args)
    sh('xcrun', 'simctl', 'ui', d['udid'], 'appearance', args[0], check=True)
    print(json.dumps({'ulkoasu': args[0]}))


def cmd_siivous(args):
    path = os.path.join(STATE, 'prosessit.txt')
    done = []
    if os.path.exists(path):
        for line in open(path):
            kind, ident, *rest = line.split()
            if kind in ('palvelin', 'tarkastin'):
                try:
                    os.killpg(int(ident), signal.SIGTERM)
                    done.append(f'{kind} {ident} pysäytetty')
                except ProcessLookupError:
                    pass
            elif kind == 'simulaattori' and '--sammuta' in args:
                sh('xcrun', 'simctl', 'shutdown', ident)
                done.append(f'simulaattori {ident} sammutettu')
        os.rename(path, path + '.' + time.strftime('%Y%m%d-%H%M%S'))
    print(json.dumps({'siivous': done}, ensure_ascii=False))


if __name__ == '__main__':
    if len(sys.argv) < 2 or sys.argv[1] in ('-h', '--help'):
        print(__doc__)
        sys.exit(0)
    fn = globals().get('cmd_' + sys.argv[1])
    if not fn:
        sys.exit('tuntematon komento: ' + sys.argv[1])
    fn(sys.argv[2:])
