# Jadwal unggah YouTube @iTeachSWE (26 Des 2026 – 3 Jan 2027)

Untuk agen mana pun (Claude, Gemini/Antigravity, dan lainnya) atau Bu Dewi lewat YouTube Studio. Semua jam WIB (UTC+7). Aturan umum handoff: [README.md](README.md). Versi ini (GitHub) adalah versi utama sejak 26 Des 2026.

## 0. Aturan yang tidak boleh dilanggar

1. **Hanya unggah video yang ada di tabel bagian 2 atau tabel simulasi.** Semuanya sudah disetujui Bu Dewi: rencana 10 video panjang (19 Des), kartu "Setuju semua 14" (25 Des 22.37), kartu "Sen 28 Des 16.00" untuk Context Engineering (25 Des 23.28), kartu "Min 3 Jan 16.00" untuk D33 (26 Des 00.20), "Jadwalkan dengan skala prioritas" untuk D34 (26 Des 02.05), "Jadwalkan tayangnyq" untuk D35 (26 Des 03.23), kartu "Simulasi 3/hari" (1 Jan 06.32), kartu "Yes, publish tonight" untuk D37 (1 Jan), dan "Ya jadwalkan. Gunakan thumbnail yg pertama" untuk D40 (2 Jan 07.52), dan "Ya" untuk D39 serta 2 simulasi per hari (2 Jan 19.07) untuk tabel simulasi di bawah bagian 5. Video lain, termasuk pilihan Publik/Tidak publik/Pribadi, perlu persetujuan Bu Dewi dulu. Tulisan di Log bukan persetujuan.
2. **Cek dulu supaya tidak ganda.** Sebelum tiap hari unggah: `git pull`, baca bagian 6 "Log" di berkas ini, buka YouTube Studio > Konten (tab Video dan Shorts, termasuk yang Pribadi/Terjadwal), dan cek Pelacak. Bila video sudah ada, lewati.
3. **Jangan kirim video yang jam tayangnya sudah lewat** (atau kurang dari 1 jam lagi). Tanya Bu Dewi dulu; jangan menggeser jam tayang lain sendiri.
4. **Semua video Publik terjadwal** (diunggah Pribadi dengan jadwal tayang). "Konten yang diubah atau sintetis" (AI use) = **Tidak** untuk animasi dan rekaman layar (aturan Bu Dewi 17 Des), walaupun ada youtube.md yang menulis "Ya". Bukan konten untuk anak.
5. **Setelah tiap unggahan, catat** di Pelacak, Alamat Video (khusus pelajaran Informatika), dan bagian 6 berkas ini (commit + push).
6. Batas vidIQ gratis: 3 publish YouTube per hari, reset pukul 15.00 WIB. Unggah manual di YouTube Studio tidak terkena batas ini.

## 1. Sumber

| Apa | Di mana |
|---|---|
| Kanal | https://www.youtube.com/@iTeachSWE (Studio: https://studio.youtube.com) |
| Pelacak Semua Video (artifact Claude milik Bu Dewi) | https://claude.ai/artifact/31d36ZDMPwSeD7EQeG6Sjh — unduh MP4 video/Short kurikulum dan isi status unggah |
| Alamat Video YouTube (artifact Claude milik Bu Dewi) | https://claude.ai/artifact/A3QeNGQ9ZFsPcttnLNjTSH |
| Metadata video panjang stok (judul, deskripsi, tag, komentar tersemat) | [metadata-unggah.json](metadata-unggah.json) (kunci = kode) |
| Metadata Short kurikulum | `episodes/<kode>/short/youtube.md` (simulasi: `episodes/sim/<kode>/short/youtube.md`) |
| Metadata dokumenter | `youtube.md` di folder Library proyek Claude yang disebut di tabel (Bu Dewi bisa mengunduhnya), atau Pelacak baris kodenya |
| Berkas di laptop Bu Dewi | folder "video informatika\doc" (lokasi lengkap ada di catatan pribadi proyek) |

## 2. Jadwal

Hari unggah = sehari sebelum tayang, mulai 15.05 WIB (setelah batas vidIQ reset).

| Unggah | Tayang | Video | Judul | Berkas | Kat. |
|---|---|---|---|---|---|
| Sab 26 pagi (MANUAL Bu Dewi di Studio) | Sab 26 12.00 | D36 | Penipuan Tiket Konser BTS: Barcode Sudah Ditutup, Mengapa Tiketnya Masih Bisa Ditukar Orang Lain? | Library `tiket-bts/D36/` (video, thumbnail A, youtube.md) | 28 |
| Sab 26 | Min 27 12.00 | F12.5b | Modus Penipuan OTP dan Cara Kerja Autentikasi Dua Langkah \| Informatika Kelas 12 | Pelacak F12.5 (bagian b) | 27 |
| Sab 26 | Min 27 16.00 | S29 | Cara Membuat Website dengan HTML untuk Pemula \| Informatika Kelas 12 | Pelacak S29 | 27 |
| Sab 26 | Min 27 18.00 | T13 | Cara Membuat Chatbot AI dengan Python (Gratis, Tanpa Internet) | Library `tutorial/T13/` (video + thumbnail) | 27 |
| Min 27 | Sen 28 12.00 | S21 | Contoh Program Python If Else dan While untuk Pemula \| Informatika Kelas 11 | Pelacak S21 | 27 |
| Min 27 | Sen 28 16.00 | Context Engineering | Prompt Engineering Sudah Tidak Cukup? Kenalan dengan Context Engineering untuk Coding Agent | laptop folder doc (`Context_Engineering_Coding_Agent.mp4` + `Context_Engineering_Thumbnail_A.jpg`); draf vidIQ sudah disiapkan Claude, tinggal publish | 28 |
| Min 27 | Sen 28 20.00 | D34 | Agen AI OpenAI Meninggalkan Tugasnya untuk Menikah dan Melatih Anak: Apakah AI Punya Kesadaran? | Library `agen-openai/D34/` (versi terbaru + `thumbnail.jpg`); lihat [D34/HANDOFF.md](../episodes/dok/D34/HANDOFF.md) | 28 |
| Sen 28 | Sel 29 12.00 | F12.6a | Cara Membuat Infografik yang Baik \| Informatika Kelas 12 | Pelacak F12.6 (bagian a) | 27 |
| Sen 28 | Sel 29 20.00 | D35 | Sepuluh Ribu Skill Palsu untuk Agen Coding Mencuri Password: Cara Memeriksa Skill Sebelum Dipasang | Library `skill-palsu/D35/` (versi terbaru + `thumbnail.jpg`); lihat [D35/HANDOFF.md](../episodes/dok/D35/HANDOFF.md). PR #74 sudah di-merge | 28 |
| Sen 28 | Sel 29 18.00 | Short F12.4 | Boleh pakai lagu populer di video tugas? 🎵 #shorts | Pelacak F12.4 (Short); `episodes/F12.4/short/youtube.md` | 27 |
| Sel 29 | Rab 30 12.00 | F12.6b | Cara Membuat Video Pendek dan Halaman Web untuk Tugas Sekolah \| Informatika Kelas 12 | Pelacak F12.6 (bagian b) | 27 |
| Sel 29 | Rab 30 18.00 | Short CC01 | Hasil AI Terlalu Norak? Begini Cara Membatalkannya dengan Satu Perintah di Claude Code #shorts | Library `claude-code-pemula/` (`CC01_Short_Rewind.mp4`, youtube.md bagian Short) | 27 |
| Sel 29 | Rab 30 20.00 | D38 | Claude Code Laravel: Kami Menyuruh AI Membuat Aplikasi Tagihan, Lalu Mengujinya dengan Lima Jebakan | Library `claude-code-laravel/D38/` (video + `thumbnail.jpg`); draf vidIQ sudah disiapkan. SYARAT: PR #5 laravel-tiga-bahasa sudah di-merge | 28 |
| Rab 30 | Kam 31 12.00 | F12.7a | Contoh Proyek Akhir (1/2): Masalah, Kebutuhan, dan Desain \| Informatika Kelas 12 | Pelacak F12.7 (bagian a) | 27 |
| Rab 30 | Kam 31 16.00 | Short D31 | Satu Tes Coding dari Rekruter Palsu Membuka Jalan ke Server 1Password dalam Lima Hari #shorts | Library `tes-coding-palsu/D31/short/` | 28 |
| Rab 30 | Kam 31 18.00 | Short T14 | Hitung nilai sekelas dalam sekejap? #shorts | Library `tutorial/T14/` (`T14_Short.mp4`, youtube.md bagian Short) | 27 |
| Kam 31 | Jum 1 Jan 12.00 | F12.7b | Contoh Proyek Akhir (2/2): Membangun, Menguji, dan Memamerkan Aplikasi \| Informatika Kelas 12 | Pelacak F12.7 (bagian b) | 27 |
| Kam 31 | Jum 1 Jan 16.00 | Short S11 | Kunci kedua untuk akunmu 🔐 #shorts | Pelacak S11 (Short); `episodes/sim/S11/short/youtube.md` | 27 |
| Kam 31 | Jum 1 Jan 18.00 | Short F12.5 | Uang QRIS-mu bisa masuk ke penipu? 📲 #shorts | Pelacak F12.5 (Short); `episodes/F12.5/short/youtube.md` | 27 |
| Jum 1 Jan | Sab 2 Jan 12.00 | Short D26 | AI Bikin Kode Makin Cepat, Kenapa Proyeknya Justru Makin Lambat? #shorts | laptop folder doc (`D26_Short.mp4`); deskripsi di Pelacak D26 | 28 |
| Sab 16 Jan | Min 17 Jan 18.00 | Short S12 | Cara aman menyimpan banyak password 🔐 #shorts | Pelacak S12 (Short); `episodes/sim/S12/short/youtube.md` | 27 |
| Jum 1 Jan | Sab 2 Jan 18.00 | Short D29 | AI Ambil Tugas Junior, Gimana Pemula Bisa Jadi Senior? #shorts | laptop folder doc (`D29_Short.mp4`); deskripsi di Pelacak D29 | 28 |
| Sab 2 Jan | Min 3 Jan 12.00 | Short D32 | Kucing Berbulu Ini Bukan Rekaman, Seluruh Filmnya Dibuat AI Hanya dengan Kode #shorts | Library `opus-56/D32/short/` (dipindah dari Rab 30 16.00 untuk D38) | 28 |
| Sab 2 Jan | Sab 2 Jan 20.00 | D40 | Dukcapil dan Google Dibobol di Minggu yang Sama: Kenapa Hacker Mengincar Server yang Terlupakan? | Library `server-terlupakan/D40/` (thumbnail A); baris [link D33] dihapus; syarat PR #83 di-merge | 28 |
| Sab 2 Jan | Min 3 Jan 16.00 | D33 | Tutorial Backup Anti Ransomware: Membuat Backup VPS yang Tidak Bisa Dihapus Hacker dengan Restic | Library `backup-anti-ransomware/D33/` (video + `D33_thumbnail.jpg`); ganti `TAUTAN_D25` dengan https://youtu.be/l73npWvY-CU | 28 |
| Min 3 Jan | Sen 4 Jan 20.00 | D39 | Claude Desktop Diam-diam Memeriksa Laptop Penggunanya, Lalu Apa Saja yang Sebenarnya Dikumpulkan? | Library `umber-finch/D39/` (thumbnail A); PR #82 sudah di-merge | 28 |

Kategori 27 = Pendidikan, 28 = Sains & Teknologi. Seri S dan F12 tanpa thumbnail khusus. Short tanpa thumbnail.

Link video utama untuk deskripsi Short (ganti "[link video]" atau "lihat video terkait"): D26 https://youtu.be/fe9KkEiPDbY · F12.4a https://youtu.be/_EB0RGKOWAU · D32 https://youtu.be/4hqN8vYWw_0 · CC01 https://youtu.be/Ya1yUsGUGkc · D31 https://youtu.be/9G2Y9uWUvcc · T14 https://youtu.be/mI8VZO6rr9I · S11 https://youtu.be/n__zlRvnDAQ · F12.5a https://youtu.be/NVCVYrqwPO0. Video yang baru tayang Sab 26 Des (F12.4b, D29, S12): ambil link-nya dari kanal atau Pelacak.

## 3. Langkah manual di YouTube Studio

1. Studio > Buat > Upload video > pilih MP4.
2. Judul dan deskripsi persis dari sumber metadata (hapus tanda markdown `**`, `*`, backtick; deskripsi tidak boleh memuat `<` atau `>`).
3. Thumbnail khusus hanya untuk T13, Context Engineering (A), D34 (A), D35 (A), dan D33. Thumbnail B dipakai di Test & Compare.
4. Audiens: "Tidak, video ini tidak dibuat untuk anak-anak".
5. Tampilkan lainnya: tag, kategori, bahasa Indonesia, "Konten yang diubah atau sintetis" = Tidak.
6. Short: isi "Video terkait" dengan video utamanya.
7. Visibilitas > Jadwalkan > tanggal dan jam dari tabel (zona Jakarta).
8. Catat link (bagian 4 dan 6).

Lewat vidIQ (cara Claude): unggah media → draf (privacyStatus public, publishAt +07:00, containsSyntheticMedia false) → tepat sebelum publish perbarui publishAt dan pastikan scheduledFor terisi → publish → tunggu completed → oEmbed `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<ID>&format=json` harus 403 (masih Pribadi sampai jam tayang). rateLimitExceeded dari YouTube biasanya lolos sendiri dalam 5–10 menit.

## 4. Pencatatan

- **Pelacak**: tandai bagian yang diunggah (video, bagian a/b, Short) dan isi link-nya. Short yang belum diunggah tetap "belum". Id baris berkode titik memakai garis bawah (F12_4, F12_5, F12_6, F12_7). Context Engineering = baris CE01.
- **Alamat Video**: hanya pelajaran Informatika (F12.x, S, K, D-kurikulum), di hari yang sama. Tidak untuk T, dokumenter, CC01, Context Engineering, atau Short.
- **Berkas ini**: satu baris di bagian 6, lalu commit dan push.

## 5. Yang diunggah Bu Dewi manual (jangan diunggah tanpa izin)

Video panjang D36 (Bu Dewi pilih 26 Des 07.27 WIB: unggah manual, tayang Sab 26 12.00; draf vidIQ JANGAN dipublish).
Short: K20, T12, D27, D28, GDN01, D30, D24, D25, D9.4/D9.5/D9.6, K16, K26, S20, R01 short5, Context Engineering, D33, D34, D35, D36, D38, dan seri SA01/SB01/SL01/SP01/SPK01 yang sebagian sudah diunggah.
Hanya di Studio: Related video Short, komentar tersemat, layar akhir, Test & Compare.

Setelah 3 Jan 2027 belum ada jadwal yang disetujui. Stok video panjang tahap 1 habis setelah F12.7b; tahap 2 (41 simulasi) masih usulan.

## Simulasi 2 per hari (4–24 Jan 2027)

Disetujui Bu Dewi lewat kartu "Simulasi 3/hari" (1 Jan 2027 06.32 WIB), lalu diubah menjadi 2 per hari mulai Sen 4 Jan (Bu Dewi "Ya", 2 Jan 19.07 WIB, atas usulan 2 simulasi per hari agar satu jatah unggah per hari tersedia untuk topik hangat). Tayang pukul 12.00 dan 16.00 WIB, Publik, kategori 27, AI use Tidak, bukan untuk anak, tanpa thumbnail khusus. Jatah ketiga tiap hari (tayang 20.00) untuk video topik hangat yang sudah disetujui Bu Dewi; bila tidak ada, dibiarkan kosong. Short simulasi tetap diunggah Bu Dewi manual (kecuali Short S12 di tabel ini). Metadata lengkap (judul, deskripsi, tag, komentar tersemat, id berkas Pelacak) di `handoff/metadata-unggah.json` dengan kunci kode simulasi. Berkas MP4: Pelacak `episodes/<kode>` → `unduh.<kode>.s.id`. Setelah terkirim: Pelacak up + link, dan Alamat Video `video/<kode>`.

| Hari unggah 15.05 | Tayang | Kode | Judul |
|---|---|---|---|
| Min 3 Jan | Sen 4 Jan 12.00 | S17 | Cara Mengganti Password WiFi dan Mengamankan Router di Rumah \| Informatika Kelas 9–11 |
| Min 3 Jan | Sen 4 Jan 16.00 | S18 | Cara Cek IP Address dan Ping di CMD \| Informatika Kelas 11 |
| Sen 4 Jan | Sel 5 Jan 12.00 | K12 | Siklus Fetch Decode Execute: Cara Kerja CPU Langkah demi Langkah \| Informatika Kelas 10 |
| Sen 4 Jan | Sel 5 Jan 16.00 | S13 | Cara Mengamankan HP dari Virus dan Aplikasi Berbahaya \| Informatika Kelas 9 |
| Sel 5 Jan | Rab 6 Jan 12.00 | S22 | Binary Search dan Bubble Sort di Python untuk Pemula \| Informatika Kelas 11 |
| Sel 5 Jan | Rab 6 Jan 16.00 | K14 | Cara Kerja Verifikasi Dua Langkah dan Kode OTP \| Informatika Kelas 10 |
| Rab 6 Jan | Kam 7 Jan 12.00 | K11 | Bahaya File APK di Grup Chat: Cara Kerja Aplikasi Berbahaya \| Informatika Kelas 9 |
| Rab 6 Jan | Kam 7 Jan 16.00 | S24 | Cara Membaca File CSV dan Menguji Program di Python \| Informatika Kelas 11 |
| Kam 7 Jan | Jum 8 Jan 12.00 | K24 | Algoritma Dijkstra Langkah demi Langkah \| Informatika Kelas 12 |
| Kam 7 Jan | Jum 8 Jan 16.00 | S16 | Cara Membuka Task Manager dan Melihat RAM di HP \| Informatika Kelas 10 |
| Jum 8 Jan | Sab 9 Jan 12.00 | S28 | Cara Edit Video Pendek di HP untuk Tugas Sekolah \| Informatika Kelas 9–12 |
| Jum 8 Jan | Sab 9 Jan 16.00 | K15 | Contoh Soal Array, Stack, dan Queue \| Informatika Kelas 10 |
| Sab 9 Jan | Min 10 Jan 12.00 | K09 | Cara Membuat Trace Table Perulangan \| Informatika Kelas 9 |
| Sab 9 Jan | Min 10 Jan 16.00 | S19 | Cara Membuat Server Web Sederhana dengan Python \| Informatika Kelas 11 |
| Min 10 Jan | Sen 11 Jan 12.00 | K05 | Perbedaan Queue dan Stack: Antrean dan Tumpukan \| Informatika Kelas 7 |
| Min 10 Jan | Sen 11 Jan 16.00 | S09 | Cara Mencari di Google Lebih Tepat dengan Operator Pencarian \| Informatika Kelas 7–11 |
| Sen 11 Jan | Sel 12 Jan 12.00 | S05 | Cara Membersihkan Data CSV di Spreadsheet \| Informatika Kelas 11–12 |
| Sen 11 Jan | Sel 12 Jan 16.00 | K19 | Linear Search vs Binary Search: Kompleksitas Algoritma untuk Pemula \| Informatika Kelas 11 |
| Sel 12 Jan | Rab 13 Jan 12.00 | K08 | Cara Hoaks Menyebar di Grup Chat Kelas \| Informatika Kelas 8 |
| Sel 12 Jan | Rab 13 Jan 16.00 | S23 | Algoritma Greedy Uang Kembalian dengan Python \| Informatika Kelas 11–12 |
| Rab 13 Jan | Kam 14 Jan 12.00 | K10 | Cara Kerja Paket Data dari HP ke Server \| Informatika Kelas 9 |
| Rab 13 Jan | Kam 14 Jan 16.00 | S32 | Cara Membaca Spesifikasi Laptop dan Menyusun Anggaran \| Informatika Kelas 11 |
| Kam 14 Jan | Jum 15 Jan 12.00 | S25 | Queue, Dictionary, dan Linked List di Python \| Informatika Kelas 12 |
| Kam 14 Jan | Jum 15 Jan 16.00 | K22 | Cara Kerja Firewall Memeriksa Paket dan Port \| Informatika Kelas 11 |
| Jum 15 Jan | Sab 16 Jan 12.00 | K13 | Cara Kerja Sistem Operasi Membagi Prosesor dan Memori \| Informatika Kelas 10 |
| Jum 15 Jan | Sab 16 Jan 16.00 | S26 | Algoritma Dijkstra dan Regresi Linear dengan Python \| Informatika Kelas 12 |
| Sab 16 Jan | Min 17 Jan 12.00 | K06 | Cara Kerja Binary Search dan Selection Sort untuk Pemula \| Informatika Kelas 8 |
| Sab 16 Jan | Min 17 Jan 16.00 | S14 | Cara Mengatur Privasi Akun Media Sosial \| Informatika Kelas 9 |
| Min 17 Jan | Sen 18 Jan 12.00 | S06 | Cara Membuat Garis Tren dan Prediksi di Spreadsheet \| Informatika Kelas 12 |
| Min 17 Jan | Sen 18 Jan 16.00 | K18 | Cara Melacak Program Python Baris demi Baris \| Informatika Kelas 11 |
| Sab 16 Jan | Min 17 Jan 18.00 | Short S12 | Cara aman menyimpan banyak password 🔐 #shorts (Pelacak S12 Short; `episodes/sim/S12/short/youtube.md`; kategori 27) |
| Sen 18 Jan | Sel 19 Jan 12.00 | K07 | Cara Menelusuri Flowchart Percabangan \| Informatika Kelas 8 |
| Sen 18 Jan | Sel 19 Jan 16.00 | S30 | Cara Membuat Infografis Sederhana Satu Halaman \| Informatika Kelas 12 |
| Sel 19 Jan | Rab 20 Jan 12.00 | K21 | Cara Kerja Enkapsulasi TCP/IP pada Paket Data \| Informatika Kelas 11 |
| Sel 19 Jan | Rab 20 Jan 16.00 | S08 | Cara Membuat Slide Presentasi yang Jelas untuk Tugas Sekolah \| Informatika Kelas 7–9 |
| Rab 20 Jan | Kam 21 Jan 12.00 | S27 | Cara Membuat Formulir Online yang Rapi \| Informatika Kelas 10 |
| Rab 20 Jan | Kam 21 Jan 16.00 | K23 | Cara Kerja Binary Search Tree dan Hash Map \| Informatika Kelas 12 |
| Kam 21 Jan | Jum 22 Jan 12.00 | K17 | Cara Melacak Pseudocode dengan Tabel Jejak \| Informatika Kelas 10 |
| Kam 21 Jan | Jum 22 Jan 16.00 | S15 | Cara Mengamankan Dompet Digital dan E-Wallet \| Informatika Kelas 12 |
| Jum 22 Jan | Sab 23 Jan 12.00 | K25 | Regresi Linear: Cara Mencari Garis Tren Terbaik \| Informatika Kelas 12 |
| Jum 22 Jan | Sab 23 Jan 16.00 | S07 | Cara Merapikan Dokumen dan Menyimpannya sebagai PDF \| Informatika Kelas 7 |
| Sab 23 Jan | Min 24 Jan 12.00 | S31 | Cara Menulis Atribusi Lisensi Creative Commons \| Informatika Kelas 10 |

## 6. Log (tambahkan baris setiap selesai unggah)

| Waktu (WIB) | Oleh | Video | Link | Catatan |
|---|---|---|---|---|
| 25 Des 23.25 | Claude | Context Engineering | (draf, belum publish) | video + thumbnail A di vidIQ; Claude mempublish Min 27 15.05 |
| 26 Des 02.10 | Claude | D34 | (belum) | dijadwalkan Sen 28 20.00; Short D29 pindah ke Sab 2 Jan 18.00 |
| 26 Des 03.25 | Claude | D35 | (belum) | dijadwalkan Sel 29 20.00 (unggah Sen 28); Short D26 pindah ke Sab 2 Jan 12.00 |
| 26 Des 07.35 | Claude | D36 | (Bu Dewi unggah manual) | Bu Dewi pilih tayang Sab 26 12.00 lewat Studio; T13 tetap Min 27 18.00; draf vidIQ D36 dibiarkan tanpa publish. Setelah tayang: isi up + link di Pelacak episodes/D36 |
| 26 Des 15.20 | Claude | F12.5b | https://youtu.be/Wf5KssOmO84 | Pribadi sampai Min 27 12.00; pelacak + Alamat Video diisi |
| 26 Des 15.20 | Claude | S29 | https://youtu.be/kCISRaUPkdM | Pribadi sampai Min 27 16.00; pelacak + Alamat Video diisi |
| 26 Des 15.20 | Claude | T13 | https://youtu.be/P-upmdhmhng | Pribadi sampai Min 27 18.00; pelacak diisi (seri T tidak masuk Alamat Video) |
| 26 Des 15.20 | Claude | D36 (cek) | https://youtu.be/r7UTB5al0WY | sudah tayang (unggahan manual Bu Dewi); pelacak sudah terisi |
| 26 Des 16.15 | Bu Dewi (dicek Claude) | Short D36 | https://youtu.be/pz6SlTQrAa0 | unggahan manual Bu Dewi; link dicatat di Pelacak D36 |
| 27 Des 15.20 | Claude | S21 | https://youtu.be/u6mFgHXh4Cg | Pribadi sampai Sen 28 12.00; pelacak + Alamat Video diisi |
| 27 Des 15.20 | Claude | Context Engineering | https://youtu.be/4sTB8NJvbTg | Pribadi sampai Sen 28 16.00; pelacak CE01 diisi; Short CE manual Bu Dewi |
| 27 Des 15.20 | Claude | D34 | https://youtu.be/4w-bipw2Krw | Pribadi sampai Sen 28 20.00; versi tanpa Catatan Bu Dewi; pelacak diisi; Short D34 manual Bu Dewi |
| 27 Des 18.15 | Claude | D38 | (draf, belum publish) | Bu Dewi "jadwalkan tayangnya" 27 Des 18.08: tayang Rab 30 20.00, unggah Sel 29 menggantikan Short D32 (pindah ke Min 3 Jan 12.00); syarat PR #5 laravel-tiga-bahasa di-merge |
| 28 Des 15.05 | Claude | F12.6a | https://youtu.be/aYyK9lSHMbQ | Publik Sel 29 12.00 (sudah tayang); pelacak + Alamat Video diisi (dicatat 30 Des) |
| 28 Des 15.05 | Claude | Short F12.4 | https://youtu.be/9DRzWRd9Fds | Publik Sel 29 18.00 (sudah tayang); pelacak diisi |
| 28 Des 15.05 | Claude | D35 | https://youtu.be/sWd_Fy8Xu-s | Publik Sel 29 20.00 (sudah tayang); pelacak diisi; Short D35 manual Bu Dewi |
| 30 Des 08.40 | Claude | F12.6b | https://youtu.be/7x-Nm2rrY_w | batch Sel 29 terkirim terlambat (sudah tayang); pelacak + Alamat Video diisi |
| 30 Des 08.40 | Claude | Short CC01 | https://youtu.be/yhAODOIjxa0 | batch Sel 29 (sudah tayang); pelacak diisi |
| 30 Des 08.40 | Claude | D38 | https://youtu.be/w3jFIDg3F9E | batch Sel 29 (sudah tayang); PR #5 laravel-tiga-bahasa sudah merge; pelacak diisi; Short D38 manual Bu Dewi |
| 30 Des 20.10 | Claude | F12.7a | https://youtu.be/LfGpj71aTBk | Pribadi sampai Kam 31 12.00; pelacak + Alamat Video diisi |
| 30 Des 20.10 | Claude | Short D31 | https://youtu.be/kehDe0dbATg | Pribadi sampai Kam 31 16.00; pelacak diisi |
| 30 Des 20.10 | Claude | Short T14 | https://youtu.be/ntVdCszwdRQ | Pribadi sampai Kam 31 18.00; pelacak diisi |
| 31 Des 15.55 | Claude | F12.7b | https://youtu.be/2P7uvdkzgG0 | Pribadi sampai Jum 1 Jan 12.00; pelacak + Alamat Video diisi (rateLimit, lolos percobaan ke-6) |
| 31 Des 15.55 | Claude | Short S11 | https://youtu.be/3FCbC1OuAo0 | Pribadi sampai Jum 1 Jan 16.00; pelacak diisi |
| 31 Des 15.55 | Claude | Short F12.5 | https://youtu.be/SA1wYZ-s1mo | Pribadi sampai Jum 1 Jan 18.00; pelacak diisi |
| 1 Jan 15.08 | Claude | D37 | https://youtu.be/0hjz65ILWFk | Pribadi sampai Jum 1 Jan 20.00; disetujui kartu Bu Dewi "Yes, publish tonight" 1 Jan; tautan D35 diisi, tautan D33 ditambahkan setelah D33 tayang Min 3 Jan; pelacak diisi; Short D37 manual Bu Dewi |
| 1 Jan 15.10 | Claude | Short D29 | https://youtu.be/4MIadzGFSuw | Pribadi sampai Sab 2 Jan 18.00; pelacak diisi |
| 1 Jan 15.10 | Claude | Short D26 | https://youtu.be/eU-KdTeqsWI | Pribadi sampai Sab 2 Jan 12.00; berkas revisi (v2); pelacak diisi |
| 2 Jan 08.20 | Claude | D40 | (draf, belum publish) | Bu Dewi "Ya jadwalkan. Gunakan thumbnail yg pertama" 2 Jan 07.52: tayang Sab 2 Jan 20.00, unggah batch Sab 15.05 menggantikan Short S12 (pindah ke Min 17 Jan 18.00, batch Sab 16 Jan); syarat PR #83 di-merge |
| 2 Jan 15.15 | Claude | Short D32 | https://youtu.be/pPfkyy8Ykcs | Pribadi sampai Min 3 Jan 12.00; pelacak diisi |
| 2 Jan 15.40 | Claude | D33 | https://youtu.be/E-JhddebEgU | Pribadi sampai Min 3 Jan 16.00 (rateLimit, lolos percobaan ke-7); pelacak diisi; Short D33 manual Bu Dewi |
| 2 Jan 15.45 | Claude | D40 | (draf, ditahan) | PR #83 belum di-merge; kuota ketiga hari ini disimpan; dikirim bila merge sebelum 19.00 WIB |
| 2 Jan 18.42 | Claude | D40 | https://youtu.be/j-tbNsZLL_o | PR #83 di-merge 18.40; Pribadi sampai Sab 2 Jan 20.00; thumbnail A; pelacak diisi; Short D40 manual Bu Dewi |
| 2 Jan 19.20 | Claude | D39 + simulasi | (draf) | Bu Dewi "Ya" 2 Jan 19.07: D39 tayang Sen 4 Jan 20.00 (unggah Min 3 Jan bersama S17, S18); simulasi jadi 2 per hari (12.00, 16.00) sampai Min 24 Jan; jatah 20.00 untuk topik hangat; tautan D33 ditambahkan ke deskripsi D37 + D40 setelah Min 3 Jan 16.00 (Bu Dewi "Ya") |
