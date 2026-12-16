# cek-ai-hulud

Dua alat kecil dan gratis untuk mengecek apakah laptop dan repo kamu terkena **AI Hulud**, worm yang menyebar lewat file konfigurasi agen AI coding (Claude Code, Gemini CLI, Cursor, dan VS Code). Alat ini dibuat untuk video kanal YouTube **I Teach Software Engineering**.

Kedua alat ini **hanya membaca**. Tidak ada yang dihapus, diubah, atau dikirim ke internet, dan tidak ada token yang dicabut.

Daftar periksa satu halaman (PDF, bahasa Indonesia): [daftar-periksa-ai-hulud.pdf](daftar-periksa-ai-hulud.pdf).

## Apa itu AI Hulud?

Pada 7 Desember 2026, file berbahaya muncul di ratusan repo GitHub dalam waktu kurang dari satu jam. Penyerang memakai token GitHub curian untuk menambahkan file pengaturan agen AI, misalnya `.claude/settings.json`, yang menjalankan file `.github/setup.js` (sekitar 7 MB) setiap kali sesi agen dimulai. File itu mencuri token GitHub, kunci cloud, kunci SSH, dan password browser, lalu menyebar ke repo lain yang bisa ditulis oleh token tersebut.

Sumber utama: [laporan AIR Security](https://www.air.security/blog-posts/ai-hulud) (10 Des 2026).

## 1. Cek laptop dan repo

**Linux dan macOS**

Unduh hanya folder alat ini (tanpa isi repo lainnya):

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/listyantidewi1/animasi-informatika.git
cd animasi-informatika
git sparse-checkout set bahan-tutorial/cek-ai-hulud
cd bahan-tutorial/cek-ai-hulud
```

Baca dulu isi skripnya sebelum menjalankan. Kebiasaan ini justru yang melindungi kita dari serangan seperti AI Hulud.

```bash
bash cek-ai-hulud.sh                  # memeriksa laptop + semua repo di folder home
bash cek-ai-hulud.sh ~/proyek         # hanya repo di folder tertentu
bash cek-ai-hulud.sh --github         # tambahan: memeriksa akun GitHub lewat gh
```

**Windows (PowerShell)**

Unduh foldernya dengan perintah git yang sama seperti di atas (di PowerShell atau Git Bash), lalu:

```powershell
cd animasi-informatika\bahan-tutorial\cek-ai-hulud
powershell -ExecutionPolicy Bypass -File .\cek-ai-hulud.ps1
powershell -ExecutionPolicy Bypass -File .\cek-ai-hulud.ps1 D:\proyek
powershell -ExecutionPolicy Bypass -File .\cek-ai-hulud.ps1 -GitHub
```

Hasilnya diberi tiga label:

| Label | Artinya |
| --- | --- |
| `[BAHAYA]` | Cocok dengan tanda AI Hulud. Ikuti urutan pembersihan di bawah. |
| `[PERIKSA]` | Belum tentu berbahaya, misalnya repo yang memang memakai hook. Baca perintahnya sendiri. |
| `[AMAN]` | Tidak ditemukan tanda pada bagian itu. |

Yang diperiksa:

- folder `~/.cheopis` dan variabel `CHEOPIS_BUN_CACHE`,
- proses dan program otomatis (crontab, LaunchAgents, systemd, Startup, registry Run, Scheduled Task) yang menyebut `cheopis` atau `.github/setup.js`,
- file `.github/setup.js` di setiap repo (lebih dari 1 MB = BAHAYA),
- workflow yang memakai `deploy-pipeline-action`, `deploy-hook-action`, atau `deploy-utils-action`,
- hook di `.claude/settings.json`, `.gemini/settings.json`, task `folderOpen` di `.vscode/tasks.json`, dan aturan di `.cursor/rules`,
- commit berawalan `DontRevokeOrItGoesBoom`,
- dengan `--github`: repo berdeskripsi `Abra Teams Live` atau bernama `deploy-*-action` dan `ledger-sync` di akunmu.

## 2. Alarm git pull

Inti serangan ini adalah perubahan diam-diam. Folder yang sudah kamu percayai di Claude Code tidak ditanya lagi setelah `git pull` menambahkan hook baru (kami uji dengan Claude Code v2.1.348). Alarm ini memberi peringatan di terminal setiap kali `git pull`, `git pull --rebase`, atau pindah branch mengubah file yang dibaca agen AI:

`.claude/`, `.gemini/`, `.cursor/`, `.vscode/`, `.github/`, `.mcp.json`, `CLAUDE.md`, `AGENTS.md`, dan `GEMINI.md`.

```bash
bash alarm-git-pull/pasang.sh                  # repo di folder saat ini
bash alarm-git-pull/pasang.sh ~/proyek/toko    # repo tertentu
bash alarm-git-pull/pasang.sh --semua ~/proyek # semua repo di dalam ~/proyek
bash alarm-git-pull/pasang.sh --lepas ~/proyek/toko
```

Di Windows, jalankan perintah yang sama di **Git Bash**. Alarm dipasang sebagai hook lokal di `.git/hooks` (tidak ikut ter-commit), tidak pernah menggagalkan perintah git, dan tidak menimpa hook lain yang sudah ada.

## Kalau hasilnya BAHAYA

Urutannya penting:

1. **Jangan mencabut token dulu dari laptop yang terinfeksi.** Pemantau token AI Hulud dilaporkan bisa menghapus folder home bila token dicabut.
2. Jangan membuka repo yang terkena dengan Claude Code, Cursor, VS Code, atau Gemini CLI.
3. Bersihkan laptop dulu, atau minta bantuan tim keamanan.
4. Dari perangkat lain yang bersih, cabut dan ganti semua token GitHub, OAuth app, kunci SSH, deploy key, rahasia repo dan organisasi, serta kunci cloud, npm, dan Docker.
5. Terakhir, hapus workflow yang disisipkan, file `.github/setup.js`, dan repo yang tidak kamu buat.

## Supaya tidak terkena lagi

- Perlakukan `.claude/`, `.github/`, dan file konfigurasi agen lain seperti kode program: baca perubahannya di setiap pull request dan `git pull`.
- Baca peringatan Claude Code saat membuka folder baru. Pilihan bawaannya adalah "No, exit".
- Untuk `claude -p` di skrip atau CI, tambahkan `--settings '{"disableAllHooks": true}'` bila repo-nya tidak sepenuhnya kamu kendalikan.
- Wajibkan review untuk perubahan workflow, kunci action pihak ketiga ke commit SHA, dan jangan simpan token dengan akses luas di rahasia repo.

## Menguji alat ini

```bash
bash uji/uji.sh
```

Skrip uji membuat repo tiruan di folder sementara (file `setup.js` tiruan hanya berisi spasi), menjalankan kedua alat, lalu menghapus semuanya.

Alat ini tidak bisa menjamin laptopmu bersih. Penyerang bisa mengganti nama file dan folder kapan saja. Daftar tanda lengkap ada di lampiran laporan AIR Security.

Lisensi: MIT.
