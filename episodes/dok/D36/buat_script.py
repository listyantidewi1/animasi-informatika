# Menyusun script.json D36 "Penipuan tiket konser BTS di Jakarta" (permintaan Bu Dewi 26 Des 2026 03.39 WIB, "video mendesak").
# Semua fakta dari SUMBER.md. Identitas terduga pelaku dan korban tidak disebut. Tanpa wajah, musik, atau logo BTS.
# Jalankan dari folder D36.
import json, re
SEG = ["Kait", "Mengapa tiket ini jadi sasaran", "Tiket yang sudah ditukar orang lain", "Apa yang sebenarnya bocor",
       "Teman yang menawarkan bantuan", "Jasa war tiket dan modus lainnya", "Memeriksa sebelum transfer",
       "Kalau sudah terlanjur", "Penutup"]
B = [
 # 0 Kait: kejadian dulu; cara kerjanya ditahan sampai b3_5
 ("b0_1", "Bayangkan kamu sudah menunggu konser ini selama enam bulan. Kamu datang ke loket penukaran di GBK, membawa e-voucher dan KTP, lalu petugas berkata bahwa tiketmu sudah ditukar oleh orang lain."),
 ("b0_2", "Padahal, kamu tidak pernah memberikan tiket itu kepada siapa pun. Kamu hanya pernah mengunggah fotonya ke media sosial, dan barcode-nya sudah kamu tutup dengan stiker."),
 ("b0_3", "Kejadian seperti ini benar-benar terjadi menjelang konser BTS di Jakarta, dan polisi sudah menangkap seorang terduga pelaku di lokasi penukaran."),
 ("b0_4", "Jadi, kalau barcode sudah ditutup, bagian mana dari foto itu yang dipakai untuk mengambil tiket? Kita akan membedahnya pelan-pelan."),
 ("b0_5", "Setelah menonton, kamu bisa memeriksa foto tiketmu sendiri sebelum diunggah, dan kamu bisa menilai orang yang menawarkan bantuan membeli tiket sebelum mentransfer uang."),
 # 1 Mengapa tiket ini jadi sasaran
 ("b1_1", "Konser BTS di Stadion Utama Gelora Bung Karno digelar tiga hari, yaitu tanggal dua puluh enam, dua puluh tujuh, dan dua puluh sembilan Desember 2026. Jumlah penontonnya diperkirakan sekitar seratus delapan puluh ribu orang."),
 ("b1_2", "Menurut CNBC Indonesia, tiket penjualan umum untuk hari pertama dan kedua habis dalam sekitar sebelas menit. Tiket hari ketiga yang ditambahkan kemudian juga habis dalam waktu kurang dari setengah jam."),
 ("b1_3", "Harga resmi tiket VIP di tiket.com, sudah termasuk pajak dan biaya admin, adalah sekitar lima juta tujuh puluh lima ribu rupiah. Tetapi CNN Indonesia menemukan penggemar yang membayar dua puluh juta rupiah untuk satu tiket VIP hari pertama."),
 ("b1_4", "Di sinilah masalahnya dimulai. Ketika barang yang dicari jauh lebih sedikit daripada orang yang mencarinya, orang bersedia membayar mahal, dan mudah percaya kepada siapa saja yang mengaku bisa membantu."),
 ("b1_5", "Penipu tidak perlu meretas sistem tiket. Mereka cukup memanfaatkan dua hal, yaitu data yang kita bagikan sendiri, dan kepercayaan kita kepada orang lain."),
 # 2 Tiket yang sudah ditukar orang lain
 ("b2_1", "Kita mulai dari kasus di GBK. Pada tanggal dua puluh tiga Desember, para penggemar mengamankan seorang perempuan di lokasi penukaran tiket di Hall Basket GBK, lalu menyerahkannya kepada polisi."),
 ("b2_2", "Menurut keterangan Polsek Tanah Abang, terduga pelaku mengambil data pembeli dari foto bukti pembelian yang diunggah ke media sosial tanpa menyamarkan bagian-bagian penting."),
 ("b2_3", "Dengan data itu, ditambah identitas dan dokumen palsu, ia menukarkan tiket milik orang lain tanpa sepengetahuan pemiliknya. Tiket hasil penukaran itu lalu dijual lagi dengan harga yang lebih murah supaya cepat laku."),
 ("b2_4", "Pemilik tiket yang asli baru tahu ketika mereka datang ke loket, karena tiketnya ternyata sudah lebih dulu ditukar."),
 ("b2_5", "Polisi menyita tujuh tiket sebagai barang bukti. Kerugian sementara sekitar empat puluh tiga juta rupiah, dan angka itu masih bisa bertambah. Terduga pelaku dijerat pasal penipuan dan penggelapan dengan ancaman paling lama empat tahun penjara."),
 # 3 Apa yang sebenarnya bocor
 ("b3_1", "Sekarang kita bedah lembar e-voucher seperti seorang programmer membaca sebuah formulir. Lembar itu tidak hanya berisi barcode."),
 ("b3_2", "Di dalamnya biasanya ada nama pemesan, nomor pesanan atau order ID, kategori dan hari konser, alamat email, dan kadang tautan untuk membuka detail pesanan."),
 ("b3_3", "Lalu, mari kita lihat aturan penukaran resmi. Pemilik tiket datang membawa e-voucher dan identitas asli yang namanya sama dengan nama di tiket. Kalau tidak bisa datang, ia boleh diwakili oleh orang lain yang membawa e-voucher cetak, surat kuasa bermeterai, dan salinan identitas pemilik tiket."),
 ("b3_4", "Coba perhatikan. Hampir semua bahan itu berupa informasi yang bisa disalin. Nama bisa dibaca dari foto, nomor pesanan bisa diketik ulang, dan salinan KTP bisa dibuat siapa saja yang tahu isinya."),
 ("b3_5", "Inilah jawaban pertanyaan kita di awal. Menutup barcode hanya mengamankan satu bagian. Menurut laporan media, nomor pesanan dan tautan di bagian bawah e-voucher masih terlihat di banyak foto, dan tautan itu disebut bisa membuka data pemilik tiket."),
 ("b3_6", "Dalam ilmu komputer, ini mirip dengan bearer token, yaitu tanda masuk yang tidak menanyakan siapa kamu. Siapa pun yang memegang datanya akan dianggap sebagai pemiliknya, dan siapa pun yang datang lebih dulu ke loket, dialah yang mendapat wristband."),
 ("b3_7", "Jadi, foto e-voucher sebaiknya diperlakukan seperti foto kunci rumah. Walaupun sebagian ditutup, bentuk kuncinya masih bisa ditiru dari bagian yang terlihat."),
 # 4 Teman yang menawarkan bantuan
 ("b4_1", "Modus kedua tidak membutuhkan data sama sekali. Yang dibutuhkan hanyalah kepercayaan."),
 ("b4_2", "Di Jakarta Barat, seorang penggemar ingin membeli tiket sejak bulan Juni. Seorang pria berusia dua puluh empat tahun menawarkan bantuan dan menjanjikan tiga belas tiket."),
 ("b4_3", "Korban mentransfer uang secara bertahap, sampai totalnya mencapai sembilan puluh tiga juta rupiah. Tetapi dari tiga belas tiket yang dijanjikan, hanya dua tiket yang benar-benar dibelikan."),
 ("b4_4", "Menurut pengakuannya kepada polisi, uang untuk sebelas tiket lainnya dipakai untuk judi online, membayar utang, dan kebutuhan pribadi. Polsek Palmerah menangkapnya pada tanggal empat Desember, sehari setelah korban melapor."),
 ("b4_5", "Polanya perlu kita ingat. Ada janji yang terlalu besar, ada pembayaran bertahap yang membuat korban sulit berhenti, dan ada jarak waktu berbulan-bulan antara transfer dan tiket, sehingga penipuan baru ketahuan ketika konser sudah dekat."),
 # 5 Jasa war tiket dan modus lainnya
 ("b5_1", "Modus ketiga berskala lebih besar, yaitu jasa titip atau jasa war tiket. Pembeli membayar seseorang untuk berebut tiket atas nama mereka ketika penjualan dibuka."),
 ("b5_2", "Pada bulan Juli, puluhan ARMY dari Surabaya, Sidoarjo, Papua, bahkan Jepang melapor ke polisi di Surabaya. Mereka membayar antara dua koma satu sampai lima juta rupiah per tiket, dan dijanjikan uang kembali kalau tiket gagal didapat."),
 ("b5_3", "Menurut para pelapor, jasa itu hanya berhasil mendapat lima belas tiket, sementara banyak pembeli tidak menerima tiket maupun pengembalian uang secara penuh. Kalau digabung dengan paket wisata ke luar negeri, total kerugian yang dilaporkan lebih dari dua miliar rupiah. Kasus ini masih berupa laporan dan belum ada putusan pengadilan."),
 ("b5_4", "Cerita yang mirip juga ramai di media sosial X menjelang konser. Seorang warganet bercerita tentang jasa titip dengan sekitar enam puluh pembeli, yang membuat janji bertemu di dekat stadion untuk membagikan tiket. Para pembeli menunggu berjam-jam, tetapi penjualnya tidak datang, dan malam harinya ia mengaku di grup bahwa tiketnya tidak ada. Cerita ini belum dikonfirmasi polisi, tetapi polanya sama."),
 ("b5_5", "Ada juga pengakuan warganet yang lebih teknis. Banyak jasa war tiket meminta pembeli menyerahkan login akun tiket.com, supaya jasa itu bisa berebut tiket dengan akun milik pembeli. Masalahnya, e-voucher lalu tersimpan di akun itu, dan siapa pun yang memegang login-nya bisa membukanya. Beberapa warganet mengaku tiketnya dibawa kabur oleh admin jasa war."),
 ("b5_6", "Pelajaran dari semua kasus ini sederhana. Tidak ada jasa yang bisa menjamin tiket dari penjualan yang habis dalam sebelas menit. Kalau ada yang berjanji pasti dapat, janji itulah tanda bahaya yang pertama."),
 ("b5_7", "Media juga mencatat modus-modus lain. Ada penjual yang meminta uang muka lima puluh persen lalu menghilang. Ada penjual yang mengirim foto KTP dan bersedia video call supaya terlihat jujur, tetapi tetap menghilang setelah menerima uang."),
 ("b5_8", "Ada dugaan satu e-voucher yang sama ditawarkan kepada beberapa pembeli sekaligus. Ada akun yang mencatut nama orang terkenal. Dan menurut temuan Kaspersky, ada situs tiruan yang meniru platform penggemar resmi untuk mencuri data kartu pembayaran."),
 ("b5_9", "Kalau kita perhatikan, semua modus ini memakai trik yang sama. Penipu memberikan bukti yang terlihat meyakinkan, padahal bukti itu bisa dibuat atau dipinjam dari orang lain."),
 # 6 Memeriksa sebelum transfer
 ("b6_1", "Lalu, apa yang bisa kita periksa sebelum mentransfer uang? Ada lima langkah yang bisa langsung kamu pakai, untuk konser ini maupun konser berikutnya."),
 ("b6_2", "Pertama, beli hanya lewat kanal resmi yang diumumkan promotor. Untuk konser ini, informasi resminya datang dari akun Instagram promotor dan email dari tiket.com."),
 ("b6_3", "Kedua, ingat aturan nama. Nama di identitas harus sama dengan nama di tiket. Kalau kamu membeli tiket atas nama orang lain, kamu bergantung pada surat kuasa dan salinan KTP orang itu, dan tiket itu bisa saja sudah ditukar lebih dulu oleh orang lain yang memegang data yang sama."),
 ("b6_4", "Ketiga, jangan pernah memberikan password atau kode OTP akun tiketmu kepada siapa pun, termasuk kepada jasa war. Login akun itu sama nilainya dengan tiketnya. Kalau sudah terlanjur memberikannya, segera ganti password-nya."),
 ("b6_5", "Keempat, jangan mentransfer uang ke rekening pribadi yang namanya berbeda dengan nama penjual, dan curigai harga yang terlalu murah. Foto KTP dan video call bukan bukti, karena dua-duanya bisa dipinjam atau dipalsukan, sedangkan tiket yang jauh di bawah harga pasar bisa saja tiket hasil penukaran curang."),
 ("b6_6", "Kelima, jangan unggah e-voucher sama sekali, termasuk versi yang barcode-nya sudah ditutup. Nama, nomor pesanan, email, dan tautan juga termasuk data penting. Kalau ingin berbagi kebahagiaan, unggah saja foto suasana atau foto dirimu di depan stadion."),
 ("b6_7", "Kelima langkah ini kami tulis ulang sebagai daftar periksa di deskripsi video, supaya bisa kamu bagikan ke teman satu fandom."),
 # 7 Kalau sudah terlanjur
 ("b7_1", "Bagaimana kalau kamu sudah terlanjur mentransfer uang, atau sudah terlanjur mengunggah foto e-voucher?"),
 ("b7_2", "Kalau sudah terlanjur mengunggah, segera hapus fotonya, lalu hubungi layanan pelanggan penjual tiket resmi lewat kanal yang tertulis di email pembelian. Kalau jadwal penukaranmu masih ada, datanglah di jam penukaran yang paling awal."),
 ("b7_3", "Kalau sudah terlanjur mentransfer uang, simpan semua bukti sebelum akun penipu menghilang. Simpan tangkapan layar percakapan, bukti transfer, nama dan nomor rekening tujuan, nama akun beserta tautannya, dan tanggal kejadian."),
 ("b7_4", "Lalu, segera laporkan ke bank atau aplikasi pembayaran yang kamu pakai, atau langsung ke Indonesia Anti-Scam Centre di alamat i a s c titik o j k titik go titik id."),
 ("b7_5", "Menurut OJK, laporan yang cepat bisa membuat transaksi ditunda dan rekening terduga pelaku diblokir, sehingga sisa dana masih mungkin diselamatkan. Kalau laporan baru masuk beberapa jam kemudian, peluangnya semakin kecil."),
 ("b7_6", "Setelah itu, buat laporan polisi dengan membawa semua bukti tadi. Kasus-kasus di video ini menunjukkan bahwa laporan korban benar-benar ditindaklanjuti, bahkan ada yang ditangkap sehari setelah korban melapor."),
 # 8 Catatan Bu Dewi (WAJIB dari bahan Bu Dewi; jangan dikarang) + penutup
 ("b8_1", "[CATATAN BU DEWI: menunggu bahan dari Bu Dewi, 20-40 detik]"),
 ("b8_2", "Bagikan video ini kepada teman yang masih berburu tiket atau masih akan menukar tiket. Dan kalau kamu atau temanmu pernah hampir tertipu, ceritakan modusnya di kolom komentar, supaya orang lain bisa belajar tanpa harus menjadi korban."),
]

# ---------- pelafalan untuk TTS (teks layar tetap seperti naskah) ----------
UCAP = [(r"\bBTS\b", "B T S"), (r"\bGBK\b", "G B K"), (r"\bKTP\b", "K T P"), (r"\bVIP\b", "V I P"), (r"\bARMY\b", "Army"),
        (r"\bOJK\b", "O J K"), (r"\bOTP\b", "O T P"), (r"\bpassword\b", "pasword"), (r"\blogin\b", "login"), (r"\bCNBC\b", "C N B C"), (r"\bCNN\b", "C N N"), (r"\bID\b", "I D"),
        (r"\btiket\.com\b", "tiket dot com"), (r"\bbarcode\b", "barkod"), (r"\be-voucher\b", "i voucher"),
        (r"\bonline\b", "onlain"), (r"\bKaspersky\b", "Kasperski"), (r"\bbearer token\b", "berer token"),
        (r"\bvideo call\b", "video kol"), (r"\bwristband\b", "riswben"), (r"\bfandom\b", "fendom"),
        (r"\b2026\b", "dua ribu dua puluh enam")]
beats = []
for bid, text in B:
    if text.startswith("["): continue   # beat penampung (Catatan Bu Dewi) dilewati sampai bahannya ada
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d36_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
JEDA = {"b0_1": 1.4, "b0_2": 1.2, "b0_4": 1.4, "b3_4": 1.2, "b3_5": 1.6, "b4_1": 1.2, "b5_6": 1.2, "b7_1": 1.2}
for k, h in JEDA.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
beats[-1].update(hold=20.0, noCam=True)
doc = {"episode": "D36", "title": "Penipuan Tiket Konser BTS: Barcode Sudah Ditutup, Mengapa Tiketnya Masih Bisa Ditukar Orang Lain?",
       "kind": "dokumenter", "label": "Keamanan Digital · I Teach Software Engineering",
       "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                  "../../_alat/dokkit/bipkit.js", "../../_alat/dokkit/orang.js", "../../_alat/dokkit/layar.js", "../D19/kit19.js", "../D19/kit19b.js", "kit36.js", "bab0_4.js", "bab5_8.js", "kartu.js", "sfx.js"],
       "parts": {"D36": {"segs": list(range(len(SEG)))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
       "musik": {"versi": 2, "mood": {"0": "tegang", "1": "misteri", "2": "tegang", "3": "misteri", "4": "tegang", "5": "tegang", "6": "hangat", "7": "hangat", "8": "hangat"}},
       "beats": beats}
json.dump(doc, open("script.json", "w"), ensure_ascii=False, indent=1)
n = sum(len(b.get("ucap", b["text"])) for b in beats)
print(len(beats), "beat,", n, "karakter TTS, perkiraan", round(n * 0.22), "kredit (eleven_v4_turbo 0,22/kar), ±%.1f menit" % (sum(len(b["text"].split()) for b in beats) / 2.3 / 60 + len(SEG) * 0.15))
