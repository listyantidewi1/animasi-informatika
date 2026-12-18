/* D27 bab 2 — Mencoba membobol kurva mini: kode rho.py asli, coba satu per satu (±1 triliun), kura-kura dan kelinci di
   jalur berbentuk rho, teka-teki ulang tahun, keluaran terminal asli (32–44 bit), grafik waktu, ekstrapolasi, jam pasir
   alam semesta, lalu 2^128 dan kartu pertama di papan skor. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d27, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, TAU = Math.PI * 2;
  const S = {};
  const GH = "github.com/listyantidewi1/animasi-informatika · bahan-tutorial/kunci-bitcoin-mini/rho.py";
  const KODE = ["def rho(G, Q, n, p, seed=1):", "    ...", "    kelinci = kura", "    while True:", "        kura = langkah(*kura)",
    "        kelinci = langkah(*langkah(*kelinci))", "        if kura[0] == kelinci[0]:", "            _, a1, b1 = kura; _, a2, b2 = kelinci",
    "            return (a1-a2) * pow(b2-b1, -1, n) % n"];
  const KURVA = [[16, "42.499"], [20, "668.539"], [24, "15.623.401"], [28, "225.047.497"], [32, "3.004.704.841"], [36, "68.636.151.289"], [40, "916.470.228.307"], [44, "13.094.398.043.227"]];
  const HASIL = ["32 bit: kunci=332524004 benar=True lompatan=173,562 waktu=0.26 dtk", "36 bit: kunci=1411758003 benar=True lompatan=1,103,292 waktu=1.82 dtk",
    "40 bit: kunci=637624860619 benar=True lompatan=4,273,416 waktu=7.36 dtk", "44 bit: kunci=9150034988713 benar=True lompatan=10,775,940 waktu=20.62 dtk"];
  function labelGH(ctx, a) { if (a <= 0.01) return; D.post(c => { c.save(); c.globalAlpha *= a; c.font = `600 28px ${L.MONO}`; const w = c.measureText(GH).width + 80;
    c.fillStyle = "rgba(9,20,18,0.92)"; c.beginPath(); c.roundRect(110, 860, w, 54, 27); c.fill(); c.strokeStyle = C.kuningan; c.lineWidth = 2; c.stroke();
    t(c, "⌥", 136, 897, 28, { weight: 800, color: C.kuningan3 }); t(c, GH, 170, 896, 28, { mono: true, weight: 600, color: C.krem }); c.restore(); }); }
  S.b2_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "kurva kecil", 2), tU = at(b, "enam belas bit", 9), tP = at(b, "Python biasa", 15);
    L.jendela(ctx, 130, 170, 1020, 650, "rho.py", { a: ramp(l, 0.2, 0.5) });
    KODE.forEach((s, i) => { const kw = /^(\s*)(def|while|if|return)\b/.exec(s);
      t(ctx, String(i + 1).padStart(2), 160, 290 + i * 56, 30, { mono: true, weight: 500, color: "rgba(244,238,223,0.35)", a: ramp(l, 0.4, 0.4) });
      t(ctx, s, 220, 290 + i * 56, 30, { mono: true, weight: 600, color: kw ? C.kuningan3 : C.mint, a: ramp(l, 0.5 + i * 0.12, 0.3), fit: 900 }); });
    L.panel(ctx, 1220, 170, 570, 650, { a: 1 });
    t(ctx, "kurva y² = x³ + 7", 1505, 240, 40, { weight: 800, color: C.kuningan3, align: "center", a: ramp(l, tK, 0.5) });
    KURVA.forEach(([bit, p], i) => { const a = ramp(l, tU + i * 0.25, 0.3); t(ctx, bit + " bit", 1260, 320 + i * 62, 36, { mono: true, weight: 700, color: C.krem, a });
      t(ctx, "p = " + p, 1760, 320 + i * 62, 30, { mono: true, weight: 500, color: C.krem2, align: "right", a, fit: 330 }); });
    L.lencana(ctx, "Python biasa · tanpa kartu grafis", 1505, 790, C.mint, l, tP, { size: 28 });
    labelGH(ctx, ramp(l, 1, 0.5));
  };
  S.b2_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "satu per satu", 2), tT = at(b, "satu triliun", 14);
    L.judul(ctx, "Cara polos: coba satu per satu", l, 0.3, { y: 220, size: 64 });
    const n = Math.max(0, Math.floor((l - tS) * 1.6));
    for (let i = 0; i < 5; i++) { const k = n - 4 + i; if (k < 1) continue; const y = 330 + i * 92, last = i === 4;
      t(ctx, `lompat ${k}×  →  cocok?`, 160, y + 50, 46, { mono: true, weight: 700, color: last ? C.krem : C.krem2, a: last ? 1 : 0.35 + i * 0.12 });
      t(ctx, "✗", 760, y + 50, 50, { weight: 900, color: C.merah, a: last ? clamp((l - tS) * 1.6 % 1 * 3) : 0.5 }); }
    L.jam(ctx, 1450, 420, 190, tt, { v: (l * 1.6) % 12, a: ramp(l, 0.5, 0.5) });
    L.kertas(ctx, 1000, 730, 800, 140, l, tT, (X, Y) => { t(ctx, "40 bit: ±1.000.000.000.000 percobaan", X + 30, Y + 88, 44, { weight: 900, color: C.tinta, fit: 740 }); }, { aksen: C.merah });
    t(ctx, "pasti berhasil, tetapi lama", 1450, 690, 42, { weight: 700, color: C.krem2, align: "center", a: ramp(l, at(b, "pasti berhasil", 9), 0.4) * (1 - ramp(l, tT, 0.3)) });
  };
  // jalur rho: ekor dari kiri bawah, lingkaran di kanan atas
  const RO = { ox: 1180, oy: 470, r: 250 }, EKOR = [[260, 900], [520, 860], [760, 790], [930, 690]];
  const TC = TAU * RO.r, TE = (() => { let s = 0; for (let i = 1; i < EKOR.length; i++) s += Math.hypot(EKOR[i][0] - EKOR[i - 1][0], EKOR[i][1] - EKOR[i - 1][1]); return s; })();
  const masuk = Math.atan2(EKOR[3][1] - RO.oy, EKOR[3][0] - RO.ox);
  function posRho(s) { if (s < TE) { let d = s; for (let i = 1; i < EKOR.length; i++) { const [ax, ay] = EKOR[i - 1], [bx, by] = EKOR[i], seg = Math.hypot(bx - ax, by - ay); if (d <= seg) return [lerp(ax, bx, d / seg), lerp(ay, by, d / seg)]; d -= seg; } }
    const an = masuk + ((s - TE) % TC) / RO.r; return [RO.ox + Math.cos(an) * RO.r, RO.oy + Math.sin(an) * RO.r]; }
  function kura(ctx, x, y) { ctx.fillStyle = "#4E7A5E"; ctx.beginPath(); ctx.ellipse(x, y, 34, 24, 0, 0, TAU); ctx.fill(); ctx.fillStyle = C.mint; ctx.beginPath(); ctx.ellipse(x, y - 4, 26, 17, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#4E7A5E"; ctx.beginPath(); ctx.arc(x + 36, y - 4, 11, 0, TAU); ctx.fill(); }
  function kelinci(ctx, x, y) { ctx.fillStyle = C.krem; ctx.beginPath(); ctx.ellipse(x, y, 30, 22, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(x + 26, y - 14, 15, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + 22, y - 44, 6, 20, -0.2, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(x + 34, y - 44, 6, 20, 0.2, 0, TAU); ctx.fill(); ctx.fillStyle = C.tinta; ctx.beginPath(); ctx.arc(x + 31, y - 16, 3, 0, TAU); ctx.fill(); }
  S.b2_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "Pollard rho", 1), tY = at(b, "1978", 4), tK = at(b, "kura-kura", 7), tF = at(b, "dua kali lebih cepat", 13), tS = at(b, "titik yang sama", 19), tB = at(b, "tabrakan itu", 23);
    L.judul(ctx, "Pollard rho", l, tP, { y: 270, size: 72, kecil: "CARA CERDIK" }); t(ctx, "(1978)", 610, 270, 46, { weight: 700, color: C.krem2, a: ramp(l, tY, 0.4) });
    t(ctx, "ρ", 1700, 300, 200, { weight: 900, color: "rgba(243,208,138,0.25)", align: "center", a: ramp(l, tP, 0.5) });
    // gambar jalur
    const uj = ramp(l, tK - 1, 1.2); ctx.save(); ctx.globalAlpha *= uj; ctx.strokeStyle = "rgba(214,162,67,0.55)"; ctx.lineWidth = 8; ctx.lineCap = "round";
    ctx.beginPath(); EKOR.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.beginPath(); ctx.arc(RO.ox, RO.oy, RO.r, 0, TAU); ctx.stroke(); ctx.restore();
    // lari: s_kura = v·τ, s_kelinci = 2v·τ; bertemu saat v·τ = TC (karena TE < TC)
    const t0 = tK + 0.5, tEnd = Math.max(tS, t0 + 4), v = TC / (tEnd - t0), tau = clamp((l - t0) / (tEnd - t0)) * (tEnd - t0);
    if (l > tK) { const a = ramp(l, tK, 0.4); ctx.save(); ctx.globalAlpha *= a; const [kx, ky] = posRho(v * tau), [hx, hy] = posRho(2 * v * tau); kura(ctx, kx, ky); kelinci(ctx, hx, hy - 30); ctx.restore(); }
    t(ctx, "kura-kura: 1 langkah", 160, 400, 42, { weight: 800, color: C.mint, a: ramp(l, tK, 0.4) });
    t(ctx, "kelinci: 2 langkah", 160, 470, 42, { weight: 800, color: C.krem, a: ramp(l, tF, 0.4) });
    if (l > tEnd) { const [x, y] = posRho(TC); D.glow(ctx, x, y, 160, C.merah, 0.6 * (1 - ramp(l, tEnd + 1.5, 1))); L.lencana(ctx, "TABRAKAN!", x, y - 110, C.merah, l, tEnd, { size: 44 }); }
    L.kertas(ctx, 160, 560, 560, 150, l, tB, (X, Y) => { t(ctx, "tabrakan → angka rahasia", X + 26, Y + 70, 40, { weight: 900, color: C.tinta }); t(ctx, "k = (a₁ − a₂) / (b₂ − b₁)", X + 26, Y + 122, 34, { mono: true, weight: 700, color: C.kuningan2 }); }, { aksen: C.mint });
  };
  S.b2_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tU = at(b, "ulang tahun", 1), t23 = at(b, "dua puluh tiga murid", 3), tH = at(b, "lebih dari setengah", 9), tA = at(b, "akar kuadrat", 16);
    L.judul(ctx, "Teka-teki ulang tahun", l, tU, { y: 200, size: 64 });
    const r = D.rng(23), tgl = ["3 Jan", "19 Feb", "7 Mar", "22 Apr", "5 Mei", "30 Jun", "11 Jul", "26 Agu", "8 Sep", "14 Okt", "2 Nov", "17 Des"];
    for (let i = 0; i < 23; i++) { const c = i % 6, rw = Math.floor(i / 6), x = 190 + c * 165, y = 320 + rw * 140, p = L.pop(l, t23 + i * 0.08); if (p.a <= 0) continue;
      const sama = i === 4 || i === 15, nyala = sama && l > tH; const s = sama ? "14 Mar" : tgl[Math.floor(r() * 12)] ;
      ctx.save(); ctx.globalAlpha *= p.a; if (nyala) D.glow(ctx, x, y, 110, C.kuningan, 0.7);
      ctx.fillStyle = nyala ? C.kuningan : "#3B5A50"; ctx.beginPath(); ctx.roundRect(x - 60, y - 30, 120, 70, 12); ctx.fill(); ctx.fillStyle = nyala ? C.kuningan2 : "#2C463E"; ctx.fillRect(x - 60, y + 40, 120, 14);
      t(ctx, s, x, y + 14, 30, { weight: 800, color: nyala ? C.tinta : C.krem2, align: "center" }); ctx.restore(); }
    t(ctx, "23 murid", 1450, 360, 60, { weight: 900, color: C.krem, align: "center", a: ramp(l, t23, 0.4) });
    t(ctx, "peluang ada yang kembar:", 1450, 450, 40, { weight: 700, color: C.krem2, align: "center", a: ramp(l, tH - 0.5, 0.4) });
    t(ctx, "> 50%", 1450, 560, 110, { weight: 900, color: C.kuningan3, align: "center", a: ramp(l, tH, 0.4) });
    L.kertas(ctx, 1180, 650, 560, 170, l, tA, (X, Y, w) => { t(ctx, "√n langkah,", X + w / 2, Y + 76, 56, { weight: 900, color: C.tinta, align: "center" }); t(ctx, "bukan n", X + w / 2, Y + 140, 48, { weight: 800, color: C.kuningan2, align: "center" }); }, { aksen: C.kuningan });
  };
  S.b2_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tJ = at(b, "kita jalankan", 0.6), ts = [at(b, "tiga puluh dua bit", 3), at(b, "tiga puluh enam bit", 6), at(b, "Kurva empat puluh bit", 9), at(b, "empat puluh empat bit", 12)], tB = at(b, "sama persis", 18);
    const baris = [{ s: "$ " + L.ketik("python3 rho.py 32 36 40 44", l, tJ, 30), col: C.kuningan3 }, ""];
    HASIL.forEach((s, i) => { if (l > ts[i]) baris.push({ s, col: C.mint, bold: i === 3 }); });
    L.terminal(ctx, 120, 170, 1680, 560, baris, { size: 36, judul: "terminal · rekaman demo asli, 18 Des 2026", kursor: true, tt, kursorX: 0 });
    // sorot "benar=True"
    if (l > tB) { const u = ramp(l, tB, 0.4); ctx.save(); ctx.globalAlpha *= 0.35 * u; ctx.fillStyle = C.mint; HASIL.forEach((s, i) => { const x = 156 + s.indexOf("benar") * 21.6; ctx.fillRect(x - 6, 226 + 51 * (3 + i) - 34 - 51 + 2, 10.5 * 21.6, 44); }); ctx.restore();
      L.stempel(ctx, "SEMUA KUNCI BENAR", 1450, 830, C.mint, l, tB + 0.3, { size: 46, rot: -0.05 }); }
    t(ctx, "1 laptop · Python murni", 160, 830, 42, { weight: 700, color: C.krem2, a: ramp(l, ts[0], 0.4) });
  };
  const DATA = [[24, 0.01, "0,01"], [28, 0.04, "0,04"], [32, 0.26, "0,26"], [36, 1.82, "1,82"], [40, 7.36, "7,36"], [44, 20.62, "20,62"]];
  S.b2_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "Perhatikan polanya", 0.4), tD = at(b, "dua kali lipat", 4);
    L.judul(ctx, "Waktu membobol (detik, skala log)", l, tP, { y: 200, size: 58 });
    L.batangLog(ctx, 200, 780, 1520, 470, DATA.map(([bit, v, s], i) => ({ lab: bit + " bit", v, vs: s, t: i * 0.35, col: i % 2 ? C.kuningan : C.kuningan2 })), l, tP + 0.3, { lo: -2.3, hi: 1.5 });
    L.lencana(ctx, "+2 bit ≈ waktu ×2", 560, 380, C.kuningan, l, tD, { size: 44 });
  };
  // ekstrapolasi: sumbu x = bit (24..256), sumbu y = log10 detik (-2..34)
  const EX = [[64, "±5 jam", 4.29], [80, "±2 bulan", 6.72], [128, "±2,7 juta tahun", 13.93], [256, "±5 × 10²⁵ tahun", 33.2]];
  S.b2_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const ts = [at(b, "enam puluh empat bit", 0.5), at(b, "delapan puluh bit", 4), at(b, "seratus dua puluh delapan bit", 8), at(b, "dua ratus lima puluh enam bit", 13)];
    const X = bit => 200 + (Math.log2(bit) - Math.log2(24)) / (8 - Math.log2(24)) * 1480, Y = v => 820 - (v + 2) / 36 * 620;
    ctx.strokeStyle = "rgba(244,238,223,0.3)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(200, 200); ctx.lineTo(200, 820); ctx.lineTo(1700, 820); ctx.stroke();
    t(ctx, "panjang kunci (bit, skala log) →", 1700, 790, 34, { weight: 700, color: C.krem2, align: "right" }); t(ctx, "waktu (skala log)", 220, 190, 36, { weight: 700, color: C.krem2 });
    DATA.forEach(([bit, v]) => { ctx.fillStyle = C.kuningan3; ctx.beginPath(); ctx.arc(X(bit), Y(Math.log10(v)), 9, 0, TAU); ctx.fill(); });
    const last = ts.reduce((m, t0, i) => l > t0 ? i : m, -1), u = last < 0 ? 0 : ramp(l, ts[last], 0.8), bitNow = last < 0 ? 44 : lerp(last ? EX[last - 1][0] : 44, EX[last][0], u);
    ctx.save(); ctx.setLineDash([14, 10]); ctx.strokeStyle = C.merah; ctx.lineWidth = 5; ctx.beginPath(); for (let k = 0; k <= 60; k++) { const bt = lerp(44, bitNow, k / 60), px = X(bt), py = Y(Math.log10(20.62) + (bt - 44) * 0.1505); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore();
    EX.forEach(([bit, s, v], i) => { if (l < ts[i] + 0.6) return; const x = X(bit), y = Y(v); ctx.fillStyle = C.merah; ctx.beginPath(); ctx.arc(x, y, 12, 0, TAU); ctx.fill();
      t(ctx, bit + " bit", x + (i === 1 ? 30 : i === 0 ? -20 : 0), 870, 34, { mono: true, weight: 700, color: C.krem, align: "center" });
      t(ctx, s, i === 3 || i === 0 ? x - 24 : x + 22, y - 20 + (i === 0 ? 50 : 0), i === 3 ? 52 : 42, { weight: 900, color: i === 3 ? C.merah : C.krem, align: i === 3 || i === 0 ? "right" : "left", a: ramp(l, ts[i] + 0.6, 0.4), shadow: true }); });
    t(ctx, "hasil demo", X(34), Y(1.3) - 40, 34, { weight: 700, color: C.kuningan3, align: "center" });
  };
  S.b2_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tU = at(b, "umur alam semesta", 1.5), tJ = at(b, "satu juta komputer", 8), tK = at(b, "komputer khusus", 16);
    L.jamPasir(ctx, 330, 520, 380, 0.5 + 0.5 * Math.sin(tt * 0.3) * 0.1, { a: ramp(l, tU - 0.5, 0.5) });
    t(ctx, "umur alam semesta", 330, 780, 40, { weight: 800, color: C.krem, align: "center", a: ramp(l, tU, 0.4) });
    t(ctx, "±13,8 miliar tahun", 330, 840, 40, { weight: 700, color: C.kuningan3, align: "center", a: ramp(l, tU + 0.4, 0.4) });
    // tumpukan jam pasir yang tidak muat
    const n = Math.floor(clamp((l - tU - 2) / 5) * 65); for (let i = 0; i < n; i++) { const c = i % 13, r = Math.floor(i / 13); L.jamPasir(ctx, 640 + c * 85 + (r % 2) * 42, 260 + r * 100, 80, 1, { a: 0.75 }); }
    L.kertas(ctx, 700, 760, 1100, 130, l, tJ, (X, Y) => { t(ctx, "1 juta komputer: masih miliaran × umur alam semesta", X + 30, Y + 82, 42, { weight: 900, color: C.tinta, fit: 1040 }); }, { aksen: C.merah });
    L.lencana(ctx, "komputer khusus lebih cepat, tetap tidak cukup", 1220, 160 - 60 + 40, C.kuningan, l, tK, { size: 34 });
  };
  S.b2_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "seratus dua puluh delapan bit", 5), tR = at(b, "lebih cerdik daripada Pollard rho", 12), tZ = at(b, "makalah Kaiyi Zhang", 19);
    t(ctx, "kurva 256 bit", 430, 300, 64, { weight: 900, color: C.krem, align: "center", a: ramp(l, 0.4, 0.5) });
    t(ctx, "≈", 430, 400, 70, { weight: 900, color: C.krem2, align: "center", a: ramp(l, tK - 0.6, 0.4) });
    L.pangkat(ctx, "2", "128", 170, 540, 140, { align: "left", color: C.kuningan3, a: ramp(l, tK - 0.3, 0.5), sesudah: "langkah", shadow: true });
    L.lencana(ctx, "keamanan ±128 bit", 430, 660, C.kuningan, l, tK + 0.4, { size: 42 });
    L.papanSkor(ctx, 930, 230, 880, 440, [{ kol: 0, s: "Pollard rho: ±2¹²⁸ langkah", t0: tR }], l, { hs: 26, is: 36, ih: 150, a: ramp(l, tR - 0.6, 0.5) });
    L.makalah(ctx, 1240, 700, 340, 190, l, tZ, { judul: "L[1/2]?", js: 44, rot: 0.06, lakban: false });
  };
  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
