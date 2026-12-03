# Naskah RS01–RS03

Ini naskah per beat untuk tiga episode pertama, siap Ibu sunting langsung di tabel. Semua kode dan pesan error di kolom Layar sudah saya jalankan dengan Rust 1.100.1 dan Python 3.13 di sini, jadi yang tampil di video sama dengan yang akan dilihat penonton. Belum ada kredit ElevenLabs yang dipakai.

## RS01 · Mengapa Programmer PHP Mulai Belajar Rust, dan Cara Memasangnya

**Judul YouTube:** Belajar Rust untuk Pemula: Mengapa Banyak Programmer Mulai Belajar Rust dan Cara Memasangnya. **Perkiraan:** 7 bab, 55 beat, 8.184 karakter narasi (±9,5 menit suara, ±12–13 menit dengan rekaman dan jeda), ±1.800 kredit Cahaya Turbo. **Prasyarat:** tidak ada; bisa diikuti oleh yang belum pernah memprogram.

| Beat | Narasi | Layar |
| --- | --- | --- |
| b0\_1 | Lihat dua program ini. Yang kiri ditulis dengan Python, yang kanan dengan Rust. Keduanya punya salah ketik yang sama, yaitu nama fungsi tampilkan yang kurang satu huruf, di bagian yang tidak pernah dijalankan. | Layar terbelah. Kiri: Kode A (Python), kanan: Kode B (Rust). Kata `tampilkn` di kedua sisi disorot oranye. |
| b0\_2 | Program Python di kiri tetap berjalan dengan tenang. Program Rust di kanan langsung ditolak, bahkan sebelum sempat dimulai. | Kiri: terminal `python3 kabar.py` mencetak "Kabar Kelas siap" (hijau). Kanan: `cargo run` mengeluarkan error E0425 (merah). |
| b0\_3 | Jadi, mana yang sebenarnya lebih menolongmu? Simpan dulu jawabanmu, karena kita akan kembali ke dua program ini nanti. | Tanda tanya besar di antara kedua sisi, lalu keduanya mengecil ke pojok. |
| b0\_4 | Rust kini dipakai di Windows, Android, dan Linux, dan framework web Laravel pun kini punya versi yang ditulis dengan Rust. Banyak orang mulai bertanya, apakah mereka perlu belajar Rust, dan dari mana memulainya. | Kartu berita digambar ulang: "Rust dipakai di Windows, Android, Linux, dan Laravel" (tanpa logo). Nama Laravel ditulis dengan huruf biasa. |
| b0\_5 | Setelah menonton video ini, kamu bisa memasang Rust di laptopmu, membuat proyek pertama dengan Cargo, lalu menjalankan dan membangun programmu sendiri. | Kartu janji: tiga centang muncul satu per satu. |
| b0\_6 | Ini episode pertama dari dua belas episode. Di sepanjang seri, kita membangun satu aplikasi bernama Kabar Kelas, tempat menulis kabar singkat untuk grup kelas. Kamu tidak perlu pengalaman memprogram sebelumnya. Kalau kamu pernah memakai bahasa lain, akan ada kotak kecil berisi padanannya. | Peta seri RS01–RS12 sebagai jalur; Kabar Kelas tumbuh dari kotak terminal kecil menjadi server. Label "Tanpa prasyarat". |
| bab1 |  | Kartu bab: "Bab 1 · Kenapa Rust berbeda dari PHP?" |
| b1\_1 | Pertama, apa itu program? Program adalah daftar perintah untuk komputer, dan bahasa pemrograman adalah cara kita menulis perintah itu dengan kata-kata yang bisa dibaca manusia. Supaya paham kenapa kedua program tadi diperlakukan berbeda, kita perlu melihat cara Python dan Rust menjalankan perintah itu. | Daftar perintah bergaya resep, lalu dua jalur kosong berlabel Python (ungu) dan Rust (oranye). |
| b1\_2 | Python adalah bahasa yang diinterpretasi, begitu juga PHP dan JavaScript. Setiap kali programnya dijalankan, Python membaca kodemu baris demi baris, lalu langsung mengerjakannya. | Animasi juru masak membaca resep satu baris, memasak, lalu membaca baris berikutnya. Label "diinterpretasi". |
| b1\_3 | Karena dibaca sambil dijalankan, baris yang tidak pernah dilewati juga tidak pernah benar-benar diperiksa. Itulah sebabnya salah ketik tadi bisa bersembunyi dengan aman. | Baris `tampilkn` di resep tidak pernah disentuh; juru masak melewatinya. |
| b1\_4 | Rust bekerja dengan cara lain. Sebelum program dijalankan, ada compiler yang memeriksa seluruh kodemu dari atas sampai bawah. | Bengkel: lembar rancangan masuk ke mesin pemeriksa berlabel "compiler". |
| b1\_5 | Kalau compiler menemukan kesalahan, program tidak dibuat sama sekali. Kalau semuanya benar, compiler mencetak sebuah file biner, yaitu program jadi yang bisa langsung dijalankan komputer. | Cabang dua: lampu merah menolak; lampu hijau mengeluarkan kotak logam berlabel "file biner". |
| b1\_6 | Cara kerja inilah yang disebut dikompilasi. Pemeriksaannya ketat dan kadang terasa cerewet, tetapi banyak kesalahan tertangkap sebelum aplikasimu dipakai orang lain. | Label "dikompilasi". Daftar kecil: salah ketik, salah tipe, data dipakai setelah dipindah (dua terakhir diberi label "episode berikutnya"). |
| b1\_7 | Inilah salah satu alasan Rust disukai. Dalam survei Stack Overflow tahun 2026, Rust menjadi bahasa yang paling dikagumi, dengan sekitar enam puluh tujuh persen penggunanya ingin terus memakainya. | Batang tunggal 67% berwarna oranye dengan sumber kecil "Stack Overflow Developer Survey 2026". |
| b1\_8 | Alasan lainnya adalah kecepatan dan pemakaian memori yang hemat, karena Rust tidak memerlukan mesin tambahan untuk membersihkan memori saat program berjalan. Cara Rust melakukannya akan kita bongkar di episode tiga dan empat. | Dua ikon: speedometer dan chip memori. Tautan kecil "RS03, RS04". |
| b1\_9 | Tetapi Rust bukan pengganti semua hal. Python dan PHP tetap lebih cepat untuk ditulis, misalnya untuk skrip kecil atau website sederhana. Rust bersinar saat kecepatan, keamanan memori, dan ketelitian benar-benar penting. | Neraca seimbang: Python dan PHP "cepat dibuat", Rust "cepat dijalankan, ketat diperiksa". |
| bab2 |  | Freeze ±2,5 detik, lalu kartu bab: "Bab 2 · Memasang Rust" |
| b2\_1 | Sekarang kita pasang Rust. Alat resminya bernama rustup, yang memasang compiler Rust sekaligus Cargo, yaitu alat untuk membuat dan menjalankan proyek. | Diagram: rustup memasang dua kotak, rustc dan cargo. |
| b2\_2 | Kalau kamu memakai Windows, buka situs rustup titik rs, lalu unduh file rustup-init titik exe. | Panduan bergambar Windows: browser generik dengan alamat rustup.rs, tombol unduh rustup-init.exe disorot. Label "Salin dari: rustup.rs". |
| b2\_3 | Jalankan file itu. Kalau pemasang memberi tahu bahwa alat build C++ dari Microsoft belum ada, pilih pilihan pertama supaya alat itu ikut dipasang otomatis. Proses ini bisa memakan waktu cukup lama, jadi biarkan sampai selesai. | Jendela konsol pemasang digambar ulang (teksnya dicocokkan dengan pemasang asli sebelum digambar), pilihan 1 disorot. |
| b2\_4 | Setelah itu, pemasang menanyakan cara pemasangan. Tekan Enter untuk memilih pemasangan bawaan. | Pilihan "1) Proceed with standard installation" disorot, tombol Enter berkedip. |
| b2\_5 | Kalau kamu memakai Linux atau macOS, cukup buka terminal dan tempel perintah ini, lalu tekan Enter dan pilih pemasangan bawaan. | Terminal Linux sungguhan: Kode C diketik pelan dengan label "Salin dari: github.com/listyantidewi1/kabar-kelas-rust/blob/rs01/PANDUAN.md". |
| b2\_6 | Setelah pemasangan selesai, tutup terminalmu dan buka terminal baru, supaya perintah yang baru dipasang bisa ditemukan. | Jendela terminal ditutup dan dibuka lagi. |
| b2\_7 | Sekarang ketik rustc spasi strip strip version. Kalau muncul nomor versi, compiler Rust sudah siap. | `rustc --version` → `rustc 1.100.1 (20ddd0171 2026-11-25)`. Tahan. |
| b2\_8 | Lakukan hal yang sama untuk Cargo dengan mengetik cargo spasi strip strip version. | `cargo --version` → nomor versi Cargo. Tahan. |
| b2\_9 | Terakhir, buka VS Code, masuk ke menu Extensions, lalu cari dan pasang ekstensi rust-analyzer. Ekstensi ini memberi warna pada kode, saran ketikan, dan tanda error langsung di editor. | Rekaman VS Code: panel Extensions, ketik rust-analyzer, tombol Install disorot. |
| bab3 |  | Freeze, lalu kartu bab: "Bab 3 · Proyek pertama dengan Cargo" |
| b3\_1 | Di Rust, setiap program disimpan dalam sebuah proyek, yaitu satu folder berisi kode dan pengaturannya. Proyek dibuat dan dijalankan oleh Cargo. | Kiri: `pip, npm, composer` (kotak kecil "Dari bahasa lain"). Kanan: `cargo new` (oranye). |
| b3\_2 | Buka terminal di folder tempat kamu biasa menyimpan proyek, lalu ketik cargo spasi new spasi kabar strip kelas. | Terminal: `cargo new kabar-kelas`, keluaran "Creating binary (application) `kabar-kelas` package". Tahan. |
| b3\_3 | Cargo baru saja membuat folder kabar-kelas lengkap dengan isinya. Buka folder itu di VS Code. | VS Code: File → Open Folder → kabar-kelas. Explorer menampilkan Cargo.toml, src/main.rs, .gitignore. |
| b3\_4 | Berkas pertama yang perlu kamu kenal adalah Cargo titik toml. Isinya adalah identitas proyek, yaitu nama proyek, versi, dan daftar paket tambahan yang dipakai. | Kode D (Cargo.toml) di kiri, kotak "Dari bahasa lain" (package.json, composer.json) di kanan; `name`, `version`, `[dependencies]` dipasangkan dengan garis. |
| b3\_5 | Baris edition menunjukkan aturan bahasa Rust yang dipakai. Proyek baru sekarang memakai edisi 2024. Bagian dependencies masih kosong karena kita belum memakai paket apa pun. | Sorot `edition = "2024"`, lalu `[dependencies]`. |
| b3\_6 | Sekarang buka folder src, lalu file main titik rs. Di sinilah kode programmu ditulis. | Explorer: src/main.rs dibuka. Kode "Hello, world!" bawaan. |
| b3\_7 | Fungsi main adalah pintu masuk program. Saat program dijalankan, Rust selalu memulai dari fungsi ini. Kode Rust tidak bisa ditulis begitu saja di luar fungsi. Apa itu fungsi akan kita bahas di episode dua. | Sorot `fn main()`. Kotak "Dari bahasa lain": Python dan PHP menjalankan file dari baris pertama. |
| b3\_8 | Perhatikan tanda seru pada println. Tanda itu berarti println adalah makro, semacam fungsi khusus yang ditulis ulang oleh compiler sebelum diperiksa. Untuk sekarang, cukup ingat bahwa println menuliskan teks ke layar, lalu pindah ke baris baru. | Sorot `println!`. Kotak "Dari bahasa lain" (print di Python, echo di PHP, console.log di JavaScript): `echo "...\n";` ≈ `println!("...");` |
| b3\_9 | Jalankan programnya dengan mengetik cargo spasi run di terminal. | Terminal panel bawah VS Code: `cargo run`. |
| b3\_10 | Cargo mengompilasi program, lalu langsung menjalankannya. Kalimat Hello, world muncul di baris terakhir. | Keluaran Compiling, Finished, Running, Hello, world! Baris terakhir disorot. Tahan. |
| b3\_11 | Sekarang kita ubah menjadi papan judul Kabar Kelas. Hapus baris Hello world, lalu ketik empat baris println ini. Jeda videonya kalau kamu perlu waktu untuk mengetik. | Kode E diketik pelan (≤1,3 kali) dengan label "Salin dari: github.com/listyantidewi1/kabar-kelas-rust/blob/rs01/src/main.rs". |
| b3\_12 | Simpan file, lalu jalankan lagi dengan cargo run. Papan judul Kabar Kelas sekarang tampil di terminal. | `cargo run` → papan judul empat baris. Tahan. |
| b3\_13 | Ada satu perintah lagi yang sering dipakai, yaitu cargo check. Perintah ini hanya memeriksa kode tanpa membuat program, sehingga hasilnya keluar lebih cepat saat kamu sedang menulis kode. | `cargo check` → "Checking kabar-kelas ... Finished". |
| bab4 |  | Freeze, lalu kartu bab: "Bab 4 · Membangun file biner" |
| b4\_1 | Saat kamu menjalankan cargo run, Cargo membuat versi debug. Versi ini cepat dibuat, tetapi belum dioptimalkan. | Explorer: folder target/debug dibuka. |
| b4\_2 | Untuk versi yang siap dibagikan, ketik cargo spasi build spasi strip strip release. | `cargo build --release` → "Finished `release` profile \[optimized\]". |
| b4\_3 | Hasilnya ada di folder target, lalu release. File bernama kabar-kelas itulah program jadi kita. Di Windows, namanya berakhiran titik exe. | Explorer: target/release/kabar-kelas disorot. Sisipan: kabar-kelas.exe (Windows). |
| b4\_4 | Jalankan file itu langsung dari terminal, tanpa Cargo. Papan judul yang sama muncul, karena kodenya sudah menjadi program yang berdiri sendiri. | `./target/release/kabar-kelas` → papan judul. Tahan. |
| b4\_5 | Ukurannya hanya ratusan kilobyte. Bandingkan dengan program Python atau PHP, yang selalu membutuhkan Python atau PHP terpasang di komputer yang menjalankannya. | `ls -lh` menampilkan ±435 KB. Diagram: file biner berdiri sendiri; file Python bersandar pada kotak "Python terpasang". |
| bab5 |  | Freeze, lalu kartu bab: "Bab 5 · Pikirkan dulu" |
| b5\_1 | Sekarang giliranmu berpikir. Kamu menyalin file hasil cargo build release ke laptop temanmu. Laptop itu memakai sistem operasi yang sama, tetapi belum pernah dipasangi Rust. Apakah programnya bisa dijalankan? Pikirkan dulu. | Kartu soal 1 dan hitung mundur 5 detik tanpa narasi. |
| b5\_2 | Jawabannya bisa. File biner sudah berisi semua yang dibutuhkan program. Yang perlu sama hanyalah sistem operasinya, karena file untuk Linux tidak bisa langsung dipakai di Windows. | Laptop teman menampilkan papan judul (hijau). Catatan kecil: Linux ≠ Windows. |
| b5\_3 | Soal kedua. Salah ketik berada di dalam fungsi yang tidak pernah dipanggil oleh main. Apakah Rust tetap menolak programnya? Pikirkan dulu. | Kartu soal 2 (potongan Kode B tanpa error) dan hitung mundur. |
| b5\_4 | Ya, Rust tetap menolaknya. Compiler memeriksa semua kode, termasuk bagian yang tidak pernah dijalankan. Inilah jawaban dari dua program di awal video. | Kembali ke layar terbelah b0\_1; sisi Rust diberi label "diperiksa sebelum jalan". |
| b5\_5 | Jadi, mana yang lebih menolongmu? Python membiarkan program berjalan, tetapi kesalahannya baru muncul ketika fungsi itu akhirnya dipanggil, mungkin saat aplikasimu sedang dipakai orang. Rust menangkap kesalahan itu di laptopmu, sebelum ada yang dirugikan. | Kiri: kesalahan meledak di layar pengguna (ilustrasi). Kanan: kesalahan berhenti di bengkel. |
| bab6 |  | Freeze, lalu kartu bab: "Bab 6 · Membaca pesan error" |
| b6\_1 | Pesan error Rust terkenal panjang, tetapi isinya sangat membantu. Mari kita sengaja membuat kesalahan. Hapus tanda kutip penutup di println terakhir. | Rekaman: tanda kutip sebelum tutup kurung dihapus; rust-analyzer memberi garis merah. |
| b6\_2 | Jalankan cargo run. Perhatikan baris pertama: error, lalu kode E0765, lalu penjelasan singkat bahwa ada teks dalam tanda kutip yang tidak ditutup. | Keluaran Kode F. Baris `error[E0765]: unterminated double quote string` disorot. |
| b6\_3 | Baris berikutnya menunjukkan nama file, nomor baris, dan nomor kolom tempat masalahnya dimulai. Garis di bawahnya menunjuk bagian kode yang bermasalah. | Sorot `--> src/main.rs:5:14`, lalu garis penunjuk. |
| b6\_4 | Kalau kamu ingin penjelasan lebih panjang, Rust juga memberi perintah rustc spasi strip strip explain diikuti kode errornya. | Sorot baris "try `rustc --explain E0765`". |
| b6\_5 | Kembalikan tanda kutipnya, lalu jalankan lagi. Programnya kembali berjalan. Kebiasaan membaca pesan error dari atas ke bawah seperti ini akan sangat berguna di episode-episode berikutnya. | Tanda kutip dikembalikan, `cargo run` hijau. Tahan. |
| bab7 |  | Freeze, lalu kartu bab: "Bab 7 · Rangkuman" |
| b7\_1 | Hari ini kamu sudah memasang Rust, membuat proyek dengan cargo new, menjalankannya dengan cargo run, memeriksanya dengan cargo check, dan membangun program jadi dengan cargo build release. | Tabel rangkuman PHP lawan Rust (Kode G) muncul baris demi baris. |
| b7\_2 | Tantanganmu: tambahkan satu baris println yang mencetak nama kelasmu sendiri, lalu buat versi release-nya. Kode akhir episode ini ada di GitHub, di tag rs01. | Kartu tantangan + alamat repo `github.com/listyantidewi1/kabar-kelas-rust/tree/rs01`. |
| b7\_3 | Di episode berikutnya, Kabar Kelas mulai menyimpan kabar pertamanya. Kita akan bertemu aturan Rust yang mengejutkan: angka lima saja tidak boleh diubah menjadi enam, kecuali kamu memintanya. | Teaser RS02: `suka = 6;` dengan garis merah kecil. Layar akhir. |

**Kode untuk layar RS01** (semua sudah dijalankan; keluaran disalin dari terminal):

Kode A, kabar.py (Python 3.13, berjalan dan mencetak "Kabar Kelas siap"):

```python
def kirim_pengumuman():
    tampilkn("Besok libur")

print("Kabar Kelas siap")
```

Kode B, src/main.rs dan keluarannya:

```rust
fn kirim_pengumuman() {
    tampilkn("Besok libur");
}

fn main() {
    println!("Kabar Kelas siap");
}
```

```text
error[E0425]: cannot find function `tampilkn` in this scope
 --> src/main.rs:2:5
  |
2 |     tampilkn("Besok libur");
  |     ^^^^^^^^ not found in this scope
```

Kode C, pemasangan di Linux dan macOS:

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

Kode D, Cargo.toml buatan cargo new:

```toml
[package]
name = "kabar-kelas"
version = "0.1.0"
edition = "2024"

[dependencies]
```

Kode E, src/main.rs akhir RS01:

```rust
fn main() {
    println!("==============================");
    println!("   KABAR KELAS  XI RPL 1");
    println!("==============================");
    println!("Selamat datang! Belum ada kabar hari ini.");
}
```

Kode F, error saat tanda kutip penutup dihapus:

```text
error[E0765]: unterminated double quote string
 --> src/main.rs:5:14
  |
5 |       println!("Selamat datang! Belum ada kabar hari ini.);
  |  ______________^
6 | | }
  | |__^

For more information about this error, try `rustc --explain E0765`.
```

Kode G, rangkuman:

| Bahasa yang diinterpretasi (Python, PHP, JavaScript) | Rust |
| --- | --- |
| dibaca sambil dijalankan | compiler memeriksa semua dulu, lalu membuat file biner |
| salah ketik di bagian yang tidak dijalankan bisa lolos | semua kode diperiksa sebelum program dibuat |
| butuh Python atau PHP terpasang | file biner berdiri sendiri |
| `print("...")` | `println!("...");` |
| pip, npm, composer | `cargo new`, `cargo run`, `cargo build --release` |

## RS02 · Variabel, Tipe Data, dan Mutabilitas di Rust Dibandingkan dengan PHP

**Judul YouTube:** Belajar Rust untuk Pemula: Variabel, Tipe Data, dan Fungsi yang Diperiksa Ketat oleh Compiler. **Prasyarat:** RS01. Perkiraan: 6 bab, 43 beat, 6.754 karakter narasi (±8 menit suara, ±11 menit dengan rekaman dan jeda), ±1.500 kredit.

| Beat | Narasi | Layar |
| --- | --- | --- |
| b0\_1 | Bayangkan kamu menyimpan angka lima di sebuah variabel, yaitu tempat menyimpan data yang diberi nama. Lalu kamu mengubahnya menjadi enam. Di banyak bahasa pemrograman, itu hal yang biasa saja. | Kode H (Python) di kiri, berlabel "bahasa lain"; terminal mencetak 6 (hijau). |
| b0\_2 | Di Rust, kode yang sama persis ditolak. Bahkan mengubah angka lima menjadi enam pun tidak boleh. | Kode I di kanan, error E0384 merah. |
| b0\_3 | Kenapa sebuah bahasa pemrograman melarang hal yang sesederhana itu? Dan bagaimana caranya supaya angka itu boleh berubah? | Tanda tanya di antara kedua kode. |
| b0\_4 | Setelah menonton video ini, kamu bisa membuat variabel dengan let dan mut, memilih tipe data yang tepat, dan menulis fungsi yang parameternya punya tipe. | Kartu janji tiga centang. |
| b0\_5 | Ini episode kedua. Kalau kamu belum memasang Rust atau belum membuat proyek Kabar Kelas, tonton dulu episode pertama. Hari ini, Kabar Kelas akan menyimpan kabar pertamanya. | Peta seri, RS02 menyala; kartu prasyarat RS01 (terlipat). |
| bab1 |  | Kartu bab: "Bab 1 · Variabel yang tersegel" |
| b1\_1 | Variabel adalah kotak berlabel untuk menyimpan data, misalnya jumlah suka sebuah kabar. Di banyak bahasa, isi kotak itu boleh diganti kapan saja, seperti kotak terbuka. Siapa pun bisa mengambil isinya dan menaruh isi baru. | Kotak logam terbuka berlabel `suka, angka 5 diganti 6. Kotak kecil "Dari bahasa lain": suka = 6 (Python), $suka = 6; (PHP)`. |
| b1\_2 | Di Rust, variabel dibuat dengan kata let. Kotaknya langsung tersegel setelah diisi. Isinya bisa dibaca sebanyak apa pun, tetapi tidak bisa diganti. | Kotak berlabel `suka` diberi segel hijau patina. Panah "baca" boleh, panah "ganti" memantul. |
| b1\_3 | Inilah yang disebut immutable, artinya tidak bisa diubah. Di Rust, semua variabel immutable sampai kamu mengatakan sebaliknya. | Label "immutable (bawaan)". |
| b1\_4 | Kenapa begitu? Karena di program yang besar, banyak bug muncul dari nilai yang diam-diam berubah di tempat yang tidak kamu duga. Dengan segel ini, kamu langsung tahu nilai mana yang tetap dan mana yang bisa berubah. | Kode panjang bergulir; satu baris yang mengubah nilai diam-diam berkedip merah. |
| b1\_5 | Kalau sebuah nilai memang perlu berubah, tambahkan kata mut setelah let. Mut adalah singkatan dari mutable, artinya boleh diubah. Segelnya dibuka, dan semua orang yang membaca kode tahu bahwa nilai ini akan berubah. | `let mut suka = 5;` Segel terbuka berwarna oranye. |
| bab2 |  | Freeze, lalu kartu bab: "Bab 2 · Tipe data" |
| b2\_1 | Perbedaan kedua ada pada tipe data, yaitu jenis isi kotak. Di bahasa seperti Python, satu variabel boleh berisi angka, lalu berisi teks. Di Rust, setiap variabel punya satu tipe yang tidak bisa berganti. | Kiri: Kode J (P`ython, suka = "banyak") ber`jalan. Kanan: Kode K, error E0308 "expected integer, found `&str`". |
| b2\_2 | Untuk angka bulat, Rust punya beberapa tipe. Yang paling sering dipakai adalah i32 untuk angka yang boleh negatif, dan u32 untuk angka yang tidak pernah negatif, seperti jumlah suka. | Dua laci: i32 (− dan +), u32 (hanya +). |
| b2\_3 | Huruf i berarti integer, yaitu angka bulat yang boleh bertanda minus. Huruf u berarti unsigned, yaitu tanpa tanda minus. Angka tiga puluh dua menunjukkan ukurannya, yaitu tiga puluh dua bit. | Label huruf i, u, dan 32 dipisah dengan warna. |
| b2\_4 | Untuk angka desimal ada f64, untuk benar atau salah ada bool, dan untuk satu karakter ada char. Teks punya dua bentuk, dan perbedaannya akan sangat penting di episode tiga dan empat. Untuk sekarang, teks yang ditulis langsung di kode cukup kita simpan apa adanya. | Kartu tipe: f64, bool, char, teks (dua kartu, satu diberi stiker "RS03–RS04"). |
| b2\_5 | Kamu tidak selalu harus menulis tipenya. Compiler Rust cukup pintar untuk menebak tipe dari nilai yang kamu berikan. Kemampuan ini disebut type inference. | `let suka = 5;` → bayangan tipe `i32` muncul samar seperti petunjuk rust-analyzer. |
| b2\_6 | Kalau kamu ingin tipenya jelas, tulis titik dua dan nama tipe setelah nama variabel. | `let suka: u32 = 5;` Bagian `: u32` disorot. |
| bab3 |  | Freeze, lalu kartu bab: "Bab 3 · Kabar pertama" |
| b3\_1 | Sekarang kita praktik. Buka proyek kabar-kelas dari episode pertama, lalu buka file main titik rs. | VS Code: proyek kabar-kelas, src/main.rs (Kode E dari RS01). |
| b3\_2 | Di bawah papan judul, kita simpan satu kabar. Ketik variabel judul, penulis, dan suka seperti ini. | Diketik pelan: tiga baris let (bagian Kode L). Label "Salin dari: github.com/listyantidewi1/kabar-kelas-rust/blob/rs02/src/main.rs". |
| b3\_3 | Untuk menampilkannya, tulis nama variabel di dalam kurung kurawal pada println. Rust akan mengganti kurung kurawal itu dengan isi variabelnya. | `println!("{penulis}: {judul}");` `diketik. Kotak "Dari bahasa lain": print(f"{penulis}: {judul}") di Python.` |
| b3\_4 | Sekarang, seseorang menyukai kabar itu, jadi jumlah suka harus bertambah satu. Di beberapa bahasa, seperti PHP, JavaScript, dan C, kita bisa menulis suka plus plus. Coba ketik itu di Rust. | Diketik `suka++;` |
| b3\_5 | Rust menolaknya dan memberi tahu bahwa Rust tidak punya operator plus plus. Pesan errornya bahkan menyarankan penggantinya, yaitu plus sama dengan satu. | Error "Rust has no postfix increment operator", lalu baris `help: use += 1 instead` disorot. Tahan. |
| b3\_6 | Ganti dengan suka plus sama dengan satu, lalu jalankan lagi. Kali ini muncul error yang kita lihat di awal video. | `suka += 1;` → error E0384 "cannot assign twice to immutable variable". |
| b3\_7 | Baca bagian help di bawahnya. Rust menyarankan untuk menambahkan mut pada baris tempat suka dibuat. Compiler tidak hanya menolak, tetapi juga menunjukkan jalan keluarnya. | Sorot `help: consider making this binding mutable` dan `let mut suka = 5;` dengan tanda plus hijau. |
| b3\_8 | Tambahkan mut, simpan, lalu jalankan. Sekarang jumlah suka menjadi enam. | `let mut suka = 5;` → `cargo run` berhasil. Tahan. |
| b3\_9 | Berikutnya, bayangkan jumlah komentar datang sebagai teks, misalnya dari formulir. Teks tiga harus diubah menjadi angka tiga. | `let komentar = "3";` dengan label "teks". |
| b3\_10 | Di Rust, kita bisa membuat variabel baru dengan nama yang sama. Variabel baru ini menutupi yang lama. Cara ini disebut shadowing. | Kotak lama `komentar` (teks) tertutup bayangan kotak baru `komentar` (u32). |
| b3\_11 | Ketik baris ini. Trim membuang spasi di awal dan akhir, parse mengubah teks menjadi angka, dan unwrap membuka hasilnya. Unwrap akan kita bahas lebih dalam di episode enam, karena ia punya risiko kalau teksnya bukan angka. | `let komentar: u32 = komentar.trim().parse().unwrap();` diketik pelan; tiga bagian disorot bergantian sesuai kalimat. |
| b3\_12 | Perhatikan bedanya dengan mut. Shadowing membuat kotak baru, sehingga tipenya boleh berbeda dari kotak lama. Sedangkan mut hanya mengganti isi kotak yang sama, sehingga tipenya harus tetap. | Diagram dua baris: shadowing = kotak baru (teks → angka); mut = kotak sama (angka → angka). |
| bab4 |  | Freeze, lalu kartu bab: "Bab 4 · Fungsi bertipe" |
| b4\_1 | Kabar Kelas perlu menghitung poin sebuah kabar. Setiap suka bernilai satu poin, dan setiap komentar bernilai dua poin. Untuk itu kita membuat fungsi, yaitu sekumpulan perintah yang diberi nama, menerima masukan, dan memberi hasil, sehingga bisa dipakai berulang kali. | Mesin kecil berlabel hitung\_poin: dua lubang masuk (suka, komentar), satu lubang keluar (poin). Rumus kecil: poin = suka + komentar × 2. |
| b4\_2 | Di atas fungsi main, ketik fn hitung\_poin. Setiap masukan, yang disebut parameter, wajib punya tipe, dan tanda panah menunjukkan tipe hasil yang dikembalikan. | Fungsi Kode L diketik pelan; `suka: u32`, `komentar: u32`, `dan -> u32 disorot satu per satu, sambil lubang mesin diberi label tipe yang sama`. |
| b4\_3 | Perhatikan baris di dalamnya. Tidak ada kata return, dan tidak ada titik koma di akhir. Di Rust, baris terakhir tanpa titik koma otomatis menjadi nilai yang dikembalikan. | Sorot `suka + komentar * 2` dan ketiadaan titik koma (lingkaran kosong). |
| b4\_4 | Sekarang kita uji. Tambahkan titik koma di akhir baris itu, lalu jalankan. | Titik koma ditambahkan. `cargo run` → Kode M. |
| b4\_5 | Rust menolak karena fungsi itu sekarang tidak mengembalikan apa-apa, padahal tipenya dijanjikan u32. Lihat baris help paling bawah. Rust menyarankan untuk menghapus titik koma itu. | Sorot "expected `u32`, found `()`", lalu "help: remove this semicolon to return this value". Tahan. |
| b4\_6 | Hapus lagi titik komanya. Lalu, di dalam main, panggil fungsi itu dan simpan hasilnya di variabel poin. | `let poin = hitung_poin(suka, komentar);` diketik. |
| b4\_7 | Terakhir, kita beri label. Di Rust, if juga bisa menghasilkan nilai. Kalau poin sepuluh atau lebih, labelnya populer. Kalau tidak, labelnya biasa. | `let label = if poin >= 10 { "populer" } else { "biasa" };` `Kotak "Dari bahasa lain": "populer" if poin >= 10 else "biasa" (Python).` |
| b4\_8 | Tambahkan satu println untuk menampilkan suka, komentar, poin, dan labelnya. Simpan, lalu jalankan. Kabar pertama di Kabar Kelas sekarang punya poin dua belas dan berlabel populer. | Keluaran Kode N. Baris terakhir disorot. Tahan. |
| bab5 |  | Freeze, lalu kartu bab: "Bab 5 · Pikirkan dulu" |
| b5\_1 | Soal pertama. Variabel x berisi lima. Di baris berikutnya, kita menulis let x sama dengan x tambah satu. Apakah kode ini lolos compile? Pikirkan dulu. | Kode O di kartu soal; hitung mundur 5 detik tanpa narasi. |
| b5\_2 | Jawabannya lolos. Ini shadowing, karena ada kata let di baris kedua. Kita tidak mengubah kotak lama, tetapi membuat kotak baru bernilai enam. | Kotak baru menutupi kotak lama; keluaran `6`. |
| b5\_3 | Soal kedua. Kita membuat variabel suka bertipe u32, lalu mengisinya dengan minus satu. Apakah kode ini lolos compile? Pikirkan dulu. | Kode P di kartu soal; hitung mundur. |
| b5\_4 | Tidak lolos. Huruf u pada u32 berarti tanpa tanda minus, jadi angka negatif tidak bisa disimpan. Rust menolaknya sebelum program berjalan, bukan setelah jumlah suka di aplikasimu menjadi aneh. | Error E0600 "cannot apply unary operator `-` to type `u32`" dan catatan "unsigned values cannot be negated". |
| bab6 |  | Freeze, lalu kartu bab: "Bab 6 · Rangkuman" |
| b6\_1 | Mari kita rangkum. Variabel Rust dibuat dengan let dan tersegel secara bawaan. Kata mut membuka segelnya. Setiap variabel punya satu tipe yang tidak bisa berganti, dan shadowing membuat variabel baru dengan nama yang sama. Fungsi wajib menulis tipe parameternya, dan baris terakhir tanpa titik koma menjadi nilai kembaliannya. | Tabel rangkuman Kode Q muncul baris demi baris. |
| b6\_2 | Tantanganmu: tambahkan variabel dibagikan untuk jumlah kabar yang dibagikan ulang, dengan nilai tiga poin setiap kali dibagikan, lalu ubah fungsi hitung\_poin. Kode akhir episode ini ada di tag rs02. | Kartu tantangan + `github.com/listyantidewi1/kabar-kelas-rust/tree/rs02`. |
| b6\_3 | Di episode berikutnya, kita akan mengirim kabar ini ke sebuah fungsi untuk ditampilkan. Kedengarannya mudah, tetapi Rust akan berkata bahwa kabarnya sudah pindah, padahal variabelnya masih ada di depan mata. | Teaser RS03: Kode R dengan garis merah kecil. Layar akhir. |

**Kode untuk layar RS02:**

Kode H dan Kode J (Python 3.13, berjalan dan mencetak "banyak"):

```python
suka = 5
suka = 6
suka = "banyak"
print(suka)
```

Kode I dan error E0384:

```rust
fn main() {
    let suka = 5;
    suka = 6;
    println!("Suka: {suka}");
}
```

```text
error[E0384]: cannot assign twice to immutable variable `suka`
 --> src/main.rs:3:5
  |
2 |     let suka = 5;
  |         ---- first assignment to `suka`
3 |     suka = 6;
  |     ^^^^^^^^ cannot assign twice to immutable variable
  |
help: consider making this binding mutable
  |
2 |     let mut suka = 5;
  |         +++
```

Kode K, error saat teks dimasukkan ke variabel angka:

```text
error[E0308]: mismatched types
 --> src/main.rs:3:12
  |
2 |     let mut suka = 5;
  |                    - expected due to this value
3 |     suka = "banyak";
  |            ^^^^^^^^ expected integer, found `&str`
```

Kode L, src/main.rs akhir RS02:

```rust
fn hitung_poin(suka: u32, komentar: u32) -> u32 {
    suka + komentar * 2
}

fn main() {
    let judul = "Besok ulangan Matematika";
    let penulis = "Sinta";
    let mut suka = 5;
    suka += 1;

    let komentar = "3";
    let komentar: u32 = komentar.trim().parse().unwrap();

    let poin = hitung_poin(suka, komentar);
    let label = if poin >= 10 { "populer" } else { "biasa" };

    println!("==============================");
    println!("   KABAR KELAS  XI RPL 1");
    println!("==============================");
    println!("{penulis}: {judul}");
    println!("Suka: {suka} | Komentar: {komentar} | Poin: {poin} ({label})");
}
```

Kode M, error saat titik koma ditambahkan:

```text
error[E0308]: mismatched types
 --> src/main.rs:1:45
  |
1 | fn hitung_poin(suka: u32, komentar: u32) -> u32 {
  |    -----------                              ^^^ expected `u32`, found `()`
  |    |
  |    implicitly returns `()` as its body has no tail or `return` expression
2 |     suka + komentar * 2;
  |                        - help: remove this semicolon to return this value
```

Kode N, keluaran akhir:

```text
==============================
   KABAR KELAS  XI RPL 1
==============================
Sinta: Besok ulangan Matematika
Suka: 6 | Komentar: 3 | Poin: 12 (populer)
```

Kode O dan P (soal):

```rust
let x = 5;
let x = x + 1;      // soal 1

let suka: u32 = -1; // soal 2
```

Kode Q, rangkuman:

| Konsep | Rust | Di bahasa lain (kotak kecil) |
| --- | --- | --- |
| variabel | `let suka = 5;` tersegel; `let mut suka = 5;` boleh diganti | Python dan PHP boleh diganti kapan saja |
| tipe | satu variabel satu tipe; shadowing membuat variabel baru | Python dan PHP boleh berganti tipe |
| tambah satu | `suka += 1;` | `$suka++` di PHP, `suka += 1` di Python |
| fungsi | `fn f(a: u32) -> u32 { ... }` tanpa titik koma di baris terakhir | `def f(a: int) -> int:` di Python |
| if bernilai | `if x { "a" } else { "b" }` | `"a" if x else "b"` di Python |

## RS03 · Ownership di Rust: Siapa Sebenarnya Pemilik Data Ini?

**Judul YouTube:** Belajar Rust untuk Pemula: Ownership, atau Siapa Sebenarnya Pemilik Data Ini? **Prasyarat:** RS02. Perkiraan: 6 bab, 43 beat, 6.670 karakter narasi (±8 menit suara, ±11 menit dengan rekaman dan jeda), ±1.500 kredit.

| Beat | Narasi | Layar |
| --- | --- | --- |
| b0\_1 | Program ini hanya punya tiga baris penting. Kita membuat sebuah judul kabar, lalu menampilkannya dua kali dengan fungsi yang sama. | Kode R muncul; tiga baris di main disorot berurutan. |
| b0\_2 | Rust menolak baris ketiga. Katanya, nilai judul sudah dipindahkan. | `cargo run` → error E0382, "value used here after move" disorot merah. |
| b0\_3 | Padahal variabel judul masih ada di situ, tepat di depan mata. Jadi, ke mana sebenarnya datanya pergi? | Zoom ke kata `judul` di baris terakhir; tanda tanya. |
| b0\_4 | Setelah menonton video ini, kamu bisa menjelaskan tiga aturan ownership di Rust, dan memperbaiki error use of moved value seperti tadi. | Kartu janji. |
| b0\_5 | Ownership adalah ciri paling khas dari Rust, dan sering dianggap bagian tersulit. Karena itu, kita akan menggambarnya pelan-pelan. Pastikan kamu sudah menonton episode dua tentang variabel dan tipe data. | Peta seri, RS03 menyala; kartu prasyarat RS02. |
| bab1 |  | Kartu bab: "Bab 1 · Siapa yang membereskan memori?" |
| b1\_1 | Setiap program menyimpan data di memori. Setelah data tidak dipakai lagi, memorinya harus dikembalikan. Kalau tidak, memori akan terus penuh sampai program melambat atau berhenti. | Rak memori terisi kotak; kotak yang tak terpakai menumpuk sampai rak penuh (merah). |
| b1\_2 | Di kebanyakan bahasa, seperti Python, PHP, JavaScript, dan Java, kamu hampir tidak pernah memikirkan hal ini. Bahasa-bahasa itu punya petugas pembersih otomatis yang bekerja saat program berjalan, mencari data yang sudah tidak dipakai, lalu membuangnya. | Kotak ungu dengan penghitung pemakai 2, 1, lalu 0, kemudian dibuang oleh petugas berlabel "pembersih otomatis". Kotak kecil: Python, PHP, JavaScript, Java. |
| b1\_3 | Cara itu nyaman, tetapi penghitungannya terjadi saat program berjalan. Rust memilih cara lain. Rust menentukan kapan setiap data dibuang sejak program dikompilasi, dengan satu sistem yang disebut ownership, atau kepemilikan. | Petugas hilang; diganti lembar aturan yang dicap compiler di bengkel. |
| b1\_4 | Sebelum masuk ke aturannya, kita perlu tahu dua tempat penyimpanan. Stack adalah rak kecil yang sangat cepat, untuk data yang ukurannya pasti, seperti angka u32. | Rak "stack": kotak-kotak kecil sama ukuran berisi angka. |
| b1\_5 | Heap adalah gudang besar, untuk data yang ukurannya bisa berubah, seperti teks yang bisa bertambah panjang. Untuk teks seperti ini, Rust memakai tipe String. | Gudang "heap": kotak panjang berisi "Besok ulangan Matematika". |
| b1\_6 | Saat kita membuat String, isinya disimpan di gudang heap, sedangkan di rak stack hanya ada sebuah label yang menunjuk ke isi itu. Label inilah yang dipegang oleh variabel judul. | Label `judul` di stack dengan panah ke kotak teks di heap. |
| bab2 |  | Freeze, lalu kartu bab: "Bab 2 · Tiga aturan ownership" |
| b2\_1 | Ownership punya tiga aturan. Aturan pertama, setiap nilai punya satu pemilik, yaitu variabel yang memegang labelnya. | Aturan 1 muncul; label `judul` diberi tanda "pemilik". |
| b2\_2 | Aturan kedua, pada satu waktu hanya boleh ada satu pemilik. Tidak boleh ada dua variabel yang sama-sama memiliki isi yang sama. | Aturan 2; dua label menunjuk satu kotak dicoret. |
| b2\_3 | Aturan ketiga, saat pemiliknya keluar dari lingkupnya, nilainya langsung dibuang. Lingkup adalah bagian kode di antara kurung kurawal buka dan tutup. | Aturan 3; kurung kurawal digambar sebagai pagar. |
| b2\_4 | Kita buktikan aturan ketiga. Di dalam kurung kurawal ini, kita membuat variabel sementara dan mencetaknya. Setelah kurung kurawal ditutup, kita mencoba mencetaknya lagi. | Kode S diketik di proyek uji. |
| b2\_5 | Rust berkata variabel sementara tidak ditemukan. Bagian help menjelaskan bahwa variabel itu hanya ada di lingkup yang lain. Begitu kurung kurawal ditutup, Rust membuang isinya. Ini disebut drop. | Error E0425 + help; animasi pagar ditutup dan kotak di heap hancur (drop). |
| b2\_6 | Karena Rust tahu persis di mana setiap lingkup berakhir, ia tidak perlu petugas pembersih otomatis. Waktu membuangnya sudah diputuskan saat kode dikompilasi. | Lembar aturan dicap; garis waktu kompilasi lawan saat berjalan. |
| bab3 |  | Freeze, lalu kartu bab: "Bab 3 · Data yang berpindah" |
| b3\_1 | Sekarang kita kembali ke misteri di awal. Apa yang terjadi saat kita menulis let b sama dengan a, dan a berisi String? | Kode V (tanpa println). Label `a` dengan panah ke heap. |
| b3\_2 | Rust tidak menyalin isi teksnya di gudang heap, karena menyalin data yang besar itu lambat. Rust juga tidak membiarkan a dan b sama-sama menjadi pemilik, karena itu melanggar aturan kedua. | Dua pilihan dicoret: "salin isi (lambat)" dan "dua pemilik (dilarang)". |
| b3\_3 | Yang Rust lakukan adalah memindahkan labelnya. Sekarang b yang menjadi pemilik, dan a tidak boleh dipakai lagi. Inilah yang disebut move. | Animasi: label pindah dari `a` ke `b`; label `a` dicoret abu-abu. |
| b3\_4 | Kenapa a harus dicoret? Bayangkan kalau a dan b sama-sama pemilik. Saat lingkupnya berakhir, keduanya akan mencoba membuang isi yang sama dua kali, dan memori program bisa rusak. Ownership mencegah hal itu sejak awal. | Dua tangan mencoba membuang kotak yang sama; kotak retak (merah), lalu diputar mundur. |
| b3\_5 | Hal yang sama terjadi saat sebuah String dikirim ke fungsi. Parameter fungsi itu menjadi pemilik barunya, dan saat fungsi selesai, isinya dibuang. | Kode R: label `judul` masuk ke dalam kotak fungsi `tampilkan`, lalu kotak heap hancur saat fungsi selesai. |
| b3\_6 | Itulah jawaban misteri tadi. Pada pemanggilan pertama, judul sudah pindah ke fungsi tampilkan dan dibuang di sana. Pada pemanggilan kedua, judul sudah tidak punya apa-apa lagi. | Kembali ke error E0382; "value moved here" dan "value used here after move" disorot bergantian. |
| b3\_7 | Di Python, kode yang sama berjalan tanpa masalah, karena petugas pembersihnya terus mencatat siapa saja yang masih memakai data itu selama program berjalan. | Kode T (Python) di samping, keluaran dua baris (hijau). |
| b3\_8 | Lalu bagaimana dengan angka? Angka u32 ukurannya kecil dan pasti, dan seluruhnya tinggal di rak stack. Menyalinnya sangat murah, jadi Rust langsung menyalinnya. Tipe seperti ini disebut tipe Copy. | Kotak angka difotokopi: `a = 5`, `b = 5`, keduanya tetap hijau. |
| bab4 |  | Freeze, lalu kartu bab: "Bab 4 · Praktik di Kabar Kelas" |
| b4\_1 | Buka lagi proyek kabar-kelas. Ubah judul menjadi String dengan menulis String titik dua titik dua from. Dengan begitu, judul menjadi teks milik sendiri yang tersimpan di heap. | `let judul = String::from("Besok ulangan Matematika");` diketik; label "Salin dari: github.com/listyantidewi1/kabar-kelas-rust/blob/rs03/src/main.rs". |
| b4\_2 | Di atas main, buat fungsi tampilkan yang menerima judul bertipe String dan mencetaknya dengan awalan KABAR. | Fungsi `tampilkan` diketik pelan. |
| b4\_3 | Di dalam main, panggil tampilkan dengan judul sebanyak dua kali, lalu jalankan. | Dua baris `tampilkan(judul);` → `cargo run` → error E0382. |
| b4\_4 | Error yang sama muncul. Sekarang baca dua bagian di bawahnya. Bagian note mengatakan bahwa parameter tampilkan mengambil kepemilikan nilai, dan menyarankan untuk meminjam saja. Bagian help menyarankan clone. | Sorot "this parameter takes ownership of the value", lalu "consider cloning the value". Tahan. |
| b4\_5 | Saran meminjam akan kita pelajari di episode berikutnya. Untuk sekarang, kita pakai clone. Clone membuat salinan lengkap isinya di heap, lalu salinan itulah yang dikirim ke fungsi. | `judul.clone()` ditambahkan di kedua pemanggilan; animasi fotokopi kotak heap. |
| b4\_6 | Jalankan lagi. Kabar tampil dua kali. Tetapi ingat, setiap clone menyalin seluruh teks. Untuk teks pendek tidak masalah, tetapi untuk data besar cara ini boros. | Keluaran dua baris \[KABAR\]; ikon fotokopi dengan tanda "boros". |
| b4\_7 | Ada cara lain, yaitu fungsi yang menerima kepemilikan, lalu mengembalikannya. Buat fungsi tandai\_penting yang menerima judul, lalu mengembalikan String baru dengan awalan PENTING. | Fungsi `tandai_penting` diketik pelan; `format!` disorot `sebagai cara menyusun teks baru dari beberapa bagian`. |
| b4\_8 | Di main, kirim judul ke tandai\_penting, lalu tangkap hasilnya di variabel judul yang baru, dengan shadowing yang kita pelajari di episode dua. Setelah itu, tampilkan. | `let judul = tandai_penting(judul);` dan `tampilkan(judul);` Animasi label keluar dari fungsi dan kembali ke main. |
| b4\_9 | Sekarang perhatikan fungsi hitung\_poin. Kita mengirim suka dan komentar ke sana, lalu masih mencetak keduanya di baris terakhir. Tidak ada error, karena keduanya angka bertipe Copy. | Sorot `hitung_poin(suka, komentar)` lalu println terakhir; ikon fotokopi kecil. |
| b4\_10 | Jalankan programnya. Semua kabar tampil, termasuk versi PENTING-nya. | Keluaran Kode W. Tahan. |
| b4\_11 | Programnya berjalan, tetapi coba jujur. Menyalin dengan clone terasa boros, dan mengirim lalu menerima kembali kepemilikan terasa merepotkan. Pasti ada cara yang lebih baik. | Dua kartu: "clone = boros", "kirim lalu kembalikan = repot", tanda tanya. |
| bab5 |  | Freeze, lalu kartu bab: "Bab 5 · Pikirkan dulu" |
| b5\_1 | Soal pertama. Variabel a berisi angka lima. Lalu kita menulis let b sama dengan a, dan mencetak a. Apakah kode ini lolos compile? Pikirkan dulu. | Kode U di kartu soal, hitung mundur. |
| b5\_2 | Lolos. Angka bertipe Copy, jadi b mendapat salinannya, dan a tetap boleh dipakai. | Keluaran `a = 5, b = 5`. |
| b5\_3 | Soal kedua. Kodenya sama, tetapi a sekarang berisi String. Apakah kode ini lolos compile? Pikirkan dulu. | Kode V di kartu soal, hitung mundur. |
| b5\_4 | Tidak lolos. String pindah ke b, sehingga a tidak boleh dipakai lagi. Pesan errornya bahkan menunjuk baris tempat nilai itu dipindahkan. | Error E0382 "borrow of moved value: `a`"; "value moved here" disorot. |
| bab6 |  | Freeze, lalu kartu bab: "Bab 6 · Rangkuman" |
| b6\_1 | Mari kita rangkum. Setiap nilai di Rust punya satu pemilik. Saat pemiliknya keluar dari lingkup, nilainya dibuang. Saat String diberikan ke variabel lain atau ke fungsi, kepemilikannya pindah. Sedangkan angka cukup disalin. | Tiga aturan + tabel Kode X muncul baris demi baris. |
| b6\_2 | Tantanganmu: buat fungsi tambah\_penulis yang menerima judul dan nama penulis, lalu mengembalikan teks seperti Besok ulangan Matematika, oleh Sinta. Kode akhir episode ini ada di tag rs03. | Kartu tantangan + `github.com/listyantidewi1/kabar-kelas-rust/tree/rs03`. |
| b6\_3 | Di episode berikutnya, kita menjawab saran compiler yang tadi kita tunda, yaitu meminjam. Kamu akan melihat bahwa tanda dan yang kamu kenal dari PHP punya arti yang jauh lebih ketat di Rust. | Teaser RS04: tanda `&` besar, kartu pinjam dan kunci induk. Layar akhir. |

**Kode untuk layar RS03:**

Kode R dan error E0382:

```rust
fn tampilkan(judul: String) {
    println!("[KABAR] {judul}");
}

fn main() {
    let judul = String::from("Besok ulangan Matematika");
    tampilkan(judul);
    tampilkan(judul);
}
```

```text
error[E0382]: use of moved value: `judul`
 --> src/main.rs:8:15
  |
6 |     let judul = String::from("Besok ulangan Matematika");
  |         ----- move occurs because `judul` has type `String`, which does not implement the `Copy` trait
7 |     tampilkan(judul);
  |               ----- value moved here
8 |     tampilkan(judul);
  |               ^^^^^ value used here after move
  |
note: consider changing this parameter type in function `tampilkan` to borrow instead if owning the value isn't necessary
 --> src/main.rs:1:21
  |
1 | fn tampilkan(judul: String) {
  |    ---------        ^^^^^^ this parameter takes ownership of the value
  |    |
  |    in this function
help: consider cloning the value if the performance cost is acceptable
  |
7 |     tampilkan(judul.clone());
  |                    ++++++++
```

Kode S dan error E0425:

```rust
fn main() {
    {
        let sementara = String::from("Kabar sementara");
        println!("{sementara}");
    }
    println!("{sementara}");
}
```

```text
error[E0425]: cannot find value `sementara` in this scope
 --> src/main.rs:6:16
  |
6 |     println!("{sementara}");
  |                ^^^^^^^^^
  |
help: the binding `sementara` is available in a different scope in the same function
 --> src/main.rs:3:13
  |
3 |         let sementara = String::from("Kabar sementara");
  |             ^^^^^^^^^
```

Kode T (Python 3.13, berjalan tanpa masalah):

```python
def tampilkan(judul):
    print(f"[KABAR] {judul}")

judul = "Besok ulangan Matematika"
tampilkan(judul)
tampilkan(judul)
```

Kode U dan V (soal):

```rust
let a = 5;
let b = a;
println!("a = {a}, b = {b}");   // soal 1: lolos

let a = String::from("hai");
let b = a;
println!("a = {a}, b = {b}");   // soal 2: error E0382 "borrow of moved value: `a`"
```

Kode W, src/main.rs akhir RS03 dan keluarannya:

```rust
fn hitung_poin(suka: u32, komentar: u32) -> u32 {
    suka + komentar * 2
}

fn tampilkan(judul: String) {
    println!("[KABAR] {judul}");
}

fn tandai_penting(judul: String) -> String {
    format!("PENTING! {judul}")
}

fn main() {
    println!("==============================");
    println!("   KABAR KELAS  XI RPL 1");
    println!("==============================");

    let judul = String::from("Besok ulangan Matematika");
    let penulis = "Sinta";
    let mut suka = 5;
    suka += 1;

    let komentar = "3";
    let komentar: u32 = komentar.trim().parse().unwrap();

    tampilkan(judul.clone());
    tampilkan(judul.clone());

    let judul = tandai_penting(judul);
    tampilkan(judul);

    let poin = hitung_poin(suka, komentar);
    let label = if poin >= 10 { "populer" } else { "biasa" };
    println!("Ditulis oleh {penulis}");
    println!("Suka: {suka} | Komentar: {komentar} | Poin: {poin} ({label})");
}
```

```text
==============================
   KABAR KELAS  XI RPL 1
==============================
[KABAR] Besok ulangan Matematika
[KABAR] Besok ulangan Matematika
[KABAR] PENTING! Besok ulangan Matematika
Ditulis oleh Sinta
Suka: 6 | Komentar: 3 | Poin: 12 (populer)
```

Kode X, rangkuman:

| Konsep | Rust | Di kebanyakan bahasa lain |
| --- | --- | --- |
| membereskan memori | diputuskan saat kompilasi lewat ownership | petugas pembersih otomatis saat program berjalan |
| pemilik data | satu nilai, satu pemilik; String berpindah (move) | satu data boleh dipakai banyak variabel |
| mengirim teks ke fungsi | String pindah ke fungsi itu | variabel tetap bisa dipakai |
| angka | bertipe Copy, disalin | disalin |
| salinan penuh | `clone()`, aman tetapi boros | jarang perlu dipikirkan |
