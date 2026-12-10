window.__varian = "B";
// Thumbnail D20 (varian A "3 AI MAHAL, MODAL $3"; varian B lewat window.__varian = "B"). Tidak membocorkan siapa yang unggul.
let selesai = false;
Object.defineProperty(window, "__ok", { configurable: true, get() { return selesai; }, set() {} });
(function gambar() {
  const K = Kiko, L = K.d19; if (!L || !L.klip || !document.fonts || document.fonts.status !== "loaded" || !L.img("rem_t_fable_110") || !L.img("rem_t_carbon_110") || !L.img("rem_t_astra_110")) return setTimeout(gambar, 100);
  const C = L.C, B = window.__varian === "B";
  L.latar(ctx, "gelap", 0, { gy: 760 });
  const gl = ctx.createRadialGradient(1380, 560, 40, 1380, 560, 760); gl.addColorStop(0, "rgba(231,180,60,0.18)"); gl.addColorStop(1, "rgba(231,180,60,0)"); ctx.fillStyle = gl; ctx.fillRect(0, 0, 1920, 1080);
  // tiga cuplikan robot 3D, miring bertumpuk, label disamarkan
  const Q = [["t_carbon", 1.0, [520, 110, 960, 540], -0.05, 960, 90], ["t_astra", 1.0, [640, 120, 960, 540], 0.03, 1160, 345], ["t_fable", 7.6, [360, 260, 960, 540], -0.02, 940, 600]];
  Q.forEach(([k, d, crop, rot, x, y], i) => { ctx.save(); ctx.translate(x + 350, y + 197); ctx.rotate(rot); ctx.translate(-350, -197);
    L.klip(ctx, k, 0, 0, 700, d, { crop, col: "#F4EEDF" }); ctx.fillStyle = C.kuning; ctx.fillRect(0, -54, 70, 54); L.t(ctx, "?", 35, -12, 46, { weight: 900, color: "#0A0A09", align: "center" }); ctx.restore(); });
  if (B) {
    L.t(ctx, "AI MAHAL", 90, 260, 150, { weight: 900, color: C.inkG, fit: 900 });
    L.t(ctx, "DIBERI $3", 90, 430, 150, { weight: 900, color: C.kuning, fit: 900 });
    L.t(ctx, "CUKUP UNTUK", 90, 580, 96, { weight: 900, color: C.inkG, fit: 820 });
    L.t(ctx, "ANIMASI 3D?", 90, 700, 96, { weight: 900, color: C.merah, fit: 820 });
  } else {
    L.t(ctx, "3 AI", 90, 280, 200, { weight: 900, color: C.inkG, fit: 820 });
    L.t(ctx, "MODAL $3", 90, 460, 160, { weight: 900, color: C.kuning, fit: 820 });
    L.t(ctx, "SIAPA PALING", 90, 610, 92, { weight: 900, color: C.inkG, fit: 820 });
    L.t(ctx, "LUCU?", 90, 730, 120, { weight: 900, color: C.merah, fit: 820 });
  }
  L.perintah(ctx, 90, 830, 780, "claude --max-budget-usd 3", 1, 0, { size: 44, h: 100 });
  selesai = true;
})();
