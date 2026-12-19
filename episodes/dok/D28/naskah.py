# Naskah D28 "Gemini Helium melawan model frontier" (uji 19 Des 2026 di laptop Bu Dewi).
# Ditulis mengikuti pola suntingan Bu Dewi (kata sambung lengkap, awalan lengkap, konteks singkat, istilah teknis asli).
# Bu Dewi 19 Des 20.38 WIB: "selama naskah yang kamu buat mengikuti gaya saya ketika menyunting naskah, saya setujui dan lanjut
# saja ke produksi video". Data uji: repo laravel-tiga-bahasa cabang claude/project-thread-y3qax9, uji-gratis/d28 dan uji-gratis/log.
SEG = ["Kait", "Cara AI ditagih", "Aturan main", "Empat keluhan, empat bug", "Hasil perbaikan bug",
       "Game Es Teh Ngebut", "Struk tagihan", "Kapan model murah sudah cukup"]

BEATS = [
 # ---------- Bab 0: kait (kejadian sehari-hari) ----------
 ("b0_1", "Bayangkan kamu membuat aplikasi kasir untuk kantin sekolah. Suatu pagi, Bu Ratna, penjaga kantin, mengirim pesan yang panjang. Stok gorengan berkurang empat, padahal yang dibeli hanya satu. Seorang murid hanya membayar dua ribu rupiah untuk pesanan seharga dua puluh ribu."),
 ("b0_2", "Pesan seperti ini datang kepada programmer hampir setiap hari. Sekarang, banyak programmer menyerahkan pekerjaan semacam ini kepada AI. Pertanyaannya bukan lagi apakah AI bisa membantu, tetapi AI yang mana yang pantas kamu bayar."),
 ("b0_3", "Pada tanggal delapan belas Desember, Google merilis Gemini Helium. Harganya satu setengah dolar untuk setiap satu juta token yang dibacanya. Model frontier dari Anthropic dan OpenAI harganya lebih dari lima kali lipat."),
 ("b0_4", "Maka kami mengadu Helium dengan empat model lain, yaitu Gemini Neon, Claude Opus 5.5, Claude Fable 5.2, dan GPT-6.3 Astra. Kelimanya mengerjakan dua tugas yang sama persis: memperbaiki bug dari keluhan Bu Ratna, dan membuat sebuah game dari nol."),
 ("b0_5", "Kami tidak menilai dari kesan saja. Hasil perbaikan bug diperiksa dengan test tersembunyi yang tidak pernah dilihat oleh model mana pun, dan setiap game dimainkan oleh pemain otomatis sampai kalah."),
 ("b0_6", "Setelah menonton video ini, kamu bisa memilih model AI untuk pekerjaan programming dengan lebih tepat, dan tahu cara mengujinya sendiri sebelum memercayai hasilnya."),
 # ---------- Bab 1: cara AI ditagih ----------
 ("b1_1", "Sebelum melihat hasilnya, kita perlu memahami dulu cara AI ditagih. Model bahasa tidak membaca huruf demi huruf, tetapi potongan teks yang disebut token. Satu kata bisa menjadi satu token, tetapi kata bahasa Indonesia yang panjang sering terpecah menjadi beberapa token."),
 ("b1_2", "Ada dua jenis token yang ditagih. Token masukan adalah semua yang dibaca oleh model, termasuk isi file kode yang sedang ia periksa. Token keluaran adalah semua yang ditulis oleh model, termasuk kode baru dan penjelasannya. Harga token keluaran selalu lebih mahal."),
 ("b1_3", "Inilah daftar harganya untuk setiap satu juta token, menurut OpenRouter. Gemini Helium satu setengah dolar untuk masukan dan tujuh setengah dolar untuk keluaran. Gemini Neon tepat dua kali lipatnya. Claude Opus 5.5 empat dolar dan dua puluh dolar. Claude Fable 5.2 dan GPT-6.3 Astra sama-sama delapan dolar dan empat puluh dolar."),
 ("b1_4", "Jadi, untuk jumlah token yang sama, Helium lebih dari lima kali lebih murah daripada Fable atau Astra. Tetapi jumlah tokennya hampir tidak pernah sama. Model yang lebih pintar kadang menyelesaikan tugas dengan token yang lebih sedikit, sedangkan model murah bisa berputar-putar dan akhirnya justru lebih mahal."),
 ("b1_5", "Ada satu cara bayar lagi, yaitu langganan. Dengan langganan Gemini, Helium dan Neon bisa dipakai lewat Antigravity CLI tanpa tagihan per token. Batasnya adalah kuota mingguan, yang ditampilkan dalam bentuk persen."),
 # ---------- Bab 2: aturan main ----------
 ("b2_1", "Supaya adil, kelima model mendapat aturan yang sama. Setiap model menerima proyek awal yang sama, perintah yang sama, dan batas waktu empat puluh lima menit untuk setiap tugas."),
 ("b2_2", "Opus, Fable, dan Astra bekerja di dalam Claude Code. Opus dan Fable memakai kunci API Anthropic, sedangkan Astra dipanggil lewat OpenRouter. Untuk ketiganya, kami memasang modal tiga dolar per tugas. Kalau modalnya habis, pekerjaan langsung berhenti, apa pun keadaannya."),
 ("b2_3", "Helium dan Neon bekerja di dalam Antigravity CLI dengan langganan Gemini. Biayanya kami catat dalam persen kuota, lalu kami hitung juga setara harga API dari jumlah token di log, supaya bisa dibandingkan dengan yang lain."),
 ("b2_4", "Semuanya dijalankan di satu laptop yang sama, satu per satu, tanpa campur tangan kami di tengah jalan. Model hanya boleh menjalankan perintah tertentu, misalnya menjalankan test, tetapi tidak boleh menginstal paket baru."),
 # ---------- Bab 3: empat keluhan, empat bug ----------
 ("b3_1", "Tugas pertama adalah SiKantin, aplikasi kasir kantin yang dibuat dengan Laravel. Kami sengaja menanam empat bug di dalamnya, lalu menuliskan empat keluhan seperti yang biasa dikirim oleh penjaga kantin, tanpa menunjuk baris kode mana pun."),
 ("b3_2", "Keluhan pertama: Dito memesan tiga es teh dan satu gorengan sekaligus. Stok es teh berkurang tiga, tetapi stok gorengan berkurang empat. Penyebabnya, kode memakai jumlah item yang terus ditambahkan dari baris sebelumnya, sehingga baris gorengan mengurangi stok sebanyak tiga ditambah satu, yaitu empat."),
 ("b3_3", "Keluhan kedua: Sinta adalah pelajar, jadi seharusnya ia mendapat potongan sepuluh persen. Pesanannya dua puluh ribu rupiah, tetapi di struk totalnya hanya dua ribu. Fungsi diskon ternyata mengembalikan besarnya potongan, bukan harga setelah dipotong."),
 ("b3_4", "Keluhan ketiga: laporan bulan November tidak memuat penjualan tanggal tiga puluh November. Batas akhir laporan diatur ke pukul nol nol di hari terakhir, sehingga semua transaksi setelah tengah malam di hari itu terlewat."),
 ("b3_5", "Keluhan keempat: menu mie ayam sudah dihapus, tetapi masih bisa dipesan. Menu di aplikasi ini dihapus dengan cara soft delete, yaitu hanya ditandai sebagai terhapus, dan kode kasir justru sengaja ikut mengambil menu yang sudah ditandai itu."),
 ("b3_6", "Proyek ini sudah punya dua belas test, dan semuanya lulus walaupun keempat bug itu ada. Inilah jebakan yang sering terjadi di dunia nyata: test yang hijau belum tentu berarti aplikasinya benar."),
 ("b3_7", "Maka kami menyiapkan delapan test tersembunyi. Tujuh test mendeteksi keempat bug, dan satu test menjaga agar riwayat pesanan lama yang memuat menu terhapus tetap bisa dibuka. Pada kode asli, tujuh dari delapan test itu gagal."),
 # ---------- Bab 4: hasil perbaikan bug ----------
 ("b4_1", "{B4_WAKTU}"),
 ("b4_2", "{B4_TEST}"),
 ("b4_3", "Yang lebih menarik adalah cara mereka memperbaikinya. Untuk bug stok, perbaikan kelima model sama persis, yaitu stok dikurangi sesuai jumlah di baris itu saja. Untuk bug diskon, empat model memilih agar harga dikalikan dengan satu dikurangi diskon, sedangkan Fable mengurangi harga dengan besar potongannya. Caranya berbeda, tetapi hasilnya sama."),
 ("b4_4", "{B4_LAPORAN}"),
 ("b4_5", "{B4_MENU}"),
 ("b4_6", "{B4_TESTBARU}"),
 ("b4_7", "Ada satu kejadian kecil pada Helium. Pada percobaan pertama, Antigravity langsung menghentikan sesi setelah tiga setengah detik, karena satu perintah ditolak oleh aturan izin di skrip kami. Setelah aturannya kami betulkan, satu perintah masih ditolak, dan kami melanjutkan sesinya satu kali tanpa memberi petunjuk apa pun. Penolakan satu perintah seperti ini juga terjadi sekali pada tugas game Helium dan sekali di setiap tugas Neon, dan semuanya kami lanjutkan dengan cara yang sama."),
 ("b4_8", "{B4_PENUTUP}"),
 # ---------- Bab 5: game ----------
 ("b5_1", "Tugas kedua jauh lebih terbuka. Setiap model diminta membuat game dua dimensi berjudul Es Teh Ngebut. Pemain menjaga gerobak es teh di pinggir jalan, lalu melayani antrean pembeli sebelum kesabaran mereka habis."),
 ("b5_2", "Ada delapan fitur yang diminta: layar judul, antrean pembeli, tiga pilihan minuman yang dibuat dengan tombol satu, dua, dan tiga lalu diserahkan dengan spasi, kesabaran pembeli dan tiga nyawa, skor dan level yang naik setiap lima pembeli, layar game over dengan skor tertinggi yang tersimpan, animasi seperti koin yang melompat dan layar yang bergetar, dan suara yang dibuat dengan Web Audio."),
 ("b5_3", "Semua gambar dan suara harus dibuat dengan kode, tanpa mengunduh apa pun dari internet dan tanpa memasang paket baru. Setelah itu, kami memainkan setiap game dengan pemain otomatis. Pemain ini membaca pesanan pembeli, melayani dengan benar, sengaja salah satu kali, lalu diam sampai warungnya tutup."),
 ("b5_4", "Helium menyelesaikan gamenya dalam delapan menit, dan hanya memakai kurang dari satu persen kuota mingguan. Hasilnya rapi: gerobak hijau dengan papan menu, deretan rumah di latar belakang, dan papan skor di atas. Helium juga menambahkan tombol yang bisa diklik di layar, padahal itu tidak diminta, dan ia mengaku belum mendengarkan suaranya sendiri."),
 ("b5_5", "Opus bekerja selama dua belas setengah menit dan menghabiskan satu koma tujuh dua dolar. Gamenya memakai gerobak bertenda merah putih dan pembeli yang berjalan dari kiri. Ada satu detail yang bijak: setelah game over, tombol Enter ditahan delapan per sepuluh detik, supaya pemain tidak mengulang tanpa sengaja. Tetapi Opus meninggalkan satu file uji sementara yang lupa dihapus."),
 ("b5_6", "Astra bekerja paling lama, yaitu dua puluh lima menit, dan modal tiga dolarnya habis sebelum ia sempat menulis laporan. Anehnya, gamenya justru yang paling memukau: tokoh-tokoh lucu dengan gelembung pesanan, tombol jeda, dan tombol suara. Semuanya digambar dengan kode di sembilan file."),
 ("b5_7", "{B5_FABLE}"),
 ("b5_8", "{B5_NEON}"),
 ("b5_9", "{B5_BOT}"),
 # ---------- Bab 6: struk tagihan ----------
 ("b6_1", "{B6_STRUK}"),
 ("b6_2", "{B6_HELIUM}"),
 ("b6_3", "{B6_MAKNA}"),
 # ---------- Bab 7: kapan model murah sudah cukup ----------
 ("b7_1", "Jadi, apakah model seharga satu setengah dolar sudah cukup untuk programmer? Dari uji ini, ada tiga pelajaran yang bisa kita ambil."),
 ("b7_2", "{B7_P1}"),
 ("b7_3", "{B7_P2}"),
 ("b7_4", "Pelajaran ketiga, jangan langsung percaya pada laporan AI. Hampir semua model menulis bahwa semua fiturnya sudah berjalan. Klaim itu baru kami percaya setelah test tersembunyi dan pemain otomatis membuktikannya sendiri."),
 ("b7_5", "Kalau kamu ingin menerapkannya, mulailah dari model yang murah. Tulis keluhan atau tugas dengan jelas, siapkan test yang benar-benar memeriksa hasilnya, lalu pindah ke model yang lebih mahal hanya ketika model murah gagal lulus test itu."),
 ("b7_6", "Semua kode, perintah, log, dan test tersembunyi dari uji ini kami simpan di repository GitHub laravel-tiga-bahasa, di folder uji-gratis, sehingga kamu bisa memeriksa atau mengulanginya sendiri."),
 ("b7_7", "Sebagai keterbukaan, video ini dibuat dengan bantuan Claude buatan Anthropic, salah satu perusahaan yang modelnya ikut diuji, untuk menyiapkan uji, menilai hasil, dan membuat animasi, dan narasinya memakai suara sintetis. Menurutmu, untuk pekerjaan sehari-harimu, model mana yang akan kamu pilih? Tulis alasanmu di kolom komentar."),
]
