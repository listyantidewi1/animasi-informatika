#!/usr/bin/env bash
# /usr/local/sbin/backup-toko.sh  (di SERVER TOKO, dijalankan root)
# Backup file situs dan database toko ke gudang. Server ini hanya bisa MENAMBAH backup.
set -euo pipefail
set -a; source /etc/restic/toko.env; set +a

# 1. File situs.
restic backup /var/www/toko --tag situs

# 2. Database. Hasil mysqldump langsung dialirkan ke restic tanpa file sementara.
#    Bila mysqldump gagal, restic ikut gagal, jadi kita tidak menyimpan dump yang setengah jadi.
restic backup --tag database --stdin-filename toko.sql \
    --stdin-from-command -- mysqldump --single-transaction --routines toko

# 3. Baca ulang 5% isi gudang setiap kali backup.
restic check --read-data-subset=5%
