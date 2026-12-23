#!/bin/bash
# D32 — siapkan aset/ (tidak di-commit): bingkai film Maling Tempe tiap peserta (direkam rekam_animasi.mjs dari repo laravel-tiga-bahasa
# cabang claude/project-thread-gflg5v, uji-gratis/d32/hasil/A/<peserta>, 30 fps) diperkecil ke 960x540, dan empat gambar soal ronde grafik.
set -e
cd "$(dirname "$0")"; SRC=${SRC:-/tmp/d32/rek}; GRAF=${GRAF:-/home/user/laravel-tiga-bahasa/uji-gratis/d32/grafik-dasar/gambar}
mkdir -p aset; rm -f aset/film_*.jpg
python3 - "$GRAF" <<'P'
import sys, glob
from PIL import Image
for i, f in enumerate(sorted(glob.glob(sys.argv[1] + '/*.png')), 1):
    Image.open(f).convert('RGB').save(f'aset/grafik_{i}.jpg', quality=90)
P
JS="{"; sep=""
for k in ${PESERTA:-o56 o55 hel}; do
  [ -d "$SRC/$k" ] || { echo "lewati $k (belum ada rekaman)"; continue; }
  idx=""; for f in $(ls $SRC/$k/*.jpg | sort); do n=$(basename $f .jpg); idx="$idx${idx:+,}$((10#$n))"; done
  python3 - "$SRC/$k" "$k" <<'P'
import sys, glob
from PIL import Image
d, k = sys.argv[1:3]
for f in sorted(glob.glob(d + '/*.jpg')):
    n = f.split('/')[-1][:-4]; Image.open(f).convert('RGB').resize((960, 540), Image.BILINEAR).save(f'aset/film_{k}_{n}.jpg', quality=82)
P
  JS="$JS$sep\"$k\": [$idx]"; sep=", "; echo "$k $(ls aset/film_${k}_*.jpg | wc -l) bingkai"; done
echo "/* D32 — daftar bingkai film Maling Tempe per peserta (nomor frame 30/detik), dibuat siapkan_aset.sh. */
(function (g) { g.Kiko.d32rem = $JS}; })(typeof window !== \"undefined\" ? window : globalThis);" > rekam.js
du -sh aset
