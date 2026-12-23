/* D32 bab 4 — Ronde 1, membaca grafik dan denah: empat gambar soal asli tampil di layar tancap, dua contoh soal (garis mi goreng
   menyalip nasi pecel, jalur terpendek pintu -> kasir di denah), papan skor 12/12 untuk ketiga model, perkiraan soal 7, stopwatch
   waktu kerja, dan catatan "soal terlalu mudah". Angka dari log uji D32 (laravel-tiga-bahasa uji-gratis/log/D32_G_*). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d32, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, pop = L.pop;
  const S = {};
  const gambar = (ctx, i, x, y, w, h) => { const im = K.aset && K.aset.img["grafik_" + i]; if (im && im.complete && im.naturalWidth) ctx.drawImage(im, x, y, w, h); else { ctx.fillStyle = "#DDD"; ctx.fillRect(x, y, w, h); } };
  const UK = { 1: [1280, 720], 2: [1280, 600], 3: [1280, 600], 4: [900, 900] };
  function pas(i, x, y, w, h) { const [iw, ih] = UK[i], s = Math.min(w / iw, h / ih); return [x + (w - iw * s) / 2, y + (h - ih * s) / 2, iw * s, ih * s]; }
  S.b4_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const T = [at(b, "grafik garis", 3), at(b, "peta warna", 6.5), at(b, "grafik batang", 9), at(b, "denah kantin", 11.5)];
    T.forEach((t0, k) => { const i = k + 1, x = 150 + (k % 2) * 830, y = 170 + Math.floor(k / 2) * 360, u = ramp(l, t0, 0.5); if (u <= 0) return;
      ctx.save(); ctx.globalAlpha *= u; ctx.translate(0, (1 - u) * 30);
      L.layar(ctx, x, y, 790, 320, tt, (cx, cy, cw, ch) => { ctx.fillStyle = "#FFFFFF"; ctx.fillRect(cx, cy, cw, ch); const r = pas(i, cx + 10, cy + 8, cw - 20, ch - 16); gambar(ctx, i, ...r); }); ctx.restore(); });
  };
  S.b4_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.1 });
    const tM = at(b, "mi goreng", 4), tR = at(b, "pemahaman ruang", 9), tL = at(b, "berapa langkah", 11), tX = at(b, "dilarang", 16);
    const kiri = ramp(l, 0.2, 0.5), kanan = ramp(l, tR, 0.5);
    ctx.save(); ctx.globalAlpha *= kiri * (l > tR ? 0.55 : 1);
    L.layar(ctx, 140, 220, 1000, 560, tt, (cx, cy, cw, ch) => { ctx.fillStyle = "#FFF"; ctx.fillRect(cx, cy, cw, ch); const [x, y, w, h] = pas(1, cx, cy, cw, ch); gambar(ctx, 1, x, y, w, h);
      // sorot minggu 11 (sumbu x 0,5..24,5 di area plot ±[85..1260] px dari lebar 1280)
      const u = ramp(l, tM + 1, 0.6); if (u > 0) { const px = x + w * ((85 + (11 - 0.5) / 24 * 1175) / 1280); ctx.strokeStyle = `rgba(200,50,43,${0.9 * u})`; ctx.lineWidth = 5; ctx.setLineDash([12, 8]); ctx.beginPath(); ctx.moveTo(px, y + 30); ctx.lineTo(px, y + h - 40); ctx.stroke(); ctx.setLineDash([]); } }); ctx.restore();
    t(ctx, "Minggu ke berapa mi goreng pertama kali menyalip nasi pecel?", 640, 860, 34, { weight: 800, color: C.krem, align: "center", fit: 1000, a: ramp(l, tM, 0.4) * (l > tR ? 0 : 1) });
    if (kanan > 0) { ctx.save(); ctx.globalAlpha *= kanan; ctx.translate((1 - kanan) * 60, 0);
      L.layar(ctx, 1180, 200, 600, 600, tt, (cx, cy, cw, ch) => { ctx.fillStyle = "#FFF"; ctx.fillRect(cx, cy, cw, ch); const [x, y, w, h] = pas(4, cx, cy, cw, ch); gambar(ctx, 4, x, y, w, h);
        // jalur pintu (13,2) -> kasir (1,11) lewat (3,12): petak 14x14 di area gambar ±[41..859] px
        const sel = (r, c) => [x + w * ((41 + (c + 0.5) * 818 / 14) / 900), y + h * ((66 + (r + 0.5) * 818 / 14) / 900)];
        const P = [[13, 2], [12, 2], [12, 10], [7, 10], [6, 10], [3, 10], [3, 12], [1, 12], [1, 11]], u = clamp((l - tL - 0.8) / 2.5);
        if (u > 0) { ctx.strokeStyle = "#C8322B"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); const n = (P.length - 1) * u;
          for (let i = 0; i <= Math.floor(n); i++) { const [px, py] = sel(...P[i]); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
          if (n < P.length - 1) { const i = Math.floor(n), f = n - i, [ax, ay] = sel(...P[i]), [bx, by] = sel(...P[i + 1]); ctx.lineTo(lerp(ax, bx, f), lerp(ay, by, f)); } ctx.stroke(); } }); ctx.restore();
      t(ctx, "Berapa langkah paling sedikit dari pintu ke kasir?", 1480, 860, 30, { weight: 800, color: C.krem, align: "center", fit: 640, a: ramp(l, tL, 0.4) }); }
    L.pil(ctx, "dilarang menulis program pembaca piksel", 960, 160, C.salah, l, tX, { size: 32, ink: "#FFFFFF" });
  };
  S.b4_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "dua belas soal", 3), tS = at(b, "Selasa pukul satu", 7), tJ = at(b, "delapan puluh tiga", 11), t6 = at(b, "Opus 5.6 menjawab", 13), t5 = at(b, "Opus 5.5 menjawab", 15.5), tH = at(b, "Helium menjawab", 18);
    const u = [0, 0.3, 0.6].map(d => ramp(l, tB + d, 0.4));
    L.papan(ctx, 180, 230, 760, "BENAR", [["Opus 5.6", C.o56, "12 / 12"], ["Opus 5.5", C.o55, "12 / 12"], ["Gemini Helium", C.hel, "12 / 12"]], { u, rh: 130, pw: 260 });
    const k = ramp(l, tS, 0.5); if (k > 0) { L.panel(ctx, 1000, 230, 760, 560, { a: k, col: C.bohlam, isi: (x, y, w) => {
      t(ctx, "Soal 7: pembeli Selasa pukul 13.00", x + 40, y + 70, 34, { weight: 800, color: C.krem, fit: w - 80 });
      t(ctx, "jawaban sebenarnya", x + 40, y + 150, 30, { weight: 600, color: C.krem2 }); t(ctx, "83", x + w - 60, y + 160, 64, { weight: 900, color: C.benar, align: "right", a: ramp(l, tJ, 0.3) });
      [["Opus 5.6", C.o56, "84", t6], ["Opus 5.5", C.o55, "85", t5], ["Helium", C.hel, "82", tH]].forEach(([n, col, v, t0], i) => { const yy = y + 260 + i * 95;
        t(ctx, n, x + 40, yy, 38, { weight: 800, color: col, a: ramp(l, t0, 0.3) }); t(ctx, v, x + w - 60, yy, 54, { weight: 900, color: C.krem, align: "right", a: ramp(l, t0, 0.3) }); }); } }); }
  };
  S.b4_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "kecepatan", 2.5), t6 = at(b, "tiga puluh enam detik", 5), t2 = at(b, "dua kali lebih cepat", 7.5), tB = at(b, "enam belas persen", 10), tH = at(b, "Helium selesai", 13);
    L.spanduk(ctx, "Yang berbeda: kecepatan", l, tK - 0.5, { y: 175, size: 52 });
    const R = [["Opus 5.6", C.o56, 36, "36 detik", t6], ["Opus 5.5", C.o55, 72, "1 menit 12 detik", t2], ["Gemini Helium", C.hel, 78, "1 menit 18 detik", tH]];
    R.forEach(([n, col, s, lab, t0], i) => { const y = 320 + i * 150, u = eio(clamp((l - t0) / 1.0)); if (l < t0 - 0.2) return;
      t(ctx, n, 200, y + 56, 42, { weight: 900, color: col }); ctx.fillStyle = "rgba(255,255,255,0.08)"; ctx.fillRect(560, y, 1000, 80);
      ctx.fillStyle = col; ctx.fillRect(560, y, 1000 * s / 90 * u, 80); if (u > 0.2) t(ctx, lab, 580 + 1000 * s / 90 * u, y + 56, 38, { weight: 800, color: C.krem }); });
    L.pil(ctx, "biaya setara API: $0,66 vs $0,79", 960, 820, C.bohlam, l, tB, { size: 34 });
  };
  S.b4_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.15 });
    const tM = at(b, "terlalu mudah", 2), tS = at(b, "jauh lebih sulit", 7);
    L.spanduk(ctx, "Soal yang terlalu mudah tidak bisa membedakan model yang kuat", l, tM - 0.6, { y: 250, size: 42 });
    const p = pop(l, tS); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; L.karcis(ctx, 960, 600, 1200, 220, { rot: -0.02, isi: (x0, y0, w, h) => {
      t(ctx, "RONDE 2", x0 + 60, y0 + 90, 42, { mono: true, weight: 800, color: "#A02A1E", ls: 4 }); t(ctx, "Film animasi 3D “Maling Tempe”", x0 + 60, y0 + 160, 52, { weight: 900, color: "#3A1A10", fit: w - 380 });
      t(ctx, "No. 02", x0 + w - 115, y0 + h / 2 + 12, 34, { mono: true, weight: 800, color: "#A02A1E", align: "center" }); } }); ctx.restore(); }
    L.gerobak(ctx, 1640, 1000, 0.6, tt); L.penonton(ctx, tt);
  };
  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
