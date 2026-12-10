#!/bin/bash
# D20 — potong video hasil tugas 5 (animasi 3D, modal 3 USD) dari repo laravel-tiga-bahasa cabang uji-claude-code-gratis
# (uji-gratis/video/T-<model>.mp4, 8 detik) menjadi bingkai JPEG di aset/ (tidak di-commit) + rekam.js (Kiko.d19rem, dipakai L.rem).
set -e
cd "$(dirname "$0")"; SRC=${SRC:-/home/user/laravel-tiga-bahasa/uji-gratis/video}
[ -d "$SRC" ] || { git clone -q -b uji-claude-code-gratis https://github.com/listyantidewi1/laravel-tiga-bahasa.git /tmp/ltb && SRC=/tmp/ltb/uji-gratis/video; }
mkdir -p aset; rm -f aset/rem_*.jpg; JS="{\"fps\": 15"
for m in carbon astra fable; do
  ffmpeg -v error -y -i "$SRC/T-$m.mp4" -vf "fps=15,scale=960:540" -q:v 3 "aset/rem_t_${m}_%03d.jpg"
  n=$(ls aset/rem_t_${m}_*.jpg | wc -l); JS="$JS, \"t_$m\": $n"; echo "t_$m $n bingkai"; done
echo "/* D20 — jumlah bingkai video 3D para peserta (dibuat siapkan_aset.sh). */
(function (g) { g.Kiko.d19rem = $JS}; })(typeof window !== \"undefined\" ? window : globalThis);" > rekam.js
cat rekam.js
