# Kurir Senja

Game 3D kurir motor bebek yang berjalan langsung di browser, dibuat dari nol dengan **Three.js** tanpa game engine dan tanpa library fisika. Game ini dibedah di video kanal YouTube [I Teach Software Engineering](https://www.youtube.com/@iTeachSWE): fisika motor (bicycle model, friction circle, langkah tetap 120 kali per detik), paket rapuh yang diukur dalam satuan g, tabrakan lingkaran lawan kotak, lalu lintas, pejalan kaki, dan kucing oren dengan finite state machine.

Mas Adit mengambil pesanan di toko yang sesuai (Nasi Goreng Mas Yanto, Toko Telur Makmur, Kedai Kopi Senja, dan lain-lain), lalu mengantarkannya ke rumah warga di Kota Senja sebelum shift berakhir.

## Cara menjalankan

File `.glb.txt` dan tekstur dimuat lewat `fetch`, jadi game harus dibuka lewat server lokal, bukan dengan klik dua kali.

```bash
# unduh hanya folder ini
git clone --depth 1 --filter=blob:none --sparse https://github.com/listyantidewi1/animasi-informatika.git
cd animasi-informatika
git sparse-checkout set bahan-tutorial/kurir-senja
cd bahan-tutorial/kurir-senja

# jalankan server lokal (Python 3)
python3 -m http.server 8000
```

Buka `http://localhost:8000/kurir-senja.html` di Chrome, Edge, atau Firefox. Three.js dimuat dari CDN jsDelivr, jadi perlu koneksi internet saat pertama kali dibuka.

Kontrol keyboard: W/panah atas = gas, S/panah bawah = rem, A/D = belok, R (tahan) = mundur didorong kaki. Di HP ada tombol sentuh, tombol layar penuh, jeda, dan sembunyikan HUD.

## Isi folder

| File | Isi |
|---|---|
| `kurir-senja.html` | seluruh kode game dalam satu file (HTML, CSS, JavaScript) |
| `motor_bebek.glb`, `helm.glb` | model 3D dari film Blender "Paket Terakhir Malam Ini" (glTF) |
| `motor_bebek.glb.txt`, `helm.glb.txt` | model yang sama dalam bentuk teks base64 (yang dimuat oleh game) |
| `aspal_*.jpg`, `paving_*.jpg`, `plester_*.jpg` | tekstur warna, normal, dan kekasaran |

## Kredit dan lisensi aset

- Tekstur dari [Poly Haven](https://polyhaven.com) dengan lisensi CC0: Asphalt 02 dan White Plaster Rough 01 karya Rob Tuytel, Interlocking Concrete Pavers karya Amal Kumar.
- Model motor bebek dan helm dibuat untuk film animasi "Paket Terakhir Malam Ini" (repo [listyantidewi1/paket-terakhir](https://github.com/listyantidewi1/paket-terakhir)).
- Kota, fasad ruko, langit, pejalan kaki, dan semua suara dibuat dengan kode.

Kode game ditulis bersama Claude (Anthropic) dan diaudit oleh beberapa agen AI, lalu diarahkan dan diperiksa oleh Bu Dewi.
