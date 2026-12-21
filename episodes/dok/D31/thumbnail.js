// Thumbnail D31 (varian A "LOLOS TES, LAPTOP DIBOBOL?"; varian B lewat window.__varian = "B"). Tidak membocorkan cara kode berjalan.
(function () {
  const K = Kiko, L = K.d31, C = L.C, B = window.__varian === "B", tt = 3.3;
  L.latar(ctx, tt, { properti: false });
  ctx.fillStyle = "rgba(10,6,3,0.35)"; ctx.fillRect(0, 0, 1920, 1080);
  D.glow(ctx, 1400, 560, 560, C.merah, 0.35);
  // map tes coding terbuka di bawah laptop
  L.map(ctx, 1020, 560, 820, 420, { judul: "", label: "Kandidat #031", rot: 0.05, tabW: 280 });
  L.laptop(ctx, 1400, 500, 1.35, { col: "#2E3238", layar: (x, y, w, h) => {
    ctx.fillStyle = "#14090A"; ctx.fillRect(x, y, w, h);
    const g = ctx.createRadialGradient(x + w / 2, y + h / 2, 10, x + w / 2, y + h / 2, w * 0.7); g.addColorStop(0, "rgba(200,49,43,0.55)"); g.addColorStop(1, "rgba(200,49,43,0.05)"); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ["Tahap 2: tes coding", "sisa waktu 45:00", "> mulai mengerjakan"].forEach((s, i) => L.t(ctx, s, x + 24, y + 50 + i * 40, 26, { mono: true, weight: 700, color: i === 2 ? "#FF8A80" : "#E8E1D4" }));
    L.ikon(ctx, "kunci", x + w - 90, y + h - 70, 1.6, C.kuning); } });
  L.cap(ctx, "TES CODING", 1360, 900, C.merah, 2, 0, { size: 70, rot: -0.08 });
  const T = B ? [["TES KERJA", C.krem, 150], ["ATAU", C.kuning, 130], ["JEBAKAN?", C.merah, 170]]
              : [["LOLOS TES,", C.krem, 150], ["LAPTOP", C.kuning, 150], ["DIBOBOL?", C.merah, 170]];
  let y = 280; T.forEach(([s, col, sz]) => { ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.75)"; ctx.shadowBlur = 26; L.t(ctx, s, 90, y, sz, { weight: 900, color: col, fit: 820 }); ctx.restore(); y += sz * 1.12; });
  ctx.fillStyle = C.krem; ctx.fillRect(90, 880, 560, 84); L.t(ctx, "KASUS 1PASSWORD", 370, 940, 52, { weight: 900, color: C.tinta, align: "center" });
})();
