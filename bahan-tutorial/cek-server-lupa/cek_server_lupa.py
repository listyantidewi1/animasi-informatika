#!/usr/bin/env python3
"""cek_server_lupa.py: mencari server yang terlupakan di daftar subdomain MILIKMU SENDIRI.

Pakai HANYA untuk domain dan server yang kamu kelola, atau yang sudah memberi izin tertulis.
Memindai sistem milik orang lain tanpa izin bisa melanggar hukum (termasuk UU ITE).

Contoh:
  python3 cek_server_lupa.py daftar.txt                 # hanya menandai nama yang mencurigakan
  python3 cek_server_lupa.py daftar.txt --periksa       # juga mengambil header tiap server (HTTPS lalu HTTP)
  python3 cek_server_lupa.py --crtsh domainmu.sch.id    # ambil daftar subdomain dari certificate transparency (crt.sh)
  python3 cek_server_lupa.py contoh_subdomain.txt --periksa --peta peta_lab.json   # lab: server tiruan di komputer sendiri
Hanya memakai pustaka bawaan Python 3.8+.
"""
import argparse, json, re, sys, urllib.request, urllib.error, ssl

KATA_CURIGA = ["staging", "stage", "stg", "dev", "test", "tes", "uji", "coba", "qa", "uat", "demo",
               "lama", "old", "legacy", "backup", "bak", "beta", "sandbox", "tmp", "temp", "admin"]
HEADER_PENTING = ["Server", "X-Powered-By", "X-AspNet-Version"]

def baca_daftar(path):
    with open(path, encoding="utf-8") as f:
        return [b.strip().lower() for b in f if b.strip() and not b.startswith("#")]

def dari_crtsh(domain):
    url = "https://crt.sh/?q=%25." + domain + "&output=json"
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "cek-server-lupa"}), timeout=60) as r:
        data = json.load(r)
    nama = set()
    for baris in data:
        for n in baris.get("name_value", "").split("\n"):
            n = n.strip().lower().lstrip("*.")
            if n.endswith(domain):
                nama.add(n)
    return sorted(nama)

def tanda_nama(host):
    bagian = re.split(r"[.\-_]", host)
    return [k for k in KATA_CURIGA if k in bagian]

def ambil(url):
    ctx = ssl.create_default_context()
    req = urllib.request.Request(url, method="GET", headers={"User-Agent": "cek-server-lupa"})
    opener = urllib.request.build_opener(urllib.request.HTTPSHandler(context=ctx), NoRedirect())
    try:
        r = opener.open(req, timeout=8)
        return r.status, dict(r.headers)
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers)

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None

def periksa(host, peta):
    daftar_url = [peta[host]] if host in peta else ["https://" + host, "http://" + host]
    for url in daftar_url:
        try:
            status, h = ambil(url)
        except Exception as e:
            continue
        return url, status, {k: h.get(k).strip() for k in HEADER_PENTING if h.get(k)}
    return None, None, {}

def catatan(status, header, tanda):
    c = []
    s = " ".join(header.values()).lower()
    if "iis" in s or "asp.net" in s:
        c.append("IIS/ASP.NET: pastikan pembaruan .NET Framework terbaru terpasang")
    if status == 200 and tanda:
        c.append("terbuka tanpa login")
    if status in (401, 403):
        c.append("minta login (baik)")
    if status in (301, 302, 303, 307, 308):
        c.append("dialihkan (cek tujuannya)")
    return c

def main():
    ap = argparse.ArgumentParser(description="Cari server yang terlupakan di daftar subdomain milikmu sendiri.")
    ap.add_argument("daftar", nargs="?", help="file berisi satu nama host per baris")
    ap.add_argument("--crtsh", metavar="DOMAIN", help="ambil daftar subdomain dari crt.sh")
    ap.add_argument("--periksa", action="store_true", help="ambil header dari tiap host")
    ap.add_argument("--peta", help="JSON host -> URL (untuk lab lokal)")
    a = ap.parse_args()
    if not a.daftar and not a.crtsh:
        ap.error("beri file daftar atau --crtsh DOMAIN")
    hosts = dari_crtsh(a.crtsh) if a.crtsh else baca_daftar(a.daftar)
    peta = json.load(open(a.peta)) if a.peta else {}
    print(f"{len(hosts)} host diperiksa\n")
    ditandai = 0
    for host in hosts:
        tanda = tanda_nama(host)
        baris = ("[!] " if tanda else "[ ] ") + host
        if tanda:
            baris += "   <- nama: " + ", ".join(tanda)
        print(baris)
        if a.periksa:
            url, status, header = periksa(host, peta)
            if url is None:
                print("      tidak menjawab")
            else:
                print(f"      status {status}" + "".join(f" | {k}: {v}" for k, v in header.items()))
                cat = catatan(status, header, tanda)
                if cat:
                    print("      catatan: " + "; ".join(cat))
                    if any("IIS" in x or "tanpa login" in x for x in cat):
                        ditandai += 1
    print(f"\nSelesai. {ditandai} server perlu dicek lebih lanjut." if a.periksa else "\nSelesai. Periksa nama bertanda [!] lebih dulu.")

if __name__ == "__main__":
    main()
