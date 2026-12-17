# Kurir Senja dari nol

Kode untuk video tutorial ketik-ikut **"Kurir Senja dari nol"** di kanal YouTube [I Teach Software Engineering](https://www.youtube.com/@iTeachSWE). Di video itu kita membangun game 3D kurir motor bebek dari folder kosong dengan **Three.js** dan **Vite**, tanpa game engine dan tanpa library fisika.

Setiap bab punya foldernya sendiri. Isi folder `bab-NN` adalah keadaan proyek **di akhir** bab itu, sama persis dengan yang diketik di video. Kalau kamu tertinggal, salin isi folder bab terakhir yang sudah selesai, lalu lanjutkan videonya dari bab berikutnya.

| Folder | Bab | Yang dibangun |
| --- | --- | --- |
| `bab-01` | Dunia 3D pertama | scene, camera, renderer, kotak berputar |
| `bab-02` | Langit senja | Sky, matahari, environment map (PMREM) |
| `bab-03` | Kota dari seed | angka acak ber-seed, blok, ruko dengan InstancedMesh |
| `bab-04` | Rumah, toko, dan lampu jalan | rumah, 7 toko, lampu jalan, polisi tidur |
| `bab-05` | Fisika motor | bicycle model, lingkaran gesek, sudut slip, langkah fisika tetap 120 per detik, uji Vitest |
| `bab-06` | Model motor dan kamera | model glTF motor dan helm, kamera pengejar |
| `bab-07` | Suspensi, miring, dan jatuh | pegas-peredam, perpindahan beban, sudut miring, jatuh, mundur |
| `bab-08` | Tabrakan | tiga lingkaran lawan kotak dan tiang |
| `bab-09` | Pesanan dan paket rapuh | misi ambil-antar, guncangan dalam satuan g, HUD |
| `bab-10` | Lalu lintas | lampu lalu lintas 22 detik, mobil, denda |
| `bab-11` | Malam dan hujan | siklus senja-malam, genangan cahaya, hujan, jalan licin |
| `bab-12` | Main di HP dan rilis | tombol sentuh untuk HP, build rilis |

## Menjalankan

Butuh [Node.js](https://nodejs.org) versi LTS.

1. Salin satu folder bab (misalnya `bab-12`) ke laptopmu, lalu buka foldernya di terminal.
2. Unduh [aset-kurir-senja.zip](https://github.com/listyantidewi1/animasi-informatika/raw/main/bahan-tutorial/kurir-senja-dari-nol/aset-kurir-senja.zip), lalu ekstrak ke dalam folder itu, sehingga ada folder `public/tekstur` dan `public/model`.
3. Jalankan:

```bash
npm install
npm run dev
```

4. Buka alamat `localhost` yang ditampilkan Vite. Untuk mencoba di HP, sambungkan HP ke Wi-Fi yang sama, lalu buka alamat `Network`.

Perintah lain: `npm test` menjalankan uji fisika (mulai bab 5), `npm run build` membuat versi rilis di folder `dist`.

Kontrol: W/S atau panah atas/bawah untuk gas dan rem, A/D atau panah kiri/kanan untuk setir, R untuk mundur (mulai bab 7), N untuk malam, H untuk hujan (bab 11). Di HP: tombol sentuh di layar (bab 12).

## Versi lengkap

Tutorial ini membangun **versi inti** sekitar 1.200 baris. Versi lengkap Kota Senja (pejalan kaki, ojek online, gerobak, kucing oren, Gang Melati, suara) ada di folder [`../kurir-senja`](../kurir-senja) dan dibedah di video "Bedah Game 3D Kurir Senja".

## Kredit dan lisensi aset

- Tekstur dari [Poly Haven](https://polyhaven.com) dengan lisensi CC0: Asphalt 02 dan White Plaster Rough 01 karya Rob Tuytel, Interlocking Concrete Pavers karya Amal Kumar.
- Model motor bebek dan helm dibuat untuk film animasi "Paket Terakhir Malam Ini" (repo [listyantidewi1/paket-terakhir](https://github.com/listyantidewi1/paket-terakhir)).
- Kode dirancang bersama Claude (AI), lalu diperiksa dan diuji. Beberapa kesalahan AI yang kami temukan dibahas di segmen "Cek kerjaan AI" di video.
