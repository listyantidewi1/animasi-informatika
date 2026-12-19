#!/bin/bash
# D28 — ubah rekaman gameplay Es Teh Ngebut (waktu virtual 30 langkah/detik, dibuat rekam_esteh.mjs dari repo laravel-tiga-bahasa
# cabang claude/project-thread-y3qax9, uji-gratis/d28/hasil/E/<peserta>) menjadi JPEG 960x540 di aset/ (tidak di-commit) + rekam.js.
set -e
cd "$(dirname "$0")"; SRC=${SRC:-/tmp/d28/rek}
mkdir -p aset; rm -f aset/rem_*.jpg
JS="{"; sep=""
for k in ${PESERTA:-helium neon opus fable astra}; do
  [ -d "$SRC/$k" ] || { echo "lewati $k (belum ada rekaman)"; continue; }
  idx=""; for f in $(ls $SRC/$k/*.jpg | sort); do n=$(basename $f .jpg); idx="$idx${idx:+,}$((10#$n))"; done
  python3 - "$SRC/$k" "$k" <<'P'
import sys,glob
from PIL import Image
d,k=sys.argv[1:3]
for f in sorted(glob.glob(d+'/*.jpg')):
    n=f.split('/')[-1][:-4]; Image.open(f).convert('RGB').resize((960,540),Image.BILINEAR).save(f'aset/rem_{k}_{n}.jpg',quality=80)
P
  JS="$JS$sep\"$k\": [$idx]"; sep=", "; echo "$k $(ls aset/rem_${k}_*.jpg | wc -l) bingkai"; done
echo "/* D28 — daftar bingkai rekaman gameplay per peserta (nomor langkah 30/detik), dibuat siapkan_aset.sh. */
(function (g) { g.Kiko.d28rem = $JS}; })(typeof window !== \"undefined\" ? window : globalThis);" > rekam.js
du -sh aset
