/* D32 bab 3 — Aturan main uji: tiga keping peserta di depan satu laptop, jam pasir 45 menit, dua jalur langganan (kunci API dicoret),
   lalu dua karcis ronde (ronde 1 baca grafik, ronde 2 film Maling Tempe). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d32, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, pop = L.pop;
  const S = {};
  function laptop(ctx, x, y, s, tt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.beginPath(); ctx.ellipse(0, 20, 300, 26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#2A2F3A"; ctx.beginPath(); ctx.roundRect(-240, -330, 480, 300, 14); ctx.fill(); ctx.fillStyle = "#0E1220"; ctx.fillRect(-222, -312, 444, 264);
    for (let i = 0; i < 7; i++) { ctx.fillStyle = ["#F08A3C", "#C9BFAE", "#55A9EE"][i % 3]; ctx.globalAlpha = 0.8; ctx.fillRect(-200, -290 + i * 34, 120 + ((i * 73 + Math.floor(tt * 2) * 31) % 240), 14); } ctx.globalAlpha = 1;
    ctx.fillStyle = "#C9CED6"; ctx.beginPath(); ctx.moveTo(-280, -30); ctx.lineTo(280, -30); ctx.lineTo(300, 10); ctx.lineTo(-300, 10); ctx.closePath(); ctx.fill(); ctx.restore(); }
  function jamPasir(ctx, x, y, s, v, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = C.bambu; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-70, -110); ctx.lineTo(70, -110); ctx.moveTo(-70, 110); ctx.lineTo(70, 110); ctx.stroke();
    ctx.strokeStyle = "rgba(220,235,255,0.7)"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-56, -104); ctx.quadraticCurveTo(-50, -10, 0, 0); ctx.quadraticCurveTo(50, -10, 56, -104); ctx.moveTo(-56, 104); ctx.quadraticCurveTo(-50, 10, 0, 0); ctx.quadraticCurveTo(50, 10, 56, 104); ctx.stroke();
    ctx.fillStyle = col; const a = 1 - v; ctx.beginPath(); ctx.moveTo(-48 * a, -90 + 80 * v); ctx.lineTo(48 * a, -90 + 80 * v); ctx.lineTo(0, -6); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-50, 100); ctx.lineTo(50, 100); ctx.lineTo(50 * (1 - v * 0.6), 100 - 70 * v); ctx.lineTo(-50 * (1 - v * 0.6), 100 - 70 * v); ctx.closePath(); ctx.fill(); ctx.restore(); }
  S.b3_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "perintah yang sama", 2.5), tL = at(b, "laptop yang sama", 5), tW = at(b, "empat puluh lima", 8);
    ["o56", "o55", "hel"].forEach((k, i) => L.peserta(ctx, k, 360 + i * 600, 330, 0.8, l, 0.3 + i * 0.25, { alat: false }));
    const u = ramp(l, tP, 0.5); L.panel(ctx, 260, 470, 520, 120, { a: u, isi: (x, y, w, h) => t(ctx, "prompt yang sama persis", x + w / 2, y + h / 2 + 13, 36, { weight: 800, color: C.krem, align: "center", fit: w - 30 }) });
    ctx.save(); ctx.globalAlpha *= ramp(l, tL, 0.5); laptop(ctx, 960, 860, 0.85, tt); ctx.restore();
    const v = clamp((l - tW) / 6); ctx.save(); ctx.globalAlpha *= ramp(l, tW, 0.4); jamPasir(ctx, 1560, 640, 1.2, v, C.bohlam); t(ctx, "45 menit / tugas", 1560, 850, 38, { weight: 900, color: C.bohlam, align: "center" }); ctx.restore();
  };
  S.b3_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.1 });
    const tK = at(b, "tidak memakai kunci API", 1.5), tC = at(b, "Claude Code", 4), tA = at(b, "Antigravity", 8), tS = at(b, "kebanyakan orang", 12);
    // kunci dicoret
    const p = pop(l, tK); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(960, 300); ctx.scale(p.sp, p.sp);
      ctx.strokeStyle = C.krem2; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(-60, 0, 44, 0, Math.PI * 2); ctx.moveTo(-16, 0); ctx.lineTo(110, 0); ctx.moveTo(70, 0); ctx.lineTo(70, 34); ctx.moveTo(100, 0); ctx.lineTo(100, 26); ctx.stroke();
      ctx.strokeStyle = C.salah; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-140, -90); ctx.lineTo(160, 90); ctx.stroke();
      t(ctx, "tanpa kunci API", 0, 160, 40, { weight: 900, color: C.salah, align: "center" }); ctx.restore(); }
    [[tC, "Claude Code", "langganan Claude", "Opus 5.6 dan Opus 5.5", C.o56, 240], [tA, "Antigravity", "langganan Gemini", "Gemini Helium", C.hel, 1000]].forEach(([t0, n, s, m, col, x]) => {
      const u = ramp(l, t0, 0.5); L.panel(ctx, x, 520, 680, 280, { a: u, dy: (1 - u) * 40, col, isi: (x0, y0, w) => {
        t(ctx, n, x0 + 40, y0 + 80, 52, { weight: 900, color: col }); t(ctx, s, x0 + 40, y0 + 150, 38, { weight: 800, color: C.krem }); t(ctx, m, x0 + 40, y0 + 220, 32, { weight: 700, color: C.krem2 }); } }); });
    L.pil(ctx, "seperti pemakaian sehari-hari", 960, 880, C.bohlam, l, tS, { size: 32 });
  };
  S.b3_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t1 = at(b, "Ronde pertama", 2.5), t2 = at(b, "Ronde kedua", 8);
    L.spanduk(ctx, "Dua ronde", l, 0.2, { y: 175, size: 56 });
    [[t1, "RONDE 1", "Membaca empat gambar laporan kantin", "menguji klaim penglihatan", -0.03, 520], [t2, "RONDE 2", "Film animasi 3D “Maling Tempe”", "menguji klaim membuat video lewat kode", 0.025, 640]].forEach(([t0, r, s, k, rot, y], i) => {
      const p = pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; L.karcis(ctx, 960, 380 + i * 260, 1300, 220, { rot, isi: (x0, y0, w, h) => {
        t(ctx, r, x0 + 60, y0 + 80, 40, { mono: true, weight: 800, color: "#A02A1E", ls: 4 }); t(ctx, s, x0 + 60, y0 + 140, 46, { weight: 900, color: "#3A1A10", fit: w - 380 });
        t(ctx, k, x0 + 60, y0 + 186, 28, { weight: 700, color: "#6A3A20", fit: w - 380 }); t(ctx, "No. 0" + (i + 1), x0 + w - 115, y0 + h / 2 + 12, 34, { mono: true, weight: 800, color: "#A02A1E", align: "center" }); } }); ctx.restore(); });
  };
  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
