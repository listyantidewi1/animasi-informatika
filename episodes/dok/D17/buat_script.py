# Menyusun script.json D17 dari naskah final yang disetujui Bu Dewi (Claude Doc ECpdjqK438AwARJriVMqFF, rev 174, 4 Des 2026 23.49 WIB).
# Teks narasi apa adanya; pelafalan TTS lewat UCAP. Arahan layar per beat ada di layar.json.
import json, re
SEG = ["Kait", "Tiga mesin di balik satu nama", "Instalasi", "Struktur folder dan konfigurasi", "Migration dan model", "Route, handler, dan validasi", "Coba dengan curl", "Ukur sendiri", "Deploy dan kapan memilih"]
B = [
 ("b0_1", "Tiga aplikasi ini sama-sama dibuat dengan Laravel. Namun, hanya satu yang membutuhkan PHP."),
 ("b0_2", "Kalau besok kamu diminta membuat API dengan Laravel Rust atau Laravel Go, apa saja yang berubah dari kebiasaanmu di PHP?"),
 ("b0_3", "Di video ini, kita memasang ketiganya di satu laptop, lalu menulis API catatan yang sama, mulai dari instalasi, konfigurasi, sampai kode program. Setelah menonton, kamu bisa membuat API kecil di ketiga versi Laravel dan tahu persis di mana bedanya."),
 ("b1_1", "Video ini melanjutkan video kami tentang rilis Laravel Rust dan Laravel Go. Kalau kamu belum menontonnya, tautannya ada di deskripsi. Semua kode di video ini juga ada di GitHub, jadi kamu bisa mengetik sambil mengikuti."),
 ("b1_2", "Sebelum mulai, catat dulu versinya. Kita memakai Laravel PHP versi tiga belas, Laravel Rust versi nol titik dua, dan Laravel Go versi nol titik dua."),
 ("b1_3", "Versi Rust dan Go masih beta dan masih bisa berubah dengan sangat cepat. Keduanya sudah naik dari nol titik satu ke nol titik dua hanya tiga hari setelah rilis pertama. Jadi, kalau perintah di laptopmu sedikit berbeda, periksa dulu nomor versinya."),
 ("b1_4", "Mari mulai dari perbedaan yang paling mendasar, yaitu cara kode dijalankan. Di Laravel PHP yang biasa, setiap kali sebuah request datang, PHP membaca berkas aplikasi, menyiapkan framework, menjawab request itu, lalu melupakan semuanya."),
 ("b1_5", "Karena itulah PHP terasa ramah bagi pemula. Kamu mengubah satu baris, menyimpan berkasnya, lalu memuat ulang browser, dan perubahannya langsung terlihat."),
 ("b1_6", "Laravel sebenarnya punya Octane, yang membuat aplikasi PHP tetap hidup di memori agar framework tidak perlu disiapkan berulang kali. Namun, kodenya tetap dijalankan oleh interpreter PHP."),
 ("b1_7", "Laravel Rust bekerja dengan cara yang berbeda. Kode Rust diterjemahkan lebih dulu oleh compiler menjadi satu program dalam bahasa mesin, yang disebut binary. Binary ini berjalan di atas Axum dan Tokio, sehingga segelintir thread bisa melayani ribuan request sekaligus."),
 ("b1_8", "Laravel Go juga menghasilkan binary, tetapi dibangun di atas paket net http bawaan Go. Setiap request dilayani oleh goroutine, yaitu tugas ringan yang bisa berjalan bersamaan."),
 ("b1_9", "Perbedaan cara jalan ini membawa banyak akibat. Ada yang terasa saat memasang, ada yang terasa saat menulis kode, dan ada yang baru terasa saat aplikasi dipasang di server. Mari kita lihat satu per satu, mulai dari instalasi."),
 ("b2_1", "Ketiga versi Laravel kini dipasang dengan alat yang sama, yaitu Laravel CLI. Namun, sebelum itu, setiap bahasa butuh perlengkapannya sendiri."),
 ("b2_2", "Untuk PHP, kita butuh PHP versi delapan titik tiga atau yang lebih baru, beserta Composer. Cara termudah adalah skrip dari php dot new, yang memasang PHP delapan titik lima dan Composer sekaligus."),
 ("b2_3", "Untuk Rust, kita butuh Rust versi satu titik sembilan puluh sembilan atau lebih baru. Rust dipasang dengan rustup, pemasang resmi Rust. Kalau Rust sudah terpasang, cukup jalankan rustup update."),
 ("b2_4", "Kalau kamu memakai Windows tanpa WSL, rustup juga akan meminta Visual Studio Build Tools. Ukurannya cukup besar, jadi siapkan waktu dan ruang yang cukup di penyimpanan."),
 ("b2_5", "Untuk Go, kita butuh Go versi satu titik dua puluh tujuh atau lebih baru. Unduh pemasangnya dari situs resmi Go, lalu periksa dengan perintah go version."),
 ("b2_6", "Ketiganya juga butuh Node.js versi LTS dan Git, karena tampilan aplikasinya dibangun dengan React dan Vite."),
 ("b2_7", "Sekarang pasang Laravel CLI dengan satu perintah ini. Pemasangnya menaruh perintah laravel di folder titik laravel, lalu menambahkannya ke PATH. Tutup terminal, buka lagi, lalu periksa versinya."),
 ("b2_8", "Hati-hati kalau kamu pernah memasang Laravel Herd atau installer lama lewat Composer. Keduanya juga punya perintah laravel. Pastikan keluaran laravel version diawali tulisan Laravel CLI."),
 ("b2_9", "Kita buat proyek pertama dengan laravel new catatan php, lalu tanda minus minus php supaya CLI tidak bertanya bahasa apa yang dipakai."),
 ("b2_10", "Proyek PHP siap dalam tujuh menit dua puluh empat detik. Database SQLite sudah dibuat, dan migration bawaan sudah dijalankan."),
 ("b2_11", "Sekarang versi Rust dengan tanda minus minus rust. Perhatikan penghitung waktunya. CLI mengunduh proyek, memasang paket frontend, lalu langsung mengompilasi aplikasinya."),
 ("b2_12", "Kompilasi pertama memang lama, karena Cargo mengompilasi seluruh dependensi dari kode sumbernya, termasuk framework, driver database, dan Tokio. Kabar baiknya, proyek yang baru memakai cache build bersama, sehingga proyek Laravel Rust yang kedua akan jauh lebih cepat."),
 ("b2_13", "Terakhir, versi Go dengan tanda minus minus go."),
 ("b2_14", "Coba tebak dulu sebelum angkanya muncul. Dari tiga proyek tadi, mana yang memakan ruang penyimpanan paling besar?"),
 ("b2_15", "Jawabannya adalah Rust. Kalau cache build dan paket unduhannya ikut dihitung, proyek Rust memakan sekitar dua koma lima gigabyte, Go sekitar satu koma sembilan gigabyte, dan PHP hanya sekitar seratus lima puluh megabyte. Sebagian besar ruang Rust dipakai oleh cache build di folder cargo, yang untungnya dipakai bersama oleh proyek Laravel Rust berikutnya."),
 ("b3_1", "Sekarang buka ketiga folder berdampingan. Sekilas, banyak yang sama, misalnya folder database migrations, resources, public, dan storage. Kesamaan ini disengaja, supaya pengguna Laravel langsung merasa familiar."),
 ("b3_2", "Di PHP, kode kita ada di folder app, route ada di folder routes, dan pengaturan ada di folder config."),
 ("b3_3", "Di Rust, semua kode ada di folder src. Ada src routes, src models, src http handlers, dan src config. Daftar dependensinya ada di berkas Cargo toml."),
 ("b3_4", "Di Go, setiap jenis kode menjadi satu package di direktori root proyek, misalnya routes, models, dan handlers. Daftar dependensinya ada di go mod, dan nama modulnya selalu app."),
 ("b3_5", "Titik awalnya juga berbeda. PHP punya public index php yang dipanggil setiap kali ada request. Rust punya src main rs, dan Go punya main go, yang menyalakan aplikasi satu kali lalu terus melayani request."),
 ("b3_6", "Berkas dot env tetap ada di ketiganya, dan isinya mirip, misalnya APP KEY dan APP DEBUG. Yang berbeda adalah database bawaannya."),
 ("b3_7", "Laravel PHP memakai SQLite secara default, sedangkan Laravel Rust dan Laravel Go memakai PostgreSQL. Supaya mudah diikuti tanpa memasang server database, kita pakai SQLite di ketiganya."),
 ("b3_8", "Di Rust, driver database dipilih lewat fitur Cargo. Buka Cargo toml, ganti database postgres menjadi database sqlite, lalu ubah dua baris database di dot env."),
 ("b3_9", "Mengapa lewat Cargo toml? Karena Rust hanya mengompilasi driver yang kamu pilih. Driver yang tidak dipakai tidak ikut masuk ke binary, sehingga waktu kompilasi dan ukurannya ikut berkurang."),
 ("b3_10", "Di Go, driver dipilih langsung di kode. Buka bootstrap app go, ganti postgres Driver menjadi sqlite Driver beserta import-nya, lalu ubah DATABASE URL di dot env."),
 ("b3_11", "Di folder Go, jalankan go mod tidy lebih dulu, supaya paket driver SQLite ikut tercatat di berkas go mod. Sekarang jalankan laravel migrate di folder Rust dan folder Go. Untuk PHP, langkah ini sudah dikerjakan saat proyek dibuat."),
 ("b3_12", "Sekarang kita lakukan percobaan kecil. Kita sengaja salah ketik nama sebuah setelan di ketiga versi, lalu kita lihat apa yang terjadi."),
 ("b3_13", "Di PHP, kita menulis config app nam, dengan huruf e yang hilang. Tidak ada error. Hasilnya hanya null, dan aplikasi tetap jalan seolah tidak terjadi apa-apa."),
 ("b3_14", "Di Rust, setiap pengaturan adalah field yang memiliki tipe. Salah ketik satu huruf saja, akan langsung membuat kompilasi gagal, dan compiler menunjuk baris yang salah."),
 ("b3_15", "Di Go juga begitu. Konfigurasi dibaca sebagai struct, sehingga nama field yang salah langsung ditolak oleh compiler."),
 ("b3_16", "Pikirkan dulu. Mana yang lebih kamu sukai, error yang muncul saat kompilasi, atau aplikasi yang tetap jalan tetapi diam-diam salah?"),
 ("b3_17", "Tidak ada jawaban yang mutlak benar. Namun, di aplikasi besar, kesalahan yang diam-diam biasanya paling mahal untuk dicari. Itulah alasan Rust dan Go sengaja dibuat lebih cerewet."),
 ("b3_18", "Sekarang kembalikan nama setelannya, lalu nyalakan aplikasinya satu per satu. Di Rust dan Go, perintahnya laravel dev. Di PHP, perintahnya composer run dev. Buka alamat localhost port delapan ribu, dan halaman selamat datang akan muncul."),
 ("b4_1", "Aplikasi kita akan menyimpan catatan. Setiap catatan punya judul dan isi. Langkah pertama adalah membuat tabel notes dengan migration."),
 ("b4_2", "Perintahnya sama di ketiganya, yaitu make migration create notes table. Di PHP kita tetap memakai php artisan yang sudah familiar, sedangkan di Rust dan Go, kita cukup menulis laravel."),
 ("b4_3", "Di PHP, migration adalah sebuah kelas dengan dua method. Method up membuat tabel, dan method down membatalkannya. Kita tambahkan kolom title bertipe string dan kolom body bertipe text."),
 ("b4_4", "Di Rust, migration hanya punya satu fungsi bernama migrate. Isinya sangat mirip dengan PHP, hanya saja, ia ditulis dengan gaya Rust, yaitu table titik string dan table titik text, lalu ditutup dengan await."),
 ("b4_5", "Di Go, migration adalah fungsi biasa bernama createNotesTable. Perintah make migration juga otomatis mendaftarkan fungsi ini ke daftar All di berkas migrations go."),
 ("b4_6", "Lalu, di mana method down di Rust dan Go? Jawabannya, tidak ada. Migration di Laravel Rust dan Laravel Go hanya berjalan maju. Untuk membatalkan perubahan, kita menulis migration baru, misalnya migration yang menghapus sebuah kolom."),
 ("b4_7", "Alasannya, membatalkan perubahan tabel di server produksi seringkali berbahaya, karena bisa menghapus data yang masih dipakai. Selain itu, migration Rust dan Go ikut dikompilasi ke dalam binary, sehingga server tidak butuh berkas kode sumbernya."),
 ("b4_8", "Jalankan migrate di ketiga folder."),
 ("b4_9", "Sekarang modelnya. Di PHP, model Note hampir kosong. Kita tidak menulis daftar kolom sama sekali, karena Eloquent membaca kolom dari database saat aplikasi berjalan. Kita hanya menulis fillable, yaitu kolom yang boleh diisi dari luar."),
 ("b4_10", "Di Rust, setiap kolom ditulis sebagai field beserta tipenya. id bertipe i enam puluh empat, title dan body bertipe String, lalu created at dan updated at bertipe Timestamp. Atribut model di atas struct membuat Laravel bisa membaca dan menulis tabel notes."),
 ("b4_11", "Model baru juga harus didaftarkan di berkas mod rs folder models. Kalau lupa, compiler tidak akan menemukan Note."),
 ("b4_12", "Di Go, model adalah struct biasa. Setiap field diberi tag json, supaya namanya rapi saat dikirim sebagai JSON. Tidak ada kelas induk, dan tidak ada kode yang dibuat otomatis."),
 ("b4_13", "Jadi, di PHP, bentuk data baru diketahui saat aplikasi berjalan. Di Rust dan Go, bentuk data sudah tertulis di kode. Bahkan, Laravel Rust memeriksa nama kolom di query saat kompilasi, sehingga salah ketik nama kolom tidak akan pernah lolos."),
 ("b5_1", "Sekarang bagian intinya. Kita membuat tiga route API, yaitu route untuk melihat semua catatan, melihat satu catatan, dan menambah catatan baru."),
 ("b5_2", "Di Laravel PHP versi baru, berkas route API belum ada. Kita membuatnya dengan php artisan install api, yang sekaligus memasang Sanctum. Di Rust dan Go, berkas route API sudah tersedia sejak proyek dibuat."),
 ("b5_3", "Di PHP, kita menulis tiga baris di routes api php, lalu membuat NoteController."),
 ("b5_4", "Method index cukup mengembalikan Note all, dan Laravel otomatis mengubahnya menjadi JSON. Method show menerima Note lewat route model binding, jadi kalau id-nya tidak ada, Laravel menjawab dengan error 404."),
 ("b5_5", "Method store memanggil request validate dengan aturan berupa teks. Title wajib diisi dan paling panjang dua ratus lima puluh lima karakter, sedangkan body wajib diisi. Kalau lolos, Note create menyimpan datanya."),
 ("b5_6", "Di Rust, route ditulis di src routes api rs. Bentuknya mirip, yaitu route titik get dan route titik post, yang menunjuk ke handler di modul notes."),
 ("b5_7", "Handler index adalah fungsi async yang mengembalikan Result berisi Json daftar Note. Tanda tanya setelah await artinya, kalau query gagal, error-nya langsung dikembalikan ke Laravel untuk dijadikan response."),
 ("b5_8", "Handler show cukup menerima argumen bertipe Note. Laravel mencari catatan berdasarkan id di URL sebelum handler berjalan. Kalau catatannya tidak ada, responnya adalah error 404, dan handler tidak pernah dipanggil."),
 ("b5_9", "Untuk validasi, kita membuat struct StoreNote. Aturannya ditulis sebagai atribut, misalnya required dan max length dua ratus lima puluh lima."),
 ("b5_10", "Perhatikan baris validate anyone. Di Laravel Rust, setiap masukan wajib menyatakan siapa yang boleh mengirimnya. Tanpa baris ini, kodenya tidak bisa dikompilasi. Kita coba hapus sebentar supaya kamu melihat sendiri pesan error-nya."),
 ("b5_11", "Handler store menerima Valid StoreNote. Kalau data tidak lolos, Laravel menjawab dengan error 422 sebelum handler berjalan. Kalau lolos, makro create menyimpan catatan baru."),
 ("b5_12", "Handler baru juga didaftarkan di berkas mod rs folder handlers."),
 ("b5_13", "Di Go, route ditulis di routes api go dengan route titik Get dan route titik Post. Huruf besarnya bukan gaya-gayaan, karena di Go, huruf besar di awal nama menandakan fungsi itu boleh dipakai dari package lain."),
 ("b5_14", "Handler Index memanggil model Query Note, lalu Get. Hasilnya ada dua, yaitu data dan error. Kalau error tidak sama dengan nil, kita mengembalikan web Fail. Pola ini akan sangat sering kamu lihat di Go."),
 ("b5_15", "Handler Show memakai model FromRoute untuk mencari catatan dari parameter note. Kalau catatannya tidak ketemu, error-nya otomatis menjadi 404."),
 ("b5_16", "Untuk validasi, struct StoreNote diberi method Rules. Setiap aturan menunjuk ke field-nya dengan tanda ampersand, sehingga salah ketik nama field langsung ditolak oleh compiler."),
 ("b5_17", "Handler Store memanggil r Validate StoreNote. Kalau gagal, web Fail mengubah error itu menjadi response 422. Kalau berhasil, model Create menyimpan catatan baru."),
 ("b5_18", "Sekarang bandingkan tiga gaya menangani error. PHP memakai exception yang dilempar ke atas tanpa terlihat di kode. Rust memakai Result dengan tanda tanya. Go memakai nilai error yang diperiksa satu per satu. Ketiganya berakhir sama, yaitu response error yang rapi."),
 ("b5_19", "Kalau dihitung, kode yang kita ketik di bab ini berjumlah dua puluh satu baris di PHP, dua puluh tujuh baris di Rust, dan tiga puluh sembilan baris di Go. Go paling panjang, karena setiap kemungkinan error kita periksa sendiri dengan if err tidak sama dengan nil."),
 ("b6_1", "Saatnya mencoba. Kita kirim request yang sama dengan curl ke ketiga aplikasi, satu per satu."),
 ("b6_2", "Pertama, kita tambahkan satu catatan dengan judul dan isi yang benar. Ketiganya menyimpan catatan dan mengembalikannya sebagai JSON."),
 ("b6_3", "Perhatikan kode status-nya. PHP otomatis menjawab 201 Created karena modelnya baru dibuat, sedangkan Rust dan Go menjawab 200 OK, kecuali status-nya kita tulis sendiri."),
 ("b6_4", "Kedua, kita minta daftar semua catatan. Bentuk JSON-nya sama persis di ketiganya, termasuk format tanggal created at."),
 ("b6_5", "Ketiga, kita kirim catatan tanpa judul. Ketiganya menolak dengan status 422, lalu menjelaskan field mana yang salah."),
 ("b6_6", "Keempat, kita minta catatan nomor sembilan ratus sembilan puluh sembilan, yang tidak ada. Ketiganya menjawab 404."),
 ("b6_7", "Kelima, bagaimana kalau id-nya bukan angka, misalnya huruf a b c? Ketiganya tetap menjawab dengan error 404. Bedanya ada di isi pesannya. PHP menyebut model Note tidak ditemukan, Go menyebut tidak ada baris yang cocok di tabel notes, sedangkan Rust hanya menulis Not Found."),
 ("b6_8", "Sekarang kita uji siklus ubah, simpan, dan jalankan. Kita ubah satu baris pesan, lalu simpan berkasnya. Coba tebak dulu, berapa detik setiap versi siap lagi?"),
 ("b6_9", "PHP langsung siap tanpa menunggu. Go siap dalam sekitar enam detik. Rust siap dalam sekitar empat belas detik. Inilah harga pemeriksaan ketat saat kompilasi, karena setiap perubahan kecil membuat programnya harus dikompilasi ulang."),
 ("b7_1", "Di video sebelumnya, kita membahas klaim delapan belas kali lebih cepat dan hasil uji ulang dari orang lain. Sekarang kita mengukur sendiri di laptop yang sama."),
 ("b7_2", "Agar adil, versi PHP dijalankan dengan RoadRunner dan worker Octane, karena FrankenPHP, yang dipakai pada uji resmi Laravel, belum tersedia untuk Windows. Versi Rust dan Go dibangun dalam mode release. Ingat, ini hanya satu laptop dan satu jenis request, bukan benchmark resmi."),
 ("b7_3", "Pertama, waktu membangun versi release. Rust membutuhkan empat menit sembilan detik, Go membutuhkan satu menit tiga puluh tujuh detik, sedangkan PHP tidak perlu dikompilasi."),
 ("b7_4", "Kedua, ukuran yang harus dikirim ke server. Binary Rust berukuran sekitar empat puluh dua megabyte, binary Go sekitar lima puluh satu megabyte, sedangkan PHP perlu seluruh kode sumber beserta folder vendor sebesar sekitar empat puluh lima megabyte."),
 ("b7_5", "Ketiga, memori saat aplikasi diam. Rust memakai sekitar tiga puluh empat megabyte, sedangkan Go hanya sekitar dua puluh tiga megabyte. PHP dengan enam belas worker memakai sekitar lima ratus megabyte, karena setiap worker adalah proses PHP tersendiri."),
 ("b7_6", "Keempat, jumlah request per detik saat kita meminta daftar catatan selama sepuluh detik. Go melayani sekitar enam belas ribu enam ratus request per detik, sedangkan Rust sekitar tiga belas ribu. PHP dengan RoadRunner melayani sekitar seribu delapan ratus request per detik."),
 ("b7_7", "Hasilnya mungkin mengejutkan, karena di laptop ini Go justru lebih cepat daripada Rust, walaupun waktu tunggu terlama di Rust lebih stabil. PHP tertinggal sekitar tujuh sampai sembilan kali, jauh dari klaim delapan belas kali, tetapi tetap selisih yang nyata. Ingat, ini hanya satu laptop Windows, dan di sini PHP tidak bisa memakai FrankenPHP."),
 ("b8_1", "Perbedaan terakhir terasa saat aplikasi dipasang di server. Untuk PHP, server butuh PHP, Composer, dan seluruh kode sumber, ditambah web server seperti Nginx dengan PHP FPM, atau Octane."),
 ("b8_2", "Untuk Rust dan Go, hasil akhirnya satu berkas binary. Migration ikut di dalamnya, dan di Go, view juga ikut tertanam. Server cukup menjalankan berkas itu dari folder yang berisi public dan storage."),
 ("b8_3", "Sebelum deploy, pastikan APP ENV bernilai production dan APP DEBUG bernilai false di ketiganya. Kalau debug masih menyala, halaman error bisa memperlihatkan isi kesalahan kepada siapa pun."),
 ("b8_4", "Lalu bagaimana dengan ekosistemnya? Laravel PHP sudah berumur lebih dari empat belas tahun, dengan ribuan paket Composer, tutorial, dan lowongan kerja. Laravel Rust dan Laravel Go baru berumur beberapa hari, dan masih beta."),
 ("b8_5", "Menariknya, panduan upgrade versi Rust dan Go memang dirancang untuk dikerjakan oleh agen AI, lewat berkas upgrade yang ikut di dalam paketnya. Ini tanda bahwa cara menulis kodenya masih akan berubah."),
 ("b8_6", "Jadi, kapan memilih yang mana? Pilih Laravel PHP kalau kamu baru belajar membuat web, mengerjakan proyek sekolah atau usaha kecil, dan butuh hosting yang murah serta paket yang lengkap."),
 ("b8_7", "Pilih Laravel Go kalau kamu ingin aplikasi yang dikirim sebagai satu berkas, kompilasi yang cepat, dan bahasa yang aturannya sedikit sehingga cepat dipelajari."),
 ("b8_8", "Pilih Laravel Rust kalau aplikasimu sangat sensitif terhadap kecepatan dan kesalahan, dan kamu siap belajar aturan Rust yang ketat, misalnya ownership."),
 ("b8_9", "Untuk saat ini, karena Rust dan Go masih dalam versi beta, pakailah keduanya untuk belajar dan proyek percobaan dulu, sambil menunggu versi satu titik nol."),
 ("b8_10", "Sebagai latihan, coba tambahkan route untuk menghapus catatan di ketiga versi, lalu bandingkan sendiri kodenya. Semua kode dari video ini ada di repo GitHub yang alamatnya tampil di layar."),
 ("b8_11", "Naskah dan animasi video ini dibuat dengan bantuan AI. Semua perintah dan kode dijalankan sungguhan, lalu diperiksa sebelum direkam."),
]
# pelafalan untuk TTS (teks layar tetap seperti naskah)
UCAP = [(r"\bPHP FPM\b", "PHP F P M"), (r"\bFrankenPHP\b", "Franken PHP"), (r"\bRoadRunner\b", "Road Runner"),
        (r"\bAPI\b", "A P I"), (r"\bCLI\b", "C L I"), (r"\b[Ss][Qq][Ll]ite\b", "S Q Lite"), (r"\bPostgreSQL\b", "Postgres"),
        (r"\bJSON\b|\bJson\b", "Jason"), (r"\bURL\b", "U R L"), (r"\bWSL\b", "W S L"), (r"\bLTS\b", "L T S"),
        (r"\bAPP KEY\b", "app key"), (r"\bAPP DEBUG\b", "app debug"), (r"\bAPP ENV\b", "app env"), (r"\bDATABASE URL\b", "database U R L"),
        (r"\bStoreNote\b", "Store Note"), (r"\bNoteController\b", "Note Controller"), (r"\bFromRoute\b", "From Route"),
        (r"\bcreateNotesTable\b", "create Notes Table"), (r"\bNode\.js\b", "Node J S"), (r"\bNginx\b", "Engine X"),
        (r"\bCargo toml\b", "Cargo T O M L"), (r"\brustup\b", "rust up"), (r"\bgoroutine\b", "go routine"), (r"\basync\b", "ei sink"),
        (r"\bsrc\b", "S R C"), (r"\brs\b", "R S"), (r"\bapi\b", "A P I"), (r"\bVite\b", "Vit"),
        (r"\bid-nya\b", "I D-nya"), (r"\bid\b", "I D"), (r"\b404\b", "empat nol empat"), (r"\b422\b", "empat dua dua"),
        (r"\b201 Created\b", "dua nol satu Created"), (r"\b200 OK\b", "dua ratus O K")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d17_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
# jeda "pikirkan dulu" 4 detik
for k in ("b2_14", "b6_8"):
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], 4.0)
# tambahan jeda (detik) supaya ketikan/klip di layar selesai + sempat dibaca; zoom 0 = kamera diam untuk terminal/editor
EXTRA = {"b2_9": 1.5, "b2_13": 2.0, "b3_8": 2.5, "b3_10": 2.0, "b3_11": 1.0, "b3_13": 1.0, "b3_14": 1.5, "b3_15": 2.5, "b4_2": 2.0, "b4_3": 1.5, "b4_8": 2.5, "b4_9": 2.0, "b4_10": 1.0, "b4_11": 1.0, "b4_12": 3.0, "b5_3": 3.0, "b5_4": 1.0, "b5_5": 1.5, "b5_7": 1.0, "b5_9": 1.5, "b5_10": 4.0, "b5_11": 1.0, "b5_13": 1.0, "b5_14": 1.5, "b5_15": 1.0, "b5_16": 2.0, "b5_17": 2.0, "b6_2": 3.0, "b6_4": 2.0, "b6_5": 2.0, "b6_6": 1.5, "b7_2": 1.0, "b8_3": 1.0}
DIAM = {"b3_6", "b3_8", "b3_10", "b3_11", "b3_13", "b3_14", "b3_15", "b3_18", "b4_2", "b4_3", "b4_4", "b4_5", "b4_8", "b4_9", "b4_10", "b4_11", "b4_12"} | {"b5_%d" % i for i in range(2, 18)} | {"b6_%d" % i for i in range(2, 8)} | {"b7_%d" % i for i in range(2, 8)} | {"b8_3", "b8_10"}
for b in beats:
    if b["id"] in EXTRA: b["hold"] = round(b["hold"] + EXTRA[b["id"]], 2)
    if b["id"] in DIAM: b["zoom"] = 0
beats[-1].update(hold=20.0, noCam=True)
d = {"episode": "D17", "title": "Laravel PHP vs Laravel Rust vs Laravel Go: Kita Pasang Ketiganya dan Menulis Aplikasi yang Sama",
     "kind": "dokumenter", "label": "Tutorial · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "obs.js", "aset.js", "kit17.js", "data17.js"] + ["bab%d.js" % i for i in range(9)] + ["kartu.js", "sfx.js"],
     "parts": {"D17": {"segs": list(range(9))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(["misteri", "hangat", "hangat", "hangat", "hangat", "hangat", "tegang", "tegang", "hangat"])}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
