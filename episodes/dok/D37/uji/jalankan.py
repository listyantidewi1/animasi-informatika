#!/usr/bin/env python3
"""Uji nyata D37 pada lab lokal WarungBuku (127.0.0.1:4010 rentan, 127.0.0.1:4011 aman).
Merekam keluaran terminal ASLI ke ../log/<bab>.json.
Pemakaian (dari folder ini): python3 jalankan.py
"""
import json
import os
import shutil
import subprocess
import sys
import time
import urllib.request

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
LAB = os.path.join(REPO, "bahan-tutorial", "vibe-coding-aman-lab")
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "log")
WORK = "/tmp/d37-lab/vibe-coding-aman-lab"
os.makedirs(OUT, exist_ok=True)


def siapkan_work():
    shutil.rmtree("/tmp/d37-lab", ignore_errors=True)
    shutil.copytree(LAB, WORK, ignore=shutil.ignore_patterns("__pycache__"))


def tunggu_server(url, timeout=5.0):
    t0 = time.time()
    while time.time() - t0 < timeout:
        try:
            with urllib.request.urlopen(url, timeout=1) as r:
                if r.status == 200:
                    return
        except Exception:
            time.sleep(0.1)
    raise RuntimeError(f"Server tidak kunjung siap di {url}")


def sh(cmd, cwd=WORK, env_extra=None):
    env = os.environ.copy()
    env.update({"COLUMNS": "96", "TERM": "dumb", "LC_ALL": "C.UTF-8"})
    if env_extra:
        env.update(env_extra)
    p = subprocess.run(["bash", "-c", cmd], cwd=cwd, env=env, capture_output=True, text=True)
    return p.stdout + p.stderr, p.returncode


def rekam(nama, langkah, env_extra=None):
    hasil = []
    for cwd_tampil, cmd in langkah:
        out, rc = sh(cmd, cwd=WORK, env_extra=env_extra)
        hasil.append({
            "jenis": "perintah",
            "mesin": "laptop",
            "cwd": cwd_tampil,
            "cmd": cmd,
            "out": out,
            "rc": rc,
            "t": time.strftime("%H:%M:%S"),
        })
        print(f"[{nama}] {cwd_tampil}$ {cmd}\n{out}(rc={rc})\n", flush=True)
    with open(os.path.join(OUT, f"{nama}.json"), "w", encoding="utf-8") as f:
        json.dump(hasil, f, ensure_ascii=False, indent=1)
    return hasil


def main():
    siapkan_work()

    # Jalankan aplikasi-rentan di port 4010
    srv_rentan = subprocess.Popen(
        ["node", "aplikasi-rentan/server.js"],
        cwd=WORK,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
    )
    try:
        tunggu_server("http://127.0.0.1:4010/api/katalog")

        # Bab 3: struktur lab & pemakaian normal sebagai Budi
        rekam("b3_siapkan", [
            ("~/vibe-coding-aman-lab", "find aplikasi-rentan -maxdepth 2 -type f | sort"),
            ("~/vibe-coding-aman-lab", "curl -s http://127.0.0.1:4010/api/katalog"),
            ("~/vibe-coding-aman-lab",
             'curl -s -X POST http://127.0.0.1:4010/api/login -H "Content-Type: application/json" '
             '-d \'{"email":"budi@contoh.example","sandi":"budi123"}\''),
        ])

        # Ambil token Budi untuk perintah curl yang mudah disalin penonton
        tok_budi, _ = sh(
            'curl -s -X POST http://127.0.0.1:4010/api/login -H "Content-Type: application/json" '
            '-d \'{"email":"budi@contoh.example","sandi":"budi123"}\' | python3 -c "import sys,json; print(json.load(sys.stdin)[\'token\'])"'
        )
        tok_budi = tok_budi.strip()

        # Bab 4: meretas 4 celah nyata dalam 60 detik
        rekam("b4_retas", [
            # 0: Celah 1A (jawaban kait) - tabel terbuka tanpa login
            ("~/vibe-coding-aman-lab", "curl -s http://127.0.0.1:4010/api/pesanan"),
            # 1: Celah 1B - IDOR: Budi buka pesanan #101 milik Sinta
            ("~/vibe-coding-aman-lab", 'curl -s -H "Authorization: Bearer $TOKEN_BUDI" http://127.0.0.1:4010/api/pesanan/101'),
            # 2: Celah 2 - Kunci admin bocor di kode frontend app.js
            ("~/vibe-coding-aman-lab", "curl -s http://127.0.0.1:4010/app.js | grep -n KUNCI_ADMIN"),
            # 3: Celah 3A - Manipulasi harga jadi Rp1
            ("~/vibe-coding-aman-lab",
             'curl -s -X POST http://127.0.0.1:4010/api/pesanan -H "Content-Type: application/json" '
             '-H "Authorization: Bearer $TOKEN_BUDI" -d \'{"bukuId":1,"jumlah":1,"harga":1}\''),
            # 4: Celah 3B - Jumlah pesanan negatif (-5)
            ("~/vibe-coding-aman-lab",
             'curl -s -X POST http://127.0.0.1:4010/api/pesanan -H "Content-Type: application/json" '
             '-H "Authorization: Bearer $TOKEN_BUDI" -d \'{"bukuId":1,"jumlah":-5}\''),
            # 5: Celah 4A - Ekspor seluruh database memakai kunci bocor
            ("~/vibe-coding-aman-lab", 'curl -s -H "x-admin-key: wb_rahasia_contoh_9941" http://127.0.0.1:4010/api/admin/ekspor | head -n 18'),
            # 6: Celah 4B - Cek header keamanan + 6x login salah tanpa batas
            ("~/vibe-coding-aman-lab",
             "curl -sD - -o /dev/null http://127.0.0.1:4010/ | grep -iE 'HTTP/|content-security|x-frame|x-content-type'"),
            ("~/vibe-coding-aman-lab",
             'for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w "coba-$i: HTTP %{http_code}\\n" '
             '-X POST http://127.0.0.1:4010/api/login -H "Content-Type: application/json" '
             '-d \'{"email":"budi@contoh.example","sandi":"salah"}\'; done'),
        ], env_extra={"TOKEN_BUDI": tok_budi})

        # Bab 5: audit dua lapis pada versi rentan
        rekam("b5_audit", [
            ("~/vibe-coding-aman-lab", "python3 cek_keamanan.py aplikasi-rentan"),
            ("~/vibe-coding-aman-lab", "python3 cek_keamanan.py --uji http://127.0.0.1:4010"),
        ])
    finally:
        srv_rentan.terminate()
        srv_rentan.wait(timeout=5)

    # Bab 6: melihat potongan tambalan kunci di aplikasi-aman
    rekam("b6_tambal", [
        ("~/vibe-coding-aman-lab", "sed -n '99,117p' aplikasi-aman/server.js"),
        ("~/vibe-coding-aman-lab", "cat aplikasi-aman/kebijakan-rls-supabase.sql"),
        ("~/vibe-coding-aman-lab", "cat aplikasi-aman/.gitignore && grep -n KUNCI aplikasi-aman/public/app.js || echo 'bersih: tidak ada kunci di app.js'"),
        ("~/vibe-coding-aman-lab", "sed -n '119,137p' aplikasi-aman/server.js"),
        ("~/vibe-coding-aman-lab", "sed -n '31,36p;139,150p' aplikasi-aman/server.js"),
    ])

    # Jalankan aplikasi-aman di port 4011
    srv_aman = subprocess.Popen(
        ["node", "aplikasi-aman/server.js"],
        cwd=WORK,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
    )
    try:
        tunggu_server("http://127.0.0.1:4011/api/katalog")

        tok_budi_aman, _ = sh(
            'curl -s -X POST http://127.0.0.1:4011/api/login -H "Content-Type: application/json" '
            '-d \'{"email":"budi@contoh.example","sandi":"budi123"}\' | python3 -c "import sys,json; print(json.load(sys.stdin)[\'token\'])"'
        )
        tok_budi_aman = tok_budi_aman.strip()

        # Bab 7: serang ulang versi yang sudah ditambal
        rekam("b7_uji_ulang", [
            # 0: Tabel tanpa login -> 401
            ("~/vibe-coding-aman-lab", "curl -s -i http://127.0.0.1:4011/api/pesanan | head -n 10"),
            # 1: IDOR Budi buka pesanan #101 Sinta -> 403
            ("~/vibe-coding-aman-lab",
             'curl -s -w "HTTP %{http_code}\\n" -H "Authorization: Bearer $TOKEN_BUDI" http://127.0.0.1:4011/api/pesanan/101'),
            # 2: Manipulasi harga=1 (diabaikan server -> tetap 85000) dan jumlah=-5 (-> 400)
            ("~/vibe-coding-aman-lab",
             'curl -s -X POST http://127.0.0.1:4011/api/pesanan -H "Content-Type: application/json" '
             '-H "Authorization: Bearer $TOKEN_BUDI" -d \'{"bukuId":1,"jumlah":1,"harga":1}\''),
            ("~/vibe-coding-aman-lab",
             'curl -s -w "HTTP %{http_code}\\n" -X POST http://127.0.0.1:4011/api/pesanan '
             '-H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN_BUDI" -d \'{"bukuId":1,"jumlah":-5}\''),
            # 3: Endpoint admin sebagai Budi -> 403
            ("~/vibe-coding-aman-lab",
             'curl -s -w "HTTP %{http_code}\\n" -H "Authorization: Bearer $TOKEN_BUDI" http://127.0.0.1:4011/api/admin/ekspor'),
            # 4: Audit statis aplikasi-aman -> 0 temuan
            ("~/vibe-coding-aman-lab", "python3 cek_keamanan.py aplikasi-aman"),
            # 5: Audit dinamis dua akun aplikasi-aman -> 7/7 AMAN
            ("~/vibe-coding-aman-lab", "python3 cek_keamanan.py --uji http://127.0.0.1:4011"),
        ], env_extra={"TOKEN_BUDI": tok_budi_aman})
    finally:
        srv_aman.terminate()
        srv_aman.wait(timeout=5)

    print("SEMUA LOG D37 SELESAI DIREKAM.")


if __name__ == "__main__":
    main()
