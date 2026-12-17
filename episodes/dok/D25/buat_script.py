# Menyusun script.json D25 "Desember kelabu siber Indonesia" (ransomware Biznet Gio, klaim vs pengakuan vs bukti, aturan 3-2-1-1-0,
# demo restic + rest-server append-only). Topik dipilih Bu Dewi 17 Des 2026 20.00 WIB; naskah disetujui Bu Dewi 17 Des 20.25 WIB
# ("Ya saya setuju"), tanpa Catatan Bu Dewi. Naskah: Claude Doc https://claude.ai/artifact/WzE4FETRnymSmZ2heu5TpY.
# Fakta: pernyataan resmi Biznet Gio (CNBC/CNN Indonesia 15 Des), Jawa Pos 7 Des (TMMIN), Katadata 15-16 Des (Sushi Tei, PINTU,
# Bank Jambi, Fore, Mekari, Vaksincom), ransomware.live (API 17 Des). Demo diuji 17 Des: restic 0.18.1 + rest-server 0.14.0.
# Jalankan dari folder D25 (script.json ditulis ke folder kerja).
import json, re
SEG = ["Kait", "Kalender Desember yang padat", "Klaim, pengakuan, atau bukti?", "Cara ransomware masuk dan memeras",
       "Mengapa backup ikut terkunci", "Aturan tiga, dua, satu, satu, nol", "Uji: backup yang tidak bisa dihapus", "Yang bisa kita lakukan mulai hari ini"]
B = [
 ("b0_1", "\"Tenang saja, datanya sudah di-backup.\" Kalimat ini mungkin yang paling sering kita dengar setiap kali ada server yang bermasalah."),
 ("b0_2", "Pada hari Senin, empat belas Desember, pukul enam lewat empat puluh lima pagi, sebuah penyedia cloud di Indonesia mendeteksi aktivitas tidak normal di server penyimpanannya."),
 ("b0_3", "Dalam dua hari berikutnya, banyak layanan pelanggan lumpuh, dan perusahaan mengumumkan bahwa sistem backup internal mereka ikut terdampak. CEO-nya bahkan menulis bahwa mereka mungkin tidak bisa memulihkan seratus persen data."),
 ("b0_4", "Jadi, kalau server dan backup-nya bisa terkunci bersamaan, apa sebenarnya yang membuat sebuah backup benar-benar aman?"),
 ("b0_5", "Setelah menonton, kamu bisa membedakan klaim hacker yang sudah terbukti dari yang belum, dan kamu bisa membuat backup yang tetap utuh walaupun komputermu dikuasai ransomware."),
 ("b1_1", "Kejadian itu menimpa Biznet Gio Cloud, dan kejadian itu bukan satu-satunya di bulan ini. Mari kita susun kalender Desember 2026, hanya dari pernyataan resmi dan media arus utama."),
 ("b1_2", "Pada tanggal empat Desember, akun pemantau ancaman FalconFeeds menyiarkan klaim kelompok ransomware Everest. Mereka mengaku mencuri sekitar satu koma delapan terabyte data internal Toyota Motor Manufacturing Indonesia."),
 ("b1_3", "Toyota Indonesia mengakui adanya akses ilegal, tetapi menyatakan bahwa serangan itu sudah dilokalisasi, dan tidak ada data penting yang bocor, terutama data pribadi konsumen."),
 ("b1_4", "Pada tanggal sebelas Desember, grup Sushi Tei mengumumkan upaya akses tidak sah ke sistem keanggotaannya. Penukaran poin dihentikan sementara, dan pelanggan diminta waspada terhadap pesan yang mencurigakan."),
 ("b1_5", "Pada tanggal empat belas Desember, giliran Biznet Gio. Serangan bermula di Object Storage, lalu menyebar ke GIO Enterprise Cloud, dua klaster NEO Lite, sistem manajemen server, dan infrastruktur backup internal."),
 ("b1_6", "Lalu, pada tanggal lima belas Desember, kelompok baru bernama Sanguis mengklaim memegang sekitar enam ratus dua puluh ribu data operasional exchange kripto PINTU, dan memberi tenggat publikasi sampai tanggal dua puluh dua Desember. Keesokan harinya, PINTU membantah dan menyatakan bahwa data yang beredar bukan data penggunanya."),
 ("b1_7", "Gelombang ini juga tidak datang tiba-tiba. Situs pelacak ransomware.live mencatat enam puluh delapan organisasi Indonesia muncul di situs bocoran ransomware sepanjang tahun 2026, dan bulan November menjadi salah satu bulan tersibuk dengan sepuluh korban."),
 ("b1_8", "Sebelumnya, ada Bank Jambi pada bulan Februari, dengan dana nasabah sekitar seratus empat puluh empat miliar rupiah yang dipindahkan, lalu Fore Coffee pada bulan Oktober dengan sekitar lima koma tujuh juta akun pelanggan, dan Mekari pada bulan November."),
 ("b2_1", "Setiap kali berita seperti ini muncul, grup WhatsApp langsung ramai. Ada yang bilang data kita sudah dijual, dan ada juga yang bilang semuanya hoaks. Sebenarnya, ada cara yang lebih tenang untuk membacanya."),
 ("b2_2", "Bayangkan tiga anak tangga. Anak tangga pertama adalah klaim, yaitu pengumuman pelaku di situs bocoran atau di media sosial. Klaim belum tentu benar, karena pelaku punya alasan kuat untuk membesar-besarkan."),
 ("b2_3", "Anak tangga kedua adalah pengakuan, yaitu ketika korban mengonfirmasi bahwa memang ada insiden. Pengakuan belum tentu berarti data bocor, tetapi kita tahu bahwa memang ada sesuatu yang terjadi."),
 ("b2_4", "Anak tangga ketiga adalah bukti, misalnya data yang sudah diperiksa oleh peneliti independen, atau hasil forensik yang diumumkan secara resmi."),
 ("b2_5", "Sekarang, kita letakkan kasus Desember di tangga itu. Klaim terhadap PINTU masih berada di anak tangga pertama, karena perusahaannya membantah. Toyota Indonesia dan Sushi Tei berada di anak tangga kedua, karena insidennya diakui, tetapi kebocoran data penting dibantah."),
 ("b2_6", "Biznet Gio juga berada di anak tangga kedua, tetapi dengan dampak yang sangat jelas, karena layanannya terhenti dan perusahaan sendiri menyebut kemungkinan kehilangan data pelanggan. Hasil forensiknya masih kita tunggu."),
 ("b2_7", "Mengapa pelaku suka membesar-besarkan? Karena pemerasan bekerja lewat rasa takut. Semakin besar angka di klaimnya, semakin besar pula tekanan kepada korban untuk membayar, bahkan ketika datanya ternyata data lama yang didaur ulang."),
 ("b2_8", "Jadi, sebelum ikut menyebarkan tangkapan layar, tanyakan dulu, apakah ini baru klaim, sudah diakui, atau sudah terbukti?"),
 ("b3_1", "Lalu, bagaimana ransomware bisa masuk? Pintu yang paling sering dipakai sebenarnya membosankan, yaitu password yang bocor, akun tanpa verifikasi dua langkah, dan software yang tidak pernah diperbarui."),
 ("b3_2", "Contohnya dekat sekali dengan kita. Pada bulan Oktober, Vaksincom memindai server web di Indonesia, dan menemukan bahwa sekitar sembilan puluh tujuh persen server PHP di domain .co.id dan .go.id yang versinya terbaca masih memakai versi yang sudah tidak menerima tambalan keamanan. Versi yang paling banyak ditemukan adalah PHP 5.6, yang dukungannya sudah berakhir sejak akhir tahun 2018."),
 ("b3_3", "Setelah masuk, pelaku tidak langsung mengunci file. Mereka biasanya berkeliling dulu di jaringan, mencari akun admin, mencari server penting, dan yang paling penting, mencari tempat backup disimpan."),
 ("b3_4", "Kemudian, mereka menyalin data ke luar, lalu baru mengenkripsi semuanya. Inilah yang disebut pemerasan ganda. Korban diancam dua kali, yaitu harus membayar supaya file bisa dibuka lagi, dan harus membayar supaya data curian tidak disebarkan."),
 ("b3_5", "Perhatikan urutannya. Backup dicari lebih dulu sebelum file dikunci, karena pelaku tahu bahwa backup yang selamat adalah alasan terbesar korban menolak membayar."),
 ("b4_1", "Sekarang kita kembali ke Biznet Gio. Dari pernyataan resminya, ada satu kalimat yang paling penting untuk kita pelajari, yaitu bahwa infrastruktur backup internal ikut terdampak."),
 ("b4_2", "Kita tidak tahu detail teknis di dalam Biznet Gio, dan hasil forensiknya belum diumumkan. Tetapi, secara umum, backup ikut terkunci karena tiga hal, yaitu backup bisa dijangkau dari jaringan yang sama, backup memakai akun admin yang sama, dan backup bisa dihapus oleh siapa pun yang memegang akun itu."),
 ("b4_3", "Bayangkan sebuah toko yang menyimpan kunci cadangan di laci kasir. Kalau pencuri berhasil masuk ke toko, kunci cadangannya ikut terbawa. Backup yang bisa dijangkau dan dihapus dari server utama sama seperti kunci cadangan di laci kasir itu."),
 ("b4_4", "Ada satu pelajaran lagi untuk pelanggan cloud. Di dunia cloud, ada prinsip tanggung jawab bersama. Penyedia menjaga gedung, mesin, dan jaringannya, tetapi data di dalam server tetap menjadi tanggung jawab pemiliknya."),
 ("b4_5", "Itulah sebabnya Biznet Gio sendiri mengimbau pelanggan yang layanannya masih berjalan untuk segera mencadangkan data secara mandiri. Backup otomatis dari penyedia memang membantu, tetapi backup itu tetap berada di rumah yang sama dengan server kita."),
 ("b4_6", "Biznet Gio sudah menjanjikan kompensasi dan restitusi, dan sebagian layanannya sudah pulih. Tujuan kita di sini bukan menyalahkan korban, karena serangan seperti ini bisa menimpa penyedia mana pun. Tujuan kita adalah memastikan data kita sendiri tetap selamat bila hal yang sama terjadi lagi."),
 ("b5_1", "Para ahli backup punya aturan yang mudah diingat, yaitu tiga, dua, satu, satu, nol."),
 ("b5_2", "Angka tiga berarti kita menyimpan tiga salinan data, yaitu data asli ditambah dua backup."),
 ("b5_3", "Angka dua berarti kita memakai dua jenis media atau dua tempat yang berbeda, misalnya disk server dan layanan penyimpanan yang lain."),
 ("b5_4", "Angka satu yang pertama berarti satu salinan harus berada di luar lokasi, misalnya di penyedia kedua atau di kota lain."),
 ("b5_5", "Angka satu yang kedua adalah tambahan untuk zaman ransomware. Satu salinan harus offline atau tidak bisa diubah, artinya salinan itu tidak bisa dihapus atau ditimpa, bahkan oleh akun admin kita sendiri."),
 ("b5_6", "Lalu, angka nol berarti nol error ketika backup diuji. Backup yang tidak pernah dicoba untuk dipulihkan sebenarnya hanyalah harapan."),
 ("b5_7", "Kalau kita cocokkan dengan kasus tadi, banyak organisasi sudah memenuhi angka tiga dan dua. Yang paling sering terlewat justru angka satu yang kedua dan angka nol."),
 ("b6_1", "Supaya tidak sekadar teori, kami mencoba sendiri cara membuat salinan yang tidak bisa dihapus. Percobaan ini memakai dua program gratis dan open source, yaitu restic untuk membuat backup, dan rest-server sebagai gudang backup."),
 ("b6_2", "Kami menyiapkan folder kecil bernama toko, yang berisi tiga file pesanan. Lalu, rest-server dijalankan dengan opsi append-only. Artinya, gudang ini hanya menerima data tambahan, dan menolak setiap permintaan untuk menghapus atau menimpa."),
 ("b6_3", "Kami membuat backup pertama dengan perintah restic backup. Snapshot pertama tersimpan. Ukurannya hanya enam puluh tiga byte, tetapi sudah cukup untuk percobaan ini."),
 ("b6_4", "Sekarang, kita berpura-pura menjadi penyerang yang sudah menguasai komputer toko, lengkap dengan password backup-nya. Penyerang menjalankan perintah restic forget untuk menghapus snapshot itu."),
 ("b6_5", "Hasilnya, gudang menjawab dengan kode empat nol tiga, Forbidden. Snapshot-nya masih ada, dan jumlah snapshot tetap satu."),
 ("b6_6", "Lalu, kami menjalankan ransomware tiruan yang aman. Skrip ini hanya mengubah isi setiap file menjadi teks acak dan menambahkan akhiran .terkunci, sehingga file pesanan tidak bisa dibaca lagi."),
 ("b6_7", "Dengan satu perintah restic restore, ketiga file pesanan kembali utuh. Terakhir, perintah restic check memeriksa seluruh isi gudang, dan hasilnya tidak ada error. Inilah angka nol dari aturan tadi."),
 ("b6_8", "Ada satu syarat penting. Gudang append-only harus berjalan di mesin lain, dengan akun yang berbeda, dan backup lama dihapus oleh admin langsung dari mesin gudang. Kalau penyerang bisa masuk ke mesin gudangnya, ia tetap bisa menghapus folder datanya. Di layanan penyimpanan cloud, fitur yang serupa biasanya bernama object lock atau penyimpanan immutable."),
 ("b7_1", "Sekarang, apa yang bisa kita lakukan mulai hari ini? Untuk pengguna biasa, ada tiga langkah. Pertama, aktifkan verifikasi dua langkah di email, akun bank, dan media sosial."),
 ("b7_2", "Kedua, ganti password yang kamu pakai di banyak tempat, terutama bila salah satu layanan yang kamu pakai baru saja mengumumkan insiden. Ketiga, waspadai pesan yang mengatasnamakan perusahaan korban, karena setelah insiden, penipu sering memakai nama perusahaan itu untuk meminta kode OTP."),
 ("b7_3", "Untuk developer dan admin server, perbarui PHP dan software lain ke versi yang masih menerima tambalan keamanan. Sebagai pengingat, PHP 8.2 berhenti menerima tambalan keamanan pada tanggal tiga puluh satu Desember 2026."),
 ("b7_4", "Pasang verifikasi dua langkah untuk semua akun admin, pisahkan akun backup dari akun server, buat satu salinan yang tidak bisa dihapus di tempat lain, dan jadwalkan uji pemulihan, misalnya sebulan sekali."),
 ("b7_5", "Semua langkah ini kami rangkum dalam PDF daftar periksa gratis, dan skrip percobaan tadi ada di GitHub. Alamatnya ada di layar dan di deskripsi."),
 ("b7_7", "Jadi, kita kembali ke kalimat di awal video, \"Tenang saja, datanya sudah di-backup.\" Pertanyaan berikutnya yang perlu kita ajukan adalah, apakah backup itu bisa dihapus oleh orang yang berhasil masuk ke server kita? Kalau jawabannya bisa, berarti pekerjaan backup itu belum selesai."),
 ("b7_8", "Sebagai keterbukaan, video ini dibuat dengan bantuan Claude untuk riset, pengujian, dan animasi, dan narasinya memakai suara sintetis. Kalau tempat kerjamu pernah mengalami ransomware, atau kamu punya cara backup sendiri, ceritakan di kolom komentar. Tonton juga video kami tentang celah keamanan PHP."),
]
# pelafalan untuk TTS (teks layar tetap seperti naskah)
UCAP = [(r"\.co\.id\b", "titik co titik id"), (r"\.go\.id\b", "titik go titik id"), (r"\bransomware\.live\b", "ransomware titik live"),
        (r"\.terkunci\b", "titik terkunci"), (r"\brest-server\b", "rest server"), (r"\bappend-only\b", "append only"),
        (r"\bPHP 5\.6\b", "P H P lima koma enam"), (r"\bPHP 8\.2\b", "P H P delapan koma dua"), (r"\bPHP\b", "P H P"),
        (r"\bCEO-nya\b", "C E O-nya"),
        (r"\bOTP\b", "O T P"), (r"\bGIO\b", "Gio"), (r"\bNEO\b", "Neo"), (r"\bPINTU\b", "Pintu"), (r"\bClaude\b", "Klod"),
        (r"\bGitHub\b", "Git Hab"), (r"\bPDF\b", "P D F"), (r"\b2026\b", "dua ribu dua puluh enam"), (r"\b2018\b", "dua ribu delapan belas"),
        (r"\brestic\b", "restik"), (r"\bFalconFeeds\b", "Falcon Feeds")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d25_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
JEDA = {"b0_1": 1.0, "b0_4": 1.6, "b2_8": 1.4, "b3_5": 1.2, "b4_3": 1.0, "b5_6": 1.0, "b6_4": 1.4, "b6_5": 2.0, "b6_7": 1.4, "b7_7": 1.4}
for k, h in JEDA.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
beats[-1].update(hold=20.0, noCam=True)
NBAB = len(SEG)
d = {"episode": "D25", "title": "Ransomware Biznet Gio: Mengapa Backup Ikut Terkunci, dan Cara Membuat Backup yang Tidak Bisa Dihapus",
     "kind": "dokumenter", "label": "Keamanan · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "../D19/kit19.js", "../D19/kit19b.js", "../D22/kit22.js", "kit25.js"]
               + ["bab%d.js" % i for i in range(NBAB)] + ["kartu.js", "sfx.js"],
     "parts": {"D25": {"segs": list(range(NBAB))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(["misteri", "tegang", "misteri", "tegang", "misteri", "hangat", "tegang", "hangat"][:NBAB])}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
