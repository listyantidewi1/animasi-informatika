# YouTube: D27 Apakah AI Sudah Membobol Kunci Bitcoin? Begini Cara Kerja Kunci Itu, dan Apa yang Sebenarnya Terjadi

## Pengaturan unggah (wajib)
- Penonton: **Tidak, video ini tidak dibuat untuk anak-anak**.
- Konten diubah atau sintetis (AI use): **Tidak** (animasi digambar dengan kode dan rekaman terminal; narasi ElevenLabs tidak membuat video ini wajib berlabel, sesuai pedoman 17 Des).
- Kategori: Sains & Teknologi (28).
- Semua layar digambar dengan kode (gaya baru "brankas dan jam dinding", transisi bab berupa jarum jam yang berputar), tanpa logo dan tanpa tangkapan layar situs perusahaan. Nama OpenAI, Anthropic, Ethereum Foundation, Blockstream, Binance, dan Tornado Cash hanya ditulis sebagai teks. Tokoh nyata (Kaiyi Zhang, Justin Drake, Tim Ruffing, Eike Kiltz, Matt Corallo) tidak digambar; nama dan kutipan mereka selalu disertai sumber.
- Terminal di bab 2 menampilkan keluaran asli dari percobaan kami pada 18 Des 2026 (rho.py, kurva 32 sampai 44 bit, kunci 40 bit ketemu dalam 7,36 detik). Layar webinar di bab 6 dan potongan kode Lean di bab 5 adalah ilustrasi yang ditandai "(ilustrasi)" atau "(diringkas)".
- Layar akhir: 20 detik terakhir (mulai sekitar 21:38, durasi total sekitar 21:58). Saran: video Hipotesis Riemann oleh AI (D07) dan "Apa Itu Lean 4?" (L01), plus tombol subscribe.
- Thumbnail: `thumbnail.jpg` ("AI MEMBOBOL KUNCI BITCOIN?").
- Video ini memuat kabar 30 Nov sampai 17 Des 2026 yang masih bergerak (serangan Ethereum Foundation belum dirilis, makalah Zhang belum ditinjau). Bila diunggah lebih dari seminggu setelah 18 Des, cek dulu kabar terbaru, lalu tambahkan catatan pembaruan di deskripsi.
- Bukan saran investasi. Video tidak menyebut harga beli atau jual.
- Tidak ada bagian "Catatan Bu Dewi" di video ini.

## Judul
Apakah AI Sudah Membobol Kunci Bitcoin? Begini Cara Kerja Kunci Itu, dan Apa yang Sebenarnya Terjadi

## Alternatif judul untuk A/B testing (Test & compare di YouTube Studio)
- A (utama): Apakah AI Sudah Membobol Kunci Bitcoin? Begini Cara Kerja Kunci Itu, dan Apa yang Sebenarnya Terjadi
- B: Makalah yang Ditulis AI Mengklaim Bisa Membuka Kunci Bitcoin. Kami Mencoba Membobol Versi Kecilnya
- C: Bitcoin Aman atau Tidak? AI Menemukan Celah di Matematika Kurva Eliptik

A menjawab pertanyaan yang sedang ramai dicari ("apakah bitcoin aman") sambil menjanjikan penjelasan cara kerja, B menonjolkan percobaan kami sendiri dan sisi "makalah ditulis AI", dan C paling pendek untuk penonton yang mencari kata "bitcoin aman". Ketiganya kalimat lengkap, paling banyak 100 karakter (judul A semula 104 karakter, "Baru Saja" diganti "Sudah"), dan tidak membocorkan kesimpulan.

## Deskripsi
Pada pertengahan Desember 2026, sebuah pracetak yang sebagian besar ditulis oleh AI mengklaim cara baru untuk menyerang matematika kurva eliptik, matematika yang menjaga kunci Bitcoin, Ethereum, HTTPS, dan WhatsApp. Tak lama kemudian, peneliti Ethereum Foundation menyebut ada serangan yang "jauh lebih dahsyat" tetapi belum dirilis. Pasar panik. Di video ini kami menjelaskan cara kerja kunci Bitcoin dengan jam dinding, mencoba sendiri membobol versi kecilnya di laptop, lalu memilah klaim demi klaim: mana yang terbukti, mana yang klaim serius, dan mana yang belum bisa diperiksa siapa pun.

Kode percobaan (rho.py, cari_kurva.py, kurva.json, lisensi MIT):
https://github.com/listyantidewi1/animasi-informatika/tree/main/bahan-tutorial/kunci-bitcoin-mini

Bab:
0:00 Pembuka
1:20 Kunci Bitcoin dengan jam dinding
3:57 Mencoba membobol kurva mini
7:14 Tiga minggu yang membuat pasar panik
10:09 Apa yang sebenarnya diklaim makalah AI
13:39 Lolos Lean belum tentu dipahami
16:23 Serangan yang belum dirilis
18:13 Apa artinya bagi kita

Catatan uji: percobaan dilakukan pada 18 Desember 2026 di satu mesin uji dengan Python murni (Pollard rho dengan 20 langkah acak dan deteksi siklus kura-kura dan kelinci) pada kurva y² = x³ + 7, persamaan yang sama dengan kurva Bitcoin, tetapi berukuran 24 sampai 44 bit. Kunci 40 bit ketemu dalam 7,36 detik setelah sekitar 4,27 juta lompatan. Angka 64, 80, 128, dan 256 bit adalah perkiraan dari kecepatan yang sama (sekitar 1,72 mikrodetik per lompatan), bukan hasil percobaan. Kurva dicari dengan cypari2.

Angka 2¹⁵¹ adalah perkiraan Kaiyi Zhang sendiri untuk kunci 256 bit. Perbaikan konstanta dari kelompok lain (Kiltz di Bochum, trik GLV) masih berupa tanggapan awal dan belum ditinjau, jadi video hanya menampilkannya sebagai pertanyaan "di bawah 2¹²⁸?".

Semua fakta dicek 18 Desember 2026. Serangan yang disebut Ethereum Foundation belum dirilis, dan pernyataan bersama OpenAI dan Anthropic tanggal 5 Desember tidak menyebut algoritmanya, jadi keduanya diperlakukan sebagai klaim yang belum bisa diperiksa. Waspadai penipuan yang memakai kabar ini untuk meminta kamu "memindahkan dana darurat" atau memasukkan seed phrase. Video ini bukan saran investasi.

Keterbukaan: video ini dibuat dengan bantuan Claude buatan Anthropic (riset, pengujian, dan animasi). Anthropic juga salah satu pihak yang dibahas di video; kami memperlakukan pernyataannya sama seperti pernyataan pihak lain, yaitu sebagai klaim yang perlu bukti. Naskah diperiksa faktanya oleh manusia. Narasi memakai suara sintetis ElevenLabs; naskah, riset, dan pemeriksaan oleh Bu Dewi. Animasi, musik, dan efek suara dibuat dengan kode oleh I Teach Software Engineering.

Subscribe: https://www.youtube.com/@iTeachSWE

Sumber:
- Pracetak Kaiyi Zhang, "Elliptic Curve Discrete Logarithms in L[1/2] Time" (16 Des 2026): https://github.com/kzoacn/math/tree/main/preprints/Elliptic-Curve-Discrete-Logarithms-in-L-half-Time-December-16-2026
- Implicator, Kaiyi Zhang memakai GPT-6.3: https://www.implicator.ai/tsinghua-mathematician-kaiyi-zhang-says-he-used-gpt-6-3/
- IBTimes, serangan kunci Bitcoin oleh AI: https://mx.ibtimes.com/zhang-ai-bitcoin-key-attack-6243
- The Block, klaim teoretis tetapi tidak praktis (16 Des 2026): https://www.theblock.co/news/ecosystems/2026-12-16-ai-generated-research-claims-new-theoretical-advance-in-breaking-cryptography-used-by-bitcoin-but-method-remains-impractical-455792
- The Block, Justin Drake dan serangan yang lebih dahsyat (17 Des 2026): https://www.theblock.co/news/ecosystems/2026-12-17-ethereum-foundation-researchers-found-a-much-more-devastating-attack-on-elliptic-curve-cryptography-justin-drake-says-455926
- Blockhead (18 Des 2026): https://www.blockhead.co/2026/12/18/ethereum-researchers-claim-worse-curve-attack-as-bitcoin-drops-tripwire/
- Cloud Security Alliance, catatan riset kriptanalisis ECC yang ditulis AI: https://labs.cloudsecurityalliance.org/research/csa-research-note-ai-authored-ecc-cryptanalysis-trust-shock
- TechCrunch, pernyataan bersama OpenAI dan Anthropic (5 Des 2026): https://techcrunch.com/2026/12/05/openai-and-anthropic-say-newfound-cryptography-vulnerabilities-arent-an-immediate-threat/
- BleepingComputer: https://www.bleepingcomputer.com/news/security/anthropic-openai-confirm-flaws-in-cryptography-securing-the-internet/

#bitcoin #kriptografi #keamanansiber

## Tag
apakah bitcoin aman, bitcoin aman, kunci bitcoin, AI bobol bitcoin, kriptografi kurva eliptik, elliptic curve cryptography, ECDLP, secp256k1, pollard rho, kaiyi zhang, justin drake, ethereum foundation, lean 4, post quantum cryptography, kriptografi pasca kuantum, keamanan siber indonesia, private key bitcoin, belajar kriptografi, python kriptografi, i teach software engineering

## Komentar tersemat
Menurut kamu, klaim mana yang paling perlu dibuktikan lebih dulu: makalah yang ditulis AI, serangan Ethereum Foundation yang belum dirilis, atau pernyataan bersama OpenAI dan Anthropic? Kalau mencoba rho.py di laptop sendiri, tulis berapa detik kunci 40 bit ketemu di mesinmu. Ingat: jangan pernah menempelkan seed phrase atau private key asli di mana pun, termasuk di komentar.
