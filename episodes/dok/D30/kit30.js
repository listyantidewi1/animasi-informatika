/* D30 — "Meja redaksi cek fakta": perangkat gambar baru khusus video "Benarkah Claude diam-diam dibuat lebih bodoh?".
   Dunia: meja kayu walnut dilihat dari atas pada malam hari, lingkaran cahaya lampu meja, kertas cetakan, kartu cuitan generik
   (tanpa logo platform, akun pribadi tanpa nama), stabilo, kaca pembesar, stempel karet empat warna (BENAR, SEBAGIAN BENAR,
   DILEBIH-LEBIHKAN, DIPELINTIR), map manila untuk kartu bab, dan dapur warung bakso untuk analogi compute multiplier.
   Hanya helper teks (t, wrap, ramp, pop) yang diambil dari ../D19/kit19.js; semua bentuk dan gaya baru. Tanpa logo merek.
   Zona isi aman: x 110..1810, y 130..880. */
(function (g) {
  const K = g.Kiko, D = K.dok, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const SANS = L19.SANS, MONO = L19.MONO, SERIF = "'DejaVu Serif', Georgia, serif";
  const C = {
    kayu0: "#2A1C14", kayu1: "#3D2A1E", kayu2: "#55392A", serat: "rgba(255,220,180,0.05)", lampu: "#FFE3A8",
    kertas: "#F6F1E6", kertas2: "#E7DFCD", kertas3: "#CFC4AE", tinta: "#1E2230", tinta2: "#5B5E6B",
    benar: "#2F9E6B", sebagian: "#D99A1E", lebih: "#E0662E", pelintir: "#B8336A",
    biru: "#3E8ED0", biru2: "#9CC8EE", krem: "#F7F0E3", krem2: "#C9BBA4", stabilo: "rgba(255,226,64,0.55)", stabiloPink: "rgba(255,120,170,0.45)",
    panel: "rgba(24,17,12,0.9)", garis: "rgba(247,240,227,0.2)"
  };
  const L = K.d30 = { C, SANS, MONO, SERIF };
  const ramp = L.ramp = L19.ramp, pop = L.pop = L19.pop;
  const t = L.t = (ctx, s, x, y, size, o = {}) => L19.t(ctx, s, x, y, size, Object.assign({ color: C.krem }, o));
  L.wrap = L19.wrap;
  L.para = function (ctx, s, x, y, size, maxW, o = {}) { const ls = L19.wrap(ctx, s, size, maxW, o), lh = size * (o.lh || 1.32);
    ls.forEach((ln, i) => t(ctx, ln, x, y + i * lh, size, o)); return ls.length * lh; };
  L.at = (b, s, d) => { let v; try { v = D.at(b, s); } catch (e) { v = null; } return v == null || isNaN(v) ? d : v; };
  L.reg = (seg, S) => { K.SCENES["d30_b" + seg] = function (ctx, b, l, tt, TL) { D.vig = 0.42; const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.latar(ctx, tt); }; };
  L.STEMPEL = { benar: ["BENAR", C.benar], sebagian: ["SEBAGIAN BENAR", C.sebagian], lebih: ["DILEBIH-LEBIHKAN", C.lebih], pelintir: ["DIPELINTIR", C.pelintir] };

  // ---------- latar: meja walnut, serat kayu, lingkaran lampu, kertas samar di tepi ----------
  const SERAT = (() => { let a = 30; const r = () => (a = (a * 16807) % 2147483647) / 2147483647; return Array.from({ length: 70 }, () => [r() * HH, r() * 40 + 8, r() * 6.28, r() * 0.6 + 0.4]); })();
  const TEPI = [[-60, 120, -0.18, 360, 470], [1650, -60, 0.12, 380, 300], [1700, 820, -0.08, 300, 360], [-80, 860, 0.1, 340, 260]];
  L.latar = function (ctx, tt, o = {}) {
    ctx.fillStyle = C.kayu1; ctx.fillRect(-40, -40, W + 80, HH + 80);
    ctx.lineWidth = 2; SERAT.forEach(([y, amp, ph, k]) => { ctx.strokeStyle = `rgba(255,220,180,${0.025 * k})`; ctx.beginPath();
      for (let x = -40; x <= W + 40; x += 40) { const yy = y + Math.sin(x / 260 + ph) * amp * 0.4 + Math.sin(x / 90 + ph * 2) * 3; x === -40 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); });
    ctx.fillStyle = "rgba(0,0,0,0.18)"; for (let i = 0; i < 9; i++) ctx.fillRect(-40, i * 130 + 60, W + 80, 2);
    if (o.tepi !== false) TEPI.forEach(([x, y, r, w, h], i) => { ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(r); ctx.globalAlpha *= 0.55;
      ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(-w / 2 + 10, -h / 2 + 12, w, h); ctx.fillStyle = i % 2 ? C.kertas2 : C.kertas3; ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.fillStyle = "rgba(30,34,48,0.18)"; for (let k = 0; k < 9; k++) ctx.fillRect(-w / 2 + 28, -h / 2 + 40 + k * 26, w * (0.5 + ((k * 37 + i * 11) % 40) / 100), 8); ctx.restore(); });
    // cincin bekas gelas kopi
    if (o.kopi !== false) { ctx.strokeStyle = "rgba(90,55,30,0.35)"; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(1700, 190, 62, 0.3, 5.6); ctx.stroke(); }
    // lingkaran cahaya lampu meja
    const lx = o.lx == null ? 960 : o.lx, ly = o.ly == null ? 500 : o.ly, gr = ctx.createRadialGradient(lx, ly, 60, lx, ly, 1050);
    gr.addColorStop(0, `rgba(255,227,168,${o.terang == null ? 0.2 : o.terang})`); gr.addColorStop(0.55, "rgba(255,227,168,0.05)"); gr.addColorStop(1, "rgba(0,0,0,0.42)");
    ctx.fillStyle = gr; ctx.fillRect(-40, -40, W + 80, HH + 80);
    if (o.gelap) { ctx.fillStyle = `rgba(10,7,5,${o.gelap})`; ctx.fillRect(-40, -40, W + 80, HH + 80); }
  };

  // ---------- kertas: lembaran dengan bayangan, dipanggil dengan isi(x,y,w,h) ----------
  L.kertas = function (ctx, x, y, w, h, o = {}, isi) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x + w / 2, y + h / 2 + (o.dy || 0)); ctx.rotate(o.rot || 0);
    ctx.fillStyle = "rgba(0,0,0,0.38)"; ctx.fillRect(-w / 2 + 14, -h / 2 + 16, w, h);
    ctx.fillStyle = o.warna || C.kertas; ctx.fillRect(-w / 2, -h / 2, w, h);
    if (o.lipat) { ctx.fillStyle = C.kertas3; ctx.beginPath(); ctx.moveTo(w / 2 - 50, -h / 2); ctx.lineTo(w / 2, -h / 2 + 50); ctx.lineTo(w / 2 - 50, -h / 2 + 50); ctx.closePath(); ctx.fill(); }
    if (o.selotip) { ctx.fillStyle = "rgba(240,232,200,0.75)"; ctx.save(); ctx.translate(0, -h / 2); ctx.rotate(-0.04); ctx.fillRect(-70, -18, 140, 36); ctx.restore(); }
    if (isi) isi(-w / 2, -h / 2, w, h);
    ctx.restore();
  };
  L.kertasMasuk = (l, t0, d = 0.55) => { const u = eout(clamp((l - t0) / d)); return { a: clamp((l - t0) / (d * 0.5)), dy: (1 - u) * 60 }; };

  // ---------- kartu cuitan generik (tanpa logo); o.nama, o.ket, o.teks, o.angka, o.aksen, o.foto ("marah"|"senyum"|"resmi") ----------
  L.cuit = function (ctx, x, y, w, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return 0; const sz = o.size || 38, pad = 40;
    ctx.save(); ctx.font = `500 ${sz}px ${SANS}`; const lines = L19.wrap(ctx, o.teks || "", sz, w - pad * 2, { weight: 500 });
    const h = 150 + lines.length * sz * 1.34 + (o.angka ? 80 : 30);
    ctx.restore();
    L.kertas(ctx, x, y, w, h, { a, rot: o.rot || 0, dy: o.dy || 0, warna: "#FBFAF7" }, (x0, y0) => {
      ctx.fillStyle = o.aksen || C.biru; ctx.fillRect(x0, y0, 12, h);
      // avatar abstrak
      ctx.fillStyle = o.aksen || C.biru; ctx.beginPath(); ctx.arc(x0 + pad + 38, y0 + 70, 38, 0, TAU); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.beginPath(); ctx.arc(x0 + pad + 38, y0 + 60, 13, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(x0 + pad + 38, y0 + 92, 22, 13, 0, Math.PI, 0); ctx.fill();
      t(ctx, o.nama || "Akun", x0 + pad + 96, y0 + 62, 32, { weight: 800, color: C.tinta, fit: w - 200 });
      if (o.ket) t(ctx, o.ket, x0 + pad + 96, y0 + 100, 24, { weight: 500, color: C.tinta2, fit: w - 200 });
      lines.forEach((ln, i) => t(ctx, ln, x0 + pad, y0 + 170 + i * sz * 1.34, sz, { weight: 500, color: C.tinta }));
      if (o.stabilo) o.stabilo.forEach(([i, u, col]) => { if (u <= 0 || !lines[i]) return; ctx.font = `500 ${sz}px ${SANS}`; const lw = ctx.measureText(lines[i]).width;
        ctx.fillStyle = col || C.stabilo; ctx.fillRect(x0 + pad - 6, y0 + 170 + i * sz * 1.34 - sz * 0.9, (lw + 12) * u, sz * 1.15); });
      if (o.angka) { const yy = y0 + h - 40; ctx.fillStyle = "rgba(30,34,48,0.12)"; ctx.fillRect(x0 + pad, yy - 46, w - pad * 2, 2);
        t(ctx, o.angka, x0 + pad, yy, 28, { weight: 700, color: C.tinta2 }); }
    });
    return h;
  };

  // ---------- stempel karet: (x,y) pusat; p = waktu sejak dicap (detik); jejak tinta + guncang ----------
  L.stempel = function (ctx, kunci, x, y, p, o = {}) {
    if (p <= 0) return; const [s, col] = L.STEMPEL[kunci] || [kunci, o.col || C.pelintir], sz = o.size || 64;
    const u = clamp(p / 0.22), sc = p < 0.22 ? lerp(1.9, 1, eio(u)) : 1 + 0.06 * Math.exp(-(p - 0.22) * 9) * Math.sin((p - 0.22) * 40);
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot == null ? -0.12 : o.rot); ctx.scale(sc, sc); ctx.globalAlpha *= p < 0.22 ? u * 0.9 : 0.92 * (o.a == null ? 1 : o.a);
    ctx.font = `900 ${sz}px ${SANS}`; ctx.letterSpacing = "4px"; const w = ctx.measureText(s).width + sz * 1.1, h = sz * 1.75; ctx.letterSpacing = "0px";
    ctx.strokeStyle = col; ctx.lineWidth = sz * 0.11; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 14); ctx.stroke();
    ctx.lineWidth = sz * 0.04; ctx.beginPath(); ctx.roundRect(-w / 2 + sz * 0.17, -h / 2 + sz * 0.17, w - sz * 0.34, h - sz * 0.34, 8); ctx.stroke();
    t(ctx, s, 0, sz * 0.36, sz, { weight: 900, color: col, align: "center", ls: 4 });
    // tekstur tinta pudar
    ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,0.35)";
    for (let i = 0; i < 26; i++) { const px = ((i * 97) % 100 / 100 - 0.5) * w, py = ((i * 53) % 100 / 100 - 0.5) * h; ctx.beginPath(); ctx.arc(px, py, 2 + (i % 4), 0, TAU); ctx.fill(); }
    ctx.restore();
  };
  // gagang stempel turun lalu naik (dipakai sebelum jejak muncul); p dalam detik relatif terhadap saat cap
  L.gagang = function (ctx, x, y, p, col) { if (p < -0.5 || p > 0.6) return; const u = p < 0 ? eio((p + 0.5) / 0.5) : 1 - eio(p / 0.6), yy = y - 260 * (1 - u);
    ctx.save(); ctx.globalAlpha *= p < 0 ? 1 : 1 - clamp(p / 0.6); ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.ellipse(x, y + 10, 120 * u + 40, 26 * u + 8, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#6B4A33"; ctx.beginPath(); ctx.roundRect(x - 34, yy - 210, 68, 150, 30); ctx.fill(); ctx.fillStyle = "#8A6142"; ctx.beginPath(); ctx.ellipse(x, yy - 210, 44, 30, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#2D2520"; ctx.fillRect(x - 130, yy - 64, 260, 44); ctx.fillStyle = col || C.pelintir; ctx.fillRect(x - 124, yy - 22, 248, 16); ctx.restore(); };

  // ---------- kaca pembesar ----------
  L.kaca = function (ctx, x, y, r, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot || 0.7);
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(r * 0.9 + 8, -16 + 10, r * 1.2, 32);
    ctx.fillStyle = "#3B2A20"; ctx.beginPath(); ctx.roundRect(r * 0.92, -18, r * 1.2, 36, 14); ctx.fill();
    ctx.fillStyle = "rgba(200,230,255,0.16)"; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = "#B8A27A"; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, r * 0.75, 3.6, 4.4); ctx.stroke(); ctx.restore(); };

  // ---------- judul adegan: pita kertas yang ditempel selotip ----------
  L.judul = function (ctx, s, l, t0, o = {}) { const u = ramp(l, t0, 0.5); if (u <= 0) return; const sz = o.size || 56, x = o.x || 130, y = o.y || 170;
    ctx.save(); ctx.globalAlpha *= u; ctx.font = `800 ${sz}px ${SANS}`; const w = Math.min(o.maxW || 1660, ctx.measureText(s).width + 70), h = sz * 1.6;
    ctx.translate(x, y + (1 - u) * -20); ctx.rotate(o.rot == null ? -0.012 : o.rot);
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(8, -h + 22, w, h); ctx.fillStyle = C.kertas; ctx.fillRect(0, -h + 14, w, h);
    ctx.fillStyle = o.aksen || C.pelintir; ctx.fillRect(0, -h + 14, 10, h);
    ctx.fillStyle = "rgba(240,232,200,0.8)"; ctx.fillRect(w - 60, -h, 90, 34);
    t(ctx, s, 34, -h / 2 + 14 + sz * 0.36, sz, { weight: 800, color: C.tinta, fit: w - 60 });
    if (o.kecil) t(ctx, o.kecil, 4, -h - 8, 28, { mono: true, weight: 700, color: o.aksenKecil || C.lampu, ls: 2 });
    ctx.restore(); };
  // label sumber: kertas kecil dengan penjepit, kiri bawah
  L.sumber = (ctx, s, a = 1) => D.post(c => { if (a <= 0.01) return; c.save(); c.globalAlpha *= a; c.font = `500 27px ${MONO}`; const w = c.measureText("Sumber: " + s).width + 40;
    c.fillStyle = "rgba(0,0,0,0.4)"; c.fillRect(118, 838, w, 50); c.fillStyle = "#EFE7D6"; c.fillRect(110, 830, w, 50);
    c.fillStyle = "#8F9AA6"; c.fillRect(126, 818, 22, 30); c.fillStyle = "#5E6873"; c.fillRect(130, 822, 14, 22);
    L19.t(c, "Sumber: " + s, 160, 865, 27, { mono: true, weight: 500, color: C.tinta2 }); c.restore(); });
  // catatan tempel (post-it) dengan teks; (x,y) kiri atas
  L.tempel = function (ctx, s, x, y, w, l, t0, o = {}) { const p = pop(l, t0); if (p.a <= 0) return; const sz = o.size || 36;
    ctx.save(); ctx.globalAlpha *= p.a; ctx.font = `700 ${sz}px ${SANS}`; const ls = L19.wrap(ctx, s, sz, w - 50, { weight: 700 }), h = ls.length * sz * 1.3 + 50;
    ctx.translate(x + w / 2, y + h / 2); ctx.rotate(o.rot == null ? 0.02 : o.rot); ctx.scale(lerp(0.85, 1, p.sp), lerp(0.85, 1, p.sp));
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(-w / 2 + 8, -h / 2 + 10, w, h); ctx.fillStyle = o.warna || "#FFE27A"; ctx.fillRect(-w / 2, -h / 2, w, h);
    ls.forEach((ln, i) => t(ctx, ln, -w / 2 + 25, -h / 2 + 25 + sz * 0.95 + i * sz * 1.3, sz, { weight: 700, color: C.tinta }));
    ctx.restore(); };
  // lencana pil
  L.pil = function (ctx, s, x, y, col, l, t0, o = {}) { const p = pop(l, t0); if (p.a <= 0) return; const sz = o.size || 34;
    ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); ctx.scale(lerp(1.25, 1, p.sp), lerp(1.25, 1, p.sp)); ctx.font = `800 ${sz}px ${SANS}`;
    const w = ctx.measureText(s).width + sz * 1.3, h = sz * 1.75; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
    t(ctx, s, 0, sz * 0.36, sz, { weight: 800, color: o.ink || "#FFFFFF", align: "center" }); ctx.restore(); };

  // ---------- jendela chat generik (bukan aplikasi bermerek) ----------
  L.chat = function (ctx, x, y, w, h, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.beginPath(); ctx.roundRect(x + 12, y + 14, w, h, 24); ctx.fill();
    ctx.fillStyle = "#1C1F27"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 24); ctx.fill();
    ctx.fillStyle = "#272B35"; ctx.beginPath(); ctx.roundRect(x, y, w, 64, [24, 24, 0, 0]); ctx.fill();
    ["#E0664F", "#E0B34F", "#5FB86A"].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 36 + i * 30, y + 32, 9, 0, TAU); ctx.fill(); });
    t(ctx, o.judul || "Asisten AI", x + w / 2, y + 42, 26, { weight: 700, color: "#C8CCD6", align: "center" });
    if (o.isi) o.isi(x, y + 64, w, h - 64); ctx.restore(); };
  L.gelembung = function (ctx, s, x, y, w, kanan, l, t0, o = {}) { const p = pop(l, t0); if (p.a <= 0) return 0; const sz = o.size || 30;
    ctx.save(); ctx.globalAlpha *= p.a; ctx.font = `500 ${sz}px ${SANS}`; const ls = L19.wrap(ctx, s, sz, w - 50, { weight: 500 }), h = ls.length * sz * 1.3 + 34;
    const bx = kanan ? x - w : x; ctx.translate(0, (1 - p.sp) * 16);
    ctx.fillStyle = o.warna || (kanan ? "#3E6FD0" : "#323743"); ctx.beginPath(); ctx.roundRect(bx, y, w, h, 20); ctx.fill();
    ls.forEach((ln, i) => t(ctx, ln, bx + 25, y + 17 + sz * 0.95 + i * sz * 1.3, sz, { weight: 500, color: "#F1F3F8" })); ctx.restore(); return h; };

  // ---------- dapur warung bakso ----------
  L.kompor = function (ctx, x, y, s, tt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.beginPath(); ctx.ellipse(0, 8, 130, 18, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#4A4F57"; ctx.fillRect(-120, -40, 240, 48); ctx.fillStyle = "#2E3238"; ctx.fillRect(-120, -48, 240, 12);
    ctx.fillStyle = "#1E2126"; [[-70, -18], [70, -18]].forEach(([kx, ky]) => { ctx.beginPath(); ctx.arc(kx, ky, 10, 0, TAU); ctx.fill(); });
    for (let i = 0; i < 9; i++) { const ph = i / 9 * TAU, f = 1 + 0.25 * Math.sin(tt * 18 + i * 1.7); ctx.fillStyle = i % 2 ? "#5FA8FF" : "#FFB14E";
      ctx.beginPath(); ctx.ellipse(Math.cos(ph) * 40, -56 - 6 * f, 7, 16 * f, 0, 0, TAU); ctx.fill(); }
    // panci
    ctx.fillStyle = "#9AA3AD"; ctx.beginPath(); ctx.roundRect(-92, -190, 184, 124, [0, 0, 18, 18]); ctx.fill();
    ctx.fillStyle = "#C3CBD3"; ctx.fillRect(-104, -200, 208, 18); ctx.fillStyle = "#6E767F"; ctx.fillRect(-140, -176, 40, 14); ctx.fillRect(100, -176, 40, 14);
    ctx.fillStyle = "rgba(255,255,255,0.35)"; for (let i = 0; i < 4; i++) { const v = (tt * 0.5 + i / 4) % 1; ctx.globalAlpha *= 1 - v; ctx.beginPath(); ctx.arc(-40 + i * 26 + Math.sin(tt * 2 + i) * 10, -220 - v * 120, 14 + v * 18, 0, TAU); ctx.fill(); ctx.globalAlpha /= Math.max(0.05, 1 - v); }
    ctx.restore(); };
  L.mangkuk = function (ctx, x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.ellipse(0, 6, 60, 10, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#C2462F"; ctx.beginPath(); ctx.ellipse(0, -40, 58, 14, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#F3EFE8"; ctx.beginPath(); ctx.moveTo(-58, -40); ctx.quadraticCurveTo(-50, 4, 0, 4); ctx.quadraticCurveTo(50, 4, 58, -40); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#C2462F"; ctx.fillRect(-46, -26, 92, 6);
    ctx.fillStyle = "#8C6A4E"; [[-20, -46], [6, -50], [26, -44], [-4, -40]].forEach(([bx, by]) => { ctx.beginPath(); ctx.arc(bx, by, 13, 0, TAU); ctx.fill(); });
    ctx.restore(); };
  L.chip = function (ctx, x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    if (o.glow) D.glow(ctx, 0, 0, 120, o.glow, 0.5);
    ctx.strokeStyle = "#C8A24A"; ctx.lineWidth = 6; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 18, -64); ctx.lineTo(i * 18, -44); ctx.moveTo(i * 18, 44); ctx.lineTo(i * 18, 64);
      ctx.moveTo(-64, i * 18); ctx.lineTo(-44, i * 18); ctx.moveTo(44, i * 18); ctx.lineTo(64, i * 18); ctx.stroke(); }
    ctx.fillStyle = "#23272E"; ctx.beginPath(); ctx.roundRect(-46, -46, 92, 92, 8); ctx.fill(); ctx.fillStyle = "#353B45"; ctx.beginPath(); ctx.roundRect(-30, -30, 60, 60, 4); ctx.fill();
    ctx.restore(); };
  L.resep = function (ctx, x, y, w, h, judul, baris, o = {}) { L.kertas(ctx, x, y, w, h, { a: o.a, rot: o.rot || 0.04, dy: o.dy, warna: "#FFF7E2", selotip: true }, (x0, y0) => {
      t(ctx, judul, x0 + w / 2, y0 + 64, 38, { weight: 900, color: "#8A3B1E", align: "center", fit: w - 40 });
      ctx.strokeStyle = "rgba(138,59,30,0.4)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + 30, y0 + 86); ctx.lineTo(x0 + w - 30, y0 + 86); ctx.stroke();
      const bs = o.size || 28; (baris || []).forEach((s, i) => t(ctx, s, x0 + 36, y0 + 106 + bs * 1.1 + i * bs * 1.5, bs, { weight: 600, color: C.tinta, fit: w - 60 })); }); };

  // ---------- tokoh generik (tanpa wajah rinci): murid, guru, programmer, peneliti ----------
  L.orang = function (ctx, x, y, s, col, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    if (o.glow) D.glow(ctx, 0, -110, 150, o.glow, 0.45);
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.ellipse(0, 4, 70, 12, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-58, -120, 116, 124, [50, 50, 10, 10]); ctx.fill();
    ctx.fillStyle = "#E9C9A8"; ctx.beginPath(); ctx.arc(0, -160, 40, 0, TAU); ctx.fill();
    ctx.fillStyle = "#2A2018"; ctx.beginPath(); ctx.arc(0, -170, 41, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
    if (o.alat === "laptop") { ctx.fillStyle = "#C9CED6"; ctx.fillRect(-50, -72, 100, 8); ctx.fillStyle = "#3A404A"; ctx.beginPath(); ctx.moveTo(-44, -72); ctx.lineTo(-36, -128); ctx.lineTo(36, -128); ctx.lineTo(44, -72); ctx.closePath(); ctx.fill(); }
    if (o.alat === "buku") { ctx.fillStyle = "#3E8ED0"; ctx.fillRect(-40, -96, 80, 54); ctx.fillStyle = "#FFFFFF"; ctx.fillRect(-2, -96, 4, 54); }
    if (o.alat === "kapur") { ctx.fillStyle = "#2F4A3A"; ctx.fillRect(66, -200, 90, 70); ctx.strokeStyle = "#E8E4D8"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(80, -170); ctx.lineTo(140, -170); ctx.moveTo(80, -150); ctx.lineTo(120, -150); ctx.stroke(); }
    if (o.alat === "tabung") { ctx.fillStyle = "rgba(120,210,255,0.8)"; ctx.fillRect(-14, -110, 28, 60); ctx.fillStyle = "#DDE6EE"; ctx.fillRect(-18, -116, 36, 8); }
    if (o.label) t(ctx, o.label, 0, 56, 30, { weight: 800, color: o.labelCol || C.krem, align: "center" });
    ctx.restore(); };

  // ---------- kotak model (untuk alur blokir) ----------
  L.model = function (ctx, x, y, w, h, s, col, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    if (o.glow) D.glow(ctx, x + w / 2, y + h / 2, w * 0.7, col, 0.4);
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.beginPath(); ctx.roundRect(x + 10, y + 12, w, h, 18); ctx.fill();
    ctx.fillStyle = "#1F232C"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.stroke();
    t(ctx, s, x + w / 2, y + h / 2 + 14, o.size || 38, { weight: 800, color: C.krem, align: "center", fit: w - 30 });
    if (o.ket) t(ctx, o.ket, x + w / 2, y + h + 46, 30, { weight: 700, color: col, align: "center", fit: w + 60 });
    ctx.restore(); };
  L.panah = function (ctx, x0, y0, x1, y1, col, u, o = {}) { if (u <= 0) return; const x = lerp(x0, x1, u), y = lerp(y0, y1, u), ang = Math.atan2(y1 - y0, x1 - x0);
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = o.lw || 8; ctx.lineCap = "round"; if (o.putus) ctx.setLineDash([18, 14]);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - Math.cos(ang) * 16, y - Math.sin(ang) * 16); ctx.stroke(); ctx.setLineDash([]);
    ctx.translate(x, y); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(-24, -16); ctx.lineTo(-24, 16); ctx.closePath(); ctx.fill(); ctx.restore(); };
})(typeof window !== "undefined" ? window : globalThis);
