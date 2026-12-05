#!/usr/bin/env python3
"""Palvele staattista buildia Playwrightin rinnakkaisille selaimille."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from os import getcwd, getpid
from socket import SOMAXCONN
from socketserver import TCPServer
from sys import stderr


class PlaywrightServer(ThreadingHTTPServer):
    # http.serverin oletusjono voi täyttyä selainten ladatessa ensimmäiset varat yhtä aikaa.
    request_queue_size = SOMAXCONN

    def server_bind(self):
        # HTTPServer tekee getfqdn()-käänteishaun ennen listen()-kutsua.
        # Numero-osoitteeseen sidottu paikallispalvelin ei tarvitse nimihakua.
        TCPServer.server_bind(self)
        self.server_name, self.server_port = self.server_address


if __name__ == '__main__':
    address = ('127.0.0.1', 8765)
    print(f'HTTP-palvelin: pid={getpid()}, cwd={getcwd()}, sidotaan {address}', file=stderr, flush=True)
    with PlaywrightServer(address, SimpleHTTPRequestHandler) as server:
        print(f'HTTP-palvelin: kuuntelee {server.server_address}', file=stderr, flush=True)
        server.serve_forever()
