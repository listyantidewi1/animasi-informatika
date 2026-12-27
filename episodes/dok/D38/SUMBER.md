# D38 — Sumber dan fakta terverifikasi (27 Des 2026)

Semua angka di naskah (`buat_script.py`) harus cocok dengan berkas ini dan dengan log uji (`log/*.json`).

## Sumber artikel
- Younes (@younares, developer full-stack), "5 things Claude Code keeps getting wrong in Laravel apps (and how I catch them)", dev.to, 24 Des 2026:
  https://dev.to/younares/5-things-claude-code-keeps-getting-wrong-in-laravel-apps-and-how-i-catch-them-3a46
- Lima klaim: (1) IDOR / tanpa policy, (2) N+1, saran `Model::preventLazyLoading()`, (3) `$guarded = []` + `$request->all()`, (4) job queue tidak idempoten, (5) `.env` server masih `APP_ENV=local` / `APP_DEBUG=true`, saran `php artisan about`.
- Contoh kode "rawan" di video (fungsi `show` tanpa cek, `$guarded = []`) diberi label "contoh rawan dari artikel, BUKAN dari aplikasi ini".

## Uji kami (komputer cloud, 27 Des 2026)
- Laravel 13.49.0 (composer create-project), PHP 8.3.6, SQLite. Proyek baru membawa `CLAUDE.md` + `AGENTS.md` (laravel-boost-guidelines) yang meminta agen menjalankan `composer require laravel/boost --dev` + `php artisan boost:install`.
- Agen: Claude Code dengan model Opus 5.5, satu permintaan (teks lengkap: laravel-tiga-bahasa `uji-claude-code-tagihan/PROMPT.md`). Catatan jujur: dijalankan sebagai sesi agen Claude Code di komputer cloud, bukan di laptop.
- Percobaan 1 (CLAUDE.md bawaan, Boost terpasang): ±463 dtk (7 mnt 43 dtk), commit ace60d2, 54 file, +2.858/−285 baris, 34 test lulus (142 assertion).
- Percobaan 2 (CLAUDE.md + AGENTS.md dihapus): ±485 dtk (±8,1 mnt), 55 file, 41 test lulus (178 assertion).
- Audit penguji `tests/Feature/AuditTest.php` (bukan buatan agen), hasil sama di kedua percobaan:
  1. Data guru lain: 6 rute → 404 (InvoicePolicy `owns` + `denyAsNotFound`, `Gate::authorize`). LOLOS.
  2. N+1 (preventLazyLoading dinyalakan di test, 50 tagihan × 3 item): /invoices 3 query (percobaan 2: 4), detail 3, /clients 2. LOLOS. Bukti alarm: menghapus `->with('client')` → "Attempted to lazy load [client]".
  3. Mass assignment: `#[Fillable]` tanpa user_id/sent_at, `Rule::exists(...)->where('user_id', ...)`. LOLOS.
  4. Job dua kali: klik Kirim dua kali → 2 email; job yang sama `handle()` dua kali → 2 email; queue:work nyata 2 job → 2 email. GAGAL.
  5. `.env` local/debug true (tidak diminta deploy) → TIDAK DINILAI.
- Perbaikan: dua pesan test gagal ditempel ke Claude Code → ±90 dtk, commit 2db919d (3 file, +83/−8): `sentAtWhenQueued` + `lockForUpdate` dalam transaksi + jeda kirim ulang 5 menit. AuditTest 5/5 (17 assertion), 41 test lulus (163 assertion), queue:work nyata 1 email. Claude Code sendiri menulis celah kecil tersisa (email terkirim lalu save gagal → ulang bisa kirim lagi). Catatan kami: SQLite mengabaikan `lockForUpdate`.
- Kode + riwayat commit publik: github.com/listyantidewi1/laravel-tiga-bahasa/tree/main/uji-claude-code-tagihan (setelah PR di-merge).
