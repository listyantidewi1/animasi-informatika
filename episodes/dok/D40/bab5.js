/* D40 bab 5 — Mengapa agen AI membuatnya lebih berbahaya: penyerang manusia memilih, agen tak lelah memeriksa ribuan alamat,
   jarak tambalan-serangan menyempit (1 hari), dulu aman karena tak dipedulikan, inventaris semua server. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d40, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const TAU = Math.PI * 2;
  const S = {};
  function peta(ctx, n, fn) { for (let i = 0; i < n; i++) { const x = 220 + (i % 24) * 62, y = 320 + Math.floor(i / 24) * 62; fn(i, x, y); } }
  S.b5_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 });
    L.agen(ctx, 960, 470, 2.2, tt, { a: ramp(l, 0.2, 0.6) });
    L.anot(ctx, 460, 650, 1000, 140, l, 0.8, (w, h) => t(ctx, "Mengapa agen AI membuatnya lebih berbahaya?", w / 2, 88, 44, { weight: 900, align: "center", color: C.lampu, fit: w - 60 }));
  };
  S.b5_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "Dulu", 0.3), tW = at(b, "waktunya terbatas", 4), tK = at(b, "dilewati", 7);
    L.kepala(ctx, "Dulu: penyerang manusia", l, tD);
    peta(ctx, 96, (i, x, y) => { const besar = i % 13 === 5; L.server(ctx, x, y, besar ? 0.24 : 0.17, tt, { a: besar ? 1 : (l > tK ? 0.35 : 0.7) }); });
    // sorot manusia hanya ke beberapa server besar
    for (let i = 5; i < 96; i += 13) { const x = 220 + (i % 24) * 62, y = 320 + Math.floor(i / 24) * 62, u = ramp(l, tW + (i / 13) * 0.2, 0.4);
      ctx.strokeStyle = D.hexA(C.lampu, u); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 30, 0, TAU); ctx.stroke(); }
    t(ctx, "hanya sasaran yang menarik", 960, 620, 40, { weight: 800, align: "center", color: C.lampu, a: ramp(l, tW, 0.5) });
    t(ctx, "server kecil dilewati", 960, 690, 36, { weight: 700, align: "center", color: C.garis2, a: ramp(l, tK, 0.5) });
  };
  S.b5_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tL = at(b, "tidak pernah lelah", 1.5), tR = at(b, "ribuan alamat", 4), tC = at(b, "celah yang baru", 6.5), tG = at(b, "ketika gagal", 10);
    L.kepala(ctx, "Sekarang: agen AI", l, 0.1);
    const sc = clamp((l - tR + 0.5) / 4);
    peta(ctx, 96, (i, x, y) => { const kena = (i / 96) < sc; L.server(ctx, x, y, 0.17, tt, { a: 0.75, mati: 0 });
      if (kena) { ctx.strokeStyle = D.hexA(C.merah, 0.8); ctx.lineWidth = 3; ctx.strokeRect(x - 24, y - 24, 48, 48); } });
    const i = Math.floor(clamp(sc) * 95), ax = 220 + (i % 24) * 62, ay = 320 + Math.floor(i / 24) * 62 - 50;
    L.agen(ctx, ax, ay, 0.6, tt, { a: ramp(l, tL - 0.3, 0.4) });
    L.anot(ctx, 340, 630, 1240, 140, l, tC - 0.3, (w, h) => { t(ctx, "coba celah baru", 60, 88, 38, { weight: 800, color: C.merah }); t(ctx, "→", w / 2 - 30, 88, 40, { weight: 800, color: C.garis2 });
      t(ctx, "gagal? coba cara lain", w - 60, 88, 38, { weight: 800, align: "right", color: C.merah, a: ramp(l, tG - 0.3, 0.4) }); }, { aksen: C.merah });
  };
  S.b5_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tJ = at(b, "jarak", 1.5), tN = at(b, "NemesIIS", 7), tS = at(b, "sehari", 10);
    L.kepala(ctx, "Jarak tambalan ke serangan makin pendek", l, 0.1);
    // garis waktu yang menyusut
    const u = eio(ramp(l, tJ, 2.5)), x1 = 300, x2 = lerp(1600, 700, u);
    ctx.strokeStyle = C.garis2; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x1, 500); ctx.lineTo(x2, 500); ctx.stroke();
    ctx.fillStyle = C.hijau; ctx.beginPath(); ctx.arc(x1, 500, 20, 0, TAU); ctx.fill(); ctx.fillStyle = C.merah; ctx.beginPath(); ctx.arc(x2, 500, 20, 0, TAU); ctx.fill();
    t(ctx, "tambalan terbit", x1, 440, 32, { weight: 800, align: "center", color: C.hijau }); t(ctx, "serangan datang", x2, 440, 32, { weight: 800, align: "center", color: C.merah });
    t(ctx, u < 0.5 ? "berminggu-minggu" : "makin cepat", (x1 + x2) / 2, 560, 30, { weight: 700, align: "center", color: C.garis2 });
    L.anot(ctx, 1020, 620, 740, 150, l, tN - 0.2, (w, h) => { t(ctx, "NemesIIS: 8 Des → 9 Des", 40, 66, 34, { weight: 800, mono: true }); t(ctx, "hanya 1 hari", 40, 118, 40, { weight: 900, color: C.merah, a: ramp(l, tS - 0.3, 0.4) }); }, { aksen: C.merah });
  };
  S.b5_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "dulu aman", 2), tS = at(b, "sasaran pertama", 7);
    L.anot(ctx, 170, 300, 760, 420, l, tD - 0.3, (w, h) => { t(ctx, "DULU", w / 2, 80, 44, { weight: 900, align: "center", color: C.garis2 });
      L.server(ctx, w / 2, 250, 0.9, tt, { debu: 1 }); t(ctx, "aman karena tidak ada yang peduli", w / 2, 390, 30, { weight: 700, align: "center", fit: w - 60 }); });
    L.anot(ctx, 990, 300, 760, 420, l, tS - 0.5, (w, h) => { t(ctx, "SEKARANG", w / 2, 80, 44, { weight: 900, align: "center", color: C.merah });
      L.server(ctx, w / 2, 250, 0.9, tt, { debu: 1, kunci: ramp(l, tS + 0.5, 0.5) }); for (let i = 0; i < 3; i++) L.agen(ctx, w / 2 - 220 + i * 220 + (i === 1 ? 0 : 0), i === 1 ? 110 : 250, 0.5, tt, { a: ramp(l, tS, 0.5) });
      t(ctx, "sasaran pertama karena tidak dijaga", w / 2, 390, 30, { weight: 800, align: "center", color: C.merah, fit: w - 60 }); }, { aksen: C.merah });
  };
  S.b5_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "Kabar baiknya", 0.3), tM = at(b, "mengetahui semua server", 5), tL = at(b, "lupa", 10);
    L.kepala(ctx, "Pertahanan paling dasar: daftar lengkap", l, tK);
    L.anot(ctx, 200, 290, 900, 470, l, tM - 0.3, (w, h) => { t(ctx, "Daftar server kita", 40, 70, 38, { weight: 900 });
      ["www", "ppdb", "mail", "staging", "lama"].forEach((s, i) => { const u = ramp(l, tM + i * 0.35, 0.4); const lupa = i >= 3;
        L.centang(ctx, 70, 140 + i * 66, 20, u, lupa ? C.lampu : C.hijau); t(ctx, s + ".sekolah.example", 120, 152 + i * 66, 32, { mono: true, weight: 700, color: lupa ? C.lampu : C.garis, a: u }); }); });
    L.anot(ctx, 1180, 360, 580, 300, l, tL - 0.5, (w, h) => L.para(ctx, "Server yang terlupakan tidak bisa ditambal.", 40, 90, 44, w - 80, { weight: 900, color: C.lampu }), { aksen: C.jingga });
  };
  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
