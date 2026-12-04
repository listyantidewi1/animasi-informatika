window.__varian = "B";
// Thumbnail D17 (varian A): tiga balok (PHP pasir, Rust merah, Go zaitun) dengan label "? req/s"; judul bertanya, tanpa membocorkan hasil.
// Varian B (judul "SALAH KETIK 1 HURUF") lewat window.__varian = "B" (lihat thumbnail_b.js).
let selesai = false;
Object.defineProperty(window, "__ok", { configurable: true, get() { return selesai; }, set() {} });
(function gambar() {
  const K = Kiko, L = K.d17; if (!L || !document.fonts || document.fonts.status !== "loaded") return setTimeout(gambar, 100);
  const C = L.C, B = window.__varian === "B";
  L.latar(ctx, "gelap", 0, { gy: 700 });
  const gl = ctx.createRadialGradient(1440, 640, 40, 1440, 640, 760); gl.addColorStop(0, "rgba(255,45,32,0.22)"); gl.addColorStop(1, "rgba(255,45,32,0)"); ctx.fillStyle = gl; ctx.fillRect(0, 0, 1920, 1080);
  const bl = [["PHP", 1180, "pasir", C.balokP], ["RUST", 1460, "merah", C.merah], ["GO", 1740, "zaitun", C.zaitun]];
  bl.forEach(([n, x, w, col], i) => {
    L.balok(ctx, x, 980, 125, 125, 280, w, { glow: 50, glowCol: col, pancar: 1 });
    L.t(ctx, n, x, 520, 58, { mono: true, weight: 800, color: i === 0 ? C.balokP : col === C.zaitun ? "#B8C07A" : C.merah, align: "center" });
    if (B) { ctx.save(); ctx.fillStyle = "rgba(10,10,9,0.86)"; ctx.fillRect(x - 120, 640, 240, 90); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.strokeRect(x - 120, 640, 240, 90); ctx.restore();
      L.t(ctx, "?", x, 706, 66, { mono: true, weight: 800, color: C.inkG, align: "center" }); }
    else { ctx.save(); ctx.fillStyle = "rgba(10,10,9,0.86)"; ctx.fillRect(x - 125, 640, 250, 90); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.strokeRect(x - 125, 640, 250, 90); ctx.restore();
      L.t(ctx, "? req/s", x, 702, 48, { mono: true, weight: 800, color: C.inkG, align: "center" }); }
  });
  if (B) {
    L.t(ctx, "SALAH KETIK", 100, 300, 150, { weight: 900, color: C.inkG, fit: 960 });
    L.t(ctx, "1 HURUF,", 100, 470, 150, { weight: 900, color: C.merah, fit: 960 });
    L.t(ctx, "SIAPA YANG", 100, 620, 118, { weight: 900, color: C.inkG, fit: 960 });
    L.t(ctx, "MENANGKAP?", 100, 760, 118, { weight: 900, color: C.inkG, fit: 960 });
    L.perintah(ctx, 100, 830, 840, "config('app.nam')", 1, 0, { size: 46, h: 100 });
  } else {
    L.t(ctx, "LARAVEL", 100, 290, 150, { weight: 900, color: C.inkG });
    L.t(ctx, "PHP vs RUST", 100, 460, 136, { weight: 900, color: C.merah, fit: 960 });
    L.t(ctx, "vs GO", 100, 620, 136, { weight: 900, color: C.merah });
    L.t(ctx, "KITA UJI SENDIRI", 100, 760, 84, { weight: 900, color: C.kuning, fit: 960 });
    L.perintah(ctx, 100, 830, 840, "oha -z 10s .../api/notes", 1, 0, { size: 44, h: 100 });
  }
  selesai = true;
})();
