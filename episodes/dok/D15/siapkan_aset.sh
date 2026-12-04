#!/bin/bash
# Menyiapkan aset/ (TIDAK di-commit) dari Project Files: tangkapan layar esai Andrew Wilkinson (X, 30 Nov 2026; foto profil
# disamarkan, teks esai ditampilkan ulang apa adanya) dan kutipan pendek halaman sumber (The Batch, TechStartups, Forward Future,
# QUASA, Software Improvement Group). Dipakai sebagai kutipan dalam ulasan, sumber disebut di layar (Bu Dewi 4 Des 2026:
# "Tunjukkan esai yang dimaksud"). Ambil ulang: node tangkap_x2.js / tangkap_esai.js / tangkap_web.js (salinan di software-sekarat/).
set -e
SRC=${SRC:-/mnt/project-files/software-sekarat/bahan_asli}
D14T=${D14T:-/mnt/project-files/laravel-rust-go/D14/D14_thumbnail_A.jpg}
cd "$(dirname "$0")"; mkdir -p aset
python3 - "$SRC" "$D14T" <<'PY'
import sys, glob, os
from PIL import Image
src, d14 = sys.argv[1], sys.argv[2]
for f in sorted(glob.glob(src + "/*.png")):
    n = os.path.basename(f)[:-4]; im = Image.open(f).convert("RGB")
    if im.width > 2200: im = im.resize((2200, round(im.height * 2200 / im.width)), Image.LANCZOS)
    im.save(f"aset/{n}.jpg", quality=90)
Image.open(d14).convert("RGB").resize((1280, 720), Image.LANCZOS).save("aset/d14.jpg", quality=90)
print(len(glob.glob("aset/*.jpg")), "berkas")
PY
