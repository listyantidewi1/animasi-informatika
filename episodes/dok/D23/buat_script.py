# Menyusun script.json D23 "AI bikin GTA 6 dalam beberapa bulan?". Riset topik puncak 16 Des 2026, topik dipilih Bu Dewi 16 Des 23.13 WIB,
# uji tiga AI (modal $3) 16-17 Des di laptop Bu Dewi, babak lanjutan Fable 17 Des 01.21 WIB (login langganan), produksi disetujui 17 Des 01.36 WIB.
# Naskah: Claude Doc https://claude.ai/artifact/7jRxkekPBMcu3SHA4atYt2. Data uji: repo laravel-tiga-bahasa cabang claude/project-thread-5zw1ik
# (uji-gratis/log, uji-gratis/hasil-gta). b8_7-b8_7b "Catatan Bu Dewi" dari jawaban Bu Dewi 17 Des 01.52 WIB (dirapikan sedikit).
# Jalankan dari folder D23 (script.json ditulis ke folder kerja).
import json, re
SEG = ["Kait", "Klaimnya", "Membongkar GTA menjadi fitur", "Aturan uji", "Astra, model yang memicu klaim",
       "Neon, model kedua yang disebut Sweeney", "Fable, pembanding yang kehabisan modal", "Hitungan skala dan jarak yang sebenarnya",
       "Babak lanjutan Fable dan pelajarannya"]
B = [
 ('b0_1', "Sepuluh tahun. Itulah waktu yang dibutuhkan Rockstar untuk membuat GTA enam."),
 ('b0_2', "Empat ribu orang. Itulah kira-kira jumlah karyawan Rockstar yang bekerja di bagian pengembangan dan pengujian, menurut Bloomberg."),
 ('b0_3', "Lalu, minggu ini, seorang petinggi Epic Games menulis bahwa dengan AI, game sebesar itu bisa dibuat hanya dalam beberapa bulan. Bos Epic Games, Tim Sweeney, membalasnya dengan dua kata, yaitu: itu benar."),
 ('b0_4', "Jadi, kami mengujinya. Tiga model AI terbaru, termasuk dua model yang disebut sendiri oleh Sweeney, masing-masing kami beri modal tiga dolar untuk membuat potongan kecil game dunia terbuka."),
 ('b0_5', "Hasilnya, ada AI yang membuat kota lengkap dengan polisi yang mengejar. Ada AI yang mobilnya tersangkut di depan sebuah toko. Dan ada AI yang menulis lima berkas kode yang rapi, tetapi gamenya hanya menampilkan lantai kosong."),
 ('b0_6', "Setelah menonton, kamu akan tahu apa saja isi sebuah game dunia terbuka, bagian mana yang sudah bisa dikerjakan AI, dan bagian mana yang masih membutuhkan manusia."),
 ('b1_1', "Semuanya dimulai pada tanggal sebelas Desember, saat OpenAI merilis GPT enam koma tiga Astra. Model ini datang hanya tiga minggu setelah versi sebelumnya dikritik keras, sampai-sampai Sam Altman meminta maaf kepada penggunanya."),
 ('b1_2', "Di hari yang sama, Daniel Vogel, chief operating officer atau COO Epic Games, menulis di X bahwa Astra enam koma tiga adalah titik balik dalam cara konten tiga dimensi dibuat."),
 ('b1_3', "Tanggal dua belas Desember, Marlon Misra, pendiri platform pembuat aplikasi AI bernama Assembly, membuat perkiraan. Menurutnya, dengan Astra enam koma tiga, game selevel GTA enam bisa dibuat dalam sekitar dua tahun, atau lima kali lebih cepat daripada sepuluh tahun yang dibutuhkan Rockstar."),
 ('b1_4', "Vogel membalas dengan perkiraan yang jauh lebih berani. Menurutnya, sebuah tim bisa mulai bekerja di bulan Februari atau Maret, lalu merilis gamenya beberapa bulan kemudian. Manusia, katanya, hanya dibutuhkan untuk memastikan bahwa gamenya seru."),
 ('b1_5', "Keesokan harinya, Vogel menambahkan alasannya. GTA, tulisnya, adalah mahakarya yang tersusun dari fitur-fitur yang bisa dipecah, dan tidak satu pun dari fitur itu yang berada di luar jangkauan AI."),
 ('b1_6', "Lalu, Tim Sweeney, pendiri dan CEO Epic Games, ikut membalas dengan kalimat pendek, yaitu: itu benar. Ia menambahkan bahwa siapa pun yang mengikuti kemajuan model seperti Gemini Neon dan Astra enam koma tiga akan tahu bahwa pertanyaannya bukan lagi apakah, tetapi kapan."),
 ('b1_7', "Klaim ini langsung memicu perdebatan. Banyak pengembang game menganggapnya meremehkan kerja ribuan orang di Rockstar. Sampai video ini dibuat, Rockstar dan perusahaan induknya, Take-Two, belum menanggapi."),
 ('b1_8', "Kami tidak bisa membuat GTA enam untuk membuktikannya. Namun, kami bisa melakukan hal yang lebih kecil dan lebih jujur, yaitu mengambil kalimat Vogel sendiri, memecah GTA menjadi fitur-fitur, lalu memberikan fitur-fitur itu kepada AI."),
 ('b2_1', "Apa maksud dari fitur yang bisa dipecah? Bayangkan sebuah game dunia terbuka sebagai pohon. Di batang utamanya ada dunia, kendaraan, orang-orang di kota, polisi, misi, cerita, suara, dan pengujian."),
 ('b2_2', "Setiap cabang masih bisa dipecah lagi. Cabang kendaraan, misalnya, berisi cara mobil melaju, mengerem, berbelok, menabrak, dan rusak. Cabang orang-orang berisi cara mereka berjalan, menghindar, dan bereaksi saat ada bahaya."),
 ('b2_3', "Inilah inti argumen Vogel. Kalau setiap ranting bisa dikerjakan AI, maka seluruh pohon juga bisa dikerjakan AI, asalkan ada cukup waktu."),
 ('b2_4', "Untuk menguji argumen itu dalam skala kecil, kami memilih sepuluh ranting yang paling khas dari game dunia terbuka bergaya kota."),
 ('b2_5', "Pertama, kota dengan jalan berpola kisi, gedung, trotoar, dan lampu jalan. Kedua, pemain yang bisa berjalan kaki, lalu masuk dan keluar mobil dengan tombol E. Ketiga, mobil yang terasa seperti mobil, termasuk tabrakan dengan gedung. Keempat, kamera yang mengikuti pemain dari belakang."),
 ('b2_6', "Kelima, lalu lintas yang berhenti di lampu merah. Keenam, pejalan kaki yang lari menjauh saat didekati mobil. Ketujuh, status buronan dari satu sampai tiga bintang, lengkap dengan mobil polisi yang mengejar."),
 ('b2_7', "Kedelapan, misi mengantar paket dari titik A ke titik B dengan batas waktu, panah penunjuk arah, dan peta mini. Kesembilan, siklus siang dan malam. Kesepuluh, suara mesin, klakson, dan sirene yang dibuat dengan kode, tanpa berkas suara."),
 ('b2_8', "Ada satu aturan penting. Gamenya harus orisinal. Tidak boleh ada nama, tokoh, logo, peta, atau musik dari game mana pun. Yang kami uji adalah kemampuan AI membuat fitur-fiturnya, bukan meniru GTA."),
 ('b3_1', "Pesertanya adalah dua model yang disebut oleh Sweeney, yaitu GPT enam koma tiga Astra buatan OpenAI dan Gemini empat Neon buatan Google. Sebagai pembanding, kami menambahkan Claude Fable lima koma dua buatan Anthropic."),
 ('b3_2', "Ketiganya bekerja sebagai agen di dalam Claude Code. Artinya, mereka tidak hanya menulis kode, tetapi juga bisa membuat berkas, menjalankan perintah, membaca error, lalu memperbaikinya sendiri."),
 ('b3_3', "Setiap peserta mendapat prompt yang sama, salinan proyek awal yang sama, dan library grafis tiga dimensi bernama three.js. Mereka tidak boleh mengunduh gambar, model tiga dimensi, atau suara dari internet. Semuanya harus dibangun dengan kode."),
 ('b3_4', "Agar adil, setiap peserta juga mendapat alat yang sama untuk memeriksa hasilnya. Perintah npm run cek membuka game di browser tanpa layar, menekan tombol seperti pemain, lalu menyimpan delapan tangkapan layar. Dengan alat ini, setiap AI bisa melihat gamenya sendiri."),
 ('b3_5', "Modalnya sama, yaitu tiga dolar per peserta, atau sekitar lima puluh ribu rupiah, dengan batas waktu enam puluh menit. Begitu modalnya habis, agen langsung dihentikan, tidak peduli apakah gamenya sudah selesai atau belum."),
 ('b3_6', "Kami juga meminta setiap peserta menulis laporan di akhir, termasuk perkiraan jujurnya sendiri: berapa lama dan berapa orang yang dibutuhkan untuk membuat game dunia terbuka sebesar game AAA terbaru dengan bantuan AI. Ingat pertanyaan ini, karena jawabannya cukup mengejutkan."),
 ('b3_7', "Uji ini kami jalankan di laptop dengan prosesor Ryzen tujuh dan RAM enam belas gigabyte, mulai pukul dua puluh tiga lewat lima puluh tujuh menit, tanggal enam belas Desember."),
 ('b4_1', "Peserta pertama adalah GPT enam koma tiga Astra, model yang membuat Vogel begitu yakin. Begitu mulai, Astra langsung menulis rencananya: membuat versi yang bisa dimainkan dulu, baru menambahkan lalu lintas, misi, pengejaran, dan suara."),
 ('b4_2', "Astra bekerja sangat cepat. Hanya empat menit setelah mulai, ia sudah menulis enam berkas dan menjalankan pemeriksaan pertamanya. Dari tangkapan layarnya sendiri, ia melihat bahwa sebuah tiang lampu tepat berada di belakang kepala pemain, lalu memindahkannya."),
 ('b4_3', "Ada hal kecil yang menarik. Astra memanggil dua skill bawaan Claude Code, yaitu skill untuk menjalankan aplikasi dan skill untuk merancang tampilan data, lalu memakainya untuk menyusun HUD dan peta mini."),
 ('b4_4', "Di menit kedelapan, Astra menulis bahwa kesepuluh fitur sudah terhubung. Pemeriksaan keduanya memperlihatkan paket yang terambil, status buronan yang naik, dan polisi yang mengejar sampai malam."),
 ('b4_5', "Namun, Astra juga melihat masalah. Beberapa mobil polisi saling menembus saat mengepung pemain. Ia lalu menulis skrip uji yang lebih teliti untuk memeriksa pengantaran paket dan syarat lolos dari polisi."),
 ('b4_6', "Sayangnya, perintah uji itu ditolak oleh aturan keamanan Claude Code, karena bentuk penulisannya mirip perintah yang disamarkan. Sebelum Astra sempat mencoba cara lain, modalnya habis di menit kedua belas. Ia tidak sempat menulis laporan."),
 ('b4_7', "Ini hasil Astra. Perhatikan gaya visualnya, dan perhatikan juga apa yang terjadi pada mobilnya."),
 ('b4_8', "Kotanya bernama Teluk Sora, dengan gaya seperti mainan yang rapi. Ada kurir berompi kuning, warung bernama Mie Lidi dan Roti Pagi, pohon palem, peta mini bulat, dan spidometer dalam kilometer per jam. Saat malam tiba, lampu mobil menyala dan langitnya berubah gelap."),
 ('b4_9', "Lalu, saat kami memainkannya, mobil kami menabrak sesuatu, status buronan langsung naik menjadi tiga bintang, dan mobil kami tersangkut di depan toko roti selama sekitar tiga puluh detik. Saat akhirnya kami keluar dari mobil, dua mobil polisi sudah menunggu."),
 ('b4_10', "Biaya nyatanya tiga koma nol satu dolar, dengan tujuh puluh tujuh langkah kerja, sebelas berkas, dan seribu dua ratus sembilan puluh tiga baris kode. Angka ini kecil untuk hasil secantik itu, karena gaya kode Astra sangat padat."),
 ('b5_1', "Peserta kedua adalah Gemini empat Neon. Gaya kerjanya berkebalikan dengan Astra. Neon tidak menjalankan apa pun selama sepuluh menit pertama. Ia menulis tiga belas berkas berturut-turut, mulai dari pengaturan kota, tekstur, kendaraan, pejalan kaki, polisi, sampai suara, seperti arsitek yang menggambar semua denah sebelum membangun."),
 ('b5_2', "Baru di menit kesepuluh ia menjalankan build dan pemeriksaan pertamanya. Hasilnya bersih, tanpa error. Setelah itu, Neon memeriksa tangkapan layarnya empat kali, dan setiap kali ia menemukan sesuatu untuk diperbaiki."),
 ('b5_3', "Salah satu temuannya cukup cerdas. Browser tanpa layar di alat pemeriksa hanya berjalan sekitar empat sampai lima frame per detik. Neon sadar bahwa karena itu, jam di gamenya berjalan terlalu lambat, sehingga malam tidak pernah tiba di tangkapan layar. Ia lalu memisahkan waktu nyata dari waktu simulasi, supaya satu menit tetap sama dengan satu hari."),
 ('b5_4', "Neon juga memperbaiki ujung sorot lampu yang terlihat tajam, mobil polisi yang saling tumpang tindih, dan panah penunjuk arah yang dari belakang tampak seperti kotak kuning."),
 ('b5_5', "Setelah dua puluh tiga menit, Neon berhenti sendiri, dengan sisa modal tiga puluh satu sen. Ia satu-satunya peserta yang sempat menulis laporan."),
 ('b5_6', "Ini hasil Neon. Perhatikan kotanya, dan perhatikan apa yang terjadi saat polisi datang."),
 ('b5_7', "Kotanya bernama Kota Surya, berisi empat kali empat blok, dua belas mobil yang dikendalikan komputer, dan dua puluh enam pejalan kaki. Ada taman kota bernama Alun-Alun Surya. Saat senja, jendela gedung menyala satu per satu, dan langitnya berubah jingga lalu biru tua."),
 ('b5_8', "Saat kami memainkannya, status buronan naik, mobil polisi dengan lampu merah-biru mengejar, dan saat kami berhenti terlalu lama di dekat polisi, muncul tulisan: tertangkap polisi, denda seratus dolar. Fitur ini bahkan tidak kami minta."),
 ('b5_9', "Namun, ada juga kekurangan yang terlihat jelas. Saat mobil berbelok di dekat gedung, kameranya sering masuk ke dalam dinding, sehingga layar hanya berisi jendela kuning raksasa."),
 ('b5_10', "Biaya nyata Neon dua koma enam sembilan dolar, dengan tujuh puluh delapan langkah kerja, tiga belas berkas, dan empat ribu empat ratus dua puluh enam baris kode, lebih dari tiga kali lipat Astra."),
 ('b6_1', "Peserta ketiga adalah Claude Fable lima koma dua. Percobaan pertamanya gagal dalam waktu kurang dari setengah menit, bukan karena kesalahan Fable, tetapi karena saldo OpenRouter kami."),
 ('b6_2', "Setelah dua peserta pertama, saldo kami tinggal sekitar lima koma delapan dolar. Masih lebih besar dari modal tiga dolar, tetapi OpenRouter memesan biaya untuk jawaban terpanjang yang mungkin ditulis model sebelum menjawab. Untuk model semahal Fable, pesanan itu lebih besar daripada sisa saldo kami, sehingga permintaannya ditolak dengan error empat nol dua. Ini kesalahan yang sama dengan yang kami alami di uji sebelumnya."),
 ('b6_3', "Karena itu, Fable kami jalankan ulang dari awal dengan API key Anthropic, proyek yang bersih, dan modal tiga dolar yang sama. Kali ini, batasnya dijaga oleh opsi max budget USD di Claude Code."),
 ('b6_4', "Fable membaca isi proyek dengan dua perintah. Setelah itu, ia menulis lima berkas secara berurutan, yaitu kota, mobil, orang, suara, dan HUD. Kodenya rapi, berkomentar dalam Bahasa Indonesia, dan setiap berkas mengurus satu bagian game."),
 ('b6_5', "Lalu, Fable membuka berkas main.js, yaitu berkas utama yang seharusnya memanggil kelima berkas tadi. Tepat di langkah itu, modalnya habis."),
 ('b6_6', "Di setiap langkah, agen mengirim ulang seluruh percakapan dan kode yang sudah ditulisnya, lalu model juga berpikir sebelum menjawab, dan semuanya dihitung sebagai token. Fable hanya melakukan delapan langkah dalam tiga belas menit, tetapi tagihannya mencapai tiga koma empat delapan dolar."),
 ('b6_7', "Angka itu melewati modal tiga dolar, karena opsi max budget USD baru memeriksa biaya setelah satu langkah selesai. Langkah terakhir tetap ditagih penuh, sehingga kami membayar empat puluh delapan sen lebih banyak."),
 ('b6_8', "Ini hasil Fable."),
 ('b6_9', "Hanya lantai abu-abu dan langit biru, sama persis dengan proyek awal yang kami berikan. Kelima berkas yang sudah ditulis Fable tidak pernah dipanggil, sehingga tidak satu pun yang muncul di layar."),
 ('b6_10', "Ini sangat mirip dengan uji kami sebelumnya, saat Fable juga berpikir lama, lalu menulis semuanya sekaligus, dan kehabisan modal sebelum sempat memeriksa hasilnya. Bedanya, kali ini tugasnya jauh lebih besar, sehingga modalnya habis sebelum gamenya bisa dimainkan."),
 ('b6_11', "Namun, kami penasaran. Kalau Fable diberi waktu dan modal tambahan, apakah gamenya akhirnya bisa dimainkan? Kami melanjutkan pekerjaannya dari titik yang sama, dan hasilnya akan kamu lihat di akhir video."),
 ('b7_1', "Ingat pertanyaan yang kami titipkan di laporan? Neon, satu-satunya peserta yang sempat menjawab, memberi perkiraan yang jauh dari beberapa bulan."),
 ('b7_2', "Menurut Neon, game dunia terbuka sekelas AAA yang dibuat dengan bantuan AI tetap membutuhkan dua ratus lima puluh sampai enam ratus orang, dengan waktu empat sampai enam tahun. Tanpa AI, menurutnya, dibutuhkan lima ratus sampai lebih dari seribu lima ratus orang, dengan waktu lima sampai delapan tahun atau lebih."),
 ('b7_3', "Artinya, menurut Neon sendiri, AI mempercepat pekerjaan sekitar dua puluh sampai empat puluh persen, bukan dari sepuluh tahun menjadi beberapa bulan. Jadi, model yang disebut Sweeney justru memberi jawaban yang berbeda dari Sweeney."),
 ('b7_4', "Sekarang, mari kita bandingkan ukurannya. Kota Surya buatan Neon luasnya sekitar dua ratus empat puluh kali dua ratus empat puluh meter, atau kurang dari enam persen dari satu kilometer persegi."),
 ('b7_5', "Rockstar belum pernah menyebut luas resmi peta GTA enam. Namun, perkiraan para penggemar berkisar antara delapan puluh sampai lebih dari seratus dua puluh lima kilometer persegi. Kalau perkiraan itu mendekati benar, petanya lebih dari seribu kali lebih luas daripada kota buatan Neon."),
 ('b7_6', "Ukuran pun belum semuanya. Di game AAA, setiap jalan, gedung, dan sudut kota dirancang lalu diperiksa manusia. Ada cerita, misi, aktor suara, musik, dan pengujian di berbagai perangkat. Kota buatan AI di uji kami tidak punya satu pun dari hal-hal itu."),
 ('b7_7', "Lalu, ada hal yang lebih penting daripada ukuran. Lihat lagi kesalahan dari ketiga peserta. Mobil Astra tersangkut di depan toko. Kamera Neon masuk ke dalam gedung. Fable menulis lima berkas yang tidak pernah tersambung."),
 ('b7_8', "Tidak satu pun dari kesalahan itu terjadi di dalam satu fitur. Semuanya terjadi di sambungan antarfitur, yaitu saat mobil bertemu gedung, saat kamera bertemu dinding, dan saat berkas utama harus memanggil berkas lain. Vogel benar bahwa GTA bisa dipecah menjadi fitur-fitur. Namun, uji kecil ini menunjukkan bahwa menyatukan kembali fitur-fitur itu adalah pekerjaan yang paling sulit."),
 ('b7_9', "Sebagai catatan, CEO Take-Two, Strauss Zelnick, sebelumnya pernah menyatakan bahwa AI generatif sama sekali tidak berperan dalam game yang sedang dibuat Rockstar, karena dunia game Rockstar dibuat dengan tangan. Sampai video ini dibuat, ia belum menanggapi klaim Epic secara langsung."),
 ('b7_10', "Meski begitu, hasil ini tetap mengesankan. Dalam dua belas sampai dua puluh tiga menit, dengan modal sekitar lima puluh ribu rupiah, dua AI membuat kota yang bisa dijelajahi. Jarak dari prototipe seperti ini ke game yang dijual sama seperti jarak dari maket rumah ke rumah yang bisa ditinggali."),
 ('b8_1', "Sekarang, babak lanjutan. Kami melanjutkan sesi Fable dari titik saat modalnya habis, tanpa petunjuk tambahan, dengan batas waktu enam puluh menit. Ini bukan lagi lomba dengan modal yang sama, jadi hasilnya kami tampilkan terpisah."),
 ('b8_2', "Fable melanjutkan pekerjaannya selama sembilan koma delapan menit, dengan empat puluh sembilan langkah. Kali ini, ia menyambungkan kelima berkasnya di main.js, menjalankan pemeriksaan, lalu menulis skrip uji sendiri untuk polisi, misi, dan pejalan kaki. Hasil build-nya bersih, tanpa error."),
 ('b8_2a', "Babak ini kami jalankan dengan langganan Claude, bukan dengan API. Kalau dihitung dengan harga API, biayanya setara delapan koma nol sembilan dolar. Jadi, total biaya Fable sampai gamenya selesai setara sekitar sebelas koma enam dolar, hampir empat kali lipat modal Astra dan Neon."),
 ('b8_2b', "Kotanya bernama Kota Kisi, empat kali empat blok dengan dua taman, zebra cross, dan lampu lalu lintas. Saat kami memainkannya, misi mengantar paket berjalan, panah hijau menunjuk arah, dan saat malam tiba, jendela gedung serta lampu mobil menyala."),
 ('b8_2c', "Namun, saat kami bermain, mobil kami sempat terjepit di sudut gedung, kameranya mendekat sampai layar penuh dinding, dan waktu misinya habis. Muncul tulisan: waktu habis, misi gagal."),
 ('b8_3', "Lalu, bagaimana laporannya? Fable memperkirakan bahwa game AAA dunia terbuka yang dibuat dengan bantuan AI tetap membutuhkan sekitar lima ratus sampai seribu lima ratus orang, dengan waktu empat sampai enam tahun. Menurutnya, satu orang dengan AI yang ingin membuat game setingkat AAA adalah hal yang tidak realistis."),
 ('b8_3a', "Jadi, dua AI yang sempat menulis laporan, yaitu Neon dan Fable, sama-sama menjawab dalam hitungan tahun dan ratusan orang, bukan beberapa bulan. Fable menutup laporannya dengan kesimpulan bahwa AI mungkin memangkas sebagian tenaga dan waktu, terutama di awal, tetapi tidak mengubah proyek AAA menjadi pekerjaan beberapa orang dalam beberapa bulan."),
 ('b8_4', "Jadi, apa pelajarannya? Pertama, agen yang paling cepat menghasilkan sesuatu yang bisa dimainkan adalah agen yang paling sering memeriksa hasilnya sendiri. Astra sudah bisa dimainkan di menit keempat."),
 ('b8_5', "Kedua, modal agen tidak hanya habis untuk menulis kode. Modal juga habis untuk berpikir dan untuk mengirim ulang seluruh percakapan di setiap langkah. Model yang berpikir paling lama belum tentu menghasilkan game yang paling jadi."),
 ('b8_6', "Ketiga, AI sudah sangat baik membuat bagian-bagian game. Bagian yang masih sulit adalah menyambungkannya, mengujinya, dan menentukan apakah hasilnya seru. Di bagian itulah manusia masih sangat dibutuhkan, dan di bagian itu pula kemampuan programmer diuji."),
 ("b8_7", "Terakhir, ada catatan dari Bu Dewi untuk kamu yang sedang belajar. Kalau ada yang bertanya, buat apa belajar coding kalau AI bisa membuat game sendiri, jawabannya adalah untuk melatih berpikir. Setelah ada AI, kamu justru harus semakin pintar, karena kamulah yang mengelola dan mengaudit hasil kerja AI."),
 ("b8_7a", "Kamu juga harus semakin pintar memecahkan masalah dan mencari ide, lalu AI membantumu mewujudkan ide itu. Dari uji ini, kita juga belajar bahwa Fable ternyata boros, jadi kita perlu mencari cara memakainya dengan lebih hemat."),
 ("b8_7b", "Untuk kamu yang ingin menjadi pembuat game, banyak-banyaklah membaca, dan berinteraksi dengan manusia serta alam. Game yang bagus dimulai dari cerita yang bagus, dan cerita yang bagus dimulai dari membaca serta dari hubungan antara manusia dan alam."),
 ('b8_8', "Sebagai keterbukaan, video ini dibuat dengan bantuan Claude, dan Fable adalah model buatan Anthropic, perusahaan yang sama. Semua hasil kami laporkan apa adanya, termasuk saat Fable gagal. Log lengkap, kode ketiga peserta, dan prompt ujinya bisa kamu periksa sendiri di GitHub, tautannya ada di deskripsi."),
 ('b8_9', "Kalau kamu ingin melihat uji serupa yang lebih kecil, yaitu tiga AI dengan modal tiga dolar untuk membuat animasi tiga dimensi, tonton video kami sebelumnya. Dan menurutmu, kapan AI benar-benar bisa membuat game sebesar GTA? Tulis jawabanmu di kolom komentar.")
]
# pelafalan untuk TTS (teks layar tetap seperti naskah)
UCAP = [(r"\bthree\.js\b", "tri J S"), (r"\bmain\.js\b", "main titik J S"), (r"\bnpm run cek\b", "N P M run cek"),
        (r"\bClaude Code\b", "Klod Code"), (r"\bClaude\b", "Klod"), (r"\bGPT\b", "G P T"), (r"\bGTA\b", "G T A"), (r"\bAAA\b", "triple A"),
        (r"\bOpenAI\b", "Open A I"), (r"\bOpenRouter\b", "Open Router"), (r"\bAPI key\b", "A P I key"), (r"\bAPI\b", "A P I"),
        (r"\bAI\b", "A I"), (r"\bCOO\b", "C O O"), (r"\bCEO\b", "C E O"), (r"\bHUD\b", "H U D"), (r"\bRAM\b", "Ram"), (r"\bUSD\b", "U S D"),
        (r"\bGitHub\b", "Git Hab"), (r"\bGemini\b", "Jemini"), (r"\bFable\b", "Feibel"), (r"\bTake-Two\b", "Teik Tu"),
        (r"\bEpic Games\b", "Epik Geims"), (r"\bEpic\b", "Epik"), (r"\bSweeney\b", "Swini"), (r"\bAnthropic\b", "Anthropik"),
        (r"\bRyzen\b", "Raizen"), (r"\bdi X\b", "di eks"), (r"\bbuild-nya\b", "bild-nya"), (r"\bbuild\b", "bild")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d23_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
JEDA = {"b0_1": 1.0, "b0_2": 1.0, "b0_3": 1.2, "b0_5": 1.2, "b1_6": 1.0, "b4_7": 1.0, "b4_9": 1.6, "b5_6": 1.0, "b5_8": 1.4,
        "b6_8": 1.0, "b6_9": 2.2, "b7_3": 1.2, "b7_5": 1.4, "b7_8": 1.4, "b8_2c": 1.4, "b8_3a": 1.4}
for k, h in JEDA.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
# adegan gameplay: kamera diam (tanpa zoom) supaya rekaman tidak terpotong
DIAM = {"b4_8", "b4_9", "b5_7", "b5_8", "b5_9", "b6_9", "b8_2b", "b8_2c"}
for b in beats:
    if b["id"] in DIAM: b["zoom"] = 0
beats[-1].update(hold=20.0, noCam=True)
NBAB = len(SEG)
d = {"episode": "D23", "title": "Benarkah AI Bisa Membuat GTA 6 dalam Beberapa Bulan? Kami Menguji Tiga AI dengan Modal $3",
     "kind": "dokumenter", "label": "AI dan Game · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "rekam.js", "aset.js", "../D19/kit19.js", "../D19/kit19b.js", "kit23.js"]
               + ["bab%d.js" % i for i in range(NBAB)] + ["kartu.js", "sfx.js"],
     "parts": {"D23": {"segs": list(range(NBAB))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(["misteri", "tegang", "kagum", "tegang", "tegang", "tegang", "misteri", "renung", "hangat"][:NBAB])}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
