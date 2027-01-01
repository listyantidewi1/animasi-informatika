#!/usr/bin/env python3
"""server_tiruan.py: empat server palsu di komputer sendiri untuk latihan cek_server_lupa.py.
Tidak menyentuh internet. Jalankan, lalu di terminal lain:
  python3 cek_server_lupa.py contoh_subdomain.txt --periksa --peta peta_lab.json
Hentikan dengan Ctrl+C."""
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

SERVER = {
    8001: ("nginx", 200, {}),                                                   # www: situs utama
    8002: ("nginx", 401, {}),                                                   # ppdb: minta login
    8003: ("Microsoft-IIS/10.0", 200, {"X-Powered-By": "ASP.NET", "X-AspNet-Version": "4.0.30319"}),  # staging
    8004: ("Apache/2.4.29 (Ubuntu)", 200, {"X-Powered-By": "PHP/5.6.40"}),       # lama
}

def buat(nama, status, extra):
    class H(BaseHTTPRequestHandler):
        server_version = nama
        sys_version = ""
        def do_GET(self):
            self.send_response(status)
            for k, v in extra.items():
                self.send_header(k, v)
            self.send_header("Content-Type", "text/plain")
            self.end_headers()
            self.wfile.write(b"server tiruan untuk latihan\n")
        def log_message(self, *a):
            pass
    return H

for port, (nama, status, extra) in SERVER.items():
    s = ThreadingHTTPServer(("127.0.0.1", port), buat(nama, status, extra))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    print(f"server tiruan di http://127.0.0.1:{port}  ({nama}, status {status})")
print("Ctrl+C untuk berhenti")
try:
    threading.Event().wait()
except KeyboardInterrupt:
    pass
