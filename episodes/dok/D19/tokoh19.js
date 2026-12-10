/* D19 — tokoh dan panggung (semua digambar dengan kode, tokoh orisinal):
   - Raka: programmer pemula, rig garis (satu fungsi menggambar Raka di semua shot), hoodie merah, ekspresi + pose.
   - Robot agen: satu robot per peserta (warna antena = kelompok biaya), layar wajah berekspresi, ukuran sesuai ukuran model.
   - Kamar senja: dinding, jendela matahari terbenam + siluet kota, lampu meja, meja dalam perspektif. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, TAU = Math.PI * 2;
  const KULIT = "#E9B98E", RAMBUT = "#2B2420", HOODIE = "#D9473B", HOODIE2 = "#A8342B", CELANA = "#3A4152", GARIS = "#1A1512";

  // ---------- kamar senja ----------
  L.kamar = function (ctx, t, o = {}) {
    const W = 1920, H = 1080, sj = o.senja == null ? 1 : o.senja; // 0 = siang, 1 = senja, 2 = malam
    const dg = ctx.createLinearGradient(0, 0, 0, H);
    dg.addColorStop(0, sj > 1.5 ? "#1C1A2B" : "#3A2C3E"); dg.addColorStop(1, sj > 1.5 ? "#141320" : "#2A2030");
    ctx.fillStyle = dg; ctx.fillRect(0, 0, W, H);
    // jendela
    const wx = o.jx == null ? 1180 : o.jx, wy = 120, ww = 560, wh = 420;
    const lg = ctx.createLinearGradient(0, wy, 0, wy + wh);
    if (sj > 1.5) { lg.addColorStop(0, "#151a3a"); lg.addColorStop(1, "#3b2a55"); }
    else { lg.addColorStop(0, "#5B3E8C"); lg.addColorStop(0.55, "#E0795A"); lg.addColorStop(1, "#F6B66A"); }
    ctx.fillStyle = lg; ctx.fillRect(wx, wy, ww, wh);
    if (sj <= 1.5) { ctx.fillStyle = "rgba(255,214,140,0.9)"; ctx.beginPath(); ctx.arc(wx + ww * 0.68, wy + wh * 0.78, 52, 0, TAU); ctx.fill(); }
    else { ctx.fillStyle = "#F4F1E0"; ctx.beginPath(); ctx.arc(wx + ww * 0.75, wy + 90, 34, 0, TAU); ctx.fill(); }
    // siluet kota
    ctx.fillStyle = sj > 1.5 ? "#0E0F22" : "#3A2546"; let x = wx; let i = 0;
    while (x < wx + ww) { const bw = 40 + ((i * 37) % 50), bh = 70 + ((i * 53) % 150); ctx.fillRect(x, wy + wh - bh, bw, bh);
      if (sj > 0.5) { ctx.fillStyle = "rgba(255,210,120,0.55)"; for (let k = 0; k < 4; k++) if ((i + k) % 3 === 0) ctx.fillRect(x + 8 + (k % 2) * 16, wy + wh - bh + 14 + Math.floor(k / 2) * 22, 7, 9); ctx.fillStyle = sj > 1.5 ? "#0E0F22" : "#3A2546"; }
      x += bw + 6; i++; }
    ctx.strokeStyle = "#1A1418"; ctx.lineWidth = 16; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh / 2); ctx.lineTo(wx + ww, wy + wh / 2); ctx.stroke();
    // cahaya jendela di lantai
    ctx.save(); ctx.globalAlpha = sj > 1.5 ? 0.06 : 0.16; ctx.fillStyle = "#F6B66A"; ctx.beginPath(); ctx.moveTo(wx, wy + wh); ctx.lineTo(wx + ww, wy + wh); ctx.lineTo(wx + ww - 200, H); ctx.lineTo(wx - 420, H); ctx.fill(); ctx.restore();
    // lantai
    ctx.fillStyle = "#1E1820"; ctx.fillRect(0, 820, W, H - 820); ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(0, 820, W, 8);
    // poster
    if (o.poster !== false) { ctx.save(); ctx.translate(o.px == null ? 800 : o.px, 150); ctx.rotate(-0.03); ctx.fillStyle = "#E7DCC4"; ctx.fillRect(0, 0, 200, 270); ctx.fillStyle = C.merah; ctx.fillRect(18, 18, 164, 110);
      L.t(ctx, "{ }", 100, 95, 64, { mono: true, weight: 800, color: "#FFF5E6", align: "center" }); L.t(ctx, "TERUS", 100, 180, 34, { weight: 900, color: "#2A2026", align: "center" }); L.t(ctx, "NGODING", 100, 220, 34, { weight: 900, color: "#2A2026", align: "center" }); ctx.restore(); }
    // meja
    if (o.meja !== false) { const mx = o.mx == null ? 560 : o.mx, my = 700, mw = 900;
      ctx.fillStyle = "#5A3E2E"; ctx.beginPath(); ctx.moveTo(mx - 40, my); ctx.lineTo(mx + mw + 40, my); ctx.lineTo(mx + mw, my + 34); ctx.lineTo(mx, my + 34); ctx.fill();
      ctx.fillStyle = "#6E4C37"; ctx.fillRect(mx - 40, my - 16, mw + 80, 18); ctx.fillStyle = "#3E2A20"; ctx.fillRect(mx + 30, my + 34, 26, 300); ctx.fillRect(mx + mw - 56, my + 34, 26, 300);
      // lampu meja
      if (o.lampu !== false) { const lx = mx + mw - 90; ctx.fillStyle = "#2C2A30"; ctx.fillRect(lx - 40, my - 30, 80, 14); ctx.strokeStyle = "#2C2A30"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(lx, my - 24); ctx.lineTo(lx - 50, my - 190); ctx.lineTo(lx - 140, my - 210); ctx.stroke();
        ctx.fillStyle = "#E7B43C"; ctx.beginPath(); ctx.moveTo(lx - 190, my - 230); ctx.lineTo(lx - 100, my - 250); ctx.lineTo(lx - 80, my - 180); ctx.lineTo(lx - 200, my - 160); ctx.fill();
        const fl = 0.9 + 0.1 * Math.sin(t * 3); const rg = ctx.createRadialGradient(lx - 150, my - 160, 10, lx - 150, my - 100, 420);
        rg.addColorStop(0, `rgba(255,205,120,${0.35 * fl})`); rg.addColorStop(1, "rgba(255,205,120,0)"); ctx.fillStyle = rg; ctx.fillRect(lx - 600, my - 500, 900, 700); } }
  };

  // ---------- Raka ----------
  // pose: sudut dalam radian (0 = ke bawah). la/lb = lengan kiri atas/bawah, ra/rb = kanan, cond = condong badan, kep = miring kepala
  const POSE = {
    diam: { la: -0.15, lb: -0.08, ra: 0.15, rb: 0.08, cond: 0, kep: 0 },
    ketik: { la: 0.9, lb: 1.9, ra: -0.9, rb: -1.9, cond: 0.08, kep: 0.05 },
    tunjuk: { la: -0.15, lb: -0.08, ra: 2.0, rb: 2.3, cond: 0, kep: -0.06 },
    garuk: { la: -0.15, lb: -0.08, ra: 2.3, rb: -2.45, cond: -0.02, kep: 0.12 },
    angkat: { la: -2.5, lb: -2.9, ra: 2.5, rb: 2.9, cond: 0, kep: 0 },
    tepok: { la: -0.15, lb: -0.08, ra: -2.4, rb: -4.0, cond: 0.1, kep: 0.2 },
    tanya: { la: -1.1, lb: -2.4, ra: 1.1, rb: 2.4, cond: 0, kep: 0.1 },
    kipas: { la: -0.15, lb: -0.08, ra: 1.5, rb: 2.6, cond: 0.06, kep: -0.04 }
  };
  L.POSE = POSE;
  const campur = (a, b, u) => { const o = {}; for (const k in a) o[k] = lerp(a[k], b[k], u); return o; };
  L.poseDari = (p1, p2, u) => campur(typeof p1 === "string" ? POSE[p1] : p1, typeof p2 === "string" ? POSE[p2] : p2, eio(clamp(u)));
  function lengan(ctx, x, y, a1, a2, len) {
    const ex = x + Math.sin(a1) * len, ey = y + Math.cos(a1) * len, hx = ex + Math.sin(a2) * len * 0.95, hy = ey + Math.cos(a2) * len * 0.95;
    ctx.strokeStyle = HOODIE2; ctx.lineWidth = 22; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.fillStyle = KULIT; ctx.beginPath(); ctx.arc(hx, hy, 13, 0, TAU); ctx.fill(); return [hx, hy];
  }
  // o: pose (objek/nama), eks (senang|kaget|bingung|datar|panik|kesal|kagum|ngantuk), duduk (bool), arah (1 kanan / -1 kiri), bicara (0..1 gerak mulut)
  L.raka = function (ctx, x, y, s, t, o = {}) {
    const P = typeof o.pose === "string" ? POSE[o.pose] : (o.pose || POSE.diam), eks = o.eks || "datar", ar = o.arah || 1, a = o.a == null ? 1 : o.a;
    if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s * ar, s);
    const napas = Math.sin(t * 2.2) * 3, duduk = !!o.duduk, lompat = o.lompat || 0;
    ctx.translate(0, -lompat);
    if (duduk && o.kursi !== false) { ctx.fillStyle = "#2E2A33"; ctx.fillRect(-96, -14, 180, 22); ctx.fillRect(-104, -190, 22, 200); ctx.fillStyle = "#24212A"; ctx.fillRect(-80, 8, 16, 122); ctx.fillRect(56, 8, 16, 122); }
    // kaki
    ctx.strokeStyle = CELANA; ctx.lineWidth = 26; ctx.lineCap = "round"; ctx.beginPath();
    if (duduk) { ctx.moveTo(-22, -10); ctx.lineTo(60, -10); ctx.lineTo(62, 110); ctx.moveTo(22, -10); ctx.lineTo(95, -6); ctx.lineTo(98, 110); }
    else { ctx.moveTo(-18, 0); ctx.lineTo(-26, 150); ctx.moveTo(18, 0); ctx.lineTo(26, 150); }
    ctx.stroke(); ctx.fillStyle = "#EDEDED"; const kk = duduk ? [[62, 112], [98, 112]] : [[-26, 152], [26, 152]];
    kk.forEach(([kx, ky]) => { ctx.beginPath(); ctx.ellipse(kx + 10, ky, 24, 11, 0, 0, TAU); ctx.fill(); });
    // badan
    ctx.save(); ctx.rotate(P.cond); ctx.translate(0, napas * 0.3);
    ctx.fillStyle = HOODIE; ctx.beginPath(); ctx.moveTo(-52, -170); ctx.quadraticCurveTo(0, -190, 52, -170); ctx.lineTo(60, 6); ctx.quadraticCurveTo(0, 18, -60, 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = HOODIE2; ctx.fillRect(-30, -60, 60, 30); ctx.strokeStyle = "#F4E4D8"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-10, -170); ctx.lineTo(-12, -130); ctx.moveTo(10, -170); ctx.lineTo(12, -130); ctx.stroke();
    // lengan (kiri digambar dulu)
    const tg = o.tangan = {};
    tg.kiri = lengan(ctx, -46, -160, P.la, P.lb, 66);
    // kepala
    ctx.save(); ctx.translate(0, -215 + napas * 0.4); ctx.rotate(P.kep);
    ctx.fillStyle = KULIT; ctx.beginPath(); ctx.arc(0, 0, 58, 0, TAU); ctx.fill();
    ctx.fillStyle = RAMBUT; ctx.beginPath(); ctx.arc(0, -8, 60, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(30, -34, -10, -30); ctx.quadraticCurveTo(-40, -22, -58, -4); ctx.fill();
    // mata (kedip)
    const kedip = (t % 3.7) < 0.12 || eks === "ngantuk";
    ctx.fillStyle = GARIS; ctx.strokeStyle = GARIS; ctx.lineWidth = 5;
    const mata = (mx) => {
      if (eks === "kaget" || eks === "panik") { ctx.fillStyle = "#FFF"; ctx.beginPath(); ctx.arc(mx, 4, 13, 0, TAU); ctx.fill(); ctx.fillStyle = GARIS; ctx.beginPath(); ctx.arc(mx, 4, 5, 0, TAU); ctx.fill(); }
      else if (eks === "senang" || eks === "kagum") { ctx.beginPath(); ctx.arc(mx, 8, 9, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
      else if (kedip) { ctx.beginPath(); ctx.moveTo(mx - 9, 6); ctx.lineTo(mx + 9, 6); ctx.stroke(); }
      else { ctx.beginPath(); ctx.ellipse(mx, 4, 6, 8, 0, 0, TAU); ctx.fill(); }
    };
    mata(-4); mata(30);
    // alis
    ctx.lineWidth = 5; ctx.beginPath();
    if (eks === "kesal") { ctx.moveTo(-16, -16); ctx.lineTo(6, -10); ctx.moveTo(42, -16); ctx.lineTo(20, -10); }
    else if (eks === "bingung") { ctx.moveTo(-16, -14); ctx.lineTo(6, -18); ctx.moveTo(20, -10); ctx.lineTo(42, -14); }
    else if (eks === "kaget" || eks === "panik" || eks === "kagum") { ctx.moveTo(-16, -22); ctx.quadraticCurveTo(-5, -30, 6, -22); ctx.moveTo(20, -22); ctx.quadraticCurveTo(31, -30, 42, -22); }
    else { ctx.moveTo(-14, -14); ctx.lineTo(6, -14); ctx.moveTo(20, -14); ctx.lineTo(40, -14); }
    ctx.stroke();
    // mulut
    const bic = o.bicara ? (0.5 + 0.5 * Math.sin(t * 16)) * o.bicara : 0;
    ctx.lineWidth = 5; ctx.beginPath();
    if (eks === "senang") { ctx.fillStyle = "#7A2A22"; ctx.moveTo(-2, 26); ctx.quadraticCurveTo(14, 46 + bic * 6, 32, 26); ctx.closePath(); ctx.fill(); }
    else if (eks === "kaget" || eks === "kagum") { ctx.fillStyle = "#7A2A22"; ctx.ellipse(14, 34, 9, 12 + bic * 3, 0, 0, TAU); ctx.fill(); }
    else if (eks === "panik") { ctx.moveTo(-2, 34); for (let i = 0; i <= 6; i++) ctx.lineTo(-2 + i * 6, 34 + (i % 2 ? -5 : 5)); ctx.stroke(); }
    else if (eks === "kesal" || eks === "bingung") { ctx.moveTo(0, 36); ctx.quadraticCurveTo(14, 28, 30, 34); ctx.stroke(); }
    else { ctx.moveTo(2, 32); ctx.lineTo(28, 32 - bic * 2); if (bic > 0.2) { ctx.stroke(); ctx.beginPath(); ctx.fillStyle = "#7A2A22"; ctx.ellipse(15, 34, 9, 3 + bic * 7, 0, 0, TAU); ctx.fill(); } ctx.stroke(); }
    if (eks === "panik" || o.keringat) { const u = (t * 0.9) % 1; ctx.fillStyle = "#8FD3FF"; ctx.beginPath(); ctx.ellipse(-50, -10 + u * 40, 8, 12, 0, 0, TAU); ctx.fill(); }
    if (eks === "ngantuk") { L.t(ctx, "z", 70, -50 - ((t * 20) % 30), 30, { weight: 800, color: "#BFC6FF" }); }
    ctx.restore();
    tg.kanan = lengan(ctx, 46, -160, P.ra, P.rb + (o.pose === "kipas" ? Math.sin(t * 14) * 0.45 : 0), 66);
    ctx.restore(); ctx.restore();
  };

  // ---------- robot agen ----------
  // o: col (warna kelompok), eks (senang|fokus|keringat|bangga|pusing|tidur|error|bingung), nama, besar (skala badan), goyang
  L.robot = function (ctx, x, y, s, t, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const col = o.col || C.cloud, eks = o.eks || "senang";
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    const goy = (o.goyang == null ? 1 : o.goyang) * Math.sin(t * 2.4 + (o.fase || 0)) * 4, gemetar = eks === "keringat" || eks === "error" ? Math.sin(t * 40) * 2 : 0;
    ctx.translate(gemetar, goy - (o.lompat || 0));
    // bayangan
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.ellipse(0, 132 - goy, 70, 12, 0, 0, TAU); ctx.fill();
    // kaki roda
    ctx.fillStyle = "#2B2B33"; ctx.fillRect(-46, 96, 26, 30); ctx.fillRect(20, 96, 26, 30);
    // badan
    ctx.fillStyle = "#D9DCE3"; ctx.beginPath(); ctx.roundRect(-70, 10, 140, 92, 22); ctx.fill(); ctx.fillStyle = col; ctx.fillRect(-70, 52, 140, 14);
    if (o.label) { L.t(ctx, o.label, 0, 92, 20, { mono: true, weight: 800, color: "#2B2B33", align: "center", fit: 128 }); }
    // lengan
    ctx.strokeStyle = "#9AA0AD"; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.beginPath();
    const la = o.lengan || (eks === "bangga" ? "angkat" : "diam");
    if (la === "angkat") { ctx.moveTo(-70, 40); ctx.lineTo(-108, -10); ctx.moveTo(70, 40); ctx.lineTo(108, -10); }
    else if (la === "pegang") { ctx.moveTo(-70, 40); ctx.lineTo(-96, 64); ctx.moveTo(70, 40); ctx.lineTo(96, 64); }
    else { ctx.moveTo(-70, 40); ctx.lineTo(-92, 86); ctx.moveTo(70, 40); ctx.lineTo(92, 86); }
    ctx.stroke();
    // kepala layar
    ctx.fillStyle = "#C3C7D0"; ctx.beginPath(); ctx.roundRect(-84, -118, 168, 120, 26); ctx.fill();
    ctx.fillStyle = "#11141B"; ctx.beginPath(); ctx.roundRect(-70, -104, 140, 92, 16); ctx.fill();
    // antena
    ctx.strokeStyle = "#9AA0AD"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -118); ctx.lineTo(0, -150); ctx.stroke();
    const kel = eks === "error" ? (Math.sin(t * 12) > 0 ? C.gagal : "#5a1a16") : col;
    ctx.fillStyle = kel; ctx.beginPath(); ctx.arc(0, -156, 12, 0, TAU); ctx.fill();
    // wajah
    const fc = eks === "error" ? C.gagal : (o.wajah || "#7CF0C5"); ctx.fillStyle = fc; ctx.strokeStyle = fc; ctx.lineWidth = 7; ctx.lineCap = "round";
    const kd = (t + (o.fase || 0)) % 4.1 < 0.12;
    const m = (mx) => { ctx.beginPath();
      if (eks === "senang" || eks === "bangga") { ctx.arc(mx, -54, 13, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
      else if (eks === "pusing" || eks === "error") { ctx.moveTo(mx - 10, -68); ctx.lineTo(mx + 10, -48); ctx.moveTo(mx + 10, -68); ctx.lineTo(mx - 10, -48); ctx.stroke(); }
      else if (eks === "tidur") { ctx.moveTo(mx - 12, -56); ctx.lineTo(mx + 12, -56); ctx.stroke(); }
      else if (eks === "fokus") { ctx.fillRect(mx - 13, -62, 26, 9); }
      else if (kd) { ctx.moveTo(mx - 12, -58); ctx.lineTo(mx + 12, -58); ctx.stroke(); }
      else { ctx.beginPath(); ctx.roundRect(mx - 9, -70, 18, 26, 8); ctx.fill(); } };
    m(-30); m(30);
    ctx.beginPath();
    if (eks === "senang" || eks === "bangga") { ctx.arc(0, -36, 18, 0.2, Math.PI - 0.2); ctx.stroke(); }
    else if (eks === "keringat" || eks === "bingung") { ctx.moveTo(-18, -30); for (let i = 1; i <= 6; i++) ctx.lineTo(-18 + i * 6, -30 + (i % 2 ? -5 : 5)); ctx.stroke(); }
    else if (eks === "error") { ctx.arc(0, -24, 14, Math.PI + 0.3, -0.3); ctx.stroke(); }
    else if (eks === "tidur") { ctx.arc(0, -32, 6, 0, TAU); ctx.stroke(); }
    else { ctx.moveTo(-14, -32); ctx.lineTo(14, -32); ctx.stroke(); }
    if (eks === "keringat") { const u = (t * 1.2 + (o.fase || 0)) % 1; ctx.fillStyle = "#8FD3FF"; ctx.beginPath(); ctx.ellipse(-92, -90 + u * 50, 9, 13, 0, 0, TAU); ctx.fill(); }
    if (eks === "tidur") { L.t(ctx, "Z", 92, -120 - ((t * 24) % 30), 34, { weight: 900, color: "#BFC6FF" }); }
    if (eks === "bangga") { for (let i = 0; i < 5; i++) { const an = t * 1.5 + i * 1.256, r = 120 + 8 * Math.sin(t * 4 + i); ctx.fillStyle = C.kuning; ctx.save(); ctx.translate(Math.cos(an) * r, -60 + Math.sin(an) * r * 0.5); ctx.rotate(an); ctx.fillRect(-6, -6, 12, 12); ctx.restore(); } }
    ctx.restore();
    if (o.nama) L.t(ctx, o.nama, x, y + 172 * s, Math.max(20, 26 * s), { mono: true, weight: 700, color: C.inkG, align: "center", a: a, fit: 300 });
  };

  // gelembung bicara bergaya komik dengan ekor ke (tx,ty)
  L.ucap = function (ctx, s, x, y, w, tx, ty, l, t0, o = {}) {
    const p = L.pop(l, t0); if (p.a <= 0) return; const sz = o.size || 38, ls = L.wrap(ctx, s, sz, w - 60, { weight: 700 }), h = ls.length * sz * 1.3 + 46;
    ctx.save(); ctx.globalAlpha *= p.a; const sc = lerp(0.6, 1, p.sp); ctx.translate(x + w / 2, y + h / 2); ctx.scale(sc, sc); ctx.translate(-x - w / 2, -y - h / 2);
    ctx.fillStyle = o.bg || "#FFFDF5"; ctx.strokeStyle = "#1A1512"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.fill(); ctx.stroke();
    const bx = clamp(tx, x + 60, x + w - 60), by = ty < y ? y : y + h; ctx.beginPath(); ctx.moveTo(bx - 22, by); ctx.lineTo(tx, ty); ctx.lineTo(bx + 22, by); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = o.bg || "#FFFDF5"; ctx.fillRect(bx - 18, by - (ty < y ? -1 : 4), 36, 5);
    ls.forEach((ln, i) => L.t(ctx, ln, x + 30, y + 30 + sz + i * sz * 1.3 - sz * 0.2, sz, { weight: 700, color: o.col || "#1A1512" }));
    ctx.restore();
  };
  // efek garis kejut/aksi di sekitar titik
  L.kejut = function (ctx, x, y, r, l, t0, col) { const u = clamp((l - t0) / 0.35); if (u <= 0 || u >= 1) return; ctx.save(); ctx.strokeStyle = col || C.kuning; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.globalAlpha *= 1 - u;
    for (let i = 0; i < 8; i++) { const an = i * TAU / 8 + 0.2, r1 = r * (0.6 + u * 0.6), r2 = r * (0.9 + u * 0.8); ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r1, y + Math.sin(an) * r1); ctx.lineTo(x + Math.cos(an) * r2, y + Math.sin(an) * r2); ctx.stroke(); } ctx.restore(); };
  // asap
  L.asap = function (ctx, x, y, t, n = 6, sk = 1) { ctx.save(); for (let i = 0; i < n; i++) { const u = (t * 0.5 + i / n) % 1; ctx.fillStyle = `rgba(120,120,130,${0.5 * (1 - u)})`; ctx.beginPath(); ctx.arc(x + Math.sin(u * 6 + i) * 30 * sk, y - u * 260 * sk, (20 + u * 50) * sk, 0, TAU); ctx.fill(); } ctx.restore(); };
})(typeof window !== "undefined" ? window : globalThis);
