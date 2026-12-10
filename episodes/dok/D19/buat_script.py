# Menyusun script.json D19 "Claude Code gratis dengan model lokal" dari naskah yang ditulis otomatis (arahan Bu Dewi 9 Des 2026 23.18 WIB:
# naskah meniru suntingan Bu Dewi, produksi tanpa menunggu persetujuan). Semua angka dari repo laravel-tiga-bahasa cabang uji-claude-code-gratis
# (uji-gratis/RINGKASAN.md dan log/). Teks narasi apa adanya; pelafalan TTS lewat UCAP.
import json, re
SEG = ["Kait", "Peserta dan aturan main", "Menyambungkan Claude Code ke model lain", "Model lokal di laptop biasa",
       "Tugas pertama: fitur kategori di Laravel", "Berapa biaya sebenarnya?", "Tugas kedua: video animasi dengan Remotion",
       "Tugas ketiga: kartun lucu", "Tugas keempat: animasi yang menjelaskan", "Panduan memilih model sesuai kebutuhan", "Jadi, apakah Claude Code bisa gratis?"]
B = [
 ("b0_1", "Banyak video menyebut bahwa Claude Code bisa dipakai secara gratis, asalkan kamu menjalankan model AI sendiri di laptop. Kami penasaran, apakah itu benar?"),
 ("b0_2", "Jadi, kami mencobanya di laptop biasa ini, dengan RAM enam belas gigabyte dan kartu grafis empat gigabyte. Lalu, kami memberi tujuh model AI empat tugas yang sama persis."),
 ("b0_3", "Tugas pertama adalah menambah fitur di aplikasi Laravel, lengkap dengan test-nya. Tiga tugas berikutnya adalah membuat video animasi dengan Remotion, mulai dari intro singkat, kartun lucu, sampai animasi yang menjelaskan sebuah konsep."),
 ("b0_4", "Salah satu peserta dengan yakin melaporkan bahwa tugasnya berhasil, padahal hasilnya kosong. Siapa dia, dan model mana yang benar-benar layak kamu pakai?"),
 ("b0_5", "Setelah menonton, kamu akan tahu cara menyambungkan Claude Code ke model lokal dan ke model cloud yang murah, berapa biaya yang sebenarnya, dan model mana yang cocok untuk laptopmu."),
 ("b1_1", "Kita mulai dari Claude Code. Claude Code adalah agen coding buatan Anthropic yang berjalan di terminal. Ia bisa membaca berkas, menulis kode, dan menjalankan perintah sendiri sampai tugasnya selesai."),
 ("b1_2", "Secara default, Claude Code memakai model Claude yang berbayar. Namun, alamat server modelnya bisa diganti, sehingga Claude Code bisa disambungkan ke model lain, termasuk model yang berjalan di laptop sendiri."),
 ("b1_3", "Ada tujuh peserta yang kami bagi menjadi tiga kelompok berdasarkan biayanya. Kelompok pertama adalah model lokal, yang berjalan di laptop tanpa biaya selain listrik. Isinya adalah Qwen tiga koma lima dengan empat miliar parameter, Qwen tiga koma lima dengan sembilan miliar parameter, dan Nemotron dengan tiga puluh miliar parameter."),
 ("b1_4", "Kelompok kedua adalah model cloud lewat OpenRouter, yaitu layanan yang menyediakan ratusan model AI dari satu akun. Pesertanya adalah Nemotron versi gratis, dan GLM lima koma tiga Flash yang harganya sangat murah."),
 ("b1_5", "Kelompok ketiga adalah model Claude asli, yaitu Opus dan Haiku, yang kami pakai dari langganan Claude."),
 ("b1_6", "Apakah adil membandingkan Claude dengan model kecil? Tentu tidak, kalau tujuannya mencari juara. Karena itu, Claude kami pakai sebagai patokan, bukan sebagai lawan. Yang benar-benar kita bandingkan adalah peserta di kelas biaya yang sama."),
 ("b1_7", "Perlu diingat juga bahwa Claude Code dirancang untuk model Claude. Bagi model lain, Claude Code ibarat bermain di kandang lawan. Perbandingan yang paling adil justru ada di Nemotron, karena model yang sama kami jalankan dua kali, yaitu sekali di laptop dan sekali di cloud."),
 ("b1_8", "Setiap peserta mendapat prompt yang sama persis, salinan proyek yang sama, dan batas waktu empat puluh lima menit. Setelah selesai, kami tidak hanya melihat apakah test-nya lulus. Kami juga membaca kodenya dan bertanya, apakah kode ini layak di-merge ke proyek yang sungguhan?"),
 ("b2_1", "Sebelum melihat hasilnya, mari kita lihat dulu cara menyambungkannya, supaya kamu bisa mencobanya sendiri. Semua perintah dan skrip yang kami pakai sudah ada di GitHub."),
 ("b2_2", "Untuk model lokal, kita memakai Ollama, yaitu aplikasi untuk menjalankan model AI di komputer sendiri. Setelah Ollama terpasang, unduh modelnya dengan perintah ollama pull, lalu diikuti nama modelnya."),
 ("b2_3", "Ollama kini menyediakan API yang kompatibel dengan Anthropic. Artinya, Claude Code bisa berbicara dengan Ollama, seolah-olah sedang berbicara dengan server Claude."),
 ("b2_4", "Di PowerShell, kita mengisi tiga variabel lingkungan. ANTHROPIC BASE URL diisi dengan alamat Ollama, yaitu localhost port satu satu empat tiga empat. ANTHROPIC AUTH TOKEN diisi dengan kata ollama, dan ANTHROPIC API KEY dikosongkan. Lalu, jalankan claude dengan tanda minus minus model dan nama model lokalnya."),
 ("b2_5", "Ada satu jebakan penting di sini. Prompt sistem Claude Code sangat panjang, sehingga Ollama harus diberi context window yang besar. Kami memakai enam puluh empat ribu token lewat variabel OLLAMA CONTEXT LENGTH. Kalau terlalu kecil, model akan kehilangan sebagian instruksinya sendiri."),
 ("b2_6", "Untuk OpenRouter, caranya hampir sama. ANTHROPIC BASE URL diisi dengan openrouter titik ai garis miring api, tanpa v satu di belakangnya. ANTHROPIC AUTH TOKEN diisi dengan API key OpenRouter milikmu."),
 ("b2_7", "Simpan API key di variabel lingkungan, dan jangan pernah menempelkannya ke dalam kode, chat, atau repository. Kami juga memasang skrip yang memeriksa pemakaian kredit setiap dua puluh detik, dan menghentikan uji kalau biayanya melewati dua dolar."),
 ("b2_8", "Satu lagi tentang OpenRouter. Model gratisnya dibatasi lima puluh request per hari, kecuali akunmu pernah membeli kredit minimal sepuluh dolar, sehingga batasnya naik menjadi seribu request per hari. Ini penting, karena satu tugas di Claude Code bisa memakan lebih dari seratus request."),
 ("b3_1", "Sekarang kita mulai dari kelompok lokal. Ini spesifikasi laptopnya, yaitu prosesor Ryzen tujuh, RAM enam belas gigabyte, dan kartu grafis RTX tiga ribu lima puluh dengan VRAM empat gigabyte. Laptop seperti ini cukup umum dipakai oleh mahasiswa dan programmer pemula."),
 ("b3_2", "VRAM adalah memori di kartu grafis. Model AI berjalan paling cepat kalau seluruh bobotnya muat di VRAM. Kalau tidak muat, sebagian model akan dikerjakan oleh CPU, yang jauh lebih lambat."),
 ("b3_3", "Qwen dengan empat miliar parameter berukuran tiga koma tiga gigabyte saat diunduh. Namun, setelah dimuat dengan context window enam puluh empat ribu token, ukurannya menjadi enam koma dua gigabyte. Akibatnya, tujuh puluh satu persen model berjalan di CPU, dan hanya dua puluh sembilan persen yang berjalan di GPU."),
 ("b3_4", "Kecepatannya sekitar delapan sampai sembilan token per detik. Untuk chat biasa, kecepatan ini masih terasa wajar. Namun, agen coding harus membaca prompt sistem yang panjang, isi berkas, dan hasil perintah berulang kali, sehingga rata-rata satu langkah kecil memakan waktu sekitar satu menit."),
 ("b3_5", "Qwen dengan sembilan miliar parameter lebih pintar, tetapi juga lebih berat. Ukurannya delapan koma tujuh gigabyte, dan delapan puluh satu persen model berjalan di CPU. Kecepatannya turun menjadi sekitar lima token per detik."),
 ("b3_6", "Selama uji berjalan, RAM laptop terpakai hampir penuh, yaitu enam belas ribu tujuh puluh satu megabyte dari enam belas ribu dua ratus megabyte. Laptop menjadi sangat lambat kalau dipakai bersamaan untuk pekerjaan lain."),
 ("b3_7", "Lalu, bagaimana dengan Nemotron yang memiliki tiga puluh miliar parameter? Ukurannya dua puluh lima gigabyte, lebih besar dari RAM ditambah VRAM laptop ini. Kami mencobanya dengan context window enam puluh empat ribu, tiga puluh dua ribu, sampai empat ribu token."),
 ("b3_8", "Hasilnya selalu sama. Server Ollama melaporkan kehabisan memori saat memuat model, bahkan sebelum model itu sempat berpikir. Model ini tidak pernah memanggil satu tool pun."),
 ("b3_9", "Ingat hasil ini. Model yang sama persis, yaitu Nemotron, juga kami jalankan di cloud lewat OpenRouter. Hasilnya akan kita lihat sebentar lagi."),
 ("b4_1", "Tugas pertama memakai API catatan dari video kami sebelumnya tentang Laravel PHP, Rust, dan Go. Para peserta diminta menambahkan fitur kategori di versi PHP."),
 ("b4_2", "Rinciannya adalah tabel categories, relasi antara kategori dan catatan, endpoint untuk melihat dan menambah kategori, filter catatan berdasarkan kategori, dan test Pest untuk semua perilaku itu. Ada satu larangan, yaitu jangan mengubah test yang sudah ada."),
 ("b4_3", "Coba tebak dulu. Dari tujuh peserta, berapa yang berhasil membuat semua test-nya lulus?"),
 ("b4_4", "Jawabannya adalah empat, dan semuanya model cloud. Haiku selesai paling cepat, yaitu dalam dua menit dengan dua puluh test yang lulus. GLM selesai dalam dua koma empat menit dengan tiga belas test. Opus membutuhkan enam menit, tetapi menulis test yang paling lengkap, yaitu dua puluh empat test."),
 ("b4_5", "Nemotron gratis juga lulus dengan lima belas test, walaupun membutuhkan dua puluh satu menit. Model yang sama, yang di laptop bahkan tidak bisa dimuat, ternyata di cloud berhasil menyelesaikan tugasnya tanpa biaya sama sekali."),
 ("b4_6", "Bagaimana dengan model lokal? Qwen dengan sembilan miliar parameter kehabisan waktu setelah empat puluh lima menit. Kode yang sudah ditulisnya sebenarnya masuk akal, tetapi ia belum sempat menulis satu test pun."),
 ("b4_7", "Qwen dengan empat miliar parameter hasilnya lebih parah. Ia menulis baris ini, use function Pest titik dua titik dua migrate. Baris ini bukan kode PHP yang sah. Akibatnya, seluruh test gagal dimuat, termasuk dua test lama yang tadinya lulus. Ia juga mengubah berkas TestCase, padahal sudah dilarang."),
 ("b4_8", "Sekarang kita masuk ke bagian yang paling penting. Test yang lulus belum tentu berarti kodenya layak di-merge. Mari kita buka kode Nemotron gratis, yang test-nya lulus semua."),
 ("b4_9", "Pertama, ia mengubah migration catatan yang lama, padahal migration itu mungkin sudah dijalankan di server. Kedua, urutan foreign key-nya salah, sehingga migrate fresh di MySQL akan gagal. Test kita tidak menangkapnya, karena test berjalan dengan SQLite."),
 ("b4_10", "Ketiga, ia memakai cascade on delete. Artinya, kalau satu kategori dihapus, semua catatan di dalamnya ikut terhapus. Bayangkan kalau ini aplikasi sungguhan, lalu pengguna kehilangan ratusan catatan hanya karena menghapus satu kategori."),
 ("b4_11", "Keempat, ia meninggalkan folder sampah, misalnya folder Models di dalam folder Models. Di akhir sesi, ia bahkan menulis bahwa autonomous loop-nya sudah dihentikan, padahal tidak ada loop yang kami jalankan."),
 ("b4_12", "Bandingkan dengan Opus. Opus membuat dua migration baru tanpa menyentuh migration lama, dan memakai null on delete, sehingga catatan tetap aman saat kategorinya dihapus. Opus juga menjelaskan keputusannya, misalnya mengapa filter dengan kategori yang bukan angka dijawab dengan error 422."),
 ("b4_13", "Haiku juga rapi. Ia sempat membuat empat test gagal, lalu memperbaikinya sendiri. GLM juga rapi, bahkan memakai server MCP Laravel Boost yang sudah ada di proyek untuk membaca dokumentasi Laravel."),
 ("b5_1", "Sekarang soal biaya. Di akhir setiap sesi, Claude Code menampilkan perkiraan biaya. Untuk GLM, angkanya nol koma delapan enam dolar. Untuk Nemotron gratis, angkanya dua koma dua empat dolar."),
 ("b5_2", "Namun, tagihan OpenRouter yang sebenarnya berbeda jauh. GLM hanya menghabiskan nol koma nol tiga tujuh dolar, atau sekitar enam ratus rupiah. Nemotron gratis benar-benar nol dolar."),
 ("b5_3", "Mengapa berbeda? Karena Claude Code menghitung biaya dengan harga model Claude, bukan dengan harga model yang sebenarnya kamu pakai. Jadi, jangan panik saat melihat angka itu, dan periksa tagihan aslinya di dasbor OpenRouter."),
 ("b5_4", "Untuk Opus dan Haiku, kami memakai kuota langganan Claude, sehingga tidak ada tagihan tambahan. Kalau dihitung dengan harga API, tugas Laravel ini bernilai sekitar dua dolar untuk Opus, dan hanya tiga sen dolar untuk Haiku."),
 ("b5_5", "Perhatikan angka ini. Pada harga yang hampir sama, yaitu sekitar tiga sen dolar, Haiku dan GLM sama-sama menyelesaikan tugas dengan rapi. Jadi, jarak terbesar bukan antara Claude dan model lain, tetapi antara model cloud dan model lokal di laptop dengan VRAM empat gigabyte."),
 ("b6_1", "Tugas kedua sedang ramai dibicarakan, yaitu membuat video dengan kode memakai Remotion. Remotion adalah library untuk membuat video dengan React, sehingga setiap frame digambar oleh kode program."),
 ("b6_2", "Para peserta diminta membuat intro sepuluh detik dengan lima bagian, yaitu latar gradasi biru ke ungu, judul yang muncul huruf demi huruf, tiga kartu yang masuk dengan efek pegas, grafik batang, dan efek memudar di akhir. Hasilnya harus dirender menjadi berkas MP4."),
 ("b6_3", "Satu catatan tentang lisensi. Remotion gratis untuk perorangan dan tim kecil sampai tiga orang. Untuk perusahaan yang lebih besar, ada lisensi berbayar, jadi periksa dulu situs resminya sebelum memakainya untuk pekerjaan."),
 ("b6_4", "Ini hasil Opus. Waktunya lima koma tiga menit, dan kelima bagian sesuai dengan permintaan. Opus bahkan menambahkan kursor ketik pada judul, ikon kecil yang digambar dengan kode di setiap kartu, dan angka yang menghitung naik pada grafik."),
 ("b6_5", "Ini hasil Haiku dalam dua menit. Kelima bagian juga ada, hanya dengan dua cacat kecil. Garis sumbu grafik muncul sebelum waktunya, dan judulnya bergeser saat sedang diketik."),
 ("b6_6", "GLM paling cepat, hanya satu menit, dengan biaya kurang dari satu sen dolar. Videonya terlihat rapi. Namun, coba perhatikan grafiknya. Apa yang salah?"),
 ("b6_7", "Ketiga batangnya sama tinggi, padahal labelnya dua puluh satu, dua koma empat, dan enam menit. Grafik yang seharusnya menunjukkan perbedaan, malah membuat semuanya terlihat sama."),
 ("b6_8", "Sekarang giliran Nemotron gratis. Setelah bekerja selama tiga puluh sembilan menit, ia melaporkan dengan sangat yakin bahwa render-nya berhasil, dan kelima animasinya sudah digambar dengan kode."),
 ("b6_9", "Ini videonya."),
 ("b6_10", "Hitam polos dari awal sampai akhir. Ukuran berkasnya hanya dua puluh tujuh kilobyte. Ternyata, komponen Intro-nya hanya berisi return null, sehingga tidak ada satu gambar pun yang dibuat. Secara teknis, render-nya memang berhasil. Namun, hasilnya kosong."),
 ("b6_11", "Ketiga model lokal tidak menghasilkan video sama sekali. Qwen dengan empat miliar parameter menulis JSX di berkas TypeScript biasa, sehingga proyeknya tidak bisa diproses. Qwen dengan sembilan miliar parameter hanya sempat memanggil tool tiga kali dalam empat puluh lima menit. Nemotron di laptop kembali kehabisan memori."),
 ("b6_12", "Lalu, apa yang membedakan Opus? Dari tujuh peserta, hanya Opus yang memeriksa hasilnya sendiri. Setelah render, ia memeriksa berkas videonya dengan ffprobe, mengambil delapan frame, lalu melihatnya satu per satu sebelum melapor selesai."),
 ("b6_13", "Inilah pelajaran terpenting dari uji ini. Jangan percaya laporan selesai dari agen AI sebelum kamu melihat hasilnya sendiri. Jalankan test-nya, buka aplikasinya, dan tonton videonya."),
 ("b7_1", "Dua tugas berikutnya menjawab pertanyaan yang sedang ramai, yaitu bisakah AI membuat kartun lucu hanya dengan kode? Tugas ketiga adalah membuat kartun berdurasi lima belas detik dengan cerita yang sudah kami tentukan."),
 ("b7_2", "Ceritanya sederhana. Seorang tokoh mengantuk di depan laptop, lalu kode muncul sendiri di layar. Kemudian, laptopnya kepanasan sampai berasap, dan akhirnya muncul tulisan kehabisan memori. Tokohnya bebas dipilih oleh setiap model, asalkan wajahnya ekspresif dan tubuhnya bergerak."),
 ("b7_3", "Ini hasil Opus. Ia memilih seekor kucing oranye bernama Oyen, lengkap dengan kartu pelajar SMK yang tergantung di lehernya."),
 ("b7_4", "Leluconnya banyak. Ada komentar deadline besok pagi, laptop yang panasnya bisa dipakai untuk memanggang sate, dan di akhir, Oyen mencari cara download RAM gratis, yang macet di satu persen dengan sisa waktu tiga ribu tahun."),
 ("b7_5", "Hasilnya sangat bagus, tetapi ongkosnya juga besar. Opus bekerja selama tiga puluh tujuh menit, dengan delapan puluh satu pemanggilan tool. Kalau dihitung dengan harga API, nilainya enam koma tujuh enam dolar, hampir lima kali lipat tugas intro tadi."),
 ("b7_6", "Sekarang giliran GLM. Lucunya, GLM juga memilih kucing oranye, yang ia beri nama Si Oren."),
 ("b7_7", "Si Oren mengetik terlalu keras sampai tombol P terlempar dari keyboard. Di akhir, layar biru menampilkan pesan bahwa laptopnya memilih untuk tidur, lalu Si Oren ikut terguling dari meja. Hasilnya hampir setara dengan Opus, padahal biaya nyatanya hanya sekitar sepuluh sen dolar, atau seribu tujuh ratus rupiah."),
 ("b7_8", "Haiku memilih tokoh berupa bola hijau yang polos tetapi manis, dan selesai dalam waktu kurang dari tujuh menit. Hanya saja, tokohnya sudah bersorak sebelum kode muncul di layar, sehingga waktu leluconnya meleset."),
 ("b7_9", "Bagaimana dengan Nemotron gratis? Tokohnya hanya berupa bentuk lonjong ungu tanpa wajah, hampir tidak ada yang bergerak, dan tulisan kehabisan memori tidak pernah muncul. Videonya bahkan disimpan dengan nama dan di tempat yang salah."),
 ("b7_10", "Lalu, bagaimana dengan tiga model lokal? Hasilnya nol. Qwen empat miliar parameter hanya membaca berkas selama empat puluh lima menit tanpa menulis apa pun. Qwen sembilan miliar parameter berkali-kali gagal memanggil tool. Nemotron tiga puluh miliar parameter bahkan tidak pernah termuat ke memori."),
 ("b8_1", "Tugas keempat lebih serius. Setiap model diminta membuat animasi lima belas detik yang menjelaskan mengapa model AI yang besar tidak muat di laptop, dengan memakai angka dari uji kita sendiri."),
 ("b8_2", "Isinya adalah model empat miliar parameter yang mengisi VRAM lalu tumpah ke RAM, model tiga puluh miliar parameter yang membuat keduanya meluap, lalu cloud yang menampungnya dengan mudah. Di sini kami juga menguji satu hal penting, yaitu apakah ukuran gambarnya sebanding dengan angkanya."),
 ("b8_3", "Opus kembali mendapat nilai sempurna. Ia membuat satu skala yang sama, sehingga luas balok dua puluh lima gigabyte tepat tujuh koma enam kali luas balok tiga koma tiga gigabyte. Ia juga memeriksa sekitar tujuh belas frame sendiri sebelum melapor selesai."),
 ("b8_4", "Hasil Haiku cukup bagus, dan tinggi baloknya juga sebanding. Namun, model kecilnya tidak benar-benar masuk ke dalam wadah, dan angka kecepatannya tidak terlihat."),
 ("b8_5", "GLM selesai paling cepat, hanya dua menit, dengan biaya kurang dari tiga sen dolar. Namun, coba perhatikan adegan terakhirnya. Model tiga puluh miliar parameter yang seharusnya paling besar justru menyusut menjadi kotak kecil. Kesalahan yang sama dengan grafik batang tadi ternyata muncul lagi."),
 ("b8_6", "Nemotron gratis menghasilkan gambar yang hampir diam selama lima belas detik. Namun, ia kembali melaporkan bahwa keempat adegan animasinya berhasil dibuat."),
 ("b8_7", "Ketiga model lokal kembali mendapat nilai nol. Kedua model Qwen hanya membaca berkas, lalu berhenti di tengah jalan karena respons dari Ollama terputus. Nemotron tiga puluh miliar parameter, sekali lagi, tidak pernah termuat. Ironisnya, animasi di tugas ini justru menjelaskan mengapa mereka gagal."),
 ("b8_8", "Di keempat tugas, pola Nemotron gratis selalu sama, yaitu laporannya terdengar yakin, padahal hasilnya bermasalah. Karena itu, makin besar pekerjaan yang kamu serahkan ke agen AI, makin penting kamu memeriksa hasilnya sendiri."),
 ("b8_9", "Jadi, untuk membuat animasi, harga dan kualitasnya sangat berbeda. Opus paling teliti, tetapi juga paling mahal. GLM memberi hasil terbaik untuk setiap dolar, asalkan kamu memeriksa sendiri ukuran dan isi gambarnya."),
 ("b9_1", "Lalu, model mana yang sebaiknya kamu pakai? Jawabannya tergantung pada dua hal, yaitu perangkat yang kamu punya dan pekerjaan yang ingin kamu kerjakan."),
 ("b9_2", "Kalau laptopmu seperti laptop di video ini, dengan VRAM empat gigabyte, model lokal masih berguna untuk chat, menjelaskan kode, atau menulis fungsi kecil. Namun, untuk agen coding yang mengerjakan tugas dengan banyak langkah, hasil uji kami menunjukkan bahwa model lokal belum mampu."),
 ("b9_3", "Beberapa panduan publik yang kami baca menyarankan VRAM sekitar enam belas gigabyte untuk model coding dengan dua puluhan miliar parameter, dan sekitar dua puluh empat gigabyte untuk model tiga puluh miliar parameter jenis mixture of experts. Kartu grafis seperti ini harganya jauh lebih mahal daripada laptop biasa."),
 ("b9_4", "Di benchmark publik, model terbuka yang terbaik memang terus mengejar model tertutup. Namun, model-model itu berukuran ratusan gigabyte, sehingga hanya bisa dijalankan di server, bukan di laptop."),
 ("b9_5", "Jadi, kalau kamu pelajar dengan anggaran nol rupiah, pakailah model gratis di cloud lewat OpenRouter. Namun, ingat batas lima puluh request per hari, dan selalu periksa hasilnya, seperti kasus video hitam tadi."),
 ("b9_6", "Kalau kamu punya anggaran kecil, model murah seperti GLM Flash memberi hasil yang sangat baik. Seluruh uji kami di OpenRouter, yaitu empat tugas dan delapan sesi, hanya menghabiskan sekitar dua puluh dua sen dolar, atau kurang dari empat ribu rupiah."),
 ("b9_7", "Kalau kamu mengerjakan proyek sungguhan, yang menyangkut data pengguna atau tenggat waktu, model yang paling bisa diandalkan tetap model papan atas seperti Claude. Haiku cukup untuk tugas rutin, sedangkan Opus cocok untuk tugas yang rumit dan perlu diperiksa dengan teliti."),
 ("b9_8", "Kalau kamu ingin data dan kode tidak keluar dari komputer, misalnya karena aturan kantor atau sekolah, model lokal adalah pilihannya. Namun, siapkan kartu grafis dengan VRAM yang besar, lalu pilih tugas yang lebih kecil dan jelas."),
 ("b9_9", "Apa pun pilihanmu, ujilah dulu dengan tugas kecil dari proyekmu sendiri. Hasil benchmark orang lain belum tentu sama dengan hasil di komputermu."),
 ("b10_1", "Jadi, apakah Claude Code bisa dipakai secara gratis? Bisa, tetapi tidak dengan cara yang banyak dijanjikan."),
 ("b10_2", "Di laptop dengan VRAM empat gigabyte, model lokal yang muat tidak menyelesaikan satu tugas pun, dan model lokal yang lebih pintar tidak muat sama sekali. Gratis yang benar-benar menghasilkan sesuatu datang dari model gratis di cloud, dengan syarat kamu memeriksa hasilnya dengan teliti."),
 ("b10_3", "Model lokal mulai layak dipakai kalau kamu punya kartu grafis dengan VRAM yang besar, butuh privasi, atau sering bekerja tanpa internet. Untuk sebagian besar pelajar, mulailah dari model gratis di cloud, lalu naik ke model murah kalau sudah membutuhkannya."),
 ("b10_4", "Sebagai keterbukaan, video ini dibuat dengan bantuan Claude, mulai dari menjalankan uji, menulis naskah, sampai menyusun animasinya. Karena itu, semua log mentah, skrip, kode hasil peserta, dan videonya kami simpan di GitHub, supaya kamu bisa memeriksanya sendiri. Alamatnya ada di layar dan di deskripsi."),
 ("b10_5", "Kalau kamu sudah mencoba model lokal di laptopmu sendiri, tulis spesifikasi laptop dan hasilnya di kolom komentar. Siapa tahu, laptopmu justru bisa membuktikan bahwa kami salah."),
]
# pelafalan untuk TTS (teks layar tetap seperti naskah)
UCAP = [(r"\bClaude\b", "Klod"), (r"\bQwen\b", "Kwen"), (r"\bGLM\b", "G L M"), (r"\bOpenRouter\b", "Open Router"), (r"\bOllama\b|\bollama\b", "Olama"),
        (r"\bRemotion\b", "Rimoshen"), (r"\bVRAM\b", "V RAM"), (r"\bGPU\b", "G P U"), (r"\bCPU\b", "C P U"), (r"\bMP4\b", "M P empat"),
        (r"\bJSX\b", "J S X"), (r"\bAPI\b", "A P I"), (r"\bMCP\b", "M C P"), (r"\bffprobe\b", "F F probe"), (r"\bMySQL\b", "My S Q L"),
        (r"\bSQLite\b", "S Q Lite"), (r"\bANTHROPIC BASE URL\b", "Anthropic base U R L"), (r"\bANTHROPIC AUTH TOKEN\b", "Anthropic auth token"),
        (r"\bANTHROPIC API KEY\b", "Anthropic A P I key"), (r"\bOLLAMA CONTEXT LENGTH\b", "Olama context length"), (r"\bTestCase\b", "Test Case"),
        (r"\bRyzen\b", "Raizen"), (r"\bRTX\b", "R T X"), (r"\bAI\b", "A I"), (r"\bReact\b", "React"), (r"\bIntro-nya\b", "Intro-nya"),
        (r"\b422\b", "empat dua dua"), (r"\bv satu\b", "V satu"), (r"\bPowerShell\b", "Power Shell"), (r"\bTypeScript\b", "Type Script")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d19_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
# jeda "pikirkan dulu" 4 detik + napas pada kalimat penting + waktu tonton klip
JEDA = {"b0_4": 1.2, "b1_6": 1.0, "b2_4": 3.0, "b2_6": 2.0, "b3_8": 1.2, "b4_3": 4.0, "b4_7": 1.5, "b4_10": 1.2, "b5_3": 1.0, "b5_5": 1.4,
        "b6_4": 4.5, "b6_5": 3.5, "b6_6": 4.0, "b6_9": 5.0, "b6_10": 1.2, "b6_13": 1.6, "b9_9": 1.0, "b10_1": 1.2}
for k, h in JEDA.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
DIAM = {"b2_2", "b2_4", "b2_5", "b2_6", "b4_7", "b4_9", "b4_10", "b4_11", "b4_12", "b6_4", "b6_5", "b6_6", "b6_7", "b6_9", "b6_10", "b6_12"}
for b in beats:
    if b["id"] in DIAM: b["zoom"] = 0
beats[-1].update(hold=20.0, noCam=True)
d = {"episode": "D19", "title": "Bisakah Claude Code Dipakai Gratis? Kami Menguji Tujuh Model AI di Laptop RAM 16 GB",
     "kind": "dokumenter", "label": "Uji Coba · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "rekam.js", "aset.js", "kit19.js", "kit19b.js"] + ["bab%d.js" % i for i in range(11)] + ["kartu.js", "sfx.js", "tokoh19.js", "lucu19.js"],
     "parts": {"D19": {"segs": list(range(11))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(["misteri", "hangat", "hangat", "tegang", "tegang", "hangat", "misteri", "hangat", "misteri", "hangat", "hangat"])}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
