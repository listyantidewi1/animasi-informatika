# YouTube: D28 Gemini Helium Diadu dengan Model Frontier: Apakah AI Seharga $1,50 Sudah Cukup untuk Programmer?

## Pengaturan unggah (wajib)
- Penonton: **Tidak, video ini tidak dibuat untuk anak-anak**.
- Konten diubah atau sintetis (AI use): **Tidak** (animasi digambar dengan kode dan rekaman layar game buatan model; narasi ElevenLabs tidak membuat video ini wajib berlabel, sesuai pedoman 17 Des).
- Kategori: Sains & Teknologi (28).
- Jadwal (disetujui Bu Dewi 19 Des 21.39 WIB, "sekalian jadwalkan unggahnya"): Publik **Senin 21 Des 2026 pukul 20.00 WIB**, dipublikasikan lewat vidIQ Senin 15.15 WIB. Short diunggah manual oleh Bu Dewi.
- Semua layar digambar dengan kode (gaya baru "papan menu kantin": papan kapur, gelas es teh per model, struk kasir), tanpa logo dan tanpa tangkapan layar situs perusahaan. Nama Google, Anthropic, OpenAI, dan OpenRouter hanya ditulis sebagai teks. Rekaman game di bab 5 adalah game asli buatan masing-masing model, dimainkan pemain otomatis di peramban tanpa kepala.
- Layar akhir: 20 detik terakhir (mulai sekitar 16:56, durasi total sekitar 17:16). Saran: D20 (tiga model frontier, modal tiga dolar) dan D23 (AI bikin GTA 6), plus tombol subscribe.
- Thumbnail: `thumbnail.jpg` ("AI $1,50 vs AI MAHAL", tidak membocorkan hasil).
- Video menyebut repository GitHub laravel-tiga-bahasa folder uji-gratis. Hasil uji D28 ada di PR #2 repo itu; PR perlu di-merge sebelum tayang supaya tautan di deskripsi berisi folder d28.
- Tidak ada bagian "Catatan Bu Dewi" di video ini.

## Judul
Gemini Helium Diadu dengan Model Frontier: Apakah AI Seharga $1,50 Sudah Cukup untuk Programmer?

## Alternatif judul untuk A/B testing (Test & compare di YouTube Studio)
- A (utama): Gemini Helium Diadu dengan Model Frontier: Apakah AI Seharga $1,50 Sudah Cukup untuk Programmer?
- B: Kami Mengadu Gemini Helium dengan Claude Fable, Opus, GPT-6.3 Astra, dan Gemini Neon. Ini Tagihannya
- C: Model AI Murah atau Mahal untuk Coding? Lima Model Memperbaiki Bug dan Membuat Game yang Sama

A memakai nama model baru yang sedang dicari orang, B menonjolkan lima nama model dan janji "tagihan", C memakai frasa umum "AI untuk coding". Ketiganya kalimat lengkap, paling banyak 100 karakter, dan tidak membocorkan hasil.

## Deskripsi
Pada 18 Desember 2026, Google merilis Gemini Helium dengan harga 1,50 dolar per satu juta token masukan. Model frontier seperti Claude Fable 5.2 dan GPT-6.3 Astra harganya lebih dari lima kali lipat. Jadi, apakah model semurah itu sudah cukup untuk pekerjaan programmer sehari-hari?

Kami mengadu lima model, yaitu Gemini Helium, Gemini 4 Neon, Claude Opus 5.5, Claude Fable 5.2, dan GPT-6.3 Astra, pada dua tugas yang sama persis: memperbaiki empat bug di aplikasi kasir kantin buatan Laravel dari keluhan penjaga kantin, lalu membuat game 2D "Es Teh Ngebut" dari nol. Perbaikan bug diperiksa dengan delapan test tersembunyi yang tidak pernah dilihat model mana pun, dan setiap game dimainkan oleh pemain otomatis sampai kalah. Di akhir, kami membuka struk tagihannya.

Semua kode, perintah, log, dan test tersembunyi:
https://github.com/listyantidewi1/laravel-tiga-bahasa/tree/main/uji-gratis

Bab:
0:00 Pembuka
1:39 Cara AI ditagih
3:27 Aturan main
4:37 Empat keluhan, empat bug
6:43 Hasil perbaikan bug
10:04 Game Es Teh Ngebut
13:50 Struk tagihan
14:59 Kapan model murah sudah cukup

Catatan uji: dijalankan 19 Desember 2026 di satu laptop, satu model per waktu, batas 45 menit per tugas. Opus dan Fable lewat kunci API Anthropic di Claude Code, Astra lewat OpenRouter di Claude Code, masing-masing dengan modal 3 dolar per tugas (pekerjaan berhenti bila modal habis; batas modal diperiksa setelah satu giliran selesai, jadi tagihan bisa sedikit melewati 3 dolar). Helium dan Neon lewat Antigravity CLI dengan langganan Gemini (gemini-helium-high dan gemini-4-neon-high), tanpa batas dolar; biayanya dicatat dalam persen kuota mingguan dan dihitung setara harga API dari jumlah token di log dengan harga OpenRouter (Helium 1,5/7,5 dan Neon 3/15 dolar per juta token, token berpikir dihitung sebagai keluaran, token cache 10 persen harga masukan). Dengan cara hitung itu, Helium dan Neon tetap di bawah modal 3 dolar. Pada Helium dan Neon, satu perintah sempat ditolak aturan izin skrip kami, lalu sesi dilanjutkan sekali tanpa petunjuk; kejadian ini tercatat di log.

Harga per satu juta token (masukan/keluaran) dicek di OpenRouter pada 19 Desember 2026: Gemini Helium 1,5/7,5; Gemini 4 Neon 3/15; Claude Opus 5.5 4/20; Claude Fable 5.2 8/40; GPT-6.3 Astra 8/40 dolar. Harga bisa berubah.

Keterbukaan: video ini dibuat dengan bantuan Claude buatan Anthropic (menyiapkan uji, menilai hasil, dan animasi). Anthropic juga pembuat dua model yang ikut diuji; karena itu semua angka diambil dari log dan test yang bisa diperiksa siapa pun di repository di atas. Narasi memakai suara sintetis ElevenLabs; naskah, riset, dan pemeriksaan oleh Bu Dewi. Animasi, musik, dan efek suara dibuat dengan kode oleh I Teach Software Engineering.

Subscribe: https://www.youtube.com/@iTeachSWE

Sumber:
- Daftar harga model OpenRouter (dicek 19 Des 2026): https://openrouter.ai/models
- Bahan uji, hasil tiap model, dan log: https://github.com/listyantidewi1/laravel-tiga-bahasa/tree/main/uji-gratis

## Tag
gemini helium, claude fable, claude opus, gpt 6.3 astra, gemini neon, ai untuk coding, model ai murah, perbandingan ai, claude code, antigravity, openrouter, laravel, pest, vibe coding, programmer, ai coding bahasa indonesia

## Komentar tersemat
Kalau kamu harus memilih satu model untuk pekerjaan sehari-hari, model mana yang kamu pilih, dan kenapa? Semua kode dan log uji ini ada di github.com/listyantidewi1/laravel-tiga-bahasa (folder uji-gratis), silakan ulangi sendiri.
