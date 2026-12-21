# Menyusun script.json D30 "Benarkah Claude Diam-Diam Dibuat Lebih Bodoh?" (cek fakta cuitan viral tentang aturan riset AI Anthropic).
# Topik dikirim Bu Dewi 19 Des 2026 22.27 WIB (cuitan X), durasi "kurang dari 10 menit, boleh 9" (22.31 WIB), sudut pandang lain
# ditambahkan (22.33 WIB: cuitan pendukung + cuitan McCandlish), judul A dipilih 22.34 WIB. Naskah otomatis mengikuti gaya suntingan
# Bu Dewi (feedback-naskah-otomatis), tanpa Catatan Bu Dewi. Akun pribadi di X tidak disebut namanya (hanya tokoh publik).
# Sumber: anthropic.com/news/expanding-safeguards-ai-research (18 Des 2026), cuitan Sam McCandlish 18 Des (4,07 jt tayangan),
# Fortune 10 Jun 2026 (pengaman Fable 5, ±0,03% lalu lintas), Clash Report & QUE.com 19 Des (Musk "blast radius", r/LocalLLaMA).
# Jalankan dari folder D30 (script.json ditulis ke folder kerja).
import json, re
SEG = ["Kait", "Apa yang sebenarnya diumumkan", "Resep rahasia bernama compute multiplier", "Cek fakta empat klaim paling heboh",
       "Pihak yang mendukung, dan kritik yang tetap sah", "Siapa yang sebenarnya terkena"]
B = [
 ("b0_1", "Benarkah Claude, AI yang dipakai jutaan orang untuk belajar dan bekerja, sekarang diam-diam dibuat lebih bodoh?"),
 ("b0_2", "Pertanyaan ini ramai karena dua cuitan yang saling bertentangan. Cuitan pertama, yang sudah dilihat lebih dari seratus enam puluh ribu kali, menuduh Anthropic diam-diam melemahkan Claude, menyimpan model terbaik untuk dirinya sendiri, dan bertingkah seperti kartel."),
 ("b0_3", "Cuitan kedua ditulis oleh seorang peneliti independen. Ia justru yakin bahwa orang yang hari ini marah, kelak akan berterima kasih kepada Anthropic."),
 ("b0_4", "Keduanya membicarakan pengumuman yang sama. Jadi, siapa yang benar? Kita periksa satu per satu, langsung dari sumber aslinya."),
 ("b0_5", "Setelah menonton, kamu bisa membaca kabar heboh tentang AI dengan lebih tenang, dan kamu akan tahu apakah aturan baru ini berpengaruh pada caramu memakai Claude."),
 ("b1_1", "Pada tanggal delapan belas Desember 2026, Sam McCandlish, salah satu pendiri Anthropic yang mengurus kebijakan keamanan, menerbitkan tulisan berjudul Expanding our safeguards on AI research."),
 ("b1_2", "Isinya terdiri dari dua langkah. Langkah pertama berupa blokir. Mulai model Opus berikutnya, Claude akan menolak membantu riset pretraining, yaitu tahap pertama dalam membangun model bahasa besar atau LLM."),
 ("b1_3", "Yang diblokir mencakup data pretraining, tokenizer, arsitektur model, optimizer, dan scaling. Blokir ini akan terlihat oleh pengguna, dan pekerjaannya otomatis dilanjutkan oleh model Claude yang lebih lama."),
 ("b1_4", "Langkah kedua berupa perubahan cara melatih model. Sejak Claude Fable 5.2, model untuk publik sengaja dilatih supaya kemampuannya dalam riset LLM tidak jauh melampaui Claude Opus 5.5."),
 ("b1_5", "Coding sehari-hari tidak disasar, begitu juga machine learning di luar LLM, misalnya sistem rekomendasi dan deteksi penipuan. McCandlish juga mengakui bahwa langkah ini tidak akan populer, dan sebagian riset yang sah kemungkinan ikut terblokir."),
 ("b2_1", "Lalu, mengapa justru riset LLM yang dibatasi? Jawabannya ada pada satu istilah, yaitu compute multiplier."),
 ("b2_2", "Bayangkan dua warung bakso. Warung pertama membeli lebih banyak kompor supaya bisa memasak lebih banyak. Warung kedua menemukan resep baru, sehingga dengan kompor yang sama, mereka bisa menghasilkan bakso dua kali lebih banyak."),
 ("b2_3", "Di dunia AI, kompor itu adalah chip komputer, dan resep baru itulah yang disebut compute multiplier, yaitu algoritma yang membuat model yang sama pintarnya bisa dilatih dengan chip yang lebih sedikit."),
 ("b2_4", "Satu resep berukuran sedang bisa memangkas kebutuhan chip menjadi separuh. Kalau tiga resep seperti itu digabung, kebutuhan chip menjadi seperdelapan."),
 ("b2_5", "Masalahnya, chip bisa diawasi karena hanya dibuat di sedikit pabrik, sedangkan resep hanyalah ide. Sekali tersebar lewat makalah, kode, atau orang yang pindah kerja, resep itu tidak bisa ditarik kembali."),
 ("b2_6", "Anthropic mengklaim bahwa resep yang dulu ditemukan manusia dalam lebih dari setahun, kini mungkin bisa ditemukan AI dalam beberapa jam. Mereka khawatir model berbahaya akan menyebar, kemajuan AI lepas kendali, dan Tiongkok cepat mengejar. Klaim ini berasal dari Anthropic sendiri, dan belum diperiksa oleh pihak luar."),
 ("b3_1", "Sekarang, kita kembali ke cuitan pertama. Kita periksa empat klaimnya dengan empat stempel, yaitu benar, sebagian benar, dilebih-lebihkan, dan dipelintir."),
 ("b3_2", "Klaim pertama menyebut bahwa Anthropic diam-diam melemahkan Claude pada bulan Juni. Bagian ini ada dasarnya. Tulisan resmi itu mengakui bahwa pengaman bulan Juni melemahkan jawaban Claude tanpa memberi tahu pengguna, dan menyebutnya sebagai pilihan yang salah."),
 ("b3_3", "Tetapi, menurut laporan Fortune, pengaman itu tertulis di dokumen keamanan Claude Fable 5, hanya menyasar permintaan pengembangan AI tingkat lanjut, dan diperkirakan menyentuh sekitar nol koma nol tiga persen lalu lintas. Setelah diprotes, pengaman itu diubah supaya terlihat. Stempelnya adalah sebagian benar."),
 ("b3_4", "Klaim kedua menyebut bahwa semua orang yang merasa Claude makin bodoh ternyata benar. Ini melompat terlalu jauh, karena pengaman tadi hanya menyentuh sebagian sangat kecil permintaan, sedangkan Claude yang terasa terlalu hati-hati bisa punya banyak penyebab lain. Stempelnya adalah dilebih-lebihkan."),
 ("b3_5", "Klaim ketiga menyebut bahwa mulai Opus berikutnya, pertanyaan tentang pretraining, tokenizer, atau arsitektur akan dialihkan ke model lama. Klaim ini sesuai dengan tulisan resminya, jadi stempelnya adalah benar, walaupun aturan ini belum berlaku untuk model yang kita pakai hari ini."),
 ("b3_6", "Klaim keempat menyebut bahwa Anthropic melobi pemerintah supaya pihak lain tidak bisa mengejar. Anthropic memang mendukung undang-undang dengan masa tunggu enam puluh sampai sembilan puluh hari, dan wewenang pemerintah untuk menahan rilis model."),
 ("b3_7", "Namun, aturan itu berlaku untuk semua pengembang AI terdepan, termasuk Anthropic sendiri. Apakah aturan seperti itu lebih menguntungkan perusahaan besar, itu pertanyaan yang sah. Tetapi, menyebutnya sebagai upaya membuat pesaing menjadi ilegal adalah tafsiran yang dipelintir."),
 ("b3_8", "Kesimpulannya, cuitan itu tidak sepenuhnya salah, tetapi juga tidak bisa dipercaya begitu saja."),
 ("b4_1", "Lalu, bagaimana dengan pihak yang mendukung? Peneliti dari cuitan kedua mengaku ikut kesal, tetapi ia berpendapat bahwa perlambatan perlu dilakukan selama aturan yang jelas belum ada, dan bahwa model yang ada sekarang sudah cukup untuk sebagian besar kebutuhan kita."),
 ("b4_2", "Ia mengusulkan izin resmi untuk memakai model yang sangat kuat, dan mengajak para peneliti melebarkan minat ke bidang lain, misalnya ilmu alam."),
 ("b4_3", "Namun, ada kritik yang tetap sah setelah cek fakta. Kritik pertama adalah standar ganda, karena model riset internal Anthropic tidak punya batas yang sama. Anthropic menjawab bahwa temuan di dalam perusahaan bisa dijaga dan diuji, dan bahwa evaluator luar diberi akses seperti karyawan. Tetapi, publik belum bisa melihat hasil pemeriksaannya."),
 ("b4_4", "Kritik kedua adalah salah blokir. Menurut laporan media, Elon Musk menulis bahwa jangkauan pengaman Anthropic selama ini terlalu luas. Anthropic mengakui risiko ini, dan berjanji membuat blokirnya makin akurat."),
 ("b4_5", "Kritik ketiga adalah soal kepercayaan. Setelah kejadian bulan Juni, wajar bila orang bertanya, apakah masih ada perubahan yang tidak diumumkan? Kepercayaan seperti ini hanya bisa dibangun kembali lewat keterbukaan yang konsisten."),
 ("b5_1", "Pertanyaan terakhir, apakah aturan ini berpengaruh pada kita? Untuk sebagian besar murid, guru, dan programmer, jawabannya hampir tidak. Membuat website, belajar Python, mengerjakan aplikasi Laravel, atau melatih Teachable Machine, semuanya tidak disasar."),
 ("b5_2", "Yang terkena adalah orang yang meneliti cara melatih LLM, misalnya mahasiswa yang membuat tokenizer sendiri untuk skripsinya. Mereka akan melihat pemberitahuan, lalu dilayani model yang lebih lama, dan mereka masih bisa belajar dari makalah terbuka serta model open source."),
 ("b5_3", "Jadi, benarkah Claude diam-diam dibuat lebih bodoh? Untuk hampir semua pekerjaan kita, jawabannya tidak. Untuk riset tentang cara membuat AI, Claude memang sengaja dibatasi, dan kali ini pembatasannya diumumkan secara terbuka."),
 ("b5_4", "Sebagai keterbukaan, video ini dibuat dengan bantuan Claude, buatan Anthropic yang kita bahas, sehingga setiap klaim kami cocokkan dengan sumber aslinya, dan narasinya memakai suara sintetis. Menurutmu, aturan ini bijak atau berlebihan? Tulis pendapatmu di kolom komentar."),
]
# pelafalan untuk TTS (teks layar tetap seperti naskah)
UCAP = [(r"\bClaude\b", "Klod"), (r"\bAnthropic\b", "Anthropik"), (r"\bMcCandlish\b", "Mekendlis"), (r"\bLLM\b", "L L M"),
        (r"\bExpanding our safeguards on AI research\b", "Expanding our safeguards on Ei Ai research"),
        (r"\bAI\b", "A I"), (r"\bOpus 5\.5\b", "Opus lima koma lima"), (r"\bFable 5\.2\b", "Feibel lima koma dua"), (r"\bFable 5\b", "Feibel lima"),
        (r"\b2026\b", "dua ribu dua puluh enam"), (r"\bFortune\b", "Forchun"), (r"\bElon Musk\b", "Ilon Mask"),
        (r"\bTeachable Machine\b", "Ticebel Mesyin"), (r"\bopen source\b", "open sors"),
        (r"\bcompute multiplier\b", "kompyut multiplaier"), (r"\bpretraining\b", "pritrening"), (r"\btokenizer\b", "tokenaiser"),
        (r"\boptimizer\b", "optimaiser"), (r"\bscaling\b", "skeling"), (r"\bwebsite\b", "websait")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d30_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
JEDA = {"b0_1": 1.2, "b0_4": 1.0, "b2_4": 1.2, "b3_3": 1.4, "b3_4": 1.4, "b3_5": 1.4, "b3_7": 1.4, "b5_3": 1.6}
for k, h in JEDA.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
beats[-1].update(hold=20.0, noCam=True)
NBAB = len(SEG)
d = {"episode": "D30", "title": "Benarkah Claude Diam-Diam Dibuat Lebih Bodoh? Ini Isi Sebenarnya Aturan Baru Anthropic",
     "kind": "dokumenter", "label": "Kabar AI · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "../D19/kit19.js", "kit30.js"] + ["bab%d.js" % i for i in range(NBAB)] + ["kartu.js", "sfx.js"],
     "parts": {"D30": {"segs": list(range(NBAB))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(["misteri", "hangat", "misteri", "tegang", "misteri", "hangat"][:NBAB])}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
