// Thumbnail D30 "CLAUDE DIBUAT LEBIH BODOH?". Tidak membocorkan hasil cek fakta: stempel masih kosong (tanda tanya).
(function () {
  const K = Kiko, L = K.d30, C = L.C, tt = 2.2;
  L.latar(ctx, tt);
  ctx.fillStyle = "rgba(8,6,4,0.30)"; ctx.fillRect(0, 0, 1920, 1080);
  D.glow(ctx, 1380, 520, 620, C.lampu, 0.32);
  // kartu cuitan pengkritik, miring, dengan stabilo
  ctx.save(); ctx.translate(0, 0);
  L.cuit(ctx, 980, 170, 860, Object.assign({}, L.CUIT_A, { rot: 0.045, size: 40, stabilo: [[0, 1, C.stabiloPink], [1, 1, C.stabiloPink]] }));
  ctx.restore();
  // kaca pembesar di atas cuitan
  L.kaca(ctx, 1330, 470, 130, { rot: 0.75 });
  // kotak stempel yang belum dicap
  ctx.save(); ctx.translate(1500, 800); ctx.rotate(-0.1);
  ctx.setLineDash([26, 18]); ctx.strokeStyle = C.lampu; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(-250, -95, 500, 190, 18); ctx.stroke(); ctx.setLineDash([]);
  L.t(ctx, "? ? ?", 0, 40, 110, { weight: 900, color: C.lampu, align: "center" });
  ctx.restore();
  const T = [["CLAUDE", C.krem, 190, 290], ["DIBUAT LEBIH", C.krem, 125, 470], ["BODOH?", C.lebih, 210, 710]];
  T.forEach(([s, col, sz, y]) => { ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.8)"; ctx.shadowBlur = 28; L.t(ctx, s, 90, y, sz, { weight: 900, color: col, fit: 860 }); ctx.restore(); });
  ctx.fillStyle = C.sebagian; ctx.fillRect(90, 900, 720, 80); L.t(ctx, "CEK FAKTA ATURAN BARU", 450, 958, 50, { weight: 900, color: "#1A120C", align: "center", fit: 680 });
})();
