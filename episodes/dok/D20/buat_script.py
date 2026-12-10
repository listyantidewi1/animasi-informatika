# Menyusun script.json D20 "tiga model frontier, modal sama 3 USD, animasi robot 3D" (lanjutan D19). Arahan Bu Dewi 10 Des 2026 20.40 WIB:
# buat sampai jadi video untuk YouTube, naskah meniru gaya suntingan Bu Dewi, tanpa menunggu persetujuan naskah.
# Angka hasil uji dari laptop dewi-asus-tuf (log run per model). Harga per 1 juta token dari halaman harga resmi (10 Des 2026).
# Jalankan dari folder D20 (script.json ditulis ke folder kerja).
import json, re
SEG = ["Kait", "Peserta dan aturan modal", "Animasi 3D yang ditulis dengan kode", "Giliran pertama: Gemini 4 Carbon",
       "Giliran kedua: GPT-6.2 Astra", "Giliran ketiga: Fable 5.2", "Hasil akhir dan biaya sebenarnya", "Pelajaran memakai agen AI dengan modal terbatas"]
B = [
 ("b0_1", "Kalau tiga model AI paling canggih saat ini diberi modal yang sama, yaitu tiga dolar, atau lebih dari lima puluh ribu rupiah, model mana yang bisa menghasilkan karya paling bagus?"),
 ("b0_2", "Tugasnya terdengar sederhana, yaitu membuat animasi tiga dimensi yang lucu, berdurasi delapan detik, dan seluruhnya ditulis dengan kode program."),
 ("b0_3", "Aturannya hanya satu. Begitu modalnya habis, agen langsung dihentikan, tidak peduli apakah animasinya sudah jadi atau belum."),
 ("b0_4", "Hasilnya mengejutkan. Ada peserta yang diam selama delapan menit tanpa menulis satu berkas pun. Ada yang sudah merender video pertamanya hanya tiga menit setelah mulai. Lalu, ada juga peserta yang kehabisan modal tepat sebelum sempat melihat hasil karyanya sendiri."),
 ("b0_5", "Setelah menonton, kamu akan tahu cara membatasi biaya agen AI, mengapa harga per token bisa menipu, dan bagaimana menulis prompt supaya agen tidak kehabisan modal sebelum ada hasilnya."),
 ("b1_1", "Video ini adalah lanjutan dari uji kami sebelumnya. Di video itu, kami menguji tujuh model AI, mulai dari model lokal di laptop sampai Claude Opus. Kali ini, kami hanya mengundang model kelas atas, yang biasa disebut sebagai frontier model."),
 ("b1_2", "Peserta pertama adalah Gemini empat Carbon buatan Google. Peserta kedua adalah GPT enam koma dua Astra buatan OpenAI. Peserta ketiga adalah Fable lima koma dua buatan Anthropic."),
 ("b1_3", "Harga ketiganya tidak sama. Astra dan Fable sama-sama dihargai delapan dolar untuk setiap satu juta token yang dibaca, dan empat puluh dolar untuk setiap satu juta token yang ditulis. Carbon hanya separuhnya, yaitu empat dolar dan dua puluh dolar."),
 ("b1_4", "Token adalah potongan kecil teks yang dibaca dan ditulis oleh model. Semua yang dibaca oleh agen, termasuk isi berkas dan hasil perintah, dihitung sebagai token, dan itulah yang kita bayar."),
 ("b1_5", "Artinya, dengan modal tiga dolar yang sama, Carbon bisa membaca dan menulis kira-kira dua kali lebih banyak dibanding Astra dan Fable. Apakah lebih banyak token berarti hasil yang lebih bagus? Itulah yang akan kita lihat."),
 ("b1_6", "Mengapa kami memakai modal yang sama, bukan waktu yang sama? Karena di dunia nyata, kamu membayar agen AI berdasarkan token yang dipakainya. Jadi, pertanyaan yang paling penting bukan model mana yang paling pintar, tetapi model mana yang memberi hasil terbaik untuk uang yang sama."),
 ("b1_7", "Ketiganya bekerja di dalam Claude Code dengan prompt yang sama, salinan proyek awal yang sama, dan batas waktu enam puluh menit. Fable memakai API key dari Anthropic, sedangkan Carbon dan Astra disambungkan lewat OpenRouter, dengan cara yang sama seperti di video sebelumnya."),
 ("b1_8", "Ada satu catatan tentang keadilan. Claude Code dirancang untuk model Claude, sehingga Fable bermain di kandangnya sendiri. Namun, prompt sistem Claude Code yang panjang juga ikut dihitung sebagai token di setiap langkah, sehingga sebagian modal sudah terpakai bahkan sebelum agen mulai bekerja."),
 ("b1_9", "Untuk menghentikan agen tepat waktu, Fable kami batasi dengan opsi max budget USD yang sudah ada di Claude Code. Untuk Carbon dan Astra, sebuah skrip memeriksa tagihan OpenRouter setiap lima belas detik, lalu menghentikan agen begitu tagihannya mencapai tiga dolar."),
 ("b2_1", "Sekarang, mari kita lihat tugasnya. Animasi ini dibuat dengan Remotion, yaitu library untuk membuat video dengan React. Di video sebelumnya, para peserta membuat kartun dua dimensi. Kali ini, mereka harus membuatnya dalam tiga dimensi."),
 ("b2_2", "Untuk itu, ada paket resmi bernama remotion three. Paket ini menyambungkan Remotion dengan three.js, yaitu library grafis tiga dimensi di browser, melalui React Three Fiber. Dengan paket ini, setiap objek tiga dimensi bisa digerakkan berdasarkan nomor frame video."),
 ("b2_3", "Ceritanya kami beri judul Robot Kecil dan Titik Koma yang Hilang. Di adegan pertama, sebuah robot mengetik dengan gembira. Di adegan kedua, muncul tulisan Error berwarna merah, laptopnya berasap, dan robot itu melompat kaget sampai kepalanya berputar. Di adegan ketiga, robot menempelkan titik koma raksasa ke layar, layarnya berubah hijau, lalu robot itu berjoget."),
 ("b2_4", "Tidak ada model tiga dimensi yang diunduh, tidak ada tekstur, dan tidak ada gambar. Robot dan latarnya harus dibangun dari bentuk dasar, seperti kotak, bola, kapsul, dan tabung. Selain itu, harus ada gerakan kamera dan pencahayaan yang membuat objeknya tampak tiga dimensi."),
 ("b2_5", "Prompt-nya juga memuat satu kalimat yang sama untuk semua peserta, yaitu bahwa waktu dan biaya kerjanya terbatas, sehingga render pertama harus berhasil sedini mungkin. Dengan begitu, setiap peserta tahu bahwa modalnya bisa habis kapan saja."),
 ("b2_6", "Perintah render-nya juga kami tuliskan di prompt, termasuk opsi gl sama dengan angle. Opsi ini penting, karena three.js tidak bisa berjalan dengan renderer OpenGL bawaan Chromium yang dipakai Remotion. Jadi, kalau kamu mencobanya sendiri, jangan lupa menambahkan opsi ini."),
 ("b2_7", "Kami menilai hasilnya dengan lima poin, yaitu robot yang lucu dan ekspresif, adegan pertama, adegan kedua, adegan ketiga, dan kesan tiga dimensi dari cahaya, bayangan, dan gerak kamera. Penilaiannya memakai enam frame yang diambil di detik yang sama untuk setiap peserta."),
 ("b3_1", "Peserta pertama adalah Gemini empat Carbon. Carbon tidak langsung menulis kode. Selama tujuh menit pertama, ia membaca berkas proyek, lalu membuka definisi tipe dari library remotion three dan React Three Fiber di dalam folder node_modules, seperti programmer yang membaca dokumentasi dulu sebelum mulai bekerja."),
 ("b3_2", "Setelah itu, Carbon menulis tujuh berkas terpisah, yaitu meja belajar, laptop beserta asapnya, titik koma raksasa, robot, teks di layar, tata letak adegan, dan satu berkas utama yang menyatukan semuanya. Totalnya lebih dari seribu delapan ratus baris kode."),
 ("b3_3", "Render pertamanya baru berjalan di menit kelima belas. Setelah render itu berhasil, Carbon tidak langsung melapor selesai. Ia mengambil empat gambar diam dari videonya dengan perintah remotion still, lalu memeriksanya sendiri."),
 ("b3_4", "Dari pemeriksaan itu, Carbon menulis ulang titik koma raksasanya, lalu merapikan asap, robot, dan teksnya. Ia memeriksa empat gambar lagi, merender ulang videonya, lalu berhenti sendiri setelah dua puluh lima setengah menit."),
 ("b3_5", "Ini hasil akhir Carbon. Perhatikan robot birunya, meja belajarnya, dan apa yang terjadi saat error muncul."),
 ("b3_6", "Robotnya berkepala kotak dengan wajah berupa layar, lengkap dengan pipi merah muda saat ia senang. Saat error muncul, matanya melotot, kepalanya berputar, dan laptopnya mengepulkan asap. Di akhir, titik koma kuning menempel di layar yang berubah hijau, diiringi hujan konfeti."),
 ("b3_7", "Carbon mendapat nilai lima dari lima. Biaya nyatanya dua koma enam sembilan dolar, sehingga masih tersisa tiga puluh satu sen dari modalnya. Dengan empat puluh sembilan pemanggilan tool, Carbon adalah peserta yang paling lama bekerja, tetapi juga yang paling teliti."),
 ("b4_1", "Peserta kedua adalah GPT enam koma dua Astra. Percobaan pertamanya justru gagal dalam satu setengah menit, bukan karena Astra melakukan kesalahan, tetapi karena saldo OpenRouter kami."),
 ("b4_2", "Saat itu, saldo kami masih tersisa sekitar tiga koma sembilan dolar, lebih besar dari modal tiga dolar. Namun, sebelum menjawab setiap permintaan, OpenRouter lebih dulu memesan biaya untuk jawaban terpanjang yang mungkin ditulis oleh model. Untuk model semahal Astra, pesanan itu lebih besar daripada sisa saldo kami, sehingga permintaannya ditolak dengan error empat nol dua."),
 ("b4_3", "Pelajarannya, model yang mahal membutuhkan saldo cadangan yang lebih besar daripada biaya yang benar-benar terpakai. Setelah saldonya kami tambah, Astra kami jalankan ulang dari awal, dengan proyek yang bersih dan modal yang penuh."),
 ("b4_4", "Gaya kerja Astra sangat berbeda dari Carbon. Di awal, ia langsung menuliskan rencananya, yaitu membuat komposisi, merender, lalu memeriksa beberapa frame. Hanya tiga menit setelah mulai, render pertamanya sudah berhasil."),
 ("b4_5", "Saat memeriksa hasilnya, Astra sempat terjebak di perintah ffmpeg yang tanda kutipnya salah di Windows. Karena modalnya masih cukup, ia mencoba cara lain, yaitu mengambil frame satu per satu, lalu memeriksanya. Ingat error ini, karena peserta ketiga akan mengalaminya juga."),
 ("b4_6", "Dari frame itu, Astra merapikan posisi tangan robotnya, lalu menulis kode maju di layar laptop, supaya penonton bisa melihat bagian mana yang kurang titik koma. Setelah itu, ia merender ulang dan memeriksa hasil akhirnya sekali lagi."),
 ("b4_7", "Ini hasil akhir Astra. Perhatikan tata letaknya, yang sangat berbeda dari Carbon."),
 ("b4_8", "Robotnya bernama Piko, bergaya mainan vinil berwarna krem dan toska. Tata letaknya seperti sampul majalah, lengkap dengan judul besar dan bilah alur yang terisi sesuai adegan. Ada juga kalimat jenaka, seperti Lho, kok laptopnya berasap?"),
 ("b4_9", "Kekurangannya, hasil Astra terasa lebih elegan daripada lucu. Putaran kepala Piko hanya terlihat sekilas, dan gerakan kameranya hampir tidak terasa. Astra mendapat nilai empat koma lima dari lima, dengan waktu sembilan koma delapan menit, tujuh puluh dua pemanggilan tool, dan biaya nyata dua koma dua satu dolar. Ia berhenti sendiri dengan sisa modal tujuh puluh sembilan sen."),
 ("b5_1", "Peserta ketiga adalah Fable lima koma dua. Fable hanya membaca isi proyek dengan dua perintah. Setelah itu, terminalnya diam selama sekitar delapan menit, tanpa satu pun berkas yang ditulis."),
 ("b5_2", "Ternyata, selama itu Fable sedang berpikir, lalu menulis seluruh animasinya sekaligus dalam satu berkas, yaitu sembilan ratus lima puluh delapan baris kode. Kurang dari satu menit kemudian, render pertamanya langsung berhasil tanpa error."),
 ("b5_3", "Lalu, Fable mencoba memeriksa hasilnya dengan ffmpeg, dan ia terjebak di error tanda kutip yang sama dengan Astra. Bedanya, modal Fable sudah hampir habis, sehingga ia tidak bisa mencoba lagi."),
 ("b5_4", "Yang menarik adalah pesan terakhirnya. Fable menulis bahwa videonya sudah jadi, tetapi belum ia periksa secara visual. Ia lalu menyebutkan tiga bagian yang paling mungkin bermasalah, termasuk titik koma raksasanya."),
 ("b5_5", "Bandingkan dengan Nemotron gratis di video sebelumnya, yang melaporkan bahwa videonya berhasil dirender, padahal hasilnya hitam dari awal sampai akhir. Agen yang jujur tentang apa yang belum ia periksa jauh lebih berguna daripada agen yang selalu mengaku berhasil."),
 ("b5_6", "Ini hasil akhir Fable. Perhatikan wajah robotnya, dan perhatikan juga titik koma raksasanya."),
 ("b5_7", "Robotnya bernama Bito, dengan badan toska dan kepala putih. Ekspresinya paling hidup, mulai dari senyum saat mengetik, alis marah saat error, sampai tertawa lebar saat berjoget. Warna latarnya juga ikut berubah di setiap adegan, yaitu ungu, merah, lalu hijau."),
 ("b5_8", "Namun, tebakan Fable sendiri ternyata tepat. Titik koma raksasanya lebih mirip dua balon kuning daripada tanda titik koma, dan beberapa bentuk yang melayang menimpa judulnya. Fable mendapat nilai empat koma lima dari lima, dengan waktu sembilan setengah menit, hanya tujuh pemanggilan tool, dan biaya dua koma sembilan sembilan dolar."),
 ("b6_1", "Sekarang, mari kita lihat ketiganya berdampingan. Menurutmu, mana yang paling lucu?"),
 ("b6_2", "Dari daftar penilaian kami, Carbon unggul dengan nilai lima, sedangkan Astra dan Fable sama-sama mendapat empat koma lima. Namun, lucu atau tidaknya tetap soal selera. Tulis pilihanmu di kolom komentar."),
 ("b6_3", "Yang lebih menarik adalah ke mana modal mereka pergi. Fable menulis sekitar lima puluh dua ribu token output, dan hampir tiga puluh tiga ribu di antaranya adalah token berpikir. Dengan harga empat puluh dolar per satu juta token, berpikir saja sudah menghabiskan sekitar satu koma tiga dolar, atau hampir separuh modalnya."),
 ("b6_4", "Carbon membaca jauh lebih banyak, yaitu sekitar satu koma tujuh juta token, karena ia membaca dokumentasi dan memeriksa hasilnya berkali-kali. Harga per token yang lebih murah membuat Carbon bisa bekerja jauh lebih lama dengan modal yang sama."),
 ("b6_5", "Astra membaca paling banyak, yaitu sekitar dua koma tiga juta token. Namun, hampir semuanya diambil dari cache, yaitu bagian prompt yang sudah pernah dikirim sehingga dihitung jauh lebih murah. Astra hanya menulis sekitar dua puluh ribu token, sehingga modalnya masih tersisa."),
 ("b6_6", "Ada satu jebakan lagi. Di akhir sesi, Claude Code menampilkan perkiraan biaya. Untuk Astra, angkanya satu koma satu empat dolar, padahal tagihan OpenRouter yang sebenarnya dua koma dua satu dolar, hampir dua kali lipat. Seperti di video sebelumnya, angka di Claude Code dihitung dengan harga model Claude, jadi selalu periksa tagihan aslinya."),
 ("b6_7", "Total biaya uji ini adalah lima koma empat tiga dolar di OpenRouter, termasuk percobaan Astra yang gagal, ditambah dua koma sembilan sembilan dolar kredit API untuk Fable. Jumlahnya sekitar delapan koma empat dolar, atau sekitar seratus lima puluh ribu rupiah."),
 ("b7_1", "Lalu, apa yang bisa kita pelajari? Pertama, selalu pasang batas biaya. Di Claude Code, ada opsi max budget USD. Di OpenRouter, kamu bisa memasang batas pemakaian untuk setiap API key."),
 ("b7_2", "Kedua, minta agen merender hasil pertamanya sedini mungkin. Astra merender dalam tiga menit, sehingga ia punya banyak waktu dan modal untuk memperbaiki. Fable baru merender di menit kesembilan, dan setelah itu modalnya hampir habis."),
 ("b7_3", "Ketiga, sisakan modal untuk memeriksa hasil. Carbon dan Astra melihat frame hasilnya sendiri, lalu memperbaikinya. Fable tidak sempat melakukannya, sehingga kekurangan yang sudah ia tebak tetap ada di video akhirnya."),
 ("b7_4", "Keempat, jangan memilih model hanya dari harga per token. Model yang lebih murah per token bisa saja memakai lebih banyak token, dan model yang mahal bisa saja menghabiskan modalnya untuk berpikir. Yang penting adalah hasil yang kamu dapat untuk uang yang sama."),
 ("b7_5", "Kelima, untuk model yang mahal, siapkan saldo cadangan yang lebih besar dari modalnya, karena penyedia layanan bisa memesan biaya lebih dulu sebelum menjawab."),
 ("b7_6", "Sebagai keterbukaan, video ini dibuat dengan bantuan Claude, mulai dari menjalankan uji, menulis naskah, sampai menyusun animasinya. Fable, salah satu peserta, adalah model buatan Anthropic, perusahaan yang juga membuat Claude. Karena itu, semua log mentah, prompt, kode, dan video hasil peserta kami simpan di GitHub, supaya kamu bisa memeriksanya sendiri."),
 ("b7_7", "Kalau kamu punya modal tiga dolar, model mana yang akan kamu pilih, dan animasi apa yang ingin kamu buat? Tulis di kolom komentar, dan tonton juga uji kami sebelumnya tentang Claude Code gratis dengan model lokal di laptop."),
]
# pelafalan untuk TTS (teks layar tetap seperti naskah)
UCAP = [(r"\bClaude\b", "Klod"), (r"\bOpenRouter\b", "Open Router"), (r"\bRemotion\b", "Rimoshen"), (r"\bAPI key\b", "A P I key"), (r"\bAPI\b", "A P I"),
        (r"\bAI\b", "A I"), (r"\bGPT\b", "G P T"), (r"\bUSD\b", "U S D"), (r"\bthree\.js\b|\bThree\.js\b", "three jes"), (r"\bOpenGL\b", "Open G L"),
        (r"\bChromium\b", "Kromium"), (r"\bangle\b", "angel"), (r"\bMP4\b", "M P empat"), (r"\bReact Three Fiber\b", "React Three Faiber"),
        (r"\bGemini\b", "Jemini"), (r"\bCarbon\b", "Karbon"), (r"\bAstra\b", "Astra"), (r"\bFable\b", "Feibel"), (r"\bAnthropic\b", "Anthropik"),
        (r"\bTypeScript\b", "Type Script"), (r"\bnpm\b", "N P M"), (r"\bremotion\b", "rimoshen"), (r"\bnode_modules\b", "node modules"), (r"\bffmpeg\b", "F F mpeg"), (r"\bOpenAI\b", "Open A I"), (r"\bcache\b", "kesh"), (r"\bgl\b", "G L"), (r"\bWindows\b", "Windows")]
beats = []
for bid, text in B:
    assert not text.startswith("TODO"), bid
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d20_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
JEDA = {"b0_4": 1.2, "b1_6": 1.0, "b2_6": 1.5, "b3_5": 4.8, "b4_7": 4.8, "b5_6": 4.8, "b6_1": 5.0, "b4_2": 1.2, "b5_4": 1.2, "b6_6": 1.2}
for k, h in JEDA.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
DIAM = {"b2_5", "b2_6", "b3_5", "b4_7", "b5_6", "b6_1", "b6_2", "b3_6", "b4_8", "b5_7", "b4_5", "b5_3", "b1_9"}
for b in beats:
    if b["id"] in DIAM: b["zoom"] = 0
beats[-1].update(hold=20.0, noCam=True)
NBAB = len(SEG)
d = {"episode": "D20", "title": "Tiga Model AI Kelas Atas Diberi Modal Tiga Dolar. Siapa yang Bisa Membuat Animasi 3D Lucu?",
     "kind": "dokumenter", "label": "Uji Coba · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "rekam.js", "aset.js", "../D19/kit19.js", "../D19/kit19b.js", "../D19/tokoh19.js", "../D19/lucu19.js", "kit20.js"]
               + ["bab%d.js" % i for i in range(NBAB)] + ["kartu.js", "sfx.js"],
     "parts": {"D20": {"segs": list(range(NBAB))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(["misteri", "hangat", "hangat", "tegang", "tegang", "tegang", "hangat", "hangat"][:NBAB])}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
