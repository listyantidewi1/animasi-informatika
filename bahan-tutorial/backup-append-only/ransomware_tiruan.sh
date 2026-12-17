#!/usr/bin/env bash
# ransomware_tiruan.sh: ransomware PURA-PURA yang aman, hanya untuk latihan.
# Skrip ini mengubah isi setiap file pesanan_*.txt menjadi teks base64 dan menambahkan akhiran .terkunci,
# sehingga file "tidak bisa dibaca". Tidak ada enkripsi, tidak ada yang dikirim ke mana pun, dan isinya
# bisa dikembalikan dengan:  base64 -d pesanan_1.txt.terkunci
#
# Pemakaian:  bash ransomware_tiruan.sh <folder-toko>
# Demi keamanan, skrip menolak bekerja bila folder berisi file lain selain pesanan_*.txt.
set -euo pipefail

TOKO="${1:?Pemakaian: bash ransomware_tiruan.sh <folder-toko>}"
[ -d "$TOKO" ] || { echo "Folder '$TOKO' tidak ada." >&2; exit 1; }

lain=$(find "$TOKO" -mindepth 1 ! -name 'pesanan_*.txt' | head -1)
if [ -n "$lain" ]; then
  echo "Menolak: '$TOKO' berisi file lain ($lain). Skrip ini hanya untuk folder latihan dari siapkan.sh." >&2
  exit 1
fi

shopt -s nullglob
n=0
for f in "$TOKO"/pesanan_*.txt; do
  base64 "$f" > "$f.terkunci"
  rm "$f"
  n=$((n + 1))
done
echo "$n file pesanan sekarang berakhiran .terkunci (latihan)."
