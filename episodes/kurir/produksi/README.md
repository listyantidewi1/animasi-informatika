# Tutorial ketik-ikut "Kurir Senja dari nol"

Video 1:20:29 (pembuka, persiapan, 12 bab) yang membangun versi inti game Kurir Senja dari folder kosong.
Kode tiap bab untuk penonton: `bahan-tutorial/kurir-senja-dari-nol/bab-01` sampai `bab-12` (+ `aset-kurir-senja.zip`).

## Alur per bagian (P0, P1, B01..B12)
1. `naskah.py` (sumber naskah) -> `alat/naskah_json.py` -> `alat/suara.py EP --waktu` (Cahaya, eleven_v4_turbo).
2. `alat/rekam_bab.py EP`: VS Code (code-server) di Xvfb mengetik langkah dari `alat/langkah.py`; di akhir isi file dibandingkan dengan salinan bab di GitHub.
3. `alat/pasca.py EP/rek EP/rek_cam.mp4`: zoom ke baris yang diketik + label alamat GitHub.
4. Cuplikan game: skenario `klip/sken/<k>.json` -> `alat/klip.js` (jam maya dihentikan dengan `clock.pauseAt`, HMR Vite dimatikan).
5. `alat/gen_spec.py EP` -> `alat/rakit.py EP` (adegan dari `alat/web/kurir.js`) -> `EP/<NAMA>.mp4` + `.srt`.
6. `alat/gabung.py akhir/Kurir_Senja_dari_Nol_gabung.mp4` -> video + `.srt` + daftar bab; lalu dikompres (x264 veryfast crf 23).

Lain-lain: `alat/short.py` (Short dari narasi Bab 5), `alat/thumbnail.py`, `alat/isi_youtube.py` (`youtube_template.md` -> `youtube.md`).
Video (`*.mp4`, `*.mkv`) tidak di-commit; ada di Library `game-dari-nol/kurir/tutorial/`.
