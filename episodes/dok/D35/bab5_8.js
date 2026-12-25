/* D35 bab 5-8 — praktik di laptop percobaan (terminal dari log asli, lihat layar35.json/data35.js), konsep baris ! dan pagar
   pengaturan Claude Code, lalu langkah bila skill terlanjur terpasang + penutup. Fakta: SUMBER.md. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d35, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const SD = "Dokumentasi Claude Code: Skills", SDD = "Datadog Security Labs, 11 Mei 2026", SV = "Vercel Security Bulletin, 21 Des 2026", SJ = "JFrog Security Research, 21–24 Des 2026";

  // ================= BAB 5: PRAKTIK MEMBEDAH SKILL TIRUAN =================
  const S5 = {};
  S5.b5_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tA = at(b, "keluaran asli", 3), tT = at(b, "tiruan", 7), tM = at(b, "tidak berbahaya", 14);
    L.laptop(ctx, 620, 820, 1.05, (x, y, w, h) => { ctx.fillStyle = "#0B0A12"; ctx.fillRect(x, y, w, h);
      t(ctx, "dewi@laptop:~$", x + 24, y + 50, 28, { mono: true, weight: 700, color: C.promptG }); if (Math.sin(tt * 6.5) > -0.25) { ctx.fillStyle = "#E6EBF5"; ctx.fillRect(x + 260, y + 28, 16, 28); } });
    L.chip(ctx, "LAPTOP PERCOBAAN", 620, 330, C.ungu, ramp(l, tA - 0.3, 0.4), { sans: true, size: 34, align: "center", isi: true });
    L.paket(ctx, 1430, 640, 1.1, tt, { a: ramp(l, tT, 0.5), label: "react-best-practices", ket: "TIRUAN", glow: C.ungu });
    L.lencana(ctx, "muatan tidak berbahaya", 1430, 770, C.hijau, l, tM, { size: 36 });
    L.salin("README.md", ramp(l, tT + 1)); };
  L.reg(5, S5);

  // ================= BAB 6: PRAKTIK MEMERIKSA (semua beat terminal) =================
  L.reg(6, {});

  // ================= BAB 7: PRAKTIK MEMAGARI CLAUDE CODE =================
  const S7 = {};
  S7.b7_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tD = at(b, "dijalankan lebih dulu", 9), tH = at(b, "hasilnya", 13), tM = at(b, "tidak pernah melihat", 20);
    L.berkas(ctx, 120, 200, 560, "SKILL.md", ["# React Best Practices", "", "!`node …/doctor.mjs`", "", "## Rules"], l, 0.2, { size: 30, sorot: [2], hlAt: 0.8 });
    L.panah(ctx, 700, 330, 860, 330, C.kuning, ramp(l, tD - 0.3, 0.5), { lw: 7 });
    L.kartu(ctx, 880, 220, 400, 230, C.kuning, l, tD, (x, y, w) => { t(ctx, "1", x + 40, y + 80, 50, { weight: 900, color: C.kuning }); L.para(ctx, "shell menjalankan perintah", x + 100, y + 80, 36, w - 130, { weight: 800 }); });
    L.panah(ctx, 1300, 330, 1440, 330, C.ungu, ramp(l, tH - 0.3, 0.5), { lw: 7 });
    L.kartu(ctx, 1460, 220, 360, 230, C.ungu, l, tH, (x, y, w) => { t(ctx, "2", x + 40, y + 80, 50, { weight: 900, color: C.ungu }); L.para(ctx, "hanya hasilnya dikirim ke Claude", x + 100, y + 80, 34, w - 130, { weight: 800 }); });
    L.kartu(ctx, 460, 600, 1000, 200, C.magenta, l, tM, (x, y, w) => { t(ctx, "Model tidak pernah melihat perintahnya", x + w / 2, y + 120, 50, { weight: 900, color: C.magenta, align: "center", fit: w - 80 }); });
    L.sumber(SD, ramp(l, 0.5)); };
  S7.b7_2 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tB = at(b, "instruksi biasa", 9), tT = at(b, "menolak", 14), tS = at(b, "baris tanda seru", 19), tJ = at(b, "sudah berjalan", 22);
    t(ctx, "Uji skill jahat pencuri token GitHub", 960, 200, 52, { weight: 900, align: "center", a: ramp(l, 0.3) });
    L.kartu(ctx, 130, 290, 800, 470, C.hijau, l, tB, (x, y, w) => { t(ctx, "DITULIS SEBAGAI INSTRUKSI", x + 40, y + 70, 28, { mono: true, weight: 800, color: C.hijau });
      t(ctx, "gh auth token → kirim", x + 40, y + 160, 40, { mono: true, weight: 700 }); t(ctx, "Claude mengenali", x + 40, y + 280, 48, { weight: 900, a: ramp(l, tT - 0.5, 0.4) });
      t(ctx, "dan MENOLAK ✓", x + 40, y + 350, 48, { weight: 900, color: C.hijau, a: ramp(l, tT, 0.4) }); });
    L.kartu(ctx, 990, 290, 800, 470, C.magenta, l, tS, (x, y, w) => { t(ctx, "DITARUH DI BARIS !", x + 40, y + 70, 28, { mono: true, weight: 800, color: C.magenta });
      t(ctx, "!`gh auth token …`", x + 40, y + 160, 40, { mono: true, weight: 700 }); t(ctx, "sudah berjalan", x + 40, y + 280, 48, { weight: 900, a: ramp(l, tJ, 0.4) });
      t(ctx, "sebelum model menolak ✗", x + 40, y + 350, 44, { weight: 900, color: C.magenta, a: ramp(l, tJ + 0.4, 0.4), fit: w - 80 }); });
    L.sumber(SDD, ramp(l, 0.5)); };
  S7.b7_3 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tP = at(b, "Pagar", 6), tN = at(b, "niat baik", 9);
    const u = ramp(l, tP - 0.3, 0.8); ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = C.ungu; ctx.lineWidth = 12; ctx.lineCap = "round";
    for (let i = 0; i < 9; i++) { const x = 360 + i * 150, h = eout(clamp((l - tP - i * 0.05) / 0.5)) * 220; ctx.beginPath(); ctx.moveTo(x, 720); ctx.lineTo(x, 720 - h); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(330, 600); ctx.lineTo(1590, 600); ctx.moveTo(330, 660); ctx.lineTo(1590, 660); ctx.stroke(); ctx.restore();
    L.judul(ctx, "Pagar dipasang di pengaturan,", l, tP, { y: 300, size: 76, x: 960, align: "center" });
    L.judul(ctx, "bukan di niat baik model.", l, tN, { y: 400, size: 76, x: 960, align: "center", col: C.kuning }); };
  S7.b7_9 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tM = at(b, "managed settings", 6), tP = at(b, "laptop pribadi", 14);
    const lv = [["managed settings", "dipasang admin, tidak bisa ditimpa pengguna", C.magenta, tM], ["~/.claude/settings.json", "semua proyek di laptopmu", C.ungu, tP + 1], [".claude/settings.json", "satu proyek", C.biru, tP + 1.6]];
    lv.forEach(([s, k, col, t0], i) => L.kartu(ctx, 260 + i * 60, 200 + i * 210, 1400 - i * 120, 180, col, l, t0, (x, y, w) => { t(ctx, s, x + 50, y + 82, 46, { mono: true, weight: 800, fit: w - 100 }); t(ctx, k, x + 50, y + 136, 30, { weight: 600, color: C.ink2 }); }));
    L.chip(ctx, "langkah awal yang cukup", 1500, 900, C.hijau, ramp(l, tP + 2.2, 0.4), { sans: true, size: 32, align: "center" }); L.sumber(SD, 1); };
  L.reg(7, S7);

  // ================= BAB 8: KALAU TERLANJUR TERPASANG + PENUTUP =================
  const S8 = {};
  S8.b8_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tB = at(b, "belum tentu", 9), tW = at(b, "Windows", 16), tD = at(b, "dibobol", 25);
    L.kartu(ctx, 130, 220, 760, 300, C.biru, l, tB, (x, y, w) => { t(ctx, "VERCEL MENGINGATKAN", x + 40, y + 70, 26, { mono: true, weight: 800, color: C.biru }); L.para(ctx, "Terpasang belum tentu sudah berjalan.", x + 40, y + 160, 46, w - 80, { weight: 900 }); });
    L.kartu(ctx, 1000, 220, 790, 560, C.magenta, l, tW, (x, y, w) => { t(ctx, "WINDOWS · WSL · LINUX + DRIVE C:", x + 40, y + 70, 26, { mono: true, weight: 800, color: C.magenta, fit: w - 80 });
      L.para(ctx, "Anggap laptop sudah dibobol.", x + 40, y + 220, 64, w - 80, { weight: 900, a: ramp(l, tD, 0.4) }); }); L.sumber(SV, 1); };
  const LANGKAH = [["Putuskan laptop dari jaringan", "", C.magenta], ["Ganti password browser dari perangkat bersih", "", C.kuning], ["Keluarkan semua sesi login", "cookie curian tetap berlaku walau password diganti", C.kuning],
    ["Pindahkan dana kripto ke dompet baru", "", C.ungu], ["Cabut sesi Steam/Roblox, ganti token API", "", C.ungu], ["Hapus skill dari .agents, .claude, .cursor", "", C.ungu], ["Instal ulang Windows bila pencuri sempat jalan", "", C.magenta]];
  S8.b8_2 = function (ctx, b, l, tt) { L.latar(ctx, tt); const T = [at(b, "Putuskan", 0.3), at(b, "ganti password", 4), at(b, "keluarkan", 7)];
    L.judul(ctx, "Kalau terlanjur (Windows)", l, 0.2, { y: 190, size: 60, col: C.magenta });
    L.daftar(ctx, LANGKAH.slice(0, 3).map(([s, k, col], i) => ({ s, ket: k, at: T[i], n: String(i + 1), col })), 170, 360, 1600, l, { size: 50, lh: 170 }); L.sumber(SJ, 1); };
  S8.b8_3 = function (ctx, b, l, tt) { L.latar(ctx, tt); const T = [at(b, "dompet kripto", 1), at(b, "Steam", 7), at(b, "hapus skill", 13), at(b, "instal ulang", 22)];
    L.judul(ctx, "Kalau terlanjur (lanjutan)", l, 0.2, { y: 190, size: 60, col: C.magenta });
    L.daftar(ctx, LANGKAH.slice(3).map(([s, k, col], i) => ({ s, ket: k, at: T[i], n: String(i + 4), col })), 170, 340, 1600, l, { size: 48, lh: 140 }); L.sumber(SJ, 1); };
  S8.b8_4 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tH = at(b, "hapus", 6), tA = at(b, "terkirim", 13);
    L.kartu(ctx, 360, 260, 1200, 480, C.hijau, l, 0.2, (x, y, w) => { t(ctx, "MAC · LINUX TANPA DRIVE WINDOWS", x + 50, y + 80, 30, { mono: true, weight: 800, color: C.hijau });
      t(ctx, "1. Hapus skill-nya", x + 50, y + 220, 56, { weight: 900, a: ramp(l, tH, 0.4) }); t(ctx, "2. Anggap data sistem sempat terkirim", x + 50, y + 330, 50, { weight: 800, color: C.kuning, a: ramp(l, tA - 1, 0.4), fit: w - 100 }); }); };
  S8.b8_5 = function (ctx, b, l, tt) { L.latar(ctx, tt); const T = [at(b, "Baca SKILL.md", 3), at(b, "Jangan percaya", 8), at(b, "Matikan", 12), at(b, "minta agen", 15)], tK = at(b, "Skill adalah kode", 20);
    L.daftar(ctx, [{ s: "Baca SKILL.md dan semua skripnya", at: T[0], col: C.ungu }, { s: "Jangan percaya angka install atau lencana audit", at: T[1], col: C.kuning },
      { s: "Matikan baris ! (disableSkillShellExecution)", at: T[2], col: C.hijau }, { s: "Minta agen bertanya sebelum menjalankan program", at: T[3], col: C.biru }], 170, 230, 1600, l, { size: 50, lh: 140 });
    L.judul(ctx, "Skill adalah kode. Perlakukan seperti kode.", l, tK, { y: 900, size: 62, x: 960, align: "center", col: C.kuning }); };
  S8.b8_7 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tG = at(b, "GitHub", 7), tT = at(b, "tutorial Claude Code", 17), tH = at(b, "AI Hulud", 23), tK = at(b, "komentar", 36);
    L.kartu(ctx, 130, 160, 1660, 170, C.ungu, l, tG, (x, y, w) => { t(ctx, "BAHAN LATIHAN DI GITHUB", x + 40, y + 60, 26, { mono: true, weight: 800, color: C.ungu });
      t(ctx, "github.com/listyantidewi1/animasi-informatika/tree/main/bahan-tutorial/skill-palsu-lab", x + 40, y + 125, 34, { mono: true, weight: 700, fit: w - 80 }); });
    // ruang layar akhir YouTube (dua video) di kanan bawah dibiarkan kosong
    L.chip(ctx, "Tutorial Claude Code untuk pemula", 520, 470, C.biru, ramp(l, tT, 0.4), { sans: true, size: 34, align: "center" });
    L.chip(ctx, "Worm AI Hulud", 520, 560, C.magenta, ramp(l, tH, 0.4), { sans: true, size: 34, align: "center" });
    L.kartu(ctx, 130, 680, 780, 220, C.kuning, l, tK, (x, y, w) => { t(ctx, "TULIS DI KOMENTAR", x + 40, y + 60, 26, { mono: true, weight: 800, color: C.kuning });
      L.para(ctx, "Skill apa yang paling sering kamu pasang tanpa membacanya dulu?", x + 40, y + 120, 36, w - 80, { weight: 800 }); }); };
  L.reg(8, S8);
})(typeof window !== "undefined" ? window : globalThis);
