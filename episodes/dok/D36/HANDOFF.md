# D36 — Serah terima produksi (untuk Gemini / Antigravity atau sesi lain)

Video: **penipuan tiket konser BTS di Jakarta (GBK, 26, 27, dan 29 Des 2026)**: e-voucher yang barcode-nya sudah ditutup tetapi tetap ditukar orang lain, kenalan yang menjanjikan tiket, jasa titip dan jasa war tiket, lima langkah memeriksa sebelum transfer, dan cara melapor.
Kanal @iTeachSWE. Pemilik: Bu Dewi. Cabang git: `claude/project-thread-tr33o5` (repo `listyantidewi1/animasi-informatika`).
Izin: Bu Dewi meminta video mendesak ini 26 Des 2026 03.39 WIB dan menulis "i trust you. Produce the video" (naskah TIDAK perlu menunggu persetujuan). Izin itu untuk PRODUKSI, bukan untuk menayangkan.
Semua perintah dijalankan dari akar repo kecuali disebut lain. Pola produksi meniru D34 (dokumenter + kartu bab).

## Status (perbarui setiap potong selesai)
| Langkah | Status |
|---|---|
| Cek fakta (media, aturan penukaran resmi, X dan Threads lewat akun Bu Dewi) | SELESAI — `SUMBER.md` (semua angka di naskah harus cocok) |
| Naskah 50 beat, 9 bab (`buat_script.py` → `script.json`) | SELESAI (±10.350 karakter TTS) |
| Beat `b8_1` "Catatan Bu Dewi" | MENUNGGU bahan Bu Dewi (20-40 dtk). JANGAN dikarang. Dilewati oleh `buat_script.py`. |
| Narasi ElevenLabs (Pratama, `eleven_v4_turbo`, `tts-kit/suara.json`) | SELESAI (±2.280 kredit), timeline 13:05 |
| Adegan (`kit36.js`, `bab0_4.js`, `bab5_8.js`, `kartu.js`, `sfx.js`) + sfx + musik | SELESAI, frame diperiksa (`cek_dok.py`) |
| Thumbnail A/B, `youtube.md`, Short 73 dtk (`short/`, potongan narasi, 0 kredit) | SELESAI |
| Render video panjang + .srt | SELESAI (13:05) |
| Library `/mnt/project-files/tiket-bts/D36/`, Pelacak (episodes/D36 + yt/D36), PR | SELESAI (PR #75, tidak wajib merge sebelum tayang). Menunggu keputusan slot tayang dari Bu Dewi + bahan Catatan Bu Dewi |

## Langkah (urut, idempoten)
1. `cd episodes/dok/D36 && python3 buat_script.py` (selalu dari folder D36).
2. Narasi: `python3 episodes/_alat/suara_elevenlabs.py dok/D36` (hanya MP3 yang belum ada; JANGAN hapus MP3 yang sudah dibayar), `python3 episodes/_alat/align_dok.py dok/D36`, `python3 episodes/_alat/voice.py dok/D36`.
3. Periksa frame: `python3 episodes/_alat/preview.py dok/D36 b0_1 b3_5 ...` dan `python3 episodes/_alat/cek_dok.py dok/D36`.
4. `python3 episodes/_alat/sfx_dok.py dok/D36` lalu `python3 episodes/_alat/musik_dok.py dok/D36`.
5. Render: `python3 episodes/_alat/render.py dok/D36 --suara --seg=N` (boleh beberapa proses paralel, beri jeda beberapa detik antarproses karena berkas `render-suara.built.html` ditulis bersama), lalu `--lanjut` untuk menggabung. Hasil di `episodes/dok/D36/video/` (diabaikan git).
6. Short: `python3 episodes/_alat/voice.py dok/D36/short` lalu `python3 episodes/_alat/render_short.py dok/D36 --suara`.
7. Thumbnail: `python3 episodes/_alat/thumbnail_dok.py dok/D36 episodes/dok/D36/thumbnail_b.js && mv episodes/dok/D36/thumbnail.jpg episodes/dok/D36/thumbnail_b.jpg && python3 episodes/_alat/thumbnail_dok.py dok/D36 episodes/dok/D36/thumbnail.js`.
8. Salin ke Library, catat di Pelacak Semua Video sebagai episodes/D36 "siap" tanpa `up`. JANGAN unggah ke YouTube tanpa persetujuan Bu Dewi.

## Aturan wajib
- Tanpa wajah, musik, logo, atau foto BTS, tiket.com, dan promotor. Semua digambar dengan kode; data e-voucher fiktif.
- Identitas terduga pelaku dan korban TIDAK disebut, inisial pun tidak. Cerita X/Threads = "pengakuan warganet, belum dikonfirmasi polisi", akun disamarkan. Semua kasus disebut "terduga"/"dugaan".
- Jangan bocorkan jawaban kait (bagian e-voucher yang dipakai: kode pesanan dan tautan) sebelum `b3_5`. Thumbnail juga tanpa jawaban.
- Identitas visual BARU (uji tukar): "loket penukaran malam" — siluet stadion, sorot lampu ungu-toska, e-voucher kertas dengan stiker hati di atas barcode, gelang, kartu identitas generik, loket petugas.
- Transisi bab: freeze ±2,5 dtk lalu kartu bab ±4 dtk (sudah di `buat_script.py`).

## Log
- 26 Des 2026 ±03.40-04.00 WIB: riset (media + X + Threads), naskah, narasi di-push.
- 26 Des 2026 ±04.10 WIB: adegan, kartu, sfx, musik, thumbnail A/B, Short, youtube.md.
- 26 Des 2026 ±04.20 WIB: video 13:05 + .srt, Short 73 dtk, thumbnail A/B, youtube.md di Library tiket-bts/D36/; pelacak episodes/D36 (siap, tanpa up) + yt/D36; PR #75. Usulan slot dikirim ke thread jadwal unggah; JANGAN unggah sebelum Bu Dewi memilih slot.

## Bila Catatan Bu Dewi datang
Ganti placeholder `b8_1` di `buat_script.py` dengan teks Bu Dewi (jangan dikarang) dan hapus tanda lewatnya, jalankan langkah 1-2 (hanya beat baru yang dibuat), tambahkan adegan `b8_1` di `bab5_8.js` (bila belum ada), `sfx_dok.py`, `musik_dok.py`. Render ulang hanya segmen 8: `touch video/D36_suara_seg[0-7].mp4`, hapus `video/D36_suara_seg8.mp4`, jalankan `render.py dok/D36 --suara --lanjut`. Bab di youtube.md tidak berubah; perbarui durasi dan waktu layar akhir.
