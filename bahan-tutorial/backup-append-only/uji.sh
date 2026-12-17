#!/usr/bin/env bash
# uji.sh: menjalankan percobaan lengkap dari video D25 terhadap gudang yang dinyalakan siapkan.sh.
#   1. restic backup        -> snapshot pertama tersimpan di gudang
#   2. restic forget        -> penyerang (yang tahu password backup) mencoba menghapus snapshot: ditolak 403
#   3. ransomware tiruan    -> isi folder toko "terkunci"
#   4. restic restore       -> file pesanan kembali utuh dari gudang
#   5. restic check         -> gudang diperiksa: "no errors were found"
#
# Pemakaian:  bash uji.sh [folder-uji]        (bawaan: ~/uji-backup, harus sama dengan siapkan.sh)
set -uo pipefail

DIR="${1:-$HOME/uji-backup}"
SINI="$(cd "$(dirname "$0")" && pwd)"
export RESTIC_REPOSITORY="rest:http://127.0.0.1:8000/"
export RESTIC_PASSWORD="${RESTIC_PASSWORD:-rahasia-toko}"
# Supaya proxy (bila ada) tidak ikut campur pada alamat lokal.
export NO_PROXY="127.0.0.1,localhost${NO_PROXY:+,$NO_PROXY}" no_proxy="127.0.0.1,localhost${no_proxy:+,$no_proxy}"

langkah() { printf '\n\033[1;36m== %s ==\033[0m\n' "$1"; }
jumlah_snapshot() { restic snapshots --json 2>/dev/null | grep -o '"short_id":"[^"]*"' | wc -l | tr -d ' '; }

cd "$DIR" || { echo "Folder $DIR tidak ada. Jalankan siapkan.sh dulu." >&2; exit 1; }

langkah "0. Siapkan gudang (sekali saja)"
restic cat config >/dev/null 2>&1 || restic init

langkah "1. Backup pertama"
restic backup toko
ID=$(restic snapshots --json --latest 1 | grep -o '"short_id":"[^"]*"' | head -1 | cut -d'"' -f4)
echo "Snapshot terbaru: $ID"

langkah "2. Penyerang mencoba menghapus snapshot (restic forget)"
restic forget "$ID"
echo "Jumlah snapshot di gudang sekarang: $(jumlah_snapshot)"

langkah "3. Ransomware tiruan mengunci isi toko"
bash "$SINI/ransomware_tiruan.sh" toko
ls toko

langkah "4. Pulihkan dari gudang (restic restore)"
rm -rf pulih
restic restore latest --target pulih
cat pulih/toko/*.txt

langkah "5. Periksa seluruh isi gudang (restic check)"
restic check

langkah "Selesai"
echo "File asli yang sudah pulih ada di: $DIR/pulih/toko"
echo "Untuk mengulang dari awal: matikan siapkan.sh (Ctrl+C), hapus $DIR, lalu jalankan siapkan.sh lagi."
