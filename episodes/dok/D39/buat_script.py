# Menyusun script.json D39 "Umber Finch, pemeriksaan tersembunyi di Claude Desktop". Draf dari tugas mingguan 28 Des 2026 (dijalankan 30 Des);
# produksi disetujui Bu Dewi 1 Jan 2027 06.32 WIB (kartu "Lanjut produksi D39"). Naskah: Claude Doc https://claude.ai/artifact/TysJzZ2T47pd5Vy2ZC3gMq.
# Fakta (dicek ulang 1 Jan 2027): artikel bantuan Anthropic "Removing a fraud prevention test from Claude"; laporan LiteLoaderCC
# "What Does Claude Actually See?" (claude-risk-control-report, pembaruan 28 dan 30 Des); unggahan X Addy Osmani 27 dan 28 Des (lewat
# Digital Trends dan cermin X); README LayoutXML/Umber-Finch-check. Jalankan dari folder D39.
import json, re
SEG = ["Kait", "Bagaimana modul ini ditemukan", "Apa saja yang diperiksa", "Jawaban Anthropic",
       "Mengapa ada pemeriksaan seperti ini", "Memeriksa laptop sendiri", "Cara memeriksa aplikasi desktop apa pun", "Catatan penutup"]
B = [
 ("b0_1", "Di dalam folder data sebuah aplikasi chat AI, ada satu file kecil yang bernama umber-finch.json. Apa yang sebenarnya dilakukan file ini di laptopmu?"),
 ("b0_2", "File itu milik Claude Desktop, yaitu aplikasi Claude untuk komputer yang dipakai oleh banyak programmer dan pelajar."),
 ("b0_3", "Antara tanggal lima belas dan dua puluh tujuh Desember 2026, aplikasi ini menjalankan sebuah pemeriksaan tersembunyi pada sebagian penggunanya."),
 ("b0_4", "Pemeriksaan itu diberi nama sandi Umber Finch, yaitu nama seekor burung kecil yang berwarna cokelat tanah."),
 ("b0_5", "Setelah ditemukan, empat cerita tentang pemeriksaan ini sempat berada di halaman depan Hacker News pada hari yang sama, dan kampanye ajakan berhenti berlangganan yang sudah ada sebelumnya ikut makin ramai."),
 ("b0_6", "Pertanyaan yang paling sering muncul sebenarnya sederhana saja. Apa saja yang diperiksa di laptop pengguna, dan apakah percakapan kita ikut dibaca? Mari kita ikuti jejaknya satu per satu."),
 ("b1_1", "Cerita ini tidak dimulai dari pengumuman resmi, tetapi dari para pengembang yang suka mengutak-atik isi aplikasi desktop."),
 ("b1_2", "Claude Desktop dibangun dengan Electron, sehingga isi aplikasinya bisa dibongkar dan dibaca oleh siapa saja yang cukup penasaran."),
 ("b1_3", "Sekitar tanggal dua puluh lima Desember, pengembang LiteLoaderCC menerbitkan laporan teknis tentang satu modul yang aneh. LiteLoaderCC adalah proyek plugin tidak resmi untuk Claude Desktop, yang juga membuat plugin untuk menghindari deteksi."),
 ("b1_4", "Modul itu tidak disimpan sebagai kode biasa. Isinya dienkripsi dengan AES-256-GCM, dan di dalamnya ada program WebAssembly."),
 ("b1_5", "Kunci untuk membukanya tidak tersimpan di laptop pengguna. Menurut laporan itu, kunci tersebut dikirim oleh server sebagai bagian dari jawaban, sekitar tiga puluh detik setelah pengguna login."),
 ("b1_6", "Artinya, aplikasi yang sama bisa diam saja di satu laptop, tetapi menjalankan pemeriksaan di laptop lain, tergantung keputusan dari server."),
 ("b1_7", "Temuan ini kemudian menyebar di X dan di Hacker News, sehingga orang mulai bertanya apa saja yang sebenarnya dilakukan oleh modul tersebut."),
 ("b2_1", "Untuk mengetahui isinya, peneliti tadi membuka modul itu, lalu menjalankannya di luar aplikasi, di dalam proses uji yang memakai data tiruan."),
 ("b2_2", "Menurut laporannya, modul itu mengajukan seratus lima puluh tiga pertanyaan ke sistem operasi, lalu menyusun sebuah laporan dengan seratus tiga puluh enam kolom data."),
 ("b2_3", "Kelompok pertama adalah perangkat keras, mulai dari prosesor, kartu grafis, memori, dan penyimpanan, sampai BIOS dan layar."),
 ("b2_4", "Kelompok kedua adalah tanda pengenal perangkat, misalnya MachineGuid di Windows dan kunci publik TPM. Tanda seperti ini bisa membedakan satu komputer dari komputer yang lain."),
 ("b2_5", "Kelompok ketiga adalah pengaturan keamanan, seperti status Defender, Secure Boot, dan BitLocker."),
 ("b2_6", "Kelompok keempat adalah jaringan, termasuk alamat IP lokal, port TCP yang sedang mendengarkan, DNS, pengaturan proxy, dan perubahan pada file hosts."),
 ("b2_7", "Ada satu temuan yang lucu sekaligus penting. Modul ini menganggap aplikasi proxy Clash sedang dipakai hanya karena port 7890 terbuka, padahal port itu bisa saja dipakai oleh aplikasi yang lain."),
 ("b2_8", "Modul ini juga mencari tanda mesin virtual, serta alat seperti Frida, Sandboxie, dan Proxifier, yang sering dipakai untuk menyamarkan atau mengotomatiskan sebuah aplikasi."),
 ("b2_9", "Kelompok terakhir adalah lingkungan pengguna, seperti nama pengguna, bahasa, zona waktu, lama komputer menganggur, dan jumlah klik serta ketukan keyboard selama lima detik."),
 ("b2_10", "Bagian terakhir inilah yang paling membuat orang cemas. Kalau modul ini menghitung ketukan keyboard, apakah ia juga merekam apa yang kita ketik, dan apa yang kita tulis di chat?"),
 ("b3_1", "Pada tanggal dua puluh tujuh Desember, Addy Osmani, yang bekerja di tim Claude Code di Anthropic, menanggapi temuan ini di X."),
 ("b3_2", "Ia menjelaskan bahwa ini adalah uji coba pada sebagian akun Claude Desktop, untuk menangkap account farm, yaitu kumpulan akun yang dibuat massal, dan orang yang menjual ulang akses ke Claude."),
 ("b3_3", "Ia juga menulis bahwa pemeriksaan itu tidak membaca chat pengguna, dan bahwa uji cobanya sudah dimatikan."),
 ("b3_4", "Laporan LiteLoaderCC sejalan dengan pernyataan itu. Modul tersebut hanya menghitung berapa kali tombol dan mouse ditekan, tanpa membaca huruf yang diketik atau posisi mouse."),
 ("b3_5", "Namun, laporan yang sama mengingatkan bahwa tanpa membaca chat pun, nama pengguna, folder, dan pengaturan jaringan sudah cukup untuk menggambarkan siapa pemakai sebuah komputer."),
 ("b3_6", "Sehari kemudian, Osmani menambahkan bahwa ia tidak terlibat dalam perubahan itu, tetapi ikut mendorong agar pemeriksaan tersebut dimatikan, dan ia meminta perusahaannya memakai standar yang lebih tinggi di masa depan."),
 ("b3_7", "Anthropic kemudian menerbitkan artikel bantuan resmi. Isinya menyebut bahwa uji coba ini berlangsung dari lima belas sampai dua puluh tujuh Desember, dan menjangkau kurang dari sepuluh persen akun Free, Pro, Max, dan Ultra."),
 ("b3_8", "Menurut artikel itu, pemeriksaan ini tidak berjalan pada akun Team, Enterprise, API, Claude for Government, dan Claude Code di terminal."),
 ("b3_9", "Anthropic juga menyatakan bahwa data yang terkumpul sedang dihapus, dan kodenya dikeluarkan lewat pembaruan aplikasi. Pemeriksaan serupa di aplikasi HP juga sudah dimatikan, dan kodenya akan dihapus pada pembaruan berikutnya."),
 ("b3_10", "Meskipun begitu, beberapa pertanyaan belum terjawab, misalnya berapa jumlah pasti pengguna yang terkena, berapa lama data disimpan sebelum dihapus, dan data mana yang dipakai untuk memblokir akun."),
 ("b4_1", "Untuk menilai kejadian ini dengan adil, kita perlu memahami dulu masalah yang ingin diatasi."),
 ("b4_2", "Account farm adalah praktik membuat banyak akun sekaligus, sering kali dengan kartu pembayaran curian atau uji coba gratis yang diulang-ulang, lalu memakai atau menjual aksesnya."),
 ("b4_3", "Di media sosial dan marketplace kita juga mudah ditemukan tawaran akun AI patungan atau sharing, dengan harga yang jauh di bawah harga resmi."),
 ("b4_4", "Bagi pembeli, akun seperti ini berisiko diblokir kapan saja, dan semua orang yang memakai akun yang sama bisa melihat riwayat chat satu sama lain."),
 ("b4_5", "Jadi, perusahaan AI memang punya alasan untuk membedakan perangkat asli dari perangkat yang dipakai bergantian oleh banyak orang."),
 ("b4_6", "Masalahnya ada pada cara pemeriksaan ini dijalankan. Modulnya dienkripsi, dinyalakan dari server, dan tidak diumumkan sebelumnya. Menurut Digital Trends, kebijakan privasi Anthropic juga tidak menyebut penghitungan ketukan keyboard atau pemeriksaan antivirus."),
 ("b4_7", "Karena itu, perdebatannya bukan soal boleh atau tidaknya mencegah penipuan, melainkan soal keterbukaan dan persetujuan pengguna atas apa yang terjadi di komputer miliknya sendiri."),
 ("b5_1", "Sekarang kita masuk ke bagian praktik, yaitu memeriksa apakah pemeriksaan ini pernah berjalan di sebuah laptop."),
 ("b5_2", "Seorang pengembang membuat skrip Python sumber terbuka yang bernama umber_finch_check.py. Menurut README-nya, skrip ini hanya membaca file dan tidak memakai jaringan."),
 ("b5_3", "Sebelum menjalankan skrip apa pun dari internet, biasakan membaca kodenya dulu, terutama bagian yang membuka file dan bagian yang bisa mengirim data."),
 ("b5_4", "Skrip ini mencari folder data Claude Desktop. Di macOS, folder itu ada di Application Support, di Windows ada di AppData, dan di Linux ada di folder config."),
 ("b5_5", "Cara menjalankannya cukup dengan satu perintah, yaitu python3 umber_finch_check.py. Di Windows, kata python3 diganti dengan py."),
 ("b5_6", "Hasilnya berupa satu dari empat status. Status Dimulai berarti file umber-finch.json ada. File itu dibuat ketika aplikasi meminta izin untuk menjalankan pemeriksaan, sebelum data apa pun dikumpulkan."),
 ("b5_7", "Status Aktif berarti log mencatat bahwa modul sudah dijalankan, dan status Berjalan berarti ada file yang dibuat setelah server menerima laporan."),
 ("b5_8", "Perlu diingat, tidak adanya file belum membuktikan apa-apa, karena log bisa terhapus secara bergiliran."),
 ("b5_9", "Langkah terpenting tetap sama untuk semua orang, yaitu memperbarui aplikasi. Modul ini sudah tidak ada di versi 20.3155.2 dan yang lebih baru. Di Linux, jalankan apt update lalu apt upgrade."),
 ("b6_1", "Umber Finch sudah dimatikan, tetapi keterampilan memeriksa aplikasi di laptop sendiri tetap berguna untuk aplikasi apa pun."),
 ("b6_2", "Langkah pertama adalah mengenali folder data aplikasi, karena di sanalah aplikasi menyimpan pengaturan, cache, dan log."),
 ("b6_3", "Langkah kedua adalah membaca log. Kata-kata seperti worker, report, atau nama modul yang terdengar asing bisa menjadi petunjuk awal."),
 ("b6_4", "Langkah ketiga adalah melihat port yang sedang terbuka, dengan perintah netstat -ano di Windows, ss -tlnp di Linux, atau lsof di macOS."),
 ("b6_5", "Ingat pelajaran dari port 7890 tadi. Satu port yang terbuka belum tentu milik aplikasi yang kita sangka, jadi cocokkan nomor port itu dengan nama prosesnya."),
 ("b6_6", "Langkah keempat adalah memeriksa izin aplikasi di pengaturan sistem, misalnya akses ke layar, mikrofon, aksesibilitas, dan pemantauan input."),
 ("b6_7", "Kalau laptopnya milik sekolah atau kantor, ikuti aturan dari pengelola TI, karena laptop yang dikelola memang sering dipasangi alat pemantau yang resmi."),
 ("b6_8", "Semua langkah ini kami rangkum di daftar periksa satu halaman, yang bisa diunduh gratis dari link di deskripsi."),
 ("b7_1", "Jadi, apa yang bisa kita pelajari dari burung kecil berwarna cokelat ini?"),
 ("b7_2", "Menurut Anthropic dan analisis independen, modul ini memeriksa perangkat dan jaringan, bukan isi chat. Namun, modul itu dijalankan diam-diam di laptop pengguna yang tidak tahu bahwa pemeriksaan itu ada."),
 ("b7_3", "Kejadian ini mengingatkan kita bahwa aplikasi AI di desktop berjalan dengan hak akses yang sama seperti aplikasi lain. Jadi, rasa percaya perlu diiringi dengan kebiasaan memeriksa."),
 ("b7_4", "Kalau kamu ingin memahami latar perdebatan tentang Anthropic bulan ini, tonton juga video kami tentang aturan riset AI Anthropic, dan video tentang skill palsu untuk agen coding."),
 ("b7_5", "Sebagai keterbukaan, video ini dibuat dengan bantuan Claude, dan narasinya memakai suara sintetis. Tulis di kolom komentar status apa yang muncul di laptopmu, dan jangan lupa memperbarui aplikasimu hari ini."),
]
UCAP = [(r"\bumber-finch\.json\b", "umber finch titik jeson"), (r"\bumber_finch_check\.py\b", "umber finch check titik P Y"),
        (r"\bAES-256-GCM\b", "A E S dua lima enam G C M"), (r"\bLiteLoaderCC\b", "Lite Loader C C"), (r"\bMachineGuid\b", "Machine G U I D"),
        (r"\b20\.3155\.2\b", "dua puluh, titik tiga satu lima lima, titik dua"), (r"\bnetstat -ano\b", "netstat minus a n o"), (r"\bss -tlnp\b", "S S minus t l n p"),
        (r"\blsof\b", "L S O F"), (r"\bapt update\b", "A P T update"), (r"\bapt upgrade\b", "A P T upgrade"), (r"\bpython3\b", "python tiga"),
        (r"\bREADME-nya\b", "rid mi-nya"), (r"\bClaude\b", "Klod"), (r"\bTPM\b", "T P M"), (r"\bBIOS\b", "bayos"), (r"\bTCP\b", "T C P"), (r"\bDNS\b", "D N S"),
        (r"\bIP\b", "I P"), (r"\bdi X\b", "di eks"), (r"\bAPI\b", "A P I"), (r"\bmacOS\b", "Mac O S"), (r"\bAppData\b", "App Data"), (r"\bTI\b", "T I"),
        (r"\bHP\b", "Ha Pe"), (r"\bAI\b", "A I"), (r"\b7890\b", "tujuh delapan sembilan nol"), (r"\bpy\b", "P Y")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d39_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
JEDA = {"b0_1": 1.4, "b0_4": 1.0, "b1_5": 1.0, "b2_2": 1.2, "b2_7": 1.2, "b3_3": 1.4, "b3_5": 1.0, "b4_4": 1.0, "b5_5": 1.4, "b5_7": 1.0, "b6_4": 1.2, "b7_1": 1.0}
for k, h in JEDA.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
DIAM = {"b5_2", "b5_3", "b5_5", "b5_6", "b5_7", "b6_3", "b6_4"}
for b in beats:
    if b["id"] in DIAM: b["zoom"] = 0
beats[-1].update(hold=20.0, noCam=True)
NBAB = len(SEG)
d = {"episode": "D39", "title": "Claude Desktop Diam-diam Memeriksa Laptop Penggunanya, Lalu Apa Saja yang Sebenarnya Dikumpulkan?",
     "kind": "dokumenter", "label": "Keamanan · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "../D19/kit19.js", "../D19/kit19b.js", "../D31/kit31.js", "kit39.js"]
               + ["bab%d.js" % i for i in range(NBAB)] + ["kartu.js", "sfx.js"],
     "parts": {"D39": {"segs": list(range(NBAB))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(["misteri", "misteri", "tegang", "hangat", "tegang", "hangat", "hangat", "hangat"][:NBAB])}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
