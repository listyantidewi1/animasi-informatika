# Naskah ON13 Kandang Kecil

## 0. Kait

Ada sepuluh bebek, dan setiap bebek punya petak favorit di pekarangan. Pak Dengklek ingin membangun satu kandang yang memuat semua petak favorit itu, tetapi pagarnya harus sependek mungkin. Berapa panjang pagar paling pendek yang ia butuhkan?

## 1. Soal · Kandang Kecil

Pak Dengklek punya pekarangan yang luas, dan pekarangan itu terbagi menjadi petak-petak berukuran satu kali satu satuan. Setiap bebek punya satu petak favorit, dan tidak ada dua bebek yang punya petak favorit yang sama.

Pak Dengklek ingin membangun sebuah kandang, sehingga semua petak favorit berada di dalam kandang. Pagar kandang harus mengikuti garis petak, yaitu mendatar atau tegak, dan pagarnya tidak boleh saling bersilangan.

Ini adalah contoh kandang untuk sepuluh bebek. Bentuknya berliku, dan kelilingnya empat puluh dua satuan. Keliling adalah panjang seluruh pagar yang mengelilingi kandang.

Karena pagar itu mahal, Pak Dengklek ingin membangun kandang yang kelilingnya sekecil mungkin.

## 2. Soal 11 · Keliling paling kecil

Soal nomor sebelas. Ada sepuluh bebek dengan petak favorit seperti di gambar ini. Berapa satuan keliling kandang paling kecil yang mungkin?

Coba hitung sendiri dulu. Pause videonya kalau perlu.

Pertama, perhatikan bebek yang posisinya paling pinggir. Dari bebek paling kiri sampai bebek paling kanan, ada tujuh kolom petak. Dari bebek paling atas sampai bebek paling bawah, ada tujuh baris petak.

Sekarang, bayangkan kita berjalan menyusuri pagar sampai kembali ke titik awal. Kita pasti berjalan dari sisi paling kiri ke sisi paling kanan, lalu kembali lagi. Jadi, pagar mendatarnya paling sedikit dua kali tujuh, yaitu empat belas satuan.

Dengan alasan yang sama, pagar tegaknya juga paling sedikit empat belas satuan. Artinya, keliling kandang tidak mungkin kurang dari dua puluh delapan satuan.

Kandang berbentuk persegi tujuh kali tujuh punya keliling tepat dua puluh delapan, dan semua bebek ada di dalamnya. Jadi, kandang berliku pada contoh tadi justru lebih boros. Jawaban soal sebelas adalah dua puluh delapan.

## 3. Soal 12 · Bebek ketiga

Soal nomor dua belas. Sekarang, Pak Dengklek punya tiga bebek, tetapi kita hanya tahu petak favorit dua bebek, seperti di gambar ini. Keliling kandang paling kecilnya adalah enam belas satuan. Ada berapa kemungkinan petak favorit bebek ketiga?

Coba hitung sendiri dulu. Pause videonya kalau perlu.

Dari soal sebelas, kita tahu bahwa keliling paling kecil adalah dua kali lebar ditambah tinggi dari kotak terkecil yang memuat semua bebek. Dalam informatika, kotak ini disebut bounding box.

Keliling enam belas berarti lebar ditambah tinggi bounding box sama dengan delapan. Dua bebek yang sudah ada membuat bounding box selebar tiga dan setinggi dua. Jumlahnya baru lima, jadi bebek ketiga harus menambah tiga lagi.

Bebek ketiga bisa keluar ke kiri atau ke kanan sejauh tiga petak. Untuk itu, ada empat petak. Bebek ketiga juga bisa keluar ke atas atau ke bawah sejauh tiga petak, dan untuk itu ada enam petak.

Terakhir, bebek ketiga bisa keluar ke arah serong, misalnya satu petak ke samping dan dua petak ke atas. Di setiap pojok ada dua petak seperti itu, sehingga totalnya delapan petak.

Semua kemungkinan itu membentuk cincin bersegi delapan. Totalnya empat ditambah enam ditambah delapan, yaitu delapan belas petak. Jawaban soal dua belas adalah delapan belas.

## 4. Soal 13 · Luas paling kecil

Soal nomor tiga belas. Kesepuluh bebeknya sama seperti di soal sebelas. Pak Dengklek tetap ingin keliling paling kecil, tetapi sekarang ia juga ingin luas kandangnya sekecil mungkin. Luas adalah banyaknya petak di dalam kandang. Berapa luas paling kecil yang mungkin?

Coba hitung sendiri dulu. Pause videonya kalau perlu.

Kandang persegi tadi luasnya empat puluh sembilan petak, padahal banyak petak di pojoknya yang kosong. Bisakah kita membuang petak-petak itu tanpa menambah keliling?

Ternyata bisa, asalkan pojoknya dipotong berbentuk tangga. Saat satu pojok dipotong ke dalam, pagar mendatar dan pagar tegaknya hanya bergeser, sehingga panjang totalnya tetap sama.

Tetapi, kandang tidak boleh punya lekukan yang masuk lalu keluar lagi. Lekukan seperti itu membuat pagar berjalan bolak-balik, sehingga kelilingnya bertambah. Jadi, setiap baris dan setiap kolom kandang harus menyambung tanpa putus.

Aturannya sederhana. Sebuah petak boleh dibuang, kalau di salah satu pojoknya, yaitu daerah kiri atas, kanan atas, kiri bawah, atau kanan bawah dari petak itu, sama sekali tidak ada bebek.

Kita buang semua petak seperti itu dari keempat pojok. Yang tersisa adalah dua puluh tiga petak, dan kelilingnya tetap dua puluh delapan. Jawaban soal tiga belas adalah dua puluh tiga.

## 5. Konsep · Bounding box

Kotak terkecil yang memuat semua titik disebut bounding box, dan kotak ini dipakai di banyak tempat. Kamera HP memakainya untuk menandai wajah, dan game memakainya untuk memeriksa tabrakan dengan cepat.

Bentuk kandang di soal tiga belas disebut orthogonally convex, yaitu bentuk yang setiap baris dan setiap kolomnya tidak terputus. Bentuk seperti ini selalu punya keliling yang sama dengan bounding box-nya.

## 6. Penutup

Mari kita ulang ketiga jawabannya. Jawaban soal sebelas adalah dua puluh delapan. Jawaban soal dua belas adalah delapan belas. Jawaban soal tiga belas adalah dua puluh tiga.

Soal-soal ini berasal dari OSN-K Informatika tahun dua ribu dua puluh enam, nomor sebelas sampai tiga belas, yang berjudul Kandang Kecil. Terima kasih kepada Tim Olimpiade Komputer Indonesia yang telah menyusunnya.

Coba pikirkan, kalau ada bebek kesebelas yang petak favoritnya tepat di pojok kanan bawah bounding box, berapa luas kandang paling kecilnya sekarang? Tulis jawabanmu di kolom komentar. Sampai jumpa di soal berikutnya!
