#!/usr/bin/env python3
"""SIM-225: staattinen testipalvelin simulaattorikokeisiin (Range-pyynnöt, ei välimuistia, valittava juuri).

  palvelin.py PORTTI HAKEMISTO

Juurihakemiston voi vaihtaa kesken ajon (sama origin, SIM-7:n versionvaihdot): anna HAKEMISTOksi symbolinen linkki
ja vaihda linkin kohde (ln -sfn); polku ratkaistaan jokaisessa pyynnössä. Cloudflaren otsakkeita (_headers, Functions) ei
jäljitellä: niistä riippuvat havainnot (välimuisti, BFCache-otsakkeet) on varmennettava esikatselussa tai tuotannossa.
"""
import os
import re
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from socket import SOMAXCONN

PORT = int(sys.argv[1])
ROOT = os.path.abspath(sys.argv[2])


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=os.path.realpath(ROOT), **kwargs)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        self.send_header('Accept-Ranges', 'bytes')
        super().end_headers()

    def send_head(self):
        range_header = self.headers.get('Range')
        path = self.translate_path(self.path)
        if not range_header or os.path.isdir(path) or not os.path.exists(path):
            return super().send_head()
        m = re.match(r'bytes=(\d*)-(\d*)', range_header)
        size = os.path.getsize(path)
        start = int(m.group(1)) if m and m.group(1) else 0
        end = int(m.group(2)) if m and m.group(2) else size - 1
        if m and not m.group(1) and m.group(2):
            start, end = size - int(m.group(2)), size - 1
        end = min(end, size - 1)
        if start > end:
            self.send_error(416)
            return None
        f = open(path, 'rb')
        f.seek(start)
        self.send_response(206)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.send_header('Content-Length', str(end - start + 1))
        self.end_headers()
        self._range_left = end - start + 1
        return f

    def copyfile(self, source, outputfile):
        left = getattr(self, '_range_left', None)
        if left is None:
            return super().copyfile(source, outputfile)
        while left > 0:
            chunk = source.read(min(65536, left))
            if not chunk:
                break
            outputfile.write(chunk)
            left -= len(chunk)

    def log_message(self, fmt, *args):
        sys.stderr.write('%s %s\n' % (self.log_date_time_string(), fmt % args))


class Server(ThreadingHTTPServer):
    request_queue_size = SOMAXCONN
    daemon_threads = True


if __name__ == '__main__':
    with Server(('127.0.0.1', PORT), Handler) as server:
        server.serve_forever()
