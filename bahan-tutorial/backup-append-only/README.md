# Backup yang tidak bisa dihapus (restic + rest-server append-only)

Skrip percobaan dari video **"Ransomware Biznet Gio: Mengapa Backup Ikut Terkunci, dan Cara Membuat Backup yang Tidak Bisa Dihapus"** (D25) di kanal YouTube [I Teach Software Engineering](https://www.youtube.com/@iTeachSWE).

Percobaannya meniru keadaan terburuk: penyerang sudah masuk ke server dan sudah memegang password backup. Ia mencoba menghapus snapshot dengan `restic forget`, tetapi gudang backup berjalan dalam mode **append-only** (hanya boleh menambah), sehingga permintaan hapus ditolak dengan kode `403 Forbidden`. Setelah itu ransomware tiruan "mengunci" file, lalu semuanya dipulihkan utuh dari gudang.

| File | Isi |
|---|---|
| `siapkan.sh` | Membuat folder `toko` berisi tiga file pesanan (63 byte), lalu menyalakan "gudang" `rest-server --append-only` di `127.0.0.1:8000`. |
| `uji.sh` | Menjalankan percobaan lengkap: backup, forget (ditolak), ransomware tiruan, restore, check. |
| `ransomware_tiruan.sh` | Ransomware **pura-pura** yang aman: mengubah isi `pesanan_*.txt` menjadi base64 dan menambah akhiran `.terkunci`. Tidak ada enkripsi dan tidak ada yang dikirim ke mana pun. Skrip menolak bekerja di folder yang berisi file lain. |
| `daftar-periksa-backup.pdf` | Daftar periksa backup satu halaman (versi HTML: `daftar-periksa-backup.html`). |

## 1. Pasang dua program

Di video kami memakai **restic 0.18.1** dan **rest-server 0.14.0** di Linux. Versi yang lebih baru seharusnya juga bisa.

- restic: unduh dari halaman rilis resmi https://github.com/restic/restic/releases, atau lewat pengelola paket (`sudo apt install restic`, `brew install restic`). Perhatikan bahwa versi di repositori distro kadang sudah tua.
- rest-server: unduh dari https://github.com/restic/rest-server/releases (pilih berkas untuk sistem operasimu), ekstrak, lalu pindahkan `rest-server` ke folder yang ada di `PATH`, misalnya `/usr/local/bin`.

Selalu cocokkan checksum SHA256 berkas yang kamu unduh dengan berkas `SHA256SUMS` di halaman rilis yang sama.

Cek pemasangannya:

```bash
restic version
rest-server --version
```

Windows: jalankan skrip ini di WSL (Ubuntu). macOS dan Linux bisa langsung.

## 2. Jalankan percobaan

Terminal pertama (biarkan tetap terbuka):

```bash
bash siapkan.sh
```

Terminal kedua:

```bash
bash uji.sh
```

Keduanya memakai folder `~/uji-backup` secara bawaan. Bila ingin folder lain, berikan folder yang sama ke kedua skrip, misalnya `bash siapkan.sh /tmp/coba` lalu `bash uji.sh /tmp/coba`.

## 3. Yang seharusnya kamu lihat

- Langkah 2 (`restic forget`): muncul pesan berisi `403 Forbidden`, lalu "Jumlah snapshot di gudang sekarang: 1". Perhatikan bahwa `restic forget` tetap keluar dengan kode 0 walaupun penghapusannya ditolak, jadi selalu baca pesannya dan hitung ulang snapshot-nya.
- Langkah 3: file di `toko` berubah menjadi `pesanan_1.txt.terkunci` dan seterusnya.
- Langkah 4: `Summary: Restored 4 files/dirs (63 B)`, lalu isi ketiga pesanan tampil utuh.
- Langkah 5: `no errors were found`.

Bila langkah 1 gagal tersambung ke `127.0.0.1:8000` dan kamu memakai proxy, pastikan `NO_PROXY` berisi `127.0.0.1`. `uji.sh` sudah mengaturnya, tetapi perintah restic yang kamu ketik sendiri juga membutuhkannya.

Untuk mengulang dari awal: matikan `siapkan.sh` dengan Ctrl+C, hapus folder `~/uji-backup`, lalu jalankan lagi.

## 4. Sebelum dipakai sungguhan

Percobaan ini sengaja disederhanakan agar bisa dijalankan di satu laptop. Untuk server sungguhan:

1. Jalankan rest-server di **mesin lain**, dengan akun lain, yang tidak bisa dimasuki dari server utama memakai password atau kunci yang sama.
2. **Jangan memakai `--no-auth`.** Buat pengguna dengan `htpasswd -B -c .htpasswd namapengguna` dan pasang HTTPS (`--tls`), atau letakkan di belakang reverse proxy ber-HTTPS.
3. Tetap pakai `--append-only`. Snapshot lama dihapus (`restic forget --prune`) hanya dari mesin admin terpisah yang terhubung langsung ke penyimpanan gudang, bukan dari server yang di-backup.
4. Tambahkan satu salinan lain di luar lokasi (aturan 3-2-1-1-0: tiga salinan, dua media, satu di luar lokasi, satu tidak bisa diubah atau terputus, nol error saat uji pemulihan).
5. Jadwalkan uji pemulihan, misalnya sebulan sekali. Backup yang belum pernah dipulihkan belum terbukti bisa dipakai.

Mode append-only melindungi dari penghapusan lewat restic. Mode ini tidak melindungi bila penyerang berhasil masuk ke mesin gudangnya sendiri, karena itulah gudang harus terpisah.

## Lisensi

MIT (lihat `LICENSE`). Skrip ini untuk latihan. Kami tidak bertanggung jawab atas kehilangan data akibat pemakaian di luar folder latihan.
