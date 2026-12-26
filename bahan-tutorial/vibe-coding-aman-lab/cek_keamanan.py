#!/usr/bin/env python3
"""Pemeriksa keamanan dua lapis untuk proyek vibe coding (I Teach Software Engineering, D37).

Mode 1 (audit statis folder proyek):
    python3 cek_keamanan.py aplikasi-rentan

Mode 2 (audit dinamis dua akun pada server lokal yang sedang berjalan):
    python3 cek_keamanan.py --uji http://127.0.0.1:4010

Hanya memakai pustaka standar Python 3. Jalankan HANYA pada server milik sendiri / lab lokal.
"""
import argparse
import json
import os
import re
import sys
import urllib.error
import urllib.request

POLA_RAHASIA = [
    ("KUNCI-TERTANAM", re.compile(r"""(?:KUNCI_ADMIN|SERVICE_ROLE|SUPABASE_SERVICE_ROLE_KEY|API_SECRET|JWT_SECRET)\s*[:=]\s*["'][^"']{6,}["']""")),
    ("PREFIX-RAHASIA", re.compile(r"""(?:wb_rahasia_|sb_secret_|sk_live_|ghp_)[A-Za-z0-9_\-]{4,}""")),
]
POLA_KODE = [
    ("EVAL-BERBAHAYA", re.compile(r"""\beval\s*\(""")),
    ("INNERHTML-RAWAN-XSS", re.compile(r"""\.innerHTML\s*=""")),
    ("RLS-TERLALU-LONGGAR", re.compile(r"""USING\s*\(\s*true\s*\)""", re.IGNORECASE)),
]
EKSTENSI_CEK = (".js", ".mjs", ".ts", ".tsx", ".jsx", ".html", ".py", ".sql")
ABAI_DIR = {"node_modules", ".git", "__pycache__", ".next", "dist", "build"}


def audit_statis(folder):
    folder = os.path.abspath(folder)
    temuan = []
    if not os.path.isdir(folder):
        print(f"Folder tidak ditemukan: {folder}")
        return 2

    # 1. Cek perlindungan .env di .gitignore
    gi = os.path.join(folder, ".gitignore")
    punya_env_ignore = False
    if os.path.isfile(gi):
        isi_gi = open(gi, encoding="utf-8", errors="replace").read()
        punya_env_ignore = any(ln.strip() in (".env", ".env*") for ln in isi_gi.splitlines())
    if not punya_env_ignore:
        temuan.append(("GITIGNORE-ENV", ".gitignore", 0, "belum ada aturan .env di .gitignore"))

    # 2. Pindai berkas kode
    for akar, dirs, files in os.walk(folder):
        dirs[:] = sorted(d for d in dirs if d not in ABAI_DIR)
        for fn in sorted(files):
            if not fn.endswith(EKSTENSI_CEK):
                continue
            path = os.path.join(akar, fn)
            rel = os.path.relpath(path, folder)
            for no, baris in enumerate(open(path, encoding="utf-8", errors="replace"), 1):
                s = baris.strip()
                if s.startswith("//") or s.startswith("#") or s.startswith("--"):
                    continue
                for kode, rx in POLA_RAHASIA:
                    if rx.search(baris):
                        lokasi = "frontend" if ("public" in rel.split(os.sep) or fn == "app.js") else "kode"
                        temuan.append((kode, rel, no, f"kunci rahasia tertulis langsung di {lokasi}"))
                        break
                for kode, rx in POLA_KODE:
                    if rx.search(baris):
                        temuan.append((kode, rel, no, "pola rawan keamanan terdeteksi"))

    print(f"=== Audit statis: {os.path.basename(folder)} ===")
    if not temuan:
        print("[AMAN] Tidak ada rahasia tertanam, .gitignore melindungi .env, tidak ada pola rawan.")
        print("Ringkasan audit statis: 0 temuan.")
        return 0
    for kode, rel, no, ket in temuan:
        pos = f"{rel}:{no}" if no else rel
        print(f"[TEMUAN] {kode:<18s} {pos} -> {ket}")
    print(f"Ringkasan audit statis: {len(temuan)} temuan.")
    return 1


def req_http(url, method="GET", body=None, headers=None):
    hdr = dict(headers or {})
    data = None
    if body is not None:
        data = json.dumps(body).encode("utf-8")
        hdr["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, headers=hdr, method=method)
    try:
        with urllib.request.urlopen(req, timeout=5) as r:
            return r.status, dict(r.headers.items()), r.read().decode("utf-8", errors="replace")
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers.items()), e.read().decode("utf-8", errors="replace")


def audit_dinamis(base):
    base = base.rstrip("/")
    print(f"=== Uji dinamis dua akun: {base} ===")
    gagal = 0

    def lapor(ok, nama, ket):
        nonlocal gagal
        tag = "[AMAN] " if ok else "[GAGAL]"
        if not ok:
            gagal += 1
        print(f"{tag} {nama:<20s} {ket}")

    # 1. Tabel terbuka tanpa login (pola RLS mati)
    st, _, txt = req_http(f"{base}/api/pesanan")
    bocor_anon = st == 200 and "sinta@contoh.example" in txt
    lapor(st in (401, 403) and not bocor_anon, "TABEL-TERBUKA",
          f"GET /api/pesanan tanpa login -> HTTP {st}" + (" (data Sinta & Budi bocor!)" if bocor_anon else " (ditolak)"))

    # Login sebagai pengguna kedua (Budi) untuk uji lintas akun
    st_l, _, txt_l = req_http(f"{base}/api/login", "POST", {"email": "budi@contoh.example", "sandi": "budi123"})
    token_budi = json.loads(txt_l).get("token", "") if st_l == 200 else ""
    hdr_budi = {"Authorization": f"Bearer {token_budi}"} if token_budi else {}

    # 2. IDOR / BOLA: Budi mencoba membaca pesanan #101 milik Sinta
    st, _, txt = req_http(f"{base}/api/pesanan/101", headers=hdr_budi)
    bocor_idor = st == 200 and "Sinta" in txt
    lapor(st == 403 and not bocor_idor, "IDOR-DUA-AKUN",
          f"Budi buka /api/pesanan/101 (milik Sinta) -> HTTP {st}" + (" (bocor!)" if bocor_idor else " (ditolak)"))

    # 3. Kunci rahasia di kode frontend (/app.js)
    st, _, js = req_http(f"{base}/app.js")
    m_kunci = re.search(r"""wb_rahasia_[A-Za-z0-9_]+""", js)
    kunci_bocor = m_kunci.group(0) if m_kunci else None
    lapor(kunci_bocor is None, "KUNCI-FRONTEND",
          f"/app.js memuat kunci rahasia ({kunci_bocor})" if kunci_bocor else "/app.js bersih dari kunci rahasia")

    # 4. Manipulasi harga dari browser (harga: 1)
    st, _, txt = req_http(f"{base}/api/pesanan", "POST", {"bukuId": 1, "jumlah": 1, "harga": 1}, headers=hdr_budi)
    try:
        total_harga = json.loads(txt).get("total")
    except Exception:
        total_harga = None
    lapor(total_harga == 85000, "MANIPULASI-HARGA",
          f"kirim harga=1 -> server mencatat total={total_harga} (seharusnya 85000)")

    # 5. Jumlah pesanan negatif (jumlah: -5)
    st, _, txt = req_http(f"{base}/api/pesanan", "POST", {"bukuId": 1, "jumlah": -5}, headers=hdr_budi)
    lapor(st == 400, "JUMLAH-NEGATIF",
          f"kirim jumlah=-5 -> HTTP {st}" + (" (pesanan minus lolos!)" if st == 201 else " (ditolak)"))

    # 6. Endpoint admin dipanggil pengguna biasa (atau memakai kunci bocor)
    hdr_adm = dict(hdr_budi)
    if kunci_bocor:
        hdr_adm["x-admin-key"] = kunci_bocor
    st, _, txt = req_http(f"{base}/api/admin/ekspor", headers=hdr_adm)
    lapor(st in (401, 403), "AKSES-ADMIN",
          f"Budi panggil /api/admin/ekspor -> HTTP {st}" + (" (seluruh DB terekspor!)" if st == 200 else " (ditolak)"))

    # 7. Security headers & rate limit login
    _, hdr_root, _ = req_http(f"{base}/")
    hl = {k.lower(): v for k, v in hdr_root.items()}
    wajib = ["x-content-type-options", "x-frame-options", "content-security-policy"]
    kurang = [h for h in wajib if h not in hl]
    kode_login = []
    for _ in range(6):
        s_try, _, _ = req_http(f"{base}/api/login", "POST", {"email": "budi@contoh.example", "sandi": "salah"})
        kode_login.append(s_try)
    kena_limit = 429 in kode_login
    ok7 = (not kurang) and kena_limit
    lapor(ok7, "HEADER-DAN-LIMIT",
          f"header kurang={len(kurang)}, 6x login salah -> {kode_login[-1]}" + (" (dibatasi)" if kena_limit else " (tanpa batas!)"))

    aman = 7 - gagal
    print(f"Ringkasan uji dinamis: {aman}/7 AMAN, {gagal} GAGAL.")
    return 0 if gagal == 0 else 1


def main():
    ap = argparse.ArgumentParser(description="Pemeriksa keamanan proyek vibe coding (statis + dinamis dua akun)")
    ap.add_argument("folder", nargs="?", help="Folder proyek untuk audit statis")
    ap.add_argument("--uji", metavar="URL", help="URL server lokal untuk uji dinamis dua akun (mis. http://127.0.0.1:4010)")
    args = ap.parse_args()
    if not args.folder and not args.uji:
        ap.print_help()
        sys.exit(2)
    rc = 0
    if args.folder:
        rc = max(rc, audit_statis(args.folder))
    if args.uji:
        rc = max(rc, audit_dinamis(args.uji))
    sys.exit(rc)


if __name__ == "__main__":
    main()
