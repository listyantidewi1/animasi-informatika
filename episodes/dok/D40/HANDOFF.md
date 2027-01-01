# Serah terima D40 server yang terlupakan (ransomware Dukcapil + kode Gemini 4)

Status 1 Jan 2027 malam WIB: SELESAI, menunggu tinjauan Bu Dewi. Belum ada yang diunggah.

- Izin produksi: kartu Bu Dewi "Forgotten servers (Dukcapil+Gemini)", 1 Jan 2027 18.43 WIB (thread "Produce the forgotten servers hacking video").
- Naskah: Claude Doc https://claude.ai/artifact/LtVNVBr61YEVXGj3bzCYq9 (sama dengan `buat_script.py`).
- Hasil di Library `server-terlupakan/D40/`: video 13:47 1080p + .srt, Short 73 dtk + .srt (Bu Dewi unggah manual), thumbnail A/B, youtube.md, youtube_short.md, PDF daftar periksa.
- Gaya visual baru "denah gedung malam" (`kit40.js`), pembuka hitung mundur "enam belas hari". Narasi Pratama v4 Turbo (1.459 kredit + Short ±190).
- Lab bab 6 = keluaran asli `bahan-tutorial/cek-server-lupa/cek_server_lupa.py` pada server tiruan 127.0.0.1.
- PR harus di-merge sebelum tayang (deskripsi menautkan `bahan-tutorial/cek-server-lupa` di main).
- Layar akhir mulai sekitar 13:27 (separuh kanan kosong). AI use: Tidak. Kategori 28. Tanpa Catatan Bu Dewi.
- Setelah D33 tayang (Min 3 Jan), isi `[link D33]` di deskripsi.

Render ulang tanpa biaya ElevenLabs (narasi sudah ada di `suara_in/suara/`):
```
python3 episodes/_alat/timing.py dok/D40 && python3 episodes/_alat/voice.py dok/D40
python3 episodes/_alat/sfx_dok.py dok/D40 && python3 episodes/_alat/musik_dok.py dok/D40
python3 episodes/_alat/render.py dok/D40 --suara --seg=3   # satu bagian per proses, beri jeda ±20 dtk antarproses
python3 episodes/_alat/render.py dok/D40 --suara --lanjut  # gabung
python3 episodes/_alat/timing.py dok/D40/short && python3 episodes/_alat/voice.py dok/D40/short && python3 episodes/_alat/musik_dok.py dok/D40/short && python3 episodes/_alat/render_short.py dok/D40 --suara
python3 episodes/_alat/thumbnail_dok.py dok/D40 episodes/dok/D40/thumbnail.js   # menulis thumbnail.jpg; untuk B ganti nama jadi thumbnail_b.jpg
```
Catatan: `--lanjut` merender ulang setiap bagian yang lebih tua dari berkas bab mana pun; bila hanya satu bab yang berubah, `touch` bagian lain yang masih sah dulu.
