# Petunjuk merekam sesi Claude Code untuk video CC01 (untuk sesi Claude di laptop)

Tujuan: merekam sesi Claude Code SUNGGUHAN di PowerShell Windows ke berkas asciicast, sementara alat
`rekam.mjs` mengetik prompt dari `bahan-tutorial/claude-code-pemula/PROMPT.md`. Video dirender di cloud
dari berkas rekaman, jadi yang dibutuhkan hanya berkas `.cast`, tangkapan teks layar, dan salinan folder tiap tahap.

## Persiapan (sekali)
1. Pastikan Node.js 18+ dan git tersedia: `node --version`, `git --version`, `claude --version`.
2. Ambil cabang: `git clone --branch claude/project-thread-yepva5 --depth 1 https://github.com/listyantidewi1/animasi-informatika C:\belajar\alat-rekam`
   (kalau folder sudah ada: `git -C C:\belajar\alat-rekam pull`).
3. `cd C:\belajar\alat-rekam\episodes\tutorial\cc01\rekam` lalu `npm install` (node-pty 1.1.0 punya binari win32-x64 siap pakai).
4. Folder kerja bersih: hapus `C:\belajar\warung-bu-tini` bila ada (sisa percobaan). JANGAN menyentuh folder lain.
5. Konfigurasi Claude Code terpisah supaya rekaman bersih (tanpa pengaturan, plugin, MCP, atau CLAUDE.md pribadi):
   buat `C:\belajar\.claude-rekam` dan salin HANYA berkas login `%USERPROFILE%\.claude\.credentials.json` ke sana.
   Jangan menyalin berkas lain. Setelah rekaman selesai, hapus `C:\belajar\.claude-rekam` (berisi token login).

## Merekam
```powershell
cd C:\belajar\alat-rekam\episodes\tutorial\cc01\rekam
node rekam.mjs skenario-laptop.json C:\belajar\rekaman\cc01.cast
```
Jalankan di latar belakang dan awasi:
- `C:\belajar\rekaman\cc01.cast.layar.txt` = isi layar terkini (diperbarui tiap detik).
- Log konsol `[rekam] ...` menunjukkan langkah yang sedang berjalan.
- Bila perlu campur tangan, tambahkan SATU baris JSON ke `C:\belajar\rekaman\cc01.cast.kontrol`, misalnya
  `{"tombol":"enter"}`, `{"pilih":"Yes"}`, `{"tombol":"bawah"}`, `{"ketik":"1"}`. Baris itu langsung dikirim.

Hal yang perlu diawasi:
- Layar "Select login method" berarti salinan login tidak terbaca: rekaman berhenti sendiri (kode 3).
  Coba lagi tanpa `CLAUDE_CONFIG_DIR` (hapus kunci `env` di skenario-laptop.json) dan tambahkan argumen
  `--setting-sources project --strict-mcp-config` lewat langkah `claude` (ubah `"ketik": "claude"`), lalu ulangi dari awal.
- Mode plan: bila Claude mengajukan pertanyaan pilihan ganda, pilih jawaban yang paling sederhana lewat berkas kontrol.
- Setelah rencana selesai, langkah `b6_setuju` memilih opsi yang mengandung "manually approve". Bila opsi itu tidak ada,
  pilih opsi persetujuan biasa yang paling dekat lewat kontrol.
- Izin pertama untuk membuat file dijawab "1" (Yes), izin berikutnya "2" (izinkan semua edit di sesi ini). Itu memang adegan video.
- `/rewind`: tujuannya mengembalikan kode ke keadaan SEBELUM prompt "Ganti semua warna website menjadi ungu neon...".
  Periksa `cc01.cast.rewind1.txt` sampai `rewind4.txt`. Kalau pilihan yang terpilih salah, perbaiki lewat kontrol sebelum lanjut.
  Setelah selesai, isi `rekaman\tahap\tahap6_kembali` harus sama dengan `tahap4` (warna asli kembali).
- Jangan memasukkan kata sandi atau data pribadi apa pun. Jangan menjalankan perintah selain yang ada di skenario.

## Setelah selesai
1. Periksa `cc01.cast` tidak memuat alamat email (alat sudah menyamarkannya menjadi `kamu@contoh.id`; cek dengan `Select-String "@" cc01.cast`
   dan pastikan yang muncul hanya kamu@contoh.id atau teks kode).
2. Salin hasil ke repo dan dorong ke cabang yang sama:
   - `C:\belajar\rekaman\*` (cast, semua .txt, folder `tahap\`) -> `episodes\tutorial\cc01\rekaman\`
   - isi akhir `C:\belajar\warung-bu-tini` (tanpa `.git`) -> `bahan-tutorial\claude-code-pemula\hasil\`
   - commit "CC01: rekaman sesi Claude Code di laptop" lalu `git push origin claude/project-thread-yepva5`
3. Hapus `C:\belajar\.claude-rekam`.
4. Laporkan: versi Claude Code, model yang tampil di layar sambutan, lama rekaman, jumlah dialog izin, hal yang tidak sesuai skenario.
