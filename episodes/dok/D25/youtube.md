# YouTube: D25 Ransomware Biznet Gio: Mengapa Backup Ikut Terkunci, dan Cara Membuat Backup yang Tidak Bisa Dihapus

## Pengaturan unggah (wajib)
- Penonton: **Tidak, video ini tidak dibuat untuk anak-anak**.
- Konten diubah atau sintetis (AI use): **Tidak** (animasi digambar dengan kode dan rekaman terminal; narasi ElevenLabs tidak membuat video ini wajib berlabel, sesuai pedoman 17 Des).
- Kategori: Sains & Teknologi (28).
- Semua layar digambar dengan kode (gaya "gudang kardus"), tanpa logo dan tanpa tangkapan layar situs perusahaan. Nama Biznet Gio, Toyota Indonesia (TMMIN), Sushi Tei, PINTU, Bank Jambi, Fore Coffee, dan Mekari hanya ditulis sebagai teks dan selalu disertai sumber berita. Obrolan grup di awal bab 2 adalah ilustrasi yang digambar dengan kode, bukan tangkapan layar grup sungguhan.
- Terminal di bab 6 menampilkan keluaran asli dari percobaan kami pada 17 Des 2026 (restic 0.18.1, rest-server 0.14.0, snapshot 80d395e8).
- Layar akhir: 20 detik terakhir (mulai sekitar 13:41, durasi total sekitar 14:01). Saran: video D22 worm AI Hulud dan video celah PHP (D09), plus tombol subscribe.
- Thumbnail: `thumbnail.jpg` ("SUDAH BACKUP, TAPI IKUT TERKUNCI?").
- Video ini memuat tenggat klaim Sanguis (22 Des) dan jadwal akhir dukungan PHP 8.2 (31 Des 2026). Paling bagus tayang sebelum 22 Des. Bila diunggah sesudahnya, cek dulu kabar terbaru Biznet Gio dan PINTU, lalu tambahkan catatan pembaruan di deskripsi.
- Tidak ada bagian "Catatan Bu Dewi" di video ini.

## Judul
Ransomware Biznet Gio: Mengapa Backup Ikut Terkunci, dan Cara Membuat Backup yang Tidak Bisa Dihapus

## Alternatif judul untuk A/B testing (Test & compare di YouTube Studio)
- A (utama): Ransomware Biznet Gio: Mengapa Backup Ikut Terkunci, dan Cara Membuat Backup yang Tidak Bisa Dihapus
- B: Backup Biznet Gio Ikut Diserang Ransomware, Lalu Backup Seperti Apa yang Benar-Benar Aman?
- C: Desember Kelabu Siber Indonesia: Biznet Gio, Toyota, dan PINTU, Mana yang Benar-Benar Terbukti?

A memuat kata yang sedang dicari orang (ransomware Biznet Gio) dan janji praktis, B menonjolkan pertanyaan yang dirasakan pelanggan, dan C menjual sisi "cek fakta" dari kalender serangan. Ketiganya kalimat lengkap dan di bawah 100 karakter.

## Deskripsi
Pada 14 Desember 2026 pukul 06.45 WIB, ransomware menyerang layanan cloud Biznet Gio, dan yang membuat banyak orang kaget, backup internalnya ikut terdampak. Di video ini kami menyusun kalender serangan siber Indonesia sepanjang Desember, memilah mana yang masih klaim hacker, mana yang sudah diakui perusahaan, dan mana yang benar-benar terbukti. Lalu kami menjawab pertanyaan terpentingnya: mengapa backup bisa ikut terkunci, dan bagaimana membuat backup yang tidak bisa dihapus walau penyerang sudah memegang password-nya. Kami mencobanya sendiri dengan restic dan rest-server mode append-only, lengkap dengan ransomware tiruan yang aman.

Skrip percobaan (siapkan.sh, uji.sh, ransomware_tiruan.sh, lisensi MIT) dan daftar periksa backup PDF satu halaman:
https://github.com/listyantidewi1/animasi-informatika/tree/main/bahan-tutorial/backup-append-only

Bab:
0:00 Pembuka
0:57 Kalender Desember yang padat
3:07 Klaim, pengakuan, atau bukti?
5:05 Cara ransomware masuk dan memeras
6:36 Mengapa backup ikut terkunci
8:22 Aturan tiga, dua, satu, satu, nol
9:38 Uji: backup yang tidak bisa dihapus
11:43 Yang bisa kita lakukan mulai hari ini

Catatan uji: percobaan dilakukan pada 17 Desember 2026 di satu mesin uji dengan restic 0.18.1 dan rest-server 0.14.0 (biner resmi dari GitHub, checksum dicocokkan). "Ransomware" di video hanya skrip tiruan yang mengubah tiga file teks dengan base64, bukan malware sungguhan. Di dunia nyata, server backup harus berada di mesin lain, memakai password (htpasswd) dan HTTPS, dan aturan penghapusan snapshot dijalankan dari mesin terpisah yang tidak bisa dijangkau server utama.

Semua fakta dicek 17 Desember 2026. Klaim yang tidak kami temukan sumber resminya sengaja tidak dipakai. Klaim kelompok Sanguis atas data PINTU sudah dibantah PINTU pada 16 Desember, dan video ini memperlakukannya sebagai klaim, bukan fakta.

Keterbukaan: video ini dibuat dengan bantuan Claude buatan Anthropic (riset, pengujian, dan animasi). Naskah diperiksa faktanya oleh manusia. Narasi memakai suara sintetis ElevenLabs; naskah, riset, dan pemeriksaan oleh Bu Dewi. Animasi, musik, dan efek suara dibuat dengan kode oleh I Teach Software Engineering.

Subscribe: https://www.youtube.com/@iTeachSWE

Sumber:
- Pontianak Post (Jawa Pos), backup internal Biznet Gio ikut diserang: https://pontianakpost.jawapos.com/nasional/2612150110/data-pelanggan-biznet-gio-terancam-hilang-backup-internal-ikut-diserang
- CNBC Indonesia, Biznet Gio Cloud kena ransomware: https://www.cnbcindonesia.com/tech/20261215162918-37-794451/biznet-gio-cloud-kena-ransomware-data-pelanggan-bisa-hilang
- CNN Indonesia, pernyataan CEO Biznet Gio: https://www.cnnindonesia.com/teknologi/20261215180457-185-1439227/biznet-gio-cloud-down-ceo-ngaku-gara-gara-kena-ransomware
- Warta Ekonomi: https://wartaekonomi.co.id/read654887/biznet-gio-disandera-ransomware-server-lumpuh-data-pelanggan-terancam-raib
- Katadata, deretan serangan siber di Indonesia (15 Des 2026): https://katadata.co.id/digital/teknologi/6b20e36645f3c/deretan-serangan-siber-di-indonesia-ftl-gym-bank-jambi-mekari-hingga-biznet
- Jawa Pos, Toyota Indonesia dan klaim Everest (7 Des 2026): https://www.jawapos.com/otomotif/2612070159/toyota-indonesia-diretas-hacker-klaim-curi-18-tb-data-internal
- Katadata, PINTU menanggapi klaim Sanguis: https://katadata.co.id/digital/fintech/6b2226a1a6af4/pintu-buka-suara-soal-klaim-grup-hacker-sanguis-kuasai-620-ribu-data-pengguna
- Katadata, riset Vaksincom tentang server PHP lama: https://katadata.co.id/digital/teknologi/6adef68356dc7/riset-hampir-97-server-pemerintah-dan-perusahaan-rentan-celah-php2shell
- ransomware.live, korban Indonesia 2026: https://www.ransomware.live/countrymap/ID?year=2026
- PHP, versi yang masih didukung: https://www.php.net/supported-versions.php
- restic: https://github.com/restic/restic
- rest-server: https://github.com/restic/rest-server

#ransomware #keamanansiber #backup

## Tag
ransomware biznet gio, biznet gio, biznet gio cloud, ransomware indonesia, serangan siber indonesia, backup ransomware, backup append only, backup immutable, aturan backup 3-2-1, 3-2-1-1-0, restic, rest-server, cara backup server, keamanan siber indonesia, toyota indonesia diretas, pintu sanguis, php 8.2 end of life, sysadmin indonesia, devops indonesia, i teach software engineering

## Komentar tersemat
Backup kamu sekarang di mana: di server yang sama, di mesin lain, atau di tempat yang tidak bisa dihapus? Coba cek dengan daftar periksa PDF di deskripsi, lalu tulis berapa centang yang kamu dapat. Kalau mencoba skrip uji.sh dan muncul error, tempel pesan error-nya (tanpa password atau alamat server) di komentar, nanti kami bantu baca.
