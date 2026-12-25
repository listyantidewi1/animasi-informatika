# YouTube: D33 Tutorial Backup Anti Ransomware (lanjutan praktik D25)

## Pengaturan unggah (wajib)
- Penonton: **Tidak, video ini tidak dibuat untuk anak-anak**.
- Konten diubah atau sintetis (AI use): **Tidak** (animasi dan terminal digambar dengan kode; narasi ElevenLabs tidak membuat video ini wajib berlabel, sesuai pedoman 17 Des).
- Kategori: Sains & Teknologi (28).
- Semua layar terminal dan nano digambar dengan kode dari keluaran asli uji kami pada 25 Des 2026 (dua kontainer Ubuntu 24.04, restic 0.18.1, rest-server 0.14.0). Alamat IP 203.0.113.x adalah alamat dokumentasi, bukan server sungguhan. Password di layar hanya untuk uji dan sudah dibuang.
- Layar akhir: 20 detik terakhir (mulai sekitar 22:08, durasi total sekitar 22:28). Saran: video D25 ransomware Biznet Gio (pasangan kabarnya) dan playlist keamanan, plus tombol subscribe.
- Thumbnail: `thumbnail.jpg` ("HACKER SUDAH PEGANG PASSWORD BACKUP-MU. BISA DIHAPUS?"). Tidak menampilkan jawabannya.
- **Sebelum unggah:** ganti `TAUTAN_D25` di deskripsi dan komentar tersemat dengan link video D25, dan pastikan PR bahan-tutorial sudah di-merge (tautan GitHub baru hidup setelah itu).
- Tidak ada bagian "Catatan Bu Dewi" di video ini.
- Pasangkan dengan D25: tambahkan kartu (card) ke video ini di D25 sekitar menit 9:38 (bab uji) dan sematkan komentar di D25 yang menunjuk ke tutorial ini.

## Judul
Tutorial Backup Anti Ransomware: Membuat Backup VPS yang Tidak Bisa Dihapus Hacker dengan Restic

## Alternatif judul untuk A/B testing (Test & compare di YouTube Studio)
- A (utama): Tutorial Backup Anti Ransomware: Membuat Backup VPS yang Tidak Bisa Dihapus Hacker dengan Restic
- B: Cara Membuat Backup Server yang Tetap Aman, Walaupun Hacker Sudah Memegang Password-nya
- C: Hacker Sudah Menjadi Root di Server Kita, Bisakah Ia Menghapus Backup-nya? Kita Uji Sendiri

A memuat frasa yang diketik orang (tutorial backup, ransomware, VPS, restic), B menonjolkan masalah yang dirasakan pemilik server, dan C menjual ketegangan uji serangan tanpa membocorkan hasilnya. Ketiganya kalimat lengkap dan di bawah 100 karakter.

## Deskripsi
Seorang penyerang sudah menjadi root di server toko online kita dan sudah membaca file konfigurasi backup, lengkap dengan password dan kunci enkripsinya. Bisakah ia menghapus semua backup kita? Di video ini kita membangun gudang backup dari nol di dua VPS Ubuntu: server gudang dengan rest-server mode append-only, server toko dengan restic yang mem-backup database dan file situs setiap malam lewat systemd timer, lalu aturan penghapusan backup lama yang hanya dijalankan dari gudang. Di bab terakhir kita menyerangnya sendiri dengan password asli dan ransomware tiruan, lalu melihat apa yang terjadi.

Ini lanjutan praktik dari video kabar ransomware Biznet Gio: TAUTAN_D25

Semua file (unit systemd, skrip backup dan rapikan, ransomware tiruan, README, dan daftar perintah lengkap per bab), siap disalin:
https://github.com/listyantidewi1/animasi-informatika/tree/main/bahan-tutorial/backup-offsite

Bab:
0:00 Kait: penyerang sudah memegang password backup
1:01 Rencana: dua server
2:51 Menyiapkan gudang
7:05 Menyiapkan server toko
10:21 Backup pertama
11:57 Backup otomatis setiap malam
14:29 Merapikan backup lama dari gudang
17:02 Kita serang sendiri
20:32 Batas dan daftar periksa

Yang dibutuhkan: dua VPS Linux (contoh di video Ubuntu 24.04; gudang sebaiknya di penyedia atau lokasi yang berbeda), akses root, dan sekitar satu jam. Versi yang diuji: restic 0.18.1 dan rest-server 0.14.0 (biner resmi dari GitHub, checksum SHA-256 dicocokkan), diuji 25 Desember 2026.

Catatan keamanan: ransomware di video hanya skrip tiruan yang mengubah file uji dengan base64, bukan malware sungguhan. Simpan salinan password repositori di luar kedua server (misalnya password manager), karena tanpa password itu backup tidak bisa dibuka oleh siapa pun, termasuk kita. Jangan memakai kunci SSH yang sama untuk server toko dan gudang.

Keterbukaan: video ini dibuat dengan bantuan Claude buatan Anthropic (riset, pengujian, dan animasi). Narasi memakai suara sintetis ElevenLabs; naskah, riset, dan pemeriksaan oleh Bu Dewi. Animasi, musik, dan efek suara dibuat dengan kode oleh I Teach Software Engineering.

Subscribe: https://www.youtube.com/@iTeachSWE

Sumber dan dokumentasi:
- restic: https://github.com/restic/restic
- Dokumentasi restic: https://restic.readthedocs.io/
- rest-server (opsi append-only, private-repos, max-size): https://github.com/restic/rest-server
- systemd.timer: https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html

Cari juga: cara backup vps ubuntu, backup anti ransomware, tutorial restic indonesia, backup append only, backup yang tidak bisa dihapus.

#ransomware #backup #linux

## Tag
tutorial backup anti ransomware, backup anti ransomware, cara backup vps, cara backup vps ubuntu, backup server linux, restic, restic tutorial, tutorial restic indonesia, rest-server, append only backup, backup append only, immutable backup, backup offsite, backup yang tidak bisa dihapus, systemd timer, mysqldump backup, aturan backup 3-2-1-1-0, ransomware indonesia, sysadmin indonesia, devops indonesia, i teach software engineering

## Komentar tersemat
Di bab 7, penyerang memegang semua password dan tetap menjalankan perintah hapus. Sebelum menonton bab itu, tebak dulu: menurutmu apa yang terjadi? Kalau kamu mengikuti tutorial ini di VPS sendiri dan muncul error, tempel pesan error-nya (tanpa password, alamat IP, atau nama domain) di komentar, nanti kami bantu baca. Video kabarnya: TAUTAN_D25
