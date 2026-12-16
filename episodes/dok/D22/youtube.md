# YouTube: D22 Claude Code Bisa Menjalankan Virus Saat Kamu Membuka Sebuah Repo? Begini Cara Kerja Worm AI Hulud

## Pengaturan unggah (wajib)
- Penonton: **Tidak, video ini tidak dibuat untuk anak-anak**.
- Konten diubah atau sintetis (AI use): **Ya** (narasi suara sintetis ElevenLabs).
- Semua layar digambar dengan kode sebagai aplikasi generik (tanpa logo dan tanpa tangkapan layar). Nama Claude Code, Cursor, Gemini CLI, VS Code, dan GitHub hanya ditulis sebagai teks. Teks dialog trust di bab 4 disalin dari layar Claude Code 2.1.348 saat uji kami.
- Layar akhir: 20 detik terakhir (mulai sekitar 12:30, durasi total sekitar 12:50). Separuh bawah layar sengaja dikosongkan. Saran: video D19 "Bisakah Claude Code Dipakai Gratis?" dan video celah Chrome (D12), plus tombol subscribe.
- Thumbnail: `thumbnail.jpg` (A, "BUKA REPO, LAPTOP IKUT KENA?") dan `thumbnail_b.jpg` (B, "WORM DI .claude/, AI-NYA TIDAK SADAR?") untuk Test & compare.
- Kartu status di awal bab 1 bertuliskan "Status per 16 Des 2026". Bila video diunggah jauh setelah tanggal itu, cek dulu kabar terbaru AI Hulud.

## Judul
Claude Code Bisa Menjalankan Virus Saat Kamu Membuka Sebuah Repo? Begini Cara Kerja Worm AI Hulud

## Alternatif judul untuk A/B testing (Test & compare di YouTube Studio)
- A (utama): Claude Code Bisa Menjalankan Virus Saat Kamu Membuka Sebuah Repo? Begini Cara Kerja Worm AI Hulud
- B: Worm AI Hulud Menyerang Claude Code, Cursor, dan Gemini CLI: Cara Mengecek Apakah Laptopmu Ikut Terinfeksi
- C: Cukup dengan git pull, Repo Kamu Bisa Berubah Menjadi Penyebar Virus untuk Agen AI

A menjual rasa penasaran, B memuat nama alat yang dicari orang dan janji praktis (cara mengecek), dan C menonjolkan temuan uji kami. Ketiganya kalimat lengkap.

## Deskripsi
Pada 7 Desember 2026, file berbahaya masuk ke 345 repo GitHub hanya dalam 44 menit, dan yang menjalankannya bukan developer, melainkan agen AI coding yang membuka folder repo itu. Di video ini kami membedah worm AI Hulud: asal-usulnya dari keluarga Shai-Hulud, mengapa model AI tidak bisa menyadarinya, dan tiga uji kami sendiri di Claude Code 2.1.348 tentang kapan Claude Code bertanya dan kapan sebuah hook langsung berjalan, misalnya setelah satu git pull. Kami juga membuat dua alat gratis untuk mengecek laptop dan repo-mu, serta alarm yang memberi peringatan setelah git pull.

Alat gratis (cek-ai-hulud dan alarm git pull, lisensi MIT) dan daftar periksa PDF satu halaman:
https://github.com/listyantidewi1/animasi-informatika/tree/main/bahan-tutorial/cek-ai-hulud

Bab:
0:00 Pembuka
0:57 Apa yang terjadi di GitHub
2:37 Worm yang terus berganti wujud
4:08 Mengapa AI-nya tidak sadar
5:37 Uji: kapan Claude Code bertanya
7:53 Cara worm ini menyebar dan mencuri
9:19 Dua alat gratis untuk mengecek
10:53 Kalau hasilnya bahaya, dan cara mencegahnya

Catatan uji: tiga percobaan dilakukan pada 16 Desember 2026 dengan Claude Code 2.1.348 di folder dan HOME terpisah, memakai hook aman yang hanya menulis file halo.txt. Tidak ada payload worm asli yang dijalankan atau ditampilkan. Perilaku Claude Code bisa berubah di versi berikutnya, jadi uji lagi di versimu. Angka korban berbeda antarsumber (385 repo di laporan AIR, lebih dari 400 di sebagian liputan); video ini memakai angka laporan AIR.

Kalau alat kami memberi label BAHAYA: jangan cabut token dari laptop yang masih terinfeksi. Bersihkan laptop dulu, lalu cabut dan ganti token dari perangkat lain yang bersih.

Keterbukaan: video ini dibuat dengan bantuan Claude buatan Anthropic (riset, pengujian, dan animasi), dan Claude Code yang dibahas juga buatan Anthropic. Naskah diperiksa faktanya oleh manusia. Narasi memakai suara sintetis ElevenLabs; naskah, riset, dan pemeriksaan oleh Bu Dewi. Animasi, musik, dan efek suara dibuat dengan kode oleh I Teach Software Engineering.

Subscribe: https://www.youtube.com/@iTeachSWE

Sumber:
- AIR Security, laporan AI Hulud (10 Des 2026): https://www.air.security/blog-posts/ai-hulud
- TechCrunch, A new kind of cyberattack is targeting coding agents (15 Des 2026): https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/
- Hackread, New Shai-Hulud Variant AI Hulud Targets AI Agents: https://hackread.com/shai-hulud-ai-hulud-ai-agents-github-repositories/
- Dark Reading, Shai-Hulud Returns, This Time Targeting AI Agents: https://www.darkreading.com/cyberattacks-data-breaches/shai-hulud-returns-targeting-ai-agents
- Aikido, paket npm Red Hat terkena Miasma: https://www.aikido.dev/blog/red-hat-npm-packages-compromised-credential-stealing-worm
- Dokumentasi hook Claude Code: https://code.claude.com/docs/en/hooks

#ClaudeCode #keamanansiber #AIHulud

## Tag
ai hulud, shai hulud, worm github, claude code, claude code hook, keamanan claude code, cursor, gemini cli, vs code tasks, malware github, supply chain attack, keamanan siber indonesia, git pull, sessionstart hook, disableAllHooks, cek virus repo, token github dicuri, agen ai coding, ai coding indonesia, i teach software engineering

## Komentar tersemat
Sudah menjalankan cek-ai-hulud di laptopmu? Tulis hasilnya di bawah: AMAN, PERIKSA, atau BAHAYA. Kalau dapat label PERIKSA dan bingung membaca hook-nya, tempel perintahnya (tanpa token atau rahasia) di komentar, nanti kami bantu baca.
