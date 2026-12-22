/* D32 bab 6 — Jadi, perlu pindah ke Opus 5.6? Jawaban untuk pelanggan Claude, tugas ringan, Helium sebagai draf cepat,
   pengingat aturan pengalihan, lalu ajakan menulis A/B/C di komentar dengan tiga layar menyala (layar akhir bebas teks besar). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d32, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, pop = L.pop;
  const S = {}, ACAK = L.ACAK;
  S.b6_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tY = at(b, "hampir pasti ya", 5), tH = at(b, "harganya sama", 7.5), tR = at(b, "lebih rapi", 9), tL = at(b, "lebih sedikit", 11);
    L.spanduk(ctx, "Perlu pindah ke Opus 5.6?", l, 0.2, { y: 170, size: 54 });
    L.peserta(ctx, "o56", 520, 520, 1.3, l, 1.2, { glow: true });
    const p = pop(l, tY); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(520, 790); ctx.scale(lerp(1.5, 1, p.sp), lerp(1.5, 1, p.sp));
      t(ctx, "Pelanggan Claude: YA", 0, 0, 46, { weight: 900, color: C.benar, align: "center" }); ctx.restore(); }
    [["harga sama", tH], ["hasil lebih rapi", tR], ["giliran lebih sedikit", tL]].forEach(([s, t0], i) => {
      const u = ramp(l, t0 - 0.2, 0.4); L.panel(ctx, 960, 330 + i * 150, 760, 120, { a: u, dy: (1 - u) * 20, col: C.benar, isi: (x, y) => {
        t(ctx, "✓", x + 60, y + 82, 60, { weight: 900, color: C.benar, align: "center" }); t(ctx, s, x + 120, y + 78, 46, { weight: 800, color: C.krem }); } }); });
  };
  S.b6_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.15 });
    const tK = at(b, "perbedaannya kecil", 4), t12 = at(b, "dua belas soal", 9), tM = at(b, "lebih murah", 14);
    L.spanduk(ctx, "Tugas ringan: bedanya kecil", l, 0.2, { y: 170, size: 52 });
    L.papan(ctx, 460, 260, 1000, "Ronde 1: soal benar", [["Opus 5.6", C.o56, "12 / 12"], ["Opus 5.5", C.o55, "12 / 12"], ["Gemini Helium", C.hel, "12 / 12"]],
      { a: ramp(l, t12 - 0.6, 0.5), rh: 120, pw: 280 });
    L.pil(ctx, "model yang lebih murah pun cukup", 960, 880, C.bohlam, l, tM, { size: 32 });
  };
  S.b6_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 });
    const t8 = at(b, "delapan menit", 3), tD = at(b, "draf yang cepat", 10), tR = at(b, "rapikan sendiri", 15);
    L.layar(ctx, 300, 200, 900, 506, tt, (cx, cy, cw, ch) => L.film(ctx, "hel", clamp(18.2 + (l * 0.6) % 4.5, 0, 23.9), cx, cy, cw, ch));
    t(ctx, "Gemini Helium", 750, 800, 50, { weight: 900, color: C.hel, align: "center" });
    L.pil(ctx, "film utuh dalam 8 menit", 1530, 330, C.hel, l, t8, { size: 34 });
    L.pil(ctx, "cocok untuk draf cepat", 1530, 470, C.bohlam, l, tD, { size: 34 });
    L.pil(ctx, "lalu dirapikan sendiri", 1530, 610, C.krem, l, tR, { size: 34 });
  };
  S.b6_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.spanduk(ctx, "Waspadai aturan pengalihan", l, 0.2, { y: 170, size: 52 });
    const T = [at(b, "biologi", 4), at(b, "kriptografi", 5.5), at(b, "riset pelatihan model", 7)], tM = at(b, "model yang lebih lama", 10), tP = at(b, "pemberitahuannya", 14);
    ["biologi", "kriptografi", "riset pelatihan model"].forEach((s, i) => { const u = ramp(l, T[i] - 0.2, 0.4);
      L.panel(ctx, 220, 300 + i * 160, 560, 120, { a: u, dy: (1 - u) * 20, col: C.salah, isi: (x, y, w) => t(ctx, s, x + w / 2, y + 76, 44, { weight: 800, color: C.krem, align: "center", fit: w - 40 }) });
      L.panah(ctx, 800, 360 + i * 160, 1150, 520, C.salah, ramp(l, tM - 0.3 + i * 0.15, 0.5), { putus: true, lw: 6 }); });
    L.panel(ctx, 1170, 440, 540, 160, { a: ramp(l, tM, 0.4), col: C.bohlam, isi: (x, y, w) => t(ctx, "dijawab model lama", x + w / 2, y + 96, 44, { weight: 900, color: C.bohlam, align: "center", fit: w - 40 }) });
    L.pil(ctx, "perhatikan pemberitahuannya", 1440, 700, C.bohlam, l, tP, { size: 32 });
  };
  S.b6_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "satu uji", 1), tF = at(b, "paling lucu", 6), tA = at(b, "kolom komentar", 9), tU = at(b, "ujikan", 13);
    const lw = 480, lh = 270, gap = 60, x0 = 960 - (lw * 3 + gap * 2) / 2, y = 240;
    ACAK.forEach((k, i) => { const x = x0 + i * (lw + gap);
      L.layar(ctx, x, y, lw, lh, tt, (cx, cy, cw, ch) => L.film(ctx, k, (tt * 0.9 + i * 5) % 24, cx, cy, cw, ch));
      t(ctx, "ABC"[i], x + lw / 2, y + lh + 80, 64, { weight: 900, color: C.bohlam, align: "center", a: ramp(l, tF, 0.4) });
      t(ctx, L.MODEL[k][0], x + lw / 2, y + lh + 130, 30, { weight: 800, color: L.MODEL[k][1], align: "center", a: ramp(l, tF + 0.3, 0.4) }); });
    L.penonton(ctx, tt, { a: 0.9 });
    L.spanduk(ctx, "Satu uji, satu cerita", l, tS, { y: 150, size: 46 });
    L.pil(ctx, "Film mana paling lucu? Tulis A, B, atau C di komentar", 960, 790, C.bohlam, l, tA, { size: 34 });
    L.pil(ctx, "Tugas apa yang perlu diuji berikutnya?", 960, 890, C.krem, l, tU, { size: 32 });
  };
  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
