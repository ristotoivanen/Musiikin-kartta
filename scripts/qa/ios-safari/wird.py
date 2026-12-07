#!/usr/bin/env python3
"""Pysyvä WebKit Remote Inspector -yhteys iOS-simulaattorin oikeaan Safariin (SIM-225, SIM-1).

- Yhteys simulaattorin webinspectord_sim-sokettiin (binääriplistit, Target.sendMessageToTarget).
  Jos käynnissä on useita simulaattoreita, SIM_UDID valitsee laitteen soketin.
- Pitää yhden tarkastinyhteyden aktiiviseen Safari-välilehteen, jonka osoite sisältää URL-osan,
  ja liittyy uudelleen, kun sivu tai välilehti vaihtuu.
- Kirjaa Console.messageAdded- ja Runtime-virheet JSONL-lokiin.
- HTTP 127.0.0.1:PORT: POST /eval (runko = JS-lauseke, X-Timeout) -> JSON-tulos; POST /cmd {method, params};
  POST /intercept {mode: off|delay|fail|hold|release, delay}; GET /status, /reattach, /reconnect[?url=osa].
Käyttö: wird.py LOKI.jsonl [PORTTI] [URL-osa]
"""
import http.server, json, os, plistlib, socket, struct, subprocess, sys, threading, time, uuid

LOG = sys.argv[1]
PORT = int(sys.argv[2]) if len(sys.argv) > 2 else 8799
URLPART = sys.argv[3] if len(sys.argv) > 3 else 'pages.dev'

def log(obj):
    obj['t'] = round(time.time(), 2)
    obj['ts'] = time.strftime('%H:%M:%S')
    with open(LOG, 'a') as f:
        f.write(json.dumps(obj, ensure_ascii=False) + '\n')

def sock_path():
    """webinspectord_sim-soketti. SIM_UDID valitsee laitteen: soketin kuuntelee laitteen launchd_sim, jonka
    komentorivillä on laitteen hakemisto (.../Devices/<UDID>/...)."""
    out = subprocess.run(['lsof', '-U', '-Fpn'], capture_output=True, text=True).stdout.split('\n')
    found, pid = {}, None
    for x in out:
        if x.startswith('p'):
            pid = x[1:]
        elif x.startswith('n') and x.endswith('webinspectord_sim.socket'):
            cmd = subprocess.run(['ps', '-o', 'command=', '-p', pid], capture_output=True, text=True).stdout
            if 'launchd_sim' in cmd:
                found[x[1:]] = cmd
    udid = os.environ.get('SIM_UDID')
    if udid:
        return next((sock for sock, cmd in found.items() if udid in cmd), None)
    c = sorted(found)
    return c[0] if c else None

def matches(url):
    """URL-osa: alkuun $ = osoitteen on päätyttävä osaan (SIM-225.2: erottaa ...valilehti=uusi ja ...uusib)."""
    url = url or ''
    return url.endswith(URLPART[1:]) if URLPART.startswith('$') else URLPART in url

class Conn:
    def __init__(self):
        self.lock = threading.RLock()
        self.reset()

    def reset(self):
        self.s = None; self.buf = b''; self.apps = {}; self.pages = {}
        self.app = self.page = None; self.target = None; self.url = None
        self.mid = 0; self.waiting = {}; self.conn = str(uuid.uuid4()).upper(); self.sender = None
        self.attached_at = 0

    def connect(self):
        p = sock_path()
        if not p:
            raise RuntimeError('ei sokettia')
        self.s = socket.socket(socket.AF_UNIX, socket.SOCK_STREAM)
        self.s.connect(p)
        self.s.settimeout(0.2)
        self.send('_rpc_reportIdentifier:', {})

    def send(self, sel, arg):
        if self.s is None:
            raise ConnectionError('ei yhteyttä')
        arg = dict(arg); arg['WIRConnectionIdentifierKey'] = self.conn
        data = plistlib.dumps({'__selector': sel, '__argument': arg}, fmt=plistlib.FMT_BINARY)
        self.s.sendall(struct.pack('>I', len(data)) + data)

    def pump(self):
        try:
            chunk = self.s.recv(1 << 20)
            if not chunk:
                raise ConnectionError('suljettu')
            self.buf += chunk
        except socket.timeout:
            pass
        while len(self.buf) >= 4:
            n = struct.unpack('>I', self.buf[:4])[0]
            if len(self.buf) < 4 + n:
                break
            m = plistlib.loads(self.buf[4:4 + n]); self.buf = self.buf[4 + n:]
            self.handle(m)

    def handle(self, m):
        sel = m.get('__selector'); a = m.get('__argument', {})
        if sel == '_rpc_reportConnectedApplicationList:':
            self.apps.update(a.get('WIRApplicationDictionaryKey', {}))
            for app in self.apps:
                self.send('_rpc_forwardGetListing:', {'WIRApplicationIdentifierKey': app})
        elif sel in ('_rpc_applicationConnected:', '_rpc_applicationUpdated:'):
            self.apps[a['WIRApplicationIdentifierKey']] = a
            self.send('_rpc_forwardGetListing:', {'WIRApplicationIdentifierKey': a['WIRApplicationIdentifierKey']})
        elif sel == '_rpc_applicationDisconnected:':
            app = a.get('WIRApplicationIdentifierKey')
            self.apps.pop(app, None)
            self.pages = {k: v for k, v in self.pages.items() if k[0] != app}
            if app == self.app:
                log({'ev': 'app-disconnected', 'app': app}); self.detach()
        elif sel == '_rpc_applicationSentListing:':
            app = a['WIRApplicationIdentifierKey']
            self.pages = {k: v for k, v in self.pages.items() if k[0] != app}
            for k, v in a.get('WIRListingKey', {}).items():
                self.pages[(app, k)] = v
            if self.app == app and (app, str(self.page)) not in self.pages:
                log({'ev': 'page-gone', 'page': self.page}); self.detach()
            cur = self.pages.get((self.app, str(self.page))) if self.app else None
            if cur and cur.get('WIRURLKey') != self.url:
                self.url = cur.get('WIRURLKey'); log({'ev': 'url', 'url': self.url})
        elif sel == '_rpc_applicationSentData:':
            try:
                d = json.loads(a['WIRMessageDataKey'])
            except Exception:
                return
            meth = d.get('method')
            if meth == 'Target.targetCreated':
                ti = d['params']['targetInfo']
                if ti.get('type') == 'page':
                    if not ti.get('isProvisional'):
                        self.target = ti['targetId']; self.enable()
                    log({'ev': 'target-created', 'id': ti['targetId'], 'prov': ti.get('isProvisional')})
            elif meth == 'Target.didCommitProvisionalTarget':
                self.target = d['params']['newTargetId']; log({'ev': 'target-commit', 'id': self.target}); self.enable()
            elif meth == 'Target.targetDestroyed':
                log({'ev': 'target-destroyed', 'id': d['params'].get('targetId'), 'crashed': d['params'].get('crashed')})
            elif meth == 'Target.dispatchMessageFromTarget':
                self.inner(json.loads(d['params']['message']))
            else:
                self.inner(d)

    def inner(self, d):
        if 'id' in d and d['id'] in self.waiting:
            self.waiting[d['id']] = d; return
        meth = d.get('method')
        if meth == 'Network.requestIntercepted':
            rid = d['params']['requestId']; url = d['params'].get('request', {}).get('url', '')
            mode = INTERCEPT.get('mode', 'off')
            log({'ev': 'intercepted', 'url': url[-70:], 'mode': mode})
            if mode == 'fail':
                self.post('Network.interceptRequestWithError', {'requestId': rid, 'errorType': 'General'})
            elif mode == 'delay':
                def later(rid=rid):
                    time.sleep(INTERCEPT.get('delay', 5)); self.post('Network.interceptContinue', {'requestId': rid, 'stage': 'request'})
                    log({'ev': 'intercept-continue', 'url': url[-70:]})
                threading.Thread(target=later, daemon=True).start()
            elif mode == 'hold':
                HELD.append(rid)
            else:
                self.post('Network.interceptContinue', {'requestId': rid, 'stage': 'request'})
            return
        if meth == 'Console.messageAdded':
            msg = d['params']['message']
            st = msg.get('stackTrace')
            if isinstance(st, dict):
                st = st.get('callFrames')
            frame = (st or [{}])[0] if st else {}
            log({'ev': 'console', 'level': msg.get('level'), 'src': msg.get('source'), 'text': str(msg.get('text', ''))[:800],
                 'url': msg.get('url') or frame.get('url'), 'line': msg.get('line') or frame.get('lineNumber'), 'page': self.url})
        elif meth in ('Inspector.targetCrashed',):
            log({'ev': 'crashed', 'page': self.url})
        elif meth == 'Console.messagesCleared':
            log({'ev': 'console-cleared', 'page': self.url})

    def enable(self):
        for meth in ('Console.enable', 'Runtime.enable', 'Inspector.enable'):
            self.post(meth, {})

    def post(self, method, params):
        self.mid += 1; mid = self.mid
        inner = {'id': mid, 'method': method, 'params': params}
        if self.target:
            self.mid += 1
            obj = {'id': self.mid, 'method': 'Target.sendMessageToTarget', 'params': {'targetId': self.target, 'message': json.dumps(inner)}}
        else:
            obj = inner
        pid = int(self.page) if str(self.page).isdigit() else self.page
        self.send('_rpc_forwardSocketData:', {'WIRApplicationIdentifierKey': self.app, 'WIRPageIdentifierKey': pid,
                                              'WIRSenderKey': self.sender, 'WIRSocketDataKey': json.dumps(obj).encode()})
        return mid

    def detach(self):
        self.app = self.page = None; self.target = None; self.url = None

    def choose(self):
        safari = [k for k, v in self.apps.items() if v.get('WIRApplicationBundleIdentifierKey') == 'com.apple.mobilesafari']
        c = [(k, v) for k, v in self.pages.items() if k[0] in safari and matches(v.get('WIRURLKey', ''))]
        if not c:
            return
        # Suosi aktiivista välilehteä, jos tieto on saatavilla, muuten uusinta.
        def pid(x):
            try: return int(x[0][1])
            except Exception: return 0
        k, v = max(c, key=pid)
        if (self.app, str(self.page)) == k:
            return
        self.app, self.page = k[0], k[1]; self.sender = str(uuid.uuid4()).upper(); self.target = None
        self.url = v.get('WIRURLKey')
        pid = int(self.page) if str(self.page).isdigit() else self.page
        self.send('_rpc_forwardSocketSetup:', {'WIRApplicationIdentifierKey': self.app, 'WIRPageIdentifierKey': pid,
                                               'WIRSenderKey': self.sender, 'WIRAutomaticallyPause': False})
        self.attached_at = time.time()
        log({'ev': 'attach', 'page': k[1], 'url': self.url})

    def call(self, method, params, timeout=30):
        with self.lock:
            mid = self.post(method, params); self.waiting[mid] = None
        end = time.time() + timeout
        while time.time() < end:
            if self.waiting.get(mid) is not None:
                return self.waiting.pop(mid)
            time.sleep(0.05)
        self.waiting.pop(mid, None)
        return {'error': 'timeout'}

C = Conn()
INTERCEPT = {'mode': 'off'}
HELD = []

def loop():
    last_list = 0
    while True:
        try:
            if C.s is None:
                C.reset(); C.connect()
            with C.lock:
                C.pump()
                if time.time() - last_list > 2:
                    for app in C.apps:
                        C.send('_rpc_forwardGetListing:', {'WIRApplicationIdentifierKey': app})
                    last_list = time.time()
                if C.app is None:
                    C.choose()
                else:
                    ids = [int(k[1]) for k, v in C.pages.items() if k[0] == C.app and str(k[1]).isdigit() and matches(v.get('WIRURLKey', ''))]
                    if ids and str(C.page).isdigit() and max(ids) > int(C.page):
                        log({'ev': 'switch-newest', 'from': C.page, 'to': max(ids)}); C.detach(); C.choose()
        except Exception as e:
            log({'ev': 'conn-error', 'err': str(e)})
            try:
                C.s and C.s.close()
            except Exception:
                pass
            C.s = None; time.sleep(1)
        time.sleep(0.02)

def evaluate(js, timeout):
    expr = '(async()=>{ const __r = await (async()=>(' + js + '))(); return JSON.stringify(__r === undefined ? null : __r); })()'
    r = C.call('Runtime.evaluate', {'expression': expr, 'includeCommandLineAPI': True}, timeout)
    res = r.get('result', {})
    if 'error' in r:
        return {'__error': r['error']}
    if res.get('wasThrown'):
        return {'__thrown': res.get('result', {}).get('description')}
    oid = res.get('result', {}).get('objectId')
    if not oid:
        return {'__raw': r}
    r = C.call('Runtime.awaitPromise', {'promiseObjectId': oid, 'returnByValue': True}, timeout)
    res = r.get('result', {})
    if 'error' in r:
        return {'__error': r['error']}
    if res.get('wasThrown'):
        return {'__thrown': res.get('result', {}).get('description')}
    v = res.get('result', {}).get('value')
    try:
        return json.loads(v)
    except Exception:
        return {'__raw': r}

class H(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def out(self, obj):
        b = json.dumps(obj, ensure_ascii=False).encode()
        self.send_response(200); self.send_header('Content-Type', 'application/json'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)

    def do_GET(self):
        if self.path.startswith('/status'):
            return self.out({'app': C.app, 'page': C.page, 'target': C.target, 'url': C.url,
                             'pages': {f'{k[0]}/{k[1]}': v.get('WIRURLKey') for k, v in C.pages.items()}})
        if self.path.startswith('/reattach'):
            C.detach(); time.sleep(1.5); return self.out({'url': C.url})
        if self.path.startswith('/reconnect'):
            # Uusi tarkastinyhteys (Safarin uudelleenkäynnistyksen jälkeen). ?url=osa vaihtaa sivusuodattimen.
            global URLPART
            if '?url=' in self.path:
                URLPART = self.path.split('?url=', 1)[1]
            with C.lock:
                try:
                    C.s and C.s.close()
                except Exception:
                    pass
                C.s = None
            log({'ev': 'reconnect', 'urlpart': URLPART})
            time.sleep(3); return self.out({'url': C.url, 'target': C.target, 'urlpart': URLPART})
        self.out({'err': 'tuntematon'})

    def do_POST(self):
        n = int(self.headers.get('Content-Length', 0)); js = self.rfile.read(n).decode()
        if self.path.startswith('/intercept'):
            c = json.loads(js); INTERCEPT.update(c)
            if c.get('mode') == 'release':
                for rid in HELD: C.post('Network.interceptContinue', {'requestId': rid, 'stage': 'request'})
                n = len(HELD); HELD.clear(); return self.out({'released': n})
            return self.out(INTERCEPT)
        if self.path.startswith('/cmd'):
            c = json.loads(js)
            return self.out(C.call(c['method'], c.get('params', {}), float(c.get('timeout', 10))))
        timeout = float(self.headers.get('X-Timeout', '30'))
        if C.target is None:
            time.sleep(1.0)
        self.out(evaluate(js, timeout))

if __name__ == '__main__':
    threading.Thread(target=loop, daemon=True).start()
    http.server.ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
