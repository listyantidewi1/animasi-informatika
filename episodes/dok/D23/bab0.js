/* D23 bab 0 — Kait hitung mundur: 10 tahun, 4.000 orang, lalu "beberapa bulan?", tiga AI x $3, tiga cuplikan buram, janji. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d23, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  S.b0_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "00" });
    const u = eout(clamp((l - 0.3) / 1.4)), n = Math.round(10 * u);
    t(ctx, String(n), 860, 640, 360, { weight: 900, color: C.tinta, align: "right", a: ramp(l, 0.2, 0.4) });
    t(ctx, "TAHUN", 900, 640, 150, { weight: 900, color: C.kuning, a: ramp(l, 0.6, 0.4) });
    L.garisUkur(ctx, 300, 760, 1620, 760, "± 10 TAHUN PENGEMBANGAN", { u: eout(clamp((l - 0.5) / 1.6)), col: C.sian, size: 28 });
    t(ctx, "GTA 6 · Rockstar Games", 960, 860, 40, { weight: 700, color: C.tinta2, align: "center", a: ramp(l, at(b, "Rockstar", 3), 0.5) });
  };
  S.b0_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "00" });
    const t0 = at(b, "Empat ribu", 0.1), u = clamp((l - t0) / 3.5);
    t(ctx, L19.fmt(Math.round(4000 * eout(u))), 960, 250, 150, { weight: 900, color: C.tinta, align: "center", a: ramp(l, t0, 0.3) });
    t(ctx, "ORANG", 960, 330, 50, { mono: true, weight: 800, color: C.kuning, align: "center", ls: 8, a: ramp(l, t0 + 0.3, 0.4) });
    L.deret(ctx, 400, 210, 380, 1500, 440, eio(u), C.sian, { kol: 40 });
    t(ctx, "1 ikon = 10 orang · pengembangan + pengujian", 210, 870, 26, { mono: true, weight: 600, color: C.tinta2, a: ramp(l, t0 + 1, 0.5) });
    t(ctx, "sumber: Bloomberg (2026)", 1710, 870, 26, { mono: true, weight: 600, color: C.tinta2, align: "right", a: ramp(l, at(b, "Bloomberg", 6), 0.5) });
  };
  S.b0_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "00" });
    const tA = at(b, "seorang petinggi", 1), tB = at(b, "Tim Sweeney", 7), tC = at(b, "itu benar.", 9.5), tS = tC + 1.2;
    const fade = 1 - ramp(l, tS, 0.6);
    ctx.save(); ctx.globalAlpha *= fade;
    L.kutip(ctx, 160, 170, 1000, "Daniel Vogel", "COO Epic Games · di X, 11–13 Des 2026", "Dengan AI, game sebesar itu bisa dibuat dalam beberapa bulan.", l, tA, { col: C.kuning, size: 40, sumber: "parafrase" });
    L.kutip(ctx, 820, 560, 940, "Tim Sweeney", "CEO Epic Games", "Itu benar.", l, tB, { col: C.merah, size: 56 });
    ctx.restore();
    if (l > tS) { const u = eio(clamp((l - tS) / 1.6));
      ctx.fillStyle = C.sian; ctx.fillRect(260, 470, lerp(1400, 140, u), 90);
      t(ctx, u < 0.5 ? "10 TAHUN" : "BEBERAPA BULAN?", u < 0.5 ? 290 : 440, 535, 56, { weight: 900, color: u < 0.5 ? C.biru0 : C.kuning, a: u < 0.5 ? 1 - u * 2 : (u - 0.5) * 2 }); }
  };
  S.b0_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "00" });
    const tK = at(b, "Jadi, kami", 0.2), tT = at(b, "Tiga model", 1.4), tM = at(b, "tiga dolar", 7);
    L.judul(ctx, "Jadi, kami mengujinya.", l, tK, { y: 220, size: 70 });
    ["astra", "neon", "fable"].forEach((k, i) => L.peserta(ctx, k, 230 + i * 510, 330, 440, 360, l, tT + i * 0.35, { tutup: true }));
    t(ctx, "3 AI  ×  $3", 960, 830, 90, { weight: 900, color: C.kuning, align: "center", a: ramp(l, tM, 0.5) });
  };
  S.b0_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "00" });
    const tA = at(b, "ada AI yang membuat", 0.8), tB = at(b, "mobilnya tersangkut", 5), tC = at(b, "Dan ada AI", 8.5);
    const w = 520;
    L.klip(ctx, "neon", 9, l - tA, 130, 330, w, { a: ramp(l, tA, 0.5), blur: 7, col: C.tinta2, rek: false, label: "AI ?" });
    L.klip(ctx, "astra", 13, l - tB, 700, 330, w, { a: ramp(l, tB, 0.5), blur: 7, col: C.tinta2, rek: false, label: "AI ?" });
    L.klip(ctx, "fable", 3.5, 0, 1270, 330, w, { a: ramp(l, tC, 0.5), blur: 7, col: C.tinta2, rek: false, label: "AI ?" });
    t(ctx, "kota + polisi mengejar", 390, 680, 30, { weight: 700, color: C.tinta, align: "center", a: ramp(l, tA + 1, 0.5) });
    t(ctx, "mobil tersangkut", 960, 680, 30, { weight: 700, color: C.tinta, align: "center", a: ramp(l, tB + 1, 0.5) });
    t(ctx, "lima berkas rapi, lantai kosong", 1530, 680, 30, { weight: 700, color: C.tinta, align: "center", a: ramp(l, at(b, "lantai kosong", tC + 3), 0.5) });
    t(ctx, "?", 960, 860, 110, { weight: 900, color: C.kuning, align: "center", a: ramp(l, at(b, "lantai kosong", tC + 3) + 0.6, 0.5) });
  };
  S.b0_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "00" });
    L.judul(ctx, "Benarkah AI bisa membuat GTA 6 dalam beberapa bulan?", l, 0.2, { y: 250, size: 62, kecil: "SETELAH MENONTON, KAMU AKAN TAHU" });
    const I = [["isi sebuah game dunia terbuka", C.sian, "apa saja isi"], ["bagian yang sudah bisa dikerjakan AI", C.hijau, "bagian mana yang sudah"], ["bagian yang masih membutuhkan manusia", C.kuning, "masih membutuhkan"]];
    I.forEach(([s, col, ph], i) => { const t0 = at(b, ph, 2 + i * 3); L.kartu(ctx, 300, 380 + i * 160, 1320, 120, col, l, t0, (X, Y) => {
      t(ctx, String(i + 1), X + 50, Y + 82, 60, { weight: 900, color: col }); t(ctx, s, X + 130, Y + 78, 46, { weight: 700, color: C.tinta, fit: 1150 }); }); });
  };
  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
