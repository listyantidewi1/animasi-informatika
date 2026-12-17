/* D23 bab 1 — Klaimnya: linimasa cetak biru 11–15 Des (Astra rilis, Vogel, Misra, Vogel lagi, Sweeney), reaksi, lalu rencana uji. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d23, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  // linimasa di atas: titik tanggal menyala sampai indeks aktif
  const TGL = ["11 Des", "12 Des", "13 Des", "14–15 Des", "16 Des"];
  function lini(ctx, aktif, l) {
    const x0 = 220, x1 = 1700, y = 170; ctx.strokeStyle = C.garis; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    TGL.forEach((s, i) => { const x = lerp(x0, x1, i / (TGL.length - 1)), on = i <= aktif, cur = i === aktif;
      ctx.fillStyle = cur ? C.kuning : on ? C.sian : C.biru1; ctx.strokeStyle = on ? C.sian : C.garis; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, cur ? 14 : 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      t(ctx, s, x, y - 30, 26, { mono: true, weight: 700, color: cur ? C.kuning : on ? C.tinta : C.tinta2, align: "center" }); });
  }
  S.b1_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "01" }); lini(ctx, 0, l);
    const tR = at(b, "merilis", 3), tK = at(b, "dikritik", 6.5), tM = at(b, "meminta maaf", 10);
    L.kartu(ctx, 260, 300, 820, 330, C.astra, l, 0.4, (X, Y) => {
      t(ctx, "RILIS", X + 40, Y + 70, 28, { mono: true, weight: 700, color: C.astra, ls: 3 }); t(ctx, "GPT-6.3 Astra", X + 40, Y + 170, 84, { weight: 900, color: C.tinta, fit: 740 });
      t(ctx, "OpenAI · 11 Desember 2026", X + 40, Y + 240, 34, { weight: 600, color: C.tinta2 }); }, { tab: "MODEL BARU" });
    L.kartu(ctx, 1160, 300, 520, 150, C.merah, l, tK, (X, Y) => { t(ctx, "versi sebelumnya", X + 30, Y + 60, 28, { weight: 600, color: C.tinta2 }); t(ctx, "dikritik keras", X + 30, Y + 112, 44, { weight: 800, color: C.merah }); });
    L.kartu(ctx, 1160, 480, 520, 150, C.kuning, l, tM, (X, Y) => { t(ctx, "Sam Altman", X + 30, Y + 60, 28, { weight: 600, color: C.tinta2 }); t(ctx, "meminta maaf", X + 30, Y + 112, 44, { weight: 800, color: C.kuning }); });
    L.garisUkur(ctx, 1080, 700, 1680, 700, "3 MINGGU", { u: eout(clamp((l - at(b, "tiga minggu", 4)) / 1)), col: C.sian });
  };
  S.b1_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "01" }); lini(ctx, 0, l);
    L.kutip(ctx, 260, 290, 1400, "Daniel Vogel", "chief operating officer (COO) Epic Games · di X", "Astra 6.3 adalah titik balik dalam cara konten 3D dibuat.", l, 0.4, { tTeks: at(b, "menulis", 2.5), col: C.kuning, size: 52, sumber: "diterjemahkan, parafrase" });
  };
  S.b1_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "01" }); lini(ctx, 1, l);
    L.kartu(ctx, 260, 260, 1400, 170, C.sian, l, at(b, "Marlon Misra", 1.5), (X, Y) => {
      t(ctx, "Marlon Misra", X + 40, Y + 72, 46, { weight: 800 }); t(ctx, "pendiri Assembly, platform pembuat aplikasi AI", X + 40, Y + 126, 30, { weight: 600, color: C.tinta2 }); });
    const t0 = at(b, "dua tahun", 9), t1 = at(b, "lima kali", 12);
    L.batang(ctx, 300, 560, 1200, [["Rockstar (tanpa AI)", 10, C.tinta2, "10 tahun"], ["perkiraan Misra (dengan Astra 6.3)", 2, C.sian, "± 2 tahun"]], l, t0 - 1.2, { max: 10, bh: 80, gap: 80 });
    t(ctx, "5× lebih cepat?", 1560, 830, 50, { weight: 900, color: C.kuning, align: "right", a: ramp(l, t1, 0.5) });
  };
  S.b1_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "01" }); lini(ctx, 1, l);
    const tB = at(b, "Februari", 5), tR = at(b, "beberapa bulan kemudian", 8), tM = at(b, "Manusia,", 11);
    t(ctx, "Perkiraan Vogel", 300, 330, 44, { weight: 800, color: C.kuning, a: ramp(l, 0.3, 0.5) });
    const x0 = 300, x1 = 1620, y = 520; ctx.strokeStyle = C.garis; ctx.lineWidth = 2;
    ["Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep"].forEach((m, i) => { const x = lerp(x0, x1, i / 7); ctx.beginPath(); ctx.moveTo(x, y - 14); ctx.lineTo(x, y + 14); ctx.stroke();
      t(ctx, m, x, y + 54, 28, { mono: true, weight: 600, color: C.tinta2, align: "center", a: ramp(l, tB - 0.5, 0.5) }); });
    ctx.fillStyle = C.kuning; const u = eout(clamp((l - tB) / 2.4)); ctx.fillRect(x0, y - 40, (x1 - x0) * 0.6 * u, 26);
    L.lencana(ctx, "MULAI", x0, y - 90, C.sian, l, tB, { size: 26 }); L.lencana(ctx, "RILIS?", x0 + (x1 - x0) * 0.6, y - 90, C.kuning, l, tR, { size: 26 });
    L.kartu(ctx, 300, 660, 1320, 170, C.tinta2, l, tM, (X, Y) => { L.ikon(ctx, "orang", X + 80, Y + 90, 0.9, C.tinta); t(ctx, "manusia: memastikan gamenya seru", X + 160, Y + 104, 46, { weight: 700, color: C.tinta }); });
  };
  S.b1_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "01" }); lini(ctx, 2, l);
    L.kutip(ctx, 260, 280, 1400, "Daniel Vogel", "13 Desember · di X", "GTA adalah mahakarya yang tersusun dari fitur-fitur yang bisa dipecah, dan tidak satu pun berada di luar jangkauan AI.", l, 0.4, { tTeks: at(b, "GTA,", 2), col: C.kuning, size: 46, sumber: "diterjemahkan, parafrase" });
    const tH = at(b, "fitur-fitur yang bisa dipecah", 6); if (l > tH) { const u = eout(clamp((l - tH) / 0.6)); ctx.fillStyle = D.hexA(C.kuning, 0.22); ctx.fillRect(296, 474, 1320 * u, 58); }
  };
  S.b1_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "01" }); lini(ctx, 3, l);
    L.kutip(ctx, 220, 260, 760, "Tim Sweeney", "pendiri & CEO Epic Games", "Itu benar.", l, 0.4, { tTeks: at(b, "itu benar", 4), col: C.merah, size: 72 });
    const tB = at(b, "bukan lagi apakah", 12);
    L.kartu(ctx, 1040, 260, 660, 470, C.merah, l, at(b, "siapa pun", 6), (X, Y) => {
      t(ctx, "model yang ia sebut:", X + 40, Y + 70, 30, { weight: 600, color: C.tinta2 });
      t(ctx, "Gemini Neon", X + 40, Y + 150, 56, { weight: 900, color: C.neon, a: ramp(l, at(b, "Gemini Neon", 8), 0.4) });
      t(ctx, "Astra 6.3", X + 40, Y + 230, 56, { weight: 900, color: C.astra, a: ramp(l, at(b, "Astra enam", 9), 0.4) });
      t(ctx, "bukan “apakah”,", X + 40, Y + 340, 44, { weight: 800, color: C.tinta, a: ramp(l, tB, 0.4) }); t(ctx, "tetapi “kapan”.", X + 40, Y + 400, 44, { weight: 800, color: C.kuning, a: ramp(l, tB + 0.8, 0.4) }); });
  };
  S.b1_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "01" }); lini(ctx, 4, l);
    const G = [["meremehkan kerja ribuan orang?", 280, 300, C.merah], ["siapa yang menguji keseruannya?", 1060, 270, C.kuning], ["kumpulan fitur = game utuh?", 420, 520, C.sian], ["dunia sebesar itu dibuat tangan", 1100, 500, C.tinta2]];
    G.forEach(([s, x, y, col], i) => L.kartu(ctx, x, y, 560, 120, col, l, at(b, "perdebatan", 1) + i * 0.6, (X, Y) => { t(ctx, s, X + 30, Y + 72, 32, { weight: 700, color: C.tinta, fit: 500 }); }));
    t(ctx, "ringkasan inti perdebatan", 960, 700, 24, { mono: true, weight: 600, color: C.tinta2, align: "center", a: ramp(l, 2, 0.5) });
    L.kartu(ctx, 460, 760, 1000, 110, C.tinta2, l, at(b, "belum menanggapi", 9), (X, Y) => { t(ctx, "Rockstar & Take-Two: belum menanggapi", X + 500, Y + 70, 40, { weight: 800, color: C.tinta, align: "center" }); }, { putus: true });
  };
  S.b1_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "01" });
    const tP = at(b, "memecah GTA", 12), u = eio(clamp((l - tP) / 1.4));
    t(ctx, "Kami tidak bisa membuat GTA 6.", 960, 250, 58, { weight: 800, align: "center", a: ramp(l, 0.3, 0.5) });
    t(ctx, "Tetapi kami bisa melakukan hal yang lebih kecil dan lebih jujur.", 960, 330, 40, { weight: 600, color: C.tinta2, align: "center", a: ramp(l, at(b, "Namun", 3), 0.5) });
    // blok besar terpotong menjadi kepingan
    for (let i = 0; i < 10; i++) { const r = Math.floor(i / 5), c = i % 5, x = lerp(560 + c * 160, 260 + c * 290, u), y = lerp(440 + r * 160, 420 + r * 200, u);
      ctx.fillStyle = D.hexA(C.sian, 0.12 + 0.1 * u); ctx.fillRect(x, y, 160 - 4 * u * 6, 160 - 4 * u * 6); ctx.strokeStyle = C.sian; ctx.lineWidth = 2; ctx.strokeRect(x, y, 160 - 24 * u, 160 - 24 * u); }
    if (u < 0.5) t(ctx, "GTA", 960, 640, 120, { weight: 900, color: C.tinta, align: "center", a: 1 - u * 2 });
    const tK = at(b, "memberikan fitur-fitur itu kepada AI", 17); ["astra", "neon", "fable"].forEach((k, i) => L.lencana(ctx, L.P[k].nama.split(" ").slice(-2).join(" "), 560 + i * 400, 880, L.P[k].col, l, tK + i * 0.3, { size: 28 }));
  };
  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
