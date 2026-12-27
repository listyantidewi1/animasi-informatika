# D38 — Serah terima produksi (untuk agen/sesi lain)

Video: **Uji Claude Code membuat aplikasi tagihan les Laravel, lalu diaudit lima pemeriksaan dari artikel dev.to (Younes)**.
Kanal @iTeachSWE. Pemilik: Bu Dewi. Cabang git: `claude/project-thread-31kvpn` (repo animasi-informatika; kode uji di repo laravel-tiga-bahasa cabang yang sama).
Izin: Bu Dewi 27 Des 2026 15.39 WIB "Yes. Start the laravel one". Naskah WAJIB disetujui Bu Dewi sebelum kredit ElevenLabs dipakai (±2.710 kredit).
Semua perintah dari akar repo kecuali disebut lain. Pola meniru D35 (terminal dari log asli + dokumenter dengan kartu bab).

## Status (perbarui setiap potong selesai)
| Langkah | Status |
|---|---|
| Cek fakta | SELESAI — `SUMBER.md` |
| Uji nyata + log | SELESAI — `uji/jalankan.py` (butuh repo uji di /tmp/d38/uji; salinannya di laravel-tiga-bahasa `uji-claude-code-tagihan/`), log asli `log/b2..b9_*.json` |
| Naskah 60 beat, 10 bab (`buat_script.py` → `script.json`) | SELESAI, DISETUJUI Bu Dewi 27 Des 17.13 WIB. Beat `b9_6` Catatan Bu Dewi opsional, dilewati (jangan dikarang) |
| Visual "meja audit tagihan" (`kit38.js`, `meja38.js`, `bab0_4.js`, `bab5_9.js`, `kartu.js`, `sfx.js`, `layar38.json` → `buat_data.py` → `data38.js`) | SELESAI, frame diperiksa dengan narasi (`timeline.json`; kecepatan ketik per beat di `layar38.json`, stempel menunggu keluaran terminal lewat `L.usai`) |
| Narasi ElevenLabs (Pratama, `eleven_v4_turbo`, `tts-kit/suara.json`) | SELESAI (1.929 kredit, sisa 19.118), `timeline.json` 16:04 |
| Render 1080p + .srt, Short 69 dtk (`short/`, potongan narasi b0_1..b0_5), thumbnail A/B, youtube.md (+ bab), youtube_short.md, Library `claude-code-laravel/D38/`, pelacak (episodes/D38 urut 624 + yt/D38, siap tanpa up) | SELESAI 27 Des ±18.15 WIB. Menunggu tinjauan Bu Dewi. PR laravel-tiga-bahasa #5 WAJIB merge sebelum tayang |

## Langkah (urut, idempoten)
1. `cd episodes/dok/D38 && python3 buat_script.py` (selalu dari folder D38).
2. Narasi (setelah izin): `python3 episodes/_alat/suara_elevenlabs.py dok/D38` (hanya MP3 yang belum ada; JANGAN hapus MP3 berbayar), lalu `align_dok.py dok/D38` dan `voice.py dok/D38`.
3. `cd episodes/dok/D38 && python3 buat_data.py`, ulangi langkah 1 + `voice.py` + `buat_data.py` (hold ketikan masuk timeline). Hapus `timeline-teks.json` setelah `timeline.json` ada.
4. Periksa: `python3 episodes/_alat/preview.py dok/D38 ...`, `cek_dok.py dok/D38`. Efek suara + musik: `sfx_dok.py`, `musik_dok.py`.
5. Render: `python3 episodes/_alat/render.py dok/D38 --suara --seg=N` (N=0..9, 3 paralel, tiap panggilan ≤10 menit), lalu `--lanjut`.
6. Short (potongan narasi, 0 kredit) `short/`, thumbnail tanpa membocorkan hasil ("KODE AI INI LOLOS?" + stempel DIAUDIT + lima kotak kosong), `youtube.md` (sumber, tautan repo uji, baris suara sintetis ElevenLabs; label AI use TIDAK dicentang).
7. Library `/mnt/project-files/claude-code-laravel/D38/`, Pelacak (episodes/D38 + yt/D38, siap tanpa up), PR di kedua repo (PR laravel-tiga-bahasa WAJIB merge sebelum tayang: tautan repo di video). JANGAN unggah tanpa persetujuan Bu Dewi.

## Aturan wajib
- Tunjukkan hasil uji apa adanya: 3 lolos, 1 gagal lalu diperbaiki Claude Code, 1 tidak dinilai. Jangan bocorkan skor sebelum bab 9 (kait = "Berapa yang akan lolos?").
- Identitas visual unik: meja kayu malam, papan klip audit dengan stempel karet (LOLOS/GAGAL/DIPERBAIKI/TIDAK DINILAI), kertas tagihan les, ban berjalan queue, kotak surat wali murid. Tanpa logo; panel "CLAUDE CODE" hanya teks.
- Contoh kode rawan dari artikel selalu berlabel "BUKAN dari aplikasi ini"; halaman error dan .env server berlabel contoh/ilustrasi.

## Log
- 27 Des 2026 ±16.10 WIB: uji + log asli selesai.
- 27 Des 2026 ±17.00 WIB: naskah (Claude Doc) diajukan; kode uji di-push ke laravel-tiga-bahasa (a1e3acf).
- 27 Des 2026 ±18.00 WIB: visual versi pertama di-push (belum bernarasi).
- 27 Des 2026 ±18.15 WIB: narasi, render 16:04, Short 69 dtk, Library claude-code-laravel/D38/, pelacak D38 selesai. Belum diunggah; menunggu tinjauan Bu Dewi.
