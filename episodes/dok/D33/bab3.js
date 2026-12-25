/* D33 bab 3 — Menyiapkan server toko: restic, data latihan, kunci repositori, sertifikat + sidik jari, toko.env, restic init. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d33, C = L.C, ramp = L.ramp, at = L.at;
  const S = {};
  S.b3_5 = function (ctx, b, l, tt) {
    L.beatLayar(ctx, b, l, tt);
    D.post(c => { L.lencana(c, "kunci hilang = backup tidak bisa dibuka", 1420, 240, C.merah, l, at(b, "tidak akan pernah"), { size: 36, rot: -0.02 });
      L.lencana(c, "simpan salinannya di luar server", 1420, 350, C.kuning, l, at(b, "Simpan salinannya"), { size: 36, rot: -0.02 }); });
  };
  S.b3_6 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt);
    D.post(c => L.lencana(c, "tanda HTTPS-nya bekerja", 1420, 720, C.hijau, l, at(b, "justru tanda"), { size: 38, rot: -0.03 })); };
  S.b3_8 = function (ctx, b, l, tt) {
    L.beatLayar(ctx, b, l, tt, { hlAt: at(b, "diawali AD") });
    D.post(c => L.lencana(c, "SAMA PERSIS  ✓", 1385, 680, C.hijau, l, at(b, "sama persis"), { size: 44, isi: true }));
  };
  S.b3_10 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt, { hlAt: at(b, "alamat repositorinya") });
    D.post(c => L.lencana(c, ".../toko/  ←  nama akun", 1400, 640, C.kuning, l, at(b, "nama toko dan garis miring"), { size: 38, mono: true })); };
  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
