/* D36 — "Loket Penukaran Malam": perangkat gambar video penipuan tiket konser (BTS, GBK, Desember 2026).
   Dunia: pelataran stadion generik di malam hari (siluet stadion bundar berusuk, sorot lampu ungu-toska, antrean kecil),
   loket penukaran wristband, lembar e-voucher fiktif yang bisa "dibedah" per kolom, gelang tiket, kartu identitas generik,
   unggahan media sosial, dan HP. Tanpa logo, wajah, musik, atau nama asli. Nama dan nomor di e-voucher FIKTIF.
   Memakai helper teks ../D19/kit19.js (Kiko.d19) dan panah ../D19/kit19b.js; orang dari dokkit/orang.js, HP dari dokkit/layar.js.
   Zona isi: x 110..1810, y 120..880. */
(function (g) {
  const K = g.Kiko, D = K.dok, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const C = {
    malam: "#0B0718", malam2: "#170F33", malam3: "#24184D", kaca: "rgba(190,160,255,0.10)", kacaG: "rgba(200,175,255,0.38)",
    ink: "#F1EDFF", ink2: "#B3A9D6", ink3: "#6F6596", ungu: "#9A6BFF", ungu2: "#6B3FE0", toska: "#3FE0C8", pink: "#FF6FAE",
    merah: "#FF5A5F", hijau: "#4ADE80", kuning: "#FFD166", oranye: "#FF9F5A", biru: "#5AB8FF",
    kertas: "#FBF8FF", tinta: "#241B3D", tinta2: "#6C6488", panel: "rgba(22,14,48,0.94)"
  };
  const L = K.d36 = Object.assign(Object.create(L19), { C });
  L19.mode = "gelap";
  const t = (ctx, s, x, y, size, o = {}) => L19.t(ctx, s, x, y, size, Object.assign({ color: C.ink }, o));
  L.t = t;
  L.para = (ctx, s, x, y, size, maxW, o = {}) => L19.para(ctx, s, x, y, size, maxW, Object.assign({ color: C.ink }, o));
  L.reg = (seg, S) => { K.SCENES["d36_b" + seg] = function (ctx, b, l, tt, TL) { D.vig = 0.34; L19.mode = "gelap"; const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.latar(ctx, tt); }; };
  L.at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  const ramp = L19.ramp, pop = L19.pop; L.ramp = ramp; L.pop = pop;
  L.panah = (ctx, x0, y0, x1, y1, col, u, o) => L19.panah(ctx, x0, y0, x1, y1, col, u, o);
  L.sumber = (ctx, s, a = 1) => L19.sumber(ctx, s, a);
  const rr = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };
  L.rr = rr;

  // ---------- latar: pelataran stadion malam (digambar sekali) ----------
  let LATAR = null;
  const kanvas = () => (typeof OffscreenCanvas !== "undefined") ? new OffscreenCanvas(W, HH) : Object.assign(g.document.createElement("canvas"), { width: W, height: HH });
  function buatLatar() {
    const cv = kanvas(), c = cv.getContext("2d"); let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const gr = c.createLinearGradient(0, 0, 0, HH); gr.addColorStop(0, "#150C38"); gr.addColorStop(0.55, "#2C1E63"); gr.addColorStop(1, "#140B2E");
    c.fillStyle = gr; c.fillRect(0, 0, W, HH);
    for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(255,255,255,${0.15 + rnd() * 0.35})`; c.fillRect(rnd() * W, rnd() * 380, 2, 2); }
    // siluet stadion bundar: pita atap + rusuk lengkung
    const cx = 960, cy = 640, rx = 900, ry = 230;
    c.fillStyle = "#1E1446"; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, Math.PI, TAU); c.lineTo(cx + rx, 760); c.lineTo(cx - rx, 760); c.closePath(); c.fill();
    c.strokeStyle = "rgba(154,107,255,0.30)"; c.lineWidth = 3;
    for (let k = 0; k <= 36; k++) { const a = Math.PI + k / 36 * Math.PI, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(lerp(x, cx, 0.12), y - 70, lerp(x, cx, 0.2), y - 40); c.stroke(); }
    c.strokeStyle = "rgba(63,224,200,0.35)"; c.lineWidth = 4; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, Math.PI, TAU); c.stroke();
    c.strokeStyle = "rgba(154,107,255,0.22)"; c.lineWidth = 2; c.beginPath(); c.ellipse(cx, cy - 50, rx * 0.86, ry * 0.7, 0, Math.PI, TAU); c.stroke();
    // lantai pelataran + antrean kecil
    const fl = c.createLinearGradient(0, 760, 0, HH); fl.addColorStop(0, "#2A1E58"); fl.addColorStop(1, "#140C2C"); c.fillStyle = fl; c.fillRect(0, 760, W, HH - 760);
    c.strokeStyle = "rgba(200,175,255,0.06)"; c.lineWidth = 2; for (let i = -14; i <= 14; i++) { c.beginPath(); c.moveTo(960 + i * 50, 760); c.lineTo(960 + i * 240, HH); c.stroke(); }
    for (let i = 0; i < 70; i++) { const x = 60 + i * 26 + rnd() * 10, h = 26 + rnd() * 10, y = 770; c.fillStyle = `rgba(${60 + rnd() * 40},${40 + rnd() * 30},${110 + rnd() * 50},0.9)`;
      c.beginPath(); c.arc(x, y - h, 7, 0, TAU); c.fill(); c.fillRect(x - 7, y - h + 6, 14, h - 6); }
    return cv;
  }
  L.latar = function (ctx, tt, o = {}) {
    if (!LATAR) LATAR = buatLatar(); ctx.drawImage(LATAR, 0, 0);
    // sorot lampu bergoyang (sangat murah: segitiga transparan)
    const n = 6; for (let k = 0; k < n; k++) { const x0 = 260 + k * 280, a = Math.sin(tt * 0.5 + k * 1.3) * 0.35 + (k - 2.5) * 0.08;
      ctx.save(); ctx.globalAlpha = 0.07 * (o.lampu == null ? 1 : o.lampu); ctx.fillStyle = k % 2 ? C.ungu : C.toska; ctx.translate(x0, 520); ctx.rotate(a);
      ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.lineTo(110, -620); ctx.lineTo(-110, -620); ctx.closePath(); ctx.fill(); ctx.restore(); }
    if (o.gelap) { ctx.fillStyle = `rgba(5,3,13,${o.gelap})`; ctx.fillRect(0, 0, W, HH); }
  };
  L.redup = (ctx, a) => { ctx.fillStyle = `rgba(5,3,13,${a})`; ctx.fillRect(0, 0, W, HH); };

  // ---------- e-voucher fiktif ----------
  // Data fiktif (tidak ada orang/nomor sungguhan).
  const V = { nama: "SARI WULANDARI", order: "ORD-7741-2093", kat: "CAT 1 · Hari 2", email: "sari.w@contoh.id", link: "tiket-contoh.id/pesanan/7741-2093" };
  L.V = V;
  const KOLOM = ["judul", "nama", "order", "kat", "email", "barcode", "link"];
  // o: sorot [kunci], stiker 0..1, salin [kunci] (bayangan salinan), rot, foto (bingkai foto HP), a, tandai {kunci: warna}
  L.voucher = function (ctx, x, y, w, o = {}) {
    const h = w * 1.32, s = w / 600, pos = {};
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return pos;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x + w / 2, y + h / 2); ctx.rotate(o.rot || 0); ctx.translate(-w / 2, -h / 2);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(12 * s, 16 * s, w, h);
    ctx.fillStyle = C.kertas; rr(ctx, 0, 0, w, h, 18 * s); ctx.fill();
    // kepala ungu
    ctx.fillStyle = C.ungu2; rr(ctx, 0, 0, w, 110 * s, [18 * s, 18 * s, 0, 0]); ctx.fill();
    t(ctx, "E-VOUCHER", 36 * s, 66 * s, 44 * s, { weight: 900, color: "#FFFFFF", ls: 3 * s }); t(ctx, "KONSER · GBK", w - 36 * s, 66 * s, 26 * s, { weight: 800, color: "#E6DCFF", align: "right" });
    pos.judul = { x: 0, y: 0, w, h: 110 * s };
    const baris = [["nama", "Nama pemesan", V.nama], ["order", "Order ID", V.order], ["kat", "Kategori", V.kat], ["email", "Email", V.email]];
    baris.forEach(([k, lab, val], i) => { const yy = 160 * s + i * 82 * s;
      t(ctx, lab, 36 * s, yy, 22 * s, { weight: 700, color: C.tinta2 }); t(ctx, val, 36 * s, yy + 40 * s, 34 * s, { weight: 800, color: C.tinta, mono: k === "order" || k === "email", fit: w - 72 * s });
      pos[k] = { x: 22 * s, y: yy - 30 * s, w: w - 44 * s, h: 82 * s }; });
    // barcode
    const by = 500 * s, bh = 150 * s; let sd = 5; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    ctx.fillStyle = C.tinta; let bx = 60 * s; while (bx < w - 60 * s) { const bw = (1 + Math.floor(rnd() * 4)) * 3 * s; if (rnd() > 0.35) ctx.fillRect(bx, by, bw, bh); bx += bw + 3 * s; }
    pos.barcode = { x: 40 * s, y: by - 14 * s, w: w - 80 * s, h: bh + 28 * s };
    // garis putus + tautan
    ctx.strokeStyle = "rgba(36,27,61,0.25)"; ctx.setLineDash([10 * s, 8 * s]); ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.moveTo(24 * s, 690 * s); ctx.lineTo(w - 24 * s, 690 * s); ctx.stroke(); ctx.setLineDash([]);
    t(ctx, "Detail pesanan:", 36 * s, 732 * s, 20 * s, { weight: 700, color: C.tinta2 }); t(ctx, V.link, 36 * s, 764 * s, 24 * s, { weight: 700, color: "#3C5BD8", mono: true, fit: w - 72 * s });
    pos.link = { x: 22 * s, y: 706 * s, w: w - 44 * s, h: 76 * s };
    // stiker penutup barcode
    const st = clamp(o.stiker || 0); if (st > 0) { const p = pos.barcode; ctx.save(); ctx.translate(p.x + p.w / 2, p.y + p.h / 2); ctx.rotate(-0.06); const sc = lerp(1.4, 1, eout(st)); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(st * 2);
      ctx.fillStyle = C.pink; rr(ctx, -p.w / 2 - 6 * s, -p.h / 2 - 6 * s, p.w + 12 * s, p.h + 12 * s, 26 * s); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; for (let k = 0; k < 5; k++) { const hx = -p.w / 2 + 70 * s + k * (p.w - 140 * s) / 4; L.hati(ctx, hx, 0, 1.5 * s, "#FFFFFF"); } ctx.restore(); }
    // sorot kolom
    (o.sorot || []).forEach((k, i) => { const p = pos[k]; if (!p) return; const col = (o.tandai && o.tandai[k]) || C.kuning; const pul = 0.6 + 0.4 * Math.sin((o.tt || 0) * 5 + i);
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 6 * s; ctx.globalAlpha *= 0.7 + 0.3 * pul; rr(ctx, p.x, p.y, p.w, p.h, 12 * s); ctx.stroke();
      ctx.fillStyle = col; ctx.globalAlpha *= 0.12; ctx.fill(); ctx.restore(); });
    if (o.coret) { ctx.save(); ctx.strokeStyle = C.merah; ctx.lineWidth = 14 * s; ctx.globalAlpha *= clamp(o.coret); ctx.beginPath(); ctx.moveTo(30 * s, 30 * s); ctx.lineTo(w - 30 * s, h - 30 * s); ctx.moveTo(w - 30 * s, 30 * s); ctx.lineTo(30 * s, h - 30 * s); ctx.stroke(); ctx.restore(); }
    ctx.restore();
    // ubah pos ke koordinat kanvas (abaikan rotasi kecil)
    Object.keys(pos).forEach(k => { const p = pos[k]; pos[k] = { x: x + p.x, y: y + p.y, w: p.w, h: p.h, cx: x + p.x + p.w / 2, cy: y + p.y + p.h / 2 }; });
    pos.h = h; return pos;
  };
  L.hati = (ctx, x, y, s, col) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 12);
    ctx.bezierCurveTo(-26, -6, -12, -26, 0, -12); ctx.bezierCurveTo(12, -26, 26, -6, 0, 12); ctx.fill(); ctx.restore(); };

  // ---------- gelang tiket (wristband) ----------
  L.gelang = function (ctx, x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    ctx.strokeStyle = o.warna || C.toska; ctx.lineWidth = 34; ctx.beginPath(); ctx.ellipse(0, 0, 120, 70, 0, 0, TAU); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, 0, 120, 70, 0, Math.PI * 1.1, Math.PI * 1.7); ctx.stroke();
    ctx.fillStyle = "#1A1238"; rr(ctx, -46, 50, 92, 40, 8); ctx.fill(); t(ctx, o.label || "DAY 2", 0, 78, 22, { weight: 900, color: C.kuning, align: "center" });
    ctx.restore(); };

  // ---------- kartu identitas generik ----------
  L.ktp = function (ctx, x, y, w, o = {}) { const h = w * 0.63, s = w / 500; const a = o.a == null ? 1 : o.a; if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x + w / 2, y + h / 2); ctx.rotate(o.rot || 0); ctx.translate(-w / 2, -h / 2);
    ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.fillRect(8 * s, 10 * s, w, h);
    const gr = ctx.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#BFE4FF"); gr.addColorStop(1, "#8FC3F2"); ctx.fillStyle = gr; rr(ctx, 0, 0, w, h, 18 * s); ctx.fill();
    t(ctx, "KARTU IDENTITAS", 24 * s, 46 * s, 26 * s, { weight: 900, color: "#163A66", ls: 2 * s });
    ctx.fillStyle = "#E9F4FF"; rr(ctx, w - 150 * s, 70 * s, 120 * s, 150 * s, 10 * s); ctx.fill();
    ctx.fillStyle = "#7FA6CF"; ctx.beginPath(); ctx.arc(w - 90 * s, 130 * s, 32 * s, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(w - 90 * s, 205 * s, 50 * s, 34 * s, 0, Math.PI, TAU); ctx.fill();
    t(ctx, "Nama", 24 * s, 100 * s, 20 * s, { weight: 700, color: "#3A5E86" }); t(ctx, o.nama || V.nama, 24 * s, 134 * s, 30 * s, { weight: 900, color: "#0F2A4D", fit: w - 200 * s });
    for (let k = 0; k < 3; k++) { ctx.fillStyle = "rgba(15,42,77,0.25)"; ctx.fillRect(24 * s, 170 * s + k * 30 * s, (260 - k * 40) * s, 12 * s); }
    if (o.label) { ctx.save(); ctx.translate(w / 2 - 40 * s, h / 2); ctx.rotate(-0.18); ctx.strokeStyle = o.labelCol || C.merah; ctx.lineWidth = 7 * s; ctx.font = `900 ${56 * s}px ${L19.SANS}`;
      const tw = ctx.measureText(o.label).width + 40 * s; ctx.globalAlpha *= clamp(o.labelA == null ? 1 : o.labelA); ctx.strokeRect(-tw / 2, -46 * s, tw, 78 * s); t(ctx, o.label, 0, 14 * s, 56 * s, { weight: 900, color: o.labelCol || C.merah, align: "center" }); ctx.restore(); }
    ctx.restore(); };

  // ---------- loket penukaran ----------
  L.loket = function (ctx, x, y, w, tt, o = {}) { // (x,y) = kiri-atas papan nama; meja di bawah
    const h = w * 0.62; ctx.save();
    ctx.fillStyle = "#1E1442"; ctx.fillRect(x, y + 90, w, h - 90); // dinding tenda
    ctx.fillStyle = C.ungu2; ctx.beginPath(); ctx.moveTo(x - 30, y + 90); ctx.lineTo(x + w / 2, y - 10); ctx.lineTo(x + w + 30, y + 90); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#120B2A"; ctx.fillRect(x + 30, y + 60, w - 60, 60); t(ctx, o.papan || "PENUKARAN WRISTBAND", x + w / 2, y + 102, 34, { weight: 900, color: C.toska, align: "center", fit: w - 100, ls: 2 });
    // petugas di balik meja
    if (K.kit && K.kit.orang && o.petugas !== false) {
      const xs = o.petugasX || [x + w * 0.3, x + w * 0.7];
      xs.forEach((px, i) => K.kit.orang.draw(ctx, px, y + h + 40, 300, { pose: "berdiri", t: tt, seed: 3 + i, outfit: "kaos", top: i ? "#3FB8A8" : "#5B3FD0", hair: i ? "hijab" : "pendek", hijab: "#2A2A5A", skin: 2 + i, look: [0, 0.1] }));
    }
    ctx.fillStyle = "#2E2163"; ctx.fillRect(x - 20, y + h - 70, w + 40, 26); ctx.fillStyle = "#24194F"; ctx.fillRect(x - 10, y + h - 44, w + 20, 120);
    ctx.fillStyle = "rgba(63,224,200,0.18)"; ctx.fillRect(x - 20, y + h - 70, w + 40, 4);
    ctx.restore(); return { meja: { x: x + w / 2, y: y + h - 70 } };
  };

  // ---------- unggahan media sosial (dengan foto e-voucher) ----------
  L.unggahan = function (ctx, x, y, w, tt, o = {}) { const h = o.h || w * 1.35; ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(x + 10, y + 14, w, h);
    ctx.fillStyle = "#15102B"; rr(ctx, x, y, w, h, 22); ctx.fill(); ctx.strokeStyle = C.kacaG; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#4A3A80"; ctx.beginPath(); ctx.arc(x + 50, y + 52, 26, 0, TAU); ctx.fill();
    t(ctx, o.akun || "@penggemar_***", x + 92, y + 46, 26, { weight: 800, color: C.ink }); t(ctx, o.waktu || "2 jam", x + 92, y + 76, 20, { weight: 600, color: C.ink3 });
    L.para(ctx, o.teks || "AKHIRNYA DAPAT TIKET!! 💜 Ketemu di GBK ya!", x + 30, y + 128, 28, w - 60, { weight: 700 });
    const vw = w * 0.62, vx = x + (w - vw) / 2, vy = y + 180; ctx.save(); rr(ctx, x + 20, vy - 10, w - 40, h - 250, 14); ctx.clip();
    ctx.fillStyle = "#2B2050"; ctx.fillRect(x + 20, vy - 10, w - 40, h - 250);
    const pos = L.voucher(ctx, vx, vy + 10, vw, Object.assign({ rot: -0.04 }, o.voucher || {})); ctx.restore();
    const yy = y + h - 50; [["♡", o.suka || "1,2 rb"], ["💬", o.komen || "87"], ["↻", o.bagi || "214"]].forEach(([i, n], k) => t(ctx, i + " " + n, x + 40 + k * (w - 80) / 3, yy, 26, { weight: 700, color: C.ink2 }));
    ctx.restore(); return pos; };

  // ---------- HP dengan layar sendiri ----------
  L.hp = (ctx, cx, cy, h, screen, o = {}) => K.kit.layar.hp(ctx, cx, cy, h, Object.assign({ screen, t: o.t || 0, body: "#2A2058", glowCol: "#B9A4FF" }, o));
  L.obrolan = (o) => (c, w, h, tt) => K.kit.layar.obrolan(c, w, h, Object.assign({ t: tt, ringkas: true }, o));

  // ---------- kartu kaca ungu ----------
  L.kartu = function (ctx, x, y, w, h, l, t0, isi, o = {}) { const p = t0 == null ? { a: 1, sp: 1 } : pop(l, t0); if (p.a <= 0) return; const a = p.a * (o.a == null ? 1 : o.a);
    if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x + w / 2, y + h / 2 + (1 - p.sp) * 24); ctx.rotate(o.rot || 0); ctx.translate(-w / 2, -h / 2);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(10, 14, w, h);
    ctx.fillStyle = o.warna || C.panel; rr(ctx, 0, 0, w, h, 14); ctx.fill();
    const gr = ctx.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "rgba(220,200,255,0.10)"); gr.addColorStop(0.5, "rgba(220,200,255,0)"); ctx.fillStyle = gr; ctx.fill();
    ctx.strokeStyle = o.garis || C.kacaG; ctx.lineWidth = 3; rr(ctx, 0, 0, w, h, 14); ctx.stroke();
    if (o.aksen) { ctx.fillStyle = o.aksen; rr(ctx, 0, 0, 12, h, [14, 0, 0, 14]); ctx.fill(); }
    if (isi) isi(0, 0, w, h); ctx.restore(); };
  // gelembung kutipan
  L.gelembung = function (ctx, siapa, s, x, y, w, l, t0, o = {}) { const p = pop(l, t0); if (p.a <= 0) return 0; const kanan = o.kanan, sz = o.size || 34;
    ctx.save(); ctx.globalAlpha *= p.a; const ls = L19.wrap(ctx, s, sz, w - 60, { weight: 600 }), dy = Math.max(0, sz - 34) * 0.9, h = 70 + dy + ls.length * sz * 1.3;
    ctx.translate(x, y + (1 - p.sp) * 18); ctx.fillStyle = kanan ? "#173F3A" : "#2B1F57"; rr(ctx, 0, 0, w, h, 22); ctx.fill();
    ctx.beginPath(); if (kanan) { ctx.moveTo(w - 40, h); ctx.lineTo(w - 10, h + 26); ctx.lineTo(w - 70, h); } else { ctx.moveTo(40, h); ctx.lineTo(10, h + 26); ctx.lineTo(70, h); } ctx.fill();
    t(ctx, siapa, 28, 40, 22, { weight: 800, color: kanan ? C.toska : C.ungu });
    ls.forEach((ln, k) => t(ctx, ln, 28, 82 + dy + k * sz * 1.3, sz, { weight: 600, color: C.ink }));
    ctx.restore(); return h; };
  L.cap = function (ctx, s, x, y, col, l, t0, o = {}) { const u = (l - t0) / 0.28; if (u <= 0) return; const sz = o.size || 56, sc = u < 1 ? lerp(1.6, 1, eout(u)) : 1;
    ctx.save(); ctx.globalAlpha *= clamp(u * 2) * 0.95; ctx.translate(x, y); ctx.rotate(o.rot == null ? -0.08 : o.rot); ctx.scale(sc, sc);
    ctx.font = `900 ${sz}px ${L19.SANS}`; const w = ctx.measureText(s).width + sz * 0.8;
    if (o.isi) { ctx.fillStyle = "rgba(11,7,24,0.85)"; ctx.fillRect(-w / 2, -sz * 0.75, w, sz * 1.25); }
    ctx.strokeStyle = col; ctx.lineWidth = sz * 0.08; ctx.strokeRect(-w / 2, -sz * 0.75, w, sz * 1.25);
    t(ctx, s, 0, sz * 0.25, sz, { weight: 900, color: col, align: "center" }); ctx.restore(); };
  L.angka = function (ctx, s, x, y, size, col, l, t0, o = {}) { const p = pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); ctx.scale(lerp(0.7, 1, p.sp), lerp(0.7, 1, p.sp));
    t(ctx, s, 0, 0, size, { weight: 900, color: col, align: o.align || "center", fit: o.fit }); if (o.ket) t(ctx, o.ket, 0, size * 0.55, Math.round(size * 0.32), { weight: 700, color: C.ink2, align: o.align || "center", fit: o.fit }); ctx.restore(); };
  L.judul = function (ctx, s, l, t0, o = {}) { const a = ramp(l, t0, 0.5); if (a <= 0) return; t(ctx, s, o.x || 960, o.y || 110, o.size || 54, { weight: 900, color: o.color || C.ink, align: o.align || "center", a, fit: o.fit || 1600 }); };
  L.daftar = function (ctx, items, x, y, w, l, o = {}) { const lh = o.lh || 92; items.forEach((it, k) => { const p = pop(l, it.at); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a * (it.redup ? 0.45 : 1);
      ctx.translate(x, y + k * lh + (1 - p.sp) * 16); ctx.strokeStyle = it.warna || C.toska; ctx.lineWidth = 5; ctx.strokeRect(0, -38, 50, 50);
      const u = clamp((l - it.at - 0.25) / 0.3); if (u > 0) { if (it.silang) { ctx.strokeStyle = C.merah; ctx.beginPath(); ctx.moveTo(10, -28); ctx.lineTo(lerp(10, 40, u), lerp(-28, 2, u)); ctx.moveTo(40, -28); ctx.lineTo(lerp(40, 10, u), lerp(-28, 2, u)); ctx.stroke(); }
        else { ctx.beginPath(); ctx.moveTo(10, -14); ctx.lineTo(22, 0); ctx.lineTo(lerp(22, 44, u), lerp(0, -30, u)); ctx.stroke(); } }
      t(ctx, it.s, 78, 0, o.size || 40, { weight: 700, color: C.ink, fit: w - 90 }); ctx.restore(); }); };
  L.ikon = function (ctx, jenis, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 6; ctx.lineJoin = "round"; ctx.lineCap = "round";
    if (jenis === "gembok") { ctx.strokeRect(-34, -6, 68, 56); ctx.beginPath(); ctx.arc(0, -6, 24, Math.PI, 0); ctx.stroke(); }
    else if (jenis === "kunci") { ctx.beginPath(); ctx.arc(-24, 0, 22, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(50, 0); ctx.moveTo(34, 0); ctx.lineTo(34, 18); ctx.moveTo(46, 0); ctx.lineTo(46, 14); ctx.stroke(); }
    else if (jenis === "jam") { ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -28); ctx.moveTo(0, 0); ctx.lineTo(20, 10); ctx.stroke(); }
    else if (jenis === "dok") { ctx.strokeRect(-34, -44, 68, 88); for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-20, -24 + k * 18); ctx.lineTo(20, -24 + k * 18); ctx.stroke(); } }
    else if (jenis === "orang") { ctx.beginPath(); ctx.arc(0, -26, 20, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-34, 44); ctx.quadraticCurveTo(0, -10, 34, 44); ctx.stroke(); }
    else if (jenis === "kamera") { ctx.strokeRect(-44, -26, 88, 60); ctx.beginPath(); ctx.arc(0, 4, 18, 0, TAU); ctx.stroke(); ctx.strokeRect(-16, -40, 32, 14); }
    else if (jenis === "salin") { ctx.strokeRect(-30, -20, 52, 62); ctx.strokeRect(-14, -40, 52, 62); }
    else if (jenis === "uang") { ctx.strokeRect(-50, -28, 100, 56); ctx.beginPath(); ctx.arc(0, 0, 16, 0, TAU); ctx.stroke(); }
    else if (jenis === "perisai") { ctx.beginPath(); ctx.moveTo(0, -48); ctx.lineTo(40, -32); ctx.lineTo(36, 10); ctx.quadraticCurveTo(24, 38, 0, 50); ctx.quadraticCurveTo(-24, 38, -36, 10); ctx.lineTo(-40, -32); ctx.closePath(); ctx.stroke(); }
    else if (jenis === "lapor") { ctx.beginPath(); ctx.moveTo(-30, 46); ctx.lineTo(-30, -44); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-30, -44); ctx.lineTo(34, -30); ctx.lineTo(-30, -10); ctx.closePath(); ctx.fill(); }
    ctx.restore(); };
  L.tanggal = (ctx, s, a = 1) => D.post(c => { if (a <= 0.01) return; c.save(); c.globalAlpha *= a; c.font = `800 30px ${L19.MONO}`; const w = c.measureText(s).width + 40;
    c.fillStyle = "rgba(18,11,42,0.88)"; c.fillRect(1810 - w, 40, w, 52); c.strokeStyle = C.kacaG; c.lineWidth = 2; c.strokeRect(1810 - w, 40, w, 52);
    L19.t(c, s, 1810 - w + 20, 77, 30, { mono: true, weight: 800, color: C.kuning }); c.restore(); });
  // label kecil "pengakuan warganet" / "dugaan"
  L.label = (ctx, s, x, y, col, a = 1) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `800 26px ${L19.MONO}`; const w = ctx.measureText(s).width + 36;
    ctx.fillStyle = "rgba(18,11,42,0.9)"; rr(ctx, x, y - 36, w, 50, 25); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); L19.t(ctx, s, x + 18, y - 2, 26, { mono: true, weight: 800, color: col }); ctx.restore(); };
  // figur sederhana pakai dokkit/orang
  L.orang = (ctx, x, y, h, tt, o = {}) => K.kit && K.kit.orang ? K.kit.orang.draw(ctx, x, y, h, Object.assign({ t: tt }, o)) : null;
})(typeof window !== "undefined" ? window : globalThis);
