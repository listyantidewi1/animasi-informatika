#!/usr/bin/env bash
# siapkan.sh: membuat folder "toko" berisi tiga file pesanan (total 63 byte), lalu menjalankan
# rest-server sebagai "gudang" backup dalam mode append-only (hanya boleh menambah, tidak boleh menghapus).
#
# Pemakaian:  bash siapkan.sh [folder-uji]        (bawaan: ~/uji-backup)
# Biarkan terminal ini terbuka, lalu jalankan uji.sh di terminal kedua. Tekan Ctrl+C untuk mematikan gudang.
#
# PENTING: ini hanya latihan di satu komputer. Di dunia nyata, gudang berjalan di mesin LAIN dengan akun LAIN,
# memakai password (htpasswd) dan HTTPS. Jangan pernah memakai --no-auth di jaringan sungguhan.
set -euo pipefail

DIR="${1:-$HOME/uji-backup}"

for prog in restic rest-server; do
  if ! command -v "$prog" >/dev/null 2>&1; then
    echo "Program '$prog' belum terpasang. Lihat README.md bagian 'Pasang dua program'." >&2
    exit 1
  fi
done

mkdir -p "$DIR/toko" "$DIR/gudang"
printf 'pesanan 1: kopi susu\n' > "$DIR/toko/pesanan_1.txt"
printf 'pesanan 2: teh manis\n' > "$DIR/toko/pesanan_2.txt"
printf 'pesanan 3: nasi uduk\n' > "$DIR/toko/pesanan_3.txt"

echo "Folder toko siap: $DIR/toko"
ls -l "$DIR/toko"
echo
echo "Menjalankan gudang (rest-server --append-only) di 127.0.0.1:8000 ..."
echo "Buka terminal kedua, lalu jalankan:  bash uji.sh $DIR"
echo
exec rest-server --path "$DIR/gudang" --append-only --no-auth --listen 127.0.0.1:8000
