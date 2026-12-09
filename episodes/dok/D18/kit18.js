/* D18 — "Dasbor Vault": gaya video cuitan viral (permintaan Bu Dewi, 4 Des 2026). Latar hampir hitam dengan kisi titik,
   panel bento bernomor bersudut siku berwarna, huruf JetBrains Mono (OFL, _alat/vendor/fonts), palet Flexoki (MIT, buatan
   Steph Ango; disebut di deskripsi), graf pengetahuan berkluster yang bergerak. Semua digambar dengan kode, tanpa logo.
   Zona isi: x 110..1810, y 140..880 (bilah atas 30..110 = kepala dasbor dari kartu.js). */
(function (g) {
  const K = g.Kiko, D = K.dok;
  const { clamp, lerp, eio, eout } = D;
  const W = 1920, HH = 1080, TAU = Math.PI * 2;
  const SANS = "'Inter Display', Inter, sans-serif", MONO = "'JBM16', 'JetBrains Mono', 'DejaVu Sans Mono', monospace";
  const C = {
    bg: "#100F0F", p1: "#1C1B1A", p2: "#282726", p3: "#343331", ln: "#403E3C", ln2: "#575653",
    ink: "#E6E4D9", ink2: "#B7B5AC", ink3: "#878580", paper: "#FFFCF0", paper2: "#F2F0E5",
    re: "#D14D41", or: "#DA702C", ye: "#D0A215", gr: "#879A39", cy: "#3AA99F", bl: "#4385BE", pu: "#8B7EC8", ma: "#CE5D97"
  };
  const L = K.d18 = { C, SANS, MONO };

  // ---------- huruf JetBrains Mono (dimuat dari _alat/vendor/fonts; __ready menunggu) ----------
  if (g.document && g.FontFace) {
    const base = (g.location && g.location.pathname.indexOf("/short/") >= 0 ? "../" : "") + "../../_alat/vendor/fonts/jetbrains-mono-latin-";
    const fs = [400, 500, 700, 800].map(w => new FontFace("JBM16", `url(${base}${w}-normal.woff2)`, { weight: String(w) }));
    let ok = 0; fs.forEach(f => f.load().then(x => { g.document.fonts.add(x); ok++; }, () => { ok++; (g.__missing = g.__missing || []).push("FONT:JBM16"); }));
    let r = false;
    Object.defineProperty(g, "__ready", { configurable: true, get() { return r && ok >= fs.length && g.document.fonts.status === "loaded"; }, set(v) { r = v; } });
  }

  // kamera: dorongan pelan 1,0 -> 1,025 sepanjang beat; latar tetap
  L.reg = (seg, S) => { K.SCENES["d18_b" + seg] = function (ctx, b, l, t, TL) { const f = S[b.id]; if (!f) return L.latar(ctx, t);
    if (b.noCam) return f(ctx, b, l, t, TL);
    const z = 1 + 0.025 * D.sm(l / Math.max(1, b.dur || 10)); const lt = L.latar; L.latar(ctx, t);
    L.latar = () => {}; ctx.save(); ctx.translate(960, 510); ctx.scale(z, z); ctx.translate(-960, -510);
    try { f(ctx, b, l, t, TL); } finally { ctx.restore(); L.latar = lt; } }; };
  L.ramp = (l, t0, d = 0.6) => eio((l - t0) / d);
  L.pop = (l, t0, d = 0.45) => { const u = (l - t0) / d; return { a: clamp(u * 1.6), sp: u <= 0 ? 0 : D.spring(u * d, 10, 0.5) }; };
  L.at = (b, s, fb = 0) => { try { return D.at(b, s); } catch (e) { (g.__missing = g.__missing || []).push("KATA:" + b.id + ":" + s); return fb; } };
  const ramp = L.ramp;
  L.rr = (ctx, x, y, w, h, r) => { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); };

  // ---------- teks ----------
  L.t = function (ctx, s, x, y, size, o = {}) {
    if (o.a != null) { if (o.a <= 0.01) return 0; ctx.save(); ctx.globalAlpha *= o.a; const w = L.t(ctx, s, x, y, size, { ...o, a: null }); ctx.restore(); return w; }
    const fam = o.sans ? SANS : MONO; let sz = size; ctx.font = `${o.weight || 500} ${sz}px ${fam}`;
    while (o.fit && sz > 18 && ctx.measureText(s).width > o.fit) { sz -= 2; ctx.font = `${o.weight || 500} ${sz}px ${fam}`; }
    if (o.ls != null) ctx.letterSpacing = o.ls + "px";
    ctx.fillStyle = o.color || C.ink; ctx.textAlign = o.align || "left"; ctx.textBaseline = "alphabetic"; ctx.fillText(s, x, y);
    const w = ctx.measureText(s).width; if (o.ls != null) ctx.letterSpacing = "0px"; return w;
  };
  L.wrap = function (ctx, s, size, maxW, o = {}) {
    ctx.font = `${o.weight || 500} ${size}px ${o.sans ? SANS : MONO}`; const out = []; let cur = "";
    s.split(" ").forEach(w => { const tt = cur ? cur + " " + w : w; if (ctx.measureText(tt).width > maxW && cur) { out.push(cur); cur = w; } else cur = tt; }); if (cur) out.push(cur); return out;
  };
  L.para = function (ctx, s, x, y, size, maxW, o = {}) { const ls = L.wrap(ctx, s, size, maxW, o), lh = size * (o.lh || 1.32); ls.forEach((ln, i) => L.t(ctx, ln, x, y + i * lh, size, o)); return ls.length * lh; };
  // ketikan: n karakter pertama + kursor
  L.ketik = function (ctx, s, x, y, size, u, t, o = {}) { const n = Math.floor(s.length * clamp(u)); const w = L.t(ctx, s.slice(0, n), x, y, size, o);
    if (o.kursor !== false && u < 1.15 && Math.floor(t * 2.4) % 2 === 0) { ctx.fillStyle = o.kc || C.or; ctx.fillRect(x + w + 4, y - size * 0.82, size * 0.5, size * 0.98); } return w; };

  // ---------- latar: hampir hitam + kisi titik + pindaian halus ----------
  L.latar = function (ctx, t) {
    D.vig = 0.22;
    ctx.fillStyle = C.bg; ctx.fillRect(-40, -40, W + 80, HH + 80);
    ctx.fillStyle = "rgba(230,228,217,0.06)";
    for (let y = 20; y < HH; y += 40) for (let x = 20; x < W; x += 40) ctx.fillRect(x, y, 2, 2);
    const sy = ((t * 70) % (HH + 300)) - 150; const gr = ctx.createLinearGradient(0, sy - 120, 0, sy + 120);
    gr.addColorStop(0, "rgba(218,112,44,0)"); gr.addColorStop(0.5, "rgba(218,112,44,0.035)"); gr.addColorStop(1, "rgba(218,112,44,0)"); ctx.fillStyle = gr; ctx.fillRect(0, sy - 120, W, 240);
  };

  // ---------- panel bento ----------
  // o: num, title, right, col, act (garis tebal berwarna), a, sp, isi, siku(false)
  L.panel = function (ctx, x, y, w, h, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const col = o.col || C.or;
    ctx.save(); ctx.globalAlpha *= a;
    if (o.sp != null) { const s = lerp(0.92, 1, o.sp); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-x - w / 2, -y - h / 2); }
    ctx.fillStyle = o.isi || C.p1; L.rr(ctx, x, y, w, h, 6); ctx.fill();
    if (o.act) { ctx.shadowColor = col; ctx.shadowBlur = 24; }
    ctx.strokeStyle = o.act ? col : C.ln; ctx.lineWidth = o.act ? 3 : 1.5; L.rr(ctx, x, y, w, h, 6); ctx.stroke(); ctx.shadowBlur = 0;
    if (o.siku !== false) { ctx.strokeStyle = col; ctx.lineWidth = 3; const c = 18;
      [[x - 7, y - 7, 1, 1], [x + w + 7, y - 7, -1, 1], [x - 7, y + h + 7, 1, -1], [x + w + 7, y + h + 7, -1, -1]].forEach(([p, q, sx, sy]) => { ctx.beginPath(); ctx.moveTo(p, q + sy * c); ctx.lineTo(p, q); ctx.lineTo(p + sx * c, q); ctx.stroke(); }); }
    if (o.title != null) {
      let tx = x + 22;
      if (o.num != null) { ctx.font = `800 26px ${MONO}`; const nw = Math.max(58, ctx.measureText(o.num).width + 24); ctx.fillStyle = col; L.rr(ctx, x + 20, y + 18, nw, 38, 4); ctx.fill();
        L.t(ctx, o.num, x + 20 + nw / 2, y + 46, 26, { weight: 800, color: C.bg, align: "center" }); tx = x + 36 + nw; }
      L.t(ctx, o.title, tx, y + 47, o.ts || 30, { weight: 700, color: C.ink, fit: w - (tx - x) - (o.right ? 220 : 30) });
      if (o.right) L.t(ctx, o.right, x + w - 22, y + 47, 26, { weight: 500, color: col, align: "right" });
      ctx.strokeStyle = C.ln; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y + 74); ctx.lineTo(x + w, y + 74); ctx.stroke();
    }
    ctx.restore();
  };
  // pil/lencana
  L.pil = function (ctx, s, x, y, size, col, o = {}) { ctx.save(); if (o.a != null) ctx.globalAlpha *= o.a; ctx.font = `${o.weight || 700} ${size}px ${MONO}`; const w = ctx.measureText(s).width + size * 1.1, h = size * 1.6;
    const x0 = o.align === "right" ? x - w : o.align === "center" ? x - w / 2 : x;
    ctx.fillStyle = o.isi ? col : D.hexA(col, 0.16); L.rr(ctx, x0, y - h * 0.72, w, h, h / 2); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke();
    L.t(ctx, s, x0 + w / 2, y, size, { weight: o.weight || 700, color: o.isi ? C.bg : col, align: "center" }); ctx.restore(); return w; };
  // stempel cek fakta gaya dasbor
  L.STEMPEL = { benar: C.gr, sebagian: C.ye, merah: C.re };
  L.stempel = function (ctx, s, x, y, warna, u, o = {}) {
    if (u <= 0) return; const col = L.STEMPEL[warna] || warna; const sp = D.spring(u * 0.45, 10, 0.5);
    ctx.save(); ctx.globalAlpha *= clamp(u * 2.5); ctx.translate(x, y); ctx.rotate(o.rot == null ? -0.06 : o.rot); const sc = lerp(1.5, 1, clamp(sp)); ctx.scale(sc, sc);
    const sz = o.size || 44; ctx.font = `800 ${sz}px ${MONO}`; const lines = s.split("\n"); const tw = Math.max(...lines.map(x => ctx.measureText(x).width)) + sz * 1.0, th = sz * (1.25 * lines.length + 0.55);
    ctx.fillStyle = "rgba(16,15,15,0.92)"; ctx.fillRect(-tw / 2, -th / 2, tw, th); ctx.fillStyle = D.hexA(col, 0.16); ctx.fillRect(-tw / 2, -th / 2, tw, th);
    ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.strokeRect(-tw / 2, -th / 2, tw, th);
    lines.forEach((ln, i) => L.t(ctx, ln, 0, -th / 2 + sz * 0.95 + i * sz * 1.25 + sz * 0.1, sz, { weight: 800, color: col, align: "center" }));
    ctx.restore();
  };
  L.pikir = function (ctx, l, t0, o = {}) { const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a;
    const y = o.y || 190, x = o.x || 960; ctx.fillStyle = C.ye; L.rr(ctx, x - 300, y - 56, 600, 80, 6); ctx.fill(); L.t(ctx, "PIKIRKAN DULU", x, y, 46, { weight: 800, color: C.bg, align: "center", ls: 3 });
    if (o.detik != null) { const u = clamp((l - t0 - (o.mulai || 0)) / o.detik); ctx.fillStyle = C.bg; ctx.fillRect(x - 290, y + 12, 580 * (1 - u), 7); }
    ctx.restore(); };
  L.sumber = (ctx, s, a = 1) => D.post(c => { if (a <= 0.01) return; c.save(); c.globalAlpha *= a;
    c.font = `500 28px ${MONO}`; const w = c.measureText("sumber: " + s).width + 36; c.fillStyle = "rgba(16,15,15,0.92)"; c.fillRect(110, 842, w, 48);
    c.strokeStyle = C.ln2; c.lineWidth = 1.5; c.strokeRect(110, 842, w, 48); c.fillStyle = C.or; c.fillRect(110, 842, 5, 48);
    L.t(c, "sumber: " + s, 130, 876, 28, { weight: 500, color: C.ink2 }); c.restore(); });
  L.judul = function (ctx, s, l, t0, o = {}) {
    const u = ramp(l, t0, 0.5); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.translate(0, (1 - u) * 14);
    L.t(ctx, s, o.x || 960, o.y || 200, o.size || 56, { weight: 800, color: o.col || C.ink, fit: o.fit || 1660, align: o.align || "center", sans: o.sans }); ctx.restore();
  };
  // penghitung angka (format Indonesia)
  L.fmt = (n, d = 0) => Number(n).toLocaleString("id-ID", { minimumFractionDigits: d, maximumFractionDigits: d });

  // ---------- gembok ----------
  L.gembok = function (ctx, x, y, s, buka, col, o = {}) { ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a; ctx.translate(x, y + (o.goyang ? Math.sin(o.goyang * 40) * 4 : 0));
    ctx.strokeStyle = col || C.ye; ctx.lineWidth = s * 0.13; ctx.beginPath(); const by = -s * 0.1 - (buka || 0) * s * 0.28;
    ctx.arc(0, by, s * 0.3, Math.PI, 0); ctx.lineTo(s * 0.3, by + (buka ? -0 : s * 0.1)); ctx.moveTo(-s * 0.3, by); ctx.lineTo(-s * 0.3, -s * 0.0 + (buka ? -s * 0.2 : 0)); ctx.stroke();
    ctx.fillStyle = col || C.ye; L.rr(ctx, -s * 0.45, -s * 0.05, s * 0.9, s * 0.7, s * 0.08); ctx.fill();
    ctx.fillStyle = C.bg; ctx.beginPath(); ctx.arc(0, s * 0.22, s * 0.09, 0, TAU); ctx.fill(); ctx.fillRect(-s * 0.035, s * 0.24, s * 0.07, s * 0.2); ctx.restore(); };

  // ---------- graf pengetahuan berkluster ----------
  // kluster = folder template asli kepano-obsidian
  L.KL = [["Daily/", C.ye], ["Attachments/", C.gr], ["Templates/", C.ma], ["Categories/", C.pu], ["References/", C.bl], ["Notes/", C.or], ["Clippings/", C.cy]];
  const GRAF = {};
  L.grafData = function (seed, n, pos) {   // pos: [[fx,fy],...] per kluster (0..1)
    const k = seed + ":" + n; if (GRAF[k]) return GRAF[k]; const r = D.rng(seed); const N = [], E = [];
    pos.forEach((p, ci) => { for (let i = 0; i < n; i++) { const an = r() * TAU, rd = Math.pow(r(), 0.7); N.push({ ci, fx: p[0], fy: p[1], dx: Math.cos(an) * rd, dy: Math.sin(an) * rd, ph: r() * TAU, s: r() < 0.08 ? 5 : 2 + r() * 2.2, born: r() }); } });
    for (let i = 0; i < N.length; i++) for (let k2 = 0; k2 < 2; k2++) { let j; if (r() < 0.86) { let tries = 0; do { j = Math.floor(r() * N.length); tries++; } while ((N[j].ci !== N[i].ci || j === i) && tries < 50); } else j = Math.floor(r() * N.length); E.push([i, j]); }
    return (GRAF[k] = { N, E, pos });
  };
  L.POS7 = [[0.24, 0.3], [0.14, 0.72], [0.4, 0.6], [0.52, 0.26], [0.76, 0.3], [0.74, 0.66], [0.5, 0.86]];
  // o: u (0..1 simpul tumbuh), label (bool), sorot (indeks kluster), redup, salah (indeks simpul merah menjalar), lompat (t lompatan acak)
  L.graf = function (ctx, box, t, o = {}) {
    const [bx, by, bw, bh] = box, G = L.grafData(o.seed || 16, o.n || 46, o.pos || L.POS7), u = o.u == null ? 1 : o.u, rx = bw * (o.rx || 0.13), ry = bh * (o.ry || 0.17);
    const P = G.N.map(n => [bx + n.fx * bw + n.dx * rx + Math.sin(t * 0.6 + n.ph) * 4, by + n.fy * bh + n.dy * ry + Math.cos(t * 0.5 + n.ph * 1.3) * 3]);
    const vis = n => n.born <= u;
    ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a; ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
    ctx.lineWidth = 1.2;
    G.E.forEach(([i, j]) => { const a = G.N[i], c = G.N[j]; if (!vis(a) || !vis(c)) return; const same = a.ci === c.ci;
      const col = (o.kluster ? o.kluster[a.ci] : L.KL[a.ci][1]); let al = same ? 0.38 : 0.16; if (o.sorot != null && a.ci !== o.sorot) al *= 0.35;
      ctx.strokeStyle = D.hexA(same ? col : C.ink3, al); ctx.beginPath(); ctx.moveTo(P[i][0], P[i][1]); ctx.lineTo(P[j][0], P[j][1]); ctx.stroke(); });
    G.N.forEach((n, i) => { if (!vis(n)) return; const g2 = clamp((u - n.born) * 12); const col = o.kluster ? o.kluster[n.ci] : L.KL[n.ci][1];
      let al = 0.9; if (o.sorot != null && n.ci !== o.sorot) al = 0.25; if (o.redup) al *= o.redup;
      ctx.globalAlpha = al; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(P[i][0], P[i][1], n.s * (o.besar || 1) * g2, 0, TAU); ctx.fill();
      if (g2 < 1 && g2 > 0) { ctx.globalAlpha = 1 - g2; ctx.strokeStyle = C.paper; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(P[i][0], P[i][1], 6 + g2 * 24, 0, TAU); ctx.stroke(); } });
    ctx.globalAlpha = 1;
    if (o.label !== false) (o.pos || L.POS7).forEach((p, ci) => { if (ci >= (o.labels || L.KL).length) return; const cx = bx + p[0] * bw, cy = by + p[1] * bh, col = o.kluster ? o.kluster[ci] : L.KL[ci][1];
      let al = o.sorot != null && ci !== o.sorot ? 0.35 : 1; ctx.globalAlpha = al * clamp(u * 3 - ci * 0.2);
      const pul = 1 + Math.sin(t * 3 + ci) * 0.15; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, 11 * pul, 0, TAU); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, TAU); ctx.fill();
      const s = (o.labels || L.KL)[ci][0]; ctx.font = `700 ${o.ls || 28}px ${MONO}`; const w = ctx.measureText(s).width + 22;
      ctx.fillStyle = "rgba(16,15,15,0.88)"; L.rr(ctx, cx - w / 2, cy - 58, w, 40, 4); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke();
      L.t(ctx, s, cx, cy - 29, o.ls || 28, { weight: 700, color: col, align: "center" }); });
    ctx.globalAlpha = 1; ctx.restore(); return { P, G };
  };

  // ---------- kartu catatan (kertas) ----------
  L.kartu = function (ctx, x, y, w, h, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(-w / 2 + 6, -h / 2 + 8, w, h); ctx.fillStyle = o.isi || C.paper; L.rr(ctx, -w / 2, -h / 2, w, h, 5); ctx.fill();
    if (o.garis !== false) { ctx.strokeStyle = o.tepi || "rgba(0,0,0,0)"; ctx.lineWidth = 4; if (o.tepi) { L.rr(ctx, -w / 2, -h / 2, w, h, 5); ctx.stroke(); } }
    if (o.judul) L.t(ctx, o.judul, -w / 2 + 16, -h / 2 + 40, o.js || 26, { weight: 800, color: o.jc || C.bg, fit: w - 32 });
    const n = o.baris == null ? 3 : o.baris; for (let i = 0; i < n; i++) { ctx.fillStyle = o.bc || "rgba(16,15,15,0.28)"; ctx.fillRect(-w / 2 + 16, -h / 2 + (o.judul ? 62 : 22) + i * 20, (w - 32) * [0.9, 0.7, 0.82, 0.6][i % 4], 8); }
    ctx.restore(); };

  // ---------- terminal agen ----------
  L.terminal = function (ctx, x, y, w, h, o = {}) { L.panel(ctx, x, y, w, h, { num: o.num || "AG", title: o.title || "terminal agen", right: o.right, col: o.col || C.pu, act: o.act, a: o.a, sp: o.sp, isi: "#141313" }); };

  // ---------- jendela aplikasi generik ----------
  L.jendela = function (ctx, x, y, w, h, judul, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    if (o.sp != null) { const s = lerp(0.9, 1, o.sp); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-x - w / 2, -y - h / 2); }
    ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(x + 10, y + 12, w, h); ctx.fillStyle = o.isi || C.p1; L.rr(ctx, x, y, w, h, 8); ctx.fill(); ctx.strokeStyle = C.ln; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = C.p2; ctx.fillRect(x + 1, y + 1, w - 2, 46); [C.re, C.ye, C.gr].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 26 + i * 26, y + 24, 8, 0, TAU); ctx.fill(); });
    L.t(ctx, judul, x + w / 2, y + 33, 26, { weight: 700, color: C.ink2, align: "center", fit: w - 140 }); ctx.restore(); };

  // ---------- profil (tanpa wajah: monogram) ----------
  L.profil = function (ctx, x, y, w, nama, peran, mono, col, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const h = o.h || 170;
    L.panel(ctx, x, y, w, h, { col, a, sp: o.sp, act: o.act, siku: true });
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = D.hexA(col, 0.2); ctx.beginPath(); ctx.arc(x + 85, y + h / 2, 52, 0, TAU); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
    L.t(ctx, mono, x + 85, y + h / 2 + 15, 40, { weight: 800, color: col, align: "center" });
    L.t(ctx, nama, x + 160, y + h / 2 - 10, 44, { weight: 800, color: C.ink, fit: w - 190 }); L.t(ctx, peran, x + 160, y + h / 2 + 42, 30, { weight: 500, color: C.ink2, fit: w - 190 }); ctx.restore(); };

  // ---------- robot agen kecil ----------
  L.agen = function (ctx, x, y, s, t, o = {}) { ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a; const bob = Math.sin(t * 3 + x) * s * 0.05, col = o.col || C.pu;
    ctx.fillStyle = C.p3; L.rr(ctx, x - s * 0.42, y - s * 0.92 + bob, s * 0.84, s * 0.62, s * 0.1); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = col; ctx.fillRect(x - s * 0.22, y - s * 0.7 + bob, s * 0.12, s * 0.12); ctx.fillRect(x + s * 0.1, y - s * 0.7 + bob, s * 0.12, s * 0.12);
    ctx.fillStyle = C.p2; L.rr(ctx, x - s * 0.3, y - s * 0.26 + bob, s * 0.6, s * 0.38, s * 0.06); ctx.fill(); ctx.strokeStyle = col; ctx.stroke();
    ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(x, y - s * 0.92 + bob); ctx.lineTo(x, y - s * 1.08 + bob); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - s * 1.1 + bob, s * 0.05, 0, TAU); ctx.fill(); ctx.restore(); };
  // orang siluet (tanpa ciri)
  L.orang = function (ctx, x, y, s, col, o = {}) { ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a; ctx.fillStyle = col || C.ink3;
    ctx.beginPath(); ctx.arc(x, y - s * 0.78, s * 0.18, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - s * 0.3, y); ctx.quadraticCurveTo(x - s * 0.32, y - s * 0.56, x, y - s * 0.56); ctx.quadraticCurveTo(x + s * 0.32, y - s * 0.56, x + s * 0.3, y); ctx.closePath(); ctx.fill(); ctx.restore(); };

  // ---------- halaman web generik /vault dengan paragraf terkunci ----------
  // o.buka 0..1 (gembok terbuka + teks muncul), o.isi = daftar baris teks paragraf saat terbuka, o.goyang
  L.halaman = function (ctx, x, y, w, h, t, o = {}) {
    L.jendela(ctx, x, y, w, h, "stephango.com/vault", { a: o.a, sp: o.sp, isi: C.paper2 });
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    const cx = x + 50, cy = y + 90, cw = w - 100, sc = o.gulir || 0;
    ctx.beginPath(); ctx.rect(x + 2, y + 48, w - 4, h - 50); ctx.clip(); ctx.translate(0, -sc);
    L.t(ctx, "How I use Obsidian", cx, cy + 20, 44, { weight: 800, color: C.bg, sans: true });
    const blok = [[4, 0], [3, 0], [5, 1], [3, 0], [4, 0]]; let yy = cy + 70;
    blok.forEach(([n, kunci], bi) => { if (kunci) { const bh = n * 34 + 20, buka = o.buka || 0;
        ctx.fillStyle = D.hexA(C.ye, 0.18 + 0.1 * Math.sin(t * 3)); L.rr(ctx, cx - 14, yy - 10, cw + 28, bh, 6); ctx.fill(); ctx.strokeStyle = C.ye; ctx.lineWidth = 3; ctx.stroke();
        if (buka < 1) { ctx.save(); ctx.globalAlpha *= 1 - buka; for (let i = 0; i < n; i++) { ctx.fillStyle = "#6F6E69"; ctx.fillRect(cx, yy + 6 + i * 34, cw * (i === n - 1 ? 0.55 : 0.97), 18); } ctx.restore();
          L.gembok(ctx, cx + cw - 50, yy + bh / 2 - 30, 70, buka, C.or, { goyang: o.goyang, a: 1 - buka * 0.6 }); L.t(ctx, "?", cx + cw - 110, yy + bh / 2 + 10, 64, { weight: 800, color: C.re, a: 1 - buka }); }
        if (buka > 0 && o.isi) { ctx.save(); ctx.globalAlpha *= buka; o.isi.forEach((s, i) => L.t(ctx, s[0], cx, yy + 22 + i * 34, 27, { weight: s[1] ? 800 : 500, color: s[1] ? C.re : C.bg, sans: true, fit: cw })); ctx.restore(); }
        yy += bh + 26; }
      else { for (let i = 0; i < n; i++) { ctx.fillStyle = "rgba(16,15,15,0.22)"; ctx.fillRect(cx, yy + i * 30, cw * (i === n - 1 ? 0.6 : 0.96 - (bi * 7 + i * 13) % 20 / 100), 12); } yy += n * 30 + 26; } });
    ctx.restore();
  };

  // ---------- kartu kutipan ----------
  L.kutip = function (ctx, x, y, w, s, terj, src, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const sz = o.size || 54;
    const ls = L.wrap(ctx, s, sz, w - 120, { sans: true, weight: 800 }), lt = terj ? L.wrap(ctx, terj, 34, w - 120, { sans: true, weight: 600 }) : [];
    const h = 80 + ls.length * sz * 1.25 + (lt.length ? 30 + lt.length * 44 : 0) + 70;
    L.panel(ctx, x, y, w, h, { col: o.col || C.or, act: true, a, sp: o.sp });
    ctx.save(); ctx.globalAlpha *= a; L.t(ctx, "“", x + 30, y + 110, 120, { weight: 800, color: o.col || C.or, sans: true });
    ls.forEach((ln, i) => L.t(ctx, ln, x + 90, y + 70 + sz + i * sz * 1.25, sz, { weight: 800, color: C.ink, sans: true }));
    let yy = y + 70 + ls.length * sz * 1.25 + 30; lt.forEach((ln, i) => L.t(ctx, ln, x + 90, yy + 34 + i * 44, 34, { weight: 600, color: C.ink2, sans: true }));
    L.t(ctx, src, x + w - 30, y + h - 26, 26, { weight: 500, color: o.col || C.or, align: "right" }); ctx.restore(); return h; };

  // ---------- daftar repo ----------
  L.REPO = [["kepano-obsidian", "template vault", C.or], ["40-questions", "tinjauan tahunan", C.re], ["obsidian-minimal", "tema", C.bl], ["flexoki-obsidian", "skema warna", C.ye],
    ["clipper-templates", "web clipper", C.cy], ["obsidian-hider", "sembunyikan UI", C.ma], ["obsidian-skills", "skill agen AI", C.pu]];
  // o.n: jumlah baris tampil (boleh pecahan), o.act indeks aktif, o.tanda: true -> label "tanpa AI"/"AI", o.redup: indeks non-AI diredupkan
  L.daftarRepo = function (ctx, x, y, w, rowH, t, o = {}) {
    L.REPO.forEach((r, i) => { const u = clamp((o.n == null ? 7 : o.n) - i); if (u <= 0) return; const Y = y + i * rowH, on = i === o.act;
      ctx.save(); ctx.globalAlpha *= eout(u) * (o.redup && i < 6 ? 0.4 : 1); ctx.translate((1 - eout(u)) * 30, 0);
      ctx.fillStyle = on ? D.hexA(r[2], 0.18) : C.p2; L.rr(ctx, x, Y, w, rowH - 12, 6); ctx.fill(); if (on) { ctx.strokeStyle = r[2]; ctx.lineWidth = 3; ctx.stroke(); }
      L.t(ctx, "0" + (i + 1), x + 22, Y + rowH * 0.5 + 4, 28, { weight: 700, color: C.ink3 });
      L.t(ctx, r[0], x + 84, Y + rowH * 0.5 + 6, o.size || 36, { weight: 700, color: on || o.n == null ? C.ink : C.ink, fit: w * 0.55 });
      if (o.tanda) L.pil(ctx, i === 6 ? "AI" : "tanpa AI", x + w - 24, Y + rowH * 0.5 + 6, 26, i === 6 ? C.pu : C.ink3, { align: "right" });
      else L.pil(ctx, r[1], x + w - 24, Y + rowH * 0.5 + 6, 26, on ? r[2] : C.ink3, { align: "right" });
      ctx.restore(); });
  };
  // panah tebal
  L.panah = function (ctx, x0, y0, x1, y1, col, u = 1, o = {}) { if (u <= 0) return; const x = lerp(x0, x1, u), y = lerp(y0, y1, u), an = Math.atan2(y1 - y0, x1 - x0);
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = o.lw || 5; if (o.putus) ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(an - 0.5) * 22, y - Math.sin(an - 0.5) * 22); ctx.lineTo(x - Math.cos(an + 0.5) * 22, y - Math.sin(an + 0.5) * 22); ctx.closePath(); ctx.fill(); ctx.restore(); };
  // sakelar
  L.sakelar = function (ctx, x, y, on, col, o = {}) { const w = 110, h = 56; ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a; ctx.fillStyle = on ? col : C.ln; L.rr(ctx, x, y, w, h, h / 2); ctx.fill();
    const k = lerp(x + h / 2, x + w - h / 2, on ? 1 : 0); ctx.fillStyle = C.paper; ctx.beginPath(); ctx.arc(o.k != null ? lerp(x + h / 2, x + w - h / 2, o.k) : k, y + h / 2, h / 2 - 6, 0, TAU); ctx.fill(); ctx.restore(); };
  // baris berkas (ikon + nama)
  L.berkas = function (ctx, x, y, nama, col, o = {}) { ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a; const s = o.size || 32;
    if (o.folder) { ctx.fillStyle = col; ctx.fillRect(x, y - s * 0.72, s * 0.45, s * 0.2); ctx.fillRect(x, y - s * 0.6, s * 1.05, s * 0.72); }
    else { ctx.fillStyle = C.paper2; ctx.fillRect(x + s * 0.1, y - s * 0.8, s * 0.8, s * 0.95); ctx.fillStyle = col; ctx.fillRect(x + s * 0.1, y - s * 0.8, s * 0.8, s * 0.18); }
    L.t(ctx, nama, x + s * 1.4, y, s, { weight: o.weight || 600, color: o.color || C.ink, fit: o.fit }); ctx.restore(); };

  // Short vertikal: latar dasbor
  if (g.location && /\/short\//.test(g.location.pathname) && D.P) { D.P.bg0 = C.bg; D.P.bg1 = C.p1; D.P.amber = C.or; D.P.kotak = "rgba(28,27,26,0.94)"; D.P.panel = C.p1; D.P.violet = C.pu;
    D.ctaArt = function (ctx, x, y, t) { L.graf(ctx, [x - 260, y - 230, 520, 400], t, { n: 18, label: false, seed: 5 }); }; }
})(typeof window !== "undefined" ? window : globalThis);
