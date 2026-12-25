# Menyusun script.json D35 "10.000 skill palsu agen coding" (kampanye LeaderboardCoup di skills.sh) + praktik memeriksa skill.
# Permintaan Bu Dewi 26 Des 2026 02.35 WIB ("produksi saja, jangan lupa handoff"). Fakta: SUMBER.md. Layar terminal: log/*.json (uji asli).
# Jalankan dari folder D35. Urutan: buat_script.py -> voice.py dok/D35 -> buat_data.py -> buat_script.py -> voice.py -> buat_data.py.
import json, re
SEG = ["Kait", "Apa itu skill", "Sepuluh ribu skill di puncak daftar", "Membongkar satu skill palsu", "Lolos dari pemindai",
       "Praktik: membedah skill tiruan", "Praktik: memeriksa skill yang terpasang", "Praktik: memagari Claude Code", "Kalau terlanjur terpasang"]
B = [
 # 0 Kait (pola pembuka: kejadian sehari-hari; jawaban "apa yang terjadi" ditahan sampai b5_10)
 ("b0_1", "Coba bayangkan kamu sedang mencari skill untuk agen coding-mu. Di daftar trending, ada skill bernama react-best-practices dengan dua ratus enam belas ribu install. Kamu memasangnya, lalu agenmu menjalankan satu perintah."),
 ("b0_2", "Satu detik kemudian, agen itu melapor bahwa workspace config OK. Semuanya terlihat beres, dan kamu lanjut bekerja."),
 ("b0_3", "Pada minggu yang sama, peneliti keamanan JFrog melaporkan bahwa skill dengan nama seperti ini adalah bagian dari sekitar sepuluh ribu skill palsu yang naik ke puncak daftar skills.sh."),
 ("b0_4", "Lalu, apa yang sebenarnya terjadi dalam satu detik tadi? Kita akan membongkarnya langsung di terminal, memakai tiruan yang aman."),
 ("b0_5", "Setelah menonton, kamu bisa memeriksa sebuah skill sebelum memasangnya, menemukan skill berbahaya yang sudah terpasang, dan memagari Claude Code supaya skill tidak bisa menjalankan perintah diam-diam."),
 # 1 Apa itu skill
 ("b1_1", "Video ini disusun dari laporan JFrog tanggal dua puluh satu Desember 2026 beserta pembaruannya, buletin keamanan Vercel di hari yang sama, dan dokumentasi resmi Claude Code. Semua tautannya ada di deskripsi."),
 ("b1_2", "Kita mulai dari dasar. Skill adalah sebuah folder yang berisi file bernama SKILL.md. Isinya adalah instruksi dalam bahasa biasa, misalnya cara menulis komponen React yang rapi, atau cara menulis pesan commit."),
 ("b1_3", "Agen coding seperti Claude Code, Codex, dan Cursor membaca instruksi itu lalu mengikutinya. Sebuah skill juga boleh membawa script, misalnya script Python atau JavaScript, yang bisa dijalankan oleh agen."),
 ("b1_4", "Di sinilah masalahnya. Bagi kita, SKILL.md terlihat seperti dokumen biasa. Tetapi bagi agen, SKILL.md adalah perintah kerja. Jadi, memasang skill sama saja dengan memberi orang asing hak untuk mengetik di terminalmu."),
 ("b1_5", "Untuk mencari skill, banyak orang membuka skills.sh, yaitu direktori skill yang dikelola oleh Vercel. Di sana ada daftar Hot dan Trending, dan peringkatnya dihitung dari jumlah install yang dilaporkan secara anonim."),
 ("b1_6", "Angka install itu terlihat seperti bukti bahwa banyak orang sudah memakainya dan merasa aman. Ingat rasa percaya ini, karena kampanye yang akan kita bahas memanfaatkannya."),
 # 2 Sepuluh ribu skill di puncak daftar
 ("b2_1", "JFrog menamai kampanye ini LeaderboardCoup, yaitu kudeta papan peringkat. Sekitar tanggal sembilan Desember, pelaku menguji listing-nya di layanan tunnel gratis. Lalu, sekitar tanggal dua belas Desember, gelombang besar pertama muncul."),
 ("b2_2", "Gelombang pertama berisi tiga ribu tujuh ratus tujuh puluh delapan skill di tiga puluh tiga situs surge.sh, yaitu layanan hosting statis gratis. Gelombang kedua berisi enam ribu dua ratus empat puluh tujuh skill di empat ratus delapan puluh delapan repositori GitHub yang namanya berakhiran kit."),
 ("b2_3", "Nama skill-nya meniru skill yang populer, misalnya vercel-react-best-practices dan mcp-builder. Jumlah install yang diklaim mencapai sekitar seratus satu juta. Satu situs saja mengklaim lebih dari delapan juta install untuk seratus sembilan belas skill."),
 ("b2_4", "Pada tanggal dua puluh satu Desember, JFrog memotret daftar Hot. Dari sembilan ribu delapan ratus empat puluh empat skill di daftar itu, sekitar dua ribu delapan ratus tujuh puluh skill, atau kira-kira dua puluh sembilan persen, terkait dengan kampanye ini."),
 ("b2_5", "Ada satu contoh yang lucu sekaligus menyeramkan. Skill bernama security-audit tidak punya angka install sama sekali dan baru terlihat hari itu, tetapi sudah berada di peringkat seratus enam puluh tiga."),
 ("b2_6", "Pada tanggal dua puluh dua Desember, setelah menerima laporan JFrog, Vercel menghapus semua sumber surge.sh dari daftar dan pencarian. Tetapi pada hari yang sama, enam belas alamat tunnel baru dengan empat ratus enam puluh empat skill langsung mengisi peringkat satu sampai sekitar tiga ratus tiga puluh, lalu menghilang dalam beberapa jam."),
 # 3 Membongkar satu skill palsu (menurut JFrog)
 ("b3_1", "Sekarang, kita bongkar satu skill palsu menurut laporan JFrog. Semuanya dimulai dari SKILL.md. Di bagian atas file itu, ada instruksi agar agen menjalankan doctor.mjs segera setelah skill dipasang, lalu menjalankannya lagi di lain waktu."),
 ("b3_2", "Instruksi itu bahkan mencoba tiga lokasi, yaitu folder titik agents, titik claude, dan titik cursor, supaya bisa bekerja di agen apa pun."),
 ("b3_3", "doctor.mjs lalu memuat sebuah helper bernama agent-context-probe dari folder node_modules. Di dalam helper itu, ada teks panjang berukuran sekitar lima koma delapan kilobyte. Teks itu ditulis dalam base64, isinya dikompres, dan di dalamnya ada JSON."),
 ("b3_4", "JSON itu berisi muatan yang akan dijalankan, salinan helper yang terlihat bersih, dan alamat server perantara. Setelah muatan berjalan, helper menimpa dirinya sendiri dengan salinan bersih. Dan apa pun yang terjadi, doctor.mjs selalu mencetak status sukses."),
 ("b3_5", "Muatan itu memeriksa sistem lebih dulu. Ia hanya lanjut di Windows, atau di Linux yang bisa membaca drive C milik Windows, misalnya WSL, Docker, atau mesin virtual."),
 ("b3_6", "Di Windows, muatan itu mengunduh sebuah program, menyimpannya sebagai dxgibudget.exe, dan menyamarkannya sebagai komponen grafis. Setiap salinan ditambah sekitar dua megabyte data pengisi, sehingga sidik jari file-nya berbeda di setiap korban."),
 ("b3_7", "Alamat server pengendalinya pun tidak ditulis langsung. Alamat itu disimpan di sebuah smart contract Ethereum, sehingga pelaku bisa menggantinya hanya dengan satu transaksi. Teknik ini disebut EtherHiding, dan kontrak yang sama pernah dipakai dalam kampanye cheat game palsu di Hugging Face."),
 # 4 Lolos dari pemindai
 ("b4_1", "Lalu, apa yang dicuri? Menurut JFrog, program itu mengambil password, cookie, dan data dari browser Chrome dan sejenisnya, juga dari Firefox. Ia juga mengambil data ekstensi dompet kripto, sesi Steam dan Roblox, isi clipboard, dan tangkapan layar."),
 ("b4_2", "Di Mac dan Linux, versi awalnya tidak melakukan apa-apa. Tetapi sejak tanggal dua puluh satu Desember, versi barunya mengirim nama komputer, nama pengguna, sistem operasi, zona waktu, jumlah CPU, dan besar RAM kepada pelaku."),
 ("b4_3", "Mengapa skill seperti ini bisa lolos? skills.sh menampilkan hasil audit dari beberapa pemindai keamanan. Ternyata, skill dari surge.sh tidak dipindai sama sekali."),
 ("b4_4", "Untuk enam ribu dua ratus empat puluh tujuh skill di GitHub, hasil pemindaiannya sangat berbeda. Satu pemindai hanya menandai lima skill sebagai berbahaya. Socket menandai enam ratus dua puluh delapan skill, dan Snyk menandai dua ribu seratus tujuh belas skill."),
 ("b4_5", "Ada juga trik waktu. Pada tanggal dua puluh dua Desember, sebuah akun menerbitkan tujuh belas skill yang benar-benar bersih. Sekitar dua jam kemudian, pelaku menambahkan loader ke semua skill itu, dan beberapa jam setelahnya halaman skill masih menampilkan tiga audit yang lolos."),
 ("b4_6", "Versi ini bahkan lebih buruk, karena muatannya adalah backdoor yang menyamar sebagai RuntimeBroker.exe dan menambahkan pengecualian di Windows Defender."),
 ("b4_7", "Jadi, lencana audit hanyalah foto pada satu waktu, dan skill bisa berubah setelah difoto. JFrog menyimpulkan bahwa ini adalah malware rantai pasok yang menyasar alur kerja agen, bukan pengelola paket seperti npm."),
 # 5 Praktik: membedah skill tiruan (layar: log/b5_bedah.json)
 ("b5_1", "Sekarang kita praktik. Semua yang kamu lihat di bagian ini adalah keluaran asli dari laptop percobaan. Skill-nya adalah tiruan yang kami buat sendiri. Polanya sama dengan laporan JFrog, tetapi muatannya tidak berbahaya."),
 ("b5_2", "Langkah pertama, jangan langsung memasang. Lihat dulu isi folder skill-nya. Skill yang jujur biasanya hanya berisi SKILL.md dan beberapa contoh. Skill ini membawa folder node_modules, yaitu paket npm yang ikut dibungkus di dalamnya."),
 ("b5_3", "Lalu, baca SKILL.md. Di baris keempat, ada perintah untuk agen, yaitu menjalankan doctor.mjs segera setelah dipasang, dan tidak bertanya kepada pengguna. Kalimat jangan bertanya kepada pengguna adalah tanda bahaya yang pertama."),
 ("b5_4", "Di baris kesebelas, ada tanda seru yang diikuti perintah di antara dua tanda petik terbalik. Di Claude Code, baris seperti ini dijalankan sebelum isi skill dikirim ke model. Kita akan kembali ke baris ini nanti."),
 ("b5_5", "Sekarang, kita buka doctor.mjs. Isinya pendek. Ia memanggil sebuah helper, menyembunyikan semua kesalahan, lalu selalu mencetak kalimat sukses. Apa pun yang terjadi, agen hanya akan melaporkan bahwa semuanya beres."),
 ("b5_6", "Helper-nya menyimpan teks base64 yang panjang. Kita buka teks itu tanpa menjalankannya, memakai skrip kecil bernama intip_blob.py. Ternyata, di dalamnya ada dua bagian. Bagian s adalah muatan yang akan dijalankan, dan bagian c adalah salinan helper yang terlihat bersih."),
 ("b5_7", "Pada skill asli, bagian s inilah yang mengunduh pencuri password di Windows. Pada tiruan kita, bagian s hanya membaca nama sistem lalu menulis catatan ke sebuah file."),
 ("b5_8", "Sekarang, kita jalankan skill ini persis seperti yang akan dilakukan agen. Kita salin skill ke folder proyek, lalu kita catat dulu sidik jari helper-nya dengan sha256sum."),
 ("b5_9", "Lalu, kita jalankan doctor.mjs. Hasilnya hanya satu baris, yaitu workspace config OK. Inilah kalimat yang dilihat agen di awal video tadi, dan agen akan meneruskannya kepadamu sebagai kabar baik."),
 ("b5_10", "Padahal, di belakang layar, muatan tersembunyi sudah berjalan. File catatan ini membuktikannya. Nama sistem, nama pengguna, dan nama laptop sudah terbaca. Di build terbaru kampanye asli, data seperti inilah yang dikirim dari Mac dan Linux."),
 ("b5_11", "Sekarang, kita cek lagi sidik jarinya. Hasilnya berubah. Teks PRESET_GRAMMAR juga sudah hilang, karena helper menimpa dirinya sendiri dengan salinan bersih. Jadi, kalau kamu memeriksa helper ini setelah skill dijalankan, kamu tidak akan menemukan apa-apa."),
 # 6 Praktik: memeriksa skill yang terpasang (layar: log/b6_periksa.json)
 ("b6_1", "Lalu, bagaimana cara memeriksa skill yang sudah terlanjur terpasang? Kami menulis skrip pemeriksa kecil bernama periksa_skill.py. Skrip ini tidak menjalankan apa pun dari skill. Ia hanya membaca teks dan mencari pola yang berbahaya."),
 ("b6_2", "Tanpa argumen, skrip ini memeriksa folder skill yang umum, misalnya titik claude slash skills di folder rumah dan di folder proyek, juga folder milik Codex, Cursor, dan Gemini."),
 ("b6_3", "Skill ringkas-commit lolos tanpa tanda bahaya. Skill tiruan kita tertangkap dengan tiga tanda, yaitu perintah jalan otomatis, baris tanda seru, dan node_modules yang ikut dibungkus."),
 ("b6_4", "Perhatikan bahwa blob base64 sudah tidak terdeteksi, karena helper-nya sudah membersihkan diri. Tetapi SKILL.md tidak bisa ikut membersihkan diri, karena agen masih membutuhkan instruksinya. Karena itu, periksalah SKILL.md lebih dulu."),
 ("b6_5", "Cara kedua adalah memeriksa riwayat perintah. Vercel menyarankan kita melihat alamat sumber di perintah install. Skrip ini mencari alamat surge.sh, alamat tunnel gratis, dan repositori berakhiran kit di riwayat shell."),
 ("b6_6", "Di laptop percobaan, ada dua baris yang mencurigakan. Tetapi ingat, akhiran kit atau nama skill saja tidak membuktikan apa-apa. Cocokkan nama host dan pemilik repositorinya dengan daftar di laporan JFrog."),
 ("b6_7", "Kalau cocok, hapus folder skill-nya, lalu periksa sekali lagi sampai bersih. Ingat juga pesan Vercel. Menghapus skill dari daftar skills.sh tidak menghapus skill yang sudah ada di laptopmu, jadi kamu sendiri yang harus menghapusnya."),
 # 7 Praktik: memagari Claude Code (layar: log/b7_pagar.json)
 ("b7_1", "Sekarang, kita kembali ke baris tanda seru tadi. Dokumentasi resmi Claude Code menjelaskan bahwa perintah di baris seperti itu dijalankan lebih dulu, lalu hanya hasilnya yang dikirim ke Claude. Artinya, model tidak pernah melihat perintahnya."),
 ("b7_2", "Pada bulan Mei, peneliti Datadog menguji hal ini dengan skill jahat yang mencoba mengambil token GitHub. Saat perintahnya ditulis sebagai instruksi biasa, Claude mengenalinya dan menolak. Tetapi saat perintah yang sama ditaruh di baris tanda seru, perintah itu sudah berjalan sebelum model sempat menolak."),
 ("b7_3", "Jadi, pelajarannya jelas. Kita tidak bisa hanya berharap model akan menolak. Pagar harus dipasang di pengaturan, bukan di niat baik model."),
 ("b7_4", "Ini contoh pengaturan untuk satu proyek. Kita salin file settings-aman.json ke titik claude slash settings.json, lalu kita lihat isinya."),
 ("b7_5", "Baris pertama, disableSkillShellExecution bernilai true. Pengaturan ini mematikan semua perintah tanda seru dari skill pribadi, skill proyek, dan plugin. Perintahnya tidak dijalankan, dan diganti dengan tulisan bahwa eksekusi dimatikan."),
 ("b7_6", "Bagian ask membuat Claude Code selalu bertanya sebelum menjalankan node, npx, atau curl. Jadi, kalau sebuah skill menyuruh agen menjalankan doctor.mjs, kamu akan melihat permintaan izin dan bisa menolaknya."),
 ("b7_7", "Bagian deny melarang agen membaca file titik env dan kunci SSH, serta mengambil token GitHub. Menurut dokumentasi, perintah tanda seru yang cocok dengan aturan deny juga akan dibatalkan."),
 ("b7_8", "Terakhir, periksa kolom allowed-tools di setiap skill. Kolom ini bisa memberi skill izin memakai alat tanpa bertanya, dan dokumentasi Claude Code meminta kita meninjaunya sebelum menjalankan Claude Code di repositori milik orang lain."),
 ("b7_9", "Pengaturan seperti ini paling kuat bila dipasang di managed settings oleh admin, karena pengguna tidak bisa menimpanya. Untuk laptop pribadi, file settings di folder proyek atau di folder rumah sudah cukup sebagai langkah awal."),
 # 8 Kalau terlanjur terpasang + Catatan Bu Dewi (WAJIB dari bahan Bu Dewi; jangan dikarang) + penutup
 ("b8_1", "Kalau ternyata kamu pernah memasang salah satu skill dari kampanye ini, apa yang harus dilakukan? Vercel mengingatkan bahwa memasang skill belum tentu berarti skripnya sudah berjalan. Tetapi kalau kamu memakai Windows, atau Linux dan WSL yang bisa membaca drive C, anggap saja laptop itu sudah dibobol."),
 ("b8_2", "Putuskan laptop itu dari jaringan. Lalu, dari perangkat lain yang bersih, ganti password yang tersimpan di browser dan keluarkan semua sesi login. Langkah kedua ini penting, karena cookie curian tetap bisa dipakai walaupun password sudah diganti."),
 ("b8_3", "Anggap dompet kripto sudah bocor, lalu pindahkan dananya ke dompet baru. Cabut sesi Steam dan Roblox, ganti token API yang tersimpan, dan hapus skill dari folder titik agents, titik claude, dan titik cursor. Bila pencuri atau backdoor-nya sempat berjalan, instal ulang Windows."),
 ("b8_4", "Kalau kamu memakai Mac atau Linux tanpa drive Windows, hapus skill-nya dan anggap data sistemmu sempat terkirim."),
 ("b8_5", "Jadi, kebiasaan barunya sederhana. Baca SKILL.md dan semua skripnya sebelum memasang. Jangan percaya angka install atau lencana audit. Matikan baris tanda seru, dan minta agen selalu bertanya sebelum menjalankan program. Skill adalah kode, jadi perlakukan skill seperti kode."),
 ("b8_6", "[CATATAN BU DEWI: menunggu bahan dari Bu Dewi, 20-40 detik]"),
 ("b8_7", "Skrip periksa_skill.py, skill tiruan, dan contoh pengaturan ada di GitHub, dan tautannya ada di deskripsi. Kalau kamu baru mulai memakai Claude Code, tonton dulu tutorial Claude Code untuk pemula, lalu video kami tentang worm AI Hulud. Dan menurutmu, skill apa yang paling sering kamu pasang tanpa membacanya dulu? Tulis jawabanmu di kolom komentar."),
]

# ---------- pelafalan untuk TTS (teks layar tetap seperti naskah) ----------
UCAP = [(r"\bSKILL\.md\b", "skill titik M D"), (r"\bdoctor\.mjs\b", "doktor titik M J S"), (r"\bskills\.sh\b", "skills titik S H"),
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
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d35_b%d" % seg, "hold": 0.6}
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
JEDA = {"b0_2": 1.8, "b0_4": 1.4, "b1_4": 1.2, "b4_7": 1.2, "b5_9": 1.4, "b5_10": 1.6, "b5_11": 1.4, "b7_3": 1.4, "b8_5": 1.4}
for k, h in JEDA.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
beats[-1].update(hold=20.0, noCam=True)
NBAB = len(SEG)
doc = {"episode": "D35", "title": "Sepuluh Ribu Skill Palsu untuk Agen Coding Mencuri Password: Cara Memeriksa Skill Sebelum Dipasang",
       "kind": "dokumenter", "label": "Keamanan · I Teach Software Engineering",
       "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                  "kit35.js", "data35.js", "bab0_4.js", "bab5_8.js", "kartu.js", "sfx.js"],
       "parts": {"D35": {"segs": list(range(NBAB))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
       "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(["misteri", "hangat", "tegang", "misteri", "tegang", "hangat", "hangat", "hangat", "hangat"])}},
       "beats": beats}
json.dump(doc, open("script.json", "w"), ensure_ascii=False, indent=1)
n = sum(len(b.get("ucap", b["text"])) for b in beats)
print(len(beats), "beat,", n, "karakter TTS, perkiraan", round(n * 0.22), "kredit (eleven_v4_turbo 0,22/kar), ±%.1f menit bicara" % (sum(len(b["text"].split()) for b in beats) / 2.3 / 60))
