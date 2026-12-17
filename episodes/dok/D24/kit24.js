/* D24 — "Kabin Arcade Senja": perangkat gambar video bedah game Kurir Senja. Tema baru: langit senja berpiksel, siluet ruko kotak-kotak,
   huruf piksel 5x7 yang digambar sendiri (tanpa font luar), panel 8-bit bersudut takik, bilah nyawa bersegmen, kotak dialog RPG,
   notifikasi "PENCAPAIAN", dan bingkai layar kabin arcade untuk rekaman game (rekaman ditempel ffmpeg sesudah render, lihat tempel_klip.py).
   Memakai helper teks dari ../D19/kit19.js (Kiko.d19: t, wrap, para, pop, ramp, panah). Zona isi: x 96..1824, y 120..930. */
(function (g) {
  const K = g.Kiko, D = K.dok, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const C = {
    malam: "#160C2A", ungu: "#2B1648", magenta: "#6A2A63", senja: "#B8456A", jingga: "#FF8A3D", emas: "#FFD23F", krem: "#FFF3E0", krem2: "#C9B8D9",
    toska: "#3DDBD9", hijau: "#7BE36B", merah: "#FF4D6D", biru: "#4D8DFF", gelap: "#0D0718", panel: "rgba(18,10,34,0.94)", garis: "#5B3C86"
  };
  const L = K.d24 = Object.assign(Object.create(L19), { C });
  const t = (ctx, s, x, y, size, o = {}) => L19.t(ctx, s, x, y, size, Object.assign({ color: C.krem }, o));
  L.t = t; L.C = C;
  L.reg = (seg, S) => { K.SCENES["d24_b" + seg] = function (ctx, b, l, tt, TL) { D.vig = 0.22; const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.latar(ctx, tt); }; };
  L.at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  const ramp = L19.ramp;

  // ---------- huruf piksel 5x7 ----------
  const F = {
    A: "01110 10001 10001 11111 10001 10001 10001", B: "11110 10001 10001 11110 10001 10001 11110", C: "01111 10000 10000 10000 10000 10000 01111",
    D: "11110 10001 10001 10001 10001 10001 11110", E: "11111 10000 10000 11110 10000 10000 11111", F: "11111 10000 10000 11110 10000 10000 10000",
    G: "01111 10000 10000 10011 10001 10001 01111", H: "10001 10001 10001 11111 10001 10001 10001", I: "11111 00100 00100 00100 00100 00100 11111",
    J: "00111 00010 00010 00010 00010 10010 01100", K: "10001 10010 10100 11000 10100 10010 10001", L: "10000 10000 10000 10000 10000 10000 11111",
    M: "10001 11011 10101 10101 10001 10001 10001", N: "10001 11001 10101 10011 10001 10001 10001", O: "01110 10001 10001 10001 10001 10001 01110",
    P: "11110 10001 10001 11110 10000 10000 10000", Q: "01110 10001 10001 10001 10101 10010 01101", R: "11110 10001 10001 11110 10100 10010 10001",
    S: "01111 10000 10000 01110 00001 00001 11110", T: "11111 00100 00100 00100 00100 00100 00100", U: "10001 10001 10001 10001 10001 10001 01110",
    V: "10001 10001 10001 10001 10001 01010 00100", W: "10001 10001 10001 10101 10101 10101 01010", X: "10001 10001 01010 00100 01010 10001 10001",
    Y: "10001 10001 01010 00100 00100 00100 00100", Z: "11111 00001 00010 00100 01000 10000 11111",
    0: "01110 10011 10101 10101 10101 11001 01110", 1: "00100 01100 00100 00100 00100 00100 01110", 2: "01110 10001 00001 00110 01000 10000 11111",
    3: "11110 00001 00001 01110 00001 00001 11110", 4: "00010 00110 01010 10010 11111 00010 00010", 5: "11111 10000 11110 00001 00001 10001 01110",
    6: "00110 01000 10000 11110 10001 10001 01110", 7: "11111 00001 00010 00100 01000 01000 01000", 8: "01110 10001 10001 01110 10001 10001 01110",
    9: "01110 10001 10001 01111 00001 00010 01100", " ": "00000 00000 00000 00000 00000 00000 00000",
    ":": "00000 00100 00100 00000 00100 00100 00000", ".": "00000 00000 00000 00000 00000 01100 01100", ",": "00000 00000 00000 00000 01100 00100 01000",
    "-": "00000 00000 00000 11111 00000 00000 00000", "/": "00001 00010 00010 00100 01000 01000 10000", "!": "00100 00100 00100 00100 00100 00000 00100",
    "?": "01110 10001 00001 00110 00100 00000 00100", "%": "11001 11010 00010 00100 01000 01011 10011", "+": "00000 00100 00100 11111 00100 00100 00000",
    "=": "00000 00000 11111 00000 11111 00000 00000", ">": "01000 00100 00010 00001 00010 00100 01000", "<": "00010 00100 01000 10000 01000 00100 00010",
    "(": "00010 00100 01000 01000 01000 00100 00010", ")": "01000 00100 00010 00010 00010 00100 01000", "'": "00100 00100 01000 00000 00000 00000 00000",
    "×": "00000 10001 01010 00100 01010 10001 00000", "▶": "10000 11000 11100 11110 11100 11000 10000", "★": "00100 00100 11111 01110 01110 11011 10001",
    "♥": "00000 01010 11111 11111 01110 00100 00000", "#": "01010 01010 11111 01010 11111 01010 01010", "_": "00000 00000 00000 00000 00000 00000 11111",
    "→": "00000 00100 00010 11111 00010 00100 00000", "↓": "00100 00100 00100 10101 01110 00100 00000", "·": "00000 00000 00000 01100 01100 00000 00000", "✓": "00000 00001 00010 10100 01000 00000 00000", "±": "00100 00100 11111 00100 00100 00000 11111", "°": "01100 10010 10010 01100 00000 00000 00000", "≈": "00000 01101 10110 00000 01101 10110 00000", "²": "01100 00010 00100 01110 00000 00000 00000", "÷": "00000 00100 00000 11111 00000 00100 00000"
  };
  const GL = {}; for (const k in F) GL[k] = F[k].split(" ").map(r => [...r].map(c => c === "1"));
  L.pxW = (s, cell) => String(s).length * 6 * cell - cell;
  // teks piksel huruf besar. o.align left|center|right, o.bayang warna bayangan, o.a alfa, o.n jumlah huruf yang tampil (efek mengetik)
  L.px = function (ctx, s, x, y, cell, col, o = {}) {
    s = String(s).toUpperCase(); const a = o.a == null ? 1 : o.a; if (a <= 0.01) return 0; const w = L.pxW(s, cell);
    let x0 = o.align === "center" ? x - w / 2 : o.align === "right" ? x - w : x; const n = o.n == null ? s.length : Math.floor(o.n);
    ctx.save(); ctx.globalAlpha *= Math.min(1, a);
    const draw = (dx, dy, c) => { ctx.fillStyle = c; for (let i = 0; i < Math.min(n, s.length); i++) { const gph = GL[s[i]] || GL["?"]; const gx = x0 + i * 6 * cell + dx;
      for (let r = 0; r < 7; r++) for (let q = 0; q < 5; q++) if (gph[r][q]) ctx.fillRect(Math.round(gx + q * cell), Math.round(y + r * cell + dy), Math.ceil(cell), Math.ceil(cell)); } };
    if (o.bayang !== false) draw(cell * 0.6, cell * 0.6, o.bayang || "rgba(0,0,0,0.55)");
    draw(0, 0, col); ctx.restore(); return w;
  };

  // ---------- latar: langit senja berpita (dithered), matahari piksel, siluet ruko, jalan dengan marka bergulir, garis pindai ----------
  const PITA = ["#160C2A", "#1E1036", "#2B1648", "#43205A", "#6A2A63", "#8E3566", "#B8456A", "#DD5F5E", "#F57B4C", "#FF9A45"];
  const RUKO = (() => { let a = 7; const r = () => (a = (a * 16807) % 2147483647) / 2147483647; const out = []; let x = -20;
    while (x < W + 40) { const w = 80 + Math.floor(r() * 5) * 16, h = 120 + Math.floor(r() * 9) * 16; out.push({ x, w, h, win: Array.from({ length: 24 }, () => r()) , tank: r() < 0.4 }); x += w + 8; } return out; })();
  const BINTANG = (() => { let a = 31; const r = () => (a = (a * 16807) % 2147483647) / 2147483647; return Array.from({ length: 90 }, () => [Math.floor(r() * 240) * 8, Math.floor(r() * 50) * 8, r() * 6.28]); })();
  L.latar = function (ctx, tt, o = {}) {
    const hz = o.horizon || 760, bh = hz / PITA.length;
    PITA.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(-40, Math.floor(i * bh) - 40 * (i === 0), W + 80, Math.ceil(bh) + 40 * (i === 0) + 1);
      // dither: kotak 8 px di batas pita
      if (i > 0) { ctx.fillStyle = PITA[i - 1]; for (let x = (i % 2) * 8; x < W; x += 16) ctx.fillRect(x, Math.floor(i * bh), 8, 8); } });
    if (o.bintang !== false) BINTANG.forEach(([x, y, ph]) => { const a = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(tt * 1.3 + ph)); ctx.fillStyle = D.hexA(C.krem, a); ctx.fillRect(x, y, 4, 4); });
    // matahari piksel setengah terbenam
    if (o.matahari !== false) { const cx = o.mx || 1440, cy = hz - 30, R = 120; D.glow(ctx, cx, cy, 380, C.jingga, 0.45);
      for (let y = -R; y < 0; y += 8) { const hw = Math.floor(Math.sqrt(R * R - (y + 4) * (y + 4)) / 8) * 8; ctx.fillStyle = y < -R * 0.5 ? C.emas : "#FFB547"; ctx.fillRect(cx - hw, cy + y, hw * 2, 8); } }
    // siluet ruko
    const drift = (tt * 6) % 48;
    RUKO.forEach(r => { const x = r.x - drift * 0, y = hz - r.h; ctx.fillStyle = "#1A0E2C"; ctx.fillRect(x, y, r.w, r.h + 400);
      if (r.tank) { ctx.fillRect(x + 16, y - 24, 24, 24); ctx.fillRect(x + 12, y - 8, 32, 8); }
      for (let k = 0, row = 0; row < Math.floor(r.h / 40); row++) for (let col = 0; col < Math.floor(r.w / 32); col++, k++) {
        const on = r.win[k % 24] > (o.redup ? 0.75 : 0.55); if (!on) continue; const fl = 0.75 + 0.25 * Math.sin(tt * 0.7 + k);
        ctx.fillStyle = D.hexA(k % 5 === 0 ? "#9FE7FF" : C.emas, 0.55 * fl); ctx.fillRect(x + 10 + col * 32, y + 14 + row * 40, 14, 16); } });
    // jalan
    ctx.fillStyle = "#120A20"; ctx.fillRect(-40, hz, W + 80, HH - hz + 40);
    ctx.fillStyle = "#2A1A3E"; ctx.fillRect(-40, hz, W + 80, 12);
    const off = (tt * 140) % 160; ctx.fillStyle = D.hexA(C.emas, 0.6);
    for (let x = -off; x < W; x += 160) ctx.fillRect(x, hz + (HH - hz) / 2 - 4, 80, 8);
    if (o.gelap) { ctx.fillStyle = `rgba(13,7,24,${o.gelap})`; ctx.fillRect(-40, -40, W + 80, HH + 80); }
    if (o.pindai !== false) D.post(c => { c.fillStyle = "rgba(0,0,0,0.07)"; for (let y = 0; y < HH; y += 4) c.fillRect(0, y, W, 2); });
  };
  L.latarPolos = (ctx, tt, o = {}) => L.latar(ctx, tt, Object.assign({ gelap: 0.55, redup: true }, o));

  // ---------- panel 8-bit: sudut bertakik, bingkai ganda, tab judul piksel ----------
  L.panel = function (ctx, x, y, w, h, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const col = o.col || C.garis, s = 8;
    ctx.save(); ctx.globalAlpha *= a;
    const notch = (px, py, pw, ph, fill) => { ctx.fillStyle = fill; ctx.fillRect(px + s, py, pw - 2 * s, ph); ctx.fillRect(px, py + s, pw, ph - 2 * s); };
    notch(x - 6, y - 6, w + 12, h + 12, col);           // bingkai luar berwarna
    notch(x, y, w, h, o.fill || C.panel);                // isi
    ctx.fillStyle = D.hexA("#FFFFFF", 0.06); ctx.fillRect(x + s, y + 4, w - 2 * s, 4);   // kilap atas
    if (o.judul) { const cw = 4; const tw = L.pxW(o.judul, cw) + 28; notch(x + 24, y - 26, tw, 40, col); L.px(ctx, o.judul, x + 38, y - 18, cw, o.judulWarna || C.gelap, { bayang: false }); }
    ctx.restore();
  };
  // panel yang muncul dengan pegas
  L.panelPop = function (ctx, x, y, w, h, l, t0, o, isi) { const p = L19.pop(l, t0, 0.5); if (p.a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= p.a; const s = lerp(0.92, 1, p.sp); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-x - w / 2, -y - h / 2);
    L.panel(ctx, x, y, w, h, o); if (isi) isi(x, y); ctx.restore(); };

  // ---------- bingkai layar rekaman game (isi hitam; klip ditempel ffmpeg di LAYOUT yang sama) ----------
  const LAYOUT = L.LAYOUT = { besar: [192, 112, 1536, 864], kiri: [80, 176, 1152, 648], kanan: [688, 176, 1152, 648], kecil: [96, 200, 960, 540], penuh: [0, 0, 1920, 1080], hp1: [560, 150, 360, 800], hp2: [1000, 150, 360, 800] };
  L.layar = function (ctx, key, tt, o = {}) {
    const [x, y, w, h] = LAYOUT[key]; if (key === "penuh") { ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, HH); return; }
    const col = o.col || C.jingga;
    ctx.fillStyle = "#07040E"; ctx.fillRect(x - 22, y - 22, w + 44, h + 44);
    ctx.fillStyle = col; ctx.fillRect(x - 14, y - 14, w + 28, 6); ctx.fillRect(x - 14, y + h + 8, w + 28, 6); ctx.fillRect(x - 14, y - 14, 6, h + 28); ctx.fillRect(x + w + 8, y - 14, 6, h + 28);
    for (const [sx, sy] of [[x - 22, y - 22], [x + w + 10, y - 22], [x - 22, y + h + 10], [x + w + 10, y + h + 10]]) { ctx.fillStyle = C.emas; ctx.fillRect(sx + 2, sy + 2, 8, 8); }
    ctx.fillStyle = "#000"; ctx.fillRect(x, y, w, h);
    const lab = o.label || "REKAMAN GAME"; const blink = Math.sin(tt * 5) > -0.2;
    L.px(ctx, lab, x, y - 50, 4, C.krem2, {}); if (o.rec !== false && blink) { ctx.fillStyle = C.merah; ctx.fillRect(x + L.pxW(lab, 4) + 20, y - 50, 24, 24); }
  };

  // bingkai untuk tempelan klip.json pada beat ini (layout entri yang sedang aktif; sebelum entri pertama dipakai entri pertama)
  L.klip = function (ctx, b, l, tt, o = {}) { const E = (K.d24klip || {})[b.id]; if (!E) return null; let cur = E[0];
    E.forEach(e => { if (e.dari && l >= L.at(b, e.dari, 1e9)) cur = e; });
    const lays = new Set(E.map(e => e.lay)); if (cur.lay.startsWith("hp")) { lays.forEach(k => L.layar(ctx, k, tt, { label: k === "hp1" ? "SENJA" : "MALAM", rec: false })); return cur; }
    L.layar(ctx, cur.lay, tt, { label: cur.label || o.label, col: o.col }); return cur; };

  // ---------- bilah nyawa bersegmen ----------
  L.bar = function (ctx, x, y, w, h, frac, col, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "#07040E"; ctx.fillRect(x - 4, y - 4, w + 8, h + 8); ctx.fillStyle = "#24163A"; ctx.fillRect(x, y, w, h);
    const n = o.seg || Math.max(4, Math.round(w / 28)), sw = w / n; const f = clamp(frac);
    for (let i = 0; i < n; i++) { const p = clamp(f * n - i); if (p <= 0) break; ctx.fillStyle = col; ctx.fillRect(x + i * sw + 2, y + 2, (sw - 4) * p, h - 4);
      ctx.fillStyle = D.hexA("#FFFFFF", 0.25); ctx.fillRect(x + i * sw + 2, y + 2, (sw - 4) * p, Math.max(2, h * 0.18)); }
    if (o.label) t(ctx, o.label, x, y - 14, o.lsize || 30, { weight: 700, color: o.lcol || C.krem });
    if (o.nilai != null) t(ctx, o.nilai, x + w, y - 14, o.lsize || 30, { weight: 800, color: col, align: "right", mono: true });
    ctx.restore();
  };

  // ---------- ikon piksel 8x8 ----------
  const IK = {
    koin: ["00111100", "01122110", "11211211", "11211211", "11211211", "11211211", "01122110", "00111100"],
    hati: ["01100110", "11111111", "11111111", "11111111", "01111110", "00111100", "00011000", "00000000"],
    bintang: ["00011000", "00011000", "11111111", "01111110", "00111100", "01111110", "01100110", "11000011"],
    piala: ["11111111", "11111111", "01111110", "00111100", "00011000", "00011000", "00111100", "01111110"],
    gelas: ["01111110", "01000010", "01222210", "01222210", "01222210", "00222200", "00111100", "00000000"],
    telur: ["00011000", "00111100", "01111110", "01111110", "11111111", "11111111", "01111110", "00111100"],
    kertas: ["11111100", "10000110", "10111111", "10000001", "10111101", "10000001", "10111101", "11111111"],
    nasi: ["00000000", "00111100", "01111110", "11111111", "22222222", "02222220", "00222200", "00000000"],
    roti: ["00111100", "01111110", "11111111", "11111111", "11111111", "11111111", "11111111", "00000000"],
    kucing: ["10000100", "11001100", "11111100", "10110100", "11111101", "01111101", "01111110", "01001010"],
    jam: ["00111100", "01000010", "10010001", "10010001", "10011101", "10000001", "01000010", "00111100"],
    gembok: ["00111100", "01000010", "01000010", "11111111", "11100111", "11100111", "11111111", "11111111"],
    robot: ["00011000", "01111110", "01011010", "01111110", "00111100", "11111111", "10111101", "00100100"]
  };
  L.ikon = function (ctx, nama, x, y, cell, col, col2, o = {}) { const m = IK[nama]; if (!m) return; const a = o.a == null ? 1 : o.a; if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; const x0 = x - 4 * cell, y0 = y - 4 * cell;
    for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) { const v = m[r][q]; if (v === "0") continue; ctx.fillStyle = v === "1" ? col : (col2 || C.krem); ctx.fillRect(x0 + q * cell, y0 + r * cell, cell, cell); }
    ctx.restore(); };

  // ---------- notifikasi pencapaian ----------
  L.capaian = function (ctx, judul, isi, l, t0, o = {}) {
    const d = o.dur || 3.2, u = l - t0; if (u < 0 || u > d + 0.5) return; const inn = eout(clamp(u / 0.35)), out = clamp((u - d) / 0.4);
    const w = o.w || 720, h = 120, x = (o.x != null ? o.x : W - w - 110) + (1 - inn) * 60, y = (o.y || 130) - out * 30;
    D.post(c => { c.save(); c.globalAlpha = inn * (1 - out); L.panel(c, x, y, w, h, { col: C.emas, fill: "rgba(28,14,48,0.97)" });
      L.ikon(c, "piala", x + 60, y + 60, 7, C.emas, C.jingga); L.px(c, o.kepala || "PENCAPAIAN!", x + 112, y + 22, 4, C.emas);
      t(c, judul, x + 112, y + 82, 34, { weight: 800, color: C.krem, fit: w - 140 }); if (isi) t(c, isi, x + 112, y + 112, 22, { weight: 600, color: C.krem2, fit: w - 140 }); c.restore(); });
  };

  // ---------- kotak dialog RPG (nama tokoh + teks mengetik + segitiga berkedip) ----------
  L.dialog = function (ctx, nama, teks, l, t0, o = {}) {
    const x = o.x || 160, y = o.y || 640, w = o.w || 1600, h = o.h || 260, size = o.size || 46, cps = o.cps || 34; const a = ramp(l, t0, 0.35); if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; L.panel(ctx, x, y, w, h, { col: o.col || C.krem, fill: "rgba(14,8,28,0.96)" });
    if (nama) { const tw = L.pxW(nama, 5) + 40; ctx.fillStyle = o.col || C.krem; ctx.fillRect(x + 30, y - 34, tw, 52); ctx.fillStyle = C.gelap; ctx.fillRect(x + 34, y - 30, tw - 8, 44); L.px(ctx, nama, x + 50, y - 22, 5, o.namaWarna || C.emas); }
    const n = Math.max(0, (l - t0 - 0.2) * cps); const lines = L19.wrap(ctx, teks, size, w - 100, { weight: 700 }); let used = 0;
    lines.forEach((ln, i) => { const k = clamp(n - used, 0, ln.length); used += ln.length + 1; if (k <= 0) return; t(ctx, ln.slice(0, Math.floor(k)), x + 50, y + 80 + i * size * 1.32, size, { weight: 700, color: C.krem }); });
    if (n > teks.length && Math.sin(l * 6) > 0) { ctx.fillStyle = C.emas; const bx = x + w - 60, by = y + h - 50; ctx.fillRect(bx, by, 24, 8); ctx.fillRect(bx + 4, by + 8, 16, 8); ctx.fillRect(bx + 8, by + 16, 8, 8); }
    ctx.restore();
  };

  // ---------- chip/lencana piksel ----------
  L.chip = function (ctx, s, x, y, col, l, t0, o = {}) { const p = L19.pop(l, t0, 0.4); if (p.a <= 0.01) return; const cell = o.cell || 4, w = L.pxW(s, cell) + 36, h = 7 * cell + 28;
    let x0 = o.align === "center" ? x - w / 2 : o.align === "right" ? x - w : x;
    ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 16); L.panel(ctx, x0, y, w, h, { col, fill: o.isi ? col : "rgba(14,8,28,0.95)" });
    L.px(ctx, s, x0 + 18, y + 14, cell, o.isi ? C.gelap : col, { bayang: o.isi ? false : undefined }); ctx.restore(); return w; };

  // ---------- rumus dalam kotak ----------
  L.rumus = function (ctx, s, x, y, size, l, t0, o = {}) { const a = ramp(l, t0, 0.5); if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.font = `700 ${size}px ${L19.MONO}`; const w = ctx.measureText(s).width + 60, h = size + 44; const x0 = o.align === "center" ? x - w / 2 : x;
    L.panel(ctx, x0, y, w, h, { col: o.col || C.toska, fill: "rgba(8,20,30,0.95)" }); t(ctx, s, x0 + 30, y + size + 12, size, { mono: true, weight: 700, color: o.warna || C.krem });
    ctx.restore(); return w; };

  // ---------- judul halaman adegan ----------
  L.judul = function (ctx, s, l, t0, o = {}) { const a = ramp(l, t0, 0.5); t(ctx, s, o.x || 110, o.y || 200, o.size || 64, { weight: 800, color: o.col || C.krem, a, fit: o.fit || 1700, align: o.align }); };
  L.sub = (ctx, s, x, y, l, t0, o = {}) => L19.para(ctx, s, x, y, o.size || 36, o.w || 1600, Object.assign({ weight: 600, color: C.krem2, a: ramp(l, t0, 0.5) }, o));

  // ---------- motor tampak samping (gaya piksel sederhana) untuk diagram gaya ----------
  L.motorSamping = function (ctx, x, y, s, tt, o = {}) { // x,y = titik tengah bawah (tanah); s skala; o.pitch radian; o.roda putar
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.pitch || 0); const p = 6;
    const box = (bx, by, bw, bh, c) => { ctx.fillStyle = c; ctx.fillRect(bx, by, bw, bh); };
    for (const wx of [-62, 62]) { box(wx - 30, -60, 60, 60, "#111"); box(wx - 18, -48, 36, 36, "#555"); box(wx - 6, -36, 12, 12, "#AAA"); }
    box(-70, -96, 150, 26, "#2F6DD3"); box(20, -126, 52, 40, "#2F6DD3"); box(60, -150, 10, 40, "#999"); box(50, -156, 40, 10, "#222"); box(80, -128, 18, 12, C.emas);
    box(-96, -170, 64, 62, C.jingga); box(-96, -142, 64, 6, "#FFE"); // boks paket + strip pemantul
    box(-40, -150, 50, 56, "#1F2A44"); box(-34, -200, 40, 52, "#1F2A44"); box(-28, -232, 34, 32, "#F2F2EE"); box(-10, -222, 18, 12, "#0D0F12"); box(4, -160, 46, 12, "#1F2A44");
    box(-26, -100, 16, 36, "#222"); ctx.restore(); };
  // motor tampak atas: roda depan berbelok delta
  L.motorAtas = function (ctx, x, y, s, psi, delta, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(psi); ctx.scale(s, s);
    ctx.fillStyle = "#2F6DD3"; ctx.fillRect(-14, -70, 28, 140); ctx.fillStyle = C.jingga; ctx.fillRect(-22, 30, 44, 40);
    ctx.save(); ctx.translate(0, -70); ctx.rotate(delta); ctx.fillStyle = "#111"; ctx.fillRect(-6, -26, 12, 52); ctx.fillStyle = "#888"; ctx.fillRect(-34, -4, 68, 8); ctx.restore();
    ctx.fillStyle = "#111"; ctx.fillRect(-6, 44, 12, 52); ctx.restore(); };

  // ---------- grafik batang perbandingan (sebelum -> sesudah) ----------
  L.batang = function (ctx, x, y, w, rows, l, t0, o = {}) { // rows: [{label, v, max, col, teks}]
    const rh = o.rh || 96; rows.forEach((r, i) => { const ti = t0 + i * (o.stagger || 0.5), u = eout(clamp((l - ti) / 0.8)); const yy = y + i * rh;
      t(ctx, r.label, x, yy, o.lsize || 34, { weight: 700, color: C.krem, a: ramp(l, ti, 0.3) });
      L.bar(ctx, x, yy + 14, w, o.bh || 40, (r.v / r.max) * u, r.col || C.toska, { a: ramp(l, ti, 0.3), seg: o.seg });
      t(ctx, r.teks || String(r.v), x + w + 24, yy + 50, o.vsize || 38, { weight: 800, mono: true, color: r.col || C.toska, a: ramp(l, ti + 0.5, 0.3) }); }); };

  // ---------- kartu kode kecil (gaya editor) ----------
  L.kode = function (ctx, x, y, w, lines, l, t0, o = {}) { const size = o.size || 30, lh = size * 1.45, h = lines.length * lh + 70; const a = ramp(l, t0, 0.4); if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; L.panel(ctx, x, y, w, h, { col: o.col || C.garis, fill: "rgba(10,6,20,0.97)", judul: o.judul });
    lines.forEach((ln, i) => { const s = typeof ln === "string" ? ln : ln.s, c = typeof ln === "string" ? C.krem : ln.c || C.krem; const ti = t0 + 0.2 + i * (o.stagger || 0.12);
      if (ln.sorot && l > ti) { ctx.fillStyle = D.hexA(ln.sorot, 0.22); ctx.fillRect(x + 12, y + 44 + i * lh, w - 24, lh); }
      t(ctx, s, x + 30, y + 48 + i * lh + size, size, { mono: true, weight: 600, color: c, a: ramp(l, ti, 0.25) }); }); ctx.restore(); };

  // ---------- panah tebal piksel ----------
  L.panahPx = function (ctx, x0, y0, x1, y1, col, u = 1, o = {}) { if (u <= 0.01) return; const x = lerp(x0, x1, eout(u)), y = lerp(y0, y1, eout(u)), an = Math.atan2(y - y0, x - x0), th = o.tebal || 10;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = th; ctx.lineCap = "square"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - Math.cos(an) * th * 1.5, y - Math.sin(an) * th * 1.5); ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(an - 0.5) * th * 3.2, y - Math.sin(an - 0.5) * th * 3.2); ctx.lineTo(x - Math.cos(an + 0.5) * th * 3.2, y - Math.sin(an + 0.5) * th * 3.2); ctx.closePath(); ctx.fill();
    if (o.label) t(ctx, o.label, x + (o.lx || 0), y + (o.ly || -24), o.lsize || 30, { weight: 800, color: col, align: o.lalign || "center" }); ctx.restore(); };

  // ---------- sisi kanan adegan berlayout "kiri": kolom info ----------
  L.SISI = { x: 1290, w: 540 };
  L.statBaris = function (ctx, rows, x, y, l, t0, o = {}) { // rows: [label, nilai, warna]
    rows.forEach((r, i) => { const ti = t0 + i * (o.stagger || 0.6), a = ramp(l, ti, 0.35), yy = y + i * (o.rh || 92);
      L.px(ctx, r[0], x, yy, o.cell || 4, C.krem2, { a }); t(ctx, r[1], x, yy + 66, o.vsize || 50, { weight: 800, color: r[2] || C.emas, a, fit: o.fit || 520 }); }); };
})(typeof window !== "undefined" ? window : globalThis);
