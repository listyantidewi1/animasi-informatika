#!/bin/bash
# D23 — ubah rekaman gameplay (waktu virtual 30 langkah/detik, dibuat /tmp/rek/rekam.mjs dari repo laravel-tiga-bahasa
# cabang claude/project-thread-5zw1ik, uji-gratis/hasil-gta/<peserta>) menjadi JPEG 960x540 di aset/ (tidak di-commit) + rekam.js.
# Foto uji main waktu nyata (main_panjang) ikut disalin sebagai foto_<peserta>_NN.
set -e
cd "$(dirname "$0")"; SRC=${SRC:-/tmp/rek/final}; FOTO=${FOTO:-/tmp/main/panjang}
mkdir -p aset; rm -f aset/rem_*.jpg aset/foto_*.jpg
JS="{"; sep=""
for k in astra neon fable2 fable; do
  idx=""; for f in $(ls $SRC/$k/*.jpg | sort); do n=$(basename $f .jpg); idx="$idx${idx:+,}$((10#$n))"; done
  python3 - "$SRC/$k" "$k" <<'P'
import sys,glob
from PIL import Image
d,k=sys.argv[1:3]
for f in sorted(glob.glob(d+'/*.jpg')):
    n=f.split('/')[-1][:-4]; Image.open(f).convert('RGB').resize((960,540),Image.BILINEAR).save(f'aset/rem_{k}_{n}.jpg',quality=80)
P
  JS="$JS$sep\"$k\": [$idx]"; sep=", "; echo "$k $(ls aset/rem_${k}_*.jpg | wc -l) bingkai"; done
FL=""; for k in astra fable2; do for f in $FOTO/$k/*.jpg; do n=$(basename $f .jpg | cut -c1-2); cp $f aset/foto_${k}_$n.jpg; FL="$FL${FL:+,}\"foto_${k}_$n\""; done; done
python3 -c "from PIL import Image;Image.open('${CEKF:-/tmp/main/fable2/cek}/08_dua_puluh_detik_kemudian.png').convert('RGB').resize((1280,720)).save('aset/foto_fable2_malam.jpg',quality=85)"; FL="$FL,\"foto_fable2_malam\""
echo "/* D23 — daftar bingkai rekaman gameplay per peserta (nomor langkah 30/detik) dan foto uji main (dibuat siapkan_aset.sh). */
(function (g) { g.Kiko.d23rem = $JS}; g.Kiko.d23foto = [$FL]; })(typeof window !== \"undefined\" ? window : globalThis);" > rekam.js
du -sh aset
