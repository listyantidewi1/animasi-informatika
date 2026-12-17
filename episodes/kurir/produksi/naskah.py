"""Naskah tutorial ketik-ikut "Kurir Senja dari nol" (narator Cahaya).
Setiap bab = daftar beat B(teks, aksi..., t=tampilan).
aksi : "L3" atau "L3-L5" (langkah ketik dari alat/langkah.py), T(perintah) di terminal, "simpan".
t    : daftar tampilan; bawaan ["rek"] bila ada aksi. Lainnya: KARTU, K(klip), C(catatan), G(diagram)."""
def B(teks, *aksi, t=None): return dict(teks=" ".join(teks.split()), aksi=list(aksi), tampil=t)
def T(cmd, tunggu=1.5): return ("term", cmd, tunggu)
def K(nama, a=0, b=None): return ("klip", nama, a, b)
def C(judul, *baris, warna=None): return ("catatan", judul, list(baris), warna)
def G(nama, **a): return ("diagram", nama, a)
KARTU = ("kartu",)
JUDUL = {}
N = {}

# ------------------------------------------------------------------ PEMBUKA
JUDUL["P0"] = ("Pembuka", "")
N["P0"] = [
 B("""Motor bebek ini terasa berat saat menarik gas, miring sendiri saat berbelok, dan bisa tergelincir kalau kamu ngebut di jalan
   yang basah. Paket telur di boksnya bisa pecah kalau kamu melindas polisi tidur terlalu kencang. Semua itu bukan animasi yang
   direkam, melainkan hasil hitungan fisika yang berjalan seratus dua puluh kali setiap detik.""", t=[K("p0", 0, 13)]),
 B("""Di video ini, kita membangun game tiga dimensi ini dari folder kosong. Kita mengetik setiap barisnya bersama-sama, jadi kamu bisa
   menjeda video dan mengikutinya di laptopmu sendiri. Di akhir video, kamu punya game yang bisa dimainkan di browser laptop
   maupun HP, dan kamu paham cara kerja setiap bagiannya.""", t=[K("p0", 13, 26)]),
 B("""Kode game ini dirancang bersama Claude, lalu diperiksa dan diuji. Di beberapa bagian, aku juga akan menunjukkan kesalahan yang
   dibuat AI saat merancangnya, dan bagaimana kita menemukannya. Jadi, selain belajar membuat game, kamu juga belajar memeriksa
   hasil kerja AI, supaya kamu tidak langsung percaya begitu saja.""", t=[K("p0", 26, 38)]),
 B("""Kita akan melewati dua belas bab. Kita mulai dari dunia tiga dimensi yang paling sederhana, lalu langit senja, kota yang
   dibangun dari angka acak, fisika motor, model motor dan kamera, suspensi, tabrakan, paket yang rapuh, lalu lintas, malam dan
   hujan, dan terakhir kontrol sentuh untuk HP. Setiap bab punya cap waktu di deskripsi, jadi kamu boleh berhenti di batas bab dan
   melanjutkannya besok.""", t=[G("peta")]),
 B("""Seluruh kode di video ini ada di GitHub, dan setiap bab punya foldernya sendiri. Alamat file yang sedang diketik selalu tampil di
   pojok kiri bawah layar. Kalau kamu tertinggal, salin saja isi folder bab itu, lalu lanjutkan dari sana.""", t=[G("github")]),
]

# ------------------------------------------------------------------ PERSIAPAN
JUDUL["P1"] = ("Persiapan", "Node.js, VS Code, dan folder proyek")
N["P1"] = [
 B("""Persiapan. Kita butuh dua program yang gratis, yaitu Node.js dan VS Code. Unduh Node.js versi LTS dari nodejs.org, lalu pasang
   dengan pilihan bawaan. Unduh juga VS Code dari code.visualstudio.com, lalu pasang.""", t=[KARTU, C("Yang perlu dipasang", "Node.js versi LTS  ·  nodejs.org", "VS Code  ·  code.visualstudio.com", "Browser: Chrome, Edge, atau Firefox")]),
 B("""Buat folder kosong bernama kurir-senja, lalu buka folder itu di VS Code lewat menu File, Open Folder. Buka terminal lewat menu
   Terminal, New Terminal. Ketik node spasi tanda minus v, lalu tekan Enter. Kalau muncul nomor versi, berarti Node.js sudah
   terpasang. Lakukan hal yang sama untuk npm, yaitu pengelola paket yang ikut terpasang bersama Node.js.""", "TERM", T("node -v", 1.2), T("npm -v", 1.5)),
 B("""Perintah npm init dengan tanda minus y membuat file package.json, yaitu kartu identitas proyek kita. File ini mencatat nama proyek,
   paket yang dipakai, dan perintah-perintah yang bisa dijalankan.""", T("npm init -y", 2.5)),
 B("""Kemudian kita memasang tiga paket. Three.js adalah pustaka untuk menggambar dunia tiga dimensi di browser. Vite adalah server
   pengembangan yang memuat ulang game setiap kali kita menyimpan file. Vitest dipakai untuk menguji rumus fisika kita nanti.""",
   T("npm install three", 6), T("npm install -D vite vitest", 9)),
 B("""Buka file package.json. Ganti baris main dengan baris type module, supaya kita bisa memakai import dan export. Lalu ganti bagian
   scripts dengan tiga perintah, yaitu dev untuk menjalankan game, build untuk membuat versi rilis, dan test untuk menjalankan
   pengujian.""", "PKG"),
 B("""Terakhir, game ini memakai beberapa aset yang bukan kode, yaitu tekstur aspal, paving, dan plester dari Poly Haven yang berlisensi
   CC0, serta model motor bebek dan helm dari film animasi Paket Terakhir Malam Ini. Unduh file aset-kurir-senja.zip dari alamat yang
   tampil di layar, lalu ekstrak ke dalam folder kurir-senja, sehingga ada folder public yang berisi folder tekstur dan model.""",
   T("unzip -q ~/Downloads/aset-kurir-senja.zip", 1.5), T("ls public public/tekstur public/model", 2.5)),
]

# ------------------------------------------------------------------ BAB 1
JUDUL["B01"] = ("Bab 1", "Dunia 3D pertama")
N["B01"] = [
 B("""Bab satu. Setiap game tiga dimensi di browser punya tiga hal yang sama, yaitu scene, camera, dan renderer. Scene adalah panggung
   tempat semua benda diletakkan. Camera menentukan dari mana panggung itu dilihat. Renderer menggambar apa yang dilihat kamera ke
   layar, puluhan kali setiap detik.""", t=[KARTU, G("tigaSerangkai")]),
 B("""Kita mulai dari file index.html di folder utama. Isinya sangat pendek, karena semua isi game dibuat oleh JavaScript. Yang penting
   adalah baris script dengan type module, yang memuat file main.js di folder src.""", "L1"),
 B("""Buat folder src, lalu file style.css. Margin nol dan overflow hidden membuat kanvas tempat game digambar memenuhi layar, tanpa batang scroll.""", "L2"),
 B("""Sekarang file dunia.js. Kita mengimpor Three.js, lalu membuat renderer dengan antialias supaya tepi benda tidak bergerigi.
   Tone mapping ACES membuat warna terang tetap lembut, seperti hasil kamera film. Lalu kita membuat scene dan camera perspektif
   dengan sudut pandang enam puluh derajat. Saat ukuran jendela berubah, kamera dan renderer ikut menyesuaikan.""", "L3-L4"),
 B("""Di main.js, kita membuat satu kotak dua meter dengan material yang warnanya mengikuti arah permukaan, lalu mengarahkan kamera ke
   kotak itu. Fungsi loop memutar kotak sedikit, menggambar scene, lalu meminta browser memanggil loop lagi di frame berikutnya.""", "L5-L6"),
 B("""Simpan semua file, lalu jalankan npm run dev di terminal. Vite memberi alamat localhost. Buka alamat itu di browser, dan kotak
   pertama kita berputar di layar. Biarkan server ini tetap berjalan sampai akhir video.""", T("npm run dev", 3.5), t=["rek", K("b01")]),
]

# ------------------------------------------------------------------ BAB 2
JUDUL["B02"] = ("Bab 2", "Langit senja")
N["B02"] = [
 B("""Bab dua. Layar hitam terasa seperti ruang hampa. Kota Senja butuh langit sore yang hangat. Three.js punya objek Sky, yang
   menghitung warna langit dari posisi matahari, seperti yang terjadi di atmosfer sungguhan.""", "L1", t=[KARTU, "rek"]),
 B("""Kita membuat Sky dan memperbesarnya seribu kali, supaya menjadi kubah yang menutupi seluruh dunia. Turbidity mengatur seberapa
   berdebu udaranya. Rayleigh membuat langit kebiruan, sedangkan mie membuat cahaya di sekitar matahari menyebar. Lalu kita
   menambahkan matahari berupa cahaya terarah berwarna jingga, cahaya langit dari atas, dan kabut tipis di kejauhan.""", "L2"),
 B("""Benda logam dan kaca perlu memantulkan langit di sekitarnya. Karena itu, fungsi aturMatahari memotret langit menjadi environment
   map dengan PMREMGenerator. Pemotretan ini cukup berat, jadi kita melakukannya sekali saja, dengan matahari enam derajat di atas
   cakrawala.""", "L3", t=[G("pmrem"), "rek"]),
 B("""Material yang tadi tidak terpengaruh cahaya. Di main.js, kita menggantinya dengan MeshStandardMaterial berwarna jingga, yaitu
   material yang bereaksi pada cahaya dan pantulan. Simpan, lalu lihat browsernya. Kotak kita kini berdiri di bawah langit senja.""", "L4", t=["rek", K("b02")]),
]

# ------------------------------------------------------------------ BAB 3
JUDUL["B03"] = ("Bab 3", "Kota dari seed")
N["B03"] = [
 B("""Bab tiga. Kota Senja punya enam belas blok, ratusan bangunan, dan jalan-jalan yang diberi nama bunga. Kita tidak meletakkan
   bangunan itu satu per satu dengan tangan. Kita menulis aturan, lalu komputer membangun kotanya.""", t=[KARTU, G("petaKota")]),
 B("""Buat file kota.js. Kita mengimpor Three.js dan scene dari dunia.js. Lalu kita menentukan ukuran kota dalam meter. P adalah jarak
   antarjalan, yaitu tujuh puluh meter. RW adalah setengah lebar jalan, dan SW adalah lebar trotoar. Kota kita punya empat kali
   empat blok, dengan lima jalan mendatar dan lima jalan tegak. Array kosong di bawahnya akan diisi saat kota dibangun.""", "L1-L2"),
 B("""Kalau kita memakai Math.random, kota akan berubah setiap kali halaman dimuat. Fungsi acak ini memberi deret angka yang selalu sama
   untuk seed yang sama. Dengan seed dua ribu dua puluh enam, Kota Senja selalu berbentuk sama, di laptopmu maupun di laptopku.""", "L3", t=[G("seed"), "rek"]),
 B("""Fungsi tekstur memuat gambar dari folder public, lalu mengulangnya sesuai jumlah yang kita minta. Tekstur warna perlu
   diberi tahu bahwa isinya warna sRGB, supaya tidak tampak pucat.""", "L4"),
 B("""Aspal dan paving masing-masing memakai tiga tekstur, yaitu warna, normal map yang memberi kesan permukaan kasar, dan roughness map
   yang mengatur bagian mana yang mengilap.""", "L5"),
 B("""Fasad ruko tidak memakai foto, melainkan digambar dengan canvas. Fungsi kanvas membuat canvas, menggambarnya, lalu mengubahnya
   menjadi tekstur. Fungsi fasad menggambar dinding, tiga jendela, dan rolling door. Fasad punya versi malam, di mana hanya jendela
   yang menyala. Versi malam ini baru kita pakai di bab sebelas.""", "L6-L7"),
 B("""Fungsi petakBlok membagi satu blok menjadi deretan bangunan di keempat tepinya. Sisi utara dan selatan masing-masing berisi enam
   bangunan selebar sembilan meter, sedangkan sisi barat dan timur berisi tiga bangunan. Setiap bangunan mencatat arah hadapnya dan
   nama jalannya. Bagian dalam blok dicatat sebagai dinding, supaya motor tidak bisa menembusnya.""", "L8", t=[G("blok"), "rek"]),
 B("""Kota ini punya sekitar empat ratus bangunan. Kalau setiap bangunan menjadi mesh sendiri, browser harus mengirim empat ratus
   perintah gambar, atau draw call, ke kartu grafis setiap frame. InstancedMesh menggambar semua bangunan yang bentuknya sama dalam satu
   draw call. Setiap salinan hanya punya posisi, ukuran, dan warna sendiri.""", "L9-L10", t=[G("instanced"), "rek"]),
 B("""Fungsi bangunKota membuat tanah aspal yang luas, lalu trotoar di setiap blok. Bangunan dari setiap blok dibagi acak ke tiga
   varian fasad, lalu setiap varian digambar dengan satu InstancedMesh.""", "L11"),
 B("""Di main.js, kotak dan materialnya kita hapus. Kita memanggil bangunKota, lalu untuk sementara membuat kamera terbang mengelilingi
   kota. Simpan, dan Kota Senja muncul untuk pertama kalinya.""", "L12-L16", t=["rek", K("b03")]),
]

# ------------------------------------------------------------------ BAB 4
JUDUL["B04"] = ("Bab 4", "Rumah, toko, dan lampu jalan")
N["B04"] = [
 B("""Bab empat. Kota yang isinya ruko semua terasa seperti kompleks pergudangan. Kita menambahkan rumah, tujuh toko tempat mengambil
   pesanan, lampu jalan, dan polisi tidur.""", t=[KARTU]),
 B("""Fungsi rumahTeks menggambar dinding putih, dua jendela, dan pintu kayu. Seperti fasad ruko, rumah juga punya versi malam.""", "L1"),
 B("""Fungsi papanNama menulis nama toko di atas warna khasnya. Daftar NAMA_TOKO berisi tujuh toko, dari Martabak Bang Udin sampai
   Nasi Goreng Mas Yanto. Nanti, pesanan nasi goreng hanya bisa diambil di toko nasi goreng, bukan di titik acak.""", "L2-L3"),
 B("""Fungsi titikDepan menghitung tempat motor berhenti di depan sebuah bangunan, yaitu di tepi jalan, setelah trotoar.""", "L4"),
 B("""Fungsi isiRumah memakai dua InstancedMesh, yaitu badan rumah dan atap limas berwarna genteng. Setiap rumah diberi nomor urut per
   jalan, misalnya Jalan Mawar nomor tiga. Daftar rumah ini menjadi alamat tujuan antar.""", "L5"),
 B("""Fungsi pasangToko memilih tujuh ruko, lalu memasang papan nama dan kanopi berwarna di depannya. Nama, titik berhenti, dan nama jalan
   setiap toko dicatat untuk misi nanti.""", "L6"),
 B("""Lampu jalan dipasang setiap tiga puluh lima meter di kedua sisi jalan. Batang dan kepala lampu memakai InstancedMesh juga.
   Posisi batangnya dicatat di array tiang, supaya motor bisa menabraknya.""", "L7"),
 B("""Polisi tidur digambar dengan tekstur belang kuning hitam, dan dipasang di dua titik pada setiap jalan bagian dalam.""", "L8"),
 B("""Sekarang bangunKota perlu membagi bangunan. Blok yang jumlah nomor baris dan kolomnya genap menjadi perumahan, sedangkan sisanya
   menjadi deretan ruko. Lalu kita memanggil keempat fungsi baru di akhir bangunKota.""", "L9-L11"),
 B("""Supaya detailnya terlihat, kamera di main.js kita turunkan menjadi dua puluh dua meter dan lebih dekat ke pusat kota. Simpan, lalu
   perhatikan rumah, toko, dan lampu jalan yang baru.""", "L12", t=["rek", K("b04")]),
]

# ------------------------------------------------------------------ BAB 5
JUDUL["B05"] = ("Bab 5", "Fisika motor")
N["B05"] = [
 B("""Bab lima, bagian yang paling seru. Banyak game sederhana menggerakkan kendaraan dengan menambah posisi setiap frame. Hasilnya
   seperti mobil mainan yang meluncur di atas es. Kita memakai bicycle model, yaitu model fisika yang menganggap motor punya dua roda,
   dan setiap roda menghasilkan gaya.""", t=[KARTU, G("sepeda")]),
 B("""Buat file motor.js. File ini sengaja tidak memakai Three.js, supaya bisa diuji tanpa browser. Objek BK berisi angka-angka motor
   bebek, yaitu massa dua ratus lima kilogram, jarak roda ke titik berat, daya mesin, kekuatan rem, hambatan udara, dan kekakuan ban.
   Fungsi dekati menggerakkan sebuah nilai menuju target secara bertahap.""", "L1"),
 B("""Fungsi buatMotor membuat keadaan awal motor. X dan z adalah posisi, psi adalah arah hadap, u adalah kecepatan maju, v adalah
   kecepatan menyamping, dan r adalah kecepatan berputar.""", "L2"),
 B("""Ban hanya bisa mencengkeram aspal sampai batas tertentu, yaitu koefisien gesek mu dikali beban di atas ban. Gaya untuk mengerem dan
   gaya untuk berbelok berbagi batas yang sama. Ini disebut lingkaran gesek, atau friction circle. Kalau kamu mengerem keras sambil
   berbelok, gaya beloknya ikut berkurang. Fungsi lingkaranGesek memotong gaya total supaya tidak keluar dari lingkaran itu.""", "L3", t=[G("gesek"), "rek"]),
 B("""Fungsi langkahMotor dipanggil seratus dua puluh kali per detik. Gas, rem, dan setir tidak berubah seketika, seperti tangan
   pengendara sungguhan. Makin cepat motor melaju, makin sedikit setir boleh diputar.""", "L4"),
 B("""Untuk sementara, beban motor dibagi tetap ke roda depan dan roda belakang. Roda belakang mendorong dengan daya mesin, tetapi
   tidak lebih dari batas gaya maksimumnya. Saat gas dilepas, rem mesin memperlambat motor. Rem depan lebih kuat daripada rem
   belakang, dan keduanya dibatasi grip ban.""", "L5"),
 B("""Ban yang diarahkan sedikit menyimpang dari arah geraknya menghasilkan gaya samping. Sudut penyimpangan ini disebut sudut slip.
   Gaya samping sebanding dengan sudut slip dan beban roda, lalu dipotong oleh lingkaran gesek.""", "L6", t=[G("slip"), "rek"]),
 B("""Hambatan udara bertambah sebanding kuadrat kecepatan, sedangkan hambatan gulir hampir tetap. Semua gaya dijumlahkan menjadi gaya maju,
   gaya samping, dan momen putar.""", "L7"),
 B("""Terakhir, hukum Newton. Percepatan sama dengan gaya dibagi massa, lalu kecepatan dan posisi diperbarui. Pada kecepatan sangat
   rendah, sudut slip menjadi tidak stabil, jadi motor kita buat mengikuti arah roda saja.""", "L8"),
 B("""Sekarang kita cek kerjaan AI. Saat merancang angka-angka ini, Claude menyebut jarak pengereman dari empat puluh kilometer per jam
   kira-kira delapan meter di aspal kering. Klaim seperti ini jangan langsung dipercaya. Kita mengujinya dengan Vitest. Buat folder
   test, lalu file fisika.test.js.""", "L9", t=[C("Cek kerjaan AI", "Klaim: dari 40 km/jam, motor berhenti ± 8 meter", "Jangan langsung percaya: kita uji sendiri", warna="coral"), "rek"]),
 B("""Fungsi jarakRem mensimulasikan pengereman penuh sampai motor berhenti, lalu mengembalikan jarak tempuhnya. Uji pertama memastikan
   lingkaran gesek tidak pernah melebihi mu dikali beban. Uji berikutnya memastikan jarak rem di aspal kering kurang dari sepuluh
   meter, dan aspal basah membuat jarak rem lebih panjang.""", "L10-L12"),
 B("""Buka terminal kedua, lalu jalankan npm test. Keempat uji lulus. Jarak rem di aspal kering memang di bawah sepuluh meter, dan aspal
   basah lebih panjang. Jadi, kali ini klaim AI-nya benar, tetapi kita tahu karena sudah mengujinya sendiri.""", "TERM2", T("npm test", 6)),
 B("""Sekarang tombolnya. File input.js menyimpan tombol mana yang sedang ditekan. W atau panah atas untuk gas, S untuk rem, A dan D
   untuk setir. Nilai setir positif berarti berbelok ke kiri.""", "L13-L14"),
 B("""Di main.js, kita membuat motor di Jalan Kenanga dan untuk sementara menggambarnya sebagai kotak oranye. Bagian terpenting adalah
   langkah fisika tetap. Layar laptop bisa enam puluh frame per detik, layar HP bisa seratus dua puluh. Kalau fisika dihitung per
   frame, motor akan melaju lebih cepat di HP. Jadi, waktu yang berlalu kita kumpulkan, lalu fisika dihitung tepat setiap seratus dua
   puluh per detik, berapa pun FPS layarnya.""", "L15-L18", t=[G("langkahTetap"), "rek"]),
 B("""Setelah fisika, kotak mengikuti posisi dan arah motor, dan kamera mengikuti dari belakang. Simpan, klik layar game, lalu tekan W.
   Kotak oranye kita menarik gas, berbelok, dan mengerem dengan fisika sungguhan.""", "L19", t=["rek", K("b05")]),
]

# ------------------------------------------------------------------ BAB 6
JUDUL["B06"] = ("Bab 6", "Model motor dan kamera")
N["B06"] = [
 B("""Bab enam. Kotak oranye sudah bergerak dengan benar, sekarang kita memberinya wujud. Model motor bebek biru dan helm putih berasal
   dari film animasi Paket Terakhir Malam Ini, yang dibuat di Blender lalu diekspor ke format glTF.""", t=[KARTU, G("gltf")]),
 B("""Buat file model.js. Selain Three.js dan scene, kita mengimpor GLTFLoader. Fungsi tabung membuat kapsul dari titik a ke titik b,
   untuk lengan dan kaki pengendara.""", "L1-L2"),
 B("""Fungsi buatModelMotor membuat dua grup. Grup akar mengikuti posisi dan arah motor, sedangkan grup badan bisa dimiringkan. Mas Adit
   kita susun dari kapsul dan bola, dengan jaket biru dongker dan celana gelap.""", "L3"),
 B("""GLTFLoader memuat motor_bebek.glb. Roda depan dan roda belakang adalah objek terpisah, jadi kita menyimpannya untuk diputar nanti.
   Helm dimuat juga, lalu digeser supaya pusatnya tepat di atas kepala.""", "L4"),
 B("""Fungsi perbaruiModel menyalin posisi dan arah dari fisika ke model. Roda berputar sejauh jarak tempuh dibagi jari-jari roda,
   yaitu dua puluh sembilan sentimeter.""", "L5"),
 B("""Buat file kamera.js. Kamera ini mengikuti motor dari belakang, makin jauh dan makin tinggi saat motor makin cepat. Kamera tidak
   langsung melompat ke tujuannya, melainkan menyusul dengan halus. Rumus satu dikurangi e pangkat minus lima kali dt membuat kehalusan
   ini sama di layar enam puluh maupun seratus dua puluh hertz. Sudut pandang kamera juga melebar saat ngebut, supaya kecepatan
   terasa.""", "L6-L7", t=[G("kamera"), "rek"]),
 B("""Di main.js, kotak oranye dan kamera sementara kita hapus, lalu diganti dengan perbaruiModel dan ikutiMotor. Simpan, lalu jalankan.
   Mas Adit kini mengendarai motor bebeknya di Kota Senja.""", "L8-L13", t=["rek", K("b06")]),
]

# ------------------------------------------------------------------ BAB 7
JUDUL["B07"] = ("Bab 7", "Suspensi, miring, dan jatuh")
N["B07"] = [
 B("""Bab tujuh. Motor kita masih terasa kaku. Ia tidak merasakan trotoar dan polisi tidur, tidak miring saat berbelok, dan tidak pernah
   jatuh. Kita akan membereskan semuanya, sekaligus memperbaiki kesalahan yang dibuat AI.""", t=[KARTU]),
 B("""Di akhir kota.js, fungsi tinggiTanah memberi tahu tinggi permukaan di titik mana pun. Trotoar setinggi lima belas sentimeter.
   Polisi tidur setinggi delapan sentimeter, dengan bentuk melengkung dari rumus kosinus kuadrat, supaya roda naik dan turun dengan
   mulus.""", "L1"),
 B("""Di motor.js, saat motor jatuh, ia meluncur sambil melambat, lalu berbaring miring. Setelah satu koma delapan detik, motor berdiri
   lagi.""", "L2"),
 B("""Sekarang cek kerjaan AI. Di versi pertama dari AI, kalau setir diputar penuh di atas enam puluh enam kilometer per jam, motor
   langsung tergelincir dan jatuh. Penyebabnya, setir boleh diputar lebih jauh daripada yang sanggup ditahan ban. Pengendara sungguhan
   tidak berbuat begitu. Jadi, kita menambahkan bantuan setir. Kecepatan kuadrat dibagi jari-jari belokan tidak boleh melebihi grip
   ban.""", "L3", t=[C("Cek kerjaan AI", "Versi pertama: belok penuh di atas 66 km/jam → langsung jatuh", "Penyebab: setir diputar melebihi grip ban", "Perbaikan: batasi sudut setir, v² / R ≤ grip", warna="coral"), "rek"]),
 B("""Motor bebek tidak punya gigi mundur, jadi pengendara mendorongnya dengan kaki. Kalau tombol R ditekan saat motor hampir diam, motor
   mundur pelan, paling cepat satu koma tiga meter per detik, tanpa selip.""", "L4"),
 B("""Suspensi kita anggap sebagai pegas dan peredam. Pegas mendorong motor ke atas saat roda naik, dan peredam mencegahnya terus memantul.
   Kita juga menghitung perpindahan beban. Saat mengerem, beban pindah ke roda depan, sehingga roda depan mencengkeram lebih kuat dan
   roda belakang lebih mudah mengunci.""", "L5", t=[G("pegas"), "rek"]),
 B("""Kita menyimpan grip kedua roda untuk mendeteksi selip. Lalu, motor tidak boleh mundur sendiri saat rem ditekan dan tombol mundur
   tidak ditekan.""", "L6-L7"),
 B("""Saat berbelok, motor harus miring supaya tidak terjungkal. Sudut miringnya mengikuti rumus tangen theta sama dengan kecepatan
   kuadrat dibagi g dikali jari-jari. Kalau roda belakang kehilangan grip saat melaju, motor tergelincir dan jatuh.""", "L8", t=[G("miring"), "rek"]),
 B("""Di input.js, tombol R menjadi tombol mundur. Di main.js, fungsi datar diganti dengan tinggiTanah. Simpan, lalu coba naik ke trotoar
   dan lewati polisi tidur. Motor kini terangkat, miring saat berbelok, dan bisa jatuh kalau kamu terlalu nekat.""", "L9-L12", t=["rek", K("b07")]),
]

# ------------------------------------------------------------------ BAB 8
JUDUL["B08"] = ("Bab 8", "Tabrakan")
N["B08"] = [
 B("""Bab delapan. Sekarang motor masih bisa menembus bangunan dan tiang lampu. Kita menulis deteksi tabrakan sendiri, tanpa pustaka
   fisika, karena bentuk dunia kita sederhana, yaitu kotak dan lingkaran.""", t=[KARTU]),
 B("""Buat file tabrakan.js. Motor diwakili tiga lingkaran berjari-jari tiga puluh empat sentimeter, yaitu di depan, di tengah, dan di
   belakang. Tiga lingkaran ini lebih mirip bentuk motor yang memanjang daripada satu lingkaran besar.""", "L1", t=[G("tigaLingkaran"), "rek"]),
 B("""Fungsi dorong mengeluarkan motor dari benda yang ditabrak, lalu memantulkan kecepatannya. Kecepatan yang menghadap benda dibalik dan
   dikecilkan, sedangkan kecepatan yang menyamping dikurangi gesekan. Fungsi ini mengembalikan seberapa keras benturannya.""", "L2"),
 B("""Fungsi lawanKotak mencari titik pada kotak yang paling dekat dengan pusat lingkaran. Kalau jaraknya kurang dari jari-jari, berarti
   terjadi tabrakan. Kalau pusat lingkaran sudah masuk ke dalam kotak, motor dikeluarkan lewat sisi yang paling dekat.""", "L3", t=[G("titikTerdekat"), "rek"]),
 B("""Fungsi tabrakMotor memeriksa ketiga lingkaran terhadap semua dinding blok, mobil, dan tiang lampu, lalu mengembalikan benturan
   yang paling keras. Karena pemeriksaan ini berjalan seratus dua puluh kali per detik, motor yang ngebut tetap tidak sempat menembus
   tembok.""", "L4"),
 B("""Di main.js, tabrakan diperiksa setelah langkah fisika. Untuk sementara, daftar mobilnya masih kosong. Benturan di atas lima koma dua
   meter per detik, atau sekitar sembilan belas kilometer per jam, membuat motor jatuh. Simpan, lalu coba tabrak bangunan.""", "L5-L6", t=["rek", K("b08")]),
]

# ------------------------------------------------------------------ BAB 9
JUDUL["B09"] = ("Bab 9", "Pesanan dan paket rapuh")
N["B09"] = [
 B("""Bab sembilan. Sekarang Mas Adit mulai bekerja. Ia mengambil pesanan di toko yang sesuai, lalu mengantarnya ke rumah pelanggan.
   Bagian yang membuat game ini menantang adalah paket yang rapuh. Es kopi bisa tumpah dan telur bisa pecah kalau kamu mengemudi
   sembarangan.""", t=[KARTU, G("misi")]),
 B("""Paket merasakan percepatan. Di akhir langkahMotor, kita menghitung percepatan maju, menyamping, dan naik turun, dalam satuan g.
   Nilainya dihaluskan sedikit, seperti busa di dalam boks yang meredam guncangan.""", "L1"),
 B("""Buat file paket.js. Setiap barang punya batas guncangan dan kepekaan sendiri. Es kopi susu paling peka terhadap belokan, karena
   isinya bisa tumpah. Dokumen fotokopi hampir tidak peduli guncangan.""", "L2"),
 B("""Guncangan efektif adalah gabungan ketiga arah, masing-masing dikali kepekaan barangnya. Kalau melebihi batas, kondisi paket berkurang
   sebanding kuadrat kelebihannya. Jadi, sedikit lewat batas hanya merusak sedikit, tetapi ngebut di polisi tidur bisa menghancurkan
   paket.""", "L3", t=[G("guncang"), "rek"]),
 B("""Cek kerjaan AI lagi. Di versi pertama, paket telur selalu rusak di polisi tidur, bahkan saat motor berjalan sangat pelan. Penyebabnya,
   guncangan naik turun dihitung mentah tanpa diredam. Perbaikannya adalah penghalusan yang baru saja kita tulis. Sekarang, melintas
   pelan hampir tidak merusak telur, sedangkan melintas kencang tetap memecahkannya.""", t=[C("Cek kerjaan AI", "Versi pertama: telur rusak di polisi tidur pada kecepatan berapa pun", "Penyebab: guncangan naik turun tidak diredam", "Perbaikan: guncangan dihaluskan seperti busa di boks", warna="coral")]),
 B("""Sekarang tampilan di layar. Di index.html, tambahkan div hud berisi kecepatan, uang, kartu pesanan, batang kondisi paket, panah
   penunjuk arah, dan pesan.""", "L4"),
 B("""Di style.css, setiap bagian HUD ditempatkan di pojok layar. Pointer events none membuat HUD tidak menghalangi klik ke game.""", "L5"),
 B("""Buat file hud.js. Fungsi pesan menampilkan tulisan di tengah layar selama tiga detik. Fungsi perbaruiHud menampilkan kecepatan dalam
   kilometer per jam, uang, dan isi kartu pesanan. Warna batang kondisi berubah dari hijau, kuning, sampai merah. Panah penunjuk
   menghitung arah tujuan dilihat dari arah hadap motor.""", "L6-L7"),
 B("""Buat file misi.js. Kita mengimpor daftar toko dan rumah dari kota.js, daftar barang dari paket.js, serta fungsi pesan dari hud.js.
   Ada delapan nama pelanggan yang dipilih acak.""", "L8"),
 B("""Penanda tujuan berupa cincin di jalan dan sinar tembus pandang yang terlihat dari jauh. Warnanya oranye untuk tempat mengambil
   barang, dan biru untuk alamat antar.""", "L9-L10"),
 B("""Fungsi pesananBaru memilih barang secara acak, lalu mencari toko yang menjualnya. Alamat antarnya adalah rumah yang jaraknya paling
   sedikit sembilan puluh meter dari toko.""", "L11"),
 B("""Fungsi langkahMisi menghitung guncangan selama paket dimuat. Kalau motor sudah berhenti di dalam lingkaran tujuan, barang diambil.
   Batas waktu antar dihitung dari jarak ke rumah pelanggan.""", "L12"),
 B("""Saat paket diterima, bintang dikurangi karena paket rusak atau terlambat. Lima bintang mendapat tip tiga ribu rupiah, dan bayarannya
   mengikuti kondisi paket. Pesanan berikutnya muncul dua setengah detik kemudian.""", "L13"),
 B("""Fungsi benturan menjatuhkan motor saat tabrakan keras, dan merusak paket sebanding kuadrat kecepatan benturan. Fungsi denda dipakai
   nanti untuk pelanggaran lampu merah.""", "L14"),
 B("""Di main.js, kita mengimpor misi dan HUD, lalu mengganti aturan jatuh sementara dengan fungsi benturan. Pesanan pertama muncul saat
   pemain pertama kali menekan gas. Simpan, lalu coba antar pesanan pertamamu dengan hati-hati.""", "L15-L19", t=["rek", K("b09")]),
]

# ------------------------------------------------------------------ BAB 10
JUDUL["B10"] = ("Bab 10", "Lalu lintas")
N["B10"] = [
 B("""Bab sepuluh. Kota tanpa kendaraan lain terasa sepi. Kita menambahkan enam belas mobil dan lampu lalu lintas di setiap perempatan.
   Mobil-mobil ini berhenti saat lampu merah, menjaga jarak dengan mobil di depannya, dan tidak menabrak motor kita.""", t=[KARTU]),
 B("""Buat file lalulintas.js. Fungsi nyala menentukan warna lampu dari waktu. Satu siklus berlangsung dua puluh dua detik, yaitu hijau
   tujuh detik, kuning tiga detik, dan merah sisanya. Lampu untuk jalan tegak digeser setengah siklus.""", "L1-L2", t=[G("siklus"), "rek"]),
 B("""Cek kerjaan AI. Di versi pertama, empat dari delapan belas mobil macet selamanya di perempatan, karena kedua arah bisa hijau
   bersamaan dan mobil saling menunggu. Dengan siklus ini, selalu ada satu detik saat semua lampu merah, sehingga perempatan kosong
   sebelum arah lain berjalan.""", t=[C("Cek kerjaan AI", "Versi pertama: 4 dari 18 mobil macet selamanya", "Penyebab: dua arah bisa hijau bersamaan", "Perbaikan: 1 detik semua merah di tiap pergantian", warna="coral")]),
 B("""Fungsi pasangLampuLaluLintas memasang tiang dan tiga bola lampu untuk setiap arah di sembilan perempatan. Bola dengan warna yang sama
   berbagi satu material, jadi untuk menyalakannya kita cukup mengubah satu angka.""", "L3"),
 B("""Fungsi buatMobil menyusun mobil dari kotak badan, kabin kaca, lampu depan, dan lampu rem.""", "L4"),
 B("""Fungsi posisikan menghitung posisi, kecepatan, dan kotak tabrakan mobil dari jaraknya di sepanjang jalan. Mobil berjalan di lajur
   kiri, sesuai aturan di Indonesia.""", "L5"),
 B("""Fungsi buatLaluLintas membuat enam belas mobil dengan warna, jalan, dan arah yang berbeda-beda. Perhatikan bahwa posisikan langsung
   dipanggil saat mobil dibuat. Saat versi ini pertama kali dijalankan, tulisan Tabrakan muncul di detik pertama, padahal motor masih
   diam. Ternyata kotak tabrakan mobil belum terisi sebelum langkah pertama. Ini juga kesalahan AI yang ketahuan karena kita mencobanya
   sendiri.""", "L6"),
 B("""Fungsi langkahLaluLintas mengatur kecepatan setiap mobil. Mobil melambat untuk berhenti di garis saat lampu merah, atau saat lampu
   kuning dan garisnya masih jauh. Rumus akar dari dua kali perlambatan kali jarak membuat mobil berhenti dengan mulus.""", "L7"),
 B("""Mobil juga menjaga jarak dengan mobil di depannya dan dengan motor kita. Mobil yang sampai di ujung kota muncul lagi dari ujung
   yang lain. Setelah itu, lampu yang aktif dinyalakan terang dan yang lain diredupkan.""", "L8"),
 B("""Fungsi terobosMerah mendeteksi saat motor baru memasuki perempatan, ketika lampu untuk arah motor sedang merah.""", "L9"),
 B("""Di main.js, kita mengimpor lalu lintas dan denda, membuat mobil, memeriksa tabrakan dengan mobil, lalu menjalankan langkah lalu lintas
   dan denda lima ribu rupiah untuk penerobos lampu merah. Simpan, dan kota kita kini hidup.""", "L10-L13", t=["rek", K("b10")]),
]

# ------------------------------------------------------------------ BAB 11
JUDUL["B11"] = ("Bab 11", "Malam dan hujan")
N["B11"] = [
 B("""Bab sebelas. Kota Senja paling cantik saat malam, ketika jendela dan lampu jalan menyala. Hujan membuat jalan licin dan mengilap.
   Kita menambahkan keduanya, dengan tombol N untuk malam dan H untuk hujan.""", t=[KARTU]),
 B("""Cek kerjaan AI yang terakhir. Saat matahari terbenam pelan-pelan, versi pertama memotret ulang environment map di setiap frame, dan
   game menjadi sangat lambat. Kita mengubah aturMatahari supaya bisa memindahkan matahari tanpa memotret ulang.""", "L1-L2", t=[C("Cek kerjaan AI", "Versi pertama: memotret ulang langit di setiap frame", "Akibat: peralihan malam sangat patah-patah", "Perbaikan: potret hanya di awal, tengah, dan akhir", warna="coral"), "rek"]),
 B("""Di model.js, kita menambahkan lampu depan motor berupa SpotLight. Saat siang, intensitasnya nol.""", "L3"),
 B("""Buat file cuaca.js. Objek cuaca menyimpan seberapa malam saat ini, target malamnya, status hujan, dan koefisien gesek jalan. Tombol N
   dan H mengubah targetnya.""", "L4"),
 B("""Langit Sky menjadi hitam saat matahari di bawah cakrawala. Jadi, kita membuat kubah langit malam berwarna biru tua dengan gradasi,
   yang makin pekat saat malam tiba.""", "L5"),
 B("""Di bawah setiap lampu jalan, kita menggambar genangan cahaya berupa lingkaran bergradasi. Additive blending menjumlahkan warnanya ke
   warna aspal, sehingga aspal tampak diterangi lampu, tanpa menghitung ratusan lampu sungguhan.""", "L6", t=[G("genangan"), "rek"]),
 B("""Hujan berupa tiga ribu garis pendek yang jatuh di sekitar kamera. Karena selalu mengikuti kamera, tiga ribu garis sudah cukup untuk
   memenuhi pandangan.""", "L7"),
 B("""Fungsi langkahCuaca mengubah senja menjadi malam dalam empat detik. Warna langit diperbarui setiap frame, tetapi pantulannya hanya
   dipotret ulang tiga kali. Matahari meredup, kabut menggelap, jendela dan lampu jalan menyala, dan lampu motor dinyalakan.""", "L8"),
 B("""Saat hujan, koefisien gesek turun dari nol koma delapan lima menjadi nol koma lima lima, dan aspal menjadi lebih gelap dan mengilap.
   Ingat hasil uji di bab lima. Jarak rem kini lebih panjang, jadi rem lebih awal.""", "L9"),
 B("""Di main.js, kita memasang cuaca, mengirim koefisien gesek ke motor setiap langkah fisika, lalu menjalankan langkahCuaca. Simpan, tekan
   N, lalu tekan H.""", "L10-L13", t=["rek", K("b11")]),
]

# ------------------------------------------------------------------ BAB 12
JUDUL["B12"] = ("Bab 12", "Main di HP dan rilis")
N["B12"] = [
 B("""Bab dua belas. HP tidak punya keyboard, jadi kita menambahkan empat tombol sentuh, yaitu kiri, kanan, rem, dan gas. Di index.html,
   tambahkan div sentuh berisi keempat tombol.""", "L1", t=[KARTU, "rek"]),
 B("""Di style.css, tombol sentuh disembunyikan secara bawaan. Media query pointer coarse hanya aktif di layar sentuh, jadi tombolnya
   hanya muncul di HP dan tablet. Touch action none mencegah browser menggeser halaman saat tombol ditekan.""", "L2"),
 B("""Di input.js, setiap tombol mendengarkan pointer events. Pointerdown berarti tombol ditekan, sedangkan pointerup dan pointerleave berarti
   dilepas. Keduanya memakai fungsi hitung yang sama dengan keyboard.""", "L3"),
 B("""Untuk mencoba di HP, sambungkan HP dan laptop ke Wi-Fi yang sama. Karena script dev memakai pilihan host, Vite menampilkan alamat
   Network. Buka alamat itu di browser HP.""", t=[C("Mencoba di HP", "HP dan laptop di Wi-Fi yang sama", "Lihat alamat Network di terminal Vite", "Buka alamat itu di browser HP"), K("b12")]),
 B("""Untuk membagikan game ini, jalankan npm run build. Vite mengumpulkan semua file menjadi folder dist yang kecil dan cepat. Folder dist
   bisa diunggah ke layanan hosting statis gratis, misalnya Netlify, Vercel, atau GitHub Pages.""", T("npm run build", 6)),
 B("""Selamat, kamu sudah membangun game tiga dimensi dari folder kosong, dengan fisika motor, tabrakan, misi antar, lalu lintas, malam,
   dan hujan. Versi lengkap Kota Senja punya pejalan kaki, ojek online lain, gerobak, kucing oren, Gang Melati, dan suara. Kodenya juga
   ada di GitHub, dan cara kerjanya dibahas di video bedah game Kurir Senja.""", t=[K("p0", 38, 50)]),
 B("""Sebagai tantangan, coba tambahkan barang pesanan baru dengan kepekaan guncangan sendiri, atau ubah angka di objek BK, lalu rasakan
   bedanya. Kalau kamu memakai AI untuk mengubahnya, jangan lupa menguji hasilnya sendiri, seperti yang kita lakukan di video ini.
   Sampai jumpa di video berikutnya.""", t=[G("tantangan")]),
]

URUT = ["P0", "P1"] + [f"B{n:02d}" for n in range(1, 13)]
