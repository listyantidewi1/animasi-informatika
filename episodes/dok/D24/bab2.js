/* D24 bab 2 — Motor yang patuh pada rumus: posisi vs gaya, Newton, langkah tetap 120 Hz, bicycle model, sudut slip, friction circle,
   sudut miring, statistik motor, jarak rem, suspensi, asisten pengendara, mundur didorong kaki. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d24, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, SX = L.SISI.x;
  const S = {}, TAU = Math.PI * 2;
  const pop = (l, t0) => L19.pop(l, t0, 0.4);
  const garis = (ctx, pts, col, w = 6) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = "round"; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore(); };

  S.b2_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.6 });
    L.judul(ctx, "Cara sederhana: tambah posisi setiap frame", l, 0.3, { x: 960, y: 190, align: "center" });
    L.kode(ctx, 180, 260, 700, [{ s: "// setiap frame", c: C.krem2 }, "posisi.x += kecepatan;", { s: "if (kiri) arah -= 0.05;", c: C.krem }, { s: "// tanpa gaya, tanpa ban", c: C.merah }], l, at(b, "menambah posisinya", 6), { judul: "GAME SEDERHANA", size: 34 });
    const tE = at(b, "di atas es", 14);
    L.panelPop(ctx, 1000, 260, 740, 560, l, at(b, "Cara itu mudah", 10), { col: C.toska, judul: "TERASA SEPERTI..." }, (x, y) => {
      ctx.fillStyle = "#BFE9F5"; ctx.fillRect(x + 30, y + 60, 680, 440); ctx.fillStyle = "#E6F8FF"; for (let i = 0; i < 9; i++) ctx.fillRect(x + 60 + i * 72, y + 80 + (i % 3) * 120, 40, 8);
      const u = ((l - tE + 10) * 0.35) % 1, bx = x + 80 + u * 520, by = y + 380 - u * 120;
      ctx.save(); ctx.translate(bx, by); ctx.rotate(u * 0.9); ctx.fillStyle = C.jingga; ctx.fillRect(-50, -36, 100, 72); ctx.fillStyle = C.gelap; ctx.fillRect(-30, -12, 60, 24); ctx.restore();
      for (let k = 1; k < 5; k++) { ctx.fillStyle = D.hexA("#7FB8CC", 0.5 / k); ctx.fillRect(bx - 60 - k * 40, by + k * 9, 30, 8); }
      L.px(ctx, "KOTAK DI ATAS ES", x + 370, y + 520, 4, C.gelap, { align: "center", bayang: false, a: ramp(l, tE, 0.3) }); });
  };
  S.b2_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.6 });
    const cx = 760, gy = 640;
    ctx.fillStyle = "#2A1A3E"; ctx.fillRect(160, gy, 1200, 10); L.motorSamping(ctx, cx, gy, 1.5, tt);
    const F = [["DORONG MESIN", at(b, "dorongan mesin", 6), [cx + 120, gy - 140, cx + 380, gy - 140], C.hijau], ["REM", at(b, "gaya rem", 7.5), [cx - 30, gy - 30, cx - 270, gy - 30], C.merah],
      ["HAMBATAN UDARA", at(b, "hambatan udara", 8.5), [cx + 260, gy - 330, cx + 40, gy - 330], C.toska], ["GELINDING", at(b, "hambatan gelinding", 10), [cx + 160, gy + 40, cx - 10, gy + 40], C.krem2], ["GAYA BAN", at(b, "kedua ban", 11.5), [cx - 93, gy + 10, cx - 93, gy - 260], C.emas]];
    F.forEach(([n, ti, [x0, y0, x1, y1], c]) => { const u = clamp((l - ti) / 0.5); L.panahPx(ctx, x0, y0, x1, y1, c, u, { label: u > 0.9 ? n : "", lsize: 28, ly: y1 < y0 ? -18 : (x1 < x0 ? -22 : -22) }); });
    const tN = at(b, "hukum Newton", 13.5), chain = [["GAYA", C.emas], ["F = M·A", C.toska], ["PERCEPATAN", C.krem], ["KECEPATAN", C.krem], ["POSISI", C.jingga]];
    chain.forEach(([s, c], i) => { const ti = tN + i * 0.7, w = L.pxW(s, 4) + 40, x = 150 + i * 340; const p = pop(l, ti); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a;
      L.panel(ctx, x, 820, 290, 76, { col: c }); L.px(ctx, s, x + 145, 845, 4, c, { align: "center" }); if (i) L.panahPx(ctx, x - 46, 858, x - 8, 858, C.krem2, 1, { tebal: 6 }); ctx.restore(); });
    L.chip(ctx, "SETIAP LANGKAH", 1760, 170, C.emas, l, 1.5, { align: "right" });
  };
  S.b2_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    L.judul(ctx, "Langkah waktu tetap: 120 kali per detik", l, 0.3, { x: 960, y: 190, align: "center" });
    const x0 = 260, x1 = 1700, ww = x1 - x0, tH = at(b, "Kalau langkahnya", 6.5), tD = at(b, "Dengan langkah tetap", 13);
    const baris = (y, label, n, col, ti, acak) => { const a = ramp(l, ti, 0.4); if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; L.px(ctx, label, x0, y - 60, 4, col, {});
      ctx.fillStyle = "#2B1A44"; ctx.fillRect(x0, y, ww, 6); let s = 3; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; let x = x0;
      for (let i = 0; x < x1; i++) { const u = clamp((l - ti - i * 0.03) / 0.2); if (u <= 0) break; ctx.fillStyle = col; ctx.fillRect(x - 3, y - 30 * u, 6, 30 * u + 6); x += acak ? ww / n * (0.4 + r() * 1.6) : ww / n; } ctx.restore(); };
    baris(380, "FISIKA: 120 LANGKAH / DETIK", 120, C.toska, 1.2, false);
    baris(570, "LAPTOP CEPAT: 60 FRAME", 60, C.emas, tH, true);
    baris(740, "HP LAMBAT: 25 FRAME", 25, C.merah, tH + 0.8, true);
    t(ctx, "1 detik", x0 + ww / 2, 830, 32, { weight: 700, align: "center", color: C.krem2, a: ramp(l, 1.2, 0.4) });
    L.chip(ctx, "HASIL FISIKA SAMA DI SEMUA PERANGKAT", 960, 870, C.hijau, l, tD, { align: "center", cell: 5 });
  };
  // gambar ban (persegi panjang diputar) + panah arah gerak + busur sudut slip
  const ban = (ctx, x, y, ang, s, col) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = "#0B0B10"; ctx.fillRect(-22 * s, -70 * s, 44 * s, 140 * s); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.strokeRect(-22 * s, -70 * s, 44 * s, 140 * s);
    ctx.fillStyle = "#333"; for (let k = -60; k < 70; k += 24) ctx.fillRect(-18 * s, k * s, 36 * s, 8 * s); ctx.restore(); };
  S.b2_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    const tB = at(b, "bicycle model", 2.5), tD = at(b, "dua roda", 7), tS = at(b, "sudut slip", 13.5), tSel = at(b, "selisih antara", 15.5);
    L.judul(ctx, "Bicycle model (model sepeda)", l, tB, { x: 1080, y: 230, fit: 720, size: 56 });
    const cx = 640, fy = 380, ry = 780, del = 0.42 * eio(clamp((l - tD - 1) / 1.2));
    const a = ramp(l, tD, 0.4); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#2F6DD3"; ctx.fillRect(cx - 10, fy, 20, ry - fy);
    ban(ctx, cx, ry, 0, 1, C.krem2); ban(ctx, cx, fy, del, 1, C.emas);
    L.px(ctx, "RODA DEPAN", cx + 90, fy - 20, 4, C.emas, {}); L.px(ctx, "RODA BELAKANG", cx + 90, ry - 20, 4, C.krem2, {}); ctx.restore();
    if (l > tS - 0.5) { const u = ramp(l, tS - 0.5, 0.5), vang = del - 0.26; ctx.save(); ctx.globalAlpha *= u;
      const hx = cx + Math.sin(del) * 260, hy = fy - Math.cos(del) * 260; garis(ctx, [[cx, fy], [hx, hy]], C.emas, 4);
      L.panahPx(ctx, cx, fy, cx + Math.sin(vang) * 300, fy - Math.cos(vang) * 300, C.toska, 1, { tebal: 9 });
      ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, fy, 150, -Math.PI / 2 + vang, -Math.PI / 2 + del); ctx.stroke();
      t(ctx, "α", cx + 40, fy - 165, 56, { weight: 800, color: C.merah }); ctx.restore(); }
    L.panelPop(ctx, 1080, 300, 700, 470, l, tSel, { col: C.merah, judul: "SUDUT SLIP α" }, (x, y) => {
      ctx.fillStyle = C.emas; ctx.fillRect(x + 40, y + 70, 60, 10); t(ctx, "arah ban menghadap", x + 120, y + 88, 36, { weight: 700 });
      ctx.fillStyle = C.toska; ctx.fillRect(x + 40, y + 150, 60, 10); t(ctx, "arah ban bergerak", x + 120, y + 168, 36, { weight: 700 });
      t(ctx, "selisih keduanya = α", x + 40, y + 260, 44, { weight: 800, color: C.merah });
      t(ctx, "α menghasilkan gaya ban ke samping", x + 40, y + 360, 34, { weight: 700, color: C.krem2, fit: 620 }); });
  };
  // grafik gaya samping vs sudut slip
  const kurva = (ctx, x, y, w, h, mu, u, col) => { const pts = []; for (let i = 0; i <= 60 * u; i++) { const s = i / 60; pts.push([x + s * w, y - h * mu * Math.tanh(s * 4.2)]); } garis(ctx, pts, col, 7); };
  S.b2_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    const tF = at(b, "friction circle", 9), tM = at(b, "mu dikali", 15), tK = at(b, "jalan kering", 18.5), tW = at(b, "jalan basah", 22);
    L.panelPop(ctx, 120, 170, 860, 700, l, 0.3, { col: C.toska, judul: "GAYA SAMPING BAN" }, (x, y) => {
      const gx = x + 90, gy = y + 600, gw = 700, gh = 480; ctx.fillStyle = C.krem2; ctx.fillRect(gx, gy, gw, 4); ctx.fillRect(gx, gy - gh, 4, gh);
      t(ctx, "sudut slip →", gx + gw, gy + 50, 30, { weight: 700, align: "right", color: C.krem2 });
      kurva(ctx, gx, gy, gw, gh * 0.95, 0.95, clamp((l - 0.8) / 2.5), C.hijau);
      if (l > tF) { ctx.setLineDash([16, 12]); garis(ctx, [[gx, gy - gh * 0.9], [gx + gw, gy - gh * 0.9]], C.emas, 4); ctx.setLineDash([]); L.px(ctx, "BATAS", gx + gw - 10, gy - gh * 0.9 - 44, 4, C.emas, { align: "right" }); }
      if (l > tW) { kurva(ctx, gx, gy, gw, gh * 0.95, 0.66, clamp((l - tW) / 1.5), C.biru); L.px(ctx, "BASAH", gx + gw - 10, gy - gh * 0.62 + 20, 4, C.biru, { align: "right" }); } });
    L.panelPop(ctx, 1060, 170, 740, 700, l, tF, { col: C.emas, judul: "FRICTION CIRCLE" }, (x, y) => {
      const cx = x + 370, cy = y + 330; const r1 = 230 * eout(clamp((l - tF) / 0.6));
      ctx.strokeStyle = C.hijau; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(cx, cy, r1, 0, TAU); ctx.stroke();
      if (l > tW) { ctx.strokeStyle = C.biru; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.arc(cx, cy, 230 * 0.66 / 0.95 * eout(clamp((l - tW) / 0.6)), 0, TAU); ctx.stroke(); ctx.setLineDash([]); }
      ctx.fillStyle = C.krem2; ctx.fillRect(cx - 250, cy - 2, 500, 4); ctx.fillRect(cx - 2, cy - 250, 4, 500);
      L.px(ctx, "REM", cx + 12, cy + 210, 3, C.krem2, {}); L.px(ctx, "BELOK", cx + 160, cy - 30, 3, C.krem2, {});
      t(ctx, "|F| ≤ μ · N", cx, y + 640, 50, { weight: 800, align: "center", mono: true, color: C.emas, a: ramp(l, tM, 0.4) });
      t(ctx, "kering μ ≈ 0,95", x + 40, y + 50, 32, { weight: 800, color: C.hijau, a: ramp(l, tK, 0.4) });
      t(ctx, "basah μ ≈ 0,66", x + 700, y + 50, 32, { weight: 800, color: C.biru, a: ramp(l, tW, 0.4), align: "right" }); });
  };
  S.b2_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    L.judul(ctx, "Mengerem keras sambil menikung", l, 0.3, { x: 960, y: 190, align: "center" });
    const cx = 700, cy = 560, R = 280, tR = at(b, "Gaya rem", 4.5), tS = at(b, "sisa gaya", 8.5);
    ctx.strokeStyle = C.hijau; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
    ctx.fillStyle = C.krem2; ctx.fillRect(cx - 300, cy - 2, 600, 4); ctx.fillRect(cx - 2, cy - 300, 4, 600);
    const ub = clamp((l - tR) / 0.8), rem = R * 0.92 * ub; L.panahPx(ctx, cx, cy, cx, cy + Math.max(rem, 1), C.merah, ub > 0 ? 1 : 0, { label: ub > 0.9 ? "REM" : "", lx: -70, ly: -10 });
    const sis = Math.sqrt(R * R - rem * rem); const us = clamp((l - tS) / 0.6);
    if (us > 0) L.panahPx(ctx, cx, cy, cx + sis * us, cy, C.emas, 1, { label: "SISA UNTUK BELOK", ly: -30, lx: 60, lsize: 28 });
    L.panelPop(ctx, 1150, 330, 620, 380, l, tS + 0.3, { col: C.emas, judul: "JATAH GESEKAN" }, (x, y) => {
      L.bar(ctx, x + 40, y + 110, 540, 50, 0.92, C.merah, { label: "rem", nilai: "92%" }); L.bar(ctx, x + 40, y + 260, 540, 50, sis / R * us, C.emas, { label: "belok", nilai: Math.round(sis / R * 100) + "%" }); });
  };
  S.b2_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: "MENIKUNG" });
    const tR = at(b, "Rumusnya", 4), tU = at(b, "Dalam uji", 12), t37 = at(b, "tiga puluh tujuh", 18);
    L.panelPop(ctx, SX, 190, 540, 200, l, tR, { col: C.toska, judul: "RUMUS" }, (x, y) => { t(ctx, "tan θ = v² / (g · r)", x + 270, y + 120, 38, { weight: 800, mono: true, align: "center" }); });
    L.statBaris(ctx, [["V", "40 km/j ≈ 11,1 m/s", C.krem], ["R", "16 meter", C.krem], ["SUDUT MIRING", "≈ 37°", C.emas]], SX + 10, 470, l, tU, { stagger: 1.6, rh: 120 });
  };
  S.b2_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.6 });
    L.panelPop(ctx, 130, 170, 640, 700, l, 0.2, { col: C.biru, judul: "MOTOR BEBEK 110 CC" }, (x, y) => { ctx.save(); ctx.translate(x + 330, y + 520); L.motorSamping(ctx, 0, 0, 1.6, tt); ctx.restore();
      L.px(ctx, "MAS ADIT", x + 320, y + 600, 5, C.emas, { align: "center" }); });
    const rows = [{ label: "Massa motor + pengendara", v: 205, max: 260, col: C.toska, teks: "205 kg" }, { label: "Gaya dorong maksimum", v: 950, max: 1200, col: C.emas, teks: "950 N" },
      { label: "0 ke 40 km/j", v: 3.3, max: 6, col: C.hijau, teks: "3,3 dtk" }, { label: "Kecepatan puncak", v: 85, max: 110, col: C.jingga, teks: "±85 km/j" }];
    const ts = [at(b, "dua ratus lima", 4), at(b, "sembilan ratus", 9), at(b, "tiga koma tiga", 15), at(b, "delapan puluh lima", 19)];
    rows.forEach((r, i) => L.batang(ctx, 860, 250 + i * 160, 600, [r], l, ts[i], { rh: 160 }));
  };
  S.b2_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: "REM DARI 40 KM/J" });
    const rows = [{ label: "kering", v: 8.2, max: 20, col: C.hijau, teks: "8,2 m" }, { label: "basah", v: 11, max: 20, col: C.biru, teks: "11 m" }, { label: "genangan", v: 19, max: 20, col: C.merah, teks: "±19 m" }];
    const ts = [at(b, "delapan koma dua", 5.5), at(b, "sebelas meter", 10), at(b, "sembilan belas", 14)];
    L.panelPop(ctx, SX - 10, 190, 560, 560, l, ts[0] - 0.3, { col: C.emas, judul: "JARAK HENTI" }, (x, y) => rows.forEach((r, i) => L.batang(ctx, x + 30, y + 90 + i * 150, 330, [r], l, ts[i], { rh: 150, vsize: 34 })));
    L.chip(ctx, "HUJAN BUKAN HIASAN", SX + 270, 800, C.biru, l, at(b, "bukan sekadar", 16.5), { align: "center" });
  };
  S.b2_10 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.6 });
    const tR = at(b, "menunduk", 4), tG = at(b, "terangkat", 6.5), tF = at(b, "Perpindahan beban", 13);
    const mode = l < tG ? (l > tR ? 1 : 0) : -1, pit = mode * 0.08 * eio(clamp((l - (mode > 0 ? tR : tG)) / 0.5));
    const cx = 620, gy = 700; ctx.fillStyle = "#2A1A3E"; ctx.fillRect(140, gy, 960, 10);
    for (const [wx, sgn] of [[-93, -1], [93, 1]]) { const comp = 1 + sgn * pit * 4; ctx.strokeStyle = C.toska; ctx.lineWidth = 6; ctx.beginPath(); const x = cx + wx * 1.5, y0 = gy - 45, y1 = gy - 45 - 100 * comp;
      for (let k = 0; k <= 8; k++) { const yy = lerp(y0, y1, k / 8); ctx.lineTo(x + (k % 2 ? 18 : -18), yy); } ctx.stroke(); }
    L.motorSamping(ctx, cx, gy, 1.5, tt, { pitch: pit });
    L.chip(ctx, mode > 0 ? "DIREM: MENUNDUK" : mode < 0 ? "DIGAS: TERANGKAT" : "PEGAS + PEREDAM", 620, 190, mode > 0 ? C.merah : mode < 0 ? C.hijau : C.toska, l, 0.4, { align: "center", cell: 5 });
    L.panelPop(ctx, 1160, 300, 640, 470, l, tF, { col: C.emas, judul: "PERPINDAHAN BEBAN" }, (x, y) => {
      t(ctx, "ΔN = m · a · h / L", x + 320, y + 130, 50, { weight: 800, mono: true, align: "center", color: C.emas });
      [["m", "massa"], ["a", "percepatan"], ["h", "tinggi titik berat"], ["L", "jarak kedua sumbu roda"]].forEach(([k, v], i) => { const a = ramp(l, tF + 1 + i * 0.6, 0.3);
        t(ctx, k, x + 60, y + 230 + i * 60, 38, { weight: 800, mono: true, color: C.toska, a }); t(ctx, v, x + 120, y + 230 + i * 60, 34, { weight: 700, a }); }); });
  };
  S.b2_11 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    const tK = at(b, "keyboard", 6), tA = at(b, "asisten pengendara", 14), tT = at(b, "torsi penstabil", 19.5);
    L.panelPop(ctx, 130, 180, 760, 640, l, 0.3, { col: C.merah, judul: "KEYBOARD: 0 ATAU 1" }, (x, y) => {
      const k = Math.floor(tt * 1.5) % 2 === 0; ctx.fillStyle = "#07040E"; ctx.fillRect(x + 60, y + 70, 150, 150); ctx.fillStyle = k ? C.emas : "#3A2458"; ctx.fillRect(x + 70, y + 80 - (k ? 0 : 8), 130, 130 + (k ? 0 : 8)); L.px(ctx, "A", x + 135, y + 120, 9, C.gelap, { align: "center", bayang: false });
      t(ctx, k ? "ditekan" : "dilepas", x + 250, y + 160, 50, { weight: 800, color: k ? C.emas : C.krem2 });
      const gx = x + 60, gy = y + 520, pts = [], pts2 = []; for (let i = 0; i <= 120; i++) { const s = i / 120, on = Math.floor(s * 6) % 2 === 1; pts.push([gx + s * 640, gy - (on ? 180 : 0)]); }
      garis(ctx, pts, C.merah, 6); let v = 0; for (let i = 0; i <= 120; i++) { const s = i / 120, on = Math.floor(s * 6) % 2 === 1; v += ((on ? 1 : 0) - v) * 0.12; pts2.push([gx + s * 640, gy - v * 160]); }
      if (l > tA) garis(ctx, pts2.slice(0, Math.floor(121 * clamp((l - tA) / 1.5))), C.hijau, 6);
      L.px(ctx, "TOMBOL", gx, gy + 30, 3, C.merah, {}); L.px(ctx, "SETANG HALUS", gx + 200, gy + 30, 3, C.hijau, { a: ramp(l, tA, 0.3) }); });
    L.panelPop(ctx, 980, 180, 800, 290, l, tA, { col: C.hijau, judul: "ASISTEN 1" }, (x, y) => { t(ctx, "Batas setang", x + 40, y + 90, 46, { weight: 800, color: C.hijau }); L19.para(ctx, "menyesuaikan diri dengan sisa gesekan ban", x + 40, y + 140, 36, 720, { weight: 700 }); });
    L.panelPop(ctx, 980, 530, 800, 290, l, tT, { col: C.toska, judul: "ASISTEN 2" }, (x, y) => { t(ctx, "Torsi penstabil", x + 40, y + 90, 46, { weight: 800, color: C.toska }); L19.para(ctx, "meniru efek giroskop roda yang berputar", x + 40, y + 140, 36, 600, { weight: 700 });
      ctx.save(); ctx.translate(x + 700, y + 190); ctx.rotate(tt * 4); ctx.strokeStyle = C.toska; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, 44, 0, 4.7); ctx.stroke(); ctx.restore(); });
  };
  S.b2_12 = function (ctx, b, l, tt) {
    const tG = at(b, "Di game ini", 8); L.latar(ctx, tt, { gelap: l < tG ? 0.6 : 0.3 });
    if (l < tG) {
      L.judul(ctx, "Motor bebek tidak punya gigi mundur", l, 0.3, { x: 960, y: 220, align: "center" });
      const u = ramp(l, at(b, "mendorongnya dengan kaki", 5), 0.4); ctx.save(); ctx.translate(960 + Math.sin(tt * 2) * 20 * u, 720); L.motorSamping(ctx, 0, 0, 1.6, tt); ctx.restore();
      L.panahPx(ctx, 1240, 560, 1500, 560, C.emas, u, { label: "DIDORONG KAKI", lsize: 32 });
      return;
    }
    L.klip(ctx, b, l, tt, { label: "TOMBOL R" });
    const tK = at(b, "kaki Mas Adit", 11), t13 = at(b, "satu koma tiga", 17), tJ = at(b, "seperti orang", 21);
    L.panelPop(ctx, SX, 190, 540, 200, l, tG + 0.2, { col: C.emas, judul: "TAHAN" }, (x, y) => { ctx.fillStyle = "#07040E"; ctx.fillRect(x + 40, y + 40, 130, 130); ctx.fillStyle = C.emas; ctx.fillRect(x + 50, y + 50, 110, 110); L.px(ctx, "R", x + 105, y + 84, 8, C.gelap, { align: "center", bayang: false });
      t(ctx, "kaki turun", x + 200, y + 95, 38, { weight: 800, a: ramp(l, tK, 0.3) }); t(ctx, "lalu melangkah", x + 200, y + 145, 38, { weight: 800, a: ramp(l, tK + 1, 0.3) }); });
    L.statBaris(ctx, [["KECEPATAN MUNDUR MAKS", "1,3 m/s", C.emas], ["SETARA", "orang berjalan", C.toska]], SX + 10, 460, l, t13, { stagger: tJ - t13, rh: 150 });
  };
  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
