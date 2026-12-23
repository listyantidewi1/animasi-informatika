/* D32 bab 1 — Apa yang baru di Opus 5.6: layar tancap menampilkan tanggal rilis dan dua model, papan harga di gerobak (tetap),
   empat klaim kemampuan, grafik batang skor resmi (FrontierCode, Terminal-Bench), indeks Artificial Analysis dengan catatan
   tes yang turun, dan dua kabar baik (Sonnet 5.6 gratis, batas pemakaian 2x sampai 3 Januari). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d32, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, pop = L.pop;
  const S = {};
  const LX = 330, LY = 240, LW = 1260, LH = 560;
  const layarBesar = (ctx, tt, isi, o) => { L.sorot(ctx, LX, LY, LW, LH, tt, 0.8); L.layar(ctx, LX, LY, LW, LH, tt, isi, o); };
  S.b1_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tT = at(b, "dua puluh satu Desember", 1.5), tS = at(b, "Sonnet 5.6", 4), tH = at(b, "Harganya tidak naik", 7), t4 = at(b, "empat dolar", 9), t20 = at(b, "dua puluh dolar", 12);
    layarBesar(ctx, tt, (x, y, w, h) => {
      t(ctx, "21 Desember 2026", x + w / 2, y + 110, 52, { weight: 800, color: C.tinta2, align: "center", a: ramp(l, tT, 0.4) });
      t(ctx, "Claude Opus 5.6", x + w / 2, y + 250, 110, { weight: 900, color: "#B4541C", align: "center", a: ramp(l, 0.3, 0.6) });
      t(ctx, "+ Sonnet 5.6", x + w / 2, y + 370, 72, { weight: 800, color: C.tinta, align: "center", a: ramp(l, tS, 0.4) });
    });
    L.penonton(ctx, tt); // digambar sebelum papan harga supaya label harga tidak tertutup
    // papan harga di gerobak
    const u = ramp(l, tH, 0.5); if (u > 0) { L.panel(ctx, 1230, 520, 560, 300, { a: u, dy: (1 - u) * 40, col: C.bohlam, isi: (x, y, w) => {
      t(ctx, "HARGA PER 1 JUTA TOKEN", x + w / 2, y + 56, 28, { mono: true, weight: 700, color: C.bohlam, align: "center", ls: 2 });
      t(ctx, "masukan", x + 50, y + 135, 36, { weight: 700, color: C.krem2 }); t(ctx, "$4", x + w - 50, y + 140, 64, { weight: 900, color: C.krem, align: "right", a: ramp(l, t4, 0.3) });
      t(ctx, "keluaran", x + 50, y + 225, 36, { weight: 700, color: C.krem2 }); t(ctx, "$20", x + w - 50, y + 230, 64, { weight: 900, color: C.krem, align: "right", a: ramp(l, t20, 0.3) }); } });
      L.pil(ctx, "sama dengan Opus 5.5", 1510, 868, C.benar, l, t20 + 1.2, { size: 32 }); }
  };
  const IKON = {
    mata: (ctx, s) => { ctx.strokeStyle = C.tinta; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-60 * s, 0); ctx.quadraticCurveTo(0, -55 * s, 60 * s, 0); ctx.quadraticCurveTo(0, 55 * s, -60 * s, 0); ctx.stroke();
      ctx.fillStyle = "#B4541C"; ctx.beginPath(); ctx.arc(0, 0, 20 * s, 0, Math.PI * 2); ctx.fill(); },
    grafik: (ctx, s) => { ctx.strokeStyle = C.tinta; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-60 * s, 50 * s); ctx.lineTo(-60 * s, -50 * s); ctx.moveTo(-60 * s, 50 * s); ctx.lineTo(60 * s, 50 * s); ctx.stroke();
      ["#B4541C", "#2E6FB0", "#3F8F5A"].forEach((c, i) => { ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.beginPath(); for (let k = 0; k < 6; k++) { const x = -50 * s + k * 20 * s, y = (Math.sin(k * 1.3 + i * 2) * 25 - i * 8) * s; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }); },
    web: (ctx, s) => { ctx.strokeStyle = C.tinta; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-65 * s, -45 * s, 130 * s, 90 * s, 10); ctx.stroke(); ctx.fillStyle = C.tinta; ctx.fillRect(-65 * s, -45 * s, 130 * s, 18 * s);
      ctx.fillStyle = "#2E6FB0"; ctx.fillRect(-50 * s, -12 * s, 50 * s, 40 * s); ctx.fillStyle = "#B4541C"; ctx.fillRect(10 * s, -12 * s, 40 * s, 12 * s); ctx.fillRect(10 * s, 8 * s, 30 * s, 12 * s); },
    film: (ctx, s) => { ctx.fillStyle = C.tinta; ctx.beginPath(); ctx.roundRect(-60 * s, -36 * s, 90 * s, 72 * s, 8); ctx.fill(); ctx.beginPath(); ctx.moveTo(34 * s, -10 * s); ctx.lineTo(64 * s, -30 * s); ctx.lineTo(64 * s, 30 * s); ctx.lineTo(34 * s, 10 * s); ctx.fill();
      ctx.fillStyle = "#F1EEE6"; ctx.font = `800 ${26 * s}px ${L.MONO}`; ctx.textAlign = "center"; ctx.fillText("</>", -15 * s, 9 * s); }
  };
  S.b1_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.spanduk(ctx, "Klaim Anthropic: penglihatan dan pemahaman ruang", l, 0.2, { y: 175, size: 46 });
    const K4 = [["mata", "penglihatan dan pemahaman ruang", at(b, "penglihatan", 2)], ["grafik", "membaca grafik yang padat", at(b, "membaca grafik", 6)],
      ["web", "membuat tampilan web", at(b, "tampilan web", 9)], ["film", "gambar dan video lewat kode", at(b, "menulis kode", 12)]];
    K4.forEach(([ik, s, t0], i) => { const x = 190 + i * 400, y = 300, u = ramp(l, t0, 0.5); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.translate(0, (1 - u) * 40);
      L.layar(ctx, x, y, 340, 420, tt, (cx, cy, cw, ch) => { ctx.save(); ctx.translate(cx + cw / 2, cy + 140); IKON[ik](ctx, 1.4); ctx.restore();
        L.para(ctx, s, cx + 30, cy + 290, 36, cw - 60, { weight: 800, color: C.tinta }); }); ctx.restore(); });
    t(ctx, "walaupun tidak dilatih sebagai model gambar", 960, 880, 34, { weight: 700, color: C.bohlam, align: "center", a: ramp(l, at(b, "walaupun", 15), 0.5) });
  };
  function batang(ctx, x, y, w, judul, a5, a6, l, t0, t1, o = {}) {
    t(ctx, judul, x, y, 40, { weight: 900, color: C.tinta }); if (o.ket) t(ctx, o.ket, x, y + 44, 28, { weight: 600, color: C.tinta2 });
    const mx = o.mx || 100, bw = w - 170;
    [[a5, "Opus 5.5", "#A0823F", t0], [a6, "Opus 5.6", "#B4541C", t1]].forEach(([v, lab, col, tq], i) => { const yy = y + 90 + i * 84, u = eio(clamp((l - tq) / 0.9));
      t(ctx, lab, x, yy + 40, 32, { weight: 800, color: C.tinta2 }); ctx.fillStyle = "rgba(30,34,48,0.1)"; ctx.fillRect(x + 150, yy + 8, bw - 60, 46);
      ctx.fillStyle = col; ctx.fillRect(x + 150, yy + 8, (bw - 60) * v / mx * u, 46);
      if (u > 0.05) t(ctx, (v * u).toFixed(1).replace(".", ",") + (o.persen === false ? "" : "%"), x + 158 + (bw - 60) * v / mx * u, yy + 44, 30, { weight: 900, color: C.tinta }); });
  }
  S.b1_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tF = at(b, "FrontierCode", 2), tF6 = at(b, "lima puluh tujuh", 7), tT = at(b, "Terminal-Bench", 10), tT6 = at(b, "tujuh puluh tiga", 15);
    layarBesar(ctx, tt, (x, y, w, h) => {
      t(ctx, "SKOR RESMI DARI ANTHROPIC", x + w / 2, y + 60, 30, { mono: true, weight: 700, color: C.tinta2, align: "center", ls: 3 });
      if (l > tF - 0.3) batang(ctx, x + 50, y + 130, w / 2 - 70, "FrontierCode 2.0", 47.3, 57.6, l, tF + 0.5, tF6, { ket: "tes coding untuk agen AI" });
      if (l > tT - 0.3) batang(ctx, x + w / 2 + 20, y + 130, w / 2 - 70, "Terminal-Bench 4.1", 69.2, 73.0, l, tT + 0.5, tT6, { ket: "tes bekerja di terminal" }); });
    L.sumber(ctx, "anthropic.com/news/claude-opus-5-6", ramp(l, tF, 0.5));
  };
  S.b1_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "Artificial Analysis", 3), tP = at(b, "peringkat pertama", 6), tN = at(b, "Namun", 10), tK = at(b, "pekerjaan kantor", 13);
    L.pil(ctx, "angka dari Anthropic sendiri", 960, 190, C.bohlam, l, 0.4, { size: 34 });
    const V = [["Opus 5.6", 65, C.o56], ["Fable 5.2", 62, "#B9A6E8"], ["Opus 5.5", 55, C.o55]];
    L.panel(ctx, 210, 260, 900, 560, { a: ramp(l, tA, 0.5), isi: (x, y, w) => {
      t(ctx, "Indeks kecerdasan", x + 50, y + 80, 44, { weight: 900, color: C.krem }); t(ctx, "Artificial Analysis (penguji independen)", x + 50, y + 126, 28, { weight: 600, color: C.krem2 });
      V.forEach(([n, v, col], i) => { const yy = y + 190 + i * 110, u = eio(clamp((l - tP - i * 0.3) / 0.8));
        t(ctx, n, x + 50, yy + 50, 36, { weight: 800, color: col }); ctx.fillStyle = "rgba(255,255,255,0.08)"; ctx.fillRect(x + 260, yy + 14, 520, 54);
        ctx.fillStyle = col; ctx.fillRect(x + 260, yy + 14, 520 * v / 70 * u, 54); if (u > 0.1) t(ctx, String(Math.round(v * u)), x + 270 + 520 * v / 70 * u, yy + 54, 38, { weight: 900, color: C.krem }); }); } });
    const u = ramp(l, tN, 0.5); L.panel(ctx, 1160, 360, 560, 400, { a: u, dy: (1 - u) * 30, col: C.salah, isi: (x, y, w) => {
      t(ctx, "CATATAN", x + 40, y + 70, 30, { mono: true, weight: 700, color: C.salah, ls: 3 });
      L.para(ctx, "Pada satu tes pekerjaan kantor oleh agen AI, kedua model baru sedikit lebih buruk daripada pendahulunya.", x + 40, y + 130, 36, w - 80, { weight: 700, color: C.krem, a: ramp(l, tK, 0.5) }); } });
    L.sumber(ctx, "Artificial Analysis lewat TNW, 21 Des 2026", ramp(l, tA, 0.5));
  };
  S.b1_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.spanduk(ctx, "Dua kabar baik untuk pengguna biasa", l, 0.2, { y: 180, size: 50 });
    const t1 = at(b, "Claude gratis", 2.5), t2 = at(b, "tiga Januari", 6);
    const u1 = ramp(l, t1, 0.5); L.panel(ctx, 240, 300, 680, 470, { a: u1, dy: (1 - u1) * 40, col: C.benar, isi: (x, y, w) => {
      t(ctx, "GRATIS", x + w / 2, y + 90, 40, { mono: true, weight: 800, color: C.benar, align: "center", ls: 4 });
      t(ctx, "Sonnet 5.6", x + w / 2, y + 230, 88, { weight: 900, color: C.krem, align: "center" });
      t(ctx, "model bawaan paket gratis", x + w / 2, y + 320, 36, { weight: 700, color: C.krem2, align: "center" }); } });
    const u2 = ramp(l, t2, 0.5); L.panel(ctx, 1000, 300, 680, 470, { a: u2, dy: (1 - u2) * 40, col: C.bohlam, isi: (x, y, w) => {
      t(ctx, "PAKET BERBAYAR", x + w / 2, y + 90, 36, { mono: true, weight: 800, color: C.bohlam, align: "center", ls: 4 });
      t(ctx, "batas 2x", x + w / 2, y + 230, 96, { weight: 900, color: C.krem, align: "center" });
      t(ctx, "21 Desember sampai 3 Januari", x + w / 2, y + 320, 36, { weight: 700, color: C.krem2, align: "center" }); } });
    L.penonton(ctx, tt);
  };
  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
