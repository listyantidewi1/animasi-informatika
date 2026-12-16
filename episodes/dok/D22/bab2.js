/* D22 bab 2 — Worm yang terus berganti wujud: linimasa Shai-Hulud (Sep 2025) -> kode dibuka TeamPCP (12 Mei 2026) -> Mini, Miasma
   (Red Hat, payload unik per infeksi), Hades (PyPI) -> AI Hulud (sasaran pindah ke file yang dibaca agen). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d22, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, TAU = Math.PI * 2;
  const S = {};
  const NODE = [["Sep 2025", "Shai-Hulud"], ["12 Mei 2026", "kode dibuka"], ["2026", "Mini"], ["Jun 2026", "Miasma"], ["2026", "Hades"], ["Des 2026", "AI Hulud"]];
  // linimasa di atas: n node menyala, node aktif disorot
  function lini(ctx, n, aktif, tt, y = 250) { const x0 = 200, dx = 304;
    ctx.strokeStyle = D.hexA(C.krem2, 0.35); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + dx * 5, y); ctx.stroke();
    NODE.forEach(([d, s], i) => { const x = x0 + i * dx, on = i < n, ak = i === aktif, col = i === 5 ? C.merah : i === 1 ? C.kuning : C.pasir;
      ctx.fillStyle = on ? col : "#3A2E3C"; ctx.beginPath(); ctx.arc(x, y, ak ? 20 : 13, 0, TAU); ctx.fill(); if (ak) D.glow(ctx, x, y, 70, col, 0.6);
      if (on) { t(ctx, s, x, y - 34, ak ? 34 : 28, { weight: 800, color: ak ? col : C.krem2, align: "center" }); t(ctx, d, x, y + 50, 24, { mono: true, weight: 600, color: C.krem2, align: "center" }); } }); }
  S.b2_1 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    const tS = at(b, "September 2025", 5), tC = at(b, "mencuri token", 11), tP = at(b, "menerbitkan versi", 15);
    lini(ctx, l > tS ? 1 : 0, 0, tt);
    // laptop developer -> token -> package tercemar
    const u1 = ramp(l, tC, 0.6), u2 = ramp(l, tP, 0.6);
    L.kartu(ctx, 150, 400, 460, 300, C.pasir, l, tS + 0.5, (x, y) => { L.ikon(ctx, "folder", x + 230, y + 130, 1.6, C.pasir2); t(ctx, "laptop developer", x + 230, y + 250, 34, { weight: 700, color: C.krem, align: "center" }); });
    L.panah(ctx, 630, 550, 820, 550, C.merah, u1, { lw: 6 });
    L.kartu(ctx, 840, 430, 300, 240, C.kuning, l, tC, (x, y) => { L.ikon(ctx, "kunci", x + 140, y + 110, 1.6, C.kuning); t(ctx, "token npm", x + 150, y + 200, 32, { weight: 700, color: C.krem, align: "center" }); });
    L.panah(ctx, 1160, 550, 1330, 550, C.merah, u2, { lw: 6 });
    ["paket-a 1.2.4", "paket-b 3.0.1", "paket-c 0.9.8"].forEach((s, i) => L.kartu(ctx, 1350, 380 + i * 120, 420, 96, C.merah, l, tP + 0.3 + i * 0.4, (x, y) => {
      L.ikon(ctx, "paket", x + 50, y + 48, 0.7, C.merah); t(ctx, s, x + 100, y + 60, 32, { mono: true, weight: 700, color: C.krem }); }));
    L.t(ctx, "versi tercemar terbit atas nama korban", 1560, 790, 30, { weight: 700, color: C.merah, align: "center", a: ramp(l, tP + 1.6, 0.5) });
  };
  S.b2_2 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    const tT = at(b, "TeamPCP", 3), tK = at(b, "kode sumber", 5), tA = at(b, "mengajak orang", 9), tN = at(b, "tidak lagi", 13);
    lini(ctx, 2, 1, tt);
    L.kartu(ctx, 660, 360, 600, 200, C.kuning, l, tT, (x, y) => { t(ctx, "TeamPCP", x + 300, y + 80, 54, { weight: 900, color: C.kuning, align: "center" });
      t(ctx, "menerbitkan kode sumber Shai-Hulud", x + 300, y + 140, 30, { weight: 600, color: C.krem, align: "center", a: ramp(l, tK, 0.4) }); });
    // salinan kode menyebar ke banyak tangan
    const u = ramp(l, tA, 1.2); for (let i = 0; i < 9; i++) { const an = Math.PI * (0.15 + 0.7 * i / 8), r = 360 * eout(u), x = 960 + Math.cos(an) * r * 2.1, y = 600 + Math.sin(an) * r * 0.42;
      if (u <= 0) break; ctx.save(); ctx.globalAlpha *= u; L.ikon(ctx, "file", x, y, 0.75, i % 3 ? C.pasir : C.merah); ctx.restore(); }
    L.lencana(ctx, "BUKAN LAGI MILIK SATU KELOMPOK", 960, 850, C.merah, l, tN, { size: 40 });
  };
  S.b2_3 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    const tM = at(b, "Mini Shai-Hulud", 3), tR = at(b, "Miasma", 6), tE = at(b, "payload terenkripsi", 12), tH = at(b, "Hades", 19), tY = at(b, "PyPI", 23);
    const ak = l > tH ? 4 : l > tR ? 3 : 2; lini(ctx, l > tH ? 5 : l > tR ? 4 : l > tM ? 3 : 2, ak, tt);
    L.kartu(ctx, 130, 380, 500, 400, C.pasir, l, tM, (x, y) => { t(ctx, "Mini Shai-Hulud", x + 36, y + 70, 42, { weight: 800, color: C.krem }); t(ctx, "muncul lebih dulu", x + 36, y + 120, 30, { weight: 600, color: C.krem2 });
      L.worm(ctx, v => [x + 60 + v * 380, y + 270 + Math.sin(v * 8) * 20], clamp((l - tM) / 3) * 1.0, 0.5, tt, { r: 12, col: C.pasir }); });
    L.kartu(ctx, 680, 380, 560, 400, C.merah, l, tR, (x, y) => { t(ctx, "Miasma · awal Juni", x + 36, y + 70, 42, { weight: 800, color: C.krem });
      t(ctx, "> 30 package npm milik Red Hat", x + 36, y + 120, 30, { weight: 600, color: C.krem2 });
      // sidik jari berbeda tiap infeksi
      const u = ramp(l, tE, 0.6); for (let i = 0; i < 4; i++) { const cx = x + 90 + i * 125, cy = y + 260; ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = [C.merah, C.kuning, C.toska, C.pasir][i]; ctx.lineWidth = 4;
        for (let k = 1; k <= 4; k++) { ctx.beginPath(); ctx.ellipse(cx, cy, 8 + k * 9, 12 + k * 11, (i * 0.7 + k * 0.3), 0.3 + i, TAU - 0.4 + i * 0.2); ctx.stroke(); } ctx.restore(); }
      t(ctx, "payload beda di setiap infeksi", x + 36, y + 370, 30, { weight: 700, color: C.merah, a: ramp(l, tE + 1, 0.5) }); });
    L.kartu(ctx, 1290, 380, 500, 400, C.pasir2, l, tH, (x, y) => { t(ctx, "Hades", x + 36, y + 70, 42, { weight: 800, color: C.krem });
      t(ctx, "ikut menyerang", x + 36, y + 120, 30, { weight: 600, color: C.krem2 });
      L.lencana(ctx, "PyPI (Python)", x + 250, y + 260, C.kuning, l, tY, { size: 40 }); });
  };
  S.b2_4 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    const tS = at(b, "sasarannya bukan", 3.5), tF = at(b, "file yang dibaca", 7), tO = at(b, "Menurut AIR", 11), tA = at(b, "Artinya", 19);
    lini(ctx, 6, 5, tt);
    // sasaran lama dicoret, sasaran baru menyala
    L.kartu(ctx, 130, 370, 780, 190, C.pasir2, l, tS, (x, y) => { L.ikon(ctx, "paket", x + 80, y + 95, 1.1, C.pasir2); t(ctx, "package yang kita install", x + 160, y + 110, 42, { weight: 700, color: C.krem2, fit: 590 });
      const u = ramp(l, tF - 0.4, 0.4); if (u > 0) { ctx.strokeStyle = C.merah; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x + 150, y + 96); ctx.lineTo(x + 150 + 600 * u, y + 96); ctx.stroke(); } });
    L.kartu(ctx, 1010, 370, 780, 190, C.merah, l, tF, (x, y) => { L.ikon(ctx, "file", x + 80, y + 95, 1.1, C.merah); t(ctx, "file yang dibaca agen AI", x + 160, y + 110, 42, { weight: 800, color: C.krem, fit: 590 }); L.agen(ctx, x + 720, y + 90, 0.55, tt, {}); });
    L.butir(ctx, [{ s: "server dan cara pengiriman sendiri", at: tO + 1, col: C.kuning }, { s: "belum pernah dilaporkan sebelumnya", at: tO + 4, col: C.kuning }], 160, 680, 1000, l, { size: 40, lh: 80 });
    L.lencana(ctx, "SIAPA PUN BISA MEMBUAT GELOMBANG BARU", 1360, 830, C.merah, l, tA + 1.5, { size: 34 });
  };
  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
