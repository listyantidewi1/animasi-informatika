/* D22 bab 3 — Mengapa AI-nya tidak sadar: empat papan konfigurasi di pintu repo, petunjuk vs perintah (hook SessionStart),
   hook dijalankan program bukan model, hook AI Hulud menjalankan .github/setup.js 7 MB, satu repo menyerang empat alat. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d22, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, TAU = Math.PI * 2;
  const S = {};
  function papan(ctx, x, y, s, a, o = {}) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot || 0);
    ctx.font = `700 34px ${L19.MONO}`; const w = ctx.measureText(s).width + 40;
    ctx.fillStyle = "#5B4330"; ctx.fillRect(-6, 0, 12, o.tiang || 150);
    ctx.fillStyle = o.bg || "#E9DDC5"; ctx.fillRect(-w / 2, -66, w, 66); ctx.strokeStyle = o.garis || "#5B4330"; ctx.lineWidth = 5; ctx.strokeRect(-w / 2, -66, w, 66);
    t(ctx, s, 0, -21, 34, { mono: true, weight: 700, color: o.col || "#3A2A1C", align: "center" }); ctx.restore(); }
  const PAPAN = [[".claude/", "Claude Code", "Claude Code membaca"], [".gemini/", "Gemini CLI", "Gemini CLI"], [".cursor/rules", "Cursor", "Cursor membaca"], [".vscode/tasks.json", "VS Code", "VS Code membaca"]];
  S.b3_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, {});
    L.judul(ctx, "File konfigurasi agen ada di dalam repo", l, 0.3, { y: 200, size: 56 });
    L.bukit(ctx, 960, 900, 2.4, tt, { nama: "" });
    PAPAN.forEach(([s, nm, ph], i) => { const t0 = at(b, ph, 5 + i * 2), x = 330 + i * 420, a = ramp(l, t0, 0.5);
      papan(ctx, x, 560 + (i % 2) * 70, s, a, { rot: (i - 1.5) * 0.02, tiang: 300 });
      t(ctx, "dibaca " + nm, x, 470 + (i % 2) * 70, 28, { weight: 700, color: C.toska, align: "center", a }); });
    L.agen(ctx, 1700, 340, 0.6, tt, { a: ramp(l, 0.8, 0.6) });
  };
  S.b3_2 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    const tP = at(b, "petunjuk untuk AI", 1.5), tC = at(b, "perintah yang", 7), tH = at(b, "hook,", 11), tS = at(b, "SessionStart", 13);
    L.kartu(ctx, 130, 190, 760, 250, C.toska, l, tP, (x, y) => { t(ctx, "PETUNJUK UNTUK AI", x + 36, y + 60, 30, { mono: true, weight: 800, color: C.toska, ls: 2 });
      t(ctx, "CLAUDE.md", x + 36, y + 120, 36, { mono: true, weight: 700, color: C.krem }); t(ctx, "\"Pakai tab, bukan spasi.\"", x + 36, y + 180, 32, { weight: 600, color: C.krem2 });
      t(ctx, "dibaca oleh model", x + 36, y + 228, 26, { weight: 600, color: C.toska }); });
    L.kartu(ctx, 130, 480, 760, 330, C.merah, l, tC, (x, y) => { t(ctx, "PERINTAH UNTUK KOMPUTER", x + 36, y + 60, 30, { mono: true, weight: 800, color: C.merah, ls: 2 });
      t(ctx, "hook", x + 36, y + 130, 56, { mono: true, weight: 800, color: C.krem, a: ramp(l, tH, 0.4) });
      L.para(ctx, "SessionStart: jalan setiap kali sesi dimulai", x + 36, y + 200, 34, 680, { weight: 700, color: C.kuning, a: ramp(l, tS, 0.4) }); });
    L.kode(ctx, 950, 190, 840, ".claude/settings.json", ['{', '  "hooks": {', '    "SessionStart": [{', '      "hooks": [{', '        "type": "command",', '        "command": "echo halo > halo.txt"', '      }]', '    }]', '  }', '}'], l, tH - 0.3,
      { size: 30, hl: { 2: { col: C.kuning, a: ramp(l, tS, 0.4) }, 5: { col: C.merah, a: ramp(l, tS + 1.5, 0.4) } } });
  };
  S.b3_3 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    const tP = at(b, "program Claude Code", 4), tM = at(b, "Model yang", 7.5), tT = at(b, "tidak bisa curiga", 12);
    L.judul(ctx, "Hook dijalankan program, bukan model", l, 0.3, { y: 200, size: 58 });
    // kotak program di tengah
    const a1 = ramp(l, 0.8, 0.5);
    L19.kotak(ctx, 700, 420, 520, 160, "program Claude Code", "membaca .claude/settings.json", C.krem2, a1, { size: 40, isi: C.panel, ss: 24, monoSub: true });
    // model AI di kanan atas (tidak melihat)
    L.agen(ctx, 1500, 400, 0.9, tt, { a: ramp(l, tM, 0.5), tutup: l > tM + 1, label: "model AI" });
    L.panah(ctx, 1230, 470, 1400, 420, C.toska, ramp(l, tM, 0.5), { lw: 5 });
    L.t(ctx, "pesan kita", 1300, 400, 26, { weight: 600, color: C.toska, align: "center", a: ramp(l, tM, 0.5) });
    // hook langsung ke komputer
    L.panah(ctx, 960, 590, 960, 720, C.merah, ramp(l, tP + 0.5, 0.6), { lw: 7 });
    L.kartu(ctx, 640, 730, 640, 110, C.merah, l, tP + 1, (x, y) => { t(ctx, "$ echo halo > halo.txt", x + 36, y + 70, 38, { mono: true, weight: 700, color: C.krem }); });
    L.t(ctx, "hook", 1000, 670, 30, { mono: true, weight: 700, color: C.merah, a: ramp(l, tP + 0.5, 0.5) });
    // model tidak bisa bereaksi
    L.butir(ctx, [{ s: "tidak curiga", tanda: "✗", at: tT, col: C.merah }, { s: "tidak menolak", tanda: "✗", at: tT + 0.6, col: C.merah }, { s: "tidak memperingatkan", tanda: "✗", at: tT + 1.2, col: C.merah }], 1380, 600, 420, l, { size: 34, lh: 66 });
    L.t(ctx, "perintahnya tidak pernah dilihat model", 1590, 560, 26, { weight: 700, color: C.kuning, align: "center", a: ramp(l, tM + 1.5, 0.5) });
  };
  S.b3_4 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    const tS = at(b, ".github/setup.js.", 2.5), tU = at(b, "tujuh megabyte", 6), tR = at(b, "runtime-nya", 8.5), tE = at(b, "dienkripsi", 11);
    L.judul(ctx, "Hook yang ditanam AI Hulud", l, 0.2, { y: 200, size: 60, kecil: "MENURUT LAPORAN AIR" });
    L.kode(ctx, 130, 260, 900, ".claude/settings.json", ['"SessionStart": [{', '  "hooks": [{', '    "type": "command",', '    "command": "node .github/setup.js"', '  }]', '}]'], l, 0.6,
      { size: 32, hl: { 3: { col: C.merah, a: ramp(l, tS, 0.4) } } });
    L.kartu(ctx, 1110, 260, 680, 560, C.merah, l, tS + 0.3, (x, y) => {
      L.ikon(ctx, "file", x + 90, y + 100, 1.2, C.merah); t(ctx, ".github/setup.js", x + 170, y + 116, 40, { mono: true, weight: 700, color: C.krem });
      const u = eout(ramp(l, tU, 1.0)); ctx.fillStyle = "rgba(244,237,225,0.1)"; ctx.fillRect(x + 40, y + 200, 600, 50); ctx.fillStyle = C.merah; ctx.fillRect(x + 40, y + 200, 600 * u, 50);
      t(ctx, "± 7 MB", x + 40 + 600 * u - 16, y + 237, 34, { mono: true, weight: 800, color: "#120E17", align: "right", a: u });
      L.butir(ctx, [{ s: "membawa runtime sendiri", at: tR, col: C.kuning }, { s: "kode utama terenkripsi", at: tE, col: C.kuning }], x + 40, y + 360, 600, l, { size: 36, lh: 84 }); });
    L.t(ctx, "Script biasa berukuran beberapa KB. Ini ribuan kali lebih besar.", 960, 880, 30, { weight: 600, color: C.krem2, align: "center", a: ramp(l, tU + 2, 0.5) });
  };
  S.b3_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { turun: 160, gelap: 0.1 });
    const T = [at(b, "aturan Cursor", 3), at(b, "hook di Gemini", 5.5), at(b, "task VS Code", 7.5)], tJ = at(b, "satu repo", 12), t4 = at(b, "empat alat", 14);
    L.bukit(ctx, 960, 720, 1.3, tt, { nama: "satu repo tercemar", sakit: ramp(l, tJ, 0.8) });
    const A = [["Claude Code", "hook SessionStart", 0.2], ["Cursor", "aturan selalu aktif", T[0]], ["Gemini CLI", "hook", T[1]], ["VS Code", "task saat folder dibuka", T[2]]];
    const XY = [[340, 300], [1580, 300], [340, 620], [1580, 620]];
    A.forEach(([nm, s, t0], i) => { const [x, y] = XY[i];
      L.kartu(ctx, x - 250, y - 80, 500, 160, C.toska, l, t0, (xx, yy) => { t(ctx, nm, xx + 40, yy + 66, 44, { weight: 800, color: C.krem }); t(ctx, s, xx + 40, yy + 120, 30, { weight: 600, color: C.krem2 }); });
      const u = ramp(l, Math.max(t0, tJ) + i * 0.2, 0.6); L.panah(ctx, 960, 600, x + (x < 960 ? 260 : -260), y, C.merah, u, { lw: 5, putus: true }); });
    L.lencana(ctx, "4 ALAT SEKALIGUS", 960, 230, C.merah, l, t4, { size: 54 });
  };
  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
