# YouTube: D40 Dukcapil dan Google Dibobol di Minggu yang Sama: Kenapa Hacker Mengincar Server yang Terlupakan?

## Pengaturan unggah (wajib)
- Penonton: **Tidak, video ini tidak dibuat untuk anak-anak**.
- Konten diubah atau sintetis (AI use): **Tidak** (animasi yang digambar dengan kode, bukan rekaman realistis; aturan kanal 17 Des 2026). Narasi suara sintetis disebut di deskripsi dan di layar penutup.
- Kategori: Sains & Teknologi (28).
- Gaya visual baru "denah gedung malam" (cetak biru) digambar dengan kode. Semua layar (terminal, browser, chat HP, formulir 8-K) adalah tiruan generik tanpa logo. Tidak ada logo Dukcapil, BSSN, Google, Microsoft, atau Cloudflare; nama-nama itu hanya ditulis sebagai teks. Tidak ada wajah orang sungguhan.
- Lab di bab 6 adalah keluaran ASLI `cek_server_lupa.py` terhadap empat server tiruan di 127.0.0.1 dengan domain `sekolah.example` (bukan milik siapa pun). Kami tidak memindai server pemerintah atau milik orang lain.
- Layar akhir: 20 detik terakhir (mulai sekitar 13:27, durasi total 13:47). Separuh kanan layar sengaja dikosongkan. Saran: D25 "Ransomware Biznet Gio" dan D33 "tutorial backup anti ransomware" (keduanya disebut di narasi b7_7), plus tombol subscribe.
- Thumbnail: `thumbnail.jpg` (A, "LEWAT PINTU MANA?") dan `thumbnail_b.jpg` (B, "MASIH NYALA?") untuk Test & compare. Keduanya tidak membocorkan jalan masuknya.
- Fakta per 1 Jan 2027. Bila diunggah jauh setelah tanggal itu, cek dulu kabar terbaru: hasil forensik Dukcapil/BSSN, dan apakah Google sudah menjelaskan soal bobot model.
- Setelah D33 tayang (Min 3 Jan 16.00), isi tautan D33 di deskripsi (baris [link D33]).

## Judul
Dukcapil dan Google Dibobol di Minggu yang Sama: Kenapa Hacker Mengincar Server yang Terlupakan?

## Alternatif judul untuk A/B testing (Test & compare di YouTube Studio)
- A (utama): Dukcapil dan Google Dibobol di Minggu yang Sama: Kenapa Hacker Mengincar Server yang Terlupakan?
- B: Ransomware Dukcapil dan Kode Gemini 4 Dicuri: Dua Serangan Malam Natal Lewat Pintu yang Sama
- C: Server Dukcapil Dikunci Tanpa Kata Sandi: Begini Cara Ransomware Sorry Masuk ke Server Pemerintah

A memakai dua nama yang sedang dicari ("Dukcapil", "Google") dan satu pertanyaan, B memuat kata kunci ransomware dan Gemini 4, C menonjolkan cara serangannya masuk. Ketiganya kalimat lengkap dan tidak lebih dari 100 karakter.

## Deskripsi
Pada malam Natal 2026, server Dukcapil dikunci oleh ransomware Sorry sehingga layanan KTP di 514 kabupaten dan kota berhenti. Pada malam yang sama, seseorang menyalin kode dua model Gemini 4 dari sebuah lingkungan uji milik Google. Di video ini kami menelusuri bagaimana keduanya terjadi: celah NemesIIS (CVE-2026-142748) di server IIS/ASP.NET yang bisa dipakai tanpa kata sandi, lingkungan uji yang dibobol lewat kredensial karyawan, dan mengapa agen AI sekarang memburu server lama, staging, dan server uji lebih dulu. Di akhir video ada praktik legal mencari server yang terlupakan milik sendiri, plus apa yang perlu dilakukan warga biasa.

Skrip gratis cek_server_lupa.py, server tiruan untuk latihan, dan daftar periksa satu halaman (PDF):
https://github.com/listyantidewi1/animasi-informatika/tree/main/bahan-tutorial/cek-server-lupa

Bab:
0:00 Pembuka
1:07 Malam Natal di Dukcapil
2:48 Pintu tanpa kata sandi
4:39 Malam Natal di Google
6:54 Pola yang sama
8:29 Mengapa agen AI membuatnya lebih berbahaya
9:36 Mencari server yang terlupakan milik sendiri
11:56 Untuk kita yang bukan pengelola server

Video terkait:
- Ransomware Biznet Gio: mengapa backup ikut terkunci: https://youtu.be/l73npWvY-CU
- Tutorial backup anti ransomware: [link D33]

Catatan: jalur masuk lewat NemesIIS adalah keterangan CSIRT Kabupaten Kutai Timur yang dikutip Katadata; pemeriksaan forensik Dukcapil dan BSSN masih berjalan per 1 Jan 2027. Lakukan praktik di video hanya pada domain dan server yang kamu kelola, atau yang sudah memberi izin tertulis.

Keterbukaan: video ini dibuat dengan bantuan Claude buatan Anthropic (riset dan animasi). Naskah diperiksa faktanya oleh manusia. Narasi memakai suara sintetis ElevenLabs. Animasi, musik, dan efek suara dibuat dengan kode oleh I Teach Software Engineering.

Subscribe: https://www.youtube.com/@iTeachSWE

Sumber:
- Katadata, Kronologi Dukcapil Diserang Ransomware Sorry, Hacker Tak Perlu Password (31 Des 2026): https://katadata.co.id/digital/teknologi/6b359c46b3978/kronologi-dukcapil-diserang-ransomware-sorry-hacker-tak-perlu-password
- Unit 42, NemesIIS CVE-2026-142748: https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
- CISA, peringatan 10 Des 2026: https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerabilities-impacting-aspnet-and-net-framework-require-immediate-patching
- Google, Unauthorized exfiltration from a testing environment (29 Des 2026): https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/
- CNBC, 29 Des 2026: https://www.cnbc.com/2026/12/29/google-says-attacker-stole-code-of-gemini-ai-models-in-cyber-breach.html
- TechCrunch, 23 Des 2026: https://techcrunch.com/2026/12/23/cloudflare-reports-3000-jump-in-cyberattack-response-calls-in-december-as-ai-hacking-takes-off/
- Cloudflare: https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/
- Katadata, PP Pelindungan Data Pribadi berlaku Januari 2027: https://katadata.co.id/finansial/makro/6a9979b7c5745/pp-pelindungan-data-pribadi-berlaku-januari-2027-ini-aturan-baru-data-anak
- Bisnis, hak gugat dan ganti rugi: https://teknologi.bisnis.com/read/20260902/84/2000857/masyarakat-dapat-gugat-dan-terima-ganti-rugi-atas-pelanggaran-data-pribadi

#ransomware #dukcapil #keamanansiber

## Tag
ransomware dukcapil, ransomware sorry, dukcapil diretas, server dukcapil, gemini 4 dicuri, google diretas, nemesiis, cve-2026-142748, iis asp.net, server staging, server yang terlupakan, certificate transparency, crt.sh, cek subdomain, keamanan siber indonesia, pp 33 2026, pelindungan data pribadi, i teach software engineering

## Komentar tersemat
Berapa subdomain yang kamu temukan di crt.sh untuk domain milikmu sendiri, dan adakah yang namanya staging, dev, atau lama? Tulis jumlahnya saja di bawah, tanpa menyebut alamatnya.
