# D33 — Serah terima produksi (untuk Gemini / Antigravity atau sesi lain)

Video: **"Tutorial Backup Anti Ransomware: Membuat Backup VPS yang Tidak Bisa Dihapus Hacker dengan Restic"**
(lanjutan praktik video D25 ransomware Biznet Gio). Kanal @iTeachSWE. Pemilik: Bu Dewi.
Cabang git: `claude/project-thread-trfc4c` (repo `listyantidewi1/animasi-informatika`). Semua perintah di bawah dijalankan dari akar repo.

## Status (diperbarui tiap potong; lihat juga bagian "Riwayat" di bawah)

| Langkah | Status |
|---|---|
| Uji nyata di dua server (Docker) + log keluaran asli | SELESAI — `log/*.json` |
| Naskah 80 beat, 9 bab | SELESAI, **disetujui Bu Dewi 25 Des 2026 23.10 WIB** ("Setuju, langsung produksi") |
| Narasi ElevenLabs (Pratama, eleven_v4_turbo) | SELESAI — 80 MP3 di `suara_in/suara/`, waktu kata di `suara_in/waktu/`, gabungan `narasi.mp3`. 2.976 kredit sudah dibayar. **Jangan buat ulang.** |
| Data layar terminal (dari log asli) | SELESAI — `data33.js`, `hold_ketik.json` |
| Timeline final | SELESAI — `timeline.json` (22:28) |
| Adegan animasi (`kit33.js`, `bab0.js`…`bab8.js`, `kartu.js`, `sfx.js`) | SELESAI, diperiksa per frame + `cek_dok.py` |
| Efek suara, musik | SELESAI (`sfx.json`, `audio/narration.wav`) |
| Render video | SELESAI — 22:28 + `.srt`, di Library `backup-anti-ransomware/D33/` (folder `video/` diabaikan git) |
| Short, thumbnail, `youtube.md` | Short 70 dtk SELESAI (Library); `thumbnail.jpg` SELESAI; `youtube.md` SELESAI (ganti `TAUTAN_D25` saat unggah) |
| Bahan GitHub `bahan-tutorial/backup-offsite/` | SELESAI (skrip, `README.md`, `PERINTAH.md`) |
| Library, Pelacak, PR | SELESAI — Library `backup-anti-ransomware/D33/`, Pelacak `episodes/D33` + `yt/D33` (siap, tanpa `up`), PR #69 (naskah) sudah di-merge; adegan dan sisanya di PR lanjutan |

## Berkas di folder ini

- `buat_script.py` — **sumber kebenaran naskah**. Menulis `script.json` (beat, bab, hold, aturan lafal `UCAP`). Jangan ubah kalimat narasi: MP3-nya sudah dibayar dan cocok kata per kata.
- `script.json`, `timeline.json` — hasil `buat_script.py` dan `voice.py`. `timeline.json` memuat `start`, `speech`, `dur`, `audio`, dan `words` (waktu tiap kata) per beat.
- `layar33.json` — arahan layar per beat (log mana, langkah mana yang diketik, berkas nano mana, teks yang disorot, label "Salin dari").
- `buat_data.py` — menyusun `data33.js` (`Kiko.d33data[beatId]`: `mesin` toko|gudang, `items` berjadwal {at, dur, cmd} / {at, out} / {at, berkas, lines}, `riw` riwayat terminal sebelumnya, `berkas` {path, lines, dari, sampai, mulai, cps, sisip} untuk ketikan nano, `sorot*`, `salin`, `selesai`) dan `hold_ketik.json` (tambahan jeda supaya ketikan selesai sebelum beat berganti).
- `log/b2_gudang.json` … `log/b7_serang.json` — keluaran ASLI dari uji Docker. Teks terminal di video harus sama dengan ini.
- `uji/` — skrip uji (`Dockerfile`, `jalankan.py`, `skenario.py`) untuk mengulang uji bila perlu.
- `tts-kit/suara.json` — pengaturan suara (Pratama `q8qwd1jY2jS3AWOBeq25`, `eleven_v4_turbo`).
- `../../bahan-tutorial/backup-offsite/` — file publik yang tampil di video (gudang/, toko/, latihan/).

Bila naskah atau layar diubah, urutan wajibnya: `python3 episodes/dok/D33/buat_script.py` → `python3 episodes/_alat/voice.py dok/D33` → `(cd episodes/dok/D33 && python3 buat_data.py)`; ulangi sekali bila `hold_ketik.json` berubah.

## Konsep visual (unik untuk video ini, wajib dipertahankan)

- Ruang server malam; dua mesin: **toko** (oranye) dan **gudang** (toska, seperti brankas). Metafora append-only: **celengan** (bisa memasukkan, tidak bisa mengambil/menghapus).
- Terminal Linux gelap dengan prompt `root@toko:~#` / `root@gudang:~#`; berkas diketik di tampilan **nano** (bilah atas "GNU nano", bilah pintasan bawah). Teks terminal font mono ±28 px (96 kolom), harus terbaca untuk ketik-ikut.
- Label kiri bawah (y 842–894): `Salin dari github.com/listyantidewi1/animasi-informatika/blob/main/bahan-tutorial/backup-offsite/<salin>`; sembunyikan bila `salin` = "-". Beat tanpa `salin` memakai bawaan bab (`PERINTAH.md#2-menyiapkan-gudang`, `#3-menyiapkan-server-toko`, `#4-backup-pertama`, `#5-backup-otomatis-setiap-malam`, `#6-merapikan-backup-lama-dari-gudang`, `#7-kita-serang-sendiri`).
- Sorot baris keluaran yang memuat teks `sorot` (awalan "=" berarti baris persis sama), baris berkas yang memuat `sorotBaris`, `sorotTeks`/`sorotCmdTeks` untuk beat tanpa ketikan, `sorotAkhir` = N baris terakhir.
- `dua: true` (b3_8) = layar dibelah: kiri toko, kanan gudang (`riw2`), item dibagi menurut `m`.
- Beat tanpa data layar perlu adegan khusus: b0_3–b0_5 (kait: dua pilihan tebusan/kehilangan data; janji keterampilan), b1_1–b1_7 (diagram dua server, aturan kirim-boleh-hapus-tidak, restic vs rest-server, rapikan dari gudang, dua kontainer Docker, label GitHub), b4_6 (gudang hanya menyimpan byte terenkripsi), b6_1, b6_3 (kalender aturan simpan 7 harian/4 mingguan/6 bulanan), b7_1, b7_15 (jawaban "tidak"), b8_1–b8_6 (batas + daftar periksa 3-2-1-1-0).
- **Kait (bab 0)**: penyerang `cat toko.env`, mengetik `forget --prune`, menekan Enter, layar membeku. Jawaban baru dibuka di b7_15. Jangan bocorkan hasilnya di awal, di thumbnail, atau di judul.
- Kartu bab: freeze ±2,5 dtk di frame terakhir bab, lalu kartu ±4 dtk (sudah diatur lewat `cardDelay`/hold di `buat_script.py`). Zoom kamera tidak boleh memotong teks terminal.
- Pola kode adegan: tiru `episodes/dok/D25/` (kit25.js, kartu.js, sfx.js, bab*.js) dan pembantu terminal/editor `episodes/dok/D17/kit17.js` (`L.term`, `L.editor`, `L.salin`). Adegan didaftarkan sebagai `K.SCENES["d33_b"+bab]`; API waktu di `episodes/_alat/sinema_dok.js` (`D.at(b, "kata")`, `D.speechEnd(b)`, `D.post`).

## Langkah tersisa (urut)

1. Tulis `kit33.js`, `bab0.js`…`bab8.js`, `kartu.js`, `sfx.js` di folder ini (nama sudah terdaftar di `engine` pada `script.json`).
2. Periksa: `python3 episodes/_alat/preview.py dok/D33 b2_1 b3_8 …` (JPG di `preview/`) dan `python3 episodes/_alat/cek_dok.py dok/D33`. Lihat frame per kalimat: sinkron dengan narasi, teks tidak terpotong, sorot tepat.
3. Efek suara + musik: `python3 episodes/_alat/sfx_dok.py dok/D33` lalu `python3 episodes/_alat/musik_dok.py dok/D33` (menulis `audio/narration.wav` campuran).
4. Render: `python3 episodes/_alat/render.py dok/D33 --suara --seg=N` untuk N = 0..8 (±2,3 dtk kerja per detik video), lalu `python3 episodes/_alat/render.py dok/D33 --suara --lanjut` untuk menggabung. Hasil + `.srt` di `episodes/dok/D33/video/` (diabaikan git). Catatan: bila `--lanjut` merender ulang segmen yang sudah benar, `touch` berkas segmen itu dulu.
5. Short ±70 dtk (potongan bab 0 + bab 7, tanpa kredit baru): `short/script.json` meniru `episodes/dok/D25/short/script.json` (beat `src` + `crops`), lalu `python3 episodes/_alat/render_short.py dok/D33 --suara`.
6. Thumbnail `thumbnail.js` → `thumbnail.jpg` (tanpa membocorkan hasil; mis. penyerang di depan Enter, "HACKER SUDAH PUNYA PASSWORD-NYA").
7. `youtube.md`: 3 judul A/B/C (kalimat lengkap, ≤100 karakter), bab/chapter dari `timeline.json`, frasa pencarian, tautan D25 dan folder GitHub, baris "Narasi memakai suara sintetis ElevenLabs; naskah, riset, dan pemeriksaan oleh Bu Dewi." Deskripsi tidak boleh memuat tanda `<` atau `>`. Label AI use TIDAK dicentang (animasi).
8. `bahan-tutorial/backup-offsite/README.md` dan `PERINTAH.md` (judul bagian harus menghasilkan anchor di atas). Perintah harus sama dengan `log/*.json`.
9. Salin video, .srt, Short, thumbnail, youtube.md ke Library proyek `backup-anti-ransomware/D33/`; catat di Pelacak Semua Video sebagai `episodes/D33` status "siap" **tanpa** tanda `up`.
10. Commit (pesan Bahasa Indonesia), push ke cabang ini, buka PR ke `main`. **Jangan unggah atau publikasikan apa pun tanpa persetujuan Bu Dewi.** Jadwal tayang dibicarakan dulu (slot 28 Des–1 Jan sudah penuh).

## Rahasia

Kunci ElevenLabs tidak pernah ditulis ke repo. Password dan kunci yang tampil di log hanya milik kontainer uji yang sudah dibuang (sengaja tampil di video sebagai contoh).

## Riwayat

- 25 Des 2026 ±23.20 WIB: narasi, data layar, timeline selesai; serah terima ini dibuat sebelum adegan animasi ditulis.
- 25 Des ±23.55 WIB: adegan + efek suara + musik selesai; perbaikan waktu kartu bab 5–6 (`buat_script.py` WAJIB dijalankan dari dalam folder D33 karena menulis `script.json` relatif). Short (script + potongan narasi), thumbnail, youtube.md, README + PERINTAH di-push. Render 9 segmen dimulai 3 proses paralel: `--seg=2,3`, `--seg=7,6,0`, `--seg=5,8,4,1`, lalu `--lanjut`.
- 26 Des ±00.25 WIB: render penuh 22:28 + Short 69,8 dtk selesai, disalin ke Library, Pelacak diisi. Tersisa untuk Bu Dewi: tinjau video, merge PR lanjutan (agar tautan GitHub di video hidup), ganti `TAUTAN_D25`, tentukan jadwal tayang. **Jangan unggah tanpa persetujuan Bu Dewi.**
