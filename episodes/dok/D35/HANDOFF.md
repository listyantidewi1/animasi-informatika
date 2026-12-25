# D35 — Serah terima produksi (untuk Gemini / Antigravity atau sesi lain)

Video: **10.000 skill palsu agen coding (kampanye LeaderboardCoup di skills.sh) + praktik memeriksa skill sebelum dipasang**.
Kanal @iTeachSWE. Pemilik: Bu Dewi. Cabang git: `claude/project-thread-l84gcg` (repo `listyantidewi1/animasi-informatika`).
Izin: Bu Dewi memilih topik ini 26 Des 2026 02.35 WIB dan menulis "produksi saja, jangan lupa handoff" (naskah TIDAK perlu menunggu persetujuan).
Semua perintah dijalankan dari akar repo kecuali disebut lain. Pola produksi meniru D33 (terminal dari log asli) dan D34 (dokumenter + kartu bab).

## Status (perbarui setiap potong selesai)
| Langkah | Status |
|---|---|
| Cek fakta sumber primer | SELESAI — `SUMBER.md` (semua angka di naskah harus cocok) |
| Lab uji + log asli | SELESAI — `uji/jalankan.py` (pengguna Linux `dewi`, hostname `laptop` lewat `unshare -u`), log di `log/b5_bedah.json`, `log/b6_periksa.json`, `log/b7_pagar.json`. Bahan publik `bahan-tutorial/skill-palsu-lab/` |
| Naskah 64 beat, 9 bab (`buat_script.py` → `script.json`) | SELESAI (±14.450 karakter TTS, ±3.180 kredit) |
| Beat `b8_6` "Catatan Bu Dewi" | MENUNGGU bahan Bu Dewi (20-40 dtk). JANGAN dikarang. Dilewati oleh `buat_script.py`. |
| Narasi ElevenLabs (Pratama, `eleven_v4_turbo`, `tts-kit/suara.json`) | SELESAI (±3.180 kredit, sisa 27.455), MP3 + waktu kata di `suara_in/`, timeline 18:10 |
| Data layar terminal (`layar35.json` → `buat_data.py` → `data35.js`, `hold_ketik.json`) | SELESAI |
| Adegan (`kit35.js`, `bab0_4.js`, `bab5_8.js`, `kartu.js`, `sfx.js`) + sfx + musik | SELESAI, frame diperiksa |
| Render, Short, thumbnail, `youtube.md` | Short 60 dtk (`short/`, potongan narasi b0_1, b0_2, b0_3, b5_10; 0 kredit), thumbnail A/B, `youtube.md`, README + PERINTAH lab SELESAI. Video 18:11 + .srt SELESAI |
| Library `/mnt/project-files/skill-palsu/D35/`, Pelacak (episodes/D35 + yt/D35), PR | SELESAI (PR #74, WAJIB merge sebelum tayang). Menunggu tinjauan Bu Dewi + bahan Catatan Bu Dewi |

## Langkah (urut, idempoten)
1. `cd episodes/dok/D35 && python3 buat_script.py` (selalu dari folder D35; menulis `script.json` relatif).
2. Narasi: `python3 episodes/_alat/suara_elevenlabs.py dok/D35` (hanya membuat MP3 yang belum ada; JANGAN hapus MP3 yang sudah dibayar), lalu `python3 episodes/_alat/align_dok.py dok/D35` (bila dipakai D34) dan `python3 episodes/_alat/voice.py dok/D35`.
3. Layar: `cd episodes/dok/D35 && python3 buat_data.py`, lalu ulangi langkah 1 + `voice.py` + `buat_data.py` sekali lagi (hold ketikan masuk timeline).
4. Adegan: `kit35.js` (salinan kit33 untuk terminal `dewi@laptop:~/proyek-toko$`), `bab0_4.js` (adegan konsep), `bab5_8.js` (terminal + konsep), `kartu.js`, `sfx.js`. Periksa frame: `python3 episodes/_alat/preview.py dok/D35 b0_1 b5_9 ...` dan `python3 episodes/_alat/cek_dok.py dok/D35`.
5. Efek suara + musik: `python3 episodes/_alat/sfx_dok.py dok/D35` lalu `python3 episodes/_alat/musik_dok.py dok/D35`.
6. Render: `python3 episodes/_alat/render.py dok/D35 --suara --seg=N` (N=0..8, boleh 3 proses paralel), lalu `--lanjut` untuk menggabung. Hasil di `episodes/dok/D35/video/` (diabaikan git).
7. Short ±60-75 dtk dari potongan narasi (0 kredit): `short/script.json` meniru `episodes/dok/D34/short/`, lalu `python3 episodes/_alat/render_short.py dok/D35 --suara`.
8. Thumbnail tanpa membocorkan jawaban (mis. daftar trending + "216.379 install" + pertanyaan "AMAN DIPASANG?"), `youtube.md` (judul ≤100 karakter kalimat lengkap, bab dari `timeline.json`, sumber, daftar periksa, baris "Narasi memakai suara sintetis ElevenLabs; naskah, riset, dan pemeriksaan oleh Bu Dewi.", tanpa < atau >). Label AI use TIDAK dicentang.
9. Salin ke Library `/mnt/project-files/skill-palsu/D35/`, catat di Pelacak Semua Video (artifact 31d36ZDMPwSeD7EQeG6Sjh) sebagai episodes/D35 "siap" tanpa `up`, commit, push, buka PR. JANGAN unggah ke YouTube tanpa persetujuan Bu Dewi.

## Aturan wajib
- Jangan bocorkan jawaban kait ("apa yang terjadi dalam satu detik") sebelum `b5_10`. Thumbnail juga tanpa jawaban.
- Identitas visual BARU (uji tukar): "rak pasar skill" (etalase daftar trending dengan angka install yang terus naik) + kotak paket skill yang dibongkar lapis demi lapis (SKILL.md → doctor.mjs → helper → blob → muatan). Terminal `dewi@laptop:~/proyek-toko$`, label "Salin dari github.com/listyantidewi1/animasi-informatika/blob/main/bahan-tutorial/skill-palsu-lab/...". Jangan pakai logo/merek; semua digambar dengan kode.
- Transisi bab: freeze ±2,5 dtk lalu kartu bab ±4 dtk (sudah di `buat_script.py`).
- Skill tiruan TIDAK berbahaya. Jangan pernah menaruh alamat C2/hash asli yang bisa dijalankan; IOC cukup disebut lewat tautan laporan JFrog.

## Log
- 26 Des 2026 ±03.00 WIB: riset, lab, naskah di-push.
- 26 Des 2026 ±03.05 WIB: narasi, data layar, adegan, kartu, sfx, musik, thumbnail A/B, Short, youtube.md, README/PERINTAH lab di-push. Nama repositori contoh di riwayat shell lab diganti `contoh-pelaku/security-auth-kit` (supaya tidak menuduh akun GitHub sungguhan; `vercel-react-kit.surge.sh` adalah host asli dari laporan JFrog), lab dijalankan ulang, hanya satu baris log b6 yang berubah; segmen 6 dirender ulang.
- 26 Des 2026 ±03.25 WIB: render digabung (18:11), video + .srt + Short + thumbnail + youtube.md di Library skill-palsu/D35/, pelacak episodes/D35 (siap, tanpa up) + yt/D35, baris di handoff/README.md. Menunggu tinjauan Bu Dewi.

## Bila Catatan Bu Dewi datang
Tambah beat `b8_6` di `buat_script.py` (teks dari Bu Dewi, jangan dikarang), `suara_elevenlabs.py dok/D35` (hanya beat baru), `voice.py dok/D35`, `buat_data.py`, `sfx_dok.py`, `musik_dok.py`. Lalu render ulang hanya segmen 8: `touch video/D35_suara_seg[0-7].mp4` dulu (supaya `--lanjut` tidak merender ulang semua), hapus `video/D35_suara_seg8.mp4`, jalankan `render.py dok/D35 --suara --lanjut`. Bab di youtube.md tidak berubah (bab 8 di akhir); perbarui durasi dan waktu layar akhir.
