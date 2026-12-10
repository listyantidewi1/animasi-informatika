#!/bin/bash
# D19 — potong video hasil tugas Remotion para peserta (repo laravel-tiga-bahasa cabang uji-claude-code-gratis, uji-gratis/video/*.mp4)
# menjadi bingkai JPEG di aset/ (tidak di-commit) + rekam.js (jumlah bingkai per video, fps khusus per kunci).
# Tugas 2 (intro): <peserta>.mp4, 10 fps 960x540.
# Tugas 3 (kartun) W-<peserta>.mp4 -> k3_*, tugas 4 (penjelas) M-<peserta>.mp4 -> k4_*:
#   klip bergerak (opus, glm) 8 fps 800x450; klip yang hanya tampil sebagai kisi diam (haiku, nf) 1 fps.
set -e
cd "$(dirname "$0")"; SRC=${SRC:-/home/user/laravel-tiga-bahasa/uji-gratis/video}
[ -d "$SRC" ] || { git clone -q -b uji-claude-code-gratis https://github.com/listyantidewi1/laravel-tiga-bahasa.git /tmp/ltb && SRC=/tmp/ltb/uji-gratis/video; }
mkdir -p aset; rm -f aset/rem_*.jpg
JS="{\"fps\": 10"; FK=""
potong() { # kunci berkas fps skala
  ffmpeg -v error -y -i "$2" -vf "fps=$3,scale=$4" -q:v 3 "aset/rem_${1}_%03d.jpg"
  n=$(ls aset/rem_${1}_*.jpg | wc -l); JS="$JS, \"$1\": $n"; echo "$1 $n bingkai ($2)"
  [ "$3" = 10 ] || FK="$FK${FK:+, }\"$1\": $3"; }
for k in claude haiku openrouter-murah openrouter-gratis; do potong "$k" "$SRC/$k.mp4" 10 960:540; done
declare -A NAMA=([opus]=claude [glm]=openrouter-murah [haiku]=haiku [nf]=openrouter-gratis)
for t in 3 4; do P=$([ $t = 3 ] && echo W || echo M)
  for s in opus glm haiku nf; do f="$SRC/$P-${NAMA[$s]}.mp4"; [ -f "$f" ] || f="$SRC/$P-${NAMA[$s]}_salah-nama.mp4"; [ -f "$f" ] || { echo "TIDAK ADA: $f"; continue; }
    case $s in opus|glm) potong "k${t}_$s" "$f" 8 800:450;; *) potong "k${t}_$s" "$f" 1 800:450;; esac; done; done
echo "/* D19 — jumlah bingkai video Remotion para peserta (dibuat siapkan_aset.sh). */
(function (g) { g.Kiko.d19rem = $JS, \"fpsK\": {$FK}}; })(typeof window !== \"undefined\" ? window : globalThis);" > rekam.js
cat rekam.js
