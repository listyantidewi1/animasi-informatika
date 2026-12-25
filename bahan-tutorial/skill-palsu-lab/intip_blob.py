#!/usr/bin/env python3
"""Membuka blob base64 + raw deflate di sebuah berkas JavaScript TANPA menjalankannya, lalu menampilkan isinya.
Pemakaian: python3 intip_blob.py BERKAS.js"""
import base64, json, re, sys, zlib
teks = open(sys.argv[1], encoding="utf-8", errors="replace").read()
m = re.search(r"'([A-Za-z0-9+/=]{200,})'", teks)
if not m: sys.exit("Tidak ada blob base64 panjang di berkas ini.")
mentah = zlib.decompress(base64.b64decode(m.group(1)), -15)
print(f"Blob: {len(m.group(1))} karakter base64 -> {len(mentah)} byte setelah dibuka (raw deflate)")
try:
    isi = json.loads(mentah)
    print("Kunci JSON:", ", ".join(isi))
    for k, v in isi.items():
        print(f"\n--- {k} ---\n{str(v).strip()}")
except ValueError:
    print(mentah.decode(errors="replace"))
