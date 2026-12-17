/* D24 bab 4 — Tabrakan tanpa library: lingkaran vs kotak berputar, titik terdekat, dorong keluar, pecah kecepatan, e = 0,18,
   ambang jatuh 5,2 m/s, kerusakan kuadrat, tunneling 19 cm vs 46 cm. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d24, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, SX = L.SISI.x;
  const S = {}, TAU = Math.PI * 2;
  const pop = (l, t0) => L19.pop(l, t0, 0.4);
  const garis = (ctx, pts, col, w = 6) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = "round"; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore(); };
  const bulat = (ctx, x, y, r, col, o = {}) => { ctx.save(); ctx.fillStyle = D.hexA(col, o.fa == null ? 0.25 : o.fa); ctx.strokeStyle = col; ctx.lineWidth = o.lw || 6; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); };

  S.b4_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    L.judul(ctx, "Tabrakan: tanpa library fisika", l, 0.3, { x: 960, y: 190, align: "center" });
    const libs = [["RAPIER", at(b, "Rapier", 5)], ["CANNON", at(b, "Cannon", 6)], ["AMMO", at(b, "Ammo", 7)]], tX = at(b, "menulis kode", 9);
    libs.forEach(([n, ti], i) => { const x = 230 + i * 360; const p = pop(l, ti); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a;
      L.panel(ctx, x, 320, 300, 300, { col: C.krem2 }); L.ikon(ctx, "kertas", x + 150, y0(), 14, C.krem2, C.gelap); L.px(ctx, n, x + 150, 560, 5, C.krem, { align: "center" });
      if (l > tX) { const u = eout(clamp((l - tX - i * 0.15) / 0.3)); ctx.strokeStyle = C.merah; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(x + 20, 340); ctx.lineTo(x + 20 + 260 * u, 340 + 260 * u); ctx.stroke(); } ctx.restore(); });
    function y0() { return 450; }
    L.panelPop(ctx, 1340, 300, 400, 340, l, tX + 0.6, { col: C.hijau, judul: "KURIR SENJA" }, (x, y) => { L.px(ctx, "✓", x + 200, y + 60, 16, C.hijau, { align: "center" }); t(ctx, "kode sendiri", x + 200, y + 280, 42, { weight: 800, align: "center", color: C.hijau }); });
    L.chip(ctx, "IDENYA CUKUP SEDERHANA", 960, 760, C.emas, l, at(b, "cukup sederhana", 13), { align: "center", cell: 5 });
  };
  S.b4_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.65 });
    const tL = at(b, "sebuah lingkaran", 1.5), tK = at(b, "kotak yang bisa diputar", 5), tT = at(b, "tiang dianggap", 8.5), tC = at(b, "titik pada kotak", 12), tJ = at(b, "Kalau jarak", 17);
    const bx = 800, by = 520, bw = 380, bh = 240, ang = 0.35;
    const ak = ramp(l, tK, 0.4); if (ak > 0.01) { ctx.save(); ctx.globalAlpha *= ak; ctx.translate(bx, by); ctx.rotate(ang); ctx.fillStyle = "#3A2458"; ctx.fillRect(-bw / 2, -bh / 2, bw, bh); ctx.strokeStyle = C.krem2; ctx.lineWidth = 6; ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
      for (let i = 0; i < 5; i++) { ctx.fillStyle = D.hexA(C.emas, 0.5); ctx.fillRect(-bw / 2 + 30 + i * 70, -bh / 2 + 30, 40, 40); } ctx.restore(); L.px(ctx, "GEDUNG / MOBIL / GEROBAK", bx, by + 230, 4, C.krem2, { align: "center", a: ak }); }
    const at_ = ramp(l, tT, 0.4); if (at_ > 0.01) { ctx.save(); ctx.globalAlpha *= at_; bulat(ctx, 1380, 330, 26, C.krem2); L.px(ctx, "TIANG", 1380, 380, 4, C.krem2, { align: "center" }); ctx.restore(); }
    // motor mendekat
    const u = eio(clamp((l - tL - 0.5) / Math.max(1, tJ - tL - 0.5))); const mx = lerp(300, 580, u), my = lerp(260, 440, u), r = 80;
    bulat(ctx, mx, my, r, C.biru, { fa: 0.3 }); ctx.save(); ctx.globalAlpha *= ramp(l, tL, 0.3); L.px(ctx, "MOTOR", mx, my - r - 40, 4, C.biru, { align: "center" }); ctx.restore();
    if (l > tC) { // titik terdekat pada kotak (koordinat lokal)
      const c = Math.cos(-ang), s = Math.sin(-ang), lx = (mx - bx) * c - (my - by) * s, ly = (mx - bx) * s + (my - by) * c; const qx = clamp(lx, -bw / 2, bw / 2), qy = clamp(ly, -bh / 2, bh / 2);
      const px = bx + qx * Math.cos(ang) - qy * Math.sin(ang), py = by + qx * Math.sin(ang) + qy * Math.cos(ang); const d = Math.hypot(px - mx, py - my), hit = d < r;
      garis(ctx, [[mx, my], [px, py]], hit ? C.merah : C.emas, 5); ctx.fillStyle = hit ? C.merah : C.emas; ctx.fillRect(px - 12, py - 12, 24, 24);
      L.px(ctx, "TITIK TERDEKAT", px + 24, py + 20, 3, C.emas, {});
      L.panelPop(ctx, 1260, 560, 520, 290, l, tJ, { col: hit ? C.merah : C.emas, judul: "UJI" }, (x, y) => { t(ctx, "jarak < jari-jari", x + 260, y + 110, 46, { weight: 800, align: "center", mono: true });
        L.px(ctx, hit ? "TABRAKAN!" : "AMAN", x + 260, y + 170, 7, hit ? C.merah : C.hijau, { align: "center" }); }); }
  };
  S.b4_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.65 });
    const tD = at(b, "didorong keluar", 1.5), tP = at(b, "dipecah", 6), tT = at(b, "yang tegak lurus dipantulkan", 13), tE = at(b, "nol koma satu delapan", 16), tS = at(b, "sejajar dibiarkan", 18.5), tM = at(b, "menyerempet", 21.5);
    const wx = 1000; ctx.fillStyle = "#3A2458"; ctx.fillRect(wx, 150, 120, 760); ctx.fillStyle = C.krem2; ctx.fillRect(wx, 150, 8, 760); L.px(ctx, "DINDING", wx + 60, 120, 4, C.krem2, { align: "center" });
    const cx = wx - 90, cy = 560;
    const push = clamp((l - tD) / 0.6); bulat(ctx, cx + 40 * (1 - push), cy, 90, C.biru, { fa: 0.3 }); if (l > tD && l < tD + 2.5) L.panahPx(ctx, cx + 20, cy, cx - 90, cy, C.emas, push, { label: "DORONG KELUAR", ly: -110, lsize: 26 });
    const vx = 260, vy = -300, up = clamp((l - tP) / 0.6);
    if (l > tP - 1 && l < tT) L.panahPx(ctx, cx - vx, cy - vy, cx, cy, C.krem, 1, { label: "kecepatan", lx: -160, ly: 100, lsize: 30 });
    if (up > 0) { L.panahPx(ctx, cx, cy, cx + vx * 0.9 * (l < tT ? 1 : -0.18), cy, C.merah, up, { label: l < tT ? "TEGAK LURUS" : "×0,18 MEMANTUL", lx: l < tT ? 0 : -60, ly: 60, lsize: 26 });
      L.panahPx(ctx, cx, cy, cx, cy + vy * 0.9, C.emas, l < tS || l > tS ? up : 0, { label: "SEJAJAR", lx: -90, ly: 10, lsize: 26 }); }
    L.panelPop(ctx, 1220, 250, 560, 300, l, tE, { col: C.merah, judul: "KOEFISIEN PANTUL" }, (x, y) => { t(ctx, "e = 0,18", x + 280, y + 150, 72, { weight: 800, mono: true, align: "center", color: C.merah }); t(ctx, "pantulan kecil, tidak seperti bola", x + 280, y + 230, 30, { weight: 700, align: "center", color: C.krem2, fit: 500 }); });
    L.panelPop(ctx, 1220, 620, 560, 220, l, tM, { col: C.emas, judul: "HASILNYA" }, (x, y) => { t(ctx, "motor menyerempet dan", x + 30, y + 90, 38, { weight: 800 }); t(ctx, "meluncur di sepanjang dinding", x + 30, y + 150, 38, { weight: 800, color: C.emas, fit: 500 }); });
  };
  S.b4_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: "TABRAKAN", col: C.merah });
    const tA = at(b, "lima koma dua", 4), tJ = at(b, "terjatuh", 8.5), tB = at(b, "Di bawah angka", 9.5);
    L.panelPop(ctx, SX, 190, 540, 300, l, tA, { col: C.merah, judul: "AMBANG JATUH" }, (x, y) => { t(ctx, "v⊥ > 5,2 m/s", x + 270, y + 120, 54, { weight: 800, mono: true, align: "center", color: C.merah });
      t(ctx, "≈ 19 km/j", x + 270, y + 200, 44, { weight: 800, align: "center", color: C.krem }); L.px(ctx, "MAS ADIT JATUH", x + 270, y + 240, 4, C.merah, { align: "center", a: ramp(l, tJ, 0.3) }); });
    L.panelPop(ctx, SX, 560, 540, 260, l, tB, { col: C.emas, judul: "DI BAWAHNYA" }, (x, y) => { t(ctx, "hanya terbentur", x + 30, y + 90, 42, { weight: 800 }); t(ctx, "tetapi paket tetap", x + 30, y + 150, 36, { weight: 700, color: C.krem2 }); t(ctx, "ikut terguncang", x + 30, y + 200, 36, { weight: 800, color: C.emas }); });
  };
  S.b4_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    const tE = at(b, "energi tabrakan", 4.5), tV = at(b, "Pada versi lama", 9), t35 = at(b, "tiga puluh lima persen", 15), tS = at(b, "Sekarang", 17.5);
    L.rumus(ctx, "kerusakan ∝ v²     energi = ½ m v²", 960, 160, 46, l, 0.6, { align: "center", col: C.emas });
    const gx = 280, gy = 860, gw = 1300, gh = 520; ctx.fillStyle = C.krem2; ctx.fillRect(gx, gy, gw, 4); ctx.fillRect(gx, gy - gh, 4, gh);
    t(ctx, "kecepatan tabrakan →", gx + gw, gy + 96, 30, { weight: 700, align: "right", color: C.krem2 });
    [[30, "30 km/j"], [60, "60 km/j"]].forEach(([v, s]) => t(ctx, s, gx + v / 70 * gw, gy + 46, 28, { weight: 700, align: "center", color: C.krem2 }));
    const yv = (v) => gy - gh * Math.pow(v / 70, 2);
    if (l > tV) { const a = ramp(l, tV, 0.4); ctx.save(); ctx.globalAlpha *= a; const y35 = gy - gh * 0.35; garis(ctx, [[gx + 30 / 70 * gw, y35], [gx + 60 / 70 * gw, y35]], C.merah, 6);
      [30, 60].forEach(v => { ctx.fillStyle = C.merah; ctx.fillRect(gx + v / 70 * gw - 14, y35 - 14, 28, 28); }); L.px(ctx, "VERSI LAMA: 35% DAN 35%", gx + 45 / 70 * gw, y35 - 60, 4, C.merah, { align: "center", a: ramp(l, t35, 0.3) }); ctx.restore(); }
    if (l > tS - 0.5) { const u = clamp((l - tS + 0.5) / 1.5), pts = []; for (let i = 0; i <= 70 * u; i++) pts.push([gx + i / 70 * gw, yv(i)]); garis(ctx, pts, C.hijau, 8);
      L.px(ctx, "SEKARANG: SEBANDING V²", gx + gw - 20, gy - gh - 10, 5, C.hijau, { align: "right", a: ramp(l, tS + 0.5, 0.3) }); }
  };
  S.b4_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.65 });
    const tN = at(b, "tunneling", 6), t19 = at(b, "sembilan belas sentimeter", 11), t46 = at(b, "empat puluh enam", 16), tK = at(b, "Karena langkahnya", 20);
    L.judul(ctx, "Bisakah motor menembus dinding?", l, 0.3, { x: 960, y: 190, align: "center" });
    L.chip(ctx, "TUNNELING", 960, 230, C.merah, l, tN, { align: "center", cell: 5 });
    const sc = 6.5, wx = 1220, y = 620; ctx.fillStyle = "#3A2458"; ctx.fillRect(wx, 360, 60, 460); ctx.fillStyle = C.krem2; ctx.fillRect(wx, 360, 6, 460);
    const R = 46 * sc, st = 19 * sc;
    if (l > t19 - 0.5) { const n = Math.floor(clamp((l - t19 + 0.5) / 2.5) * 6); for (let i = 0; i <= n; i++) { const x = wx - R - (5 - i) * st; bulat(ctx, x, y, 10, i === n ? C.biru : D.hexA(C.biru, 0.5), { fa: 1, lw: 2 });
      if (i > 0) L.panahPx(ctx, x - st + 12, y + 50, x - 12, y + 50, C.emas, 1, { tebal: 5 }); }
      t(ctx, "1 langkah = 19 cm", wx - R - 2.5 * st, y + 120, 36, { weight: 800, align: "center", color: C.emas }); t(ctx, "85 km/j ÷ 120 langkah", wx - R - 2.5 * st, y + 165, 28, { weight: 700, align: "center", color: C.krem2 }); }
    if (l > t46 - 0.3) { const u = ramp(l, t46 - 0.3, 0.5); ctx.save(); ctx.globalAlpha *= u; bulat(ctx, wx - R, y, R, C.biru, { fa: 0.15 }); garis(ctx, [[wx - R, y], [wx - R, y - R]], C.toska, 5);
      t(ctx, "jari-jari 46 cm", wx - R + 20, y - R / 2, 34, { weight: 800, color: C.toska }); ctx.restore(); }
    L.panelPop(ctx, 1340, 360, 440, 300, l, tK, { col: C.hijau, judul: "KESIMPULAN" }, (x, y) => { t(ctx, "19 cm < 46 cm", x + 220, y + 110, 48, { weight: 800, mono: true, align: "center", color: C.hijau });
      t(ctx, "tidak pernah", x + 220, y + 180, 38, { weight: 800, align: "center" }); t(ctx, "melompati dinding", x + 220, y + 230, 38, { weight: 800, align: "center" }); });
  };
  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
