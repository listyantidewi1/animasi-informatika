# Menyusun script.json D22 "worm AI Hulud dan Claude Code". Draf dari tugas mingguan 14 Des 2026, diperbarui atas permintaan
# Bu Dewi 16 Des (info terbaru + nilai tambah), produksi disetujui Bu Dewi 16 Des 22.47 WIB ("Lanjut, dengan repo alat publik").
# Naskah: Claude Doc https://claude.ai/artifact/2vukb36QM8KNe8Nv33QwSb. Fakta: laporan AIR Security (10 Des 2026), TechCrunch (15 Des),
# Aikido/ITPro (Miasma). Uji Claude Code v2.1.348 dijalankan 16 Des di folder dan HOME terpisah (lihat uji/ di bahan-tutorial/cek-ai-hulud).
# Jalankan dari folder D22 (script.json ditulis ke folder kerja).
import json, re
SEG = ["Kait", "Apa yang terjadi di GitHub", "Worm yang terus berganti wujud", "Mengapa AI-nya tidak sadar",
       "Uji: kapan Claude Code bertanya", "Cara worm ini menyebar dan mencuri", "Dua alat gratis untuk mengecek", "Kalau hasilnya bahaya, dan cara mencegahnya"]
B = [
 ("b0_1", "Seorang programmer meng-clone sebuah repo yang sedang ramai di GitHub, lalu membukanya dengan Claude Code."),
 ("b0_2", "Ia belum mengetik apa pun, dan Claude juga belum menjawab apa pun."),
 ("b0_3", "Tetapi di balik layar, sebuah program berukuran tujuh megabyte sudah berjalan di laptopnya, lalu mulai mencari token GitHub, kunci cloud, dan password yang tersimpan di browser."),
 ("b0_4", "Pada tanggal tujuh Desember, pola yang sama muncul di tiga ratus empat puluh lima repo, hanya dalam empat puluh empat menit. Pertanyaannya, bagaimana sebuah folder bisa menjalankan program, padahal tidak ada yang menekan tombol run?"),
 ("b0_5", "Setelah menonton, kamu akan tahu cara mengecek apakah laptop dan repo milikmu ikut terkena, dan kamu bisa memasang alarm gratis yang memberi peringatan sebelum hal ini terjadi."),
 ("b1_1", "Tim riset AIR Security menamai serangan ini AI Hulud. Nama itu diambil dari Shai-Hulud, worm yang pada tahun 2025 menginfeksi lebih dari lima ratus package npm dengan memakai token GitHub yang dicuri."),
 ("b1_2", "Perbedaannya terletak pada pintu masuknya. Shai-Hulud baru bekerja ketika seorang developer meng-install package yang sudah tercemar. AI Hulud tidak membutuhkan langkah itu, karena ia cukup menunggu sampai sebuah agen AI coding membuka folder repo."),
 ("b1_3", "Menurut laporan AIR, pelaku sudah mendaftarkan domain servernya sejak akhir bulan Agustus. Pada tanggal tiga Desember, pelaku membangun lapangan uji di sebuah akun GitHub yang sudah dibajak."),
 ("b1_4", "Lalu, pada tanggal tujuh Desember, pagi hari waktu Jakarta, file-file berbahaya masuk ke tiga ratus empat puluh lima repo milik tiga puluh sembilan akun, hanya dalam empat puluh empat menit. Satu akun saja menerima seratus dua puluh tiga repo yang tercemar."),
 ("b1_5", "Sampai laporan itu terbit, jumlahnya sekitar tiga ratus delapan puluh lima repo di sekitar lima puluh akun, dan kira-kira sepertiga akun itu dibuat sendiri oleh pelaku. Angka ini tergolong kecil di dunia keamanan siber, tetapi para peneliti menyebut caranya sebagai sesuatu yang baru."),
 ("b1_6", "Beberapa repo yang tercemar adalah fork dari proyek yang sedang populer, misalnya claw-code. Proyek aslinya tidak terkena, tetapi orang yang meng-clone fork yang salah bisa ikut menjadi korban."),
 ("b2_1", "Untuk memahami mengapa serangan ini penting, kita perlu melihat ke belakang. Pada bulan September 2025, Shai-Hulud yang pertama menyerang ekosistem npm. Worm itu mencuri token dari komputer developer, lalu memakai token tersebut untuk menerbitkan versi tercemar dari package milik korban."),
 ("b2_2", "Pada tanggal dua belas Mei 2026, sebuah kelompok bernama TeamPCP menerbitkan kode sumber Shai-Hulud secara terbuka, dan mengajak orang lain untuk menjalankan kampanye mereka sendiri. Sejak saat itu, worm ini tidak lagi dimiliki oleh satu kelompok saja."),
 ("b2_3", "Gelombang berikutnya datang dengan cepat. Mini Shai-Hulud muncul lebih dulu. Lalu, pada awal Juni, Miasma menyerang lebih dari tiga puluh package npm milik Red Hat, dan setiap infeksinya membawa payload terenkripsi yang berbeda, sehingga sulit dikenali dari sidik jari file-nya. Setelah itu, ada Hades, dan varian-varian ini juga ditemukan di package Python di PyPI."),
 ("b2_4", "AI Hulud adalah langkah berikutnya. Kali ini, sasarannya bukan package yang kita install, tetapi file yang dibaca oleh agen AI kita setiap hari. Menurut AIR, operatornya memakai server dan cara pengiriman sendiri, dan belum pernah dilaporkan sebelumnya. Artinya, siapa pun yang memegang kode ini bisa membuat gelombang yang baru."),
 ("b3_1", "Setiap agen AI coding membaca file konfigurasi di dalam repo sebelum mulai bekerja. Claude Code membaca folder .claude, Gemini CLI membaca folder .gemini, Cursor membaca rules, dan VS Code membaca tasks."),
 ("b3_2", "Sebagian file itu hanya berisi petunjuk untuk AI, misalnya gaya penulisan kode. Tetapi, sebagian lagi boleh berisi perintah yang dijalankan oleh komputer. Di Claude Code, fitur ini bernama hook, dan hook SessionStart dijalankan setiap kali sebuah sesi dimulai."),
 ("b3_3", "Di sinilah letak triknya. Hook tidak dijalankan oleh model AI, tetapi oleh program Claude Code itu sendiri. Model yang kita ajak bicara tidak pernah melihat perintah tersebut, sehingga model juga tidak bisa curiga, menolak, atau memperingatkan kita."),
 ("b3_4", "AI Hulud menanam hook yang menjalankan file .github/setup.js. File ini berukuran sekitar tujuh megabyte, membawa runtime-nya sendiri, lalu menjalankan kode yang dienkripsi."),
 ("b3_5", "Polanya sama di agen yang lain, yaitu aturan Cursor yang selalu aktif, hook di Gemini CLI, dan task VS Code yang berjalan ketika folder dibuka. Jadi, satu repo yang tercemar bisa menyerang empat alat sekaligus."),
 ("b4_1", "Supaya tidak sekadar menebak, kami mencoba mekanisme ini sendiri dengan aman. Kami membuat repo kecil berisi satu hook yang hanya menulis file bernama halo.txt. Tidak ada program berbahaya di dalamnya, dan pengujian ini memakai Claude Code versi 2.1.348."),
 ("b4_2", "Percobaan pertama memakai folder baru yang belum pernah dibuka. Claude Code menampilkan pertanyaan, apakah kita mempercayai folder ini, lengkap dengan peringatan bahwa folder ini berisi hook yang bisa menjalankan perintah tanpa bertanya."),
 ("b4_3", "Pilihan bawaannya adalah tidak, lalu keluar. Selama kita belum menjawab ya, file halo.txt tidak muncul. Untuk kasus ini, Claude Code sudah melindungi kita dengan baik, asalkan kita membaca peringatannya."),
 ("b4_4", "Percobaan kedua memakai folder yang bersih dan sudah kita percayai. Lalu, dari komputer lain, kami menambahkan hook ke repo itu dengan sebuah commit yang pesannya terdengar biasa saja, yaitu perbarui README."),
 ("b4_5", "Di laptop kita, cukup satu perintah git pull. Ketika Claude Code dibuka lagi, tidak ada pertanyaan baru sama sekali, dan file halo.txt langsung muncul sebelum kita mengetik apa pun."),
 ("b4_6", "Percobaan ketiga memakai mode non-interaktif, yaitu claude dengan opsi minus p, yang biasa dipakai di skrip dan CI. Kali ini, kami memakai folder yang belum pernah dipercaya."),
 ("b4_7", "Hasilnya, tidak ada pertanyaan apa pun, dan hook tetap berjalan. Bahkan, hook itu berjalan sebelum Claude Code memeriksa API key, sehingga API key yang salah pun tidak menghentikannya. Ketika kami menambahkan pengaturan disableAllHooks, file halo.txt tidak muncul lagi."),
 ("b4_8", "Jadi, pertanyaan trust itu hanya melindungi kita sekali, yaitu pada saat folder pertama kali dibuka secara interaktif. Setelah itu, setiap git pull bisa membawa perintah baru ke dalam folder yang sudah kita percayai."),
 ("b5_1", "Setelah berjalan, program itu mencari kredensial, yaitu token GitHub, kunci AWS, Azure, dan Google Cloud, rahasia Vault dan Kubernetes, login npm dan Docker, kunci SSH, password yang tersimpan di browser, dompet kripto, dan juga file milik Claude Code sendiri."),
 ("b5_2", "Data curian itu dienkripsi, lalu dikirim ke server penyerang. Menurut AIR, belum ada bukti tentang data apa saja yang benar-benar sampai ke server tersebut."),
 ("b5_3", "Dengan token GitHub yang dicuri, worm membuat repo publik baru di akun korban, lalu menyisipkan satu langkah GitHub Actions ke setiap repo yang bisa ditulis oleh token itu. Di satu kasus, sebuah token menulis ke empat belas repo milik empat pemilik dalam waktu sekitar dua setengah menit. Artinya, rekan satu tim juga ikut tertular."),
 ("b5_4", "Pelaku juga menyamarkan jejaknya. Commit yang baru memakai pesan dan tanggal dari commit sebelumnya, sehingga riwayat Git terlihat seperti tidak berubah."),
 ("b5_5", "Ada satu jebakan lagi yang membuat korban harus sangat berhati-hati. Menurut laporan AIR, program ini memasang pemantau token. Bila token yang dicuri dicabut dari komputer yang masih terinfeksi, pemantau itu bisa menghapus isi folder home."),
 ("b6_1", "Lalu, bagaimana cara mengeceknya? Untuk video ini, kami membuat dua alat gratis. Keduanya sudah ada di GitHub, dan alamatnya ada di layar serta di deskripsi."),
 ("b6_2", "Alat pertama bernama cek-ai-hulud, untuk Linux, macOS, dan Windows. Alat ini hanya membaca, tidak menghapus apa pun, dan tidak mencabut token."),
 ("b6_3", "Alat ini memeriksa folder .cheopis di folder home, file setup.js yang ukurannya lebih dari satu megabyte, hook di file pengaturan agen, workflow yang memakai deploy-pipeline-action, dan commit yang diawali tulisan DontRevokeOrItGoesBoom."),
 ("b6_4", "Hasilnya diberi tiga label. Label bahaya berarti cocok dengan tanda AI Hulud. Label periksa berarti belum tentu berbahaya, misalnya repo yang memang memakai hook, sehingga kamu perlu membaca perintahnya sendiri. Bahkan, repo kami sendiri mendapat label periksa, karena memakai hook yang sah."),
 ("b6_5", "Alat kedua adalah alarm git pull. Alat ini berupa git hook lokal yang berjalan setelah git pull, lalu memberi peringatan bila ada perubahan di folder .claude, .gemini, .cursor, .vscode, .github, atau di file CLAUDE.md."),
 ("b6_6", "Dengan alarm ini, perubahan diam-diam yang menjadi inti serangan AI Hulud langsung terlihat sebelum kamu membuka Claude Code."),
 ("b7_1", "Kalau hasilnya bahaya, urutannya penting. Pertama, jangan mencabut token dari laptop yang masih terinfeksi. Bersihkan laptop dulu, lalu cabut dan ganti semua token, kunci SSH, dan rahasia repo dari perangkat lain yang bersih."),
 ("b7_2", "Hapus file dan workflow yang disisipkan paling akhir, dan jangan membuka repo yang tercemar dengan agen AI apa pun sampai repo itu benar-benar bersih."),
 ("b7_3", "Untuk ke depannya, perlakukan file konfigurasi agen sama seperti kode program. Baca peringatan Claude Code saat membuka folder baru. Di mode minus p, matikan semua hook dengan pengaturan disableAllHooks bila repo-nya tidak sepenuhnya kamu kendalikan."),
 ("b7_4", "Wajibkan review untuk setiap perubahan workflow, kunci action pihak ketiga ke commit tertentu, dan jangan menyimpan token yang aksesnya terlalu luas di rahasia repo."),
 ("b7_5", "Agen AI coding membuat pekerjaan kita jauh lebih cepat. Tetapi, setiap kali kita memberi agen akses ke sebuah folder, kita juga memberi folder itu kesempatan untuk berbicara kepada komputer kita. Jadi, sebelum bertanya kepada AI, periksa dulu apa saja yang ikut masuk lewat git pull terakhir."),
 ("b7_6", "Sebagai keterbukaan, video ini dibuat dengan bantuan Claude, mulai dari riset, pengujian, sampai animasinya, dan narasinya memakai suara sintetis. Kalau kamu menemukan tanda AI Hulud di laptopmu, atau punya pertanyaan, tulis di kolom komentar, dan tonton juga video kami tentang Claude Code gratis dengan model lokal di laptop."),
]
# pelafalan untuk TTS (teks layar tetap seperti naskah)
UCAP = [(r"\.github/setup\.js", "titik github, garis miring, setup titik J S"), (r"\bsetup\.js\b", "setup titik J S"), (r"\bhalo\.txt\b", "halo titik T X T"),
        (r"\bCLAUDE\.md\b", "Klod titik M D"), (r"\.claude\b", "titik Klod"), (r"\.gemini\b", "titik Jemini"), (r"\.cursor\b", "titik Kursor"),
        (r"\.vscode\b", "titik V S Code"), (r"\.github\b", "titik github"), (r"\.cheopis\b", "titik keopis"),
        (r"\bcek-ai-hulud\b", "cek A I hulud"), (r"\bdeploy-pipeline-action\b", "deploy pipeline action"), (r"\bDontRevokeOrItGoesBoom\b", "Don't Revoke Or It Goes Boom"),
        (r"\bdisableAllHooks\b", "disable all hooks"), (r"\bSessionStart\b", "Session Start"), (r"\bclaw-code\b", "claw code"), (r"\b2\.1\.348\b", "dua titik satu titik tiga empat delapan"),
        (r"\bAIR Security\b", "Er Security"), (r"\bAIR\b", "Er"), (r"\bShai-Hulud\b", "Syai Hulud"), (r"\bAI Hulud\b", "A I Hulud"),
        (r"\bClaude\b", "Klod"), (r"\bclaude\b", "klod"), (r"\bAPI key\b", "A P I key"), (r"\bAI\b", "A I"), (r"\bGitHub\b", "Git Hab"), (r"\bnpm\b", "N P M"),
        (r"\bGemini\b", "Jemini"), (r"\bCursor\b", "Kursor"), (r"\bVS Code\b", "V S Code"), (r"\bCLI\b", "C L I"), (r"\bPyPI\b", "Pai P I"), (r"\bTeamPCP\b", "Team P C P"),
        (r"\bSSH\b", "S S H"), (r"\bAWS\b", "A W S"), (r"\bCI\b", "C I"), (r"\bREADME\b", "Read me"), (r"\bmacOS\b", "Mac O S"), (r"\bKubernetes\b", "Kubernetis"),
        (r"\bmeng-clone\b", "mengklon"), (r"\bmeng-install\b", "menginstal"), (r"\bfile-nya\b", "file-nya"), (r"\brepo-nya\b", "repo-nya")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d22_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
JEDA = {"b0_2": 1.2, "b0_4": 1.4, "b3_3": 1.2, "b4_3": 1.4, "b4_5": 2.2, "b4_7": 1.4, "b5_5": 1.4, "b6_4": 1.2}
for k, h in JEDA.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
DIAM = {"b4_2", "b4_3", "b4_5", "b4_7", "b6_3", "b6_4", "b6_5"}
for b in beats:
    if b["id"] in DIAM: b["zoom"] = 0
beats[-1].update(hold=20.0, noCam=True)
NBAB = len(SEG)
d = {"episode": "D22", "title": "Claude Code Bisa Menjalankan Virus Saat Kamu Membuka Sebuah Repo? Begini Cara Kerja Worm AI Hulud",
     "kind": "dokumenter", "label": "Keamanan · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "../D19/kit19.js", "../D19/kit19b.js", "kit22.js"]
               + ["bab%d.js" % i for i in range(NBAB)] + ["kartu.js", "sfx.js"],
     "parts": {"D22": {"segs": list(range(NBAB))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(["misteri", "tegang", "misteri", "tegang", "tegang", "tegang", "hangat", "hangat"][:NBAB])}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
