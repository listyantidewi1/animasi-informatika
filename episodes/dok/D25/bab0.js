/* D25 bab 0 — Kait: kalimat "datanya sudah di-backup" di gudang yang tenang, lalu 14 Desember pagi: lampu berkedip, server dan
   kardus backup ikut tergembok, kutipan CEO, pertanyaan inti, dan dua janji keterampilan. Jawaban (append-only) belum dibuka. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d25, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  // gelembung ucapan
  function gelembung(ctx, s, x, y, w, l, t0, o = {}) { const p = L19.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y + (1 - p.sp) * 20);
    const sz = o.size || 54, h = sz * 2.3; ctx.fillStyle = o.bg || "#F4EDE1"; ctx.beginPath(); ctx.roundRect(-w / 2, -h, w, h, 28); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-w * 0.2, 0); ctx.lineTo(-w * 0.2 + 30, 50); ctx.lineTo(-w * 0.2 + 70, 0); ctx.closePath(); ctx.fill();
    t(ctx, s, 0, -h / 2 + sz * 0.36, sz, { weight: 800, color: o.col || "#1E1812", align: "center", fit: w - 60 }); ctx.restore(); }
  S.b0_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.rak(ctx, 250, 520, 1420, 2, tt, { gap: 260, seed: 2, isi: (i, j) => (i === 1 && j === 3) ? { label: "BACKUP", s: 0.9, col: "#B98D5C", glow: C.hijau, centang: ramp(l, at(b, "di-backup.", 2), 0.4) } : ((i * 5 + j) % 3 ? { label: i === 0 ? "DATA" : null } : null) });
    gelembung(ctx, "“Tenang saja, datanya sudah di-backup.”", 960, 250, 1300, l, at(b, "Tenang", 0.3), {});
    t(ctx, "kalimat yang paling sering kita dengar", 960, 890, 36, { weight: 600, color: C.krem2, align: "center", a: ramp(l, at(b, "paling sering", 4), 0.5) });
  };
  S.b0_2 = function (ctx, b, l, tt) {
    const tA = at(b, "aktivitas tidak normal", 7);
    L.latar(ctx, tt, { kedip: l > tA, merah: l > tA ? ramp(l, tA, 0.6) : 0 });
    L.judul(ctx, "Senin, 14 Desember 2026 · 06.45 WIB", l, at(b, "Senin", 0.4), { y: 230, size: 62, kecil: "SEBUAH PENYEDIA CLOUD DI INDONESIA" });
    [600, 960, 1320].forEach((x, i) => L.server(ctx, x, 830, 1.05, tt, { label: i === 1 ? "PENYIMPANAN" : "SERVER", glow: i === 1 && l > tA ? C.merah : null, a: ramp(l, at(b, "penyedia cloud", 3) + i * 0.15, 0.5) }));
    L.lencana(ctx, "⚠ AKTIVITAS TIDAK NORMAL", 960, 380, C.merah, l, tA, { size: 40 });
  };
  S.b0_3 = function (ctx, b, l, tt) {
    const tL = at(b, "lumpuh,", 3), tB = at(b, "sistem backup", 6.5), tC = at(b, "CEO-nya", 10), tQ = at(b, "seratus persen", 12.5);
    L.latar(ctx, tt, { merah: 0.6, kedip: true, gelap: ramp(l, tC, 0.6) * 0.35 });
    const a1 = 1 - 0.55 * ramp(l, tC, 0.6);
    ctx.save(); ctx.globalAlpha *= a1;
    t(ctx, "Dalam dua hari berikutnya", 130, 220, 50, { weight: 800, color: C.krem });
    [330, 600, 870, 1140].forEach((x, i) => L.server(ctx, x, 800, 0.9, tt, { label: ["layanan A", "layanan B", "layanan C", "layanan D"][i], kunci: ramp(l, tL - 1 + i * 0.35, 0.4) }));
    L.kardus(ctx, 1560, 800, 1.5, tt, { label: "BACKUP", kunci: ramp(l, tB, 0.6), glow: l > tB ? C.merah : null });
    L.lencana(ctx, "IKUT TERDAMPAK", 1560, 520, C.merah, l, tB + 0.8, { size: 36 });
    ctx.restore();
    L.kartu(ctx, 260, 330, 1400, 300, C.merah, l, tC, (x, y, w, h) => {
      t(ctx, "Tulisan CEO penyedia, 15 Desember", x + 50, y + 70, 30, { mono: true, weight: 700, color: C.kuning });
      t(ctx, "“…mungkin tidak bisa", x + 50, y + 160, 64, { weight: 800, color: C.krem });
      t(ctx, "100% recovery”", x + 50, y + 245, 76, { weight: 900, color: l > tQ ? C.merah : C.krem }); });
    L.sumber(ctx, "pernyataan resmi penyedia & unggahan CEO-nya, 14–15 Des 2026", ramp(l, tC, 0.5));
  };
  S.b0_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.25 });
    const tS = at(b, "server", 0.6), tB = at(b, "backup-nya", 1.4), tQ = at(b, "apa sebenarnya", 3.5);
    L.server(ctx, 640, 700, 1.0, tt, { label: "SERVER", kunci: ramp(l, tS, 0.4), a: ramp(l, 0.2, 0.4) });
    L.kardus(ctx, 1280, 700, 1.6, tt, { label: "BACKUP", kunci: ramp(l, tB, 0.4), a: ramp(l, 0.4, 0.4) });
    t(ctx, "terkunci bersamaan", 960, 470, 40, { weight: 700, color: C.merah, align: "center", a: ramp(l, tB + 0.5, 0.4) });
    t(ctx, "Apa yang membuat backup benar-benar aman?", 960, 880, 66, { weight: 900, color: C.kuning, align: "center", fit: 1700, a: ramp(l, tQ, 0.6) });
    t(ctx, "?", 960, 330, 160, { weight: 900, color: C.kuning, align: "center", a: ramp(l, tQ + 0.6, 0.4) });
  };
  S.b0_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 });
    L.judul(ctx, "Setelah menonton, kamu bisa:", l, 0.3, { y: 240, size: 64 });
    const t1 = at(b, "membedakan", 2), t2 = at(b, "membuat backup", 8);
    L.kartu(ctx, 130, 320, 1660, 170, C.kuning, l, t1, (x, y) => {
      L.tangga(ctx, x + 50, y + 140, 130, 9, tt, { sh: 36, polos: true });
      t(ctx, "membedakan klaim hacker yang sudah terbukti dari yang belum", x + 240, y + 104, 46, { weight: 800, color: C.krem, fit: 1380 }); });
    L.kartu(ctx, 130, 530, 1660, 170, C.toska, l, t2, (x, y) => {
      L.kardus(ctx, x + 110, y + 150, 0.62, tt, { centang: 1 });
      t(ctx, "membuat backup yang tetap utuh walau komputer dikuasai ransomware", x + 240, y + 104, 46, { weight: 800, color: C.krem, fit: 1380 }); });
  };
  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
