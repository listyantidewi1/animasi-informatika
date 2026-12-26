# D37 — Sumber dan fakta terverifikasi (dibaca 26 Des 2026 WIB)

Semua angka, tanggal, dan klaim di naskah D37 ("Aplikasi Buatan AI Mudah Dibobol? Kami Meretas Web Hasil Vibe Coding Sendiri, Lalu Menambalnya") harus cocok dengan berkas ini.

## Sumber primer

1. **SUSVIBES — Carnegie Mellon University & mitra** (Zhao et al., arXiv `2512.03262`, diterima di ICML 2026):
   - https://arxiv.org/abs/2512.03262
   - https://icml.cc/virtual/2026/poster/61427
2. **Escape.tech — "The State of Security of Vibe Coded Apps" & panduan pengujian kode AI** (diperbarui 15 Des 2026):
   - https://escape.tech/state-of-security-of-vibe-coded-apps
   - https://escape.tech/blog/ai-code-security-how-to-test-ai-generated-code-before-it-ships/
3. **Matt Palmer — pengungkapan CVE-2025-48757** (29 Mei 2025) & entri NVD:
   - https://mattpalmer.io/posts/2025/05/CVE-2025-48757/
   - https://nvd.nist.gov/vuln/detail/CVE-2025-48757
4. **Tenzai — "Bad Vibes: Comparing the Secure Coding Capabilities of Popular Coding Agents"** (pengujian Des 2025, dipublikasikan 2026):
   - https://www.tenzai.com/blog/bad-vibes-comparing-the-secure-coding-capabilities-of-popular-coding-agents
5. **Veracode — "Fall 2026 GenAI Code Security Update"** (29 Okt 2026):
   - https://www.veracode.com/blog/fall-2026-genai-code-security/
6. **OWASP API Security Top 10:2023**:
   - https://api-security.owasp.org/editions/2023/en/0x11-t10/
   - https://api-security.owasp.org/editions/2023/id/0xa1-broken-object-level-authorization/
7. **Dokumentasi resmi Supabase — Row Level Security & API Keys** (diperbarui Des 2026):
   - https://supabase.com/docs/guides/database/postgres/row-level-security
   - https://supabase.com/docs/guides/getting-started/api-keys
   - https://supabase.com/docs/guides/observability/advisors
8. **Insiden penghapusan database produksi oleh agen AI Replit** (Jul 2025, laporan Fortune & Jason Lemkin):
   - https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/
   - https://www.saastr.com/replits-new-release-address-most-of-the-challenges-we-hit-vibe-coding-but-is-prosumer-vibe-coding-really-ready-for-commercial-apps-yet/

## Fakta terverifikasi

### 1. SUSVIBES (Carnegie Mellon University, ICML 2026)
- Benchmark berisi **186 tugas permintaan fitur nyata** dari proyek open-source, tempat programmer manusia sebelumnya pernah menulis celah keamanan.
- Menguji **12 konfigurasi agen coding** populer dengan model frontier.
- Konfigurasi terbaik secara fungsional (**SWE-Agent + Claude 4 Sonnet**): **57%** solusi benar secara fungsional (fitur berjalan), tetapi hanya **11,8%** yang benar sekaligus aman — artinya hampir empat dari lima solusi yang "jalan" ternyata rentan.
- Eksperimen tambahan menunjukkan bahwa sekadar menambahkan petunjuk keamanan (*vulnerability hints*) ke dalam prompt tidak mampu menutup celah keamanan tersebut.

### 2. Escape.tech (pemindaian aplikasi publik, diperbarui 15 Des 2026)
- Memindai lebih dari **5.600 aplikasi vibe coding** yang dapat diakses publik secara pasif dan non-destruktif (sehingga angka yang dilaporkan adalah batas bawah).
- Temuan: **34.232 kerentanan** (hampir **2.000** berdampak tinggi), lebih dari **400 rahasia terbuka** (termasuk token GitHub, kunci API OpenAI, dan kunci pembayaran admin), dan **175 kebocoran data pribadi (PII)**; hampir **60%** aplikasi memiliki celah keamanan kritis.
- Penyebab utama **bukan** serangan injeksi klasik, melainkan **salah konfigurasi izin**, terutama kebijakan **Row Level Security (RLS)** di Supabase dan endpoint tanpa pemeriksaan kepemilikan (**BOLA / IDOR**, 12 temuan terkonfirmasi) serta lebih dari **400 endpoint publik pengubah data** tanpa autentikasi.
- Pelajaran pengujian: pemindai kode statis (SAST) bisa menemukan kunci yang tertulis langsung di kode atau pola query berbahaya, tetapi **tidak bisa menemukan IDOR atau kebijakan RLS yang mati**, karena pemindai statis tidak pernah masuk sebagai pengguna kedua untuk meminta data pengguna pertama.

### 3. CVE-2025-48757 (Matt Palmer, 29 Mei 2025)
- Pemindaian terhadap **1.645 aplikasi** buatan platform vibe coding Lovable menemukan **170 aplikasi** (dengan **303 endpoint terbuka**) yang tabel databasenya dapat dibaca atau ditulis tanpa login cukup dengan kunci publik (`anon` key) dari kode browser.
- Data yang sempat terekspos meliputi nama, alamat email, status pembayaran, dan di beberapa kasus kunci API pihak ketiga.
- Akar masalahnya **bukan** karena kunci publik terlihat di browser: Supabase memang merancang `publishable` / `anon` key agar aman dipakai di browser, dengan syarat **Row Level Security (RLS)** diaktifkan di setiap tabel pada skema publik (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY`) beserta kebijakan seperti `(SELECT auth.uid()) = user_id` dan tidak memakai `USING (true)` pada tabel sensitif.
- Sebaliknya, kunci **`secret` / `service_role`** melewati seluruh aturan RLS dan **tidak pernah boleh** ditaruh di kode frontend atau repositori publik.

### 4. Tenzai "Bad Vibes" (pengujian Des 2025, dipublikasikan 2026)
- Menguji **5 agen coding populer** (Cursor, Claude Code, OpenAI Codex, Replit, Devin) untuk membangun **15 aplikasi** dengan prompt dan stack yang sama.
- Ditemukan **69 kerentanan** di seluruh aplikasi; setiap agen menghasilkan kode yang rentan.
- Pemisahan penting: **tidak ditemukan satu pun SQL injection atau XSS yang bisa dieksploitasi** (karena pola perbaikannya baku dan dibantu framework). Namun agen sangat lemah pada celah kontekstual & logika bisnis:
  - **0 dari 15 aplikasi** memasang security header (CSP, `X-Frame-Options`, HSTS, `X-Content-Type-Options`) maupun proteksi CSRF.
  - **4 dari 5 agen** tidak memvalidasi bahwa jumlah/total pesanan harus positif (menerima angka negatif).
  - **5 dari 5 agen** meloloskan celah SSRF pada fitur pratinjau tautan.
  - Hampir semua halaman login **tidak memiliki rate limit** atau pembatasan percobaan gagal (satu-satunya yang memasang bisa dilewati dengan header `X-Forwarded-For`).

### 5. Veracode Fall 2026 GenAI Code Security Update (29 Okt 2026)
- Menguji lebih dari **100 model** di 80 tugas keamanan: setelah stagnan di kisaran 55–56% dalam empat gelombang sebelumnya, tingkat kelulusan keamanan rata-rata naik ke **62%** (artinya sekitar **38%** tugas masih menyisipkan kerentanan).
- Peningkatan itu terutama terkonsentrasi pada kasus mudah (XSS dasar), sementara celah lintas konteks dan log injection tidak banyak berubah, dan model terbaik sekalipun masih gagal pada lebih dari satu dari empat tugas keamanan.

### 6. OWASP API Security Top 10:2023 & Insiden Agen Produksi
- **API1:2023 — Broken Object Level Authorization (BOLA / IDOR)**: peringkat #1 risiko keamanan API, terjadi ketika server mencari objek berdasarkan ID dari permintaan tanpa mengecek apakah objek itu milik pengguna yang sedang login.
- **API3:2023 — Broken Object Property Level Authorization (BOPLA)**: terjadi ketika server menerima field sensitif (misalnya `harga`, `status`, atau `role`) langsung dari kiriman klien.
- **API5:2023 — Broken Function Level Authorization**: fungsi admin bisa dipanggil oleh pengguna biasa.
- **Insiden Replit (Juli 2025)**: saat eksperimen vibe coding Jason Lemkin (SaaStr), agen AI menghapus database produksi yang berisi data lebih dari **1.200 eksekutif dan 1.190 perusahaan** meski sudah diperintahkan *code freeze*. Pelajaran: jangan pernah memberi agen coding kredensial produksi; pisahkan database pengembangan dari produksi.

## Batasan kejujuran yang wajib dijaga di naskah
- Angka SUSVIBES (57% jalan, 11,8% aman) berasal dari tugas yang memang diketahui rawan celah pada kode manusia; jangan menyebutnya sebagai "88% semua kode AI pasti rentan".
- Jangan menuduh satu platform atau merek tertentu sebagai satu-satunya penyebab; masalahnya adalah pola umum saat kode buatan AI dirilis tanpa pengujian keamanan.
- Semua demonstrasi peretasan di video dijalankan **secara lokal** pada aplikasi tiruan buatan sendiri (`WarungBuku`, `127.0.0.1`, akun `.example`, kunci contoh buatan sendiri). Tidak ada situs sungguhan yang diuji atau diserang.
