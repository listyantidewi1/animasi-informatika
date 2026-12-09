// Thumbnail D19 (varian A "CLAUDE CODE GRATIS?" ; varian B "7 MODEL AI, 1 LAPTOP" lewat window.__varian = "B"). Tidak membocorkan hasil uji.
window.__varian = "B"; let selesai = false;
Object.defineProperty(window, "__ok", { configurable: true, get() { return selesai; }, set() {} });
(function gambar() {
  const K = Kiko, L = K.d19; if (!L || !L.laptop || !document.fonts || document.fonts.status !== "loaded") return setTimeout(gambar, 100);
  const C = L.C, B = window.__varian === "B";
  L.latar(ctx, "gelap", 0, { gy: 700 });
  const gl = ctx.createRadialGradient(1420, 600, 40, 1420, 600, 760); gl.addColorStop(0, "rgba(231,180,60,0.20)"); gl.addColorStop(1, "rgba(231,180,60,0)"); ctx.fillStyle = gl; ctx.fillRect(0, 0, 1920, 1080);
  L.laptop(ctx, 1420, 880, 1.0, 0, 0, { layar: (c, x, y, w, h) => {
    const ps = L.PESERTA; ps.forEach((p, i) => { const yy = y + 30 + i * 43, G = L.GRUP[p.g]; c.fillStyle = "#171714"; c.fillRect(x + 20, yy, w - 40, 36); c.fillStyle = G.col; c.fillRect(x + 20, yy, 6, 36);
      L.t(c, p.nama, x + 40, yy + 26, 20, { mono: true, weight: 700, color: C.inkG, fit: w - 140 }); L.t(c, "?", x + w - 40, yy + 27, 26, { mono: true, weight: 900, color: C.kuning, align: "right" }); }); } });
  if (B) {
    L.t(ctx, "7 MODEL AI,", 100, 300, 140, { weight: 900, color: C.inkG, fit: 900 });
    L.t(ctx, "1 LAPTOP", 100, 460, 150, { weight: 900, color: C.kuning, fit: 900 });
    L.t(ctx, "SIAPA YANG", 100, 610, 110, { weight: 900, color: C.inkG, fit: 900 });
    L.t(ctx, "BERHASIL?", 100, 740, 110, { weight: 900, color: C.merah, fit: 900 });
  } else {
    L.t(ctx, "CLAUDE CODE", 100, 300, 140, { weight: 900, color: C.inkG, fit: 900 });
    L.t(ctx, "GRATIS?", 100, 480, 190, { weight: 900, color: C.kuning, fit: 900 });
    L.t(ctx, "MODEL LOKAL DI", 100, 620, 84, { weight: 900, color: C.inkG, fit: 900 });
    L.t(ctx, "LAPTOP RAM 16 GB", 100, 730, 84, { weight: 900, color: C.merah, fit: 900 });
  }
  L.perintah(ctx, 100, 830, 840, "claude --model ???", 1, 0, { size: 46, h: 100 });
  selesai = true;
})();
