#!/usr/bin/env bash
# /usr/local/sbin/rapikan-gudang.sh  (di mesin GUDANG, dijalankan root)
# Menghapus snapshot lama sesuai aturan simpan, langsung dari disk gudang.
# Penghapusan HANYA terjadi di sini, bukan di server toko, karena rest-server menolak semua
# permintaan hapus yang datang lewat jaringan (append-only).
set -euo pipefail

REPO=/srv/restic/toko
export RESTIC_PASSWORD_FILE=/root/kunci-repo-toko

# Simpan 7 harian, 4 mingguan, dan 6 bulanan. Ransomware sering diam berminggu-minggu
# sebelum menyerang, jadi snapshot bulanan adalah jaring pengaman terakhir.
restic -r "$REPO" forget --keep-daily 7 --keep-weekly 4 --keep-monthly 6 --prune

# Baca ulang 10% isi gudang untuk memastikan data tidak rusak.
restic -r "$REPO" check --read-data-subset=10%

# restic dijalankan sebagai root, jadi kembalikan pemilik file ke akun restic
# supaya rest-server tetap bisa membacanya.
chown -R restic:restic "$REPO"
