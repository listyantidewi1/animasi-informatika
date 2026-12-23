/* D32 — "Layar tancap malam": perangkat gambar baru khusus video uji Claude Opus 5.6 vs Opus 5.5 vs Gemini Helium.
   Dunia: lapangan kampung pada malam hari, langit biru tua berbintang, siluet atap rumah dan pohon kelapa, untaian bohlam kuning,
   layar kain putih bertiang bambu yang sedikit bergelombang, sorot proyektor dari belakang penonton, deretan kursi plastik,
   gerobak gorengan dengan lampu petromaks, spanduk kain untuk judul adegan, papan skor kayu dengan pelat angka seng,
   kartu nilai juri bergagang bambu, dan karcis layar tancap untuk kartu bab. Tanpa logo merek.
   Hanya helper teks (t, wrap, ramp, pop) yang diambil dari ../D19/kit19.js. Zona isi aman: x 110..1810, y 130..880. */
(function (g) {
  const K = g.Kiko, D = K.dok, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const SANS = L19.SANS, MONO = L19.MONO;
  const C = {
    langit0: "#070B1A", langit1: "#121A36", langit2: "#22305A", siluet: "#05070F", siluet2: "#0B1020", rumput: "#101C16", rumput2: "#18291F",
    kain: "#F1EEE6", kain2: "#D9D4C8", bambu: "#B58E4E", bambu2: "#7E6033", bohlam: "#FFD27A", sorot: "#FFF3D6",
    krem: "#F7F0E3", krem2: "#C9BFAE", tinta: "#1E2230", tinta2: "#5B5E6B", merah: "#C8322B", kayu: "#6B4A2E", kayu2: "#4A3220", seng: "#D8DCE0",
    o56: "#F08A3C", o55: "#D9B26A", hel: "#55A9EE", benar: "#3FB07A", salah: "#E0584A", panel: "rgba(10,14,28,0.86)"
  };
  const L = K.d32 = { C, SANS, MONO };
  const ramp = L.ramp = L19.ramp, pop = L.pop = L19.pop;
  const t = L.t = (ctx, s, x, y, size, o = {}) => L19.t(ctx, s, x, y, size, Object.assign({ color: C.krem }, o));
  L.wrap = L19.wrap;
  L.para = function (ctx, s, x, y, size, maxW, o = {}) { const ls = L19.wrap(ctx, s, size, maxW, o), lh = size * (o.lh || 1.3);
    ls.forEach((ln, i) => t(ctx, ln, x, y + i * lh, size, o)); return ls.length * lh; };
  L.at = (b, s, d) => { let v; try { v = D.at(b, s); } catch (e) { v = null; } return v == null || isNaN(v) ? d : v; };
  L.reg = (seg, S) => { K.SCENES["d32_b" + seg] = function (ctx, b, l, tt, TL) { D.vig = 0.38; const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.latar(ctx, tt); }; };
  L.MODEL = { o56: ["Opus 5.6", C.o56, "Claude Code · langganan"], o55: ["Opus 5.5", C.o55, "Claude Code · langganan"], hel: ["Gemini Helium", C.hel, "Antigravity · langganan"] };
  const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(3232);

  // ---------- latar: langit, bintang, siluet kampung, untaian bohlam, lapangan ----------
  const BINTANG = Array.from({ length: 140 }, () => [rnd() * W, rnd() * 560, rnd() * 1.8 + 0.6, rnd() * TAU, rnd() * 0.6 + 0.4]);
  const ATAP = (() => { const a = []; let x = -60; while (x < W + 80) { const w = 150 + rnd() * 170, h = 70 + rnd() * 90; a.push([x, w, h, rnd() < 0.45]); x += w - 10; } return a; })();
  const KELAPA = [[150, 330, 1], [420, 300, -1], [1530, 290, 1], [1800, 340, -1]];
  L.latar = function (ctx, tt, o = {}) {
    const gr = ctx.createLinearGradient(0, 0, 0, HH); gr.addColorStop(0, C.langit0); gr.addColorStop(0.55, C.langit1); gr.addColorStop(0.75, C.langit2); gr.addColorStop(1, C.langit1);
    ctx.fillStyle = gr; ctx.fillRect(-40, -40, W + 80, HH + 80);
    BINTANG.forEach(([x, y, r, ph, k]) => { ctx.fillStyle = `rgba(255,248,230,${(0.35 + 0.35 * Math.sin(tt * 1.3 + ph)) * k})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); });
    // bulan sabit
    if (o.bulan !== false) { D.glow(ctx, 1660, 150, 140, "#FFF3D6", 0.18); ctx.fillStyle = "#FFF3D6"; ctx.beginPath(); ctx.arc(1660, 150, 44, 0, TAU); ctx.fill();
      ctx.fillStyle = C.langit0; ctx.beginPath(); ctx.arc(1680, 138, 40, 0, TAU); ctx.fill(); }
    // pohon kelapa
    KELAPA.forEach(([x, h, d]) => { ctx.strokeStyle = C.siluet2; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(x, 760); ctx.quadraticCurveTo(x + d * 40, 760 - h * 0.6, x + d * 20, 760 - h); ctx.stroke();
      const tx = x + d * 20, ty = 760 - h; ctx.fillStyle = C.siluet2; for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.48 + Math.sin(tt * 0.8 + i) * 0.03; ctx.save(); ctx.translate(tx, ty); ctx.rotate(a);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(70, -26, 140, 18); ctx.quadraticCurveTo(70, -6, 0, 6); ctx.fill(); ctx.restore(); } });
    // atap rumah
    ctx.fillStyle = C.siluet; ATAP.forEach(([x, w, h, jendela]) => { const y = 760 - h; ctx.beginPath(); ctx.moveTo(x, 770); ctx.lineTo(x, y + 30); ctx.lineTo(x + w / 2, y - 20); ctx.lineTo(x + w, y + 30); ctx.lineTo(x + w, 770); ctx.fill(); });
    ATAP.forEach(([x, w, h, jendela], i) => { if (!jendela) return; const y = 760 - h; ctx.fillStyle = `rgba(255,200,110,${0.5 + 0.1 * Math.sin(tt + i)})`; ctx.fillRect(x + w * 0.35, y + 60, 26, 30); });
    // untaian bohlam
    if (o.bohlam !== false) { ctx.strokeStyle = "rgba(20,20,20,0.9)"; ctx.lineWidth = 2; ctx.beginPath();
      for (let x = -20; x <= W + 20; x += 20) { const y = 120 + 40 * Math.cos((x / W) * TAU * 1.5) ** 2; x === -20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
      for (let x = 40; x <= W; x += 120) { const y = 120 + 40 * Math.cos((x / W) * TAU * 1.5) ** 2 + 8, k = 0.7 + 0.3 * Math.sin(tt * 2 + x);
        D.glow(ctx, x, y, 46, C.bohlam, 0.5 * k); ctx.fillStyle = C.bohlam; ctx.beginPath(); ctx.arc(x, y, 7, 0, TAU); ctx.fill(); } }
    // lapangan
    const gl = ctx.createLinearGradient(0, 760, 0, HH); gl.addColorStop(0, C.rumput2); gl.addColorStop(1, C.rumput); ctx.fillStyle = gl; ctx.fillRect(-40, 760, W + 80, HH - 720);
    if (o.gelap) { ctx.fillStyle = `rgba(4,6,14,${o.gelap})`; ctx.fillRect(-40, -40, W + 80, HH + 80); }
  };

  // ---------- layar kain bertiang bambu; isi(x,y,w,h) digambar di dalam kain (terpotong) ----------
  L.layar = function (ctx, x, y, w, h, tt, isi, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    // tiang bambu dan tali
    [[x - 34, 1], [x + w + 14, -1]].forEach(([bx, d]) => { ctx.fillStyle = C.bambu2; ctx.fillRect(bx, y - 60, 20, h + 260);
      ctx.fillStyle = C.bambu; ctx.fillRect(bx + 3, y - 60, 8, h + 260); ctx.fillStyle = C.bambu2; for (let k = 0; k < 6; k++) ctx.fillRect(bx - 2, y - 20 + k * ((h + 200) / 6), 24, 6);
      ctx.strokeStyle = "rgba(210,190,150,0.5)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx + 10, y - 50); ctx.lineTo(bx + 10 - d * 140, y + h + 200); ctx.stroke(); });
    // kain
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(x + 10, y + 12, w, h);
    ctx.fillStyle = o.warna || C.kain; ctx.fillRect(x, y, w, h);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    if (isi) isi(x, y, w, h);
    // gelombang kain: pita terang-gelap vertikal yang bergeser pelan
    for (let i = 0; i < 9; i++) { const px = x + ((i / 9 + Math.sin(tt * 0.35 + i) * 0.01) * w), ww = w / 9;
      const gg = ctx.createLinearGradient(px, 0, px + ww, 0); gg.addColorStop(0, "rgba(0,0,0,0)"); gg.addColorStop(0.5, `rgba(0,0,0,${0.05 + 0.03 * Math.sin(tt * 0.6 + i * 1.7)})`); gg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = gg; ctx.fillRect(px, y, ww, h); }
    const vg = ctx.createRadialGradient(x + w / 2, y + h / 2, h * 0.2, x + w / 2, y + h / 2, w * 0.75); vg.addColorStop(0, "rgba(255,243,214,0.05)"); vg.addColorStop(1, "rgba(0,0,0,0.28)");
    ctx.fillStyle = vg; ctx.fillRect(x, y, w, h); ctx.restore();
    // keliman kain dan tali pengikat
    ctx.fillStyle = C.kain2; ctx.fillRect(x, y - 8, w, 10); ctx.fillRect(x, y + h - 2, w, 10);
    for (let k = 0; k <= 6; k++) { ctx.fillStyle = "#8C7A5A"; ctx.beginPath(); ctx.arc(x + k * (w / 6), y - 3, 5, 0, TAU); ctx.fill(); }
    ctx.restore();
  };
  // sorot proyektor dari bawah ke layar, dengan debu beterbangan
  L.sorot = function (ctx, x, y, w, h, tt, a = 1) { if (a <= 0.01) return; const px = x + w / 2, py = HH + 60; ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = "lighter";
    const gg = ctx.createLinearGradient(px, py, px, y); gg.addColorStop(0, "rgba(255,243,214,0.16)"); gg.addColorStop(1, "rgba(255,243,214,0.02)");
    ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(px - 30, py); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(px + 30, py); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 40; i++) { const u = ((i * 0.137 + tt * 0.03) % 1), sx = lerp(px, x + ((i * 53) % 100) / 100 * w, u), sy = lerp(py, y + h, u) + Math.sin(tt + i) * 6;
      ctx.fillStyle = `rgba(255,243,214,${0.25 * (1 - u)})`; ctx.beginPath(); ctx.arc(sx, sy, 1.6, 0, TAU); ctx.fill(); }
    ctx.restore(); };

  // ---------- penonton: kursi plastik dan kepala di depan (siluet berbingkai cahaya layar) ----------
  const KURSI = Array.from({ length: 13 }, (_, i) => [i * 160 - 40 + rnd() * 30, ["#7A1E24", "#1E4E7A", "#2A6B3A"][i % 3], rnd() < 0.75, rnd() * TAU]);
  L.penonton = function (ctx, tt, o = {}) { const y0 = o.y || 1000; ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    KURSI.forEach(([x, col, orang, ph]) => { ctx.fillStyle = col; ctx.globalAlpha *= 0.55; ctx.beginPath(); ctx.roundRect(x, y0 - 70, 120, 90, 14); ctx.fill(); ctx.globalAlpha /= 0.55;
      if (orang) { const bob = Math.sin(tt * 0.7 + ph) * 3; ctx.fillStyle = C.siluet; ctx.beginPath(); ctx.arc(x + 60, y0 - 120 + bob, 34, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.roundRect(x + 14, y0 - 90 + bob, 92, 120, 36); ctx.fill();
        ctx.strokeStyle = "rgba(255,243,214,0.18)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + 60, y0 - 120 + bob, 34, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); } });
    ctx.restore(); };

  // ---------- gerobak gorengan dengan lampu petromaks ----------
  L.gerobak = function (ctx, x, y, s, tt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    D.glow(ctx, 0, -250, 260, "#FFD27A", 0.35 + 0.05 * Math.sin(tt * 9));
    ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.beginPath(); ctx.ellipse(0, 10, 200, 20, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#2B3A55"; ctx.fillRect(-170, -150, 340, 130); ctx.fillStyle = "#3C5277"; ctx.fillRect(-170, -150, 340, 18);
    ctx.fillStyle = "rgba(200,230,255,0.25)"; ctx.fillRect(-150, -230, 300, 80); ctx.strokeStyle = "#C9CED4"; ctx.lineWidth = 4; ctx.strokeRect(-150, -230, 300, 80);
    [["#C98A3A", -110], ["#E0B060", -50], ["#B87A30", 10], ["#D9A050", 70]].forEach(([c, gx], i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(gx, -178 - (i % 2) * 8, 46, 20, 6); ctx.fill(); });
    ctx.fillStyle = C.siluet2; ctx.beginPath(); ctx.arc(-120, 0, 28, 0, TAU); ctx.arc(120, 0, 28, 0, TAU); ctx.fill();
    ctx.strokeStyle = "#8A8F96"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(140, -230); ctx.lineTo(140, -300); ctx.stroke();
    ctx.fillStyle = "#FFE9B0"; ctx.beginPath(); ctx.ellipse(140, -312, 16, 22, 0, 0, TAU); ctx.fill(); ctx.fillStyle = "#9AA0A7"; ctx.fillRect(126, -340, 28, 10);
    if (o.tulisan !== false) t(ctx, "GORENGAN", 0, -78, 34, { weight: 900, color: "#FFE9B0", align: "center", ls: 3 });
    ctx.restore(); };

  // ---------- spanduk kain untuk judul adegan ----------
  L.spanduk = function (ctx, s, l, t0, o = {}) { const u = ramp(l, t0, 0.5); if (u <= 0) return; const sz = o.size || 54, y = o.y || 175;
    ctx.save(); ctx.globalAlpha *= u; ctx.font = `900 ${sz}px ${SANS}`; const w = Math.min(o.maxW || 1600, ctx.measureText(s).width + 120), h = sz * 1.7, x = (o.x == null ? W / 2 : o.x) - w / 2;
    const yy = y - h / 2 + (1 - u) * -30, sw = Math.sin(D.A ? 0 : 0);
    ctx.strokeStyle = "rgba(220,200,160,0.6)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 80, yy - 40); ctx.lineTo(x + 6, yy + 6); ctx.moveTo(x + w + 80, yy - 40); ctx.lineTo(x + w - 6, yy + 6); ctx.stroke();
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(x + 8, yy + 10, w, h);
    ctx.fillStyle = o.kain || C.kain; ctx.beginPath(); ctx.moveTo(x, yy); ctx.quadraticCurveTo(x + w / 2, yy + 10, x + w, yy); ctx.lineTo(x + w, yy + h); ctx.quadraticCurveTo(x + w / 2, yy + h + 10, x, yy + h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = o.aksen || C.merah; ctx.fillRect(x, yy + 6, w, 8); ctx.fillRect(x, yy + h - 10, w, 8);
    t(ctx, s, x + w / 2, yy + h / 2 + sz * 0.36, sz, { weight: 900, color: o.tinta || C.merah, align: "center", fit: w - 60 });
    if (o.kecil) t(ctx, o.kecil, x + w / 2, yy - 18, 26, { mono: true, weight: 700, color: C.bohlam, align: "center", ls: 3 });
    ctx.restore(); };

  // ---------- papan skor kayu: baris [label, warna, nilai string, sorot?] ----------
  L.papan = function (ctx, x, y, w, judul, baris, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const rh = o.rh || 110, h = 120 + baris.length * rh;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, o.dy || 0);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(x + 12, y + 14, w, h);
    ctx.fillStyle = C.kayu; ctx.fillRect(x, y, w, h); ctx.fillStyle = "rgba(255,255,255,0.04)"; for (let k = 0; k < h; k += 26) ctx.fillRect(x, y + k, w, 2);
    ctx.strokeStyle = C.kayu2; ctx.lineWidth = 12; ctx.strokeRect(x + 6, y + 6, w - 12, h - 12);
    t(ctx, judul, x + w / 2, y + 76, 42, { weight: 900, color: "#F3E2C0", align: "center", fit: w - 60 });
    baris.forEach(([lab, col, val, sorot], i) => { const yy = y + 110 + i * rh, u = o.u ? o.u[i] : 1; if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u);
      if (sorot) D.glow(ctx, x + w / 2, yy + rh / 2, w * 0.55, col, 0.25);
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + 60, yy + rh / 2, 16, 0, TAU); ctx.fill();
      t(ctx, lab, x + 92, yy + rh / 2 + 14, 40, { weight: 800, color: "#F7EEDC", fit: w * 0.5 });
      const pw = o.pw || 240; ctx.fillStyle = C.seng; ctx.beginPath(); ctx.roundRect(x + w - pw - 40, yy + 14, pw, rh - 28, 8); ctx.fill();
      ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(x + w - pw - 40, yy + rh / 2, pw, 2);
      [[x + w - pw - 30, yy + 24], [x + w - 50, yy + 24]].forEach(([px, py]) => { ctx.fillStyle = "#8A9097"; ctx.beginPath(); ctx.arc(px, py, 4, 0, TAU); ctx.fill(); });
      t(ctx, val, x + w - 40 - pw / 2, yy + rh / 2 + 16, o.vs || 46, { weight: 900, color: C.tinta, align: "center", fit: pw - 20, mono: !!o.mono }); ctx.restore(); });
    ctx.restore(); return h; };

  // ---------- kartu nilai juri bergagang bambu; p = waktu sejak diangkat ----------
  L.juri = function (ctx, x, y, s, col, p, o = {}) { if (p <= 0) return; const u = eout(clamp(p / 0.4)), yy = y + (1 - u) * 260;
    ctx.save(); ctx.translate(x, yy); ctx.rotate((o.rot || 0) + Math.sin(p * 6) * 0.03 * Math.exp(-p * 2));
    ctx.fillStyle = C.bambu2; ctx.fillRect(-7, 40, 14, 260); ctx.fillStyle = C.bambu; ctx.fillRect(-3, 40, 5, 260);
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(-110 + 8, -120 + 10, 220, 170);
    ctx.fillStyle = "#FBF7EE"; ctx.fillRect(-110, -120, 220, 170); ctx.fillStyle = col; ctx.fillRect(-110, -120, 220, 16);
    t(ctx, s, 0, 20, o.size || 96, { weight: 900, color: C.tinta, align: "center", fit: 200 });
    if (o.ket) t(ctx, o.ket, 0, 92, 28, { weight: 800, color: col, align: "center", fit: 260 });
    ctx.restore(); };

  // ---------- karcis layar tancap (dipakai kartu bab) ----------
  L.karcis = function (ctx, x, y, w, h, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(-w / 2 + 14, -h / 2 + 16, w, h);
    ctx.fillStyle = o.warna || "#F4D9A0"; ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, -h / 2); ctx.lineTo(w / 2, -h / 2 + h * 0.35);
    ctx.arc(w / 2, 0, h * 0.15, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2, h / 2); ctx.lineTo(-w / 2, h * 0.15);
    ctx.arc(-w / 2, 0, h * 0.15, Math.PI / 2, -Math.PI / 2, true); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(90,50,20,0.45)"; ctx.setLineDash([10, 10]); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(w / 2 - 230, -h / 2 + 20); ctx.lineTo(w / 2 - 230, h / 2 - 20); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = "rgba(160,40,30,0.6)"; ctx.lineWidth = 4; ctx.strokeRect(-w / 2 + 24, -h / 2 + 24, w - 278, h - 48);
    if (o.isi) o.isi(-w / 2, -h / 2, w, h); ctx.restore(); };

  // ---------- lencana pil, label sumber, panah ----------
  L.pil = function (ctx, s, x, y, col, l, t0, o = {}) { const p = pop(l, t0); if (p.a <= 0) return; const sz = o.size || 34;
    ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); ctx.scale(lerp(1.25, 1, p.sp), lerp(1.25, 1, p.sp)); ctx.font = `800 ${sz}px ${SANS}`;
    const w = ctx.measureText(s).width + sz * 1.3, h = sz * 1.75; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
    t(ctx, s, 0, sz * 0.36, sz, { weight: 800, color: o.ink || "#10131C", align: "center" }); ctx.restore(); };
  L.sumber = (ctx, s, a = 1) => D.post(c => { if (a <= 0.01) return; c.save(); c.globalAlpha *= a; c.font = `500 27px ${MONO}`; const w = c.measureText("Sumber: " + s).width + 40;
    c.fillStyle = "rgba(5,8,18,0.82)"; c.beginPath(); c.roundRect(110, 828, w, 52, 10); c.fill(); c.fillStyle = C.bohlam; c.fillRect(110, 828, 8, 52);
    L19.t(c, "Sumber: " + s, 132, 864, 27, { mono: true, weight: 500, color: C.krem2 }); c.restore(); });
  L.panah = function (ctx, x0, y0, x1, y1, col, u, o = {}) { if (u <= 0) return; const x = lerp(x0, x1, u), y = lerp(y0, y1, u), ang = Math.atan2(y1 - y0, x1 - x0);
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = o.lw || 8; ctx.lineCap = "round"; if (o.putus) ctx.setLineDash([18, 14]);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - Math.cos(ang) * 16, y - Math.sin(ang) * 16); ctx.stroke(); ctx.setLineDash([]);
    ctx.translate(x, y); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(-24, -16); ctx.lineTo(-24, 16); ctx.closePath(); ctx.fill(); ctx.restore(); };
  // panel gelap berbingkai (untuk teks penjelasan di atas latar)
  L.panel = function (ctx, x, y, w, h, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, o.dy || 0);
    ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.beginPath(); ctx.roundRect(x + 10, y + 12, w, h, 18); ctx.fill();
    ctx.fillStyle = C.panel; ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill();
    ctx.strokeStyle = o.col || "rgba(255,210,122,0.5)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.stroke();
    if (o.isi) o.isi(x, y, w, h); ctx.restore(); };
  // keping peserta: lingkaran warna + nama + alat
  L.peserta = function (ctx, k, x, y, s, l, t0, o = {}) { const [nama, col, alat] = L.MODEL[k], p = pop(l, t0); if (p.a <= 0) return;
    ctx.save(); ctx.globalAlpha *= p.a * (o.a == null ? 1 : o.a); ctx.translate(x, y); ctx.scale(s * lerp(0.8, 1, p.sp), s * lerp(0.8, 1, p.sp));
    if (o.glow) D.glow(ctx, 0, 0, 220, col, 0.35);
    ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.beginPath(); ctx.arc(8, 10, 110, 0, TAU); ctx.fill();
    ctx.fillStyle = "#141A2C"; ctx.beginPath(); ctx.arc(0, 0, 110, 0, TAU); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 104, 0, TAU); ctx.stroke();
    t(ctx, nama.split(" ")[0], 0, -6, 44, { weight: 900, color: col, align: "center", fit: 190 });
    t(ctx, nama.split(" ").slice(1).join(" "), 0, 44, 40, { weight: 800, color: C.krem, align: "center", fit: 190 });
    if (o.alat !== false) t(ctx, alat, 0, 160, 28, { weight: 700, color: C.krem2, align: "center" });
    ctx.restore(); };

  // ---------- film hasil uji (bingkai JPEG di aset/, daftar di rekam.js); detik dibulatkan ke 30 fps ----------
  L.bingkai = function (k, detik) { const R = K.d32rem && K.d32rem[k]; if (!R || !R.length) return null; const n = R[R.length - 1];
    const f = clamp(Math.round(detik * 30), 0, n), A = K.aset && K.aset.img; let best = R[0];
    for (const i of R) { if (i <= f) best = i; else break; } return A ? A[`film_${k}_${String(best).padStart(4, "0")}`] : null; };
  L.film = function (ctx, k, detik, x, y, w, h, o = {}) { const im = L.bingkai(k, detik);
    if (im && im.complete && im.naturalWidth) ctx.drawImage(im, x, y, w, h);
    else { ctx.fillStyle = "#151A28"; ctx.fillRect(x, y, w, h); t(ctx, "(film belum direkam)", x + w / 2, y + h / 2, 40, { weight: 800, color: C.krem2, align: "center" }); } };
})(typeof window !== "undefined" ? window : globalThis);
