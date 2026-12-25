/* D33 bab 2 — Menyiapkan gudang: semua adegan terminal/nano dari data33.js (log asli), ditambah catatan kecil. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d33, C = L.C, ramp = L.ramp, at = L.at;
  const S = {};
  S.b2_6 = function (ctx, b, l, tt) {
    L.beatLayar(ctx, b, l, tt);
    D.post(c => { L.lencana(c, "simpan di password manager", 1480, 560, C.kuning, l, at(b, "password manager"), { size: 38, rot: -0.03 });
      L.lencana(c, "contoh saja, jangan dipakai", 1480, 680, C.merah, l, at(b, "hanya contoh"), { size: 38, rot: -0.03 }); });
  };
  S.b2_10 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt, { hlAt: at(b, "Opsi append-only") });
    D.post(c => L.lencana(c, "menolak semua penghapusan", 1440, 700, C.gudang, l, at(b, "menolak semua"), { size: 36, rot: -0.03 })); };
  S.b2_11 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt, { hlAt: at(b, "ProtectSystem") }); };
  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
