# YouTube: D17 Laravel PHP vs Laravel Rust vs Laravel Go

## Pengaturan unggah (wajib)
- Penonton: **Tidak, video ini tidak dibuat untuk anak-anak**.
- Konten diubah atau sintetis: **Ya** (narasi dibuat dengan AI).
- Semua terminal dan editor di video digambar ulang dengan kode dari log uji asli di repo. Klip "laravel new" di awal Bab 2 adalah rekaman layar asli.
- Layar akhir: 20 detik terakhir. Taruh tombol subscribe dan video "Laravel Kini Hadir dalam Rust dan Go, Lalu Bagaimana Nasib Programmer PHP di Indonesia?" (D14) di bagian bawah layar.
- Thumbnail: `thumbnail.jpg` (A, "LARAVEL PHP vs RUST vs GO, KITA UJI SENDIRI") dan `thumbnail_b.jpg` (B, "SALAH KETIK 1 HURUF, SIAPA YANG MENANGKAP?") untuk Test & compare. Keduanya tidak menampilkan hasil uji.

## Judul
Laravel PHP vs Laravel Rust vs Laravel Go: Kita Pasang Ketiganya dan Menulis Aplikasi yang Sama

## Alternatif judul untuk A/B testing (Test & compare di YouTube Studio)
- A (utama): Laravel PHP vs Laravel Rust vs Laravel Go: Kita Pasang Ketiganya dan Menulis Aplikasi yang Sama
- B: Laravel Rust Disebut 18 Kali Lebih Cepat, Jadi Kita Uji Sendiri bersama Laravel PHP dan Laravel Go
- C: Belajar Laravel Rust dan Laravel Go dari Nol, Lalu Kita Bandingkan Langsung dengan Laravel PHP

A memuat ketiga nama yang paling sering dicari ("laravel rust", "laravel go", "laravel php"). B menumpang angka 18 kali dari D14 tanpa membocorkan hasilnya. C menyasar pencarian "belajar laravel rust/go". Ketiganya kalimat lengkap dan di bawah 100 karakter.

## Deskripsi
Laravel kini hadir dalam tiga bahasa: PHP, Rust, dan Go. Di video ini kita memasang ketiganya di satu laptop Windows 11, lalu membuat aplikasi yang sama persis, yaitu API catatan sederhana. Kita bandingkan struktur folder, konfigurasi, migration, model, route, validasi, dan cara masing-masing menangani error. Di akhir, kita ukur sendiri waktu build, ukuran, pemakaian RAM, dan jumlah request per detik, lalu membahas kapan sebaiknya memilih masing-masing.

Kamu bisa mengetik mengikuti video. Semua kode dan perintahnya ada di repo, lengkap dengan cabang untuk akhir tiap bab:
https://github.com/listyantidewi1/laravel-tiga-bahasa
Semua perintah per bab: https://github.com/listyantidewi1/laravel-tiga-bahasa/blob/main/PERINTAH.md

Video sebelumnya (tonton dulu): Laravel Kini Hadir dalam Rust dan Go, Lalu Bagaimana Nasib Programmer PHP di Indonesia? [tempel link video D14]

Bab:
0:00 Pembuka
0:38 Tiga mesin di balik satu nama
2:54 Instalasi
6:14 Struktur folder dan konfigurasi
10:23 Migration dan model
13:40 Route, handler, dan validasi
18:22 Coba dengan curl
20:28 Ukur sendiri
22:36 Deploy dan kapan memilih

Versi yang diuji (4 Desember 2026): Laravel CLI 0.5.0, laravel/framework 13.45.0 dengan PHP 8.5, laravel-rust 0.2.0 dengan Rust 1.100, dan go.laravel.com v0.2.0 dengan Go 1.27. Laravel Rust dan Laravel Go masih beta, jadi perintah dan kodenya masih bisa berubah.

Catatan uji: semua angka berasal dari satu kali uji di satu laptop (AMD Ryzen 7 7435HS, RAM 16 GB, Windows 11), dan bukan benchmark resmi. Di Windows, FrankenPHP belum tersedia, jadi PHP diuji dengan Octane + RoadRunner. Log lengkapnya ada di folder uji/ di repo.

Naskah video ini disusun dengan bantuan AI, termasuk Claude buatan Anthropic, lalu semua perintah dan kode dijalankan sungguhan dan diperiksa oleh manusia. Narasi: Pratama (suara sintetis ElevenLabs). Animasi, musik, dan efek suara dibuat dengan kode oleh I Teach Software Engineering.

Subscribe: https://www.youtube.com/@iTeachSWE

Sumber:
- Laravel PHP: Installation https://laravel.com/php/docs/13.x/installation
- Laravel Rust: Installation https://laravel.com/rust/docs/installation
- Laravel Go: Installation https://laravel.com/go/docs/installation
- Laravel Rust: Directory Structure https://laravel.com/rust/docs/structure
- Laravel Go: Directory Structure https://laravel.com/go/docs/structure
- Laravel Rust: Upgrading https://laravel.com/rust/docs/upgrading
- Laravel Go: Upgrading https://laravel.com/go/docs/upgrading
- Laravel Blog. Laravel Rust: 18x the throughput of Laravel PHP https://laravel.com/blog/laravel-rust-benchmark
- crates.io: laravel-rust https://crates.io/crates/laravel-rust
- Packagist: laravel/framework https://packagist.org/packages/laravel/framework

#Laravel #LaravelRust #LaravelGo #PHP #Rust #Golang #Pemrograman

## Tag
laravel, laravel go, laravel rust, laravel php, laravel rust vs php, laravel go vs rust, belajar laravel rust, belajar laravel go, tutorial laravel rust, tutorial laravel go, laravel tanpa php, rest api laravel, php vs rust, php vs go, rust vs go, laravel octane, roadrunner, belajar rust, belajar golang, programmer php indonesia

## Kata kunci pencarian (cari)
- laravel rust tutorial bahasa indonesia
- laravel go tutorial
- laravel php vs rust vs go
- cara install laravel rust di windows
- membuat api dengan laravel rust

## Komentar tersemat
Kalau aplikasi kamu salah ketik nama setelan, kamu lebih suka error saat kompilasi atau aplikasi yang tetap jalan? Tulis pilihanmu dan alasannya di bawah. 👇
Kode dan semua perintah: https://github.com/listyantidewi1/laravel-tiga-bahasa
