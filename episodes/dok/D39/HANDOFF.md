# Serah terima D39 Umber Finch (pemeriksaan tersembunyi di Claude Desktop)

Status 1 Jan 2027 08.15 WIB: SELESAI, menunggu tinjauan Bu Dewi. Belum ada yang diunggah.

- Izin produksi: kartu Bu Dewi "Lanjut produksi D39", 1 Jan 2027 06.32 WIB.
- Hasil di Library `umber-finch/D39/`: video 12:50 1080p + .srt, Short 74 dtk + .srt (Bu Dewi unggah manual), thumbnail A/B, youtube.md, youtube_short.md, PDF daftar periksa.
- Pelacak: episodes/D39 (urut 625, ep_status siap, up semua false) + yt/D39.
- PR #82 harus di-merge sebelum tayang (deskripsi menautkan `bahan-tutorial/cek-aplikasi-desktop` di main).
- Layar akhir mulai sekitar 12:29 (separuh kanan kosong). AI use: Tidak. Kategori 28. Tanpa Catatan Bu Dewi.

Render ulang tanpa biaya ElevenLabs (narasi sudah ada di `suara_in/suara/`):
```
python3 episodes/_alat/timing.py dok/D39 && python3 episodes/_alat/voice.py dok/D39
python3 episodes/_alat/sfx_dok.py dok/D39 && python3 episodes/_alat/musik_dok.py dok/D39
python3 episodes/_alat/render.py dok/D39 --suara --seg=3   # satu bagian per proses, beri jeda ±25 dtk antarproses
python3 episodes/_alat/render.py dok/D39 --suara --lanjut  # gabung
python3 episodes/_alat/voice.py dok/D39/short && python3 episodes/_alat/musik_dok.py dok/D39/short && python3 episodes/_alat/render_short.py dok/D39 --suara
```
Catatan: `--lanjut` merender ulang setiap bagian yang lebih tua dari berkas bab mana pun; bila hanya satu bab yang berubah, `touch` bagian lain yang masih sah dulu.
