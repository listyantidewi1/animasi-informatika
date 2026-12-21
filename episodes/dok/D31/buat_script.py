# Menyusun script.json D31 "technical test palsu dan kebocoran 1Password". Draf dari tugas mingguan 21 Des 2026; produksi disetujui
# Bu Dewi 21 Des 15.24 WIB (kartu "Lanjut produksi"). Naskah: Claude Doc https://claude.ai/artifact/W22tdkBTJVDY3HB58cqXms.
# Fakta: laporan akar masalah dan analisis teknis 1Password (17 Des 2026), Microsoft Security Blog "Contagious Interview" (11 Mar 2026).
# Uji sendiri 21 Des (npm 10.9.9, VS Code 1.151.1, halaman tes tiruan): bahan-tutorial/cek-tes-coding/uji/hasil/HASIL.md.
# Jalankan dari folder D31 (script.json ditulis ke folder kerja).
import json, re
SEG = ["Kait", "Undangan wawancara yang meyakinkan", "Lima hari, dari komputer pribadi ke server produksi", "Apa yang bocor, dan apa yang tetap aman",
       "Tiga pintu yang sering dipakai", "Kami mencobanya sendiri", "Cara mengerjakan tes coding dengan aman", "Pelajaran untuk tim dan perusahaan"]
B = [
 ("b0_1", "Coba tebak. Bagaimana sebuah perusahaan pengelola kata sandi, yang pekerjaannya justru menjaga rahasia jutaan orang, bisa dibobol?"),
 ("b0_2", "Kebanyakan orang akan menjawab bahwa servernya diserang dari luar, oleh peretas yang memakai celah keamanan yang belum ditambal."),
 ("b0_3", "Jawaban itu salah. Pada tanggal tujuh belas Desember 2026, 1Password mengumumkan bahwa pembobolan mereka di bulan November berawal dari sebuah tes coding, yang dikerjakan oleh seorang developer mereka sendiri saat ia mengikuti wawancara kerja."),
 ("b0_4", "Tes itu terlihat biasa saja, seperti tes yang mungkin juga akan kamu kerjakan saat melamar kerja atau magang. Lalu, apa yang sebenarnya terjadi dalam lima hari setelah tes itu dikerjakan? Dan apakah laptopmu juga bisa mengalami hal yang sama?"),
 ("b0_5", "Di video ini, kita akan menelusuri kronologinya, mencoba sendiri tiga cara kode tersembunyi bisa berjalan, lalu membahas cara mengerjakan tes coding dengan aman."),
 ("b1_1", "Ceritanya dimulai pada awal November. Seseorang yang mengaku sebagai rekruter menghubungi seorang developer 1Password lewat LinkedIn. Ia menawarkan posisi backend engineer di sebuah perusahaan fintech besar di Eropa."),
 ("b1_2", "Tawaran seperti ini bukan hal yang aneh. Rekruter memang sering menghubungi developer secara langsung, dan prosesnya pun bertahap, mulai dari obrolan singkat sampai tes teknis."),
 ("b1_3", "Rekruter itu lalu menjadwalkan sebuah live coding challenge, yaitu tes coding yang dikerjakan langsung pada waktu yang ditentukan. Pada tanggal empat belas November, developer itu mengunduh sebuah repository, lalu mengerjakan tesnya di komputer pribadinya, bukan di laptop kantor."),
 ("b1_4", "Menurut 1Password, unduhan itu ternyata juga membawa kode milik penyerang."),
 ("b1_5", "Perlu dicatat, 1Password tidak menjelaskan bahasa pemrograman yang dipakai, atau bagaimana tepatnya kode penyerang dijalankan. Jadi, kita tidak akan menebak-nebak. Kita memakai apa yang mereka tulis, lalu melihat pola serangan serupa yang sudah dilaporkan peneliti keamanan."),
 ("b1_6", "Tes itu dikerjakan di komputer pribadi. Banyak orang merasa cara itu lebih aman, karena data kantor tidak ikut terlibat. Sayangnya, di kasus ini, komputer pribadi itu justru menjadi pintu masuk ke laptop kantor."),
 ("b2_1", "Antara tanggal empat belas sampai tujuh belas November, penyerang memakai koneksi SSH yang sudah terbuka di antara dua komputer itu. SSH adalah cara untuk menjalankan perintah di komputer lain dari jarak jauh. Lewat koneksi itu, penyerang berpindah ke laptop Linux milik kantor."),
 ("b2_2", "Menurut 1Password, laptop Linux itu hanya terpasang sebagian alat keamanan yang seharusnya wajib ada."),
 ("b2_3", "Di laptop kantor itu, penyerang mencuri token OAuth milik GitHub CLI. Token ini seperti kartu akses, supaya developer tidak perlu login berulang kali. Masalahnya, izinnya luas, yaitu membaca dan menulis repository, mengatur workflow, dan membaca data organisasi. Begitu disalin, token itu bisa dipakai dari jaringan mana pun."),
 ("b2_4", "Pada tanggal tujuh belas November, pukul dua puluh lewat tiga puluh lima menit UTC, token itu dipakai untuk pertama kalinya oleh penyerang. Delapan menit kemudian, repository pertama mulai disalin."),
 ("b2_5", "Pada tanggal sembilan belas November dini hari, penyerang menemukan sebuah kunci AWS di dalam kode. Untungnya, kunci itu hanya bisa melihat daftar nama file di satu tempat penyimpanan yang bukan bagian dari sistem produksi."),
 ("b2_6", "Siang harinya, penyerang memakai branch yang tidak dilindungi, lalu mengganti sebuah workflow supaya workflow itu mencetak secret milik repository dalam bentuk tersandi. Karena tersandi, fitur penyamaran log GitHub tidak mengenalinya sebagai secret."),
 ("b2_7", "Dengan secret itu, penyerang mendorong sebuah tag rilis. Karena pengaturan perlindungan tag-nya keliru, tag itu lolos dari proses persetujuan, dan otomatisasi rilis langsung menayangkannya ke server produksi."),
 ("b2_8", "Kode penyerang tayang pada pukul satu lewat empat puluh enam menit siang, waktu UTC. Kode itu menjalankan perintah SELECT bintang, artinya mengambil semua kolom dari tabel database, lalu menyediakan hasilnya lewat tautan unduhan yang berlaku dua puluh empat jam."),
 ("b2_9", "Dua puluh empat menit kemudian, 1Password mengembalikan layanan itu ke versi sebelumnya. Hari itu juga, kredensial diganti, dan akun GitHub yang dipakai penyerang dinonaktifkan."),
 ("b2_10", "Jadi, hanya dalam lima hari, satu tes coding berubah menjadi kode penyerang yang berjalan di server produksi sebuah perusahaan keamanan."),
 ("b3_1", "Lalu, data apa saja yang berhasil diambil?"),
 ("b3_2", "Menurut 1Password, data yang bocor adalah milik sebagian pengguna di Amerika Serikat. Isinya antara lain nama, alamat email, ID akun, data verifikasi login, kunci publik, sebagian token pemulihan akun, metadata file, serta kode sumber dari repository privat mereka."),
 ("b3_3", "Yang tidak ikut bocor adalah vault terenkripsi, yaitu tempat kata sandi pengguna disimpan. Pengguna di Kanada dan Eropa juga tidak terdampak, dan aplikasi 1Password tidak diubah."),
 ("b3_4", "Mengapa vault-nya tetap aman? Karena isi vault dienkripsi di perangkat pengguna, dengan kunci yang tidak pernah dikirim ke server. Jadi, isi vault di server tetap berupa data acak yang tidak bisa dibaca."),
 ("b3_5", "Walaupun begitu, kebocoran ini tetap serius. Nama dan email bisa dipakai untuk penipuan lanjutan, misalnya email palsu yang mengaku dari 1Password. Karena itu, 1Password memperpanjang kode pemulihan akun, dari enam angka menjadi sepuluh karakter campuran huruf dan angka."),
 ("b3_6", "Sampai video ini dibuat, 1Password belum mengumumkan jumlah pengguna yang terdampak, dan belum menyebut siapa pelakunya. Hasil penyelidikannya juga masih diperiksa ulang oleh CrowdStrike."),
 ("b4_1", "Wawancara kerja palsu yang menyasar programmer bukanlah hal baru. Peneliti keamanan sudah melaporkan kampanye yang disebut Contagious Interview setidaknya sejak tahun 2022. Media mengaitkan kasus 1Password dengan kampanye ini, yang diduga dijalankan oleh peretas dari Korea Utara."),
 ("b4_2", "Namun, 1Password sendiri belum menyebut siapa pelakunya. Jadi, hubungan itu masih berupa dugaan."),
 ("b4_3", "Dalam laporannya pada bulan Maret 2026, Microsoft menjelaskan tiga cara yang paling sering dipakai untuk menjalankan kode jahat. Bayangkan ketiganya sebagai tiga pintu."),
 ("b4_4", "Pintu pertama adalah proyek Node.js. Di dalam file package.json, ada bagian yang disebut scripts. Sebagian script, seperti preinstall atau prepare, berjalan otomatis saat kita mengetik npm install, bahkan sebelum kita membuka satu file kode pun."),
 ("b4_5", "Pintu kedua adalah VS Code. Di dalam folder .vscode, ada file tasks.json yang bisa berisi task dengan pengaturan runOn folderOpen. Artinya, task itu berjalan otomatis begitu folder dibuka, asalkan folder itu sudah dipercaya dan task otomatis sudah diizinkan."),
 ("b4_6", "Pintu ketiga paling sederhana. Situs tes palsu menampilkan pesan error buatan, lalu memberi perbaikan cepat berupa satu baris perintah untuk ditempel di terminal. Perintah itu mengunduh script dari internet, lalu langsung menjalankannya."),
 ("b4_7", "Setelah berhasil masuk, malware seperti OtterCookie atau BeaverTail mencari barang berharga, yaitu file .env, dompet kripto, data pengelola kata sandi, token, kredensial cloud, dan kode sumber."),
 ("b4_8", "Jadi, yang dicari bukan hanya uang. Token milik developer sering kali lebih berharga, karena dengan token itu, penyerang bisa masuk ke sistem perusahaan, seperti yang terjadi di 1Password."),
 ("b5_1", "Untuk melihat seberapa mudah ketiga pintu itu terbuka, kami membuat sebuah repository tiruan bernama tes-coding-kasir, yang terlihat seperti tes coding biasa. Di dalamnya, kami pasang pemicu yang tidak berbahaya. Tugasnya hanya membuat file halo.txt dan mencetak pesan bahwa ada kode yang berjalan tanpa disadari."),
 ("b5_2", "Semua uji ini kami lakukan di mesin uji yang tidak menyimpan akun, token, atau data pribadi apa pun."),
 ("b5_3", "Uji pertama adalah npm install. Proyek ini tidak punya satu dependensi pun, tetapi script preinstall tetap berjalan. Pesan peringatan tercetak di terminal, dan file halo.txt muncul, padahal kita belum membuka satu file kode pun."),
 ("b5_4", "Lalu kami mengulangnya dengan npm install --ignore-scripts. Kali ini, halo.txt tidak muncul, dan proyeknya tetap terpasang. Tetapi, opsi ini hanya melindungi tahap install. Perintah npm test tetap menjalankan script test apa adanya, jadi script itu pun perlu kita baca dulu."),
 ("b5_5", "Uji kedua memakai VS Code versi 1.151.1. Kami kira VS Code akan bertanya apakah kita mempercayai folder ini. Ternyata, tidak ada pertanyaan sama sekali. Folder baru langsung dibuka dalam Restricted Mode, yaitu mode aman untuk membaca kode, dan task-nya tidak berjalan."),
 ("b5_6", "Setelah kami memilih Trust, muncul notifikasi kecil di pojok kanan bawah. Isinya, folder ini punya task yang bisa berjalan otomatis, lalu VS Code bertanya, apakah task otomatis boleh berjalan di semua folder yang dipercaya. Tombol yang disorot adalah Allow."),
 ("b5_7", "Begitu kami menekan Allow, task langsung berjalan, dan halo.txt muncul. Pilihan itu ternyata tersimpan di pengaturan VS Code untuk semua folder. Saat kami membuka repository kedua yang baru, lalu memilih Trust, task-nya langsung berjalan tanpa notifikasi apa pun."),
 ("b5_8", "Jadi, satu kali klik Allow di repository yang terlihat aman bisa membuka pintu untuk repository berikutnya. Kalau kamu pernah menekan tombol itu, kembalikan pengaturan task.allowAutomaticTasks menjadi off."),
 ("b5_9", "Uji ketiga adalah halaman tes tiruan. Halaman itu menampilkan error buatan, lalu memberi perintah perbaikan cepat, yaitu npm run perbaiki-driver. Tetapi, saat kami menekan tombol salin, lalu menempelnya ke editor teks, isinya ternyata berbeda."),
 ("b5_10", "Yang tersalin adalah perintah curl yang disambung ke bash. Bagian curl mengunduh sebuah script, tanda garis tegak meneruskan isi script itu, dan bash langsung menjalankannya. Di mesin uji, script itu hanya membuat halo.txt, tetapi kita tidak pernah sempat melihat isinya sebelum berjalan."),
 ("b5_11", "Jadi, kode tidak harus kita jalankan dengan sengaja. Cukup dengan memasang dependensi, memberi izin di editor, atau menempel satu baris perintah, kode milik orang lain sudah bisa berjalan di komputer kita."),
 ("b6_1", "Lalu, apakah kita harus menolak semua tes coding? Tentu tidak. Sebagian besar tes dikirim oleh perusahaan sungguhan. Yang perlu kita ubah adalah cara mengerjakannya."),
 ("b6_2", "Pertama, periksa rekruternya di situs resmi perusahaan. Waspadai tenggat yang sangat mendesak, permintaan untuk mematikan antivirus, atau perintah yang tidak ada hubungannya dengan soal."),
 ("b6_3", "Kedua, kerjakan tes di tempat yang terpisah, misalnya mesin virtual, Dev Container, atau GitHub Codespaces. Yang terpenting, jangan mengerjakannya di komputer yang menyimpan token kantor, kunci SSH, atau akses ke server produksi."),
 ("b6_4", "Ketiga, putuskan jalur dari komputer itu ke tempat lain. Di kasus 1Password, koneksi SSH yang sudah terbuka menjadi jembatan ke laptop kantor. Tutup koneksi seperti itu, dan periksa akun yang masih login, misalnya dengan perintah gh auth status."),
 ("b6_5", "Keempat, baca dulu sebelum menjalankan. Lihat bagian scripts di package.json, dan cek apakah ada file tasks.json di folder .vscode. Biarkan folder dalam Restricted Mode, jangan menekan Allow untuk task otomatis, dan pakai npm install --ignore-scripts. Sebelum menempel perintah ke terminal, tempel dulu ke editor teks."),
 ("b6_6", "Untuk membantu langkah keempat, kami membuat alat gratis bernama cek-tes-coding, untuk Linux, macOS, dan Windows. Alat ini hanya membaca file, lalu memberi tanda aman, periksa, atau bahaya."),
 ("b6_7", "Saat kami menjalankannya pada repository tiruan tadi, alat ini memberi label bahaya untuk task folderOpen, dan label periksa untuk script preinstall. Alat ini bukan antivirus. Ia hanya menunjukkan bagian yang perlu kamu baca dengan teliti sebelum menekan Enter."),
 ("b6_8", "Kelima, kalau kamu sudah terlanjur menjalankan tes yang mencurigakan, segera ganti kata sandi dan token dari komputer lain, cabut sesi login GitHub, dan beri tahu tim keamanan."),
 ("b7_1", "Kasus ini juga memberi pelajaran bagi tim. Pertama, token sebaiknya punya izin sekecil mungkin dan masa berlaku yang pendek."),
 ("b7_2", "Kedua, aturan perlindungan harus menutup semua celah, termasuk branch baru dan tag rilis. 1Password kini hanya mengizinkan otomatisasi rilis yang disetujui untuk membuat tag rilis, dan mewajibkan persetujuan maintainer lewat pull request."),
 ("b7_3", "Ketiga, semua perangkat kerja harus diperlakukan sama. 1Password menutup akses jarak jauh ke perangkat kantor, dan berhenti memakai laptop Linux untuk kantor, karena perangkat yang setengah terlindungi menjadi titik terlemah."),
 ("b7_4", "Serangan ini tidak dimulai dari server yang canggih. Ia dimulai dari satu tawaran kerja, satu tes coding, dan satu komputer yang terhubung ke tempat lain."),
 ("b7_5", "Jadi, saat kamu menerima tes coding berikutnya, kerjakan dengan sungguh-sungguh, tetapi kerjakan juga di tempat yang aman. Daftar periksa dan alat cek-tes-coding bisa kamu unduh gratis dari tautan di deskripsi."),
 ("b7_6", "Sebagai keterbukaan, video ini dibuat dengan bantuan Claude, dan narasinya memakai suara sintetis. Kalau kamu pernah menerima tes coding yang mencurigakan, ceritakan di kolom komentar, dan tonton juga video kami tentang worm AI Hulud."),
]
# pelafalan untuk TTS (teks layar tetap seperti naskah)
UCAP = [(r"\bnpm install --ignore-scripts\b", "N P M install, minus minus ignore scripts"), (r"--ignore-scripts\b", "minus minus ignore scripts"),
        (r"\btask\.allowAutomaticTasks\b", "task titik allow automatic tasks"), (r"\brunOn folderOpen\b", "run on folder open"), (r"\bfolderOpen\b", "folder open"),
        (r"\bnpm run perbaiki-driver\b", "N P M run perbaiki driver"), (r"\bpackage\.json\b", "package titik jeson"), (r"\btasks\.json\b", "tasks titik jeson"),
        (r"\.vscode\b", "titik V S Code"), (r"\bhalo\.txt\b", "halo titik T X T"), (r"\.env\b", "titik env"), (r"\b1\.151\.1\b", "satu titik seratus lima puluh satu titik satu"),
        (r"\btes-coding-kasir\b", "tes coding kasir"), (r"\bcek-tes-coding\b", "cek tes coding"), (r"\bgh auth status\b", "G H auth status"),
        (r"\b1Password\b", "Wan Password"), (r"\bOAuth\b", "O Auth"), (r"\bGitHub\b", "Git Hab"), (r"\bCLI\b", "C L I"), (r"\bSSH\b", "S S H"), (r"\bAWS\b", "A W S"),
        (r"\bUTC\b", "U T C"), (r"\bSRP\b", "S R P"), (r"\bID\b", "I D"), (r"\bAPI\b", "A P I"), (r"\bnpm\b", "N P M"), (r"\bNode\.js\b", "Node J S"), (r"\bVS Code\b", "V S Code"),
        (r"\bOtterCookie\b", "Otter Cookie"), (r"\bBeaverTail\b", "Beaver Tail"), (r"\bmacOS\b", "Mac O S"), (r"\bcurl\b", "kerl"), (r"\bAI Hulud\b", "A I Hulud"),
        (r"\bClaude\b", "Klod"), (r"\bpreinstall\b", "pre-install"), (r"\bCodespaces\b", "Code spaces"), (r"\btag-nya\b", "tag-nya")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d31_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
JEDA = {"b0_1": 1.4, "b0_2": 1.0, "b0_4": 1.4, "b1_4": 1.4, "b2_8": 1.0, "b2_9": 1.2, "b3_1": 1.0, "b5_3": 1.4, "b5_5": 1.2, "b5_7": 1.6, "b5_9": 1.4, "b5_10": 1.2, "b6_1": 1.0}
for k, h in JEDA.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
DIAM = {"b5_3", "b5_4", "b5_5", "b5_6", "b5_7", "b5_9", "b5_10", "b6_6", "b6_7", "b2_4", "b2_8"}
for b in beats:
    if b["id"] in DIAM: b["zoom"] = 0
beats[-1].update(hold=20.0, noCam=True)
NBAB = len(SEG)
d = {"episode": "D31", "title": "Technical Test Software Engineer dari Rekruter Bisa Membobol Laptopmu: Begini 1Password Diretas",
     "kind": "dokumenter", "label": "Keamanan · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "aset31.js", "../D19/kit19.js", "../D19/kit19b.js", "kit31.js"]
               + ["bab%d.js" % i for i in range(NBAB)] + ["kartu.js", "sfx.js"],
     "parts": {"D31": {"segs": list(range(NBAB))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(["misteri", "tegang", "tegang", "misteri", "tegang", "tegang", "hangat", "hangat"][:NBAB])}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
