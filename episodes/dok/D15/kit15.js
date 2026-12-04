/* D15 — "Kertas Aluminium": latar grafit gelap, aksen perak foil (gradasi + kilap bergerak + kerutan), stempel cek fakta
   (hijau zaitun = benar, kuning tembaga = sebagian, merah bata = dibesar-besarkan). Semua digambar dengan kode; tangkapan
   layar asli (esai X dan halaman sumber) berbingkai perak + label sumber. Zona isi: x 110..1810, y 150..880. */
(function (g) {
  const K = g.Kiko, D = K.dok, A = K.aset;
  const { clamp, lerp, eio, eout } = D;
  const W = 1920, HH = 1080, TAU = Math.PI * 2;
  const SANS = "'Inter Display', Inter, sans-serif", MONO = "'JetBrains Mono', 'DejaVu Sans Mono', monospace", SERIF = "Georgia, 'DejaVu Serif', serif";
  const C = {
    g0: "#121417", g1: "#16181B", g2: "#1F2226", g3: "#2A2E33", g4: "#3A3F45",
    p1: "#8E949B", p2: "#C9CDD2", p3: "#E6E8EA", p4: "#F7F8F9",
    ink: "#F2EFE9", ink2: "#A6ABB1", ink3: "#6E747B",
    hijau: "#8DB36A", hijau2: "#6F8F4E", kuning: "#D9A845", kuning2: "#B5872E", merah: "#D4593E", merah2: "#A9432E", biru: "#6FA3D2"
  };
  const L = K.d15 = { C, SANS, MONO, SERIF };
  // dorongan kamera pelan (1,0 -> 1,02 sepanjang beat) agar bidang yang diam tetap hidup; latar digambar tanpa zoom
  L.reg = (seg, S) => { K.SCENES["d15_b" + seg] = function (ctx, b, l, t, TL) { const f = S[b.id]; if (!f) return L.latar(ctx, t);
    if (b.noCam || b.id === "b7_99") return f(ctx, b, l, t, TL);
    const z = 1 + 0.02 * D.sm(l / Math.max(1, b.dur || 10)); const lt = L.latar; L.latar(ctx, t);
    L.latar = () => {}; ctx.save(); ctx.translate(960, 520); ctx.scale(z, z); ctx.translate(-960, -520);
    try { f(ctx, b, l, t, TL); } finally { ctx.restore(); L.latar = lt; } }; };
  L.ramp = (l, t0, d = 0.6) => eio((l - t0) / d);
  L.pop = (l, t0, d = 0.45) => { const u = (l - t0) / d; return { a: clamp(u * 1.6), sp: u <= 0 ? 0 : D.spring(u * d, 10, 0.5) }; };
  L.at = (b, s, fb = 0) => { try { return D.at(b, s); } catch (e) { (g.__missing = g.__missing || []).push("KATA:" + b.id + ":" + s); return fb; } };
  const ramp = L.ramp;

  // ---------- teks ----------
  L.t = function (ctx, s, x, y, size, o = {}) {
    if (o.a != null) { if (o.a <= 0.01) return 0; ctx.save(); ctx.globalAlpha *= o.a; const w = L.t(ctx, s, x, y, size, { ...o, a: null }); ctx.restore(); return w; }
    const fam = o.mono ? MONO : o.serif ? SERIF : SANS; let sz = size; ctx.font = `${o.weight || 600} ${sz}px ${fam}`;
    while (o.fit && sz > 18 && ctx.measureText(s).width > o.fit) { sz -= 2; ctx.font = `${o.weight || 600} ${sz}px ${fam}`; }
    if (o.ls != null) ctx.letterSpacing = o.ls + "px";
    ctx.fillStyle = o.color || C.ink; ctx.textAlign = o.align || "left"; ctx.textBaseline = o.base || "alphabetic"; ctx.fillText(s, x, y);
    const w = ctx.measureText(s).width; if (o.ls != null) ctx.letterSpacing = "0px"; return w;
  };
  L.wrap = function (ctx, s, size, maxW, o = {}) {
    ctx.font = `${o.weight || 600} ${size}px ${o.mono ? MONO : o.serif ? SERIF : SANS}`; const out = []; let cur = "";
    s.split(" ").forEach(w => { const tt = cur ? cur + " " + w : w; if (ctx.measureText(tt).width > maxW && cur) { out.push(cur); cur = w; } else cur = tt; }); if (cur) out.push(cur); return out;
  };
  L.para = function (ctx, s, x, y, size, maxW, o = {}) { const ls = L.wrap(ctx, s, size, maxW, o), lh = size * (o.lh || 1.3); ls.forEach((ln, i) => L.t(ctx, ln, x, y + i * lh, size, o)); return ls.length * lh; };

  // ---------- latar grafit: butiran halus, dua garis tepi tipis, kilap perak samar menyapu pelan ----------
  L.latar = function (ctx, t, o = {}) {
    D.vig = 0.3;
    const gr = ctx.createLinearGradient(0, 0, 0, HH); gr.addColorStop(0, C.g2); gr.addColorStop(1, C.g0);
    ctx.fillStyle = gr; ctx.fillRect(-40, -40, W + 80, HH + 80);
    // butiran (pola tetap, murah)
    const r = D.rng(15); ctx.fillStyle = "rgba(255,255,255,0.035)";
    for (let i = 0; i < 420; i++) { const x = r() * W, y = r() * HH; ctx.fillRect(x, y, 2, 2); }
    // kilap diagonal bergerak pelan
    if (o.kilap !== false) { const x = ((t * 60) % (W + 1200)) - 600; const k = ctx.createLinearGradient(x - 300, 0, x + 300, HH * 0.4);
      k.addColorStop(0, "rgba(230,232,234,0)"); k.addColorStop(0.5, "rgba(230,232,234,0.045)"); k.addColorStop(1, "rgba(230,232,234,0)"); ctx.fillStyle = k; ctx.fillRect(0, 0, W, HH); }
    // serpih foil melayang pelan (gerak latar halus)
    if (o.serpih !== false) { const r2 = D.rng(23); for (let i = 0; i < 26; i++) { const x0 = r2() * W, sp = 12 + r2() * 18, ph = r2() * 6.28, s = 5 + r2() * 9;
      const y = HH + 40 - ((t * sp + r2() * HH * 1.2) % (HH + 80)), x = x0 + Math.sin(t * 0.5 + ph) * 30;
      ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.6 + ph); ctx.fillStyle = `rgba(230,232,234,${0.08 + 0.08 * Math.sin(t * 1.3 + ph) ** 2})`;
      ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * 0.7, 0); ctx.lineTo(0, s * 0.8); ctx.lineTo(-s * 0.6, 0); ctx.closePath(); ctx.fill(); ctx.restore(); } }
    ctx.strokeStyle = "rgba(201,205,210,0.13)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(96, -40); ctx.lineTo(96, HH + 40); ctx.moveTo(W - 96, -40); ctx.lineTo(W - 96, HH + 40); ctx.stroke();
  };

  // ---------- perak foil ----------
  // isi gradien perak dengan kilap bergeser (t) untuk path yang sudah dibuat
  L.isiPerak = function (ctx, x0, y0, x1, y1, t, o = {}) {
    const s = ((t * (o.sp || 0.25)) % 1.6) - 0.3; const gr = ctx.createLinearGradient(x0, y0, x1, y1);
    gr.addColorStop(0, o.gelap ? C.p1 : C.p2); gr.addColorStop(clamp(s - 0.15), o.gelap ? C.p1 : C.p2); gr.addColorStop(clamp(s), C.p4); gr.addColorStop(clamp(s + 0.15), o.gelap ? C.p1 : C.p2); gr.addColorStop(1, C.p1);
    return gr;
  };
  // lembar foil berkerut: poligon dengan sisi bergerigi + segitiga kerutan bernuansa
  L.foil = function (ctx, x, y, w, h, t, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const r = D.rng(o.seed || 7);
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
    const pts = []; const n = 9;
    for (let i = 0; i <= n; i++) pts.push([-w / 2 + w * i / n, -h / 2 + (r() - 0.5) * 10]);
    for (let i = 0; i <= n; i++) pts.push([w / 2 + (r() - 0.5) * (o.sobek ? 26 : 8), -h / 2 + h * i / n]);
    for (let i = n; i >= 0; i--) pts.push([-w / 2 + w * i / n, h / 2 + (r() - 0.5) * 10]);
    for (let i = n; i >= 0; i--) pts.push([-w / 2 + (r() - 0.5) * 8, -h / 2 + h * i / n]);
    ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
    ctx.shadowColor = "rgba(0,0,0,0.5)"; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
    ctx.fillStyle = L.isiPerak(ctx, -w / 2, -h / 2, w / 2, h / 2, t, o); ctx.fill(); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    ctx.save(); ctx.clip();
    for (let i = 0; i < (o.kerut || 26); i++) { const cx = (r() - 0.5) * w, cy = (r() - 0.5) * h, s = 40 + r() * 120, an = r() * TAU;
      ctx.fillStyle = r() < 0.5 ? `rgba(255,255,255,${0.12 + r() * 0.2})` : `rgba(60,66,72,${0.08 + r() * 0.14})`;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(an) * s, cy + Math.sin(an) * s); ctx.lineTo(cx + Math.cos(an + 1.9) * s * 0.7, cy + Math.sin(an + 1.9) * s * 0.7); ctx.closePath(); ctx.fill(); }
    ctx.restore(); ctx.restore();
  };
  // gulungan foil (silinder perak + lembar terjulur)
  L.gulungan = function (ctx, x, y, w, t, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const rr = o.r || 70, jul = o.julur == null ? 160 : o.julur;
    ctx.save(); ctx.globalAlpha *= a;
    if (jul > 0) L.foil(ctx, x, y + rr + jul / 2 - 6, w * 0.96, jul, t, { seed: 3, kerut: 10 });
    const gr = ctx.createLinearGradient(0, y - rr, 0, y + rr); gr.addColorStop(0, C.p1); gr.addColorStop(0.35, C.p4); gr.addColorStop(0.6, C.p2); gr.addColorStop(1, C.g4);
    ctx.fillStyle = gr; ctx.shadowColor = "rgba(0,0,0,0.5)"; ctx.shadowBlur = 30; ctx.fillRect(x - w / 2, y - rr, w, rr * 2); ctx.shadowBlur = 0;
    ctx.fillStyle = C.p3; ctx.beginPath(); ctx.ellipse(x - w / 2, y, rr * 0.28, rr, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = C.g3; ctx.beginPath(); ctx.ellipse(x - w / 2, y, rr * 0.12, rr * 0.42, 0, 0, TAU); ctx.fill();
    const sx = x - w / 2 + ((t * 200) % (w + 200)) - 100; const k = ctx.createLinearGradient(sx - 80, 0, sx + 80, 0); k.addColorStop(0, "rgba(255,255,255,0)"); k.addColorStop(0.5, "rgba(255,255,255,0.35)"); k.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = k; ctx.fillRect(x - w / 2, y - rr, w, rr * 2);
    ctx.restore();
  };

  // ---------- panel/kartu ----------
  L.panel = function (ctx, x, y, w, h, o = {}) {
    ctx.save(); if (o.a != null) ctx.globalAlpha *= o.a;
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(x + 10, y + 12, w, h);
    ctx.fillStyle = o.isi || C.g2; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = o.garis || "rgba(201,205,210,0.45)"; ctx.lineWidth = o.lw || 2.5; ctx.strokeRect(x, y, w, h);
    if (o.aksen) { ctx.fillStyle = o.aksen; ctx.fillRect(x, y, w, 8); }
    ctx.restore();
  };
  // kartu bukti bernomor: tertutup (tanda tanya) atau terbuka (judul), opsional stempel
  L.kartuBukti = function (ctx, x, y, w, h, n, judul, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    if (o.sp != null) { const s = lerp(0.85, 1, o.sp); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-x - w / 2, -y - h / 2); }
    L.panel(ctx, x, y, w, h, { isi: C.g2, aksen: o.warna || C.p2 });
    L.t(ctx, String(n).padStart(2, "0"), x + 26, y + 62, 34, { mono: true, weight: 700, color: o.warna || C.p2 });
    if (judul && o.buka) L.para(ctx, judul, x + 26, y + 120, o.size || 36, w - 52, { weight: 700, color: C.ink, lh: 1.2 });
    else L.t(ctx, "?", x + w / 2, y + h * 0.66, 120, { weight: 800, color: C.p1, align: "center" });
    ctx.restore();
    if (o.stempel) L.stempel(ctx, o.stempel[0], x + w / 2, y + h - 70, o.stempel[1], o.stempelU == null ? 1 : o.stempelU, { size: o.stempelSize || 26, rot: -0.08 });
  };
  // stempel cek fakta (u = 0..1 animasi hentak)
  L.STEMPEL = { benar: C.hijau, sebagian: C.kuning, merah: C.merah };
  L.stempel = function (ctx, s, x, y, warna, u, o = {}) {
    if (u <= 0) return; const col = L.STEMPEL[warna] || warna; const sp = D.spring(u * 0.45, 10, 0.5);
    ctx.save(); ctx.globalAlpha *= clamp(u * 2.5); ctx.translate(x, y); ctx.rotate(o.rot == null ? -0.1 : o.rot); const sc = lerp(1.6, 1, clamp(sp)); ctx.scale(sc, sc);
    const sz = o.size || 50; ctx.font = `800 ${sz}px ${MONO}`; const lines = s.split("\n"); const tw = Math.max(...lines.map(x => ctx.measureText(x).width)) + sz * 1.0, th = sz * (1.25 * lines.length + 0.55);
    ctx.fillStyle = D.hexA(col, 0.14); ctx.fillRect(-tw / 2, -th / 2, tw, th);
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(4, sz * 0.1); ctx.strokeRect(-tw / 2, -th / 2, tw, th); ctx.lineWidth = 2; ctx.strokeRect(-tw / 2 + 8, -th / 2 + 8, tw - 16, th - 16);
    lines.forEach((ln, i) => L.t(ctx, ln, 0, -th / 2 + sz * 0.95 + i * sz * 1.25 + sz * 0.1, sz, { mono: true, weight: 800, color: col, align: "center" }));
    ctx.restore();
  };

  // ---------- tangkapan layar asli ----------
  const img = L.img = k => { const im = A && A.img[k]; return im && im.complete && im.naturalWidth ? im : null; };
  L.foto = function (ctx, k, x, y, w, o = {}) {
    const im = img(k), a = o.a == null ? 1 : o.a; if (a <= 0.01) return null;
    const src = o.src || (im ? [0, 0, im.naturalWidth, im.naturalHeight] : [0, 0, 16, 9]); const h = o.h || w * src[3] / src[2];
    ctx.save(); ctx.globalAlpha *= a;
    if (o.sp != null) { const s = lerp(0.94, 1, o.sp); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-x - w / 2, -y - h / 2); }
    ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.fillRect(x + 14, y + 16, w, h);
    ctx.fillStyle = "#fff"; ctx.fillRect(x, y, w, h);
    if (im) ctx.drawImage(im, src[0], src[1], src[2], src[3], x, y, w, h);
    ctx.strokeStyle = C.p2; ctx.lineWidth = 4; ctx.strokeRect(x - 2, y - 2, w + 4, h + 4);
    (o.sorot || []).forEach(r => { const ha = r.a == null ? 1 : r.a; if (ha <= 0.01) return; const sx = w / src[2], sy = h / src[3];
      const rx = x + (r.x - src[0]) * sx, ry = y + (r.y - src[1]) * sy, rw = r.w * sx, rh = r.h * sy;
      ctx.save(); ctx.globalAlpha *= ha; ctx.fillStyle = D.hexA(r.col || "#F2C94C", 0.28); ctx.fillRect(rx, ry, rw * clamp(ha * 1.5), rh); ctx.strokeStyle = r.col || C.merah; ctx.lineWidth = 5; ctx.strokeRect(rx, ry, rw, rh); ctx.restore(); });
    ctx.restore();
    if (o.sumber) L.sumber(ctx, o.sumber, o.sumberA == null ? a : o.sumberA);
    return { x, y, w, h };
  };
  L.sumber = (ctx, s, a = 1) => D.post(c => { if (a <= 0.01) return; c.save(); c.globalAlpha *= a;
    c.font = `500 30px ${MONO}`; const w = c.measureText("Sumber: " + s).width + 36; c.fillStyle = "rgba(18,20,23,0.9)"; c.fillRect(110, 842, w, 50);
    c.strokeStyle = "rgba(201,205,210,0.35)"; c.lineWidth = 2; c.strokeRect(110, 842, w, 50);
    L.t(c, "Sumber: " + s, 128, 877, 30, { mono: true, weight: 500, color: C.ink2 }); c.restore(); });
  L.judul = function (ctx, s, l, t0, o = {}) {
    const u = ramp(l, t0, 0.5); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.translate(0, (1 - u) * 16);
    if (o.kecil) L.t(ctx, o.kecil, o.x || 130, (o.y || 190) - 66, 32, { mono: true, weight: 700, color: o.aksen || C.p2, ls: 3, align: o.align || "left" });
    L.t(ctx, s, o.x || 130, o.y || 190, o.size || 64, { weight: 800, color: o.col || C.ink, fit: o.fit || 1660, align: o.align || "left" }); ctx.restore();
  };
  L.angka = function (ctx, s, x, y, size, col, l, t0, o = {}) { const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); const sc = lerp(0.7, 1, p.sp); ctx.scale(sc, sc);
    L.t(ctx, s, 0, 0, size, { mono: o.mono !== false, weight: 800, color: col, align: o.align || "center" }); ctx.restore(); };
  L.fmt = n => Math.round(n).toLocaleString("id-ID");
  // pita teks besar (pertanyaan / PIKIRKAN DULU)
  L.pikir = function (ctx, l, t0, o = {}) { const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a;
    const y = o.y || 170; ctx.fillStyle = C.kuning; ctx.fillRect(960 - 300, y - 54, 600, 76); L.t(ctx, "PIKIRKAN DULU", 960, y, 46, { mono: true, weight: 800, color: C.g0, align: "center", ls: 4 });
    if (o.detik != null) { const u = clamp((l - t0 - (o.mulai || 0)) / o.detik); ctx.fillStyle = C.g0; ctx.fillRect(960 - 300, y + 14, 600 * (1 - u), 8); }
    ctx.restore(); };

  // ---------- lembar kerja generik ----------
  // u = kemajuan isi (0..1); kolom A..F, 12 baris; rumus muncul di bilah atas; pivot opsional
  L.lembar = function (ctx, x, y, w, h, u, t, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(x + 14, y + 16, w, h);
    ctx.fillStyle = "#FBFBFA"; ctx.fillRect(x, y, w, h);
    // pita menu
    ctx.fillStyle = "#2F6B47"; ctx.fillRect(x, y, w, 44); L.t(ctx, "Lembar Kerja · penjualan_kantin", x + 20, y + 30, 24, { weight: 700, color: "#fff" });
    ["Beranda", "Sisipkan", "Rumus", "Data", "Tinjau"].forEach((s, i) => L.t(ctx, s, x + 24 + i * 120, y + 76, 20, { weight: 600, color: i === 2 ? "#2F6B47" : "#555" }));
    ctx.fillStyle = "#E9ECEA"; ctx.fillRect(x, y + 90, w, 40); ctx.strokeStyle = "#C9CFCB"; ctx.lineWidth = 1; ctx.strokeRect(x, y + 90, w, 40);
    L.t(ctx, "fx", x + 16, y + 117, 20, { mono: true, weight: 700, color: "#777" });
    const rumus = o.rumus || "=SUM(D2:D11)"; const ur = clamp((u - 0.45) / 0.2);
    L.t(ctx, rumus.slice(0, Math.floor(rumus.length * ur)), x + 56, y + 117, 22, { mono: true, weight: 600, color: "#222" });
    const gx = x + 50, gy = y + 136, cols = 6, rows = 11, cw = (w - 60) / cols, rh = (h - 146) / (rows + 1);
    ctx.fillStyle = "#EEF0EF"; ctx.fillRect(x, gy, w, rh); ctx.fillRect(x, gy, 50, h - 136);
    ctx.strokeStyle = "#D5DAD7";
    for (let c = 0; c <= cols; c++) { ctx.beginPath(); ctx.moveTo(gx + c * cw, gy); ctx.lineTo(gx + c * cw, y + h); ctx.stroke(); if (c < cols) L.t(ctx, "ABCDEF"[c], gx + c * cw + cw / 2, gy + rh * 0.72, 18, { weight: 700, color: "#777", align: "center" }); }
    for (let r = 0; r <= rows; r++) { ctx.beginPath(); ctx.moveTo(x, gy + r * rh + rh); ctx.lineTo(x + w, gy + r * rh + rh); ctx.stroke(); if (r < rows) L.t(ctx, String(r + 1), x + 25, gy + (r + 1) * rh + rh * 0.7, 16, { weight: 600, color: "#888", align: "center" }); }
    const H = ["Tanggal", "Menu", "Porsi", "Rupiah", "", ""]; const M = ["Nasi goreng", "Mi ayam", "Es teh", "Bakso", "Soto", "Gorengan", "Nasi pecel", "Es jeruk", "Roti bakar"]; const r = D.rng(4);
    const sel = rows * cols, nOn = Math.floor(sel * clamp(u / 0.45));
    for (let rr = 0; rr < rows; rr++) for (let c = 0; c < 4; c++) { const k = rr * cols + c; if (k >= nOn) continue; let s = "";
      if (rr === 0) s = H[c]; else if (rr < 10) s = c === 0 ? `${rr + 1} Des` : c === 1 ? M[rr - 1] : c === 2 ? String(5 + Math.floor(r() * 30)) : L.fmt((5 + Math.floor(r() * 30)) * 8000); else if (c === 2) s = "TOTAL";
      if (rr === 10 && c === 3 && ur >= 1) s = "1.792.000";
      L.t(ctx, s, gx + c * cw + 10, gy + (rr + 1) * rh + rh * 0.68, 18, { weight: rr === 0 || rr === 10 ? 800 : 500, color: rr === 10 && c === 3 ? "#2F6B47" : "#222", fit: cw - 16 }); }
    // pivot table kecil
    const up = clamp((u - 0.7) / 0.3);
    if (up > 0 && o.pivot !== false) { const px = gx + 4 * cw + 6, py = gy + rh * 1.3, pw = cw * 2 - 14, ph = rh * 6.5; ctx.save(); ctx.globalAlpha *= up;
      ctx.fillStyle = "#E7F1EA"; ctx.fillRect(px, py, pw, ph); ctx.strokeStyle = "#2F6B47"; ctx.lineWidth = 2; ctx.strokeRect(px, py, pw, ph);
      L.t(ctx, "Pivot: porsi per menu", px + 10, py + 26, 16, { weight: 800, color: "#2F6B47", fit: pw - 20 });
      for (let i = 0; i < 5; i++) { const bw = (pw - 30) * (0.35 + 0.6 * ((i * 37) % 10) / 10) * up; ctx.fillStyle = "#4E8C62"; ctx.fillRect(px + 12, py + 44 + i * (ph - 56) / 5, bw, (ph - 56) / 5 - 8); }
      ctx.restore(); }
    ctx.restore();
  };

  // ---------- jendela aplikasi generik ----------
  L.jendela = function (ctx, x, y, w, h, judul, jenis, t, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    if (o.sp != null) { const s = lerp(0.8, 1, o.sp); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-x - w / 2, -y - h / 2); }
    ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(x + 10, y + 12, w, h);
    ctx.fillStyle = "#24272B"; ctx.fillRect(x, y, w, h); ctx.fillStyle = "#33373C"; ctx.fillRect(x, y, w, 34);
    ["#D4593E", "#D9A845", "#8DB36A"].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 20 + i * 22, y + 17, 7, 0, TAU); ctx.fill(); });
    L.t(ctx, judul, x + w / 2, y + 24, 18, { weight: 700, color: C.ink2, align: "center", fit: w - 100 });
    const cx = x + 10, cy = y + 44, cw = w - 20, ch = h - 54; ctx.fillStyle = "#1A1C1F"; ctx.fillRect(cx, cy, cw, ch);
    ctx.save(); ctx.beginPath(); ctx.rect(cx, cy, cw, ch); ctx.clip();
    if (jenis === "foto") { ctx.fillStyle = "#2B2F34"; ctx.fillRect(cx, cy, 34, ch); for (let i = 0; i < 6; i++) { ctx.fillStyle = C.p1; ctx.fillRect(cx + 8, cy + 10 + i * 30, 18, 18); }
      const gr = ctx.createLinearGradient(0, cy, 0, cy + ch); gr.addColorStop(0, "#6FA3D2"); gr.addColorStop(0.6, "#D9A845"); gr.addColorStop(1, "#3E5B3A"); ctx.fillStyle = gr; ctx.fillRect(cx + 50, cy + 14, cw - 70, ch - 28);
      ctx.fillStyle = "#2E4A2C"; ctx.beginPath(); ctx.moveTo(cx + 50, cy + ch - 14); ctx.lineTo(cx + 50 + (cw - 70) * 0.4, cy + ch * 0.45); ctx.lineTo(cx + cw - 20, cy + ch - 14); ctx.fill(); }
    else if (jenis === "vektor") { ctx.strokeStyle = C.biru; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx + 40, cy + ch - 30); ctx.bezierCurveTo(cx + cw * 0.3, cy + 10, cx + cw * 0.6, cy + ch, cx + cw - 40, cy + 30); ctx.stroke();
      [[cx + 40, cy + ch - 30], [cx + cw * 0.5, cy + ch * 0.5], [cx + cw - 40, cy + 30]].forEach(p => { ctx.fillStyle = "#fff"; ctx.fillRect(p[0] - 6, p[1] - 6, 12, 12); }); }
    else if (jenis === "video") { ctx.fillStyle = "#3A3F45"; ctx.fillRect(cx + 20, cy + 14, cw - 40, ch * 0.5); for (let i = 0; i < 3; i++) { ctx.fillStyle = ["#6FA3D2", "#8DB36A", "#D9A845"][i]; ctx.fillRect(cx + 20 + i * 30, cy + ch * 0.62 + i * 18, cw * 0.5, 14); } }
    else if (jenis === "pdf") { ctx.fillStyle = "#fff"; ctx.fillRect(cx + cw * 0.25, cy + 10, cw * 0.5, ch - 20); for (let i = 0; i < 7; i++) { ctx.fillStyle = "#BBB"; ctx.fillRect(cx + cw * 0.3, cy + 26 + i * 16, cw * 0.4 * (i % 3 ? 1 : 0.6), 6); } }
    else if (jenis === "efek") { for (let i = 0; i < 5; i++) { ctx.strokeStyle = `hsl(${30 + i * 50},60%,60%)`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx + cw / 2, cy + ch / 2, 12 + i * 14 + Math.sin(t * 2 + i) * 4, 0, TAU); ctx.stroke(); } }
    else if (jenis === "tata") { ctx.fillStyle = "#fff"; ctx.fillRect(cx + 20, cy + 10, cw * 0.42, ch - 20); ctx.fillRect(cx + cw * 0.52, cy + 10, cw * 0.42, ch - 20); ctx.fillStyle = "#D4593E"; ctx.fillRect(cx + 30, cy + 20, cw * 0.38, ch * 0.3); }
    else if (jenis === "lensa") { for (let i = 0; i < 6; i++) { ctx.fillStyle = `hsl(${200 + i * 20},40%,${40 + i * 5}%)`; ctx.fillRect(cx + 10 + (i % 3) * (cw - 20) / 3, cy + 10 + Math.floor(i / 3) * (ch - 20) / 2, (cw - 20) / 3 - 8, (ch - 20) / 2 - 8); } }
    ctx.restore(); ctx.restore();
  };

  // ---------- grafik garis (data asli) ----------
  // pts [[x(tahun), y]], kotak [x,y,w,h], rentang {x0,x1,y0,y1}; u = kemajuan gambar
  L.grafik = function (ctx, pts, box, rg, u, o = {}) {
    const [bx, by, bw, bh] = box, X = v => bx + (v - rg.x0) / (rg.x1 - rg.x0) * bw, Y = v => by + bh - (v - rg.y0) / (rg.y1 - rg.y0) * bh;
    ctx.save(); ctx.strokeStyle = "rgba(201,205,210,0.14)"; ctx.lineWidth = 1.5;
    (o.yTick || []).forEach(v => { ctx.beginPath(); ctx.moveTo(bx, Y(v)); ctx.lineTo(bx + bw, Y(v)); ctx.stroke(); L.t(ctx, o.yFmt ? o.yFmt(v) : String(v), bx - 16, Y(v) + 10, 26, { mono: true, weight: 500, color: C.ink3, align: "right" }); });
    (o.xTick || []).forEach(v => L.t(ctx, String(v), X(v), by + bh + 42, 26, { mono: true, weight: 600, color: C.ink2, align: "center" }));
    const n = pts.length, m = (n - 1) * clamp(u); ctx.strokeStyle = o.col || C.p3; ctx.lineWidth = 6; ctx.lineJoin = "round"; ctx.lineCap = "round";
    ctx.shadowColor = o.col || C.p3; ctx.shadowBlur = 14; ctx.beginPath();
    for (let i = 0; i <= Math.floor(m); i++) { const p = pts[i]; i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1])); }
    if (m < n - 1) { const i = Math.floor(m), f = m - i, p = pts[i], q = pts[i + 1]; ctx.lineTo(X(lerp(p[0], q[0], f)), Y(lerp(p[1], q[1], f))); }
    ctx.stroke(); ctx.shadowBlur = 0;
    for (let i = 0; i <= Math.floor(m); i++) { const p = pts[i]; ctx.fillStyle = C.p4; ctx.beginPath(); ctx.arc(X(p[0]), Y(p[1]), 6, 0, TAU); ctx.fill(); }
    ctx.restore(); return { X, Y };
  };

  // ---------- meter bintang (skala SIG 0,5 .. 5,5) ----------
  L.meter = function (ctx, cx, cy, r, nilai, u, o = {}) {
    const a0 = Math.PI, a1 = TAU, A_ = v => a0 + (v - 0.5) / 5 * (a1 - a0);
    ctx.save(); ctx.lineCap = "round";
    ctx.strokeStyle = C.g4; ctx.lineWidth = 34; ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1); ctx.stroke();
    [[0.5, 2, C.merah], [2, 3, C.kuning], [3, 5.5, C.hijau]].forEach(([p, q, c]) => { ctx.strokeStyle = D.hexA(c, 0.55); ctx.lineWidth = 34; ctx.lineCap = "butt"; ctx.beginPath(); ctx.arc(cx, cy, r, A_(p), A_(q)); ctx.stroke(); });
    for (let v = 1; v <= 5; v++) { const an = A_(v); L.t(ctx, String(v), cx + Math.cos(an) * (r + 52), cy + Math.sin(an) * (r + 52) + 12, 30, { mono: true, weight: 700, color: C.ink2, align: "center" }); }
    // garis rata-rata pasar 3
    if (o.rata !== false) { const an = A_(3); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * (r - 60), cy + Math.sin(an) * (r - 60)); ctx.lineTo(cx + Math.cos(an) * (r + 24), cy + Math.sin(an) * (r + 24)); ctx.stroke(); ctx.setLineDash([]); }
    const v = lerp(0.5, nilai, eout(clamp(u))), an = A_(v);
    ctx.strokeStyle = C.p4; ctx.lineWidth = 10; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(an) * (r - 30), cy + Math.sin(an) * (r - 30)); ctx.stroke();
    ctx.fillStyle = C.p2; ctx.beginPath(); ctx.arc(cx, cy, 22, 0, TAU); ctx.fill();
    L.t(ctx, v.toFixed(1).replace(".", ","), cx, cy + 110, 96, { mono: true, weight: 800, color: v < 2 ? C.merah : v < 3 ? C.kuning : C.hijau, align: "center" });
    ctx.restore();
  };

  // ---------- kursi kantor (ikon) ----------
  L.kursi = function (ctx, x, y, s, nyala, o = {}) {
    ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a; const col = nyala ? C.p2 : C.g4;
    ctx.fillStyle = col; ctx.fillRect(x - s * 0.35, y - s * 0.9, s * 0.7, s * 0.55); ctx.fillRect(x - s * 0.4, y - s * 0.3, s * 0.8, s * 0.16);
    ctx.fillRect(x - s * 0.04, y - s * 0.14, s * 0.08, s * 0.3); ctx.fillRect(x - s * 0.3, y + s * 0.14, s * 0.6, s * 0.06);
    if (nyala) { ctx.fillStyle = C.kuning; ctx.shadowColor = C.kuning; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(x, y - s * 1.08, s * 0.08, 0, TAU); ctx.fill(); }
    ctx.restore();
  };
  // robot agen kecil generik
  L.agen = function (ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a; const bob = Math.sin(t * 3 + x) * s * 0.05;
    ctx.fillStyle = C.p2; ctx.fillRect(x - s * 0.4, y - s * 0.9 + bob, s * 0.8, s * 0.6); ctx.fillStyle = C.g1; ctx.fillRect(x - s * 0.28, y - s * 0.78 + bob, s * 0.56, s * 0.3);
    ctx.fillStyle = C.hijau; ctx.fillRect(x - s * 0.2, y - s * 0.68 + bob, s * 0.1, s * 0.1); ctx.fillRect(x + s * 0.1, y - s * 0.68 + bob, s * 0.1, s * 0.1);
    ctx.fillStyle = C.p1; ctx.fillRect(x - s * 0.3, y - s * 0.26 + bob, s * 0.6, s * 0.36); ctx.fillRect(x - s * 0.02, y - s * 1.05 + bob, s * 0.04, s * 0.15);
    ctx.restore();
  };
  // orang siluet generik (tanpa ciri)
  L.orang = function (ctx, x, y, s, col, o = {}) {
    ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a; ctx.fillStyle = col || C.p1;
    ctx.beginPath(); ctx.arc(x, y - s * 0.78, s * 0.18, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - s * 0.3, y); ctx.quadraticCurveTo(x - s * 0.32, y - s * 0.56, x, y - s * 0.56); ctx.quadraticCurveTo(x + s * 0.32, y - s * 0.56, x + s * 0.3, y); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  // label harga
  L.label = function (ctx, s, x, y, sz, col, o = {}) {
    ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a; ctx.font = `800 ${sz}px ${MONO}`; const w = ctx.measureText(s).width + sz * 1.2, h = sz * 1.6;
    ctx.translate(x, y); ctx.rotate(o.rot || 0);
    ctx.fillStyle = col || C.p3; ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2 - h * 0.3, -h / 2); ctx.lineTo(w / 2, 0); ctx.lineTo(w / 2 - h * 0.3, h / 2); ctx.lineTo(-w / 2, h / 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.g1; ctx.beginPath(); ctx.arc(w / 2 - h * 0.45, 0, sz * 0.12, 0, TAU); ctx.fill();
    L.t(ctx, s, -h * 0.15, sz * 0.36, sz, { mono: true, weight: 800, color: C.g0, align: "center" }); ctx.restore();
  };

  // Short vertikal: latar grafit dan aksen perak
  if (g.location && /\/short\//.test(g.location.pathname) && D.P) { D.P.bg0 = C.g0; D.P.bg1 = C.g2; D.P.amber = C.kuning; D.P.kotak = "rgba(22,24,27,0.92)"; D.P.panel = C.g2; D.P.violet = C.p2;
    D.ctaArt = function (ctx, x, y, t) { L.gulungan(ctx, x, y - 40, 300, t, { r: 60, julur: 110 }); }; }
})(typeof window !== "undefined" ? window : globalThis);
