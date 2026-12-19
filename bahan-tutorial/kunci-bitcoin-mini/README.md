# Membobol versi mini kunci Bitcoin (Pollard rho, Python murni)

Kode percobaan dari video **"Apakah AI Baru Saja Membobol Kunci Bitcoin? Begini Cara Kerja Kunci Itu, dan Apa yang Sebenarnya Terjadi"** (D27) di kanal YouTube [I Teach Software Engineering](https://www.youtube.com/@iTeachSWE).

Kunci Bitcoin dijaga oleh kurva eliptik secp256k1, yaitu persamaan `y² = x³ + 7` yang dihitung "modulo p" (seperti jam dinding yang angkanya berputar kembali ke nol). Kunci publik adalah titik `Q = k × G`, dan kunci rahasianya adalah angka `k`. Mencari `k` dari `Q` disebut **logaritma diskret kurva eliptik** (ECDLP).

Di folder ini kami memakai persamaan yang sama, tetapi dengan `p` yang jauh lebih kecil (24 sampai 56 bit, bukan 256 bit), supaya kita bisa melihat sendiri seberapa cepat waktu pembobolan membengkak setiap kali kunci bertambah beberapa bit.

| File | Isi |
|---|---|
| `rho.py` | Algoritma **Pollard rho** dengan 20 "langkah acak" tetap dan deteksi siklus kura-kura dan kelinci. Python murni, tanpa pustaka tambahan. |
| `kurva.json` | Kurva `y² = x³ + 7` berorde prima untuk 16, 20, 24, ..., 56 bit (nilai `p`, banyak titik `n`, dan titik awal `G`). Ini kurva yang dipakai di video. |
| `cari_kurva.py` | Skrip yang membuat `kurva.json`. Butuh `cypari2` (PARI/GP). Kamu tidak perlu menjalankannya untuk mencoba `rho.py`. |

## Cara menjalankan

Butuh Python 3.8 atau lebih baru (fungsi `pow(x, -1, n)`). Buka terminal di folder ini, lalu jalankan:

```bash
python3 rho.py 24 28 32 36 40
```

Setiap angka adalah ukuran kurva dalam bit. Untuk tiap ukuran, skrip memilih kunci rahasia (tetap, supaya hasilnya bisa diulang), menghitung kunci publiknya, lalu mencoba menemukan kunci rahasia itu hanya dari kunci publik. Kolom `benar=True` artinya kunci yang ditemukan sama dengan kunci rahasia aslinya.

Windows: ganti `python3` dengan `python` atau `py`.

## Hasil kami (18 Desember 2026, satu mesin uji)

```
32 bit: kunci=332524004 benar=True lompatan=173,562 waktu=0.26 dtk
36 bit: kunci=1411758003 benar=True lompatan=1,103,292 waktu=1.82 dtk
40 bit: kunci=637624860619 benar=True lompatan=4,273,416 waktu=7.36 dtk
44 bit: kunci=9150034988713 benar=True lompatan=10,775,940 waktu=20.62 dtk
```

Kurva 24 bit selesai dalam 0,01 detik dan 28 bit dalam 0,04 detik. Waktu di laptopmu akan berbeda, dan banyaknya lompatan bisa naik turun karena Pollard rho adalah algoritma acak. Rata-ratanya sekitar akar dari banyak titik, jadi setiap tambahan 2 bit kira-kira menggandakan waktunya.

Dengan kecepatan kami (sekitar 1,72 mikrodetik per lompatan), perkiraan kasarnya:

| Ukuran kunci | Perkiraan waktu |
|---|---|
| 64 bit | sekitar 5,4 jam |
| 80 bit | sekitar 2 bulan |
| 128 bit | sekitar 2,7 juta tahun |
| 256 bit (Bitcoin) | sekitar 5 × 10²⁵ tahun |

Angka-angka di tabel ini adalah **perkiraan dari kecepatan yang sama, bukan hasil percobaan**. Program yang ditulis dalam C atau berjalan di GPU bisa jutaan kali lebih cepat, tetapi untuk 256 bit hasilnya tetap jauh melebihi umur alam semesta.

## Mencoba ukuran yang lebih besar

`python3 rho.py 48` butuh sekitar satu menit lebih, `52` sekitar lima menit, dan `56` bisa dua puluh menit atau lebih. Hentikan dengan `Ctrl+C` kalau terlalu lama.

## Membuat kurva sendiri (opsional)

```bash
pip install cypari2
python3 cari_kurva.py
```

Skrip ini mencari bilangan prima `p` untuk tiap ukuran bit, lalu memastikan banyak titik di kurva juga bilangan prima (seperti secp256k1). Titik `G` diambil acak oleh PARI, jadi `kurva.json` yang baru bisa berbeda dari milik kami. Simpan salinan `kurva.json` asli kalau ingin hasilnya sama dengan video.

## Peringatan

- Kode ini hanya untuk belajar. Ia tidak bisa dan tidak dimaksudkan untuk membobol kunci sungguhan.
- Jangan pernah menempelkan seed phrase atau private key asli ke program, situs, atau komentar mana pun.
- Waspadai penipuan yang memakai kabar "kunci Bitcoin dibobol AI" untuk meminta kamu memindahkan dana darurat.

Lisensi: MIT (lihat `LICENSE`).
