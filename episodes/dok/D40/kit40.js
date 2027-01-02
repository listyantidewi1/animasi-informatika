/* D40 — "Denah gedung malam": perangkat gambar video server yang terlupakan (ransomware Sorry di Dukcapil, kode Gemini 4 dicuri
   dari lingkungan uji Google, penyerang AI yang mengincar server non-produksi).
   Dunia: lembar denah arsitek (blueprint) biru tua dengan kisi halus; ruangan = server, pintu depan dijaga satpam, pintu samping
   berdebu dan terlupakan; lampu kuning = server aktif, gembok merah = terkunci ransomware, jejak putus-putus merah = jalur penyerang.
   Layar (terminal) digambar sebagai aplikasi generik tanpa logo. Mewarisi helper K.d31 (terminal, sumber, bayang) lewat Object.create.
   Zona isi: x 110..1810, y 130..820 (bawah tertutup kartu narasi). */
(function (g) {
  const K = g.Kiko, D = K.dok, L31 = K.d31, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const C = Object.assign({}, L31.C, {
    malam0: "#0A1626", malam1: "#11253D", malam2: "#173152", kisi: "rgba(150,195,255,0.07)", kisi2: "rgba(150,195,255,0.14)",
    garis: "#CFE3FF", garis2: "#8FB2DA", redup: "#6E86A6", lampu: "#FFC857", lampu2: "#FFE3A3", merah: "#FF5A5F", merah2: "#C8323A",
    hijau: "#5BD18B", debu: "#9C8B70", kartu: "#0E2036", kertas: "#EAF2FF", tinta: "#0E2036", ungu: "#A99BFF", jingga: "#FF9F43"
  });
  const L = K.d40 = Object.assign(Object.create(L31), { C });
  const t = (ctx, s, x, y, size, o = {}) => L19.t(ctx, s, x, y, size, Object.assign({ color: C.garis }, o));
  L.t = t;
  L.reg = (seg, S) => { K.SCENES["d40_b" + seg] = function (ctx, b, l, tt, TL) { D.vig = 0.3; const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.latar(ctx, tt); }; };
  L.at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  const ramp = L19.ramp, pop = L19.pop; L.ramp = ramp; L.pop = pop;
  L.para = (ctx, s, x, y, size, maxW, o = {}) => L19.para(ctx, s, x, y, size, maxW, Object.assign({ color: C.garis }, o));
  let acak = 11; const rnd = () => (acak = (acak * 16807) % 2147483647) / 2147483647;

  // ---------- latar: lembar blueprint (digambar sekali) ----------
  let LB = null;
  function buatLembar() {
    const cv = (typeof OffscreenCanvas !== "undefined") ? new OffscreenCanvas(W, HH) : (g.document ? Object.assign(g.document.createElement("canvas"), { width: W, height: HH }) : null);
    if (!cv) return null; const c = cv.getContext("2d"); acak = 11;
    const gr = c.createRadialGradient(W / 2, HH * 0.45, 150, W / 2, HH / 2, 1250); gr.addColorStop(0, C.malam2); gr.addColorStop(0.55, C.malam1); gr.addColorStop(1, C.malam0);
    c.fillStyle = gr; c.fillRect(0, 0, W, HH);
    c.lineWidth = 1; c.strokeStyle = C.kisi; for (let x = 0; x <= W; x += 40) { c.beginPath(); c.moveTo(x + 0.5, 0); c.lineTo(x + 0.5, HH); c.stroke(); }
    for (let y = 0; y <= HH; y += 40) { c.beginPath(); c.moveTo(0, y + 0.5); c.lineTo(W, y + 0.5); c.stroke(); }
    c.strokeStyle = C.kisi2; for (let x = 0; x <= W; x += 200) { c.beginPath(); c.moveTo(x + 0.5, 0); c.lineTo(x + 0.5, HH); c.stroke(); }
    for (let y = 0; y <= HH; y += 200) { c.beginPath(); c.moveTo(0, y + 0.5); c.lineTo(W, y + 0.5); c.stroke(); }
    for (let i = 0; i < 2200; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(0,0,0,0.10)" : "rgba(200,225,255,0.035)"; c.fillRect(rnd() * W, rnd() * HH, 2, 2); }
    // bingkai lembar + tanda registrasi di sudut
    c.strokeStyle = "rgba(207,227,255,0.35)"; c.lineWidth = 3; c.strokeRect(60, 60, W - 120, HH - 120);
    c.lineWidth = 1.5; c.strokeRect(72, 72, W - 144, HH - 144);
    [[60, 60], [W - 60, 60], [60, HH - 60], [W - 60, HH - 60]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 16, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(x - 26, y); c.lineTo(x + 26, y); c.moveTo(x, y - 26); c.lineTo(x, y + 26); c.stroke(); });
    return cv;
  }
  L.latar = function (ctx, tt, o = {}) {
    if (!LB) LB = buatLembar();
    if (LB) ctx.drawImage(LB, 0, 0); else { ctx.fillStyle = C.malam1; ctx.fillRect(0, 0, W, HH); }
    if (o.gelap) { ctx.fillStyle = `rgba(4,10,20,${o.gelap})`; ctx.fillRect(0, 0, W, HH); }
    if (o.merah) { ctx.fillStyle = `rgba(120,10,20,${o.merah})`; ctx.fillRect(0, 0, W, HH); }
    const py = ((tt || 0) * 70) % (HH + 500) - 250, gp = ctx.createLinearGradient(0, py - 160, 0, py + 160);   // pita pindai cetak biru
    gp.addColorStop(0, "rgba(143,178,218,0)"); gp.addColorStop(0.5, "rgba(143,178,218,0.07)"); gp.addColorStop(1, "rgba(143,178,218,0)"); ctx.fillStyle = gp; ctx.fillRect(0, py - 160, W, 320);
  };

  // ---------- judul kepala halaman ----------
  L.kepala = function (ctx, s, l, t0, o = {}) { const u = ramp(l, t0, 0.5); if (u <= 0) return; const x = o.x || 140, y = o.y || 200, sz = o.size || 52;
    ctx.save(); ctx.globalAlpha *= u; ctx.translate(0, (1 - u) * 12);
    const w = t(ctx, s, x, y, sz, { weight: 800, color: o.color || C.garis, fit: o.fit || 1600 });
    ctx.strokeStyle = o.garis || C.lampu; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y + 18); ctx.lineTo(x + Math.min(w, 1600) * eout(u), y + 18); ctx.stroke();
    if (o.kecil) t(ctx, o.kecil, x, y + 64, 30, { mono: true, weight: 600, color: C.garis2 });
    ctx.restore(); };

  // ---------- kartu anotasi (kotak berbingkai dengan tanda sudut) ----------
  L.anot = function (ctx, x, y, w, h, l, t0, isi, o = {}) { const p = t0 == null ? { a: 1, sp: 1 } : pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a * (o.a == null ? 1 : o.a);
    ctx.translate(x, y + (1 - p.sp) * 18);
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(10, 12, w, h);
    ctx.fillStyle = o.isi || "rgba(14,32,54,0.94)"; ctx.fillRect(0, 0, w, h);
    const col = o.col || C.garis2; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.strokeRect(0, 0, w, h);
    ctx.strokeStyle = o.aksen || C.lampu; ctx.lineWidth = 5; const k = 26;
    [[0, 0, 1, 1], [w, 0, -1, 1], [0, h, 1, -1], [w, h, -1, -1]].forEach(([cx, cy, sx, sy]) => { ctx.beginPath(); ctx.moveTo(cx + sx * k, cy); ctx.lineTo(cx, cy); ctx.lineTo(cx, cy + sy * k); ctx.stroke(); });
    if (isi) isi(w, h);
    ctx.restore(); };

  // ---------- ruangan denah ----------
  L.ruang = function (ctx, x, y, w, h, label, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    if (o.lampu) { const gl = ctx.createRadialGradient(x + w / 2, y + h / 2, 10, x + w / 2, y + h / 2, Math.max(w, h) * 0.75);
      gl.addColorStop(0, D.hexA(C.lampu, 0.34 * o.lampu)); gl.addColorStop(1, D.hexA(C.lampu, 0.05 * o.lampu)); ctx.fillStyle = gl; ctx.fillRect(x, y, w, h); }
    if (o.merah) { ctx.fillStyle = D.hexA(C.merah, 0.22 * o.merah); ctx.fillRect(x, y, w, h); }
    if (o.gelap) { ctx.fillStyle = `rgba(3,8,16,${0.55 * o.gelap})`; ctx.fillRect(x, y, w, h); }
    const col = o.col || C.garis; ctx.strokeStyle = col; ctx.lineWidth = o.tebal || 7; ctx.strokeRect(x, y, w, h);
    ctx.lineWidth = 2; ctx.strokeStyle = D.hexA(col.startsWith("#") ? col : C.garis, 0.5); ctx.strokeRect(x + 10, y + 10, w - 20, h - 20);
    if (o.debu) { acak = Math.floor(x * 7 + y * 3) + 5; ctx.fillStyle = D.hexA(C.debu, 0.55 * o.debu);
      for (let i = 0; i < 90; i++) ctx.fillRect(x + 14 + rnd() * (w - 28), y + 14 + rnd() * (h - 28), 3, 3);
      ctx.strokeStyle = D.hexA(C.debu, 0.8 * o.debu); ctx.lineWidth = 2; const cx = x + w - 12, cy = y + 12;   // sarang laba-laba di pojok
      for (let r = 20; r <= 70; r += 17) { ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI / 2, Math.PI); ctx.stroke(); }
      for (let k = 0; k <= 4; k++) { const an = Math.PI / 2 + k * Math.PI / 8; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(an) * 74, cy + Math.sin(an) * 74); ctx.stroke(); } }
    if (label) { const lines = Array.isArray(label) ? label : [label], sz = o.size || 32;
      lines.forEach((s, i) => t(ctx, s, x + w / 2, y + (o.labelY != null ? o.labelY : h / 2) + (i - (lines.length - 1) / 2) * sz * 1.25 + sz * 0.35, i === 0 ? sz : sz * 0.8,
        { weight: i === 0 ? 800 : 600, mono: i > 0, align: "center", color: i === 0 ? (o.labelCol || C.garis) : C.garis2, fit: w - 30 })); }
    ctx.restore(); };

  // ---------- pintu (simbol ayun arsitek) ----------
  L.pintu = function (ctx, x, y, r, rot, buka, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const col = o.col || C.garis;
    ctx.fillStyle = C.malam1; ctx.fillRect(-4, -8, r + 8, 16);   // lubang di dinding
    const an = -buka * Math.PI / 2;
    ctx.strokeStyle = D.hexA(col.startsWith("#") ? col : C.garis, 0.55); ctx.lineWidth = 2; ctx.setLineDash([8, 7]); ctx.beginPath(); ctx.arc(0, 0, r, an, 0); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, 6, 0, TAU); ctx.fill();
    ctx.restore(); };

  // ---------- satpam (pintu depan dijaga) ----------
  L.satpam = function (ctx, x, y, s, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    const col = o.col || C.lampu;
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.ellipse(0, 70, 42, 10, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = D.hexA(col, 0.18); ctx.strokeStyle = col; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(-30, -4, 60, 72, 14); ctx.fill(); ctx.stroke();                   // badan
    ctx.beginPath(); ctx.arc(0, -28, 22, 0, TAU); ctx.fill(); ctx.stroke();                            // kepala
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-28, -40); ctx.lineTo(28, -40); ctx.lineTo(20, -56); ctx.lineTo(-20, -56); ctx.closePath(); ctx.fill();  // topi
    ctx.fillRect(-30, -44, 60, 6);
    ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(12, 20); ctx.lineTo(10, 36); ctx.lineTo(0, 44); ctx.lineTo(-10, 36); ctx.lineTo(-12, 20); ctx.closePath(); ctx.fill();  // lencana
    const sw = Math.sin((tt || 0) * 2.2) * 0.25;   // senter menyapu
    ctx.save(); ctx.rotate(sw); const gl = ctx.createLinearGradient(30, 10, 190, 10); gl.addColorStop(0, D.hexA(C.lampu2, 0.45)); gl.addColorStop(1, D.hexA(C.lampu2, 0));
    ctx.fillStyle = gl; ctx.beginPath(); ctx.moveTo(32, 12); ctx.lineTo(190, -30); ctx.lineTo(190, 54); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.restore(); };

  // ---------- gembok ----------
  L.gembok = function (ctx, x, y, s, col, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(0, -14, 18, Math.PI, 0); ctx.lineTo(18, 0); ctx.moveTo(-18, 0); ctx.lineTo(-18, -14); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-28, 0, 56, 44, 8); ctx.fill(); ctx.fillStyle = o.lubang || C.malam0; ctx.beginPath(); ctx.arc(0, 18, 6, 0, TAU); ctx.fill(); ctx.fillRect(-3, 18, 6, 14);
    ctx.restore(); };

  // ---------- rak server ----------
  L.server = function (ctx, x, y, s, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    const kunci = o.kunci || 0, w = 130, h = 210;
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(-w / 2 + 8, -h / 2 + 10, w, h);
    ctx.fillStyle = kunci > 0.5 ? "#2A1420" : "#13263F"; ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.strokeStyle = kunci > 0.5 ? C.merah : (o.col || C.garis); ctx.lineWidth = 4; ctx.strokeRect(-w / 2, -h / 2, w, h);
    for (let i = 0; i < 5; i++) { const yy = -h / 2 + 16 + i * 38; ctx.strokeStyle = D.hexA(C.garis2, 0.7); ctx.lineWidth = 2; ctx.strokeRect(-w / 2 + 12, yy, w - 24, 28);
      for (let k = 0; k < 3; k++) { const on = o.mati ? 0 : (Math.sin((tt || 0) * (3 + i + k) + i * 2 + k) > -0.2 ? 1 : 0.25);
        ctx.fillStyle = kunci > 0.5 ? D.hexA(C.merah, 0.4 + 0.6 * on) : D.hexA(k === 2 ? C.lampu : C.hijau, 0.25 + 0.75 * on); ctx.beginPath(); ctx.arc(-w / 2 + 28 + k * 18, yy + 14, 5, 0, TAU); ctx.fill(); }
      ctx.fillStyle = D.hexA(C.garis2, 0.5); ctx.fillRect(w / 2 - 50, yy + 11, 30, 6); }
    if (o.debu) { acak = 77; ctx.fillStyle = D.hexA(C.debu, 0.7 * o.debu); for (let i = 0; i < 60; i++) ctx.fillRect(-w / 2 + rnd() * w, -h / 2 + rnd() * h, 3, 3);
      ctx.save(); ctx.translate(18, -h / 2 - 6); ctx.rotate(0.12); ctx.fillStyle = "#E9D9A8"; ctx.fillRect(-40, -18, 80, 36); t(ctx, o.stiker || "LAMA", 0, 10, 24, { weight: 900, align: "center", color: C.tinta }); ctx.restore(); }
    if (kunci > 0) { ctx.save(); ctx.globalAlpha *= kunci; L.gembok(ctx, 0, -10, 1.3, C.merah); ctx.restore(); }
    if (o.label) t(ctx, o.label, 0, h / 2 + 46, o.labelSize || 30, { weight: 800, align: "center", color: o.labelCol || C.garis, fit: 260 });
    ctx.restore(); };

  // ---------- agen AI penyerang (kepala robot kecil, mata memindai) ----------
  L.agen = function (ctx, x, y, s, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    const col = o.col || C.merah;
    ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, -48); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, -52, 6, 0, TAU); ctx.fill();
    ctx.fillStyle = D.hexA(col, 0.2); ctx.beginPath(); ctx.roundRect(-34, -34, 68, 56, 14); ctx.fill(); ctx.stroke();
    const e = Math.sin((tt || 0) * 3 + (o.fase || 0)) * 14; ctx.fillStyle = "#1A0A10"; ctx.fillRect(-24, -18, 48, 18);
    ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.fillRect(-6 + e, -16, 12, 14); ctx.shadowBlur = 0;
    ctx.fillStyle = D.hexA(col, 0.7); ctx.fillRect(-14, 8, 28, 5);
    ctx.restore(); };

  // ---------- jejak penyerang (garis putus merah berjalan) ----------
  L.jejak = function (ctx, pts, u, o = {}) { if (u <= 0.01 || pts.length < 2) return; const seg = []; let tot = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
    let sisa = tot * clamp(u); ctx.save(); ctx.strokeStyle = o.col || C.merah; ctx.lineWidth = o.lw || 5; ctx.setLineDash([16, 12]); ctx.lineDashOffset = -(o.tt || 0) * 30;
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); let ex = pts[0][0], ey = pts[0][1];
    for (let i = 1; i < pts.length && sisa > 0; i++) { const f = Math.min(1, sisa / seg[i - 1]); ex = lerp(pts[i - 1][0], pts[i][0], f); ey = lerp(pts[i - 1][1], pts[i][1], f); ctx.lineTo(ex, ey); sisa -= seg[i - 1]; }
    ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = o.col || C.merah; ctx.beginPath(); ctx.arc(ex, ey, 10, 0, TAU); ctx.fill(); ctx.restore(); return [ex, ey]; };

  // ---------- stempel merah ----------
  L.stempel = function (ctx, s, x, y, l, t0, o = {}) { const p = pop(l, t0, 0.35); if (p.a <= 0) return; const sz = o.size || 48; ctx.save(); ctx.globalAlpha *= p.a * 0.92;
    ctx.translate(x, y); ctx.rotate(o.rot == null ? -0.08 : o.rot); const sc = lerp(1.6, 1, p.sp); ctx.scale(sc, sc);
    ctx.font = `900 ${sz}px ${L19.SANS}`; ctx.letterSpacing = "3px"; const w = ctx.measureText(s).width + 50; ctx.letterSpacing = "0px";
    const col = o.col || C.merah; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.strokeRect(-w / 2, -sz * 0.9, w, sz * 1.6); ctx.lineWidth = 2; ctx.strokeRect(-w / 2 + 8, -sz * 0.9 + 8, w - 16, sz * 1.6 - 16);
    t(ctx, s, 0, sz * 0.32, sz, { weight: 900, align: "center", color: col, ls: 3 }); ctx.restore(); };

  // ---------- angka besar ----------
  L.angka = function (ctx, s, x, y, size, col, l, t0, o = {}) { const p = pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); const sc = lerp(0.7, 1, p.sp); ctx.scale(sc, sc);
    t(ctx, s, 0, 0, size, { weight: 900, align: o.align || "center", color: col, mono: o.mono }); if (o.sub) t(ctx, o.sub, 0, size * 0.55, size * 0.3, { weight: 700, align: o.align || "center", color: o.subCol || C.garis2 }); ctx.restore(); };

  // ---------- kisi daerah: n kotak kecil (514 kabupaten/kota) ----------
  L.kisiDaerah = function (ctx, x, y, n, cols, sz, gap, warna) { for (let i = 0; i < n; i++) { const cx = x + (i % cols) * (sz + gap), cy = y + Math.floor(i / cols) * (sz + gap);
      ctx.fillStyle = warna(i); ctx.fillRect(cx, cy, sz, sz); } };

  // ---------- pita tanggal (kalender mini) ----------
  L.tanggal = function (ctx, x, y, hari, bulan, l, t0, o = {}) { const p = pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a * (o.a == null ? 1 : o.a); ctx.translate(x, y + (1 - p.sp) * 16);
    const w = o.w || 170, h = o.h || 190, col = o.col || C.garis; ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(8, 10, w, h);
    ctx.fillStyle = C.kertas; ctx.fillRect(0, 0, w, h); ctx.fillStyle = col === C.garis ? C.malam2 : col; ctx.fillRect(0, 0, w, 48);
    t(ctx, bulan, w / 2, 35, 26, { weight: 800, align: "center", color: "#fff", mono: true, ls: 2 }); t(ctx, hari, w / 2, 140, 84, { weight: 900, align: "center", color: C.tinta });
    if (o.ket) t(ctx, o.ket, w / 2, h + 46, 30, { weight: 800, align: "center", color: o.ketCol || C.garis, fit: w + 120 });
    ctx.restore(); };

  // ---------- tanda silang / centang ----------
  L.silang = function (ctx, x, y, r, u, col) { if (u <= 0) return; ctx.save(); ctx.strokeStyle = col || C.merah; ctx.lineWidth = 9; ctx.lineCap = "round"; const a = clamp(u * 2), b = clamp(u * 2 - 1);
    ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); ctx.stroke(); if (b > 0) { ctx.beginPath(); ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); ctx.stroke(); } ctx.restore(); };
  L.centang = function (ctx, x, y, r, u, col) { if (u <= 0) return; ctx.save(); ctx.strokeStyle = col || C.hijau; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.lineJoin = "round";
    const p = [[x - r, y], [x - r * 0.3, y + r * 0.7], [x + r, y - r * 0.8]]; ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]);
    const f1 = clamp(u * 2), f2 = clamp(u * 2 - 1); ctx.lineTo(lerp(p[0][0], p[1][0], f1), lerp(p[0][1], p[1][1], f1)); if (f2 > 0) ctx.lineTo(lerp(p[1][0], p[2][0], f2), lerp(p[1][1], p[2][1], f2)); ctx.stroke(); ctx.restore(); };

  // ---------- butir daftar ----------
  L.butir = function (ctx, s, x, y, l, t0, o = {}) { const u = ramp(l, t0, 0.45); if (u <= 0) return 0; ctx.save(); ctx.globalAlpha *= u; ctx.translate((1 - u) * 24, 0);
    const sz = o.size || 38; ctx.fillStyle = o.col || C.lampu; ctx.beginPath(); ctx.arc(x + 12, y - sz * 0.32, 9, 0, TAU); ctx.fill();
    const h = L.para(ctx, s, x + 40, y, sz, o.w || 1200, { weight: o.weight || 700, color: o.color || C.garis }); ctx.restore(); return h; };

  // ---------- gedung mini: ruang utama (terang, dijaga) + ruang samping (lama/uji, berdebu, pintu samping) ----------
  // o.samping: label ruang samping; o.sorot 0..1 sorot merah ruang samping; o.kunci 0..1 gembok di ruang samping; o.jaga 0..1 satpam
  L.gedung = function (ctx, x, y, s, nama, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    t(ctx, nama, 0, -250, 44, { weight: 900, align: "center", color: C.garis, ls: 2 });
    L.ruang(ctx, -300, -200, 380, 380, o.utama || ["UTAMA", "dijaga ketat"], { lampu: 1, size: 42 });
    L.ruang(ctx, 80, -80, 240, 260, o.samping || ["LAMA", ""], { debu: 1, lampu: 0.25, merah: o.sorot || 0, size: 36, col: (o.sorot || 0) > 0.5 ? C.merah : C.garis });
    L.pintu(ctx, -150, 180, 80, 0, 0.35, { col: C.lampu });                    // pintu depan
    L.satpam(ctx, -110, 250, 0.8, tt, { a: o.jaga == null ? 1 : o.jaga });
    L.pintu(ctx, 320, 40, 70, Math.PI / 2, 0.6 + 0.08 * Math.sin((tt || 0) * 1.3), { col: (o.sorot || 0) > 0.5 ? C.merah : C.redup });   // pintu samping, sedikit terbuka
    if (o.kunci) { ctx.save(); ctx.globalAlpha *= o.kunci; L.gembok(ctx, 200, 60, 1.2, C.merah); ctx.restore(); }
    ctx.restore(); };
})(typeof window !== "undefined" ? window : globalThis);
