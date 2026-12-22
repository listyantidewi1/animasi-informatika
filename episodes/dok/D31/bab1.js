/* D31 bab 1 — Undangan wawancara: jendela "Pesan Masuk" rekruter (tanpa logo), tahap rekrutmen, panggilan video + kalender 14 Nov,
   repository diunduh ke komputer pribadi, kode penyerang ikut terbawa, catatan "yang tidak diumumkan", komputer pribadi jadi pintu masuk. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d31, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  const HARI = [10, 11, 12, 13, 14, 15, 16].map((d, i) => ({ d, lbl: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"][i] }));
  // pohon file repository; o.jahat = alpha sorot file tersembunyi
  function pohon(ctx, x, y, w, l, t0, o = {}) { L.kertas(ctx, x, y, w, 420, l, t0, (x0, y0) => {
    t(ctx, "tes-coding/", 36, 64, 36, { mono: true, weight: 800 });
    const F = ["README.md", "package.json", "src/kasir.js", "test/kasir.test.js", "...", "(file lain)"];
    F.forEach((f, i) => { const yy = 120 + i * 48; const jahat = i === 5 && (o.jahat || 0) > 0;
      if (jahat) { ctx.fillStyle = D.hexA(C.merah, 0.18 * o.jahat); ctx.fillRect(20, yy - 34, w - 40, 46); }
      t(ctx, (i === 4 ? "  " : "  ├ ") + (jahat ? "kode penyerang" : f), 36, yy, 30, { mono: true, weight: jahat ? 800 : 500, color: jahat ? C.merah : C.tinta }); });
  }, { rot: o.rot || 0.01 }); }
  S.b1_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tR = at(b, "Seseorang", 3), tL = at(b, "LinkedIn.", 9), tP = at(b, "Ia menawarkan", 10), tE = at(b, "di Eropa.", 14);
    L.chat(ctx, 760, 150, 1040, 700, [
      { at: tR + 0.4, s: "Halo! Saya rekruter untuk sebuah perusahaan fintech besar di Eropa.", dari: "r" },
      { at: tP, s: "Kami sedang mencari Backend Engineer, dan profil Anda sangat cocok. Tertarik ngobrol?", dari: "r" },
      { at: tE + 0.3, s: "Boleh, ceritakan lebih lanjut.", dari: "k" }], l, tt, { a: ramp(l, tR - 0.6, 0.5), nama: "Rekruter", peran: "Talent Acquisition · fintech Eropa" });
    L.kertas(ctx, 140, 260, 520, 300, l, 0.4, (x, y, w) => { t(ctx, "AWAL NOVEMBER 2026", 40, 70, 28, { mono: true, weight: 800, color: C.merah, ls: 2 });
      t(ctx, "pesan langsung", 40, 140, 44, { weight: 800 }); t(ctx, "lewat LinkedIn", 40, 196, 44, { weight: 800, color: C.biru, a: ramp(l, tL - 0.6, 0.4) });
      t(ctx, "posisi: backend engineer", 40, 256, 30, { weight: 600, color: C.tinta2, a: ramp(l, tP, 0.4) }); }, { rot: -0.02, klip: true });
    L.sumber(ctx, "1Password (17 Des 2026)", ramp(l, tR, 0.5));
  };
  S.b1_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tO = at(b, "obrolan singkat", 6), tT = at(b, "tes teknis.", 9);
    L.chat(ctx, 760, 150, 1040, 700, [{ at: -1, s: "Halo! Saya rekruter untuk sebuah perusahaan fintech besar di Eropa.", dari: "r" },
      { at: -1, s: "Kami sedang mencari Backend Engineer, dan profil Anda sangat cocok. Tertarik ngobrol?", dari: "r" }, { at: -1, s: "Boleh, ceritakan lebih lanjut.", dari: "k" }], l, tt, { a: 0.55, nama: "Rekruter", peran: "Talent Acquisition · fintech Eropa" });
    L.kertas(ctx, 140, 200, 560, 640, l, 0.3, (x, y, w) => { t(ctx, "TAHAP REKRUTMEN", 40, 70, 28, { mono: true, weight: 800, color: C.tinta2, ls: 2 });
      ["Obrolan singkat", "Wawancara", "Tes teknis"].forEach((s, i) => { const t0 = [tO - 0.4, tO + 0.6, tT - 0.4][i]; const u = ramp(l, t0, 0.4);
        t(ctx, (i + 1) + ".", 40, 180 + i * 150, 50, { weight: 900, color: C.tinta2, a: u }); t(ctx, s, 100, 180 + i * 150, 48, { weight: 800, a: u });
        L.cap(ctx, "WAJAR", 400, 230 + i * 150, C.hijau, l, t0 + 0.4, { size: 26, rot: -0.1 }); }); }, { rot: 0.01 });
  };
  S.b1_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tC = at(b, "live coding challenge,", 3), tD = at(b, "empat belas November,", 10), tU = at(b, "mengunduh", 13), tP = at(b, "komputer pribadinya,", 17), tK = at(b, "bukan di laptop kantor.", 19);
    L.vidcall(ctx, 130, 160, 900, 470, l, tt, { a: ramp(l, 0.2, 0.5) });
    L.kalender(ctx, 130, 670, 900, HARI, l, { a: ramp(l, tC, 0.5), aktif: l > tD ? 14 : null, h: 190, tanda: { 14: { s: "TES", at: tD + 0.3, size: 24 } } });
    const u = ramp(l, tU - 0.3, 0.5);
    L.laptop(ctx, 1440, 430, 0.85, { a: u, label: "komputer pribadi", labelCol: C.krem, layar: (x, y, w, h) => { ctx.fillStyle = "#1E2A30"; ctx.fillRect(x, y, w, h);
      t(ctx, "mengunduh tes-coding/", x + 30, y + 70, 28, { mono: true, weight: 600, color: C.krem }); const p = clamp((l - tU) / 2.2);
      ctx.fillStyle = "#3A4A52"; ctx.fillRect(x + 30, y + 110, w - 60, 26); ctx.fillStyle = C.toska; ctx.fillRect(x + 30, y + 110, (w - 60) * p, 26);
      t(ctx, Math.round(p * 100) + "%", x + 30, y + 190, 30, { mono: true, weight: 700, color: C.toska }); } });
    L.lencana(ctx, "BUKAN LAPTOP KANTOR", 1440, 820, C.tinta, l, tK, { size: 34, rot: -0.03 });
  };
  S.b1_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.12 });
    const tK = at(b, "kode milik penyerang.", 3);
    L.laptop(ctx, 520, 470, 1.05, { label: "komputer pribadi", layar: (x, y, w, h) => { ctx.fillStyle = "#1E2A30"; ctx.fillRect(x, y, w, h);
      t(ctx, "tes-coding/  ✓ selesai", x + 30, y + 70, 30, { mono: true, weight: 600, color: C.krem }); } });
    pohon(ctx, 1080, 220, 700, l, 0.2, { jahat: ramp(l, tK, 0.4) });
    L.cap(ctx, "IKUT TERBAWA", 1560, 690, C.merah, l, tK + 0.5, { size: 40 });
    if (l > tK) D.glow(ctx, 1300, 460, 200, C.merah2, 0.35 * ramp(l, tK, 0.5) * (0.8 + 0.2 * Math.sin(tt * 4)));
  };
  S.b1_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "bahasa pemrograman", 2), tC = at(b, "bagaimana tepatnya", 4), tT = at(b, "tidak akan menebak-nebak.", 8), tA = at(b, "apa yang mereka tulis,", 11), tP = at(b, "pola serangan serupa", 13);
    L.kertas(ctx, 140, 180, 780, 640, l, 0.2, (x, y, w) => { t(ctx, "TIDAK DIUMUMKAN 1PASSWORD", 40, 70, 28, { mono: true, weight: 800, color: C.merah, ls: 2 });
      L.butir(ctx, [{ s: "bahasa pemrograman tesnya", tanda: "✗", at: tB, col: C.merah }, { s: "cara kode penyerang berjalan", tanda: "✗", at: tC, col: C.merah }], 40, 170, w - 80, l, { size: 40, lh: 100 });
      L.cap(ctx, "TIDAK DITEBAK", 390, 480, C.tinta, l, tT, { size: 44, rot: -0.06 }); }, { rot: -0.015 });
    L.kertas(ctx, 1000, 180, 780, 640, l, tA - 0.4, (x, y, w) => { t(ctx, "YANG KITA PAKAI", 40, 70, 28, { mono: true, weight: 800, color: C.hijau, ls: 2 });
      L.butir(ctx, [{ s: "tulisan resmi 1Password", tanda: "✓", at: tA, col: C.hijau, ket: "laporan akar masalah + analisis teknis" }, { s: "laporan peneliti keamanan", tanda: "✓", at: tP, col: C.hijau, ket: "Microsoft, Maret 2026" }], 40, 170, w - 80, l, { size: 40, lh: 130 }); }, { rot: 0.015 });
  };
  S.b1_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "lebih aman,", 3), tJ = at(b, "pintu masuk", 12);
    L.laptop(ctx, 480, 450, 0.9, { label: "komputer pribadi", layar: (x, y, w, h) => { ctx.fillStyle = "#1E2A30"; ctx.fillRect(x, y, w, h); t(ctx, "tes-coding/", x + 30, y + 70, 30, { mono: true, weight: 600, color: C.krem }); } });
    L.laptop(ctx, 1440, 450, 0.9, { label: "laptop kantor", col: "#2E3B4A", a: ramp(l, tJ - 1.5, 0.5), layar: (x, y, w, h) => { ctx.fillStyle = "#101820"; ctx.fillRect(x, y, w, h); L.ikon(ctx, "gembok", x + w / 2, y + h / 2, 1.4, "#8FA3B8"); } });
    L.cap(ctx, "LEBIH AMAN?", 480, 160, C.hijau, l, tA, { size: 44, rot: -0.08 });
    L.panah(ctx, 760, 430, 1150, 430, C.merah2, ramp(l, tJ, 0.7), { lw: 10, kepala: 34 });
    L.lencana(ctx, "PINTU MASUK", 960, 360, C.merah, l, tJ + 0.4, { size: 40 });
  };
  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
