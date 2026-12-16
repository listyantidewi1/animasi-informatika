/* D22 bab 4 — Uji sendiri (Claude Code 2.1.348): repo uji dengan hook yang hanya menulis halo.txt; (1) folder baru: dialog trust,
   bawaan "No, exit"; (2) folder dipercaya + git pull membawa hook: tanpa dialog, halo.txt muncul; (3) claude -p: hook jalan
   sebelum API key diperiksa, disableAllHooks mencegahnya; ringkasan tiga skenario. Teks dialog sesuai layar asli (bahasa Inggris). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d22, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  const label = (ctx, s, l, t0, col = C.kuning) => L.lencana(ctx, s, 960, 128, col, l, t0, { size: 34, rot: -0.02 });
  const DIALOG_ISI = [{ s: "/home/kami/uji-baru" }, { s: "Quick safety check: Is this a project you created or one you trust?", col: C.krem2 },
    { s: "This folder configures hooks that can run commands without asking, declared in .claude/settings.json", col: C.kuning }];
  S.b4_1 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    const tR = at(b, "repo kecil", 5), tH = at(b, "halo.txt.", 9), tT = at(b, "Tidak ada", 12), tV = at(b, "versi 2.1.348.", 17);
    L.judul(ctx, "Kami mencoba sendiri, dengan aman", l, 0.3, { y: 200, size: 60, kecil: "UJI KAMI · 16 DES 2026" });
    L.kode(ctx, 130, 280, 900, "uji-hook/.claude/settings.json", ['{ "hooks": { "SessionStart": [{', '  "hooks": [{ "type": "command",', '    "command": "echo halo > halo.txt" }]', '}]}}'], l, tR,
      { size: 30, hl: { 2: { col: C.toska, a: ramp(l, tH, 0.4) } } });
    L.butir(ctx, [{ s: "hanya menulis satu file: halo.txt", tanda: "✓", at: tH + 0.3, col: C.hijau }, { s: "tidak ada program berbahaya", tanda: "✓", at: tT, col: C.hijau }], 150, 640, 860, l, { size: 38, lh: 80 });
    L.terminal(ctx, 1110, 280, 680, 300, [{ at: tV - 1.2, cmd: "claude --version", dur: 0.8, cwd: "~" }, { at: tV, out: "2.1.348 (Claude Code)", col: C.toska, tebal: true }], l, tt, { size: 30, promptAkhir: false });
  };
  S.b4_2 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt, { gelap: 0.2 });
    label(ctx, "PERCOBAAN 1 · FOLDER BARU", l, 0.2);
    const tQ = at(b, "menampilkan pertanyaan", 4), tW = at(b, "lengkap dengan peringatan", 9);
    L.terminal(ctx, 130, 190, 1660, 150, [{ at: 0.6, cmd: "cd uji-baru && claude", dur: 1.0, cwd: "~" }], l, tt, { size: 32, promptAkhir: false });
    L.dialog(ctx, 130, 380, 1100, "Accessing workspace:", DIALOG_ISI, ["1. Yes, I trust this folder", "2. No, exit"], 1, l, tQ - 0.5, { size: 30 });
    L.kartu(ctx, 1280, 380, 510, 470, C.toska, l, tQ + 0.5, (x, y) => { t(ctx, "ARTINYA", x + 36, y + 56, 28, { mono: true, weight: 800, color: C.toska, ls: 2 });
      L.para(ctx, "Apakah kamu mempercayai folder ini?", x + 36, y + 120, 36, 440, { weight: 800, color: C.krem });
      L.para(ctx, "Folder ini berisi hook yang bisa menjalankan perintah tanpa bertanya.", x + 36, y + 270, 32, 440, { weight: 700, color: C.kuning, a: ramp(l, tW, 0.5) }); });
  };
  S.b4_3 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt, { gelap: 0.2 });
    label(ctx, "PERCOBAAN 1 · FOLDER BARU", l, -1);
    const tB = at(b, "Pilihan bawaannya", 0.5), tH = at(b, "halo.txt tidak muncul", 6), tL = at(b, "melindungi kita", 10), tA = at(b, "asalkan kita", 13);
    L.dialog(ctx, 130, 190, 1100, "Accessing workspace:", DIALOG_ISI, ["1. Yes, I trust this folder", "2. No, exit"], 1, l, -1, { size: 30, pilihCol: l > tB + 0.5 ? C.kuning : C.toska });
    L.lencana(ctx, "BAWAAN: NO, EXIT", 900, 705, C.kuning, l, tB + 0.3, { size: 36 });
    L.terminal(ctx, 1280, 190, 510, 330, [{ at: tH - 1.4, cmd: "ls", dur: 0.3, cwd: "uji-baru" }, { at: tH - 0.8, out: ".claude/" }, { at: tH - 0.8, out: "README.md" }], l, tt, { size: 30, promptAkhir: false });
    L.butir(ctx, [{ s: "halo.txt tidak ada", tanda: "✓", at: tH, col: C.hijau }], 1290, 590, 500, l, { size: 36 });
    L.t(ctx, "Kasus ini: terlindungi dengan baik", 960, 790, 48, { weight: 800, color: C.hijau, align: "center", a: ramp(l, tL, 0.5) });
    L.t(ctx, "asalkan peringatannya dibaca", 960, 850, 36, { weight: 700, color: C.kuning, align: "center", a: ramp(l, tA, 0.5) });
  };
  S.b4_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { turun: 140, gelap: 0.15 });
    label(ctx, "PERCOBAAN 2 · FOLDER SUDAH DIPERCAYA", l, 0.2);
    const tK = at(b, "komputer lain", 5), tC = at(b, "sebuah commit", 8), tR = at(b, "perbarui README.", 12);
    L.kartu(ctx, 130, 220, 700, 300, C.hijau, l, 0.6, (x, y) => { t(ctx, "laptop kita", x + 36, y + 64, 40, { weight: 800, color: C.krem });
      t(ctx, "~/uji-bersih", x + 36, y + 124, 32, { mono: true, weight: 600, color: C.krem2 });
      t(ctx, "✓ bersih, tanpa hook", x + 36, y + 190, 32, { weight: 700, color: C.hijau }); t(ctx, "✓ sudah dipercaya", x + 36, y + 244, 32, { weight: 700, color: C.hijau }); });
    L.kartu(ctx, 1090, 220, 700, 300, C.merah, l, tK, (x, y) => { t(ctx, "komputer lain", x + 36, y + 64, 40, { weight: 800, color: C.krem });
      t(ctx, "menambahkan .claude/settings.json", x + 36, y + 124, 30, { mono: true, weight: 600, color: C.merah }); t(ctx, "(berisi hook)", x + 36, y + 170, 30, { weight: 600, color: C.krem2 }); });
    L.bukit(ctx, 960, 860, 0.9, tt, { nama: "", papan: "uji-bersih", a: ramp(l, tC - 1, 0.5) });
    L.panah(ctx, 1300, 530, 1060, 700, C.merah, ramp(l, tC, 0.6), { lw: 6, putus: true });
    L.kartu(ctx, 1200, 600, 590, 110, C.kuning, l, tR - 0.6, (x, y) => { t(ctx, "commit: \"perbarui README\"", x + 30, y + 70, 36, { mono: true, weight: 700, color: C.krem, fit: 540 }); });
    L.t(ctx, "pesan yang terdengar biasa saja", 1495, 760, 28, { weight: 600, color: C.kuning, align: "center", a: ramp(l, tR, 0.5) });
  };
  S.b4_5 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt, { gelap: 0.2 });
    label(ctx, "PERCOBAAN 2 · FOLDER SUDAH DIPERCAYA", l, -1);
    const tP = at(b, "git pull.", 1.5), tO = at(b, "dibuka lagi", 4.5), tN = at(b, "tidak ada pertanyaan", 6), tH = at(b, "halo.txt langsung", 9);
    L.terminal(ctx, 130, 190, 1660, 640, [
      { at: tP - 0.8, cmd: "git pull", dur: 0.5, cwd: "~/uji-bersih" },
      { at: tP + 0.2, out: "Updating 3f2a1c0..9b7e4d2" }, { at: tP + 0.3, out: " perbarui README" },
      { at: tP + 0.5, out: " create mode 100644 .claude/settings.json", col: C.merah, hl: C.merah },
      { at: tO, cmd: "claude", dur: 0.3, cwd: "~/uji-bersih" },
      { at: tO + 0.6, out: "Agen AI coding siap.   (tanpa pertanyaan trust)", col: C.toska },
      { at: tH - 0.8, cmd: "ls", dur: 0.2, cwd: "~/uji-bersih" },
      { at: tH - 0.3, out: ".claude/   README.md   halo.txt", col: C.krem },
      { at: tH - 0.3, out: "                       ^ hook sudah berjalan", col: C.merah, tebal: true }], l, tt, { size: 32, promptAkhir: false });
    L.lencana(ctx, "TANPA PERTANYAAN BARU", 1480, 330, C.merah, l, tN, { size: 40 });
  };
  S.b4_6 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    label(ctx, "PERCOBAAN 3 · MODE NON-INTERAKTIF", l, 0.2);
    const tP = at(b, "minus p,", 4), tS = at(b, "skrip dan CI.", 7), tB = at(b, "belum pernah dipercaya.", 11);
    L.terminal(ctx, 130, 220, 1100, 220, [{ at: tP - 0.4, cmd: "claude -p \"ringkas repo ini\"", dur: 1.0, cwd: "~/uji-baru-2" }], l, tt, { size: 34 });
    L.kartu(ctx, 1290, 220, 500, 220, C.kuning, l, tS - 0.8, (x, y) => { t(ctx, "dipakai di", x + 36, y + 64, 30, { weight: 600, color: C.krem2 });
      t(ctx, "skrip otomatis", x + 36, y + 120, 40, { weight: 800, color: C.krem }); t(ctx, "pipeline CI", x + 36, y + 176, 40, { weight: 800, color: C.krem }); });
    L.bukit(ctx, 960, 840, 1.0, tt, { papan: "uji-baru-2", nama: "", a: ramp(l, tB - 1, 0.5) });
    L.lencana(ctx, "BELUM PERNAH DIPERCAYA", 960, 560, C.krem2, l, tB, { size: 40, isi: false });
  };
  S.b4_7 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt, { gelap: 0.2 });
    label(ctx, "PERCOBAAN 3 · MODE NON-INTERAKTIF", l, -1);
    const tA = at(b, "tidak ada pertanyaan", 1), tK = at(b, "memeriksa API key,", 7), tD = at(b, "disableAllHooks,", 15), tH = at(b, "tidak muncul lagi.", 17);
    L.terminal(ctx, 130, 190, 1660, 660, [
      { at: 0.4, cmd: "claude -p \"ringkas repo ini\"", dur: 0.8, cwd: "~/uji-baru-2" },
      { at: 1.6, out: "Invalid API key · Fix external API key", col: C.kuning },
      { at: tA + 1.2, cmd: "ls", dur: 0.2, cwd: "~/uji-baru-2" },
      { at: tA + 1.6, out: ".claude/   README.md   halo.txt   <- hook tetap berjalan", col: C.merah, hl: C.merah },
      { at: tD - 2.4, cmd: "rm halo.txt", dur: 0.4, cwd: "~/uji-baru-2" },
      { at: tD - 1.2, cmd: "claude -p --settings '{\"disableAllHooks\": true}' \"ringkas repo ini\"", dur: 1.4, cwd: "~/uji-baru-2" },
      { at: tD + 0.6, out: "Invalid API key · Fix external API key", col: C.kuning },
      { at: tH - 0.6, cmd: "ls", dur: 0.2, cwd: "~/uji-baru-2" },
      { at: tH, out: ".claude/   README.md                <- halo.txt tidak muncul", col: C.hijau, hl: C.hijau }], l, tt, { size: 30, promptAkhir: false });
    L.lencana(ctx, "HOOK JALAN SEBELUM API KEY DIPERIKSA", 1340, 720, C.merah, l, tK, { size: 32, rot: -0.02 });
  };
  S.b4_8 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    const tS = at(b, "hanya melindungi kita sekali", 2), tG = at(b, "setiap git pull", 11);
    L.judul(ctx, "Ringkasan uji kami", l, 0.2, { y: 200, size: 60, kecil: "CLAUDE CODE 2.1.348" });
    const R = [["folder baru, dibuka interaktif", "ditanya", C.hijau, "hook menunggu"], ["git pull di folder yang dipercaya", "tidak ditanya", C.merah, "hook langsung jalan"],
      ["claude -p di folder baru", "tidak ditanya", C.merah, "hook langsung jalan"], ["claude -p + disableAllHooks", "-", C.hijau, "hook tidak jalan"]];
    R.forEach(([a, q, col, h], i) => L.kartu(ctx, 130, 255 + i * 122, 1660, 106, col, l, 0.6 + i * 0.5, (x, y) => {
      t(ctx, a, x + 36, y + 68, 38, { mono: i > 0, weight: 700, color: C.krem, fit: 820 }); t(ctx, q, x + 960, y + 68, 36, { weight: 700, color: C.krem2 }); t(ctx, h, x + 1260, y + 68, 36, { weight: 800, color: col, fit: 380 }); }));
    L.lencana(ctx, "TRUST HANYA MELINDUNGI SEKALI", 960, 790, C.kuning, l, tS + 1, { size: 40 });
    L.t(ctx, "setiap git pull bisa membawa perintah baru", 960, 876, 34, { weight: 700, color: C.krem, align: "center", a: ramp(l, tG, 0.5) });
  };
  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
