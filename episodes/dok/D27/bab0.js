/* D27 bab 0 — Kait "versi kecil dulu": terminal membobol kunci 40 bit dalam 7 detik di depan jam dinding, lalu angka 40
   menjadi 256, pracetak buatan AI, serangan yang belum dirilis, pertanyaan inti, dan janji keterampilan. Kesimpulan belum dibuka. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d27, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  const KUNCI256 = "8941 2075 6630 1189 4472 0953 3816 2290 7741 5508 6623 9184 0437 2865 1190 3378 5521 9064 47";
  S.b0_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "kunci rahasia", 1.8), tD = at(b, "tujuh detik", 7.5);
    // jam dinding di latar kanan, jarum detik berputar terus
    L.jam(ctx, 1560, 330, 190, tt, { v: (tt * 2) % 12, a: 0.55 });
    const cari = l < tD;
    const lomp = Math.floor(clamp((l - 1.2) / Math.max(0.5, tD - 1.2)) * 4273416);
    const acak = String(Math.floor((Math.sin(Math.floor(l * 20) * 12.9898) * 43758.5453 % 1 + 1) % 1 * 9e11 + 1e11));
    const baris = [{ s: "$ python3 rho.py 40", col: C.kuningan3 }, "",
      { s: cari ? "mencoba kunci  " + acak : "40 bit: kunci=637624860619 benar=True", col: cari ? C.krem2 : C.mint, bold: !cari },
      { s: "lompatan  " + (cari ? lomp : 4273416).toLocaleString("id-ID"), col: C.krem2 },
      cari ? "" : { s: "waktu = 7,36 detik", col: C.kuningan3, bold: true }];
    L.terminal(ctx, 130, 250, 1180, 470, baris, { size: 40, judul: "demo · kurva mini 40 bit", a: ramp(l, 0.1, 0.4) });
    if (!cari) L.stempel(ctx, "KUNCI DITEMUKAN", 760, 820, C.mint, l, tD + 0.2, { size: 50, rot: -0.06 });
    t(ctx, "kunci 40 bit", 1560, 640, 48, { weight: 800, color: C.kuningan3, align: "center", a: ramp(l, tK, 0.4) });
    t(ctx, "laptop biasa · Python", 1560, 700, 38, { weight: 600, color: C.krem2, align: "center", a: ramp(l, tK + 0.4, 0.4) });
  };
  S.b0_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "persis sama", 3), tB = at(b, "dua ratus lima puluh enam bit", 7.5);
    L.kurvaMulus(ctx, 420, 520, 68, { u: ramp(l, 0.3, 1.4) });
    t(ctx, "y² = x³ + 7", 420, 940 - 60, 54, { weight: 900, color: C.kuningan3, align: "center", a: ramp(l, tS, 0.5) });
    // angka 40 berubah menjadi 256
    const u = ramp(l, tB, 0.7);
    t(ctx, "panjang kunci", 1250, 260, 40, { weight: 700, color: C.krem2, align: "center" });
    t(ctx, "40 bit", 1250, 420, 140, { weight: 900, color: C.krem, align: "center", a: 1 - u });
    t(ctx, "256 bit", 1250, 420, 160, { weight: 900, color: C.merah, align: "center", a: u, shadow: true });
    t(ctx, "637624860619", 1250, 540, 54, { mono: true, weight: 700, color: C.mint, align: "center", a: 1 - u });
    const ks = L.wrap(ctx, KUNCI256, 40, 820, { mono: true, weight: 700 });
    ks.forEach((ln, i) => t(ctx, L.ketik(ln, l, tB + 0.4 + i * 0.35, 60), 840, 540 + i * 56, 40, { mono: true, weight: 700, color: C.kuningan3 }));
    t(ctx, "contoh angka sepanjang itu, bukan kunci sungguhan", 1250, 880, 36, { weight: 600, color: C.krem2, align: "center", a: ramp(l, tB + 1.6, 0.5) });
    t(ctx, "Bitcoin", 420, 200, 56, { weight: 900, color: C.krem, align: "center", a: ramp(l, 0.4, 0.5) });
  };
  S.b0_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tT = at(b, "enam belas Desember", 1.2), tA = at(b, "ditulis oleh AI", 4), tP = at(b, "belum ada satu bagian", 11);
    L.makalah(ctx, 170, 150, 820, 650, l, tT, { label: "PRACETAK · 16 DES 2026 · 37 HALAMAN", judul: "Elliptic Curve Discrete Logarithms in L[1/2] Time", js: 50, penulis: "Kaiyi Zhang", rot: -0.015, seed: 4,
      isi: (X, Y, w, h) => { if (l < tP) return; const u = ramp(l, tP, 0.5); ctx.fillStyle = `rgba(243,208,138,${0.75 * u})`; ctx.fillRect(X + 50, Y + 470, w - 100, 120);
        t(ctx, "“…no part has been both checked", X + 70, Y + 518, 34, { weight: 800, color: C.tinta, a: u }); t(ctx, "and understood by a human.”", X + 70, Y + 566, 34, { weight: 800, color: C.tinta, a: u }); } });
    L.lencana(ctx, "ditulis terutama oleh AI", 1390, 330, C.kuningan, l, tA, { size: 46 });
    t(ctx, "klaim: cara baru membuka kunci", 1390, 470, 46, { weight: 800, color: C.krem, align: "center", a: ramp(l, at(b, "cara baru", 6.5), 0.5) });
    t(ctx, "jenis kurva eliptik", 1390, 530, 46, { weight: 800, color: C.krem, align: "center", a: ramp(l, at(b, "cara baru", 6.5) + 0.3, 0.5) });
    L.kertas(ctx, 1060, 640, 660, 170, l, tP + 0.6, (X, Y, w) => {
      L.para(ctx, "belum ada satu bagian pun yang sudah diperiksa dan dipahami manusia", X + 30, Y + 66, 38, w - 60, { weight: 800, color: C.tinta, lh: 1.2 }); }, { aksen: C.merah, rot: 0.01 });
    L.sumber(ctx, "pracetak Kaiyi Zhang di GitHub, 16 Des 2026", ramp(l, tT, 0.5));
  };
  S.b0_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { merah: ramp(l, at(b, "harga Bitcoin", 10), 0.8) * 0.6 });
    const tE = at(b, "Ethereum Foundation", 2), tR = at(b, "belum mau merilisnya", 6.5), tH = at(b, "harga Bitcoin", 10);
    L.kutip(ctx, "much more devastating attack", "serangan yang jauh lebih dahsyat", 130, 190, 980, l, tE, { oleh: "peneliti Ethereum Foundation, 16 Des", h: 280, size: 56 });
    L.amplop(ctx, 1480, 330, 0.9, { a: ramp(l, tR, 0.5), label: "belum dirilis", rot: 0.04 });
    L.grafikHarga(ctx, 130, 560, 1660, 300, ramp(l, tH, 1.3), { label: "harga Bitcoin, sepanjang Desember" });
  };
  S.b0_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.1 });
    const tQ = at(b, "apakah AI", 0.6), t1 = at(b, "dengan jam dinding", 6), t2 = at(b, "mencoba membobol", 8.5), t3 = at(b, "memisahkan", 11);
    const u = 1 - 0.5 * ramp(l, t1 - 0.5, 0.8);
    L.brankas(ctx, 960, lerp(600, 470, 1 - u), lerp(0.8, 0.55, 1 - u) * 1, tt, { putar: tt * 0.4, glow: C.kuningan, a: ramp(l, 0.2, 0.5) });
    t(ctx, "Apakah AI baru saja membobol kunci Bitcoin?", 960, 210, 72, { weight: 900, color: C.krem, align: "center", fit: 1680, a: ramp(l, tQ, 0.5), shadow: true });
    const step = (x, t0, judul, fn) => { const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, 790 + (1 - p.sp) * 30);
      L.panel(ctx, -260, -110, 520, 200); fn(); t(ctx, judul, 0, 70, 40, { weight: 800, color: C.krem, align: "center" }); ctx.restore(); };
    step(420, t1, "jam dinding", () => L.jam(ctx, 0, -30, 58, tt, { v: 3, mini: true }));
    step(960, t2, "bobol versi kecil", () => { ctx.fillStyle = "#08110F"; ctx.fillRect(-90, -80, 180, 100); t(ctx, "$ rho", -76, -30, 34, { mono: true, weight: 700, color: C.mint }); });
    step(1500, t3, "terbukti atau klaim?", () => { [C.mint, C.kuningan, C.abu].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(-100 + i * 70, -86, 56, 100); }); });
  };
  S.b0_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.judul(ctx, "Setelah menonton, kamu bisa:", l, 0.3, { y: 250, size: 66 });
    const t1 = at(b, "membaca berita", 1.5), t2 = at(b, "tahu langkah", 6);
    L.kertas(ctx, 130, 330, 1660, 190, l, t1, (X, Y, w) => { L.jam(ctx, X + 110, Y + 96, 62, tt, { v: 10, mini: true });
      t(ctx, "menilai sendiri klaim “kripto dibobol” dengan kepala dingin", X + 210, Y + 112, 50, { weight: 800, color: C.tinta, fit: w - 260 }); }, { aksen: C.kuningan });
    L.kertas(ctx, 130, 580, 1660, 190, l, t2, (X, Y, w) => { L.gembok(ctx, X + 110, Y + 86, 0.62, {});
      t(ctx, "tahu langkah apa yang memang perlu kamu ambil", X + 210, Y + 112, 50, { weight: 800, color: C.tinta, fit: w - 260 }); }, { aksen: C.mint, rot: 0.006 });
  };
  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
