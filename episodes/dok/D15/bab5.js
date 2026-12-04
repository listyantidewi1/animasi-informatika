/* D15 bab 5 — Sisi yang jarang dibahas: ukuran 50% vs hampir selalu berhasil, kasir salah hitung, harga turun 10x/tahun,
   yang dijual sesuatu yang lain, pendapatan naik vs saham turun, kepentingan penulis, PIKIRKAN DULU. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d15, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, TAU = Math.PI * 2;
  const S = {};

  function kaca(ctx, x, y, r, t) { ctx.save(); ctx.strokeStyle = C.p3; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
    ctx.fillStyle = "rgba(230,232,234,0.08)"; ctx.fill(); ctx.lineWidth = 26; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + r * 0.72, y + r * 0.72); ctx.lineTo(x + r * 1.5, y + r * 1.5); ctx.stroke(); ctx.restore(); }

  S.b5_1 = function (ctx, b, l, t) {
    const tMey = L.at(b, "meyakinkan"), tPer = L.at(b, "perlu kita periksa");
    L.latar(ctx, t);
    L.foto(ctx, "esai_awal", 260, 170, 1400, { src: [0, 60, 2200, 1100], a: ramp(l, 0.1, 0.5) * (1 - ramp(l, tPer + 0.8, 0.6) * 0.6), sumber: L.ESAI });
    const pm = L.pop(l, tMey - 0.2); if (pm.a > 0) L.label(ctx, "sangat meyakinkan", 1500, 240, 36, C.hijau, { a: pm.a * (1 - ramp(l, tPer, 0.4)), rot: 0.05 });
    const u = ramp(l, tPer - 0.4, 1.2); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; kaca(ctx, lerp(1500, 900, eio(u)) + Math.sin(t * 1.2) * 40, 470 + Math.cos(t) * 30, 170, t); ctx.restore(); }
  };

  S.b5_2 = function (ctx, b, l, t) {
    const tWak = L.at(b, "soal waktu"), tPen = L.at(b, "Para peneliti"), tPan = L.at(b, "semakin panjang"), tLim = L.at(b, "50%"), tSeb = L.at(b, "sebagian besar"), tKec = L.at(b, "jauh lebih kecil");
    L.latar(ctx, t);
    L.judul(ctx, "Pertama, soal waktu", l, Math.max(0.1, tWak - 0.3), { kecil: "CATATAN 1", y: 230, size: 60 });
    // tugas makin panjang: batang naik per tahun
    const f1 = 1 - ramp(l, tLim - 0.5, 0.5); const up = ramp(l, tPen - 0.2, 0.5); if (up > 0 && f1 > 0) { ctx.save(); ctx.globalAlpha *= up * f1;
      L.t(ctx, "Panjang tugas yang bisa diselesaikan agen AI", 960, 330, 40, { weight: 800, color: C.ink, align: "center" });
      for (let i = 0; i < 6; i++) { const h = 30 * Math.pow(1.8, i) * eout(ramp(l, tPan - 0.6 + i * 0.12, 0.6)); ctx.fillStyle = i === 5 ? C.p4 : C.p2; ctx.fillRect(560 + i * 140, 800 - Math.min(h, 400), 100, Math.min(h, 400)); }
      L.t(ctx, "makin panjang dari tahun ke tahun", 960, 860, 34, { weight: 700, color: C.hijau, align: "center", a: ramp(l, tPan, 0.5) }); ctx.restore(); }
    // dua ukuran: 50% vs hampir selalu berhasil
    const u2 = ramp(l, tLim - 0.4, 0.5); if (u2 > 0) { ctx.save(); ctx.globalAlpha *= u2;
      const rows = [["berhasil 50% saja", 1, C.p2, tLim], ["harus hampir selalu berhasil", 0.2, C.kuning, tSeb]];
      rows.forEach(([s, v, col, ti], i) => { const y = 400 + i * 220, u = eout(ramp(l, ti, 0.9)); if (l < ti - 0.3) return;
        L.t(ctx, s, 200, y - 20, 38, { weight: 800, color: col }); ctx.fillStyle = C.g3; ctx.fillRect(200, y, 1400, 90); ctx.fillStyle = col; ctx.fillRect(200, y, 1400 * v * u, 90);
        L.t(ctx, i ? "jauh lebih pendek" : "panjang tugas yang diukur", i ? 220 + 1400 * v * u : 230, y + 60, 32, { weight: 800, color: i ? C.kuning : C.g0 }); });
      ctx.restore(); L.sumber(ctx, "METR, pengukuran time horizon agen AI (ilustrasi perbandingan)", u2); }
    const pk = L.pop(l, tKec - 0.1); if (pk.a > 0) L.stempel(ctx, "JAUH LEBIH\nKECIL", 1500, 740, "sebagian", clamp((l - tKec) / 0.5), { size: 36, rot: -0.07 });
  };

  S.b5_3 = function (ctx, b, l, t) {
    const tBen = L.at(b, "harus benar"), tKas = L.at(b, "Aplikasi kasir"), tSat = L.at(b, "satu dari sepuluh"), tSia = L.at(b, "siapa pun");
    L.latar(ctx, t);
    const pb = L.pop(l, tBen - 0.2); if (pb.a > 0) L.t(ctx, "Software bisnis harus benar hampir setiap kali", 960, 230, 52, { weight: 800, color: C.ink, align: "center", a: pb.a });
    for (let i = 0; i < 10; i++) { const p = L.pop(l, tKas + i * 0.12); if (p.a <= 0) continue; const x = 190 + i * 158, y = 330, salah = i === 6 && l > tSat;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = "#F4F1EA"; ctx.fillRect(x, y, 140, 300); for (let k = 0; k < 6; k++) { ctx.fillStyle = "#BBB"; ctx.fillRect(x + 16, y + 40 + k * 30, 108 - (k % 2) * 30, 8); }
      L.t(ctx, "TOTAL", x + 16, y + 250, 20, { mono: true, weight: 800, color: "#333" }); L.t(ctx, salah ? "Rp9.990" : "Rp27.000", x + 124, y + 280, 22, { mono: true, weight: 800, color: salah ? C.merah2 : "#333", align: "right" });
      if (salah) { ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.strokeRect(x - 6, y - 6, 152, 312); }
      ctx.restore(); }
    if (l > tSat) L.stempel(ctx, "SALAH HITUNG", 1190 - 0, 700, "merah", clamp((l - tSat - 0.3) / 0.5), { size: 36, rot: -0.05 });
    const ps = L.pop(l, tSia - 0.4); if (ps.a > 0) L.t(ctx, "1 dari 10 salah → tidak ada yang mau memakai", 960, 820, 42, { weight: 800, color: C.kuning, align: "center", a: ps.a });
  };

  S.b5_4 = function (ctx, b, l, t) {
    const tHar = L.at(b, "soal harga"), tMas = L.at(b, "masuk akal"), tSep = L.at(b, "sepuluh kali lipat"), tExc = L.at(b, "Excel seharga"), tDua = L.at(b, "dua belas dolar"), tTig = L.at(b, "tiga tahun");
    L.latar(ctx, t);
    L.judul(ctx, "Kedua, soal harga", l, Math.max(0.1, tHar - 0.3), { kecil: "CATATAN 2", y: 230, size: 60 });
    const pm = L.pop(l, tMas - 0.2); if (pm.a > 0) L.label(ctx, "ramalan ini masuk akal", 1480, 200, 34, C.hijau, { a: pm.a, rot: 0.04 });
    const pp = L.pop(l, tSep - 0.2); if (pp.a > 0) L.t(ctx, "biaya kemampuan AI yang sama: ÷10 per tahun", 960, 330, 44, { weight: 800, color: C.ink, align: "center", a: pp.a });
    const H = [["2026", "$11.700", 11700], ["2027", "$1.170", 1170], ["2028", "$117", 117], ["2029", "±$12", 12]];
    const t0 = tExc - 0.2;
    H.forEach(([th, s, v], i) => { const ti = i === 0 ? t0 : i === 3 ? tDua - 0.2 : t0 + (tDua - 0.2 - t0) * i / 3, p = L.pop(l, ti); if (p.a <= 0) return;
      const x = 330 + i * 420, sz = 30 + 34 * Math.log10(v) / Math.log10(11700);
      ctx.save(); ctx.globalAlpha *= p.a; L.label(ctx, s, x, 560, sz, i === 3 ? C.hijau : C.p3, { rot: -0.04 }); L.t(ctx, th, x, 680, 34, { mono: true, weight: 700, color: C.ink2, align: "center" });
      if (i < 3) L.t(ctx, "÷10 →", x + 210, 570, 28, { mono: true, weight: 700, color: C.ink3, align: "center" }); ctx.restore(); });
    const pt = L.pop(l, tTig); if (pt.a > 0) { ctx.save(); ctx.globalAlpha *= pt.a; L.t(ctx, "≈ harga makan siang di kantor", 1540, 780, 34, { weight: 800, color: C.hijau, align: "center" });
      ctx.restore(); }
  };

  S.b5_5 = function (ctx, b, l, t) {
    const tPro = L.at(b, "program yang"), tMak = L.at(b, "makan siang"), tTid = L.at(b, "tidak menjual"), tLai = L.at(b, "sesuatu yang lain");
    L.latar(ctx, t);
    const pp = L.pop(l, tPro - 0.2); if (pp.a > 0) { ctx.save(); ctx.globalAlpha *= pp.a * (1 - 0.7 * ramp(l, tTid, 0.6)); L.jendela(ctx, 260, 280, 640, 400, "program yang dijual", "tata", t);
      const pm = L.pop(l, tMak - 0.2); if (pm.a > 0) L.label(ctx, "dibuat ulang ±$12", 580, 760, 34, C.hijau, { a: pm.a }); ctx.restore(); }
    const ux = ramp(l, tTid - 0.1, 0.5); if (ux > 0) { ctx.strokeStyle = C.merah; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(240, 260); ctx.lineTo(240 + 680 * ux, 260 + 440 * ux); ctx.stroke(); }
    const pl = L.pop(l, tLai - 0.2); if (pl.a > 0) { ctx.save(); ctx.globalAlpha *= pl.a; const s = lerp(0.8, 1, pl.sp); ctx.translate(1400, 480); ctx.scale(s, s);
      ctx.fillStyle = D.hexA(C.p3, 0.06); ctx.fillRect(-260, -200, 520, 400); ctx.strokeStyle = C.kuning; ctx.lineWidth = 5; ctx.setLineDash([16, 12]); ctx.strokeRect(-260, -200, 520, 400); ctx.setLineDash([]);
      L.t(ctx, "?", 0, 60, 200, { weight: 900, color: C.kuning, align: "center" }); L.t(ctx, "yang sebenarnya dijual", 0, 250, 36, { weight: 800, color: C.ink, align: "center" }); ctx.restore(); }
  };

  S.b5_6 = function (ctx, b, l, t) {
    const tUan = L.at(b, "soal uang"), tTum = L.at(b, "dua puluh persen"), tAnj = L.at(b, "anjlok"), tYak = L.at(b, "tidak lagi yakin");
    L.latar(ctx, t);
    L.judul(ctx, "Ketiga, soal uang", l, Math.max(0.1, tUan - 0.3), { kecil: "CATATAN 3", y: 230, size: 60 });
    const box = [300, 330, 1320, 420];
    const ub = ramp(l, tTum - 0.8, 0.5); if (ub > 0) { ctx.save(); ctx.globalAlpha *= ub; L.panel(ctx, 220, 290, 1480, 520, { isi: C.g1 });
      const naik = [[0, 100], [1, 120], [2, 144], [3, 172]], turun = [[0, 160], [1, 150], [2, 110], [3, 70]];
      L.grafik(ctx, naik, box, { x0: -0.2, x1: 3.2, y0: 40, y1: 190 }, ramp(l, tTum - 0.4, 1.4), { col: C.hijau });
      if (l > tTum) L.t(ctx, "pendapatan: naik ±20% per tahun", 1560, box[1] + 30, 34, { weight: 800, color: C.hijau, align: "right", a: ramp(l, tTum, 0.5) });
      if (l > tAnj - 0.3) { L.grafik(ctx, turun, box, { x0: -0.2, x1: 3.2, y0: 40, y1: 190 }, ramp(l, tAnj - 0.3, 1.2), { col: C.merah });
        L.t(ctx, "harga saham: anjlok", 1560, box[1] + box[3] - 30, 34, { weight: 800, color: C.merah, align: "right", a: ramp(l, tAnj, 0.5) }); }
      L.t(ctx, "ilustrasi pola, bukan data satu perusahaan", 260, 790, 24, { weight: 500, color: C.ink3 });
      ctx.restore(); }
    const py = L.pop(l, tYak - 0.2); if (py.a > 0) L.label(ctx, "investor ragu soal untung masa depan", 960, 860, 32, C.kuning, { a: py.a });
  };

  S.b5_7 = function (ctx, b, l, t) {
    const tPen = L.at(b, "soal penulisnya"), tNil = L.at(b, "nilai buku"), tTem = L.at(b, "toko tema"), tOkt = L.at(b, "Oktober"), tMur = L.at(b, "harga murah"), tPen2 = L.at(b, "punya pengalaman"), tKep = L.at(b, "kepentingan");
    L.latar(ctx, t);
    L.judul(ctx, "Keempat, soal penulisnya", l, Math.max(0.1, tPen - 0.3), { kecil: "CATATAN 4", y: 230, size: 60 });
    const f1 = 1 - ramp(l, tPen2 - 0.5, 0.5);
    if (f1 > 0) { ctx.save(); ctx.globalAlpha *= f1;
      // portofolio: beberapa blok turun nilai
      const r = D.rng(9), ud = ramp(l, tNil - 0.2, 1);
      for (let i = 0; i < 18; i++) { const x = 200 + (i % 6) * 130, y = 320 + Math.floor(i / 6) * 130, turun = [2, 7, 9, 14].includes(i), a = ramp(l, 0.3 + i * 0.03, 0.4);
        ctx.save(); ctx.globalAlpha *= a; const sc = turun ? lerp(1, 0.55, ud) : 1; ctx.fillStyle = turun && ud > 0 ? C.merah2 : [C.p2, C.p1, C.g4][Math.floor(r() * 3)];
        ctx.fillRect(x + 55 - 55 * sc, y + 110 - 110 * sc, 110 * sc, 110 * sc); ctx.restore(); }
      const pn = L.pop(l, tNil); if (pn.a > 0) L.t(ctx, "nilai buku turun puluhan juta dolar", 590, 750, 34, { weight: 800, color: C.merah, align: "center", a: pn.a });
      const pt = L.pop(l, tTem - 0.1); if (pt.a > 0) L.label(ctx, "toko tema dan template", 590, 820, 30, C.p3, { a: pt.a });
      const po = L.pop(l, tOkt - 0.2); if (po.a > 0) { ctx.save(); ctx.globalAlpha *= po.a; L.panel(ctx, 1080, 330, 680, 300, { isi: C.g1, aksen: C.kuning });
        L.t(ctx, "OKTOBER 2026", 1120, 400, 30, { mono: true, weight: 700, color: C.kuning, ls: 2 }); L.t(ctx, "membeli perusahaan", 1120, 470, 42, { weight: 800, color: C.ink }); L.t(ctx, "software kecil", 1120, 525, 42, { weight: 800, color: C.ink });
        if (l > tMur - 0.2) L.label(ctx, "harga murah", 1560, 590, 30, C.hijau, { a: ramp(l, tMur - 0.2, 0.4) }); ctx.restore(); }
      ctx.restore(); }
    // timbangan pengalaman vs kepentingan
    const u2 = ramp(l, tPen2 - 0.4, 0.5); if (u2 > 0) { ctx.save(); ctx.globalAlpha *= u2; const cx = 960, cy = 420, tilt = 0.08 * Math.sin(t * 1.3);
      ctx.fillStyle = C.p1; ctx.fillRect(cx - 8, cy, 16, 380); ctx.fillRect(cx - 120, cy + 370, 240, 16);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt); ctx.fillStyle = C.p2; ctx.fillRect(-480, -8, 960, 16); ctx.restore();
      [[-1, "PENGALAMAN", C.hijau, tPen2], [1, "KEPENTINGAN", C.kuning, tKep]].forEach(([d, s, col, ti]) => { const x = cx + d * 480, y = cy + Math.sin(tilt) * d * 480;
        ctx.strokeStyle = C.p1; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 150, y + 150); ctx.moveTo(x, y); ctx.lineTo(x + 150, y + 150); ctx.stroke(); ctx.fillStyle = C.p2; ctx.fillRect(x - 180, y + 150, 360, 12);
        const p = L.pop(l, ti - 0.1); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = col; ctx.fillRect(x - 170, y + 60 - (1 - p.sp) * 40, 340, 84); L.t(ctx, s, x, y + 116 - (1 - p.sp) * 40, 38, { weight: 900, color: C.g0, align: "center" }); ctx.restore(); } });
      ctx.restore(); }
  };

  S.b5_8 = function (ctx, b, l, t) {
    const tMak = L.at(b, "Kalau programnya"), tBay = L.at(b, "mau membayar");
    L.latar(ctx, t);
    L.pikir(ctx, l, 0.1, { y: 230, detik: b.dur - 1.2, mulai: 0.3 });
    const p = L.pop(l, tMak - 0.2); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      L.para(ctx, "Kalau programnya bisa dibuat seharga makan siang,", 960, 420, 60, 1500, { weight: 800, color: C.ink, align: "center" });
      if (l > tBay - 1.2) L.para(ctx, "apa yang masih membuat orang mau membayar?", 960, 560, 66, 1500, { weight: 900, color: C.kuning, align: "center" });
      ctx.restore(); }
  };

  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
