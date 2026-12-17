# Prompt untuk video "Claude Code Tutorial untuk Pemula"

Salin prompt di bawah ini satu per satu ke Claude Code, sesuai bab di video.
Hasil di laptopmu tidak akan sama persis dengan di video, karena AI menulis jawaban baru setiap kali.
Kode hasil rekaman video ada di folder [`hasil/`](hasil/) sebagai pembanding.

## Bab 2: Memasang Claude Code (PowerShell)

```powershell
irm https://claude.ai/install.ps1 | iex
```

Tutup jendela PowerShell, buka jendela baru, lalu periksa:

```powershell
claude --version
```

Kalau memakai CMD (bukan PowerShell):

```bat
curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd
```

macOS, Linux, atau WSL:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

## Bab 3: Membuat folder proyek dan membuka Claude Code

```powershell
mkdir C:\belajar\warung-bu-tini
cd C:\belajar\warung-bu-tini
claude
```

## Prompt 1 (Bab 4): berkenalan

```text
Halo! Saya baru pertama kali memakai Claude Code. Folder ini masih kosong. Jelaskan dengan singkat apa saja yang bisa kamu lakukan di folder ini, dalam Bahasa Indonesia.
```

## Prompt 2 (Bab 5): minta rencana dulu (mode plan, tekan Shift+Tab sampai muncul "plan mode on")

```text
Saya ingin membuat website satu halaman untuk Warung Bu Tini, warung nasi rumahan di dekat sekolah. Isinya: bagian pembuka berisi nama warung, slogan singkat, dan jam buka (Senin sampai Sabtu, pukul 07.00 sampai 15.00); daftar 6 menu beserta harganya dalam rupiah; alamat warung; dan tombol untuk memesan lewat WhatsApp. Pakai HTML, CSS, dan JavaScript biasa tanpa framework, dalam tiga file: index.html, style.css, dan script.js, supaya bisa dibuka langsung di browser tanpa instalasi apa pun. Tampilannya harus rapi di layar HP. Buat rencananya dulu dan jelaskan dengan bahasa sederhana.
```

## Prompt 3 (Bab 6): membuka hasilnya

```text
Buka index.html di browser.
```

## Prompt 4 (Bab 7): fitur keranjang dan pesan WhatsApp

```text
Tambahkan fitur keranjang pesanan. Setiap menu punya tombol Tambah dan Kurang. Di bagian bawah layar tampil jumlah porsi dan total harga. Tombol Pesan lewat WhatsApp membuka WhatsApp dengan pesan berisi daftar pesanan dan totalnya. Simpan nomor WhatsApp di satu variabel di bagian atas script.js dengan nilai contoh 6280000000000, supaya mudah diganti.
```

## Prompt 5 (Bab 8): memeriksa hasil AI

```text
Sebelum saya pakai, periksa script.js. Apakah total harga tetap benar kalau menu yang sama ditambah lalu dikurangi sampai nol? Apakah tombol Kurang bisa membuat jumlah menjadi minus? Jelaskan temuanmu dengan bahasa sederhana, lalu perbaiki kalau ada yang salah.
```

## Bab 9: catatan proyek CLAUDE.md

```text
/init
```

## Prompt 6 (Bab 10): menyimpan pekerjaan dengan git

```text
Simpan pekerjaan ini dengan git. Buat repository git baru di folder ini, lalu buat commit pertama dengan pesan dalam Bahasa Indonesia.
```

## Prompt 7 (Bab 10): perubahan yang nanti dibatalkan

```text
Ganti semua warna website menjadi ungu neon dengan latar hitam.
```

Lalu batalkan dengan:

```text
/rewind
```

## Bab 11: melihat pemakaian kuota

```text
/usage
```
