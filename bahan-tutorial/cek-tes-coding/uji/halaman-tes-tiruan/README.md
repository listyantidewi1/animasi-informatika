# Halaman tes tiruan (untuk edukasi)

Halaman ini meniru trik "perbaikan cepat" pada tes coding palsu: teks perintah yang **terlihat** (`npm run perbaiki-driver`) berbeda dengan yang **disalin** tombol "Salin perintah" (`curl ... | bash`).

Semuanya berjalan di komputermu sendiri dan tidak berbahaya. `perbaikan.sh` hanya menulis `halo.txt` dan mencetak peringatan.

```bash
cd bahan-tutorial/cek-tes-coding/uji/halaman-tes-tiruan
python3 -m http.server 8031 --bind 127.0.0.1
# buka http://127.0.0.1:8031/, klik "Salin perintah", lalu tempel di editor teks (bukan terminal) dan lihat isinya
```

Pelajaran: sebelum menempel perintah ke terminal, tempel dulu ke editor teks dan baca isinya.
