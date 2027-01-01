# Menyusun script.json D40 "server yang terlupakan": ransomware Sorry di Dukcapil + kode Gemini 4 dicuri dari lingkungan uji Google
# + laporan Cloudflare tentang penyerang AI yang mengincar server non-produksi. Topik dipilih Bu Dewi 1 Jan 2027 18.43 WIB (kartu
# "Forgotten servers (Dukcapil+Gemini)") dari riset-topik-hangat-2027-01-01. Fakta (dicek 1 Jan 2027): Katadata 31 Des "Kronologi
# Dukcapil Diserang Ransomware Sorry, Hacker Tak Perlu Password" (mengutip CSIRT Kutai Timur, BSSN, Ditjen Dukcapil); advisori NemesIIS
# CVE-2026-142748 (tambalan .NET Framework 8 Des, CVSS 9.8, CISA KEV 9 Des); blog Google 29 Des "Unauthorized exfiltration from a
# testing environment" + CNBC 29 Des (8-K Alphabet); blog Cloudflare 22 Des + TechCrunch 23 Des; PP 33/2026 (berlaku 16 Jan 2027).
# Jalankan dari folder D40.
import json, re
SEG = ["Kait", "Malam Natal di Dukcapil", "Pintu tanpa kata sandi", "Malam Natal di Google", "Pola yang sama",
       "Mengapa agen AI membuatnya lebih berbahaya", "Mencari server yang terlupakan milik sendiri", "Untuk kita yang bukan pengelola server"]
B = [
 ("b0_1", "Ada jarak enam belas hari antara saat Microsoft menerbitkan sebuah tambalan keamanan, dan saat layanan KTP di lima ratus empat belas kabupaten dan kota di Indonesia berhenti."),
 ("b0_2", "Tambalan itu terbit pada tanggal delapan Desember. Lalu pada tanggal dua puluh empat Desember, sehari sebelum Natal, server Dukcapil dikunci oleh ransomware yang bernama Sorry."),
 ("b0_3", "Pada malam Natal yang sama, di belahan dunia yang lain, seseorang menyalin kode dari dua model AI Gemini, dari sebuah server milik Google."),
 ("b0_4", "Google punya salah satu tim keamanan terbaik di dunia, dan Dukcapil ditangani bersama BSSN. Namun, keduanya kebobolan pada minggu yang sama."),
 ("b0_5", "Kedua kejadian ini terlihat tidak berhubungan. Padahal, para penyerangnya masuk lewat jenis pintu yang sama, yaitu pintu yang jarang diperhatikan oleh pemiliknya sendiri."),
 ("b0_6", "Di bagian akhir video, kita juga akan mencoba mencari pintu seperti itu di server milik kita sendiri, dengan cara yang aman dan legal."),
 ("b1_1", "Kita mulai dari Indonesia. Pada hari Kamis, dua puluh empat Desember 2026, tim tanggap insiden Ditjen Dukcapil menemukan tanda serangan ransomware di tiga belas Dinas Dukcapil."),
 ("b1_2", "Ransomware adalah program jahat yang mengunci file di sebuah komputer, lalu pelakunya meminta tebusan agar file itu bisa dibuka kembali."),
 ("b1_3", "Untuk mencegah penyebarannya, Dukcapil dan BSSN memutus koneksi ke semua daerah. Akibatnya, layanan kependudukan, termasuk pencetakan KTP elektronik, ikut berhenti."),
 ("b1_4", "BSSN kemudian mengenali pelakunya sebagai ransomware yang bernama Sorry, karena setiap file yang dikunci diberi akhiran titik sorry."),
 ("b1_5", "Ransomware ini juga ditemukan di server lama milik beberapa Dinas Dukcapil kabupaten dan kota, serta di beberapa server pendukung di pusat data Dukcapil."),
 ("b1_6", "Pemulihannya berjalan bertahap. Pada tanggal dua puluh delapan Desember malam, empat ratus dua puluh tiga dari lima ratus empat belas daerah sudah aktif kembali, dan pada tanggal tiga puluh Desember sore, semua daerah dinyatakan pulih."),
 ("b1_7", "Lalu bagaimana dengan data kita? Menurut BSSN, data kependudukan tidak dibocorkan karena posisinya masih terkunci, dan database Dukcapil disebut memiliki backup yang lengkap. Namun, pemeriksaan forensiknya masih berjalan."),
 ("b1_8", "Pertanyaan berikutnya justru lebih penting untuk kita pelajari. Bagaimana caranya ransomware ini bisa masuk ke server pemerintah?"),
 ("b2_1", "Menurut CSIRT Kabupaten Kutai Timur yang dikutip oleh Katadata, Sorry masuk lewat sebuah celah keamanan di server web Windows yang bernama IIS."),
 ("b2_2", "IIS adalah program dari Microsoft yang bertugas melayani situs web di server Windows. Banyak aplikasi yang lebih tua dibangun dengan ASP.NET dan berjalan di atas IIS."),
 ("b2_3", "Celah itu diberi nama NemesIIS, dengan kode CVE-2026-142748, dan mendapat skor keparahan sembilan koma delapan dari sepuluh."),
 ("b2_4", "Yang membuatnya berbahaya adalah penyerang tidak memerlukan kata sandi. Cukup dengan mengirim satu permintaan yang dirancang khusus ke sebuah situs ASP.NET, penyerang bisa menjalankan perintah di server tersebut."),
 ("b2_5", "Microsoft sebenarnya sudah menerbitkan tambalannya pada tanggal delapan Desember. Sehari kemudian, lembaga keamanan siber Amerika, yaitu CISA, memasukkan celah ini ke daftar celah yang sudah dipakai untuk menyerang di dunia nyata."),
 ("b2_6", "Di Kutai Timur, sistem keamanannya mencatat dan memblokir seribu tujuh ratus sembilan puluh satu percobaan serangan NemesIIS dari tujuh puluh tiga alamat IP, antara tanggal lima belas dan dua puluh empat Desember."),
 ("b2_7", "Artinya, pintu ini sudah diketuk ribuan kali sebelum akhirnya ada yang berhasil masuk. Server yang sudah ditambal tetap aman, sedangkan server yang terlewat menjadi sasaran yang empuk."),
 ("b2_8", "Dan server yang paling mudah terlewat biasanya bukan server utama yang dijaga ketat, melainkan server lama yang sudah jarang dibuka, tetapi masih menyala dan masih terhubung ke internet."),
 ("b3_1", "Sekarang kita pindah ke Google. Pada tanggal dua puluh sembilan Desember, Alphabet, yaitu induk perusahaan Google, melaporkan sebuah insiden keamanan siber kepada SEC, regulator pasar modal Amerika."),
 ("b3_2", "Pada tanggal dua puluh empat dan dua puluh lima Desember, seorang penyerang masuk ke sebuah lingkungan uji di cloud yang menampung model-model Gemini."),
 ("b3_3", "Lingkungan uji adalah salinan sistem yang dipakai untuk mencoba sesuatu, sebelum dipakai oleh pengguna sungguhan. Menurut Google, lingkungan ini berdiri sendiri, terpisah dari sistem utamanya."),
 ("b3_4", "Penyerang memanfaatkan celah yang berkaitan dengan kredensial, yaitu data login, milik seorang karyawan. Lalu ia menyalin kode dari dua model, yaitu Gemini 4 Hydrogen dan Gemini 4 Carbon."),
 ("b3_5", "Google menyatakan tidak menemukan tanda bahwa modelnya diubah, tidak ada keterlibatan orang dalam, dan tidak ada akses ke data pelanggan, data pengguna, maupun data pelatihan."),
 ("b3_6", "Namun, ada satu hal yang belum dijelaskan oleh Google, yaitu apakah bobot modelnya ikut tersalin."),
 ("b3_7", "Untuk memahami mengapa hal ini penting, bayangkan sebuah restoran. Kode adalah dapur dan cara kerjanya, sedangkan bobot model adalah resep rahasia, yaitu miliaran angka hasil belajar model dari data yang sangat banyak."),
 ("b3_8", "Tanpa bobot, kode saja tidak bisa langsung menjadi Gemini tiruan. Seorang ahli yang dikutip oleh Reuters menduga bahwa yang dicuri bisa berupa sistem untuk menjalankan model, atau sistem yang ada di sekitarnya."),
 ("b3_9", "Google juga menulis bahwa mereka sudah melihat banyak percobaan untuk mengakses, melakukan distilasi, atau mencuri kode model AI, baik dari Google maupun dari perusahaan AI yang lain."),
 ("b3_10", "Distilasi berarti mengajukan jutaan pertanyaan ke sebuah model, lalu memakai jawabannya untuk melatih model lain yang lebih murah. Kali ini berbeda, karena penyerangnya langsung menyalin isi server."),
 ("b4_1", "Sekarang, mari kita letakkan kedua kejadian ini berdampingan."),
 ("b4_2", "Di Dukcapil, ransomware ditemukan di server lama milik daerah. Di Google, pencurian terjadi di lingkungan uji, bukan di sistem utama yang dipakai oleh miliaran orang."),
 ("b4_3", "Keduanya adalah jenis server yang sering dianggap tidak penting. Server seperti ini biasanya tidak dipantau seketat server utama, tambalannya sering terlambat, dan aksesnya lebih longgar."),
 ("b4_4", "Padahal, server uji sering berisi salinan kode asli, kredensial, bahkan salinan data sungguhan. Server lama juga biasanya masih terhubung ke jaringan yang sama dengan server utama."),
 ("b4_5", "Pola ini bukan hanya dugaan kita. Pada tanggal dua puluh dua Desember, Cloudflare melaporkan bahwa permintaan bantuan ke tim respons insidennya naik tiga ribu persen sejak awal Desember."),
 ("b4_6", "Cloudflare tidak menyebut angka awalnya, tetapi polanya jelas. Penyerang kini memakai agentic offensive framework, yaitu kumpulan agen AI yang menjalankan serangan dengan sedikit sekali arahan dari manusia."),
 ("b4_7", "Menurut Cloudflare, serangan seperti ini menyasar pertahanan yang paling lemah lebih dulu, yaitu situs staging, development, test, dan QA."),
 ("b4_8", "Cloudflare merangkumnya dalam satu kalimat, yaitu bahwa sistem yang bukan produksi tetap membutuhkan keamanan setingkat produksi."),
 ("b5_1", "Mengapa agen AI membuat server yang terlupakan menjadi jauh lebih berbahaya?"),
 ("b5_2", "Dulu, penyerang manusia harus memilih sasarannya, karena waktunya terbatas. Server kecil yang tidak menarik sering dilewati begitu saja."),
 ("b5_3", "Agen AI tidak pernah lelah. Ia bisa memeriksa ribuan alamat, mencoba celah yang baru diumumkan, lalu mencoba lagi dengan cara yang lain ketika gagal."),
 ("b5_4", "Akibatnya, jarak antara terbitnya tambalan dan datangnya serangan menjadi makin pendek. Pada kasus NemesIIS, serangan di dunia nyata sudah tercatat hanya sehari setelah tambalannya terbit."),
 ("b5_5", "Jadi, server yang dulu aman karena tidak ada yang peduli, sekarang justru menjadi sasaran pertama karena tidak ada yang menjaganya."),
 ("b5_6", "Kabar baiknya, pertahanan yang paling dasar tetap sama, yaitu mengetahui semua server yang kita miliki. Kita tidak bisa menambal server yang kita sendiri lupa bahwa server itu ada."),
 ("b6_1", "Sekarang kita masuk ke bagian praktik, yaitu mencari server yang terlupakan milik kita sendiri."),
 ("b6_2", "Satu hal yang wajib diingat, lakukan langkah ini hanya pada domain dan server yang kamu kelola, atau yang sudah memberi izin tertulis. Memindai sistem milik orang lain tanpa izin bisa melanggar hukum, termasuk UU ITE."),
 ("b6_3", "Langkah pertama adalah membuat daftar semua subdomain. Caranya bisa lewat certificate transparency, yaitu catatan publik berisi semua sertifikat HTTPS yang pernah diterbitkan untuk sebuah domain."),
 ("b6_4", "Setiap kali sebuah subdomain memakai HTTPS, namanya biasanya ikut tercatat di sana, termasuk subdomain uji yang mungkin sudah kita lupakan. Situs crt.sh adalah salah satu tempat untuk mencarinya."),
 ("b6_5", "Langkah kedua adalah menandai nama yang mencurigakan, seperti staging, dev, test, uji, lama, atau old. Kami membuat skrip kecil yang bernama cek_server_lupa.py untuk membantu langkah ini."),
 ("b6_6", "Di lab ini, kami menjalankan skrip itu pada domain contoh, dengan empat server tiruan di komputer kami sendiri. Skrip membaca daftar subdomain, lalu memeriksa header Server di setiap jawaban."),
 ("b6_7", "Hasilnya, ada dua server yang ditandai. Server staging menjawab dengan header Microsoft IIS dan ASP.NET, sedangkan server lama masih memakai PHP 5.6, dan keduanya bisa dibuka tanpa login."),
 ("b6_8", "Langkah ketiga adalah memutuskan nasib setiap server. Server yang masih dipakai harus ditambal, termasuk dengan pembaruan .NET Framework bulan Desember, sedangkan server yang sudah tidak dipakai sebaiknya dimatikan."),
 ("b6_9", "Langkah keempat adalah menaruh server uji di balik login, misalnya dengan VPN atau identity-aware proxy, sehingga server itu tidak bisa dibuka langsung oleh siapa saja di internet."),
 ("b6_10", "Skrip, server tiruan, dan daftar periksa satu halaman bisa diunduh gratis dari link di deskripsi."),
 ("b7_1", "Lalu, apa yang perlu dilakukan oleh kita yang bukan pengelola server?"),
 ("b7_2", "Untuk kasus Dukcapil, sejauh ini belum ada indikasi data yang bocor. Namun, kabar seperti ini sering dimanfaatkan oleh penipu."),
 ("b7_3", "Waspadai pesan yang meminta kita memperbarui data kependudukan, atau mengunduh file APK yang mengatasnamakan Dukcapil. Jangan pernah memasang aplikasi dari link yang dikirim lewat chat."),
 ("b7_4", "Selain itu, mulai tanggal enam belas Januari 2027, aturan pelaksana Undang-Undang Pelindungan Data Pribadi, yaitu PP nomor tiga puluh tiga tahun 2026, dijadwalkan mulai berlaku."),
 ("b7_5", "Aturan ini memberi kita hak untuk menggugat dan menuntut ganti rugi, bila data pribadi kita diproses dengan cara yang melanggar aturan."),
 ("b7_6", "Jadi, pelajaran dari malam Natal ini sederhana saja. Penyerang tidak selalu mendobrak pintu depan. Mereka mencari pintu yang pemiliknya sendiri sudah lupa."),
 ("b7_7", "Kalau kamu ingin tahu cara membuat backup yang tidak bisa dihapus oleh ransomware, tonton juga video kami tentang ransomware Biznet Gio, dan tutorial backup anti ransomware."),
 ("b7_8", "Sebagai keterbukaan, video ini dibuat dengan bantuan Claude, dan narasinya memakai suara sintetis. Tulis di kolom komentar, berapa subdomain yang kamu temukan di daftar milikmu."),
]
UCAP = [(r"\bCVE-2026-142748\b", "C V E dua nol dua enam, satu empat dua tujuh empat delapan"), (r"\bNemesIIS\b", "Nemesis"),
        (r"\bcek_server_lupa\.py\b", "cek server lupa titik P Y"), (r"\bcrt\.sh\b", "C R T titik S H"), (r"\bASP\.NET\b", "A S P dot net"),
        (r"\b\.NET Framework\b", "dot net Framework"), (r"\bIIS\b", "I I S"), (r"\bBSSN\b", "B S S N"), (r"\bCSIRT\b", "C SIRT"),
        (r"\bCISA\b", "C I S A"), (r"\bSEC\b", "S E C"), (r"\bKTP\b", "K T P"), (r"\bAPK\b", "A P K"), (r"\bITE\b", "I T E"), (r"\bPP\b", "P P"),
        (r"\bQA\b", "Q A"), (r"\bVPN\b", "V P N"), (r"\bHTTPS\b", "H T T P S"), (r"\bIP\b", "I P"), (r"\bPHP 5\.6\b", "P H P lima koma enam"),
        (r"\bClaude\b", "Klod"), (r"\bAI\b", "A I"), (r"\bUU\b", "U U"), (r"\bDitjen\b", "Direktorat Jenderal")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d40_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
JEDA = {"b0_1": 1.2, "b0_3": 1.0, "b0_5": 1.4, "b1_7": 1.2, "b2_4": 1.2, "b2_7": 1.2, "b3_6": 1.4, "b3_8": 1.0, "b4_2": 1.2, "b4_8": 1.2,
        "b5_5": 1.2, "b6_2": 1.2, "b6_6": 1.6, "b6_7": 1.4, "b7_6": 1.4}
for k, h in JEDA.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
DIAM = {"b6_5", "b6_6", "b6_7"}
for b in beats:
    if b["id"] in DIAM: b["zoom"] = 0
beats[-1].update(hold=20.0, noCam=True)
NBAB = len(SEG)
d = {"episode": "D40", "title": "Dukcapil dan Google Dibobol di Minggu yang Sama: Kenapa Hacker Mengincar Server yang Terlupakan?",
     "kind": "dokumenter", "label": "Keamanan · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "../D19/kit19.js", "../D19/kit19b.js", "../D31/kit31.js", "kit40.js"]
               + ["bab%d.js" % i for i in range(NBAB)] + ["kartu.js", "sfx.js"],
     "parts": {"D40": {"segs": list(range(NBAB))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(["misteri", "tegang", "tegang", "misteri", "tegang", "tegang", "hangat", "hangat"][:NBAB])}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
