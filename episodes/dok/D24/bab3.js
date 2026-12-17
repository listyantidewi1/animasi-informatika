/* D24 bab 3 — Paket rapuh dan rahasia es kopi: satuan g, batas per barang, tiga sumbu, kepekaan, jawaban es kopi, rumus kuadrat,
   versi lama yang tidak adil, versi baru, bintang/tip/kesegaran. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d24, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, SX = L.SISI.x;
  const S = {};
  const pop = (l, t0) => L19.pop(l, t0, 0.4);
  const garis = (ctx, pts, col, w = 6) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = "round"; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore(); };
  // boks oranye isometrik piksel
  const boks = (ctx, x, y, s, sh) => { ctx.save(); ctx.translate(x + (sh || 0), y); const a = 120 * s, h = 110 * s;
    ctx.fillStyle = "#E06A22"; ctx.beginPath(); ctx.moveTo(0, a); ctx.lineTo(a, a * 0.5); ctx.lineTo(a, a * 0.5 + h); ctx.lineTo(0, a + h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.jingga; ctx.beginPath(); ctx.moveTo(0, a); ctx.lineTo(-a, a * 0.5); ctx.lineTo(-a, a * 0.5 + h); ctx.lineTo(0, a + h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#FFB27A"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(a, a * 0.5); ctx.lineTo(0, a); ctx.lineTo(-a, a * 0.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#FFFDE8"; ctx.beginPath(); ctx.moveTo(-a, a * 0.5 + h * 0.45); ctx.lineTo(0, a + h * 0.45); ctx.lineTo(0, a + h * 0.45 + 10 * s); ctx.lineTo(-a, a * 0.5 + h * 0.45 + 10 * s); ctx.fill(); ctx.restore(); };

  S.b3_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: "ES KOPI DI AWAL" });
    const tG = at(b, "satuan g", 8.5), tK = at(b, "kelipatan", 10.5);
    L.panelPop(ctx, SX, 190, 540, 330, l, tG, { col: C.emas, judul: "SATUAN" }, (x, y) => { L.px(ctx, "G", x + 270, y + 60, 26, C.emas, { align: "center" }); });
    L.panelPop(ctx, SX, 580, 540, 220, l, tK, { col: C.toska, judul: "1 G" }, (x, y) => { t(ctx, "9,8 m/s²", x + 270, y + 110, 64, { weight: 800, align: "center", mono: true, color: C.toska });
      t(ctx, "percepatan gravitasi", x + 270, y + 170, 32, { weight: 700, align: "center", color: C.krem2 }); });
  };
  S.b3_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    L.judul(ctx, "Batas guncangan setiap barang", l, 0.3, { x: 960, y: 190, align: "center" });
    const items = [["kertas", "Dokumen fotokopi", 1.6, C.hijau, at(b, "Dokumen fotokopi", 0.3)], ["nasi", "Nasi bungkus", 1.0, C.toska, at(b, "nasi bungkus", 4)],
      ["telur", "Telur", 0.7, C.emas, at(b, "Telur hanya", 7.5)], ["gelas", "Es kopi susu", 0.5, C.merah, at(b, "es kopi susu", 11)]];
    items.forEach(([ik, n, v, c, ti], i) => { const y = 300 + i * 150, a = ramp(l, ti, 0.35); if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
      L.panel(ctx, 200, y - 10, 120, 120, { col: c }); L.ikon(ctx, ik, 260, y + 50, 10, c, C.krem); t(ctx, n, 380, y + 30, 40, { weight: 800 });
      L.bar(ctx, 380, y + 52, 1000, 44, v / 1.8 * eout(clamp((l - ti) / 0.8)), c, { seg: 36 }); t(ctx, String(v).replace(".", ",") + " g", 1420, y + 90, 50, { weight: 800, mono: true, color: c }); ctx.restore(); });
    L.chip(ctx, "PALING RAPUH", 1640, 750, C.merah, l, at(b, "paling rapuh", 13), { align: "center" });
  };
  S.b3_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    L.judul(ctx, "Percepatan boks diukur di tiga arah", l, 0.3, { x: 960, y: 190, align: "center" });
    const tM = at(b, "maju mundur", 5), tS = at(b, "ke samping", 8.5), tN = at(b, "naik turun", 10.5);
    const cx = 760, cy = 470; const jig = (ti, f) => l > ti && l < ti + 2.2 ? Math.sin((l - ti) * f) * 10 * (1 - (l - ti) / 2.2) : 0;
    ctx.save(); ctx.translate(jig(tM, 30), jig(tN, 34) * 1.5); boks(ctx, cx, cy, 1.5, jig(tS, 28)); ctx.restore();
    const cyc = cy + 160;
    L.panahPx(ctx, cx - 60, cyc + 230, cx - 300, cyc + 110, C.hijau, ramp(l, tM, 0.5), { label: "MAJU MUNDUR", lx: -40, ly: -30 });
    L.panahPx(ctx, cx + 80, cyc + 230, cx + 330, cyc + 110, C.toska, ramp(l, tS, 0.5), { label: "SAMPING", lx: 40, ly: -30 });
    L.panahPx(ctx, cx, cy - 20, cx, cy - 190, C.emas, ramp(l, tN, 0.5), { label: "NAIK TURUN", ly: -20 });
    const cat = [["gas dan rem", C.hijau, tM], ["menikung", C.toska, tS], ["polisi tidur, lubang", C.emas, tN]];
    cat.forEach(([s, c, ti], i) => { const p = pop(l, ti + 0.4); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; L.panel(ctx, 1300, 330 + i * 160, 480, 110, { col: c }); t(ctx, s, 1330, 400 + i * 160, 38, { weight: 800, color: c, fit: 430 }); ctx.restore(); });
  };
  S.b3_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    L.judul(ctx, "Setiap barang punya kepekaan sendiri", l, 0.3, { x: 960, y: 190, align: "center" });
    const tE = at(b, "Es kopi paling", 5), tT = at(b, "telur paling", 12);
    L.panelPop(ctx, 200, 290, 700, 520, l, tE, { col: C.toska, judul: "ES KOPI" }, (x, y) => { L.ikon(ctx, "gelas", x + 170, y + 200, 18, C.toska, C.krem);
      const sw = Math.sin(tt * 4) * 0.25; ctx.save(); ctx.translate(x + 170, y + 120); ctx.rotate(sw); ctx.fillStyle = D.hexA("#C69C6D", 0.9); ctx.fillRect(-50, -10, 100, 14); ctx.restore();
      L.px(ctx, "SAMPING", x + 330, y + 140, 6, C.toska, {}); L.panahPx(ctx, x + 330, y + 240, x + 640, y + 240, C.toska, 1, {}); L.panahPx(ctx, x + 640, y + 240, x + 330, y + 240, C.toska, 1, {});
      t(ctx, "isi gelas terlempar saat menikung", x + 40, y + 440, 34, { weight: 700, color: C.krem2, fit: 620 }); });
    L.panelPop(ctx, 1020, 290, 700, 520, l, tT, { col: C.emas, judul: "TELUR" }, (x, y) => { L.ikon(ctx, "telur", x + 170, y + 200 + Math.abs(Math.sin(tt * 5)) * -20, 18, C.emas, C.krem);
      L.px(ctx, "NAIK TURUN", x + 330, y + 140, 6, C.emas, {}); L.panahPx(ctx, x + 480, y + 330, x + 480, y + 200, C.emas, 1, {}); L.panahPx(ctx, x + 480, y + 200, x + 480, y + 330, C.emas, 1, {});
      t(ctx, "hentakan polisi tidur dan lubang", x + 40, y + 440, 34, { weight: 700, color: C.krem2, fit: 620 }); });
  };
  S.b3_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    const tJ = at(b, "inilah jawabannya", 0.8), tA = at(b, "nol koma enam", 9), tK = at(b, "satu koma empat", 15), tL = at(b, "jauh melewati", 19);
    L.chip(ctx, "JAWABANNYA: MENIKUNG TERLALU TAJAM", 960, 170, C.emas, l, at(b, "menikung terlalu", 3), { align: "center", cell: 6, isi: true });
    const y = 400, row = (s, x, c, ti) => t(ctx, s, x, y, 96, { weight: 800, mono: true, color: c, a: ramp(l, ti, 0.4), align: "center" });
    row("0,6 g", 420, C.toska, tA); row("×", 700, C.krem2, tK); row("1,4", 920, C.emas, tK); row("=", 1150, C.krem2, tL - 1); row("0,84 g", 1460, C.merah, tL - 1);
    t(ctx, "ke samping saat menikung", 420, y + 70, 30, { weight: 700, align: "center", color: C.krem2, a: ramp(l, tA, 0.4) }); t(ctx, "kepekaan es kopi", 920, y + 70, 30, { weight: 700, align: "center", color: C.krem2, a: ramp(l, tK, 0.4) });
    const a = ramp(l, tL - 0.5, 0.4); if (a > 0.01) { ctx.save(); ctx.globalAlpha *= a; const bx = 260, bw = 1400, by = 640, sc = bw / 1.0;
      L.bar(ctx, bx, by, bw, 70, 0.84 * eout(clamp((l - tL + 0.5) / 1)), C.merah, { seg: 40, label: "guncangan yang dihitung", lsize: 32 });
      ctx.fillStyle = C.emas; ctx.fillRect(bx + 0.5 * sc - 4, by - 30, 8, 130); L.px(ctx, "BATAS 0,5 G", bx + 0.5 * sc, by + 120, 5, C.emas, { align: "center" });
      if (l > tL + 0.6 && Math.sin(tt * 8) > -0.3) L.px(ctx, "TUMPAH!", bx + 0.84 * sc + 60, by + 14, 7, C.merah, {}); ctx.restore(); }
  };
  S.b3_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    const tR = at(b, "Setiap detik", 3), tS = at(b, "sedikit di atas", 11), tB = at(b, "yang besar", 14.5), tN = at(b, "Ini mirip", 18);
    L.rumus(ctx, "kerusakan/detik = 40 × (g − batas)²", 960, 170, 50, l, tR, { align: "center", col: C.emas });
    const gx = 260, gy = 860, gw = 1000, gh = 520; const a = ramp(l, tR + 0.5, 0.4);
    if (a > 0.01) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.krem2; ctx.fillRect(gx, gy, gw, 4); ctx.fillRect(gx, gy - gh, 4, gh);
      t(ctx, "guncangan di atas batas →", gx + gw, gy + 46, 30, { weight: 700, align: "right", color: C.krem2 }); t(ctx, "kerusakan", gx - 10, gy - gh - 20, 30, { weight: 700, color: C.krem2 });
      const pts = []; const u = clamp((l - tR - 0.5) / 2); for (let i = 0; i <= 80 * u; i++) { const s = i / 80; pts.push([gx + s * gw, gy - gh * s * s]); } garis(ctx, pts, C.merah, 8); ctx.restore(); }
    const mk = (s, col, ti, txt) => { const p = pop(l, ti); if (p.a <= 0) return; const x = gx + s * gw, y = gy - gh * s * s; ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = col; ctx.fillRect(x - 14, y - 14, 28, 28); t(ctx, txt, x + 30, y - 24, 34, { weight: 800, color: col }); ctx.restore(); };
    mk(0.18, C.hijau, tS, "sedikit: hampir tidak rusak"); mk(0.85, C.merah, tB, "besar: rusak cepat");
    L.panelPop(ctx, 1340, 360, 440, 420, l, tN, { col: C.emas, judul: "SEPERTI TELUR" }, (x, y) => { L.ikon(ctx, "telur", x + 120, y + 160, 12, C.emas, C.krem); L.ikon(ctx, "telur", x + 320, y + 160, 12, C.merah, C.krem);
      t(ctx, "goyang", x + 120, y + 290, 34, { weight: 800, align: "center", color: C.hijau }); t(ctx, "hentak", x + 320, y + 290, 34, { weight: 800, align: "center", color: C.merah });
      if (l > tN + 3) { ctx.fillStyle = C.gelap; ctx.fillRect(x + 316, y + 100, 8, 120); } });
  };
  S.b3_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: "VERSI LAMA", col: C.merah });
    const tT = at(b, "tidak adil", 4), tR = at(b, "tujuh belas", 9), tP = at(b, "berapa pun", 12);
    L.chip(ctx, "TIDAK ADIL", SX + 270, 190, C.merah, l, tT, { align: "center", cell: 6 });
    L.panelPop(ctx, SX - 10, 320, 560, 470, l, tR, { col: C.merah, judul: "TELUR DI POLISI TIDUR" }, (x, y) => {
      [["8 km/j", 0.24], ["15 km/j", 0.3], ["30 km/j", 0.2], ["60 km/j", 0.33]].forEach(([s, v], i) => { const ti = tP + i * 0.25; t(ctx, s, x + 30, y + 90 + i * 90, 30, { weight: 700, a: ramp(l, ti, 0.3) });
        L.bar(ctx, x + 180, y + 62 + i * 90, 300, 36, v / 0.4 * eout(clamp((l - ti) / 0.6)), C.merah, { seg: 12, a: ramp(l, ti, 0.3) }); });
      t(ctx, "selalu 17 sampai 35%", x + 30, y + 440, 34, { weight: 800, color: C.merah, a: ramp(l, tR, 0.3) }); });
  };
  S.b3_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: "VERSI BARU", col: C.hijau });
    const rows = [["8 km/j", 0.6, "0,6%", at(b, "delapan kilometer", 3)], ["15 km/j", 2, "2%", at(b, "lima belas", 9)], ["30 km/j", 8.5, "8,5%", at(b, "lima belas", 9) + 1.5], ["60 km/j", 16.8, "16,8%", at(b, "enam puluh", 13)]];
    L.panelPop(ctx, SX - 10, 190, 560, 520, l, rows[0][3] - 0.3, { col: C.hijau, judul: "KERUSAKAN TELUR" }, (x, y) => rows.forEach(([s, v, txt, ti], i) => { const a = ramp(l, ti, 0.3);
      t(ctx, s, x + 30, y + 100 + i * 100, 30, { weight: 700, a }); L.bar(ctx, x + 170, y + 72 + i * 100, 220, 36, v / 20 * eout(clamp((l - ti) / 0.6)), i < 2 ? C.hijau : i < 3 ? C.emas : C.merah, { seg: 10, a });
      t(ctx, txt, x + 530, y + 102 + i * 100, 34, { weight: 800, mono: true, align: "right", a }); }));
    L.chip(ctx, "PELAN = UNTUNG", SX + 270, 770, C.hijau, l, at(b, "benar-benar diuntungkan", 19), { align: "center", cell: 6, isi: true });
  };
  S.b3_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: "SAMPAI DI PAGAR" });
    const tB = at(b, "bintang", 2), tS = at(b, "kesegaran", 7), tP = at(b, "terpotong setengah", 15.5), tC = at(b, "antara cepat", 19);
    L.panelPop(ctx, SX, 190, 540, 170, l, tB, { col: C.emas, judul: "KONDISI PAKET" }, (x, y) => { for (let i = 0; i < 5; i++) L.ikon(ctx, "bintang", x + 70 + i * 90, y + 70, 6, i < 4 ? C.emas : "#3A2458", C.krem, { a: ramp(l, tB + i * 0.15, 0.2) });
      L.ikon(ctx, "koin", x + 70, y + 136, 3, C.emas, C.jingga, { a: ramp(l, tB + 1, 0.3) }); t(ctx, "tip pelanggan", x + 100, y + 148, 30, { weight: 800, a: ramp(l, tB + 1, 0.3) }); });
    L.panelPop(ctx, SX, 410, 540, 260, l, tS, { col: C.toska, judul: "KESEGARAN" }, (x, y) => { const f = 1 - clamp((l - tS - 1) / 7); L.ikon(ctx, "jam", x + 60, y + 70, 5, C.toska, C.krem);
      L.bar(ctx, x + 110, y + 50, 390, 40, f, f > 0.3 ? C.toska : C.merah, { seg: 14 }); t(ctx, "martabak · nasi goreng · es kopi", x + 30, y + 170, 30, { weight: 700, color: C.krem2, fit: 480 });
      t(ctx, "terlambat: dingin / mencair", x + 30, y + 220, 30, { weight: 800, color: C.merah, a: ramp(l, tS + 3, 0.3), fit: 480 }); });
    L.chip(ctx, "TIP ÷ 2", SX + 270, 700, C.merah, l, tP, { align: "center", cell: 6 });
    L.chip(ctx, "CEPAT ATAU HATI-HATI?", SX + 270, 800, C.emas, l, tC, { align: "center", cell: 4, isi: true });
  };
  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
