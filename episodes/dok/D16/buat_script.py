# Menyusun script.json D16 dari naskah yang disunting Bu Dewi (Claude Doc 371cLyN6qgkCV26V5x44mQ, rev 76, 4 Des 2026).
# Layar per beat ada di dokumen itu (kolom Layar). Beat b8_99 = kalimat keterbukaan AI (wajib, PANDUAN.md).
import json, re
SEG = ["Pembuka", "Tujuh repo gratis", "Vault itu hanya folder", "Membedah tujuh repo", "Pintu resmi untuk agen", "Wiki yang ditulis AI", "Contoh catatan PKL", "Paragraf yang dilewatkan", "Penutup"]
B = [
 ('b0_1', "Seorang CEO membagikan template catatan pribadinya secara gratis, dan di media sosial langsung muncul satu saran: serahkan saja semuanya kepada AI sebagai second brain."),
 ('b0_2', "Padahal, di halaman tempat ia membagikan template itu, ada satu paragraf pendek yang tidak ikut dikutip bersama saran itu."),
 ('b0_3', "Kalau kamu pelajar RPL atau mahasiswa, kamu pasti familiar dengan masalah ini. Catatan kuliah ada di buku, materi PKL ada di grup WhatsApp, dan berbagai potongan kode program tersimpan di folder yang namanya sudah kamu lupa."),
 ('b0_4', "Di video ini, kita bedah tiga hal: apa yang sebenarnya dibagikan, bagaimana AI bisa membaca dan menulis catatanmu, dan apa isi paragraf yang dilewatkan itu."),
 ('b1_1', "Cuitan itu berbunyi kira-kira seperti ini. CEO Obsidian membagikan template vault pribadinya di GitHub secara gratis, tetapi orang masih saja membangun otak kedua mereka dari folder kosong."),
 ('b1_2', "Lalu ada daftar tujuh repo, dari vault miliknya sampai skill yang membuat agen AI bisa menjalankannya. Kalimat penutupnya jelas: mulailah dari vault-nya, lalu biarkan agen yang merawatnya."),
 ('b1_3', "Obsidian adalah aplikasi catatan gratis yang populer di kalangan programmer. CEO-nya bernama Steph Ango, yang di internet dikenal dengan nama kepano."),
 ('b1_4', "Format cuitan seperti ini sedang laris: tujuh repo gratis, dari orang terkenal, dengan janji bahwa AI akan mengurus sisanya. Sebelum ikut menyalin, kita periksa dulu satu per satu."),
 ('b2_1', "Pertama, kita perlu tahu apa itu vault. Di Obsidian, vault hanyalah sebuah folder biasa yang berisi berkas teks."),
 ('b2_2', "Setiap catatan disimpan sebagai berkas Markdown, yaitu teks biasa dengan tanda sederhana. Tanda pagar dipakai untuk judul, dan dua kurung siku dipakai untuk menautkan satu catatan ke catatan lain."),
 ('b2_3', "Ango menyebut prinsip ini sebagai file over app. Artinya, berkasmu lebih penting daripada aplikasinya. Kalau suatu hari Obsidian hilang, catatanmu tetap bisa dibuka dengan Notepad sekalipun."),
 ('b2_4', "Prinsip yang sama membuat agen AI mudah masuk. Agen seperti Claude Code atau Codex sudah terbiasa membaca dan menulis folder berisi berkas teks, karena itulah pekerjaan mereka sehari-hari dengan kode."),
 ('b2_5', "Bagi agen, vault catatanmu tidak berbeda dengan sebuah repositori kode. Ingat kalimat ini, karena nanti akan muncul lagi."),
 ('b3_1', "Sekarang kita buka tujuh repo itu. Sebelum itu, coba tebak dulu. Dari tujuh repo ini, berapa yang benar-benar berhubungan dengan AI?"),
 ('b3_2', "Repo pertama, kepano-obsidian, disebut dalam cuitan itu sebagai vault miliknya. Di halamannya sendiri, Ango menyebutnya template. Isinya struktur folder, template, dan contoh catatan, bukan catatan pribadinya."),
 ('b3_3', "Ia bahkan menulis bahwa folder kategori dan folder contoh catatan hanya ada di versi unduhan supaya mudah dipahami. Di vault aslinya, catatan itu tidak disimpan di folder."),
 ('b3_4', "Aturannya juga menarik. Hindari folder, pakai satu vault saja, tulis tanggal dengan format tahun bulan tanggal, dan buat link sebanyak mungkin. Strukturnya tumbuh dari link, bukan dari folder."),
 ('b3_5', "Repo kedua berisi empat puluh pertanyaan yang ia tanyakan kepada dirinya sendiri di akhir setiap tahun dan setiap dekade."),
 ('b3_6', "Empat repo berikutnya adalah urusan tampilan dan kerapian: tema Minimal, skema warna Flexoki, template untuk Web Clipper, dan plugin untuk menyembunyikan bagian tampilan yang mengganggu."),
 ('b3_7', "Baru repo ketujuh yang berhubungan dengan AI. Namanya obsidian-skills. Repo ini awalnya dibuat Ango di akun pribadinya, lalu dipindah ke akun resmi Obsidian, dan kini sudah mendapat lebih dari lima puluh enam ribu bintang."),
 ('b3_8', "Jadi, enam dari tujuh repo itu sama sekali tidak menyentuh AI. Repo-nya memang gratis, tetapi saran mulai dari vault-nya perlu diberi catatan. Yang kamu salin adalah kerangkanya, bukan isi kepalanya."),
 ('b4_1', "Lalu, apa sebenarnya skill itu? Skill adalah berkas instruksi tertulis yang mengajari agen AI cara mengerjakan sesuatu, mirip buku panduan yang dibaca agen sebelum mulai bekerja."),
 ('b4_2', "Repo ini berisi tujuh skill. Ada skill untuk menulis Markdown khas Obsidian, membuat tabel Bases, menggambar Canvas, menjalankan perintah lewat Obsidian CLI, menyinkronkan vault tanpa aplikasi, mengubah halaman web menjadi Markdown bersih, dan mengisi template dari data."),
 ('b4_3', "Pada tanggal dua puluh lima November dua ribu dua puluh enam, Obsidian mengumumkan konektor resmi untuk agen AI. Sekarang Obsidian bisa dipasang dari direktori plugin Claude, ChatGPT, Cursor, dan banyak agen lainnya."),
 ('b4_4', "Yang menarik, aplikasinya sendiri tetap tidak memiliki AI bawaan. Obsidian menegaskan bahwa setingan tanpa AI adalah pengaturan default awalnya. AI baru masuk kalau pemilik vault sendiri yang memasang konektornya."),
 ('b4_5', "Namun, ada satu kalimat penting di halaman bantuannya. Konektor tidak mengirim apa pun dengan sendirinya. Tetapi begitu agen membaca sebuah catatan, isi catatan itu masuk ke percakapan dan diproses oleh model AI yang kamu pakai."),
 ('b4_6', "Satu lagi. Skill untuk CLI hanya bekerja kalau aplikasi Obsidian di komputermu menyala, dan agennya diberi izin menjalankan perintah di komputermu. Itu izin yang besar, jadi pahami dulu sebelum menekan tombol izinkan."),
 ('b5_1', "Mengapa banyak programmer tiba-tiba ingin menyambungkan catatan mereka ke agen AI? Pemicunya adalah sebuah gagasan dari Andrej Karpathy pada bulan April dua ribu dua puluh enam, yang ia beri nama LLM Wiki."),
 ('b5_2', "Untuk memahaminya, kita bandingkan dulu dengan cara yang lebih umum, yaitu RAG. Pada RAG, setiap kali kamu bertanya, AI membongkar tumpukan dokumenmu, mencari potongan yang cocok, lalu menyusun jawaban."),
 ('b5_3', "Masalahnya, tidak ada yang tersimpan. Besok, untuk pertanyaan yang mirip, AI membongkar tumpukan yang sama dari awal lagi."),
 ('b5_4', "Gagasan Karpathy berbeda. Bayangkan sekretaris kelas yang setiap kali ada materi baru langsung memperbarui buku rangkuman kelas, lengkap dengan rujukan ke halaman lain dan catatan kalau ada materi yang saling bertentangan."),
 ('b5_5', "Susunannya ada tiga lapis. Lapis pertama adalah sumber mentah yang tidak boleh diubah. Lapis kedua adalah wiki yang ditulis dan dirawat oleh AI. Lapis ketiga adalah skema, yaitu satu berkas aturan yang menjelaskan bagaimana caranya wiki itu harus dikelola."),
 ('b5_6', "Karpathy merangkumnya dalam satu perumpamaan. Obsidian adalah IDE-nya, AI adalah programmernya, dan wiki adalah codebase-nya."),
 ('b5_7', "Ingat kalimat di bab kedua? Bagi agen, vault catatanmu tidak berbeda dengan sebuah repositori kode. Itulah sebabnya ide ini cepat sekali disukai para programmer."),
 ('b5_8', "Pikirkan dulu. Untuk catatan belajarmu sendiri, mana yang lebih cocok: AI yang membongkar tumpukan setiap kali ditanya, atau AI yang merawat buku rangkuman?"),
 ('b6_1', "Supaya lebih nyata, bayangkan vault milik Dina, siswi RPL yang sedang PKL di sebuah software house."),
 ('b6_2', "Di folder sumber, Dina menyimpan modul dari sekolah, catatan rapat dengan pembimbing, dan pesan error yang pernah membuatnya bingung. Folder ini hanya ia yang mengisi."),
 ('b6_3', "Di akar vault ada satu berkas aturan bernama CLAUDE.md. Isinya perintah sederhana, misalnya: setiap catatan rapat diringkas, istilah baru dibuatkan halaman sendiri, dan setiap ringkasan wajib menyebut sumbernya."),
 ('b6_4', "Setelah rapat, Dina cukup mengetik satu permintaan: tolong masukkan catatan rapat hari ini. Agen membacanya, memperbarui halaman proyek, halaman pembimbing, dan daftar error, lalu mencatat apa saja yang ia ubah."),
 ('b6_5', "Karena vault itu hanya folder berisi teks, Dina juga bisa menyimpannya di Git. Setiap perubahan yang dibuat agen bisa dilihat barisnya satu per satu, dan bisa dibatalkan kalau keliru."),
 ('b6_6', "Tetapi ada tiga risiko yang perlu Dina pahami. Pertama, setiap catatan yang dibaca agen ikut dikirim ke model AI. Jadi, jangan simpan kata sandi, data pelanggan tempat PKL, atau rahasia perusahaan di vault yang dibuka untuk agen."),
 ('b6_7', "Kedua, agen bisa salah merangkum. Ringkasan yang salah tetapi tersusun rapi justru lebih berbahaya, karena terlihat meyakinkan dan akan dikutip lagi oleh halaman lain."),
 ('b6_8', "Ketiga, izin menjalankan perintah di komputer adalah keputusan yang besar. Berikan hanya kepada agen yang kamu percaya, dan baca dulu apa yang akan ia jalankan."),
 ('b7_1', "Sekarang kita kembali ke paragraf yang tadi kita sembunyikan. Paragraf itu ada di halaman yang sama dengan tautan unduhan template-nya, yaitu halaman tempat Ango menjelaskan cara ia memakai Obsidian."),
 ('b7_2', "Ango punya kebiasaan yang ia sebut jurnal fraktal. Sepanjang hari, ia menulis pikiran-pikiran kecil. Beberapa hari sekali, ia meninjaunya. Lalu ia meninjau tinjauan itu setiap bulan, dan meninjau tinjauan bulanan setiap tahun."),
 ('b7_3', "Setiap beberapa bulan, ia juga melompat-lompat ke catatan acak untuk menemukan link yang hilang dan ide lama yang terlupakan."),
 ('b7_4', "Lalu ia menulis bahwa banyak orang bertanya kepadanya: bisakah proses ini diotomatiskan dengan model bahasa AI? Jawabannya: ia tidak mau."),
 ('b7_5', "Ia menikmati prosesnya, karena merawat catatan sendiri membantunya memahami pola dirinya. Paragraf itu ditutup dengan kalimat yang sangat pendek: jangan mendelegasikan pemahaman."),
 ('b7_6', "Ini bukan berarti Ango anti AI. Ia sendiri yang menulis dan merawat skill untuk agen. Ia hanya memisahkan dua pekerjaan: merapikan berkas boleh dibantu, tetapi memahami isinya tetap tugasnya sendiri."),
 ('b7_7', "Menariknya, Karpathy menulis hal yang mirip di gagasan aslinya. Menurutnya, bagian yang melelahkan dari merawat catatan bukanlah membaca atau berpikir, melainkan pekerjaan administrasinya."),
 ('b7_8', "Ia sendiri lebih suka memasukkan sumber satu per satu, membaca ringkasannya, dan mengarahkan AI. Tugas manusia adalah memilih sumber, bertanya, dan memikirkan maknanya. Sisanya, barulah urusan AI."),
 ('b8_1', "Jadi, cuitan tadi tidak salah, tetapi kalimat penutupnya terlalu jauh. Dua orang yang gagasannya menjadi dasar tren ini justru tidak menyerahkan semuanya kepada AI."),
 ('b8_2', "Kalau kamu ingin mencobanya, ini adalah pembagian yang masuk akal. AI boleh merapikan format, membuat link, mengubah halaman web menjadi catatan, membuat draf ringkasan, dan mencari catatan lama."),
 ('b8_3', "Tetapi memahami materi, menarik kesimpulan, dan meninjau perjalanan belajarmu tetap harus kamu kerjakan sendiri."),
 ('b8_4', "Pikirkan dulu. Dari catatanmu sekarang, bagian mana yang ingin kamu serahkan kepada AI, dan bagian mana yang tidak?"),
 ('b8_5', "AI boleh menjadi pustakawan di otak keduamu, tetapi kamu tetap harus menjadi pembacanya. Sampai jumpa di video berikutnya."),
 ("b8_99", "Naskah video ini disusun dengan bantuan AI, termasuk Claude buatan Anthropic, lalu diperiksa faktanya dan disunting oleh manusia. Semua sumber ada di deskripsi."),
]
# pelafalan untuk TTS (teks layar tetap seperti naskah)
UCAP = [(r"\bRPL\b", "R P L"), (r"\bPKL\b", "P K L"), (r"\bRAG\b", "R A G"), (r"\bLLM\b", "L L M"), (r"CLAUDE\.md", "Claude titik M D"),
        (r"\bCLI\b", "C L I"), (r"\bIDE-nya\b", "I D E-nya"), (r"\bSteph\b", "Stef"), (r"kepano-obsidian", "kepano obsidian"),
        (r"obsidian-skills", "obsidian skills"), (r"\bChatGPT\b", "Chat G P T")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d16_b%d" % seg, "hold": 0.5}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
# jeda "Pikirkan dulu" 3 detik + napas pada kalimat penting
for k, h in {"b0_2": 1.2, "b0_4": 1.6, "b3_1": 3.5, "b3_8": 1.2, "b4_5": 1.2, "b5_6": 1.4, "b5_8": 3.5, "b6_7": 1.2, "b7_4": 1.6, "b7_5": 2.4, "b8_4": 3.5, "b8_5": 1.6}.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
beats[-1].update(hold=20.0, noCam=True)
d = {"episode": "D16", "title": "CEO Obsidian Membagikan Template Vault Pribadinya Secara Gratis, Lalu Apakah Second Brain Kita Boleh Diurus oleh AI?",
     "kind": "dokumenter", "label": "Dokumenter · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "kit16.js"] + ["bab%d.js" % i for i in range(9)] + ["kartu.js", "sfx.js"],
     "parts": {"D16": {"segs": list(range(9))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {"0": "misteri", "1": "hangat", "2": "hangat", "3": "tegang", "4": "misteri", "5": "hangat", "6": "hangat", "7": "misteri", "8": "hangat"}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
