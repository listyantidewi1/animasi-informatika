# cek-tes-coding

Alat kecil dan gratis untuk memeriksa repository **tes coding** (technical test) sebelum kamu menjalankannya. Alat ini dibuat untuk video kanal YouTube **I Teach Software Engineering** tentang tes coding palsu dan kasus 1Password (Desember 2026).

Alat ini **hanya membaca file**. Ia tidak menjalankan `npm`, `composer`, `pip`, atau kode apa pun dari repository yang diperiksa, dan tidak mengirim apa pun ke internet.

Daftar periksa satu halaman (PDF, bahasa Indonesia): [daftar-periksa-tes-coding.pdf](daftar-periksa-tes-coding.pdf).

## Mengapa alat ini dibuat?

Pada 17 Desember 2026, 1Password menerbitkan laporan pembobolan yang berawal dari tes coding palsu. Seorang developer dihubungi "rekruter" lewat LinkedIn, lalu mengerjakan live coding challenge di komputer pribadi. Unduhan tes itu membawa kode penyerang. Dari komputer pribadi, penyerang masuk ke laptop kantor lewat koneksi SSH yang sudah terbuka, mencuri token GitHub CLI, dan lima hari kemudian kodenya berjalan di server produksi selama 24 menit.

Microsoft (Maret 2026) menjelaskan tiga cara yang sering dipakai kampanye wawancara kerja palsu (Contagious Interview) untuk menjalankan kode tanpa disadari:

1. **Script npm** yang berjalan otomatis saat `npm install` (`preinstall`, `install`, `postinstall`, `prepare`).
2. **Task VS Code** dengan `"runOn": "folderOpen"` di `.vscode/tasks.json`.
3. **Perintah tempel**: halaman tes palsu menampilkan error buatan dan "perbaikan cepat" berupa satu baris perintah.

Sumber: [laporan 1Password](https://1password.com/blog) (17 Des 2026) dan Microsoft Security Blog tentang Contagious Interview (11 Mar 2026).

## Cara memakai

Unduh hanya folder alat ini:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/listyantidewi1/animasi-informatika.git
cd animasi-informatika
git sparse-checkout set bahan-tutorial/cek-tes-coding
cd bahan-tutorial/cek-tes-coding
```

Baca dulu isi skripnya sebelum menjalankan. Kebiasaan itulah yang ingin dilatih alat ini.

**Linux dan macOS**

```bash
bash cek-tes-coding.sh ~/Downloads/tes-kerja
```

**Windows (PowerShell)**

```powershell
powershell -ExecutionPolicy Bypass -File .\cek-tes-coding.ps1 C:\Users\kamu\Downloads\tes-kerja
```

Hasilnya diberi tiga label:

| Label | Artinya |
| --- | --- |
| `[BAHAYA]` | Pola yang sering dipakai tes coding palsu. Jangan jalankan dulu, baca bagian itu. |
| `[PERIKSA]` | Belum tentu jahat, misalnya script `prepare` yang wajar. Baca sendiri perintahnya. |
| `[AMAN]` | Pemeriksaan itu tidak menemukan apa-apa. |

Kode keluar `1` bila ada `[BAHAYA]`, `0` bila tidak ada.

Yang diperiksa:

1. `package.json`: script lifecycle npm, script lain yang mengunduh lalu menjalankan kode (`curl ... | sh`, `iex`), dependensi dari URL, git, `file:`, atau `.tgz`, dan `registry` di `.npmrc`.
2. `.vscode/tasks.json` dengan `folderOpen`, dan `.vscode/settings.json` yang menyalakan `task.allowAutomaticTasks`.
3. `.devcontainer`: `initializeCommand` (berjalan di komputermu, bukan di container).
4. `composer.json` (script `post-install-cmd` dan sejenisnya) dan `setup.py`.
5. Pola kode yang sering dipakai untuk menyamarkan pemuat: `eval(`, `atob(`, `base64`, `child_process`, unduhan dari internet. Dua jenis pola atau lebih dalam satu file diberi label BAHAYA.
6. File biner (`.exe`, `.dll`, `.so`, `.node`) di dalam repository.

## Contoh hasil

Pada repository tiruan [`uji/tes-coding-kasir`](uji/tes-coding-kasir):

```
[PERIKSA] package.json: script "preinstall" berjalan otomatis saat npm install.
[BAHAYA]  .vscode/tasks.json: ada task yang berjalan otomatis saat folder dibuka (runOn: folderOpen).
BAHAYA: 1   PERIKSA: 1
```

## Repository dan halaman tiruan untuk latihan

- [`uji/tes-coding-kasir`](uji/tes-coding-kasir): repository tes tiruan dengan script `preinstall` dan task `folderOpen`. Keduanya hanya menulis `halo.txt` dan mencetak peringatan.
- [`uji/halaman-tes-tiruan`](uji/halaman-tes-tiruan): halaman yang teks perintahnya berbeda dengan isi tombol salin.
- [`uji/hasil/HASIL.md`](uji/hasil/HASIL.md): hasil uji kami dengan npm 10.9.9 dan VS Code 1.151.1 (21 Des 2026).

Hasil uji singkat:

- `npm install` menjalankan `preinstall` walaupun proyek tidak punya dependensi. `npm install --ignore-scripts` mencegahnya, tetapi `npm test` dan `npm run ...` tetap menjalankan script.
- VS Code 1.151.1 membuka folder baru langsung dalam Restricted Mode tanpa bertanya. Setelah **Trust**, muncul notifikasi untuk mengizinkan task otomatis di semua folder yang dipercaya. Bila kamu menekan **Allow**, pengaturan `"task.allowAutomaticTasks": "on"` tersimpan untuk semua folder, sehingga repository berikutnya yang kamu percayai langsung menjalankan task-nya tanpa bertanya. Kembalikan ke `"off"` di settings.json pengguna.

## Kalau kamu sudah terlanjur menjalankan tes yang mencurigakan

1. Putuskan komputer itu dari jaringan kantor dan tutup koneksi SSH ke perangkat lain.
2. Dari komputer lain yang bersih, ganti kata sandi dan cabut token (GitHub, cloud, npm), lalu cabut sesi login GitHub (`gh auth status` menunjukkan akun yang masih login).
3. Beri tahu tim keamanan kantor atau kampus.

Alat ini bukan antivirus. Hasil AMAN bukan jaminan repository itu aman, karena penyerang bisa mengganti cara kapan saja. Kerjakan tes coding di tempat terpisah (mesin virtual, Dev Container, atau GitHub Codespaces), bukan di komputer yang menyimpan token kantor.

Lisensi: MIT.
