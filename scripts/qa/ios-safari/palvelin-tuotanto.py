#!/usr/bin/env python3
"""SIM-225.2: Cloudflare Pages -tuotantoa jäljittelevä testipalvelin versionvaihtokokeisiin.

  palvelin-tuotanto.py PORTTI JUURILINKKI LOKI.jsonl [--valimuisti tuotanto|no-cache]

Juurena on symbolinen linkki, jonka kohde ratkaistaan jokaisessa pyynnössä (sama origin, versio vaihdetaan
kääntämällä linkkiä). Jäljitellyt säännöt luettiin tuotannosta (rinnepelto.com, julkiset HEAD-pyynnöt 7.12.2026):

* `*.html` → 308 osoitteeseen ilman päätettä (kysely säilyy), `index.html` → hakemisto `/`.
* Päätteetön polku palvelee tiedoston `polku.html`, hakemisto `index.html`:n.
* Tuntematon polku: 404.html, jos julkaisussa on; muuten etusivu tilalla 200 (Pagesin SPA-oletus).
* HTML: `Cache-Control: public, max-age=0, must-revalidate`. Muut tiedostot: `public, max-age=14400,
  must-revalidate` (vyöhykkeen Browser Cache TTL, #225 C-1). ETag = sisällön MD5; If-None-Match → 304.
* `/assets/audio/*`: Pages Functionin säännöt (Range/If-Range/416/HEAD, latausotsake, puuttuva → 404 text/plain).

`--valimuisti no-cache` palauttaa SIM-7:n käytöksen (kaikki no-cache). Jokainen pyyntö kirjataan JSON-riville
(aika, versiojuuri, polku, tila, ETag, If-None-Match), jotta lämpimän välimuistin osumat (304 / ei pyyntöä) näkyvät.
"""
import hashlib
import json
import mimetypes
import os
import posixpath
import re
import sys
import threading
import time
import urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from socket import SOMAXCONN

PORT = int(sys.argv[1])
LINK = os.path.abspath(sys.argv[2])
LOG = open(sys.argv[3], 'a')
MODE = sys.argv[sys.argv.index('--valimuisti') + 1] if '--valimuisti' in sys.argv else 'tuotanto'
LOCK = threading.Lock()
ETAGS = {}
mimetypes.add_type('application/javascript', '.js')
mimetypes.add_type('text/css', '.css')
mimetypes.add_type('audio/mpeg', '.mp3')
mimetypes.add_type('audio/mp4', '.m4a')
mimetypes.add_type('application/json', '.json')
mimetypes.add_type('image/svg+xml', '.svg')
mimetypes.add_type('image/webp', '.webp')


def etag_for(path):
    st = os.stat(path)
    key = (path, st.st_mtime_ns, st.st_size, st.st_ino)
    with LOCK:
        if key not in ETAGS:
            h = hashlib.md5()
            with open(path, 'rb') as f:
                for chunk in iter(lambda: f.read(1 << 20), b''):
                    h.update(chunk)
            ETAGS[key] = '"%s"' % h.hexdigest()
        return ETAGS[key]


def parse_range(header, size):
    m = re.match(r'^bytes=(\d*)-(\d*)$', header.strip())
    if not m:
        return None
    a, b = m.groups()
    if a == '' and b == '':
        return None
    if a == '':
        if int(b) == 0:
            return 'invalid'
        start, end = max(0, size - int(b)), size - 1
    else:
        start = int(a)
        end = size - 1 if b == '' else min(int(b), size - 1)
    if start >= size or start > end:
        return 'invalid'
    return start, end


class Handler(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def log_message(self, fmt, *args):
        pass

    def record(self, status, root, extra=None):
        row = {'t': round(time.time(), 3), 'versio': os.path.basename(root), 'metodi': self.command, 'polku': self.path,
               'tila': status, 'inm': self.headers.get('If-None-Match'), 'range': self.headers.get('Range'),
               'ua': (self.headers.get('User-Agent') or '')[:40]}
        if extra:
            row.update(extra)
        with LOCK:
            LOG.write(json.dumps(row, ensure_ascii=False) + '\n')
            LOG.flush()

    def send(self, status, headers, body=b'', root=''):
        self.send_response(status)
        for k, v in headers.items():
            # Pyynnöstä johdettu arvo (Location) ei saa tuoda otsakkeisiin rivinvaihtoja.
            self.send_header(k, v.replace('\r', '').replace('\n', ''))
        if 'Content-Length' not in headers:
            self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        if self.command != 'HEAD' and body:
            self.wfile.write(body)
        self.record(status, root, {'etag': headers.get('ETag')})

    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        root = os.path.realpath(LINK)
        url = urllib.parse.urlsplit(self.path)
        path = posixpath.normpath(urllib.parse.unquote(url.path))
        if url.path.endswith('/') and path != '/':
            path += '/'
        if '..' in path.split('/'):
            return self.send(400, {'Content-Type': 'text/plain'}, b'bad', root)
        query = ('?' + url.query) if url.query else ''
        audio = path.startswith('/assets/audio/')
        if path.endswith('.html') and not audio:
            target = path[:-len('index.html')] if path.endswith('/index.html') or path == '/index.html' else path[:-5]
            return self.send(308, {'Location': (target or '/') + query, 'Cache-Control': 'public, max-age=0, must-revalidate'}, b'', root)
        fs = os.path.normpath(os.path.join(root, path.lstrip('/') + ('index.html' if path.endswith('/') else '')))
        if not fs.startswith(root + os.sep):
            return self.send(400, {'Content-Type': 'text/plain'}, b'bad', root)
        # Pages suosii tiedostoa polku.html saman nimisen hakemiston sijaan (H:ssa riffikaiku/ ja riffikaiku.html,
        # tuotannon /riffikaiku palvelee riffikaiku.html:n, tarkistettu 7.12.2026).
        if not path.endswith('/') and not os.path.isfile(fs) and os.path.isfile(fs + '.html'):
            fs = fs + '.html'
        elif os.path.isdir(fs):
            fs = os.path.join(fs, 'index.html')
        if not os.path.isfile(fs):
            if audio:
                return self.send(404, {'Content-Type': 'text/plain; charset=utf-8'}, 'Tiedostoa ei löydy.'.encode(), root)
            nf = os.path.join(root, '404.html')
            if os.path.isfile(nf):
                fs, status = nf, 404
            else:
                fs, status = os.path.join(root, 'index.html'), 200
        else:
            status = 200
        ctype = mimetypes.guess_type(fs)[0] or 'application/octet-stream'
        if ctype.startswith('text/') or ctype in ('application/javascript', 'application/json', 'image/svg+xml'):
            ctype += '; charset=utf-8'
        html = fs.endswith('.html')
        if MODE == 'no-cache':
            cc = 'no-cache'
        else:
            cc = 'public, max-age=0, must-revalidate' if html else 'public, max-age=14400, must-revalidate'
        tag = etag_for(fs)
        headers = {'Content-Type': ctype, 'Cache-Control': cc, 'ETag': tag}
        inm = self.headers.get('If-None-Match')
        if status == 200 and inm and tag in [x.strip() for x in inm.split(',')]:
            return self.send(304, {'Cache-Control': cc, 'ETag': tag, 'Content-Length': '0'}, b'', root)
        data = open(fs, 'rb').read()
        if audio and status == 200:
            name = os.path.basename(fs)
            if re.match(r'^[a-z0-9-]+-kokonainen\.mp3$', name):
                headers['Content-Disposition'] = f'attachment; filename="{name}"'
            headers['Accept-Ranges'] = 'bytes'
            rng, if_range = self.headers.get('Range'), self.headers.get('If-Range')
            if rng and (not if_range or if_range == tag) and self.command == 'GET':
                parsed = parse_range(rng, len(data))
                if parsed == 'invalid':
                    return self.send(416, {**headers, 'Content-Range': f'bytes */{len(data)}', 'Content-Length': '0'}, b'', root)
                if parsed:
                    s, e = parsed
                    return self.send(206, {**headers, 'Content-Range': f'bytes {s}-{e}/{len(data)}'}, data[s:e + 1], root)
        if self.command == 'HEAD':
            headers['Content-Length'] = str(len(data))
            return self.send(status, headers, b'', root)
        return self.send(status, headers, data, root)


class Server(ThreadingHTTPServer):
    request_queue_size = SOMAXCONN
    daemon_threads = True


if __name__ == '__main__':
    with Server(('127.0.0.1', PORT), Handler) as server:
        server.serve_forever()
