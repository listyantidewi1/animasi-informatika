/* D39 — "Buku catatan pengamat burung": perangkat gambar video Umber Finch (pemeriksaan tersembunyi di Claude Desktop).
   Dunia: halaman jurnal lapangan bergaris dengan spiral di atas, di atas kain hijau lumut; sketsa pensil seekor finch cokelat,
   label spesimen bertali, catatan berselotip, cap stempel netral (ungu tinta), peta migrasi putus-putus (alur data laptop ⇄ server).
   Layar (explorer, terminal, editor, chat) digambar sebagai aplikasi generik tanpa logo. Mewarisi helper K.d31 (kertas, terminal,
   laptop, butir, judul, sumber, panah) lewat Object.create. Zona isi: x 110..1810, y 130..820 (bawah tertutup kartu narasi). */
(function (g) {
  const K = g.Kiko, D = K.dok, L31 = K.d31, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const C = Object.assign({}, L31.C, {
    lumut0: "#2F3A2E", lumut1: "#3E4B3C", kertas: "#F3EBD8", kertas2: "#E7DCC2", garisBiru: "rgba(70,110,160,0.18)", margin: "rgba(190,70,60,0.35)",
    pensil: "#3B3026", pensil2: "#6F6356", umber: "#8A5A36", umber2: "#6B4428", perut: "#DDB98E", paruh: "#C9A15A",
    ungu: "#4B4E8C", selotip: "rgba(240,214,140,0.72)", daun: "#5E8C4A", langit: "#5C8FB8", label: "#E9D3A3", putih: "#FFFDF6"
  });
  const L = K.d39 = Object.assign(Object.create(L31), { C });
  const t = (ctx, s, x, y, size, o = {}) => L19.t(ctx, s, x, y, size, Object.assign({ color: C.pensil }, o));
  L.t = t;
  L.reg = (seg, S) => { K.SCENES["d39_b" + seg] = function (ctx, b, l, tt, TL) { D.vig = 0.22; const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.latar(ctx, tt); }; };
  L.at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  const ramp = L19.ramp, pop = L19.pop; L.ramp = ramp; L.pop = pop;
  L.para = (ctx, s, x, y, size, maxW, o = {}) => L19.para(ctx, s, x, y, size, maxW, Object.assign({ color: C.pensil }, o));
  let acak = 7; const rnd = () => (acak = (acak * 16807) % 2147483647) / 2147483647;

  // ---------- latar: kain lumut + halaman jurnal berspiral (digambar sekali) ----------
  let HAL = null;
  function buatHalaman() {
    const cv = (typeof OffscreenCanvas !== "undefined") ? new OffscreenCanvas(W, HH) : (g.document ? Object.assign(g.document.createElement("canvas"), { width: W, height: HH }) : null);
    if (!cv) return null; const c = cv.getContext("2d"); acak = 7;
    const gr = c.createRadialGradient(W / 2, HH / 2, 200, W / 2, HH / 2, 1200); gr.addColorStop(0, C.lumut1); gr.addColorStop(1, C.lumut0);
    c.fillStyle = gr; c.fillRect(0, 0, W, HH);
    for (let i = 0; i < 2600; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.035)"; c.fillRect(rnd() * W, rnd() * HH, 2, 2); }
    // halaman
    const px = 70, py = 64, pw = W - 140, ph = HH - 40;
    c.fillStyle = "rgba(0,0,0,0.35)"; c.fillRect(px + 14, py + 16, pw, ph);
    c.fillStyle = C.kertas2; c.fillRect(px + 6, py + 6, pw, ph);
    const gp = c.createLinearGradient(px, py, px + pw, py + ph); gp.addColorStop(0, "#F6EFDD"); gp.addColorStop(1, "#EFE5CF");
    c.fillStyle = gp; c.fillRect(px, py, pw, ph);
    for (let i = 0; i < 1800; i++) { c.fillStyle = "rgba(120,95,60,0.05)"; c.fillRect(px + rnd() * pw, py + rnd() * ph, 1.5, 1.5); }
    c.strokeStyle = C.garisBiru; c.lineWidth = 2; for (let y = py + 150; y < py + ph; y += 52) { c.beginPath(); c.moveTo(px + 20, y); c.lineTo(px + pw - 20, y); c.stroke(); }
    c.strokeStyle = C.margin; c.lineWidth = 2.5; c.beginPath(); c.moveTo(px + 90, py + 40); c.lineTo(px + 90, py + ph); c.stroke();
    // spiral
    for (let x = px + 60; x < px + pw - 30; x += 64) { c.fillStyle = "#2A2520"; c.beginPath(); c.arc(x, py + 34, 9, 0, TAU); c.fill();
      c.strokeStyle = "#9AA0A6"; c.lineWidth = 6; c.beginPath(); c.arc(x, py + 18, 18, Math.PI * 0.15, Math.PI * 0.95, true); c.stroke(); }
    // coretan daun kecil di pojok kanan bawah
    c.strokeStyle = "rgba(94,140,74,0.45)"; c.lineWidth = 3; c.beginPath(); c.moveTo(px + pw - 60, py + ph - 70); c.quadraticCurveTo(px + pw - 120, py + ph - 140, px + pw - 190, py + ph - 150); c.stroke();
    for (let k = 0; k < 4; k++) { const x = px + pw - 80 - k * 30, y = py + ph - 90 - k * 16; c.beginPath(); c.ellipse(x, y - 12, 9, 20, -0.7, 0, TAU); c.stroke(); }
    return cv;
  }
  L.latar = function (ctx, tt, o = {}) {
    if (!HAL) HAL = buatHalaman();
    if (HAL) ctx.drawImage(HAL, 0, 0); else { ctx.fillStyle = C.kertas; ctx.fillRect(0, 0, W, HH); }
    if (o.properti !== false) { // teropong di kain kiri bawah dan pensil kanan atas (sebagian keluar halaman)
      ctx.save(); ctx.translate(36, 960); ctx.rotate(-0.5); ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(-6, 10, 120, 70);
      ctx.fillStyle = "#2C2F33"; ctx.beginPath(); ctx.roundRect(-10, -10, 52, 90, 12); ctx.roundRect(52, -10, 52, 90, 12); ctx.fill(); ctx.fillStyle = "#5A6068"; ctx.fillRect(38, 20, 18, 30); ctx.restore();
      ctx.save(); ctx.translate(1880, 150); ctx.rotate(1.9); ctx.fillStyle = "#E3B341"; ctx.fillRect(0, -8, 190, 16); ctx.fillStyle = "#E8C9A0"; ctx.beginPath(); ctx.moveTo(190, -8); ctx.lineTo(222, 0); ctx.lineTo(190, 8); ctx.fill(); ctx.fillStyle = C.pensil; ctx.beginPath(); ctx.moveTo(214, -2); ctx.lineTo(222, 0); ctx.lineTo(214, 2); ctx.fill(); ctx.restore(); }
    if (o.gelap) { ctx.fillStyle = `rgba(20,24,18,${o.gelap})`; ctx.fillRect(0, 0, W, HH); }
  };

  // ---------- catatan berselotip ----------
  L.selotip = (ctx, x, y, w, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = C.selotip; ctx.fillRect(-w / 2, -16, w, 32);
    ctx.strokeStyle = "rgba(160,130,60,0.25)"; ctx.lineWidth = 1; ctx.strokeRect(-w / 2, -16, w, 32); ctx.restore(); };
  L.catatan = function (ctx, x, y, w, h, l, t0, isi, o = {}) { const p = t0 == null ? { a: 1, sp: 1 } : pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a * (o.a == null ? 1 : o.a);
    ctx.translate(x + w / 2, y + h / 2 + (1 - p.sp) * 22); ctx.rotate(o.rot || 0); ctx.translate(-w / 2, -h / 2);
    ctx.fillStyle = "rgba(30,24,16,0.22)"; ctx.fillRect(8, 10, w, h); ctx.fillStyle = o.warna || C.putih; ctx.fillRect(0, 0, w, h);
    if (o.garis) { ctx.strokeStyle = C.garisBiru; ctx.lineWidth = 2; for (let yy = 80; yy < h - 16; yy += 44) { ctx.beginPath(); ctx.moveTo(18, yy); ctx.lineTo(w - 18, yy); ctx.stroke(); } }
    if (o.aksen) { ctx.fillStyle = o.aksen; ctx.fillRect(0, 0, w, 10); }
    if (isi) isi(0, 0, w, h);
    if (o.selotip !== false) { L.selotip(ctx, 40, 0, 120, -0.25); L.selotip(ctx, w - 40, 0, 120, 0.25); }
    ctx.restore(); };

  // ---------- label spesimen bertali ----------
  L.label = function (ctx, x, y, s, baris, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    const w = o.w || 300, h = o.h || 150;
    if (o.tali !== false) { ctx.strokeStyle = "#B9A27A"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-w / 2 + 24, 0); ctx.bezierCurveTo(-w / 2 - 50, -40, -w / 2 - 90, 30, -w / 2 - 140, -10); ctx.stroke(); }
    ctx.fillStyle = "rgba(30,24,16,0.22)"; ctx.beginPath(); ctx.moveTo(-w / 2 + 8, -h / 2 + 34); ctx.lineTo(-w / 2 + 38, -h / 2 + 8); ctx.lineTo(w / 2 + 8, -h / 2 + 8); ctx.lineTo(w / 2 + 8, h / 2 + 8); ctx.lineTo(-w / 2 + 38, h / 2 + 8); ctx.lineTo(-w / 2 + 8, h / 2 - 22); ctx.fill();
    ctx.fillStyle = o.warna || C.label; ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2 + 26); ctx.lineTo(-w / 2 + 30, -h / 2); ctx.lineTo(w / 2, -h / 2); ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2 + 30, h / 2); ctx.lineTo(-w / 2, h / 2 - 26); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.lumut0; ctx.beginPath(); ctx.arc(-w / 2 + 24, 0, 8, 0, TAU); ctx.fill();
    const sz = o.size || 30, lh = sz * 1.3; baris.forEach((s2, i) => t(ctx, s2, -w / 2 + 50, -((baris.length - 1) * lh) / 2 + i * lh + sz * 0.35, i === 0 && o.judul !== false ? sz * 0.8 : sz,
      { weight: i === 0 && o.judul !== false ? 800 : 700, mono: i === 0 && o.judul !== false, color: i === 0 && o.judul !== false ? C.umber2 : C.pensil, fit: w - 70 }));
    ctx.restore(); };

  // ---------- burung finch (sketsa pensil) ----------
  // o.arah 1 hadap kanan / -1 kiri, o.kaca = pegang kaca pembesar, o.sayap 0..1 (kepak), o.intip 0..1 (hanya kepala), tt untuk kedip & napas
  L.finch = function (ctx, x, y, s, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s * (o.arah || 1), s);
    const napas = 1 + Math.sin(tt * 2.2) * 0.02, sy = o.sayap || 0; ctx.lineJoin = "round"; ctx.lineCap = "round";
    const garis = (lw = 4) => { ctx.strokeStyle = C.pensil; ctx.lineWidth = lw; ctx.stroke(); };
    if (!o.intip) {
      // ekor
      ctx.fillStyle = C.umber2; ctx.beginPath(); ctx.moveTo(-60, 10); ctx.lineTo(-135, 40); ctx.lineTo(-128, 58); ctx.lineTo(-52, 34); ctx.closePath(); ctx.fill(); garis(3.5);
      // kaki
      ctx.strokeStyle = C.pensil; ctx.lineWidth = 4; [[-6, 0], [16, 0]].forEach(([kx]) => { ctx.beginPath(); ctx.moveTo(kx, 50); ctx.lineTo(kx - 4, 84); ctx.moveTo(kx - 14, 86); ctx.lineTo(kx + 10, 86); ctx.stroke(); });
      // badan
      ctx.save(); ctx.scale(napas, napas); ctx.fillStyle = C.umber; ctx.beginPath(); ctx.ellipse(0, 10, 72, 50, -0.12, 0, TAU); ctx.fill(); garis();
      ctx.fillStyle = C.perut; ctx.beginPath(); ctx.ellipse(18, 30, 46, 28, -0.25, 0, TAU); ctx.fill();
      ctx.strokeStyle = "rgba(59,48,38,0.35)"; ctx.lineWidth = 2; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(2 + k * 12, 26 + k * 3); ctx.lineTo(10 + k * 12, 36 + k * 3); ctx.stroke(); }
      // sayap
      ctx.save(); ctx.translate(-12, 0); ctx.rotate(-sy * 1.1); ctx.fillStyle = C.umber2; ctx.beginPath(); ctx.moveTo(-6, -14); ctx.quadraticCurveTo(-70, -10 - sy * 40, -88, 20); ctx.quadraticCurveTo(-30, 34, 22, 8); ctx.closePath(); ctx.fill(); garis(3.5);
      ctx.strokeStyle = "rgba(240,220,190,0.45)"; ctx.lineWidth = 2; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-18 - k * 18, 4 + k * 2); ctx.lineTo(-48 - k * 14, 16 + k * 2); ctx.stroke(); } ctx.restore();
      ctx.restore();
    }
    // kepala
    ctx.save(); ctx.translate(52, -34); ctx.rotate(Math.sin(tt * 1.3) * 0.06 + (o.miring || 0));
    ctx.fillStyle = C.umber; ctx.beginPath(); ctx.arc(0, 0, 40, 0, TAU); ctx.fill(); garis();
    ctx.fillStyle = C.paruh; ctx.beginPath(); ctx.moveTo(32, -10); ctx.lineTo(66, 4); ctx.lineTo(32, 16); ctx.closePath(); ctx.fill(); garis(3);
    const kedip = (tt % 3.7) < 0.13; if (kedip) { ctx.strokeStyle = C.pensil; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(6, -6); ctx.lineTo(24, -6); ctx.stroke(); }
    else { ctx.fillStyle = "#15110D"; ctx.beginPath(); ctx.arc(15, -6, 8, 0, TAU); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(18, -9, 2.8, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = "rgba(59,48,38,0.4)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(-6, -8, 24, 3.6, 4.6); ctx.stroke();
    ctx.restore();
    if (o.kaca) { // kaca pembesar dipegang di depan paruh
      ctx.save(); ctx.translate(140, -20); ctx.rotate(0.5); ctx.strokeStyle = "#5A4630"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-10, 40); ctx.lineTo(-40, 100); ctx.stroke();
      ctx.fillStyle = "rgba(200,230,255,0.35)"; ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.fill(); ctx.strokeStyle = "#2C2F33"; ctx.lineWidth = 8; ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(-8, -8, 26, 3.6, 4.4); ctx.stroke(); ctx.restore(); }
    ctx.restore(); };

  // ---------- cap stempel (ungu tinta, netral) ----------
  L.stempel = (ctx, s, x, y, l, t0, o = {}) => L31.cap(ctx, s, x, y, o.col || C.ungu, l, t0, Object.assign({ latar: "rgba(243,235,216,0.6)" }, o));

  // ---------- gembok, kunci, server ----------
  L.gembok = function (ctx, x, y, s, buka, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = "#6E7379"; ctx.lineWidth = 16; ctx.lineCap = "round"; ctx.save(); ctx.translate(36, -30); ctx.rotate(-clamp(buka) * 0.9); ctx.translate(-36, 0);
    ctx.beginPath(); ctx.moveTo(-36, 10 - clamp(buka) * 18); ctx.lineTo(-36, -30); ctx.arc(0, -30, 36, Math.PI, 0); ctx.lineTo(36, 0); ctx.stroke(); ctx.restore();
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(-56, -20, 120, 110); ctx.fillStyle = o.col || "#C9A15A"; ctx.beginPath(); ctx.roundRect(-62, -28, 124, 110, 14); ctx.fill();
    ctx.strokeStyle = C.pensil; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = "#3B3026"; ctx.beginPath(); ctx.arc(0, 16, 12, 0, TAU); ctx.fill(); ctx.fillRect(-5, 18, 10, 30);
    if (o.label) t(ctx, o.label, 0, 130, 30, { weight: 800, mono: true, color: C.pensil, align: "center" }); ctx.restore(); };
  L.kunci = function (ctx, x, y, s, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = "#E3B341"; ctx.strokeStyle = C.pensil; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(-40, 0, 26, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C.kertas; ctx.beginPath(); ctx.arc(-40, 0, 9, 0, TAU); ctx.fill(); ctx.fillStyle = "#E3B341"; ctx.fillRect(-16, -8, 80, 16); ctx.strokeRect(-16, -8, 80, 16);
    ctx.fillRect(40, 8, 10, 16); ctx.fillRect(56, 8, 8, 12); ctx.restore(); };
  L.server = function (ctx, x, y, s, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(-90, -130, 196, 270);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = "#4A4F57"; ctx.fillRect(-100, -140 + i * 66, 200, 58); ctx.strokeStyle = C.pensil; ctx.lineWidth = 3; ctx.strokeRect(-100, -140 + i * 66, 200, 58);
      ctx.fillStyle = Math.sin(tt * 4 + i * 1.7) > 0 ? "#7BD389" : "#2F5A3A"; ctx.beginPath(); ctx.arc(68, -111 + i * 66, 8, 0, TAU); ctx.fill(); ctx.fillStyle = "#6A7078"; ctx.fillRect(-80, -116 + i * 66, 100, 8); }
    if (o.label) t(ctx, o.label, 0, 170, 32, { weight: 800, color: C.pensil, align: "center" }); ctx.restore(); };

  // ---------- peta migrasi: kurva putus-putus dengan panah + burung kecil yang terbang di sepanjangnya ----------
  L.migrasi = function (ctx, x0, y0, x1, y1, u, tt, o = {}) { if (u <= 0.01) return; ctx.save(); const col = o.col || C.umber2, tinggi = o.tinggi == null ? 160 : o.tinggi;
    const cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - tinggi; const P = s => { const a = 1 - s; return [a * a * x0 + 2 * a * s * cx + s * s * x1, a * a * y0 + 2 * a * s * cy + s * s * y1]; };
    const e = clamp(u); ctx.setLineDash([16, 14]); ctx.lineDashOffset = -tt * 30; ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath();
    for (let i = 0; i <= 48; i++) { const [px, py] = P(e * i / 48); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.setLineDash([]);
    const [ax, ay] = P(e), [bx, by] = P(Math.max(0, e - 0.03)); const ang = Math.atan2(ay - by, ax - bx);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(ax + Math.cos(ang) * 22, ay + Math.sin(ang) * 22); ctx.lineTo(ax + Math.cos(ang + 2.5) * 20, ay + Math.sin(ang + 2.5) * 20); ctx.lineTo(ax + Math.cos(ang - 2.5) * 20, ay + Math.sin(ang - 2.5) * 20); ctx.fill();
    if (o.benda && u < 1.2) { const [mx, my] = P(clamp(u)); o.benda(mx, my); }
    if (o.label && u >= 1) { const [mx, my] = P(0.5); t(ctx, o.label, mx, my - 24, o.size || 34, { weight: 800, color: col, align: "center" }); }
    ctx.restore(); };

  // ---------- timbangan kertas ----------
  L.timbangan = function (ctx, x, y, s, miring, kiri, kanan, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = C.pensil; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, -200); ctx.lineTo(0, 200); ctx.moveTo(-120, 200); ctx.lineTo(120, 200); ctx.stroke();
    ctx.save(); ctx.translate(0, -180); ctx.rotate(miring); ctx.beginPath(); ctx.moveTo(-420, 0); ctx.lineTo(420, 0); ctx.stroke();
    [[-420, kiri], [420, kanan]].forEach(([px, isi]) => { ctx.save(); ctx.translate(px, 0); ctx.rotate(-miring); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-150, 160); ctx.moveTo(0, 0); ctx.lineTo(150, 160); ctx.stroke();
      ctx.fillStyle = C.kertas2; ctx.beginPath(); ctx.ellipse(0, 166, 170, 26, 0, 0, TAU); ctx.fill(); ctx.lineWidth = 4; ctx.stroke(); if (isi) isi(0, 150); ctx.restore(); });
    ctx.restore(); ctx.fillStyle = C.pensil; ctx.beginPath(); ctx.arc(0, -180, 14, 0, TAU); ctx.fill(); ctx.restore(); };

  // ---------- jendela generik (terang): explorer, editor ----------
  L.jendela = function (ctx, x, y, w, h, judul, o = {}) { L.bayang(ctx, x, y, w, h, 0.3); ctx.fillStyle = o.isi || "#FFFFFF"; ctx.fillRect(x, y, w, h);
    L31.layarBar(ctx, x, y, w, judul, { bar: o.bar || "#E9E4DA", judulCol: o.judulCol || C.tinta2 }); };
  // rows: [{nama, ket, ikon: "folder"|"file", at, hl}]
  L.explorer = function (ctx, x, y, w, h, path, rows, l, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    L.jendela(ctx, x, y, w, h, o.judul || "Explorer");
    ctx.fillStyle = "#F3F0EA"; ctx.fillRect(x + 16, y + 64, w - 32, 50); t(ctx, path, x + 34, y + 98, 26, { mono: true, weight: 600, color: C.tinta2, fit: w - 70 });
    const sz = o.size || 30, lh = sz * 1.8; rows.forEach((r, i) => { const p = r.at == null ? { a: 1, sp: 1 } : pop(l, r.at); if (p.a <= 0) return; const yy = y + 150 + i * lh;
      ctx.save(); ctx.globalAlpha *= p.a; if (r.hl) { ctx.fillStyle = D.hexA(r.hl, 0.25); ctx.fillRect(x + 12, yy - sz * 0.6, w - 24, lh * 0.95); ctx.fillStyle = r.hl; ctx.fillRect(x + 12, yy - sz * 0.6, 8, lh * 0.95); }
      if (r.ikon === "folder") { ctx.fillStyle = "#E3B341"; ctx.fillRect(x + 40, yy - sz * 0.3, sz * 1.1, sz * 0.8); ctx.fillRect(x + 40, yy - sz * 0.45, sz * 0.5, sz * 0.2); }
      else { ctx.fillStyle = "#AEB6BF"; ctx.fillRect(x + 44, yy - sz * 0.45, sz * 0.8, sz * 1.0); ctx.fillStyle = "#fff"; ctx.fillRect(x + 50, yy - sz * 0.2, sz * 0.5, 4); }
      t(ctx, r.nama, x + 40 + sz * 1.6, yy + sz * 0.38, sz, { mono: true, weight: r.hl ? 800 : 600, color: C.tinta, fit: w - 260 });
      if (r.ket) t(ctx, r.ket, x + w - 30, yy + sz * 0.38, sz * 0.8, { weight: 500, color: C.tinta2, align: "right" }); ctx.restore(); });
    ctx.restore(); };
  // baris kode dengan sorotan pencarian: lines [{s, hl, col}]
  L.editor = function (ctx, x, y, w, h, judul, lines, l, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    L.jendela(ctx, x, y, w, h, judul, { isi: "#1F2328", bar: "#2A2F36", judulCol: "#C9D1D9" });
    const sz = o.size || 28, lh = sz * 1.5; lines.forEach((ln, i) => { const yy = y + 100 + i * lh; if (yy > y + h - 20) return;
      if (ln.hl) { ctx.fillStyle = D.hexA(ln.hl, 0.25); ctx.fillRect(x + 8, yy - sz * 0.95, w - 16, lh); }
      t(ctx, String(i + 1 + (o.mulai || 0)), x + 50, yy, sz * 0.8, { mono: true, weight: 500, color: "#6E7681", align: "right" });
      t(ctx, ln.s, x + 80, yy, sz, { mono: true, weight: 500, color: ln.col || "#C9D1D9", fit: w - 110 }); });
    if (o.cari) { ctx.fillStyle = "#30363D"; ctx.fillRect(x + w - 430, y + 60, 410, 56); t(ctx, "Cari: " + o.cari.s, x + w - 410, y + 97, 26, { mono: true, weight: 600, color: "#E6EDF3", fit: 260 });
      t(ctx, o.cari.hasil, x + w - 40, y + 97, 24, { weight: 700, color: o.cari.col || "#7BD389", align: "right" }); }
    ctx.restore(); };

  // ---------- penghitung angka besar bergaya cap angka ----------
  L.hitung = function (ctx, n, x, y, size, l, t0, dur, o = {}) { const u = clamp((l - t0) / dur); if (l < t0) return; const v = Math.round(eout(u) * n);
    ctx.save(); ctx.globalAlpha *= clamp((l - t0) * 3); t(ctx, String(v), x, y, size, { weight: 900, color: o.col || C.umber2, align: o.align || "center", mono: true });
    if (o.ket) t(ctx, o.ket, x, y + size * 0.6, size * 0.32, { weight: 700, color: C.pensil2, align: o.align || "center", fit: o.fit || 640 }); ctx.restore(); };
  // judul halaman bergaya tulisan tangan di kiri atas
  L.kepala = function (ctx, s, l, t0, o = {}) { const u = ramp(l, t0 == null ? 0 : t0, 0.5); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u;
    t(ctx, s, o.x || 200, o.y || 250, o.size || 54, { weight: 800, color: C.pensil, fit: o.fit || 1500 });
    ctx.strokeStyle = C.umber; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath(); const x0 = o.x || 200, yy = (o.y || 250) + 18;
    ctx.font = `800 ${o.size || 54}px ${L19.SANS}`; const w = Math.min(o.fit || 1500, ctx.measureText(s).width) * eout(clamp((l - (t0 || 0)) / 0.6));
    ctx.moveTo(x0, yy); for (let xx = 0; xx <= w; xx += 30) ctx.lineTo(x0 + xx, yy + Math.sin(xx * 0.05) * 2.5); ctx.stroke(); ctx.restore(); };
})(typeof window !== "undefined" ? window : globalThis);
