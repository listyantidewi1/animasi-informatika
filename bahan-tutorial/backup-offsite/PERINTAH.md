# Daftar perintah: backup VPS yang tidak bisa dihapus penyerang

Urutan perintah persis seperti di video. Semua perintah dijalankan sebagai `root`. Ganti alamat IP contoh
(`203.0.113.10` untuk server toko, `203.0.113.20` untuk gudang) dengan alamat VPS-mu.

Kedua server di video menulis nama `gudang` di `/etc/hosts` server toko:

```bash
echo "203.0.113.20 gudang" >> /etc/hosts    # di SERVER TOKO
```

## 1. Rencana: dua server

- **Server toko**: VPS tempat situs dan database berjalan. Di sini dipasang `restic`.
- **Gudang**: VPS lain yang hanya menyimpan backup. Di sini dipasang `rest-server --append-only`.
- Server toko boleh MENGIRIM backup baru, tetapi tidak boleh menghapus atau menimpa backup lama.
- Backup lama dirapikan dari dalam mesin gudang sendiri.

## 2. Menyiapkan gudang

Semua langkah bagian ini dijalankan di **mesin gudang**.

```bash
curl -LO https://github.com/restic/rest-server/releases/download/v0.14.0/rest-server_0.14.0_linux_amd64.tar.gz
```

```bash
curl -LO https://github.com/restic/rest-server/releases/download/v0.14.0/SHA256SUMS
```

```bash
sha256sum --ignore-missing -c SHA256SUMS
```

```bash
tar xzf rest-server_0.14.0_linux_amd64.tar.gz
```

```bash
install -m 755 rest-server_0.14.0_linux_amd64/rest-server /usr/local/bin/
```

```bash
rest-server --version
```

```bash
useradd --system --home-dir /srv/restic --shell /usr/sbin/nologin restic
```

```bash
mkdir -p /srv/restic && chown restic:restic /srv/restic && chmod 700 /srv/restic
```

```bash
mkdir -p /etc/rest-server
```

```bash
openssl rand -base64 18
```

```bash
htpasswd -B -c /etc/rest-server/.htpasswd toko
```

```bash
openssl req -x509 -newkey rsa:3072 -nodes -days 3650 -keyout /etc/rest-server/key.pem -out /etc/rest-server/cert.pem -subj "/CN=gudang" -addext "subjectAltName=DNS:gudang,IP:203.0.113.20"
```

```bash
chown -R root:restic /etc/rest-server && chmod 750 /etc/rest-server && chmod 640 /etc/rest-server/.htpasswd /etc/rest-server/*.pem
```

```bash
ls -la /etc/rest-server
```

```bash
nano /etc/systemd/system/rest-server.service
```
Isi file: [`gudang/rest-server.service`](gudang/rest-server.service). Simpan dengan Ctrl+O, Enter, lalu keluar dengan Ctrl+X.

```bash
systemctl daemon-reload && systemctl enable --now rest-server
```

```bash
systemctl status rest-server --no-pager
```

```bash
ufw allow 22/tcp
```

```bash
ufw allow from 203.0.113.10 to any port 8000 proto tcp
```

```bash
ufw enable
```

```bash
ufw status
```

## 3. Menyiapkan server toko

Langkah bagian ini dijalankan di **server toko**, kecuali yang ditandai.

```bash
curl -LO https://github.com/restic/restic/releases/download/v0.18.1/restic_0.18.1_linux_amd64.bz2
```

```bash
curl -LO https://github.com/restic/restic/releases/download/v0.18.1/SHA256SUMS
```

```bash
sha256sum --ignore-missing -c SHA256SUMS
```

```bash
bunzip2 restic_0.18.1_linux_amd64.bz2
```

```bash
install -m 755 restic_0.18.1_linux_amd64 /usr/local/bin/restic
```

```bash
restic version
```

Data latihan (situs dan database `toko`). Lewati langkah ini di server sungguhan:

```bash
curl -LO https://raw.githubusercontent.com/listyantidewi1/animasi-informatika/main/bahan-tutorial/backup-offsite/latihan/siapkan-toko.sh
```

```bash
bash siapkan-toko.sh
```

```bash
ls -la /var/www/toko
```

```bash
mysql toko -e "SELECT * FROM pesanan"
```

```bash
mkdir -p /etc/restic && chmod 700 /etc/restic
```

```bash
openssl rand -base64 32 > /etc/restic/kunci-repo && chmod 600 /etc/restic/kunci-repo
```

```bash
cat /etc/restic/kunci-repo
```

```bash
curl https://gudang:8000/
```

```bash
openssl s_client -connect gudang:8000 </dev/null 2>/dev/null | openssl x509 > /etc/restic/gudang.pem
```

```bash
openssl x509 -in /etc/restic/gudang.pem -noout -fingerprint -sha256
```

Di **mesin gudang**, bandingkan sidik jarinya. Hasilnya harus sama persis:

```bash
openssl x509 -in /etc/rest-server/cert.pem -noout -fingerprint -sha256
```

```bash
nano /etc/restic/toko.env
```
Isi file: [`toko/toko.env`](toko/toko.env). Simpan dengan Ctrl+O, Enter, lalu keluar dengan Ctrl+X.

Lalu ganti `GANTI-DENGAN-PASSWORD-GUDANG` dengan password gudang dari bagian 2, dan pastikan izinnya 600:

```bash
chmod 600 /etc/restic/toko.env
```

```bash
ls -la /etc/restic
```

```bash
set -a; source /etc/restic/toko.env; set +a
restic init
```

## 4. Backup pertama

Di **server toko** (setelah `set -a; source /etc/restic/toko.env; set +a`):

```bash
restic backup /var/www/toko --tag situs
```

```bash
restic backup --tag database --stdin-filename toko.sql \
    --stdin-from-command -- mysqldump --single-transaction --routines toko
```

```bash
restic snapshots
```

```bash
restic dump latest toko.sql --tag database | grep -A4 INSERT
```

Di **mesin gudang**, lihat isinya (hanya byte acak):

```bash
ls /srv/restic/toko
```

```bash
ls -l /srv/restic/toko/snapshots
```

```bash
od -A n -t x1 -N 48 /srv/restic/toko/snapshots/4c3d*    # ganti 4c3d dengan awalan nama file pertama di daftar tadi
```

## 5. Backup otomatis setiap malam

Di **server toko**:

```bash
nano /usr/local/sbin/backup-toko.sh
```
Isi file: [`toko/backup-toko.sh`](toko/backup-toko.sh). Simpan dengan Ctrl+O, Enter, lalu keluar dengan Ctrl+X.

```bash
nano /etc/systemd/system/backup-toko.service
```
Isi file: [`toko/backup-toko.service`](toko/backup-toko.service). Simpan dengan Ctrl+O, Enter, lalu keluar dengan Ctrl+X.

```bash
nano /etc/systemd/system/backup-toko.timer
```
Isi file: [`toko/backup-toko.timer`](toko/backup-toko.timer). Simpan dengan Ctrl+O, Enter, lalu keluar dengan Ctrl+X.

```bash
chmod 700 /usr/local/sbin/backup-toko.sh
```

```bash
systemctl daemon-reload && systemctl enable --now backup-toko.timer
```

```bash
systemctl list-timers backup-toko.timer --no-pager
```

```bash
systemctl start backup-toko.service
```

```bash
journalctl -u backup-toko.service --no-pager -o cat
```

Bila log menampilkan `unable to open cache`, tambahkan tiga baris ini di bagian `[Service]` file service (sudah ada di file GitHub):

```ini
# systemd tidak mengisi $HOME, jadi beri restic folder cache sendiri.
CacheDirectory=restic
Environment=RESTIC_CACHE_DIR=/var/cache/restic
```

```bash
systemctl daemon-reload && systemctl start backup-toko.service
```

```bash
journalctl -u backup-toko.service --no-pager -o cat -n 22
```

```bash
restic snapshots
```

## 6. Merapikan backup lama dari gudang

Di **mesin gudang**. Unduh restic seperti di bagian 3:

```bash
curl -LO https://github.com/restic/restic/releases/download/v0.18.1/restic_0.18.1_linux_amd64.bz2
curl -LO https://github.com/restic/restic/releases/download/v0.18.1/SHA256SUMS
```

```bash
sha256sum --ignore-missing -c SHA256SUMS && bunzip2 restic_0.18.1_linux_amd64.bz2
install -m 755 restic_0.18.1_linux_amd64 /usr/local/bin/restic && restic version
```

Simpan salinan kunci repositori (dari password manager) dengan izin 600:

```bash
install -m 600 /dev/null /root/kunci-repo-toko
nano /root/kunci-repo-toko
```

Coba dulu tanpa menghapus apa pun:

```bash
restic -r /srv/restic/toko --password-file /root/kunci-repo-toko forget --keep-daily 7 --keep-weekly 4 --keep-monthly 6 --dry-run
```

```bash
nano /usr/local/sbin/rapikan-gudang.sh
```
Isi file: [`gudang/rapikan-gudang.sh`](gudang/rapikan-gudang.sh). Simpan dengan Ctrl+O, Enter, lalu keluar dengan Ctrl+X.

```bash
nano /etc/systemd/system/rapikan-gudang.service
```
Isi file: [`gudang/rapikan-gudang.service`](gudang/rapikan-gudang.service). Simpan dengan Ctrl+O, Enter, lalu keluar dengan Ctrl+X.

```bash
nano /etc/systemd/system/rapikan-gudang.timer
```
Isi file: [`gudang/rapikan-gudang.timer`](gudang/rapikan-gudang.timer). Simpan dengan Ctrl+O, Enter, lalu keluar dengan Ctrl+X.

```bash
chmod 700 /usr/local/sbin/rapikan-gudang.sh
```

```bash
systemctl daemon-reload && systemctl enable --now rapikan-gudang.timer
```

```bash
systemctl start rapikan-gudang.service
```

```bash
journalctl -u rapikan-gudang.service --no-pager -o cat
```

```bash
systemctl list-timers rapikan-gudang.timer --no-pager
```

## 7. Kita serang sendiri

**Hanya di VPS latihan.** Kita berpura-pura menjadi penyerang yang sudah root di server toko.

### Penyerang mencoba menghapus backup

```bash
cat /etc/restic/toko.env
```

```bash
restic snapshots --compact
```

```bash
restic forget --prune $(restic snapshots --json | jq -r ".[].id")
```

```bash
restic snapshots --compact
```

```bash
curl --cacert $RESTIC_CACERT -u "toko:$RESTIC_REST_PASSWORD" -X DELETE -i https://gudang:8000/toko/config
```

```bash
restic check
```

```bash
restic -r rest:https://gudang:8000/situs-lain/ snapshots
```

### Ransomware tiruan

```bash
curl -LO https://raw.githubusercontent.com/listyantidewi1/animasi-informatika/main/bahan-tutorial/backup-offsite/latihan/ransomware_tiruan.sh
```

```bash
bash ransomware_tiruan.sh
```

```bash
ls /var/www/toko && mysql toko -e "SELECT COUNT(*) FROM pesanan"
```

### Jebakan: backup malam ikut menyimpan file terkunci

```bash
systemctl start backup-toko.service    # pukul 02.00, timer berjalan seperti biasa
```

```bash
restic snapshots
```

Di **mesin gudang**, matikan dulu timer rapikan selama insiden:

```bash
systemctl stop rapikan-gudang.timer
```

### Pulihkan dari snapshot SEBELUM serangan

Ganti ID snapshot (`1d6cf2fc`, `a2c0e68e`) dengan ID di daftar snapshot-mu.

```bash
restic ls latest --tag situs
```

```bash
restic ls 1d6cf2fc
```

```bash
restic restore 1d6cf2fc --target /tmp/pulih
```

```bash
rm -rf /var/www/toko && cp -a /tmp/pulih/var/www/toko /var/www/
```

```bash
ls -la /var/www/toko && cat /var/www/toko/tentang.txt
```

```bash
restic dump a2c0e68e toko.sql | mysql toko
```

```bash
mysql toko -e "SELECT * FROM pesanan"
```

Setelah pulih, nyalakan lagi timer rapikan di gudang: `systemctl start rapikan-gudang.timer`.

## 8. Batas dan daftar periksa

- Jangan memakai kunci SSH yang sama untuk server toko dan gudang, dan jangan simpan akses login gudang di server toko.
- Batasi ukuran repositori dengan opsi `--max-size` di rest-server dan pantau ruang disk gudang.
- Tambahkan satu salinan lagi, misalnya `restic copy` ke penyimpanan cloud yang punya fitur object lock.
- Latih pemulihan sebulan sekali, persis seperti bagian 7.
