/* D35 — "Pasar skill malam": perangkat gambar video 10.000 skill palsu agen coding (LeaderboardCoup) + praktik memeriksa skill.
   Identitas visual: etalase daftar trending dengan angka install yang terus naik, kotak paket skill yang dibongkar lapis demi lapis
   (SKILL.md -> doctor.mjs -> helper -> blob -> muatan), dan terminal laptop percobaan (dewi@laptop). Terminal dibaca dari Kiko.d35data
   (data35.js, dari log uji asli). Semua digambar dengan kode, tanpa logo merek. Zona isi: x 110..1810, y 108..830; label "Salin dari" y 842..894. */
(function (g) {
  const K = g.Kiko, D = K.dok;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const SANS = "Inter, 'Segoe UI', sans-serif", MONO = "'DejaVu Sans Mono', 'JetBrains Mono', monospace";
  const C = {
    malam0: "#0A0714", malam1: "#140E26", malam2: "#1E1636", ink: "#F1EEFF", ink2: "#ABA3C9", dim: "#6B6290", garis: "rgba(241,238,255,0.13)", panel: "rgba(16,11,30,0.95)",
    ungu: "#A78BFA", ungu2: "#6D4FD8", magenta: "#FF4FA3", merah: "#FF4D5E", hijau: "#5BE38A", kuning: "#FFC24B", biru: "#6CB8FF", kardus: "#C99A5B", kardus2: "#9C7140",
    term: "#0B0A12", termBar: "#1E1B2E", promptG: "#8AE234", promptB: "#729FCF", out: "#D6D3E2", cmd: "#FFFFFF"
  };
  const L = K.d35 = { C, SANS, MONO };
  const REPO = "github.com/listyantidewi1/animasi-informatika/blob/main/bahan-tutorial/skill-palsu-lab/";
  L.REPO = REPO;
  L.reg = (seg, S) => { K.SCENES["d35_b" + seg] = function (ctx, b, l, tt, TL) { D.vig = 0.3; const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.beatLayar(ctx, b, l, tt); }; };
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
    if (o.kecil) L.t(ctx, o.kecil, o.x || 130, (o.y || 200) - 66, 32, { mono: true, weight: 700, color: o.aksen || C.ungu, ls: 2, align: o.align });
    L.t(ctx, s, o.x || 130, o.y || 200, o.size || 66, { weight: 800, color: o.col || C.ink, fit: o.fit || 1660, align: o.align || "left" }); ctx.restore();
  };


  // ---------- latar: pasar skill malam (rak berisi kotak paket kecil, lampu neon) ----------
  const RAK = (() => { let a = 35; const r = () => (a = (a * 16807) % 2147483647) / 2147483647; return Array.from({ length: 4 }, (_, row) => Array.from({ length: 16 }, (_, i) => ({ x: -40 + i * 128 + (row % 2) * 40, w: 70 + r() * 40, h: 46 + r() * 30, hue: r(), f: r() }))); })();
  L.latar = function (ctx, tt, o = {}) {
    const gr = ctx.createLinearGradient(0, 0, 0, HH); gr.addColorStop(0, C.malam0); gr.addColorStop(0.7, C.malam1); gr.addColorStop(1, "#07050E");
    ctx.fillStyle = gr; ctx.fillRect(-60, -60, W + 120, HH + 120);
    RAK.forEach((row, ri) => { const y = 250 + ri * 190; ctx.fillStyle = "rgba(167,139,250,0.07)"; ctx.fillRect(-60, y + 4, W + 120, 10);
      row.forEach(k => { const col = k.hue < 0.18 ? "rgba(255,79,163,0.16)" : "rgba(201,154,91,0.13)"; ctx.fillStyle = col; ctx.fillRect(k.x, y - k.h, k.w, k.h);
        ctx.fillStyle = "rgba(241,238,255,0.06)"; ctx.fillRect(k.x + 8, y - k.h + 10, k.w * 0.6, 6);
        if (k.f > 0.8) { const on = Math.sin(tt * (1 + k.f * 3) + k.x) > -0.3; if (on) { ctx.fillStyle = "rgba(255,194,75,0.35)"; ctx.fillRect(k.x + k.w - 14, y - k.h + 8, 6, 6); } } }); });
    D.glow(ctx, 960, 470, 900, "#3A2470", 0.35);
    if (o.merah) { ctx.fillStyle = `rgba(255,79,163,${0.10 * o.merah * (0.75 + 0.25 * Math.sin(tt * 4))})`; ctx.fillRect(-60, -60, W + 120, HH + 120); }
    if (o.gelap) { ctx.fillStyle = `rgba(5,3,10,${o.gelap})`; ctx.fillRect(-60, -60, W + 120, HH + 120); }
  };
  L.sumber = (s, a = 1) => D.post(c => { if (a <= 0.01) return; c.save(); c.globalAlpha *= a; c.font = `600 24px ${MONO}`; const w = c.measureText(s).width + 32;
    c.fillStyle = "rgba(10,7,20,0.85)"; c.beginPath(); c.roundRect(1810 - w, 990, w, 42, 8); c.fill(); L.t(c, s, 1810 - 16, 1019, 24, { mono: true, weight: 600, color: C.ink2, align: "right" }); c.restore(); });
  L.fmt = n => Math.round(n).toLocaleString("id-ID");

  // ---------- etalase daftar trending: items = [{nama, sumber, n, palsu, baru}], o.naik 0..1 (angka install bertambah), o.sorot (indeks), o.palsuA 0..1 ----------
  L.etalase = function (ctx, x, y, w, items, l, t0, o = {}) {
    const rh = o.rh || 104, h = 96 + items.length * rh; const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 24);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.roundRect(x + 12, y + 14, w, h, 22); ctx.fill();
    ctx.fillStyle = C.panel; ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.fill(); ctx.strokeStyle = D.hexA(C.ungu, 0.7); ctx.lineWidth = 3; ctx.stroke();
    L.t(ctx, o.judul || "DIREKTORI SKILL · TRENDING", x + 34, y + 60, 30, { mono: true, weight: 800, color: C.ungu, ls: 2 });
    L.t(ctx, "install", x + w - 34, y + 60, 26, { mono: true, weight: 700, color: C.ink2, align: "right" });
    items.forEach((it, i) => { const yy = y + 96 + i * rh, pa = clamp((l - t0 - 0.2 - i * 0.12) / 0.4); if (pa <= 0) return; ctx.save(); ctx.globalAlpha *= pa;
      const sor = o.sorot === i, pal = it.palsu ? clamp(o.palsuA || 0) : 0;
      if (sor) { ctx.fillStyle = D.hexA(C.kuning, 0.12); ctx.fillRect(x + 10, yy, w - 20, rh - 8); ctx.fillStyle = C.kuning; ctx.fillRect(x + 10, yy, 6, rh - 8); }
      if (pal > 0) { ctx.fillStyle = `rgba(255,79,163,${0.16 * pal})`; ctx.fillRect(x + 10, yy, w - 20, rh - 8); }
      L.t(ctx, "#" + (it.rank || i + 1), x + 34, yy + rh * 0.58, 34, { mono: true, weight: 800, color: C.dim });
      L.t(ctx, it.nama, x + 150, yy + rh * 0.45, 40, { mono: true, weight: 700, color: C.ink, fit: w - 560 });
      L.t(ctx, it.sumber || "", x + 150, yy + rh * 0.8, 22, { mono: true, weight: 500, color: pal > 0.5 ? C.magenta : C.ink2, fit: w - 560 });
      const n = it.n * (1 + (o.naik || 0) * (it.laju != null ? it.laju : 0.02)); L.t(ctx, it.n ? L.fmt(n) : "—", x + w - 34, yy + rh * 0.58, 36, { mono: true, weight: 800, color: sor ? C.kuning : C.ink, align: "right" });
      if (it.baru) L.chip(ctx, "First Seen: Today", x + w - 260, yy + rh * 0.58 - 8, C.kuning, 1, { size: 20, align: "right" });
      if (pal > 0.3) L.chip(ctx, "PALSU", x + w - 260 - (it.baru ? 230 : 0), yy + rh * 0.58 - 8, C.magenta, clamp((pal - 0.3) / 0.4), { size: 22, align: "right", isi: true, sans: true });
      ctx.restore(); });
    ctx.restore(); return h;
  };

  // ---------- kotak paket skill (kardus): (x,y)=tengah bawah, o.buka 0..1, o.label ----------
  L.paket = function (ctx, x, y, s, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    const w = 300, h = 220, bk = clamp(o.buka || 0);
    if (o.glow) D.glow(ctx, 0, -h / 2, 320, o.glow, 0.45);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(0, 6, w * 0.6, 16, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = C.kardus2; ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(-w / 2 - 120 * bk, -h - 80 * bk); ctx.lineTo(-w / 2 + 10, -h - 10); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(w / 2, -h); ctx.lineTo(w / 2 + 120 * bk, -h - 80 * bk); ctx.lineTo(w / 2 - 10, -h - 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.kardus; ctx.beginPath(); ctx.roundRect(-w / 2, -h, w, h, 10); ctx.fill(); ctx.strokeStyle = C.kardus2; ctx.lineWidth = 4; ctx.stroke();
    if (bk < 0.2) { ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(-24, -h, 48, h); }
    ctx.fillStyle = "#F4EBDD"; ctx.beginPath(); ctx.roundRect(-110, -h + 70, 220, 84, 8); ctx.fill();
    L.t(ctx, o.label || "skill", 0, -h + 108, 30, { mono: true, weight: 800, color: "#2A1E10", align: "center", fit: 200 });
    L.t(ctx, o.ket || "SKILL.md", 0, -h + 140, 22, { mono: true, weight: 600, color: "#6B5636", align: "center", fit: 200 });
    if (o.bintang) { for (let k = 0; k < 5; k++) { L.t(ctx, "★", -80 + k * 40, -30, 30, { color: C.kuning, align: "center" }); } }
    ctx.restore(); };

  // ---------- kartu berkas: judul + baris mono; o.sorot = [indeks]; o.hlAt; o.aksen ----------
  L.berkas = function (ctx, x, y, w, judul, lines, l, t0, o = {}) { const sz = o.size || 28, lh = sz * 1.45, h = 78 + lines.length * lh + 26;
    L.kartu(ctx, x, y, w, h, o.aksen || C.ungu, l, t0, () => {
      L.t(ctx, judul, x + 36, y + 52, 26, { mono: true, weight: 800, color: o.aksen || C.ungu });
      lines.forEach((s, i) => { const by = y + 78 + (i + 0.78) * lh; const hl = (o.sorot || []).includes(i);
        if (hl) { const a = clamp((l - (o.hlAt != null ? o.hlAt : t0 + 0.5)) / 0.4); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = D.hexA(o.hlCol || C.kuning, 0.2); ctx.fillRect(x + 20, by - sz * 0.95, w - 40, lh); ctx.fillStyle = o.hlCol || C.kuning; ctx.fillRect(x + 20, by - sz * 0.95, 6, lh); ctx.restore(); } }
        L.t(ctx, s, x + 40, by, sz, { mono: true, weight: 500, color: /^\s*(\/\/|#|<!--)/.test(s) ? "#8E9AB0" : /^---$/.test(s) ? C.dim : C.out, fit: w - 80 }); });
    }, o); return h; };

  // ---------- laptop kecil dengan layar (fungsi gambar layar diberi rect) ----------
  L.laptop = function (ctx, x, y, s, isi, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = "#2A2440"; ctx.beginPath(); ctx.roundRect(-330, -420, 660, 410, 18); ctx.fill(); ctx.fillStyle = "#07060C"; ctx.fillRect(-306, -396, 612, 362);
    ctx.fillStyle = "#3A3356"; ctx.beginPath(); ctx.moveTo(-380, 0); ctx.lineTo(380, 0); ctx.lineTo(330, -14); ctx.lineTo(-330, -14); ctx.closePath(); ctx.fill(); ctx.fillRect(-380, 0, 760, 18);
    ctx.save(); ctx.beginPath(); ctx.rect(-306, -396, 612, 362); ctx.clip(); if (isi) isi(-306, -396, 612, 362); ctx.restore(); ctx.restore(); };

  // ---------- perisai pemindai: label, nilai, warna ----------
  L.perisai = function (ctx, x, y, s, label, nilai, col, a = 1, o = {}) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = "rgba(16,11,30,0.95)"; ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(120, -105); ctx.lineTo(110, 30); ctx.quadraticCurveTo(80, 120, 0, 160); ctx.quadraticCurveTo(-80, 120, -110, 30); ctx.lineTo(-120, -105); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.stroke();
    L.t(ctx, nilai, 0, 20, o.nsz || 76, { weight: 900, color: col, align: "center", fit: 210 }); L.t(ctx, o.ket || "berbahaya", 0, 70, 24, { weight: 700, color: C.ink2, align: "center" });
    L.t(ctx, label, 0, 215, 34, { weight: 800, color: C.ink, align: "center" }); ctx.restore(); };

  // ---------- terminal mini dengan baris tetap (untuk kait/konsep); lines = [{s, col, cmd}] ----------
  L.miniTerm = function (ctx, R, judul, lines, l, o = {}) { const sz = o.size || 30, lh = sz * 1.45; L.jendela(ctx, R, "", judul, {});
    lines.forEach((ln, i) => { if (ln.at != null && l < ln.at) return; const by = R.y + 50 + 30 + (i + 0.8) * lh; let x = R.x + 26;
      if (ln.cmd != null) { const n = ln.dur ? Math.floor(ln.cmd.length * clamp((l - ln.at) / ln.dur)) : ln.cmd.length; x += L.t(ctx, "dewi@laptop", x, by, sz, { mono: true, weight: 700, color: C.promptG }); x += L.t(ctx, ":", x, by, sz, { mono: true, color: C.out });
        x += L.t(ctx, ln.cwd || "~/proyek-toko", x, by, sz, { mono: true, weight: 700, color: C.promptB }); x += L.t(ctx, "$ ", x, by, sz, { mono: true, color: C.out }); L.t(ctx, ln.cmd.slice(0, n), x, by, sz, { mono: true, weight: 600, color: C.cmd }); }
      else L.t(ctx, ln.s, x, by, sz, { mono: true, weight: ln.wt || 500, color: ln.col || C.out }); }); };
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
      const col = it.col || C.ungu; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, yy - sz * 0.88, sz * 1.15, sz * 1.15, 10); ctx.fill();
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

  L.RECT = { x: 110, y: 108, w: 1700, h: 722 };
  const BAR = 50;
  L.data = id => (K.d35data || {})[id];
  function warna(s) {
    if (/\[(JALAN-OTOMATIS|PERINTAH-SAAT-DIMUAT|IZIN-LUAS|KODE-TERSEMBUNYI|BLOB-PANJANG|PROSES-LUAR|HOST-CURIGA|BACA-RAHASIA|BERKAS-BINER|NODE-MODULES|CURIGA)\]|JANGAN dipakai|perlu dicurigai/.test(s) && !/ 0 perlu dicurigai/.test(s)) return "#FF7B9C";
    if (/^\[DEMO\]/.test(s)) return C.kuning;
    if (/^✓|\[OK\]|^aman:| 0 perlu dicurigai|Tidak ada sumber/.test(s)) return "#9BE77A";
    if (/^==|^---|^Blob:|^Kunci JSON/.test(s)) return "#C4B5FD";
    if (/^\s*\/\/|^#/.test(s)) return "#8E9AB0";
    return C.out;
  }
  L.warna = warna;
  function promptSegs(m, lanjut) { if (lanjut) return [["> ", C.out, 500]]; return [["dewi@laptop", C.promptG, 700], [":", C.out, 500], [m || "~", C.promptB, 700], ["$ ", C.out, 500]]; }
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

  // jendela (bingkai GNOME gelap) dengan lencana "LAPTOP PERCOBAAN" di kiri
  L.jendela = function (ctx, R, mesin, judul, o = {}) {
    const { x, y, w, h } = R, col = C.ungu;
    ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.beginPath(); ctx.roundRect(x + 14, y + 16, w, h, 14); ctx.fill();
    ctx.fillStyle = o.bg || C.term; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
    ctx.fillStyle = C.termBar; ctx.beginPath(); ctx.roundRect(x, y, w, BAR, [14, 14, 0, 0]); ctx.fill();
    ctx.strokeStyle = o.merah ? D.hexA(C.merah, 0.8) : D.hexA(col, 0.55); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.stroke();
    const nama = "LAPTOP PERCOBAAN"; ctx.font = `800 22px ${SANS}`; const bw = ctx.measureText(nama).width + 34;
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x + 12, y + 10, bw, 30, 15); ctx.fill();
    L.t(ctx, nama, x + 29, y + 33, 22, { weight: 800, color: "#0A0E16" });
    L.t(ctx, judul, x + w / 2, y + 33, 22, { mono: true, weight: 600, color: "#C8D0DE", align: "center", fit: w - 2 * bw - 260 });
    [0, 1, 2].forEach(i => { const cx = x + w - 30 - i * 40, cy = y + 25; ctx.fillStyle = i === 0 ? "#E5534B" : "#3A4560"; ctx.beginPath(); ctx.arc(cx, cy, 11, 0, TAU); ctx.fill(); });
  };

  // gambar terminal; rows dari L.baris
  L.terminal = function (ctx, R, mesin, rows, l, tt, o = {}) {
    const sz = o.size || 28, lh = Math.round(sz * 1.4), pad = 24; const { x, y, w, h } = R;
    L.jendela(ctx, R, mesin, o.judul || `dewi@laptop: ${mesin || "~"}`, { merah: o.merah });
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


  // ---------- label "Salin dari" (lapisan atas) ----------
  L.salin = (path, a = 1) => D.post(c => { if (!path || path === "-" || a <= 0.01) return; c.save(); c.globalAlpha *= a;
    const s1 = "Salin dari  ", s2 = REPO + path; let sz = 27; c.font = `500 ${sz}px ${MONO}`; while (sz > 17 && c.measureText(s1 + s2).width > 1660) { sz -= 1; c.font = `500 ${sz}px ${MONO}`; }
    const w = c.measureText(s1 + s2).width + 40; c.fillStyle = "rgba(8,6,16,0.94)"; c.beginPath(); c.roundRect(110, 842, w, 52, 10); c.fill(); c.strokeStyle = C.ungu; c.lineWidth = 2.5; c.stroke();
    const w1 = L.t(c, s1, 130, 878, sz, { mono: true, weight: 700, color: C.ungu }); L.t(c, s2, 130 + w1, 878, sz, { mono: true, weight: 500, color: C.ink }); c.restore(); });
  L.SALIN_BAB = { 5: "PERINTAH.md#1-bedah-skill-sebelum-dipasang", 6: "PERINTAH.md#3-periksa-skill-yang-terpasang", 7: "PERINTAH.md#4-pagari-claude-code" };
  L.salinAkhir = {};   // path "Salin dari" terakhir per bab (beat tanpa salin mewarisi beat sebelumnya)

  // ---------- satu beat layar lengkap (latar + terminal + label salin) ----------
  L.beatLayar = function (ctx, b, l, tt, o = {}) {
    const d = L.data(b.id); L.latar(ctx, tt, { merah: o.merah, gelap: 0.35 });
    if (!d) return null; const R = o.rect || L.RECT, se = D.speechEnd(b);
    const res = L.terminal(ctx, R, d.mesin, L.baris(d, b, l, o), l, tt, Object.assign({ selesai: d.selesai, se }, o));
    let sal = d.salin; if (sal == null) { const bs = g.__beats || [], i = bs.findIndex(x => x.id === b.id); for (let j = i - 1; j >= 0 && bs[j].seg === b.seg; j--) { const dj = L.data(bs[j].id); if (dj && dj.salin != null) { sal = dj.salin; break; } } }
    if (sal == null) sal = L.SALIN_BAB[b.seg]; L.salin(sal, o.salinA == null ? 1 : o.salinA);
    return res;
  };
})(typeof window !== "undefined" ? window : globalThis);
