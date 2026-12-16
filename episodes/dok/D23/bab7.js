/* D23 bab 7 — Hitungan skala: laporan Neon (tahun dan ratusan orang), ukuran kota vs perkiraan peta, hal yang tak ada di kota AI,
   kesalahan ada di sambungan antarfitur, catatan Zelnick, maket vs rumah. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d23, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, N = C.neon;
  const S = {};
  S.b7_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "07" });
    const u = eout(clamp((l - at(b, "Neon,", 2)) / 1.2));
    L.kartu(ctx, 460, 220, 1000, 560, C.kuning, l, 0.3, (X, Y) => {
      t(ctx, "LAPORAN.md · Neon", X + 50, Y + 90, 48, { mono: true, weight: 800, color: C.kuning });
      ctx.fillStyle = "rgba(234,243,251,0.1)"; for (let i = 0; i < 6; i++) ctx.fillRect(X + 50, Y + 160 + i * 60, lerp(200, 880 - (i % 3) * 120, u), 18);
      t(ctx, "jauh dari “beberapa bulan”", X + 500, Y + 520, 40, { weight: 800, color: C.merah, align: "center", a: ramp(l, at(b, "jauh dari", 7), 0.5) }); });
  };
  S.b7_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "07" });
    L.judul(ctx, "Perkiraan Neon sendiri", l, 0.2, { y: 190, size: 52, kecil: "GAME DUNIA TERBUKA SEKELAS AAA" });
    const tA = at(b, "dua ratus lima puluh", 4), tB = at(b, "Tanpa AI", 11);
    const R = (y, judul, orang, tahun, col, t0) => L.kartu(ctx, 260, y, 1400, 230, col, l, t0, (X, Y) => {
      t(ctx, judul, X + 40, Y + 70, 36, { weight: 800, color: col }); t(ctx, orang, X + 40, Y + 170, 64, { weight: 900 }); t(ctx, tahun, X + 1360, Y + 170, 64, { weight: 900, align: "right", color: C.tinta }); });
    R(300, "dengan AI", "250–600 orang", "4–6 tahun", C.hijau, tA - 0.5);
    R(580, "tanpa AI", "500–1.500+ orang", "5–8+ tahun", C.tinta2, tB - 0.3);
    t(ctx, "kutipan LAPORAN.md Gemini 4 Neon, 17 Des 2026", 1660, 870, 22, { mono: true, weight: 600, color: C.tinta2, align: "right", a: ramp(l, tB, 0.5) });
  };
  S.b7_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "07" });
    const tP = at(b, "dua puluh sampai empat puluh", 4), tS = at(b, "model yang disebut Sweeney", 10);
    L.batang(ctx, 300, 260, 1100, [["tanpa AI (GTA 6)", 10, C.tinta2, "± 10 tahun"], ["perkiraan Neon, dengan AI", 7, N, "6–8 tahun · 20–40% lebih cepat"], ["klaim Epic, dengan AI", 0.4, C.kuning, "beberapa bulan"]], l, tP - 1.5, { max: 10, bh: 70, gap: 80, jeda: 0.8 });
    ctx.save(); ctx.globalAlpha *= 1 - 0.6 * ramp(l, tS, 0.8); L.kutip(ctx, 300, 680, 700, "Tim Sweeney", "CEO Epic Games", "Itu benar.", l, tS - 0.5, { col: C.merah, size: 40 }); ctx.restore();
    L.kutip(ctx, 1060, 680, 620, "Gemini 4 Neon", "model yang ia sebut", "Tetap hitungan tahun.", l, tS + 1, { col: N, size: 40, sumber: "ringkasan" });
  };
  S.b7_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "07" });
    const u = eout(clamp((l - 1) / 1.5)), s = 320 * u;
    ctx.strokeStyle = N; ctx.lineWidth = 4; ctx.strokeRect(960 - s, 560 - s, 2 * s, 2 * s);
    for (let i = 1; i < 4; i++) { ctx.strokeStyle = D.hexA(N, 0.4); ctx.beginPath(); ctx.moveTo(960 - s + i * s / 2, 560 - s); ctx.lineTo(960 - s + i * s / 2, 560 + s); ctx.moveTo(960 - s, 560 - s + i * s / 2); ctx.lineTo(960 + s, 560 - s + i * s / 2); ctx.stroke(); }
    t(ctx, "Kota Surya", 960, 570, 60, { weight: 900, color: N, align: "center", a: u });
    L.garisUkur(ctx, 640, 905, 1280, 905, "± 240 m", { u: eout(clamp((l - at(b, "dua ratus empat puluh", 4)) / 1)), col: C.sian });
    L.garisUkur(ctx, 1340, 240, 1340, 880, "± 240 m", { u: eout(clamp((l - at(b, "dua ratus empat puluh", 4) - 0.6) / 1)), col: C.sian });
    L.lencana(ctx, "< 0,06 km²", 1620, 560, C.kuning, l, at(b, "kurang dari enam persen", 8), { size: 40 });
  };
  S.b7_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "07" });
    const tM = at(b, "perkiraan para penggemar", 5), tZ = at(b, "seribu kali", 12), z = eio(clamp((l - tM) / 5));
    const k = lerp(360, 9.6, z);   // sisi Kota Surya dalam piksel (tampilan mundur)
    // wilayah perkiraan: bentuk generik (bukan peta asli)
    const S2 = k * Math.sqrt(80 / 0.0576);
    ctx.save(); ctx.translate(960, 560); ctx.fillStyle = D.hexA(C.sian, 0.1); ctx.strokeStyle = D.hexA(C.sian, 0.7); ctx.lineWidth = 3; ctx.setLineDash([14, 10]);
    ctx.beginPath(); for (let i = 0; i < 24; i++) { const an = i / 24 * Math.PI * 2, r = S2 * 0.55 * (1 + 0.12 * Math.sin(i * 2.3) + 0.08 * Math.cos(i * 5.1)); ctx.lineTo(Math.cos(an) * r * 1.2, Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = N; ctx.lineWidth = 4; ctx.strokeRect(-k / 2, -k / 2, k, k); ctx.fillStyle = N; if (k < 30) { ctx.fillRect(-k / 2, -k / 2, k, k); } ctx.restore();
    if (k < 60) { ctx.strokeStyle = C.kuning; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(975, 545); ctx.lineTo(1180, 380); ctx.stroke(); t(ctx, "Kota Surya", 1190, 370, 34, { weight: 800, color: N }); }
    t(ctx, "luas resmi: belum pernah disebut", 960, 170, 38, { weight: 800, align: "center", a: ramp(l, 0.4, 0.5) });
    L.lencana(ctx, "perkiraan penggemar: 80 – 125+ km²", 960, 250, C.sian, l, tM, { size: 34 });
    L.lencana(ctx, "> 1.000 × lebih luas", 960, 880, C.kuning, l, tZ, { size: 46 });
    t(ctx, "bentuk wilayah ilustrasi, bukan peta asli", 1800, 920, 26, { mono: true, weight: 600, color: C.tinta2, align: "right", a: ramp(l, tM, 0.5) });
  };
  S.b7_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "07" });
    L.judul(ctx, "Yang belum ada di kota buatan AI", l, 0.2, { y: 180, size: 50 });
    const I = [["jalan dan gedung yang dirancang + diperiksa manusia", "setiap jalan"], ["cerita", "Ada cerita"], ["misi", "misi"], ["aktor suara", "aktor suara"], ["musik", "musik"], ["pengujian di berbagai perangkat", "pengujian"]];
    I.forEach(([s, ph], i) => { const y = 270 + i * 100, t0 = at(b, ph, 2 + i * 1.5), a = ramp(l, t0, 0.4); if (a <= 0) return;
      ctx.strokeStyle = C.tinta2; ctx.lineWidth = 3; ctx.strokeRect(360, y, 50, 50); t(ctx, s, 450, y + 40, 40, { weight: 700, a });
      if (l > at(b, "tidak punya satu pun", 14)) t(ctx, "✕", 385, y + 42, 44, { weight: 900, color: C.merah, align: "center" }); });
  };
  S.b7_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "07", gelap: 0.15 }); t(ctx, "Lihat lagi kesalahannya", 960, 210, 52, { weight: 800, align: "center", a: ramp(l, 0.4, 0.5) });
    const T = [["astra", 14, "Mobil Astra tersangkut", "Mobil Astra"], ["neon", 20, "Kamera Neon masuk gedung", "Kamera Neon"], ["fable", 3.5, "Fable: lima berkas tak tersambung", "Fable menulis"]];
    T.forEach(([k, m, s, ph], i) => { const t0 = at(b, ph, 3 + i * 3); L.klip(ctx, k, m, l - t0, 120 + i * 580, 330, 520, { a: ramp(l, t0, 0.5), rek: false, label: s }); });
  };
  S.b7_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "07" });
    const tS = at(b, "di sambungan antarfitur", 4), tV = at(b, "Vogel benar", 16);
    L.pohon(ctx, l, { cx: 960, by: 850, u: 1, warna: () => C.hijau, sambung: () => ramp(l, tS, 0.8) });
    t(ctx, "fitur: hijau  ·  sambungan: merah", 960, 170, 40, { weight: 800, align: "center", a: ramp(l, tS + 1, 0.5) });
    L.lencana(ctx, "menyatukan kembali = pekerjaan paling sulit", 1400, 860, C.merah, l, at(b, "paling sulit", tV + 6), { size: 34 });
  };
  S.b7_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "07" });
    L.kutip(ctx, 260, 250, 1400, "Strauss Zelnick", "CEO Take-Two · wawancara GamesIndustry.biz, 2026", "AI generatif sama sekali tidak berperan dalam game yang sedang dibuat Rockstar. Dunia mereka dibuat dengan tangan.", l, at(b, "Strauss Zelnick", 2), { col: C.sian, size: 44, sumber: "diterjemahkan, parafrase" });
    L.lencana(ctx, "belum menanggapi klaim Epic secara langsung", 960, 900, C.tinta2, l, at(b, "belum menanggapi", 12), { size: 32, isi: false });
  };
  S.b7_10 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "07" });
    const tI = at(b, "mengesankan", 1.5), tM = at(b, "Jarak dari prototipe", 12), u = eio(clamp((l - tM - 3) / 3));
    [["12–23 menit", tI + 1], ["± Rp50.000", at(b, "lima puluh ribu", 5)], ["kota yang bisa dijelajahi", at(b, "bisa dijelajahi", 8)]].forEach(([s, t0], i) => L.lencana(ctx, s, 400 + i * 560, 200, C.hijau, l, t0, { size: 34 }));
    // maket kecil -> rumah penuh (garis cetak biru)
    const s = lerp(0.35, 1.2, u), cx = 960, by = 840; ctx.save(); ctx.globalAlpha *= ramp(l, tM, 0.6); ctx.translate(cx, by); ctx.scale(s, s);
    ctx.strokeStyle = u < 0.5 ? C.kuning : C.sian; ctx.lineWidth = 5 / s; ctx.strokeRect(-220, -300, 440, 300); ctx.beginPath(); ctx.moveTo(-260, -300); ctx.lineTo(0, -470); ctx.lineTo(260, -300); ctx.stroke();
    ctx.strokeRect(-50, -150, 100, 150); ctx.strokeRect(-180, -240, 90, 80); ctx.strokeRect(90, -240, 90, 80); ctx.restore();
    t(ctx, u < 0.5 ? "maket" : "rumah yang bisa ditinggali", 960, 905, 40, { weight: 800, align: "center", color: u < 0.5 ? C.kuning : C.sian, a: ramp(l, tM, 0.6) });
  };
  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
