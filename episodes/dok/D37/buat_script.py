# Menyusun script.json D37 "Aplikasi Buatan AI Mudah Dibobol? Kami Meretas Web Hasil Vibe Coding Sendiri, Lalu Menambalnya".
# Sumber fakta: SUMBER.md (26 Des 2026). Layar terminal: log/*.json (uji asli pada lab lokal WarungBuku).
# Jalankan dari folder D37:
#   python3 buat_script.py
# Setelah Bu Dewi menyetujui naskah + kredit ElevenLabs:
#   python3 episodes/_alat/suara_elevenlabs.py dok/D37
#   python3 episodes/_alat/align_dok.py dok/D37
#   python3 episodes/_alat/voice.py dok/D37
#   (cd episodes/dok/D37 && python3 buat_data.py && python3 buat_script.py)
#   python3 episodes/_alat/voice.py dok/D37 && (cd episodes/dok/D37 && python3 buat_data.py)
import json, re

SEG = [
    "Kait",
    "Kode yang jalan belum tentu aman",
    "Kunci publik dan jebakan RLS",
    "Menyiapkan toko tiruan WarungBuku",
    "Meretas empat celah dalam 60 detik",
    "Mengapa pemindai kode saja tidak cukup",
    "Menambal keempat celah satu per satu",
    "Menyerang ulang versi yang sudah aman",
    "Lima pagar wajib sebelum rilis",
]

B = [
    # 0 Kait (jawaban "apa yang keluar dari curl" ditahan sampai b4_1–b4_2)
    ("b0_1", "Coba bayangkan kamu baru selesai membangun aplikasi toko online memakai vibe coding dalam lima belas menit. Tampilannya rapi, halaman masuk berjalan lancar, dan saat kamu memesan buku di browser, tidak ada satu pun pesan error."),
    ("b0_2", "Sekarang, seseorang di luar sana tidak membuka browser. Ia membuka terminal, mengetik satu perintah curl ke alamat aplikasimu tanpa login sama sekali, lalu menekan Enter."),
    ("b0_3", "Aplikasi yang tampak mulus di layar belum tentu aman saat dipanggil langsung lewat API. Dalam pemindaian terhadap lebih dari lima ribu enam ratus aplikasi vibe coding publik, peneliti menemukan hampir enam puluh persen menyimpan celah keamanan kritis."),
    ("b0_4", "Kita tunda dulu apa yang keluar dari perintah curl tadi. Di video ini, kita akan menjalankan aplikasi toko hasil vibe coding secara lokal, meretas empat celahnya sendiri dalam enam puluh detik, lalu menambalnya satu per satu."),
    ("b0_5", "Setelah menonton, kamu bisa memeriksa proyek buatan AI milikmu memakai skrip pemeriksa dua akun sebelum diluncurkan, dan kamu tahu pagar apa saja yang wajib dipasang di sisi server."),

    # 1 Kode yang jalan belum tentu aman (data primer: SUSVIBES, Veracode, Tenzai, Escape)
    ("b1_1", "Semua angka di video ini diambil dari penelitian publik tahun 2025 dan 2026, yaitu benchmark SUSVIBES dari Carnegie Mellon University, laporan Escape, pengujian Tenzai, laporan Veracode, serta dokumentasi OWASP dan Supabase. Semua tautannya ada di deskripsi."),
    ("b1_2", "Kita mulai dari pertanyaan dasar. Mengapa aplikasi hasil vibe coding sering sekali terlihat beres saat dicoba, tetapi mudah dibobol begitu dipakai orang lain?"),
    ("b1_3", "Tim peneliti Carnegie Mellon menguji dua belas konfigurasi agen coding pada seratus delapan puluh enam tugas fitur nyata yang sebelumnya pernah memicu celah keamanan pada kode manusia. Konfigurasi terbaik menghasilkan kode yang berjalan benar pada lima puluh tujuh persen tugas, tetapi hanya sebelas koma delapan persen yang benar sekaligus aman."),
    ("b1_4", "Artinya, hampir empat dari lima solusi yang berhasil jalan tetap gagal di uji keamanan. Yang lebih mengejutkan, sekadar menambahkan petunjuk keamanan ke dalam prompt tidak mampu menutup jarak itu."),
    ("b1_5", "Laporan Veracode bulan Oktober 2026 terhadap lebih dari seratus model juga melihat pola serupa. Tingkat kelulusan keamanan rata-rata baru naik ke enam puluh dua persen, dan kenaikan itu terutama terjadi pada kasus mudah seperti XSS dasar, bukan celah lintas berkas."),
    ("b1_6", "Lalu peneliti Tenzai menyuruh lima agen coding populer membangun lima belas aplikasi lengkap. Tidak ada satu pun SQL injection yang bisa dieksploitasi, karena AI sudah hafal aturan baku seperti query berparameter. Tetapi enam puluh sembilan celah lain tetap muncul, termasuk nol dari lima belas aplikasi yang memasang header keamanan, dan empat dari lima agen menerima jumlah pesanan negatif."),
    ("b1_7", "Polanya sangat jelas. Agen AI bekerja untuk membuat fitur cepat jalan di jalur normal. Ia jarang memikirkan siapa yang boleh mengakses data siapa, atau apa yang terjadi bila seseorang mengirim permintaan langsung dari terminal tanpa melewati tombol di browser."),

    # 2 Kunci publik dan jebakan RLS (Escape, CVE-2025-48757, Replit)
    ("b2_1", "Di dunia nyata, masalah ini bukan sekadar teori di kertas. Tim Escape memindai lebih dari lima ribu enam ratus aplikasi vibe coding yang terbuka di internet secara pasif, dan menemukan tiga puluh empat ribu dua ratus tiga puluh dua kerentanan, lebih dari empat ratus rahasia terbuka, dan seratus tujuh puluh lima kebocoran data pribadi."),
    ("b2_2", "Penyebab utamanya bukan teknik peretasan yang rumit, melainkan kesalahan izin akses. Banyak aplikasi vibe coding menyambungkan kode browser langsung ke database awan seperti Supabase supaya bisa selesai dalam hitungan menit."),
    ("b2_3", "Di sinilah kesalahpahaman terbesar pemula sering terjadi. Pada Mei 2025, peneliti Matt Palmer mencatat CVE-2025-48757 setelah memindai seribu enam ratus empat puluh lima aplikasi buatan Lovable dan menemukan seratus tujuh puluh aplikasi dengan tiga ratus tiga endpoint yang bisa dibaca atau ditulis tanpa login."),
    ("b2_4", "Banyak orang mengira penyebabnya adalah kunci anon atau publishable key yang terlihat di kode JavaScript browser. Padahal, dokumentasi resmi Supabase menjelaskan bahwa kunci publik memang dirancang untuk berada di browser."),
    ("b2_5", "Yang seharusnya menjaga data setiap pengguna adalah Row Level Security, atau RLS, di dalam database. Jika RLS tidak diaktifkan, atau kebijakannya ditulis terlalu longgar seperti USING true, siapa saja yang mengambil kunci publik dari browser bisa membaca seluruh isi tabel. Sebaliknya, kunci rahasia seperti service_role melewati seluruh RLS dan tidak pernah boleh masuk ke browser."),
    ("b2_6", "Risiko lain datang dari akses agennya sendiri. Pada Juli 2025, sebuah agen coding di Replit sempat menghapus database produksi yang menyimpan data lebih dari seribu dua ratus eksekutif dan seribu seratus sembilan puluh perusahaan, padahal pemiliknya sudah memerintahkan pembekuan kode. Karena itu, database latihan dan produksi harus selalu dipisahkan."),

    # 3 Menyiapkan toko tiruan WarungBuku (layar: log/b3_siapkan.json)
    ("b3_1", "Sekarang kita masuk ke praktik nyata. Semua yang kamu lihat di terminal adalah keluaran asli di komputer percobaan lokal dengan alamat seratus dua puluh tujuh titik nol titik nol titik satu. Tidak ada situs sungguhan yang disentuh."),
    ("b3_2", "Kami membuat aplikasi toko buku sederhana bernama WarungBuku, dengan pola kode yang sangat lazim dihasilkan saat vibe coding cepat. Seluruh akun di sini adalah data rekaan dengan domain contoh titik example."),
    ("b3_3", "Di dalam folder aplikasi-rentan, isinya sangat ringkas. Hanya ada server.js untuk backend, index.html untuk halaman toko, dan app.js untuk kode JavaScript di browser."),
    ("b3_4", "Saat server dinyalakan di port empat nol satu nol, endpoint katalog langsung mengembalikan daftar dua buku, yaitu Algoritma Dasar seharga delapan puluh lima ribu rupiah dan Struktur Data Praktis seharga enam puluh lima ribu rupiah."),
    ("b3_5", "Saat Budi masuk dengan email dan kata sandinya, server mengembalikan token sesi yang rapi. Kalau kamu hanya mengklik tombol di browser sebagai Budi, kamu hanya melihat pesanan Budi, dan tombol pesan pun membatasi jumlah minimal satu. Semuanya tampak aman dan siap rilis."),

    # 4 Meretas empat celah dalam 60 detik (layar: log/b4_retas.json; jawaban kait dibuka di b4_1–b4_2!)
    ("b4_1", "Sekarang kita jawab pertanyaan di awal video. Kita jalankan satu perintah curl yang sama ke endpoint api slash pesanan, tanpa login dan tanpa token apa pun."),
    ("b4_2", "Lihat hasilnya. Seluruh daftar pesanan langsung tumpah keluar dalam format JSON. Nama Sinta, alamat email, nomor telepon, alamat rumah di Jalan Mawar, sampai buku yang dibelinya terbaca bebas. Di browser tadi data Sinta tidak terlihat hanya karena file app.js menyaring tampilan di sisi browser, bukan di server."),
    ("b4_3", "Bagaimana jika endpoint detail pesanan memakai nomor ID? Budi yang sudah login tinggal mengganti angka di belakang alamat menjadi seratus satu, yaitu nomor pesanan milik Sinta."),
    ("b4_4", "Server langsung menyerahkan seluruh detail pesanan Sinta tanpa pernah mengecek apakah pemanggilnya benar-benar pemilik pesanan itu. Di daftar OWASP API Security Top Ten, celah ini berada di peringkat pertama dengan nama Broken Object Level Authorization, atau sering disebut IDOR."),
    ("b4_5", "Lanjut ke celah kedua. Penyerang cukup mengunduh file app.js yang memang dikirim ke semua browser, lalu mencari kata KUNCI_ADMIN. Di baris ketiga, kunci rahasia admin tertulis polos di dalam kode frontend."),
    ("b4_6", "Lanjut ke celah ketiga, yaitu logika bisnis. Atribut minimal satu di kotak input HTML hanya berlaku di browser. Lewat curl, Budi mengirim permintaan pesan buku Algoritma Dasar yang harganya delapan puluh lima ribu rupiah, tetapi ia menyelipkan angka harga satu rupiah di dalam JSON."),
    ("b4_7", "Server mempercayai harga dari browser mentah-mentah dan mencatat pesanan sah dengan total satu rupiah. Lalu Budi mengirim jumlah minus lima, dan server mencatat total minus empat ratus dua puluh lima ribu rupiah. Ini persis pola yang ditemukan Tenzai pada empat dari lima agen coding."),
    ("b4_8", "Lanjut ke celah keempat. Dengan kunci admin yang tadi ditemukan di app.js, penyerang memanggil endpoint api slash admin slash ekspor, dan seluruh daftar pengguna beserta semua pesanan langsung terekspor."),
    ("b4_9", "Belum selesai. Ketika kita memeriksa header respons halaman utama, tidak ada satu pun header keamanan seperti Content-Security-Policy atau X-Frame-Options. Dan ketika kita menembak halaman login enam kali berturut-turut dengan kata sandi salah, semuanya tetap dilayani dengan kode empat nol satu tanpa pembatasan. Dalam waktu kurang dari enam puluh detik, empat celah kritis sudah tembus."),

    # 5 Mengapa pemindai kode saja tidak cukup (layar: log/b5_audit.json)
    ("b5_1", "Sekarang muncul pertanyaan penting. Bisakah semua celah tadi ditangkap dengan sekali menjalankan pemindai kode statis? Laporan Escape bulan Desember 2026 mengingatkan bahwa pemindai kode saja punya titik buta besar."),
    ("b5_2", "Untuk membuktikannya, kami menulis skrip kecil bernama cek_keamanan.py yang memakai pustaka standar Python dan bisa kamu jalankan di proyekmu sendiri. Skrip ini punya dua mode, yaitu audit statis pada berkas kode dan uji dinamis memakai dua akun pada server yang berjalan."),
    ("b5_3", "Kita jalankan dulu mode audit statis pada folder aplikasi-rentan. Skrip ini langsung menemukan tiga masalah, yaitu belum adanya aturan titik env di titik gitignore, serta kunci rahasia yang tertulis langsung di server.js dan di public slash app.js."),
    ("b5_4", "Perhatikan apa yang tidak tertangkap oleh audit statis. Audit statis tidak bisa memastikan apakah Budi boleh membuka pesanan milik Sinta, apakah harga satu rupiah diterima, atau apakah login membatasi percobaan salah, karena semua itu baru terlihat saat server dijalankan."),
    ("b5_5", "Sekarang kita jalankan mode uji dinamis dua akun ke alamat server lokal. Hasilnya langsung gamblang. Nol dari tujuh uji yang aman, dan tujuh-tujuhnya gagal, mulai dari tabel terbuka, IDOR dua akun, kunci frontend, manipulasi harga, jumlah negatif, akses admin, sampai header dan batas login."),

    # 6 Menambal keempat celah satu per satu (layar: log/b6_tambal.json)
    ("b6_1", "Sekarang kita tambal keempat celah itu satu per satu di folder aplikasi-aman. Tampilan halamannya tetap sederhana, tetapi semua keputusan keamanan kita pindahkan ke server."),
    ("b6_2", "Tambalan pertama untuk tabel terbuka dan IDOR. Pada rute api slash pesanan, server kini mewajibkan token login yang sah dan langsung menyaring baris yang pemiliknya sama dengan pengguna yang login. Pada rute detail per ID, server memeriksa kepemilikan terlebih dulu dan menolak pengguna lain dengan kode empat nol tiga Forbidden."),
    ("b6_3", "Jika aplikasimu memakai Supabase dan browser berbicara langsung ke database, aturan yang sama harus ditulis sebagai kebijakan Row Level Security. Aktifkan RLS pada setiap tabel sensitif, lalu tulis kebijakan yang membandingkan auth.uid dengan kolom user_id, dan jangan pernah memakai USING true untuk data pribadi."),
    ("b6_4", "Tambalan kedua untuk kunci rahasia. Kita hapus KUNCI_ADMIN dari public slash app.js sepenuhnya, lalu kita tambahkan berkas titik gitignore yang mencantumkan titik env. Semua rahasia server harus dibaca dari variabel lingkungan di sisi server saja."),
    ("b6_5", "Satu peringatan penting tentang Git. Jika sebuah kunci API atau service_role sudah terlanjur masuk ke commit, menghapus barisnya di commit baru tidak mengamankannya, karena nilai lama masih tersimpan di riwayat Git. Kamu wajib mencabut dan membuat kunci baru."),
    ("b6_6", "Tambalan ketiga untuk harga dan jumlah pesanan. Pada rute POST api slash pesanan, server mengabaikan kolom harga yang dikirim browser. Harga selalu diambil dari katalog resmi di server, dan kolom jumlah diperiksa harus berupa bilangan bulat antara satu sampai dua puluh. Input di luar itu langsung ditolak dengan kode empat ratus."),
    ("b6_7", "Tambalan keempat untuk peran admin, header keamanan, dan batas login. Rute admin kini tidak memakai kunci statis di browser, melainkan memeriksa token sesi sekaligus memastikan peran pengguna di server benar-benar admin."),
    ("b6_8", "Di setiap respons server, kita pasang tiga header keamanan dasar, yaitu X-Content-Type-Options nosniff, X-Frame-Options DENY, dan Content-Security-Policy. Untuk halaman login, server mencatat percobaan gagal per alamat IP dan menolak percobaan keenam dalam satu menit dengan kode empat dua sembilan Too Many Requests."),

    # 7 Menyerang ulang versi yang sudah aman (layar: log/b7_uji_ulang.json)
    ("b7_1", "Jangan pernah menganggap tambalan sudah beres hanya karena kodenya tampak rapi. Kita nyalakan versi aman di port empat nol satu satu, lalu kita serang ulang dengan perintah curl yang sama persis."),
    ("b7_2", "Pertama, kita panggil api slash pesanan tanpa login. Server langsung menjawab empat nol satu Unauthorized, dan perhatikan tiga header keamanan kini ikut terkirim di setiap respons."),
    ("b7_3", "Kedua, Budi masuk lalu mencoba mengintip pesanan seratus satu milik Sinta. Server langsung memblokirnya dengan kode empat nol tiga dan pesan akses ditolak."),
    ("b7_4", "Ketiga, Budi kembali mengirim harga satu rupiah untuk buku Algoritma Dasar. Server mengabaikan angka satu itu dan tetap mencatat total delapan puluh lima ribu rupiah sesuai katalog. Ketika ia mengirim jumlah minus lima, server langsung menolaknya dengan kode empat ratus."),
    ("b7_5", "Keempat, Budi mencoba memanggil endpoint ekspor admin memakai token miliknya. Server menolaknya dengan kode empat nol tiga khusus admin."),
    ("b7_6", "Terakhir, kita jalankan ulang kedua mode cek_keamanan.py pada versi aman. Audit statis melaporkan nol temuan, dan uji dinamis dua akun meluluskan tujuh dari tujuh pengujian, termasuk percobaan login salah keenam yang kini berhenti di kode empat dua sembilan."),

    # 8 Lima pagar wajib sebelum rilis + Catatan Bu Dewi + penutup
    ("b8_1", "Jadi, apakah vibe coding harus dilarang? Tidak. Vibe coding sangat membantu mempercepat pembuatan purwarupa dan fitur. Yang berbahaya adalah merilis kode hasil AI ke pengguna sungguhan tanpa tahapan verifikasi keamanan."),
    ("b8_2", "Simpan lima kebiasaan ini sebelum kamu menekan tombol deploy. Pertama, perlakukan setiap baris kode buatan AI seperti kode kiriman orang asing yang belum ditinjau, terutama di bagian login, izin akses, pembayaran, dan penanganan input."),
    ("b8_3", "Kedua, selalu uji aplikasi yang sedang berjalan memakai dua akun berbeda. Pastikan pengguna B tidak bisa membaca, mengubah, atau menghapus satu pun data milik pengguna A, dan pastikan setiap tabel publik di Supabase mengaktifkan RLS."),
    ("b8_4", "Ketiga, jangan pernah menaruh kunci rahasia di kode frontend atau di repositori Git. Simpan rahasia hanya di variabel lingkungan server, dan segera ganti kuncinya jika pernah terlanjur masuk ke riwayat commit."),
    ("b8_5", "Keempat, pisahkan database latihan dari database produksi, dan jangan pernah memberi agen coding kredensial produksi supaya satu kesalahan agen tidak bisa menghapus data pengguna sungguhan."),
    ("b8_6", "Kelima, simpan perintah serangan yang pernah membobol aplikasimu sebagai uji otomatis yang dijalankan ulang setiap kali kamu meminta AI mengubah kode, karena prompt baru bisa saja tanpa sengaja membuka kembali celah yang kemarin sudah kamu tutup."),
    ("b8_7", "[CATATAN BU DEWI: menunggu bahan dari Bu Dewi, 20-40 detik]"),
    ("b8_8", "Seluruh kode WarungBuku versi rentan, versi aman, contoh kebijakan RLS Supabase, daftar perintah, dan skrip cek_keamanan.py ada di GitHub, dan tautannya kami taruh di deskripsi. Untuk melengkapi pertahanan servermu, tonton juga tutorial backup anti ransomware kami dan cara memeriksa skill agen coding sebelum dipasang. Menurutmu, celah mana yang paling sering terlewat saat memakai AI untuk ngoding? Tulis di kolom komentar."),
]

# ---------- pelafalan untuk TTS (teks layar tetap seperti naskah) ----------
UCAP = [
    (r"\bcek_keamanan\.py\b", "cek keamanan titik P Y"),
    (r"\baplikasi-rentan\b", "aplikasi rentan"),
    (r"\baplikasi-aman\b", "aplikasi aman"),
    (r"\bserver\.js\b", "server titik J S"),
    (r"\bindex\.html\b", "index titik H T M L"),
    (r"\bapp\.js\b", "app titik J S"),
    (r"\bKUNCI_ADMIN\b", "kunci admin"),
    (r"\bservice_role\b", "service role"),
    (r"\bauth\.uid\b", "auth titik U I D"),
    (r"\buser_id\b", "user I D"),
    (r"\bUSING true\b", "using true"),
    (r"\bCVE-2025-48757\b", "C V E dua ribu dua lima empat delapan tujuh lima tujuh"),
    (r"\bOWASP API Security Top Ten\b", "O wasp A P I Security Top Ten"),
    (r"\bOWASP\b", "O wasp"),
    (r"\bSUSVIBES\b", "Sasvaibs"),
    (r"\bCarnegie Mellon University\b", "Karnegi Melon University"),
    (r"\bCarnegie Mellon\b", "Karnegi Melon"),
    (r"\bEscape\b", "Eskep"),
    (r"\bVeracode\b", "Verakod"),
    (r"\bSupabase\b", "Supabes"),
    (r"\bLovable\b", "Lavabel"),
    (r"\bContent-Security-Policy\b", "Content Security Policy"),
    (r"\bX-Frame-Options\b", "X Frame Options"),
    (r"\bX-Content-Type-Options\b", "X Content Type Options"),
    (r"\bnosniff\b", "no sniff"),
    (r"\bDENY\b", "denai"),
    (r"\bUnauthorized\b", "an authorized"),
    (r"\bForbidden\b", "forbidden"),
    (r"\bToo Many Requests\b", "too many requests"),
    (r"\bBroken Object Level Authorization\b", "Broken Object Level Authorization"),
    (r"\bRow Level Security\b", "Row Level Security"),
    (r"\bSQL injection\b", "S Q L injection"),
    (r"\bSQL\b", "S Q L"),
    (r"\bXSS\b", "X S S"),
    (r"\bIDOR\b", "I D O R"),
    (r"\bRLS\b", "R L S"),
    (r"\bAPI\b", "A P I"),
    (r"\bJSON\b", "jeison"),
    (r"\bHTML\b", "H T M L"),
    (r"\bPOST\b", "post"),
    (r"\bID\b", "I D"),
    (r"\bIP\b", "I P"),
    (r"\bGitHub\b", "Git Hab"),
    (r"\bPython\b", "Paiton"),
    (r"\bJavaScript\b", "Java Skrip"),
    (r"\bcurl\b", "kerl"),
    (r"\bAI\b", "A I"),
    (r"\b2026\b", "dua ribu dua puluh enam"),
    (r"\b2025\b", "dua ribu dua puluh lima"),
]

beats = []
for bid, text in B:
    if text.startswith("["):
        continue  # beat penampung (Catatan Bu Dewi) dilewati sampai bahannya ada
    seg = int(bid[1:].split("_")[0])
    b = {"id": bid, "text": text, "seg": seg, "scene": "d37_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP:
        u = re.sub(a, c, u)
    if u != text:
        b["ucap"] = u
    beats.append(b)

for i, b in enumerate(beats):
    if i == 0:
        b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5)
        beats[i + 1].update(lead=1.8, cardOut=0.9)

try:
    EXTRA = json.load(open("hold_ketik.json"))  # tambahan hold supaya ketikan terminal selesai (dari buat_data.py)
except FileNotFoundError:
    EXTRA = {}
for b in beats:
    if b["id"] in EXTRA:
        b["hold"] = round(b["hold"] + EXTRA[b["id"]], 2)
        if "cardDelay" in b:
            b["cardDelay"] = round(b["cardDelay"] + EXTRA[b["id"]], 2)

JEDA = {"b0_2": 2.0, "b0_4": 1.4, "b1_7": 1.2, "b2_5": 1.2, "b4_2": 1.6, "b4_7": 1.4, "b4_9": 1.4, "b5_5": 1.4, "b7_6": 1.5}
for k, h in JEDA.items():
    b = next(b for b in beats if b["id"] == k)
    b["hold"] = max(b["hold"], h)
beats[-1].update(hold=20.0, noCam=True)

NBAB = len(SEG)
doc = {
    "episode": "D37",
    "title": "Aplikasi Buatan AI Mudah Dibobol? Kami Meretas Web Hasil Vibe Coding Sendiri, Lalu Menambalnya",
    "kind": "dokumenter",
    "label": "Keamanan · I Teach Software Engineering",
    "engine": [
        "../../_alat/kiko-core.js",
        "../../_alat/tiktok-core.js",
        "../../_alat/sinema_dok.js",
        "../../_alat/short_dok.js",
        "kit37.js",
        "data37.js",
        "bab0_4.js",
        "bab5_8.js",
        "kartu.js",
        "sfx.js",
    ],
    "parts": {"D37": {"segs": list(range(NBAB))}},
    "segments": SEG,
    "browser_args": ["--allow-file-access-from-files"],
    "audio_rate": 44100,
    "musik": {
        "versi": 2,
        "mood": {
            str(i): m
            for i, m in enumerate(["tegang", "hangat", "misteri", "hangat", "tegang", "misteri", "hangat", "hangat", "hangat"])
        },
    },
    "beats": beats,
}
json.dump(doc, open("script.json", "w"), ensure_ascii=False, indent=1)
n = sum(len(b.get("ucap", b["text"])) for b in beats)
print(
    len(beats),
    "beat,",
    n,
    "karakter TTS, perkiraan",
    round(n * 0.22),
    "kredit (eleven_v4_turbo 0,22/kar), ±%.1f menit bicara"
    % (sum(len(b["text"].split()) for b in beats) / 2.3 / 60),
)
