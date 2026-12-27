# YouTube: D38 Claude Code membuat aplikasi tagihan Laravel, lalu diuji lima pemeriksaan

Durasi 16:04 (layar akhir 20 detik terakhir, mulai sekitar 15:44). Short 69 detik: `youtube_short.md`.

## Pengaturan unggah (wajib)
- Penonton: **Tidak, video ini tidak dibuat untuk anak-anak**.
- Konten diubah atau sintetis (AI use): **Tidak** (animasi dan layar terminal digambar dengan kode; aturan kanal 17 Des 2026). Narasi suara sintetis disebut di deskripsi.
- Kategori: Sains & Teknologi (28).
- Gaya visual baru "meja audit tagihan" (papan klip lima pemeriksaan dengan stempel karet, kertas tagihan les, ban berjalan queue). Tanpa logo Laravel, Anthropic, atau dev.to; nama hanya sebagai teks.
- Terminal = **keluaran asli** uji 27 Des 2026 di komputer cloud. Label "Salin dari" menunjuk ke repo laravel-tiga-bahasa `uji-claude-code-tagihan/`, jadi **PR laravel-tiga-bahasa wajib di-merge sebelum tayang**.
- Layar akhir: 20 detik terakhir. Saran: CC01 "Claude Code Tutorial untuk Pemula" (disebut di narasi penutup) dan D17 Laravel tiga bahasa, plus tombol subscribe.
- Thumbnail: `thumbnail.jpg` (A, "KODE AI INI LOLOS?" + papan audit kosong + stempel DIAUDIT) dan `thumbnail_b.jpg` (B, "34 TEST LULUS. AMAN DIPAKAI?"). Keduanya tidak membocorkan skor.

## Judul
Claude Code Laravel: Kami Menyuruh AI Membuat Aplikasi Tagihan, Lalu Mengujinya dengan Lima Jebakan

## Alternatif judul untuk A/B testing
- A (utama): Claude Code Laravel: Kami Menyuruh AI Membuat Aplikasi Tagihan, Lalu Mengujinya dengan Lima Jebakan
- B: Benarkah Claude Code Sering Salah di Laravel? Kami Menguji Aplikasinya dengan Lima Pemeriksaan
- C: Kode Laravel Buatan Claude Code: Apakah Sudah Aman Dipakai? Kami Mengujinya Langsung di Terminal

## Deskripsi
Claude Code membuat aplikasi tagihan les Laravel dalam kurang dari delapan menit, lengkap dengan login beberapa guru, klien, tagihan berisi item, tombol Kirim lewat queue, dan 34 test yang semuanya lulus. Minggu yang sama, seorang developer Laravel menulis lima kesalahan yang menurutnya terus dibuat Claude Code. Kami mengujinya satu per satu di terminal: data milik pengguna lain, query N+1, mass assignment, job queue yang berjalan dua kali, dan mode debug di server. Hasilnya kami tunjukkan apa adanya, termasuk satu bug yang lolos dari semua test buatan AI dan cara Claude Code memperbaikinya.

Bab:
0:00 Pembuka
1:01 Cara kami menguji
2:46 Hasil kerja Claude Code
3:37 Pemeriksaan 1: data milik guru lain
5:16 Pemeriksaan 2: query yang berulang
7:08 Pemeriksaan 3: field tersembunyi
8:34 Pemeriksaan 4: job yang berjalan dua kali
10:39 Memperbaiki bersama Claude Code
12:40 Pemeriksaan 5: mode debug
13:48 Hasil akhir dan lima pemeriksaanmu

Kode kedua percobaan, AuditTest.php (lima pemeriksaan), permintaan persis yang kami berikan, dan riwayat commit:
https://github.com/listyantidewi1/laravel-tiga-bahasa/tree/main/uji-claude-code-tagihan

Artikel sumber: Younes, "5 things Claude Code keeps getting wrong in Laravel apps (and how I catch them)", dev.to, 24 Desember 2026:
https://dev.to/younares/5-things-claude-code-keeps-getting-wrong-in-laravel-apps-and-how-i-catch-them-3a46

Lima pemeriksaan sebelum aplikasi Laravel buatan AI dipakai orang lain:
1. Login sebagai pengguna kedua, lalu buka data pengguna pertama. Jawabannya harus 403 atau 404.
2. Nyalakan Model::preventLazyLoading di AppServiceProvider untuk development, lalu buka halaman daftar.
3. Cari pemanggilan all() pada $request dan properti $guarded di folder app.
4. Tanyakan apa yang terjadi bila setiap job berjalan dua kali, lalu tulis test yang menjalankan handle() dua kali.
5. Jalankan php artisan about di server setelah deploy dan baca baris Debug Mode.

Batas uji: aplikasi kecil, permintaan yang jelas, Laravel 13.49.0, Claude Code dengan Opus 5.5, dijalankan di komputer cloud pada 27 Desember 2026. Hasilmu bisa berbeda untuk proyek yang lebih besar atau permintaan yang lebih samar. Contoh kode rawan yang tampil di video berasal dari artikel, bukan dari aplikasi buatan Claude Code.

Prasyarat:
- Claude Code Tutorial untuk Pemula: https://youtu.be/Ya1yUsGUGkc

Keterbukaan: video ini dibuat dengan bantuan Claude buatan Anthropic (riset, uji, dan animasi). Narasi memakai suara sintetis ElevenLabs; naskah, riset, dan pemeriksaan oleh Bu Dewi. Animasi, musik, dan efek suara dibuat dengan kode oleh I Teach Software Engineering.

Subscribe: https://www.youtube.com/@iTeachSWE

## Tag (maks 3 tag seri + topik)
Claude Code, Laravel, Laravel 13, keamanan aplikasi web, N+1 query, Laravel queue, AI coding, IDOR

## Komentar tersemat
Kesalahan keenam apa yang paling sering kamu temukan di kode Laravel buatan AI? Kode dan AuditTest.php ada di https://github.com/listyantidewi1/laravel-tiga-bahasa/tree/main/uji-claude-code-tagihan
