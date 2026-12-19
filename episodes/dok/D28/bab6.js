/* D28 bab 6 — Struk tagihan: struk kasir kantin per model (tugas bug + tugas game = total), kuota Helium & Neon diubah
   menjadi setara harga API, lalu makna angkanya. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d28, C = L.C, M = L.M;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {}, U = v => K.d28uang(v);
  const tot = k => { const B = K.d28data.B[k].usd, E = K.d28data.E[k].usd; return B == null || E == null ? null : B + E; };
  S.b6_1 = function (ctx, b, l, tt) {
    L.kantin(ctx, tt, { papan: false });
    const rows = L.URUT.map(k => [M[k].pendek + (K.d28data.B[k].biaya.includes("kuota") ? "*" : ""), U(tot(k)), tot(k) != null && tot(k) >= 3.5 ? "#C0392B" : C.tinta]);
    L.struk(ctx, 620, 70, 680, rows, l, 0.3, { judul: "WARUNG UJI AI", sub: "tugas bug + tugas game · 19 Des 2026", rh: 70, size: 38, jeda: 0.5, });
    t(ctx, "* setara harga API dari token di log (dibayar dengan kuota langganan)", 960, 960, 28, { weight: 600, color: C.kertas, align: "center", a: ramp(l, 3.5, 0.5) });
  };
  S.b6_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tq = K.d28kuota || [["helium", "< 2% kuota mingguan"], ["neon", "±1,9% kuota mingguan"]];
    tq.forEach(([k, s], i) => { const x = 180 + i * 840, a = ramp(l, 0.4 + i * 1.5, 0.5); if (a <= 0) return;
      L.gelas(ctx, k, x + 120, 620, 1.6, { nama: false, a }); t(ctx, M[k].nama, x + 260, 380, 50, { weight: 900, color: M[k].col, kapur: true, a });
      t(ctx, s, x + 260, 470, 42, { weight: 800, color: C.kapur, kapur: true, a, fit: 520 }); t(ctx, "≈ " + U(tot(k)) + " harga API", x + 260, 550, 46, { weight: 900, color: C.kuning, kapur: true, a, fit: 520 }); });
  };
  S.b6_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const data = L.URUT.map(k => ({ k, v: tot(k) || 0.01, lab: U(tot(k)) })).sort((a, c) => a.v - c.v);
    L.judul(ctx, "total biaya dua tugas", l, 0.2, { y: 180, size: 56 });
    L.batang(ctx, 170, 320, 1600, data, l, 0.6, { rh: 118, maks: 4.8, labelW: 260, jeda: 0.4 });
  };
  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
