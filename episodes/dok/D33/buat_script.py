# Menyusun script.json D33 "Tutorial backup anti ransomware" (lanjutan praktik D25 ransomware Biznet Gio):
# dua VPS (toko + gudang), restic 0.18.1 + rest-server 0.14.0 append-only, htpasswd, TLS sendiri + sidik jari,
# systemd service/timer, rapikan dari gudang, lalu serangan tiruan. Dewi 25 Des 2026 22.47 WIB "yes" (lewat koordinator)
# untuk memulai. Semua keluaran terminal di layar diambil dari log asli di folder log/ (dijalankan 25 Des 2026, dua kontainer
# Ubuntu 24.04 dengan systemd, jaringan 203.0.113.0/24). Jalankan dari folder D33.
import json, re
SEG = ["Kait", "Rencana: dua server", "Menyiapkan gudang", "Menyiapkan server toko", "Backup pertama",
       "Backup otomatis setiap malam", "Merapikan backup lama dari gudang", "Kita serang sendiri", "Batas dan daftar periksa"]
B = [
 # 0 Kait (serangan dulu, jawaban ditahan sampai bab 7)
 ("b0_1", "Di layar ini, ada seorang penyerang yang sudah berhasil menjadi root di server sebuah toko online. Ia juga sudah membaca file konfigurasi backup-nya, lengkap dengan password gudang dan kunci enkripsinya."),
 ("b0_2", "Sekarang, ia mengetik satu perintah untuk menghapus semua snapshot backup sekaligus, lalu menekan Enter."),
 ("b0_3", "Kalau perintah ini berhasil, pemilik toko hanya punya dua pilihan, yaitu membayar tebusan, atau kehilangan semua data pesanannya."),
 ("b0_4", "Kita tunda dulu jawabannya. Di video ini, kita akan membangun gudang backup dari nol di dua server Linux, lalu di bagian akhir kita menyerangnya sendiri dengan perintah yang sama, ditambah ransomware tiruan."),
 ("b0_5", "Setelah menonton, kamu bisa memasang backup otomatis untuk VPS-mu dengan restic, dan kamu bisa menguji sendiri apakah backup itu tahan terhadap penyerang."),
 # 1 Rencana
 ("b1_1", "Video ini adalah lanjutan praktik dari video kami tentang ransomware Biznet Gio. Di video itu, kita membahas mengapa backup bisa ikut terkunci, yaitu karena backup bisa dijangkau dan dihapus dengan akun yang sama dengan server utamanya."),
 ("b1_2", "Kali ini, kita memperbaikinya dengan susunan dua server. Server pertama adalah server toko, yaitu VPS tempat situs dan database berjalan. Server kedua adalah gudang, yaitu VPS lain yang tugasnya hanya menyimpan backup."),
 ("b1_3", "Aturannya sederhana. Server toko boleh mengirim backup baru ke gudang, tetapi server toko tidak boleh menghapus atau menimpa backup yang sudah ada."),
 ("b1_4", "Kita memakai dua program gratis dan open source. restic berjalan di server toko untuk membuat backup yang terenkripsi, dan rest-server berjalan di gudang dengan mode append-only, artinya gudang hanya mau menerima data tambahan."),
 ("b1_5", "Backup lama tetap perlu dihapus secara berkala, supaya disk gudang tidak penuh. Tetapi, penghapusan itu hanya dikerjakan dari dalam mesin gudang sendiri, bukan dari server toko."),
 ("b1_6", "Supaya mudah diikuti, kedua server di video ini adalah dua VPS tiruan yang berjalan sebagai kontainer Docker di satu komputer. Keduanya memakai Ubuntu 24.04, dan alamat IP-nya kami buat seperti alamat publik. Perintahnya sama persis dengan yang akan kamu ketik di dua VPS sungguhan."),
 ("b1_7", "Semua perintah dan file di video ini ada di GitHub. Alamat file yang sedang diketik selalu tampil di pojok layar, jadi kamu bisa menyalinnya atau mengetiknya sambil menonton."),
 # 2 Gudang
 ("b2_1", "Kita mulai dari gudang. Masuk ke VPS gudang sebagai root, lalu unduh rest-server versi 0.14.0 dari halaman rilis resminya di GitHub, bersama file SHA256SUMS."),
 ("b2_2", "Sebelum dipasang, kita cocokkan checksum-nya. Perintah sha256sum dengan opsi ignore missing hanya memeriksa file yang benar-benar kita unduh. Kalau hasilnya OK, berarti file itu sama persis dengan yang dirilis oleh pembuatnya."),
 ("b2_3", "Setelah itu, ekstrak arsipnya, lalu pasang program rest-server ke folder /usr/local/bin. Perintah rest-server --version memastikan bahwa programnya sudah bisa dijalankan."),
 ("b2_4", "Berikutnya, kita membuat akun sistem khusus bernama restic. Akun ini tidak bisa dipakai untuk login, dan hanya dipakai untuk menjalankan gudang. Folder datanya ada di /srv/restic, dan hanya akun restic yang boleh membukanya."),
 ("b2_5", "Gudang ini perlu dikunci dengan password. Kita membuat password acak dengan openssl rand, lalu membuat akun gudang bernama toko dengan perintah htpasswd. Opsi B membuat password disimpan sebagai hash bcrypt, sehingga isi file-nya tidak bisa dibaca balik."),
 ("b2_6", "Catat password ini di password manager, karena nanti kita akan memasukkannya ke server toko. Password di video ini hanya contoh, jadi jangan dipakai di server sungguhan."),
 ("b2_7", "Lalu, kita membuat sertifikat TLS supaya backup dikirim lewat HTTPS. Di sini, kita membuat sertifikat sendiri yang berlaku sepuluh tahun, untuk nama gudang dan alamat IP gudang. Untuk hubungan antara dua server milik sendiri, cara ini sudah aman, asalkan sidik jari sertifikatnya kita cocokkan nanti."),
 ("b2_8", "Kemudian, kita merapikan izin aksesnya. Folder /etc/rest-server dimiliki oleh root, dan akun restic hanya boleh membaca. Perhatikan bahwa nama file .htpasswd diawali tanda titik, sehingga file itu tidak ikut terpilih oleh tanda bintang. Karena itu, kita menuliskannya secara terpisah."),
 ("b2_9", "Sekarang, kita membuat layanan systemd untuk gudang. Buka file baru di /etc/systemd/system/rest-server.service, lalu ketik isinya seperti di layar."),
 ("b2_10", "Bagian terpenting ada di baris ExecStart. Opsi append-only menolak semua penghapusan. Opsi private-repos membuat akun toko hanya bisa membuka folder toko. Lalu, opsi htpasswd-file, tls, tls-cert, dan tls-key memasang password dan HTTPS."),
 ("b2_11", "Di bagian bawah, ada beberapa pengaman tambahan dari systemd. Dengan ProtectSystem strict dan ReadWritePaths, layanan ini hanya boleh menulis ke folder /srv/restic, walaupun suatu saat ditemukan celah di programnya."),
 ("b2_12", "Simpan file-nya, lalu jalankan systemctl daemon-reload, dan aktifkan layanannya dengan systemctl enable --now. Perintah systemctl status menunjukkan bahwa gudang sudah berjalan, dengan mode append-only, private repositories, dan TLS yang aktif."),
 ("b2_13", "Langkah terakhir di gudang adalah firewall. Dengan ufw, kita mengizinkan SSH supaya kita tetap bisa masuk, lalu kita mengizinkan port 8000 hanya dari alamat IP server toko, yaitu 203.0.113.10. Semua alamat lain ditolak."),
 ("b2_14", "Setelah ufw diaktifkan, ufw status menampilkan dua aturan itu. Di server sungguhan, sebaiknya SSH juga dibatasi hanya dari alamat IP admin, dan login memakai kunci SSH, bukan password."),
 # 3 Toko
 ("b3_1", "Sekarang, kita pindah ke server toko. Langkah pertamanya mirip, yaitu mengunduh restic versi 0.18.1 beserta SHA256SUMS dari halaman rilis resminya, lalu mencocokkan checksum-nya."),
 ("b3_2", "Hasilnya OK. Ekstrak file bz2 itu dengan bunzip2, pasang ke /usr/local/bin, lalu cek dengan restic version. Versi restic di repositori apt kadang sudah tua, jadi kami lebih memilih file resmi seperti ini."),
 ("b3_3", "Supaya punya data untuk dicadangkan, kami menjalankan skrip siapkan-toko.sh. Skrip ini membuat situs latihan di /var/www/toko, dan database MariaDB bernama toko yang berisi tiga pesanan, yaitu kopi susu, teh manis, dan nasi uduk."),
 ("b3_4", "Berikutnya, kita membuat folder /etc/restic yang hanya bisa dibuka oleh root, lalu membuat kunci enkripsi repositori dari tiga puluh dua byte acak dengan openssl rand."),
 ("b3_5", "Kunci ini sangat penting. Semua isi gudang dienkripsi dengan kunci ini, jadi kalau server toko rusak dan kuncinya ikut hilang, backup di gudang tidak akan pernah bisa dibuka. Simpan salinannya di password manager, atau cetak dan simpan di tempat yang aman."),
 ("b3_6", "Sekarang, kita coba menghubungi gudang dengan curl. Hasilnya error, karena sertifikat gudang dibuat sendiri, dan server toko belum mengenalnya. Error ini justru tanda bahwa HTTPS-nya bekerja."),
 ("b3_7", "Kita ambil sertifikat gudang dengan openssl s_client, lalu kita simpan ke /etc/restic/gudang.pem. Tetapi, jangan langsung percaya pada sertifikat itu, karena bisa saja ada pihak lain yang menyamar di tengah jalan."),
 ("b3_8", "Karena itu, kita bandingkan sidik jari SHA-256-nya. Di server toko, sidik jarinya diawali AD, 52, FF, dan di gudang hasilnya sama persis sampai karakter terakhir. Artinya, sertifikat yang kita simpan memang milik gudang kita."),
 ("b3_9", "Sekarang, kita menulis file /etc/restic/toko.env. File ini berisi alamat gudang, nama akun dan password gudang, lokasi file kunci repositori, serta lokasi sertifikat gudang. Simpan dengan izin 600, sehingga hanya root yang bisa membacanya."),
 ("b3_10", "Perhatikan bahwa alamat repositorinya diakhiri dengan nama toko dan garis miring. Karena gudang memakai private-repos, akun toko hanya boleh memakai folder yang namanya sama dengan nama akunnya."),
 ("b3_11", "Muat isi file itu ke shell dengan set -a dan source, lalu jalankan restic init. Repositori pertama sudah dibuat di gudang, dan restic mengingatkan bahwa tanpa password, data ini tidak akan bisa dipulihkan."),
 # 4 Backup pertama
 ("b4_1", "Sekarang, kita membuat backup pertama. Perintah restic backup /var/www/toko --tag situs mengirim empat file situs ke gudang, lalu menyimpannya sebagai sebuah snapshot."),
 ("b4_2", "Lalu, database. Kita tidak perlu membuat file dump sementara. Dengan opsi stdin-from-command, restic menjalankan mysqldump, lalu langsung menyimpan hasilnya sebagai file toko.sql di dalam snapshot."),
 ("b4_3", "Kelebihannya, kalau mysqldump gagal di tengah jalan, restic juga ikut gagal, sehingga kita tidak diam-diam menyimpan dump yang setengah jadi. Opsi single-transaction membuat dump tetap konsisten walaupun toko sedang menerima pesanan."),
 ("b4_4", "Perintah restic snapshots menampilkan dua snapshot, yaitu satu untuk situs, dan satu untuk database. Kita juga bisa mengintip isi dump-nya dengan restic dump, dan ketiga pesanan tadi memang ada di sana."),
 ("b4_5", "Sekarang, coba kita lihat dari sisi gudang. Di folder /srv/restic/toko, ada folder config, data, index, keys, locks, dan snapshots. Kalau kita membuka salah satu file snapshot, isinya hanya deretan byte acak."),
 ("b4_6", "Ini penting. Pemilik gudang tidak bisa membaca data toko tanpa kunci repositori. Jadi, gudang ini bahkan boleh disewa dari penyedia lain, karena yang disimpan di sana hanya data yang sudah terenkripsi."),
 # 5 Otomatis
 ("b5_1", "Backup yang harus diingat untuk dijalankan secara manual biasanya akan terlupa. Jadi, kita membuat skrip backup-toko.sh di /usr/local/sbin."),
 ("b5_2", "Skrip ini memuat toko.env, membackup folder situs, membackup database lewat mysqldump, lalu menjalankan restic check dengan read-data-subset lima persen. Artinya, setiap malam lima persen isi gudang dibaca ulang untuk memastikan datanya tidak rusak."),
 ("b5_3", "Perhatikan bahwa skrip ini tidak berisi perintah forget atau prune. Server toko memang tidak punya hak untuk menghapus apa pun di gudang."),
 ("b5_4", "Lalu, kita membuat dua unit systemd. File backup-toko.service menjalankan skrip itu dengan prioritas rendah, supaya backup tidak berebut CPU dan disk dengan situs yang sedang melayani pembeli."),
 ("b5_5", "File backup-toko.timer menjalankan layanan itu setiap hari pukul dua dini hari. RandomizedDelaySec menambahkan jeda acak sampai lima belas menit, dan Persistent true membuat backup yang terlewat karena server mati tetap dijalankan saat server menyala kembali."),
 ("b5_6", "Aktifkan timer-nya, lalu cek dengan systemctl list-timers. Backup berikutnya dijadwalkan sekitar pukul dua dini hari. Kita tidak perlu menunggu sampai jam dua, karena kita bisa menjalankan layanannya sekarang dengan systemctl start."),
 ("b5_7", "Kita lihat log-nya dengan journalctl. Backup berhasil, tetapi ada peringatan, unable to open cache. Ternyata, systemd tidak mengisi variabel HOME, sehingga restic tidak tahu di mana harus menyimpan cache-nya."),
 ("b5_8", "Backup tanpa cache memang tetap berjalan, tetapi lebih lambat, karena restic harus mengunduh ulang index dari gudang setiap kali. Perbaikannya cukup dengan tiga baris di file service, yaitu sebuah komentar, CacheDirectory restic, dan RESTIC_CACHE_DIR yang menunjuk ke /var/cache/restic."),
 ("b5_9", "Setelah daemon-reload dan dijalankan ulang, peringatannya hilang, dan restic check menutup log dengan no errors were found. Sekarang, ada enam snapshot di gudang."),
 # 6 Rapikan
 ("b6_1", "Kalau backup berjalan setiap malam, gudang lama-kelamaan akan penuh. Jadi, kita tetap memerlukan aturan simpan. Bedanya, aturan ini dijalankan di mesin gudang, bukan dari server toko."),
 ("b6_2", "Di gudang, kita memasang restic dengan cara yang sama seperti di server toko, lalu menyimpan salinan kunci repositori di /root/kunci-repo-toko, dengan izin 600."),
 ("b6_3", "Aturan simpannya adalah tujuh snapshot harian, empat mingguan, dan enam bulanan. Mengapa sampai enam bulan? Karena penyerang sering bersembunyi berminggu-minggu sebelum mengunci file, sehingga backup yang terbaru bisa saja sudah tercemar."),
 ("b6_4", "Sebelum menghapus apa pun, selalu jalankan dulu dengan opsi dry-run. restic hanya menampilkan snapshot mana yang akan disimpan dan mana yang akan dihapus, tanpa benar-benar menghapusnya."),
 ("b6_5", "Karena semua snapshot di percobaan ini dibuat pada malam yang sama, aturan harian hanya menyimpan yang paling awal dan yang paling akhir. Di server sungguhan yang berjalan setiap malam, setiap hari akan punya satu snapshot sendiri."),
 ("b6_6", "Skrip rapikan-gudang.sh menjalankan forget dengan prune, lalu restic check yang membaca ulang sepuluh persen data. Karena restic dijalankan sebagai root, di akhir skrip kita mengembalikan pemilik file ke akun restic, supaya rest-server tetap bisa membacanya."),
 ("b6_7", "Timer-nya berjalan setiap hari Minggu pukul empat pagi. Kita jalankan sekali sekarang, dan log-nya menunjukkan dua snapshot dihapus, lalu prune berjalan sampai selesai. Penghapusan dari sisi gudang berhasil, karena dikerjakan langsung di disk, bukan lewat jaringan."),
 # 7 Serangan
 ("b7_1", "Sekarang, saatnya menjawab pertanyaan di awal video. Kita berpura-pura menjadi penyerang yang sudah menguasai server toko sebagai root."),
 ("b7_2", "Penyerang membuka toko.env, dan semua rahasianya terlihat, yaitu alamat gudang, password gudang, dan lokasi kunci repositori. Dengan bekal ini, ia bisa menjalankan restic seperti pemilik toko."),
 ("b7_3", "Ia melihat daftar snapshot, lalu menjalankan restic forget --prune untuk semua ID snapshot sekaligus."),
 ("b7_4", "Awalnya, restic menulis bahwa snapshot sudah dihapus dan prune sedang berjalan. Tetapi, beberapa baris kemudian, setiap permintaan hapus dijawab gudang dengan kode empat nol tiga, Forbidden, dan perintahnya berhenti dengan Fatal."),
 ("b7_5", "Jangan percaya pada kalimat pertama tadi. Kita hitung ulang dengan restic snapshots, dan keempat snapshot masih ada di tempatnya."),
 ("b7_6", "Penyerang mencoba cara lain, yaitu menghapus file config gudang langsung dengan curl dan metode DELETE. Gudang tetap menjawab empat nol tiga, Forbidden."),
 ("b7_7", "restic check memastikan bahwa percobaan tadi tidak merusak apa pun, dan hasilnya no errors were found. Lalu, penyerang mencoba membuka repositori milik situs lain di gudang yang sama, dan ia ditolak dengan empat nol satu, Unauthorized, berkat private-repos."),
 ("b7_8", "Karena gagal menghapus backup, penyerang menjalankan ransomware. Kami memakai ransomware tiruan yang aman, yang hanya mengubah isi file menjadi base64, menambahkan akhiran .terkunci, dan mengosongkan tabel pesanan."),
 ("b7_9", "Hasilnya, file situs sudah terkunci, ada catatan tebusan BACA-SAYA.txt, dan tabel pesanan kosong."),
 ("b7_10", "Lalu, ada satu jebakan yang sering terlupa. Pukul dua dini hari, timer backup tetap berjalan seperti biasa, dan ia ikut menyimpan file yang sudah terkunci sebagai snapshot terbaru."),
 ("b7_11", "Kalau kita memulihkan dengan kata latest, yang kembali justru file .terkunci. Jadi, kita harus memilih snapshot sebelum serangan berdasarkan waktunya, lalu memeriksa isinya dengan restic ls."),
 ("b7_12", "Sebelum memulihkan, matikan dulu timer rapikan di gudang. Saat insiden, kita belum tahu sejak kapan penyerang berada di dalam, jadi jangan sampai snapshot yang bersih ikut terhapus oleh aturan simpan."),
 ("b7_13", "Snapshot sebelum serangan berisi index.php, tentang.txt, dan logo.png tanpa akhiran .terkunci. Kita pulihkan ke /tmp/pulih, lalu kita kembalikan ke /var/www/toko. Isi tentang.txt sudah bisa dibaca lagi."),
 ("b7_14", "Untuk database, restic dump mengeluarkan toko.sql dari snapshot sebelum serangan, dan hasilnya langsung dialirkan ke mysql. Ketiga pesanan kembali, yaitu kopi susu, teh manis, dan nasi uduk."),
 ("b7_15", "Jadi, jawaban untuk pertanyaan di awal video adalah tidak. Walaupun penyerang memegang semua password, ia tidak bisa menghapus satu snapshot pun, karena yang memutuskan adalah gudang, bukan server toko."),
 # 8 Batas
 ("b8_1", "Ada beberapa batas yang perlu kamu ingat. Append-only tidak berguna kalau penyerang bisa masuk ke mesin gudang. Jadi, jangan pernah memakai kunci SSH yang sama untuk server toko dan gudang, dan jangan simpan akses login ke gudang di server toko."),
 ("b8_2", "Penyerang juga masih bisa mengirim banyak data sampah supaya disk gudang penuh. Opsi max-size di rest-server membatasi ukuran repositori, dan pemantauan ruang disk akan memberi tahu kita lebih awal."),
 ("b8_3", "Untuk aturan tiga, dua, satu, satu, nol, gudang ini memenuhi angka satu yang berada di luar lokasi, dan angka satu yang tidak bisa dihapus. Tambahkan satu salinan lagi, misalnya dengan restic copy ke penyimpanan cloud yang punya fitur object lock."),
 ("b8_4", "Lalu, angka nol berarti uji pemulihan. Jadwalkan latihan memulihkan backup sebulan sekali, persis seperti yang baru saja kita lakukan, karena backup yang belum pernah dipulihkan belum terbukti bisa dipakai."),
 ("b8_5", "Semua file di video ini, yaitu unit systemd, skrip backup, skrip rapikan, dan ransomware tiruan, ada di GitHub, lengkap dengan README dan daftar perintahnya. Alamatnya ada di layar dan di deskripsi."),
 ("b8_6", "Sebagai keterbukaan, video ini dibuat dengan bantuan Claude untuk riset, pengujian, dan animasi, dan narasinya memakai suara sintetis. Kalau kamu memakai cara backup yang lain, misalnya Borg, Kopia, atau object lock di S3, ceritakan di kolom komentar."),
]

# ---------- pelafalan untuk TTS (teks layar tetap seperti naskah) ----------
BAG = {"usr": "user", "etc": "E T C", "srv": "S R V", "www": "W W W", "tmp": "temp", "sbin": "S bin", "var": "var",
       "restic": "restik", "rest-server": "rest server", "systemd": "system D", "kunci-repo-toko": "kunci repo toko"}
EKS = {"service": "titik service", "pem": "titik P E M", "env": "titik env", "sh": "titik S H", "timer": "titik timer",
       "sql": "titik S Q L", "php": "titik P H P", "txt": "titik T X T", "png": "titik P N G", "terkunci": "titik terkunci"}
def ucap_nama(n):
    if n.startswith(".") and n[1:] in ("htpasswd",): return "titik H T passwd"
    if n.startswith(".") and n[1:] in EKS: return EKS[n[1:]]
    if "." in n:
        a, e = n.rsplit(".", 1)
        if e in EKS: return ucap_nama(a) + " " + EKS[e]
    return BAG.get(n, n.replace("-", " ").lower())
def ucap_path(m):
    return " ".join(ucap_nama(p) for p in m.group(0).strip("/").split("/") if p)
UCAP = [(r"(?<![\w.])/[A-Za-z][\w./-]*[\w]", ucap_path),
        (r"\b[\w-]+\.(?:sh|env|sql|php|txt|png|service|timer|pem)\b", lambda m: ucap_nama(m.group(0))),
        (r"\.htpasswd\b", "titik H T passwd"), (r"\.terkunci\b", "titik terkunci"),
        (r"\bSHA256SUMS\b", "S H A dua lima enam sums"), (r"\bsha256sum\b", "S H A dua lima enam sum"), (r"\bSHA-256-nya\b", "S H A dua lima enam-nya"),
        (r"\brest-server\b", "rest server"), (r"\bappend-only\b", "append only"), (r"\bAppend-only\b", "Append only"),
        (r"\bprivate-repos\b", "private repos"), (r"\bhtpasswd-file\b", "H T passwd file"), (r"\bhtpasswd\b", "H T passwd"),
        (r"\btls-cert\b", "T L S cert"), (r"\btls-key\b", "T L S key"), (r"\btls\b", "T L S"),
        (r"\bstdin-from-command\b", "standard in from command"), (r"\bsingle-transaction\b", "single transaction"),
        (r"\bread-data-subset\b", "read data subset"), (r"\bdry-run\b", "dry run"), (r"\bmax-size\b", "max size"),
        (r"\bdaemon-reload\b", "daemon reload"), (r"--version\b", "version"), (r"--now\b", "now"), (r"--tag\b", "tag"), (r"--prune\b", "prune"),
        (r"\bset -a\b", "set minus a"), (r"\bs_client\b", "S client"), (r"\bopenssl\b", "open S S L"),
        (r"\bExecStart\b", "Exec Start"), (r"\bProtectSystem\b", "Protect System"), (r"\bReadWritePaths\b", "Read Write Paths"),
        (r"\bRandomizedDelaySec\b", "Randomized Delay Sec"), (r"\bCacheDirectory\b", "Cache Directory"), (r"\bRESTIC_CACHE_DIR\b", "restik cache dir"),
        (r"\blist-timers\b", "list timers"), (r"\bjournalctl\b", "journal C T L"), (r"\bsystemctl\b", "system C T L"), (r"\bsystemd\b", "system D"),
        (r"\bmysqldump\b", "my S Q L dump"), (r"\bmysql\b", "my S Q L"), (r"\bMariaDB\b", "Maria D B"),
        (r"\bbunzip2\b", "B unzip dua"), (r"\bbz2\b", "B Z dua"), (r"\bapt\b", "A P T"), (r"\bufw\b", "U F W"),
        (r"\bVPS-mu\b", "V P S-mu"), (r"\bVPS\b", "V P S"), (r"\bSSH\b", "S S H"), (r"\bTLS\b", "T L S"), (r"\bHTTPS-nya\b", "H T T P S-nya"),
        (r"\bHTTPS\b", "H T T P S"), (r"\bIP-nya\b", "I P-nya"), (r"\bIP\b", "I P"), (r"\bCPU\b", "C P U"), (r"\bID\b", "I D"), (r"\bS3\b", "S tiga"),
        (r"\b0\.14\.0\b", "nol koma empat belas"), (r"\b0\.18\.1\b", "nol koma delapan belas koma satu"), (r"\b24\.04\b", "dua puluh empat nol empat"),
        (r"\b203\.0\.113\.10\b", "dua nol tiga, titik nol, titik seratus tiga belas, titik sepuluh"), (r"\bport 8000\b", "port delapan ribu"),
        (r"\bizin 600\b", "izin enam ratus"), (r"\bAD, 52, FF\b", "A D, lima dua, F F"), (r"\bbase64\b", "base enam puluh empat"),
        (r"\bBACA-SAYA\b", "baca saya"), (r"\brestic\b", "restik"), (r"\bClaude\b", "Klod"), (r"\bGitHub\b", "Git Hab"), (r"\bREADME\b", "read me"),
        (r"\bls\b", "L S"), (r"\bcurl\b", "curl"), (r"\bOK\b", "O K"), (r"\bHOME\b", "home"), (r"\bDELETE\b", "delete")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d33_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
try:
    EXTRA = json.load(open("hold_ketik.json"))   # tambahan hold untuk adegan mengetik (dihitung dari layar.js)
except FileNotFoundError:
    EXTRA = {}
for b in beats:
    if b["id"] in EXTRA:
        b["hold"] = round(b["hold"] + EXTRA[b["id"]], 2)
        if "cardDelay" in b: b["cardDelay"] = round(b["cardDelay"] + EXTRA[b["id"]], 2)   # kartu bab baru muncul setelah ketikan selesai
JEDA = {"b0_2": 2.0, "b0_3": 1.2, "b7_4": 1.6, "b7_5": 1.4, "b7_15": 1.8}
for k, h in JEDA.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
beats[-1].update(hold=20.0, noCam=True)
NBAB = len(SEG)
d = {"episode": "D33", "title": "Tutorial Backup Anti Ransomware: Membuat Backup VPS yang Tidak Bisa Dihapus Hacker dengan Restic",
     "kind": "dokumenter", "label": "Keamanan · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "kit33.js", "data33.js"] + ["bab%d.js" % i for i in range(NBAB)] + ["kartu.js", "sfx.js"],
     "parts": {"D33": {"segs": list(range(NBAB))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(["tegang", "hangat", "hangat", "hangat", "hangat", "hangat", "hangat", "tegang", "hangat"])}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
