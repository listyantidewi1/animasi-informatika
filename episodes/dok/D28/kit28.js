/* D28 — "Papan menu kantin": perangkat gambar baru khusus video uji Gemini Helium melawan model frontier.
   Dibuat dari nol (tidak memakai kit video lain), mengikuti permintaan Bu Dewi 18 Des 2026 agar tiap video punya dunia visual
   sendiri. Dunia: dinding kantin sekolah dengan papan tulis kapur berbingkai kayu (papan menu), tulisan kapur putih/kuning/merah
   muda, struk kasir untuk biaya, gelas es teh berwarna sebagai tanda tiap model, HP berisi pesan pemilik kantin, monitor kecil di
   atas meja untuk rekaman game. Semua digambar dengan kode, tanpa logo merek. Zona isi aman: x 110..1810, y 130..890. */
(function (g) {
  const K = g.Kiko, D = K.dok;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const SANS = "Inter, sans-serif", MONO = "'JetBrains Mono', monospace";
  const C = {
    papan0: "#16302A", papan1: "#1F3F36", papan2: "#2A5045", kapur: "#F3F1E7", kapur2: "#C9CDBF", kuning: "#F7E07A", pink: "#F6A9BD",
    biru: "#9CD6F2", hijau: "#8FE0A6", merah: "#F07560", kayu0: "#5B3A1E", kayu1: "#8A5A33", kayu2: "#B07A47", kertas: "#FBF7EC",
    kertas2: "#E6DDC8", tinta: "#2A2622", tinta2: "#6E665A", dinding: "#E9DCC0", dinding2: "#D8C7A3", ubin: "#C9B48C",
    kodeBg: "#14201C", kodeMin: "rgba(240,117,96,0.20)", kodePlus: "rgba(143,224,166,0.20)", garis: "rgba(243,241,231,0.18)"
  };
  // tanda tiap model = gelas es teh berwarna (tanpa logo)
  const M = {
    helium: { nama: "Gemini Helium", pendek: "Helium", col: "#F2C94C", jalur: "Antigravity CLI", harga: [1.5, 7.5] },
    neon: { nama: "Gemini 4 Neon", pendek: "Neon", col: "#C99BFF", jalur: "Antigravity CLI", harga: [3, 15] },
    opus: { nama: "Claude Opus 5.5", pendek: "Opus", col: "#F4A261", jalur: "Claude Code · kunci API", harga: [4, 20] },
    fable: { nama: "Claude Fable 5.2", pendek: "Fable", col: "#7ED6A8", jalur: "Claude Code · kunci API", harga: [8, 40] },
    astra: { nama: "GPT-6.3 Astra", pendek: "Astra", col: "#6CC4EE", jalur: "Claude Code · OpenRouter", harga: [8, 40] }
  };
  const URUT = ["helium", "neon", "opus", "fable", "astra"];
  const L = K.d28 = { C, M, URUT, SANS, MONO };
  const ramp = L.ramp = (l, t0, d = 0.6) => eio((l - t0) / d);
  const pop = L.pop = (l, t0, d = 0.45) => { const u = (l - t0) / d; return { a: clamp(u * 1.6), sp: u <= 0 ? 0 : D.spring(u * d, 10, 0.5) }; };
  L.at = (b, s, d) => { let v; try { v = D.at(b, s); } catch (e) { v = null; } return v == null || isNaN(v) ? d : v; };
  L.atEnd = (b, s, d) => { let v; try { v = D.atEnd(b, s); } catch (e) { v = null; } return v == null || isNaN(v) ? d : v; };
  L.ketik = (s, l, t0, cps = 28) => String(s).slice(0, Math.max(0, Math.floor((l - t0) * cps)));

  // ---------- teks: o.kapur = gaya kapur (dua lapis bergeser tipis + butir debu) ----------
  const t = L.t = function (ctx, s, x, y, size, o = {}) {
    s = String(s); if (o.mono) s = s.replace(/([=!<>\-:|&+*\/.?])(?=[=!<>\-:|&+*\/.?])/g, "$1\u200B"); const fam = o.mono ? MONO : SANS; let sz = size; ctx.font = `${o.weight || 700} ${sz}px ${fam}`;
    while (o.fit && sz > 18 && ctx.measureText(s).width > o.fit) { sz -= 2; ctx.font = `${o.weight || 700} ${sz}px ${fam}`; }
    const a = o.a == null ? 1 : o.a; ctx.textAlign = o.align || "left"; ctx.textBaseline = o.base || "alphabetic";
    if (a > 0.01) { ctx.save(); ctx.globalAlpha *= Math.min(1, a); const col = o.color || C.kapur;
      if (o.shadow) { ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.fillText(s, x + 3, y + 4); }
      if (o.kapur) { ctx.globalAlpha *= 0.9; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.globalAlpha *= 0.35; ctx.fillText(s, x + 1.5, y - 1); ctx.fillText(s, x - 1, y + 1.2); }
      else { ctx.fillStyle = col; ctx.fillText(s, x, y); }
      ctx.restore(); }
    return ctx.measureText(s).width;
  };
  L.wrap = function (ctx, s, size, maxW, o = {}) {
    ctx.font = `${o.weight || 700} ${size}px ${o.mono ? MONO : SANS}`; const out = []; let cur = "";
    String(s).split(" ").forEach(w => { const tt = cur ? cur + " " + w : w; if (ctx.measureText(tt).width > maxW && cur) { out.push(cur); cur = w; } else cur = tt; }); if (cur) out.push(cur); return out;
  };
  L.para = function (ctx, s, x, y, size, maxW, o = {}) { const ls = L.wrap(ctx, s, size, maxW, o), lh = size * (o.lh || 1.28); ls.forEach((ln, i) => t(ctx, ln, x, y + i * lh, size, o)); return ls.length * lh; };
  // tulisan kapur yang muncul dari kiri ke kanan seperti sedang ditulis
  L.tulis = function (ctx, s, x, y, size, l, t0, o = {}) {
    const dur = o.dur || Math.max(0.5, String(s).length * 0.035), u = clamp((l - t0) / dur); if (u <= 0) return 0;
    ctx.save(); ctx.font = `${o.weight || 800} ${size}px ${SANS}`; const w = ctx.measureText(s).width, al = o.align || "left";
    const x0 = al === "center" ? x - w / 2 : al === "right" ? x - w : x;
    ctx.beginPath(); ctx.rect(x0 - 10, y - size * 1.1, (w + 20) * u, size * 1.5); ctx.clip();
    t(ctx, s, x, y, size, { ...o, kapur: true }); ctx.restore();
    if (u < 1 && o.kapurUjung !== false) { ctx.save(); ctx.fillStyle = C.kapur; ctx.globalAlpha = 0.85; ctx.translate(x0 + w * u + 6, y - size * 0.35); ctx.rotate(-0.6); ctx.fillRect(-6, -26, 12, 52); ctx.restore(); }
    return w;
  };

  // ---------- latar ----------
  // papan tulis kapur hijau tua dengan bekas hapusan, bingkai kayu, wadah kapur di bawah
  const NODA = (() => { const r = D.rng(28); return Array.from({ length: 26 }, () => [r() * W, r() * HH, 120 + r() * 380, 40 + r() * 140, r() * TAU, 0.010 + r() * 0.016]); })();
  const DEBU = (() => { const r = D.rng(280); return Array.from({ length: 220 }, () => [r() * W, r() * HH, r() * 1.6 + 0.4, r()]); })();
  L.latar = function (ctx, tt, o = {}) {
    D.vig = o.vig == null ? 0.26 : o.vig;
    const gr = ctx.createLinearGradient(0, 0, W, HH); gr.addColorStop(0, C.papan1); gr.addColorStop(0.55, C.papan0); gr.addColorStop(1, "#122722");
    ctx.fillStyle = gr; ctx.fillRect(-60, -60, W + 120, HH + 120);
    ctx.save(); NODA.forEach(([x, y, rx, ry, rot, a]) => { ctx.globalAlpha = a; ctx.fillStyle = C.kapur; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fill(); });
    ctx.fillStyle = C.kapur; DEBU.forEach(([x, y, r, v]) => { ctx.globalAlpha = 0.05 + v * 0.08; ctx.fillRect(x, y, r, r); }); ctx.restore();
    if (o.garis) { ctx.save(); ctx.strokeStyle = "rgba(243,241,231,0.05)"; ctx.lineWidth = 2; for (let y = 160; y < 900; y += 90) { ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(W - 60, y); ctx.stroke(); } ctx.restore(); }
    if (o.bingkai !== false) L.bingkaiKayu(ctx);
    if (o.merah) { ctx.fillStyle = `rgba(240,117,96,${0.09 * o.merah})`; ctx.fillRect(-60, -60, W + 120, HH + 120); }
    if (o.gelap) { ctx.fillStyle = `rgba(6,14,12,${o.gelap})`; ctx.fillRect(-60, -60, W + 120, HH + 120); }
  };
  L.bingkaiKayu = function (ctx) {
    const b = 26; ctx.save();
    const kay = (x, y, w, h, vert) => { const gr = vert ? ctx.createLinearGradient(x, 0, x + w, 0) : ctx.createLinearGradient(0, y, 0, y + h);
      gr.addColorStop(0, C.kayu2); gr.addColorStop(0.5, C.kayu1); gr.addColorStop(1, C.kayu0); ctx.fillStyle = gr; ctx.fillRect(x, y, w, h); };
    kay(0, 0, W, b, false); kay(0, HH - b - 18, W, b + 18, false); kay(0, 0, b, HH, true); kay(W - b, 0, b, HH, true);
    // wadah kapur + dua batang kapur + penghapus
    ctx.fillStyle = C.kayu0; ctx.fillRect(160, HH - b - 30, W - 320, 14);
    ctx.fillStyle = C.kapur; ctx.fillRect(1500, HH - b - 40, 70, 12); ctx.fillStyle = C.kuning; ctx.fillRect(1590, HH - b - 40, 52, 12);
    ctx.fillStyle = "#3B3F4A"; ctx.fillRect(250, HH - b - 52, 130, 24); ctx.fillStyle = "#C8B48E"; ctx.fillRect(250, HH - b - 32, 130, 6);
    ctx.restore();
  };
  // dinding kantin + meja kasir (untuk adegan "di kantin")
  L.kantin = function (ctx, tt, o = {}) {
    D.vig = 0.22;
    ctx.fillStyle = C.dinding; ctx.fillRect(-60, -60, W + 120, HH + 120);
    ctx.save(); ctx.strokeStyle = "rgba(120,96,60,0.16)"; ctx.lineWidth = 2;
    for (let y = 0; y < 640; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); for (let x = (y / 64) % 2 ? 0 : 64; x < W; x += 128) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 64); ctx.stroke(); } }
    ctx.restore();
    ctx.fillStyle = C.dinding2; ctx.fillRect(0, 600, W, 40);
    // meja kasir kayu
    const gr = ctx.createLinearGradient(0, 700, 0, HH); gr.addColorStop(0, C.kayu2); gr.addColorStop(0.12, C.kayu1); gr.addColorStop(1, C.kayu0);
    ctx.fillStyle = gr; ctx.fillRect(-60, 760, W + 120, 400); ctx.fillStyle = "#C99A63"; ctx.fillRect(-60, 740, W + 120, 30);
    if (o.papan !== false) { // papan menu kapur kecil di dinding
      const px = o.papanX || 1290, py = 90, pw = 500, ph = 330; ctx.fillStyle = C.kayu1; ctx.fillRect(px - 16, py - 16, pw + 32, ph + 32);
      ctx.fillStyle = C.papan0; ctx.fillRect(px, py, pw, ph);
      t(ctx, "MENU", px + pw / 2, py + 64, 46, { color: C.kuning, align: "center", weight: 900, kapur: true });
      [["Es Teh", "5rb"], ["Es Jeruk", "6rb"], ["Kopi Susu", "7rb"], ["Gorengan", "2rb"]].forEach(([n, h], i) => {
        t(ctx, n, px + 40, py + 130 + i * 50, 34, { kapur: true, weight: 700 }); t(ctx, h, px + pw - 40, py + 130 + i * 50, 34, { kapur: true, weight: 700, align: "right", color: C.pink }); }); }
  };

  // ---------- benda ----------
  // gelas es teh berwarna = tanda model. (x,y) = dasar tengah gelas, s skala, o.isi 0..1, o.nama label di bawah
  L.gelas = function (ctx, k, x, y, s, o = {}) {
    const m = M[k] || { col: C.kapur, pendek: k }, a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    const w0 = 64, w1 = 86, h = 150, isi = o.isi == null ? 0.78 : o.isi;
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(6, 4, 56, 12, 0, 0, TAU); ctx.fill();
    const body = () => { ctx.beginPath(); ctx.moveTo(-w0 / 2, 0); ctx.lineTo(-w1 / 2, -h); ctx.lineTo(w1 / 2, -h); ctx.lineTo(w0 / 2, 0); ctx.closePath(); };
    ctx.save(); body(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,0.16)"; ctx.fillRect(-60, -h, 120, h);
    ctx.fillStyle = m.col; ctx.fillRect(-60, -h * isi, 120, h * isi);
    ctx.fillStyle = "rgba(255,255,255,0.55)"; [[-14, -30], [12, -55], [-8, -80], [16, -95]].forEach(([ix, iy]) => { if (-iy < h * isi) { ctx.save(); ctx.translate(ix, iy); ctx.rotate(0.3); ctx.fillRect(-11, -11, 22, 22); ctx.restore(); } });
    ctx.restore();
    body(); ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = C.merah; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(10, -h + 20); ctx.lineTo(28, -h - 40); ctx.lineTo(48, -h - 52); ctx.stroke();
    ctx.restore();
    if (o.nama !== false) t(ctx, o.nama || m.pendek, x, y + 44 * s + 16, Math.max(24, 34 * s), { weight: 800, align: "center", color: o.namaCol || m.col, a, kapur: o.kapur !== false });
  };
  // label model: bulatan warna + nama
  L.labelModel = function (ctx, k, x, y, size, o = {}) { const m = M[k]; ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    ctx.fillStyle = m.col; ctx.beginPath(); ctx.arc(x + size * 0.36, y - size * 0.34, size * 0.3, 0, TAU); ctx.fill();
    const w = t(ctx, o.pendek ? m.pendek : m.nama, x + size * 0.9, y, size, { weight: o.weight || 800, color: o.color || C.kapur, kapur: o.kapur !== false, fit: o.fit }); ctx.restore(); return w + size * 0.9; };
  // kertas tempel / catatan
  L.kertas = function (ctx, x, y, w, h, l, t0, fn, o = {}) {
    const p = pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x + w / 2, y + h / 2 + (1 - p.sp) * 26); ctx.rotate(o.rot || 0); ctx.translate(-w / 2, -h / 2);
    ctx.fillStyle = "rgba(0,0,0,0.32)"; ctx.fillRect(8, 10, w, h); ctx.fillStyle = o.fill || C.kertas; ctx.fillRect(0, 0, w, h);
    if (o.aksen) { ctx.fillStyle = o.aksen; ctx.fillRect(0, 0, 14, h); }
    if (o.selotip !== false) { ctx.fillStyle = "rgba(255,244,200,0.7)"; ctx.save(); ctx.translate(w / 2, -6); ctx.rotate(-0.04); ctx.fillRect(-60, -14, 120, 30); ctx.restore(); }
    fn(0, 0, w, h); ctx.restore();
  };
  // panel gelap di atas papan
  L.panel = function (ctx, x, y, w, h, o = {}) { ctx.fillStyle = o.fill || "rgba(10,22,19,0.82)"; ctx.beginPath(); ctx.roundRect(x, y, w, h, o.r || 16); ctx.fill();
    ctx.strokeStyle = o.stroke || C.garis; ctx.lineWidth = 2; ctx.stroke(); };
  // HP generik berisi pesan obrolan. pesan: [{s, t0, dari:"dia"|"aku"}]
  L.hp = function (ctx, x, y, h, pesan, l, o = {}) {
    const w = h * 0.5, a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.beginPath(); ctx.roundRect(14, 18, w, h, 48); ctx.fill();
    ctx.fillStyle = "#23262B"; ctx.beginPath(); ctx.roundRect(0, 0, w, h, 48); ctx.fill();
    ctx.fillStyle = "#ECE5DA"; ctx.beginPath(); ctx.roundRect(16, 16, w - 32, h - 32, 36); ctx.fill();
    ctx.fillStyle = "#2F6B57"; ctx.beginPath(); ctx.roundRect(16, 16, w - 32, 110, [36, 36, 0, 0]); ctx.fill();
    ctx.fillStyle = "#F2C94C"; ctx.beginPath(); ctx.arc(76, 72, 30, 0, TAU); ctx.fill(); t(ctx, "R", 76, 84, 32, { weight: 900, color: C.tinta, align: "center" });
    t(ctx, o.nama || "Bu Ratna (kantin)", 124, 66, 30, { weight: 800, color: "#FFF", fit: w - 150 }); t(ctx, o.status || "online", 124, 100, 22, { weight: 500, color: "#CFE7DC" });
    let yy = 160; const maxW = w - 120;
    pesan.forEach(p => { const pp = pop(l, p.t0, 0.35); if (pp.a <= 0) return; const ls = L.wrap(ctx, p.s, 27, maxW, { weight: 600 }), bh = ls.length * 36 + 30, bw = Math.min(maxW, Math.max(...ls.map(s => { ctx.font = `600 27px ${SANS}`; return ctx.measureText(s).width; }))) + 36;
      const bx = p.dari === "aku" ? w - 34 - bw : 34; ctx.save(); ctx.globalAlpha *= pp.a; ctx.translate(0, (1 - pp.sp) * 16);
      ctx.fillStyle = p.dari === "aku" ? "#D4F5C4" : "#FFFFFF"; ctx.beginPath(); ctx.roundRect(bx, yy, bw, bh, 18); ctx.fill();
      ls.forEach((s, i) => t(ctx, s, bx + 18, yy + 40 + i * 36, 27, { weight: 600, color: C.tinta }));
      if (p.jam) t(ctx, p.jam, bx + bw - 14, yy + bh - 8, 18, { weight: 500, color: C.tinta2, align: "right" });
      ctx.restore(); yy += bh + 16; });
    ctx.restore();
  };
  // papan menu harga: rows [{k, kiri, kanan}] gaya menu kantin (nama ....... harga)
  L.papanHarga = function (ctx, x, y, w, rows, l, t0, o = {}) {
    const rh = o.rh || 112; t(ctx, o.judul || "HARGA PER 1 JUTA TOKEN", x + w / 2, y, 44, { weight: 900, color: C.kuning, align: "center", kapur: true, a: ramp(l, t0, 0.5) });
    if (o.kolom) { t(ctx, o.kolom[0], x + w - 330, y + 70, 30, { weight: 700, color: C.kapur2, align: "right", kapur: true, a: ramp(l, t0, 0.5) }); t(ctx, o.kolom[1], x + w - 20, y + 70, 30, { weight: 700, color: C.kapur2, align: "right", kapur: true, a: ramp(l, t0, 0.5) }); }
    rows.forEach((r, i) => { const t1 = r.t0 != null ? r.t0 : t0 + 0.4 + i * 0.35, yy = y + 140 + i * rh; if (l < t1) return; const u = ramp(l, t1, 0.4);
      ctx.save(); ctx.globalAlpha *= u; L.gelas(ctx, r.k, x + 40, yy + 20, 0.42, { nama: false });
      const wn = L.labelModel(ctx, r.k, x + 90, yy, 46, { pendek: false, a: 1, fit: w - 560 });
      ctx.fillStyle = "rgba(243,241,231,0.35)"; for (let d = x + 110 + wn; d < x + w - 440; d += 18) ctx.fillRect(d, yy - 6, 6, 6);
      t(ctx, r.kiri, x + w - 330, yy, 48, { weight: 900, color: C.kapur, align: "right", kapur: true });
      t(ctx, r.kanan, x + w - 20, yy, 48, { weight: 900, color: r.sorot ? C.pink : C.kapur, align: "right", kapur: true });
      if (r.sorot && l > t1 + 0.4) { ctx.strokeStyle = C.pink; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x + w - 90, yy - 16, 110, 44, -0.03, 0, TAU * eio((l - t1 - 0.4) / 0.5)); ctx.stroke(); }
      ctx.restore(); });
  };
  // struk kasir: rows [[kiri, kanan, warna?]], o.total [label, nilai]
  L.struk = function (ctx, x, y, w, rows, l, t0, o = {}) {
    const rh = o.rh || 50, n = rows.length, h = 150 + n * rh + (o.total ? 110 : 30), keluar = eio((l - t0) / 1.0); if (keluar <= 0) return;
    ctx.save(); ctx.beginPath(); ctx.rect(x - 30, y - 10, w + 60, h * keluar + 40); ctx.clip(); ctx.translate(x, y - h * (1 - keluar));
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(10, 12, w, h); ctx.fillStyle = C.kertas; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h);
    for (let zx = w; zx > 0; zx -= 24) ctx.lineTo(zx - 12, h - 12), ctx.lineTo(zx - 24, h); ctx.closePath(); ctx.fill();
    t(ctx, o.judul || "STRUK", w / 2, 60, 36, { mono: true, weight: 800, color: C.tinta, align: "center" });
    t(ctx, o.sub || "", w / 2, 100, 22, { mono: true, weight: 500, color: C.tinta2, align: "center" });
    ctx.strokeStyle = C.tinta2; ctx.setLineDash([8, 8]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(24, 120); ctx.lineTo(w - 24, 120); ctx.stroke();
    rows.forEach((r, i) => { const tr = t0 + 0.6 + i * (o.jeda || 0.25); const a = ramp(l, tr, 0.3); t(ctx, r[0], 28, 170 + i * rh, o.size || 30, { mono: true, weight: 600, color: C.tinta, a, fit: w - 260 });
      t(ctx, r[1], w - 28, 170 + i * rh, o.size || 30, { mono: true, weight: 800, color: r[2] || C.tinta, align: "right", a }); });
    if (o.total) { const yy = 170 + n * rh; ctx.beginPath(); ctx.moveTo(24, yy - 18); ctx.lineTo(w - 24, yy - 18); ctx.stroke(); ctx.setLineDash([]);
      const a = ramp(l, t0 + 0.8 + n * (o.jeda || 0.25), 0.4); t(ctx, o.total[0], 28, yy + 32, 34, { mono: true, weight: 900, color: C.tinta, a }); t(ctx, o.total[1], w - 28, yy + 32, 34, { mono: true, weight: 900, color: o.total[2] || C.tinta, align: "right", a }); }
    ctx.setLineDash([]); ctx.restore();
  };
  // panel kode diff. baris: [jenis, teks] jenis "-" | "+" | " " | "…"; o.judul nama file; o.sorot indeks baris; o.u 0..1 kemunculan baris
  L.kode = function (ctx, x, y, w, baris, o = {}) {
    const size = o.size || 30, lh = size * 1.5, h = 78 + baris.length * lh + 26, a = o.a == null ? 1 : o.a; if (a <= 0.01) return h;
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "rgba(0,0,0,0.38)"; ctx.fillRect(x + 12, y + 14, w, h);
    ctx.fillStyle = C.kodeBg; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill(); ctx.fillStyle = "#22332D"; ctx.beginPath(); ctx.roundRect(x, y, w, 58, [14, 14, 0, 0]); ctx.fill();
    [C.merah, C.kuning, C.hijau].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 32 + i * 30, y + 29, 9, 0, TAU); ctx.fill(); });
    if (o.judul) t(ctx, o.judul, x + 130, y + 39, 24, { mono: true, weight: 600, color: C.kapur2, fit: w - 160 });
    const n = o.u == null ? baris.length : Math.floor(o.u * baris.length + 0.001);
    baris.slice(0, n).forEach(([j, s], i) => { const yy = y + 78 + i * lh;
      if (j === "-" || j === "+") { ctx.fillStyle = j === "-" ? C.kodeMin : C.kodePlus; ctx.fillRect(x + 6, yy - 4, w - 12, lh); }
      if (o.sorot != null && (o.sorot === i || (Array.isArray(o.sorot) && o.sorot.includes(i)))) { ctx.strokeStyle = C.kuning; ctx.lineWidth = 3; ctx.strokeRect(x + 6, yy - 4, w - 12, lh); }
      const col = j === "-" ? "#FFB4A6" : j === "+" ? "#BDF5CB" : j === "…" ? C.tinta2 : C.kapur;
      t(ctx, (j === " " || j === "…" ? "  " : j + " ") + s, x + 22, yy + size * 1.02, size, { mono: true, weight: 500, color: col, fit: w - 44 }); });
    ctx.restore(); return h;
  };
  // centang / silang kapur
  L.centang = function (ctx, x, y, s, ok, l, t0, o = {}) { const u = clamp((l - t0) / 0.35); if (u <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = o.col || (ok ? C.hijau : C.merah); ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
    if (ok) { const p = [[-22, 0], [-6, 18], [26, -22]]; ctx.moveTo(...p[0]); const k = u * 2; ctx.lineTo(lerp(p[0][0], p[1][0], Math.min(1, k)), lerp(p[0][1], p[1][1], Math.min(1, k))); if (k > 1) ctx.lineTo(lerp(p[1][0], p[2][0], k - 1), lerp(p[1][1], p[2][1], k - 1)); }
    else { ctx.moveTo(-20, -20); ctx.lineTo(lerp(-20, 20, Math.min(1, u * 2)), lerp(-20, 20, Math.min(1, u * 2))); if (u > 0.5) { ctx.moveTo(20, -20); ctx.lineTo(lerp(20, -20, (u - 0.5) * 2), lerp(-20, 20, (u - 0.5) * 2)); } }
    ctx.stroke(); ctx.restore(); };
  // lingkaran kapur menyorot sesuatu
  L.lingkari = function (ctx, x, y, rx, ry, l, t0, o = {}) { const u = eio((l - t0) / (o.d || 0.5)); if (u <= 0) return; ctx.save(); ctx.strokeStyle = o.col || C.pink; ctx.lineWidth = o.lw || 5;
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, o.rot || -0.04, -0.4, -0.4 + TAU * 1.04 * u); ctx.stroke(); ctx.restore(); };
  // panah kapur
  L.panah = function (ctx, x1, y1, x2, y2, l, t0, o = {}) { const u = eio((l - t0) / (o.d || 0.4)); if (u <= 0) return; const xe = lerp(x1, x2, u), ye = lerp(y1, y2, u), an = Math.atan2(y2 - y1, x2 - x1);
    ctx.save(); ctx.strokeStyle = o.col || C.kapur; ctx.lineWidth = o.lw || 6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(xe, ye); ctx.stroke();
    if (u > 0.95) { ctx.beginPath(); ctx.moveTo(xe, ye); ctx.lineTo(xe - 26 * Math.cos(an - 0.45), ye - 26 * Math.sin(an - 0.45)); ctx.moveTo(xe, ye); ctx.lineTo(xe - 26 * Math.cos(an + 0.45), ye - 26 * Math.sin(an + 0.45)); ctx.stroke(); } ctx.restore(); };
  // batang mendatar kapur: data [{k, v, lab}] (k = kunci model), o.maks, o.satuan
  L.batang = function (ctx, x, y, w, data, l, t0, o = {}) {
    const rh = o.rh || 100, maks = o.maks || Math.max(...data.map(d => d.v)), lw = o.labelW || 300;
    data.forEach((d, i) => { const tr = t0 + i * (o.jeda || 0.3), u = eio((l - tr) / 0.7); if (u <= 0) return; const yy = y + i * rh, m = M[d.k] || { col: d.col || C.kapur };
      L.labelModel(ctx, d.k, x, yy + 16, 40, { pendek: true, a: clamp(u * 2) });
      const bw = (w - lw - 260) * Math.max(0.006, d.v / maks) * u; ctx.fillStyle = m.col; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.roundRect(x + lw, yy - 22, bw, 50, 10); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = "rgba(255,255,255,0.4)"; ctx.lineWidth = 2; ctx.stroke();
      t(ctx, d.lab, x + lw + bw + 20, yy + 16, 40, { weight: 900, color: d.labCol || C.kapur, kapur: true, a: clamp((l - tr - 0.5) / 0.3) }); });
  };
  L.judul = function (ctx, s, l, t0, o = {}) { const y = o.y || 190; L.tulis(ctx, s, o.x || W / 2, y, o.size || 64, l, t0, { align: o.align || "center", color: o.color || C.kuning, weight: 900, dur: o.dur });
    if (o.garis !== false) { const u = eio((l - t0 - 0.3) / 0.6); if (u > 0) { ctx.save(); ctx.font = `900 ${o.size || 64}px ${SANS}`; const w = Math.min(1600, ctx.measureText(s).width); const x0 = (o.align === "left" ? o.x : (o.x || W / 2) - w / 2);
      ctx.strokeStyle = C.kapur; ctx.globalAlpha = 0.6; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, y + 26); ctx.quadraticCurveTo(x0 + w / 2, y + 34, x0 + w * u, y + 22); ctx.stroke(); ctx.restore(); } } };
  L.lencana = function (ctx, s, x, y, col, l, t0, o = {}) { const p = pop(l, t0); if (p.a <= 0) return; const sz = o.size || 36; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); ctx.scale(0.7 + 0.3 * p.sp, 0.7 + 0.3 * p.sp); ctx.rotate(o.rot || 0);
    ctx.font = `800 ${sz}px ${SANS}`; const w = ctx.measureText(s).width + sz * 1.2, h = sz * 1.8; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
    t(ctx, s, 0, sz * 0.36, sz, { weight: 800, color: o.ink || C.tinta, align: "center" }); ctx.restore(); };
  L.sumber = function (ctx, s, a = 1) { if (a <= 0.01) return; D.post(c => { c.save(); c.globalAlpha *= a; c.font = `500 24px ${MONO}`; const w = c.measureText(s).width + 36;
    c.fillStyle = "rgba(10,22,19,0.85)"; c.beginPath(); c.roundRect(W - 110 - w, 1080 - 150, w, 46, 10); c.fill(); t(c, s, W - 110 - w / 2, 1080 - 118, 24, { mono: true, weight: 500, color: C.kapur2, align: "center" }); c.restore(); }); };
  // terminal kecil
  L.terminal = function (ctx, x, y, w, h, baris, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.fillRect(x + 12, y + 14, w, h); ctx.fillStyle = "#0E1513"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
    ctx.fillStyle = "#1D2925"; ctx.beginPath(); ctx.roundRect(x, y, w, 52, [14, 14, 0, 0]); ctx.fill(); if (o.judul) t(ctx, o.judul, x + w / 2, y + 35, 24, { mono: true, weight: 600, color: C.kapur2, align: "center" });
    const sz = o.size || 30; baris.forEach((b, i) => { const s = typeof b === "string" ? { s: b } : b; t(ctx, s.s, x + 26, y + 100 + i * sz * 1.45, sz, { mono: true, weight: s.bold ? 800 : 500, color: s.col || C.kapur, fit: w - 52 }); });
    ctx.restore(); };
  // monitor kecil di meja untuk rekaman game; fn(x,y,w,h) menggambar layar
  L.monitor = function (ctx, x, y, w, fn, o = {}) { const h = w * 9 / 16, a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(0,0,0,0.38)"; ctx.fillRect(x + 16, y + 20, w + 40, h + 40);
    ctx.fillStyle = "#1E1F24"; ctx.beginPath(); ctx.roundRect(x - 20, y - 20, w + 40, h + 40, 18); ctx.fill();
    ctx.fillStyle = "#000"; ctx.fillRect(x, y, w, h); ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); fn(x, y, w, h); ctx.restore();
    ctx.fillStyle = "#2A2C33"; ctx.fillRect(x + w / 2 - 50, y + h + 20, 100, 36); ctx.fillRect(x + w / 2 - 130, y + h + 52, 260, 14);
    if (o.k) { const m = M[o.k]; ctx.fillStyle = m.col; ctx.beginPath(); ctx.roundRect(x - 20, y - 74, 30 + (ctx.font = `800 30px ${SANS}`, ctx.measureText(m.nama).width) + 30, 50, 12); ctx.fill(); t(ctx, m.nama, x + 10, y - 38, 30, { weight: 800, color: C.tinta }); }
    ctx.restore(); };

  // ---------- rekaman game (bingkai JPEG di aset/, daftar di rekam.js) ----------
  L.img = n => (K.aset && K.aset.img[n]) || null;
  L.bingkaiRek = function (k, detik) { const R = K.d28rem && K.d28rem[k]; if (!R || !R.length) return null; const f = Math.round(detik * 30);
    let lo = 0, hi = R.length - 1; if (f <= R[0]) return `rem_${k}_${String(R[0]).padStart(5, "0")}`;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (R[m] <= f) lo = m; else hi = m - 1; } return `rem_${k}_${String(R[lo]).padStart(5, "0")}`; };
  L.durRek = k => { const R = K.d28rem && K.d28rem[k]; return R && R.length ? R[R.length - 1] / 30 : 0; };
  // tampilkan rekaman k mulai detik "mulai" setelah berjalan d detik; o.loop ulang; o.zoom/fokus
  L.layarRek = function (ctx, k, mulai, d, x, y, w, h, o = {}) {
    const dur = L.durRek(k); let s = mulai + Math.max(0, d) * (o.laju || 1); if (o.loop && dur > 0) s = s % dur; const im = L.img(L.bingkaiRek(k, s));
    if (!im) { ctx.fillStyle = "#222"; ctx.fillRect(x, y, w, h); t(ctx, "rekaman " + k, x + w / 2, y + h / 2, 30, { align: "center", color: "#888" }); return; }
    if (o.zoom) { const z = o.zoom, [fx, fy] = o.fokus || [0.5, 0.5], sw = im.naturalWidth / z, sh = im.naturalHeight / z;
      ctx.drawImage(im, clamp(fx * im.naturalWidth - sw / 2, 0, im.naturalWidth - sw), clamp(fy * im.naturalHeight - sh / 2, 0, im.naturalHeight - sh), sw, sh, x, y, w, h); }
    else ctx.drawImage(im, x, y, w, h); };

  // ---------- Short vertikal: papan kapur hijau, palet kapur + kuning, lima gelas di kartu ajakan (dipakai short_dok.js) ----------
  D.shortBg = function (ctx, SW, SH, tt) {
    const gr = ctx.createLinearGradient(0, 0, SW, SH); gr.addColorStop(0, C.papan1); gr.addColorStop(0.6, C.papan0); gr.addColorStop(1, "#122722"); ctx.fillStyle = gr; ctx.fillRect(0, 0, SW, SH);
    ctx.save(); NODA.forEach(([x, y, rx, ry, rot, a]) => { ctx.globalAlpha = a; ctx.fillStyle = C.kapur; ctx.beginPath(); ctx.ellipse(x * SW / W, y * SH / HH, rx, ry, rot, 0, TAU); ctx.fill(); }); ctx.restore();
    ctx.fillStyle = "#7A4E2A"; ctx.fillRect(0, SH - 22, SW, 22); ctx.fillRect(0, 0, 14, SH); ctx.fillRect(SW - 14, 0, 14, SH);
  };
  Object.assign(D.P, { amber: C.kuning, kotak: "rgba(8,18,15,0.9)", ink: C.kapur, ink2: C.kapur2, violet: M.neon.col });
  D.ctaArt = (ctx, x, y, tt) => URUT.forEach((k, i) => L.gelas(ctx, k, x - 260 + i * 130, y - 20, 0.5, { nama: false }));

  L.reg = (seg, S) => { K.SCENES["d28_b" + seg] = function (ctx, b, l, tt, TL) { const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.latar(ctx, tt); }; };
})(typeof window !== "undefined" ? window : globalThis);
