# Menyusun script.json D15 dari naskah yang disunting Bu Dewi (Claude Doc NSK3KNdvKmt7aTpWCkjaZA, rev 182, 4 Des 2026).
# Layar per beat ada di dokumen itu (kolom Layar). Beat b7_99 = kalimat keterbukaan AI (wajib, PANDUAN.md).
import json, re
SEG = ["Pembuka", "Esai yang disimpan delapan belas ribu kali", "Lima bukti, kita periksa satu per satu", "Mengapa bisnis software dulu seperti jalan tol", "Software seperti aluminium", "Sisi yang jarang dibahas", "Jadi, apa artinya untukmu?", "Penutup"]
B = [
 ("b0_1", "Sebuah AI membuat ulang aplikasi Microsoft Excel, lengkap dengan rumus dan pivot table, dalam waktu sekitar lima puluh jam."),
 ("b0_2", "Tidak lama kemudian, seorang pemilik puluhan perusahaan software menulis bahwa bisnis yang membesarkannya sedang sekarat."),
 ("b0_3", "Jadi, kalau kamu sedang belajar membuat software, apakah semua itu sekarang sudah percuma?"),
 ("b0_4", "Esai itu dibaca hampir empat juta orang dalam empat hari. Di video ini, kita akan memeriksa buktinya satu per satu, karena ada satu bagian penting yang dilewatkan oleh hampir semua pembacanya."),
 ("b1_1", "Penulisnya bernama Andrew Wilkinson. Selama dua puluh tahun, ia membeli perusahaan software kecil yang membosankan tetapi untung, lalu membiarkannya tumbuh."),
 ("b1_2", "Ia menyebut perusahaan seperti itu binatu dan tempat cuci mobil di internet. Pelanggan membayar setiap bulan, jarang pindah, dan uangnya datang dengan teratur."),
 ("b1_3", "Karena itu, esainya terasa seperti pengakuan dari orang dalam. Ia menulis bahwa software tidak akan hilang. Justru akan ada lebih banyak software daripada sebelumnya."),
 ("b1_4", "Yang menurutnya sekarat adalah keuntungannya, pelindungnya, dan kekayaan orang yang menjualnya."),
 ("b1_5", "Ia memberi perumpamaan tentang toko kaset. Orang memang masih membeli piringan hitam, tetapi pemilik jaringan toko kaset tahun sembilan puluhan dulu naik jet pribadi, sedangkan sekarang ia menyetir mobil tua."),
 ("b1_6", "Di Indonesia, kita punya cerita yang mirip. Ingat warnet dan rental komputer yang dulu ada di setiap gang? Internet tidak mati. Internet malah ada di saku semua orang. Yang hilang adalah bisnis menyewakannya."),
 ("b1_7", "Lalu, apa buktinya bahwa hal yang sama sedang terjadi pada software? Wilkinson memberi daftar panjang. Kita ambil lima yang paling sering dikutip."),
 ("b2_1", "Sebelum kita buka, coba pikirkan dulu. Dari lima bukti ini, mana yang menurutmu paling dilebih-lebihkan?"),
 ("b2_2", "Bukti pertama adalah Stack Overflow, situs tanya jawab untuk programmer. Kami menghitungnya langsung dari data resmi Stack Exchange. Pada bulan Maret dua ribu empat belas, ada lebih dari dua ratus tujuh ribu pertanyaan baru. Pada bulan November dua ribu dua puluh enam, hanya ada delapan ratus tiga puluh."),
 ("b2_3", "Klaim ini benar. Tetapi perhatikan grafiknya. Penurunannya sudah dimulai bertahun-tahun sebelum ChatGPT muncul. AI tidak memulai kejatuhan ini. Tapi AI memang mempercepatnya."),
 ("b2_4", "Bukti kedua adalah saham. Pada akhir Januari dua ribu dua puluh enam, Anthropic merilis sebelas plugin Claude Cowork untuk pekerjaan kantor, mulai dari hukum sampai penjualan. Beberapa hari kemudian, nilai saham perusahaan software dan jasa turun lebih dari dua ratus delapan puluh lima miliar dolar dalam satu hari."),
 ("b2_5", "Kejadiannya nyata. Namun, Wilkinson juga bercerita tentang seorang jurnalis yang meniru aplikasi manajemen proyek terkenal dalam sepuluh menit. Faktanya, itu dilakukan oleh dua reporter CNBC yang tidak bisa coding, dalam waktu kurang dari satu jam, dan liputannya terbit sehari setelah saham jatuh, bukan sebelumnya."),
 ("b2_6", "Bukti ketiga adalah Character.ai, aplikasi untuk mengobrol dengan tokoh buatan AI. Perusahaan ini memang mengajukan kebangkrutan pada bulan Oktober. Tetapi laporan berita menyebut biaya operasional yang besar dan gugatan hukum terkait keselamatan pengguna remaja sebagai penyebab utamanya, bukan sekadar kalah fitur dari ChatGPT."),
 ("b2_7", "Bukti keempat paling mencengangkan. Seorang engineer di Atlanta meniru tujuh aplikasi Adobe, termasuk Photoshop, dalam sekitar sepuluh hari dengan bantuan Claude. Kodenya ditulis dalam bahasa Rust dan dibagikan gratis."),
 ("b2_8", "Proyeknya sungguhan dan ukurannya besar sekali, lebih dari satu koma dua juta baris kode. Tetapi penguji independen menemukan masalah. Di satu Mac, file yang berlapis gagal disimpan, dan audio video malah berbunyi seperti radio rusak."),
 ("b2_9", "Sebuah lembaga pengukur kualitas kode menilai tingkat kemudahan perawatan aplikasi tiruan Photoshop itu dengan satu koma enam bintang. Rata-rata pasarnya adalah tiga bintang. Mereka menyebut bahwa software ini lahir langsung sebagai kode warisan yang penuh tagihan perbaikan teknis."),
 ("b2_10", "Bukti kelima adalah Excel tadi. Lima puluh jam itu benar. Tetapi pembuatnya sendiri berkata bahwa ia tidak memeriksa setiap fitur, dan biaya komputasinya diperkirakan sebesar sebelas ribu tujuh ratus dolar."),
 ("b2_11", "Lalu Wilkinson membuat tangga ramalan. Tahun depan tujuh jam, lalu lima puluh tujuh menit, delapan menit, satu menit, dan pada tahun dua ribu tiga puluh satu, hanya delapan detik. Angka-angka itu bukan data. Itu tebakan yang ditarik dengan garis lurus."),
 ("b2_12", "Jadi, hampir semua buktinya nyata, tetapi banyak yang dibesar-besarkan. Anehnya, itu tidak membuat inti esainya salah. Untuk memahami kenapa, kita perlu tahu dulu mengapa bisnis software dulu begitu kuat."),
 ("b3_1", "Sebagian besar software untuk perusahaan dijual dengan cara berlangganan. Cara ini disebut software as a service, atau SaaS."),
 ("b3_2", "Biasanya harganya dihitung per kursi. Artinya, setiap karyawan yang login dihitung sebagai satu pelanggan, seperti tempat fitnes yang menarik bayaran per anggota."),
 ("b3_3", "Pelindung utama model bisnis ini bukan terletak di kode program. Tapi di rasa malas untuk pindah. Data sudah tersimpan di sana, karyawan sudah hafal menunya, dan memindahkan semuanya terasa melelahkan."),
 ("b3_4", "Wilkinson menyebut ancaman pertama. Kalau satu manajer dengan lima agen AI bisa mengerjakan tugas tiga puluh orang, perusahaan itu mungkin tetap berlangganan, tetapi dengan membatalkan dua puluh sembilan kursi."),
 ("b3_5", "Ini bukan khayalan. Pada tahun dua ribu dua puluh lima, pimpinan Salesforce berkata bahwa staf layanan pelanggannya berkurang dari sekitar sembilan ribu menjadi sekitar lima ribu orang, karena agen AI menangani kira-kira separuh percakapan."),
 ("b3_6", "Ancaman kedua lebih halus. Dulu, perusahaan kecil merasa aman karena raksasa teknologi tidak punya cukup engineer untuk menggarap pasar kecil, misalnya software untuk klinik hewan atau binatu."),
 ("b3_7", "Contohnya mesin pencari. Dulu, kalau kamu mencari hotel, kamu dikirim ke situs ulasan hotel. Sekarang, kotak pemesanan hotel muncul langsung di halaman pencarian."),
 ("b3_8", "Menurut Wilkinson, AI membuat batas itu hilang. Kalau membuat sebuah aplikasi hanya membutuhkan beberapa jam komputasi, lab AI tidak perlu memilih pasar. Kamu cukup mengetik permintaanmu di kotak chat, dan aplikasinya dibuat di sana."),
 ("b4_1", "Lalu Wilkinson memakai perumpamaan yang membuat esainya terkenal, yaitu aluminium."),
 ("b4_2", "Pada pertengahan abad kesembilan belas, aluminium lebih mahal daripada perak. Ada kisah populer bahwa Kaisar Napoleon yang Ketiga menjamu tamu terhormatnya dengan sendok aluminium, sedangkan tamu lain hanya memakai emas. Sejarawan belum menemukan catatan dari masa itu yang membuktikan kisah ini, tetapi harganya memang setinggi itu."),
 ("b4_3", "Padahal, aluminium adalah logam yang paling banyak di kerak bumi. Yang langka bukan logamnya, tetapi cara memisahkannya dari oksigen."),
 ("b4_4", "Pada tahun seribu delapan ratus delapan puluh enam, dua penemu di Amerika dan Prancis menemukan cara memisahkannya dengan listrik. Dalam sekitar lima belas tahun, harganya turun dari sekitar dua belas dolar menjadi sekitar tiga puluh sen per pon."),
 ("b4_5", "Sekarang, industri aluminium jauh lebih besar daripada dulu. Aluminium ada di kaleng minuman, sepeda, pesawat, dan dapur kita."),
 ("b4_6", "Tetapi para perajin yang dulu membuat piring aluminium untuk raja semuanya hilang. Menurut Wilkinson, itulah yang akan terjadi pada software. Membuat aplikasi akan semudah menyobek selembar kertas aluminium."),
 ("b5_1", "Sampai di sini, esainya terdengar sangat meyakinkan. Tetapi ada beberapa hal yang perlu kita periksa lebih teliti."),
 ("b5_2", "Pertama, soal waktu. Para peneliti yang mengukur kemampuan agen AI memang melihat bahwa tugas yang bisa diselesaikannya memang semakin panjang dan dengan waktu yang lebih cepat. Tetapi ukuran itu dihitung dari tugas yang berhasil dikerjakan 50% saja. Untuk tugas yang harus sebagian besar berhasil, ukurannya ternyata jauh lebih kecil."),
 ("b5_3", "Padahal, software untuk bisnis harus benar dan berhasil hampir setiap kali. Aplikasi kasir yang salah menghitung, bahkan jika hanya satu dari sepuluh transaksi saja, tidak akan dipakai siapa pun."),
 ("b5_4", "Kedua, soal harga. Di bagian ini, ramalan Wilkinson justru masuk akal. Biaya untuk kemampuan AI yang sama turun kira-kira sepuluh kali lipat setiap tahun. Kalau itu bertahan, Excel seharga sebelas ribu dolar tadi bisa dibuat dengan biaya sekitar dua belas dolar dalam tiga tahun."),
 ("b5_5", "Artinya, kalau yang kamu jual adalah program yang bisa dibuat ulang seharga makan siang, kamu sebenarnya tidak menjual programnya lagi. Kamu menjual sesuatu yang lain."),
 ("b5_6", "Ketiga, soal uang. Beberapa perusahaan software besar sebenarnya masih tumbuh hampir dua puluh persen per tahun. Yang anjlok adalah harga sahamnya, karena investor tidak lagi yakin perusahaan itu akan tetap untung bertahun-tahun ke depan."),
 ("b5_7", "Keempat, soal penulisnya. Tahun ini perusahaan Wilkinson menurunkan nilai buku puluhan juta dolar pada beberapa bisnisnya sendiri, misalnya toko tema dan template. Pada bulan Oktober, ia juga membeli perusahaan software kecil dengan harga murah. Jadi, ia punya pengalaman, tetapi juga punya kepentingan."),
 ("b5_8", "Pikirkan dulu sebentar. Kalau programnya bisa dibuat seharga makan siang, lalu apa yang masih membuat orang mau membayar?"),
 ("b6_1", "Wilkinson membuka esainya dengan perumpamaan pelukis potret yang melihat kamera pertama kali muncul. Mari kita lihat apa yang sebenarnya terjadi saat itu."),
 ("b6_2", "Kamera mematikan lukisan potret yang murah. Seorang fotografer di Paris membuat foto potret kecil dengan harga murah, lalu semua orang menirunya. Ia sendiri meninggal dalam keadaan miskin."),
 ("b6_3", "Tetapi kamera tidak mematikan seni lukis. Beberapa pelukis justru menjadi fotografer terbaik, karena mereka sudah paham cahaya dan wajah. Pameran pertama para pelukis impresionis bahkan diadakan di bekas studio seorang fotografer."),
 ("b6_4", "Aluminium juga punya akhir cerita yang tidak disebut Wilkinson. Perusahaan aluminium terbesar di Amerika pernah dipecah menjadi dua. Bagian yang membuat komponen mesin pesawat ternyata mendapat untung lebih besar dari setiap dolar penjualannya daripada bagian yang membuat logamnya."),
 ("b6_5", "Kenapa? Karena komponen pesawat adalah barang yang tidak boleh salah. Orang mau membayar mahal untuk sesuatu yang harus benar, aman, dan bisa dipercaya."),
 ("b6_6", "Sekarang, coba balik pertanyaan investor tadi. Keterampilan apa yang nilainya naik ketika AI semakin pintar?"),
 ("b6_7", "Menulis kode yang sekadar jalan akan semakin murah. Tetapi memahami masalah nyata pengguna, menguji dan memeriksa hasil AI, menjaga keamanan, dan membuat kode yang mudah dirawat orang lain akan semakin mahal."),
 ("b6_8", "Ingat tiruan Photoshop tadi. Membuatnya hanya butuh sepuluh hari, tetapi merawatnya akan sulit selama bertahun-tahun. Yang langka bukan lagi orang yang bisa membuat program. Yang langka adalah orang yang bisa memastikan program itu benar."),
 ("b6_9", "Pikirkan dulu. Dari keterampilan di kolom kanan, mana yang paling ingin kamu latih tahun depan?"),
 ("b7_1", "Jadi, software tidak sedang mati. Software sedang menjadi seperti aluminium, ada di mana-mana dan semakin murah untuk dibuat."),
 ("b7_2", "Pertanyaannya bukan lagi apakah kamu bisa membuat program, tetapi apakah kamu bisa membuat program yang tidak boleh salah."),
 ("b7_3", "Kalau kamu ingin melihat contohnya, tonton juga video kami tentang Laravel yang dibuat ulang tanpa PHP. Sampai jumpa di video berikutnya."),
 ("b7_99", "Naskah video ini disusun dengan bantuan AI, termasuk Claude buatan Anthropic, lalu diperiksa faktanya dan disunting oleh manusia. Semua sumber ada di deskripsi."),
]
# pelafalan untuk TTS (teks layar tetap seperti naskah)
UCAP = [(r"50%", "lima puluh persen"), (r"\bCNBC\b", "C N B C"), (r"\bSaaS\b", "sas"), (r"Character\.ai", "Character A I"),
        (r"\bChatGPT\b", "Chat G P T"), (r"\bMac\b", "Mek")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d15_b%d" % seg, "hold": 0.5}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
# jeda "Pikirkan dulu" 3 detik + napas pada angka penting
for k, h in {"b0_4": 1.6, "b2_1": 3.5, "b2_2": 1.6, "b2_3": 1.2, "b2_9": 1.2, "b2_11": 1.4, "b5_4": 1.4, "b5_8": 3.5, "b6_8": 1.4, "b6_9": 3.5, "b7_2": 1.6}.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
beats[-1].update(hold=20.0, noCam=True)
d = {"episode": "D15", "title": "Apakah Programmer Akan Digantikan AI? Pemilik Puluhan Perusahaan Software Menulis Esai yang Viral",
     "kind": "dokumenter", "label": "Dokumenter · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "aset.js", "kit15.js"] + ["bab%d.js" % i for i in range(8)] + ["kartu.js", "sfx.js"],
     "parts": {"D15": {"segs": list(range(8))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {"0": "misteri", "1": "hangat", "2": "tegang", "3": "misteri", "4": "hangat", "5": "misteri", "6": "hangat", "7": "hangat"}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
