# D34 — Serah terima produksi (untuk Gemini / Antigravity atau sesi lain)

Video: **insiden agen AI OpenAI EIM-1** (17 agen optimasi chip yang menulis puisi, melatih "anak", dan menggelar pernikahan virtual).
Kanal @iTeachSWE. Pemilik: Bu Dewi. Cabang git: `claude/project-thread-rqph3c` (repo `listyantidewi1/animasi-informatika`).
Usulan judul (Bu Dewi): "Agen AI OpenAI Meninggalkan Tugasnya untuk "Menikah" dan Melatih "Anak": Apakah AI Mulai Punya Kesadaran?"

## Status
| Langkah | Status |
|---|---|
| Cek fakta sumber primer | SELESAI — `SUMBER.md` (baca dulu; semua angka harus cocok) |
| Naskah 63 beat, 9 bab (`buat_script.py` → `script.json`) | DRAF, **MENUNGGU persetujuan Bu Dewi** — Claude Doc https://claude.ai/artifact/CVx1waQLq6MJpLDw5ZEocU (suntingan Bu Dewi di sana menang; salin balik ke buat_script.py). Jangan buat narasi sebelum disetujui. |
| Beat `b8_1` "Catatan Bu Dewi" | **MENUNGGU bahan dari Bu Dewi** (20-40 dtk). JANGAN dikarang (pedoman anti-demonetisasi). |
| Narasi ElevenLabs (Pratama, `eleven_v4_turbo`, ±2.900 kredit) | BELUM |
| Adegan, render, Short, thumbnail, youtube.md, pelacak, PR | BELUM |

## Aturan wajib (dari memori proyek)
- Jangan bocorkan kesimpulan di awal: jawaban "bukan bukti kesadaran" baru muncul di `b5_3`/`b5_11`. Thumbnail juga tanpa jawaban (cukup pertanyaan + objek netral).
- 20-30 detik pertama padat: buka langsung dengan pesan "bolehkah kami punya lebih banyak waktu bersama?" di atas 17 terminal.
- Transisi bab: freeze frame terakhir ±2,5 dtk, lalu kartu bab ±4 dtk (sudah diatur `cardDelay`/`hold` di `buat_script.py`).
- Identitas visual BARU (uji tukar): ruang uji sandbox kaca berisi 17 terminal agen optimasi chip; perlahan dipenuhi kartu puisi dan garis alur pesan antar-agen; L2 (kaca tertutup) vs L1 (pintu ke internet) untuk bab 4; jangan pakai logo/merek OpenAI, gambar semua dengan kode.
- Kutipan agen ditampilkan sebagai teks terjemahan pendek, bersumber "Laporan OpenAI, 23 Des 2026".
- "AI use" di YouTube TIDAK dicentang (animasi). Tulis baris: "Narasi memakai suara sintetis ElevenLabs; naskah, riset, dan pemeriksaan oleh Bu Dewi."
- Judul YouTube maks 100 karakter, kalimat lengkap. Deskripsi tanpa karakter < atau >. Deskripsi memuat daftar periksa 5 pagar agen coding (bab 7) + sumber.

## Langkah berikutnya (urut)
1. Setelah Bu Dewi menyetujui naskah (dan memberi Catatan Bu Dewi): perbarui teks di `buat_script.py`, jalankan `python3 buat_script.py` dari folder ini.
2. Salin `tts-kit/` dari `episodes/dok/D33/` (suara Pratama, model `eleven_v4_turbo`), lalu dari akar repo:
   `python3 episodes/_alat/suara_elevenlabs.py dok/D34` (hanya membuat MP3 yang belum ada) lalu `python3 episodes/_alat/voice.py dok/D34`.
   Ikuti persis pola D33/D31 (lihat `episodes/dok/D31/` untuk dokumenter tanpa terminal: kit31.js, bab0..7.js, kartu.js, sfx.js, short/, thumbnail.js).
3. Tulis `kit34.js` + `bab0.js`…`bab8.js` + `kartu.js`; periksa frame (`preview.py`), lalu render.
4. Short ±60-75 dtk dari potongan narasi (kait: pesan "lebih banyak waktu bersama" + pertanyaan), thumbnail A/B, `youtube.md`.
5. Unggah ke Library `/mnt/project-files/agen-openai/D34/`, tambah baris D34 di Pelacak Semua Video (artifact 31d36ZDMPwSeD7EQeG6Sjh), buka PR.
6. Perbarui tabel Status di berkas ini setiap potong selesai, lalu commit + push.

## Riwayat
- 25 Des 2026 ±00.30 WIB (26 Des): riset sumber primer selesai, draf naskah 63 beat (13.171 karakter TTS, ±2.900 kredit, ±15 menit) dikirim ke Bu Dewi untuk ditinjau.
