/* ON13 Kandang Kecil (OSN-K 2026 SMA no. 11–13): kandang berpagar mendatar/tegak yang memuat semua petak favorit bebek.
   Keliling paling kecil = keliling bounding box (28); bebek ketiga (18 petak, cincin segi delapan); luas paling kecil = 23
   (buang petak yang salah satu pojoknya kosong dari bebek). Koordinat petak (kolom, baris), mulai 0, grid 11 × 10. */
(function () {
  const { C } = Kiko; const H = Kiko.helpers; const U = Kiko.U;
  const { rr, text, panel, label, chip, arrow, check, cross, clamp, lerp, ap, at } = H;
  const { fadeIn, heading } = U;
  const NC = 11, NR = 10;
  const D10 = [[3, 2], [6, 3], [5, 4], [2, 5], [4, 6], [6, 6], [7, 6], [8, 6], [7, 7], [5, 8]];
  const D2 = [[4, 5], [6, 6]];
  const EX42 = [[2, 1], [4, 1], [4, 4], [5, 4], [5, 3], [8, 3], [8, 4], [6, 4], [6, 6], [8, 6], [8, 5], [10, 5], [10, 9], [9, 9], [9, 8], [6, 8], [6, 9], [4, 9], [4, 8], [3, 8], [3, 7], [2, 7]];
  const K = (c, r) => c + "," + r;
  const EXT = [[2, 5], [8, 6], [3, 2], [5, 8]];   // paling kiri, kanan, atas, bawah

  /* ---------- pembantu ---------- */
  function bebek(ctx, x, y, s = 1, o = {}) {   // bebek orisinal (sama dengan ON08): x,y = pusat badan
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= o.alpha === undefined ? 1 : o.alpha;
    const body = o.ghost ? "rgba(255,252,244,0.6)" : "#F6D24A", rim = o.ghost ? C.purple : "#B48A1E";
    if (o.ghost) ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.ellipse(0, 10, 58, 40, 0, 0, Math.PI * 2); ctx.fillStyle = body; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = rim; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-58, 0); ctx.lineTo(-80, -18); ctx.lineTo(-52, -12); ctx.closePath(); ctx.fillStyle = body; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(36, -34, 28, 0, Math.PI * 2); ctx.fillStyle = body; ctx.fill(); ctx.stroke();
    ctx.setLineDash([]);
    if (!o.ghost) {
      ctx.beginPath(); ctx.moveTo(60, -38); ctx.lineTo(86, -30); ctx.lineTo(60, -24); ctx.closePath(); ctx.fillStyle = "#E07A2E"; ctx.fill();
      ctx.beginPath(); ctx.arc(42, -40, 5, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill();
    } else text(ctx, "?", 0, 30, 70, { disp: true, weight: 800, align: "center", color: C.purple });
    ctx.restore();
  }
  function Grid(gx, gy, G) {
    const g = { gx, gy, G };
    g.x = c => gx + c * G; g.y = r => gy + r * G; g.cx = c => gx + (c + 0.5) * G; g.cy = r => gy + (r + 0.5) * G;
    g.draw = (ctx, a = 1) => fadeIn(ctx, a, () => {
      rr(ctx, gx - 14, gy - 14, NC * G + 28, NR * G + 28, 14); ctx.fillStyle = C.panel; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = C.line; ctx.stroke();
      ctx.save(); ctx.setLineDash([3, 5]); ctx.lineWidth = 1.5; ctx.strokeStyle = "#B9AD92";
      for (let c = 0; c <= NC; c++) { ctx.beginPath(); ctx.moveTo(gx + c * G, gy); ctx.lineTo(gx + c * G, gy + NR * G); ctx.stroke(); }
      for (let r = 0; r <= NR; r++) { ctx.beginPath(); ctx.moveTo(gx, gy + r * G); ctx.lineTo(gx + NC * G, gy + r * G); ctx.stroke(); }
      ctx.restore();
    });
    g.duck = (ctx, c, r, a = 1, o = {}) => { if (a > 0) bebek(ctx, g.cx(c) - G * 0.02, g.cy(r) + G * 0.08 + (1 - Math.min(1, a)) * -G * 0.4, G / 190, { alpha: Math.min(1, a), ...o }); };
    g.ducks = (ctx, D, a = 1, t0, l, step = 0.12) => D.forEach(([c, r], i) => g.duck(ctx, c, r, t0 === undefined ? a : ap(l, t0 + i * step, 0.35)));
    g.cell = (ctx, c, r, fill, a = 1, stroke) => fadeIn(ctx, a, () => { ctx.fillStyle = fill; ctx.fillRect(g.x(c) + 2, g.y(r) + 2, G - 4, G - 4); if (stroke) { ctx.lineWidth = 3; ctx.strokeStyle = stroke; ctx.strokeRect(g.x(c) + 3, g.y(r) + 3, G - 6, G - 6); } });
    g.cells = (ctx, set, fill, a = 1, stroke) => set.forEach(([c, r]) => g.cell(ctx, c, r, fill, a, stroke));
    g.ring = (ctx, c, r, col = C.red, a = 1) => fadeIn(ctx, a, () => { ctx.beginPath(); ctx.arc(g.cx(c), g.cy(r), G * 0.62, 0, Math.PI * 2); ctx.lineWidth = 5; ctx.strokeStyle = col; ctx.stroke(); });
    /* pagar poligon (titik di garis petak), u = bagian yang sudah tergambar */
    g.poly = (ctx, P, o = {}) => {
      const u = o.u === undefined ? 1 : o.u; if (u <= 0) return;
      const pts = P.concat([P[0]]); let L = 0; const seg = [];
      for (let i = 0; i < P.length; i++) { const d = Math.abs(pts[i + 1][0] - pts[i][0]) + Math.abs(pts[i + 1][1] - pts[i][1]); seg.push(d); L += d; }
      let rem = L * clamp(u, 0, 1);
      ctx.save(); ctx.globalAlpha *= o.alpha === undefined ? 1 : o.alpha; ctx.lineWidth = o.lw || 7; ctx.lineCap = "round"; ctx.lineJoin = "round";
      for (let i = 0; i < P.length && rem > 0; i++) {
        const f = Math.min(1, rem / seg[i]); rem -= seg[i];
        const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
        ctx.strokeStyle = o.hv ? (y1 === y2 ? o.hv[0] : o.hv[1]) : (o.color || C.ink);
        ctx.beginPath(); ctx.moveTo(g.x(x1), g.y(y1)); ctx.lineTo(g.x(lerp(x1, x2, f)), g.y(lerp(y1, y2, f))); ctx.stroke();
      }
      ctx.restore();
      return L;
    };
    g.polyAt = (P, u) => {   // titik di sepanjang pagar (untuk "berjalan")
      const pts = P.concat([P[0]]); let L = 0; const seg = [];
      for (let i = 0; i < P.length; i++) { const d = Math.abs(pts[i + 1][0] - pts[i][0]) + Math.abs(pts[i + 1][1] - pts[i][1]); seg.push(d); L += d; }
      let rem = L * clamp(u, 0, 1);
      for (let i = 0; i < P.length; i++) { if (rem <= seg[i]) { const f = rem / seg[i]; return [g.x(lerp(pts[i][0], pts[i + 1][0], f)), g.y(lerp(pts[i][1], pts[i + 1][1], f))]; } rem -= seg[i]; }
      return [g.x(P[0][0]), g.y(P[0][1])];
    };
    /* pagar di sekeliling himpunan petak */
    g.fence = (ctx, set, col = C.ink, lw = 7, a = 1) => fadeIn(ctx, a, () => {
      const S = new Set(set.map(([c, r]) => K(c, r)));
      ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.strokeStyle = col; ctx.beginPath();
      set.forEach(([c, r]) => {
        const x = g.x(c), y = g.y(r);
        if (!S.has(K(c, r - 1))) { ctx.moveTo(x, y); ctx.lineTo(x + G, y); }
        if (!S.has(K(c, r + 1))) { ctx.moveTo(x, y + G); ctx.lineTo(x + G, y + G); }
        if (!S.has(K(c - 1, r))) { ctx.moveTo(x, y); ctx.lineTo(x, y + G); }
        if (!S.has(K(c + 1, r))) { ctx.moveTo(x + G, y); ctx.lineTo(x + G, y + G); }
      });
      ctx.stroke();
    });
    g.rect = (ctx, c0, r0, c1, r1, o = {}) => fadeIn(ctx, o.a === undefined ? 1 : o.a, () => {   // c1, r1 = garis (eksklusif)
      ctx.save(); if (o.dash) ctx.setLineDash(o.dash); ctx.lineWidth = o.lw || 5; ctx.strokeStyle = o.color || C.green;
      ctx.strokeRect(g.x(c0), g.y(r0), (c1 - c0) * G, (r1 - r0) * G); ctx.restore();
    });
    return g;
  }
  const perim = set => { const S = new Set(set.map(([c, r]) => K(c, r))); let p = 0; set.forEach(([c, r]) => [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([dc, dr]) => { if (!S.has(K(c + dc, r + dr))) p++; })); return p; };
  const rectCells = (c0, r0, c1, r1) => { const o = []; for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) o.push([c, r]); return o; };
  const SQ = rectCells(2, 2, 8, 8);
  const quad = (c, r, D = D10) => ({
    TL: D.some(([a, b]) => a <= c && b <= r), TR: D.some(([a, b]) => a >= c && b <= r),
    BL: D.some(([a, b]) => a <= c && b >= r), BR: D.some(([a, b]) => a >= c && b >= r) });
  const cornerOf = (c, r) => { const q = quad(c, r); return !q.TL ? 0 : !q.TR ? 1 : !q.BL ? 2 : !q.BR ? 3 : -1; };
  const KEEP = SQ.filter(([c, r]) => cornerOf(c, r) < 0);           // 23 petak
  const REM = SQ.filter(([c, r]) => cornerOf(c, r) >= 0);           // 26 petak
  const REM_TL = REM.filter(([c, r]) => cornerOf(c, r) === 0).sort((a, b) => (b[0] + b[1]) - (a[0] + a[1]));
  const NOTCH = [[5, 2], [5, 3]];
  const RING = [[1, 5], [1, 6], [9, 5], [9, 6], [4, 2], [5, 2], [6, 2], [4, 9], [5, 9], [6, 9], [3, 3], [2, 4], [7, 3], [8, 4], [2, 7], [3, 8], [8, 7], [7, 8]];
  const RING_POLY = [[4, 2], [6, 2], [7, 3], [8, 4], [9, 5], [9, 6], [8, 7], [7, 8], [6, 9], [4, 9], [3, 8], [2, 7], [1, 6], [1, 5], [2, 4], [3, 3]];
  const without = (A, B) => { const S = new Set(B.map(([c, r]) => K(c, r))); return A.filter(([c, r]) => !S.has(K(c, r))); };

  const GL = Grid(170, 150, 56);       // grid kiri (lebar 616)
  const GC = Grid(652, 130, 56);       // grid tengah
  const PX = 930;                      // panel kanan
  function sidePanel(ctx, lines, l, x = PX, y = 150, w = 860) {
    // lines: [teks, waktu, {color,size,mono}]
    lines.forEach(([s, t0, o = {}], i) => fadeIn(ctx, ap(l, t0 - 0.25), () => {
      if (o.box) { panel(ctx, x, y + i * 100 - 58, w, 84, { stroke: o.color || C.line, lw: 3, fill: o.fill }); }
      text(ctx, s, x + (o.box ? 30 : 0), y + i * 100, o.size || 40, { weight: 800, mono: o.mono, color: o.color || C.ink, fit: w - 40 });
    }));
  }
  function counter(ctx, label_, val, x, y, col = C.green, a = 1) {
    fadeIn(ctx, a, () => { panel(ctx, x, y, 380, 110, { stroke: col, lw: 3 }); text(ctx, label_, x + 28, y + 70, 34, { weight: 800, color: C.mut }); text(ctx, String(val), x + 352, y + 76, 60, { mono: true, weight: 800, align: "right", color: col }); });
  }
  function bigAns(ctx, s, u, x = 1360, y = 560) {
    fadeIn(ctx, u, () => { label(ctx, "// JAWABAN", x, y - 170, { align: "center" }); text(ctx, s, x, y, 200, { mono: true, weight: 800, align: "center", color: C.red }); });
  }
  function bracketH(ctx, g, c0, c1, y, s, col, a) {
    fadeIn(ctx, a, () => { const x1 = g.x(c0), x2 = g.x(c1); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x1, y - 14); ctx.lineTo(x1, y); ctx.lineTo(x2, y); ctx.lineTo(x2, y - 14); ctx.stroke(); text(ctx, s, (x1 + x2) / 2, y + 42, 34, { mono: true, weight: 800, align: "center", color: col }); });
  }
  function bracketV(ctx, g, r0, r1, x, s, col, a) {
    fadeIn(ctx, a, () => { const y1 = g.y(r0), y2 = g.y(r1); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 14, y1); ctx.lineTo(x, y1); ctx.lineTo(x, y2); ctx.lineTo(x - 14, y2); ctx.stroke(); text(ctx, s, x + 16, (y1 + y2) / 2 + 12, 34, { mono: true, weight: 800, color: col }); });
  }
  const SHADE = { green: "rgba(31,122,85,0.16)", purple: "rgba(138,63,168,0.20)", red: "rgba(210,56,43,0.16)", gold: "rgba(232,197,90,0.35)" };

  Kiko.ON13 = { bebek, Grid, D10, D2, EX42, KEEP, SQ, RING, perim };

  Object.assign(Kiko.SCENES, {
    kandang(ctx, b, l) {
      const m = b.mode, g = GL;
      if (m === "kait") {
        const tS = at(b, "sepuluh"), tK = at(b, "kandang"), tPa = at(b, "pagarnya"), tB = at(b, "Berapa");
        GC.draw(ctx, ap(l, 0.1)); GC.ducks(ctx, D10, 1, tS, l, 0.1);
        GC.poly(ctx, EX42, { u: ap(l, tK, 2.2), color: C.ink });
        fadeIn(ctx, ap(l, tPa - 0.3), () => chip(ctx, "pagar sependek mungkin", 960, 62, { size: 36, color: C.white, fill: C.red, stroke: C.red, center: true }));
        fadeIn(ctx, ap(l, tB - 0.3), () => { text(ctx, "? satuan", 1640, 440, 70, { mono: true, weight: 800, align: "center", color: C.red }); text(ctx, "pagar paling pendek", 1640, 500, 30, { weight: 800, align: "center", color: C.mut }); });
        return;
      }
      if (m === "besar") {
        const tM = at(b, "mencoba"), tT = at(b, "Ternyata"), tP = at(b, "pinggir");
        GC.draw(ctx); GC.ducks(ctx, D10);
        const shapes = [[EX42, 42], [[[1, 1], [10, 1], [10, 10], [1, 10]], 36], [[[2, 1], [9, 1], [9, 5], [10, 5], [10, 9], [1, 9], [1, 4], [2, 4]], 36]];
        if (l > tM - 0.2 && l < tT - 0.1) {
          const k = Math.floor((l - tM + 0.2) / 0.8) % 3; const [P, per] = shapes[k];
          GC.poly(ctx, P, { color: C.purple, lw: 6 });
          chip(ctx, "keliling " + per + "?", 1640, 300, { size: 40, color: C.purple, stroke: C.purple, center: true });
        }
        if (l >= tT - 0.1) EXT.forEach(([c, r], i) => GC.ring(ctx, c, r, C.red, ap(l, tP - 0.3 + i * 0.12)));
        fadeIn(ctx, ap(l, tP - 0.2), () => chip(ctx, "bebek paling pinggir", 1640, 300, { size: 36, color: C.white, fill: C.red, stroke: C.red, center: true }));
        return;
      }
      if (m === "petak") {
        const tB = at(b, "berukuran"), tS = at(b, "Setiap"), tT = at(b, "tidak");
        g.draw(ctx, ap(l, 0)); g.cell(ctx, 0, 0, SHADE.green, ap(l, tB - 0.2), C.green);
        fadeIn(ctx, ap(l, tB - 0.2), () => { arrow(ctx, g.x(1) + 120, g.y(0) - 30, g.x(1) + 10, g.y(0) + 20, { color: C.green }); text(ctx, "1 × 1 satuan", g.x(1) + 130, g.y(0) - 24, 32, { mono: true, weight: 800, color: C.green }); });
        D10.forEach(([c, r], i) => { const u = ap(l, tS + i * 0.12, 0.35); g.cell(ctx, c, r, SHADE.gold, u); g.duck(ctx, c, r, u); });
        sidePanel(ctx, [["petak favorit: 1 per bebek", tS, { color: C.goldInk }], ["tidak ada dua bebek", tT, {}], ["di petak yang sama", tT + 0.4, {}]], l, PX, 300);
        return;
      }
      if (m === "aturan") {
        const tK = at(b, "kandang"), tG = at(b, "garis"), tM = at(b, "mendatar"), tTe = at(b, "tegak"), tX = at(b, "bersilangan");
        g.draw(ctx); g.ducks(ctx, D10); g.poly(ctx, EX42, { u: ap(l, tK, 2.4) });
        fadeIn(ctx, ap(l, tG - 0.3), () => { panel(ctx, PX, 150, 860, 250, { stroke: C.green, lw: 3 }); label(ctx, "// ATURAN PAGAR", PX + 30, 200); text(ctx, "mengikuti garis petak", PX + 30, 260, 42, { weight: 800 }); });
        fadeIn(ctx, ap(l, tM - 0.2), () => { ctx.fillStyle = C.ink; ctx.fillRect(PX + 40, 330, 150, 8); text(ctx, "mendatar", PX + 210, 345, 34, { weight: 800, color: C.mut }); });
        fadeIn(ctx, ap(l, tTe - 0.2), () => { ctx.fillStyle = C.ink; ctx.fillRect(PX + 520, 290, 8, 90); text(ctx, "tegak", PX + 550, 345, 34, { weight: 800, color: C.mut }); });
        fadeIn(ctx, ap(l, tX - 0.3), () => {
          panel(ctx, PX, 430, 860, 300, { stroke: C.red, lw: 3 }); text(ctx, "tidak boleh bersilangan", PX + 30, 490, 40, { weight: 800, color: C.red });
          const x0 = PX + 300, y0 = 530, s = 44; ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.beginPath();
          ctx.moveTo(x0, y0); ctx.lineTo(x0 + 2 * s, y0); ctx.lineTo(x0 + 2 * s, y0 + 3 * s); ctx.lineTo(x0 + 4 * s, y0 + 3 * s); ctx.lineTo(x0 + 4 * s, y0 + s); ctx.lineTo(x0 + s, y0 + s); ctx.lineTo(x0 + s, y0 + 2 * s); ctx.lineTo(x0, y0 + 2 * s); ctx.closePath(); ctx.stroke();
          cross(ctx, x0 + 2 * s, y0 + s, 60, C.red, ap(l, tX + 0.2));
        });
        return;
      }
      if (m === "contoh" || m === "tujuan") {
        const c = m === "contoh";
        g.draw(ctx); g.ducks(ctx, D10);
        if (c) {
          const tKe = at(b, "kelilingnya"), tP = at(b, "panjang"); const u = ap(l, tKe - 0.2, 2.6);
          g.poly(ctx, EX42); g.poly(ctx, EX42, { u, color: C.red, lw: 9 });
          const [px, py] = g.polyAt(EX42, u); if (u > 0 && u < 1) { ctx.beginPath(); ctx.arc(px, py, 12, 0, Math.PI * 2); ctx.fillStyle = C.red; ctx.fill(); }
          counter(ctx, "keliling", Math.round(42 * u), PX + 240, 220, C.red, ap(l, tKe - 0.4));
          fadeIn(ctx, ap(l, tP - 0.3), () => { text(ctx, "keliling = panjang", PX + 430, 450, 44, { weight: 800, align: "center" }); text(ctx, "seluruh pagar", PX + 430, 510, 44, { weight: 800, align: "center" }); });
          fadeIn(ctx, ap(l, at(b, "berliku") - 0.3), () => chip(ctx, "contoh dari soal", PX + 430, 120, { size: 30, color: C.mut, center: true }));
        } else {
          const tM = at(b, "mahal"), tS = at(b, "sekecil");
          g.poly(ctx, EX42, { color: C.purple, alpha: 0.5 });
          fadeIn(ctx, ap(l, tM - 0.3), () => text(ctx, "pagar itu mahal", PX + 430, 300, 50, { weight: 800, align: "center", color: C.mut }));
          fadeIn(ctx, ap(l, tS - 0.3), () => { panel(ctx, PX + 30, 380, 800, 160, { stroke: C.red, lw: 4 }); text(ctx, "keliling sekecil mungkin", PX + 430, 480, 50, { weight: 800, align: "center", color: C.red }); });
        }
        return;
      }
      if (m === "soal" || m === "soal13") {
        const s13 = m === "soal13", tD = at(b, s13 ? "Kesepuluh" : "sepuluh"), tQ = at(b, "Berapa");
        g.draw(ctx); g.ducks(ctx, D10, 1, tD - 0.3, l, 0.06);
        if (!s13) {
          sidePanel(ctx, [["10 bebek, petak berbeda", tD, { box: true }], ["pagar mendatar atau tegak", tD + 0.6, { box: true, size: 36 }], ["tidak bersilangan", tD + 1.0, { box: true, size: 36 }]], l, PX, 230);
          fadeIn(ctx, ap(l, tQ - 0.3), () => { panel(ctx, PX, 560, 860, 140, { stroke: C.red, lw: 4 }); text(ctx, "Keliling paling kecil = ?", PX + 430, 650, 52, { weight: 800, align: "center", color: C.red }); });
        } else {
          const tT = at(b, "tetap"), tL = at(b, "luas"), tBa = at(b, "banyaknya");
          sidePanel(ctx, [["10 bebek yang sama", tD, { box: true }], ["keliling tetap paling kecil", tT, { box: true, size: 36 }], ["luas = banyak petak di dalam", tBa, { box: true, size: 34, color: C.green }]], l, PX, 230);
          fadeIn(ctx, ap(l, tL - 0.2), () => chip(ctx, "+ luas sekecil mungkin", PX + 430, 60 + 470, { size: 30, color: C.white, fill: C.green, stroke: C.green, center: true }));
          fadeIn(ctx, ap(l, tQ - 0.3), () => { panel(ctx, PX, 590, 860, 130, { stroke: C.red, lw: 4 }); text(ctx, "Luas paling kecil = ?", PX + 430, 675, 52, { weight: 800, align: "center", color: C.red }); });
        }
        return;
      }
      // ---------- soal 11 ----------
      if (m === "pinggir") {
        const tP = at(b, "pinggir"), tKi = at(b, "kiri"), tKa = at(b, "kanan"), t7 = at(b, "tujuh"), tA = at(b, "atas"), tBw = at(b, "bawah"), t72 = at(b, "tujuh", 2);
        g.draw(ctx); g.ducks(ctx, D10);
        EXT.forEach(([c, r], i) => g.ring(ctx, c, r, C.red, ap(l, tP - 0.3 + i * 0.1)));
        const vline = (x, a) => fadeIn(ctx, a, () => { ctx.save(); ctx.setLineDash([12, 8]); ctx.lineWidth = 4; ctx.strokeStyle = C.red; ctx.beginPath(); ctx.moveTo(x, g.gy - 10); ctx.lineTo(x, g.y(NR) + 10); ctx.stroke(); ctx.restore(); });
        const hline = (y, a) => fadeIn(ctx, a, () => { ctx.save(); ctx.setLineDash([12, 8]); ctx.lineWidth = 4; ctx.strokeStyle = C.green; ctx.beginPath(); ctx.moveTo(g.gx - 10, y); ctx.lineTo(g.x(NC) + 10, y); ctx.stroke(); ctx.restore(); });
        vline(g.x(2), ap(l, tKi - 0.2)); vline(g.x(9), ap(l, tKa - 0.2));
        for (let c = 2; c <= 8; c++) g.cell(ctx, c, 0, SHADE.red, ap(l, t7 - 0.3 + (c - 2) * 0.08));
        bracketH(ctx, g, 2, 9, g.y(NR) + 30, "7 kolom", C.red, ap(l, t7));
        hline(g.y(2), ap(l, tA - 0.2)); hline(g.y(9), ap(l, tBw - 0.2));
        for (let r = 2; r <= 8; r++) g.cell(ctx, 0, r, SHADE.green, ap(l, t72 - 0.3 + (r - 2) * 0.08));
        bracketV(ctx, g, 2, 9, g.x(NC) + 30, "7 baris", C.green, ap(l, t72));
        sidePanel(ctx, [["lebar paling sedikit 7", t7, { color: C.red, box: true }], ["tinggi paling sedikit 7", t72, { color: C.green, box: true }]], l, PX + 80, 330, 780);
        return;
      }
      if (m === "jalan" || m === "batas") {
        const j = m === "jalan";
        g.draw(ctx); g.ducks(ctx, D10);
        g.poly(ctx, EX42, { color: "#9A917C", lw: 6 });
        if (j) {
          const tB = at(b, "berjalan"), tKi = at(b, "kiri"), tKe = at(b, "kembali", 2), tM = at(b, "mendatarnya");
          const u = clamp((l - tB) / 6, 0, 1);
          g.poly(ctx, EX42, { u, hv: [C.red, "rgba(0,0,0,0)"], lw: 9 });
          if (u > 0 && u < 1) { const [px, py] = g.polyAt(EX42, u); ctx.beginPath(); ctx.arc(px, py, 13, 0, Math.PI * 2); ctx.fillStyle = C.red; ctx.fill(); }
          arrow(ctx, g.x(2), g.y(0.5), g.x(9), g.y(0.5), { color: C.red, u: ap(l, tKi - 0.1, 0.9) });
          fadeIn(ctx, ap(l, tKi + 0.4), () => text(ctx, "7", g.x(9.6), g.y(0.5) + 12, 32, { mono: true, weight: 800, align: "center", color: C.red }));
          arrow(ctx, g.x(9), g.y(9.5), g.x(2), g.y(9.5), { color: C.red, u: ap(l, tKe - 0.1, 0.9) });
          fadeIn(ctx, ap(l, tKe + 0.4), () => text(ctx, "7", g.x(1.4), g.y(9.5) + 12, 32, { mono: true, weight: 800, align: "center", color: C.red }));
          fadeIn(ctx, ap(l, tM - 0.3), () => { panel(ctx, PX, 260, 860, 130, { stroke: C.red, lw: 3 }); text(ctx, "mendatar ≥ 2 × 7 = 14", PX + 430, 345, 50, { mono: true, weight: 800, align: "center", color: C.red }); });
        } else {
          const tT = at(b, "tegaknya"), tA = at(b, "Artinya");
          g.poly(ctx, EX42, { hv: [C.red, "rgba(0,0,0,0)"], lw: 7, alpha: 0.6 });
          g.poly(ctx, EX42, { hv: ["rgba(0,0,0,0)", C.green], lw: 9, u: ap(l, tT - 0.2, 2.5) });
          arrow(ctx, g.x(NC) + 40, g.y(2), g.x(NC) + 40, g.y(9), { color: C.green, u: ap(l, tT, 0.9) });
          arrow(ctx, g.gx - 40, g.y(9), g.gx - 40, g.y(2), { color: C.green, u: ap(l, tT + 0.6, 0.9) });
          panel(ctx, PX, 260, 860, 130, { stroke: C.red, lw: 3 }); text(ctx, "mendatar ≥ 14", PX + 430, 345, 50, { mono: true, weight: 800, align: "center", color: C.red });
          fadeIn(ctx, ap(l, tT - 0.2), () => { panel(ctx, PX, 410, 860, 130, { stroke: C.green, lw: 3 }); text(ctx, "tegak ≥ 14", PX + 430, 495, 50, { mono: true, weight: 800, align: "center", color: C.green }); });
          fadeIn(ctx, ap(l, tA - 0.3), () => { panel(ctx, PX, 570, 860, 150, { stroke: C.ink, lw: 5 }); text(ctx, "keliling ≥ 28", PX + 430, 670, 66, { mono: true, weight: 800, align: "center", color: C.ink }); });
        }
        return;
      }
      if (m === "jawab11") {
        const tP = at(b, "persegi"), tT = at(b, "tepat"), tB = at(b, "berliku"), tJ = at(b, "Jawaban");
        g.draw(ctx); g.cells(ctx, SQ, SHADE.green, ap(l, tP)); g.ducks(ctx, D10);
        g.poly(ctx, [[2, 2], [9, 2], [9, 9], [2, 9]], { u: ap(l, tP - 0.1, 1.6), color: C.green, lw: 8 });
        fadeIn(ctx, ap(l, tT - 0.3), () => chip(ctx, "7 × 7 · keliling 28", g.x(5.5), g.y(0.5) - 29, { size: 34, color: C.white, fill: C.green, stroke: C.green, center: true }));
        fadeIn(ctx, ap(l, tB - 0.3), () => {
          panel(ctx, PX, 150, 420, 330, { stroke: C.purple, lw: 3 });
          const m2 = Grid(PX + 50, 185, 26); ctx.save(); m2.poly(ctx, EX42, { color: C.purple, lw: 4 }); ctx.restore();
          text(ctx, "42 · boros", PX + 210, 460, 34, { mono: true, weight: 800, align: "center", color: C.purple });
        });
        bigAns(ctx, "28", ap(l, tJ - 0.2), 1600, 600);
        return;
      }
      // ---------- soal 12 ----------
      if (m === "soal12") {
        const tT = at(b, "tiga"), tG = at(b, "gambar"), tE = at(b, "enam"), tK = at(b, "ketiga"), tB = at(b, "berapa");
        g.draw(ctx); D2.forEach(([c, r], i) => g.duck(ctx, c, r, ap(l, tG - 0.3 + i * 0.2)));
        fadeIn(ctx, ap(l, tK - 0.2), () => { const p = 0.5 + 0.5 * Math.sin(l * 3); bebek(ctx, g.cx(8), g.cy(2), 56 / 190, { ghost: true, alpha: 0.5 + 0.5 * p }); });
        sidePanel(ctx, [["3 bebek, 2 diketahui", tT, { box: true }], ["keliling paling kecil = 16", tE, { box: true, color: C.red }]], l, PX, 250);
        fadeIn(ctx, ap(l, tB - 0.3), () => { panel(ctx, PX, 470, 860, 170, { stroke: C.red, lw: 4 }); text(ctx, "Ada berapa kemungkinan", PX + 430, 545, 48, { weight: 800, align: "center", color: C.red }); text(ctx, "petak bebek ketiga?", PX + 430, 605, 48, { weight: 800, align: "center", color: C.red }); });
        return;
      }
      if (["bbox", "kurang3", "lurus", "serong", "jawab12"].includes(m)) {
        g.draw(ctx);
        const tBox = m === "bbox" ? at(b, "kotak") : -9;
        const showRing = m === "jawab12";
        // petak calon
        const L4 = [[1, 5], [1, 6], [9, 5], [9, 6]], L6 = [[4, 2], [5, 2], [6, 2], [4, 9], [5, 9], [6, 9]], S8 = [[3, 3], [2, 4], [7, 3], [8, 4], [2, 7], [3, 8], [8, 7], [7, 8]];
        if (m === "lurus" || m === "serong" || m === "jawab12") {
          const tKi = m === "lurus" ? at(b, "kiri") : -9, tKa = m === "lurus" ? at(b, "kanan") : -9, tA = m === "lurus" ? at(b, "atas") : -9, tBw = m === "lurus" ? at(b, "bawah") : -9;
          L4.forEach(([c, r], i) => g.cell(ctx, c, r, SHADE.purple, ap(l, (i < 2 ? tKi : tKa) - 0.2), C.purple));
          L6.forEach(([c, r], i) => g.cell(ctx, c, r, SHADE.purple, ap(l, (i < 3 ? tA : tBw) - 0.2 + (i % 3) * 0.1), C.purple));
        }
        if (m === "serong" || m === "jawab12") {
          const tSe = m === "serong" ? at(b, "setiap") : -9;
          S8.forEach(([c, r], i) => g.cell(ctx, c, r, SHADE.red, ap(l, tSe - 0.2 + i * 0.1), C.red));
        }
        D2.forEach(([c, r]) => g.duck(ctx, c, r));
        g.rect(ctx, 4, 5, 7, 7, { dash: [12, 8], color: C.green, lw: 5, a: m === "bbox" ? ap(l, tBox - 0.2) : 1 });
        if (m === "bbox") {
          const tD = at(b, "dua"), tBo = at(b, "bounding");
          fadeIn(ctx, ap(l, tD - 0.3), () => { panel(ctx, PX, 200, 860, 140, { stroke: C.ink, lw: 3 }); text(ctx, "keliling = 2 × (lebar + tinggi)", PX + 430, 290, 46, { mono: true, weight: 800, align: "center", fit: 800 }); });
          fadeIn(ctx, ap(l, tBo - 0.3), () => { chip(ctx, "bounding box", g.x(5.5), g.y(4) - 70, { size: 34, color: C.white, fill: C.green, stroke: C.green, center: true }); panel(ctx, PX, 380, 860, 160, { stroke: C.green, lw: 3 }); text(ctx, "bounding box =", PX + 430, 450, 40, { weight: 800, align: "center", color: C.green }); text(ctx, "kotak terkecil yang memuat semua bebek", PX + 430, 505, 34, { weight: 700, align: "center", color: C.mut, fit: 800 }); });
        }
        if (m === "kurang3") {
          const tB = at(b, "berarti"), tL = at(b, "selebar"), tT = at(b, "setinggi"), tJ = at(b, "Jumlahnya"), tM = at(b, "menambah");
          bracketH(ctx, g, 4, 7, g.y(7) + 26, "3", C.green, ap(l, tL - 0.2));
          bracketV(ctx, g, 5, 7, g.x(7) + 26, "2", C.green, ap(l, tT - 0.2));
          sidePanel(ctx, [["16 = 2 × 8", tB, { mono: true, box: true }], ["lebar + tinggi = 8", tB + 0.8, { mono: true, box: true }], ["sekarang 3 + 2 = 5", tJ, { mono: true, box: true, color: C.green }], ["kurang 3 lagi", tM, { box: true, color: C.red }]], l, PX, 200);
        }
        if (m === "lurus") {
          const tE = at(b, "empat"), tEn = at(b, "enam"), tKi = at(b, "kiri");
          arrow(ctx, g.x(4) - 6, g.cy(5.5) - 28, g.cx(1) + 20, g.cy(5.5) - 28, { color: C.purple, u: ap(l, tKi - 0.1) });
          // contoh: bounding box baru untuk petak (1,5)
          g.rect(ctx, 1, 5, 7, 7, { dash: [6, 6], color: C.purple, lw: 3, a: ap(l, tKi + 0.3) * (1 - ap(l, tE + 1.2)) });
          fadeIn(ctx, ap(l, tKi + 0.3) * (1 - ap(l, tE + 1.2)), () => text(ctx, "6 + 2 = 8 ✓", g.x(4), g.y(8) + 10, 30, { mono: true, weight: 800, align: "center", color: C.purple }));
          sidePanel(ctx, [["ke kiri / kanan 3", tKi, { box: true, color: C.purple, size: 38 }], ["→ 4 petak", tE, { mono: true, color: C.purple }], ["ke atas / bawah 3", at(b, "atas"), { box: true, color: C.purple, size: 38 }], ["→ 6 petak", tEn, { mono: true, color: C.purple }]], l, PX, 230);
        }
        if (m === "serong") {
          const tM = at(b, "misalnya"), tSe = at(b, "setiap"), tD = at(b, "delapan");
          fadeIn(ctx, ap(l, tM - 0.2), () => { g.cell(ctx, 3, 3, SHADE.red, 1, C.red); arrow(ctx, g.x(4), g.cy(5) - 10, g.cx(3), g.cy(5) - 10, { color: C.red, head: 14, lw: 4 }); arrow(ctx, g.cx(3), g.cy(5), g.cx(3), g.cy(3) + 20, { color: C.red, head: 14, lw: 4 }); });
          g.rect(ctx, 3, 3, 7, 7, { dash: [6, 6], color: C.red, lw: 3, a: ap(l, tM + 0.4) * (1 - ap(l, tSe)) });
          sidePanel(ctx, [["serong: 1 + 2 atau 2 + 1", tM, { box: true, color: C.red, size: 38 }], ["2 petak × 4 pojok", tSe, { mono: true, color: C.red }], ["→ 8 petak", tD, { mono: true, color: C.red }]], l, PX, 260);
        }
        if (showRing) {
          const tC = at(b, "cincin"), tT = at(b, "Totalnya"), tJ = at(b, "Jawaban");
          fadeIn(ctx, ap(l, tC - 0.2), () => { ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.setLineDash([10, 8]); ctx.beginPath(); RING_POLY.forEach(([c, r], i) => i ? ctx.lineTo(g.cx(c), g.cy(r)) : ctx.moveTo(g.cx(c), g.cy(r))); ctx.closePath(); ctx.stroke(); ctx.restore(); });
          fadeIn(ctx, ap(l, tT - 0.3), () => text(ctx, "4 + 6 + 8 = 18", PX + 430, 250, 60, { mono: true, weight: 800, align: "center" }));
          bigAns(ctx, "18", ap(l, tJ - 0.2), PX + 430, 600);
        }
        return;
      }
      // ---------- soal 13 ----------
      if (m === "persegi") {
        const tE = at(b, "empat"), tP = at(b, "pojoknya"), tT = at(b, "tanpa");
        g.draw(ctx); g.cells(ctx, SQ, SHADE.green); g.fence(ctx, SQ, C.green, 7);
        const pulse = 0.55 + 0.45 * Math.sin(l * 4);
        REM.forEach(([c, r], i) => g.cell(ctx, c, r, SHADE.purple, ap(l, tP - 0.2 + i * 0.03) * pulse, C.purple));
        g.ducks(ctx, D10);
        counter(ctx, "luas", 49, PX + 60, 220, C.green, ap(l, tE - 0.3));
        counter(ctx, "keliling", 28, PX + 460, 220, C.ink, ap(l, tE - 0.3));
        fadeIn(ctx, ap(l, tP - 0.2), () => text(ctx, "banyak petak pojok yang kosong", PX + 430, 440, 40, { weight: 800, align: "center", color: C.purple }));
        fadeIn(ctx, ap(l, tT - 0.3), () => chip(ctx, "dibuang, tetapi keliling tetap 28?", PX + 430, 500, { size: 32, color: C.white, fill: C.red, stroke: C.red, center: true }));
        return;
      }
      if (m === "tangga") {
        const tD = at(b, "dipotong"), tB = at(b, "bergeser");
        const n = Math.floor(clamp((l - tD) / 2.4, 0, 1) * REM_TL.length + 1e-6);
        const reg = without(SQ, REM_TL.slice(0, n));
        g.draw(ctx); g.cells(ctx, reg, SHADE.green); g.fence(ctx, reg, C.green, 7); g.ducks(ctx, D10);
        counter(ctx, "luas", reg.length, PX + 60, 160, C.green); counter(ctx, "keliling", perim(reg), PX + 460, 160, C.ink);
        fadeIn(ctx, ap(l, tB - 0.3), () => {
          panel(ctx, PX + 60, 320, 780, 400, { stroke: C.line });
          const s = 60, x0 = PX + 140, y0 = 380;
          // sebelum: pojok siku
          ctx.lineWidth = 7; ctx.lineCap = "round";
          ctx.strokeStyle = C.red; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + 3 * s, y0); ctx.stroke();
          ctx.strokeStyle = C.green; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 + 3 * s); ctx.stroke();
          text(ctx, "3 + 3", x0 + 90, y0 + 260, 40, { mono: true, weight: 800, align: "center" });
          arrow(ctx, x0 + 240, y0 + 100, x0 + 320, y0 + 100, { color: C.mut });
          // sesudah: tangga
          const x1 = x0 + 380; ctx.lineWidth = 7;
          [[0, 2, 1, 2], [1, 1, 2, 1], [2, 0, 3, 0]].forEach(([a, b2, c, d]) => { ctx.strokeStyle = C.red; ctx.beginPath(); ctx.moveTo(x1 + a * s, y0 + b2 * s); ctx.lineTo(x1 + c * s, y0 + d * s); ctx.stroke(); });
          [[0, 2, 0, 3], [1, 1, 1, 2], [2, 0, 2, 1]].forEach(([a, b2, c, d]) => { ctx.strokeStyle = C.green; ctx.beginPath(); ctx.moveTo(x1 + a * s, y0 + b2 * s); ctx.lineTo(x1 + c * s, y0 + d * s); ctx.stroke(); });
          text(ctx, "3 + 3", x1 + 90, y0 + 260, 40, { mono: true, weight: 800, align: "center" });
          text(ctx, "panjang pagar tetap sama", PX + 450, y0 + 320, 36, { weight: 800, align: "center", color: C.green });
        });
        return;
      }
      if (m === "lekuk") {
        const tL = at(b, "lekukan"), tBo = at(b, "bolak"), tS = at(b, "setiap");
        const base = without(SQ, REM_TL); const notch = l > tL - 0.2 && l < tS - 0.3;
        const reg = notch ? without(base, NOTCH) : base;
        g.draw(ctx); g.cells(ctx, reg, SHADE.green); g.fence(ctx, reg, notch ? C.red : C.green, 7); g.ducks(ctx, D10);
        if (notch) NOTCH.forEach(([c, r]) => g.cell(ctx, c, r, SHADE.purple, 1));
        counter(ctx, "keliling", perim(reg), PX + 260, 170, notch ? C.red : C.ink);
        if (notch) {
          fadeIn(ctx, ap(l, tL + 0.2), () => { cross(ctx, PX + 430, 400, 80, C.red, ap(l, tL + 0.3)); text(ctx, "lekukan masuk lalu keluar", PX + 430, 510, 40, { weight: 800, align: "center", color: C.red }); });
          fadeIn(ctx, ap(l, tBo - 0.3), () => { arrow(ctx, g.x(5) - 20, g.y(2) - 10, g.x(5) - 20, g.y(4) - 10, { color: C.red, lw: 4 }); arrow(ctx, g.x(6) + 20, g.y(4) - 10, g.x(6) + 20, g.y(2) - 10, { color: C.red, lw: 4 }); text(ctx, "pagar bolak-balik: +4", PX + 430, 580, 36, { mono: true, weight: 800, align: "center", color: C.red }); });
        } else if (l >= tS - 0.3) {
          // garis pindai baris dan kolom
          const rr_ = 2 + Math.floor(clamp((l - tS) / 3, 0, 0.999) * 7), cc = 2 + Math.floor(clamp((l - tS - 0.6) / 3, 0, 0.999) * 7);
          const row = reg.filter(([c, r]) => r === rr_).map(([c]) => c), col = reg.filter(([c, r]) => c === cc).map(([, r]) => r);
          ctx.save(); ctx.lineWidth = 10; ctx.strokeStyle = "rgba(31,122,85,0.75)"; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(g.x(Math.min(...row)) + 8, g.cy(rr_)); ctx.lineTo(g.x(Math.max(...row) + 1) - 8, g.cy(rr_)); ctx.stroke();
          ctx.strokeStyle = "rgba(210,56,43,0.6)"; ctx.beginPath(); ctx.moveTo(g.cx(cc), g.y(Math.min(...col)) + 8); ctx.lineTo(g.cx(cc), g.y(Math.max(...col) + 1) - 8); ctx.stroke(); ctx.restore();
          fadeIn(ctx, ap(l, tS - 0.2), () => { panel(ctx, PX + 30, 360, 800, 200, { stroke: C.green, lw: 3 }); text(ctx, "setiap baris dan kolom", PX + 430, 440, 44, { weight: 800, align: "center", color: C.green }); text(ctx, "menyambung tanpa putus", PX + 430, 505, 44, { weight: 800, align: "center", color: C.green }); });
        }
        return;
      }
      if (m === "aturan13") {
        const tP = at(b, "petak"), tKi = at(b, "kiri"), tKa = at(b, "kanan"), tKi2 = at(b, "kiri", 2), tKa2 = at(b, "kanan", 2), tS = at(b, "sama");
        g.draw(ctx); g.cells(ctx, SQ, "rgba(31,122,85,0.07)"); g.fence(ctx, SQ, C.green, 5);
        const P = [7, 2], q = quad(7, 2);
        const Q = [["kiri atas", tKi, 2, 2, 7, 2, q.TL], ["kanan atas", tKa, 7, 2, 8, 2, q.TR], ["kiri bawah", tKi2, 2, 2, 7, 8, q.BL], ["kanan bawah", tKa2, 7, 2, 8, 8, q.BR]];
        let k = -1; Q.forEach((x, i) => { if (l >= x[1] - 0.2) k = i; });
        if (k >= 0 && l < tS - 0.2) {
          const [nm, , c0, r0, c1, r1, has] = Q[k];
          const cs = c0 === 7 && k % 2 === 1 ? [7, 8] : [2, 7], rs = k < 2 ? [2, 2] : [2, 8];
          for (let c = cs[0]; c <= cs[1]; c++) for (let r = rs[0]; r <= rs[1]; r++) g.cell(ctx, c, r, has ? "rgba(232,197,90,0.30)" : SHADE.green);
          chip(ctx, "daerah " + nm + ": " + (has ? "ada bebek" : "KOSONG"), PX + 430, 470, { size: 36, color: has ? C.goldInk : C.white, fill: has ? C.panel : C.green, stroke: has ? C.goldRim : C.green, center: true });
        }
        g.ducks(ctx, D10);
        fadeIn(ctx, ap(l, tP - 0.3), () => { g.cell(ctx, P[0], P[1], SHADE.red, 1, C.red); arrow(ctx, g.x(NC) + 70, g.cy(2), g.x(8) + 6, g.cy(2), { color: C.red, lw: 4 }); });
        // daftar empat pojok
        Q.forEach(([nm, t0, , , , , has], i) => fadeIn(ctx, ap(l, t0 - 0.2), () => {
          const y = 200 + i * 62; text(ctx, nm, PX + 120, y, 34, { weight: 800, color: C.ink });
          if (has) text(ctx, "ada bebek", PX + 520, y, 32, { weight: 700, color: C.goldInk }); else { text(ctx, "kosong", PX + 520, y, 32, { weight: 800, color: C.green }); }
        }));
        fadeIn(ctx, ap(l, tS - 0.3), () => { panel(ctx, PX + 30, 560, 800, 130, { stroke: C.green, lw: 4 }); check(ctx, PX + 110, 625, 56, C.green, ap(l, tS)); text(ctx, "satu pojok kosong → boleh dibuang", PX + 160, 640, 38, { weight: 800, color: C.green, fit: 650 }); });
        return;
      }
      if (m === "jawab13") {
        const tB = at(b, "buang"), tT = at(b, "tersisa"), tK = at(b, "kelilingnya"), tJ = at(b, "Jawaban");
        const order = [0, 1, 2, 3].flatMap(k => REM.filter(([c, r]) => cornerOf(c, r) === k));
        const n = Math.floor(clamp((l - tB) / 3.2, 0, 1) * order.length + 1e-6);
        const reg = without(SQ, order.slice(0, n));
        g.draw(ctx); g.cells(ctx, reg, SHADE.green); g.fence(ctx, reg, C.green, 7); g.ducks(ctx, D10);
        counter(ctx, "luas", reg.length, PX + 60, 160, C.green); counter(ctx, "keliling", perim(reg), PX + 460, 160, C.ink);
        fadeIn(ctx, ap(l, tT - 0.3), () => { hiliteC(ctx, PX + 60, 160, ap(l, tT)); });
        fadeIn(ctx, ap(l, tK - 0.3), () => { hiliteC(ctx, PX + 460, 160, ap(l, tK)); });
        bigAns(ctx, "23", ap(l, tJ - 0.2), PX + 430, 620);
        return;
      }
    },
    kait_judul(ctx, b, l) {
      const tK = at(b, "keliling");
      text(ctx, "BEDAH SOAL OSN-K INFORMATIKA", 960, 180, 32, { mono: true, weight: 700, color: C.green, align: "center", ls: 4 });
      text(ctx, "Pagar Paling Pendek untuk 10 Bebek?", 960, 300, 78, { disp: true, weight: 800, align: "center", fit: 1720 });
      text(ctx, "Hitung dari Bebek Paling Pinggir", 960, 400, 70, { disp: true, weight: 800, align: "center", color: C.red, fit: 1700 });
      ctx.fillStyle = C.red; const w = 300 * ap(l, 0.3, 0.6); ctx.fillRect(960 - w / 2, 435, w, 8);
      text(ctx, "OSN-K 2026 · SMA · No. 11, 12, 13 · Kandang Kecil", 960, 510, 30, { mono: true, weight: 600, color: C.mut, align: "center" });
      fadeIn(ctx, ap(l, tK - 0.3), () => chip(ctx, "keliling paling kecil", 960, 580, { size: 44, color: C.white, fill: C.green, stroke: C.green, center: true, px: 28 }));
    },
    konsep_bbox(ctx, b, l) {
      const tB = at(b, "bounding"), tK = at(b, "Kamera"), tG = at(b, "game");
      heading(ctx, "// KONSEP", "Bounding box", ap(l, tB - 0.3), 130);
      // titik acak + kotak
      fadeIn(ctx, ap(l, 0.2), () => {
        const P = [[260, 400], [340, 330], [420, 470], [300, 560], [480, 380], [380, 610]];
        P.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill(); });
        fadeIn(ctx, ap(l, tB - 0.1), () => { ctx.save(); ctx.setLineDash([12, 8]); ctx.lineWidth = 5; ctx.strokeStyle = C.green; ctx.strokeRect(240, 310, 260, 320); ctx.restore(); text(ctx, "min dan max", 370, 690, 32, { mono: true, weight: 800, align: "center", color: C.green }); });
      });
      fadeIn(ctx, ap(l, tK - 0.3), () => {   // HP dengan wajah
        const x = 820, y = 300; rr(ctx, x, y, 260, 420, 30); ctx.fillStyle = C.ink; ctx.fill(); rr(ctx, x + 14, y + 30, 232, 360, 16); ctx.fillStyle = "#EDE6D3"; ctx.fill();
        ctx.beginPath(); ctx.arc(x + 130, y + 190, 62, 0, Math.PI * 2); ctx.fillStyle = "#E9C39B"; ctx.fill();
        ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(x + 108, y + 180, 7, 0, Math.PI * 2); ctx.arc(x + 152, y + 180, 7, 0, Math.PI * 2); ctx.fill();
        ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(x + 130, y + 200, 24, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
        ctx.lineWidth = 5; ctx.strokeStyle = C.green; ctx.strokeRect(x + 58, y + 118, 144, 144);
        text(ctx, "menandai wajah", x + 130, y + 480, 34, { weight: 800, align: "center" });
      });
      fadeIn(ctx, ap(l, tG - 0.3), () => {   // dua tokoh game bertabrakan
        const x = 1300, y = 360;
        ctx.fillStyle = C.purple; ctx.beginPath(); ctx.arc(x + 90, y + 120, 70, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = C.gold; ctx.fillRect(x + 160, y + 90, 140, 140);
        ctx.lineWidth = 4; ctx.strokeStyle = C.green; ctx.setLineDash([10, 6]); ctx.strokeRect(x + 20, y + 50, 140, 140); ctx.strokeRect(x + 150, y + 80, 160, 160); ctx.setLineDash([]);
        ctx.fillStyle = "rgba(210,56,43,0.35)"; ctx.fillRect(x + 150, y + 80, 10, 110);
        text(ctx, "cek tabrakan cepat", x + 165, y + 360, 34, { weight: 800, align: "center" });
      });
    },
    konsep_cembung(ctx, b, l) {
      const tO = at(b, "orthogonally"), tBa = at(b, "baris"), tKo = at(b, "kolomnya"), tKe = at(b, "keliling");
      heading(ctx, "// KONSEP", "Orthogonally convex", ap(l, tO - 0.3), 120);
      const g = Grid(220, 260, 44), g2 = Grid(1100, 260, 44);
      [g, g2].forEach((gg, i) => {
        const reg = i === 0 ? KEEP : without(without(SQ, REM_TL), NOTCH);
        gg.cells(ctx, reg, i ? "rgba(210,56,43,0.10)" : SHADE.green); gg.fence(ctx, reg, i ? C.red : C.green, 5);
        D10.forEach(([c, r]) => { ctx.beginPath(); ctx.arc(gg.cx(c), gg.cy(r), 7, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill(); });
        // garis pindai
        const u = clamp((l - tBa) / 3.5, 0, 0.999), rr_ = 2 + Math.floor(u * 7);
        if (l > tBa - 0.2) {
          ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.moveTo(gg.x(0.5), gg.cy(rr_)); ctx.lineTo(gg.x(10.5), gg.cy(rr_)); ctx.stroke(); ctx.restore();
          const cs = reg.filter(([c, r]) => r === rr_).map(([c]) => c).sort((a, b2) => a - b2);
          let s0 = cs[0]; for (let k = 1; k <= cs.length; k++) { if (k === cs.length || cs[k] !== cs[k - 1] + 1) { ctx.lineWidth = 9; ctx.strokeStyle = i ? C.red : C.green; ctx.beginPath(); ctx.moveTo(gg.x(s0) + 6, gg.cy(rr_)); ctx.lineTo(gg.x(cs[k - 1] + 1) - 6, gg.cy(rr_)); ctx.stroke(); s0 = cs[k]; } }
        }
        if (l > tKo - 0.2) {
          const cc = 2 + Math.floor(clamp((l - tKo) / 3.5, 0, 0.999) * 7);
          const rs = reg.filter(([c]) => c === cc).map(([, r]) => r).sort((a, b2) => a - b2);
          ctx.lineWidth = 9; ctx.strokeStyle = i ? C.red : C.green; let s0 = rs[0];
          for (let k = 1; k <= rs.length; k++) { if (k === rs.length || rs[k] !== rs[k - 1] + 1) { ctx.beginPath(); ctx.moveTo(gg.cx(cc), gg.y(s0) + 6); ctx.lineTo(gg.cx(cc), gg.y(rs[k - 1] + 1) - 6); ctx.stroke(); s0 = rs[k]; } }
        }
        if (i || l < tKe - 0.3) text(ctx, i ? "baris terputus · keliling " + perim(reg) : "tidak terputus · keliling " + perim(reg), gg.x(5.5), gg.y(10) + 50, 32, { mono: true, weight: 800, align: "center", color: i ? C.red : C.green });
      });
      fadeIn(ctx, ap(l, tKe - 0.3), () => chip(ctx, "keliling 28 = keliling bounding box", g.x(5.5), g.y(10) + 22, { size: 28, color: C.white, fill: C.green, stroke: C.green, center: true }));
    }
  });
  function hiliteC(ctx, x, y, u) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; rr(ctx, x - 8, y - 8, 396, 126, 14); ctx.lineWidth = 5; ctx.strokeStyle = C.red; ctx.stroke(); ctx.restore(); }
})();
