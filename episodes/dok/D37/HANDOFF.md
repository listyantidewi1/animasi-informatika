# D37 — Serah terima produksi (untuk Antigravity / Claude atau sesi lain)

Video: **"Aplikasi Buatan AI Mudah Dibobol? Kami Meretas Web Hasil Vibe Coding Sendiri, Lalu Menambalnya"**
Kanal @iTeachSWE. Pemilik: Bu Dewi. Cabang git: `antigravity/d37-vibe-coding-aman` (repo `listyantidewi1/animasi-informatika`).
Semua perintah dijalankan dari akar repo kecuali disebut lain. Pola produksi mengikuti D33 & D35 (terminal dari log asli + dokumenter 9 bab).

## Status (perbarui setiap potong selesai)

| Langkah | Status |
|---|---|
| Cek fakta sumber primer | SELESAI — `SUMBER.md` (SUSVIBES CMU ICML 2026, Escape Des 2026, CVE-2025-48757 Matt Palmer, Tenzai Bad Vibes, Veracode Okt 2026, OWASP API Top 10, Supabase Docs, Replit Jul 2025) |
| Lab uji lokal + log terminal asli | SELESAI — `bahan-tutorial/vibe-coding-aman-lab/` (`aplikasi-rentan/`, `aplikasi-aman/`, `cek_keamanan.py`, `README.md`, `PERINTAH.md`) + `uji/jalankan.py` → 5 berkas log asli di `log/b3_siapkan.json` … `log/b7_uji_ulang.json` (`0/7 AMAN` → `7/7 AMAN`) |
| Naskah 58 beat, 9 bab (`buat_script.py` → `script.json`, `naskah.md`) | SELESAI (14.872 karakter TTS, perkiraan ±3.272 kredit `eleven_v4_turbo`, ±15,5 menit bicara) — **MENUNGGU PERSETUJUAN BU DEWI** |
| Beat `b8_7` "Catatan Bu Dewi" | **MENUNGGU bahan Bu Dewi** (20–40 dtk). JANGAN dikarang. Dilewati oleh `buat_script.py`. |
| Arahan layar & generator data (`layar37.json`, `buat_data.py`, `tts-kit/suara.json`) | SELESAI dan tervalidasi terhadap `log/*.json` (25 beat layar; dijalankan setelah `timeline.json` siap) |
| Narasi ElevenLabs (Pratama, `eleven_v4_turbo`) | **BELUM** — JANGAN jalankan sebelum Bu Dewi menyetujui naskah & pemakaian ±3.272 kredit ElevenLabs |
| Adegan animasi (`kit37.js`, `bab0_4.js`, `bab5_8.js`, `kartu.js`, `sfx.js`) | BELUM |
| Efek suara, musik, render penuh, Short, thumbnail A/B, finalisasi `youtube.md` | BELUM (draf awal `youtube.md` sudah disiapkan; bab/durasi diisi setelah `timeline.json` jadi) |
| Library, Pelacak, jadwal tayang | BELUM — **jangan unggah tanpa persetujuan Bu Dewi** |

## Konsep visual (unik untuk D37, wajib lulus uji tukar)

- **Dunia visual baru: "Meja Inspeksi X-Ray Web"**. Dua lapis yang kontras:
  1. **Lapis depan (tampilan browser terang gading hangat)**: halaman toko **WarungBuku** yang rapi dan tampak aman saat diklik pengguna biasa.
  2. **Lapis belakang (cetak biru X-Ray gelap / paket HTTP & tabel database)**: saat celah dibongkar, lapis browser terkelupas / tergeser seperti pemindaian X-Ray sehingga penonton melihat paket JSON mentah, baris pesanan pelanggan yang tumpah tanpa kunci, dan kunci rahasia di `app.js`.
- **Kait (bab 0)**: toko WarungBuku tampak mulus di browser → terminal mengetik `curl -s http://127.0.0.1:4010/api/pesanan` lalu menekan Enter → **layar membeku** (`tanpaOut: [0]`). Jawaban (data Sinta & Budi tumpah keluar) baru dibuka di `b4_1`–`b4_2`. Jangan bocorkan hasilnya di awal, judul, atau thumbnail.
- **Terminal**: prompt `~/vibe-coding-aman-lab$` (font mono 96 kolom, teks diambil 100% dari `log/*.json` via `data37.js`), label kiri bawah `Salin dari github.com/listyantidewi1/animasi-informatika/blob/main/bahan-tutorial/vibe-coding-aman-lab/<salin>` (sembunyikan bila `salin` = "-").
- **Transisi bab**: freeze frame terakhir ±2,5 dtk, lalu kartu bab ±4 dtk (sudah diatur di `buat_script.py` dengan kartu bergaya "stempel audit X-Ray").
- Jangan memakai logo/merek platform (Supabase, Lovable, Replit, dsb.); semua ilustrasi digambar dengan kode.

## Langkah berikutnya (urut, setelah Bu Dewi menyetujui naskah + kredit)

1. Bila Bu Dewi menyunting naskah atau mengirim teks `b8_7` (Catatan Bu Dewi), perbarui `episodes/dok/D37/buat_script.py`, lalu jalankan `(cd episodes/dok/D37 && python3 buat_script.py)`.
2. Narasi (setelah izin kredit ElevenLabs ±3.272 kredit):
   ```bash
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
4. Tulis adegan: `kit37.js`, `bab0_4.js`, `bab5_8.js`, `kartu.js`, `sfx.js` (meniru pola `episodes/dok/D35/` dengan identitas visual X-Ray Web milik D37). Periksa frame dengan `preview.py dok/D37 ...` dan `cek_dok.py dok/D37`.
5. Efek suara + musik: `python3 episodes/_alat/sfx_dok.py dok/D37` lalu `python3 episodes/_alat/musik_dok.py dok/D37`.
6. Render: `python3 episodes/_alat/render.py dok/D37 --suara --seg=N` (N=0..8, boleh paralel), lalu `--lanjut`.
7. Short ±60–70 dtk dari potongan narasi (0 kredit baru: kait `b0_1`, `b0_2`, `b4_2`, `b4_7` / `b7_6`), thumbnail A/B (`thumbnail.js`, `thumbnail_b.js` tanpa membocorkan hasil), lengkapi timestamp bab di `youtube.md`.
8. Salin video, `.srt`, Short, thumbnail, `youtube.md` ke Library `vibe-coding-aman/D37/`, catat di Pelacak (`episodes/D37` + `yt/D37`, status siap tanpa `up`), merge PR ke `main` agar tautan GitHub di video hidup, lalu minta Bu Dewi menentukan jadwal tayang.

## Riwayat

- 26 Des 2026 ±08.26 WIB (Antigravity): riset sumber primer (`SUMBER.md`), lab lokal WarungBuku (`bahan-tutorial/vibe-coding-aman-lab/`), 5 log uji asli (`log/*.json`), naskah 58 beat (`buat_script.py`, `script.json`, `naskah.md`), arahan layar (`layar37.json`, `buat_data.py`), dan draf `youtube.md` selesai. Belum memakai kredit ElevenLabs; menunggu persetujuan naskah dari Bu Dewi.
