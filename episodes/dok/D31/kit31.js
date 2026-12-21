/* D31 — "Meja HRD": perangkat gambar video technical test palsu dan kebocoran 1Password. Dunia: meja kantor HRD dilihat dari atas
   (kayu hangat), kertas krem, map manila bertab, klip kertas, cap karet merah/hijau, kartu identitas bertali. Layar (chat, panggilan
   video, terminal, editor, browser) digambar dengan kode sebagai aplikasi generik tanpa logo. Memakai helper teks dari ../D19/kit19.js
   (Kiko.d19: t, wrap, para, pop, ramp, img) dan kit19b (panah). Zona isi: x 110..1810, y 130..880 (bawah 900 tertutup subtitel). */
(function (g) {
  const K = g.Kiko, D = K.dok, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const C = {
    kayu0: "#5A3E2B", kayu1: "#7A5539", kayu2: "#93694A", serat: "rgba(40,24,14,0.16)",
    kertas: "#F4ECDD", kertas2: "#E8DDC8", manila: "#E2C48A", manila2: "#C9A665", manila3: "#A88447",
    tinta: "#2A2420", tinta2: "#6E6254", merah: "#C8312B", merah2: "#E5484D", hijau: "#2E8B57", hijau2: "#46A758", biru: "#2F5DA8",
    kuning: "#F2B33D", krem: "#FBF6EC", krem2: "#E6D8BF", toska: "#3FB6A8",
    term: "#14110F", termBar: "#2A2420", panel: "rgba(26,20,16,0.9)", garis: "rgba(42,36,32,0.18)"
  };
  const L = K.d31 = Object.assign(Object.create(L19), { C });
  const t = (ctx, s, x, y, size, o = {}) => L19.t(ctx, s, x, y, size, Object.assign({ color: C.tinta }, o));
  L.t = t;
  L.reg = (seg, S) => { K.SCENES["d31_b" + seg] = function (ctx, b, l, tt, TL) { D.vig = 0.3; const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.latar(ctx, tt); }; };
  L.at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  const ramp = L19.ramp, pop = L19.pop;
  L.ramp = ramp; L.pop = pop;

  // ---------- latar: meja kayu dari atas (serat digambar sekali ke kanvas cadangan) ----------
  let MEJA = null;
  function buatMeja() {
    const cv = (typeof OffscreenCanvas !== "undefined") ? new OffscreenCanvas(W + 80, HH + 80) : (g.document ? Object.assign(g.document.createElement("canvas"), { width: W + 80, height: HH + 80 }) : null);
    if (!cv) return null; const c = cv.getContext("2d");
    const gr = c.createLinearGradient(0, 0, W, HH); gr.addColorStop(0, C.kayu1); gr.addColorStop(0.5, C.kayu2); gr.addColorStop(1, C.kayu1);
    c.fillStyle = gr; c.fillRect(0, 0, W + 80, HH + 80);
    let a = 31; const r = () => (a = (a * 16807) % 2147483647) / 2147483647;
    // papan-papan kayu
    for (let k = 1; k < 5; k++) { c.fillStyle = "rgba(30,18,10,0.28)"; c.fillRect(0, k * 232 - 2, W + 80, 3); }
    for (let i = 0; i < 260; i++) { const y = r() * (HH + 80), x0 = r() * W, len = 200 + r() * 700, amp = 2 + r() * 5;
      c.strokeStyle = r() < 0.5 ? C.serat : "rgba(255,230,190,0.06)"; c.lineWidth = 1 + r() * 2.2; c.beginPath();
      for (let x = x0; x < x0 + len; x += 24) c.lineTo(x, y + Math.sin(x * 0.012 + i) * amp); c.stroke(); }
    // simpul kayu
    for (let i = 0; i < 6; i++) { const x = r() * W, y = r() * HH; c.strokeStyle = "rgba(40,22,12,0.22)"; c.lineWidth = 2;
      for (let k = 1; k < 5; k++) { c.beginPath(); c.ellipse(x, y, 10 * k, 4 * k, 0, 0, TAU); c.stroke(); } }
    return cv;
  }
  L.latar = function (ctx, tt, o = {}) {
    if (!MEJA) MEJA = buatMeja();
    if (MEJA) ctx.drawImage(MEJA, -40, -40); else { ctx.fillStyle = C.kayu1; ctx.fillRect(-40, -40, W + 80, HH + 80); }
    // cahaya lampu meja
    const gl = ctx.createRadialGradient(W * 0.42, HH * 0.38, 80, W * 0.42, HH * 0.38, 1300); gl.addColorStop(0, "rgba(255,236,200,0.16)"); gl.addColorStop(1, "rgba(0,0,0,0.25)");
    ctx.fillStyle = gl; ctx.fillRect(-40, -40, W + 80, HH + 80);
    if (o.properti !== false) { // properti meja di tepi: cangkir kopi kanan atas, pena kiri bawah
      ctx.save(); ctx.globalAlpha *= 0.9; ctx.translate(1835, 70); ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.arc(10, 12, 70, 0, TAU); ctx.fill();
      ctx.fillStyle = "#EFE6D6"; ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.fill(); ctx.fillStyle = "#4A2E1C"; ctx.beginPath(); ctx.arc(0, 0, 52, 0, TAU); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(40, 1010); ctx.rotate(-0.35); ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(6, 8, 260, 18); ctx.fillStyle = C.biru; ctx.fillRect(0, 0, 220, 18); ctx.fillStyle = "#C9C2B6"; ctx.fillRect(220, 2, 40, 14); ctx.restore();
    }
    if (o.gelap) { ctx.fillStyle = `rgba(20,12,6,${o.gelap})`; ctx.fillRect(-40, -40, W + 80, HH + 80); }
  };

  // ---------- kertas, map, klip, cap ----------
  L.bayang = (ctx, x, y, w, h, a = 0.35) => { ctx.fillStyle = `rgba(20,10,4,${a})`; ctx.fillRect(x + 10, y + 12, w, h); };
  // kertas krem; isi(x,y,w,h) menggambar isinya; o.rot, o.klip
  L.kertas = function (ctx, x, y, w, h, l, t0, isi, o = {}) { const p = t0 == null ? { a: 1, sp: 1 } : pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a;
    ctx.translate(x + w / 2, y + h / 2 + (1 - p.sp) * 26); ctx.rotate(o.rot || 0); ctx.translate(-w / 2, -h / 2);
    L.bayang(ctx, 0, 0, w, h); ctx.fillStyle = o.warna || C.kertas; ctx.fillRect(0, 0, w, h);
    if (o.garis) { ctx.strokeStyle = "rgba(47,93,168,0.14)"; ctx.lineWidth = 2; for (let yy = 90; yy < h - 20; yy += 46) { ctx.beginPath(); ctx.moveTo(24, yy); ctx.lineTo(w - 24, yy); ctx.stroke(); } }
    if (o.aksen) { ctx.fillStyle = o.aksen; ctx.fillRect(0, 0, 10, h); }
    if (isi) isi(0, 0, w, h);
    if (o.klip) L.klip(ctx, w * 0.78, -14, 1);
    ctx.restore(); };
  L.klip = function (ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = "#9AA0A6"; ctx.lineWidth = 6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(0, 70); ctx.lineTo(0, 10); ctx.arc(14, 10, 14, Math.PI, 0); ctx.lineTo(28, 80); ctx.arc(14, 80, 14, 0, Math.PI); ctx.lineTo(0, 30); ctx.stroke(); ctx.restore(); };
  // map manila dengan tab; o.buka 0..1 (halaman dalam terlihat), o.label teks tab, o.judul teks sampul
  L.map = function (ctx, x, y, w, h, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.translate(x, y); ctx.rotate(o.rot || 0);
    const tabX = o.tabX == null ? 40 : o.tabX, tabW = o.tabW || 240;
    L.bayang(ctx, 0, -40, w, h + 40, 0.3);
    ctx.fillStyle = C.manila2; ctx.beginPath(); ctx.moveTo(tabX, 0); ctx.lineTo(tabX + 20, -44); ctx.lineTo(tabX + tabW - 20, -44); ctx.lineTo(tabX + tabW, 0); ctx.closePath(); ctx.fill();
    ctx.fillRect(0, 0, w, h);
    if (o.label) t(ctx, o.label, tabX + tabW / 2, -12, 26, { weight: 800, color: C.tinta, align: "center", fit: tabW - 30 });
    const bk = clamp(o.buka || 0);
    if (bk > 0) { // kertas di dalam + sampul terlipat ke atas
      ctx.fillStyle = C.kertas; ctx.fillRect(18, 18, w - 36, h - 30);
      if (o.isi) { ctx.save(); ctx.globalAlpha *= clamp(bk * 1.5 - 0.3); o.isi(18, 18, w - 36, h - 30); ctx.restore(); }
      const hh = h * (1 - bk); if (hh > 2) { ctx.fillStyle = C.manila; ctx.fillRect(0, h - hh, w, hh); }
    } else { ctx.fillStyle = C.manila; ctx.fillRect(0, 6, w, h - 6);
      if (o.judul) { t(ctx, o.judul, w / 2, h / 2 + (o.judulSize || 64) * 0.34, o.judulSize || 64, { weight: 900, color: C.tinta, align: "center", fit: w - 60 }); } }
    ctx.restore(); };
  // cap karet: jatuh dari atas (skala 1.7 -> 1), teks dalam bingkai ganda, tekstur bolong
  L.cap = function (ctx, s, x, y, col, l, t0, o = {}) { const u = (l - t0) / 0.28; if (u <= 0) return; const sz = o.size || 64;
    ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a == null ? 0.92 : o.a); ctx.translate(x, y); ctx.rotate(o.rot == null ? -0.12 : o.rot);
    const sc = u < 1 ? lerp(1.8, 1, eout(u)) : 1 + 0.03 * Math.exp(-(u - 1) * 3) * Math.sin((u - 1) * 18); ctx.scale(sc, sc);
    ctx.font = `900 ${sz}px ${L19.SANS}`; const w = ctx.measureText(s).width + sz * 1.0, h = sz * 1.55;
    ctx.strokeStyle = col; ctx.lineWidth = sz * 0.09; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.lineWidth = sz * 0.04; ctx.strokeRect(-w / 2 + sz * 0.14, -h / 2 + sz * 0.14, w - sz * 0.28, h - sz * 0.28);
    t(ctx, s, 0, sz * 0.35, sz, { weight: 900, color: col, align: "center", ls: 2 });
    // bintik tinta yang tidak tercetak
    let a = (s.length * 97) | 0; const r = () => (a = (a * 16807) % 2147483647) / 2147483647;
    ctx.fillStyle = o.latar || "rgba(244,236,221,0.55)"; for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc((r() - 0.5) * w, (r() - 0.5) * h, 1 + r() * 3.5, 0, TAU); ctx.fill(); }
    ctx.restore(); };
  // kartu identitas bertali (token/akses)
  L.idcard = function (ctx, x, y, s, judul, sub, col, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-60, -260); ctx.lineTo(-20, -110); ctx.moveTo(60, -260); ctx.lineTo(20, -110); ctx.stroke();
    ctx.fillStyle = "#B9BEC4"; ctx.fillRect(-26, -120, 52, 26);
    L.bayang(ctx, -150, -100, 300, 200, 0.3); ctx.fillStyle = C.krem; ctx.fillRect(-150, -100, 300, 200); ctx.fillStyle = col; ctx.fillRect(-150, -100, 300, 48);
    t(ctx, judul, 0, -64, 26, { weight: 900, color: "#fff", align: "center", fit: 280 });
    ctx.fillStyle = C.krem2; ctx.fillRect(-126, -32, 80, 100); ctx.fillStyle = C.tinta2; ctx.beginPath(); ctx.arc(-86, 0, 20, 0, TAU); ctx.fill(); ctx.fillRect(-112, 26, 52, 34);
    (sub || []).forEach((s2, i) => t(ctx, s2, -30, -2 + i * 34, 24, { mono: true, weight: 700, color: C.tinta, fit: 170 }));
    ctx.restore(); };
  // label koper (tag rilis)
  L.tag = function (ctx, x, y, s, label, col, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot || -0.05); ctx.scale(s, s);
    ctx.font = `700 34px ${L19.MONO}`; const w = ctx.measureText(label).width + 140, h = 96;
    L.bayang(ctx, 0, -h / 2, w, h, 0.3); ctx.fillStyle = col || C.manila; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(44, -h / 2); ctx.lineTo(w, -h / 2); ctx.lineTo(w, h / 2); ctx.lineTo(44, h / 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.kayu0; ctx.beginPath(); ctx.arc(40, 0, 11, 0, TAU); ctx.fill(); ctx.strokeStyle = "#D9D2C4"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(40, 0); ctx.bezierCurveTo(-30, -20, -60, 30, -120, 10); ctx.stroke();
    t(ctx, label, 80, 12, 34, { mono: true, weight: 700, color: C.tinta }); ctx.restore(); };
  // jam pasir; u = 0..1 bagian pasir yang sudah turun
  L.jamPasir = function (ctx, x, y, s, u, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = C.kayu0; ctx.fillRect(-120, -190, 240, 26); ctx.fillRect(-120, 164, 240, 26); ctx.fillRect(-110, -170, 14, 340); ctx.fillRect(96, -170, 14, 340);
    const kaca = () => { ctx.beginPath(); ctx.moveTo(-80, -164); ctx.lineTo(80, -164); ctx.bezierCurveTo(80, -60, 14, -30, 10, 0); ctx.bezierCurveTo(14, 30, 80, 60, 80, 164); ctx.lineTo(-80, 164); ctx.bezierCurveTo(-80, 60, -14, 30, -10, 0); ctx.bezierCurveTo(-14, -30, -80, -60, -80, -164); ctx.closePath(); };
    ctx.fillStyle = "rgba(220,235,240,0.25)"; kaca(); ctx.fill();
    ctx.save(); kaca(); ctx.clip(); ctx.fillStyle = o.col || C.kuning;
    const top = lerp(-150, -6, clamp(u)); ctx.fillRect(-90, top, 180, -6 - top + 2);           // sisa di atas
    const bot = lerp(164, 40, clamp(u)); ctx.beginPath(); ctx.moveTo(-90, 164); ctx.lineTo(-90, bot + 30); ctx.quadraticCurveTo(0, bot - 30, 90, bot + 30); ctx.lineTo(90, 164); ctx.closePath(); ctx.fill();
    if (u > 0 && u < 1) ctx.fillRect(-2, 0, 4, bot - 10);
    ctx.restore(); ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 4; kaca(); ctx.stroke(); ctx.restore(); };

  // ---------- perangkat: laptop dari depan ----------
  // layar(cx, cy, w, h) menggambar isi layar; o.label di bawah, o.col warna bingkai
  L.laptop = function (ctx, x, y, s, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = "rgba(20,10,4,0.35)"; ctx.beginPath(); ctx.ellipse(10, 196, 300, 26, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = o.col || "#3B3F45"; ctx.beginPath(); ctx.roundRect(-240, -190, 480, 330, 18); ctx.fill();
    ctx.fillStyle = "#0F1216"; ctx.fillRect(-222, -172, 444, 280);
    if (o.layar) { ctx.save(); ctx.beginPath(); ctx.rect(-222, -172, 444, 280); ctx.clip(); o.layar(-222, -172, 444, 280); ctx.restore(); }
    ctx.fillStyle = o.col2 || "#5A6068"; ctx.beginPath(); ctx.moveTo(-270, 140); ctx.lineTo(270, 140); ctx.lineTo(300, 190); ctx.lineTo(-300, 190); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(-60, 172, 120, 10);
    if (o.label) t(ctx, o.label, 0, 250, 34, { weight: 800, color: o.labelCol || C.krem, align: "center" });
    if (o.sub) t(ctx, o.sub, 0, 292, 26, { weight: 600, color: o.subCol || C.krem2, align: "center" });
    ctx.restore(); };
  // kabel SSH bercahaya dari (x0,y0) ke (x1,y1); u = panjang yang tergambar, o.putus = digunting di tengah (0..1)
  L.kabel = function (ctx, x0, y0, x1, y1, u, tt, o = {}) { if (u <= 0.01) return; ctx.save(); const col = o.col || C.toska;
    const cx = (x0 + x1) / 2, cy = Math.max(y0, y1) + (o.lengkung || 120);
    const P = s => { const a = 1 - s; return [a * a * x0 + 2 * a * s * cx + s * s * x1, a * a * y0 + 2 * a * s * cy + s * s * y1]; };
    const gap = clamp(o.putus || 0) * 0.08;
    const seg = (s0, s1) => { ctx.beginPath(); for (let i = 0; i <= 40; i++) { const s = lerp(s0, s1, i / 40); const [px, py] = P(s); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); };
    ctx.lineCap = "round"; ctx.strokeStyle = "#1E2A2C"; ctx.lineWidth = 16;
    const end = Math.min(u, 1);
    if (gap > 0) { seg(0, Math.min(end, 0.5 - gap)); if (end > 0.5 + gap) seg(0.5 + gap, end); } else seg(0, end);
    ctx.strokeStyle = D.hexA(col, 0.9); ctx.lineWidth = 6; if (gap > 0) { seg(0, Math.min(end, 0.5 - gap)); if (end > 0.5 + gap) seg(0.5 + gap, end); } else seg(0, end);
    if (!gap) { for (let k = 0; k < 3; k++) { const s = ((tt * 0.35 + k / 3) % 1) * end; const [px, py] = P(s); D.glow(ctx, px, py, 34, col, 0.8); } }
    if (o.label && u >= 1) { const [mx, my] = P(0.5); ctx.font = `800 30px ${L19.MONO}`; const lw = ctx.measureText(o.label).width + 36;
      ctx.fillStyle = "rgba(20,17,15,0.88)"; ctx.fillRect(mx - lw / 2, my + 30, lw, 46); t(ctx, o.label, mx, my + 63, 30, { mono: true, weight: 800, color: col, align: "center" }); }
    ctx.restore(); };

  // ---------- layar generik ----------
  L.layarBar = function (ctx, x, y, w, judul, o = {}) { ctx.fillStyle = o.bar || C.termBar; ctx.fillRect(x, y, w, 50);
    ["#E5484D", "#F5A524", "#46A758"].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 30 + i * 30, y + 25, 9, 0, TAU); ctx.fill(); });
    t(ctx, judul, x + w / 2, y + 34, 24, { weight: 600, color: o.judulCol || C.krem2, align: "center", fit: w - 220 }); };
  // jendela chat "Pesan Masuk": msgs [{at, s, dari: "r"|"k", nama}]
  L.chat = function (ctx, x, y, w, h, msgs, l, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    L.bayang(ctx, x, y, w, h); ctx.fillStyle = "#FFFFFF"; ctx.fillRect(x, y, w, h); L.layarBar(ctx, x, y, w, o.judul || "Pesan Masuk", { bar: "#E9E4DA", judulCol: C.tinta2 });
    // kepala percakapan
    ctx.fillStyle = "#F4F1EA"; ctx.fillRect(x, y + 50, w, 90); ctx.fillStyle = "#8FA3B8"; ctx.beginPath(); ctx.arc(x + 60, y + 95, 30, 0, TAU); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x + 60, y + 86, 11, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(x + 60, y + 112, 17, Math.PI, 0); ctx.fill();
    t(ctx, o.nama || "Rekruter", x + 108, y + 90, 30, { weight: 800, color: C.tinta }); t(ctx, o.peran || "Talent Acquisition", x + 108, y + 124, 22, { weight: 500, color: C.tinta2 });
    let yy = y + 170; const maxW = w * 0.72;
    msgs.forEach(m => { const p = pop(l, m.at); if (p.a <= 0) return; const sz = o.size || 28;
      const ls = L19.wrap(ctx, m.s, sz, maxW - 40, { weight: 500 }); const bh = ls.length * sz * 1.32 + 30;
      let bw = 0; ls.forEach(s => { ctx.font = `500 ${sz}px ${L19.SANS}`; bw = Math.max(bw, ctx.measureText(s).width); }); bw += 40;
      const kanan = m.dari === "k", bx = kanan ? x + w - 30 - bw : x + 30;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 16);
      ctx.fillStyle = kanan ? "#DCEBFF" : "#F0ECE4"; ctx.beginPath(); ctx.roundRect(bx, yy, bw, bh, 18); ctx.fill();
      ls.forEach((s, i) => t(ctx, s, bx + 20, yy + 18 + (i + 1) * sz * 1.32 - sz * 0.32, sz, { weight: 500, color: C.tinta })); ctx.restore();
      yy += bh + 16; });
    ctx.restore(); };
  // panggilan video: dua ubin (rekruter tanpa wajah jelas + kandidat)
  L.vidcall = function (ctx, x, y, w, h, l, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    L.bayang(ctx, x, y, w, h); ctx.fillStyle = "#1B1E24"; ctx.fillRect(x, y, w, h); L.layarBar(ctx, x, y, w, o.judul || "Panggilan Video · Wawancara Teknis", { bar: "#262A31" });
    const tw = (w - 60) / 2, th = h - 160;
    [["Rekruter", "#5B6B7E"], ["Kandidat", "#6E8B6B"]].forEach(([nm, col], i) => { const tx = x + 20 + i * (tw + 20), ty = y + 70;
      ctx.fillStyle = "#2B3038"; ctx.fillRect(tx, ty, tw, th);
      const bob = Math.sin(tt * 1.6 + i * 2) * 4; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(tx + tw / 2, ty + th * 0.42 + bob, th * 0.17, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(tx + tw / 2, ty + th * 0.92 + bob, th * 0.3, th * 0.24, 0, Math.PI, 0); ctx.fill();
      if (i === 0) { ctx.fillStyle = "rgba(27,30,36,0.55)"; ctx.fillRect(tx, ty, tw, th); t(ctx, "kamera mati", tx + tw / 2, ty + th / 2 + 10, 26, { weight: 600, color: C.krem2, align: "center" }); }
      ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.fillRect(tx + 12, ty + th - 48, 170, 36); t(ctx, nm, tx + 24, ty + th - 22, 22, { weight: 700, color: "#fff" }); });
    const by = y + h - 64; [["#3A3F48", "mik"], ["#3A3F48", "kamera"], ["#C8312B", "tutup"]].forEach(([c, s], i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + w / 2 + (i - 1) * 90, by + 22, 26, 0, TAU); ctx.fill(); });
    ctx.restore(); };
  // strip kalender: hari [{d: 14, lbl: "Jum"}], o.tanda {14: {s, col}}; l untuk animasi cap
  L.kalender = function (ctx, x, y, w, hari, l, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    const n = hari.length, cw = w / n, h = o.h || 200;
    L.bayang(ctx, x, y, w, h); ctx.fillStyle = C.kertas; ctx.fillRect(x, y, w, h); ctx.fillStyle = C.merah; ctx.fillRect(x, y, w, 46);
    t(ctx, o.judul || "NOVEMBER 2026", x + 24, y + 33, 26, { weight: 900, color: "#fff", ls: 3 });
    hari.forEach((hr, i) => { const cx = x + i * cw; if (i) { ctx.fillStyle = C.garis; ctx.fillRect(cx, y + 46, 2, h - 46); }
      const on = o.aktif != null && o.aktif === hr.d;
      if (on) { ctx.fillStyle = D.hexA(C.kuning, 0.3); ctx.fillRect(cx + 2, y + 46, cw - 2, h - 46); }
      t(ctx, hr.lbl, cx + cw / 2, y + 82, 24, { weight: 700, color: C.tinta2, align: "center" });
      t(ctx, String(hr.d), cx + cw / 2, y + 140, 54, { weight: 900, color: C.tinta, align: "center" });
      const m = o.tanda && o.tanda[hr.d]; if (m && l >= m.at) { L.cap(ctx, m.s, cx + cw / 2, y + h - 34, m.col || C.merah, l, m.at, { size: m.size || 22, rot: -0.08 }); } });
    ctx.restore(); };

  // ---------- terminal, kode, browser ----------
  // items: [{at, cmd, dur, cwd} | {at, out, col, tebal, hl}]
  L.terminal = function (ctx, x, y, w, h, items, l, tt, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const sz = o.size || 30, lh = sz * 1.42, padX = 28, barH = 50;
    ctx.save(); ctx.globalAlpha *= a;
    L.bayang(ctx, x, y, w, h, 0.45); ctx.fillStyle = C.term; ctx.fillRect(x, y, w, h); L.layarBar(ctx, x, y, w, o.judul || "Terminal");
    if (o.label) t(ctx, o.label, x + w - 24, y + 34, 22, { mono: true, weight: 700, color: o.labelCol || C.kuning, align: "right" });
    const prompt = it => (it.cwd || o.cwd || "~/tes-coding-kasir") + " $ ";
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
  // panel kode JSON gelap; o.hl {i: {col, a}}
  L.kode = function (ctx, x, y, w, judul, lines, l, t0, o = {}) {
    const p = pop(l, t0); if (p.a <= 0) return; const sz = o.size || 30, lh = sz * 1.5, h = lines.length * lh + 90;
    ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 18);
    L.bayang(ctx, x, y, w, h, 0.45); ctx.fillStyle = C.term; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = C.termBar; ctx.fillRect(x, y, w, 52); t(ctx, judul, x + 24, y + 36, 24, { mono: true, weight: 700, color: o.judulCol || C.kuning, fit: w - 40 });
    lines.forEach((s, i) => { const by = y + 52 + 26 + (i + 1) * lh - lh * 0.3, hl = o.hl && o.hl[i];
      if (hl) { const ha = hl.a == null ? 1 : hl.a; ctx.fillStyle = D.hexA(hl.col || C.merah2, 0.25 * ha); ctx.fillRect(x + 4, by - sz * 1.02, w - 8, lh); ctx.fillStyle = D.hexA(hl.col || C.merah2, ha); ctx.fillRect(x + 4, by - sz * 1.02, 6, lh); }
      let cx = x + 28; const re = /("[^"]*")(\s*:)?/g; let m, last = 0;
      while ((m = re.exec(s))) { if (m.index > last) cx += t(ctx, s.slice(last, m.index), cx, by, sz, { mono: true, weight: 500, color: C.krem2 });
        cx += t(ctx, m[1], cx, by, sz, { mono: true, weight: 600, color: m[2] ? "#9CC9F5" : "#E9C46A" }); if (m[2]) cx += t(ctx, m[2], cx, by, sz, { mono: true, weight: 500, color: C.krem2 }); last = m.index + m[0].length; }
      if (last < s.length) t(ctx, s.slice(last), cx, by, sz, { mono: true, weight: 500, color: C.krem2 }); });
    ctx.restore(); return { x, y, w, h };
  };
  // tangkapan layar asli (aset/*.jpg) berbingkai; o.src [sx,sy,sw,sh] potong; o.sorot [{x,y,w,h,col,a}] dalam koordinat gambar asli
  L.foto = function (ctx, k, x, y, w, o = {}) {
    const im = L19.img(k), a = o.a == null ? 1 : o.a; if (a <= 0.01) return null;
    const src = o.src || (im ? [0, 0, im.naturalWidth, im.naturalHeight] : [0, 0, 16, 10]); const h = o.h || w * src[3] / src[2];
    ctx.save(); ctx.globalAlpha *= a;
    if (o.sp != null) { const s = lerp(0.94, 1, o.sp); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-x - w / 2, -y - h / 2); }
    L.bayang(ctx, x, y, w, h, 0.45); ctx.fillStyle = "#222"; ctx.fillRect(x, y, w, h);
    if (im) ctx.drawImage(im, src[0], src[1], src[2], src[3], x, y, w, h);
    ctx.strokeStyle = "rgba(251,246,236,0.85)"; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h);
    (o.sorot || []).forEach(r => { const ha = r.a == null ? 1 : r.a; if (ha <= 0.01) return; const sx = w / src[2], sy = h / src[3];
      const rx = x + (r.x - src[0]) * sx, ry = y + (r.y - src[1]) * sy, rw = r.w * sx, rh = r.h * sy;
      ctx.save(); ctx.globalAlpha *= ha; ctx.fillStyle = D.hexA(r.col || C.merah2, 0.12); ctx.fillRect(rx, ry, rw, rh); ctx.strokeStyle = r.col || C.merah2; ctx.lineWidth = 6; ctx.strokeRect(rx, ry, rw, rh); ctx.restore(); });
    ctx.restore(); return { x, y, w, h };
  };

  // ---------- teks & kartu ----------
  L.judul = function (ctx, s, l, t0, o = {}) { const u = ramp(l, t0, 0.5); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.translate(0, (1 - u) * 14);
    const x = o.x || 130, y = o.y || 200, sz = o.size || 62;
    if (o.pita !== false) { ctx.font = `800 ${sz}px ${L19.SANS}`; const w = Math.min(o.fit || 1660, ctx.measureText(s).width) + 60;
      L.bayang(ctx, x - 30, y - sz * 1.05, w, sz * 1.5 + (o.kecil ? 50 : 0), 0.3); ctx.fillStyle = C.kertas; ctx.fillRect(x - 30, y - sz * 1.05 - (o.kecil ? 50 : 0), w, sz * 1.5 + (o.kecil ? 50 : 0)); }
    if (o.kecil) t(ctx, o.kecil, x, y - sz * 1.05 - 8, 26, { mono: true, weight: 700, color: o.aksen || C.merah, ls: 2 });
    t(ctx, s, x, y, sz, { weight: 800, color: C.tinta, fit: o.fit || 1660 }); ctx.restore(); };
  L.kartu = function (ctx, x, y, w, h, col, l, t0, isi, o = {}) { L.kertas(ctx, x, y, w, h, l, t0, (x0, y0) => isi(x0, y0, w, h), { aksen: col, rot: o.rot || 0, klip: o.klip, warna: o.warna }); };
  L.lencana = function (ctx, s, x, y, col, l, t0, o = {}) { const p = pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); ctx.rotate(o.rot || -0.02); const sc = lerp(1.3, 1, p.sp); ctx.scale(sc, sc);
    const sz = o.size || 44; ctx.font = `900 ${sz}px ${L19.SANS}`; const w = ctx.measureText(s).width + sz * 1.1, h = sz * 1.7;
    ctx.fillStyle = "rgba(20,10,4,0.35)"; ctx.fillRect(-w / 2 + 8, -h / 2 + 10, w, h); ctx.fillStyle = col; ctx.fillRect(-w / 2, -h / 2, w, h);
    t(ctx, s, 0, sz * 0.36, sz, { weight: 900, color: o.txt || "#fff", align: "center" }); ctx.restore(); };
  L.butir = function (ctx, items, x, y, w, l, o = {}) { const sz = o.size || 38, lh = o.lh || sz * 1.9;
    items.forEach((it, i) => { const t0 = it.at != null ? it.at : (o.t0 || 0.2) + i * (o.per || 0.35), p = pop(l, t0); if (p.a <= 0) return;
      const yy = y + i * lh; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate((1 - p.sp) * 24, 0);
      const tanda = it.tanda || "•", col = it.col || (tanda === "✓" ? C.hijau : tanda === "✗" ? C.merah : C.tinta);
      ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.strokeRect(x, yy - sz * 0.82, sz * 1.0, sz * 1.0); t(ctx, tanda, x + sz * 0.5, yy - sz * 0.04, sz * 0.85, { weight: 900, color: col, align: "center" });
      t(ctx, it.s, x + sz * 1.5, yy, sz, { weight: it.tebal ? 800 : 600, color: o.warna || C.tinta, fit: w - sz * 1.5, mono: it.mono });
      if (it.ket) t(ctx, it.ket, x + sz * 1.5, yy + sz * 0.95, sz * 0.62, { weight: 500, color: C.tinta2, fit: w - sz * 1.5 }); ctx.restore(); });
  };
  L.para = (ctx, s, x, y, size, maxW, o = {}) => L19.para(ctx, s, x, y, size, maxW, Object.assign({ color: C.tinta }, o));
  L.panah = (ctx, x0, y0, x1, y1, col, u, o) => L19.panah(ctx, x0, y0, x1, y1, col, u, o);
  L.sumber = (ctx, s, a = 1) => D.post(c => { if (a <= 0.01) return; c.save(); c.globalAlpha *= a; c.font = `500 26px ${L19.MONO}`; const w = c.measureText("Sumber: " + s).width + 32;
    c.fillStyle = "rgba(244,236,221,0.94)"; c.fillRect(110, 846, w, 46); c.strokeStyle = C.tinta2; c.lineWidth = 2; c.strokeRect(110, 846, w, 46);
    t(c, "Sumber: " + s, 126, 878, 26, { mono: true, weight: 500, color: C.tinta }); c.restore(); });
  // pintu (bab 4): o.buka 0..1, label di papan
  L.pintu = function (ctx, x, y, w, h, label, buka, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "#3A2A1E"; ctx.fillRect(x - 16, y - 16, w + 32, h + 16);
    ctx.fillStyle = "#120C08"; ctx.fillRect(x, y, w, h); if (buka > 0) D.glow(ctx, x + w / 2, y + h * 0.55, w * 0.7 * buka, o.col || C.merah2, 0.6 * buka);
    const pw = w * (1 - 0.82 * eout(buka)); ctx.fillStyle = o.warnaPintu || "#8C6142"; ctx.fillRect(x, y, pw, h);
    ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = 4; ctx.strokeRect(x + pw * 0.12, y + h * 0.08, pw * 0.76, h * 0.36); ctx.strokeRect(x + pw * 0.12, y + h * 0.52, pw * 0.76, h * 0.4);
    ctx.fillStyle = "#E2C48A"; ctx.beginPath(); ctx.arc(x + pw * 0.86, y + h * 0.52, 9, 0, TAU); ctx.fill();
    ctx.font = `800 30px ${L19.MONO}`; const lw = ctx.measureText(label).width + 40; L.bayang(ctx, x + w / 2 - lw / 2, y - 92, lw, 56, 0.3);
    ctx.fillStyle = C.kertas; ctx.fillRect(x + w / 2 - lw / 2, y - 92, lw, 56); t(ctx, label, x + w / 2, y - 54, 30, { mono: true, weight: 800, color: C.tinta, align: "center" });
    if (o.nomor) t(ctx, o.nomor, x + w / 2, y + h + 56, 30, { weight: 800, color: C.krem, align: "center" });
    ctx.restore(); };
  // ikon kecil
  L.ikon = function (ctx, jenis, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col || C.tinta; ctx.strokeStyle = col || C.tinta; ctx.lineWidth = 5;
    if (jenis === "file") { ctx.beginPath(); ctx.moveTo(-28, -38); ctx.lineTo(14, -38); ctx.lineTo(30, -22); ctx.lineTo(30, 38); ctx.lineTo(-28, 38); ctx.closePath(); ctx.fill(); }
    else if (jenis === "kunci") { ctx.beginPath(); ctx.arc(-16, 0, 16, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(36, 0); ctx.moveTo(26, 0); ctx.lineTo(26, 12); ctx.moveTo(34, 0); ctx.lineTo(34, 10); ctx.stroke(); }
    else if (jenis === "gembok") { ctx.beginPath(); ctx.arc(0, -14, 16, Math.PI, 0); ctx.stroke(); ctx.fillRect(-24, -14, 48, 40); }
    else if (jenis === "brankas") { ctx.fillRect(-60, -60, 120, 120); ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU); ctx.fill(); ctx.strokeStyle = "rgba(0,0,0,0.4)"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(18, -18); ctx.stroke(); }
    ctx.restore(); };
})(typeof window !== "undefined" ? window : globalThis);
