/* D32 bab 0 — Kait: cuplikan film boneka satu layar penuh (pembuatnya disebut "AI yang baru dirilis"), lalu layar tancap memutar tiga cuplikan film Maling Tempe berlabel A, B, C tanpa nama
   pembuatnya, lalu tiga keping peserta muncul dengan tanda tanya, ajakan menebak, dan dua janji keterampilan. Jawaban belum dibuka. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d32, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, pop = L.pop;
  const S = {};
  const ACAK = L.ACAK = ["hel", "o56", "o55"];   // urutan A, B, C (dibuka di bab 5)
  function tigaLayar(ctx, tt, l, o = {}) {
    const lw = 520, lh = 292, gap = 60, x0 = 960 - (lw * 3 + gap * 2) / 2, y = o.y || 300;
    ACAK.forEach((k, i) => { const x = x0 + i * (lw + gap), u = ramp(l, (o.t0 || 0.2) + i * 0.35, 0.5);
      L.layar(ctx, x, y, lw, lh, tt, (cx, cy, cw, ch) => L.film(ctx, k, (o.detik || 8) + ((tt * 0.8) % 6), cx, cy, cw, ch), { a: u });
      if (o.huruf !== false) t(ctx, "ABC"[i], x + lw / 2, y + lh + 90, 72, { weight: 900, color: C.bohlam, align: "center", a: u });
      if (o.tanya) t(ctx, "?", x + lw / 2, y + lh + 170, 64, { weight: 900, color: C.krem, align: "center", a: ramp(l, o.tanya + i * 0.25, 0.4) }); });
  }
  // film boneka satu layar penuh, lalu mengecil ke layar tancap menjelang akhir beat
  S.b0_0 = function (ctx, b, l, tt) {
    const tK = at(b, "tidak direkam", 1), tC = at(b, "adalah kode", 7), tN = at(b, "Namun", 11), u = eio(clamp((l - tN) / 1.1));
    // potongan cepat: mengintip, berjingkat, menyambar tempe, ibu menoleh, lalu membeku (akhir cerita tidak dibocorkan)
    const P = [[0, 5.2, 1], [1.75, 8.0, 1], [3.6, 10.4, 1], [5.4, 13.0, 1], [6.4, 14.05, 0.45]]; let d = P[0]; for (const q of P) if (l >= q[0]) d = q;
    const cuplik = Math.min(17.9, d[1] + (l - d[0]) * d[2]);
    L.latar(ctx, tt, { gelap: 0.2 });
    const lw = lerp(1920, 1180, u), lh = lw * 9 / 16, x = 960 - lw / 2, y = lerp(0, 170, u);
    if (u > 0) L.layar(ctx, x, y, lw, lh, tt, (cx, cy, cw, ch) => L.film(ctx, "mnk", cuplik, cx, cy, cw, ch));
    else L.film(ctx, "mnk", cuplik, 0, 0, 1920, 1080);
    ctx.save(); ctx.globalAlpha *= 1 - clamp(u * 2);
    L.pil(ctx, "bukan rekaman kamera", 700, 890, C.krem, l, tK, { size: 38 });
    L.pil(ctx, "semuanya kode dari AI", 1240, 890, C.bohlam, l, tC, { size: 38 }); ctx.restore();
  };
  S.b0_0.noCam = true;
  S.b0_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    tigaLayar(ctx, tt, l, { t0: 0.2 });
    const tP = at(b, "perintah yang sama", 3), tW = at(b, "empat puluh lima", 5.5);
    L.pil(ctx, "satu perintah yang sama", 640, 200, C.bohlam, l, tP, { size: 34 });
    L.pil(ctx, "45 menit per film", 1300, 200, C.krem, l, tW, { size: 34 });
    L.penonton(ctx, tt);
  };
  S.b0_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.15 });
    ctx.save(); ctx.globalAlpha *= 0.45; tigaLayar(ctx, tt, 99, { y: 200, huruf: false }); ctx.restore();
    const t1 = at(b, "Claude Opus 5.6", 0.8), t2 = at(b, "Opus 5.5", 5), t3 = at(b, "Gemini Helium", 8.5);
    [["o56", t1], ["o55", t2], ["hel", t3]].forEach(([k, t0], i) => L.peserta(ctx, k, 480 + i * 480, 660, 1.05, l, t0, { glow: true }));
    t(ctx, "terbaru, baru dirilis", 480, 880, 30, { weight: 700, color: C.o56, align: "center", a: ramp(l, t1 + 1.5, 0.4) });
    t(ctx, "pendahulunya", 960, 880, 30, { weight: 700, color: C.o55, align: "center", a: ramp(l, t2 + 0.8, 0.4) });
    t(ctx, "model murah dari Google", 1440, 880, 30, { weight: 700, color: C.hel, align: "center", a: ramp(l, t3 + 0.8, 0.4) });
  };
  S.b0_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tQ = at(b, "Bisakah kamu menebak", 0.2), tS = at(b, "Simpan dulu", 4), tR = at(b, "ronde kedua", 7);
    tigaLayar(ctx, tt, 99, { y: 260, tanya: tQ + 0.6, detik: 13 });
    L.spanduk(ctx, "Film mana buatan model yang mana?", l, tQ, { y: 160, size: 52 });
    const p = pop(l, tS); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; L.karcis(ctx, 960, 900, 760, 150, { rot: -0.02, isi: (x0, y0, w, h) => {
      t(ctx, "TEBAKANMU:  A = ?   B = ?   C = ?", x0 + 50, y0 + h / 2 + 14, 38, { weight: 900, color: "#6A2A18", fit: w - 320 });
      t(ctx, "dibuka di ronde 2", x0 + w - 115, y0 + h / 2 + 10, 26, { weight: 800, color: "#6A2A18", align: "center", fit: 200, a: ramp(l, tR, 0.4) }); } }); ctx.restore(); }
  };
  S.b0_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 });
    L.spanduk(ctx, "Setelah menonton, kamu akan tahu:", l, 0.2, { y: 200, size: 52 });
    const t1 = at(b, "benar-benar baru", 2.5), t2 = at(b, "perlu pindah", 6);
    [[t1, "apa saja yang benar-benar baru di Opus 5.6", C.o56], [t2, "apakah kamu perlu pindah ke model ini untuk pekerjaanmu", C.bohlam]].forEach(([t0, s, col], i) => {
      const u = ramp(l, t0, 0.5); L.panel(ctx, 260 + i * 720, 360, 680, 330, { a: u, dy: (1 - u) * 40, col, isi: (x, y, w, h) => {
        t(ctx, String(i + 1), x + 60, y + 110, 88, { weight: 900, color: col });
        L.para(ctx, s, x + 140, y + 92, 44, w - 190, { weight: 800, color: C.krem }); } }); });
    L.gerobak(ctx, 1640, 990, 0.7, tt);
  };
  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
