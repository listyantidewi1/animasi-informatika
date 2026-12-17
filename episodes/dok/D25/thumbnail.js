// Thumbnail D25 "SUDAH BACKUP, TAPI IKUT TERKUNCI?". Tidak membocorkan jawaban (append-only tidak tampil).
(function () {
  const K = Kiko, L = K.d25, C = L.C, tt = 2.2;
  L.latar(ctx, tt, { rak: false, merah: 0.9 });
  ctx.save(); ctx.globalAlpha = 0.5; L.rak(ctx, 1000, 330, 900, 2, tt, { gap: 300, seed: 4 }); ctx.restore();
  ctx.fillStyle = "rgba(8,10,14,0.35)"; ctx.fillRect(0, 0, 1920, 1080);
  D.glow(ctx, 1400, 640, 560, C.merah, 0.5);
  L.server(ctx, 1130, 900, 1.35, tt, { kunci: 1 });
  L.kardus(ctx, 1480, 960, 3.0, tt, { label: "BACKUP", kunci: 1 });
  const T = [["SUDAH", C.krem, 150], ["BACKUP,", C.kuning, 160], ["TAPI IKUT", C.krem, 130], ["TERKUNCI?", C.merah, 160]];
  let y = 230; T.forEach(([s, col, sz]) => { ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.75)"; ctx.shadowBlur = 26; L.t(ctx, s, 90, y, sz, { weight: 900, color: col, fit: 880 }); ctx.restore(); y += sz * 1.08; });
  ctx.fillStyle = C.merah; ctx.fillRect(90, 930, 700, 74); L.t(ctx, "RANSOMWARE BIZNET GIO", 440, 984, 48, { weight: 900, color: "#120E17", align: "center", fit: 660 });
})();
