/* D33 — "Ruang server malam": perangkat gambar tutorial backup anti ransomware (lanjutan praktik D25).
   Dua mesin: TOKO (oranye, berkanopi toko) dan GUDANG (toska, berpintu brankas). Gudang append-only digambarkan sebagai celengan
   (bisa memasukkan, tidak bisa mengambil). Terminal Linux gelap dengan prompt root@toko / root@gudang, berkas diketik di nano.
   Isi terminal dibaca dari Kiko.d33data (data33.js, dari log uji asli). Semua digambar dengan kode, tanpa logo merek.
   Zona isi: x 110..1810, y 108..830; label "Salin dari" di y 842..894. */
(function (g) {
  const K = g.Kiko, D = K.dok;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const SANS = "Inter, 'Segoe UI', sans-serif", MONO = "'DejaVu Sans Mono', 'JetBrains Mono', monospace";
  const C = {
    malam0: "#05080F", malam1: "#0B1324", malam2: "#13203A", rak: "#0E1628", rak2: "#18233B",
    ink: "#EAF2FF", ink2: "#9FB0CC", dim: "#5C6B88", garis: "rgba(234,242,255,0.14)", panel: "rgba(9,14,26,0.94)",
    toko: "#FF9F43", toko2: "#C46A16", gudang: "#2ED3C6", gudang2: "#16958B", merah: "#FF4D5E", hijau: "#5BE38A", kuning: "#FFC24B", ungu: "#A78BFA",
    term: "#0A0E16", termBar: "#1B2233", termBar2: "#252E42", promptG: "#8AE234", promptB: "#729FCF", out: "#D3D7CF", cmd: "#FFFFFF"
  };
  const L = K.d33 = { C, SANS, MONO };
  const REPO = "github.com/listyantidewi1/animasi-informatika/blob/main/bahan-tutorial/backup-offsite/";
  L.REPO = REPO;
  const IP = { toko: "203.0.113.10", gudang: "203.0.113.20" };
  L.IP = IP;
  L.reg = (seg, S) => { K.SCENES["d33_b" + seg] = function (ctx, b, l, tt, TL) { D.vig = 0.3; const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.beatLayar(ctx, b, l, tt); }; };
  L.at = (b, s, d = 0) => { let v; try { v = D.at(b, s); } catch (e) { v = null; } return v == null || isNaN(v) ? d : v; };
  L.ramp = (l, t0, d = 0.6) => eio((l - t0) / d);
  L.pop = (l, t0, d = 0.45) => { const u = (l - t0) / d; return { a: clamp(u * 1.6), sp: u <= 0 ? 0 : D.spring(u * d, 10, 0.5) }; };
  const ramp = L.ramp;

  // ---------- teks ----------
  L.t = function (ctx, s, x, y, size, o = {}) {
    s = String(s); const fam = o.mono ? MONO : SANS; let sz = size; ctx.font = `${o.weight || 600} ${sz}px ${fam}`;
    while (o.fit && sz > 16 && ctx.measureText(s).width > o.fit) { sz -= 2; ctx.font = `${o.weight || 600} ${sz}px ${fam}`; }
    if (o.ls != null) ctx.letterSpacing = o.ls + "px";
    const a = o.a == null ? 1 : o.a; ctx.textAlign = o.align || "left"; ctx.textBaseline = o.base || "alphabetic";
    if (a > 0.01) { ctx.save(); ctx.globalAlpha *= Math.min(1, a); ctx.fillStyle = o.color || C.ink; ctx.fillText(s, x, y); ctx.restore(); }
    const w = ctx.measureText(s).width; if (o.ls != null) ctx.letterSpacing = "0px"; return w;
  };
  L.wrap = function (ctx, s, size, maxW, o = {}) {
    ctx.font = `${o.weight || 600} ${size}px ${o.mono ? MONO : SANS}`; const out = []; let cur = "";
    String(s).split(" ").forEach(w => { const tt = cur ? cur + " " + w : w; if (ctx.measureText(tt).width > maxW && cur) { out.push(cur); cur = w; } else cur = tt; }); if (cur) out.push(cur); return out;
  };
  L.para = function (ctx, s, x, y, size, maxW, o = {}) { const ls = L.wrap(ctx, s, size, maxW, o), lh = size * (o.lh || 1.3); ls.forEach((ln, i) => L.t(ctx, ln, x, y + i * lh, size, o)); return ls.length * lh; };
  L.judul = function (ctx, s, l, t0, o = {}) {
    const u = ramp(l, t0, 0.5); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.translate(0, (1 - u) * 16);
    if (o.kecil) o = Object.assign({}, o, { y: Math.max(o.y || 200, 232) });
    if (o.kecil) L.t(ctx, o.kecil, o.x || 130, (o.y || 200) - 66, 32, { mono: true, weight: 700, color: o.aksen || C.gudang, ls: 2, align: o.align });
    L.t(ctx, s, o.x || 130, o.y || 200, o.size || 66, { weight: 800, color: o.col || C.ink, fit: o.fit || 1660, align: o.align || "left" }); ctx.restore();
  };

  // ---------- latar: ruang server malam ----------
  const RAK = (() => { let a = 77; const r = () => (a = (a * 16807) % 2147483647) / 2147483647; return Array.from({ length: 9 }, (_, i) => ({ x: -60 + i * 235, h: 520 + r() * 120, led: Array.from({ length: 14 }, () => [r(), r(), r()]) })); })();
  L.latar = function (ctx, tt, o = {}) {
    const gr = ctx.createLinearGradient(0, 0, 0, HH); gr.addColorStop(0, C.malam0); gr.addColorStop(0.72, C.malam1); gr.addColorStop(0.721, "#0A0F1C"); gr.addColorStop(1, "#04060B");
    ctx.fillStyle = gr; ctx.fillRect(-60, -60, W + 120, HH + 120);
    // rak server di dinding belakang
    RAK.forEach((r, i) => { const top = 778 - r.h; ctx.fillStyle = C.rak; ctx.fillRect(r.x, top, 200, r.h); ctx.strokeStyle = "rgba(120,150,200,0.08)"; ctx.lineWidth = 2; ctx.strokeRect(r.x, top, 200, r.h);
      for (let k = 0; k < 14; k++) { const yy = top + 22 + k * (r.h - 40) / 14; ctx.fillStyle = C.rak2; ctx.fillRect(r.x + 14, yy, 172, (r.h - 40) / 14 - 8);
        const [p, q, c] = r.led[k], on = Math.sin(tt * (1.5 + p * 5) + q * 9) > 0.2 - c * 0.5; if (!on) continue;
        ctx.fillStyle = c > 0.85 ? "rgba(255,194,75,0.85)" : "rgba(91,227,138,0.8)"; ctx.fillRect(r.x + 160, yy + 6, 6, 6); ctx.fillRect(r.x + 146, yy + 6, 6, 6 * (q > 0.5)); } });
    // lantai berkilau
    ctx.strokeStyle = "rgba(46,211,198,0.06)"; ctx.lineWidth = 2; for (let i = -10; i <= 10; i++) { ctx.beginPath(); ctx.moveTo(960 + i * 60, 779); ctx.lineTo(960 + i * 260, HH + 40); ctx.stroke(); }
    for (let k = 0; k < 6; k++) { const y = 790 + k * k * 9; ctx.beginPath(); ctx.moveTo(-60, y); ctx.lineTo(W + 60, y); ctx.stroke(); }
    // kabut biru di tengah
    D.glow(ctx, 960, 460, 900, "#1F3A6B", 0.35);
    if (o.merah) { ctx.fillStyle = `rgba(255,77,94,${0.10 * o.merah * (0.75 + 0.25 * Math.sin(tt * 4))})`; ctx.fillRect(-60, -60, W + 120, HH + 120); }
    if (o.gelap) { ctx.fillStyle = `rgba(3,5,10,${o.gelap})`; ctx.fillRect(-60, -60, W + 120, HH + 120); }
  };

  // ---------- panel/kartu ----------
  L.kartu = function (ctx, x, y, w, h, col, l, t0, isi, o = {}) {
    const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a * (o.a == null ? 1 : o.a); ctx.translate(0, (1 - p.sp) * 26);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.roundRect(x + 10, y + 12, w, h, 20); ctx.fill();
    ctx.fillStyle = o.bg || C.panel; ctx.beginPath(); ctx.roundRect(x, y, w, h, 20); ctx.fill();
    ctx.strokeStyle = D.hexA(col, 0.85); ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, 12, h, [20, 0, 0, 20]); ctx.fill();
    if (isi) isi(x, y, w, h); ctx.restore();
  };
  L.lencana = function (ctx, s, x, y, col, l, t0, o = {}) { const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); ctx.rotate(o.rot || 0); const sc = lerp(1.35, 1, p.sp); ctx.scale(sc, sc);
    const sz = o.size || 50; ctx.font = `800 ${sz}px ${o.mono ? MONO : SANS}`; const w = ctx.measureText(s).width + sz * 1.1, h = sz * 1.75;
    ctx.fillStyle = o.isi ? col : "rgba(9,14,26,0.92)"; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 12); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.stroke();
    L.t(ctx, s, 0, sz * 0.36, sz, { mono: o.mono, weight: 800, color: o.isi ? (o.txt || "#0A0E16") : col, align: "center" }); ctx.restore(); };
  L.chip = function (ctx, s, x, y, col, a = 1, o = {}) { if (a <= 0.01) return 0; const sz = o.size || 30; ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${sz}px ${o.sans ? SANS : MONO}`;
    const w = ctx.measureText(s).width + sz * 1.0, h = sz * 1.6, x0 = o.align === "center" ? x - w / 2 : o.align === "right" ? x - w : x;
    ctx.fillStyle = o.isi ? col : "rgba(9,14,26,0.92)"; ctx.beginPath(); ctx.roundRect(x0, y - h / 2, w, h, h / 2); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.stroke();
    L.t(ctx, s, x0 + sz * 0.5, y + sz * 0.36, sz, { mono: !o.sans, weight: 700, color: o.isi ? "#0A0E16" : (o.txt || col) }); ctx.restore(); return w; };
  L.daftar = function (ctx, items, x, y, w, l, o = {}) { const sz = o.size || 42, lh = o.lh || sz * 1.8;
    items.forEach((it, i) => { const p = L.pop(l, it.at); if (p.a <= 0) return; const yy = y + i * lh; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate((1 - p.sp) * 24, 0);
      const col = it.col || C.gudang; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, yy - sz * 0.88, sz * 1.15, sz * 1.15, 10); ctx.fill();
      L.t(ctx, it.n || "✓", x + sz * 0.575, yy - sz * 0.05, sz * 0.7, { weight: 900, color: "#0A0E16", align: "center" });
      L.t(ctx, it.s, x + sz * 1.6, yy, sz, { weight: 700, color: C.ink, fit: w - sz * 1.7 });
      if (it.ket) L.t(ctx, it.ket, x + sz * 1.6, yy + sz * 0.95, sz * 0.62, { weight: 500, color: C.ink2, fit: w - sz * 1.7, mono: it.mono }); ctx.restore(); }); };
  // panah bertahap dari (x1,y1) ke (x2,y2); u 0..1; o.putus = titik henti (0..1) dengan tanda silang
  L.panah = function (ctx, x1, y1, x2, y2, col, u, o = {}) { if (u <= 0) return; const stop = o.putus != null ? Math.min(u, o.putus) : u, x = lerp(x1, x2, stop), y = lerp(y1, y2, stop);
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = o.lw || 9; ctx.lineCap = "round"; if (o.dash) ctx.setLineDash(o.dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x, y); ctx.stroke(); ctx.setLineDash([]);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    if (o.putus == null || u < o.putus) { if (u >= 0.98 || o.putus == null) { ctx.translate(x, y); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-26, -20); ctx.lineTo(-26, 20); ctx.closePath(); ctx.fill(); } }
    else { const s = 26; ctx.translate(x, y); ctx.strokeStyle = C.merah; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-s, -s); ctx.lineTo(s, s); ctx.moveTo(s, -s); ctx.lineTo(-s, s); ctx.stroke(); }
    ctx.restore(); if (o.label && u > 0.3) L.chip(ctx, o.label, (x1 + x2) / 2, (y1 + y2) / 2 - (o.ly || 50), o.labelCol || col, clamp((u - 0.3) / 0.3), { align: "center", size: o.lsz || 30, sans: true }); };
  L.gembok = function (ctx, x, y, s, col, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = "#C9D2E0"; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, o.buka ? -44 : -26, 22, Math.PI, 0); if (!o.buka) { ctx.lineTo(22, -10); ctx.moveTo(-22, -26); ctx.lineTo(-22, -10); } ctx.stroke();
    ctx.fillStyle = col || C.merah; ctx.beginPath(); ctx.roundRect(-34, -14, 68, 56, 8); ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.arc(0, 8, 7, 0, TAU); ctx.fill(); ctx.fillRect(-3, 8, 6, 16); ctx.restore(); };
  L.kunci = function (ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(-30, 0, 22, 0, TAU); ctx.stroke(); ctx.fillRect(-8, -5, 70, 10); ctx.fillRect(40, 0, 9, 22); ctx.fillRect(56, 0, 9, 16); ctx.restore(); };

  // ---------- mesin: (x,y) = tengah bawah; jenis "toko" | "gudang"; o.label, o.ket, o.glow, o.kunci 0..1, o.a ----------
  L.mesin = function (ctx, x, y, s, jenis, tt, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    const col = jenis === "toko" ? C.toko : jenis === "gudang" ? C.gudang : (o.col || C.ungu), col2 = jenis === "toko" ? C.toko2 : C.gudang2, w = 250, h = 300;
    if (o.glow) D.glow(ctx, 0, -h / 2, 300, o.glow === true ? col : o.glow, 0.45);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(0, 6, w * 0.62, 16, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#151D30"; ctx.beginPath(); ctx.roundRect(-w / 2, -h, w, h, 16); ctx.fill(); ctx.strokeStyle = D.hexA(col, 0.7); ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = col; ctx.fillRect(-w / 2 + 14, -h + 16, 10, h - 32);
    if (jenis === "gudang") {   // pintu brankas
      ctx.fillStyle = "#1E2940"; ctx.beginPath(); ctx.roundRect(-w / 2 + 40, -h + 30, w - 70, h - 60, 12); ctx.fill(); ctx.strokeStyle = D.hexA(col, 0.5); ctx.lineWidth = 3; ctx.stroke();
      const cx = 18, cy = -h / 2; ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(cx, cy, 58, 0, TAU); ctx.stroke();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate((o.putar || 0) + tt * 0.05); ctx.lineWidth = 6; for (let k = 0; k < 6; k++) { ctx.rotate(TAU / 6); ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(48, 0); ctx.stroke(); } ctx.restore();
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx, cy, 14, 0, TAU); ctx.fill();
      ctx.fillStyle = "#C9D2E0"; ctx.fillRect(w / 2 - 34, cy - 40, 10, 80);
    } else {   // toko: rak drive + kanopi
      for (let k = 0; k < 5; k++) { const yy = -h + 40 + k * 50; ctx.fillStyle = "#1E2940"; ctx.fillRect(-w / 2 + 40, yy, w - 70, 38);
        const on = Math.sin(tt * (2.5 + k) + k * 1.3) > -0.2; ctx.fillStyle = o.kunci > 0.5 ? C.merah : on ? C.hijau : "#21412E"; ctx.beginPath(); ctx.arc(w / 2 - 50, yy + 19, 6, 0, TAU); ctx.fill();
        ctx.fillStyle = "#2B3956"; ctx.fillRect(-w / 2 + 56, yy + 14, 100, 10); }
      // kanopi bergaris
      const kw = w + 40, n = 7, sw = kw / n; for (let k = 0; k < n; k++) { ctx.fillStyle = k % 2 ? "#F3EEE4" : col; ctx.beginPath(); ctx.moveTo(-kw / 2 + k * sw, -h - 50); ctx.lineTo(-kw / 2 + (k + 1) * sw, -h - 50); ctx.lineTo(-kw / 2 + (k + 1) * sw, -h - 6); ctx.arc(-kw / 2 + (k + 0.5) * sw, -h - 6, sw / 2, 0, Math.PI); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle = col2; ctx.fillRect(-kw / 2, -h - 62, kw, 14);
    }
    if (o.label !== false) L.t(ctx, o.label || jenis.toUpperCase(), 0, 56, 40, { weight: 900, color: col, align: "center", ls: 3 });
    if (o.ket) L.t(ctx, o.ket, 0, 96, 26, { mono: true, weight: 600, color: C.ink2, align: "center" });
    const k = clamp(o.kunci || 0); if (k > 0) { ctx.save(); ctx.globalAlpha *= k; L.gembok(ctx, 0, -h / 2, 1.3 * lerp(1.4, 1, eout(k)), C.merah); ctx.restore(); }
    ctx.restore();
  };
  // ---------- celengan (gudang append-only): (x,y) = tengah bawah; o.koin = [waktu jatuh] relatif l; o.tolak 0..1 ----------
  L.celengan = function (ctx, x, y, s, l, tt, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    const col = o.col || C.gudang; if (o.glow) D.glow(ctx, 0, -130, 300, col, 0.4);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(0, 4, 190, 16, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = C.gudang2; [-110, -50, 50, 110].forEach(lx => { ctx.beginPath(); ctx.roundRect(lx - 22, -50, 44, 52, 10); ctx.fill(); });
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -140, 200, 120, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-120, -240); ctx.lineTo(-90, -300); ctx.lineTo(-50, -250); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#7FE9DF"; ctx.beginPath(); ctx.ellipse(200, -150, 40, 50, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = C.gudang2; [[190, -165], [190, -135]].forEach(([nx, ny]) => { ctx.beginPath(); ctx.ellipse(nx + 10, ny, 7, 9, 0, 0, TAU); ctx.fill(); });
    ctx.fillStyle = "#0A0E16"; ctx.beginPath(); ctx.arc(120, -185, 11, 0, TAU); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.beginPath(); ctx.ellipse(-60, -200, 90, 30, -0.2, 0, TAU); ctx.fill();
    ctx.fillStyle = "#0A0E16"; ctx.beginPath(); ctx.roundRect(-55, -266, 110, 16, 8); ctx.fill();   // celah koin
    if (o.label) L.t(ctx, o.label, 0, -110, 44, { weight: 900, color: "#06312D", align: "center", ls: 2 });
    (o.koin || []).forEach(t0 => { const u = (l - t0) / 0.7; if (u < 0 || u > 1) return; const yy = lerp(-520, -262, eio(u)); ctx.save(); ctx.globalAlpha *= u < 0.9 ? 1 : (1 - u) * 10;
      L.koin(ctx, 0, yy, 1); ctx.restore(); });
    const tk = clamp(o.tolak || 0); if (tk > 0) { ctx.save(); ctx.globalAlpha *= tk; L.koin(ctx, 0, -300 - 160 * eout(tk), 1); const s2 = 34; ctx.translate(110, -420 - 40 * eout(tk));
      ctx.strokeStyle = C.merah; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-s2, -s2); ctx.lineTo(s2, s2); ctx.moveTo(s2, -s2); ctx.lineTo(-s2, s2); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  };
  L.koin = function (ctx, x, y, s, label) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = C.kuning; ctx.beginPath(); ctx.ellipse(0, 0, 46, 46, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = "#B7801F"; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 0, 34, 34, 0, 0, TAU); ctx.stroke(); L.gembok(ctx, 0, 4, 0.38, "#B7801F");
    if (label) L.t(ctx, label, 0, 80, 24, { mono: true, weight: 700, color: C.kuning, align: "center" }); ctx.restore(); };
  // sosok penyerang berkerudung (generik), (x,y) = tengah bawah
  L.penyerang = function (ctx, x, y, s, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    D.glow(ctx, 0, -230, 220, C.merah, 0.25);
    ctx.fillStyle = "#0A0D14"; ctx.beginPath(); ctx.moveTo(-170, 0); ctx.quadraticCurveTo(-160, -170, -80, -190); ctx.lineTo(80, -190); ctx.quadraticCurveTo(160, -170, 170, 0); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-95, -180); ctx.quadraticCurveTo(-110, -380, 0, -390); ctx.quadraticCurveTo(110, -380, 95, -180); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#151B28"; ctx.beginPath(); ctx.ellipse(0, -265, 58, 72, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = C.merah; const kd = Math.sin(tt * 2.2) > 0.96 ? 0.2 : 1; [-22, 22].forEach(ex => { ctx.beginPath(); ctx.ellipse(ex, -272, 10, 5 * kd, 0, 0, TAU); ctx.fill(); });
    ctx.strokeStyle = "rgba(255,77,94,0.5)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-170, 0); ctx.quadraticCurveTo(-160, -170, -80, -190); ctx.stroke(); ctx.restore(); };
  // keping snapshot kecil berlabel (x,y tengah)
  L.snap = function (ctx, x, y, s, label, col, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = "#18233B"; ctx.beginPath(); ctx.roundRect(-70, -44, 140, 88, 12); ctx.fill(); ctx.strokeStyle = col || C.gudang; ctx.lineWidth = 4; ctx.stroke();
    L.gembok(ctx, -38, -2, 0.42, col || C.gudang); L.t(ctx, label || "snapshot", 18, 12, 26, { mono: true, weight: 700, color: C.ink, align: "center", fit: 80 });
    if (o.coret) { ctx.strokeStyle = C.merah; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-80, 50); ctx.lineTo(80, -50); ctx.stroke(); }
    ctx.restore(); };

  // =====================================================================================
  // TERMINAL dan NANO dari Kiko.d33data
  // =====================================================================================
  L.RECT = { x: 110, y: 108, w: 1700, h: 722 };
  const BAR = 50;
  L.data = id => (K.d33data || {})[id];
  function warna(s) {
    if (/Fatal|Forbidden|Unauthorized|error|denied|unable|failed|Permission|403|401|SSL certificate problem/i.test(s)) return "#FF7B86";
    if (/^warn|WARNING|Warning/.test(s)) return C.kuning;
    if (/: OK$|active \(running\)|no errors were found|created restic repository|Restored|enabled$|ALLOW|Rules updated|Firewall is active/i.test(s)) return "#9BE77A";
    if (/^#/.test(s)) return "#8E9AB0";
    return C.out;
  }
  L.warna = warna;
  function promptSegs(m, lanjut) { if (lanjut) return [["> ", C.out, 500]]; return [[`root@${m}`, C.promptG, 700], [":", C.out, 500], ["~", C.promptB, 700], ["# ", C.out, 500]]; }
  // pecah baris berwarna menjadi baris tampil sepanjang cols
  function pecah(segs, cols) { const out = [[]]; let n = 0;
    segs.forEach(([s, col, wt]) => { let i = 0; while (i < s.length) { const room = cols - n; if (room <= 0) { out.push([]); n = 0; continue; } const part = s.slice(i, i + room); out[out.length - 1].push([part, col, wt]); n += part.length; i += part.length; } });
    return out; }
  function lebar(segs) { return segs.reduce((a, s) => a + s[0].length, 0); }
  function cocok(s, pola) { return pola.some(p => p.startsWith("=") ? s === p.slice(1) : s.includes(p)); }

  // susun baris logis dari riwayat + item yang sudah muncul. filterM = hanya mesin ini (layar dibelah)
  L.baris = function (d, b, l, o = {}) {
    const rows = [], items = (d.items || []).filter(it => !o.filterM || (it.m || d.mesin) === o.filterM && it.berkas == null);
    const riw = o.riw || d.riw || [], ld = D.lead(b);
    const sorot = o.sorot || d.sorot || [], adaItem = items.some(it => it.cmd != null || it.out != null);
    const hlStart = (t0, s) => { let t = Math.max(t0, o.hlAt != null ? o.hlAt : -1); if (o.hlMap) Object.keys(o.hlMap).forEach(k => { if (s.includes(k)) t = Math.max(t, o.hlMap[k]); }); return t; };
    riw.forEach(r => { if (r.o != null) { let on = false; if (!adaItem && sorot.length && cocok(r.o, sorot)) on = true; if (d.sorotTeks && d.sorotTeks.includes(r.o)) on = true;
        rows.push({ kind: "out", s: r.o, on, t0: on ? hlStart(ld + 0.3, r.o) : 0 }); }
      else { const on = !!(d.sorotCmdTeks && d.sorotCmdTeks.includes(r.s)); rows.push({ kind: "cmd", m: r.p, s: r.s, n: r.s.length, lanjut: r.lanjut, on, t0: on ? hlStart(ld + 0.3, r.s) : 0 }); } });
    let last = null, next = null;
    items.forEach(it => { if (it.berkas != null) return; if (l < it.at) { if (!next) next = it; return; }
      if (it.cmd != null) { const n = Math.floor(it.cmd.length * clamp((l - it.at) / Math.max(0.01, it.dur))); rows.push(last = { kind: "cmd", m: it.m || d.mesin, s: it.cmd, n, lanjut: it.lanjut, ketik: n < it.cmd.length, at: it.at, end: it.at + it.dur }); }
      else { const on = sorot.length > 0 && cocok(it.out, sorot); rows.push(last = { kind: "out", s: it.out, at: it.at, on, t0: on ? hlStart(it.at + 0.15, it.out) : 0 }); } });
    if (d.sorotAkhir) { const outs = rows.filter(r => r.kind === "out" && r.at != null); outs.slice(-d.sorotAkhir).forEach(r => { r.on = true; r.t0 = hlStart(r.at + 0.15, r.s); }); }
    // kursor/prompt akhir
    const mAkhir = (next && next.m) || (last && last.m) || d.mesin;
    if (!last && !riw.length) rows.push({ kind: "cmd", m: mAkhir, s: "", n: 0, kursor: true });
    else if (last && last.kind === "cmd" && !last.ketik) {
      if (l < last.end + 0.35) last.kursor = true;
      else if (next && next.out != null || o.jalan) rows.push({ kind: "blank", kursor: true });
      else if (!next || next.cmd != null) rows.push({ kind: "cmd", m: mAkhir, s: "", n: 0, kursor: true });
    } else if (last && last.kind === "cmd" && last.ketik) last.kursor = true;
    else if (last && last.kind === "out") { if (l > last.at + 0.25 && (!next || next.cmd != null) && !o.jalan) rows.push({ kind: "cmd", m: mAkhir, s: "", n: 0, kursor: true }); }
    else if (!last) rows.push({ kind: "cmd", m: mAkhir, s: "", n: 0, kursor: !o.jalan });
    return rows;
  };

  // jendela (bingkai GNOME gelap) dengan lencana mesin di kiri
  L.jendela = function (ctx, R, mesin, judul, o = {}) {
    const { x, y, w, h } = R, col = mesin === "toko" ? C.toko : C.gudang;
    ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.beginPath(); ctx.roundRect(x + 14, y + 16, w, h, 14); ctx.fill();
    ctx.fillStyle = o.bg || C.term; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
    ctx.fillStyle = C.termBar; ctx.beginPath(); ctx.roundRect(x, y, w, BAR, [14, 14, 0, 0]); ctx.fill();
    ctx.strokeStyle = o.merah ? D.hexA(C.merah, 0.8) : D.hexA(col, 0.55); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.stroke();
    // lencana mesin
    const nama = mesin === "toko" ? "TOKO" : "GUDANG"; ctx.font = `800 22px ${SANS}`; const bw = ctx.measureText(nama).width + 34; ctx.font = `600 20px ${MONO}`; const iw = o.kecil ? 0 : ctx.measureText(IP[mesin]).width + 22;
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x + 12, y + 10, bw + iw, 30, 15); ctx.fill();
    L.t(ctx, nama, x + 29, y + 33, 22, { weight: 800, color: "#0A0E16" });
    if (iw) { ctx.fillStyle = "rgba(10,14,22,0.85)"; ctx.beginPath(); ctx.roundRect(x + 12 + bw, y + 12, iw - 2, 26, [0, 13, 13, 0]); ctx.fill(); L.t(ctx, IP[mesin], x + 22 + bw, y + 32, 20, { mono: true, weight: 600, color: col }); }
    const tx = o.kecil ? x + 34 + bw + iw : x + w / 2;
    L.t(ctx, judul, tx, y + 33, 22, { mono: true, weight: 600, color: "#C8D0DE", align: o.kecil ? "left" : "center", fit: o.kecil ? w - bw - iw - 160 : w - 2 * (bw + iw) - 260 });
    [0, 1, 2].forEach(i => { const cx = x + w - 30 - i * 40, cy = y + 25; ctx.fillStyle = i === 0 ? "#E5534B" : "#3A4560"; ctx.beginPath(); ctx.arc(cx, cy, 11, 0, TAU); ctx.fill(); });
    if (o.penyerang) { ctx.save(); L.chip(ctx, "PENYERANG", x + w - 150, y + 25, C.merah, o.penyerang, { align: "right", size: 22, isi: true, sans: true }); ctx.restore(); }
  };

  // gambar terminal; rows dari L.baris
  L.terminal = function (ctx, R, mesin, rows, l, tt, o = {}) {
    const sz = o.size || 28, lh = Math.round(sz * 1.4), pad = 24; const { x, y, w, h } = R;
    L.jendela(ctx, R, mesin, o.judul || `root@${mesin}: ~`, { merah: o.merah, penyerang: o.penyerang, kecil: o.kecil });
    ctx.font = `500 ${sz}px ${MONO}`; const cw = ctx.measureText("M").width, cols = Math.max(20, Math.floor((w - pad * 2) / cw));
    const disp = []; let kur = null;
    rows.forEach((r, ri) => { let segs;
      if (r.kind === "cmd") segs = promptSegs(r.m, r.lanjut).concat([[r.s.slice(0, r.n), C.cmd, 600]]);
      else if (r.kind === "out") segs = [[r.s, warna(r.s), 500]]; else segs = [["", C.out, 500]];
      const ps = pecah(segs, cols); ps.forEach((p, k) => disp.push({ segs: p, ri, k }));
      if (r.kursor) { const lw = lebar(ps[ps.length - 1]); kur = { di: disp.length - 1, c: lw, ketik: r.ketik }; } });
    const maxRows = Math.floor((h - BAR - pad) / lh), total = disp.length, maxTop = Math.max(0, total - maxRows);
    const hlIdx = []; disp.forEach((dl, i) => { if (rows[dl.ri].on) hlIdx.push(i); });
    let top = maxTop;
    if (o.atas != null) top = typeof o.atas === "function" ? o.atas(l, total, maxRows, hlIdx) : o.atas;
    else if (o.fokus !== false && hlIdx.length && hlIdx[0] < maxTop && o.selesai != null) {
      const tf = clamp(hlIdx[0] - 1, 0, maxTop), t0 = o.fokusDari != null ? o.fokusDari : o.selesai + 0.5, se = o.se || t0 + 6;
      top = lerp(maxTop, tf, eio((l - t0) / 0.9));
      const lastI = hlIdx[hlIdx.length - 1]; if (lastI > tf + maxRows - 1) top = lerp(top, clamp(lastI - maxRows + 2, 0, maxTop), eio((l - t0 - 2.6) / Math.max(1.2, se - t0 - 3.6)));
    }
    top = clamp(top, 0, maxTop);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y + BAR, w, h - BAR); ctx.clip();
    const t0i = Math.floor(top), fr = top - t0i;
    for (let i = t0i; i < Math.min(total, t0i + maxRows + 1); i++) { const dl = disp[i], by = y + BAR + pad * 0.6 + (i - top + 1) * lh - lh * 0.3, r = rows[dl.ri];
      if (r.on) { const a = clamp((l - r.t0) / 0.4); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = D.hexA(o.hlCol || C.kuning, 0.2); ctx.fillRect(x + 8, by - sz * 0.95, w - 16, lh); ctx.fillStyle = o.hlCol || C.kuning; ctx.fillRect(x + 8, by - sz * 0.95, 6, lh); ctx.restore(); } }
      let cx = x + pad; dl.segs.forEach(([s, col, wt]) => { cx += L.t(ctx, s, cx, by, sz, { mono: true, weight: wt || 500, color: col }); });
      if (kur && kur.di === i && (kur.ketik || Math.sin(tt * 6.5) > -0.25)) { ctx.fillStyle = "#E6EBF5"; ctx.fillRect(x + pad + kur.c * cw + 1, by - sz * 0.82, cw * 0.92, sz * 1.02); } }
    ctx.restore();
    void fr; return { total, maxRows, top, lh, cols, by: i => y + BAR + pad * 0.6 + (i - top + 1) * lh - lh * 0.3 };
  };

  // ---------- nano ----------
  // k = {dari, sampai, mulai, cps, sisip}; o.semua = tampilkan semua baris; o.sorotBaris; o.hlAt
  L.nanoSelesai = (lines, k) => { if (!k || k.dari >= k.sampai || k.dari >= lines.length) return 0; let n = 0; for (let i = k.dari; i < Math.min(k.sampai, lines.length); i++) n += lines[i].trimStart().length + 1; return k.mulai + n / (k.cps || 28); };
  L.nano = function (ctx, R, mesin, path, lines, l, tt, o = {}) {
    const sz = o.size || 27, lh = Math.round(sz * 1.38), pad = 22, { x, y, w, h } = R, k = o.ketik;
    L.jendela(ctx, R, mesin, `root@${mesin}:~# nano ${path}`, { penyerang: o.penyerang });
    const ketikAktif = k && k.dari < k.sampai && k.dari < lines.length;
    // baris tampil
    let vis = lines.map(s => s), curI = -1, curC = 0, hlT = {};
    if (ketikAktif) { let left = Math.max(0, (l - k.mulai) * (k.cps || 28)); const sampai = Math.min(k.sampai, lines.length); let tAcc = k.mulai;
      vis = lines.map((s, i) => { if (i < k.dari) return s; if (i >= sampai) return k.sisip ? s : null;
        const ind = s.length - s.trimStart().length, body = s.trimStart(); tAcc += (body.length + 1) / (k.cps || 28); hlT[i] = tAcc;
        if (curI >= 0) return null; if (left >= body.length + 1) { left -= body.length + 1; return s; }
        curI = i; const n = Math.floor(left); left = 0; curC = ind + n; return s.slice(0, ind) + body.slice(0, n); });
      if (curI < 0 && l < L.nanoSelesai(lines, k) + 0.8) { curI = sampai - 1; curC = (lines[curI] || "").length; } }
    // bilah atas nano
    const ty = y + BAR + 6; ctx.fillStyle = "#D3D7CF"; ctx.fillRect(x + 10, ty, w - 20, 38);
    L.t(ctx, "  GNU nano 7.2", x + 14, ty + 28, 24, { mono: true, weight: 600, color: "#10141C" });
    L.t(ctx, path, x + w / 2, ty + 28, 24, { mono: true, weight: 600, color: "#10141C", align: "center", fit: w - 520 });
    if (ketikAktif && l > k.mulai) L.t(ctx, "Modified  ", x + w - 14, ty + 28, 24, { mono: true, weight: 600, color: "#10141C", align: "right" });
    // area isi
    ctx.font = `500 ${sz}px ${MONO}`; const cw = ctx.measureText("M").width, cols = Math.floor((w - pad * 2) / cw);
    const disp = []; vis.forEach((s, i) => { if (s == null) return; const n = Math.max(1, Math.ceil(s.length / cols)); for (let q = 0; q < n; q++) disp.push({ i, s: s.slice(q * cols, (q + 1) * cols), q, last: q === n - 1 }); });
    const areaY = ty + 50, areaH = h - (areaY - y) - 2 * 34 - 18, maxRows = Math.floor(areaH / lh), maxTop = Math.max(0, disp.length - maxRows);
    const sb = o.sorotBaris || [], hl = new Set(); vis.forEach((s, i) => { if (s != null && sb.some(p => lines[i].includes(p))) hl.add(i); });
    let curD = -1; if (curI >= 0) { const q = Math.floor(curC / cols); disp.forEach((dd, j) => { if (dd.i === curI && (dd.q === q || (dd.last && q > dd.q))) curD = j; }); }
    let top = 0;
    if (o.atas != null) top = o.atas;
    else if (curD >= 0) top = clamp(curD - maxRows + 2, 0, maxTop);
    else if (ketikAktif) top = clamp(disp.length - maxRows, 0, maxTop);
    if (o.atas == null && hl.size) { const hd = disp.map((dd, j) => hl.has(dd.i) ? j : -1).filter(j => j >= 0), first = hd[0], lastH = hd[hd.length - 1];
      const done = ketikAktif ? L.nanoSelesai(lines, k) + 0.6 : D.lead(o.b || {}) + 0.3;
      if (first < top || lastH > top + maxRows - 1) { const tgt = clamp(Math.min(first - 1, lastH - maxRows + 2) < first - 1 ? first - 1 : first - 1, 0, maxTop); top = lerp(top, tgt, eio((l - done) / 0.9)); } }
    ctx.save(); ctx.beginPath(); ctx.rect(x + 4, areaY - 4, w - 8, maxRows * lh + 8); ctx.clip();
    for (let j = Math.floor(top); j < Math.min(disp.length, Math.floor(top) + maxRows + 1); j++) { const dd = disp[j], by = areaY + (j - top + 1) * lh - lh * 0.28;
      if (hl.has(dd.i)) { const t0 = Math.max(o.hlAt != null ? o.hlAt : 0, hlT[dd.i] != null ? hlT[dd.i] + 0.2 : D.lead(o.b || {}) + 0.3); const a = clamp((l - t0) / 0.4);
        if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = D.hexA(C.kuning, 0.2); ctx.fillRect(x + 8, by - sz * 0.95, w - 16, lh); ctx.fillStyle = C.kuning; ctx.fillRect(x + 8, by - sz * 0.95, 6, lh); ctx.restore(); } }
      L.kodeNano(ctx, dd.s, x + pad, by, sz, dd.q > 0);
      if (j === curD && (l < L.nanoSelesai(lines, k) || Math.sin(tt * 6.5) > -0.25)) { const cc = curC - dd.q * cols; ctx.fillStyle = "#E6EBF5"; ctx.fillRect(x + pad + Math.min(cc, cols) * cw, by - sz * 0.82, cw * 0.92, sz * 1.02); } }
    ctx.restore();
    // bilah pintasan bawah
    const kb = [["^G", "Help"], ["^O", "Write Out"], ["^W", "Where Is"], ["^K", "Cut"], ["^T", "Execute"], ["^C", "Location"]], kb2 = [["^X", "Exit"], ["^R", "Read File"], ["^\\", "Replace"], ["^U", "Paste"], ["^J", "Justify"], ["^/", "Go To Line"]];
    [kb, kb2].forEach((row, r) => { const yy = y + h - 2 * 34 - 6 + r * 34 + 24; row.forEach(([a, s], i) => { const xx = x + 18 + i * ((w - 36) / 6); ctx.fillStyle = "#D3D7CF"; ctx.fillRect(xx, yy - 21, 38, 28);
      L.t(ctx, a, xx + 4, yy, 22, { mono: true, weight: 700, color: "#10141C" }); L.t(ctx, s, xx + 48, yy, 22, { mono: true, weight: 500, color: "#C8D0DE" }); }); });
    return { maxRows, top, disp };
  };
  // pewarnaan sederhana isi berkas (komentar, [Bagian], kunci=nilai, opsi --x)
  L.kodeNano = function (ctx, s, x, y, sz, lanjut) {
    const tt = (str, col, wt) => { const w = L.t(ctx, str, x, y, sz, { mono: true, weight: wt || 500, color: col }); x += w; };
    if (lanjut) { tt(s, /^\s*#/.test(s) ? "#7F8BA3" : C.out); return; }
    if (/^\s*#/.test(s)) return tt(s, "#7F8BA3");
    if (/^\[.*\]$/.test(s)) return tt(s, C.kuning, 700);
    const m = s.match(/^([A-Za-z_][A-Za-z0-9_]*)(=)(.*)$/); if (m) { tt(m[1], C.promptB, 700); tt("=", C.out); return tt(m[3], "#F2F5FA"); }
    s.split(/(\s--?[a-z][\w-]*)/).forEach(p => { if (/^\s--?[a-z]/.test(p)) tt(p, "#9BE77A", 600); else tt(p, C.out); });
  };

  // ---------- label "Salin dari" (lapisan atas) ----------
  L.salin = (path, a = 1) => D.post(c => { if (!path || path === "-" || a <= 0.01) return; c.save(); c.globalAlpha *= a;
    const s1 = "Salin dari  ", s2 = REPO + path; let sz = 27; c.font = `500 ${sz}px ${MONO}`; while (sz > 17 && c.measureText(s1 + s2).width > 1660) { sz -= 1; c.font = `500 ${sz}px ${MONO}`; }
    const w = c.measureText(s1 + s2).width + 40; c.fillStyle = "rgba(6,9,16,0.94)"; c.beginPath(); c.roundRect(110, 842, w, 52, 10); c.fill(); c.strokeStyle = C.gudang; c.lineWidth = 2.5; c.stroke();
    const w1 = L.t(c, s1, 130, 878, sz, { mono: true, weight: 700, color: C.gudang }); L.t(c, s2, 130 + w1, 878, sz, { mono: true, weight: 500, color: C.ink }); c.restore(); });
  L.SALIN_BAB = { 2: "PERINTAH.md#2-menyiapkan-gudang", 3: "PERINTAH.md#3-menyiapkan-server-toko", 4: "PERINTAH.md#4-backup-pertama", 5: "PERINTAH.md#5-backup-otomatis-setiap-malam",
    6: "PERINTAH.md#6-merapikan-backup-lama-dari-gudang", 7: "PERINTAH.md#7-kita-serang-sendiri" };

  // ---------- satu beat layar lengkap (latar + terminal/nano + label salin) ----------
  L.beatLayar = function (ctx, b, l, tt, o = {}) {
    const d = L.data(b.id); L.latar(ctx, tt, { merah: o.merah, gelap: 0.35 });
    if (!d) return null; const R = o.rect || L.RECT, se = D.speechEnd(b); let res = null;
    if (d.berkas) { const bk = d.berkas;
      res = L.nano(ctx, R, d.mesin, bk.path, bk.lines, l, tt, { ketik: { dari: bk.dari, sampai: bk.sampai, mulai: bk.mulai, cps: bk.cps, sisip: bk.sisip }, sorotBaris: d.sorotBaris, hlAt: o.hlAt, b, atas: o.atas, penyerang: o.penyerang }); }
    else if (d.dua) { const gap = 30, w2 = (R.w - gap) / 2, RA = { x: R.x, y: R.y, w: w2, h: R.h }, RB = { x: R.x + w2 + gap, y: R.y, w: w2, h: R.h };
      const ra = L.baris(d, b, l, Object.assign({}, o, { filterM: "toko" })), rb = L.baris(Object.assign({}, d, { riw: d.riw2 || [] }), b, l, Object.assign({}, o, { filterM: "gudang", riw: d.riw2 || [] }));
      res = [L.terminal(ctx, RA, "toko", ra, l, tt, { size: 24, selesai: d.selesai, se, kecil: true, judul: "root@toko: ~" }), L.terminal(ctx, RB, "gudang", rb, l, tt, { size: 24, selesai: d.selesai, se, kecil: true, judul: "root@gudang: ~" })]; }
    else { const cur = (() => { let c = null; (d.items || []).forEach(it => { if (l >= it.at) c = it.berkas != null ? it : null; }); return c; })();
      if (cur) res = L.nano(ctx, R, d.mesin, cur.berkas, cur.lines, l, tt, { b, sorotBaris: o.sorotBerkas });
      else res = L.terminal(ctx, R, d.mesin, L.baris(d, b, l, o), l, tt, Object.assign({ selesai: d.selesai, se }, o)); }
    const sal = d.salin != null ? d.salin : (o.salin != null ? o.salin : L.SALIN_BAB[b.seg]); L.salin(sal, o.salinA == null ? 1 : o.salinA);
    return res;
  };
})(typeof window !== "undefined" ? window : globalThis);
