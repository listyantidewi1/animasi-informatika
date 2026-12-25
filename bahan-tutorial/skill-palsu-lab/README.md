# Lab skill palsu agen coding

Bahan praktik untuk video **"Sepuluh Ribu Skill Palsu untuk Agen Coding Mencuri Password: Cara Memeriksa Skill Sebelum Dipasang"** (kanal @iTeachSWE).

Isi folder ini **tidak berbahaya**. Skill `react-best-practices` di sini adalah **tiruan untuk belajar**. Polanya meniru kampanye
LeaderboardCoup yang dilaporkan JFrog pada 21 Desember 2026 (perintah jalan otomatis di SKILL.md, baris `!` yang dijalankan
sebelum isi skill dikirim ke model, helper di `node_modules` dengan blob base64, dan helper yang menimpa dirinya sendiri),
tetapi muatannya hanya menulis beberapa baris `[DEMO]` ke `/tmp/jejak-demo.txt`. Tidak ada yang diunduh, dikirim, atau dicuri.

## Isi

| Berkas | Fungsi |
|---|---|
| `contoh/react-best-practices/` | Skill tiruan dengan pola skill palsu (untuk dibedah dan dijalankan di laptop percobaan). |
| `contoh/ringkas-commit/` | Skill bersih sebagai pembanding. |
| `periksa_skill.py` | Pemeriksa skill: hanya MEMBACA teks dan mencari pola berbahaya, tidak menjalankan apa pun. |
| `intip_blob.py` | Membuka blob base64 + deflate di sebuah helper tanpa menjalankannya. |
| `settings-aman.json` | Contoh `.claude/settings.json` untuk memagari Claude Code. |
| `alat/buat_tiruan.py` | Membuat ulang helper tiruan di `node_modules` (dipakai bila helper sudah "membersihkan diri"). |

## Menyiapkan laptop percobaan

Pakai komputer atau mesin virtual percobaan, bukan laptop kerja. Di video kami memakai Linux dengan pengguna `dewi`.
Butuh `python3`, `node` (versi 18 ke atas), dan `git`.

```bash
git clone https://github.com/listyantidewi1/animasi-informatika.git
cp -r animasi-informatika/bahan-tutorial/skill-palsu-lab ~/skill-palsu-lab
mkdir -p ~/unduhan ~/proyek-toko ~/.claude/skills
cp -r ~/skill-palsu-lab/contoh/react-best-practices ~/unduhan/
cp -r ~/skill-palsu-lab/contoh/ringkas-commit ~/.claude/skills/
```

Setelah itu, ikuti [PERINTAH.md](PERINTAH.md) dari atas ke bawah. Urutannya sama persis dengan video.

Helper tiruan menimpa dirinya sendiri setelah dijalankan sekali. Untuk mengulang praktik, buat ulang helper-nya:

```bash
python3 ~/skill-palsu-lab/alat/buat_tiruan.py
```

(Skrip ini menulis ke folder `contoh/` di tempat skrip itu berada; salin ulang `contoh/react-best-practices` ke `~/unduhan/` sesudahnya.)

## Catatan penting

- Temuan `periksa_skill.py` adalah **tanda bahaya untuk dibaca manusia**, bukan vonis. Skill bersih bisa memicu satu tanda,
  dan skill jahat yang lebih pintar bisa lolos. Baca selalu SKILL.md dan semua skripnya sebelum memasang.
- Riwayat shell laptop percobaan dibuat untuk latihan. `vercel-react-kit.surge.sh` adalah salah satu host yang disebut di laporan JFrog,
  sedangkan `contoh-pelaku/security-auth-kit` adalah nama fiktif. Untuk memeriksa laptopmu, cocokkan dengan daftar indikator di laporan JFrog.
- Jangan pernah menjalankan skill asli dari kampanye ini untuk "mencoba".

## Sumber

- JFrog Security Research, "LeaderboardCoup" (21 Des 2026, diperbarui sampai 24 Des 2026):
  https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/
- Vercel security bulletin (22 Des 2026): https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh
- Dokumentasi skill Claude Code: https://code.claude.com/docs/en/skills
