# D37 — Serah terima produksi (untuk Antigravity / Claude atau sesi lain)

Video: **"Aplikasi Buatan AI Mudah Dibobol? Kami Meretas Web Hasil Vibe Coding Sendiri, Lalu Menambalnya"**
Kanal @iTeachSWE. Pemilik: Bu Dewi. Cabang git: `antigravity/d37-vibe-coding-aman` (repo `listyantidewi1/animasi-informatika`).
Semua perintah dijalankan dari akar repo kecuali disebut lain. Pola produksi mengikuti D33 & D35 (terminal dari log asli + dokumenter 9 bab).

## Status (perbarui setiap potong selesai)

| Langkah | Status |
|---|---|
| Cek fakta sumber primer | SELESAI — `SUMBER.md` (SUSVIBES CMU ICML 2026, Escape Des 2026, CVE-2025-48757 Matt Palmer, Tenzai Bad Vibes, Veracode Okt 2026, OWASP API Top 10, Supabase Docs, Replit Jul 2025) |
| Lab uji lokal + log terminal asli | SELESAI — `bahan-tutorial/vibe-coding-aman-lab/` (`aplikasi-rentan/`, `aplikasi-aman/`, `cek_keamanan.py`, `README.md`, `PERINTAH.md`) + `uji/jalankan.py` → 5 berkas log asli di `log/b3_siapkan.json` … `log/b7_uji_ulang.json` (`0/7 AMAN` → `7/7 AMAN`) |
| Naskah 58 beat, 9 bab (`buat_script.py` → `script.json`, `naskah.md`) | SELESAI & DISETUJUI BU DEWI (14.872 karakter TTS, perkiraan ±3.272 kredit `eleven_v4_turbo`, ±15,5 menit bicara) |
| Beat `b8_7` "Catatan Bu Dewi" | **OPSIONAL — menunggu bahan Bu Dewi** (20–40 dtk). JANGAN dikarang. Dilewati otomatis oleh `buat_script.py` bila belum diisi. |
| Arahan layar & generator data (`layar37.json`, `buat_data.py`, `tts-kit/suara.json`) | SELESAI dan tervalidasi terhadap `log/*.json` (25 beat layar; dijalankan setelah `timeline.json` siap) |
| Adegan animasi (`kit37.js`, `bab0_4.js`, `bab5_8.js`, `kartu.js`, `sfx.js`) | SELESAI — seluruh 58 beat + 76 isyarat SFX lulus uji jalan Chromium (0 galat JS, 0 frasa tak cocok), desain unik "Meja Inspeksi X-Ray Web" |
| Thumbnail A/B (`thumbnail.js`, `thumbnail_b.js` → `thumbnail.jpg`, `thumbnail_b.jpg`) | SELESAI — sudah dirender & diperiksa visual (tanpa membocorkan hasil) |
| Kerangka Short (`short/script.json`) | SELESAI (memakai 4 beat narasi utama `b0_1`, `b0_2`, `b0_3`, `b4_2` → 0 kredit tambahan; `crops` disesuaikan setelah `timeline.json` siap) |
| Narasi ElevenLabs (Pratama, `eleven_v4_turbo`) | **MENUNGGU `ELEVENLABS_API_KEY`** — izin produksi sudah disetujui Bu Dewi (`ya produksi videonya`), siap langsung dijalankan begitu kunci tersedia |
| `data37.js`, `cek_dok.py`, `sfx_dok.py`, `musik_dok.py`, render penuh + Short, finalisasi `youtube.md` | BELUM (dijalankan otomatis berurutan setelah narasi ElevenLabs selesai) |
| Library, Pelacak, jadwal tayang | BELUM — **jangan unggah tanpa persetujuan Bu Dewi** |

## Konsep visual (unik untuk D37, wajib lulus uji tukar)

- **Dunia visual baru: "Meja Inspeksi X-Ray Web"**. Dua lapis yang kontras:
  1. **Lapis depan (tampilan browser terang gading hangat)**: halaman toko **WarungBuku** yang rapi dan tampak aman saat diklik pengguna biasa.
  2. **Lapis belakang (cetak biru X-Ray gelap / paket HTTP & tabel database)**: saat celah dibongkar, lapis browser terkelupas / tergeser seperti pemindaian X-Ray sehingga penonton melihat paket JSON mentah, baris pesanan pelanggan yang tumpah tanpa kunci, dan kunci rahasia di `app.js`.
- **Kait (bab 0)**: toko WarungBuku tampak mulus di browser → terminal mengetik `curl -s http://127.0.0.1:4010/api/pesanan` lalu menekan Enter → **layar membeku** (`tanpaOut: [0]`). Jawaban (data Sinta & Budi tumpah keluar) baru dibuka di `b4_1`–`b4_2`. Jangan bocorkan hasilnya di awal, judul, atau thumbnail.
- **Terminal**: prompt `~/vibe-coding-aman-lab$` (font mono 96 kolom, teks diambil 100% dari `log/*.json` via `data37.js`), label kiri bawah `Salin dari github.com/listyantidewi1/animasi-informatika/blob/main/bahan-tutorial/vibe-coding-aman-lab/<salin>` (sembunyikan bila `salin` = "-").
- **Transisi bab**: freeze frame terakhir ±2,5 dtk, lalu kartu bab ±4 dtk (sudah diatur di `buat_script.py` dengan kartu tab X-Ray `BAB 01`–`BAB 08` di `kartu.js`).
- Jangan memakai logo/merek platform (Supabase, Lovable, Replit, dsb.); semua ilustrasi digambar dengan kode.

## Langkah berikutnya (urut, begitu `ELEVENLABS_API_KEY` tersedia)

1. Bila Bu Dewi mengirim teks `b8_7` (Catatan Bu Dewi), perbarui `episodes/dok/D37/buat_script.py`, lalu jalankan `(cd episodes/dok/D37 && python3 buat_script.py)`.
2. Narasi (izin produksi sudah disetujui Bu Dewi; ±3.272 kredit ElevenLabs):
   ```bash
   python3 episodes/_alat/suara_elevenlabs.py dok/D37 --uji
   python3 episodes/_alat/suara_elevenlabs.py dok/D37
   python3 episodes/_alat/align_dok.py dok/D37
   python3 episodes/_alat/voice.py dok/D37
   ```
   (Hanya membuat MP3 yang belum ada; JANGAN hapus MP3 yang sudah dibayar.)
3. Susun `data37.js` dan masukkan `hold_ketik.json` ke timeline:
   ```bash
   (cd episodes/dok/D37 && python3 buat_data.py && python3 buat_script.py)
   python3 episodes/_alat/voice.py dok/D37
   (cd episodes/dok/D37 && python3 buat_data.py)
   ```
4. Pemeriksaan visual penuh & perbaikan bila ada temuan:
   ```bash
   python3 episodes/_alat/cek_dok.py dok/D37
   python3 episodes/_alat/preview.py dok/D37 b0_1 b0_2 b0_3 b1_3 b2_5 b4_2 b4_7 b5_5 b6_5 b7_6 b8_6 b8_8
   ```
5. Efek suara + musik: `python3 episodes/_alat/sfx_dok.py dok/D37` lalu `python3 episodes/_alat/musik_dok.py dok/D37`.
6. Render penuh 1080p: `python3 episodes/_alat/render.py dok/D37 --suara --seg=N` (N=0..8, paralel 3 proses), lalu `--lanjut`, plus `lembar_kontak.py dok/D37`.
7. Short (0 kredit baru, salin 4 MP3 + timing dari narasi induk ke `short/suara_in/`), sesuaikan `crops` lewat `render_short.py dok/D37 --frame`, render `render_short.py dok/D37 --suara`, dan lengkapi timestamp bab + layar akhir di `youtube.md`.
8. Commit + push ke PR #76, perbarui `handoff/README.md` di `main`, lalu serahkan tautan/berkas ke Bu Dewi untuk tinjauan sebelum merge dan penjadwalan tayang.

## Riwayat

- 26 Des 2026 ±08.26 WIB (Antigravity): riset sumber primer (`SUMBER.md`), lab lokal WarungBuku (`bahan-tutorial/vibe-coding-aman-lab/`), 5 log uji asli (`log/*.json`), naskah 58 beat (`buat_script.py`, `script.json`, `naskah.md`), arahan layar (`layar37.json`, `buat_data.py`), dan draf `youtube.md` selesai (PR #76).
- 26 Des 2026 ±09.08 WIB (Antigravity): Bu Dewi menyetujui produksi D37. Mesin gambar unik `kit37.js` ("Meja Inspeksi X-Ray Web"), adegan `bab0_4.js`, `bab5_8.js`, kartu bab `kartu.js`, isyarat `sfx.js`, thumbnail A/B (`thumbnail.jpg`, `thumbnail_b.jpg`), dan kerangka Short (`short/script.json`) selesai dibuat dan lulus uji jalan 58 beat di Chromium (0 galat, 0 frasa meleset). Siap menjalankan narasi ElevenLabs begitu `ELEVENLABS_API_KEY` terpasang.
