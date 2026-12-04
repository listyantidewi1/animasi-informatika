#!/bin/bash
# Menyiapkan aset/ (tangkapan layar asli halaman Laravel, GitHub, Hacker News, DEV, Rapira; TIDAK di-commit) dari Project Files.
# Dipakai untuk kutipan pendek dalam ulasan, sumber disebut di layar (Bu Dewi 3 Des 2026: "jika ada visual nyata ... disertakan").
# Ambil ulang tangkapannya: node tangkap.js / tangkap2.js / hn.js (salinan di Project Files laravel-rust-go/alat_tangkap/).
set -e
SRC=${SRC:-/mnt/project-files/laravel-rust-go/bahan_asli}
cd "$(dirname "$0")"; mkdir -p aset
python3 - "$SRC" <<'PY'
import sys, glob, os
from PIL import Image
src = sys.argv[1]
for f in sorted(glob.glob(src + "/*.png")):
    n = os.path.basename(f)[:-4]; im = Image.open(f).convert("RGB")
    if im.width > 2200: im = im.resize((2200, round(im.height * 2200 / im.width)), Image.LANCZOS)
    im.save(f"aset/{n}.jpg", quality=90)
print(len(glob.glob("aset/*.jpg")), "berkas")
PY
