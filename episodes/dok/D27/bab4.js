/* D27 bab 4 — Apa yang sebenarnya diklaim makalah AI: L[1/2] tanpa rumus (dua tangga, titik salip), timbangan 2^151 vs
   2^128, titik salip > 20.000 bit (Ruffing), baju zirah retak (Corallo), kunci RSA panjang vs kunci kurva eliptik pendek,
   konstanta yang terus mengecil, perkiraan kasar vs biaya tersembunyi. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d27, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, TAU = Math.PI * 2;
  const S = {};
  function sumbu(ctx, x0, y0, x1, y1, lx, ly) { ctx.strokeStyle = "rgba(244,238,223,0.35)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke();
    t(ctx, lx, x1, y0 + 56, 36, { weight: 700, color: C.krem2, align: "right" }); t(ctx, ly, x0 + 16, y1 + 10, 36, { weight: 700, color: C.krem2 }); }
  function garis(ctx, f, x0, x1, col, u, o = {}) { const n = 80, m = Math.max(1, Math.floor(n * u)); ctx.save(); if (o.dash) ctx.setLineDash(o.dash); ctx.strokeStyle = col; ctx.lineWidth = o.lw || 7; ctx.lineCap = "round"; ctx.beginPath();
    for (let i = 0; i <= m; i++) { const x = lerp(x0, x1, i / n), y = f(i / n); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
  S.b4_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tJ = at(b, "Elliptic Curve", 2), tL = at(b, "dua karakter", 9), tR = at(b, "tanpa rumus", 14);
    const z = ramp(l, tL, 0.8);
    L.makalah(ctx, lerp(560, 140, z), 200, 800, 640, l, tJ - 0.6, { label: "PRACETAK · 16 DES 2026", judul: "Elliptic Curve Discrete Logarithms in L[1/2] Time", js: 54, penulis: "Kaiyi Zhang", seed: 5, rot: -0.01 });
    if (z > 0) { ctx.save(); ctx.globalAlpha *= z; L.panel(ctx, 1080, 260, 700, 460, { stroke: C.kuningan }); D.glow(ctx, 1430, 480, 320, C.kuningan, 0.35);
      t(ctx, "L[1/2]", 1430, 540, 190, { weight: 900, color: C.kuningan3, align: "center", shadow: true }); t(ctx, "“L setengah”", 1430, 650, 48, { weight: 700, color: C.krem2, align: "center" }); ctx.restore(); }
    t(ctx, "kita pahami tanpa rumus", 1430, 830, 44, { weight: 800, color: C.krem, align: "center", a: ramp(l, tR, 0.4) });
  };
  S.b4_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "Pollard rho", 1), tE = at(b, "eksponensial", 9), tL = at(b, "L setengah tumbuh", 15), tS = at(b, "subeksponensial", 21);
    const tangga = (x0, hs, lab, col, t0, judul) => { let y = 840; t(ctx, judul, x0, 260, 44, { weight: 900, color: col, a: ramp(l, t0, 0.4) });
      hs.forEach((h, i) => { const u = ramp(l, t0 + 0.4 + i * 0.35, 0.4); if (u <= 0) return; ctx.fillStyle = col; ctx.globalAlpha = 0.25 + 0.75 * u; ctx.fillRect(x0 + i * 100, y - h * u, 92, h * u);
        ctx.globalAlpha = 1; t(ctx, lab[i], x0 + i * 100 + 46, y - h * u - 14, 30, { weight: 800, color: C.krem, align: "center", a: u }); y -= h * u; }); };
    tangga(160, [8, 16, 32, 64, 128, 256].map(x => x * 0.9), ["+1", "+2", "+4", "+8", "+16", "+32"], C.merah, tP, "Pollard rho: tiap anak tangga ×2");
    tangga(1060, [170, 100, 72, 58, 50, 44], ["besar", "+", "+", "+", "+", "+"], C.kuningan, tL, "L[1/2]: makin ke atas makin landai");
    L.lencana(ctx, "eksponensial", 460, 900, C.merah, l, tE, { size: 40 });
    L.lencana(ctx, "subeksponensial", 1360, 900, C.kuningan, l, tS, { size: 40 });
  };
  // dua garis pertumbuhan (skematis): x 0..1
  const fR = u => 840 - u * 560, fL = u => 840 - (150 + Math.sqrt(u) * 330);
  S.b4_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tG = at(b, "kita gambar bersama", 2), tQ = at(b, "di ukuran kunci berapa", 8);
    sumbu(ctx, 200, 840, 1720, 220, "panjang kunci →", "waktu ↑");
    garis(ctx, u => fR(u), 200, 1700, C.merah, ramp(l, tG, 1.2)); garis(ctx, u => fL(u), 200, 1700, C.kuningan, ramp(l, tG + 0.5, 1.2));
    t(ctx, "Pollard rho", 1700, fR(1) - 24, 40, { weight: 900, color: C.merah, align: "right", a: ramp(l, tG + 1.2, 0.4) });
    t(ctx, "L[1/2]", 1700, fL(1) + 56, 40, { weight: 900, color: C.kuningan3, align: "right", a: ramp(l, tG + 1.7, 0.4) });
    const ux = 0.79, x = lerp(200, 1700, ux), y = fR(ux); // perpotongan skematis
    if (l > tQ - 1) { D.glow(ctx, x, y, 120, C.krem, 0.4 * ramp(l, tQ - 1, 0.5)); ctx.save(); ctx.setLineDash([10, 10]); ctx.strokeStyle = "rgba(244,238,223,0.5)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, 840); ctx.stroke(); ctx.restore(); }
    t(ctx, "?", x, y - 50, 110, { weight: 900, color: C.krem, align: "center", a: ramp(l, tQ, 0.4), shadow: true });
    t(ctx, "titik salip", x - 20, 900, 36, { weight: 800, color: C.krem, align: "right", a: ramp(l, tQ, 0.4) });
  };
  S.b4_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tZ = at(b, "seratus lima puluh satu", 7), tP = at(b, "dua pangkat seratus dua puluh delapan", 12), tA = at(b, "delapan juta kali", 19);
    const m = -ramp(l, tP + 0.5, 1.2) * (0.6 + 0.08 * Math.sin(tt * 2) * (1 - ramp(l, tP + 2.5, 1)));
    const balok = (base, exp, sub, col, a) => () => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-120, -150, 240, 150, 14); ctx.fill();
      L.pangkat(ctx, base, exp, 0, -62, 74, { align: "center", color: C.hijau0 }); t(ctx, sub, 0, -20, 26, { weight: 800, color: C.hijau0, align: "center" }); ctx.restore(); };
    L.timbangan(ctx, 960, 300, 1.05, m, balok("2", "151", "cara baru", C.kuningan, ramp(l, tZ, 0.4)), balok("2", "128", "Pollard rho", C.mint, ramp(l, tP, 0.4)));
    t(ctx, "perkiraan Kaiyi Zhang sendiri, kunci 256 bit", 960, 200, 42, { weight: 700, color: C.krem2, align: "center", a: ramp(l, 0.5, 0.4) });
    L.stempel(ctx, "±8,4 JUTA KALI LEBIH LAMBAT", 960, 860, C.merah, l, tA, { size: 46, rot: -0.03 });
    L.sumber(ctx, "pracetak Kaiyi Zhang, 16 Des 2026", ramp(l, 0.5, 0.5) * (1 - ramp(l, tA, 0.3)));
  };
  S.b4_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tR = at(b, "Tim Ruffing", 0.5), tM = at(b, "memorinya", 7), tX = at(b, "dua puluh ribu bit", 12), tB = at(b, "Kurva Bitcoin hanya", 17);
    // sumbu bit skala log 128..40.000
    const X = bit => 200 + (Math.log10(bit) - Math.log10(128)) / (Math.log10(40000) - Math.log10(128)) * 1500;
    sumbu(ctx, 200, 740, 1720, 260, "", ""); t(ctx, "panjang kurva (bit, skala log)", 1720, 925, 34, { weight: 700, color: C.krem2, align: "right" });
    [256, 2000, 20000].forEach(bit => { ctx.fillStyle = "rgba(244,238,223,0.5)"; ctx.fillRect(X(bit) - 2, 740, 4, 18); t(ctx, bit.toLocaleString("id-ID"), X(bit), 800, 34, { mono: true, weight: 700, color: C.krem2, align: "center" }); });
    const xs = lerp(X(400), X(20000), ramp(l, tX - 1.5, 1.6));
    ctx.save(); ctx.setLineDash([10, 10]); ctx.strokeStyle = C.kuningan3; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(xs, 330); ctx.lineTo(xs, 740); ctx.stroke(); ctx.restore();
    D.glow(ctx, xs, 520, 120, C.kuningan, 0.35); t(ctx, "titik salip", xs, 310, 40, { weight: 900, color: C.kuningan3, align: "center" });
    L.lencana(ctx, "> 20.000 bit", Math.min(xs, 1580), 430, C.kuningan, l, tX, { size: 46 });
    L.lencana(ctx, "Bitcoin: 256", X(256), 650, C.mint, l, tB, { size: 40 });
    L.kertas(ctx, 520, 170 + 280, 620, 170, l, tR, (X0, Y0, w) => { t(ctx, "Tim Ruffing (Blockstream)", X0 + 30, Y0 + 64, 38, { weight: 900, color: C.tinta });
      t(ctx, "+ seluruh biaya hitung & memori", X0 + 30, Y0 + 124, 34, { weight: 700, color: "#5B4E3A", a: ramp(l, tM, 0.4) }); }, { aksen: C.kuningan, a: 1 - ramp(l, tX - 0.5, 0.5) });
    L.sumber(ctx, "Tim Ruffing, analisis 16–17 Des 2026", ramp(l, tR, 0.5) * (1 - ramp(l, tB, 0.3)));
  };
  function zirah(ctx, x, y, s, retak) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const gr = ctx.createLinearGradient(-200, -260, 200, 260); gr.addColorStop(0, C.baja3); gr.addColorStop(0.5, C.baja); gr.addColorStop(1, C.baja2);
    ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.beginPath(); ctx.ellipse(14, 20, 230, 290, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(-200, -230); ctx.quadraticCurveTo(-90, -190, -60, -250); ctx.lineTo(60, -250); ctx.quadraticCurveTo(90, -190, 200, -230);
    ctx.quadraticCurveTo(240, 40, 150, 250); ctx.quadraticCurveTo(0, 300, -150, 250); ctx.quadraticCurveTo(-240, 40, -200, -230); ctx.fill();
    ctx.strokeStyle = C.kuningan; ctx.lineWidth = 8; ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -240); ctx.lineTo(0, 270); ctx.stroke();
    [-1, 1].forEach(sd => { ctx.fillStyle = C.kuningan2; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(sd * 150, -160 + k * 110, 9, 0, TAU); ctx.fill(); } });
    if (retak > 0) { ctx.strokeStyle = "#F4F8F6"; ctx.lineWidth = 4; const P = [[40, -200], [20, -120], [60, -60], [30, 10], [70, 80], [45, 150]], n = Math.max(2, Math.ceil(P.length * retak));
      ctx.beginPath(); P.slice(0, n).forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.stroke(); if (retak > 0.6) { ctx.beginPath(); ctx.moveTo(60, -60); ctx.lineTo(110, -30); ctx.moveTo(30, 10); ctx.lineTo(-10, 40); ctx.stroke(); } }
    ctx.restore(); }
  S.b4_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tQ = at(b, "mengapa para ahli", 3), tC = at(b, "Matt Corallo", 8), tZ = at(b, "baju zirah", 13), tW = at(b, "langkah pertama", 19);
    zirah(ctx, 450, 540, 1.15, ramp(l, tZ, 1.2));
    t(ctx, "Kalau tidak praktis, mengapa penting?", 960, 190, 56, { weight: 900, color: C.krem, align: "center", a: ramp(l, 0.5, 0.4) * (1 - ramp(l, tC, 0.4)) });
    L.kutip(ctx, "very substantial theoretical chink in the armor", "celah teoretis yang sangat besar di baju zirah kriptografi kurva eliptik", 850, 230, 940, l, tC, { oleh: "Matt Corallo, pengembang Bitcoin Core", h: 360, size: 48 });
    L.kertas(ctx, 850, 680, 940, 140, l, tW, (X, Y) => { t(ctx, "sering jadi langkah pertama menuju serangan yang lebih buruk", X + 30, Y + 86, 38, { weight: 800, color: C.tinta, fit: 880 }); }, { aksen: C.merah, rot: 0.01 });
  };
  S.b4_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tR = at(b, "RSA", 6), tE = at(b, "Kurva eliptik selama ini", 14), tH = at(b, "sudah hilang", 23);
    L.judul(ctx, "Mengapa kunci kurva eliptik boleh pendek", l, 0.5, { y: 210, size: 56 });
    L.anakKunci(ctx, 240, 400, 1350, { a: ramp(l, tR, 0.6), col: C.baja3, seed: 8 });
    t(ctx, "RSA · 2048 bit atau lebih", 330, 500 + 20, 42, { weight: 800, color: C.krem, a: ramp(l, tR + 0.4, 0.4) });
    t(ctx, "sudah lama punya serangan subeksponensial", 330, 570, 36, { weight: 600, color: C.krem2, a: ramp(l, tR + 1.2, 0.4) });
    L.anakKunci(ctx, 240, 720, 300, { a: ramp(l, tE, 0.6), col: C.kuningan, seed: 3 });
    t(ctx, "kurva eliptik · 256 bit", 700, 735, 42, { weight: 800, color: C.krem, a: ramp(l, tE + 0.4, 0.4) });
    const hp = 1 - 0.85 * ramp(l, tH, 1.2);
    L.lencana(ctx, "★ istimewa", 1450, 725, C.mint, l, tE + 1.2, { size: 46 }); if (l > tH) { ctx.save(); ctx.globalAlpha *= 1 - hp; ctx.fillStyle = C.hijau0; ctx.fillRect(1300, 680, 300, 90); ctx.restore(); }
    t(ctx, "di atas kertas", 1450, 840, 38, { weight: 700, color: C.krem2, align: "center", a: ramp(l, tH + 1, 0.4) });
  };
  S.b4_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "terus mengecil", 3), tB = at(b, "Eike Kiltz", 8), tT = at(b, "trik", 15), tJ = at(b, "dalam hitungan jam", 21);
    t(ctx, "konstanta di dalam rumus", 130, 230, 48, { weight: 800, color: C.krem2, a: ramp(l, 0.4, 0.4) });
    const item = (s, x, y, sz, t0, sub) => { const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; t(ctx, s, x, y, sz, { weight: 900, color: C.kuningan3, align: "center", shadow: true });
      t(ctx, sub, x + 130, y - sz * 0.18, 36, { weight: 700, color: C.krem2 }); ctx.restore(); };
    const p0 = L.pop(l, 0.6); if (p0.a > 0) { ctx.save(); ctx.globalAlpha *= p0.a; t(ctx, "√12", 330, 520, 180, { weight: 900, color: C.kuningan3, align: "center", shadow: true }); t(ctx, "makalah Zhang", 330, 600, 36, { weight: 700, color: C.krem2, align: "center" }); ctx.restore(); }
    const panah = (y, t0) => { const u = ramp(l, t0, 0.5); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = C.krem2; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(560, 460); ctx.quadraticCurveTo(640, y, 720, y); ctx.stroke(); ctx.restore(); };
    panah(380, tB); panah(570, tT);
    item("2", 800, 420, 130, tB + 0.3, "kelompok Kiltz, Bochum"); item("√6", 800, 610, 130, tT + 0.3, "trik GLV, kurva tertentu");
    L.jamPasir(ctx, 1690, 470, 240, (tt * 0.8) % 1, { putar: Math.floor(tt * 0.8) * Math.PI + eio((tt * 0.8) % 1 > 0.85 ? ((tt * 0.8) % 1 - 0.85) / 0.15 : 0) * Math.PI, a: ramp(l, tK, 0.5) });
    L.kutip(ctx, "dalam hitungan jam", "— Justin Drake, Ethereum Foundation", 400, 680, 1120, l, tJ, { h: 200, size: 52 });
  };
  S.b4_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "di bawah dua pangkat", 6), tH = at(b, "biaya tersembunyi", 14), tB = at(b, "dua hal yang berbeda", 22);
    const Y = v => 840 - (v - 60) / 110 * 600; // v = log2 langkah
    ctx.save(); ctx.setLineDash([14, 10]); ctx.strokeStyle = C.mint; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(180, Y(128)); ctx.lineTo(1740, Y(128)); ctx.stroke(); ctx.restore();
    L.pangkat(ctx, "2", "128", 1740, Y(128) - 20, 54, { align: "right", color: C.mint, sesudah: "" }); t(ctx, "Pollard rho", 1740, Y(128) + 50, 34, { weight: 800, color: C.mint, align: "right" });
    const data = [["√12", 151.5, 0.5], ["√6", 107, tD - 1.2], ["2", 87.5, tD - 0.6]];
    data.forEach(([k, v, t0], i) => { const u = ramp(l, t0, 0.7); if (u <= 0) return; const x = 330 + i * 360, top = lerp(840, Y(v), u);
      ctx.fillStyle = i ? C.kuningan : C.kuningan2; ctx.fillRect(x - 90, top, 180, 840 - top); t(ctx, k, x, 900, 44, { weight: 900, color: C.krem, align: "center" });
      t(ctx, i ? "< 2¹²⁸ ?" : "2¹⁵¹", x, top - 20 - (i ? 300 * ramp(l, tH + i * 0.3, 0.8) : 0), 40, { weight: 900, color: C.krem, align: "center", a: u });
      // biaya tersembunyi menumpuk di atas
      const hb = ramp(l, tH + i * 0.3, 0.8); if (hb > 0 && i) { const hh = 300 * hb; ctx.save(); ctx.globalAlpha *= 0.9; ctx.fillStyle = "#6B5A44"; ctx.fillRect(x - 90, top - hh, 180, hh);
        ctx.strokeStyle = C.kertas2; ctx.lineWidth = 3; ctx.strokeRect(x - 90, top - hh, 180, hh); ctx.beginPath(); ctx.moveTo(x - 90, top - hh); ctx.lineTo(x + 90, top); ctx.moveTo(x + 90, top - hh); ctx.lineTo(x - 90, top); ctx.stroke(); ctx.restore(); } });
    t(ctx, "perkiraan kasar (tanpa biaya tersembunyi)", 130, 170, 36, { weight: 800, color: C.krem2, align: "left", a: ramp(l, 0.5, 0.4) });
    L.lencana(ctx, "+ biaya tersembunyi", 1500, 300, C.kertas2, l, tH, { size: 40 });
    L.stempel(ctx, "TETAP TIDAK PRAKTIS", 1460, 650, C.merah, l, tH + 2.5, { size: 44, rot: -0.04 });
    L.kertas(ctx, 1160, 770, 640, 130, l, tB, (X0, Y0) => { t(ctx, "perkiraan kasar ≠ biaya nyata", X0 + 30, Y0 + 82, 42, { weight: 900, color: C.tinta, fit: 580 }); }, { aksen: C.kuningan });
  };
  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
