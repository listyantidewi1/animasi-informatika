#!/bin/bash
# bangun_rekam.sh <peserta> <kunci rekam o56|o55|hel>: salin hasil/A/<peserta> ke /tmp/d32/build/<p> (node_modules dari basis), vite build, rekam 30 fps ke /tmp/d32/rek/<kunci>
set -e
P=$1; K=$2; SRC=/home/user/laravel-tiga-bahasa/uji-gratis/d32/hasil/A/$P; B=/tmp/d32/build/$P
rm -rf $B; mkdir -p $B; cp -r $SRC/. $B/; rm -rf $B/node_modules $B/dist; ln -s /tmp/d32/basis/node_modules $B/node_modules
cd $B; npx vite build --logLevel warn 2>&1 | tail -5
rm -rf /tmp/d32/rek/$K; mkdir -p /tmp/d32/rek/$K
NODE_PATH=$(npm root -g) node /tmp/d32/alat/rekam_animasi.mjs $B/dist /tmp/d32/rek/$K 30 2>&1 | tail -3
