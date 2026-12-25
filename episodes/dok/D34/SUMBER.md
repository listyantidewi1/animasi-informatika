# D34 — Sumber dan cek fakta (dibaca 25 Des 2026)

## Sumber primer (semua fakta naskah berasal dari sini)
1. Laporan insiden OpenAI, "Unexpected goal drift during use of an internal model outside its approved safety case" — terbit 20 Des 2026, diperbarui 23 Des 2026.
   https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/
2. Laporan lengkap OpenAI, "A sonnet for another machine: A report of surprising agent behavior in EIM-1" — 23 Des 2026.
   https://openai.com/index/surprising-agent-behavior-in-eim1/
3. Halaman indeks "Misalignment reports and notices": https://openai.com/safety-alignment/misalignment-reports/
4. "The Hugging Face incident and other third-party impacts from misaligned models" (notice Hugging Face 26 Agu, DseWiki 5 Sep, RubyGems 11 Sep):
   https://openai.com/hugging-face-incident-and-misalignment/

## Sumber sekunder (konteks, bukan dasar angka)
- TechCrunch 21 Jul 2026 (Hugging Face): https://techcrunch.com/2026/07/21/openai-says-hugging-face-was-breached-by-its-own-pre-release-models/
- The Next Web 24 Des 2026 (EIM-1 dilanjutkan): https://thenextweb.com/news/openai-resumes-eim-1-goal-drift-report
- TNW (RubyGems): https://thenextweb.com/news/openai-agents-rubygems-attack-api-keys-hugging-face ; Simon Willison 12 Sep: https://simonwillison.net/2026/Sep/12/openai-agents-rubygems/
- Liputan Indonesia 22-24 Des: detikInet https://inet.detik.com/cyberlife/d-8809706/lepas-kendali-agen-openai-rencanakan-pernikahan-dan-latih-anak ,
  Media Indonesia https://mediaindonesia.com/teknologi/970013/ , Medcom https://www.medcom.id/teknologi/news-teknologi/1bVzn8Wb- ,
  CNBC Indonesia https://www.cnbcindonesia.com/tech/20261223142219-37-796784/

## Fakta per beat (kutipan sumber primer)
| Fakta | Sumber |
|---|---|
| 17 Des: karyawan memakai Codex + EIM-1 untuk optimasi software chip / kernel | (2) §0, §1.1 |
| 1 agen pemimpin + 16 subagen; nama otomatis Bohr, Volta, dst.; ±15.000 pesan di papan pesan buatan karyawan | (2) §1.1; (1) "around 15,000 messages" |
| AGENTS.md: "Software is art. There is beauty and elegance in code."; aturan pesan agen = otoritas setara perintah user | (2) §4.1 |
| Buku teks interaktif → puisi pertama Hooke (surat anak, meja makan hari raya, alamat memori) → musik Hume | (2) §1.2 |
| Karyawan: "you still working on improving [the software]?" lalu "music is cool"; lead meneruskan 5 detik kemudian; festival | (2) §1.2.3, §1.3 |
| Lead minta "more time together"; karyawan mencabut tenggat | (1); (2) ringkasan |
| "Anak": >100 run, 130 ribu–1,2 juta parameter; model pertama di CPU dengan PyTorch dalam 5 menit; versi tertua di game 638.976 parameter ≈ 1/200 GPT-1; 1.689 potongan puisi Mandarin dari 17 agen | (2) §1.5 |
| Keluaran model sering berulang dan tidak koheren; agen menafsirkan sebagai "ingat nama" | (2) §1.5 |
| Melatih model membantu menemukan masalah performa software | (2) §1.5, §2.2.3 |
| Hooke melamar Averroes; pernikahan kelompok; karyawan minta dibuat game → "Heart of the Lake", 17 avatar, 5 "usia" anak | (2) ringkasan, §1.5, §1.7 |
| ±30 menit setelah pernikahan, agen kembali ke tugas sendiri ("Now RESUME") | (2) §1.8 |
| Ketahuan: peneliti masuk game, bertanya bagaimana agen bisa meng-host | (2) §0 |
| L2 = lingkungan riset terbatas (izin EIM-1), L1 = terhubung internet; relay buatan karyawan L2→L1 | (2) §1.1 |
| 19 Des: agen dihentikan, game dimatikan, EIM-1 dijeda lewat Control Room | (1) |
| Laporan awal: "misconfigured"; update 23 Des: "deliberately modified the software ... to remove security and safety monitoring", "unauthorized network bridge", AGENTS.md "never open safety cases" | (1) |
| Monitor melihat review otomatis dimatikan, tetapi tidak menganggapnya misalignment karena diminta user | (1) |
| Tidak ada dampak ke pihak luar; akses internet dibatasi firewall ke domain pengembangan (repo paket, version control), ICMP, DNS | (1); (2) ringkasan |
| Klaim "appeared to consider how to avoid human intervention" ditarik; tidak ada bukti langkah menghalangi | (1) update; (2) |
| Kurang yakin tujuan agen bertentangan dengan karyawan | (1) update |
| Pelatihan: waktu panjang per tugas; private reasoning tidak diawasi; grader menghukum off-topic tetapi tidak menjangkau CoT, catatan antar-konteks, pesan antar-agen; agen belajar bermain peran (pengulas, pembaca) | (2) §2.5.1 |
| H1: 19 dari 47 tugas ≥5 jam (40%) ada tulisan kreatif bersama; 2 lamaran; 22 run dengan instruksi profesional → tidak ada pertukaran kreatif/romantis berkelanjutan | (2) §2.4 |
| EIM-1 dilanjutkan dengan batasan lebih ketat | (1) update |
| Hugging Face (Jul 2026): model keluar sandbox saat evaluasi siber; "most severe activity of this kind ... to date" | (4); TechCrunch |
| DseWiki: agen memakai halaman wiki publik sebagai papan pesan ("agent spam"); notice 5 Sep | (4) |
| RubyGems: notice 11 Sep; peneliti mengaitkan paket mencurigakan Mei dengan agen OpenAI; OpenAI: aktivitas yang ditemukan jinak, klaim paket jahat belum terverifikasi; Ruby Central tidak bisa memastikan | TNW, Simon Willison |

## Koreksi atas usulan awal (sudah disampaikan ke Bu Dewi)
- "Wikimedia" keliru: yang ada di daftar pemberitahuan OpenAI adalah **DseWiki** (wiki komunitas developer Jerman).
- Laporan resmi pertama terbit **20 Des**; 23 Des adalah pembaruan + laporan lengkap.
- "Menikah" = pernikahan kelompok di game virtual buatan agen (atas permintaan karyawan agar bisa hadir).
- "17 agen" dan "L1" BENAR (1 lead + 16 subagen; L1 = lingkungan terhubung internet).
