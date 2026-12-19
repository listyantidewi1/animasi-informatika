/* D27 — "Brankas dan jam dinding": perangkat gambar baru khusus video "Apakah AI baru saja membobol kunci Bitcoin?".
   Dibuat dari nol (tidak memakai kit video lain) atas permintaan Bu Dewi 18 Des 2026, supaya tiap video punya dunia visual sendiri.
   Dunia: ruang arsip malam berdinding hijau tua, kertas grafik samar, lampu meja kuning kuningan. Kunci = jarum jam yang melompat
   (aritmetika modulo), kurva = taburan titik di kisi jam, brankas berpelat kuningan dengan cakram kombinasi, stempel karet untuk
   status klaim, papan skor tiga kolom yang terisi bertahap. Semua digambar dengan kode, tanpa logo merek.
   Zona isi aman: x 110..1810, y 140..890. */
(function (g) {
  const K = g.Kiko, D = K.dok;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const SANS = "'Inter Display', Inter, sans-serif", MONO = "'DejaVu Sans Mono', monospace";
  const C = {
    hijau0: "#0C1B19", hijau1: "#14302B", hijau2: "#1D4239", dinding1: "#2A5148", dinding0: "#183A33", kertas: "#F1E6D0", kertas2: "#D9C9A8", tinta: "#2B241A",
    kuningan: "#D6A243", kuningan2: "#9C7228", kuningan3: "#F3D08A", krem: "#F4EEDF", krem2: "#BFB59F", merah: "#E2584A",
    mint: "#7FD6B4", biru: "#7FB2E5", ungu: "#B79CF0", abu: "#8E978F", baja: "#59646A", baja2: "#38424A", baja3: "#8D989E",
    panel: "rgba(9,20,18,0.92)", garis: "rgba(244,238,223,0.16)"
  };
  const L = K.d27 = { C, SANS, MONO };
  const ramp = L.ramp = (l, t0, d = 0.6) => eio((l - t0) / d);
  const pop = L.pop = (l, t0, d = 0.45) => { const u = (l - t0) / d; return { a: clamp(u * 1.6), sp: u <= 0 ? 0 : D.spring(u * d, 10, 0.5) }; };
  L.at = (b, s, d) => { let v; try { v = D.at(b, s); } catch (e) { v = null; } return v == null || isNaN(v) ? d : v; };
  L.atEnd = (b, s, d) => { let v; try { v = D.atEnd(b, s); } catch (e) { v = null; } return v == null || isNaN(v) ? d : v; };

  // ---------- teks ----------
  const NL = s => String(s).replace(/([=!<>\-:|&+*\/.?])(?=[=!<>\-:|&+*\/.?])/g, "$1\u200B");
  const t = L.t = function (ctx, s, x, y, size, o = {}) {
    s = String(s); if (o.mono) s = NL(s);
    const fam = o.mono ? MONO : SANS; let sz = size; ctx.font = `${o.weight || 600} ${sz}px ${fam}`;
    if (o.ls != null) ctx.letterSpacing = o.ls + "px";
    while (o.fit && sz > 18 && ctx.measureText(s).width > o.fit) { sz -= 2; ctx.font = `${o.weight || 600} ${sz}px ${fam}`; }
    const a = o.a == null ? 1 : o.a; ctx.textAlign = o.align || "left"; ctx.textBaseline = o.base || "alphabetic";
    if (a > 0.01) { ctx.save(); ctx.globalAlpha *= Math.min(1, a);
      if (o.shadow) { ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillText(s, x + 3, y + 4); }
      ctx.fillStyle = o.color || C.krem; ctx.fillText(s, x, y); ctx.restore(); }
    const w = ctx.measureText(s).width; if (o.ls != null) ctx.letterSpacing = "0px"; return w;
  };
  L.wrap = function (ctx, s, size, maxW, o = {}) {
    ctx.font = `${o.weight || 600} ${size}px ${o.mono ? MONO : SANS}`; const out = []; let cur = "";
    String(s).split(" ").forEach(w => { const tt = cur ? cur + " " + w : w; if (ctx.measureText(tt).width > maxW && cur) { out.push(cur); cur = w; } else cur = tt; }); if (cur) out.push(cur); return out;
  };
  L.para = function (ctx, s, x, y, size, maxW, o = {}) { const ls = L.wrap(ctx, s, size, maxW, o), lh = size * (o.lh || 1.28); ls.forEach((ln, i) => t(ctx, ln, x, y + i * lh, size, o)); return ls.length * lh; };

  // ---------- latar: ruang arsip hijau tua, kertas grafik samar, cahaya lampu meja dari kiri atas, debu melayang ----------
  const DEBU = (() => { const r = D.rng(27); return Array.from({ length: 70 }, () => [r() * W, r() * HH, r() * 1.8 + 0.6, r() * TAU, r() * 0.5 + 0.2]); })();
  L.latar = function (ctx, tt, o = {}) {
    D.vig = o.vig == null ? 0.3 : o.vig;
    const gr = ctx.createLinearGradient(0, 0, W * 0.3, HH); gr.addColorStop(0, o.top || C.dinding1); gr.addColorStop(1, o.bot || C.dinding0);
    ctx.fillStyle = gr; ctx.fillRect(-60, -60, W + 120, HH + 120);
    if (o.grid !== false) { ctx.save(); ctx.strokeStyle = "rgba(244,238,223,0.035)"; ctx.lineWidth = 1;
      ctx.beginPath(); for (let x = 0; x <= W; x += 48) { ctx.moveTo(x, 0); ctx.lineTo(x, HH); } for (let y = 0; y <= HH; y += 48) { ctx.moveTo(0, y); ctx.lineTo(W, y); } ctx.stroke();
      ctx.strokeStyle = "rgba(244,238,223,0.06)"; ctx.beginPath(); for (let x = 0; x <= W; x += 240) { ctx.moveTo(x, 0); ctx.lineTo(x, HH); } for (let y = 0; y <= HH; y += 240) { ctx.moveTo(0, y); ctx.lineTo(W, y); } ctx.stroke(); ctx.restore(); }
    // cahaya lampu meja
    const lx = o.lampX == null ? 260 : o.lampX, ly = o.lampY == null ? -80 : o.lampY;
    D.glow(ctx, lx, ly, 1300, "#F3C66B", 0.16 * (o.lampu == null ? 1 : o.lampu));
    // debu
    ctx.save(); ctx.fillStyle = "#F7DDA0"; DEBU.forEach(([x, y, r, ph, sp]) => { const yy = (y - tt * 14 * sp + HH * 4) % HH, xx = x + Math.sin(tt * 0.3 + ph) * 26;
      const d = Math.hypot(xx - lx, yy - ly) / 1300; ctx.globalAlpha = clamp(0.32 * (1 - d)) * (0.5 + 0.5 * Math.sin(tt + ph)); ctx.beginPath(); ctx.arc(xx, yy, r, 0, TAU); ctx.fill(); }); ctx.restore();
    if (o.merah) { ctx.fillStyle = `rgba(226,88,74,${0.10 * o.merah * (0.75 + 0.25 * Math.sin(tt * 3.4))})`; ctx.fillRect(-60, -60, W + 120, HH + 120); }
    if (o.gelap) { ctx.fillStyle = `rgba(4,10,9,${o.gelap})`; ctx.fillRect(-60, -60, W + 120, HH + 120); }
  };

  // ---------- jam dinding: (x,y) pusat, r jari-jari; o.n jumlah angka (12), o.v posisi jarum (boleh pecahan), o.label angka,
  //            o.jejak [v0, v1] busur jejak lompatan, o.mini (tanpa angka), o.glow ----------
  L.jam = function (ctx, x, y, r, tt, o = {}) {
    const n = o.n || 12, a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
    if (o.glow) D.glow(ctx, 0, 0, r * 1.7, o.glow, 0.35);
    ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.beginPath(); ctx.arc(8, 12, r * 1.08, 0, TAU); ctx.fill();
    const rim = ctx.createLinearGradient(-r, -r, r, r); rim.addColorStop(0, C.kuningan3); rim.addColorStop(0.5, C.kuningan); rim.addColorStop(1, C.kuningan2);
    ctx.fillStyle = rim; ctx.beginPath(); ctx.arc(0, 0, r * 1.08, 0, TAU); ctx.fill();
    const fc = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); fc.addColorStop(0, "#FBF5E6"); fc.addColorStop(1, C.kertas2);
    ctx.fillStyle = fc; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    const ang = v => -Math.PI / 2 + (v / n) * TAU;
    if (o.jejak) { const [v0, v1] = o.jejak; ctx.strokeStyle = o.jejakCol || C.merah; ctx.lineWidth = Math.max(4, r * 0.06); ctx.lineCap = "round"; ctx.globalAlpha *= 0.7;
      ctx.beginPath(); ctx.arc(0, 0, r * 0.78, ang(v0), ang(v1), v1 < v0); ctx.stroke(); ctx.globalAlpha /= 0.7; }
    for (let i = 0; i < n * (o.sub || 1); i++) { const k = i / (o.sub || 1), big = Number.isInteger(k), an = ang(k);
      ctx.strokeStyle = C.tinta; ctx.lineWidth = big ? Math.max(2, r * 0.025) : 1; ctx.beginPath();
      ctx.moveTo(Math.cos(an) * r * (big ? 0.86 : 0.91), Math.sin(an) * r * (big ? 0.86 : 0.91)); ctx.lineTo(Math.cos(an) * r * 0.96, Math.sin(an) * r * 0.96); ctx.stroke(); }
    if (!o.mini) for (let i = 1; i <= n; i++) { const an = ang(i), hl = o.sorot && o.sorot.includes(i % n === 0 ? n : i);
      if (hl) { ctx.fillStyle = C.merah; ctx.beginPath(); ctx.arc(Math.cos(an) * r * 0.7, Math.sin(an) * r * 0.7, r * 0.12, 0, TAU); ctx.fill(); }
      t(ctx, String(o.label ? o.label(i) : i), Math.cos(an) * r * 0.7, Math.sin(an) * r * 0.7 + r * 0.06, Math.max(14, r * (n > 12 ? 0.11 : 0.16)), { weight: 800, color: hl ? "#FFF" : C.tinta, align: "center" }); }
    if (o.v != null) { const an = ang(o.v); ctx.save(); ctx.rotate(an + Math.PI / 2);
      ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.moveTo(-r * 0.04 + 4, 6); ctx.lineTo(4, -r * 0.8 + 6); ctx.lineTo(r * 0.04 + 4, 6); ctx.fill();
      ctx.fillStyle = o.jarumCol || C.tinta; ctx.beginPath(); ctx.moveTo(-r * 0.045, r * 0.12); ctx.lineTo(0, -r * 0.8); ctx.lineTo(r * 0.045, r * 0.12); ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = C.kuningan2; ctx.beginPath(); ctx.arc(0, 0, r * 0.06, 0, TAU); ctx.fill();
    ctx.restore();
  };

  // ---------- kurva y^2 = x^3 + 7 modulo p: daftar titik (dihitung sekali) ----------
  L.titikMod = (() => { const cache = {}; return p => { if (cache[p]) return cache[p]; const out = []; for (let x = 0; x < p; x++) for (let y = 0; y < p; y++) if ((y * y - x * x * x - 7) % p === 0 || ((y * y - x * x * x - 7) % p + p) % p === 0) out.push([x, y]); return (cache[p] = out); }; })();
  const inv = (a, p) => { a = ((a % p) + p) % p; let r = 1, e = p - 2, b = a; while (e) { if (e & 1) r = r * b % p; b = b * b % p; e >>= 1; } return r; };
  L.tambahMod = function (P, Q, p) { if (!P) return Q; if (!Q) return P; const [x1, y1] = P, [x2, y2] = Q;
    if (x1 === x2 && (y1 + y2) % p === 0) return null; let m;
    if (x1 === x2 && y1 === y2) m = 3 * x1 * x1 % p * inv(2 * y1, p) % p; else m = ((y2 - y1) % p + p) % p * inv(x2 - x1, p) % p;
    const x3 = ((m * m - x1 - x2) % p + p) % p; return [x3, ((m * (x1 - x3) - y1) % p + p) % p]; };
  L.lompatan = (G, k, p) => { const out = [G]; let P = G; for (let i = 1; i < k; i++) { P = L.tambahMod(P, G, p); if (!P) break; out.push(P); } return out; };

  // kisi jam: kotak (x0,y0) ukuran s untuk p×p; o.sorot daftar titik, o.jalur daftar titik bernomor, o.n berapa lompatan tampak
  L.kisi = function (ctx, x0, y0, s, p, tt, o = {}) {
    const a = o.a == null ? 1 : o.a, c = s / p, pos = ([x, y]) => [x0 + (x + 0.5) * c, y0 + s - (y + 0.5) * c]; if (a <= 0.01) return { pos, c }; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(9,20,18,0.75)"; ctx.fillRect(x0 - 20, y0 - 20, s + 40, s + 40); ctx.strokeStyle = C.garis; ctx.lineWidth = 2; ctx.strokeRect(x0 - 20, y0 - 20, s + 40, s + 40);
    ctx.strokeStyle = "rgba(244,238,223,0.08)"; ctx.lineWidth = 1; ctx.beginPath(); for (let i = 0; i <= p; i++) { ctx.moveTo(x0 + i * c, y0); ctx.lineTo(x0 + i * c, y0 + s); ctx.moveTo(x0, y0 + i * c); ctx.lineTo(x0 + s, y0 + i * c); } ctx.stroke();
    const pts = L.titikMod(p), m = o.muncul == null ? 1 : o.muncul;
    pts.forEach((q, i) => { const u = clamp(m * pts.length * 1.0 - i); if (u <= 0) return; const [px, py] = pos(q); ctx.fillStyle = C.kuningan3; ctx.globalAlpha = a * u * (o.redup ? 0.35 : 0.95);
      ctx.beginPath(); ctx.arc(px, py, Math.max(3, c * 0.22) * (0.6 + 0.4 * eout(u)), 0, TAU); ctx.fill(); }); ctx.globalAlpha = a;
    if (o.jalur) { const n = o.n == null ? o.jalur.length : o.n, full = Math.floor(n), fr = n - full;
      ctx.strokeStyle = o.jalurCol || C.merah; ctx.lineWidth = Math.max(2, c * 0.08); ctx.lineCap = "round";
      for (let i = 1; i < Math.min(o.jalur.length, full + 1); i++) { const [ax, ay] = pos(o.jalur[i - 1]), [bx, by] = pos(o.jalur[i]); const u = i === full ? 1 : 1; ctx.globalAlpha = a * (o.jalurFade ? clamp(1 - (full - i) / 8) * 0.8 + 0.2 : 0.8);
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); }
      if (full < o.jalur.length - 1 && fr > 0) { const [ax, ay] = pos(o.jalur[full]), [bx, by] = pos(o.jalur[full + 1]); const u = eio(fr); ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(lerp(ax, bx, u), lerp(ay, by, u)); ctx.stroke(); }
      ctx.globalAlpha = a;
      for (let i = 0; i <= Math.min(full, o.jalur.length - 1); i++) { const [px, py] = pos(o.jalur[i]); const last = i === Math.min(full, o.jalur.length - 1);
        if (o.sembunyi && !last && i > 0) continue;
        ctx.fillStyle = i === 0 ? C.mint : last ? C.merah : "#F4A08F"; ctx.beginPath(); ctx.arc(px, py, Math.max(6, c * 0.32), 0, TAU); ctx.fill();
        if (o.nomor && (i === 0 || last || o.semuaNomor)) t(ctx, i === 0 ? "G" : String(i + 1) + "G", px + c * 0.45, py - c * 0.4, Math.max(18, c * 0.5), { weight: 800, color: i === 0 ? C.mint : C.krem }); } }
    ctx.restore(); return { pos, c };
  };

  // kurva mulus y^2 = x^3 + 7 dalam kotak; o.u 0..1 menggambar bertahap
  L.kurvaMulus = function (ctx, cx, cy, sc, o = {}) {
    const u = o.u == null ? 1 : o.u, xm = o.xmax || 2.8; if (u <= 0) return; ctx.save(); ctx.translate(cx, cy);
    ctx.strokeStyle = "rgba(244,238,223,0.25)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-sc * 2.6, 0); ctx.lineTo(sc * (xm + 0.6), 0); ctx.moveTo(0, -sc * 5.6); ctx.lineTo(0, sc * 5.6); ctx.stroke();
    const x0 = -Math.cbrt(7), pts = []; for (let i = 0; i <= 240; i++) { const x = x0 + (i / 240) ** 2 * (xm - x0); const y = Math.sqrt(Math.max(0, x * x * x + 7)); pts.push([x, y]); }
    const n = Math.floor(pts.length * u); ctx.strokeStyle = o.col || C.kuningan; ctx.lineWidth = o.lw || 7; ctx.lineCap = "round";
    ctx.beginPath(); for (let i = 0; i < n; i++) { const [x, y] = pts[i]; i ? ctx.lineTo(x * sc, -y * sc) : ctx.moveTo(x * sc, -y * sc); } ctx.stroke();
    ctx.beginPath(); for (let i = 0; i < n; i++) { const [x, y] = pts[i]; i ? ctx.lineTo(x * sc, y * sc) : ctx.moveTo(x * sc, y * sc); } ctx.stroke();
    ctx.restore();
  };
  L.kurvaY = x => Math.sqrt(Math.max(0, x * x * x + 7));

  // ---------- brankas berpelat kuningan dengan cakram kombinasi: (x,y) pusat; s skala (lebar 520); o.putar sudut cakram,
  //            o.retak 0..1, o.glow, o.buka 0..1 ----------
  L.brankas = function (ctx, x, y, s, tt, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    const w = 520, h = 560;
    if (o.glow) D.glow(ctx, 0, 0, 520, o.glow, 0.32);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.roundRect(-w / 2 + 14, -h / 2 + 20, w, h, 30); ctx.fill();
    const bd = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); bd.addColorStop(0, C.baja3); bd.addColorStop(0.5, C.baja); bd.addColorStop(1, C.baja2);
    ctx.fillStyle = bd; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.18)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-w / 2 + 26, -h / 2 + 26, w - 52, h - 52, 18); ctx.stroke();
    // engsel
    ctx.fillStyle = C.baja2; [-170, 170].forEach(yy => { ctx.fillRect(-w / 2 - 16, yy - 34, 26, 68); });
    // baut sudut
    ctx.fillStyle = C.kuningan2; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { ctx.beginPath(); ctx.arc(sx * (w / 2 - 50), sy * (h / 2 - 50), 11, 0, TAU); ctx.fill(); });
    // cakram kombinasi (seperti jam)
    const r = 150, rot = o.putar || 0;
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.arc(6, 10, r + 26, 0, TAU); ctx.fill();
    const rim = ctx.createLinearGradient(-r, -r, r, r); rim.addColorStop(0, C.kuningan3); rim.addColorStop(1, C.kuningan2); ctx.fillStyle = rim; ctx.beginPath(); ctx.arc(0, 0, r + 22, 0, TAU); ctx.fill();
    ctx.fillStyle = "#1A2422"; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.save(); ctx.rotate(rot); for (let i = 0; i < 60; i++) { const an = i / 60 * TAU, big = i % 5 === 0; ctx.strokeStyle = big ? C.kuningan3 : "rgba(243,208,138,0.5)"; ctx.lineWidth = big ? 4 : 2;
      ctx.beginPath(); ctx.moveTo(Math.cos(an) * r * (big ? 0.78 : 0.86), Math.sin(an) * r * (big ? 0.78 : 0.86)); ctx.lineTo(Math.cos(an) * r * 0.95, Math.sin(an) * r * 0.95); ctx.stroke(); }
    ctx.fillStyle = C.kuningan; ctx.beginPath(); ctx.arc(0, 0, r * 0.4, 0, TAU); ctx.fill(); ctx.fillStyle = C.kuningan2; ctx.fillRect(-r * 0.08, -r * 0.4, r * 0.16, r * 0.8); ctx.restore();
    ctx.fillStyle = C.merah; ctx.beginPath(); ctx.moveTo(-12, -r - 30); ctx.lineTo(12, -r - 30); ctx.lineTo(0, -r - 8); ctx.closePath(); ctx.fill();
    if (o.label) t(ctx, o.label, 0, h / 2 - 62, 34, { mono: true, weight: 700, color: C.kuningan3, align: "center", ls: 4 });
    const rk = clamp(o.retak || 0); if (rk > 0) { ctx.save(); ctx.strokeStyle = "#E9F3EF"; ctx.lineWidth = 3; ctx.globalAlpha *= 0.9; const seg = [[60, -260], [30, -180], [70, -110], [20, -40], [50, 30]];
      const n = Math.floor(seg.length * rk) + 1; ctx.beginPath(); ctx.moveTo(seg[0][0], seg[0][1]); for (let i = 1; i < Math.min(n, seg.length); i++) ctx.lineTo(seg[i][0], seg[i][1]); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(30, -180); ctx.lineTo(-10 * rk, -150); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  };

  // ---------- kartu kertas dengan pita lakban: muncul memantul ----------
  L.kertas = function (ctx, x, y, w, h, l, t0, fn, o = {}) {
    const p = pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a * (o.a == null ? 1 : o.a);
    ctx.translate(x + w / 2, y + h / 2 + (1 - p.sp) * 30); ctx.rotate(o.rot || 0); ctx.translate(-w / 2, -h / 2);
    ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.fillRect(10, 14, w, h);
    ctx.fillStyle = o.bg || C.kertas; ctx.fillRect(0, 0, w, h);
    if (o.garis !== false) { ctx.strokeStyle = "rgba(43,36,26,0.08)"; ctx.lineWidth = 1; ctx.beginPath(); for (let yy = 44; yy < h; yy += 36) { ctx.moveTo(14, yy); ctx.lineTo(w - 14, yy); } ctx.stroke(); }
    if (o.aksen) { ctx.fillStyle = o.aksen; ctx.fillRect(0, 0, 12, h); }
    if (o.lakban !== false) { ctx.fillStyle = "rgba(236,214,160,0.85)"; ctx.save(); ctx.translate(w / 2, -6); ctx.rotate(-0.04); ctx.fillRect(-60, -14, 120, 30); ctx.restore(); }
    fn && fn(0, 0, w, h); ctx.restore();
  };
  // panel gelap (untuk teks terang)
  L.panel = function (ctx, x, y, w, h, o = {}) { ctx.fillStyle = o.fill || C.panel; ctx.beginPath(); ctx.roundRect(x, y, w, h, o.r || 18); ctx.fill();
    ctx.strokeStyle = o.stroke || C.garis; ctx.lineWidth = o.lw || 2; ctx.stroke(); };

  // ---------- stempel karet ----------
  L.stempel = function (ctx, s, x, y, col, l, t0, o = {}) {
    const u = (l - t0) / 0.35; if (u <= 0) return; const k = u < 1 ? lerp(1.9, 1, eout(u)) : 1; ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a == null ? 1 : o.a);
    ctx.translate(x, y); ctx.rotate(o.rot == null ? -0.12 : o.rot); ctx.scale(k, k); const sz = o.size || 54; ctx.font = `900 ${sz}px ${SANS}`; ctx.letterSpacing = "4px";
    const w = ctx.measureText(s).width + sz * 1.0, h = sz * 1.6; ctx.letterSpacing = "0px";
    ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 12); ctx.stroke();
    ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20, 8); ctx.stroke();
    t(ctx, s, 0, sz * 0.36, sz, { weight: 900, color: col, align: "center", ls: 4 }); ctx.restore();
  };

  // ---------- terminal (bingkai kuningan, teks mint) ----------
  L.terminal = function (ctx, x, y, w, h, baris, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.roundRect(x + 12, y + 16, w, h, 18); ctx.fill();
    ctx.fillStyle = C.kuningan2; ctx.beginPath(); ctx.roundRect(x - 6, y - 6, w + 12, h + 12, 22); ctx.fill();
    ctx.fillStyle = "#08110F"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill();
    ctx.fillStyle = "#132420"; ctx.fillRect(x, y, w, 56); ctx.fillStyle = C.kuningan3; [0, 1, 2].forEach(i => { ctx.beginPath(); ctx.arc(x + 34 + i * 30, y + 28, 8, 0, TAU); ctx.fill(); });
    t(ctx, o.judul || "Terminal", x + w / 2, y + 38, 26, { mono: true, weight: 600, color: C.krem2, align: "center" });
    const sz = o.size || 34, lh = sz * 1.42; let yy = y + 56 + lh;
    baris.forEach(br => { if (!br) { yy += lh; return; } const s = typeof br === "string" ? br : br.s, col = (br.col) || (s.startsWith("$") ? C.kuningan3 : C.mint);
      t(ctx, s, x + 36, yy, sz, { mono: true, weight: br.bold ? 700 : 500, color: col, fit: w - 72 }); yy += lh; });
    if (o.kursor) { const on = Math.floor((o.tt || 0) * 2) % 2 === 0; if (on) { ctx.fillStyle = C.mint; ctx.fillRect(x + 36 + (o.kursorX || 0), yy - lh + sz * 0.15 - sz, sz * 0.55, sz); } }
    ctx.restore();
  };
  // ketik: potong string sesuai waktu (cps karakter per detik)
  L.ketik = (s, l, t0, cps = 28) => s.slice(0, Math.max(0, Math.floor((l - t0) * cps)));

  // ---------- lencana kecil, sumber, judul bagian ----------
  L.lencana = function (ctx, s, x, y, col, l, t0, o = {}) { const p = pop(l, t0); if (p.a <= 0) return; const sz = o.size || 38;
    ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y + (1 - p.sp) * 16); ctx.font = `800 ${sz}px ${SANS}`; const w = ctx.measureText(s).width + sz * 1.2, h = sz * 1.7;
    ctx.fillStyle = o.fill || "rgba(9,20,18,0.92)"; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
    t(ctx, s, 0, sz * 0.36, sz, { weight: 800, color: o.color || col, align: "center" }); ctx.restore(); };
  L.sumber = function (ctx, s, a = 1) { if (a <= 0.01) return; D.post(c => { c.save(); c.globalAlpha *= a; c.font = `500 26px ${MONO}`; const w = c.measureText("sumber: " + s).width + 36;
    c.fillStyle = "rgba(9,20,18,0.88)"; c.fillRect(110, 846, w, 46); c.fillStyle = C.kuningan; c.fillRect(110, 846, 6, 46);
    t(c, "sumber: " + s, 128, 878, 26, { mono: true, weight: 500, color: C.krem2 }); c.restore(); }); };
  L.judul = function (ctx, s, l, t0, o = {}) { const p = pop(l, t0, 0.5); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; const y = o.y || 200, x = o.x == null ? 130 : o.x;
    if (o.kecil) t(ctx, o.kecil, x, y - (o.size || 70) - 8, 30, { mono: true, weight: 700, color: C.kuningan, ls: 3 });
    t(ctx, s, x, y + (1 - p.sp) * 16, o.size || 70, { weight: 900, color: o.color || C.krem, fit: o.fit || 1660, align: o.align || "left" });
    ctx.fillStyle = C.kuningan; const ww = o.align === "center" ? 0 : 1; if (ww) ctx.fillRect(x, y + 22, 160 * clamp((l - t0) / 0.6), 6); ctx.restore(); };
  L.kutip = function (ctx, en, id, x, y, w, l, t0, o = {}) {
    L.kertas(ctx, x, y, w, o.h || 300, l, t0, (X, Y, ww, hh) => {
      t(ctx, "“", X + 34, Y + 120, 140, { weight: 900, color: C.kuningan2 });
      const h1 = L.para(ctx, en, X + 110, Y + 82, o.size || 46, ww - 160, { weight: 800, color: C.tinta, lh: 1.2 });
      L.para(ctx, id, X + 110, Y + 82 + h1 + 16, 32, ww - 160, { weight: 600, color: "#5B4E3A" });
      if (o.oleh) t(ctx, o.oleh, X + ww - 40, Y + hh - 30, 28, { mono: true, weight: 700, color: "#7A6A50", align: "right" });
    }, { rot: o.rot || -0.01, aksen: o.aksen });
  };

  // ---------- papan skor klaim tiga kolom ----------
  L.KOLOM = [["TERBUKTI", C.mint], ["KLAIM SERIUS", C.kuningan], ["BELUM BISA DIPERIKSA", C.abu]];
  // isi: [{kol, s, t0}] ; o.kecil = mode pojok
  L.papanSkor = function (ctx, x, y, w, h, isi, l, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(x + 12, y + 16, w, h);
    ctx.fillStyle = "#3A2B1A"; ctx.fillRect(x - 14, y - 14, w + 28, h + 28);
    ctx.fillStyle = "#12241F"; ctx.fillRect(x, y, w, h);
    const cw = w / 3; L.KOLOM.forEach(([nm, col], i) => { const cx = x + i * cw;
      if (i) { ctx.strokeStyle = "rgba(244,238,223,0.15)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, y + 20); ctx.lineTo(cx, y + h - 20); ctx.stroke(); }
      ctx.fillStyle = col; ctx.fillRect(cx + 24, y + 28, 18, 18);
      t(ctx, nm, cx + 54, y + 46, o.hs || 28, { weight: 800, color: col, ls: 2, fit: cw - 70 }); });
    const n = [0, 0, 0]; isi.forEach(it => { const p = pop(l, it.t0 == null ? -9 : it.t0); if (p.a <= 0) return; const i = it.kol, k = n[i]++;
      const cx = x + i * cw + 20, cy = y + 80 + k * (o.ih || 120); ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * -40);
      ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(cx + 6, cy + 8, cw - 40, (o.ih || 120) - 20);
      ctx.fillStyle = C.kertas; ctx.fillRect(cx, cy, cw - 40, (o.ih || 120) - 20); ctx.fillStyle = L.KOLOM[i][1]; ctx.fillRect(cx, cy, 10, (o.ih || 120) - 20);
      const lines = L.wrap(ctx, it.s, o.is || 30, cw - 90, { weight: 700 }); lines.slice(0, 2).forEach((ln, j) => t(ctx, ln, cx + 28, cy + 42 + j * (o.is || 30) * 1.2, o.is || 30, { weight: 700, color: C.tinta }));
      ctx.restore(); });
    ctx.restore();
  };

  // ---------- grafik batang waktu (sumbu log) ----------
  L.batangLog = function (ctx, x, y, w, h, data, l, t0, o = {}) {   // data [{lab, v (detik), col}]; y = garis dasar
    const lo = o.lo || -3, hi = o.hi || 3, n = data.length, bw = w / n * 0.62;
    ctx.strokeStyle = "rgba(244,238,223,0.3)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
    data.forEach((d, i) => { const u = ramp(l, t0 + (d.t || i * 0.5), 0.6); if (u <= 0) return; const v = clamp((Math.log10(d.v) - lo) / (hi - lo)), bh = v * h * u, bx = x + (i + 0.5) * (w / n) - bw / 2;
      ctx.fillStyle = d.col || C.kuningan; ctx.fillRect(bx, y - bh, bw, bh);
      t(ctx, d.lab, bx + bw / 2, y + 46, 34, { mono: true, weight: 700, color: C.krem2, align: "center" });
      t(ctx, d.vs, bx + bw / 2, y - bh - 18, 36, { mono: true, weight: 700, color: C.krem, align: "center", a: clamp((l - t0 - (d.t || i * 0.5) - 0.4) / 0.3) }); });
  };

  // ---------- garis waktu rel dengan kartu tanggal ----------
  L.relWaktu = function (ctx, y, items, l, o = {}) {   // items [{tgl, s, t0, col}] posisi rata kiri-kanan
    const x0 = o.x0 || 150, x1 = o.x1 || 1770, n = items.length;
    ctx.strokeStyle = C.kuningan2; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x0 - 40, y); ctx.lineTo(x1 + 40, y); ctx.stroke();
    ctx.strokeStyle = "rgba(214,162,67,0.4)"; ctx.lineWidth = 3; for (let x = x0 - 30; x < x1 + 40; x += 34) { ctx.beginPath(); ctx.moveTo(x, y - 14); ctx.lineTo(x, y + 14); ctx.stroke(); }
    items.forEach((it, i) => { const x = n === 1 ? (x0 + x1) / 2 : lerp(x0, x1, i / (n - 1)); const p = pop(l, it.t0 == null ? -9 : it.t0); const aktif = it.aktif;
      ctx.fillStyle = it.t0 != null && l >= it.t0 ? (it.col || C.kuningan) : "rgba(214,162,67,0.35)"; ctx.beginPath(); ctx.arc(x, y, aktif ? 20 : 14, 0, TAU); ctx.fill();
      if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a * (it.redup ? 0.5 : 1); const up = i % 2 === 0, cw = o.cw || 300, ch = o.ch || 150, cy = up ? y - 40 - ch : y + 40;
      ctx.translate(0, (1 - p.sp) * (up ? -20 : 20));
      ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(x - cw / 2 + 6, cy + 8, cw, ch); ctx.fillStyle = C.kertas; ctx.fillRect(x - cw / 2, cy, cw, ch); ctx.fillStyle = it.col || C.kuningan; ctx.fillRect(x - cw / 2, cy, cw, 10);
      t(ctx, it.tgl, x - cw / 2 + 20, cy + 50, 30, { mono: true, weight: 800, color: "#5B4E3A" });
      L.wrap(ctx, it.s, 30, cw - 40, { weight: 800 }).slice(0, 2).forEach((ln, j) => t(ctx, ln, x - cw / 2 + 20, cy + 92 + j * 36, 30, { weight: 800, color: C.tinta }));
      ctx.restore(); });
  };



  // angka berpangkat: "2" lalu pangkat kecil terangkat; kembalikan lebar
  L.pangkat = function (ctx, base, exp, x, y, size, o = {}) {
    const al = o.align || "left"; ctx.font = `${o.weight || 900} ${size}px ${SANS}`; const wb = ctx.measureText(base).width;
    ctx.font = `${o.weight || 900} ${size * 0.58}px ${SANS}`; const we = ctx.measureText(exp).width, w = wb + we + size * 0.04;
    const x0 = al === "center" ? x - w / 2 : al === "right" ? x - w : x;
    t(ctx, base, x0, y, size, { weight: o.weight || 900, color: o.color, a: o.a, shadow: o.shadow });
    t(ctx, exp, x0 + wb + size * 0.04, y - size * 0.42, size * 0.58, { weight: o.weight || 900, color: o.ecolor || o.color, a: o.a });
    if (o.sesudah) t(ctx, o.sesudah, x0 + w + size * 0.2, y, size * (o.ss || 0.6), { weight: 700, color: o.scolor || C.krem2, a: o.a });
    return w;
  };

  // ---------- jendela aplikasi generik (editor, webinar, test runner): bingkai gelap, bar judul ----------
  L.jendela = function (ctx, x, y, w, h, judul, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.roundRect(x + 12, y + 16, w, h, 16); ctx.fill();
    ctx.fillStyle = o.bg || "#0F1D1A"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = "rgba(244,238,223,0.25)"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = o.bar || "#1F3530"; ctx.beginPath(); ctx.roundRect(x, y, w, 58, [16, 16, 0, 0]); ctx.fill();
    [C.merah, C.kuningan, C.mint].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 32 + i * 30, y + 29, 9, 0, TAU); ctx.fill(); });
    t(ctx, judul, x + w / 2, y + 40, 28, { mono: true, weight: 600, color: C.krem2, align: "center", fit: w - 220 });
    ctx.restore();
  };
  // ---------- halaman makalah (kertas putih, judul, baris teks samar) ----------
  L.makalah = function (ctx, x, y, w, h, l, t0, o = {}) {
    L.kertas(ctx, x, y, w, h, l, t0, (X, Y, ww, hh) => {
      if (o.label) t(ctx, o.label, X + ww / 2, Y + 60, 26, { mono: true, weight: 700, color: "#7A6A50", align: "center" });
      const tl = L.wrap(ctx, o.judul || "", o.js || 44, ww - 100, { weight: 800 }); tl.forEach((ln, i) => t(ctx, ln, X + ww / 2, Y + 130 + i * (o.js || 44) * 1.2, o.js || 44, { weight: 800, color: C.tinta, align: "center" }));
      let yy = Y + 150 + tl.length * (o.js || 44) * 1.2; if (o.penulis) { t(ctx, o.penulis, X + ww / 2, yy, 30, { weight: 600, color: "#5B4E3A", align: "center" }); yy += 50; }
      const r = D.rng(o.seed || 3); ctx.fillStyle = "rgba(43,36,26,0.18)";
      for (let k = 0; yy + k * 30 < Y + hh - 40; k++) { const lw = (ww - 120) * (k % 6 === 5 ? 0.55 : 0.85 + r() * 0.15); ctx.fillRect(X + 60, yy + k * 30, lw, 12); }
      o.isi && o.isi(X, Y, ww, hh);
    }, { rot: o.rot || 0, garis: false, lakban: o.lakban, bg: "#FBF8F0" });
  };
  // ---------- timbangan: (x,y) titik tumpu; miring -1..1 (positif = kanan lebih berat); isiKiri/isiKanan fungsi gambar di piring ----------
  L.timbangan = function (ctx, x, y, s, miring, isiKiri, isiKanan, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const an = miring * 0.26, arm = 360;
    ctx.fillStyle = C.kuningan2; ctx.beginPath(); ctx.moveTo(-90, 430); ctx.lineTo(90, 430); ctx.lineTo(20, 380); ctx.lineTo(-20, 380); ctx.fill(); ctx.fillRect(-12, 0, 24, 390);
    ctx.save(); ctx.rotate(an); ctx.fillStyle = C.kuningan; ctx.fillRect(-arm, -10, arm * 2, 20);
    [-1, 1].forEach(sd => { ctx.save(); ctx.translate(sd * arm, 0); ctx.rotate(-an); ctx.strokeStyle = C.kuningan3; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-110, 190); ctx.moveTo(0, 0); ctx.lineTo(110, 190); ctx.stroke();
      ctx.fillStyle = C.kuningan; ctx.beginPath(); ctx.ellipse(0, 196, 140, 22, 0, 0, TAU); ctx.fill();
      ctx.translate(0, 176); (sd < 0 ? isiKiri : isiKanan) && (sd < 0 ? isiKiri : isiKanan)(ctx); ctx.restore(); });
    ctx.restore(); ctx.fillStyle = C.kuningan3; ctx.beginPath(); ctx.arc(0, 0, 18, 0, TAU); ctx.fill(); ctx.restore();
  };
  // ---------- jam pasir: (x,y) pusat, tinggi h, isi 0..1 (pasir sudah turun), putar sudut ----------
  L.jamPasir = function (ctx, x, y, h, isi, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.putar || 0); const w = h * 0.5;
    ctx.fillStyle = C.kuningan2; ctx.fillRect(-w * 0.62, -h / 2 - 14, w * 1.24, 16); ctx.fillRect(-w * 0.62, h / 2 - 2, w * 1.24, 16);
    const kaca = () => { ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, -h / 2); ctx.bezierCurveTo(w / 2, -h * 0.1, w * 0.06, -h * 0.06, w * 0.06, 0); ctx.bezierCurveTo(w * 0.06, h * 0.06, w / 2, h * 0.1, w / 2, h / 2); ctx.lineTo(-w / 2, h / 2); ctx.bezierCurveTo(-w / 2, h * 0.1, -w * 0.06, h * 0.06, -w * 0.06, 0); ctx.bezierCurveTo(-w * 0.06, -h * 0.06, -w / 2, -h * 0.1, -w / 2, -h / 2); ctx.closePath(); };
    ctx.save(); kaca(); ctx.clip(); ctx.fillStyle = "rgba(200,230,225,0.12)"; ctx.fillRect(-w, -h, w * 2, h * 2);
    const i = clamp(isi); ctx.fillStyle = o.col || C.kuningan3; ctx.fillRect(-w, -h * 0.5 * (1 - i) - 2, w * 2, h * 0.5 * (1 - i)); ctx.fillRect(-w, h / 2 - h * 0.45 * i, w * 2, h * 0.45 * i);
    if (i > 0 && i < 1) ctx.fillRect(-2, -4, 4, h / 2); ctx.restore();
    kaca(); ctx.strokeStyle = "rgba(244,238,223,0.6)"; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  };
  // ---------- amplop tersegel: (x,y) pusat; o.buka 0..1, o.label, o.segel ----------
  L.amplop = function (ctx, x, y, s, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0); const w = 420, h = 270;
    ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.fillRect(-w / 2 + 10, -h / 2 + 14, w, h);
    ctx.fillStyle = o.bg || "#E8D9B5"; ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.strokeStyle = "rgba(43,36,26,0.25)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-w / 2, h / 2); ctx.lineTo(0, 10); ctx.lineTo(w / 2, h / 2); ctx.stroke();
    const bk = clamp(o.buka || 0); ctx.fillStyle = "#D9C79E"; ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, -h / 2); ctx.lineTo(0, -h / 2 + lerp(150, -150, bk)); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (o.segel !== false && bk < 0.2) { ctx.fillStyle = C.merah; ctx.beginPath(); ctx.arc(0, -h / 2 + 140, 40, 0, TAU); ctx.fill(); ctx.strokeStyle = "#A63A2F"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -h / 2 + 140, 28, 0, TAU); ctx.stroke(); }
    if (o.label) t(ctx, o.label, 0, h / 2 - 34, 36, { weight: 800, color: C.tinta, align: "center", fit: w - 40 });
    ctx.restore();
  };
  // ---------- grafik harga menurun (tanpa angka); u 0..1 menggambar bertahap ----------
  L.grafikHarga = function (ctx, x, y, w, h, u, o = {}) {
    if (u <= 0) return; ctx.save(); L.panel(ctx, x, y, w, h); const r = D.rng(o.seed || 9), N = 60, pts = [];
    let v = 0.25; for (let i = 0; i < N; i++) { v += (r() - 0.5) * 0.07 + 0.011; if (i === Math.floor(N * 0.42)) v += 0.2; pts.push(v); }
    ctx.strokeStyle = "rgba(244,238,223,0.08)"; ctx.lineWidth = 1; for (let k = 1; k < 5; k++) { ctx.beginPath(); ctx.moveTo(x + 30, y + k * h / 5); ctx.lineTo(x + w - 30, y + k * h / 5); ctx.stroke(); }
    ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.lineJoin = "round"; ctx.beginPath(); const n = Math.max(2, Math.floor(N * u));
    for (let i = 0; i < n; i++) { const px = x + 40 + i / (N - 1) * (w - 80), py = y + 40 + clamp(pts[i]) * (h - 80); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
    if (o.label) t(ctx, o.label, x + 40, y + h - 30, 34, { weight: 700, color: C.krem2 });
    ctx.restore();
  };
  // ---------- ikon generik: gembok, gelembung chat, sidik jari, anak kunci ----------
  L.gembok = function (ctx, x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = o.col || C.kuningan3; ctx.lineWidth = 16; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(0, -40, 46, Math.PI, 0); ctx.lineTo(46, 0); ctx.moveTo(-46, 0); ctx.lineTo(-46, -40); ctx.stroke();
    ctx.fillStyle = o.col || C.kuningan; ctx.beginPath(); ctx.roundRect(-70, -6, 140, 110, 16); ctx.fill(); ctx.fillStyle = C.hijau0; ctx.beginPath(); ctx.arc(0, 38, 14, 0, TAU); ctx.fill(); ctx.fillRect(-5, 40, 10, 30);
    if (o.retak) { ctx.strokeStyle = "#E9F3EF"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(30, -6); ctx.lineTo(16, 30); ctx.lineTo(34, 60); ctx.lineTo(20, 104); ctx.stroke(); } ctx.restore(); };
  L.chat = function (ctx, x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = o.col || C.mint; ctx.beginPath(); ctx.roundRect(-90, -70, 180, 120, 34); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-50, 40); ctx.lineTo(-70, 86); ctx.lineTo(-10, 46); ctx.fill(); ctx.fillStyle = C.hijau0; [-40, 0, 40].forEach(dx => { ctx.beginPath(); ctx.arc(dx, -10, 11, 0, TAU); ctx.fill(); }); ctx.restore(); };
  L.sidik = function (ctx, x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = o.col || C.biru; ctx.lineWidth = 8; ctx.lineCap = "round";
    for (let i = 0; i < 6; i++) { const r = 18 + i * 15; ctx.beginPath(); ctx.arc(0, 10, r, Math.PI * (1.08 + i * 0.02), Math.PI * (1.92 - i * 0.03) + (i % 2 ? 0.4 : 0)); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(0, 70); ctx.stroke(); ctx.restore(); };
  L.anakKunci = function (ctx, x, y, len, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot || 0);
    ctx.fillStyle = o.col || C.kuningan; ctx.strokeStyle = o.col || C.kuningan; ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(0, 0, 56, 0, TAU); ctx.stroke();
    ctx.fillRect(56, -14, len, 28); const r = D.rng(o.seed || 5); for (let xx = 90; xx < 56 + len - 10; xx += 34) ctx.fillRect(xx, 14, 20, 16 + Math.floor(r() * 3) * 12);
    ctx.fillStyle = C.hijau0; ctx.beginPath(); ctx.arc(0, 0, 24, 0, TAU); ctx.fill(); ctx.restore(); };


  // ---------- Short vertikal: latar dinding arsip, palet kuningan, brankas di kartu ajakan (dipakai short_dok.js) ----------
  D.shortBg = function (ctx, SW, SH, tt) {
    const gr = ctx.createLinearGradient(0, 0, 0, SH); gr.addColorStop(0, C.dinding1); gr.addColorStop(1, C.dinding0); ctx.fillStyle = gr; ctx.fillRect(0, 0, SW, SH);
    ctx.strokeStyle = "rgba(244,238,223,0.04)"; ctx.lineWidth = 1; ctx.beginPath(); for (let x = 0; x <= SW; x += 48) { ctx.moveTo(x, 0); ctx.lineTo(x, SH); } for (let y = 0; y <= SH; y += 48) { ctx.moveTo(0, y); ctx.lineTo(SW, y); } ctx.stroke();
    D.glow(ctx, 160, -100, 1500, "#F3C66B", 0.15);
  };
  Object.assign(D.P, { amber: C.kuningan3, kotak: "rgba(9,20,18,0.9)", ink: C.krem, ink2: C.krem2, violet: C.kuningan });
  D.ctaArt = (ctx, x, y, tt) => L.brankas(ctx, x, y - 70, 0.42, tt, { putar: tt * 0.6, glow: C.kuningan });

  // registrasi adegan per bab
  L.reg = (seg, S) => { K.SCENES["d27_b" + seg] = function (ctx, b, l, tt, TL) { const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.latar(ctx, tt); }; };
})(typeof window !== "undefined" ? window : globalThis);
