/* D33 bab 5 — Backup otomatis setiap malam: skrip, unit service + timer, uji jalan, peringatan cache, perbaikan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d33, C = L.C, ramp = L.ramp, at = L.at;
  const S = {};
  S.b5_3 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt);
    D.post(c => L.lencana(c, "tanpa forget, tanpa prune", 1380, 700, C.gudang, l, at(b, "tidak berisi"), { size: 40, rot: -0.03 })); };
  S.b5_4 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt, { hlAt: at(b, "prioritas rendah") }); };
  S.b5_5 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt, { hlAt: at(b, "setiap hari") }); };
  S.b5_7 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt, { hlAt: at(b, "unable to open cache") });
    D.post(c => L.lencana(c, "systemd tidak mengisi HOME", 1420, 720, C.kuning, l, at(b, "tidak mengisi"), { size: 38, rot: -0.03 })); };
  S.b5_8 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt, { hlAt: at(b, "CacheDirectory") }); };
  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
