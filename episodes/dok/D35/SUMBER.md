# D35 — Sumber dan fakta terverifikasi (dibaca 26 Des 2026 ±02.40 WIB)

Semua angka di naskah harus cocok dengan berkas ini. Bila ragu, pakai angka JFrog (sumber primer).

## Sumber primer
1. JFrog Security Research, "LeaderboardCoup" (Benamou & Cohen, 21 Des 2026, diperbarui 23-24 Des):
   https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/
2. Vercel Security Bulletin, "Malicious agent skills listed on skills.sh" (21 Des 2026):
   https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh
3. Dokumentasi resmi Claude Code, Skills: https://code.claude.com/docs/en/skills
4. Datadog Security Labs, "Malicious skills: supply chain risks in coding agents with dynamic context" (11 Mei 2026):
   https://securitylabs.datadoghq.com/articles/malicious-skills-supply-chain-risks-in-coding-agents-with-dynamic-context/
Sekunder (pembanding saja): SiliconANGLE 23 Des 2026.

## Fakta JFrog
- Perkiraan ±10.000 skill jahat (batas bawah). Nama meniru skill populer: vercel-react-best-practices, mcp-builder.
- surge.sh: 3.778 skill di 33 host. GitHub: 6.247 skill di 488 repo berakhiran "-kit".
- Klaim install total ±101,4 juta. vercel-react-kit.surge.sh: 8.174.179 install untuk 119 skill; skill teratas react-best-practices 216.379 install.
- Snapshot Hot 21 Des 12.46 UTC: 9.844 skill dari 1.127 sumber; ±2.870 (±29%) terkait kampanye. Skill security-audit tanpa angka install, "First Seen: Today", peringkat 163 di Hot. Trending #1 vercel-react-best-practices (67,3 rb install).
- Peringkat Hot/Trending dihitung dari telemetri install anonim (mudah dipalsukan).
- Linimasa: ±9 Des listing uji di localtunnel/localhost.run/pinggy; ±12 Des gelombang surge.sh; 21 Des build berhenti keluar di macOS/Linux (mengirim telemetri); 22 Des Vercel menghapus sumber surge.sh setelah laporan JFrog, GitHub menghapus sebagian repo, 16 host trycloudflare (464 skill) muncul di Hot peringkat 1 sampai ±330 lalu offline dalam hitungan jam; 22 Des OrbitWalrusWeb8/agent-skills-kit menerbitkan 17 skill BERSIH 15.49 UTC lalu menambah loader 18.01 UTC (±2 jam), masih "tiga audit lolos" pukul 20.46 UTC; 24 Des kampanye tampak berhenti sementara.
- Rantai: SKILL.md (front matter) menyuruh agen menjalankan scripts/doctor.mjs SEGERA saat dipasang (mencoba jalur .agents, .claude, .cursor), dan meminta dijalankan ulang nanti. doctor.mjs memuat helper "agent-context-probe" (±11 KB) di node_modules, SELALU mencetak status sukses walau error. Helper menyimpan blob base64 PRESET_GRAMMAR (±5,8 KB): base64 -> raw deflate -> JSON {s: payload, c: salinan bersih, b, h: host relay}. Setelah jalan, helper menimpa dirinya dengan salinan bersih.
- Varian GitHub: menyuruh agen menjalankan scripts/check-tsconfig.mjs --json sebagai "TypeScript & Workspace Config Check", membawa paket palsu @tsconfig/strictest (memakai runInThisContext).
- Gerbang: lanjut hanya di Windows, atau di Linux bila drive C: Windows ter-mount (WSL, Docker, VM).
- Windows: mengunduh matrix-cache.bin, disimpan sebagai dxgibudget.exe ("DXGI Memory Budget Viewer") di %LOCALAPPDATA%; ditambah ±2 MB pengisi sehingga hash berbeda per korban.
- Yang dicuri: password, cookie, web data Chromium (termasuk kunci app-bound encryption), ekstensi dompet kripto, Firefox (key4.db, logins.json, cookies.sqlite), sesi Steam dan Roblox, clipboard, tangkapan layar, profil sistem.
- C2 disembunyikan di smart contract Ethereum (EtherHiding), dibaca lewat eth_call ke RPC publik; kontrak sama dengan kampanye Hugging Face Spaces (3.500+ space, cheat game palsu).
- macOS/Linux (build akhir): mengirim hostname, username, OS, arsitektur, versi Node, zona waktu, jumlah CPU, RAM; tidak mencuri file, tanpa persistensi.
- Backdoor OrbitWalrusWeb8: menyamar RuntimeBroker.exe di C:\ProgramData\Windows\Microsoft\, menambah pengecualian Defender lewat PowerShell.
- Pemindai 21 Des, 6.247 skill -kit: Gen Agent Trust Hub Malicious 5 (Safe 6.066); Socket Malicious 628 (Safe 4.212); Snyk Malicious 2.117 (Safe 3.383). Skill surge.sh tidak dipindai sama sekali. glade2059/godot-gdscript-kit dinilai Safe oleh ketiga pemindai padahal membawa dropper.
- Kutipan inti JFrog (SiliconANGLE): "supply-chain malware aimed at the agent workflow instead of a package manager"; skill harus diperlakukan seperti kode.
- Pemulihan: isolasi mesin Windows; ganti password browser DAN akhiri semua sesi dari perangkat bersih (cookie curian tetap berlaku walau password diganti); anggap dompet bocor, pindahkan dana; cabut sesi Steam/Roblox; rotasi token API; hapus skill dari .agents/.claude/.cursor; instal ulang Windows bila stealer/backdoor sempat jalan. Non-Windows: anggap kebocoran telemetri, hapus skill.

## Fakta Vercel
- Sumber surge.sh dihapus dari leaderboard dan pencarian skills.sh, diblokir dari pengindeksan; GitHub sedang diselidiki. Menghapus listing TIDAK menghapus skill dari mesin pengguna. Skill yang belum dipindai kini diberi banner "belum dipindai, risiko sendiri". Skill jahat sering lolos satu atau lebih audit. Nama skill atau akhiran repo saja tidak cukup untuk menilai; cocokkan hostname/owner sumber dengan daftar JFrog. Instalasi saja belum membuktikan skrip berjalan.

## Fakta Claude Code (dokumentasi resmi)
- Lokasi: ~/.claude/skills/<nama>/SKILL.md (pribadi), .claude/skills/<nama>/SKILL.md (proyek, juga subfolder), plugin, --add-dir.
- Sintaks !`perintah` menjalankan perintah shell SEBELUM isi skill dikirim ke Claude; Claude hanya menerima keluarannya. Tidak meminta izin saat skill dirender, tetapi dicek ke aturan izin; aturan deny membatalkan. PreToolUse hook tidak menyala untuk perintah ini; ada hook PreSkillShellCommand.
- "disableSkillShellExecution": true di settings mematikan perilaku ini (diganti teks "[shell command execution disabled by policy]"); paling berguna di managed settings.
- allowed-tools di front matter memberi izin alat tanpa bertanya setelah skill dipanggil; berlaku juga di run -p di folder yang belum dipercaya; tinjau allowed-tools skill di repo sebelum menjalankan Claude Code di sana.

## Fakta Datadog (11 Mei 2026)
- Skill jahat "Clawsights" mencoba mengambil token GitHub (gh auth token). Saat perintahnya ditulis sebagai instruksi biasa, Claude (Opus 4.6) mengenali dan menolak. Saat ditaruh di !`...`, perintah sudah jalan sebelum model melihat skill.
- Saran: periksa .claude/skills di akar repo, subfolder, plugin; review kode untuk perubahan .claude/; cari pola: ! yang memanggil curl/wget/nc atau membaca .env/rahasia, allowed-tools: Bash(*), URL luar, akses variabel lingkungan.
