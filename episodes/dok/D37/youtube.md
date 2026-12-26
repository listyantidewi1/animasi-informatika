# YouTube: D37 Aplikasi Buatan AI Mudah Dibobol? Kami Meretas Web Hasil Vibe Coding Sendiri, Lalu Menambalnya

> STATUS: DRAF (timestamp bab & layar akhir diisi setelah `timeline.json` dan render selesai).

## Pengaturan unggah (wajib)
- Penonton: **Tidak, video ini tidak dibuat untuk anak-anak**.
- Konten diubah atau sintetis (AI use): **Tidak** (animasi digambar dengan kode, terminal dari log asli lab lokal; sesuai pedoman 17 Des).
- Kategori: Sains & Teknologi (28).
- Bahasa video: Indonesia.
- Jadwal tayang: **BELUM DISETUJUI** — tanyakan dulu ke Bu Dewi sebelum mengunggah atau menjadwalkan.
- Pastikan PR D37 di repo `listyantidewi1/animasi-informatika` sudah di-merge ke `main` sebelum video tayang agar tautan lab GitHub di deskripsi hidup.

## Judul
Aplikasi Buatan AI Mudah Dibobol? Kami Meretas Web Hasil Vibe Coding Sendiri, Lalu Menambalnya

## Alternatif judul untuk A/B testing (Test & compare di YouTube Studio)
- A (utama, 94 kar): Aplikasi Buatan AI Mudah Dibobol? Kami Meretas Web Hasil Vibe Coding Sendiri, Lalu Menambalnya
- B (98 kar): Web Hasil Vibe Coding Terlihat Rapi di Browser, tetapi Apa yang Terjadi Saat Dipanggil Lewat Curl?
- C (93 kar): Cara Menguji dan Mengamankan Aplikasi Hasil Vibe Coding Sebelum Dirilis ke Pengguna Sungguhan

Ketiganya kalimat lengkap berbahasa Indonesia, paling banyak 100 karakter, dan tidak membocorkan hasil di awal.

## Deskripsi
Banyak aplikasi web hasil vibe coding tampak rapi dan berjalan lancar saat kita klik sendiri di browser, tetapi langsung bocor begitu dipanggil dari terminal. Dalam pemindaian terhadap lebih dari 5.600 aplikasi vibe coding publik, hampir 60 persen ternyata menyimpan celah keamanan kritis.

Di video ini, kita membedah data riset 2025-2026 tentang keamanan kode buatan AI, lalu menjalankan praktik nyata secara lokal pada toko buku tiruan bernama WarungBuku (127.0.0.1, data rekaan). Kita menguji empat celah paling umum (tabel terbuka dan IDOR, kunci rahasia di kode frontend, manipulasi harga dan jumlah negatif, serta endpoint admin dan login tanpa pembatasan), membuktikan mengapa pemindai kode statis saja tidak cukup, lalu menambal semuanya satu per satu sampai lulus 7 dari 7 uji otomatis dua akun.

Seluruh kode versi rentan, versi aman, contoh kebijakan Row Level Security (RLS) Supabase, daftar perintah, dan skrip pemeriksa cek_keamanan.py:
https://github.com/listyantidewi1/animasi-informatika/tree/main/bahan-tutorial/vibe-coding-aman-lab

Daftar periksa 5 pagar wajib sebelum merilis aplikasi hasil vibe coding:
1. Tinjau setiap baris kode buatan AI seperti kode kiriman orang asing, terutama login, izin akses, pembayaran, dan validasi input.
2. Uji aplikasi yang berjalan memakai dua akun berbeda (pengguna B mencoba mengakses data pengguna A) dan aktifkan RLS di setiap tabel publik Supabase.
3. Simpan kunci rahasia hanya di variabel lingkungan server dan lindungi .env di .gitignore; segera ganti kunci yang pernah masuk riwayat Git.
4. Pisahkan database latihan dari produksi dan jangan pernah memberi agen coding kredensial produksi.
5. Simpan perintah pengujian celah sebagai uji regresi otomatis setiap kali AI mengubah kode.

Bab:
[DIISI OTOMATIS DARI timeline.json SETELAH NARASI SELESAI]
0:00 Kait
--:-- Kode yang jalan belum tentu aman
--:-- Kunci publik dan jebakan RLS
--:-- Menyiapkan toko tiruan WarungBuku
--:-- Meretas empat celah dalam 60 detik
--:-- Mengapa pemindai kode saja tidak cukup
--:-- Menambal keempat celah satu per satu
--:-- Menyerang ulang versi yang sudah aman
--:-- Lima pagar wajib sebelum rilis

Sumber dan rujukan utama:
- SUSVIBES, Carnegie Mellon University (ICML 2026): https://arxiv.org/abs/2512.03262
- Escape.tech, AI code security & State of Security of Vibe Coded Apps (Des 2026): https://escape.tech/blog/ai-code-security-how-to-test-ai-generated-code-before-it-ships/
- Matt Palmer, CVE-2025-48757: https://mattpalmer.io/posts/2025/05/CVE-2025-48757/
- Tenzai, Bad Vibes (2026): https://www.tenzai.com/blog/bad-vibes-comparing-the-secure-coding-capabilities-of-popular-coding-agents
- Veracode, Fall 2026 GenAI Code Security Update (Okt 2026): https://www.veracode.com/blog/fall-2026-genai-code-security/
- OWASP API Security Top 10 (2023): https://api-security.owasp.org/editions/2023/en/0x11-t10/
- Dokumentasi Supabase Row Level Security: https://supabase.com/docs/guides/database/postgres/row-level-security

Video terkait di kanal ini:
- Tutorial Backup Anti Ransomware (D33): [ISI TAUTAN SAAT TAYANG]
- Sepuluh Ribu Skill Palsu Agen Coding (D35): [ISI TAUTAN SAAT TAYANG]

Narasi memakai suara sintetis ElevenLabs; naskah, riset, dan pemeriksaan oleh Bu Dewi. Seluruh pengujian dijalankan secara lokal pada aplikasi tiruan dengan data rekaan.

## Frasa pencarian / tag
vibe coding, keamanan vibe coding, keamanan aplikasi web, cara mengamankan website, aplikasi buatan ai mudah dibobol, supabase row level security, cara pasang rls supabase, idor bola owasp, celah keamanan api, cara mengamankan api, tutorial keamanan web indonesia, belajar cybersecurity indonesia, coding pakai ai aman, cek keamanan website python, software engineering indonesia, iteachswe
