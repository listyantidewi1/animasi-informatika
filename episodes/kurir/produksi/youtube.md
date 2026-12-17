# YouTube: Tutorial ketik-ikut "Kurir Senja dari nol"

## Pengaturan unggah (wajib)
- Penonton: **Tidak, video ini tidak dibuat untuk anak-anak**.
- Konten diubah atau sintetis (AI use): **Tidak dicentang** (rekaman layar VS Code, rekaman game buatan sendiri, dan animasi yang digambar dengan kode; aturan Bu Dewi 17 Des). Baris keterbukaan tetap ada di deskripsi.
- Thumbnail: `thumbnail.jpg` (game yang sedang dibangun + kode di VS Code, tagline kecil "Jangan Langsung Percaya Hasil AI"). Berbeda dari thumbnail D24 supaya tidak tampak bertemplat.
- Layar akhir: 20 detik terakhir (mulai sekitar 1:20:09). Saran: video D24 "Bedah Game 3D Kurir Senja" (cara kerja versi lengkap) dan playlist tutorial, plus tombol subscribe.
- "Catatan Bu Dewi" belum ada di video ini karena belum ada bahan dari Ibu. Kalau Ibu ingin, rekaman suara Ibu 20-40 detik bisa disisipkan sebelum bagian penutup Bab 12.
- Jangan unggah di hari yang sama dengan D24 atau video panjang lain (pedoman anti-demonetisasi). Saran urutan: D24 dulu, tutorial ini sehari atau dua hari sesudahnya, karena D24 menjanjikan tutorial ini.
- Sebelum unggah, PR GitHub tutorial ini harus sudah di-merge ke main. Kalau belum, tautan kode per bab dan aset-kurir-senja.zip (di video dan deskripsi) masih 404.
- Video ini panjang (1:20:29). Kartu "Titik jeda" dan cap waktu per bab sudah ada; mohon pastikan bab muncul otomatis di YouTube (cap waktu pertama 00:00 sudah benar).

## Judul
Cara Membuat Game 3D dari Nol Pake Claude: Ketik Bareng Kode Game Motor Kurir Senja

## Alternatif judul (Test & compare)
Kata kunci tersimpan dari riset vidIQ 17 Des: "cara membuat game pake claude" (±9.700 pencarian/bulan), "cara membuat game" (±69.000/bulan, kompetisi rendah), "dari nol". Kredit vidIQ habis, jadi judul ini belum diskor.
- A (utama): Cara Membuat Game 3D dari Nol Pake Claude: Ketik Bareng Kode Game Motor Kurir Senja
- B: Cara Membuat Game dari Nol dengan Three.js: Kode Rancangan Claude yang Kita Ketik dan Uji Sendiri
- C: Tutorial Membuat Game 3D di Browser dari Folder Kosong: Kurir Senja, Motor dengan Fisika Sungguhan

Judul A jujur terhadap isi: kode dirancang bersama Claude, lalu di video kita mengetiknya sendiri, mengujinya dengan Vitest, dan memperbaiki enam kesalahan AI. Semua judul di bawah 100 karakter.

## Deskripsi
Motor bebek ini terasa berat saat menarik gas, miring saat berbelok, tergelincir di jalan basah, dan telur di boksnya bisa pecah kalau kamu melindas polisi tidur terlalu kencang. Di video ini kita membangun game 3D Kurir Senja dari folder kosong dengan Three.js dan Vite, baris demi baris, sehingga kamu bisa menjeda video dan mengetiknya sendiri di laptopmu. Kode game ini dirancang bersama Claude, lalu kita uji sendiri: ada enam segmen "Cek kerjaan AI" yang menunjukkan kesalahan AI yang kami temukan, misalnya motor yang langsung jatuh saat belok penuh di atas 66 km/jam dan mobil yang macet selamanya di perempatan.

Yang kamu pelajari: scene, camera, dan renderer; langit senja dan environment map; kota dari angka acak ber-seed dan InstancedMesh; fisika motor (bicycle model, lingkaran gesek, sudut slip, langkah fisika tetap 120 kali per detik) yang diuji dengan Vitest; model glTF dan kamera pengejar; suspensi dan sudut miring; tabrakan lingkaran lawan kotak; misi antar dengan paket rapuh; lampu lalu lintas; malam dan hujan; serta tombol sentuh untuk HP.

Kode setiap bab (salin folder bab terakhir kalau kamu tertinggal):
https://github.com/listyantidewi1/animasi-informatika/tree/main/bahan-tutorial/kurir-senja-dari-nol

Aset game (tekstur dan model, ekstrak ke folder proyek):
https://github.com/listyantidewi1/animasi-informatika/raw/main/bahan-tutorial/kurir-senja-dari-nol/aset-kurir-senja.zip

Yang perlu dipasang: Node.js versi LTS (nodejs.org) dan VS Code (code.visualstudio.com).

Bab:
00:00 Pembuka
02:04 Persiapan: Node.js, VS Code, dan folder proyek
04:36 Bab 1: Dunia 3D pertama
07:40 Bab 2: Langit senja
10:11 Bab 3: Kota dari seed
17:58 Bab 4: Rumah, toko, dan lampu jalan
24:57 Bab 5: Fisika motor
35:50 Bab 6: Model motor dan kamera
41:04 Bab 7: Suspensi, miring, dan jatuh
46:58 Bab 8: Tabrakan
50:42 Bab 9: Pesanan dan paket rapuh
1:02:02 Bab 10: Lalu lintas
1:10:17 Bab 11: Malam dan hujan
1:17:05 Bab 12: Main di HP dan rilis

Ingin tahu cara kerja versi lengkapnya (pejalan kaki, ojek online, kucing oren, Gang Melati, suara)? Tonton video bedah game Kurir Senja di kanal ini.

Kredit aset: tekstur aspal, paving, dan plester dari Poly Haven (CC0; Rob Tuytel, Amal Kumar). Model motor bebek dan helm dari film animasi "Paket Terakhir Malam Ini" buatan kami sendiri di Blender.

Keterbukaan: kode game ini dirancang dengan bantuan Claude buatan Anthropic, lalu diperiksa dan diuji. Narasi memakai suara sintetis ElevenLabs; naskah, riset, dan pemeriksaan oleh Bu Dewi. Animasi dibuat dengan kode oleh I Teach Software Engineering.

Subscribe: https://www.youtube.com/@iTeachSWE

#threejs #gamedev #javascript

## Tag
cara membuat game, cara membuat game pake claude, cara membuat game 3d, cara membuat game dari nol, cara membuat game dengan ai, tutorial three.js, three.js bahasa indonesia, threejs tutorial, membuat game javascript, membuat game di browser, vite, vitest, game physics, fisika game, bicycle model, friction circle, collision detection, instancedmesh, gltf, webgl, tutorial ketik bareng, coding bareng, kurir senja, i teach software engineering

## Komentar tersemat
Sudah sampai bab berapa? Tulis nomor babmu di komentar. Kalau ada error yang tidak hilang, tempel pesan error dari Console browser (F12) beserta nomor babnya, supaya kita bisa mencarinya bersama. Tantangan dari Bab 12: barang pesanan baru apa yang kamu tambahkan ke paket.js?

---

# Short: AI Bilang Motor Ini Berhenti 8 Meter dari 40 km/jam. Benarkah?

- Berkas: `Short_Cek_Rem_AI.mp4` (43 detik, vertikal 1080x1920), dari narasi Bab 5 (tanpa kredit suara baru).
- Judul: AI Bilang Motor Ini Berhenti 8 Meter dari 40 km/jam. Kita Uji Sendiri dengan Vitest #shorts
- Deskripsi: Saat merancang fisika game Kurir Senja, Claude menyebut jarak rem motor dari 40 km/jam sekitar 8 meter. Klaim seperti ini jangan langsung dipercaya, jadi kita mengujinya dengan Vitest. Tutorial lengkap membangun game 3D ini dari folder kosong ada di kanal ini. Narasi memakai suara sintetis ElevenLabs; naskah dan pemeriksaan oleh Bu Dewi. #threejs #gamedev #javascript
- Related video: tutorial ketik-ikut "Kurir Senja dari nol" (setelah tayang).
