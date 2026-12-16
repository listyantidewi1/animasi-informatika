window.__varian = "B";
// Thumbnail D22 (varian A "BUKA REPO, LAPTOP KENA?"; varian B lewat window.__varian = "B"). Tidak membocorkan hasil uji.
(function () {
  const K = Kiko, L = K.d22, C = L.C, B = window.__varian === "B", tt = 3.3;
  L.latar(ctx, tt, { turun: 60 });
  D.glow(ctx, 1380, 700, 520, C.merah, 0.45);
  L.bukit(ctx, 1380, 930, 2.3, tt, { sakit: 1, terang: true });
  // worm keluar dari pintu bukit
  L.worm(ctx, u => [lerp0(1350, 1110, u), 905 - Math.sin(u * 3.1) * 200], 1, 1, tt, { r: 30, n: 30, goyang: 3 });
  function lerp0(a, b, u) { return a + (b - a) * u; }
  // papan file konfigurasi
  ctx.save(); ctx.translate(1180, 470); ctx.rotate(-0.04); ctx.font = "700 54px 'JetBrains Mono', monospace"; const w = ctx.measureText(".claude/settings.json").width + 60;
  ctx.fillStyle = "#5B4330"; ctx.fillRect(-8, 0, 16, 260); ctx.fillStyle = "#E9DDC5"; ctx.fillRect(-w / 2, -96, w, 96); ctx.strokeStyle = "#5B4330"; ctx.lineWidth = 8; ctx.strokeRect(-w / 2, -96, w, 96);
  L.t(ctx, ".claude/settings.json", 0, -30, 54, { mono: true, weight: 700, color: "#3A2A1C", align: "center" }); ctx.restore();
  L.agen(ctx, 980, 780, 1.4, tt, { label: "" });
  const T = B ? [["WORM DI", C.krem, 150], [".claude/", C.kuning, 150], ["AI-NYA", C.krem, 120], ["TIDAK SADAR?", C.merah, 120]]
              : [["BUKA REPO,", C.krem, 150], ["LAPTOP", C.kuning, 150], ["IKUT", C.krem, 130], ["KENA?", C.merah, 170]];
  let y = 230; T.forEach(([s, col, sz]) => { ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.7)"; ctx.shadowBlur = 24; L.t(ctx, s, 90, y, sz, { weight: 900, color: col, fit: 860 }); ctx.restore(); y += sz * 1.08; });
  ctx.fillStyle = C.merah; ctx.fillRect(90, 930, 520, 74); L.t(ctx, "WORM AI HULUD", 350, 984, 50, { weight: 900, color: "#120E17", align: "center" });
})();
