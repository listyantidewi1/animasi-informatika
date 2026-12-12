window.__varian = "B";
// Thumbnail D21 (varian A): HP menyala sendiri dengan notifikasi Claude "Saya sudah membaca emailmu", judul "AI INI CHAT DULUAN".
// Varian B ("AMAN DIBERI EMAILMU?") lewat window.__varian = "B" (thumbnail_b.js): amplop merah bertanda tanya. Tidak membocorkan isi bab 4.
let selesai = false;
Object.defineProperty(window, "__ok", { configurable: true, get() { return selesai; }, set() {} });
(function gambar() {
  const K = Kiko, L = K.d16, M = K.d21; if (!L || !M || !document.fonts || document.fonts.status !== "loaded" || [...document.fonts].filter(f => f.family.indexOf("JBM16") >= 0 && f.status === "loaded").length < 4) return setTimeout(gambar, 100);
  const C = L.C, B = window.__varian === "B", t = 3.1;
  L.latar(ctx, t);
  const gl = ctx.createRadialGradient(1380, 540, 40, 1380, 540, 760); gl.addColorStop(0, B ? "rgba(209,77,65,0.22)" : "rgba(218,112,44,0.24)"); gl.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = gl; ctx.fillRect(0, 0, 1920, 1080);
  if (!B) {
    ctx.save(); ctx.strokeStyle = C.or; ctx.lineWidth = 6; for (let i = 0; i < 3; i++) { ctx.globalAlpha = 0.8 - i * 0.22; ctx.beginPath(); ctx.arc(1400, 520, 330 + i * 34, -0.5, 0.5); ctx.stroke(); ctx.beginPath(); ctx.arc(1400, 520, 330 + i * 34, Math.PI - 0.5, Math.PI + 0.5); ctx.stroke(); } ctx.restore();
    M.hp(ctx, 1120, 70, 560, 940, t, { jam: "07.30", layar: (c, x, y, w, h) => M.notif(c, x + 18, y + h * 0.28, w - 36, "Claude", "Saya sudah membaca emailmu. Ada satu yang harus dibalas sekarang.", { size: 38, tombol: ["Kirim", "Nanti"] }) });
    L.t(ctx, "AI INI", 90, 330, 190, { weight: 800, color: C.ink });
    L.t(ctx, "CHAT", 90, 540, 210, { weight: 800, color: C.or });
    L.t(ctx, "DULUAN", 90, 750, 190, { weight: 800, color: C.ink, fit: 960 });
    L.pil(ctx, "Claude Duet · kini di Indonesia", 100, 900, 44, C.cy, { isi: true });
  } else {
    M.amplop(ctx, 1400, 560, 620, { jahat: true, glow: true, rot: -0.08, tanda: false });
    L.t(ctx, "?", 1420, 690, 300, { weight: 800, color: C.paper, align: "center" });
    L.agen(ctx, 1720, 900, 200, 0.6, { col: C.pu });
    L.t(ctx, "AMAN", 90, 330, 200, { weight: 800, color: C.ink });
    L.t(ctx, "DIBERI", 90, 540, 190, { weight: 800, color: C.ink });
    L.t(ctx, "EMAILMU?", 90, 750, 170, { weight: 800, color: C.re, fit: 1000 });
    L.pil(ctx, "AI yang membaca emailmu sendiri", 100, 900, 44, C.ye, { isi: true });
  }
  selesai = true;
})();
