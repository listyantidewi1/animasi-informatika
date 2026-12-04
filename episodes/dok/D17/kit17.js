/* D17 (lanjutan D14) — "Dunia Artisan Isometrik": perangkat gambar bergaya situs Laravel 2026 (dibuat ulang dengan kode, tanpa logo resmi).
   Palet: hitam hangat / putih pasir, merah Laravel (Laravel & Rust), zaitun (Go), pasir (PHP). Balok isometrik berlabel cetak biru,
   kubus request di lajur, panel kode putih berbayangan keras, kolom perintah "$ ..." dengan kursor merah, tangkapan layar asli
   berbingkai tipis + label sumber. Zona isi: x 110..1810, y 150..880 (bawah 900 tertutup subtitel/bilah pemutar). */
(function (g) {
  const K = g.Kiko, D = K.dok, A = K.aset;
  const { clamp, lerp, eio, eout } = D;
  const W = 1920, HH = 1080, TAU = Math.PI * 2;
  const SANS = "'Inter Display', Inter, sans-serif", MONO = "'JetBrains Mono', 'DejaVu Sans Mono', monospace";
  const C = {
    hitam: "#0A0A09", hitam2: "#171714", hitam3: "#23221E", pasir: "#FDFDFC", pasir2: "#F3F2EE", pasir3: "#E6E4DE",
    inkG: "#EEEEEC", ink2G: "#A3A19A", inkT: "#21201C", ink2T: "#6F6D66", garisG: "rgba(238,238,236,0.12)", garisT: "rgba(33,32,28,0.12)",
    merah: "#FF2D20", merah2: "#C9261B", merah3: "#8E1C14", zaitun: "#8A9158", zaitun2: "#666C3E", zaitun3: "#474B2B",
    balokP: "#D8D2C3", balokP2: "#B7AF9C", balokP3: "#958D7B", biru: "#3B82C4", hijau: "#4E9A5B", kuning: "#E7B43C"
  };
  const L = K.d17 = { C, SANS, MONO };
  L.reg = (seg, S) => { K.SCENES["d17_b" + seg] = function (ctx, b, l, t, TL) { D.vig = 0.32; const f = S[b.id]; if (f) f(ctx, b, l, t, TL); else L.latar(ctx, "gelap", t); }; };
  L.ramp = (l, t0, d = 0.6) => eio((l - t0) / d);
  L.pop = (l, t0, d = 0.45) => { const u = (l - t0) / d; return { a: clamp(u * 1.6), sp: u <= 0 ? 0 : D.spring(u * d, 10, 0.5) }; };
  const ramp = L.ramp;

  // ---------- teks ----------
  // cegah ligatur JetBrains Mono (=> != -> ::) supaya kode di layar sama persis dengan yang diketik penonton
  const NL = L.NL = s => String(s).replace(/([=!<>\-:|&+*\/.?])(?=[=!<>\-:|&+*\/.?])/g, "$1\u200B");
  L.t = function (ctx, s, x, y, size, o = {}) {
    if (o.mono) s = NL(s);
    const fam = o.mono ? MONO : SANS; let sz = size; ctx.font = `${o.weight || 600} ${sz}px ${fam}`;
    while (o.fit && sz > 18 && ctx.measureText(s).width > o.fit) { sz -= 2; ctx.font = `${o.weight || 600} ${sz}px ${fam}`; }
    if (o.ls != null) ctx.letterSpacing = o.ls + "px";
    const a = o.a == null ? 1 : o.a; ctx.textAlign = o.align || "left"; ctx.textBaseline = o.base || "alphabetic";
    if (a > 0.01) { ctx.save(); ctx.globalAlpha *= Math.min(1, a); ctx.fillStyle = o.color || C.inkG; ctx.fillText(s, x, y); ctx.restore(); }
    const w = ctx.measureText(s).width; if (o.ls != null) ctx.letterSpacing = "0px"; return w;
  };
  L.wrap = function (ctx, s, size, maxW, o = {}) {
    ctx.font = `${o.weight || 600} ${size}px ${o.mono ? MONO : SANS}`; const out = []; let cur = "";
    s.split(" ").forEach(w => { const tt = cur ? cur + " " + w : w; if (ctx.measureText(tt).width > maxW && cur) { out.push(cur); cur = w; } else cur = tt; }); if (cur) out.push(cur); return out;
  };
  L.para = function (ctx, s, x, y, size, maxW, o = {}) { const ls = L.wrap(ctx, s, size, maxW, o), lh = size * (o.lh || 1.3); ls.forEach((ln, i) => L.t(ctx, ln, x, y + i * lh, size, o)); return ls.length * lh; };

  // ---------- latar: hitam hangat atau putih pasir, bingkai garis tipis seperti halaman laravel.com, kisi isometrik samar ----------
  L.mode = "gelap";
  L.latar = function (ctx, mode, t, o = {}) {
    L.mode = mode; const gelap = mode === "gelap"; D.vig = gelap ? 0.28 : 0.06;
    ctx.fillStyle = gelap ? C.hitam : C.pasir; ctx.fillRect(-40, -40, W + 80, HH + 80);
    if (o.grid !== false) L.kisi(ctx, gelap ? "rgba(238,238,236,0.045)" : "rgba(33,32,28,0.05)", o.gy || 780);
    ctx.strokeStyle = gelap ? C.garisG : C.garisT; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(96, -40); ctx.lineTo(96, HH + 40); ctx.moveTo(W - 96, -40); ctx.lineTo(W - 96, HH + 40); ctx.stroke();
  };
  L.ink = () => L.mode === "gelap" ? C.inkG : C.inkT;
  L.ink2 = () => L.mode === "gelap" ? C.ink2G : C.ink2T;
  // kisi lantai isometrik
  L.kisi = function (ctx, col, cy) {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.5; const s = 70, n = 30;
    ctx.beginPath(); for (let i = -n; i <= n; i++) { const x0 = W / 2 + i * s * 1.732; ctx.moveTo(x0 - 1800, cy - 1800 * 0.577 + 200); ctx.lineTo(x0 + 1800, cy + 1800 * 0.577 + 200); ctx.moveTo(x0 + 1800, cy - 1800 * 0.577 + 200); ctx.lineTo(x0 - 1800, cy + 1800 * 0.577 + 200); }
    ctx.stroke(); ctx.restore();
  };

  // ---------- balok isometrik ----------
  // (cx, cy) = titik tengah sisi bawah depan (sudut terdekat penonton) di lantai; w = lebar ke kanan, d = lebar ke kiri, h = tinggi
  const ISO = 0.5;   // tan 26.565°: rasio 2:1 seperti piksel isometrik
  L.warna = { merah: [C.merah, C.merah2, C.merah3], zaitun: [C.zaitun, C.zaitun2, C.zaitun3], pasir: [C.balokP, C.balokP2, C.balokP3],
    gelap: ["#3A3933", "#2A2925", "#1D1C19"], terang: ["#FFFFFF", "#ECEAE4", "#D9D6CE"], biru: ["#5B9BD8", "#3B78B0", "#2A5683"] };
  L.balok = function (ctx, cx, cy, w, d, h, warna, o = {}) {
    const [top, kiri, kanan] = typeof warna === "string" ? L.warna[warna] : warna, a = o.a == null ? 1 : o.a; if (a <= 0.01 || h < 0) return;
    const rx = w * 0.866, ry = w * ISO, lx = d * 0.866, ly = d * ISO;
    ctx.save(); ctx.globalAlpha *= a;
    if (o.glow) { ctx.shadowColor = o.glowCol || top; ctx.shadowBlur = o.glow; }
    // sisi kiri
    ctx.fillStyle = kiri; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - lx, cy - ly); ctx.lineTo(cx - lx, cy - ly - h); ctx.lineTo(cx, cy - h); ctx.closePath(); ctx.fill();
    ctx.shadowBlur = 0;
    // sisi kanan
    ctx.fillStyle = kanan; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + rx, cy - ry); ctx.lineTo(cx + rx, cy - ry - h); ctx.lineTo(cx, cy - h); ctx.closePath(); ctx.fill();
    // atas
    ctx.fillStyle = top; ctx.beginPath(); ctx.moveTo(cx, cy - h); ctx.lineTo(cx + rx, cy - ry - h); ctx.lineTo(cx + rx - lx, cy - ry - ly - h); ctx.lineTo(cx - lx, cy - ly - h); ctx.closePath(); ctx.fill();
    if (o.garis !== false) { ctx.strokeStyle = o.garisCol || "rgba(255,255,255,0.22)"; ctx.lineWidth = 1.5; ctx.stroke(); }
    if (o.pancar) { const gr = ctx.createLinearGradient(0, cy - h, 0, cy); gr.addColorStop(0, `rgba(255,255,255,${0.18 * o.pancar})`); gr.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - lx, cy - ly); ctx.lineTo(cx - lx, cy - ly - h); ctx.lineTo(cx, cy - h); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    return { top: [cx + (rx - lx) / 2, cy - h - (ry + ly) / 2], kanan: [cx + rx, cy - ry - h / 2], kiri: [cx - lx, cy - ly - h / 2], h };
  };
  // label cetak biru: garis penunjuk + teks mono huruf besar
  L.cetak = function (ctx, s, x0, y0, x1, y1, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const col = o.col || L.ink2();
    ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x0, y0, 5, 0, TAU); ctx.fill();
    L.t(ctx, s, x1 + (o.align === "right" ? -12 : 12), y1 + 14, o.size || 40, { mono: true, weight: 600, color: o.txt || col, align: o.align || "left", ls: 1 });
    ctx.restore();
  };
  // menara angka (balok tinggi) dengan angka mono di atasnya; u = kemajuan tumbuh 0..1
  L.menara = function (ctx, cx, cy, s, h, warna, u, angka, nama, o = {}) {
    const hh = h * eout(u); const r = L.balok(ctx, cx, cy, s, s, hh, warna, { glow: o.glow, pancar: o.pancar });
    if (u > 0.05 && angka != null) L.t(ctx, typeof angka === "number" ? L.fmt(angka * Math.min(1, u * 1.15)) : angka, cx, cy - hh - s - 18, o.size || 46, { mono: true, weight: 700, color: o.angkaCol || L.ink(), align: "center" });
    if (nama) L.t(ctx, nama, cx, cy + 52, o.namaSize || 36, { weight: 700, color: o.namaCol || L.ink2(), align: "center", fit: s * 2.2 });
    return r;
  };
  L.fmt = n => Math.round(n).toLocaleString("id-ID");

  // ---------- kubus request yang mengalir di lajur (gaya garis waktu goroutine) ----------
  L.lajur = function (ctx, x0, y0, x1, n, rapat, t, o = {}) {
    const col = o.col || C.merah, rng = D.rng(o.seed || 3), gap = o.gap || 56;
    for (let i = 0; i < n; i++) { const y = y0 + i * gap; ctx.strokeStyle = L.mode === "gelap" ? C.garisG : C.garisT; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
      const m = Math.max(1, Math.round(rapat)); const ph = rng(), sp = 260 + rng() * 120;
      for (let k = 0; k < m; k++) { const x = x0 + (((t * sp + (k / m + ph) * (x1 - x0)) % (x1 - x0)) + (x1 - x0)) % (x1 - x0); L.balok(ctx, x, y + 9, 13, 13, 16, o.warna || "merah", { garis: false }); } }
  };

  // ---------- kolom perintah "$ ..." ----------
  L.perintah = function (ctx, x, y, w, s, u, t, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const gelap = (o.mode || L.mode) === "gelap", h = o.h || 96, sz = o.size || 46;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = gelap ? "rgba(10,10,9,0.92)" : "#FFFFFF"; ctx.fillRect(x, y, w, h); ctx.strokeStyle = gelap ? "rgba(238,238,236,0.22)" : "rgba(33,32,28,0.25)"; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
    const n = Math.floor(s.length * clamp(u)), shown = s.slice(0, n), by = y + h / 2 + sz * 0.36;
    L.t(ctx, "$", x + 34, by, sz, { mono: true, weight: 600, color: C.merah });
    const tw = L.t(ctx, shown, x + 34 + sz * 0.95, by, sz, { mono: true, weight: 500, color: gelap ? C.inkG : C.inkT });
    if (o.kursor !== false && (u < 1 || Math.sin(t * 6) > -0.2)) { ctx.fillStyle = C.merah; ctx.fillRect(x + 34 + sz * 0.95 + tw + 6, y + h / 2 - sz * 0.55, sz * 0.5, sz * 1.05); }
    ctx.restore();
  };

  // ---------- panel kode putih berbayangan keras ----------
  const KW = /\b(use|pub|fn|async|let|return|func|package|import|struct|impl|mut|crate|function|await)\b/g;
  L.kodeBaris = function (ctx, s, x, y, sz, o = {}) {
    ctx.font = `500 ${sz}px ${MONO}`; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
    if (/^\s*\/\//.test(s)) { ctx.fillStyle = "#9A978E"; ctx.fillText(NL(s), x, y); return; }
    // pewarnaan sederhana: string hijau tua, kata kunci merah, sisanya tinta
    const parts = []; let last = 0; const re = /("[^"]*"|'[^']*')|\b(use|pub|fn|async|let|return|func|package|import|struct|impl|mut|crate|function|await|Route)\b|(#\[[^\]]*\]+)/g; let m;
    while ((m = re.exec(s))) { if (m.index > last) parts.push([s.slice(last, m.index), C.inkT]); parts.push([m[0], m[1] ? "#3E7B3A" : m[3] ? "#8A5A00" : C.merah2]); last = m.index + m[0].length; }
    if (last < s.length) parts.push([s.slice(last), C.inkT]);
    let cx = x; parts.forEach(([p, col]) => { ctx.fillStyle = col; ctx.fillText(NL(p), cx, y); cx += ctx.measureText(p).width; });
  };
  L.panelKode = function (ctx, x, y, w, lines, o = {}) {
    const sz = o.size || 34, lh = sz * 1.55, h = o.h || lines.length * lh + 70 + (o.judul ? 56 : 0), a = o.a == null ? 1 : o.a; if (a <= 0.01) return { x, y, w, h };
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = o.bayang || "rgba(33,32,28,0.9)"; ctx.fillRect(x + 12, y + 12, w, h);
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(x, y, w, h); ctx.strokeStyle = "#21201C"; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, w, h);
    let yy = y + 36;
    if (o.judul) { ctx.fillStyle = o.aksen || C.merah; ctx.fillRect(x, y, w, 8); L.t(ctx, o.judul, x + 30, y + 58, 34, { weight: 800, color: o.aksen || C.merah }); yy += 56; }
    lines.forEach((ln, i) => { const by = yy + (i + 1) * lh - lh * 0.3;
      const hl = o.hl && o.hl[i]; if (hl) { ctx.save(); ctx.globalAlpha *= hl; ctx.fillStyle = D.hexA(o.hlCol || C.merah, 0.13); ctx.fillRect(x + 4, by - sz * 1.05, w - 8, lh); ctx.fillStyle = o.hlCol || C.merah; ctx.fillRect(x + 4, by - sz * 1.05, 6, lh); ctx.restore(); }
      const sv = o.coret && o.coret[i]; ctx.save(); if (sv) ctx.globalAlpha *= 1 - 0.65 * sv;
      L.kodeBaris(ctx, ln, x + 30, by, sz); if (sv) { ctx.strokeStyle = C.merah; ctx.lineWidth = 4; ctx.globalAlpha = sv; ctx.beginPath(); ctx.moveTo(x + 26, by - sz * 0.33); ctx.lineTo(x + 26 + (w - 52) * sv, by - sz * 0.33); ctx.stroke(); }
      ctx.restore(); });
    ctx.restore(); return { x, y, w, h, lh, baris: i => yy + (i + 1) * lh - lh * 0.3 };
  };

  // ---------- tangkapan layar asli ----------
  const img = L.img = k => { const im = A && A.img[k]; return im && im.complete && im.naturalWidth ? im : null; };
  // gambar asli dengan lebar w (tinggi mengikuti), atau kotak w x h dengan src potong; bingkai garis + bayangan keras; label sumber kecil
  L.foto = function (ctx, k, x, y, w, o = {}) {
    const im = img(k), a = o.a == null ? 1 : o.a; if (a <= 0.01) return null;
    const src = o.src || (im ? [0, 0, im.naturalWidth, im.naturalHeight] : [0, 0, 16, 9]); const h = o.h || w * src[3] / src[2];
    ctx.save(); ctx.globalAlpha *= a;
    if (o.sp != null) { const s = lerp(0.94, 1, o.sp); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-x - w / 2, -y - h / 2); }
    ctx.fillStyle = L.mode === "gelap" ? "rgba(255,45,32,0.85)" : "rgba(33,32,28,0.9)"; if (o.bayang !== false) ctx.fillRect(x + 12, y + 12, w, h);
    ctx.fillStyle = "#fff"; ctx.fillRect(x, y, w, h);
    if (im) ctx.drawImage(im, src[0], src[1], src[2], src[3], x, y, w, h);
    ctx.strokeStyle = L.mode === "gelap" ? "rgba(238,238,236,0.6)" : "#21201C"; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, w, h);
    (o.sorot || []).forEach(r => { const ha = r.a == null ? 1 : r.a; if (ha <= 0.01) return; const sx = w / src[2], sy = h / src[3];
      const rx = x + (r.x - src[0]) * sx, ry = y + (r.y - src[1]) * sy, rw = r.w * sx, rh = r.h * sy;
      ctx.save(); ctx.globalAlpha *= ha; ctx.fillStyle = D.hexA(r.col || C.merah, 0.12); ctx.fillRect(rx, ry, rw * clamp(ha * 1.5), rh); ctx.strokeStyle = r.col || C.merah; ctx.lineWidth = 5; ctx.strokeRect(rx, ry, rw, rh); ctx.restore(); });
    ctx.restore();
    if (o.sumber) L.sumber(ctx, o.sumber, o.sumberA == null ? a : o.sumberA);
    return { x, y, w, h };
  };
  // label sumber di kiri bawah (di atas zona subtitel)
  L.sumber = (ctx, s, a = 1) => D.post(c => { if (a <= 0.01) return; c.save(); c.globalAlpha *= a; const gelap = L.mode === "gelap";
    c.font = `500 30px ${MONO}`; const w = c.measureText("Sumber: " + s).width + 36; c.fillStyle = gelap ? "rgba(10,10,9,0.85)" : "rgba(253,253,252,0.92)"; c.fillRect(110, 842, w, 50);
    c.strokeStyle = gelap ? "rgba(238,238,236,0.3)" : "rgba(33,32,28,0.3)"; c.lineWidth = 2; c.strokeRect(110, 842, w, 50);
    L.t(c, "Sumber: " + s, 128, 877, 30, { mono: true, weight: 500, color: gelap ? C.ink2G : C.ink2T }); c.restore(); });
  // judul adegan (kiri atas), mono kecil di atasnya
  L.judul = function (ctx, s, l, t0, o = {}) {
    const u = ramp(l, t0, 0.5); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.translate(0, (1 - u) * 16);
    if (o.kecil) L.t(ctx, o.kecil, o.x || 130, (o.y || 190) - 70, 34, { mono: true, weight: 600, color: o.aksen || C.merah, ls: 2 });
    L.t(ctx, s, o.x || 130, o.y || 190, o.size || 68, { weight: 700, color: o.col || L.ink(), fit: o.fit || 1660, align: o.align || "left" }); ctx.restore();
  };
  // kartu angka besar
  L.angkaBesar = function (ctx, s, x, y, size, col, l, t0, o = {}) { const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); const sc = lerp(0.7, 1, p.sp); ctx.scale(sc, sc);
    L.t(ctx, s, 0, 0, size, { mono: o.mono !== false, weight: 800, color: col, align: o.align || "center" }); ctx.restore(); };
  // stempel/lencana garis
  L.lencana = function (ctx, s, x, y, col, l, t0, o = {}) { const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); ctx.rotate(o.rot || 0); const sc = lerp(1.3, 1, p.sp); ctx.scale(sc, sc);
    const sz = o.size || 54; ctx.font = `700 ${sz}px ${MONO}`; const w = ctx.measureText(s).width + sz * 1.1, h = sz * 1.7;
    if (o.isi) { ctx.fillStyle = col; ctx.fillRect(-w / 2, -h / 2, w, h); } ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.strokeRect(-w / 2, -h / 2, w, h);
    L.t(ctx, s, 0, sz * 0.36, sz, { mono: true, weight: 700, color: o.isi ? (o.txt || "#fff") : col, align: "center" }); ctx.restore(); };
  // gelembung komentar sederhana
  L.gelembung = function (ctx, s, x, y, w, l, t0, o = {}) { const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 20);
    const ls = L.wrap(ctx, s, o.size || 38, w - 60, { weight: 600 }), h = ls.length * (o.size || 38) * 1.3 + 50;
    ctx.fillStyle = L.mode === "gelap" ? C.hitam2 : "#fff"; ctx.fillRect(x, y, w, h); ctx.strokeStyle = o.col || L.ink2(); ctx.lineWidth = 2.5; ctx.strokeRect(x, y, w, h);
    ctx.beginPath(); ctx.moveTo(x + 40, y + h); ctx.lineTo(x + 40, y + h + 26); ctx.lineTo(x + 76, y + h); ctx.fillStyle = L.mode === "gelap" ? C.hitam2 : "#fff"; ctx.fill(); ctx.stroke();
    ls.forEach((ln, i) => L.t(ctx, ln, x + 30, y + 50 + i * (o.size || 38) * 1.3, o.size || 38, { weight: 600, color: L.ink() })); ctx.restore(); };
  // bilah horizontal berlabel (waktu build, memori)
  L.bilah = function (ctx, x, y, wMax, frac, col, nama, nilai, u, o = {}) {
    const h = o.h || 56; ctx.fillStyle = L.mode === "gelap" ? "rgba(238,238,236,0.08)" : "rgba(33,32,28,0.07)"; ctx.fillRect(x, y, wMax, h);
    ctx.fillStyle = col; ctx.fillRect(x, y, wMax * frac * eout(u), h);
    L.t(ctx, nama, x, y - 16, 38, { weight: 700, color: L.ink() });
    if (u > 0.1) L.t(ctx, nilai, x + wMax * frac * eout(u) + 20, y + h * 0.72, 40, { mono: true, weight: 700, color: L.ink() });
  };

  // ================= D17: terminal, editor, label salin, penghitung =================
  const REPO = "github.com/listyantidewi1/laravel-tiga-bahasa";
  L.REPO = REPO;
  // warna tema terminal (Windows Terminal gelap) dan editor (terang, aksen Laravel)
  const T = L.T = { bg: "#0C0C0C", bar: "#1F1F1F", tab: "#2B2B2B", ink: "#CCCCCC", dim: "#8A8A8A", prompt: "#5FD7FF", ok: "#6CC070", err: "#FF5F56", warn: "#E7B43C", cmd: "#FFFFFF" };
  // pewarnaan baris keluaran terminal sederhana
  function warnaOut(s) { if (/^error|error\[|^\s*\^|undefined|gagal|FAIL|failed/i.test(s)) return T.err; if (/^warning|help:/i.test(s)) return T.warn;
    if (/DONE|Finished|success|INFO|200 OK|201 Created|ok\b/i.test(s)) return T.ok; if (/^HTTP\/1\.1 4\d\d/.test(s)) return T.warn; return T.ink; }
  // susun item terminal menjadi jadwal: [{cmd, cwd?}, {out:[..]}, {jeda}] -> tiap item mendapat at (detik dalam beat)
  L.jadwal = function (items, t0 = 0.3, o = {}) {
    let t = t0; const cps = o.cps || 16, out = [];
    items.forEach(it => { if (it.at != null) t = it.at;
      if (it.cmd != null) { const d = it.cmd.length / (it.cps || cps); out.push({ ...it, at: t, dur: d }); t += d + (it.tunggu != null ? it.tunggu : 0.45); }
      else if (it.out) { const per = it.per != null ? it.per : 0.06; it.out.forEach((ln, i) => out.push({ out: ln, at: t + i * per, col: it.col, warna: it.warna && it.warna[i] })); t += it.out.length * per + (it.tunggu != null ? it.tunggu : 0.3); }
      else if (it.jeda) t += it.jeda; });
    out.selesai = t; return out;
  };
  // panel terminal: x,y,w,h; items dari L.jadwal; o.judul (nama tab), o.cwd (folder untuk prompt), o.size
  L.term = function (ctx, x, y, w, h, items, l, t, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const sz = o.size || 30, lh = sz * 1.42, padX = 26, barH = 52;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.fillRect(x + 12, y + 12, w, h);
    ctx.fillStyle = T.bg; ctx.fillRect(x, y, w, h); ctx.fillStyle = T.bar; ctx.fillRect(x, y, w, barH);
    ctx.fillStyle = T.tab; ctx.fillRect(x + 14, y + 8, Math.min(w * 0.55, 460), barH - 8);
    L.t(ctx, o.judul || "Windows PowerShell", x + 34, y + 38, 24, { weight: 600, color: "#E6E6E6", fit: Math.min(w * 0.55, 460) - 40 });
    [0, 1, 2].forEach(i => { ctx.strokeStyle = "#9A9A9A"; ctx.lineWidth = 2; const cx = x + w - 40 - i * 52, cy = y + 26; ctx.beginPath();
      if (i === 0) { ctx.moveTo(cx - 8, cy - 8); ctx.lineTo(cx + 8, cy + 8); ctx.moveTo(cx + 8, cy - 8); ctx.lineTo(cx - 8, cy + 8); } else if (i === 1) ctx.rect(cx - 8, cy - 8, 16, 16); else { ctx.moveTo(cx - 8, cy); ctx.lineTo(cx + 8, cy); } ctx.stroke(); });
    if (o.label) { L.t(ctx, o.label, x + w - 190, y + 38, 26, { mono: true, weight: 700, color: o.labelCol || C.merah, align: "right" }); }
    // baris yang sudah tampil
    const rows = []; const prompt = it => "PS " + (it.cwd || o.cwd || "C:\\laravel-tiga-bahasa") + "> ";
    items.forEach(it => { if (l < it.at) return;
      if (it.cmd != null) { const n = Math.floor(it.cmd.length * clamp((l - it.at) / Math.max(0.01, it.dur))); rows.push({ p: prompt(it), s: it.cmd.slice(0, n), ketik: n < it.cmd.length, cmd: true }); }
      else rows.push({ s: it.out, col: it.warna || it.col || warnaOut(it.out) }); });
    const ada = rows.length && rows[rows.length - 1].cmd && !rows[rows.length - 1].ketik; const last = items[items.length - 1];
    if (o.promptAkhir !== false && (!rows.length || (!rows[rows.length - 1].cmd && last && l >= last.at + 0.25 && last.out != null))) rows.push({ p: prompt(last || {}), s: "", ketik: true, cmd: true });
    ctx.font = `500 ${sz}px ${MONO}`; const cw = ctx.measureText("M").width, maxC = Math.max(10, Math.floor((w - padX * 2) / cw));
    const disp = []; rows.forEach(r => { if (r.cmd) { const full = r.p + r.s, n = Math.max(1, Math.ceil(full.length / maxC));
        for (let k = 0; k < n; k++) disp.push({ cmd: true, full, a0: k * maxC, a1: Math.min(full.length, (k + 1) * maxC), pl: r.p.length, kur: r.ketik && k === n - 1 }); }
      else { const n = Math.max(1, Math.ceil(r.s.length / maxC)); for (let k = 0; k < n; k++) disp.push({ s: r.s.slice(k * maxC, (k + 1) * maxC), src: r.s, col: r.col, lanjut: k > 0 }); } });
    const maxRows = Math.floor((h - barH - 30) / lh); const mulai = Math.max(0, disp.length - maxRows);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y + barH, w, h - barH); ctx.clip();
    disp.slice(mulai).forEach((r, i) => { const by = y + barH + 22 + (i + 1) * lh - lh * 0.28; let cx = x + padX;
      if (r.cmd) { const pEnd = Math.min(r.a1, Math.max(r.a0, r.pl)); if (pEnd > r.a0) cx += L.t(ctx, r.full.slice(r.a0, pEnd), cx, by, sz, { mono: true, weight: 500, color: T.prompt });
        const tw = L.t(ctx, r.full.slice(Math.max(r.a0, r.pl), r.a1), cx, by, sz, { mono: true, weight: 600, color: T.cmd });
        if (r.kur && (Math.sin(t * 7) > -0.3)) { ctx.fillStyle = "#E6E6E6"; ctx.fillRect(cx + tw + 3, by - sz * 0.8, sz * 0.55, sz * 0.95); } }
      else { const hl = o.sorot && o.sorot(r.src); if (hl) { ctx.fillStyle = D.hexA(hl.col || C.merah, 0.22 * (hl.a == null ? 1 : hl.a)); ctx.fillRect(x + 6, by - sz * 0.95, w - 12, lh); ctx.fillStyle = hl.col || C.merah; ctx.fillRect(x + 6, by - sz * 0.95, 6, lh); }
        L.t(ctx, r.s, cx, by, sz, { mono: true, weight: 500, color: r.col }); } });
    ctx.restore(); ctx.restore();
  };
  // panel editor bergaya VS Code terang: file = path tampil di tab; lines = isi berkas; o.ketik = {dari, sampai, mulai, cps}
  //   baris < dari sudah ada, [dari, sampai) diketik mulai detik `mulai` dengan cps karakter/detik (indentasi langsung muncul), >= sampai belum ada (kecuali o.semua)
  //   o.hl = {i: a} sorot baris; o.mark = [{i, s, a, col}] kotak di sekitar potongan teks pada baris i
  L.ketikSelesai = (lines, k) => { let n = 0; const idx = k.baris || Array.from({ length: k.sampai - k.dari }, (_, j) => k.dari + j); idx.forEach(i => n += lines[i].trimStart().length + 1); return k.mulai + n / (k.cps || 16); };
  // ambil potongan baris (rentang [dari, sampai)) sesuai urutan berkas; kembalikan {lines, idx: indeks asli -> indeks baru}
  L.pilih = function (lines, rentang) { const keep = new Set(); rentang.forEach(([a, b]) => { for (let i = a; i < b; i++) keep.add(i); });
    const out = [], idx = {}; lines.forEach((s, i) => { if (keep.has(i)) { idx[i] = out.length; out.push(s); } }); return { lines: out, idx }; };
  L.editor = function (ctx, x, y, w, h, file, lines, l, t, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const sz = o.size || 30, lh = sz * 1.5, tabH = 58, gut = 78;
    const k = o.ketik; let vis = lines.map(s => s), curI = -1, curX = 0;
    if (k && k.baris) { const cps = k.cps || 16; let left = Math.max(0, (l - k.mulai) * cps); const set = new Set(k.baris);
      vis = lines.slice(); k.baris.forEach(i => { if (curI >= 0) { vis[i] = null; return; } const s = lines[i], ind = s.length - s.trimStart().length, body = s.trimStart();
        if (left >= body.length + 1) { left -= body.length + 1; return; } curI = i; const n = Math.floor(left); left = 0; vis[i] = s.slice(0, ind) + body.slice(0, n); });
      if (o.rapat) { /* baris belum diketik disembunyikan tanpa celah */ }
      if (curI < 0 && l < L.ketikSelesai(lines, k) + 1.2) curI = k.baris[k.baris.length - 1]; }
    else if (k) { const cps = k.cps || 16; let left = Math.max(0, (l - k.mulai) * cps);
      vis = lines.map((s, i) => { if (i < k.dari) return s; if (i >= k.sampai) return o.semua ? s : null; if (curI >= 0) return null;
        const ind = s.length - s.trimStart().length, body = s.trimStart();
        if (left >= body.length + 1) { left -= body.length + 1; return s; }
        curI = i; const n = Math.floor(left); left = 0; return s.slice(0, ind) + body.slice(0, n); });
      if (curI < 0 && k.sampai > k.dari && l < L.ketikSelesai(lines, k) + 1.2) curI = k.sampai - 1; }
    let curC = null; if (o.kursor && curI < 0 && o.kursor.a !== false) { curI = o.kursor.i; curC = o.kursor.c; }
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(33,32,28,0.9)"; ctx.fillRect(x + 12, y + 12, w, h);
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(x, y, w, h); ctx.fillStyle = "#F3F2EE"; ctx.fillRect(x, y, w, tabH);
    ctx.fillStyle = "#FFFFFF"; ctx.font = `600 26px ${MONO}`; const nama = file.split("/").pop(), tw = ctx.measureText(nama).width + 60; ctx.fillRect(x, y, tw, tabH);
    ctx.fillStyle = o.aksen || C.merah; ctx.fillRect(x, y, tw, 5);
    L.t(ctx, nama, x + 30, y + 38, 26, { mono: true, weight: 600, color: C.inkT });
    L.t(ctx, file, x + tw + 24, y + 38, 22, { mono: true, weight: 500, color: C.ink2T, fit: w - tw - 60 });
    ctx.strokeStyle = "#21201C"; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, w, h);
    // gulir: jaga baris kursor (atau o.lihat) tetap terlihat
    const maxRows = Math.floor((h - tabH - 24) / lh); let ada = 0; vis.forEach((s, i) => { if (s != null) ada = i + 1; });
    let target = o.lihat != null ? o.lihat : (curI >= 0 ? curI : k ? (k.baris ? k.baris[k.baris.length - 1] : k.sampai - 1) : 0); if (target == null || target < 0) target = 0; let top = 0;
    if (o.atas != null) top = o.atas; else if (ada > maxRows) top = clamp(target - Math.floor(maxRows * 0.6), 0, Math.max(0, ada - maxRows));
    if (o.gulir) top = o.gulir;  // angka pecahan untuk animasi gulir
    ctx.save(); ctx.beginPath(); ctx.rect(x, y + tabH, w, h - tabH); ctx.clip();
    for (let i = Math.floor(top); i < Math.min(lines.length, Math.floor(top) + maxRows + 1); i++) { const s = vis[i]; if (s == null) continue;
      const by = y + tabH + 14 + (i - top + 1) * lh - lh * 0.28;
      const hl = o.hl && o.hl[i]; if (hl) { ctx.save(); ctx.globalAlpha *= hl; ctx.fillStyle = D.hexA(o.hlCol || C.kuning, 0.22); ctx.fillRect(x + gut - 6, by - sz * 1.02, w - gut, lh); ctx.fillStyle = o.hlCol || C.kuning; ctx.fillRect(x + gut - 6, by - sz * 1.02, 6, lh); ctx.restore(); }
      L.t(ctx, String(i + 1 + (o.nomor || 0)), x + gut - 22, by, sz * 0.8, { mono: true, weight: 500, color: "#B5B2AA", align: "right" });
      L.kodeBaris(ctx, s, x + gut + 8, by, sz);
      (o.mark || []).forEach(m => { if (m.i !== i || !(m.a > 0.01)) return; ctx.font = `500 ${sz}px ${MONO}`; const j = lines[i].indexOf(m.s); if (j < 0) return;
        const mx = x + gut + 8 + ctx.measureText(lines[i].slice(0, j)).width, mw = ctx.measureText(m.s).width;
        ctx.save(); ctx.globalAlpha *= m.a; ctx.strokeStyle = m.col || C.merah; ctx.lineWidth = 4; ctx.strokeRect(mx - 6, by - sz * 0.95, mw + 12, sz * 1.3); ctx.restore(); });
      if (i === curI && Math.sin(t * 7) > -0.3) { ctx.font = `500 ${sz}px ${MONO}`; ctx.fillStyle = o.aksen || C.merah; ctx.fillRect(x + gut + 8 + ctx.measureText(curC != null ? s.slice(0, curC) : s).width + 2, by - sz * 0.85, 4, sz * 1.1); } }
    ctx.restore(); ctx.restore();
    return { maxRows, top, lh, by: i => y + tabH + 14 + (i - top + 1) * lh - lh * 0.28 };
  };
  // label "Salin dari" di kiri bawah (di atas zona subtitel): cabang + path di repo GitHub
  L.salin = (cabang, path, a = 1) => D.post(c => { if (a <= 0.01) return; c.save(); c.globalAlpha *= a;
    const s1 = "Salin dari  ", s2 = `${REPO}/blob/${cabang}/${path}`; c.font = `500 27px ${MONO}`; let sz = 27; while (sz > 18 && c.measureText(s1 + s2).width > 1640) { sz -= 1; c.font = `500 ${sz}px ${MONO}`; }
    const w = c.measureText(s1 + s2).width + 40; c.fillStyle = "rgba(10,10,9,0.9)"; c.fillRect(110, 842, w, 52); c.strokeStyle = C.merah; c.lineWidth = 2.5; c.strokeRect(110, 842, w, 52);
    const w1 = L.t(c, s1, 130, 878, sz, { mono: true, weight: 700, color: C.merah }); L.t(c, s2, 130 + w1, 878, sz, { mono: true, weight: 500, color: C.inkG }); c.restore(); });
  // kotak catatan kecil (Windows / macOS-Linux)
  L.catatan = function (ctx, judul, isi, x, y, w, l, t0, o = {}) { const p = L.pop(l, t0); if (p.a <= 0) return 0; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 16);
    const sz = o.size || 32, ls = []; (Array.isArray(isi) ? isi : [isi]).forEach(s => L.wrap(ctx, s, sz, w - 60, { weight: 500, mono: o.mono }).forEach(x => ls.push(x)));
    const h = 78 + ls.length * sz * 1.35 + 20; const gelap = L.mode === "gelap";
    ctx.fillStyle = gelap ? C.hitam2 : "#FFFFFF"; ctx.fillRect(x, y, w, h); ctx.fillStyle = o.col || C.kuning; ctx.fillRect(x, y, 10, h);
    ctx.strokeStyle = gelap ? "rgba(238,238,236,0.25)" : "rgba(33,32,28,0.35)"; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
    L.t(ctx, judul, x + 34, y + 52, sz, { weight: 800, color: o.col || (gelap ? C.kuning : "#8A5A00") });
    ls.forEach((s, i) => L.t(ctx, s, x + 34, y + 96 + i * sz * 1.35, sz, { weight: 500, mono: o.mono, color: L.ink() })); ctx.restore(); return h; };
  // penghitung waktu mm:ss; detik = nilai tampil (sudah dipercepat oleh pemanggil)
  L.jam = function (ctx, x, y, detik, o = {}) { const dd = o.henti ? Math.round(detik) : Math.floor(detik), m = Math.floor(dd / 60), s = dd % 60, str = `${m}:${String(s).padStart(2, "0")}`;
    const gelap = L.mode === "gelap", sz = o.size || 56; ctx.font = `700 ${sz}px ${MONO}`; const w = Math.max(ctx.measureText("00:00").width, ctx.measureText(str).width) + 70;
    ctx.fillStyle = gelap ? "rgba(23,23,20,0.95)" : "#fff"; ctx.fillRect(x - w, y, w, sz * 1.6); ctx.strokeStyle = o.col || C.merah; ctx.lineWidth = 3; ctx.strokeRect(x - w, y, w, sz * 1.6);
    L.t(ctx, str, x - w / 2, y + sz * 1.15, sz, { mono: true, weight: 700, color: o.henti ? (o.col || C.merah) : L.ink(), align: "center" });
    if (o.ket) L.t(ctx, o.ket, x - w / 2, y + sz * 1.6 + 34, 26, { mono: true, weight: 600, color: L.ink2(), align: "center" }); };
  // ganti potongan `lama` di baris i dengan `baru` yang diketik huruf demi huruf (u = 0..1); kembalikan {lines, kursor}
  L.ganti = function (lines, i, lama, baru, u) { const out = lines.slice(), s = lines[i], j = s.indexOf(lama); if (j < 0 || u <= 0) return { lines: out, kursor: null };
    const n = Math.floor(clamp(u) * baru.length); out[i] = s.slice(0, j) + baru.slice(0, n) + s.slice(j + lama.length); return { lines: out, kursor: u < 1 ? { i, c: j + n } : null }; };
  // pohon folder: items = [[teks, kedalaman, kunci?]]; o.sorot(kunci, teks) -> {col, a} ; o.redup 0..1 ; o.judul (folder akar)
  L.pohon = function (ctx, x, y, w, items, o = {}) {
    const sz = o.size || 28, lh = sz * 1.38, a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const gelap = L.mode === "gelap";
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = gelap ? C.hitam2 : "#FFFFFF"; ctx.fillRect(x, y, w, (items.length + 1) * lh + 40); ctx.fillStyle = o.col || C.merah; ctx.fillRect(x, y, w, 6);
    L.t(ctx, o.judul || "", x + 24, y + 22 + lh * 0.8, sz, { mono: true, weight: 800, color: o.col || C.merah });
    items.forEach(([s, d, key], i) => { const by = y + 22 + (i + 2) * lh - lh * 0.2, hx = x + 24 + d * sz * 1.2;
      const hl = o.sorot && o.sorot(key || s, s); const r = o.redup || 0;
      if (hl && hl.a > 0.01) { ctx.save(); ctx.globalAlpha *= hl.a; ctx.fillStyle = D.hexA(hl.col || C.kuning, 0.25); ctx.fillRect(x + 8, by - sz * 1.0, w - 16, lh); ctx.fillStyle = hl.col || C.kuning; ctx.fillRect(x + 8, by - sz * 1.0, 6, lh); ctx.restore(); }
      ctx.save(); ctx.globalAlpha *= 1 - 0.65 * r * (hl && hl.a > 0.5 ? 0 : 1);
      const dir = /\/$/.test(s); if (d > 0) { ctx.strokeStyle = gelap ? "rgba(238,238,236,0.3)" : "rgba(33,32,28,0.3)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx - sz * 0.8, by - sz * 1.1); ctx.lineTo(hx - sz * 0.8, by - sz * 0.35); ctx.lineTo(hx - sz * 0.25, by - sz * 0.35); ctx.stroke(); }
      L.t(ctx, s, hx, by, sz, { mono: true, weight: dir ? 700 : 500, color: dir ? L.ink() : L.ink2() }); ctx.restore(); });
    ctx.restore(); return { h: (items.length + 1) * lh + 40, by: i => y + 22 + (i + 2) * lh - lh * 0.2 };
  };
  // jendela browser sederhana (tanpa merek): o.isi(ctx, x, y, w, h) menggambar isi halaman
  L.browser = function (ctx, x, y, w, h, url, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.fillRect(x + 12, y + 12, w, h); ctx.fillStyle = "#ECEBE7"; ctx.fillRect(x, y, w, 64); ctx.fillStyle = "#FFFFFF"; ctx.fillRect(x, y + 64, w, h - 64);
    [0, 1, 2].forEach(i => { ctx.fillStyle = ["#E0605A", "#E7B43C", "#6CC070"][i]; ctx.beginPath(); ctx.arc(x + 30 + i * 26, y + 32, 8, 0, TAU); ctx.fill(); });
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(x + 120, y + 14, w - 140, 38); ctx.strokeStyle = "#C9C6BE"; ctx.lineWidth = 1.5; ctx.strokeRect(x + 120, y + 14, w - 140, 38);
    L.t(ctx, url, x + 138, y + 41, 22, { mono: true, weight: 500, color: C.inkT, fit: w - 170 });
    ctx.strokeStyle = "#21201C"; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, w, h);
    if (o.isi) { ctx.save(); ctx.beginPath(); ctx.rect(x, y + 64, w, h - 64); ctx.clip(); o.isi(ctx, x, y + 64, w, h - 64); ctx.restore(); }
    ctx.restore();
  };
  // rekaman layar asli (OBS, bingkai di aset/): k = php|rust|go, detik = posisi dalam potongan; o.label, o.ket
  L.obs = function (ctx, k, x, y, w, detik, o = {}) {
    const O = K.d17obs, a = o.a == null ? 1 : o.a; if (!O || a <= 0.01) return; const seq = O[k], i = seq[clamp(Math.floor(Math.max(0, detik) * O.fps), 0, seq.length - 1)];
    const im = L.img(`obs_${k}_${String(i).padStart(3, "0")}`), h = w * O.h / O.w;
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.fillRect(x + 14, y + 14, w, h + 46);
    ctx.fillStyle = "#1F1F1F"; ctx.fillRect(x, y, w, 46); ctx.fillStyle = "#0C0C0C"; ctx.fillRect(x, y + 46, w, h);
    if (im) ctx.drawImage(im, x, y + 46, w, h);
    L.t(ctx, o.judul || "Command Prompt", x + 22, y + 32, 22, { weight: 600, color: "#E6E6E6" });
    ctx.strokeStyle = o.col || C.kuning; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h + 46);
    const lab = o.label || "REKAMAN LAYAR ASLI"; ctx.font = `700 22px ${MONO}`; const lw = ctx.measureText(lab).width + 28;
    ctx.fillStyle = o.col || C.kuning; ctx.fillRect(x + w - lw, y - 38, lw, 38); L.t(ctx, lab, x + w - lw + 14, y - 11, 22, { mono: true, weight: 700, color: C.hitam });
    if (o.ket) L.t(ctx, o.ket, x, y + h + 46 + 44, 30, { weight: 700, color: o.col || C.kuning, fit: w });
    ctx.restore(); return { x, y, w, h: h + 46 };
  };
  // tiga kolom PHP / RUST / GO: kembalikan x tiap kolom
  L.KOL = [{ n: "PHP", w: "pasir", c: C.balokP3, x: 110 }, { n: "RUST", w: "merah", c: C.merah, x: 683 }, { n: "GO", w: "zaitun", c: C.zaitun, x: 1256 }];
  L.KOLW = 554;

  // Short vertikal: latar hitam hangat dan aksen merah Laravel
  if (g.location && /\/short\//.test(g.location.pathname) && D.P) { D.P.bg0 = C.hitam; D.P.bg1 = "#1A1916"; D.P.amber = C.merah; D.P.kotak = "rgba(23,23,20,0.92)"; D.P.panel = "#171714"; D.P.violet = C.merah;
    D.ctaArt = function (ctx, x, y, t) { L.balok(ctx, x, y + Math.sin(t * 2) * 6, 80, 80, 80, "merah", { glow: 26 }); }; }
})(typeof window !== "undefined" ? window : globalThis);
