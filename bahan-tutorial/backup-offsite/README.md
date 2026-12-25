# Backup VPS yang tidak bisa dihapus penyerang (restic + rest-server append-only)

Bahan video **"Tutorial Backup Anti Ransomware: Membuat Backup VPS yang Tidak Bisa Dihapus Hacker dengan Restic"**
di kanal YouTube @iTeachSWE. Video ini adalah lanjutan praktik dari video tentang ransomware Biznet Gio
(backup ikut terkunci karena bisa dijangkau dengan akun yang sama).

## Susunannya

```
server toko (situs + database)  ── restic, HTTPS ──>  gudang (rest-server --append-only)
        boleh MENGIRIM backup baru                    menolak semua penghapusan dari jaringan
        tidak bisa menghapus apa pun                  backup lama dirapikan dari dalam gudang sendiri
```

Walaupun penyerang sudah menjadi root di server toko dan membaca semua password, permintaan hapusnya dijawab
gudang dengan `403 Forbidden`. Hasil percobaan lengkapnya ada di video dan di [PERINTAH.md](PERINTAH.md) bagian 7.

## Isi folder

| File | Dipasang di | Fungsi |
|---|---|---|
| [`gudang/rest-server.service`](gudang/rest-server.service) | gudang, `/etc/systemd/system/` | layanan rest-server dengan `--append-only`, `--private-repos`, TLS, dan pengaman systemd |
| [`gudang/rapikan-gudang.sh`](gudang/rapikan-gudang.sh) | gudang, `/usr/local/sbin/` | `forget --prune` (7 harian, 4 mingguan, 6 bulanan) + `check` 10%, lalu kembalikan pemilik file |
| [`gudang/rapikan-gudang.service`](gudang/rapikan-gudang.service), [`.timer`](gudang/rapikan-gudang.timer) | gudang | menjalankan skrip rapikan setiap Minggu pukul 04.00 |
| [`toko/toko.env`](toko/toko.env) | toko, `/etc/restic/` (chmod 600) | alamat gudang, akun, lokasi kunci repositori, sertifikat gudang |
| [`toko/backup-toko.sh`](toko/backup-toko.sh) | toko, `/usr/local/sbin/` | backup folder situs, database lewat `--stdin-from-command`, `check` 5% |
| [`toko/backup-toko.service`](toko/backup-toko.service), [`.timer`](toko/backup-toko.timer) | toko | backup setiap hari pukul 02.00 dengan prioritas rendah |
| [`latihan/siapkan-toko.sh`](latihan/siapkan-toko.sh) | toko (VPS latihan) | membuat situs dan database contoh berisi tiga pesanan |
| [`latihan/ransomware_tiruan.sh`](latihan/ransomware_tiruan.sh) | toko (VPS latihan) | ransomware PURA-PURA untuk latihan pemulihan |
| [`PERINTAH.md`](PERINTAH.md) | | semua perintah, urut seperti di video |

## Versi yang diuji

- Ubuntu 24.04 (dua VPS tiruan berupa kontainer Docker di satu komputer, perintahnya sama dengan VPS sungguhan)
- restic 0.18.1 dan rest-server 0.14.0, biner resmi dari halaman rilis GitHub masing-masing, checksum dicocokkan

## Peringatan

- `latihan/ransomware_tiruan.sh` hanya mau berjalan di folder yang berisi file penanda `.latihan-backup`
  (dibuat oleh `siapkan-toko.sh`). Tetap jalankan hanya di VPS latihan, jangan di server produksi.
- Password dan kunci yang tampil di video hanya contoh dari mesin uji yang sudah dihapus. Buat milikmu sendiri.
- **Simpan salinan kunci repositori di luar server** (password manager atau kertas di brankas). Tanpa kunci itu,
  backup di gudang tidak bisa dibuka oleh siapa pun.
- Append-only tidak berguna bila penyerang bisa masuk ke mesin gudang. Pakai kunci SSH yang berbeda dan jangan simpan
  akses login gudang di server toko.

## Lisensi

MIT, lihat [LICENSE](LICENSE).
