window.__varian = "B";
// Thumbnail D16 (varian A): graf vault bercahaya + agen AI + paragraf bergembok, judul bertanya "OTAK KEDUA DIURUS AI?".
// Varian B ("VAULT CEO OBSIDIAN, GRATIS?") lewat window.__varian = "B" (lihat thumbnail_b.js). Tidak membocorkan isi paragraf.
let selesai = false;
Object.defineProperty(window, "__ok", { configurable: true, get() { return selesai; }, set() {} });
(function gambar() {
  const K = Kiko, L = K.d16; if (!L || !document.fonts || document.fonts.status !== "loaded" || [...document.fonts].filter(f => f.family.indexOf("JBM16") >= 0 && f.status === "loaded").length < 4) return setTimeout(gambar, 100);
  const C = L.C, B = window.__varian === "B", t = 3.1;
  L.latar(ctx, t);
  const gl = ctx.createRadialGradient(1380, 520, 40, 1380, 520, 760); gl.addColorStop(0, "rgba(218,112,44,0.20)"); gl.addColorStop(1, "rgba(218,112,44,0)"); ctx.fillStyle = gl; ctx.fillRect(0, 0, 1920, 1080);
  // panel graf vault di kanan
  L.panel(ctx, 900, 90, 940, 640, { num: "01", title: "vault/", right: B ? "gratis" : "otak kedua", col: C.or, act: true });
  L.graf(ctx, [910, 170, 920, 550], t, { n: 30, label: !B ? false : true, seed: 16, besar: 1.6, ls: 26 });
  // paragraf bergembok
  L.panel(ctx, 980, 770, 820, 230, { num: "?", title: "satu paragraf", col: C.ye, act: true });
  for (let i = 0; i < 3; i++) { ctx.fillStyle = "#6F6E69"; ctx.fillRect(1020, 880 + i * 34, i === 2 ? 380 : 600, 18); }
  L.gembok(ctx, 1700, 900, 110, 0, C.ye);
  if (!B) {
    L.agen(ctx, 1640, 640, 260, 0.6, { col: C.pu });
    L.t(ctx, "OTAK", 90, 300, 190, { weight: 800, color: C.ink });
    L.t(ctx, "KEDUA", 90, 500, 190, { weight: 800, color: C.or });
    L.t(ctx, "DIURUS AI?", 90, 690, 150, { weight: 800, color: C.ink, fit: 770 });
    L.pil(ctx, "template vault CEO Obsidian", 100, 840, 40, C.cy);
  } else {
    L.stempel(ctx, "GRATIS", 1600, 250, C.gr, 1, { size: 70, rot: -0.08 });
    L.t(ctx, "VAULT", 90, 290, 190, { weight: 800, color: C.ink });
    L.t(ctx, "CEO", 90, 480, 190, { weight: 800, color: C.or });
    L.t(ctx, "OBSIDIAN,", 90, 650, 140, { weight: 800, color: C.ink, fit: 800 });
    L.t(ctx, "GRATIS?", 90, 820, 150, { weight: 800, color: C.gr, fit: 800 });
  }
  selesai = true;
})();
