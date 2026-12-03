# Menyusun script.json D14 dari naskah yang disunting Bu Dewi (Claude Doc XsvphFmtjz8J3RjbWEqt8W, rev 91, 3 Des 2026).
# Satu perbaikan salah ketik: b4_2 "Memang bukan bukan" -> "Memang bukan".
import json, re
SEG = ["Pembuka", "Dua rilis dalam dua hari", "Kode yang sama dalam tiga bahasa", "Angka 97 lawan 1.774",
       "Ketika orang lain mengulang ujinya", "Dua bulan bersama agen AI", "Jadi, apa artinya bagimu?", "Penutup"]
B = [
 ("b0_1", "Pada tanggal satu Desember, developer Laravel merilis Laravel yang sama sekali tidak memakai PHP. Sehari kemudian, ia merilis satu lagi."),
 ("b0_2", "Menurut pengujian mereka sendiri, versi barunya delapan belas kali lebih cepat daripada Laravel yang selama ini kita pakai."),
 ("b0_3", "Mengapa orang yang sudah lima belas tahun membesarkan Laravel di PHP justru membangunnya ulang dalam bahasa lain? Lalu, apakah angka delapan belas kali itu tetap sama ketika diuji oleh orang lain?"),
 ("b0_4", "Di video ini, kita akan membaca suratnya, membandingkan kodenya, dan memeriksa angkanya satu per satu. Setelah itu, kamu bisa memutuskan sendiri apa artinya bagi rencana belajarmu."),
 ("b1_1", "Laravel adalah framework PHP yang sangat populer untuk membuat aplikasi web. Banyak siswa SMK dan mahasiswa di Indonesia membuat web pertamanya dengan Laravel."),
 ("b1_2", "Pada tanggal satu Desember dua ribu dua puluh enam, Taylor Otwell, pembuat Laravel, merilis versi beta Laravel Rust. Framework ini dibangun di atas Tokio dan Axum, dua pustaka Rust yang terkenal cepat."),
 ("b1_3", "Sehari kemudian, ia merilis Laravel Go, yang dibangun langsung di atas paket net http bawaan Go. Keduanya gratis dan berlisensi MIT, sehingga siapa pun boleh memakainya."),
 ("b1_4", "Keduanya membawa hal-hal yang sudah akrab bagi pengguna Laravel, misalnya route, middleware, validasi, model database, queue, dan pengiriman email."),
 ("b1_5", "Namun, keduanya masih berstatus beta. Artinya, cara menulis kodenya masih bisa berubah sebelum versi satu titik nol dirilis."),
 ("b1_6", "Rilis ini langsung ramai dibicarakan. Di Hacker News, forum para programmer, diskusi tentang Laravel Go saja sudah mengumpulkan lebih dari dua ratus komentar."),
 ("b1_7", "Bahkan, ada yang bertanya apakah rilis ini benar-benar resmi, karena menurutnya ada akun GitHub dengan nama yang sangat mirip dengan nama Taylor. Rilisnya memang resmi, karena diumumkan di blog laravel.com. Namun, ada pelajaran penting: sebelum memasang paket baru, pastikan alamatnya berasal dari situs resmi pembuatnya."),
 ("b2_1", "Seperti apa wujud kodenya? Mari kita bandingkan satu route sederhana yang menjawab Hello World dalam tiga versi Laravel."),
 ("b2_2", "Di Laravel PHP, kita menulis Route get, lalu sebuah fungsi yang mengembalikan teks. Bentuk ini sudah dikenal oleh jutaan programmer."),
 ("b2_3", "Di Laravel Rust, bentuknya mirip, yaitu route titik get. Bedanya, ada kata async, dan setiap data punya tipe yang jelas, misalnya User."),
 ("b2_4", "Di Laravel Go, kita menulis route titik Get dengan huruf G besar, lalu sebuah fungsi yang menerima request dan mengembalikan response. Gaya Go memang lebih panjang, tetapi lebih lugas."),
 ("b2_5", "Perbedaan terbesarnya justru tidak terlihat di layar. Kode PHP dijalankan oleh interpreter PHP, sedangkan kode Rust dan Go diterjemahkan lebih dulu menjadi bahasa mesin oleh compiler sebelum dijalankan."),
 ("b2_6", "Compiler Rust juga terkenal sangat cerewet. Misalnya, di Laravel Rust, setiap data masukan harus menyatakan siapa yang boleh mengirimnya. Kalau itu lupa dilakukan, kodenya tidak akan bisa dikompilasi sama sekali."),
 ("b2_7", "Coba pikirkan dulu. Mengapa sebuah framework sengaja dibuat secerewet itu? Simpan dulu jawabanmu, karena kita akan kembali ke pertanyaan ini."),
 ("b3_1", "Sekarang, mari kita periksa klaim yang paling ramai, yaitu delapan belas kali lebih cepat daripada Laravel PHP."),
 ("b3_2", "Tim Laravel membuat aplikasi yang sama dalam enam framework, lalu menambahkan Laravel Go sebagai framework ketujuh. Aplikasinya sederhana, yaitu API untuk menampilkan daftar postingan pendek, mirip linimasa media sosial."),
 ("b3_3", "Lalu, setiap aplikasi dikirimi permintaan yang terus bertambah, dari satu sampai dua ribu permintaan per detik, selama dua puluh menit. Ukuran ini disebut R P S, singkatan dari requests per second."),
 ("b3_4", "Hasilnya, Laravel Rust melayani seribu tujuh ratus tujuh puluh empat permintaan per detik tanpa gagal, sedangkan Laravel PHP hanya sembilan puluh tujuh. Kalau seribu tujuh ratus tujuh puluh empat dibagi sembilan puluh tujuh, hasilnya sekitar delapan belas."),
 ("b3_5", "Framework Rust lain bernama Rocket mencapai seribu enam ratus dua puluh tiga, dan framework Go bernama Beego mencapai seribu lima ratus sembilan puluh enam. Laravel Go sendiri mencapai seribu dua ratus sembilan puluh empat. Rails dan Django hanya mampu mencapai dua ratus lima puluh tiga dan seratus delapan puluh tiga."),
 ("b3_6", "Apakah pengujiannya curang? Tidak juga. Versi PHP-nya sudah memakai Octane dengan FrankenPHP, yaitu salah satu cara tercepat untuk menjalankan Laravel. Kodenya pun dibagikan, dan penulisnya mengundang siapa saja untuk mencari kesalahannya."),
 ("b3_7", "Namun, ada beberapa hal yang jarang dibaca. Datanya sangat kecil, hanya dua ratus postingan, dan semua permintaannya hanya membaca data, tidak ada yang menulis."),
 ("b3_8", "Ada juga satu angka lain di halaman yang sama. Untuk membangun aplikasinya di Laravel Cloud, Laravel Rust butuh waktu sekitar tiga menit, sedangkan Laravel PHP hanya dua puluh tujuh detik."),
 ("b3_9", "Jadi, angka delapan belas itu benar, tetapi hanya untuk satu jenis pekerjaan. Lalu, apa yang terjadi ketika orang lain mengujinya di mesin mereka sendiri?"),
 ("b4_1", "Dalam dua hari, setidaknya tiga pihak mengulang pengujian itu dan menerbitkan hasilnya."),
 ("b4_2", "Penguji pertama menyewa server di Hetzner dan menjalankan aplikasi serta skrip yang sama persis. Hasilnya, Laravel Rust melayani sebelas sampai tiga belas kali lebih banyak daripada Octane. Memang bukan delapan belas, tetapi jaraknya tetap lumayan jauh."),
 ("b4_3", "Ia juga menemukan hal yang lebih mengkhawatirkan. Di server murah yang memorinya kecil, aplikasi PHP membuat memori habis, sehingga sistem operasi mematikan database MySQL. Hal itu tidak pernah terjadi saat Laravel Rust yang diuji."),
 ("b4_4", "Penguji kedua adalah seorang dosen yang sudah mengajarkan Laravel sejak dua ribu dua puluh. Pada endpoint paling sederhana, Rust sekitar enam kali lebih cepat daripada Octane. Namun, ketika permintaannya mulai menulis ke database, selisihnya menyusut menjadi sekitar dua kali."),
 ("b4_5", "Artinya, pada aplikasi yang sering membaca dan menulis database, bagian yang paling lambat sering kali adalah database itu sendiri, bukan bahasanya."),
 ("b4_6", "Penguji ketiga adalah pembuat server PHP bernama Rapira, jadi tentu ia punya kepentingan. Ia menambahkan framework PHP lain, yaitu Symfony, yang mengambil data dengan cara yang lebih hemat."),
 ("b4_7", "Hasilnya mengejutkan. Di mesin dengan satu CPU, Symfony yang berjalan di PHP mampu menyamai, bahkan sedikit melampaui, Laravel Rust. Sementara itu, Laravel PHP tertahan di sekitar seratus sembilan puluh permintaan per detik."),
 ("b4_8", "Menurutnya, sebagian besar waktu Laravel PHP habis untuk mengubah setiap baris database menjadi objek model. Jadi, yang lambat bukan hanya PHP-nya, tetapi juga cara framework itu bekerja."),
 ("b4_9", "Ada satu hal yang terlihat di semua pengujian. Laravel Rust memakai memori jauh lebih sedikit, bahkan hanya sekitar sepersepuluh dari PHP FPM pada salah satu pengujian. Ketika harga memori server sedang naik, penghematan ini sangat terasa dan berpotensi membantu."),
 ("b4_10", "Inilah pelajaran penting dalam rekayasa perangkat lunak. Sebelum menulis ulang aplikasi ke bahasa lain, ukur dulu bagian mana yang sebenarnya menjadi masalah."),
 ("b5_1", "Kalau PHP masih bisa dibuat cepat, mengapa Taylor tetap membangun Laravel dalam bahasa lain? Jawabannya ada di surat yang ia tulis untuk komunitas Laravel."),
 ("b5_2", "Di surat itu, ia mengajukan pertanyaan yang jujur. Kalau manusia makin jarang membaca dan menulis kode dengan tangan, bagaimana tim akan memilih bahasa untuk aplikasi baru? Berapa banyak proyek baru pada tahun dua ribu dua puluh tujuh yang masih akan memilih PHP?"),
 ("b5_3", "Ia juga bercerita bahwa Laravel Rust dibangun hanya dalam dua bulan, dengan bantuan banyak agen AI yang bekerja di cloud. Namun, ia menegaskan bahwa setiap bagian API dan dokumentasinya ia periksa dan rapikan sendiri."),
 ("b5_4", "Sekarang, kita bisa menjawab pertanyaan tadi. Mengapa framework-nya sengaja dibuat cerewet? Karena di masa depan yang ia bayangkan, sebagian besar kode akan ditulis oleh AI."),
 ("b5_5", "Agen AI bisa salah, dan compiler yang ketat akan menangkap kesalahan itu sebelum aplikasinya berjalan. Karena itu, setiap aplikasi baru juga dilengkapi agent skills, yaitu petunjuk khusus agar agen coding menulis kode Laravel dengan benar."),
 ("b5_6", "Itulah alasan ia memilih Rust dan Go. Menurutnya, keduanya sangat cepat, tipe datanya ketat, dan dikompilasi, sehingga cocok untuk zaman AI."),
 ("b5_7", "Tentu tidak semua orang setuju. Sebagian programmer Go lebih suka pustaka kecil daripada framework besar. Ada juga yang bertanya, kalau AI bisa menulis semua kode, untuk apa kita masih memakai framework?"),
 ("b6_1", "Jadi, apakah PHP akan ditinggalkan? Di surat yang sama, Taylor menulis dengan jelas bahwa Laravel PHP tidak akan ke mana-mana. Rilis mingguannya tetap berjalan, dan kedua framework dikembangkan bersamaan."),
 ("b6_2", "Jutaan aplikasi berjalan di Laravel PHP hari ini, dan lowongan kerja Laravel di Indonesia masih banyak. Jadi, kalau kamu sedang belajar Laravel PHP, kamu tidak sedang membuang waktu."),
 ("b6_3", "Konsep yang kamu pelajari di Laravel, seperti route, model, validasi, dan queue, kini ikut pindah ke Rust dan Go. Artinya, ilmu itu tidak terikat pada satu bahasa."),
 ("b6_4", "Lalu, kalau ingin belajar bahasa kedua, sebaiknya pilih Rust atau Go? Go lebih mudah dipelajari, kompilasinya cepat, dan lowongannya di Indonesia lebih banyak daripada Rust."),
 ("b6_5", "Rust lebih sulit dipahami di awal, tetapi selama bertahun-tahun menjadi bahasa yang paling dikagumi dalam survei Stack Overflow. Rust cocok bagi kamu yang ingin memahami cara kerja memori dengan lebih mendalam."),
 ("b6_6", "Yang terpenting, belajarlah membaca dan memeriksa kode, termasuk kode buatan AI. Di masa depan yang dibayangkan Taylor, kemampuan memeriksa kode justru makin berharga."),
 ("b6_7", "Kalau kamu sendiri, mau mencoba Laravel Rust atau Laravel Go lebih dulu? Tulis alasanmu di kolom komentar."),
 ("b7_1", "Kalau kamu ingin tahu bagaimana celah keamanan PHP kini ikut diburu oleh AI, tonton juga video kami sebelumnya. Sampai jumpa di video berikutnya."),
 ("b7_99", "Naskah video ini disusun dengan bantuan AI, termasuk Claude buatan Anthropic, lalu diperiksa faktanya dan disunting oleh manusia. Semua sumber ada di deskripsi."),
]
# pelafalan untuk TTS (teks layar tetap seperti naskah)
UCAP = [(r"\bPHP FPM\b", "PHP F P M"), (r"\bSMK\b", "S M K"), (r"\bAPI\b", "A P I"), (r"\bCPU\b", "C P U"), (r"\bMySQL\b", "My S Q L"),
        (r"\bMIT\b", "M I T"), (r"laravel\.com", "laravel dot com"), (r"\bFrankenPHP\b", "Franken PHP"), (r"\bSymfony\b", "Simfoni")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d14_b%d" % seg, "hold": 0.5}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
for k, h in {"b0_4": 1.6, "b2_7": 4.0, "b3_4": 1.4, "b3_5": 1.2, "b4_7": 1.4, "b4_10": 1.6, "b5_2": 1.2}.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
beats[-1].update(hold=20.0, noCam=True)
d = {"episode": "D14", "title": "Laravel Kini Hadir dalam Rust dan Go, Lalu Bagaimana Nasib Programmer PHP di Indonesia?",
     "kind": "dokumenter", "label": "Dokumenter · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "aset.js", "kit14.js"] + ["bab%d.js" % i for i in range(8)] + ["kartu.js", "sfx.js"],
     "parts": {"D14": {"segs": list(range(8))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {"0": "misteri", "1": "hangat", "2": "hangat", "3": "tegang", "4": "misteri", "5": "misteri", "6": "hangat", "7": "hangat"}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
