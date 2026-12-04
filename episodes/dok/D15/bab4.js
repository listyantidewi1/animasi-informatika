/* D15 bab 4 — Software seperti aluminium: logam termahal (kisah sendok Napoleon III, belum terbukti), paling banyak di kerak bumi,
   1886 elektrolisis (Hall & Héroult), harga 12 -> 0,30 dolar/pon, aluminium di mana-mana, perajin hilang, foil tersobek. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d15, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, TAU = Math.PI * 2;
  const S = {};

  function sendok(ctx, x, y, s, col, t, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.fillStyle = col === "perak" ? L.isiPerak(ctx, -20, -80, 20, 80, t) : col; ctx.beginPath(); ctx.ellipse(0, -60, 26, 38, 0, 0, TAU); ctx.fill(); ctx.fillRect(-6, -26, 12, 120); ctx.restore(); }

  S.b4_1 = function (ctx, b, l, t) {
    const tAlu = L.at(b, "aluminium");
    L.latar(ctx, t);
    L.gulungan(ctx, 960, 260, 1200, t, { r: 60, julur: 0, a: ramp(l, 0.1, 0.6) });
    const u = eout(ramp(l, 0.6, 1.6)); if (u > 0) L.foil(ctx, 960, 320 + 230 * u, 1100, 460 * u + 2, t, { seed: 41, kerut: 22 });
    const p = L.pop(l, tAlu - 0.2); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; const s = lerp(0.8, 1, p.sp); ctx.translate(960, 560); ctx.scale(s, s);
      ctx.fillStyle = "rgba(18,20,23,0.82)"; ctx.fillRect(-190, -190, 380, 380); ctx.strokeStyle = C.p3; ctx.lineWidth = 4; ctx.strokeRect(-190, -190, 380, 380);
      L.t(ctx, "13", -160, -130, 44, { mono: true, weight: 700, color: C.p2 }); L.t(ctx, "Al", 0, 60, 190, { weight: 800, color: C.p4, align: "center" });
      L.t(ctx, "Aluminium", 0, 150, 44, { weight: 700, color: C.p2, align: "center" }); ctx.restore(); }
  };

  S.b4_2 = function (ctx, b, l, t) {
    const tPer = L.at(b, "lebih mahal daripada perak"), tKis = L.at(b, "kisah populer"), tSen = L.at(b, "sendok aluminium"), tEma = L.at(b, "emas"), tSej = L.at(b, "Sejarawan"), tHar = L.at(b, "harganya memang");
    L.latar(ctx, t);
    // perbandingan harga 1850-an
    const f1 = 1 - ramp(l, tKis - 0.4, 0.5); if (f1 > 0) { ctx.save(); ctx.globalAlpha *= f1;
      L.t(ctx, "PERTENGAHAN ABAD KE-19", 960, 220, 34, { mono: true, weight: 700, color: C.p2, align: "center", ls: 3 });
      const u = eout(ramp(l, tPer - 0.4, 1)); [["Perak", 0.62, C.p1], ["Aluminium", 1, C.p4]].forEach(([s, v, col], i) => { const y = 380 + i * 200;
        L.t(ctx, s, 520, y + 70, 50, { weight: 800, color: C.ink, align: "right" }); ctx.fillStyle = i ? L.isiPerak(ctx, 560, y, 1560, y + 100, t) : col; ctx.fillRect(560, y, 1000 * v * u, 110); });
      L.t(ctx, "lebih mahal daripada perak", 960, 820, 44, { weight: 800, color: C.kuning, align: "center", a: ramp(l, tPer + 0.6, 0.5) });
      ctx.restore(); }
    const f2 = ramp(l, tKis - 0.3, 0.5); if (f2 > 0) { ctx.save(); ctx.globalAlpha *= f2;
      L.foto(ctx, "esai_aluminium", 1080, 180, 720, { sorot: [{ x: 110, y: 330, w: 2000, h: 170, col: C.kuning, a: ramp(l, tSen - 0.4, 0.5) }], sumber: L.ESAI, sumberA: f2 });
      // meja jamuan: sendok aluminium untuk tamu terhormat, emas untuk tamu lain
      L.panel(ctx, 160, 260, 860, 520, { isi: C.g1 }); L.t(ctx, "JAMUAN (kisah populer)", 590, 320, 32, { mono: true, weight: 700, color: C.ink2, align: "center", ls: 2 });
      const ps = L.pop(l, tSen - 0.2); if (ps.a > 0) { ctx.save(); ctx.globalAlpha *= ps.a; for (let i = 0; i < 2; i++) sendok(ctx, 300 + i * 110, 520, 1.3, "perak", t + i, -0.15 + i * 0.3);
        L.t(ctx, "tamu terhormat", 355, 700, 30, { weight: 700, color: C.p3, align: "center" }); L.t(ctx, "aluminium", 355, 740, 26, { weight: 600, color: C.ink2, align: "center" }); ctx.restore(); }
      const pe = L.pop(l, tEma - 0.2); if (pe.a > 0) { ctx.save(); ctx.globalAlpha *= pe.a; for (let i = 0; i < 3; i++) sendok(ctx, 700 + i * 90, 520, 1.1, C.kuning, t, -0.1 + i * 0.1);
        L.t(ctx, "tamu lain", 790, 700, 30, { weight: 700, color: C.kuning, align: "center" }); L.t(ctx, "emas", 790, 740, 26, { weight: 600, color: C.ink2, align: "center" }); ctx.restore(); }
      L.stempel(ctx, "BELUM\nTERBUKTI", 590, 400, "sebagian", clamp((l - tSej - 0.2) / 0.5), { size: 34, rot: -0.1 });
      ctx.restore(); }
    if (l > tHar - 0.2) L.label(ctx, "tetapi harganya memang mahal", 590, 810, 30, C.p3, { a: ramp(l, tHar - 0.2, 0.4) });
  };

  S.b4_3 = function (ctx, b, l, t) {
    const tKer = L.at(b, "kerak bumi"), tLan = L.at(b, "Yang langka"), tOks = L.at(b, "oksigen");
    L.latar(ctx, t);
    // kerak bumi: batang persen (oksigen 46, silikon 28, aluminium 8 = logam terbanyak)
    const f1 = 1 - ramp(l, tLan - 0.2, 0.5) * 0.75;
    const uk = ramp(l, 0.1, 0.5); if (uk > 0) { ctx.save(); ctx.globalAlpha *= uk * f1;
      L.t(ctx, "Isi kerak bumi (persen berat, kira-kira)", 160, 230, 40, { weight: 800, color: C.ink });
      [["Oksigen", 46, C.biru], ["Silikon", 28, C.p1], ["Aluminium", 8, C.p4], ["Besi", 5, C.merah]].forEach(([s, v, col], i) => { const y = 300 + i * 110, w = 13 * v * eout(ramp(l, 0.3 + i * 0.2, 0.8));
        L.t(ctx, s, 420, y + 58, 40, { weight: i === 2 ? 900 : 700, color: i === 2 ? C.p4 : C.ink2, align: "right" }); ctx.fillStyle = col; ctx.fillRect(460, y, w, 76); L.t(ctx, v + "%", 480 + w, y + 54, 36, { mono: true, weight: 700, color: C.ink2 }); });
      const pl = L.pop(l, tKer + 0.2); if (pl.a > 0) L.label(ctx, "logam paling banyak", 820, 558, 30, C.kuning, { a: pl.a });
      ctx.restore(); }
    // ikatan Al-O
    const uo = ramp(l, tOks - 0.6, 0.6); if (uo > 0) { ctx.save(); ctx.globalAlpha *= uo; const cx = 1400, cy = 520;
      L.panel(ctx, 1080, 260, 660, 520, { isi: C.g1 }); const sep = 70 * eio(clamp(Math.sin(t * 1.6) * 0.5 + 0.5)) * 0.3;
      ctx.fillStyle = C.p3; ctx.beginPath(); ctx.arc(cx - 110 - sep, cy, 80, 0, TAU); ctx.fill(); ctx.fillStyle = C.biru; ctx.beginPath(); ctx.arc(cx + 110 + sep, cy, 70, 0, TAU); ctx.fill();
      ctx.strokeStyle = C.kuning; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(cx - 30 - sep, cy); ctx.lineTo(cx + 40 + sep, cy); ctx.stroke();
      L.t(ctx, "Al", cx - 110 - sep, cy + 22, 60, { weight: 800, color: C.g0, align: "center" }); L.t(ctx, "O", cx + 110 + sep, cy + 22, 60, { weight: 800, color: C.g0, align: "center" });
      L.t(ctx, "sulit dipisahkan", cx, cy + 190, 40, { weight: 800, color: C.kuning, align: "center" }); ctx.restore(); }
  };

  S.b4_4 = function (ctx, b, l, t) {
    const tTah = L.at(b, "seribu delapan ratus delapan puluh enam"), tAme = L.at(b, "Amerika"), tPra = L.at(b, "Prancis"), tLis = L.at(b, "listrik"), tLim = L.at(b, "lima belas tahun"), tDua = L.at(b, "dua belas dolar"), tSen = L.at(b, "tiga puluh sen");
    L.latar(ctx, t);
    L.angka(ctx, "1886", 400, 270, 110, C.kuning, l, tTah - 0.2);
    // dua penemu (siluet) + sel elektrolisis
    [[tAme, "Amerika", 260], [tPra, "Prancis", 540]].forEach(([ti, s, x]) => { const p = L.pop(l, ti - 0.2); if (p.a <= 0) return; L.orang(ctx, x, 620, 220, C.p2, { a: p.a }); L.t(ctx, s, x, 680, 34, { weight: 700, color: C.ink, align: "center", a: p.a }); });
    const ul = ramp(l, tLis - 0.3, 0.5); if (ul > 0) { ctx.save(); ctx.globalAlpha *= ul; const x = 400, y = 720;
      ctx.fillStyle = C.g4; ctx.fillRect(x - 160, y, 320, 110); ctx.fillStyle = D.hexA(C.kuning, 0.3 + 0.2 * Math.sin(t * 10)); ctx.fillRect(x - 150, y + 10, 300, 90);
      ctx.fillStyle = C.p2; ctx.fillRect(x - 90, y - 30, 20, 100); ctx.fillRect(x + 70, y - 30, 20, 100);
      ctx.strokeStyle = C.kuning; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - 30, y - 70); ctx.lineTo(x - 50, y - 30); ctx.lineTo(x - 10, y - 40); ctx.lineTo(x - 30, y); ctx.stroke();
      ctx.fillStyle = C.p4; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(x - 120 + i * 60, y + 90 - ((t * 30 + i * 13) % 60), 6, 0, TAU); ctx.fill(); }
      L.t(ctx, "listrik", x + 200, y + 70, 34, { weight: 800, color: C.kuning }); ctx.restore(); }
    // dua titik harga per pon (angka bulat dari naskah), batang skala sama
    const ug = ramp(l, tLim - 0.6, 0.5); if (ug > 0) { ctx.save(); ctx.globalAlpha *= ug; L.panel(ctx, 900, 200, 900, 620, { isi: C.g1 });
      L.t(ctx, "Harga aluminium per pon", 940, 260, 34, { weight: 800, color: C.ink });
      const by = 720, H = 380, h1 = H * eout(ramp(l, tDua - 0.2, 0.7)), h2 = Math.max(3, H * 0.3 / 12 * eout(ramp(l, tSen - 0.2, 0.7)));
      if (h1 > 0) { ctx.fillStyle = C.kuning; ctx.fillRect(1060, by - h1, 240, h1); L.t(ctx, "±$12", 1180, by - h1 - 20, 52, { mono: true, weight: 800, color: C.kuning, align: "center" }); L.t(ctx, "sebelum 1886", 1180, by + 46, 30, { weight: 700, color: C.ink2, align: "center" }); }
      if (l > tSen - 0.2) { ctx.fillStyle = C.hijau; ctx.fillRect(1440, by - h2, 240, h2); L.t(ctx, "±$0,30", 1560, by - 30, 52, { mono: true, weight: 800, color: C.hijau, align: "center" }); L.t(ctx, "±15 tahun kemudian", 1560, by + 46, 30, { weight: 700, color: C.ink2, align: "center" }); }
      ctx.strokeStyle = C.p1; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1000, by); ctx.lineTo(1760, by); ctx.stroke();
      ctx.restore(); }
  };

  // ikon benda aluminium
  L.benda = {
    kaleng(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = L.isiPerak(ctx, -50, 0, 50, 0, t); ctx.fillRect(-50, -140, 100, 160); ctx.fillStyle = C.merah; ctx.fillRect(-50, -100, 100, 70); ctx.fillStyle = C.p1; ctx.fillRect(-42, -152, 84, 14); ctx.restore(); },
    sepeda(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = C.p3; ctx.lineWidth = 8; [-70, 70].forEach(wx => { ctx.beginPath(); ctx.arc(wx, -40, 48, 0, TAU); ctx.stroke(); });
      ctx.beginPath(); ctx.moveTo(-70, -40); ctx.lineTo(-10, -40); ctx.lineTo(30, -100); ctx.lineTo(-30, -100); ctx.lineTo(-70, -40); ctx.moveTo(-10, -40); ctx.lineTo(-30, -110); ctx.moveTo(30, -100); ctx.lineTo(70, -40); ctx.moveTo(30, -100); ctx.lineTo(24, -126); ctx.stroke(); ctx.restore(); },
    pesawat(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = L.isiPerak(ctx, -150, 0, 150, 0, t); ctx.beginPath(); ctx.ellipse(0, -60, 150, 22, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-20, -60); ctx.lineTo(40, -60); ctx.lineTo(-40, 10); ctx.lineTo(-70, 10); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-120, -70); ctx.lineTo(-150, -130); ctx.lineTo(-125, -130); ctx.lineTo(-95, -70); ctx.closePath(); ctx.fill(); ctx.restore(); },
    dapur(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = L.isiPerak(ctx, -80, 0, 80, 0, t); ctx.fillRect(-80, -90, 160, 90); ctx.fillRect(80, -70, 80, 14); ctx.fillStyle = C.p1; ctx.fillRect(-90, -100, 180, 14); ctx.restore(); }
  };

  S.b4_5 = function (ctx, b, l, t) {
    const tBes = L.at(b, "jauh lebih besar"), tKal = L.at(b, "kaleng"), tSep = L.at(b, "sepeda"), tPes = L.at(b, "pesawat"), tDap = L.at(b, "dapur");
    L.latar(ctx, t);
    L.judul(ctx, "Industri aluminium sekarang jauh lebih besar", l, Math.max(0.1, tBes - 0.6), { x: 960, align: "center", y: 230, size: 60 });
    [["kaleng", tKal, "kaleng minuman"], ["sepeda", tSep, "sepeda"], ["pesawat", tPes, "pesawat"], ["dapur", tDap, "panci dan foil"]].forEach(([k, ti, s], i) => { const p = L.pop(l, ti - 0.15); if (p.a <= 0) return;
      ctx.save(); ctx.globalAlpha *= p.a; const x = 340 + i * 420, sc = lerp(0.6, 1.4, p.sp); L.panel(ctx, x - 180, 340, 360, 420, { isi: C.g1 }); L.benda[k](ctx, x, 620, sc, t);
      L.t(ctx, s, x, 720, 34, { weight: 700, color: C.ink, align: "center" }); ctx.restore(); });
  };

  S.b4_6 = function (ctx, b, l, t) {
    const tPer = L.at(b, "para perajin"), tHil = L.at(b, "semuanya hilang"), tSof = L.at(b, "terjadi pada software"), tSob = L.at(b, "menyobek");
    L.latar(ctx, t);
    // bengkel perajin: siluet + piring berkilau, memudar saat "hilang"
    const f1 = ramp(l, tPer - 0.3, 0.5) * (1 - ramp(l, tHil + 0.3, 1.2)); if (f1 > 0) { ctx.save(); ctx.globalAlpha *= f1;
      L.panel(ctx, 360, 220, 1200, 560, { isi: C.g1 }); L.t(ctx, "BENGKEL PERAJIN PIRING ALUMINIUM", 960, 290, 34, { mono: true, weight: 700, color: C.ink2, align: "center", ls: 2 });
      for (let i = 0; i < 3; i++) { L.orang(ctx, 600 + i * 360, 720, 230, C.p1); ctx.fillStyle = L.isiPerak(ctx, 650 + i * 360, 0, 790 + i * 360, 0, t + i); ctx.beginPath(); ctx.ellipse(700 + i * 360, 560, 80, 26, 0, 0, TAU); ctx.fill(); }
      ctx.restore(); }
    // gulungan foil: selembar tersobek -> jendela aplikasi
    const u0 = ramp(l, tSof - 0.4, 0.6); if (u0 > 0) { ctx.save(); ctx.globalAlpha *= u0;
      L.gulungan(ctx, 960, 230, 1000, t, { r: 50 });
      const us = eout(ramp(l, tSob - 0.2, 1.0)), dy = lerp(0, 120, eout(ramp(l, tSob + 0.9, 0.8)));
      L.foil(ctx, 960, 280 + 200 * us + dy, 900, 400 * us + 2, t, { seed: 46, sobek: us > 0.9, kerut: 20 });
      const ua = ramp(l, tSob + 1.2, 0.8); if (ua > 0) L.jendela(ctx, 660, 360 + dy, 600, 360, "aplikasi baru", "tata", t, { a: ua });
      ctx.restore(); }
    const pq = L.pop(l, tSob + 0.3); if (pq.a > 0) L.t(ctx, "semudah menyobek selembar kertas aluminium", 960, 905, 44, { weight: 800, color: C.kuning, align: "center", a: pq.a });
  };

  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
