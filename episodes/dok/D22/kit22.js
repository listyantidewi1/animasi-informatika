/* D22 — "Gurun pasir digital": perangkat gambar video worm AI Hulud. Repo = bukit pasir dengan papan petunjuk (file konfigurasi agen)
   di pintu masuknya, worm = garis pasir merah yang bergerak di bawah permukaan, agen AI = lentera toska. Layar terminal dan agen digambar
   dengan kode sebagai aplikasi generik (tanpa logo). Memakai helper teks dari ../D19/kit19.js (Kiko.d19: t, wrap, pop, ramp, butir, panah).
   Zona isi: x 110..1810, y 150..880. */
(function (g) {
  const K = g.Kiko, D = K.dok, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const C = {
    langit0: "#141020", langit1: "#2E2238", pasir: "#D9B47A", pasir2: "#B48A55", pasir3: "#7E5D39", pasir4: "#4A3624",
    krem: "#F4EDE1", krem2: "#B9AE9C", toska: "#4FD1C5", merah: "#E5484D", merah2: "#9E2A2E", kuning: "#F5A524", hijau: "#46A758",
    panel: "rgba(16,12,22,0.92)", garis: "rgba(244,237,225,0.18)", term: "#120E17", termBar: "#221A29"
  };
  const L = K.d22 = Object.assign(Object.create(L19), { C });
  L.C = C;
  const t = (ctx, s, x, y, size, o = {}) => L19.t(ctx, s, x, y, size, Object.assign({ color: C.krem }, o));
  L.t = t;
  L.reg = (seg, S) => { K.SCENES["d22_b" + seg] = function (ctx, b, l, tt, TL) { D.vig = 0.34; const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.latar(ctx, tt); }; };
  L.at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };

  // ---------- latar: langit malam, bintang, bulan, tiga lapis bukit pasir ----------
  const BINTANG = (() => { let a = 99; const r = () => (a = (a * 16807) % 2147483647) / 2147483647; return Array.from({ length: 140 }, () => [r() * W, r() * 620, r() * 1.6 + 0.4, r() * 6.28]); })();
  L.bukitY = (x, lapis, tt) => { const f = [0.0021, 0.0034, 0.0052][lapis], A = [60, 46, 34][lapis], base = [700, 790, 880][lapis], ph = [0.4, 2.1, 4.0][lapis];
    return base - A * Math.sin(x * f + ph + tt * 0.02 * (lapis + 1)) - A * 0.4 * Math.sin(x * f * 2.3 + ph * 1.7); };
  L.latar = function (ctx, tt, o = {}) {
    const gr = ctx.createLinearGradient(0, 0, 0, HH); gr.addColorStop(0, C.langit0); gr.addColorStop(0.65, C.langit1); gr.addColorStop(1, "#3A2630");
    ctx.fillStyle = gr; ctx.fillRect(-40, -40, W + 80, HH + 80);
    const sa = o.bintang == null ? 1 : o.bintang;
    if (sa > 0) { ctx.fillStyle = C.krem; BINTANG.forEach(([x, y, r, ph]) => { ctx.globalAlpha = sa * (0.25 + 0.4 * (0.5 + 0.5 * Math.sin(tt * 0.8 + ph))); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }); ctx.globalAlpha = 1; }
    if (o.bulan !== false) { D.glow(ctx, 1600, 190, 150, "#F4E3C1", 0.35); ctx.fillStyle = "#F1E2C4"; ctx.beginPath(); ctx.arc(1600, 190, 46, 0, TAU); ctx.fill();
      ctx.fillStyle = C.langit0; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(1622, 176, 42, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
    if (o.bukit === false) return;
    const warna = [C.pasir4, C.pasir3, C.pasir2], n = o.lapis == null ? 3 : o.lapis;
    for (let k = 0; k < n; k++) { ctx.fillStyle = warna[k]; ctx.globalAlpha = o.redup ? 0.55 : 1; ctx.beginPath(); ctx.moveTo(-40, HH + 40);
      for (let x = -40; x <= W + 40; x += 20) ctx.lineTo(x, L.bukitY(x, k, tt) + (o.turun || 0)); ctx.lineTo(W + 40, HH + 40); ctx.closePath(); ctx.fill(); }
    ctx.globalAlpha = 1;
    if (o.gelap) { ctx.fillStyle = `rgba(13,10,20,${o.gelap})`; ctx.fillRect(-40, -40, W + 80, HH + 80); }
  };
  // latar polos untuk adegan teks/diagram: langit + garis cakrawala pasir rendah
  L.latarPolos = (ctx, tt, o = {}) => L.latar(ctx, tt, Object.assign({ turun: 140, redup: true, bulan: false }, o));

  // ---------- bukit repo + papan petunjuk ----------
  // cx, lantai = kaki bukit, s = skala, o.sakit 0..1 (merah), o.papan = teks papan, o.nama = nama repo
  L.bukit = function (ctx, cx, lantai, s, tt, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, lantai); ctx.scale(s, s);
    const sakit = clamp(o.sakit || 0);
    if (sakit > 0) D.glow(ctx, 0, -60, 260, C.merah, 0.55 * sakit);
    const gr = ctx.createLinearGradient(0, -170, 0, 0); gr.addColorStop(0, o.terang ? "#E8C690" : C.pasir); gr.addColorStop(1, C.pasir3);
    ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(-200, 0); ctx.bezierCurveTo(-120, -10, -70, -170, 10, -170); ctx.bezierCurveTo(90, -170, 120, -20, 210, 0); ctx.closePath(); ctx.fill();
    // retakan merah saat sakit
    if (sakit > 0) { ctx.strokeStyle = D.hexA(C.merah, sakit); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-60, -40); ctx.lineTo(-20, -90); ctx.lineTo(10, -60); ctx.lineTo(50, -120); ctx.stroke(); }
    // pintu masuk (gua kecil)
    ctx.fillStyle = "#2A1D16"; ctx.beginPath(); ctx.ellipse(-30, -4, 46, 52, 0, Math.PI, 0); ctx.fill();
    if (o.papan) { // tiang + papan
      ctx.fillStyle = "#5B4330"; ctx.fillRect(-122, -120, 8, 120);
      ctx.font = `700 26px ${L19.MONO}`; const pw = Math.max(120, ctx.measureText(o.papan).width + 30);
      ctx.save(); ctx.translate(-118, -150); ctx.rotate(-0.03); ctx.fillStyle = o.papanWarna || "#E9DDC5"; ctx.fillRect(-pw / 2, -26, pw, 52); ctx.strokeStyle = "#5B4330"; ctx.lineWidth = 4; ctx.strokeRect(-pw / 2, -26, pw, 52);
      t(ctx, o.papan, 0, 9, 26, { mono: true, weight: 700, color: o.papanTeks || "#3A2A1C", align: "center" }); ctx.restore(); }
    if (o.nama) t(ctx, o.nama, 10, 50, 28, { mono: true, weight: 600, color: C.krem2, align: "center" });
    ctx.restore();
  };

  // ---------- worm: garis pasir bersegmen mengikuti lintasan fungsi p(u) -> [x,y], kepala di u = kepala ----------
  L.worm = function (ctx, p, kepala, panjang, tt, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01 || kepala <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    const n = o.n || 26, col = o.col || C.merah;
    for (let i = n - 1; i >= 0; i--) { const u = kepala - (i / n) * panjang; if (u < 0) continue; const [x, y] = p(u), r = (o.r || 16) * (1 - i / n * 0.6);
      const goy = Math.sin(tt * 6 - i * 0.6) * (o.goyang == null ? 6 : o.goyang);
      ctx.fillStyle = i === 0 ? col : D.hexA(col, 0.85 - i / n * 0.5); ctx.beginPath(); ctx.arc(x, y + goy, r, 0, TAU); ctx.fill(); }
    const [hx, hy] = p(kepala); D.glow(ctx, hx, hy, 60, col, 0.6);
    ctx.restore();
  };

  // ---------- lentera agen AI (toska) ----------
  L.agen = function (ctx, x, y, s, tt, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y + Math.sin(tt * 2) * 6); ctx.scale(s, s);
    D.glow(ctx, 0, 0, 120, o.col || C.toska, 0.5);
    ctx.fillStyle = "#1C2A2E"; ctx.beginPath(); ctx.roundRect(-40, -46, 80, 92, 18); ctx.fill(); ctx.strokeStyle = o.col || C.toska; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = o.col || C.toska; const kedip = (Math.sin(tt * 1.3) > 0.97) ? 0.15 : 1;
    if (o.tutup) { ctx.fillRect(-22, -6, 14, 4); ctx.fillRect(8, -6, 14, 4); }
    else { ctx.beginPath(); ctx.ellipse(-15, -6, 7, 9 * kedip, 0, 0, TAU); ctx.ellipse(15, -6, 7, 9 * kedip, 0, 0, TAU); ctx.fill(); }
    ctx.fillRect(-4, -70, 8, 24); ctx.beginPath(); ctx.arc(0, -74, 9, 0, TAU); ctx.fill();
    if (o.label) t(ctx, o.label, 0, 90, 26, { mono: true, weight: 700, color: o.col || C.toska, align: "center" });
    ctx.restore();
  };

  // ---------- terminal generik ----------
  // items: [{at, cmd, dur} | {at, out, col}] ; o.cwd, o.judul, o.size
  L.terminal = function (ctx, x, y, w, h, items, l, tt, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const sz = o.size || 30, lh = sz * 1.42, padX = 28, barH = 50;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(x + 14, y + 14, w, h);
    ctx.fillStyle = C.term; ctx.fillRect(x, y, w, h); ctx.fillStyle = C.termBar; ctx.fillRect(x, y, w, barH);
    ["#E5484D", "#F5A524", "#46A758"].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 30 + i * 30, y + 25, 9, 0, TAU); ctx.fill(); });
    t(ctx, o.judul || "Terminal", x + w / 2, y + 34, 24, { weight: 600, color: C.krem2, align: "center" });
    if (o.label) t(ctx, o.label, x + w - 24, y + 34, 22, { mono: true, weight: 700, color: o.labelCol || C.kuning, align: "right" });
    const prompt = it => (it.cwd || o.cwd || "~/proyek") + " $ ";
    const rows = [];
    items.forEach(it => { if (l < it.at) return;
      if (it.cmd != null) { const n = Math.floor(it.cmd.length * clamp((l - it.at) / Math.max(0.01, it.dur || it.cmd.length / 22))); rows.push({ cmd: true, p: prompt(it), s: it.cmd.slice(0, n), ketik: n < it.cmd.length }); }
      else rows.push({ s: it.out, col: it.col, tebal: it.tebal, hl: it.hl }); });
    const last = items[items.length - 1];
    if (o.promptAkhir !== false && last && (!rows.length || (!rows[rows.length - 1].cmd && l >= last.at + 0.3))) rows.push({ cmd: true, p: prompt(last), s: "", ketik: true });
    ctx.font = `500 ${sz}px ${L19.MONO}`; const cw = ctx.measureText("M").width, maxC = Math.max(10, Math.floor((w - padX * 2) / cw));
    const disp = []; rows.forEach(r => { const full = r.cmd ? r.p + r.s : r.s; const n = Math.max(1, Math.ceil(full.length / maxC));
      for (let k = 0; k < n; k++) disp.push(Object.assign({}, r, { a0: k * maxC, a1: Math.min(full.length, (k + 1) * maxC), full, akhir: k === n - 1 })); });
    const maxR = Math.floor((h - barH - 24) / lh), mulai = Math.max(0, disp.length - maxR);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y + barH, w, h - barH); ctx.clip();
    disp.slice(mulai).forEach((r, i) => { const by = y + barH + 16 + (i + 1) * lh - lh * 0.25; let cx = x + padX;
      if (r.hl) { ctx.fillStyle = D.hexA(r.hl, 0.22); ctx.fillRect(x + 6, by - sz * 0.95, w - 12, lh); ctx.fillStyle = r.hl; ctx.fillRect(x + 6, by - sz * 0.95, 6, lh); }
      if (r.cmd) { const pl = r.p.length, pe = Math.min(r.a1, Math.max(r.a0, pl));
        if (pe > r.a0) cx += t(ctx, r.full.slice(r.a0, pe), cx, by, sz, { mono: true, weight: 600, color: C.toska });
        const tw = t(ctx, r.full.slice(Math.max(r.a0, pl), r.a1), cx, by, sz, { mono: true, weight: 600, color: C.krem });
        if (r.ketik && r.akhir && Math.sin(tt * 7) > -0.3) { ctx.fillStyle = C.krem; ctx.fillRect(cx + tw + 3, by - sz * 0.8, sz * 0.55, sz * 0.95); } }
      else t(ctx, r.full.slice(r.a0, r.a1), cx, by, sz, { mono: true, weight: r.tebal ? 700 : 500, color: r.col || C.krem2 }); });
    ctx.restore(); ctx.restore();
  };

  // ---------- panel kode (JSON / yml) gelap ----------
  L.kode = function (ctx, x, y, w, judul, lines, l, t0, o = {}) {
    const p = L19.pop(l, t0); if (p.a <= 0) return; const sz = o.size || 30, lh = sz * 1.5, h = lines.length * lh + 90;
    ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 18);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(x + 12, y + 12, w, h); ctx.fillStyle = C.term; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = C.termBar; ctx.fillRect(x, y, w, 52); t(ctx, judul, x + 24, y + 36, 24, { mono: true, weight: 700, color: o.judulCol || C.kuning });
    lines.forEach((s, i) => { const by = y + 52 + 26 + (i + 1) * lh - lh * 0.3, hl = o.hl && o.hl[i];
      if (hl) { const ha = hl.a == null ? 1 : hl.a; ctx.fillStyle = D.hexA(hl.col || C.merah, 0.25 * ha); ctx.fillRect(x + 4, by - sz * 1.02, w - 8, lh); ctx.fillStyle = D.hexA(hl.col || C.merah, ha); ctx.fillRect(x + 4, by - sz * 1.02, 6, lh); }
      let cx = x + 28; const re = /("[^"]*")(\s*:)?/g; let m, last = 0;
      while ((m = re.exec(s))) { if (m.index > last) cx += t(ctx, s.slice(last, m.index), cx, by, sz, { mono: true, weight: 500, color: C.krem2 });
        cx += t(ctx, m[1], cx, by, sz, { mono: true, weight: 600, color: m[2] ? "#9CC9F5" : "#E9C46A" }); if (m[2]) cx += t(ctx, m[2], cx, by, sz, { mono: true, weight: 500, color: C.krem2 }); last = m.index + m[0].length; }
      if (last < s.length) t(ctx, s.slice(last), cx, by, sz, { mono: true, weight: 500, color: C.krem2 }); });
    ctx.restore(); return { x, y, w, h };
  };

  // ---------- teks & kartu ----------
  L.judul = function (ctx, s, l, t0, o = {}) { const u = L19.ramp(l, t0, 0.5); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.translate(0, (1 - u) * 14);
    if (o.kecil) t(ctx, o.kecil, o.x || 130, (o.y || 210) - 66, 30, { mono: true, weight: 700, color: o.aksen || C.kuning, ls: 2 });
    t(ctx, s, o.x || 130, o.y || 210, o.size || 64, { weight: 800, color: o.col || C.krem, fit: o.fit || 1660, align: o.align || "left" }); ctx.restore(); };
  L.lencana = function (ctx, s, x, y, col, l, t0, o = {}) { const p = L19.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); ctx.rotate(o.rot || -0.03); const sc = lerp(1.3, 1, p.sp); ctx.scale(sc, sc);
    const sz = o.size || 44; ctx.font = `900 ${sz}px ${L19.SANS}`; const w = ctx.measureText(s).width + sz * 1.1, h = sz * 1.7;
    if (o.isi !== false) { ctx.fillStyle = col; ctx.fillRect(-w / 2, -h / 2, w, h); } else { ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.strokeRect(-w / 2, -h / 2, w, h); }
    t(ctx, s, 0, sz * 0.36, sz, { weight: 900, color: o.isi === false ? col : (o.txt || "#120E17"), align: "center" }); ctx.restore(); };
  L.kartu = function (ctx, x, y, w, h, col, l, t0, isi, o = {}) { const p = L19.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 20);
    ctx.fillStyle = o.bg || C.panel; ctx.fillRect(x, y, w, h); ctx.fillStyle = col; ctx.fillRect(x, y, 8, h); ctx.strokeStyle = C.garis; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
    isi(x, y, w, h); ctx.restore(); };
  L.stat = function (ctx, x, y, w, h, angka, ket, col, l, t0) { L.kartu(ctx, x, y, w, h, col, l, t0, () => {
    t(ctx, angka, x + 40, y + h * 0.5 + 10, Math.min(110, h * 0.5), { weight: 900, color: col, fit: w - 70 });
    t(ctx, ket, x + 40, y + h * 0.5 + 64, 30, { weight: 600, color: C.krem2, fit: w - 70 }); }); };
  L.butir = (ctx, items, x, y, w, l, o = {}) => L19.butir(ctx, items, x, y, w, l, o);
  L.para = (ctx, s, x, y, size, maxW, o = {}) => L19.para(ctx, s, x, y, size, maxW, Object.assign({ color: C.krem }, o));
  L.sumber = (ctx, s, a = 1) => D.post(c => { if (a <= 0.01) return; c.save(); c.globalAlpha *= a; c.font = `500 26px ${L19.MONO}`; const w = c.measureText("Sumber: " + s).width + 32;
    c.fillStyle = "rgba(13,10,20,0.85)"; c.fillRect(110, 846, w, 46); c.strokeStyle = C.garis; c.lineWidth = 2; c.strokeRect(110, 846, w, 46);
    t(c, "Sumber: " + s, 126, 878, 26, { mono: true, weight: 500, color: C.krem2 }); c.restore(); });
  // ikon kecil: folder, file, kunci, gembok
  L.ikon = function (ctx, jenis, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col || C.krem; ctx.strokeStyle = col || C.krem; ctx.lineWidth = 5;
    if (jenis === "folder") { ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(-12, -26); ctx.lineTo(-4, -16); ctx.lineTo(40, -16); ctx.lineTo(40, 30); ctx.lineTo(-40, 30); ctx.closePath(); ctx.fill(); }
    else if (jenis === "file") { ctx.beginPath(); ctx.moveTo(-28, -38); ctx.lineTo(14, -38); ctx.lineTo(30, -22); ctx.lineTo(30, 38); ctx.lineTo(-28, 38); ctx.closePath(); ctx.fill(); }
    else if (jenis === "kunci") { ctx.beginPath(); ctx.arc(-16, 0, 16, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(36, 0); ctx.moveTo(26, 0); ctx.lineTo(26, 12); ctx.moveTo(34, 0); ctx.lineTo(34, 10); ctx.stroke(); }
    else if (jenis === "gembok") { ctx.beginPath(); ctx.arc(0, -14, 16, Math.PI, 0); ctx.stroke(); ctx.fillRect(-24, -14, 48, 40); }
    else if (jenis === "paket") { ctx.fillRect(-32, -28, 64, 56); ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(-4, -28, 8, 56); }
    ctx.restore(); };

  // ---------- peta gurun: n bukit kecil (titik repo); k pertama menyala merah ----------
  const PETA = (() => { let a = 7; const r = () => (a = (a * 16807) % 2147483647) / 2147483647; return Array.from({ length: 420 }, () => [r(), r(), r()]); })();
  L.peta = function (ctx, x, y, w, h, n, k, tt, o = {}) { const a0 = o.a == null ? 1 : o.a; if (a0 <= 0.01) return; ctx.save(); ctx.globalAlpha *= a0; const a = ctx.globalAlpha;
    ctx.fillStyle = "rgba(74,54,36,0.55)"; ctx.fillRect(x, y, w, h); ctx.strokeStyle = C.garis; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
    for (let i = 0; i < n; i++) { const [u, v, ph] = PETA[i % PETA.length], px = x + 20 + u * (w - 40), py = y + 24 + v * (h - 44), on = i < k;
      ctx.fillStyle = on ? C.merah : C.pasir2; ctx.globalAlpha = a * (on ? 0.9 + 0.1 * Math.sin(tt * 5 + ph * 9) : 0.45);
      ctx.beginPath(); ctx.moveTo(px - 9, py + 5); ctx.quadraticCurveTo(px, py - 12, px + 9, py + 5); ctx.closePath(); ctx.fill();
      if (on && i >= k - 6) D.glow(ctx, px, py, 26, C.merah, 0.5); }
    ctx.restore(); };
  // ---------- jam analog: menit m (0..60) ----------
  L.jam = function (ctx, x, y, r, jam, menit, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
    ctx.fillStyle = C.panel; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = C.krem2; ctx.lineWidth = 5; ctx.stroke();
    if (o.sapu != null) { ctx.fillStyle = D.hexA(C.merah, 0.35); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 8, -Math.PI / 2 + o.sapu0 / 60 * TAU, -Math.PI / 2 + o.sapu / 60 * TAU); ctx.closePath(); ctx.fill(); }
    for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; ctx.fillStyle = C.krem2; ctx.fillRect(Math.cos(an) * (r - 16) - 3, Math.sin(an) * (r - 16) - 3, 6, 6); }
    const am = -Math.PI / 2 + menit / 60 * TAU, aj = -Math.PI / 2 + ((jam % 12) + menit / 60) / 12 * TAU;
    ctx.strokeStyle = C.krem; ctx.lineCap = "round"; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(aj) * r * 0.5, Math.sin(aj) * r * 0.5); ctx.stroke();
    ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(am) * r * 0.8, Math.sin(am) * r * 0.8); ctx.stroke();
    ctx.fillStyle = C.krem; ctx.beginPath(); ctx.arc(0, 0, 8, 0, TAU); ctx.fill(); ctx.restore(); };
  // ---------- jendela agen generik (tanpa logo): judul, isi baris, kotak prompt ----------
  L.jendelaAgen = function (ctx, x, y, w, h, l, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(x + 14, y + 14, w, h); ctx.fillStyle = C.term; ctx.fillRect(x, y, w, h); ctx.fillStyle = C.termBar; ctx.fillRect(x, y, w, 50);
    ["#E5484D", "#F5A524", "#46A758"].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 30 + i * 30, y + 25, 9, 0, TAU); ctx.fill(); });
    t(ctx, o.judul || "Terminal · claude", x + w / 2, y + 34, 24, { weight: 600, color: C.krem2, align: "center" });
    (o.baris || []).forEach((r, i) => t(ctx, r.s, x + 30, y + 100 + i * 46, r.size || 30, { mono: true, weight: r.tebal ? 700 : 500, color: r.col || C.krem2, fit: w - 60 }));
    const py = y + h - 110; ctx.strokeStyle = D.hexA(C.toska, 0.7); ctx.lineWidth = 3; ctx.strokeRect(x + 24, py, w - 48, 76);
    t(ctx, ">", x + 46, py + 50, 34, { mono: true, weight: 700, color: C.toska });
    if (o.ketik) t(ctx, o.ketik, x + 86, py + 50, 32, { mono: true, weight: 500, color: C.krem });
    else if (Math.sin(tt * 6) > -0.2) { ctx.fillStyle = C.krem; ctx.fillRect(x + 86, py + 22, 18, 36); }
    if (o.petunjuk) t(ctx, o.petunjuk, x + 30, y + h - 14 + 0, 22, { mono: true, weight: 500, color: D.hexA(C.krem2, 0.8) });
    ctx.restore(); };
  // ---------- kotak dialog (mis. pertanyaan trust) ----------
  L.dialog = function (ctx, x, y, w, judul, isi, opsi, pilih, l, t0, o = {}) { const p = L19.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 16);
    const sz = o.size || 30, lh = sz * 1.4; let yy = y + 64; const ls = []; isi.forEach(s => L19.wrap(ctx, s.s || s, sz, w - 60, { mono: true, weight: 500 }).forEach((ln, k) => ls.push({ s: ln, col: s.col, gap: k === 0 && ls.length })));
    const h = 80 + ls.length * lh + ls.filter(r => r.gap).length * 10 + opsi.length * (lh + 6) + 40;
    ctx.fillStyle = C.term; ctx.fillRect(x, y, w, h); ctx.strokeStyle = o.col || C.kuning; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h);
    t(ctx, judul, x + 30, yy, sz + 2, { mono: true, weight: 700, color: o.col || C.kuning }); yy += 20;
    ls.forEach(r => { if (r.gap) yy += 10; yy += lh; t(ctx, r.s, x + 30, yy, sz, { mono: true, weight: 500, color: r.col || C.krem }); });
    yy += 24; opsi.forEach((s, i) => { yy += lh + 6; const on = i === pilih;
      if (on) { ctx.fillStyle = D.hexA(o.pilihCol || C.toska, 0.2); ctx.fillRect(x + 20, yy - sz * 1.02, w - 40, lh + 2); }
      t(ctx, (on ? "❯ " : "  ") + s, x + 30, yy, sz, { mono: true, weight: on ? 700 : 500, color: on ? (o.pilihCol || C.toska) : C.krem2 }); });
    ctx.restore(); return h; };
})(typeof window !== "undefined" ? window : globalThis);
