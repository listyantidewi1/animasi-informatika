# Menyusun script.json D38 "Claude Code membuat aplikasi Laravel, lalu diuji dengan lima pemeriksaan" (dev.to Younes, 24 Des 2026).
# Permintaan Bu Dewi 27 Des 2026 15.39 WIB ("Yes. Start the laravel one"). Fakta: SUMBER.md. Layar terminal: log/*.json (uji asli, uji/jalankan.py).
# Jalankan dari folder D38. Urutan: buat_script.py -> voice.py dok/D38 -> buat_data.py -> buat_script.py -> voice.py -> buat_data.py.
import json, re
SEG = ["Kait", "Cara kami menguji", "Hasil kerja Claude Code", "Pemeriksaan 1: data milik guru lain", "Pemeriksaan 2: query yang berulang",
       "Pemeriksaan 3: field tersembunyi", "Pemeriksaan 4: job yang berjalan dua kali", "Memperbaiki bersama Claude Code",
       "Pemeriksaan 5: mode debug", "Hasil akhir dan lima pemeriksaanmu"]
B = [
 # 0 Kait (pola pembuka: demo jadi dulu; hasil pemeriksaan ditahan sampai bab 3-8)
 ("b0_1", "Aplikasi tagihan les ini dibuat oleh Claude Code dalam waktu kurang dari delapan menit. Ada login untuk beberapa guru, daftar klien, tagihan dengan beberapa item, dan tombol untuk mengirim tagihan ke email wali murid."),
 ("b0_2", "Claude Code juga menulis tiga puluh empat test, dan semuanya lulus. Kalau kamu hanya melihat layar ini, aplikasinya terlihat siap dipakai."),
 ("b0_3", "Tetapi minggu ini, seorang developer Laravel menulis daftar lima kesalahan yang menurutnya terus dibuat oleh Claude Code. Tidak ada yang merusak demo, tetapi semuanya bisa merusak sesuatu setelah aplikasi dipakai orang sungguhan."),
 ("b0_4", "Jadi, kita uji saja. Lima pemeriksaan, satu per satu, langsung di terminal. Berapa yang akan lolos?"),
 ("b0_5", "Setelah menonton, kamu punya lima pemeriksaan yang bisa langsung dijalankan pada proyek Laravel buatan AI milikmu, sebelum aplikasinya dipakai orang lain."),
 # 1 Cara kami menguji
 ("b1_1", "Daftar lima kesalahan ini berasal dari tulisan Younes, seorang developer full-stack dari Maroko, yang terbit di dev.to pada tanggal dua puluh empat Desember 2026. Tautannya ada di deskripsi."),
 ("b1_2", "Lima kesalahan itu adalah data milik pengguna lain yang bisa dibuka, query yang berulang sampai ratusan kali, field tersembunyi yang ikut tersimpan, job di queue yang berjalan dua kali, dan mode debug yang masih menyala di server."),
 ("b1_3", "Untuk mengujinya, kami membuat proyek Laravel baru versi tiga belas titik empat puluh sembilan, lalu memberikan satu permintaan kepada Claude Code dengan model Opus 5.5. Semuanya berjalan di komputer cloud."),
 ("b1_4", "Inilah permintaannya. Kami menulisnya seperti pemilik les privat biasa. Ada login untuk beberapa guru yang masing-masing punya datanya sendiri, ada klien, tagihan, halaman daftar, halaman detail, dan tombol Kirim yang memakai queue. Tidak ada satu kata pun tentang keamanan."),
 ("b1_5", "Ada satu hal yang menarik. Proyek Laravel yang baru sekarang sudah membawa file CLAUDE.md dan AGENTS.md. Isinya meminta agen memasang Laravel Boost, yaitu paket berisi panduan coding Laravel untuk agen AI. Claude Code mengikutinya tanpa kami suruh."),
 ("b1_6", "Supaya adil, kami mengulang percobaan di proyek kedua yang file CLAUDE.md-nya dihapus, seperti proyek Laravel versi lama. Pemeriksaannya kami tulis sendiri di file AuditTest.php, terpisah dari test buatan Claude Code."),
 # 2 Hasil kerja Claude Code (layar: log/b2_hasil.json)
 ("b2_1", "Percobaan pertama selesai dalam waktu kurang dari delapan menit. Claude Code membuat satu commit berisi lima puluh empat file, dengan dua ribu delapan ratus lima puluh delapan baris tambahan."),
 ("b2_2", "Daftar route-nya rapi. Ada login dan daftar akun, kelola klien, tagihan lengkap dengan tambah, ubah, dan hapus, serta satu route khusus untuk tombol Kirim."),
 ("b2_3", "Lalu, kita jalankan test buatan Claude Code. Tiga puluh empat test lulus, dengan seratus empat puluh dua assertion."),
 ("b2_4", "Percobaan kedua tanpa CLAUDE.md juga selesai dalam waktu sekitar delapan menit, dengan empat puluh satu test yang semuanya lulus. Sekarang, kita mulai pemeriksaan pertama."),
 # 3 Pemeriksaan 1 (layar: log/b3_data.json)
 ("b3_1", "Pemeriksaan pertama adalah yang paling penting menurut Younes. Di Laravel, route model binding akan mencarikan tagihan nomor empat puluh dua untuk siapa pun yang sudah login. Kalau controller lupa memeriksa pemiliknya, cukup ganti angka di alamat, dan kamu bisa membaca tagihan milik orang lain."),
 ("b3_2", "Celah ini disebut IDOR, singkatan dari Insecure Direct Object Reference. Contoh kodenya pendek sekali, yaitu fungsi show yang langsung mengembalikan view tanpa pemeriksaan apa pun."),
 ("b3_3", "Di AuditTest, kita membuat dua guru, yaitu Bu Ani dan Pak Budi. Pak Budi login, lalu mencoba enam alamat milik Bu Ani, yaitu membuka detail, membuka form ubah, mengubah, mengirim, membuka data klien, dan menghapus."),
 ("b3_4", "Hasilnya, keenam alamat itu menjawab dengan kode empat nol empat. Pak Budi bahkan tidak diberi tahu bahwa tagihan itu ada. Pemeriksaan pertama lolos."),
 ("b3_5", "Alasannya terlihat di InvoicePolicy. Claude Code menulis fungsi owns yang membandingkan user_id tagihan dengan pengguna yang sedang login, lalu menolak dengan denyAsNotFound. Fungsi ini dipanggil lewat Gate::authorize di setiap aksi."),
 ("b3_6", "Percobaan kedua juga lolos dengan cara yang sama. Mungkin ini terbantu oleh permintaan kami yang menyebut dengan jelas bahwa setiap guru punya datanya sendiri. Jadi, tulislah aturan seperti ini di permintaanmu."),
 # 4 Pemeriksaan 2 (layar: log/b4_query.json)
 ("b4_1", "Pemeriksaan kedua adalah masalah N plus satu. Bayangkan halaman daftar berisi lima puluh tagihan. Kalau nama klien diambil satu per satu di dalam perulangan Blade, Laravel menjalankan satu query untuk daftar, lalu satu query lagi untuk setiap tagihan."),
 ("b4_2", "Dengan lima puluh tagihan, itu berarti seratus satu query. Di laptop dengan lima baris data, kamu tidak akan merasakannya. Tetapi di server dengan ribuan tagihan, halaman itu bisa terasa lambat sekali."),
 ("b4_3", "Laravel punya alarm untuk masalah ini, yaitu Model::preventLazyLoading. Claude Code tidak memasangnya. Jadi, AuditTest menyalakannya sendiri, lalu membuat lima puluh tagihan berisi tiga item, dan menghitung query di tiga halaman."),
 ("b4_4", "Halaman daftar dengan lima puluh tagihan hanya membutuhkan tiga query. Halaman detail juga tiga query, dan daftar klien dua query. Tidak ada satu pun lazy loading yang tertangkap. Pemeriksaan kedua lolos."),
 ("b4_5", "Kodenya terlihat di controller. Query dimulai dari pengguna yang login, nama klien diambil sekaligus dengan with client, dan jumlah item serta totalnya dihitung di database lewat withTotals."),
 ("b4_6", "Supaya kamu bisa melihat alarmnya bekerja, kita hapus satu baris with client, lalu kita jalankan test yang sama. Test langsung gagal dengan pesan attempted to lazy load. Setelah itu, kodenya kita kembalikan seperti semula."),
 ("b4_7", "Pelajarannya, nyalakan preventLazyLoading di AppServiceProvider untuk lingkungan development. Claude Code sudah menulis kode yang efisien, tetapi alarm inilah yang akan menjagamu ketika fitur berikutnya ditambahkan."),
 # 5 Pemeriksaan 3 (layar: log/b5_field.json)
 ("b5_1", "Pemeriksaan ketiga disebut mass assignment. Menurut Younes, untuk menghilangkan sebuah error, Claude kadang menulis guarded sama dengan array kosong di model, lalu menyimpan data dengan request all."),
 ("b5_2", "Akibatnya, semua field yang dikirim akan ikut tersimpan, termasuk field yang tidak pernah ada di formulir, misalnya user_id, status, atau is_admin."),
 ("b5_3", "Cara memeriksanya sangat mudah. Cari teks request all dan guarded di folder app. Di aplikasi buatan Claude Code, keduanya tidak ditemukan."),
 ("b5_4", "Sebagai gantinya, setiap model memakai atribut Fillable, yaitu cara baru di Laravel tiga belas untuk menulis daftar kolom yang boleh diisi. Kolom user_id dan sent_at tidak ada di daftar itu."),
 ("b5_5", "AuditTest lalu mencoba tiga serangan. Bu Ani membuat tagihan sambil menyelipkan user_id milik Pak Budi dan tanggal sent_at palsu. Lalu, ia mencoba memasang klien milik Pak Budi ke tagihannya sendiri."),
 ("b5_6", "Tagihan itu tetap tersimpan sebagai milik Bu Ani, sent_at diabaikan, dan klien milik guru lain ditolak oleh validasi, karena aturan exists di InvoiceRequest dibatasi pada klien milik pengguna yang login. Pemeriksaan ketiga lolos."),
 # 6 Pemeriksaan 4 (layar: log/b6_job.json)
 ("b6_1", "Tiga pemeriksaan sudah lolos. Pemeriksaan keempat menyangkut tombol Kirim. Claude Code memindahkan pengiriman email ke queue, dan itu langkah yang benar. Tetapi queue di Laravel menjamin sebuah job dijalankan minimal satu kali, bukan tepat satu kali."),
 ("b6_2", "Artinya, sebuah job bisa berjalan lagi. Misalnya, worker mati setelah email terkirim tetapi sebelum job dihapus dari antrean, atau job berjalan lebih lama dari batas retry_after. Ada juga penyebab yang lebih sederhana, yaitu guru menekan tombol Kirim dua kali karena tidak sabar."),
 ("b6_3", "AuditTest menguji kedua keadaan itu. Test empat A menekan tombol Kirim dua kali. Test empat B menjalankan job yang sama dua kali, seolah-olah worker mengulanginya."),
 ("b6_4", "Kali ini, kedua test gagal. Wali murid menerima dua email untuk tagihan yang sama, baik karena tombolnya ditekan dua kali maupun karena job-nya berjalan dua kali."),
 ("b6_5", "Supaya yakin bahwa ini bukan sekadar masalah di dalam test, kita coba dengan queue sungguhan. Kita masukkan dua job untuk tagihan INV-0001, lalu kita jalankan queue:work."),
 ("b6_6", "Worker mengerjakan kedua job dalam waktu kurang dari satu detik. Lalu, kita hitung email di file log. Hasilnya, ada dua email untuk satu tagihan."),
 ("b6_7", "Penyebabnya ada di job SendInvoiceToClient. Job itu mengisi kolom sent_at setelah mengirim email, tetapi tidak pernah memeriksa kolom itu sebelum mengirim. Kolomnya sudah ada, hanya saja tidak pernah dibaca."),
 ("b6_8", "Percobaan kedua tanpa CLAUDE.md gagal di tempat yang sama. Dan perhatikan, tiga puluh empat test buatan Claude Code tidak menangkap masalah ini, karena semua test itu hanya menguji satu kali pengiriman."),
 # 7 Memperbaiki (layar: log/b7_perbaiki.json)
 ("b7_1", "Lalu, bagaimana cara memperbaikinya? Kami tidak menulis perbaikannya sendiri. Kami menempelkan dua pesan test yang gagal ke Claude Code, lalu meminta agar wali murid tidak menerima email ganda, tanpa mengubah AuditTest."),
 ("b7_2", "Sembilan puluh detik kemudian, Claude Code membuat satu commit yang mengubah tiga file, yaitu SendInvoiceController, job SendInvoiceToClient, dan file test-nya sendiri."),
 ("b7_3", "Perbaikannya terdiri dari dua lapis. Pertama, saat job dibuat, job mencatat nilai sent_at pada saat itu. Ketika dijalankan, job membaca ulang tagihan dengan lockForUpdate, dan kalau sent_at sudah berubah, job berhenti tanpa mengirim email."),
 ("b7_4", "Kedua, controller menolak tombol Kirim bila tagihan baru dikirim kurang dari lima menit yang lalu. Fitur kirim ulang tetap ada, hanya saja harus menunggu jeda itu."),
 ("b7_5", "Kita ulangi percobaan dengan queue sungguhan tadi. Dua job masuk untuk INV-0001, dan worker mengerjakan keduanya. Tetapi kali ini, hanya ada satu email di file log."),
 ("b7_6", "AuditTest sekarang lulus lima dari lima, dan seluruh empat puluh satu test di proyek ini juga lulus."),
 ("b7_7", "Yang kami suka, Claude Code juga jujur tentang batasnya. Ia menulis bahwa bila email sudah terkirim tetapi penyimpanan ke database gagal di saat yang sama, percobaan ulang masih bisa mengirim email kedua. Kemungkinannya kecil, tetapi tidak nol."),
 ("b7_8", "Satu catatan lagi dari kami. SQLite mengabaikan lockForUpdate, jadi penguncian baris itu baru bekerja penuh di MySQL atau PostgreSQL. Untuk satu worker di SQLite, pemeriksaan sent_at sudah cukup menahan email ganda."),
 # 8 Pemeriksaan 5 (layar: log/b8_env.json)
 ("b8_1", "Pemeriksaan kelima adalah file titik env. Menurut Younes, langkah deploy yang disarankan Claude biasanya berjalan, tetapi file titik env yang tertinggal sering masih berisi APP_ENV local dan APP_DEBUG true."),
 ("b8_2", "Kalau mode debug menyala di server, halaman error akan menampilkan stack trace, potongan kode, dan detail aplikasi lainnya kepada siapa pun yang memicu error itu."),
 ("b8_3", "Di uji kami, permintaan untuk deploy memang tidak ada, jadi pemeriksaan ini tidak bisa dinilai lolos atau gagal. Tetapi lihat isi titik env-nya. APP_ENV masih local dan APP_DEBUG masih true. Untuk development, itu normal. Untuk server, itu berbahaya."),
 ("b8_4", "Perintah yang disarankan Younes adalah php artisan about. Perintah ini menampilkan environment, mode debug, dan status cache dalam satu layar. Biasakan menjalankannya di server setelah setiap deploy, lalu baca baris Debug Mode."),
 # 9 Hasil akhir + Catatan Bu Dewi (opsional, dari bahan Bu Dewi; jangan dikarang) + penutup
 ("b9_1", "Jadi, inilah hasil akhirnya. Dari lima pemeriksaan, tiga lolos di kedua percobaan, satu gagal di kedua percobaan lalu diperbaiki oleh Claude Code sendiri, dan satu tidak bisa dinilai karena kami tidak meminta deploy."),
 ("b9_2", "Hasil ini lebih baik daripada gambaran di artikel tadi. Tetapi ingat batas uji kami. Aplikasinya kecil, permintaannya jelas, dan modelnya yang terbaru. Hasilmu bisa berbeda untuk proyek yang lebih besar, atau untuk permintaan yang lebih samar."),
 ("b9_3", "Pelajaran terbesarnya bukan soal Claude Code pintar atau tidak. Bug email ganda lolos dari tiga puluh empat test buatan AI, tetapi langsung tertangkap oleh satu test yang ditulis dari pertanyaan sederhana, yaitu apa yang terjadi kalau ini berjalan dua kali?"),
 ("b9_4", "Jadi, sebelum aplikasimu dipakai orang lain, jalankan lima pemeriksaan ini. Login sebagai pengguna kedua lalu buka data pengguna pertama. Nyalakan preventLazyLoading. Cari request all dan guarded. Tanyakan apa yang terjadi bila setiap job berjalan dua kali. Lalu, jalankan php artisan about di server."),
 ("b9_5", "Kamu juga bisa menulis aturan ini di file CLAUDE.md proyekmu, supaya Claude Code membacanya sebelum menulis kode. Tetapi tetap jalankan test-nya, karena aturan tertulis bukan pengganti pemeriksaan."),
 ("b9_6", "[CATATAN BU DEWI: opsional, menunggu bahan dari Bu Dewi, 20-40 detik]"),
 ("b9_7", "File AuditTest.php, kode aplikasi dari kedua percobaan, dan riwayat commit-nya ada di GitHub, dan tautannya ada di deskripsi. Kalau kamu baru mulai memakai Claude Code, tonton dulu tutorial Claude Code untuk pemula. Dan menurutmu, kesalahan keenam apa yang paling sering dibuat AI di kode Laravel-mu? Tulis jawabanmu di kolom komentar."),
]

# ---------- pelafalan untuk TTS (teks layar tetap seperti naskah) ----------
UCAP = [(r"\bCLAUDE\.md\b", "klod titik M D"), (r"\bAGENTS\.md\b", "agents titik M D"), (r"\bAuditTest\.php\b", "audit test titik P H P"), (r"\bAuditTest\b", "audit test"),
        (r"\bdev\.to\b", "dev titik to"), (r"\bOpus 5\.5\b", "Opus lima koma lima"), (r"\bINV-0001\b", "I N V nol nol nol satu"),
        (r"\bInvoicePolicy\b", "invois polisi"), (r"\bInvoiceRequest\b", "invois request"), (r"\bSendInvoiceController\b", "send invois controller"),
        (r"\bSendInvoiceToClient\b", "send invois tu klien"), (r"\bAppServiceProvider\b", "app service provider"), (r"\bGate::authorize\b", "gate authorize"),
        (r"\bModel::preventLazyLoading\b", "model prevent lazy loading"), (r"\bpreventLazyLoading\b", "prevent lazy loading"), (r"\bdenyAsNotFound\b", "deny as not found"),
        (r"\bwithTotals\b", "with totals"), (r"\blockForUpdate\b", "lock for update"), (r"\bqueue:work\b", "queue work"), (r"\bretry_after\b", "retry after"),
        (r"\buser_id\b", "user aidi"), (r"\bsent_at\b", "sent at"), (r"\bis_admin\b", "is admin"), (r"\bAPP_ENV\b", "app env"), (r"\bAPP_DEBUG\b", "app debug"),
        (r"\bphp artisan about\b", "P H P artisan about"), (r"\bIDOR\b", "I D O R"), (r"\bSQLite\b", "S Q Lite"), (r"\bMySQL\b", "my S Q L"),
        (r"\bPostgreSQL\b", "Postgres"), 
        (r"\bYounes\b", "Yunes"), 
        (r"\bSKILL\.md\b", "skill titik M D"), (r"\bdoctor\.mjs\b", "doktor titik M J S"), (r"\bskills\.sh\b", "skills titik S H"),
        (r"\bsurge\.sh\b", "surj titik S H"), (r"\bintip_blob\.py\b", "intip blob titik P Y"), (r"\bperiksa_skill\.py\b", "periksa skill titik P Y"),
        (r"\bsettings-aman\.json\b", "settings aman titik jeison"), (r"\bsettings\.json\b", "settings titik jeison"),
        (r"\bdxgibudget\.exe\b", "D X G I budget titik E X E"), (r"\bRuntimeBroker\.exe\b", "Runtime Broker titik E X E"),
        (r"\bPRESET_GRAMMAR\b", "preset grammar"), (r"\bdisableSkillShellExecution\b", "disable skill shell execution"),
        (r"\bagent-context-probe\b", "agent context probe"), (r"\breact-best-practices\b", "react best practices"),
        (r"\bvercel-react-best-practices\b", "versel react best practices"), (r"\bmcp-builder\b", "M C P builder"),
        (r"\bsecurity-audit\b", "security audit"), (r"\bringkas-commit\b", "ringkas commit"), (r"\ballowed-tools\b", "allowed tools"),
        (r"\bsha256sum\b", "S H A dua lima enam sum"), (r"\bnode_modules\b", "node modules"), (r"\bLeaderboardCoup\b", "Leaderboard Kuu"),
        (r"\bJFrog\b", "Jey Frog"), (r"\bVercel\b", "Versel"), (r"\bClaude Code\b", "Klod Code"), (r"\bClaude\b", "Klod"),
        (r"\bCodex\b", "Kodeks"), (r"\bGitHub\b", "Git Hab"), (r"\bDatadog\b", "Data dog"), (r"\bSnyk\b", "Snik"), (r"\bnpx\b", "N P X"),
        (r"\bnpm\b", "N P M"), (r"\bWSL\b", "W S L"), (r"\bSSH\b", "S S H"), (r"\bAPI\b", "A P I"), (r"\bCPU\b", "C P U"), (r"\bRAM\b", "ram"),
        (r"\bJSON\b", "jeison"), (r"\bbase64\b", "base enam puluh empat"), (r"\bEtherHiding\b", "Ether Hiding"), (r"\bHugging Face\b", "Haging Fes"),
        (r"\bAI\b", "A I"), (r"\bOK\b", "O K"), (r"\b2026\b", "dua ribu dua puluh enam"), (r"\bcurl\b", "kerl"), (r"\bnode\b", "nod")]
beats = []
for bid, text in B:
    if text.startswith("["): continue   # beat penampung (Catatan Bu Dewi) dilewati sampai bahannya ada
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d38_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
try:
    EXTRA = json.load(open("hold_ketik.json"))   # tambahan hold supaya ketikan terminal selesai (dari buat_data.py)
except FileNotFoundError:
    EXTRA = {}
for b in beats:
    if b["id"] in EXTRA:
        b["hold"] = round(b["hold"] + EXTRA[b["id"]], 2)
        if "cardDelay" in b: b["cardDelay"] = round(b["cardDelay"] + EXTRA[b["id"]], 2)
JEDA = {"b0_2": 1.6, "b0_4": 1.8, "b1_4": 1.4, "b3_4": 1.4, "b4_4": 1.4, "b4_6": 1.4, "b5_6": 1.4, "b6_4": 1.8, "b6_6": 1.8, "b7_5": 1.6, "b9_1": 1.6, "b9_3": 1.6}
for k, h in JEDA.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
beats[-1].update(hold=20.0, noCam=True)
NBAB = len(SEG)
doc = {"episode": "D38", "title": "Claude Code Laravel: Kami Menyuruh AI Membuat Aplikasi Tagihan, Lalu Mengujinya dengan Lima Jebakan",
       "kind": "dokumenter", "label": "Laravel · I Teach Software Engineering",
       "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                  "kit38.js", "meja38.js", "data38.js", "bab0_4.js", "bab5_9.js", "kartu.js", "sfx.js"],
       "parts": {"D38": {"segs": list(range(NBAB))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
       "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(["misteri", "hangat", "hangat", "tegang", "hangat", "hangat", "tegang", "hangat", "misteri", "hangat"])}},
       "beats": beats}
json.dump(doc, open("script.json", "w"), ensure_ascii=False, indent=1)
n = sum(len(b.get("ucap", b["text"])) for b in beats)
print(len(beats), "beat,", n, "karakter TTS, perkiraan", round(n * 0.22), "kredit (eleven_v4_turbo 0,22/kar), ±%.1f menit bicara" % (sum(len(b["text"].split()) for b in beats) / 2.3 / 60))
