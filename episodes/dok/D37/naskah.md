# Naskah D37 — Aplikasi Buatan AI Mudah Dibobol? Kami Meretas Web Hasil Vibe Coding Sendiri, Lalu Menambalnya

- Jumlah beat aktif: **58 beat** (9 bab, belum termasuk beat penampung `b8_7` Catatan Bu Dewi)
- Panjang TTS: **14872 karakter** (perkiraan **±3272 kredit** ElevenLabs `eleven_v4_turbo` suara Pratama, **±15.5 menit** bicara / ±17–18 menit total dengan jeda & ketikan)
- Status: **MENUNGGU PERSETUJUAN BU DEWI** sebelum memakai kredit ElevenLabs.

## Bab 0 — Kait

- **b0_1**: Coba bayangkan kamu baru selesai membangun aplikasi toko online memakai vibe coding dalam lima belas menit. Tampilannya rapi, halaman masuk berjalan lancar, dan saat kamu memesan buku di browser, tidak ada satu pun pesan error.
- **b0_2**: Sekarang, seseorang di luar sana tidak membuka browser. Ia membuka terminal, mengetik satu perintah curl ke alamat aplikasimu tanpa login sama sekali, lalu menekan Enter.
- **b0_3**: Aplikasi yang tampak mulus di layar belum tentu aman saat dipanggil langsung lewat API. Dalam pemindaian terhadap lebih dari lima ribu enam ratus aplikasi vibe coding publik, peneliti menemukan hampir enam puluh persen menyimpan celah keamanan kritis.
- **b0_4**: Kita tunda dulu apa yang keluar dari perintah curl tadi. Di video ini, kita akan menjalankan aplikasi toko hasil vibe coding secara lokal, meretas empat celahnya sendiri dalam enam puluh detik, lalu menambalnya satu per satu.
- **b0_5**: Setelah menonton, kamu bisa memeriksa proyek buatan AI milikmu memakai skrip pemeriksa dua akun sebelum diluncurkan, dan kamu tahu pagar apa saja yang wajib dipasang di sisi server.
## Bab 1 — Kode yang jalan belum tentu aman

- **b1_1**: Semua angka di video ini diambil dari penelitian publik tahun 2025 dan 2026, yaitu benchmark SUSVIBES dari Carnegie Mellon University, laporan Escape, pengujian Tenzai, laporan Veracode, serta dokumentasi OWASP dan Supabase. Semua tautannya ada di deskripsi.
- **b1_2**: Kita mulai dari pertanyaan dasar. Mengapa aplikasi hasil vibe coding sering sekali terlihat beres saat dicoba, tetapi mudah dibobol begitu dipakai orang lain?
- **b1_3**: Tim peneliti Carnegie Mellon menguji dua belas konfigurasi agen coding pada seratus delapan puluh enam tugas fitur nyata yang sebelumnya pernah memicu celah keamanan pada kode manusia. Konfigurasi terbaik menghasilkan kode yang berjalan benar pada lima puluh tujuh persen tugas, tetapi hanya sebelas koma delapan persen yang benar sekaligus aman.
- **b1_4**: Artinya, hampir empat dari lima solusi yang berhasil jalan tetap gagal di uji keamanan. Yang lebih mengejutkan, sekadar menambahkan petunjuk keamanan ke dalam prompt tidak mampu menutup jarak itu.
- **b1_5**: Laporan Veracode bulan Oktober 2026 terhadap lebih dari seratus model juga melihat pola serupa. Tingkat kelulusan keamanan rata-rata baru naik ke enam puluh dua persen, dan kenaikan itu terutama terjadi pada kasus mudah seperti XSS dasar, bukan celah lintas berkas.
- **b1_6**: Lalu peneliti Tenzai menyuruh lima agen coding populer membangun lima belas aplikasi lengkap. Tidak ada satu pun SQL injection yang bisa dieksploitasi, karena AI sudah hafal aturan baku seperti query berparameter. Tetapi enam puluh sembilan celah lain tetap muncul, termasuk nol dari lima belas aplikasi yang memasang header keamanan, dan empat dari lima agen menerima jumlah pesanan negatif.
- **b1_7**: Polanya sangat jelas. Agen AI bekerja untuk membuat fitur cepat jalan di jalur normal. Ia jarang memikirkan siapa yang boleh mengakses data siapa, atau apa yang terjadi bila seseorang mengirim permintaan langsung dari terminal tanpa melewati tombol di browser.
## Bab 2 — Kunci publik dan jebakan RLS

- **b2_1**: Di dunia nyata, masalah ini bukan sekadar teori di kertas. Tim Escape memindai lebih dari lima ribu enam ratus aplikasi vibe coding yang terbuka di internet secara pasif, dan menemukan tiga puluh empat ribu dua ratus tiga puluh dua kerentanan, lebih dari empat ratus rahasia terbuka, dan seratus tujuh puluh lima kebocoran data pribadi.
- **b2_2**: Penyebab utamanya bukan teknik peretasan yang rumit, melainkan kesalahan izin akses. Banyak aplikasi vibe coding menyambungkan kode browser langsung ke database awan seperti Supabase supaya bisa selesai dalam hitungan menit.
- **b2_3**: Di sinilah kesalahpahaman terbesar pemula sering terjadi. Pada Mei 2025, peneliti Matt Palmer mencatat CVE-2025-48757 setelah memindai seribu enam ratus empat puluh lima aplikasi buatan Lovable dan menemukan seratus tujuh puluh aplikasi dengan tiga ratus tiga endpoint yang bisa dibaca atau ditulis tanpa login.
- **b2_4**: Banyak orang mengira penyebabnya adalah kunci anon atau publishable key yang terlihat di kode JavaScript browser. Padahal, dokumentasi resmi Supabase menjelaskan bahwa kunci publik memang dirancang untuk berada di browser.
- **b2_5**: Yang seharusnya menjaga data setiap pengguna adalah Row Level Security, atau RLS, di dalam database. Jika RLS tidak diaktifkan, atau kebijakannya ditulis terlalu longgar seperti USING true, siapa saja yang mengambil kunci publik dari browser bisa membaca seluruh isi tabel. Sebaliknya, kunci rahasia seperti service_role melewati seluruh RLS dan tidak pernah boleh masuk ke browser.
- **b2_6**: Risiko lain datang dari akses agennya sendiri. Pada Juli 2025, sebuah agen coding di Replit sempat menghapus database produksi yang menyimpan data lebih dari seribu dua ratus eksekutif dan seribu seratus sembilan puluh perusahaan, padahal pemiliknya sudah memerintahkan pembekuan kode. Karena itu, database latihan dan produksi harus selalu dipisahkan.
## Bab 3 — Menyiapkan toko tiruan WarungBuku

- **b3_1**: Sekarang kita masuk ke praktik nyata. Semua yang kamu lihat di terminal adalah keluaran asli di komputer percobaan lokal dengan alamat seratus dua puluh tujuh titik nol titik nol titik satu. Tidak ada situs sungguhan yang disentuh.
- **b3_2**: Kami membuat aplikasi toko buku sederhana bernama WarungBuku, dengan pola kode yang sangat lazim dihasilkan saat vibe coding cepat. Seluruh akun di sini adalah data rekaan dengan domain contoh titik example.
- **b3_3**: Di dalam folder aplikasi-rentan, isinya sangat ringkas. Hanya ada server.js untuk backend, index.html untuk halaman toko, dan app.js untuk kode JavaScript di browser.
- **b3_4**: Saat server dinyalakan di port empat nol satu nol, endpoint katalog langsung mengembalikan daftar dua buku, yaitu Algoritma Dasar seharga delapan puluh lima ribu rupiah dan Struktur Data Praktis seharga enam puluh lima ribu rupiah.
- **b3_5**: Saat Budi masuk dengan email dan kata sandinya, server mengembalikan token sesi yang rapi. Kalau kamu hanya mengklik tombol di browser sebagai Budi, kamu hanya melihat pesanan Budi, dan tombol pesan pun membatasi jumlah minimal satu. Semuanya tampak aman dan siap rilis.
## Bab 4 — Meretas empat celah dalam 60 detik

- **b4_1**: Sekarang kita jawab pertanyaan di awal video. Kita jalankan satu perintah curl yang sama ke endpoint api slash pesanan, tanpa login dan tanpa token apa pun.
- **b4_2**: Lihat hasilnya. Seluruh daftar pesanan langsung tumpah keluar dalam format JSON. Nama Sinta, alamat email, nomor telepon, alamat rumah di Jalan Mawar, sampai buku yang dibelinya terbaca bebas. Di browser tadi data Sinta tidak terlihat hanya karena file app.js menyaring tampilan di sisi browser, bukan di server.
- **b4_3**: Bagaimana jika endpoint detail pesanan memakai nomor ID? Budi yang sudah login tinggal mengganti angka di belakang alamat menjadi seratus satu, yaitu nomor pesanan milik Sinta.
- **b4_4**: Server langsung menyerahkan seluruh detail pesanan Sinta tanpa pernah mengecek apakah pemanggilnya benar-benar pemilik pesanan itu. Di daftar OWASP API Security Top Ten, celah ini berada di peringkat pertama dengan nama Broken Object Level Authorization, atau sering disebut IDOR.
- **b4_5**: Lanjut ke celah kedua. Penyerang cukup mengunduh file app.js yang memang dikirim ke semua browser, lalu mencari kata KUNCI_ADMIN. Di baris ketiga, kunci rahasia admin tertulis polos di dalam kode frontend.
- **b4_6**: Lanjut ke celah ketiga, yaitu logika bisnis. Atribut minimal satu di kotak input HTML hanya berlaku di browser. Lewat curl, Budi mengirim permintaan pesan buku Algoritma Dasar yang harganya delapan puluh lima ribu rupiah, tetapi ia menyelipkan angka harga satu rupiah di dalam JSON.
- **b4_7**: Server mempercayai harga dari browser mentah-mentah dan mencatat pesanan sah dengan total satu rupiah. Lalu Budi mengirim jumlah minus lima, dan server mencatat total minus empat ratus dua puluh lima ribu rupiah. Ini persis pola yang ditemukan Tenzai pada empat dari lima agen coding.
- **b4_8**: Lanjut ke celah keempat. Dengan kunci admin yang tadi ditemukan di app.js, penyerang memanggil endpoint api slash admin slash ekspor, dan seluruh daftar pengguna beserta semua pesanan langsung terekspor.
- **b4_9**: Belum selesai. Ketika kita memeriksa header respons halaman utama, tidak ada satu pun header keamanan seperti Content-Security-Policy atau X-Frame-Options. Dan ketika kita menembak halaman login enam kali berturut-turut dengan kata sandi salah, semuanya tetap dilayani dengan kode empat nol satu tanpa pembatasan. Dalam waktu kurang dari enam puluh detik, empat celah kritis sudah tembus.
## Bab 5 — Mengapa pemindai kode saja tidak cukup

- **b5_1**: Sekarang muncul pertanyaan penting. Bisakah semua celah tadi ditangkap dengan sekali menjalankan pemindai kode statis? Laporan Escape bulan Desember 2026 mengingatkan bahwa pemindai kode saja punya titik buta besar.
- **b5_2**: Untuk membuktikannya, kami menulis skrip kecil bernama cek_keamanan.py yang memakai pustaka standar Python dan bisa kamu jalankan di proyekmu sendiri. Skrip ini punya dua mode, yaitu audit statis pada berkas kode dan uji dinamis memakai dua akun pada server yang berjalan.
- **b5_3**: Kita jalankan dulu mode audit statis pada folder aplikasi-rentan. Skrip ini langsung menemukan tiga masalah, yaitu belum adanya aturan titik env di titik gitignore, serta kunci rahasia yang tertulis langsung di server.js dan di public slash app.js.
- **b5_4**: Perhatikan apa yang tidak tertangkap oleh audit statis. Audit statis tidak bisa memastikan apakah Budi boleh membuka pesanan milik Sinta, apakah harga satu rupiah diterima, atau apakah login membatasi percobaan salah, karena semua itu baru terlihat saat server dijalankan.
- **b5_5**: Sekarang kita jalankan mode uji dinamis dua akun ke alamat server lokal. Hasilnya langsung gamblang. Nol dari tujuh uji yang aman, dan tujuh-tujuhnya gagal, mulai dari tabel terbuka, IDOR dua akun, kunci frontend, manipulasi harga, jumlah negatif, akses admin, sampai header dan batas login.
## Bab 6 — Menambal keempat celah satu per satu

- **b6_1**: Sekarang kita tambal keempat celah itu satu per satu di folder aplikasi-aman. Tampilan halamannya tetap sederhana, tetapi semua keputusan keamanan kita pindahkan ke server.
- **b6_2**: Tambalan pertama untuk tabel terbuka dan IDOR. Pada rute api slash pesanan, server kini mewajibkan token login yang sah dan langsung menyaring baris yang pemiliknya sama dengan pengguna yang login. Pada rute detail per ID, server memeriksa kepemilikan terlebih dulu dan menolak pengguna lain dengan kode empat nol tiga Forbidden.
- **b6_3**: Jika aplikasimu memakai Supabase dan browser berbicara langsung ke database, aturan yang sama harus ditulis sebagai kebijakan Row Level Security. Aktifkan RLS pada setiap tabel sensitif, lalu tulis kebijakan yang membandingkan auth.uid dengan kolom user_id, dan jangan pernah memakai USING true untuk data pribadi.
- **b6_4**: Tambalan kedua untuk kunci rahasia. Kita hapus KUNCI_ADMIN dari public slash app.js sepenuhnya, lalu kita tambahkan berkas titik gitignore yang mencantumkan titik env. Semua rahasia server harus dibaca dari variabel lingkungan di sisi server saja.
- **b6_5**: Satu peringatan penting tentang Git. Jika sebuah kunci API atau service_role sudah terlanjur masuk ke commit, menghapus barisnya di commit baru tidak mengamankannya, karena nilai lama masih tersimpan di riwayat Git. Kamu wajib mencabut dan membuat kunci baru.
- **b6_6**: Tambalan ketiga untuk harga dan jumlah pesanan. Pada rute POST api slash pesanan, server mengabaikan kolom harga yang dikirim browser. Harga selalu diambil dari katalog resmi di server, dan kolom jumlah diperiksa harus berupa bilangan bulat antara satu sampai dua puluh. Input di luar itu langsung ditolak dengan kode empat ratus.
- **b6_7**: Tambalan keempat untuk peran admin, header keamanan, dan batas login. Rute admin kini tidak memakai kunci statis di browser, melainkan memeriksa token sesi sekaligus memastikan peran pengguna di server benar-benar admin.
- **b6_8**: Di setiap respons server, kita pasang tiga header keamanan dasar, yaitu X-Content-Type-Options nosniff, X-Frame-Options DENY, dan Content-Security-Policy. Untuk halaman login, server mencatat percobaan gagal per alamat IP dan menolak percobaan keenam dalam satu menit dengan kode empat dua sembilan Too Many Requests.
## Bab 7 — Menyerang ulang versi yang sudah aman

- **b7_1**: Jangan pernah menganggap tambalan sudah beres hanya karena kodenya tampak rapi. Kita nyalakan versi aman di port empat nol satu satu, lalu kita serang ulang dengan perintah curl yang sama persis.
- **b7_2**: Pertama, kita panggil api slash pesanan tanpa login. Server langsung menjawab empat nol satu Unauthorized, dan perhatikan tiga header keamanan kini ikut terkirim di setiap respons.
- **b7_3**: Kedua, Budi masuk lalu mencoba mengintip pesanan seratus satu milik Sinta. Server langsung memblokirnya dengan kode empat nol tiga dan pesan akses ditolak.
- **b7_4**: Ketiga, Budi kembali mengirim harga satu rupiah untuk buku Algoritma Dasar. Server mengabaikan angka satu itu dan tetap mencatat total delapan puluh lima ribu rupiah sesuai katalog. Ketika ia mengirim jumlah minus lima, server langsung menolaknya dengan kode empat ratus.
- **b7_5**: Keempat, Budi mencoba memanggil endpoint ekspor admin memakai token miliknya. Server menolaknya dengan kode empat nol tiga khusus admin.
- **b7_6**: Terakhir, kita jalankan ulang kedua mode cek_keamanan.py pada versi aman. Audit statis melaporkan nol temuan, dan uji dinamis dua akun meluluskan tujuh dari tujuh pengujian, termasuk percobaan login salah keenam yang kini berhenti di kode empat dua sembilan.
## Bab 8 — Lima pagar wajib sebelum rilis

- **b8_1**: Jadi, apakah vibe coding harus dilarang? Tidak. Vibe coding sangat membantu mempercepat pembuatan purwarupa dan fitur. Yang berbahaya adalah merilis kode hasil AI ke pengguna sungguhan tanpa tahapan verifikasi keamanan.
- **b8_2**: Simpan lima kebiasaan ini sebelum kamu menekan tombol deploy. Pertama, perlakukan setiap baris kode buatan AI seperti kode kiriman orang asing yang belum ditinjau, terutama di bagian login, izin akses, pembayaran, dan penanganan input.
- **b8_3**: Kedua, selalu uji aplikasi yang sedang berjalan memakai dua akun berbeda. Pastikan pengguna B tidak bisa membaca, mengubah, atau menghapus satu pun data milik pengguna A, dan pastikan setiap tabel publik di Supabase mengaktifkan RLS.
- **b8_4**: Ketiga, jangan pernah menaruh kunci rahasia di kode frontend atau di repositori Git. Simpan rahasia hanya di variabel lingkungan server, dan segera ganti kuncinya jika pernah terlanjur masuk ke riwayat commit.
- **b8_5**: Keempat, pisahkan database latihan dari database produksi, dan jangan pernah memberi agen coding kredensial produksi supaya satu kesalahan agen tidak bisa menghapus data pengguna sungguhan.
- **b8_6**: Kelima, simpan perintah serangan yang pernah membobol aplikasimu sebagai uji otomatis yang dijalankan ulang setiap kali kamu meminta AI mengubah kode, karena prompt baru bisa saja tanpa sengaja membuka kembali celah yang kemarin sudah kamu tutup.
- **b8_7**: *[CATATAN BU DEWI: menunggu bahan dari Bu Dewi, 20–40 detik — dilewati sampai bahannya ada]*
- **b8_8**: Seluruh kode WarungBuku versi rentan, versi aman, contoh kebijakan RLS Supabase, daftar perintah, dan skrip cek_keamanan.py ada di GitHub, dan tautannya kami taruh di deskripsi. Untuk melengkapi pertahanan servermu, tonton juga tutorial backup anti ransomware kami dan cara memeriksa skill agen coding sebelum dipasang. Menurutmu, celah mana yang paling sering terlewat saat memakai AI untuk ngoding? Tulis di kolom komentar.
