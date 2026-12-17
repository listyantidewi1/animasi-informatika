#!/bin/bash
# Rekam semua cuplikan game yang belum ada (idempoten). Dibatasi ke CPU 2-3 supaya rekaman VS Code di CPU 0-1 tidak kehilangan frame.
cd /home/user/kurir-prod/klip
for k in $(cat urutan.txt); do
  [ -s $k.mp4 ] && [ -s ${k}_cam.mp4 ] && continue
  B=$(python3 -c "import json;print(json.load(open('sken/$k.json'))['bab'])")
  taskset -c ${CPU:-2,3} node ../alat/klip.js $B /home/user/kurir-prod/klip/$k sken/$k.json > /tmp/klip_$k.log 2>&1 && cp $k.mp4 ${k}_cam.mp4 && echo "$k selesai $(date +%T)" || echo "$k GAGAL"
done
