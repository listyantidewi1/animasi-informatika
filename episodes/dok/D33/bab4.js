/* D33 bab 4 — Backup pertama: situs, database lewat --stdin-from-command, snapshots, isi gudang yang terenkripsi. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d33, C = L.C, ramp = L.ramp, at = L.at, t = L.t;
  const { clamp, lerp, eio } = D;
  const S = {};
  S.b4_3 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt);
    D.post(c => { L.lencana(c, "mysqldump gagal → restic ikut gagal", 1240, 620, C.kuning, l, at(b, "mysqldump gagal"), { size: 36 });
      L.lencana(c, "--single-transaction = dump konsisten", 1240, 740, C.gudang, l, at(b, "Opsi single-transaction"), { size: 36, mono: true }); }); };
  S.b4_5 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt);
    D.post(c => L.lencana(c, "hanya byte acak", 1480, 720, C.gudang, l, at(b, "deretan byte acak"), { size: 40, rot: -0.03 })); };
  S.b4_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 });
    L.judul(ctx, "Pemilik gudang tidak bisa membaca data toko", l, 0.2, { y: 190, size: 56, kecil: "INI PENTING" });
    const tK = at(b, "tanpa kunci"), tS = at(b, "disewa dari penyedia"), tE = at(b, "sudah terenkripsi");
    L.mesin(ctx, 430, 720, 0.95, "toko", tt);
    L.mesin(ctx, 1450, 720, 0.95, "gudang", tt);
    // kunci hanya di toko
    const aK = ramp(l, tK, 0.5); if (aK > 0) { ctx.save(); ctx.globalAlpha *= aK; L.kunci(ctx, 430, 330, 1.1, C.kuning); ctx.restore();
      D.post(c => L.chip(c, "kunci repositori hanya di toko", 430, 270, C.kuning, aK, { align: "center", sans: true, size: 30 })); }
    // aliran byte acak ke gudang
    const hx = "73 c1 d4 23 98 61 04 d0 91 de ee c0 05 86 b5 67 8e 89 bb d0 25 ff 5f 84".split(" ");
    for (let i = 0; i < 9; i++) { const u = ((l * 0.35 + i / 9) % 1); const x = lerp(640, 1240, u), y = 520 + Math.sin(i * 2.1) * 40; t(ctx, hx[(i * 3 + Math.floor(l)) % hx.length] + " " + hx[(i * 5 + 1) % hx.length], x, y, 30, { mono: true, weight: 600, color: C.gudang, a: Math.sin(u * Math.PI) * ramp(l, 0.5, 0.5) }); }
    const aS = ramp(l, tS, 0.5); if (aS > 0) D.post(c => { L.chip(c, "boleh disewa dari penyedia lain", 1450, 270, C.gudang, aS, { align: "center", sans: true, size: 30 }); });
    D.post(c => L.chip(c, "yang disimpan: data terenkripsi", 960, 820, C.hijau, ramp(l, tE, 0.4), { align: "center", sans: true, size: 34 }));
  };
  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
