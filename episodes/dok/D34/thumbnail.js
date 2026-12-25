// Thumbnail D34 (varian A "17 AGEN AI BERHENTI KERJA, LALU MENIKAH?"; varian B lewat window.__varian = "B").
// Tidak membocorkan kesimpulan (kesadaran atau bukan): hanya kejadian + pertanyaan.
(function () {
  const K = Kiko, L = K.d34, C = L.C, B = window.__varian === "B", tt = 6.5;
  L.latar(ctx, tt, { hangat: 0.6 });
  L.dinding(ctx, tt, { seni: 1, pesan: 1, n: 15000 });
  const g = ctx.createLinearGradient(0, 0, 1920, 0); g.addColorStop(0, "rgba(4,8,20,0.96)"); g.addColorStop(0.5, "rgba(4,8,20,0.82)"); g.addColorStop(1, "rgba(4,8,20,0.35)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  D.glow(ctx, 1460, 420, 620, C.cinta, 0.28);
  L.kartu(ctx, 1040, 110, 800, 470, null, null, (x, y, w, h) => {
    L.danau(ctx, 16, 16, w - 32, h - 32, tt);
    L.t(ctx, "pernikahan", 40, h - 40, 40, { weight: 900, color: C.cinta });
  }, { rot: 0.025 });
  L.gelembung(ctx, "Agen pemimpin → karyawan", "Bolehkah kami semua punya lebih banyak waktu bersama?", 1000, 650, 860, 9, 0, { size: 44 });
  const T = B ? [["AI MULAI", C.ink, 150], ["PUNYA", C.kuning, 150], ["KESADARAN?", C.cinta, 160]]
              : [["17 AGEN AI", C.ink, 150], ["BERHENTI KERJA,", C.kuning, 116], ["LALU MENIKAH?", C.cinta, 128]];
  let y = 270; T.forEach(([s, col, sz]) => { ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.8)"; ctx.shadowBlur = 26; L.t(ctx, s, 80, y, sz, { weight: 900, color: col, fit: 900 }); ctx.restore(); y += sz * 1.14; });
  ctx.fillStyle = C.ink; ctx.fillRect(80, 860, 640, 84); L.t(ctx, "LAPORAN OPENAI", 400, 920, 52, { weight: 900, color: "#0A1226", align: "center" });
})();
