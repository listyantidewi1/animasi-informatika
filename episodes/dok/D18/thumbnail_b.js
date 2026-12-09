window.__varian = "B";
// Thumbnail D18 (varian A): vault 1.284 catatan + pertanyaan guru yang jawabannya kosong, judul bertanya "CATAT BANYAK, TETAP LUPA?".
// Varian B ("SECOND BRAIN-MU SALAH PAKAI?") lewat window.__varian = "B" (lihat thumbnail_b.js). Tidak membocorkan jawaban teka-teki.
let selesai = false;
Object.defineProperty(window, "__ok", { configurable: true, get() { return selesai; }, set() {} });
(function gambar() {
  const K = Kiko, L = K.d18; if (!L || !document.fonts || document.fonts.status !== "loaded" || [...document.fonts].filter(f => f.family.indexOf("JBM16") >= 0 && f.status === "loaded").length < 4) return setTimeout(gambar, 100);
  const C = L.C, B = window.__varian === "B", t = 3.1;
  L.latar(ctx, t);
  const gl = ctx.createRadialGradient(1380, 480, 40, 1380, 480, 760); gl.addColorStop(0, "rgba(218,112,44,0.20)"); gl.addColorStop(1, "rgba(218,112,44,0)"); ctx.fillStyle = gl; ctx.fillRect(0, 0, 1920, 1080);
  // panel vault di kanan atas
  L.panel(ctx, 960, 80, 880, 560, { num: "01", title: "vault/", right: "catatan", col: C.or, act: true });
  L.graf(ctx, [970, 300, 860, 330], t, { n: 30, label: false, seed: 18, besar: 1.4, ls: 26 });
  L.t(ctx, "1.284", 1400, 290, 150, { weight: 800, color: C.or, align: "center" });
  if (!B) {
    // pertanyaan guru, kotak jawaban kosong
    L.panel(ctx, 960, 690, 880, 320, { num: "?", title: "guru / pewawancara", col: C.re, act: true });
    L.t(ctx, "Coba jelaskan, apa itu", 1000, 820, 44, { weight: 700, color: C.ink, sans: true });
    L.t(ctx, "foreign key?", 1000, 880, 44, { weight: 700, color: C.ink, sans: true });
    ctx.fillStyle = "#282726"; ctx.fillRect(1000, 910, 800, 70); ctx.fillStyle = C.ye; ctx.fillRect(1020, 922, 6, 46);
    L.t(ctx, "CATAT", 90, 250, 180, { weight: 800, color: C.ink });
    L.t(ctx, "BANYAK,", 90, 440, 180, { weight: 800, color: C.ink, fit: 820 });
    L.t(ctx, "TETAP", 90, 660, 180, { weight: 800, color: C.or });
    L.t(ctx, "LUPA?", 90, 870, 200, { weight: 800, color: C.re, fit: 820 });
  } else {
    L.panel(ctx, 960, 690, 880, 320, { num: "!", title: "cara memakai", col: C.ye, act: true });
    for (let i = 0; i < 3; i++) { ctx.fillStyle = "#6F6E69"; ctx.fillRect(1000, 800 + i * 50, i === 2 ? 380 : 640, 24); }
    L.gembok(ctx, 1720, 850, 110, 0, C.ye);
    L.t(ctx, "SECOND", 90, 250, 170, { weight: 800, color: C.ink, fit: 820 });
    L.t(ctx, "BRAIN-MU", 90, 450, 170, { weight: 800, color: C.or, fit: 820 });
    L.t(ctx, "SALAH", 90, 670, 180, { weight: 800, color: C.ink });
    L.t(ctx, "PAKAI?", 90, 880, 190, { weight: 800, color: C.re, fit: 820 });
  }
  selesai = true;
})();
