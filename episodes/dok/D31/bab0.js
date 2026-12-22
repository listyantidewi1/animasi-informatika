/* D31 bab 0 — Kait "jawaban salah dulu": map TES CODING masuk ke meja, pertanyaan, tebakan umum (server diserang dari luar),
   cap SALAH, pengumuman 1Password 17 Des, pertanyaan lima hari + laptopmu, isi video. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d31, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  // server rak sederhana
  function server(ctx, x, y, s, tt, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = "#3B3F45"; ctx.fillRect(-90, -120 + i * 62, 180, 54); ctx.fillStyle = (Math.sin(tt * 4 + i) > 0) ? "#46A758" : "#2A5A3A"; ctx.beginPath(); ctx.arc(60, -93 + i * 62, 7, 0, 6.29); ctx.fill();
      ctx.fillStyle = "#555B63"; ctx.fillRect(-70, -100 + i * 62, 90, 8); } ctx.restore(); }
  const TEBAK = (ctx, l, tt, t0, o = {}) => L.kertas(ctx, 1010, 250, 760, 520, l, t0, (x, y, w, h) => {
    t(ctx, "TEBAKAN UMUM", 40, 64, 28, { mono: true, weight: 800, color: C.tinta2, ls: 2 });
    t(ctx, "Server diserang dari luar", 40, 128, 46, { weight: 800, color: C.tinta, fit: 680 });
    server(ctx, 380, 320, 0.95, tt);
    [[-1, 0.35], [1, 0.55], [-1, 0.8]].forEach(([sx, k], i) => { const u = ramp(o.l2 == null ? l : o.l2, (o.panah || t0) + i * 0.25, 0.5);
      const x0 = sx < 0 ? 70 : 690, y0 = 220 + i * 90; L.panah(ctx, x0, y0, sx < 0 ? 270 : 490, y0 + 40, C.merah, u, { lw: 6 }); });
    t(ctx, "menebak kata sandi · celah yang belum ditambal", 380, 492, 26, { weight: 600, color: C.tinta2, align: "center" });
  }, { rot: 0.02, klip: true });
  S.b0_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const u = eout(clamp((l - 0.1) / 1.0)), tQ = at(b, "Bagaimana", 2), tJ = at(b, "jutaan orang", 5), tB = at(b, "dibobol?", 7);
    L.map(ctx, lerp(-800, 160, u), 380, 720, 480, { judul: "TES CODING", label: "Kandidat #031", rot: -0.04 });
    L.kertas(ctx, 960, 230, 820, 300, l, tQ - 0.3, (x, y, w) => {
      L.para(ctx, "Bagaimana perusahaan pengelola kata sandi bisa dibobol?", 44, 96, 50, w - 88, { weight: 800 }); }, { rot: 0.015 });
    L.kertas(ctx, 1060, 600, 620, 220, l, tJ - 0.2, (x, y, w) => { L.ikon(ctx, "brankas", 110, 110, 1.05, C.tinta);
      t(ctx, "menjaga rahasia", 210, 96, 36, { weight: 700, color: C.tinta2 }); t(ctx, "jutaan orang", 210, 150, 52, { weight: 900, color: C.tinta }); }, { rot: -0.02 });
    L.cap(ctx, "?", 1660, 300, C.merah, l, tB, { size: 90, rot: 0.1 });
  };
  S.b0_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.map(ctx, 160, 380, 720, 480, { judul: "TES CODING", label: "Kandidat #031", rot: -0.04 });
    TEBAK(ctx, l, tt, 0.2, { panah: at(b, "diserang dari luar", 2) });
  };
  S.b0_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "salah.", 0.6), tP = at(b, "Pada tanggal", 2), tT = at(b, "sebuah tes coding,", 9), tW = at(b, "wawancara kerja.", 13);
    const geser = eio(clamp((l - tP) / 0.8));
    ctx.save(); ctx.translate(lerp(0, 1390, geser), lerp(0, 760, geser)); ctx.scale(lerp(1, 0.55, geser), lerp(1, 0.55, geser)); ctx.translate(lerp(0, -1390, geser), lerp(0, -760, geser)); ctx.globalAlpha *= lerp(1, 0.8, geser);
    TEBAK(ctx, l, tt, -1); L.cap(ctx, "SALAH", 1390, 520, C.merah, l, tS, { size: 110, rot: -0.14 }); ctx.restore();
    const bk = eio(clamp((l - tT) / 0.8));
    L.map(ctx, 160, 380, 720, 480, { judul: "TES CODING", label: "Kandidat #031", rot: -0.04, buka: bk, isi: (x, y, w, h) => {
      t(ctx, "Berawal dari sini.", 40, 90, 44, { weight: 900, color: C.merah });
      L.para(ctx, "Tes coding yang dikerjakan developer 1Password sendiri, saat wawancara kerja.", 40, 170, 34, w - 80, { weight: 600, a: ramp(l, tW, 0.5) }); } });
    L.kertas(ctx, 960, 170, 600, 220, l, tP, (x, y, w) => { t(ctx, "PENGUMUMAN RESMI", 40, 60, 26, { mono: true, weight: 800, color: C.merah, ls: 2 });
      t(ctx, "1Password", 40, 130, 56, { weight: 900 }); t(ctx, "17 Desember 2026", 40, 182, 32, { weight: 600, color: C.tinta2 }); }, { rot: 0.02, klip: true });
    L.sumber(ctx, "1Password, laporan akar masalah (17 Des 2026)", ramp(l, tP + 0.5, 0.5));
  };
  S.b0_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "Tes itu", 0.3), tL = at(b, "lima hari", 6), tM = at(b, "laptopmu", 11);
    L.map(ctx, 140, 300, 620, 420, { judul: "TES CODING", label: "Kandidat #031", rot: -0.03, a: 1 });
    L.kertas(ctx, 200, 760 - 20, 520, 110, l, tB + 1.2, () => { t(ctx, "terlihat biasa saja", 260, 72, 40, { weight: 800, color: C.tinta2, align: "center" }); }, { rot: 0.01 });
    const hari = [14, 15, 16, 17, 18, 19].map((d, i) => ({ d, lbl: ["Jum", "Sab", "Min", "Sen", "Sel", "Rab"][i] }));
    const tanda = {}; hari.forEach((h, i) => tanda[h.d] = { s: "?", at: tL + 0.25 * i, size: 30 });
    L.kalender(ctx, 860, 210, 920, hari, l, { a: ramp(l, tL - 0.6, 0.5), tanda });
    L.laptop(ctx, 1320, 600, 0.85, { a: ramp(l, tM - 0.6, 0.5), label: "laptopmu?", layar: (x, y, w, h) => { ctx.fillStyle = "#1E2A30"; ctx.fillRect(x, y, w, h); t(ctx, "~/tes-coding $ _", x + 30, y + 60, 30, { mono: true, weight: 600, color: C.toska }); } });
  };
  S.b0_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "menelusuri kronologinya,", 2), tC = at(b, "mencoba sendiri", 4), tA = at(b, "cara mengerjakan", 8);
    const P = [["Kronologi", "14 sampai 19 November", C.merah, tK], ["Uji sendiri", "tiga cara kode tersembunyi berjalan", C.kuning, tC], ["Cara aman", "mengerjakan tes coding", C.hijau, tA]];
    P.forEach(([j, s, col, t0], i) => L.map(ctx, 150 + i * 570, 360, 480, 380, { a: ramp(l, t0 - 0.2, 0.4), label: "Bagian " + (i + 1), rot: (i - 1) * 0.03, buka: eio(clamp((l - t0) / 0.6)), isi: (x, y, w) => {
      t(ctx, j, 30, 90, 50, { weight: 900, color: col, fit: w - 60 }); L.para(ctx, s, 30, 170, 34, w - 60, { weight: 600 }); } }));
  };
  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
