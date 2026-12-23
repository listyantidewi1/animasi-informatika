# YouTube: D32 Claude Opus 5.6 Sudah Rilis: Benarkah Lebih Pintar dari Opus 5.5? Kami Uji dengan Film Maling Tempe

## Pengaturan unggah (wajib)
- Penonton: **Tidak, video ini tidak dibuat untuk anak-anak**.
- Konten diubah atau sintetis (AI use): **Tidak** (animasi digambar dengan kode; cuplikan film adalah animasi 3D buatan model yang diuji, jelas bukan rekaman nyata; narasi ElevenLabs tidak membuat video ini wajib berlabel, sesuai pedoman 17 Des).
- Kategori: Sains & Teknologi (28).
- Jadwal: disetujui Bu Dewi 22 Des 18.16 WIB; draf vidIQ 30b0843d-63c9-48d0-ba14-7701fe920107 (upload dan thumbnail diganti ke versi 2, kategori 28, AI use Tidak, Publik). Short diunggah manual oleh Bu Dewi.
- Gaya visual baru "layar tancap malam" (lapangan kampung, layar kain bertiang bambu, bohlam, karcis untuk kartu bab), tanpa logo merek. Versi 2 (permintaan Bu Dewi 22 Des 20.44 WIB): pembuka memakai cuplikan film boneka buatan Opus 5.6, dan bab 6 memutar film itu utuh. Sesudahnya, pembuka tetap "versi kecil dulu" (tiga cuplikan film tanpa nama pembuat, penonton diajak menebak; jawaban baru dibuka di bab 5).
- Layar akhir: 20 detik terakhir (mulai sekitar 14:47, durasi total 15:07). Saran: D28 (Gemini Helium vs model frontier) dan D23 (AI bikin GTA 6), plus tombol subscribe.
- Thumbnail A: `thumbnail.jpg` ("SEMUA INI CUMA KODE? · Claude Opus 5.6", kucing film boneka). Thumbnail B untuk Test & compare: `thumbnail_b.jpg` ("OPUS 5.6 vs 5.5 vs GEMINI · Film kucing mana buatan AI terbaru?", tiga layar A/B/C tanpa nama, tidak membocorkan hasil).
- Video menyebut repository GitHub laravel-tiga-bahasa folder uji-gratis/d32. Hasilnya ada di PR #4 repo itu; **PR #4 perlu di-merge sebelum tayang** supaya tautan di deskripsi berisi folder d32. **PR #68 (repo animasi-informatika) juga perlu di-merge** supaya tautan kode film boneka hidup.
- Tidak ada bagian "Catatan Bu Dewi" di video ini.

## Judul
Claude Opus 5.6 Sudah Rilis: Benarkah Lebih Pintar dari Opus 5.5? Kami Uji dengan Film Maling Tempe

## Alternatif judul untuk A/B testing (Test & compare di YouTube Studio)
- A (utama): Claude Opus 5.6 Sudah Rilis: Benarkah Lebih Pintar dari Opus 5.5? Kami Uji dengan Film Maling Tempe
- B: Claude Opus 5.6 vs Opus 5.5 vs Gemini Helium: Tiga AI Membuat Film Animasi 3D dari Satu Perintah
- C: Apa yang Baru di Claude Opus 5.6, dan Apakah Kamu Perlu Pindah dari Opus 5.5?

A memakai frasa yang sedang dicari ("Claude Opus 5.6") dan janji uji yang unik, B menonjolkan tiga nama model, C menjawab pertanyaan praktis. Ketiganya kalimat lengkap, paling banyak 100 karakter, dan tidak membocorkan hasil.

## Deskripsi
Pada 21 Desember 2026, Anthropic merilis Claude Opus 5.6 bersama Sonnet 5.6. Harganya sama dengan Opus 5.5, skor resminya naik, dan Anthropic mengklaim peningkatan terbesar ada pada penglihatan, pemahaman ruang, dan membuat gambar maupun video lewat kode. Benarkah lebih pintar?

Kami menguji Opus 5.6, Opus 5.5, dan Gemini Helium dengan perintah yang sama persis, memakai langganan biasa (Claude Code dengan langganan Claude, Antigravity dengan langganan Gemini), tanpa kunci API. Ronde 1: membaca empat gambar laporan kantin yang padat (12 soal). Ronde 2: membuat film animasi 3D 24 detik "Maling Tempe" hanya dengan kode three.js, lalu kami rekam frame demi frame dan nilai dengan delapan poin. Bisakah kamu menebak film mana buatan model yang mana?

Bonus: film "Maling Tempe" versi boneka. Setelah uji selesai, Opus 5.6 menulis ulang cerita yang sama sebagai kode Python untuk Blender, memeriksa gambarnya sendiri, dan memperbaikinya sampai enam putaran. Film ini terdiri atas 288 gambar yang dirender di komputer cloud tanpa kartu grafis. Film ini tidak ikut dinilai karena aturannya berbeda. Kodenya:
https://github.com/listyantidewi1/animasi-informatika/tree/main/episodes/dok/D32/film-mainan

Semua perintah, kode ketiga film, rekaman, log, kunci jawaban, dan tabel nilai:
https://github.com/listyantidewi1/laravel-tiga-bahasa/tree/main/uji-gratis/d32

Bab:
0:00 Kait
1:10 Apa yang baru di Opus 5.6
2:54 Pertanyaan yang dialihkan ke model lama
4:34 Aturan main uji kita
5:24 Ronde 1: membaca grafik dan denah
6:59 Ronde 2: film Maling Tempe
11:17 Kalau Opus 5.6 diberi alat yang lebih kuat
13:30 Jadi, perlu pindah ke Opus 5.6?

Catatan uji: dijalankan 22 Desember 2026 di satu laptop, bergiliran, batas 45 menit per tugas. Kedua Opus lewat Claude Code 2.1.355 (login langganan, effort high), Helium lewat Antigravity CLI (gemini-helium-high, login langganan Gemini). Biaya setara API adalah perkiraan Claude Code seandainya pekerjaan yang sama dibayar lewat API; kami tidak membayar biaya itu. Untuk Helium dicatat persen kuota mingguan Gemini. Pada Helium, satu perintah sempat ditolak aturan izin skrip kami di awal, lalu sesi dilanjutkan sekali tanpa petunjuk; kejadian ini tercatat di log.

Keterbukaan: video ini dibuat dengan bantuan Claude buatan Anthropic (menyiapkan uji, merekam, menilai, dan animasi), sedangkan Anthropic juga pembuat dua model yang diuji. Karena itu kode, rekaman, dan log lengkap ketiga film kami unggah agar kamu bisa menilainya sendiri. Narasi memakai suara sintetis ElevenLabs; naskah, riset, dan pemeriksaan oleh Bu Dewi. Animasi, musik, dan efek suara dibuat dengan kode oleh I Teach Software Engineering.

Subscribe: https://www.youtube.com/@iTeachSWE

Sumber:
- Pengumuman Claude Opus 5.6: https://www.anthropic.com/news/claude-opus-5-6
- Liputan SiliconANGLE dan The Next Web, 21 Desember 2026 (skor Artificial Analysis, kritik Clément Delangue)
- Bahan uji, hasil, rekaman, dan log: https://github.com/listyantidewi1/laravel-tiga-bahasa/tree/main/uji-gratis/d32

## Tag
claude opus 5.6, opus 5.6, claude opus 5.6 animation, claude opus 5.6 blender, claude opus 5.5, gemini helium, claude code, antigravity, perbandingan ai, ai bikin animasi, three.js, blender python, animasi 3d dengan ai, anthropic, sonnet 5.6, ai untuk coding, review claude bahasa indonesia

## Komentar tersemat
Film mana yang menurutmu paling lucu: A, B, atau C? Lalu, tugas apa yang ingin kamu ujikan ke Opus 5.6 berikutnya? Rekaman dan kode ketiga film ada di github.com/listyantidewi1/laravel-tiga-bahasa (folder uji-gratis/d32).
