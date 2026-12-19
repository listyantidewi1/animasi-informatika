/* D30 bab 2 — compute multiplier lewat dua warung bakso: tambah kompor vs resep baru, kompor = chip, resep = algoritma, tiga resep
   separuh = seperdelapan, chip bisa diawasi di pabrik tetapi resep beterbangan, lalu klaim "setahun menjadi beberapa jam" dan tiga
   kekhawatiran, dengan label klaim belum diperiksa pihak luar. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d30, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, pop = L.pop;
  const S = {};
  function papanWarung(ctx, s, x, y, col, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `900 40px ${L.SANS}`; const w = ctx.measureText(s).width + 70;
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(x - w / 2 + 8, y - 50, w, 76); ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - 58, w, 76);
    t(ctx, s, x, y - 6, 40, { weight: 900, color: "#FFFFFF", align: "center" }); ctx.restore(); }
  S.b2_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tQ = 0.3, tC = at(b, "compute multiplier", 5);
    t(ctx, "Mengapa justru riset LLM yang dibatasi?", 960, 260, 66, { weight: 900, color: C.krem, align: "center", a: ramp(l, tQ, 0.5), fit: 1700 });
    const m = L.kertasMasuk(l, tC - 0.3);
    L.resep(ctx, 510, 370, 900, 460, "compute multiplier", ["algoritma yang membuat model", "sama pintarnya dengan", "chip yang lebih sedikit"], { a: m.a, dy: m.dy, rot: -0.02, size: 50 });
    L.kaca(ctx, 1460, 700, 90, { a: ramp(l, tC + 0.6, 0.4) });
  };
  S.b2_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lx: 960, ly: 560 });
    const tA = at(b, "Warung pertama", 2.5), tK = at(b, "lebih banyak kompor", 4), tB = at(b, "Warung kedua", 7.5), tR = at(b, "resep baru", 9), tD = at(b, "dua kali lebih banyak", 12.5);
    ctx.fillStyle = "rgba(247,240,227,0.15)"; ctx.fillRect(958, 160, 4, 720);
    papanWarung(ctx, "Warung A", 480, 230, "#B5482E", ramp(l, tA, 0.4)); papanWarung(ctx, "Warung B", 1440, 230, "#2E7A5B", ramp(l, tB, 0.4));
    // warung A: kompor bertambah
    const nA = 1 + Math.floor(2 * ramp(l, tK, 1.2) + 0.001);
    if (l > tA) for (let i = 0; i < nA; i++) L.kompor(ctx, 480 + (i - (nA - 1) / 2) * 280, 640, 0.9, tt + i);
    t(ctx, "tambah kompor dan panci", 480, 760, 36, { weight: 700, color: C.krem2, align: "center", a: ramp(l, tK, 0.5) });
    // warung B: satu kompor + resep, mangkuk berlipat
    if (l > tB) L.kompor(ctx, 1300, 640, 0.9, tt + 3);
    const m = L.kertasMasuk(l, tR); L.resep(ctx, 1500, 330, 300, 220, "RESEP BARU", ["bahan sama,", "hasil dua kali"], { a: m.a, dy: m.dy, rot: 0.06 });
    const nb = l > tD ? 4 : l > tR + 0.8 ? 2 : 0; for (let i = 0; i < nb; i++) L.mangkuk(ctx, 1560 + (i % 2) * 130, 700 + Math.floor(i / 2) * 0 - (i >= 2 ? 0 : 0) + (i >= 2 ? 80 : 0), 0.9, { a: ramp(l, (i < 2 ? tR + 0.8 : tD) + (i % 2) * 0.15, 0.3) });
    t(ctx, "kompor sama, hasil dua kali lipat", 1440, 870, 36, { weight: 700, color: C.lampu, align: "center", a: ramp(l, tD, 0.5) });
  };
  S.b2_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "kompor itu", 1), tC = at(b, "chip komputer", 2.5), tR = at(b, "resep baru itulah", 5), tA = at(b, "algoritma", 8.5);
    L.judul(ctx, "Di dunia AI", l, 0.3, { y: 180, size: 56, aksen: C.lampu });
    const r1 = ramp(l, tK, 0.5), r2 = ramp(l, tR, 0.5);
    ctx.save(); ctx.globalAlpha *= r1; L.kompor(ctx, 420, 520, 0.85, tt); ctx.restore();
    L.panah(ctx, 640, 440, 900, 440, C.krem2, ramp(l, tC - 0.3, 0.5));
    L.chip(ctx, 1080, 440, 1.3, { a: ramp(l, tC, 0.5), glow: C.biru });
    t(ctx, "chip komputer", 1260, 460, 46, { weight: 800, color: C.krem, a: ramp(l, tC, 0.5) });
    L.resep(ctx, 270, 600, 300, 210, "RESEP", ["cara memasak", "yang lebih hemat"], { a: r2, rot: -0.03 });
    L.panah(ctx, 640, 710, 900, 710, C.krem2, ramp(l, tR + 0.6, 0.5));
    L.kertas(ctx, 940, 610, 860, 200, { a: ramp(l, tR + 0.9, 0.5), rot: 0.01, warna: "#FFF7E2" }, (x0, y0) => {
      t(ctx, "compute multiplier", x0 + 40, y0 + 80, 54, { weight: 900, color: "#8A3B1E" });
      t(ctx, "algoritma: model sama pintar, chip lebih sedikit", x0 + 40, y0 + 150, 34, { weight: 700, color: C.tinta, a: ramp(l, tA, 0.5), fit: 780 }); });
  };
  S.b2_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t1 = at(b, "memangkas kebutuhan chip", 2), t3 = at(b, "tiga resep", 5.5), t8 = at(b, "seperdelapan", 8.5);
    L.judul(ctx, "Resep yang digabung saling melipatgandakan", l, 0.3, { y: 180, size: 50, aksen: C.lampu });
    // 8 chip -> 4 -> 2 -> 1
    const st = l < t1 ? 0 : l < t3 ? 1 : l < t3 + 1.2 ? 2 : 3, n = [8, 4, 2, 1][Math.max(0, Math.min(3, st))];
    for (let i = 0; i < 8; i++) { const on = i < n, x = 330 + (i % 4) * 190, y = 380 + Math.floor(i / 4) * 200; L.chip(ctx, x, y, 0.9, { a: on ? 1 : 0.12 }); }
    t(ctx, `${n} chip`, 620, 740, 60, { weight: 900, color: C.krem, align: "center" });
    const parts = ["× ½", "× ½", "× ½"]; parts.forEach((s, i) => { const t0 = i === 0 ? t1 : t3 + (i - 1) * 0.6 + 0.0; t(ctx, s, 1180 + i * 170, 470, 70, { weight: 900, color: C.lampu, align: "center", a: ramp(l, t0, 0.4) }); });
    t(ctx, "= ⅛", 1400, 620, 110, { weight: 900, color: C.benar, align: "center", a: ramp(l, t8, 0.5) });
    t(ctx, "kebutuhan chip menjadi seperdelapan", 1400, 720, 34, { weight: 700, color: C.krem2, align: "center", a: ramp(l, t8 + 0.3, 0.5) });
  };
  S.b2_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tC = at(b, "chip bisa diawasi", 1), tR = at(b, "resep hanyalah ide", 5.5), tS = at(b, "Sekali tersebar", 7.5), tM = at(b, "makalah", 9), tK = at(b, "kode", 9.8), tO = at(b, "orang yang pindah kerja", 10.5), tT = at(b, "tidak bisa ditarik", 12.5);
    ctx.fillStyle = "rgba(247,240,227,0.15)"; ctx.fillRect(958, 160, 4, 720);
    // kiri: pabrik + mata pengawas
    const a1 = ramp(l, tC, 0.5); ctx.save(); ctx.globalAlpha *= a1;
    ctx.fillStyle = "#4C535E"; ctx.beginPath(); ctx.moveTo(220, 700); ctx.lineTo(220, 520); ctx.lineTo(340, 580); ctx.lineTo(340, 520); ctx.lineTo(460, 580); ctx.lineTo(460, 520); ctx.lineTo(580, 580); ctx.lineTo(580, 450); ctx.lineTo(640, 450); ctx.lineTo(640, 700); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#373D46"; ctx.fillRect(590, 360, 40, 90);
    for (let i = 0; i < 3; i++) L.chip(ctx, 300 + i * 120, 770, 0.45);
    ctx.strokeStyle = C.lampu; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(760, 380, 70, 40, 0, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = C.lampu; ctx.beginPath(); ctx.arc(760, 380, 18, 0, Math.PI * 2); ctx.fill();
    t(ctx, "chip: dibuat di sedikit pabrik, bisa diawasi", 480, 260, 36, { weight: 800, color: C.krem, align: "center", fit: 760 }); ctx.restore();
    // kanan: resep beterbangan
    t(ctx, "resep: hanya ide", 1440, 260, 40, { weight: 800, color: C.krem, align: "center", a: ramp(l, tR, 0.5) });
    [["makalah", tM], ["kode", tK], ["pindah kerja", tO]].forEach(([s, t0], i) => { const u = clamp((l - t0) / 3); if (l < t0) return; const x = 1180 + i * 260 + Math.sin(tt * 1.5 + i) * 20 + u * (i - 1) * 60, y = 600 - u * 200 + Math.cos(tt * 1.2 + i) * 15;
      L.resep(ctx, x - 110, y - 80, 220, 160, s.toUpperCase(), [], { a: ramp(l, t0, 0.3), rot: Math.sin(tt + i) * 0.15 }); });
    for (let i = 0; i < 6; i++) { const t0 = tS + i * 0.35; if (l < t0) continue; const u = clamp((l - t0) / 4), x = 1440 + Math.cos(i * 1.7) * (120 + u * 380), y = 560 + Math.sin(i * 2.3) * (60 + u * 220) - u * 80;
      ctx.save(); ctx.globalAlpha *= 0.8 * (1 - u * 0.6); ctx.translate(x, y); ctx.rotate(tt * (0.5 + i * 0.1)); ctx.fillStyle = "#FFF7E2"; ctx.fillRect(-36, -26, 72, 52); ctx.restore(); }
    t(ctx, "tidak bisa ditarik kembali", 1440, 860, 44, { weight: 900, color: C.pelintir, align: "center", a: ramp(l, tT, 0.5) });
  };
  S.b2_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tY = at(b, "lebih dari setahun", 3), tJ = at(b, "beberapa jam", 6.5), tW = at(b, "Mereka khawatir", 8.5), w1 = at(b, "model berbahaya", 9.5), w2 = at(b, "kemajuan AI", 12), w3 = at(b, "Tiongkok", 14.5), tK = at(b, "Klaim ini", 17), tP = at(b, "belum diperiksa", 20);
    const sh = ramp(l, tW, 0.8);
    ctx.save(); ctx.globalAlpha *= 1 - 0.6 * sh;
    L.kertas(ctx, 220, 260, 600, 380, { a: ramp(l, tY, 0.5), rot: -0.02 }, (x0, y0, w) => {
      t(ctx, "ditemukan manusia", x0 + w / 2, y0 + 80, 38, { weight: 800, color: C.tinta2, align: "center" });
      t(ctx, "> 1 tahun", x0 + w / 2, y0 + 230, 110, { weight: 900, color: C.tinta, align: "center" }); });
    L.panah(ctx, 850, 450, 1060, 450, C.lampu, ramp(l, tJ - 0.4, 0.5));
    L.kertas(ctx, 1090, 260, 600, 380, { a: ramp(l, tJ, 0.5), rot: 0.02, warna: "#FFF4D6" }, (x0, y0, w) => {
      t(ctx, "mungkin ditemukan AI", x0 + w / 2, y0 + 80, 38, { weight: 800, color: C.tinta2, align: "center" });
      t(ctx, "beberapa jam", x0 + w / 2, y0 + 230, 92, { weight: 900, color: "#8A3B1E", align: "center" }); });
    ctx.restore();
    if (sh > 0) { const items = [["model berbahaya tanpa pengaman menyebar", w1], ["kemajuan AI lepas kendali", w2], ["Tiongkok cepat mengejar", w3]];
      items.forEach(([s, t0], i) => L.tempel(ctx, s, 170 + i * 560, 500, 500, l, t0, { size: 40, rot: (i - 1) * 0.03, warna: ["#FFD3C2", "#FFE27A", "#C9E4FF"][i] })); }
    L.stempel(ctx, "KLAIM ANTHROPIC", 1480, 230, l - tK, { col: C.sebagian, size: 46, rot: 0.08 });
    t(ctx, "belum diperiksa oleh pihak luar", 960, 860, 40, { weight: 800, color: C.lampu, align: "center", a: ramp(l, tP, 0.5) });
  };
  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
