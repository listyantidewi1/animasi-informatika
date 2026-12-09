#!/bin/bash
# D19 — potong video hasil tugas Remotion para peserta (repo laravel-tiga-bahasa cabang uji-claude-code-gratis, uji-gratis/video/*.mp4)
# menjadi bingkai JPEG di aset/ (tidak di-commit) + rekam.js (jumlah bingkai per video).
set -e
cd "$(dirname "$0")"; SRC=${SRC:-/home/user/laravel-tiga-bahasa/uji-gratis/video}
[ -d "$SRC" ] || { git clone -q -b uji-claude-code-gratis https://github.com/listyantidewi1/laravel-tiga-bahasa.git /tmp/ltb && SRC=/tmp/ltb/uji-gratis/video; }
mkdir -p aset; rm -f aset/rem_*.jpg
FPS=10; JS="{\"fps\": $FPS"
for k in claude haiku openrouter-murah openrouter-gratis; do
  ffmpeg -v error -y -i "$SRC/$k.mp4" -vf "fps=$FPS,scale=960:540" -q:v 3 "aset/rem_${k}_%03d.jpg"
  n=$(ls aset/rem_${k}_*.jpg | wc -l); JS="$JS, \"$k\": $n"; echo "$k $n bingkai"
done
echo "/* D19 — jumlah bingkai video Remotion para peserta (dibuat siapkan_aset.sh). */
(function (g) { g.Kiko.d19rem = $JS}; })(typeof window !== \"undefined\" ? window : globalThis);" > rekam.js
