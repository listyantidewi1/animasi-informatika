# YouTube: D35 Sepuluh Ribu Skill Palsu untuk Agen Coding Mencuri Password

## Pengaturan unggah (wajib)
- Penonton: **Tidak, video ini tidak dibuat untuk anak-anak**.
- Konten diubah atau sintetis (AI use): **Tidak** (animasi yang digambar dengan kode, bukan rekaman realistis; aturan kanal 17 Des 2026). Narasi suara sintetis disebut di deskripsi.
- Kategori: Sains & Teknologi (28).
- Gaya visual baru "pasar skill malam" (rak skill, kardus paket, terminal laptop percobaan) digambar dengan kode. Logo JFrog, Vercel, skills.sh, GitHub, dan Anthropic tidak ditampilkan; nama-nama itu hanya ditulis sebagai teks, dan setiap angka diberi label sumber di layar.
- Bab praktik (5 sampai 7) memakai **keluaran asli** dari laptop percobaan dengan skill **tiruan yang tidak berbahaya** (dijelaskan di narasi b5_1 dan di layar). Setiap perintah punya label "Salin dari" ke `bahan-tutorial/skill-palsu-lab/PERINTAH.md`, jadi **PR berisi folder itu wajib di-merge sebelum tayang** supaya tautannya hidup.
- Layar akhir: 20 detik terakhir (mulai sekitar 17:50, durasi total 18:11). Saran: CC01 "Claude Code Tutorial untuk Pemula" dan D22 "worm AI Hulud" (keduanya disebut di narasi penutup), plus tombol subscribe.
- Thumbnail: `thumbnail.jpg` (A, "216.379 INSTALL. AMAN DIPASANG?") dan `thumbnail_b.jpg` (B, "SKILL PALSU MENCURI PASSWORD?") untuk Test & compare. Keduanya tidak membocorkan jawaban.
- **Catatan Bu Dewi belum ada** di versi ini (bab 8 langsung ke penutup). Bila Bu Dewi mengirim bahan, versi baru menggantikan berkas ini sebelum unggah.
- Fakta per 24 Des 2026 (pembaruan terakhir laporan JFrog). Bila diunggah jauh setelah tanggal itu, cek dulu pembaruan di laporan JFrog dan buletin Vercel.

## Judul
Sepuluh Ribu Skill Palsu untuk Agen Coding Mencuri Password: Cara Memeriksa Skill Sebelum Dipasang

## Alternatif judul untuk A/B testing (Test & compare di YouTube Studio)
- A (utama): Sepuluh Ribu Skill Palsu untuk Agen Coding Mencuri Password: Cara Memeriksa Skill Sebelum Dipasang
- B: Skill Claude Code Palsu Bisa Mencuri Password: Begini Cara Memeriksa Skill Sebelum Kamu Memasangnya
- C: Agen Coding Bilang Semuanya Beres, Padahal Skill yang Kamu Pasang Diam-diam Menjalankan Perintah

Ketiganya kalimat lengkap, tidak lebih dari 100 karakter, dan tidak menyebut kesimpulan.

## Deskripsi
Sebuah skill bernama react-best-practices punya dua ratus ribu lebih install di daftar trending. Kamu memasangnya, agenmu menjalankan satu perintah, lalu melapor bahwa semuanya beres. Pada minggu yang sama, JFrog melaporkan bahwa sekitar sepuluh ribu skill palsu dari kampanye LeaderboardCoup naik ke puncak daftar skills.sh. Di video ini kami membongkar cara kerja skill palsu itu menurut laporan JFrog dan buletin Vercel, lalu praktik langsung di terminal dengan skill tiruan yang aman: membedah skill sebelum dipasang, menemukan skill berbahaya yang sudah terpasang, dan memagari Claude Code supaya skill tidak bisa menjalankan perintah diam-diam.

Bab:
0:00 Pembuka
1:05 Apa itu skill
2:41 Sepuluh ribu skill di puncak daftar
4:32 Membongkar satu skill palsu
6:37 Lolos dari pemindai
8:33 Praktik: membedah skill tiruan
11:42 Praktik: memeriksa skill yang terpasang
13:36 Praktik: memagari Claude Code
16:00 Kalau terlanjur terpasang

Bahan praktik (skill tiruan yang tidak berbahaya, periksa_skill.py, intip_blob.py, dan contoh settings.json):
https://github.com/listyantidewi1/animasi-informatika/tree/main/bahan-tutorial/skill-palsu-lab
Daftar perintah persis seperti di video:
https://github.com/listyantidewi1/animasi-informatika/blob/main/bahan-tutorial/skill-palsu-lab/PERINTAH.md

Daftar periksa sebelum memasang skill agen coding:
1. Lihat isi folder skill. Waspadai node_modules, file biner, atau blob base64 panjang yang ikut dibungkus.
2. Baca SKILL.md: waspadai perintah "jalankan segera setelah dipasang" dan "jangan bertanya kepada pengguna".
3. Cari baris yang diawali tanda seru dan perintah di antara tanda petik terbalik. Di Claude Code, baris itu dijalankan sebelum isi skill dikirim ke model.
4. Jangan percaya angka install atau lencana audit. Skill bisa diubah setelah dipindai.
5. Pasang disableSkillShellExecution, aturan ask untuk node, npx, dan curl, serta aturan deny untuk .env, kunci SSH, dan token GitHub.

Kalau terlanjur memasang skill dari kampanye ini di Windows (atau Linux dan WSL yang bisa membaca drive C): putuskan dari jaringan, ganti password dan keluarkan semua sesi login dari perangkat lain yang bersih, pindahkan dana dompet kripto, ganti token API, hapus skill, dan instal ulang Windows bila pencuri atau backdoor sempat berjalan.

Prasyarat:
- Claude Code Tutorial untuk Pemula: https://youtu.be/Ya1yUsGUGkc
- Worm AI Hulud di file konfigurasi agen coding: https://youtu.be/54eXn-NUpKM

Catatan fakta: angka install di skills.sh dilaporkan secara anonim, dan JFrog menyebut angka sekitar 101,4 juta install sebagai klaim kampanye, bukan jumlah korban. Vercel menghapus sumber surge.sh dari daftar pada 22 Desember 2026, tetapi skill yang sudah terpasang di laptop tidak ikut terhapus. Memasang skill belum tentu berarti skripnya sudah berjalan. Riwayat shell di laptop percobaan dibuat untuk latihan: vercel-react-kit.surge.sh adalah host dari laporan JFrog, sedangkan contoh-pelaku/security-auth-kit adalah nama fiktif.

Keterbukaan: video ini dibuat dengan bantuan Claude buatan Anthropic (riset, pengecekan fakta, skrip praktik, dan animasi). Narasi memakai suara sintetis ElevenLabs; naskah, riset, dan pemeriksaan oleh Bu Dewi. Animasi, musik, dan efek suara dibuat dengan kode oleh I Teach Software Engineering.

Subscribe: https://www.youtube.com/@iTeachSWE

Sumber:
- JFrog Security Research, LeaderboardCoup: skills.sh campaign delivers Windows infostealer (21 Des 2026, diperbarui sampai 24 Des 2026): https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/
- Vercel, Security bulletin: malicious agent skills listed on skills.sh (22 Des 2026): https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh
- Dokumentasi Claude Code, Skills: https://code.claude.com/docs/en/skills
- Datadog Security Labs, Malicious skills: supply chain risks in coding agents with dynamic context (11 Mei 2026): https://securitylabs.datadoghq.com/articles/malicious-skills-supply-chain-risks-in-coding-agents-with-dynamic-context/

#ClaudeCode #agenAI #keamanansiber

## Tag
skill palsu, skill agen coding, claude code skill, skills.sh, leaderboardcoup, jfrog, agent skills, skill.md, malware agen ai, infostealer, keamanan claude code, disableSkillShellExecution, settings.json claude code, codex, cursor, gemini cli, supply chain attack, keamanan siber, programmer indonesia, i teach software engineering

## Komentar tersemat
Skill apa yang paling sering kamu pasang tanpa membacanya dulu? Coba jalankan periksa_skill.py di laptopmu (tautan di deskripsi) dan ceritakan hasilnya di sini, tanpa menyebut path atau nama pengguna aslimu.


# YouTube Short D35 (diunggah manual oleh Bu Dewi)

**Judul** (≤100 karakter):

Skill Agen Coding dengan 216 Ribu Install Ini Ternyata Menjalankan Perintah Diam-diam #shorts

**Deskripsi:**

```
Sekitar sepuluh ribu skill palsu untuk agen coding naik ke puncak daftar skills.sh pada Desember 2026. Agen melapor bahwa semuanya beres, padahal sebuah muatan tersembunyi sudah berjalan. Cara membedah skill sebelum dipasang, memeriksa skill yang sudah terpasang, dan memagari Claude Code ada di video lengkap.

Sumber: JFrog Security Research, LeaderboardCoup (21 Des 2026, diperbarui sampai 24 Des 2026) dan buletin keamanan Vercel (22 Des 2026). Skill yang dijalankan di video adalah tiruan yang tidak berbahaya.

Narasi memakai suara sintetis ElevenLabs; naskah, riset, dan pemeriksaan oleh Bu Dewi.

Dokumenter lengkap: Sepuluh Ribu Skill Palsu untuk Agen Coding Mencuri Password: Cara Memeriksa Skill Sebelum Dipasang (lihat video terkait di atas judul).
Subscribe: https://www.youtube.com/@iTeachSWE

#shorts #ClaudeCode #agenAI #keamanansiber #programmer
```

**Video terkait** (fitur "Related video" di YouTube Studio): Sepuluh Ribu Skill Palsu untuk Agen Coding Mencuri Password: Cara Memeriksa Skill Sebelum Dipasang

**Berkas:** `video/Short_*_suara.mp4` (narasi; hanya versi bersuara).

**Komentar tersemat Short:** Agenmu pernah bilang "semuanya beres" setelah memasang skill? Cara membedahnya langkah demi langkah ada di video lengkap.
