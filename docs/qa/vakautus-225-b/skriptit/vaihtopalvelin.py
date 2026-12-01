import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
roots={'main':sys.argv[1],'haara':sys.argv[2]}; cur=['main']
class H(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
    def end_headers(self): self.send_header('Cache-Control','no-store'); super().end_headers()
    def translate_path(self,p): self.directory=roots[cur[0]]; return super().translate_path(p)
    def do_GET(self):
        if self.path.startswith('/__root/'): cur[0]=self.path.split('/')[2]; self.send_response(204); self.end_headers(); return
        super().do_GET()
class T(ThreadingHTTPServer):
    request_queue_size=128
T(('127.0.0.1',8951),H).serve_forever()
