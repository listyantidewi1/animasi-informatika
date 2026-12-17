/* D23 — "Cetak biru": perangkat gambar video uji klaim "AI bikin GTA 6 dalam beberapa bulan". Semua adegan digambar seperti
   lembar gambar teknik (kertas biru tua, kisi halus, garis ukur, kotak judul), game dipecah menjadi pohon fitur, peserta AI
   berupa kartu warna (Astra jingga, Neon ungu, Fable mint). Rekaman gameplay = bingkai JPEG di aset/ (rekam.js + aset.js).
   Tanpa logo game/perusahaan mana pun. Memakai helper teks ../D19/kit19.js (Kiko.d19). Zona isi: x 110..1810, y 150..900. */
(function (g) {
  const K = g.Kiko, D = K.dok, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const C = {
    biru0: "#08203F", biru1: "#0E2E57", biru2: "#163E70", kisi: "rgba(160,205,255,0.07)", kisi2: "rgba(160,205,255,0.15)",
    tinta: "#EAF3FB", tinta2: "#9DB7D3", sian: "#7FD8FF", kuning: "#FFC857", merah: "#FF6B6B", hijau: "#7BE495",
    astra: "#FFA552", neon: "#B69CFF", fable: "#5EE6B5", panel: "rgba(6,22,44,0.9)", garis: "rgba(234,243,251,0.35)"
  };
  const L = K.d23 = Object.assign(Object.create(L19), { C });
  L.C = C;
  const t = (ctx, s, x, y, size, o = {}) => L19.t(ctx, s, x, y, size, Object.assign({ color: C.tinta }, o));
  L.t = t;
  L.reg = (seg, S) => { K.SCENES["d23_b" + seg] = function (ctx, b, l, tt, TL) { D.vig = 0.28; const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.latar(ctx, tt); }; };
  L.at = (b, s, d) => { let v; try { v = D.at(b, s); } catch (e) { v = null; } return v == null || isNaN(v) ? d : v; };
  L.P = { astra: { nama: "GPT-6.3 Astra", oleh: "OpenAI", col: C.astra }, neon: { nama: "Gemini 4 Neon", oleh: "Google", col: C.neon },
          fable: { nama: "Claude Fable 5.2", oleh: "Anthropic", col: C.fable } };

  // ---------- latar: kertas cetak biru + kisi + kotak judul kecil ----------
  L.latar = function (ctx, tt, o = {}) {
    const gr = ctx.createRadialGradient(W * 0.45, HH * 0.4, 100, W * 0.5, HH * 0.5, 1300);
    gr.addColorStop(0, C.biru2); gr.addColorStop(0.55, C.biru1); gr.addColorStop(1, C.biru0);
    ctx.fillStyle = gr; ctx.fillRect(-40, -40, W + 80, HH + 80);
    const dx = (tt * 4) % 40, dy = (tt * 2) % 40;
    ctx.lineWidth = 1; ctx.strokeStyle = C.kisi; ctx.beginPath();
    for (let x = -40 + dx; x < W + 40; x += 40) { ctx.moveTo(x, -40); ctx.lineTo(x, HH + 40); }
    for (let y = -40 + dy; y < HH + 40; y += 40) { ctx.moveTo(-40, y); ctx.lineTo(W + 40, y); } ctx.stroke();
    ctx.strokeStyle = C.kisi2; ctx.beginPath();
    for (let x = -40 + dx; x < W + 40; x += 200) { ctx.moveTo(x, -40); ctx.lineTo(x, HH + 40); }
    for (let y = -40 + dy; y < HH + 40; y += 200) { ctx.moveTo(-40, y); ctx.lineTo(W + 40, y); } ctx.stroke();
    if (o.bingkai !== false) { ctx.strokeStyle = "rgba(234,243,251,0.22)"; ctx.lineWidth = 2; ctx.strokeRect(40, 30, W - 80, HH - 60);
      ctx.strokeRect(1500, HH - 110, 380, 80); ctx.beginPath(); ctx.moveTo(1500, HH - 70); ctx.lineTo(1880, HH - 70); ctx.moveTo(1700, HH - 110); ctx.lineTo(1700, HH - 30); ctx.stroke();
      t(ctx, "UJI KLAIM", 1516, HH - 80, 18, { mono: true, weight: 700, color: C.tinta2, ls: 2 }); t(ctx, "SKALA 1:1000?", 1716, HH - 80, 18, { mono: true, weight: 700, color: C.tinta2, ls: 1 });
      t(ctx, "LEMBAR " + (o.lembar || "—"), 1516, HH - 42, 18, { mono: true, weight: 700, color: C.tinta2, ls: 2 }); t(ctx, "16–17 DES 2026", 1716, HH - 42, 18, { mono: true, weight: 700, color: C.tinta2 }); }
    if (o.gelap) { ctx.fillStyle = `rgba(4,14,30,${o.gelap})`; ctx.fillRect(-40, -40, W + 80, HH + 80); }
  };

  // ---------- garis & bentuk dasar ----------
  L.garisUkur = function (ctx, x1, y1, x2, y2, label, o = {}) {
    const a = o.a == null ? 1 : o.a, u = o.u == null ? 1 : o.u; if (a <= 0 || u <= 0) return; const col = o.col || C.sian;
    const xe = lerp(x1, x2, u), ye = lerp(y1, y2, u), ang = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(ang) * 14, ny = Math.cos(ang) * 14;
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(xe, ye); ctx.moveTo(x1 - nx, y1 - ny); ctx.lineTo(x1 + nx, y1 + ny);
    if (u >= 1) { ctx.moveTo(x2 - nx, y2 - ny); ctx.lineTo(x2 + nx, y2 + ny); } ctx.stroke();
    const ah = (x, y, d) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(ang + 0.35) * 16 * d, y - Math.sin(ang + 0.35) * 16 * d); ctx.lineTo(x - Math.cos(ang - 0.35) * 16 * d, y - Math.sin(ang - 0.35) * 16 * d); ctx.fill(); };
    ah(x1, y1, -1); if (u >= 1) ah(x2, y2, 1);
    if (label && u >= 0.6) { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; ctx.save(); ctx.translate(mx, my); ctx.rotate(Math.abs(ang) > 1.5 ? ang + Math.PI : ang);
      ctx.font = `700 ${o.size || 26}px ${L19.MONO}`; const w = ctx.measureText(label).width + 24; ctx.fillStyle = C.biru1; ctx.fillRect(-w / 2, -(o.size || 26) * 0.75 - 10, w, (o.size || 26) + 14);
      t(ctx, label, 0, 0, o.size || 26, { mono: true, weight: 700, color: col, align: "center", base: "middle", a: clamp((u - 0.6) / 0.3) }); ctx.restore(); }
    ctx.restore();
  };
  L.sudutBingkai = function (ctx, x, y, w, h, col, a = 1, s = 26) {
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath();
    [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].forEach(([px, py, sx, sy]) => { ctx.moveTo(px + sx * s, py); ctx.lineTo(px, py); ctx.lineTo(px, py + sy * s); });
    ctx.stroke(); ctx.restore();
  };
  L.kartu = function (ctx, x, y, w, h, col, l, t0, isi, o = {}) {
    const p = L19.pop(l, t0, o.d || 0.5); if (p.a <= 0) return null; ctx.save(); ctx.globalAlpha *= p.a * (o.a == null ? 1 : o.a);
    ctx.translate(x + w / 2, y + h / 2); const s = lerp(0.92, 1, p.sp); ctx.scale(s, s); ctx.translate(-w / 2, -h / 2);
    ctx.fillStyle = o.isi || C.panel; ctx.fillRect(0, 0, w, h); ctx.setLineDash(o.putus ? [12, 8] : []); ctx.strokeStyle = col; ctx.lineWidth = o.lw || 3; ctx.strokeRect(0, 0, w, h); ctx.setLineDash([]);
    if (o.tab) { ctx.font = `700 22px ${L19.MONO}`; const tw = ctx.measureText(o.tab).width + 28; ctx.fillStyle = col; ctx.fillRect(0, -36, tw, 36); t(ctx, o.tab, 14, -11, 22, { mono: true, weight: 700, color: C.biru0 }); }
    if (isi) isi(0, 0, w, h); ctx.restore(); return p;
  };
  L.lencana = function (ctx, s, x, y, col, l, t0, o = {}) {
    const p = L19.pop(l, t0); if (p.a <= 0) return; const sz = o.size || 30; ctx.save(); ctx.globalAlpha *= p.a * (o.a == null ? 1 : o.a);
    ctx.font = `800 ${sz}px ${L19.SANS}`; const w = ctx.measureText(s).width + sz * 1.3, h = sz * 1.7, xx = o.align === "left" ? x : x - w / 2;
    ctx.translate(xx + w / 2, y); ctx.scale(lerp(0.8, 1, p.sp), lerp(0.8, 1, p.sp));
    ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = o.isi === false ? "rgba(6,22,44,0.85)" : col; ctx.fill();
    if (o.isi === false) { ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke(); }
    t(ctx, s, 0, sz * 0.36, sz, { weight: 800, color: o.isi === false ? col : C.biru0, align: "center" }); ctx.restore();
  };
  L.judul = function (ctx, s, l, t0, o = {}) {
    const u = L19.ramp(l, t0, 0.6); if (u <= 0) return; const y = o.y || 200, x = o.x == null ? 960 : o.x, al = o.align || "center";
    if (o.kecil) t(ctx, o.kecil, x, y - (o.size || 64) - 14, 26, { mono: true, weight: 700, color: o.kcol || C.sian, align: al, ls: 3, a: u });
    t(ctx, s, x, y + (1 - u) * 16, o.size || 64, { weight: 800, color: o.col || C.tinta, align: al, a: u, fit: o.fit || 1600 });
  };
  L.para = (ctx, s, x, y, size, maxW, o = {}) => L19.para(ctx, s, x, y, size, maxW, Object.assign({ color: C.tinta }, o));

  // ---------- ikon garis ----------
  L.ikon = function (ctx, k, x, y, s, col, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 4 / s * Math.min(1, s * 1.2); ctx.lineJoin = "round"; ctx.lineCap = "round";
    const R = (a, b, w, h) => ctx.strokeRect(a, b, w, h), Ln = (a, b, c, d) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }, Ci = (a, b, r, f) => { ctx.beginPath(); ctx.arc(a, b, r, 0, TAU); f ? ctx.fill() : ctx.stroke(); };
    switch (k) {
      case "kota": R(-36, -10, 20, 46); R(-12, -36, 24, 72); R(16, -20, 20, 56); Ln(-44, 36, 44, 36); break;
      case "orang": Ci(0, -26, 11, true); ctx.beginPath(); ctx.moveTo(-18, 34); ctx.lineTo(-14, -6); ctx.quadraticCurveTo(0, -14, 14, -6); ctx.lineTo(18, 34); ctx.closePath(); ctx.fill(); break;
      case "mobil": ctx.beginPath(); ctx.moveTo(-40, 14); ctx.lineTo(-40, -2); ctx.lineTo(-24, -6); ctx.lineTo(-14, -22); ctx.lineTo(16, -22); ctx.lineTo(28, -6); ctx.lineTo(40, -2); ctx.lineTo(40, 14); ctx.closePath(); ctx.stroke(); Ci(-22, 16, 9, true); Ci(22, 16, 9, true); break;
      case "fisika": ctx.beginPath(); ctx.moveTo(-40, 20); ctx.quadraticCurveTo(0, -50, 40, 20); ctx.stroke(); Ci(30, 4, 9, true); Ln(-44, 30, 44, 30); break;
      case "kamera": R(-34, -18, 46, 36); ctx.beginPath(); ctx.moveTo(12, -6); ctx.lineTo(36, -18); ctx.lineTo(36, 18); ctx.lineTo(12, 6); ctx.stroke(); Ci(-11, 0, 9); break;
      case "lampu": R(-14, -40, 28, 64); Ci(0, -26, 7, true); Ci(0, -8, 7); Ci(0, 10, 7); Ln(0, 24, 0, 40); break;
      case "lari": Ci(6, -30, 9, true); Ln(4, -18, -6, 6); Ln(-6, 6, 10, 34); Ln(-6, 6, -24, 30); Ln(2, -10, 22, -2); Ln(2, -10, -18, -16); break;
      case "bintang": ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 16 : 38, an = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); o.isi ? ctx.fill() : ctx.stroke(); break;
      case "paket": R(-30, -24, 60, 50); Ln(-30, -6, 30, -6); Ln(0, -24, 0, 26); break;
      case "siang": Ci(-8, 0, 18); for (let i = 0; i < 8; i++) { const an = i * TAU / 8; Ln(-8 + Math.cos(an) * 26, Math.sin(an) * 26, -8 + Math.cos(an) * 34, Math.sin(an) * 34); }
        ctx.beginPath(); ctx.arc(24, 14, 16, 0.6, 5.6); ctx.stroke(); break;
      case "suara": ctx.beginPath(); ctx.moveTo(-34, -10); ctx.lineTo(-18, -10); ctx.lineTo(0, -28); ctx.lineTo(0, 28); ctx.lineTo(-18, 10); ctx.lineTo(-34, 10); ctx.closePath(); ctx.stroke();
        ctx.beginPath(); ctx.arc(4, 0, 18, -0.8, 0.8); ctx.stroke(); ctx.beginPath(); ctx.arc(4, 0, 32, -0.8, 0.8); ctx.stroke(); break;
      case "cerita": R(-32, -36, 64, 72); Ln(-20, -18, 20, -18); Ln(-20, -2, 20, -2); Ln(-20, 14, 8, 14); break;
      case "polisi": ctx.beginPath(); ctx.moveTo(0, -38); ctx.lineTo(32, -24); ctx.lineTo(28, 14); ctx.quadraticCurveTo(0, 40, 0, 40); ctx.quadraticCurveTo(0, 40, -28, 14); ctx.lineTo(-32, -24); ctx.closePath(); ctx.stroke(); Ci(0, 0, 8, true); break;
      case "misi": ctx.beginPath(); ctx.moveTo(-36, 30); ctx.lineTo(-10, -10); ctx.lineTo(10, 12); ctx.lineTo(36, -30); ctx.stroke(); Ci(36, -30, 7, true); Ci(-36, 30, 7); break;
      case "uji": R(-30, -36, 60, 72); Ln(-16, 0, -4, 12); Ln(-4, 12, 18, -14); break;
    }
    ctx.restore();
  };

  // ---------- orang, deretan orang ----------
  L.orang = (ctx, x, y, s, col, a = 1) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; L.ikon(ctx, "orang", x, y, s, col); ctx.restore(); };
  L.deret = function (ctx, n, x, y, w, h, u, col, o = {}) {   // grid ikon orang: tampil sebanyak n*u
    const kol = o.kol || 50, bar = Math.ceil(n / kol), dx = w / kol, dy = h / bar, s = Math.min(dx, dy) / 82, m = Math.floor(n * clamp(u));
    for (let i = 0; i < m; i++) L.orang(ctx, x + (i % kol + 0.5) * dx, y + (Math.floor(i / kol) + 0.5) * dy, s, col, o.a == null ? 0.9 : o.a);
  };

  // ---------- kutipan tokoh (siluet, tanpa foto) ----------
  L.kutip = function (ctx, x, y, w, nama, jab, teks, l, t0, o = {}) {
    const col = o.col || C.kuning, sz = o.size || 40, lines = L19.wrap(ctx, "“" + teks + "”", sz, w - 80, { weight: 700 }), y1 = 140 + sz * 0.8, h = y1 + (lines.length - 1) * sz * 1.32 + (o.sumber ? 70 : 45);
    return L.kartu(ctx, x, y, w, h, col, l, t0, (X, Y) => {
      ctx.fillStyle = D.hexA(col, 0.25); ctx.beginPath(); ctx.arc(X + 76, Y + 74, 44, 0, TAU); ctx.fill(); L.ikon(ctx, "orang", X + 76, Y + 80, 0.95, col);
      t(ctx, nama, X + 140, Y + 66, 36, { weight: 800, color: C.tinta }); t(ctx, jab, X + 140, Y + 104, 24, { weight: 600, color: C.tinta2, fit: w - 170 });
      lines.forEach((ln, i) => t(ctx, ln, X + 40, Y + y1 + i * sz * 1.32, sz, { weight: 700, color: C.tinta, a: L19.ramp(l, (o.tTeks != null ? o.tTeks : t0 + 0.3) + i * 0.25, 0.4) }));
      if (o.sumber) t(ctx, o.sumber, X + w - 24, Y + h - 18, 24, { mono: true, weight: 600, color: C.tinta2, align: "right" });
    }, { tab: o.tab });
  };

  // ---------- kartu peserta ----------
  L.peserta = function (ctx, k, x, y, w, h, l, t0, o = {}) {
    const P = L.P[k], col = P.col;
    return L.kartu(ctx, x, y, w, h, col, l, t0, (X, Y) => {
      if (o.tutup) { t(ctx, "?", X + w / 2, Y + h / 2 + 50, 150, { weight: 900, color: D.hexA(col, 0.8), align: "center" }); t(ctx, "PESERTA", X + w / 2, Y + h - 30, 24, { mono: true, weight: 700, color: C.tinta2, align: "center", ls: 3 }); return; }
      ctx.fillStyle = col; ctx.fillRect(X, Y, 14, h);
      t(ctx, P.nama, X + 40, Y + 70, o.size || 46, { weight: 800, color: C.tinta, fit: w - 70 }); t(ctx, "buatan " + P.oleh, X + 40, Y + 112, 26, { weight: 600, color: col });
      if (o.isi) o.isi(X, Y, w, h);
    }, { a: o.a, putus: o.tutup });
  };

  // ---------- celengan modal & jam pasir ----------
  L.celengan = function (ctx, x, y, s, isi, col, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.fillStyle = "rgba(6,22,44,0.9)";
    ctx.beginPath(); ctx.ellipse(0, 0, 110, 80, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 106, 76, 0, 0, TAU); ctx.clip(); ctx.fillStyle = D.hexA(o.isiCol || C.kuning, 0.85); ctx.fillRect(-120, 80 - 156 * clamp(isi), 240, 160); ctx.restore();
    ctx.beginPath(); ctx.ellipse(0, 0, 110, 80, 0, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-60, 70); ctx.lineTo(-60, 100); ctx.moveTo(50, 70); ctx.lineTo(50, 100); ctx.moveTo(108, -10); ctx.lineTo(132, -16); ctx.lineTo(132, 18); ctx.lineTo(108, 14); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-70, -66); ctx.lineTo(-56, -100); ctx.lineTo(-36, -74); ctx.stroke(); ctx.fillStyle = col; ctx.fillRect(-26, -84, 52, 8);
    if (o.retak) { ctx.strokeStyle = C.merah; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(20, -76); ctx.lineTo(4, -30); ctx.lineTo(28, 0); ctx.lineTo(10, 40); ctx.stroke(); }
    if (o.label) t(ctx, o.label, 0, 150, 40, { mono: true, weight: 800, color: col, align: "center" });
    ctx.restore();
  };
  L.jamPasir = function (ctx, x, y, s, u, col, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-60, -90); ctx.lineTo(60, -90); ctx.lineTo(8, 0); ctx.lineTo(60, 90); ctx.lineTo(-60, 90); ctx.lineTo(-8, 0); ctx.closePath(); ctx.stroke();
    ctx.fillStyle = D.hexA(C.kuning, 0.85); const a1 = 1 - clamp(u), h1 = 80 * a1;
    ctx.beginPath(); ctx.moveTo(-8 - 52 * a1, -h1 + 2 - 4); ctx.lineTo(8 + 52 * a1, -h1 - 2); ctx.lineTo(6, -6); ctx.lineTo(-6, -6); ctx.closePath(); if (a1 > 0.02) ctx.fill();
    const h2 = 80 * clamp(u); ctx.beginPath(); ctx.moveTo(-60 + 0, 86); ctx.lineTo(60, 86); ctx.lineTo(60 - 52 * (1 - clamp(u)) * 0 - 0, 86); ctx.lineTo(0, 86 - h2); ctx.closePath(); if (h2 > 1) ctx.fill();
    if (o.label) t(ctx, o.label, 0, 150, 36, { mono: true, weight: 800, color: col, align: "center" });
    ctx.restore();
  };

  // ---------- jendela terminal/teks log ----------
  L.term = function (ctx, x, y, w, h, baris, l, tt, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(3,12,26,0.95)"; ctx.fillRect(x, y, w, h); ctx.fillStyle = "#13294A"; ctx.fillRect(x, y, w, 46);
    [C.merah, C.kuning, C.hijau].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 26 + i * 26, y + 23, 8, 0, TAU); ctx.fill(); });
    t(ctx, o.judul || "Terminal", x + w / 2, y + 31, 22, { mono: true, weight: 600, color: C.tinta2, align: "center" });
    ctx.strokeStyle = o.col || C.garis; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
    const sz = o.size || 28; let yy = y + 46 + sz * 1.6;
    ctx.save(); ctx.beginPath(); ctx.rect(x, y + 46, w, h - 46); ctx.clip();
    baris.forEach(r => { if (r.at != null && l < r.at) return; const ls = L19.wrap(ctx, (r.cmd ? "$ " : "") + r.s, sz, w - 60, { mono: true });
      let s = r.s; if (r.cmd && r.dur) { const k = Math.floor(clamp((l - r.at) / r.dur) * r.s.length); ls.splice(0, ls.length, ...L19.wrap(ctx, "$ " + r.s.slice(0, k), sz, w - 60, { mono: true })); }
      ls.forEach(ln => { t(ctx, ln, x + 30, yy, sz, { mono: true, weight: r.tebal || r.cmd ? 700 : 500, color: r.col || (r.cmd ? C.sian : C.tinta) }); yy += sz * 1.45; }); yy += sz * 0.35; });
    ctx.restore(); ctx.restore();
  };

  // ---------- rekaman gameplay & foto uji main ----------
  // k: astra|neon|fable2|fable, mulai: detik rekaman, d: detik lokal. Bingkai terdekat yang tersedia (<=).
  L.bingkaiRek = function (k, detik) { const R = K.d23rem && K.d23rem[k]; if (!R || !R.length) return null; const f = Math.round(detik * 30);
    let lo = 0, hi = R.length - 1; if (f <= R[0]) return `rem_${k}_${String(R[0]).padStart(5, "0")}`;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (R[m] <= f) lo = m; else hi = m - 1; } return `rem_${k}_${String(R[lo]).padStart(5, "0")}`; };
  L.klip = function (ctx, k, mulai, d, x, y, w, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return null; const h = w * 9 / 16, col = o.col || (L.P[k] || L.P[k.replace(/2$/, "")] || { col: C.tinta }).col;
    const im = L.img(o.foto ? o.foto : L.bingkaiRek(k, mulai + Math.max(0, d) * (o.laju || 1)));
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(x + 16, y + 16, w, h);
    ctx.fillStyle = "#000"; ctx.fillRect(x, y, w, h); if (o.blur) ctx.filter = `blur(${o.blur}px)`;
    if (im) { if (o.zoom) { const z = o.zoom, [fx, fy] = o.fokus || [0.5, 0.5], sw = im.naturalWidth / z, sh = im.naturalHeight / z;
        ctx.drawImage(im, clamp(fx * im.naturalWidth - sw / 2, 0, im.naturalWidth - sw), clamp(fy * im.naturalHeight - sh / 2, 0, im.naturalHeight - sh), sw, sh, x, y, w, h); }
      else ctx.drawImage(im, x, y, w, h); }
    ctx.filter = "none"; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h); L.sudutBingkai(ctx, x - 12, y - 12, w + 24, h + 24, col, 1, 34);
    if (o.label) { ctx.font = `700 24px ${L19.MONO}`; const lw = ctx.measureText(o.label).width + 30; ctx.fillStyle = col; ctx.fillRect(x, y - 50, lw, 38); t(ctx, o.label, x + 15, y - 22, 24, { mono: true, weight: 700, color: C.biru0 }); }
    if (o.rek !== false && !o.foto) { const on = Math.floor((d || 0) * 1.6) % 2 === 0; ctx.fillStyle = on ? C.merah : "rgba(255,107,107,0.3)"; ctx.beginPath(); ctx.arc(x + w - 200, y - 31, 10, 0, TAU); ctx.fill();
      t(ctx, "REKAMAN KAMI", x + w - 182, y - 22, 24, { mono: true, weight: 700, color: C.tinta }); }
    if (o.foto && o.fotoLabel !== false) t(ctx, o.fotoLabel || "tangkapan layar uji main kami", x + w - 16, y + h - 16, 24, { mono: true, weight: 700, color: C.tinta, align: "right" });
    ctx.restore(); return { x, y, w, h };
  };

  // ---------- kartu statistik ----------
  L.stat = function (ctx, x, y, w, rows, col, l, t0, o = {}) {
    const h = 110 + rows.length * 78;
    return L.kartu(ctx, x, y, w, h, col, l, t0, (X, Y) => {
      t(ctx, o.judul || "", X + 36, Y + 64, 38, { weight: 800, color: col });
      rows.forEach(([k, v, c], i) => { const ry = Y + 140 + i * 78, a = L19.ramp(l, t0 + 0.4 + i * (o.jeda || 0.5), 0.4);
        t(ctx, k, X + 36, ry, 30, { weight: 600, color: C.tinta2, a }); t(ctx, v, X + w - 36, ry, 40, { mono: true, weight: 800, color: c || C.tinta, align: "right", a });
        ctx.fillStyle = "rgba(234,243,251,0.12)"; ctx.fillRect(X + 36, ry + 24, w - 72, 2); });
    }, { tab: o.tab });
  };

  // ---------- pohon fitur (Bab 2, Bab 7) ----------
  L.CABANG = [["dunia", "kota"], ["kendaraan", "mobil"], ["orang di kota", "orang"], ["polisi", "polisi"], ["misi", "misi"], ["cerita", "cerita"], ["suara", "suara"], ["pengujian", "uji"]];
  L.pohon = function (ctx, l, o = {}) {
    const cx = o.cx || 960, by = o.by || 900, lab = o.label !== false, u = o.u == null ? 1 : o.u, a = o.a == null ? 1 : o.a; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.strokeStyle = C.tinta; ctx.lineWidth = 6; const ty = by - 220 * eout(clamp(u * 2));
    ctx.beginPath(); ctx.moveTo(cx, by); ctx.lineTo(cx, ty); ctx.stroke();
    if (lab) t(ctx, o.akar || "GAME DUNIA TERBUKA", cx, by + 50, 34, { mono: true, weight: 800, color: C.kuning, align: "center", ls: 2 });
    const n = L.CABANG.length; L.CABANG.forEach(([s, ik], i) => {
      const uu = clamp(u * 2 - 0.5 - i * 0.08) * 1.4, ex = cx + (i - (n - 1) / 2) * 200, ey = ty - 340 + Math.pow((ex - cx) / 700, 2) * 200, ang = Math.atan2(ey - ty, ex - cx);
      if (uu <= 0) return; const e = eout(clamp(uu)), col = o.warna ? o.warna(i) : C.sian;
      ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx, ty); ctx.quadraticCurveTo(cx + (ex - cx) * 0.2, ey + 40, lerp(cx, ex, e), lerp(ty, ey, e)); ctx.stroke();
      if (o.sambung) { const sa = o.sambung(i); if (sa > 0) { const pulse = 0.5 + 0.5 * Math.sin(l * 6 + i); ctx.fillStyle = D.hexA(C.merah, sa * (0.5 + 0.5 * pulse)); ctx.beginPath(); ctx.arc(cx + (ex - cx) * 0.06, ty + (ey - ty) * 0.06 + 4, 16, 0, TAU); ctx.fill(); } }
      if (e > 0.7) { const p = clamp((e - 0.7) / 0.3); ctx.save(); ctx.globalAlpha *= p; ctx.fillStyle = C.panel; ctx.beginPath(); ctx.arc(ex, ey, 52, 0, TAU); ctx.fill();
        ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke(); L.ikon(ctx, ik, ex, ey, 0.62, col); if (lab) t(ctx, s, ex, ey + 90, 28, { weight: 700, color: C.tinta, align: "center" }); ctx.restore();
        if (o.ranting) o.ranting(i, ex, ey, ang); }
    });
    ctx.restore();
  };
  L.FITUR = [["Kota", "jalan, gedung, lampu", "kota"], ["Jalan kaki + mobil", "WASD, tombol E", "orang"], ["Mobil terasa mobil", "melaju, rem, tabrak", "fisika"],
    ["Kamera belakang", "mengikuti pemain", "kamera"], ["Lalu lintas", "patuh lampu merah", "lampu"], ["Pejalan kaki", "lari dari mobil", "lari"],
    ["Status buronan", "bintang, polisi", "bintang"], ["Misi antar paket", "A ke B, peta mini", "paket"], ["Siang dan malam", "1 menit = 1 hari", "siang"], ["Suara dari kode", "mesin, sirene", "suara"]];
  L.kartuFitur = function (ctx, i, x, y, w, h, l, t0, o = {}) {
    const [jd, ket, ik] = L.FITUR[i], col = o.col || C.sian;
    return L.kartu(ctx, x, y, w, h, col, l, t0, (X, Y) => {
      t(ctx, String(i + 1).padStart(2, "0"), X + 22, Y + 44, 28, { mono: true, weight: 800, color: col });
      L.ikon(ctx, ik, X + w - 56, Y + 54, 0.55, col);
      t(ctx, jd, X + 22, Y + h - (o.ket === false ? 30 : 64), o.size || 32, { weight: 800, color: C.tinta, fit: o.cek ? w - 96 : w - 40 });
      if (o.ket !== false) t(ctx, ket, X + 22, Y + h - 26, 24, { weight: 600, color: C.tinta2, fit: w - 40 });
      if (o.cek) { const c = o.cek; ctx.save(); ctx.globalAlpha *= c.a; ctx.strokeStyle = c.col || C.hijau; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(X + w - 70, Y + h - 46); ctx.lineTo(X + w - 52, Y + h - 28); ctx.lineTo(X + w - 20, Y + h - 66); ctx.stroke(); ctx.restore(); }
    }, { d: 0.4 });
  };
  L.gridFitur = function (ctx, l, tAll, o = {}) {   // 10 kartu 5x2; tAll(i) = waktu muncul kartu i
    const x0 = o.x || 150, y0 = o.y || 300, w = o.w || 310, h = o.h || 210, gx = o.gx || 22, gy = o.gy || 40;
    for (let i = 0; i < 10; i++) L.kartuFitur(ctx, i, x0 + (i % 5) * (w + gx), y0 + Math.floor(i / 5) * (h + gy), w, h, l, tAll(i), o.opsi ? o.opsi(i) : {});
  };

  // ---------- batang perbandingan ----------
  L.batang = function (ctx, x, y, w, items, l, t0, o = {}) {   // items: [label, nilai, col, teksNilai]
    const mx = o.max || Math.max(...items.map(i => i[1])), bh = o.bh || 70, gap = o.gap || 46;
    items.forEach(([s, v, col, tv], i) => { const yy = y + i * (bh + gap), u = eout(clamp((l - t0 - i * (o.jeda || 0.5)) / 0.9)); if (u <= 0) return;
      t(ctx, s, x, yy - 12, 28, { weight: 700, color: C.tinta2, a: u }); ctx.fillStyle = "rgba(234,243,251,0.08)"; ctx.fillRect(x, yy, w, bh);
      ctx.fillStyle = col; ctx.fillRect(x, yy, Math.max(6, w * (v / mx) * u), bh);
      const bx = x + Math.max(6, w * (v / mx) * u); ctx.font = `800 36px ${L19.MONO}`; const tw = ctx.measureText(tv || String(v)).width;
      if (bx + 18 + tw > 1820) t(ctx, tv || String(v), bx - 18, yy + bh * 0.7, 36, { mono: true, weight: 800, color: C.biru0, align: "right", a: u });
      else t(ctx, tv || String(v), bx + 18, yy + bh * 0.7, 36, { mono: true, weight: 800, color: col, a: u }); });
  };

  // ---------- kartu transisi "HASIL ..." ----------
  L.kartuHasil = function (ctx, s, col, l, tt, o = {}) {
    L.latar(ctx, tt, { gelap: 0.25 }); const u = eout(clamp(l / 0.7));
    ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.strokeRect(460 - (1 - u) * 60, 380, 1000 + (1 - u) * 120, 260); ctx.restore();
    t(ctx, o.kecil || "SAATNYA MELIHAT", 960, 460, 30, { mono: true, weight: 700, color: C.tinta2, align: "center", ls: 4, a: u });
    t(ctx, s, 960, 580, 96, { weight: 900, color: col, align: "center", a: u, ls: 6 });
  };
})(typeof window !== "undefined" ? window : globalThis);
