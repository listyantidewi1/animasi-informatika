// Thumbnail D27 "AI MEMBOBOL KUNCI BITCOIN?". Tidak membocorkan jawaban (belum/sudah tidak tampil); brankas jam dengan retak rambut samar.
(function () {
  const K = Kiko, L = K.d27, C = L.C, tt = 1.3;
  L.latar(ctx, tt, { lampX: 1500, lampY: 200, lampu: 1.6, merah: 0.6 });
  ctx.fillStyle = "rgba(6,12,11,0.25)"; ctx.fillRect(0, 0, 1920, 1080);
  D.glow(ctx, 1400, 560, 620, C.kuningan, 0.5);
  L.brankas(ctx, 1400, 590, 1.25, tt, { putar: 0.4, retak: 0.55 });
  // kertas makalah miring di depan brankas
  L.makalah(ctx, 1010, 690, 420, 330, 9, 0, { label: "PRACETAK · DITULIS AI", judul: "L[1/2]", js: 92, rot: -0.09, seed: 3 });
  const T = [["AI", C.kuningan3, 190], ["MEMBOBOL", C.krem, 150], ["KUNCI", C.krem, 150], ["BITCOIN?", C.merah, 160]];
  let y = 250; T.forEach(([s, col, sz]) => { ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.75)"; ctx.shadowBlur = 26; L.t(ctx, s, 90, y, sz, { weight: 900, color: col, fit: 860 }); ctx.restore(); y += sz * 1.05; });
  ctx.fillStyle = C.kuningan; ctx.fillRect(90, 930, 760, 74); L.t(ctx, "KAMI COBA BOBOL VERSI MININYA", 470, 984, 44, { weight: 900, color: C.hijau0, align: "center", fit: 720 });
})();
