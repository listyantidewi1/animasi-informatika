/* D27 bab 1 — Kunci Bitcoin dengan jam dinding: aritmetika modulo di jam 12, kurva y² = x³ + 7 mulus berubah menjadi
   taburan titik di kisi 17 × 17, penjumlahan titik (garis, titik ketiga, cermin), kunci privat = jumlah lompatan dari G,
   jalan pintas penggandaan, lalu arah sebaliknya yang sulit (ECDLP). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d27, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  S.b1_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.jam(ctx, 1250, 540, 330, tt, { v: 12, a: ramp(l, 0.4, 0.6), glow: l > at(b, "jam dinding.", 9) ? C.kuningan : null });
    L.judul(ctx, "Cara kerja kunci Bitcoin", l, at(b, "kunci Bitcoin bekerja", 2), { y: 330, size: 66, x: 130, fit: 760 });
    t(ctx, "tanpa rumus rumit", 130, 470, 50, { weight: 700, color: C.krem2, a: ramp(l, at(b, "Tenang saja", 5), 0.5) });
    t(ctx, "cukup jam dinding", 130, 560, 60, { weight: 900, color: C.kuningan3, a: ramp(l, at(b, "jam dinding.", 9), 0.5) });
  };
  S.b1_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t10 = at(b, "pukul sepuluh", 2), t5 = at(b, "menambah lima jam", 3.5), t15 = at(b, "lima belas", 6), t3 = at(b, "angka tiga", 7.5), tM = at(b, "aritmetika modulo", 14);
    const u = ramp(l, t5, Math.max(1.2, t3 - t5));
    L.jam(ctx, 560, 540, 330, tt, { v: 10 + 5 * u, jejak: u > 0 ? [10, 10 + 5 * u] : null, sorot: l > t3 ? [3] : [10] });
    t(ctx, "10 + 5 = 15", 1300, 330, 96, { weight: 900, color: C.krem, align: "center", a: ramp(l, t5, 0.4) });
    if (l > t15) { const k = ramp(l, t15 + 0.5, 0.3); ctx.strokeStyle = C.merah; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(1060, 300); ctx.lineTo(lerp(1060, 1540, k), lerp(300, 290, k)); ctx.stroke(); }
    t(ctx, "10 + 5 = 3", 1300, 500, 110, { weight: 900, color: C.kuningan3, align: "center", a: ramp(l, t3, 0.4), shadow: true });
    t(ctx, "(mod 12)", 1300, 580, 56, { mono: true, weight: 700, color: C.kuningan, align: "center", a: ramp(l, t3 + 0.6, 0.4) });
    t(ctx, "setelah 12, kembali ke awal", 1300, 690, 46, { weight: 700, color: C.krem2, align: "center", a: ramp(l, at(b, "berputar kembali", 9.5), 0.4) });
    L.lencana(ctx, "aritmetika modulo", 1300, 820, C.kuningan, l, tM, { size: 50 });
  };
  S.b1_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "jauh lebih besar", 2), tY = at(b, "y kuadrat", 6), tS = at(b, "secp256k1", 15);
    const m = ramp(l, tY + 2.5, 1.2);
    L.kurvaMulus(ctx, 430, 520, 66, { u: ramp(l, 0.3, 1.5) });
    t(ctx, "versi mulus", 430, 160, 40, { weight: 700, color: C.krem2, align: "center", a: ramp(l, 0.5, 0.5) });
    // panah ke versi jam
    ctx.save(); ctx.globalAlpha *= m; ctx.strokeStyle = C.kuningan; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(740, 520); ctx.lineTo(900, 520); ctx.stroke();
    ctx.fillStyle = C.kuningan; ctx.beginPath(); ctx.moveTo(920, 520); ctx.lineTo(890, 500); ctx.lineTo(890, 540); ctx.fill(); ctx.restore();
    L.kisi(ctx, 1040, 200, 640, 17, tt, { a: ramp(l, tB, 0.5), muncul: m });
    t(ctx, "versi “jam 17”: titik-titik bilangan bulat", 1360, 140, 40, { weight: 700, color: C.krem2, align: "center", a: m });
    t(ctx, "y² = x³ + 7", 430, 930 - 30, 60, { weight: 900, color: C.kuningan3, align: "center", a: ramp(l, tY, 0.5) });
    L.lencana(ctx, "secp256k1", 1360, 920, C.kuningan, l, tS, { size: 44 });
  };
  S.b1_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tJ = at(b, "dijumlahkan", 3), tG = at(b, "tarik garis", 8), tT = at(b, "titik ketiga", 10.5), tC = at(b, "mencerminkannya", 13), tL = at(b, "Kamu tidak perlu", 15);
    const cx = 470, cy = 520, sc = 68, P = [-1.5, 1.904], Q = [0.5, 2.669], R3 = [1.146, 2.916], R = [1.146, -2.916];
    const XY = ([x, y]) => [cx + x * sc, cy - y * sc];
    L.kurvaMulus(ctx, cx, cy, sc, {});
    const dot = (p, col, lab, a, dx = 22, dy = -18) => { if (a <= 0) return; const [x, y] = XY(p); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill();
      t(ctx, lab, x + dx, y + dy, 44, { weight: 900, color: col }); ctx.restore(); };
    dot(P, C.mint, "P", ramp(l, tJ, 0.4), -60); dot(Q, C.mint, "Q", ramp(l, tJ + 0.3, 0.4), -20, -30);
    const ug = ramp(l, tG, 0.8); if (ug > 0) { const m = (Q[1] - P[1]) / (Q[0] - P[0]), x0 = -2.2, x1 = lerp(-2.2, 2.0, ug), A = XY([x0, P[1] + m * (x0 - P[0])]), B = XY([x1, P[1] + m * (x1 - P[0])]);
      ctx.strokeStyle = C.krem; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); }
    dot(R3, C.kuningan3, "", ramp(l, tT, 0.4));
    const uc = ramp(l, tC, 0.8); if (uc > 0) { const [x, y0] = XY(R3), [, y1] = XY(R); ctx.save(); ctx.setLineDash([12, 10]); ctx.strokeStyle = C.kuningan3; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, lerp(y0, y1, uc)); ctx.stroke(); ctx.restore(); }
    dot(R, C.merah, "P + Q", ramp(l, tC + 0.6, 0.4), 24, 10);
    // versi jam: titik melompat ke tempat yang terlihat acak
    const G = [2, 25], jal = L.lompatan(G, 40, 61), n = clamp((l - tL + 1.5) / 8) * 30;
    L.kisi(ctx, 1080, 220, 600, 61, tt, { a: ramp(l, tL - 2, 0.6), jalur: jal, n, jalurFade: true, redup: true });
    t(ctx, "di versi jam: lompatan tampak acak", 1380, 180, 40, { weight: 700, color: C.krem2, align: "center", a: ramp(l, tL - 1.5, 0.5) });
  };
  S.b1_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tG = at(b, "titik G", 3), tK = at(b, "angka rahasia", 6.5), tP = at(b, "Kunci publikmu", 12);
    const G = [6, 6], jal = L.lompatan(G, 11, 17), n = 1 + clamp((l - tK) / Math.max(2, tP - tK - 0.5)) * 10;
    const r = L.kisi(ctx, 160, 210, 620, 17, tt, { jalur: jal, n: l < tK ? 0 : n, nomor: true, semuaNomor: true, a: ramp(l, 0.2, 0.5) });
    if (l > tG) { const [x, y] = r.pos(G); L.lencana(ctx, "titik awal G", x, y + 64, C.mint, l, tG, { size: 34 }); }
    if (l > tP) { const [x, y] = r.pos(jal[10]); L.lencana(ctx, "kunci publik", x + 40, y - 70, C.merah, l, tP + 0.3, { size: 36 }); }
    // kertas berisi angka rahasia masuk ke brankas
    const ub = ramp(l, tK + 2.5, 1.2);
    L.brankas(ctx, 1420, 560, 0.62, tt, { putar: ub * 2.4 });
    L.kertas(ctx, lerp(1080, 1330, ub), lerp(200, 520, ub), 220, 140, l, tK + 0.8, (X, Y) => { t(ctx, "k = 11", X + 22, Y + 92, 50, { mono: true, weight: 800, color: C.tinta }); }, { a: 1 - 0.8 * ramp(l, tK + 3.6, 0.4), rot: lerp(-0.08, 0, ub) });
    t(ctx, "kunci privat = berapa kali melompat", 1420, 940 - 50, 42, { weight: 800, color: C.kuningan3, align: "center", a: ramp(l, tK, 0.5) });
  };
  S.b1_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tJ = at(b, "jalan pintas", 4), tD = at(b, "satu, dua, empat", 7.5), tR = at(b, "beberapa ratus langkah", 14);
    L.judul(ctx, "Ke depan: mudah", l, 0.3, { y: 220, size: 70 });
    const sp = 1 + ramp(l, tD, 6) * 14; L.jam(ctx, 1600, 250, 120, tt, { v: (tt * sp) % 12, mini: true, a: ramp(l, 0.3, 0.5) });
    const chips = ["G", "2G", "4G", "8G", "16G", "32G", "…"]; chips.forEach((s, i) => { const t0 = tD + i * 0.45; const p = L.pop(l, t0); if (p.a <= 0) return; const x = 150 + i * 225;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, 470 + (1 - p.sp) * 20); L.panel(ctx, 0, 0, 180, 110, { stroke: C.kuningan });
      t(ctx, s, 90, 74, 48, { weight: 900, color: C.kuningan3, align: "center" }); if (i < chips.length - 1) t(ctx, "→", 202, 70, 40, { weight: 900, color: C.krem2, align: "center" }); ctx.restore(); });
    t(ctx, "lompatan dilipatgandakan, lalu dijumlahkan", 150, 680, 46, { weight: 700, color: C.krem, a: ramp(l, tJ, 0.5) });
    L.kertas(ctx, 150, 740, 1100, 130, l, tR, (X, Y) => { t(ctx, "kunci 256 bit: beberapa ratus langkah · sekejap", X + 30, Y + 82, 46, { weight: 800, color: C.tinta }); }, { aksen: C.mint });
  };
  S.b1_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.12 });
    const tB = at(b, "menghitung ke belakang", 1), tA = at(b, "terlihat acak", 10), tE = at(b, "logaritma diskret", 15);
    const G = [2, 25], jal = L.lompatan(G, 48, 61);
    const r = L.kisi(ctx, 150, 220, 640, 61, tt, { a: ramp(l, 0.2, 0.5), redup: true });
    // jejak yang disembunyikan berkedip samar
    if (l > tA) { ctx.save(); ctx.globalAlpha *= 0.18 * (0.5 + 0.5 * Math.sin(tt * 4)); ctx.setLineDash([8, 10]); ctx.strokeStyle = C.krem; ctx.lineWidth = 2; ctx.beginPath();
      jal.forEach((q, i) => { const [x, y] = r.pos(q); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); ctx.restore(); }
    const [gx, gy] = r.pos(G), [kx, ky] = r.pos(jal[47]);
    ctx.fillStyle = C.mint; ctx.beginPath(); ctx.arc(gx, gy, 14, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = C.merah; ctx.beginPath(); ctx.arc(kx, ky, 14, 0, Math.PI * 2); ctx.fill();
    t(ctx, "G", gx + 20, gy - 16, 44, { weight: 900, color: C.mint, a: ramp(l, 0.5, 0.4) });
    L.lencana(ctx, "kunci publik", kx, ky - 56, C.merah, l, 0.6, { size: 34 });
    t(ctx, "?", 470, 640, 260, { weight: 900, color: C.kuningan3, align: "center", a: ramp(l, tB + 1, 0.5) * 0.9, shadow: true });
    t(ctx, "Ke belakang: sangat sulit", 1000, 300, 64, { weight: 900, color: C.krem, a: ramp(l, tB, 0.5) });
    t(ctx, "berapa kali jarum melompat?", 1000, 390, 48, { weight: 700, color: C.krem2, a: ramp(l, tB + 2.5, 0.5) });
    L.kertas(ctx, 1000, 520, 780, 250, l, tE, (X, Y, w) => {
      L.para(ctx, "masalah logaritma diskret kurva eliptik", X + 40, Y + 80, 46, w - 80, { weight: 900, color: C.tinta, lh: 1.15 });
      t(ctx, "(ECDLP)", X + 40, Y + 210, 44, { mono: true, weight: 800, color: C.kuningan2 }); }, { aksen: C.merah });
  };
  S.b1_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    // meja kerja
    ctx.fillStyle = "#3A2B1A"; ctx.fillRect(-40, 780, 2000, 340); ctx.fillStyle = "#4D3A24"; ctx.fillRect(-40, 780, 2000, 18);
    L.brankas(ctx, 620, 560, 0.72, tt, { putar: Math.sin(tt * 0.8) * 0.3, glow: C.kuningan });
    const on = l > at(b, "membobolnya sendiri", 4);
    L.terminal(ctx, 1080, 300, 700, 380, [{ s: "$ " + (on ? L.ketik("python3 rho.py", l, at(b, "membobolnya sendiri", 4) + 0.3, 14) : ""), col: C.kuningan3 }], { size: 44, judul: "terminal", kursor: true, kursorX: on ? Math.min(14, Math.floor((l - at(b, "membobolnya sendiri", 4) - 0.3) * 14)) * 26.4 + 52 : 52, tt, a: ramp(l, 0.4, 0.5) });
    t(ctx, "Seberapa sulit sebenarnya?", 960, 200, 70, { weight: 900, color: C.krem, align: "center", a: ramp(l, at(b, "seberapa sulit", 1.5), 0.5), shadow: true });
  };
  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
