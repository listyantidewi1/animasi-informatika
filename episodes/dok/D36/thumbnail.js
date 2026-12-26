// Thumbnail D36 varian A: e-voucher dengan stiker hati di atas barcode + "BARCODE SUDAH DITUTUP, KOK BISA DICURI?".
// Varian B (window.__varian = "B"): cap "SUDAH DITUKAR" + "TIKETMU DITUKAR ORANG LAIN?". Keduanya tidak membocorkan bagian yang bocor.
(function () {
  const K = Kiko, L = K.d36, C = L.C, tt = 3.0, B = (typeof window !== "undefined" && window.__varian === "B");
  L.latar(ctx, tt);
  L.voucher(ctx, 1150, 110, 600, { stiker: 1, rot: 0.06 });
  if (B) L.cap(ctx, "SUDAH DITUKAR", 1470, 470, C.merah, 9, 0, { size: 80, rot: -0.12 });
  const g = ctx.createLinearGradient(0, 0, 1920, 0); g.addColorStop(0, "rgba(10,6,28,0.97)"); g.addColorStop(0.5, "rgba(10,6,28,0.86)"); g.addColorStop(0.6, "rgba(10,6,28,0.0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  const T = B ? [["TIKETMU", C.ink, 150], ["DITUKAR", C.kuning, 150], ["ORANG LAIN?", C.pink || C.merah, 140]]
              : [["BARCODE", C.ink, 150], ["SUDAH DITUTUP,", C.kuning, 118], ["KOK BISA", C.ink, 132], ["DICURI?", C.pink || C.merah, 150]];
  let y = B ? 330 : 250; T.forEach(([s, col, sz]) => { ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.85)"; ctx.shadowBlur = 26; L.t(ctx, s, 80, y, sz, { weight: 900, color: col, fit: 940 }); ctx.restore(); y += sz * 1.12; });
  ctx.fillStyle = C.ungu; ctx.fillRect(80, 900, 820, 84); L.t(ctx, "PENIPUAN TIKET KONSER", 490, 960, 52, { weight: 900, color: "#0A0714", align: "center" });
})();
