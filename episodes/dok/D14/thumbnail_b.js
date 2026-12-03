window.__varian = "B";
// Thumbnail D14 (varian A): dunia isometrik khas laravel.com. Balok merah (Rust) dan zaitun (Go) menyala, balok PHP tinggal garis putus-putus.
// Teks bertanya, tidak membocorkan kesimpulan. Varian B (judul "18× LEBIH CEPAT?") lewat window.__varian = "B" (lihat thumbnail_b.js).
let selesai = false;
Object.defineProperty(window, "__ok", { configurable: true, get() { return selesai; }, set() {} });
(function gambar() {
  const K = Kiko, L = K.d14; if (!L || !document.fonts || document.fonts.status !== "loaded") return setTimeout(gambar, 100);
  const C = L.C, B = window.__varian === "B";
  L.latar(ctx, "gelap", 0, { gy: 700 });
  const gl = ctx.createRadialGradient(1380, 640, 40, 1380, 640, 700); gl.addColorStop(0, "rgba(255,45,32,0.28)"); gl.addColorStop(1, "rgba(255,45,32,0)"); ctx.fillStyle = gl; ctx.fillRect(0, 0, 1920, 1080);
  // balok PHP: garis putus-putus saja
  ctx.save(); ctx.setLineDash([16, 12]); ctx.strokeStyle = C.balokP; ctx.lineWidth = 5; const cx = 1640, cy = 980, s = 170, h = 300, rx = s * 0.866, ry = s * 0.5;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + rx, cy - ry); ctx.lineTo(cx + rx, cy - ry - h); ctx.lineTo(cx, cy - h); ctx.closePath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - rx, cy - ry); ctx.lineTo(cx - rx, cy - ry - h); ctx.lineTo(cx, cy - h);
  ctx.moveTo(cx - rx, cy - ry - h); ctx.lineTo(cx, cy - 2 * ry - h); ctx.lineTo(cx + rx, cy - ry - h); ctx.stroke(); ctx.restore();
  L.t(ctx, "PHP", 1640, 540, 64, { mono: true, weight: 700, color: C.balokP, align: "center" });
  L.balok(ctx, 1180, 1010, 230, 230, 420, "merah", { glow: 70, pancar: 1 });
  L.balok(ctx, 1450, 1080, 170, 170, 300, "zaitun", { glow: 50, glowCol: C.zaitun, pancar: 1 });
  L.t(ctx, "RUST", 1180, 440, 60, { mono: true, weight: 800, color: C.inkG, align: "center" });
  L.t(ctx, "GO", 1470, 640, 56, { mono: true, weight: 800, color: C.inkG, align: "center" });
  // judul kiri
  if (B) { L.t(ctx, "LARAVEL", 110, 300, 150, { weight: 900, color: C.inkG }); L.t(ctx, "18×", 100, 560, 290, { mono: true, weight: 800, color: C.merah }); L.t(ctx, "LEBIH CEPAT?", 110, 720, 132, { weight: 900, color: C.inkG, fit: 880 }); }
  else { L.t(ctx, "LARAVEL", 110, 330, 170, { weight: 900, color: C.inkG }); L.t(ctx, "TANPA", 110, 520, 170, { weight: 900, color: C.merah }); L.t(ctx, "PHP?", 110, 710, 170, { weight: 900, color: C.inkG }); }
  L.perintah(ctx, 110, 800, 820, "laravel new app --rust", 1, 0, { size: 44, h: 100 });
  selesai = true;
})();
