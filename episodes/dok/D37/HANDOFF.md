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
| Adegan animasi (`kit37.js`, `bab0_4.js`, `bab5_8.js`, `kartu.js`, `sfx.js`) | SELESAI — seluruh 58 beat + 76 isyarat SFX lulus `cek_dok.py` (0 galat JS, 0 frasa tak cocok; tumpang tindih `b6_8` diperbaiki), desain unik "Meja Inspeksi X-Ray Web" |
| Thumbnail A/B (`thumbnail.js`, `thumbnail_b.js` → `thumbnail.jpg`, `thumbnail_b.jpg`) | SELESAI — sudah dirender & diperiksa visual (tanpa membocorkan hasil) |
| Narasi ElevenLabs (Pratama, `eleven_v4_turbo`) + penyelarasan kata | SELESAI — 58/58 beat (`suara_in/suara/*.mp3`, `suara_in/waktu/*.json`, `narasi.mp3`, `timeline.json`, `data37.js`, `hold_ketik.json`). Total pemakaian kredit: **3.596 kredit** (TTS + alignment; sisa kuota 21.047). JANGAN hapus MP3 yang sudah dibayar. |
| Efek suara & musik (`sfx_dok.py`, `musik_dok.py`) | SELESAI — `sfx.json` + `audio/narration.wav` |
| Render penuh 1080p + takarir + lembar kontak | SELESAI — `video/Informatika_D37_..._suara.mp4` (**18:23**, 1920×1080 30 fps H.264 + AAC 48 kHz stereo, 343 MB) + `video/Informatika_D37_suara.srt` (221 baris) + 9 lembar kontak (`video/kontak/bab0..8.jpg`, diperiksa visual) |
| YouTube Short + takarir + `short/youtube.md` | SELESAI — `video/Short_D37_..._suara.mp4` (**77,4 dtk**, 1080×1920 30 fps, 5,5 MB, **0 kredit ElevenLabs tambahan** dari `b0_1`, `b0_2`, `b0_3`, `b4_2`) + `video/Short_D37_suara.srt` + `short/youtube.md` |
| Metadata YouTube (`youtube.md`) | SELESAI — 3 judul A/B/C (≤100 kar, tanpa spoiler), deskripsi (0 karakter `<`/`>`), 9 timestamp bab (`0:00`–`16:01`), layar akhir mulai `18:03`, sumber primer, atribusi ElevenLabs |
| Library, Pelacak, jadwal tayang | **MENUNGGU TINJAUAN & PERSETUJUAN BU DEWI** — video MP4 berada di VM ini (`episodes/dok/D37/video/`, di-gitignore). **JANGAN unggah atau jadwalkan tanpa persetujuan Bu Dewi.** |

## Konsep visual (unik untuk D37, wajib lulus uji tukar)

- **Dunia visual baru: "Meja Inspeksi X-Ray Web"**. Dua lapis yang kontras:
  1. **Lapis depan (tampilan browser terang gading hangat)**: halaman toko **WarungBuku** yang rapi dan tampak aman saat diklik pengguna biasa.
  2. **Lapis belakang (cetak biru X-Ray gelap / paket HTTP & tabel database)**: saat celah dibongkar, lapis browser terkelupas / tergeser seperti pemindaian X-Ray sehingga penonton melihat paket JSON mentah, baris pesanan pelanggan yang tumpah tanpa kunci, dan kunci rahasia di `app.js`.
- **Kait (bab 0)**: toko WarungBuku tampak mulus di browser → terminal mengetik `curl -s http://127.0.0.1:4010/api/pesanan` lalu menekan Enter → **layar membeku** (`tanpaOut: [0]`). Jawaban (data Sinta & Budi tumpah keluar) baru dibuka di `b4_1`–`b4_2`. Jangan bocorkan hasilnya di awal, judul, atau thumbnail.
- **Terminal**: prompt `~/vibe-coding-aman-lab$` (font mono 96 kolom, teks diambil 100% dari `log/*.json` via `data37.js`), label kiri bawah `Salin dari github.com/listyantidewi1/animasi-informatika/blob/main/bahan-tutorial/vibe-coding-aman-lab/<salin>` (sembunyikan bila `salin` = "-").
- **Transisi bab**: freeze frame terakhir ±2,5 dtk, lalu kartu bab ±4 dtk (sudah diatur di `buat_script.py` dengan kartu tab X-Ray `BAB 01`–`BAB 08` di `kartu.js`).
- Jangan memakai logo/merek platform (Supabase, Lovable, Replit, dsb.); semua ilustrasi digambar dengan kode.

## Langkah berikutnya (setelah tinjauan & keputusan Bu Dewi)

1. Tinjauan Bu Dewi terhadap video utama (**18:23**), Short (**77,4 dtk**), thumbnail A/B, dan PR #77 (`antigravity/d37-animasi-dan-render`).
2. Bila Bu Dewi menambahkan teks **Catatan Bu Dewi** (`b8_7`, 20–40 dtk), cukup buat 1 MP3 untuk `b8_7` (tidak perlu membuat ulang 58 beat lainnya), susun ulang `voice.py` / `musik_dok.py`, lalu render ulang hanya `--seg=8` + `--lanjut`.
3. Merge PR #77 ke `main` (PR #76 yang memuat seluruh lab publik `bahan-tutorial/vibe-coding-aman-lab/` sudah di-merge ke `main`).
4. Salin MP4 utama, `.srt`, Short, thumbnail A/B, `youtube.md`, dan `short/youtube.md` ke Library (atau render ulang cepat di mesin lokal/Claude dari `suara_in/` + `timeline.json` di PR #77), catat di Pelacak (`episodes/D37` + `yt/D37`), lalu tunggu keputusan slot tayang dari Bu Dewi sebelum mengunggah.

## Riwayat

- 26 Des 2026 ±08.26 WIB (Antigravity): riset sumber primer (`SUMBER.md`), lab lokal WarungBuku (`bahan-tutorial/vibe-coding-aman-lab/`), 5 log uji asli (`log/*.json`), naskah 58 beat (`buat_script.py`, `script.json`, `naskah.md`), arahan layar (`layar37.json`, `buat_data.py`), dan draf `youtube.md` selesai (PR #76, sudah di-merge ke `main`).
- 26 Des 2026 ±09.12 WIB (Antigravity): Bu Dewi menyetujui produksi D37. Mesin gambar unik `kit37.js` ("Meja Inspeksi X-Ray Web"), adegan `bab0_4.js`, `bab5_8.js`, kartu bab `kartu.js`, isyarat `sfx.js`, thumbnail A/B (`thumbnail.jpg`, `thumbnail_b.jpg`), dan kerangka Short (`short/script.json`) selesai dibuat (PR #77).
- 26–30 Des 2026 ±18.52 WIB (Antigravity): 58/58 narasi ElevenLabs Pratama + forced alignment selesai (3.596 kredit), `cek_dok.py` lulus (0 galat, 0 frasa tak cocok; tumpang tindih `b6_8` diperbaiki), `sfx_dok.py` + `musik_dok.py` selesai, video utama 1080p (**18:23**, 343 MB) + `.srt` + 9 lembar kontak + YouTube Short (**77,4 dtk**, 5,5 MB, 0 kredit tambahan) + `youtube.md` & `short/youtube.md` final selesai dan di-push ke PR #77. Menunggu tinjauan Bu Dewi & keputusan jadwal tayang.
