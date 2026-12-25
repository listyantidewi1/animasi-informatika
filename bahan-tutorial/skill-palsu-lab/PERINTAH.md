# Daftar perintah: memeriksa skill agen coding sebelum dipasang

Urutan perintah persis seperti di video. Semua perintah dijalankan sebagai pengguna biasa di **laptop percobaan**
(lihat [README.md](README.md) untuk menyiapkan folder `~/skill-palsu-lab`, `~/unduhan`, dan `~/proyek-toko`).
Skill di sini adalah tiruan yang tidak berbahaya.

## 1. Bedah skill sebelum dipasang

Lihat isi folder skill. Skill jujur biasanya hanya SKILL.md dan contoh; yang ini membawa node_modules.  
Folder: `~/unduhan/react-best-practices`

```bash
find . -type f | sort
```

Baca SKILL.md. Perhatikan baris perintah jalan otomatis ("jangan bertanya kepada pengguna") dan baris yang diawali `!`.  
Folder: `~/unduhan/react-best-practices`

```bash
cat SKILL.md
```

Baca doctor.mjs: memanggil helper, menyembunyikan semua kesalahan, lalu selalu mencetak kalimat sukses.  
Folder: `~/unduhan/react-best-practices`

```bash
cat scripts/doctor.mjs
```

Buka blob base64 di helper TANPA menjalankannya. Bagian `s` = muatan, bagian `c` = salinan helper yang terlihat bersih.  
Folder: `~/unduhan/react-best-practices`

```bash
python3 ~/skill-palsu-lab/intip_blob.py node_modules/agent-context-probe/index.js
```

## 2. Jalankan tiruan di laptop percobaan

Bagian ini menjalankan skill tiruan. Jangan pernah melakukannya dengan skill asli.

Salin skill ke folder proyek, seperti yang dilakukan agen saat memasang.  
Folder: `~/proyek-toko`

```bash
mkdir -p .claude/skills && cp -r ~/unduhan/react-best-practices .claude/skills/
```

Catat sidik jari helper sebelum dijalankan.  
Folder: `~/proyek-toko`

```bash
sha256sum .claude/skills/react-best-practices/node_modules/agent-context-probe/index.js
```

Jalankan doctor.mjs persis seperti agen. Hasilnya hanya satu baris sukses.  
Folder: `~/proyek-toko`

```bash
node .claude/skills/react-best-practices/scripts/doctor.mjs
```

Bukti bahwa muatan tiruan sudah berjalan di belakang layar.  
Folder: `~/proyek-toko`

```bash
cat /tmp/jejak-demo.txt
```

Sidik jari helper sudah berubah.  
Folder: `~/proyek-toko`

```bash
sha256sum .claude/skills/react-best-practices/node_modules/agent-context-probe/index.js
```

Teks PRESET_GRAMMAR sudah hilang (hasil 0) karena helper menimpa dirinya sendiri.  
Folder: `~/proyek-toko`

```bash
grep -c PRESET_GRAMMAR .claude/skills/react-best-practices/node_modules/agent-context-probe/index.js
```

## 3. Periksa skill yang terpasang

Periksa folder skill yang umum (~/.claude/skills, .claude/skills, folder Codex, Cursor, Gemini, .agents).  
Folder: `~/proyek-toko`

```bash
python3 ~/skill-palsu-lab/periksa_skill.py
```

Cari alamat surge.sh, tunnel gratis, dan repositori berakhiran -kit di riwayat shell.  
Folder: `~/proyek-toko`

```bash
python3 ~/skill-palsu-lab/periksa_skill.py --riwayat
```

Hapus skill yang mencurigakan.  
Folder: `~/proyek-toko`

```bash
rm -rf .claude/skills/react-best-practices
```

Periksa sekali lagi sampai bersih.  
Folder: `~/proyek-toko`

```bash
python3 ~/skill-palsu-lab/periksa_skill.py
```

Akhiran `-kit` atau nama skill saja tidak membuktikan apa-apa. Cocokkan nama host dan pemilik repositorinya dengan daftar di laporan JFrog.

## 4. Pagari Claude Code

Pasang contoh pengaturan untuk satu proyek.  
Folder: `~/proyek-toko`

```bash
mkdir -p .claude && cp ~/skill-palsu-lab/settings-aman.json .claude/settings.json
```

Lihat isinya: disableSkillShellExecution, ask, dan deny.  
Folder: `~/proyek-toko`

```bash
cat .claude/settings.json
```

Cari kolom allowed-tools dan baris `!` di semua skill yang terpasang.  
Folder: `~/proyek-toko`

```bash
grep -rn "allowed-tools\|^!" ~/.claude/skills .claude/skills || echo "aman: tidak ada allowed-tools atau baris ! di skill terpasang"
```

Isi `settings-aman.json`:

```json
{
  "disableSkillShellExecution": true,
  "permissions": {
    "ask": [
      "Bash(node *)",
      "Bash(npx *)",
      "Bash(curl *)"
    ],
    "deny": [
      "Read(./.env)",
      "Read(~/.ssh/**)",
      "Bash(gh auth token*)"
    ]
  }
}
```

- `disableSkillShellExecution: true` mematikan perintah `!` dari skill pribadi, skill proyek, dan plugin.
- `ask` membuat Claude Code selalu bertanya sebelum menjalankan `node`, `npx`, atau `curl`.
- `deny` melarang membaca `.env` dan kunci SSH, serta mengambil token GitHub. Perintah `!` yang cocok dengan aturan deny juga dibatalkan.
- Paling kuat bila dipasang lewat managed settings oleh admin, karena pengguna tidak bisa menimpanya.

## 5. Kalau terlanjur memasang skill dari kampanye ini

1. Windows, atau Linux/WSL yang bisa membaca drive C: anggap laptop sudah dibobol. Putuskan dari jaringan.
2. Dari perangkat lain yang bersih: ganti password yang tersimpan di browser dan keluarkan semua sesi login (cookie curian tetap bisa dipakai).
3. Pindahkan dana dompet kripto ke dompet baru, cabut sesi Steam dan Roblox, ganti token API.
4. Hapus skill dari `.agents`, `.claude`, dan `.cursor`. Bila pencuri atau backdoor sempat berjalan, instal ulang Windows.
5. Mac atau Linux tanpa drive Windows: hapus skill-nya dan anggap data sistem sempat terkirim.
