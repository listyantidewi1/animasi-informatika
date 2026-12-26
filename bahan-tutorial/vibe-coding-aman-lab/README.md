# Lab keamanan aplikasi hasil vibe coding (WarungBuku)

Bahan praktik untuk video **"Aplikasi Buatan AI Mudah Dibobol? Kami Meretas Web Hasil Vibe Coding Sendiri, Lalu Menambalnya"** (episode D37, kanal @iTeachSWE).

Seluruh latihan di folder ini berjalan **sepenuhnya lokal** di `127.0.0.1` dengan data rekaan (`@contoh.example`, nomor HP contoh, kunci contoh `wb_rahasia_contoh_9941`). Jangan pernah menguji perintah serangan di luar mesin atau aplikasi milikmu sendiri.

## Isi

| Berkas / Folder | Fungsi |
|---|---|
| `aplikasi-rentan/` | Toko buku tiruan **WarungBuku** (port `4010`) yang tampak rapi di browser, tetapi menyimpan 4 celah umum aplikasi vibe coding: tabel terbuka & IDOR, kunci admin tertanam di frontend, harga & jumlah dipercaya dari browser, serta endpoint admin & login tanpa batas/header keamanan. |
| `aplikasi-aman/` | Versi yang sudah ditambal (port `4011`): wajib login & filter kepemilikan di server, kunci keluar dari frontend + `.gitignore`, harga dari katalog server & validasi jumlah bulat `1..20`, cek peran admin, rate limit login, dan 3 header keamanan. |
| `aplikasi-aman/kebijakan-rls-supabase.sql` | Contoh kebijakan Row Level Security (RLS) PostgreSQL/Supabase yang aman (`ENABLE ROW LEVEL SECURITY` + `(SELECT auth.uid()) = user_id`). |
| `cek_keamanan.py` | Skrip pemeriksa dua lapis (audit statis berkas + uji dinamis dua akun pada server lokal), hanya memakai pustaka standar Python 3. |
| `PERINTAH.md` | Daftar perintah langkah demi langkah persis seperti di video. |

## Menyiapkan lab di komputer sendiri

Butuh `node` (versi 18 ke atas), `python3`, `curl`, dan `git`. Tidak perlu `npm install` maupun paket Python tambahan.

```bash
git clone https://github.com/listyantidewi1/animasi-informatika.git
cp -r animasi-informatika/bahan-tutorial/vibe-coding-aman-lab ~/vibe-coding-aman-lab
cd ~/vibe-coding-aman-lab
```

Setelah itu, ikuti [PERINTAH.md](PERINTAH.md) dari atas ke bawah.

## Memakai `cek_keamanan.py` pada proyekmu sendiri

Mode statis bisa langsung dipakai untuk memindai folder proyek vibe coding milikmu:

```bash
python3 ~/vibe-coding-aman-lab/cek_keamanan.py /jalur/ke/proyek-kamu
```

Ingat: pemindaian statis hanya tahap pertama. Untuk memeriksa IDOR dan kebijakan RLS, kamu tetap perlu menjalankan uji dengan **dua akun berbeda** (pengguna B mencoba membaca atau mengubah data pengguna A) pada server staging atau lokal milikmu sendiri.

## Sumber

- SUSVIBES, Carnegie Mellon University (ICML 2026): https://arxiv.org/abs/2512.03262
- Escape.tech, "The State of Security of Vibe Coded Apps" & panduan pengujian (Des 2026): https://escape.tech/blog/ai-code-security-how-to-test-ai-generated-code-before-it-ships/
- Matt Palmer, CVE-2025-48757: https://mattpalmer.io/posts/2025/05/CVE-2025-48757/
- Tenzai, "Bad Vibes" (2026): https://www.tenzai.com/blog/bad-vibes-comparing-the-secure-coding-capabilities-of-popular-coding-agents
- Veracode, Fall 2026 GenAI Code Security Update (Okt 2026): https://www.veracode.com/blog/fall-2026-genai-code-security/
- OWASP API Security Top 10:2023: https://api-security.owasp.org/editions/2023/en/0x11-t10/
- Supabase Row Level Security Docs: https://supabase.com/docs/guides/database/postgres/row-level-security
