#!/usr/bin/env bash
# ransomware_tiruan.sh: ransomware PURA-PURA untuk latihan pemulihan. Aman:
#   - isi setiap file di folder situs diubah menjadi base64 (bukan enkripsi) dan diberi akhiran .terkunci
#   - tabel pesanan di database latihan dikosongkan
#   - tidak ada yang dikirim ke mana pun
# Hanya mau bekerja di /var/www/toko (folder latihan dari tutorial ini).
set -euo pipefail
SITUS=/var/www/toko
[ -f "$SITUS/.latihan-backup" ] || { echo "Ini bukan folder latihan. Berhenti." >&2; exit 1; }

find "$SITUS" -type f ! -name '.latihan-backup' ! -name '*.terkunci' | while read -r f; do
  base64 -w0 "$f" > "$f.terkunci" && rm -f "$f"
done
mysql toko -e "DELETE FROM pesanan;"
printf 'File dan database toko sudah dikunci. Kirim tebusan untuk membukanya.\n' > "$SITUS/BACA-SAYA.txt"
echo "[ransomware tiruan] selesai mengunci $SITUS dan mengosongkan tabel pesanan"
