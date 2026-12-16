window.__varian = "B";
// Thumbnail D23 (varian A "GTA 6 DALAM BEBERAPA BULAN?"; varian B lewat window.__varian = "B": "4.000 ORANG vs 3 AI?").
// Tidak membocorkan hasil uji; cuplikan kota = hasil uji kami sendiri (tanpa aset atau logo GTA/Epic).
(function () {
  const K = Kiko, L = K.d23, C = L.C, B = window.__varian === "B", tt = 2;
  let selesai = 0; Object.defineProperty(window, "__ok", { configurable: true, get() { return selesai; }, set(v) {} });
  function bayang(f) { ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.75)"; ctx.shadowBlur = 26; f(); ctx.restore(); }
  function gambar() {
    L.latar(ctx, tt, { lembar: "00" });
    if (!B) {
      // tiga kota buatan AI, disusun seperti kartu
      [["fable2", 5, -0.07, 990, 120, C.fable], ["neon", 30, 0.06, 1120, 380, C.neon], ["astra", 13, -0.02, 880, 520, C.astra]].forEach(([k, d, r, x, y, col]) => {
        ctx.save(); ctx.translate(x + 380, y + 214); ctx.rotate(r); ctx.translate(-(x + 380), -(y + 214));
        L.klip(ctx, k, d, 0, x, y, 720, { rek: false, col }); ctx.restore(); });
      bayang(() => { L.t(ctx, "GTA 6", 90, 300, 230, { weight: 900, color: C.kuning, fit: 820 });
        L.t(ctx, "DALAM", 96, 450, 120, { weight: 900, color: C.tinta, fit: 820 }); L.t(ctx, "BEBERAPA", 96, 580, 120, { weight: 900, color: C.tinta, fit: 820 });
        L.t(ctx, "BULAN?", 90, 760, 190, { weight: 900, color: C.merah, fit: 820 }); });
      ctx.fillStyle = C.kuning; ctx.beginPath(); ctx.roundRect(96, 850, 440, 110, 55); ctx.fill();
      L.t(ctx, "3 AI × $3", 316, 928, 64, { weight: 900, color: C.biru0, align: "center" });
    } else {
      bayang(() => { L.t(ctx, "4.000", 90, 250, 210, { weight: 900, color: C.kuning }); L.t(ctx, "ORANG", 96, 370, 110, { weight: 900, color: C.tinta }); });
      L.deret(ctx, 400, 90, 420, 780, 520, 1, C.sian, { kol: 25, a: 0.85 });
      bayang(() => L.t(ctx, "vs", 960, 640, 120, { weight: 900, color: C.tinta, align: "center" }));
      [["astra", C.astra], ["neon", C.neon], ["fable", C.fable]].forEach(([k, col], i) => { const x = 1110 + i * 250, y = 470;
        ctx.fillStyle = "rgba(6,22,44,0.92)"; ctx.fillRect(x, y, 220, 300); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.strokeRect(x, y, 220, 300);
        L.t(ctx, "?", x + 110, y + 200, 170, { weight: 900, color: col, align: "center" }); L.t(ctx, "AI", x + 110, y + 270, 40, { weight: 900, color: col, align: "center", mono: true }); });
      bayang(() => { L.t(ctx, "3 AI?", 1100, 380, 200, { weight: 900, color: C.merah }); });
      ctx.fillStyle = C.kuning; ctx.beginPath(); ctx.roundRect(1110, 830, 720, 110, 55); ctx.fill();
      L.t(ctx, "GTA 6 dalam beberapa bulan?", 1470, 905, 52, { weight: 900, color: C.biru0, align: "center", fit: 680 });
    }
    selesai = 1;
  }
  (function tunggu() { if (K.aset && K.aset.ok < K.aset.n) return setTimeout(tunggu, 100); gambar(); })();
})();
