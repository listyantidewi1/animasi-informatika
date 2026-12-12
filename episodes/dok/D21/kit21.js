/* D21 — Claude Duet. Memakai gaya "dasbor gelap" D16 (../D16/kit16.js: palet Flexoki MIT, JetBrains Mono OFL, panel bento)
   dan menambah perangkat untuk topik agen proaktif: HP generik dengan notifikasi, amplop email (biasa/jahat), komputer cloud,
   diagram putaran kerja empat langkah, dinding lapisan pengaman, tokoh siluet. Semua digambar dengan kode, tanpa logo.
   Zona isi: x 110..1810, y 140..880 (bilah atas = kepala dasbor dari kartu.js). Scene "d21_b<seg>". */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C;
  const { clamp, lerp, eio, eout } = D;
  const TAU = Math.PI * 2, SANS = L.SANS;
  const M = K.d21 = {};

  // kamera: dorongan pelan 1,0 -> 1,025 sepanjang beat (sama seperti D16)
  M.reg = (seg, S) => { K.SCENES["d21_b" + seg] = function (ctx, b, l, t, TL) { const f = S[b.id]; if (!f) return L.latar(ctx, t);
    if (b.noCam) return f(ctx, b, l, t, TL);
    const z = 1 + 0.025 * D.sm(l / Math.max(1, b.dur || 10)); const lt = L.latar; L.latar(ctx, t);
    L.latar = () => {}; ctx.save(); ctx.translate(960, 510); ctx.scale(z, z); ctx.translate(-960, -510);
    try { f(ctx, b, l, t, TL); } finally { ctx.restore(); L.latar = lt; } }; };

  // ---------- HP generik ----------
  // (x,y) pojok kiri atas; o.layar(ctx, x, y, w, h) isi layar; o.mati: layar gelap; o.getar: waktu getar; o.a, o.sp
  M.hp = function (ctx, x, y, w, h, t, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    if (o.sp != null) { const s = lerp(0.9, 1, o.sp); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-x - w / 2, -y - h / 2); }
    if (o.getar) { ctx.translate(Math.sin(o.getar * 70) * 5 * clamp(1 - o.getar / 0.8), 0); }
    if (o.rot) { ctx.translate(x + w / 2, y + h / 2); ctx.rotate(o.rot); ctx.translate(-x - w / 2, -y - h / 2); }
    ctx.fillStyle = "rgba(0,0,0,0.5)"; L.rr(ctx, x + 12, y + 16, w, h, w * 0.12); ctx.fill();
    ctx.fillStyle = "#0B0A0A"; L.rr(ctx, x, y, w, h, w * 0.12); ctx.fill(); ctx.strokeStyle = C.ln2; ctx.lineWidth = 3; ctx.stroke();
    const p = w * 0.05, sx = x + p, sy = y + p * 1.6, sw = w - 2 * p, sh = h - p * 3.2;
    ctx.save(); L.rr(ctx, sx, sy, sw, sh, w * 0.08); ctx.clip();
    if (o.mati) { ctx.fillStyle = "#050505"; ctx.fillRect(sx, sy, sw, sh); }
    else { const gr = ctx.createLinearGradient(sx, sy, sx + sw, sy + sh); gr.addColorStop(0, o.bg0 || "#1E2A33"); gr.addColorStop(1, o.bg1 || "#2B1E2E"); ctx.fillStyle = gr; ctx.fillRect(sx, sy, sw, sh);
      if (o.jam !== false) { L.t(ctx, o.jam || "07.30", sx + sw / 2, sy + sh * 0.2, sw * 0.2, { weight: 800, color: C.paper, align: "center", sans: true }); }
      if (o.layar) o.layar(ctx, sx, sy, sw, sh); }
    ctx.restore();
    ctx.fillStyle = "#0B0A0A"; L.rr(ctx, x + w / 2 - w * 0.12, y + p * 0.55, w * 0.24, p * 0.7, p * 0.35); ctx.fill();
    ctx.restore();
  };
  // kartu notifikasi (di dalam layar HP atau melayang); mengembalikan tinggi
  M.notif = function (ctx, x, y, w, judul, teks, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return 0; const sz = o.size || 34;
    const ls = L.wrap(ctx, teks, sz, w - 48, { sans: true, weight: 600 }); const h = 74 + ls.length * sz * 1.28 + 22 + (o.tombol ? 76 : 0);
    ctx.save(); ctx.globalAlpha *= a; if (o.dy) ctx.translate(0, o.dy);
    ctx.fillStyle = "rgba(255,252,240,0.96)"; L.rr(ctx, x, y, w, h, 22); ctx.fill();
    ctx.fillStyle = o.col || C.or; L.rr(ctx, x + 22, y + 20, 38, 38, 9); ctx.fill(); L.t(ctx, "C", x + 41, y + 50, 28, { weight: 800, color: C.paper, align: "center" });
    L.t(ctx, judul, x + 74, y + 49, 28, { weight: 700, color: "#403E3C", fit: w - 200 });
    L.t(ctx, o.waktu || "sekarang", x + w - 24, y + 49, 24, { weight: 500, color: "#6F6E69", align: "right" });
    ls.forEach((ln, i) => L.t(ctx, ln, x + 24, y + 74 + sz + i * sz * 1.28, sz, { weight: 600, color: C.bg, sans: true }));
    if (o.tombol) { const by = y + h - 70, bw = (w - 66) / 2;
      o.tombol.forEach((s, i) => { const bx = x + 22 + i * (bw + 22), on = o.tekan === i; ctx.fillStyle = i === 0 ? (on ? C.gr : D.hexA(C.gr, 0.9)) : "#E6E4D9"; L.rr(ctx, bx, by, bw, 54, 27); ctx.fill();
        L.t(ctx, s, bx + bw / 2, by + 38, 28, { weight: 800, color: i === 0 ? C.paper : C.bg, align: "center" }); }); }
    ctx.restore(); return h;
  };

  // ---------- amplop email ----------
  M.amplop = function (ctx, x, y, s, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); if (o.sc) ctx.scale(o.sc, o.sc);
    const w = s, h = s * 0.66, col = o.jahat ? C.re : (o.col || C.paper2);
    if (o.glow) { ctx.shadowColor = o.jahat ? C.re : C.or; ctx.shadowBlur = 30; }
    ctx.fillStyle = col; L.rr(ctx, -w / 2, -h / 2, w, h, s * 0.05); ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = o.jahat ? "#7A231C" : "#9F9D96"; ctx.lineWidth = Math.max(2, s * 0.025);
    ctx.beginPath(); ctx.moveTo(-w / 2 + 4, -h / 2 + 4); ctx.lineTo(0, h * 0.08); ctx.lineTo(w / 2 - 4, -h / 2 + 4); ctx.stroke();
    if (o.jahat && o.tanda !== false) { L.t(ctx, "!", w * 0.32, h * 0.38, s * 0.3, { weight: 800, color: C.paper, align: "center" }); }
    ctx.restore();
  };

  // ---------- komputer cloud ----------
  M.cloud = function (ctx, x, y, w, h, t, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    // awan
    ctx.fillStyle = D.hexA(C.bl, 0.18); ctx.strokeStyle = C.bl; ctx.lineWidth = 3; ctx.beginPath();
    const cx = x + w / 2, cy = y + h * 0.32; [[-0.28, 0.05, 0.2], [0, -0.08, 0.26], [0.28, 0.05, 0.2]].forEach(([dx, dy, r]) => ctx.arc(cx + dx * w, cy + dy * h, r * w, 0, TAU)); ctx.fill();
    // kotak server
    const sx = x + w * 0.2, sy = y + h * 0.42, sw = w * 0.6, sh = h * 0.5;
    ctx.fillStyle = C.p2; L.rr(ctx, sx, sy, sw, sh, 8); ctx.fill(); ctx.strokeStyle = C.ln2; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < 3; i++) { const yy = sy + 16 + i * (sh - 24) / 3; ctx.fillStyle = C.p3; L.rr(ctx, sx + 14, yy, sw - 28, (sh - 24) / 3 - 10, 4); ctx.fill();
      const on = Math.floor(t * 3 + i * 1.7) % 3 !== 0; ctx.fillStyle = on ? C.gr : C.ln; ctx.beginPath(); ctx.arc(sx + sw - 34, yy + ((sh - 24) / 3 - 10) / 2, 7, 0, TAU); ctx.fill();
      ctx.fillStyle = C.ln2; ctx.fillRect(sx + 30, yy + ((sh - 24) / 3 - 10) / 2 - 3, sw * 0.45, 6); }
    if (o.label !== false) L.t(ctx, o.label || "komputer cloud", cx, y + h * 0.34, o.ls || 34, { weight: 800, color: C.ink, align: "center" });
    ctx.restore();
  };

  // ---------- diagram putaran kerja ----------
  M.LANGKAH = [["AMATI", C.cy], ["NILAI", C.ye], ["SIAPKAN DRAF", C.bl], ["MINTA IZIN", C.gr]];
  // o.act: indeks langkah aktif (pecahan = berpindah), o.n: berapa langkah tampil, o.merah: indeks berkedip merah
  M.siklus = function (ctx, cx, cy, r, t, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const n = o.n == null ? 4 : o.n;
    ctx.strokeStyle = C.ln2; ctx.lineWidth = 4; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
    M.LANGKAH.forEach(([s, col], i) => { const u = clamp(n - i); if (u <= 0) return; const an = -Math.PI / 2 + i * TAU / 4, px = cx + Math.cos(an) * r, py = cy + Math.sin(an) * r;
      const on = o.act != null && Math.round(o.act) % 4 === i, mer = o.merah === i && Math.floor(t * 3) % 2 === 0;
      const c2 = mer ? C.re : col; ctx.save(); ctx.globalAlpha *= eout(u);
      ctx.font = `800 ${o.size || 36}px ${L.MONO}`; const w = ctx.measureText(s).width + 48, h = (o.size || 36) * 1.9;
      if (on || mer) { ctx.shadowColor = c2; ctx.shadowBlur = 30; }
      ctx.fillStyle = on || mer ? c2 : C.p1; L.rr(ctx, px - w / 2, py - h / 2, w, h, 10); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = c2; ctx.lineWidth = 3; ctx.stroke();
      L.t(ctx, (i + 1) + " " + s, px, py + (o.size || 36) * 0.36, o.size || 36, { weight: 800, color: on || mer ? C.bg : c2, align: "center" });
      ctx.restore(); });
    if (o.tengah) o.tengah(ctx, cx, cy);
    ctx.restore();
  };

  // ---------- dinding lapisan pengaman ----------
  M.dinding = function (ctx, x, y, w, h, num, label, col, u, o = {}) {
    if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); const hh = h * eout(clamp(u));
    ctx.fillStyle = D.hexA(col, 0.16); ctx.fillRect(x, y + h - hh, w, hh); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(x, y + h - hh, w, hh);
    ctx.strokeStyle = D.hexA(col, 0.4); ctx.lineWidth = 2; for (let yy = y + h - 40; yy > y + h - hh; yy -= 40) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke();
      const off = ((y + h - yy) / 40) % 2 ? w / 2 : w / 4; ctx.beginPath(); ctx.moveTo(x + off, yy); ctx.lineTo(x + off, yy + 40); ctx.stroke(); }
    if (u > 0.5) { ctx.fillStyle = col; L.rr(ctx, x + w / 2 - 34, y - 40, 68, 52, 6); ctx.fill(); L.t(ctx, num, x + w / 2, y - 2, 36, { weight: 800, color: C.bg, align: "center" });
      if (label) { ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(-Math.PI / 2); L.t(ctx, label, 0, 14, o.ls || 40, { weight: 800, color: col, align: "center", fit: h - 30 }); ctx.restore(); } }
    ctx.restore();
  };

  // ---------- tokoh siluet berkepala bulat (tanpa wajah rinci) ----------
  M.tokoh = function (ctx, x, y, s, col, o = {}) { ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - s * 0.78, s * 0.17, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - s * 0.3, y); ctx.quadraticCurveTo(x - s * 0.32, y - s * 0.56, x, y - s * 0.57); ctx.quadraticCurveTo(x + s * 0.32, y - s * 0.56, x + s * 0.3, y); ctx.closePath(); ctx.fill();
    if (o.wajah) { ctx.fillStyle = C.bg; ctx.beginPath(); ctx.arc(x - s * 0.06, y - s * 0.8, s * 0.022, 0, TAU); ctx.arc(x + s * 0.06, y - s * 0.8, s * 0.022, 0, TAU); ctx.fill();
      ctx.strokeStyle = C.bg; ctx.lineWidth = s * 0.015; ctx.beginPath(); if (o.wajah === "kesal") { ctx.moveTo(x - s * 0.05, y - s * 0.71); ctx.lineTo(x + s * 0.05, y - s * 0.71); } else ctx.arc(x, y - s * 0.74, s * 0.05, 0.2, Math.PI - 0.2); ctx.stroke(); }
    ctx.restore(); };

  // ---------- jam pasir ----------
  M.jamPasir = function (ctx, x, y, s, t, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.floor(t / 2) % 2 ? 0 : eio((t % 2) / 0.5) * Math.PI);
    ctx.strokeStyle = col || C.ye; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-s * 0.35, -s * 0.5); ctx.lineTo(s * 0.35, -s * 0.5); ctx.lineTo(-s * 0.35, s * 0.5); ctx.lineTo(s * 0.35, s * 0.5); ctx.closePath(); ctx.stroke(); ctx.restore(); };

  // ---------- tangki kuota ----------
  M.tangki = function (ctx, x, y, w, h, isi, col, o = {}) { ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    ctx.fillStyle = C.p1; L.rr(ctx, x, y, w, h, 18); ctx.fill(); ctx.strokeStyle = C.ln2; ctx.lineWidth = 4; ctx.stroke();
    const hh = (h - 20) * clamp(isi); ctx.fillStyle = isi < 0.2 ? C.re : (col || C.cy); L.rr(ctx, x + 10, y + h - 10 - hh, w - 20, hh, 10); ctx.fill();
    for (let i = 1; i < 4; i++) { ctx.fillStyle = C.ln2; ctx.fillRect(x + w - 34, y + i * h / 4, 24, 4); }
    if (o.label) L.t(ctx, o.label, x + w / 2, y - 22, 36, { weight: 800, color: C.ink, align: "center" }); ctx.restore(); };

  // ---------- daftar centang ----------
  M.centang = function (ctx, x, y, s, col, u = 1) { if (u <= 0) return; ctx.save(); ctx.strokeStyle = col || C.gr; ctx.lineWidth = s * 0.16; ctx.lineCap = "round"; ctx.beginPath();
    const p = [[x - s * 0.4, y], [x - s * 0.1, y + s * 0.3], [x + s * 0.45, y - s * 0.35]]; ctx.moveTo(p[0][0], p[0][1]);
    const k = clamp(u * 2); ctx.lineTo(lerp(p[0][0], p[1][0], clamp(k)), lerp(p[0][1], p[1][1], clamp(k))); if (u > 0.5) ctx.lineTo(lerp(p[1][0], p[2][0], clamp(u * 2 - 1)), lerp(p[1][1], p[2][1], clamp(u * 2 - 1))); ctx.stroke(); ctx.restore(); };
  M.silang = function (ctx, x, y, s, col, u = 1) { if (u <= 0) return; ctx.save(); ctx.strokeStyle = col || C.re; ctx.lineWidth = s * 0.16; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x - s * 0.4, y - s * 0.4); ctx.lineTo(lerp(x - s * 0.4, x + s * 0.4, clamp(u * 2)), lerp(y - s * 0.4, y + s * 0.4, clamp(u * 2))); ctx.stroke();
    if (u > 0.5) { ctx.beginPath(); ctx.moveTo(x + s * 0.4, y - s * 0.4); ctx.lineTo(lerp(x + s * 0.4, x - s * 0.4, clamp(u * 2 - 1)), lerp(y - s * 0.4, y + s * 0.4, clamp(u * 2 - 1))); ctx.stroke(); } ctx.restore(); };

  // isi layar HP standar: notifikasi Duet pembuka
  M.layarNotif = (u, tek) => (ctx, x, y, w, h) => { M.notif(ctx, x + 14, y + h * 0.27, w - 28, "Claude", "Ada email dari klienmu yang belum dibalas sejak kemarin. Saya sudah membuatkan drafnya. Kirim sekarang?", { a: clamp(u * 2), dy: (1 - eout(clamp(u))) * -60, size: 27, tombol: ["Kirim", "Nanti"], tekan: tek }); };

  // Short vertikal: latar dasbor
  if (g.location && /\/short\//.test(g.location.pathname) && D.P) { D.P.bg0 = C.bg; D.P.bg1 = C.p1; D.P.amber = C.or; D.P.kotak = "rgba(28,27,26,0.94)"; D.P.panel = C.p1; D.P.violet = C.pu;
    D.ctaArt = function (ctx, x, y, t) { M.hp(ctx, x - 120, y - 230, 240, 440, t, { layar: M.layarNotif(1) }); }; }
})(typeof window !== "undefined" ? window : globalThis);
