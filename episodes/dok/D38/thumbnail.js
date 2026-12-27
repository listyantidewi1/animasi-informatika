// Thumbnail D38 varian A: papan audit lima kotak KOSONG + stempel DIAUDIT + "KODE AI INI LOLOS?". Tidak membocorkan skor.
// Varian B (thumbnail_b.js): terminal "34 passed" + "34 TEST LULUS. AMAN DIPAKAI?".
(function () {
  const K = Kiko, L = K.d38, C = L.C, B = (typeof window !== "undefined" && window.__varian === "B"), l = 99, tt = 3;
  L.latar(ctx, tt);
  if (!B) { L.papan(ctx, 1080, 60, 0.98, l, { judul: "AUDIT · tagihan-les", sub: "aplikasi Laravel buatan Claude Code" }); L.stempel(ctx, "DIAUDIT", 1640, 150, l, 0, { size: 72, rot: 0.14 }); }
  else { L.miniTerm(ctx, { x: 960, y: 220, w: 920, h: 330 }, "penguji@cloud: ~/tagihan-les", [{ cmd: "php artisan test" }, { s: "" }, { s: "Tests:  34 passed (142 assertions)", col: "#A6E37F", wt: 800 }], l, { size: 34 });
    L.kertasTagihan(ctx, 1150, 600, 0.85, L.INV[3], l, -9, { rot: -0.05 }); L.stempel(ctx, "?", 1790, 650, l, 0, { size: 110, rot: 0.1, col: "#E8455F" }); }
  const g = ctx.createLinearGradient(0, 0, 1920, 0); g.addColorStop(0, "rgba(10,7,5,0.97)"); g.addColorStop(0.46, "rgba(10,7,5,0.86)"); g.addColorStop(0.58, "rgba(10,7,5,0.0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  const T = B ? [["34 TEST", C.ink, 150], ["LULUS.", C.hijau, 150], ["AMAN DIPAKAI?", C.kuning, 116]]
              : [["KODE AI", C.ink, 160], ["INI", C.ink, 160], ["LOLOS?", C.kuning, 190]];
  let y = 270; T.forEach(([s, col, sz]) => { ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.85)"; ctx.shadowBlur = 26; L.t(ctx, s, 80, y, sz, { weight: 900, color: col, fit: 900 }); ctx.restore(); y += sz * 1.12; });
  ctx.fillStyle = C.lampu; ctx.fillRect(80, 870, 820, 84); L.t(ctx, "CLAUDE CODE × LARAVEL", 490, 930, 52, { weight: 900, color: "#1A120A", align: "center" });
})();
