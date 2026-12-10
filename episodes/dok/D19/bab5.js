/* D19 bab 5 — Biaya: angka total_cost_usd di Claude Code vs tagihan OpenRouter yang sebenarnya; kuota langganan Claude. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  S.b5_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tG = D.at(b, "Untuk GLM"), tN = D.at(b, "Untuk Nemotron");
    const it = L.jadwal([{ out: ['{"type":"result","subtype":"success",', '  "model":"z-ai/glm-5.3-flash",', '  "total_cost_usd": 0.86 }'], per: 0.3, at: tG },
      { out: ["", '{"type":"result","subtype":"success",', '  "model":"nvidia/nemotron-3.5-lightning:free",', '  "total_cost_usd": 2.24 }'], per: 0.3, at: tN }]);
    L.term(ctx, 130, 170, 1660, 560, it, l, t, { size: 32, promptAkhir: false, judul: "akhir sesi Claude Code (stream-json)", sorot: s => /total_cost/.test(s) ? { col: C.kuning } : null });
  };
  S.b5_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tG = D.at(b, "GLM hanya"), tN = D.at(b, "Nemotron gratis");
    L.t(ctx, "ditampilkan Claude Code", 820, 230, 34, { weight: 700, color: C.ink2G, align: "center" }); L.t(ctx, "tagihan OpenRouter", 1460, 230, 34, { weight: 700, color: C.ok, align: "center" });
    [["GLM-5.3-flash", "0,86 USD", "0,0368 USD", "≈ Rp600", tG], ["nemotron :free", "2,24 USD", "0 USD", "", tN]].forEach(([n, a, bb, k, t0], i) => { const y = 300 + i * 240, u = ramp(l, i ? t0 - 0.5 : 0.2, 0.4); if (u <= 0) return;
      ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = C.hitam2; ctx.fillRect(130, y, 1660, 200); L.t(ctx, n, 160, y + 115, 40, { mono: true, weight: 700, color: C.inkG });
      L.t(ctx, a, 820, y + 120, 56, { mono: true, weight: 800, color: C.ink2G, align: "center" }); ctx.strokeStyle = C.merah; ctx.lineWidth = 6; const cu = ramp(l, t0 + 0.6, 0.4); ctx.beginPath(); ctx.moveTo(680, y + 100); ctx.lineTo(680 + 280 * cu, y + 100); ctx.stroke(); ctx.restore();
      L.angkaBesar(ctx, bb, 1460, y + 120, 64, C.ok, l, t0); if (k) L.t(ctx, k, 1460, y + 175, 30, { weight: 700, color: C.ok, align: "center", a: ramp(l, t0 + 0.5, 0.4) }); });
    L.sumber(ctx, "pemakaian kunci OpenRouter sebelum dan sesudah tiap run", ramp(l, 0.5, 0.4));
  };
  S.b5_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tK = D.at(b, "Karena"), tP = D.at(b, "periksa tagihan");
    L.kotak(ctx, 130, 300, 460, 170, "jumlah token", "dari model apa pun", C.ink2G, ramp(l, tK, 0.4), { size: 40 });
    L.t(ctx, "×", 660, 410, 80, { weight: 800, color: C.inkG, a: ramp(l, tK + 0.4, 0.4) });
    L.kotak(ctx, 740, 300, 460, 170, "harga Claude", "dipakai untuk semua model", C.claude, ramp(l, tK + 0.6, 0.4), { size: 40 });
    L.t(ctx, "=", 1270, 410, 80, { weight: 800, color: C.inkG, a: ramp(l, tK + 1.0, 0.4) });
    L.kotak(ctx, 1340, 300, 450, 170, "angka di layar", "bukan tagihan", C.kuning, ramp(l, tK + 1.2, 0.4), { size: 40 });
    L.lencana(ctx, "lihat tagihan asli di dasbor OpenRouter", 960, 680, C.ok, l, tP, { size: 38 });
  };
  S.b5_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tH = D.at(b, "Kalau dihitung");
    L.lencana(ctx, "kuota langganan · tanpa tagihan tambahan", 960, 230, C.claude, l, 0.3, { size: 36 });
    L.stat(ctx, 230, 380, 680, 300, "Opus · harga daftar API", "±2,06 USD", C.claude, l, tH + 0.4, { vs: 80 });
    L.stat(ctx, 1010, 380, 680, 300, "Haiku · harga daftar API", "0,033 USD", C.claude, l, D.at(b, "hanya tiga"), { vs: 80 });
    L.t(ctx, "tugas Laravel", 960, 780, 32, { weight: 600, color: C.ink2G, align: "center", a: ramp(l, tH, 0.4) });
  };
  S.b5_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tJ = D.at(b, "Jadi, jarak");
    // sumbu biaya (log) vs hasil
    const x0 = 220, x1 = 1780, y0 = 760; ctx.strokeStyle = "rgba(238,238,236,0.4)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke();
    L.t(ctx, "biaya tugas Laravel →", x1, y0 + 50, 28, { weight: 600, color: C.ink2G, align: "right" });
    const titik = [["qwen lokal", "Rp0 · gagal", 300, 640, C.gagal, 0.2], ["Haiku", "0,033 USD · rapi", 930, 360, C.claude, 0.5], ["GLM", "0,037 USD · rapi", 1200, 360, C.cloud, 0.8], ["Opus", "2,06 USD · paling rapi", 1650, 260, C.claude, 1.1]];
    titik.forEach(([n, s, x, y, col, d]) => { const p = L.pop(l, d); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 22 * p.sp, 0, 6.283); ctx.fill();
      L.t(ctx, n, x, y - 40, 34, { weight: 800, color: C.inkG, align: "center" }); L.t(ctx, s, x, y + 60, 26, { mono: true, weight: 600, color: C.ink2G, align: "center" }); ctx.restore(); });
    const u = ramp(l, tJ, 0.6); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = C.kuning; ctx.lineWidth = 6; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(320, 610); ctx.lineTo(1040, 430); ctx.stroke(); ctx.setLineDash([]);
      L.t(ctx, "jarak terbesar: cloud vs lokal", 560, 640, 38, { weight: 800, color: C.kuning }); ctx.restore(); }
    L.t(ctx, "di harga yang hampir sama: Haiku ≈ GLM", 960, 190, 42, { weight: 800, color: C.inkG, align: "center", a: ramp(l, 1.6, 0.4) });
  };
  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
