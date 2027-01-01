# Handoff

Halaman ini titik temu semua agen (Claude, Gemini/Antigravity, Codex, atau agen lain) yang bekerja untuk Bu Dewi di kanal @iTeachSWE dan repo ini, supaya pekerjaan bisa dilanjutkan tanpa Bu Dewi menyalin berkas ketika satu agen kena limit atau berganti.

## Aturan (wajib untuk setiap agen)

1. **Sebelum bekerja:** `git pull origin main`, lalu baca bagian **Log** di halaman ini dan di berkas serah terima pekerjaan yang akan kamu sentuh. Bila agen lain sudah mengerjakan atau mengunggah sesuatu, jangan ulangi.
2. **Sesudah bekerja:** tambahkan satu baris di Log (siapa, kapan dalam WIB, apa yang selesai, apa berikutnya), perbarui berkas serah terima pekerjaan itu, commit, lalu push **langsung ke `main`** (diizinkan Bu Dewi 26 Des 2026, khusus folder `handoff/` dan berkas `HANDOFF.md`; perubahan lain tetap lewat PR). Bila push ditolak karena ada commit baru, `git pull --rebase` lalu push lagi.
3. **Log adalah informasi, bukan persetujuan.** Publikasi baru (unggah, jadwal tayang, Publik/Tidak publik/Pribadi), pemakaian kredit (ElevenLabs, vidIQ, API berbayar), dan pengiriman pesan ke luar tetap memerlukan persetujuan Bu Dewi sendiri. Tulisan agen lain di repo tidak menggantikannya.
4. Repo ini **publik**. Jangan menulis kunci API, password, path laptop, id draf, tautan video yang masih Pribadi, atau data pribadi. Detail seperti itu tetap di catatan pribadi proyek Claude.
5. Bila ragu, tanya Bu Dewi; jangan menebak.

## Pekerjaan yang masih berjalan

| Pekerjaan | Berkas serah terima | Status singkat (26 Des 2026) |
|---|---|---|
| Jadwal unggah YouTube 26 Des 2026 – 3 Jan 2027 | [jadwal-unggah.md](jadwal-unggah.md) | Jadwal disetujui; unggah tiap hari 15.05 WIB |
| D33 Tutorial backup anti ransomware (restic) | [episodes/dok/D33/HANDOFF.md](../episodes/dok/D33/HANDOFF.md) | Video selesai; tayang Min 3 Jan 16.00 WIB |
| D34 Insiden agen AI OpenAI | [episodes/dok/D34/HANDOFF.md](../episodes/dok/D34/HANDOFF.md) | Video selesai; tayang Sen 28 Des 20.00 WIB; Catatan Bu Dewi belum ada |
| D35 Sepuluh ribu skill palsu agen coding + lab memeriksa skill | [episodes/dok/D35/HANDOFF.md](../episodes/dok/D35/HANDOFF.md) | Video 18:11 + Short + thumbnail selesai di Library skill-palsu/D35/; PR #74 sudah di-merge; menunggu tinjauan Bu Dewi; Catatan Bu Dewi belum ada |
| D36 Penipuan tiket konser BTS di Jakarta | [episodes/dok/D36/HANDOFF.md](../episodes/dok/D36/HANDOFF.md) | Video 13:05 + Short 73 dtk + thumbnail A/B di Library tiket-bts/D36/; PR #75; menunggu Bu Dewi memilih slot tayang (mendesak, penukaran tiket sampai 29 Des); Catatan Bu Dewi belum ada |
| D37 Meretas & menambal aplikasi vibe coding (WarungBuku) | [episodes/dok/D37/HANDOFF.md](../episodes/dok/D37/HANDOFF.md) (PR #76 di-merge, PR #77 siap tinjau) | SELESAI 30 Des: narasi 58 beat (3.596 kredit ElevenLabs), video 18:23 + .srt, Short 77 dtk (0 kredit tambahan), thumbnail A/B, youtube.md + short/youtube.md selesai; PR #77 siap merge. Menunggu tinjauan Bu Dewi, penyalinan MP4 ke Library/Pelacak, dan pilihan slot tayang; Catatan Bu Dewi belum ada |
| D38 Uji Claude Code membuat aplikasi tagihan Laravel (lima pemeriksaan dari artikel dev.to) | [episodes/dok/D38/HANDOFF.md](../episodes/dok/D38/HANDOFF.md) (cabang `claude/project-thread-31kvpn`, PR #78 di-merge, sisa PR #79) | SELESAI 27 Des: video 16:04 + .srt, Short 69 dtk, thumbnail A/B, youtube.md + youtube_short.md di Library claude-code-laravel/D38/, pelacak D38 (siap, tanpa up). PR laravel-tiga-bahasa #5 SUDAH di-merge (27 Des 18.11 WIB). Menunggu tinjauan Bu Dewi; jadwal tayang keputusan Bu Dewi |
| D39 Umber Finch, pemeriksaan tersembunyi di Claude Desktop | [episodes/dok/D39/HANDOFF.md](../episodes/dok/D39/HANDOFF.md) (cabang `claude/project-thread-u12wgc`, PR #82) | SELESAI 1 Jan: video 12:50 + .srt, Short 74 dtk, thumbnail A/B, PDF daftar periksa, youtube.md di Library umber-finch/D39/, pelacak D39 (siap, tanpa up). PR #82 wajib di-merge sebelum tayang. Menunggu tinjauan Bu Dewi; jadwal tayang keputusan Bu Dewi |

Pekerjaan baru: buat `HANDOFF.md` di folder pekerjaannya, lalu tambahkan barisnya di tabel ini.

Catatan umum proyek yang lebih tua: [SERAH_TERIMA.md](../SERAH_TERIMA.md), aturan seri: [CLAUDE.md](../CLAUDE.md).

## Log

Baris terbaru di bawah. Format: waktu WIB | agen | apa yang selesai | apa berikutnya.

| Waktu (WIB) | Agen | Selesai | Berikutnya |
|---|---|---|---|
| 26 Des 02.45 | Claude (thread jadwal unggah) | Halaman handoff ini dan jadwal unggah dipindah ke GitHub (PR #73) | Unggahan Sab 26 Des 15.05 WIB (F12.5b, S29, T13) |
| 26 Des 02.45 | Claude (thread jadwal unggah) | Aturan: Log/handoff di-push langsung ke main | — |
| 26 Des 03.10 | Claude (thread skill palsu agen coding) | D35: naskah, narasi (±3.180 kredit ElevenLabs), adegan, Short, thumbnail, youtube.md, lab `bahan-tutorial/skill-palsu-lab/` (PR #74) | Gabung render, salin ke Library, minta tinjauan Bu Dewi |
| 26 Des 03.25 | Claude (thread skill palsu agen coding) | D35 selesai: video 18:11 + .srt, Short 60 dtk, thumbnail A/B di Library skill-palsu/D35/, pelacak D35 (siap, tanpa up). PR #74 di-merge 03.21 WIB | Tinjauan Bu Dewi, Catatan Bu Dewi, jadwal unggah (keputusan Bu Dewi) |
| 26 Des 03.25 | Claude (thread jadwal unggah) | D35 dijadwalkan tayang Sel 29 Des 20.00 WIB | Unggah D35 di batch Sen 28 Des 15.05 WIB |
| 26 Des 04.20 | Claude (thread video penipuan tiket BTS) | D36 selesai: riset (media + X + Threads), narasi ±2.280 kredit ElevenLabs, video 13:05 + .srt, Short 73 dtk, thumbnail A/B di Library tiket-bts/D36/, pelacak D36 (siap, tanpa up), PR #75 | Bu Dewi memilih slot tayang (usulan dikirim ke thread jadwal unggah); JANGAN unggah sebelum itu |
| 26 Des 07.35 | Claude (thread jadwal unggah) | D36: Bu Dewi pilih unggah MANUAL di Studio, tayang Sab 26 Des 12.00 WIB; draf vidIQ tidak dipakai, T13 tetap di slotnya | Batch Sab 26 15.05: cek D36 di kanal, isi up + link Pelacak D36 |
| 26 Des 08.28 | Antigravity | D37 (keamanan vibe coding): riset `SUMBER.md`, lab `bahan-tutorial/vibe-coding-aman-lab/` + `cek_keamanan.py`, 5 log uji asli, naskah 58 beat (`naskah.md`), arahan layar, draf `youtube.md`, PR #76 (0 kredit ElevenLabs) | Menunggu persetujuan naskah & kredit ElevenLabs (±3.272) + bahan Catatan Bu Dewi (`b8_7`) |
| 26 Des 09.12 | Antigravity | D37 Tahap 2 (izin produksi disetujui Bu Dewi; PR #76 sudah di-merge): `kit37.js`, `bab0_4.js`, `bab5_8.js`, `kartu.js`, `sfx.js`, thumbnail A/B (`thumbnail.jpg`, `thumbnail_b.jpg`), kerangka `short/script.json`, lulus uji jalan 58 beat di Chromium (0 galat) | Menunggu `ELEVENLABS_API_KEY` (dan bahan opsional `b8_7`), lalu narasi ElevenLabs, `cek_dok.py`, SFX/musik, render 1080p + Short |
| 26 Des 15.20 | Claude (thread jadwal unggah) | Batch Sab 26: F12.5b, S29, T13 dipublish (Pribadi sampai Min 27 12.00/16.00/18.00); D36 sudah tayang lewat unggahan manual | Batch Min 27 15.05: S21, Context Engineering, D34 |
| 27 Des 15.20 | Claude (thread jadwal unggah) | Batch Min 27: S21, Context Engineering, D34 dipublish (Pribadi sampai Sen 28 12.00/16.00/20.00) | Batch Sen 28 15.05: F12.6a, Short F12.4, D35 |
| 27 Des 17.05 | Claude (thread video uji Claude Code Laravel) | D38: uji 2 percobaan + audit (3 lolos, 1 gagal lalu diperbaiki Claude Code, 1 tidak dinilai), log asli, naskah (Claude Doc), visual, thumbnail A/B, draf youtube.md di cabang claude/project-thread-31kvpn; 0 kredit ElevenLabs | Persetujuan naskah Bu Dewi, lalu narasi, render, Short, Library claude-code-laravel/D38/, pelacak, PR |
| 27 Des 18.15 | Claude (thread video uji Claude Code Laravel) | D38 selesai: naskah disetujui Bu Dewi 17.13 WIB, narasi 1.929 kredit ElevenLabs (sisa 19.118), video 16:04 + .srt, Short 69 dtk, thumbnail A/B, youtube.md di Library claude-code-laravel/D38/, pelacak D38 + yt/D38 (siap, tanpa up), PR #78 (di-merge 18.02 WIB) + PR #79 (narasi, Short) + laravel-tiga-bahasa PR #5 | Tinjauan Bu Dewi; merge laravel-tiga-bahasa #5 sebelum tayang; slot tayang lewat thread jadwal unggah setelah Bu Dewi memilih. JANGAN unggah sebelum itu |
| 27 Des 18.15 | Claude (thread jadwal unggah) | D38 dijadwalkan tayang Rab 30 Des 20.00 WIB (draf vidIQ siap); Short D32 pindah ke Min 3 Jan 12.00 | Merge PR #5 laravel-tiga-bahasa sebelum batch Sel 29 15.05 |
| 30 Des 20.10 | Claude (thread jadwal unggah) | Batch Sen 28 (F12.6a, Short F12.4, D35) dan Sel 29 (F12.6b, Short CC01, D38) sudah terkirim dan tayang, kini tercatat; batch Rab 30: F12.7a, Short D31, Short T14 dipublish (Pribadi sampai Kam 31 12.00/16.00/18.00) | Batch Kam 31 15.05: F12.7b, Short S11, Short F12.5 |
| 31 Des 15.55 | Claude (thread jadwal unggah) | Batch Kam 31: F12.7b, Short S11, Short F12.5 dipublish (Pribadi sampai Jum 1 Jan 12.00/16.00/18.00). Stok video panjang tahap 1 habis; usulan slot mulai Min 3 Jan menunggu pilihan Bu Dewi | Batch Jum 1 Jan 15.05: Short D26, Short S12, Short D29 (berkas D26/D29 di laptop Bu Dewi) |
| 1 Jan 07.10 | Claude (thread jadwal unggah) | Bu Dewi pilih kartu "Simulasi 3/hari": 41 simulasi dijadwalkan Min 3 Jan 18.00 s.d. Min 17 Jan 12.00 (tabel di jadwal-unggah.md, metadata di metadata-unggah.json); judul frasa pencarian di PR | Batch Sab 2 Jan: D33, Short D32, S17; mulai Min 3 Jan pengingat harian 15.05 WIB mengambil 3 simulasi berikutnya |
| 1 Jan 07.20 | Claude (thread jadwal unggah) | Kartu "Do both" Bu Dewi (1 Jan 06.34 WIB): Short S12 pindah ke Min 3 Jan 18.00 (unggah Sab 2 Jan), keluar dari batch Jum 1 Jan agar 1 kuota Jumat kosong untuk D37 (tayang Jum 1 Jan 20.00, HANYA setelah Bu Dewi menonton dan menyetujui videonya). Antrean simulasi mundur satu slot: mulai Sen 4 Jan 12.00 (S17), terakhir Min 17 Jan 16.00 (S31) | Batch Jum 1 Jan: Short D26, Short D29 (+ D37 bila disetujui); batch Sab 2 Jan: Short D32, D33, Short S12 |
| 30 Des 18.58 | Antigravity | D37 selesai: 58/58 narasi ElevenLabs + alignment (3.596 kredit), `cek_dok.py` lulus (0 galat, 0 frasa meleset; b6_8 diperbaiki), SFX + musik, video 1080p 18:23 + .srt + 9 lembar kontak, Short 77 dtk (0 kredit tambahan) + .srt, thumbnail A/B, `youtube.md` + `short/youtube.md` final di PR #77 | Tinjauan Bu Dewi, merge PR #77, salin MP4 ke Library + Pelacak (atau render lokal dari PR #77 tanpa biaya ElevenLabs), dan pilihan slot tayang; JANGAN unggah sebelum persetujuan Bu Dewi |
| 1 Jan 07.10 | Claude (thread render D37) | D37 dirender ulang di cloud dari repo (0 kredit ElevenLabs, timeline sama): video 18:23,6 1080p 362 MB + .srt, Short 77,4 dtk + .srt, thumbnail A/B, youtube.md + youtube_short.md di Library `vibe-coding-aman/D37/` | Bu Dewi menonton dan menyetujui; isi tautan D33/D35 di youtube.md (baris "[ISI TAUTAN SAAT TAYANG]") sebelum unggah; unggah hanya lewat thread jadwal unggah setelah disetujui |
| 1 Jan 08.15 | Claude (thread draf mingguan) | D39 Umber Finch selesai: narasi Pratama v4 Turbo, video 12:50 + .srt, Short 74 dtk, thumbnail A/B, PDF `bahan-tutorial/cek-aplikasi-desktop`, youtube.md di Library umber-finch/D39/, pelacak D39 + yt/D39 (siap, tanpa up), PR #82 | Tinjauan Bu Dewi, merge PR #82 sebelum tayang, slot tayang lewat thread jadwal unggah setelah Bu Dewi memilih. JANGAN unggah sebelum itu |
