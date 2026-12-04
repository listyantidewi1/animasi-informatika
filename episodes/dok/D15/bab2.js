/* D15 bab 2 — Lima bukti diperiksa satu per satu: Stack Overflow (data asli), saham software, Character.ai,
   tiruan Adobe + skor SIG, Excel 50 jam + tangga ramalan. Stempel: hijau benar, kuning sebagian, merah dibesar-besarkan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d15, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, TAU = Math.PI * 2;
  const S = {};

  // label kartu kecil di kiri atas ("BUKTI 2 · ...")
  L.tagBukti = function (ctx0, n, l, o = {}) { const a = ramp(l, 0, 0.4); if (a <= 0) return; D.post(ctx => { ctx.save(); ctx.globalAlpha *= a;
    const s = "BUKTI " + n + " · " + L.B5[n - 1]; ctx.font = `700 30px ${L.MONO}`; const w = ctx.measureText(s).width + 50;
    ctx.fillStyle = C.g1; ctx.fillRect(1810 - w, 40, w, 52); ctx.fillStyle = C.p2; ctx.fillRect(1810 - w, 40, 6, 52);
    L.t(ctx, s, 1810 - w + 26, 76, 30, { mono: true, weight: 700, color: C.p3 }); ctx.restore(); }); };

  // pertanyaan baru Stack Overflow per bulan (API Stack Exchange, dihitung 4 Des 2026): November tiap tahun + puncak Maret 2014
  const SO = [[2009.85, 38496], [2010.85, 69674], [2011.85, 108425], [2012.85, 148097], [2013.85, 175710], [2014.17, 207169], [2014.85, 166383], [2015.85, 177823], [2016.85, 175182], [2017.85, 168659],
    [2018.85, 149657], [2019.85, 148195], [2020.85, 134889], [2021.85, 119016], [2022.85, 109119], [2023.85, 50271], [2024.85, 20805], [2025.85, 5273], [2026.85, 830]];
  const BOX = [250, 250, 1460, 500], RG = { x0: 2009.5, x1: 2027.2, y0: 0, y1: 220000 };
  function grafikSO(ctx, u, o = {}) {
    L.panel(ctx, 140, 170, 1680, 680, { isi: C.g1 });
    L.t(ctx, "Pertanyaan baru di Stack Overflow per bulan", 190, 225, 34, { weight: 800, color: C.ink });
    const pos = L.grafik(ctx, SO, BOX, RG, u, { yTick: [0, 50000, 100000, 150000, 200000], yFmt: v => v ? (v / 1000) + " rb" : "0", xTick: [2010, 2014, 2018, 2022, 2026] });
    return pos;
  }

  S.b2_1 = function (ctx, b, l, t) {
    const tPik = L.at(b, "coba pikirkan"), tMan = L.at(b, "mana yang");
    L.latar(ctx, t);
    for (let i = 0; i < 5; i++) { const p = L.pop(l, 0.2 + i * 0.25); L.kartuBukti(ctx, 160 + i * 326, 330, 300, 400, i + 1, L.B5[i], { buka: true, size: 38, a: p.a, sp: p.sp }); }
    L.pikir(ctx, l, tPik - 0.2, { y: 220, detik: b.dur - tPik - 0.5, mulai: 0.4 });
    const pm = L.pop(l, tMan); if (pm.a > 0) L.t(ctx, "Mana yang paling dilebih-lebihkan?", 960, 810, 48, { weight: 800, color: C.kuning, align: "center", a: pm.a });
  };

  S.b2_2 = function (ctx, b, l, t) {
    const tHit = L.at(b, "Kami menghitungnya"), tMar = L.at(b, "Maret"), tNov = L.at(b, "November");
    L.latar(ctx, t); L.tagBukti(ctx, 1, l);
    const p = L.pop(l, 0.1); if (p.a > 0 && l < tHit + 0.2) { ctx.save(); ctx.globalAlpha *= p.a * (1 - ramp(l, tHit - 0.3, 0.4));
      L.t(ctx, "Stack Overflow", 960, 440, 96, { weight: 900, color: C.ink, align: "center" }); L.t(ctx, "situs tanya jawab untuk programmer", 960, 520, 44, { weight: 600, color: C.ink2, align: "center" }); ctx.restore(); }
    const ug = ramp(l, tHit - 0.2, 0.5); if (ug <= 0) return; ctx.save(); ctx.globalAlpha *= ug;
    // gambar garis sampai puncak saat "Maret", sampai ujung saat "November"
    const n = SO.length - 1, u = l < tMar ? 0.3 * clamp((l - tHit) / Math.max(0.5, tMar - tHit)) : l < tNov ? lerp(0.3, 0.30, 0) + 0.7 * clamp((l - tMar - 0.6) / Math.max(0.5, tNov - tMar - 0.6)) : 1;
    const pos = grafikSO(ctx, Math.min(u, 1));
    const pk = L.pop(l, tMar + 0.4); if (pk.a > 0) { ctx.save(); ctx.globalAlpha *= pk.a; const x = pos.X(2014.17), y = pos.Y(207169); D.glow(ctx, x, y, 60, C.kuning, 0.8);
      L.t(ctx, "Maret 2014: 207.169", x + 30, y + 10, 38, { mono: true, weight: 800, color: C.kuning }); ctx.restore(); }
    const pn = L.pop(l, tNov + 1.6); if (pn.a > 0) { ctx.save(); ctx.globalAlpha *= pn.a; const x = pos.X(2026.85), y = pos.Y(830); D.glow(ctx, x, y, 60, C.merah, 0.9);
      L.t(ctx, "Nov 2026: 830", x - 30, y - 110, 38, { mono: true, weight: 800, color: C.merah, align: "right" }); ctx.restore(); }
    ctx.restore();
    L.sumber(ctx, "API Stack Exchange, dihitung 4 Desember 2026", ug);
  };

  S.b2_3 = function (ctx, b, l, t) {
    const tBen = L.at(b, "Klaim ini benar"), tGra = L.at(b, "grafiknya"), tBer = L.at(b, "bertahun-tahun"), tGPT = L.at(b, "ChatGPT"), tMem = L.at(b, "mempercepatnya");
    L.latar(ctx, t); L.tagBukti(ctx, 1, l);
    const pos = grafikSO(ctx, 1);
    // pita turun 2017-2022
    const ub = ramp(l, tBer - 0.2, 0.8); if (ub > 0) { ctx.save(); ctx.globalAlpha *= ub; const x0 = pos.X(2014.9), x1 = pos.X(2022.8);
      ctx.fillStyle = D.hexA(C.kuning, 0.12); ctx.fillRect(x0, BOX[1], (x1 - x0) * ub, BOX[3]); L.t(ctx, "sudah turun sejak 2015", (x0 + x1) / 2, BOX[1] + 40, 34, { weight: 800, color: C.kuning, align: "center" }); ctx.restore(); }
    const ug = ramp(l, tGPT - 0.1, 0.5); if (ug > 0) { ctx.save(); ctx.globalAlpha *= ug; const x = pos.X(2022.91); ctx.strokeStyle = C.biru; ctx.lineWidth = 4; ctx.setLineDash([12, 10]);
      ctx.beginPath(); ctx.moveTo(x, BOX[1] + 60); ctx.lineTo(x, BOX[1] + BOX[3]); ctx.stroke(); ctx.setLineDash([]);
      L.t(ctx, "Nov 2022: ChatGPT dirilis", x - 16, BOX[1] + 450, 30, { weight: 800, color: C.biru, align: "right" }); ctx.restore(); }
    const um = ramp(l, tMem - 0.3, 0.6); if (um > 0) { ctx.save(); ctx.globalAlpha *= um; ctx.strokeStyle = C.merah; ctx.lineWidth = 8; ctx.lineCap = "round";
      const a = [pos.X(2022.85), pos.Y(109119)], c = [pos.X(2026.85), pos.Y(830)]; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(lerp(a[0], c[0], um), lerp(a[1], c[1], um)); ctx.stroke();
      L.t(ctx, "makin cepat", pos.X(2024.6) + 20, pos.Y(70000), 34, { weight: 800, color: C.merah }); ctx.restore(); }
    L.stempel(ctx, L.B5S[0][0], 1500, 330, L.B5S[0][1], clamp((l - tBen) / 0.5) * (1 - ramp(l, tGra, 0.4)) + clamp((l - tMem - 0.8) / 0.5), { size: 40, rot: -0.07 });
    L.sumber(ctx, "API Stack Exchange, dihitung 4 Desember 2026", 1);
  };

  // ikon plugin generik
  const PLUG = ["Hukum", "Penjualan", "Keuangan", "Pemasaran", "Data", "Produk", "Layanan", "SDM", "Riset", "Desain", "Operasi"];
  S.b2_4 = function (ctx, b, l, t) {
    const tJan = L.at(b, "akhir Januari"), tSeb = L.at(b, "sebelas plugin"), tHuk = L.at(b, "hukum"), tBeb = L.at(b, "Beberapa hari"), tDua = L.at(b, "dua ratus delapan puluh lima");
    L.latar(ctx, t); L.tagBukti(ctx, 2, l);
    const f1 = 1 - ramp(l, tBeb - 0.4, 0.5);
    if (f1 > 0) { ctx.save(); ctx.globalAlpha *= f1;
      L.foto(ctx, "batch_judul", 160, 170, 620, { a: ramp(l, 0.1, 0.5), sumber: "deeplearning.ai/the-batch", sumberA: ramp(l, 0.1, 0.5) * f1 });
      L.t(ctx, "Akhir Januari 2026", 900, 230, 44, { weight: 800, color: C.ink, a: 1 });
      for (let i = 0; i < 11; i++) { const p = L.pop(l, tSeb - 0.1 + i * 0.12); if (p.a <= 0) continue; const x = 900 + (i % 4) * 230, y = 290 + Math.floor(i / 4) * 170;
        ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x + 100, y + 70 + Math.sin(t * 2 + i) * 5); const s = lerp(0.6, 1, p.sp); ctx.scale(s, s);
        ctx.fillStyle = C.g3; ctx.fillRect(-100, -70, 200, 140); ctx.strokeStyle = i < 2 && l > tHuk - 0.2 ? C.kuning : C.p1; ctx.lineWidth = 3; ctx.strokeRect(-100, -70, 200, 140);
        ctx.fillStyle = C.p2; ctx.beginPath(); ctx.arc(0, -20, 26, 0, TAU); ctx.fill(); ctx.fillStyle = C.g3; ctx.fillRect(-8, -48, 6, 14); ctx.fillRect(4, -48, 6, 14);
        L.t(ctx, PLUG[i], 0, 48, 26, { weight: 700, color: C.ink, align: "center" }); ctx.restore(); }
      ctx.restore(); }
    const f2 = ramp(l, tBeb - 0.3, 0.5); if (f2 > 0) { ctx.save(); ctx.globalAlpha *= f2;
      // garis saham turun dalam satu hari
      L.panel(ctx, 160, 180, 900, 520, { isi: C.g1 }); L.t(ctx, "Saham software dan jasa, satu hari", 200, 240, 32, { weight: 800, color: C.ink });
      const r = D.rng(8), u = ramp(l, tBeb, 2.2); ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.lineJoin = "round"; ctx.beginPath();
      for (let i = 0; i <= 40 * u; i++) { const x = 200 + i * 20, y = 320 + i * 8 + (r() - 0.5) * 30; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      L.angka(ctx, "−US$285 miliar", 1440, 380, 78, C.merah, l, tDua - 0.1);
      L.foto(ctx, "batch_285", 1110, 520, 700, { a: ramp(l, tDua + 0.8, 0.5), sumber: "deeplearning.ai/the-batch", sumberA: ramp(l, tDua + 0.8, 0.5) });
      ctx.restore(); }
  };

  S.b2_5 = function (ctx, b, l, t) {
    const tNya = L.at(b, "nyata"), tJur = L.at(b, "seorang jurnalis"), tSep = L.at(b, "sepuluh menit"), tFak = L.at(b, "Faktanya"), tDua = L.at(b, "dua reporter"), tJam = L.at(b, "satu jam"), tTer = L.at(b, "terbit sehari");
    L.latar(ctx, t); L.tagBukti(ctx, 2, l);
    // garis waktu
    const ut = ramp(l, 0.1, 0.8); ctx.save(); ctx.globalAlpha *= ut;
    ctx.strokeStyle = C.p1; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(220, 330); ctx.lineTo(1700, 330); ctx.stroke();
    [[340, "30 Jan", "11 plugin dirilis", C.p2, 0.2], [960, "3–4 Feb", "saham software jatuh", C.merah, tNya - 0.2], [1580, "5 Feb", "liputan CNBC terbit", C.biru, tTer - 0.2]].forEach(([x, d, s, col, ti]) => {
      const p = L.pop(l, ti); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, 330, 16 * lerp(0.6, 1, p.sp), 0, TAU); ctx.fill();
      L.t(ctx, d, x, 280, 40, { mono: true, weight: 800, color: col, align: "center" }); L.t(ctx, s, x, 390, 30, { weight: 700, color: C.ink2, align: "center" }); ctx.restore(); });
    ctx.restore();
    // versi esai vs fakta
    const pe = L.pop(l, tJur - 0.2); if (pe.a > 0) { ctx.save(); ctx.globalAlpha *= pe.a;
      L.panel(ctx, 220, 470, 680, 300, { isi: C.g1 }); L.t(ctx, "VERSI ESAI", 260, 530, 30, { mono: true, weight: 700, color: C.ink2, ls: 2 });
      L.t(ctx, "1 jurnalis", 260, 610, 50, { weight: 800, color: C.ink }); L.t(ctx, "10 menit", 260, 690, 50, { weight: 800, color: l > tSep ? C.ink : C.ink3 });
      const uc = ramp(l, tFak, 0.5); if (uc > 0) { ctx.strokeStyle = C.merah; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(250, 595); ctx.lineTo(250 + 400 * uc, 595); ctx.moveTo(250, 675); ctx.lineTo(250 + 400 * uc, 675); ctx.stroke(); }
      ctx.restore(); }
    const pf = L.pop(l, tFak); if (pf.a > 0) { ctx.save(); ctx.globalAlpha *= pf.a;
      L.panel(ctx, 1020, 470, 680, 300, { isi: C.g1, aksen: C.hijau }); L.t(ctx, "FAKTANYA", 1060, 530, 30, { mono: true, weight: 700, color: C.hijau, ls: 2 });
      if (l > tDua - 0.2) L.t(ctx, "2 reporter, tidak bisa coding", 1060, 610, 42, { weight: 800, color: C.ink, fit: 610 });
      if (l > tJam - 0.3) L.t(ctx, "kurang dari 1 jam", 1060, 680, 42, { weight: 800, color: C.ink });
      if (l > tTer - 0.2) L.t(ctx, "terbit sesudah saham jatuh", 1060, 740, 34, { weight: 700, color: C.kuning });
      ctx.restore(); }
    L.stempel(ctx, L.B5S[1][0], 1500, 180, L.B5S[1][1], clamp((l - tTer - 2.2) / 0.5), { size: 34, rot: -0.06 });
  };

  S.b2_6 = function (ctx, b, l, t) {
    const tApl = L.at(b, "aplikasi untuk"), tBan = L.at(b, "kebangkrutan"), tBia = L.at(b, "biaya operasional"), tGug = L.at(b, "gugatan hukum"), tBuk = L.at(b, "bukan sekadar");
    L.latar(ctx, t); L.tagBukti(ctx, 3, l);
    L.foto(ctx, "cai", 160, 160, 1600, { a: ramp(l, tBan - 0.4, 0.5) * (1 - ramp(l, tBia - 0.5, 0.5)) });
    L.sumber(ctx, "techstartups.com, 13 Oktober 2026", ramp(l, tBan - 0.4, 0.5));
    const pa = L.pop(l, tApl - 0.2); if (pa.a > 0 && l < tBan) { ctx.save(); ctx.globalAlpha *= pa.a * (1 - ramp(l, tBan - 0.6, 0.3));
      // gelembung obrolan dengan tokoh
      L.panel(ctx, 560, 180, 800, 90, { isi: C.g2 }); L.t(ctx, "Halo! Aku tokoh AI. Mau ngobrol apa?", 600, 238, 34, { weight: 600, color: C.ink }); ctx.restore(); }
    // timbangan penyebab
    const us = ramp(l, tBia - 0.3, 0.6); if (us > 0) { ctx.save(); ctx.globalAlpha *= us;
      const cx = 960, cy = 420, tilt = lerp(0, 0.16, ramp(l, tGug, 0.8)) - lerp(0, 0.04, ramp(l, tBuk, 0.6));
      ctx.fillStyle = C.p1; ctx.fillRect(cx - 8, cy, 16, 380); ctx.fillRect(cx - 120, cy + 370, 240, 16);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt); ctx.fillStyle = C.p2; ctx.fillRect(-520, -8, 1040, 16); ctx.restore();
      const yl = cy + Math.sin(tilt) * -520, yr = cy + Math.sin(tilt) * 520;
      [[cx - 520, yl, [["BIAYA SERVER", tBia, C.merah], ["GUGATAN HUKUM", tGug, C.merah]]], [cx + 520, yr, [["KALAH FITUR", tBuk, C.p1]]]].forEach(([x, y, items]) => {
        ctx.strokeStyle = C.p1; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 140, y + 140); ctx.moveTo(x, y); ctx.lineTo(x + 140, y + 140); ctx.stroke();
        ctx.fillStyle = C.p2; ctx.fillRect(x - 170, y + 140, 340, 12);
        items.forEach(([s, ti, col], k) => { const p = L.pop(l, ti - 0.1); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; const yy = y + 140 - (k + 1) * 78 - (1 - p.sp) * 40;
          ctx.fillStyle = col; ctx.fillRect(x - 150, yy, 300, 70); L.t(ctx, s, x, yy + 46, 30, { weight: 800, color: C.g0, align: "center", fit: 280 }); ctx.restore(); }); });
      ctx.restore(); }
    L.stempel(ctx, L.B5S[2][0], 1560, 720, L.B5S[2][1], clamp((l - tBuk - 2.4) / 0.5), { size: 44, rot: -0.08 });
  };

  const APP7 = [["Foto", "foto"], ["Vektor", "vektor"], ["Video", "video"], ["PDF", "pdf"], ["Efek", "efek"], ["Tata letak", "tata"], ["Kamera RAW", "lensa"]];
  S.b2_7 = function (ctx, b, l, t) {
    const tAtl = L.at(b, "Atlanta"), tTuj = L.at(b, "tujuh aplikasi"), tHar = L.at(b, "sepuluh hari"), tRus = L.at(b, "Rust"), tGra = L.at(b, "gratis");
    L.latar(ctx, t); L.tagBukti(ctx, 4, l);
    const pa = L.pop(l, tAtl - 0.2); if (pa.a > 0) L.label(ctx, "seorang engineer · Atlanta", 420, 200, 34, C.p3, { a: pa.a });
    // kalender 10 hari
    const uk = ramp(l, tHar - 0.4, 0.5); if (uk > 0) { ctx.save(); ctx.globalAlpha *= uk;
      for (let i = 0; i < 10; i++) { const x = 220 + i * 150, on = clamp((l - tHar - i * 0.12) / 0.2); ctx.fillStyle = C.g1; ctx.fillRect(x, 720, 130, 100); ctx.strokeStyle = C.p1; ctx.lineWidth = 2; ctx.strokeRect(x, 720, 130, 100);
        ctx.fillStyle = C.merah; ctx.fillRect(x, 720, 130, 24); L.t(ctx, "hari " + (i + 1), x + 65, 739, 20, { weight: 800, color: C.ink, align: "center" });
        if (on > 0) { ctx.strokeStyle = C.hijau; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x + 40, 785); ctx.lineTo(x + 58, 803); ctx.lineTo(x + 58 + 36 * on, 803 - 40 * on); ctx.stroke(); } }
      ctx.restore(); }
    for (let i = 0; i < 7; i++) { const p = L.pop(l, tTuj - 0.1 + i * 0.18); const x = 180 + (i % 4) * 400 + (i >= 4 ? 200 : 0), y = 250 + Math.floor(i / 4) * 230;
      L.jendela(ctx, x, y, 360, 210, "Tiruan · " + APP7[i][0], APP7[i][1], t, { a: p.a, sp: p.sp }); }
    const pr = L.pop(l, tRus - 0.1); if (pr.a > 0) L.label(ctx, "bahasa Rust", 1540, 200, 34, C.kuning, { a: pr.a, rot: 0.04 });
    const pg = L.pop(l, tGra - 0.1); if (pg.a > 0) L.label(ctx, "gratis", 1120, 200, 34, C.hijau, { a: pg.a, rot: -0.04 });
  };

  S.b2_8 = function (ctx, b, l, t) {
    const tBar = L.at(b, "satu koma dua"), tPen = L.at(b, "penguji independen"), tMac = L.at(b, "Mac"), tGag = L.at(b, "gagal disimpan"), tRad = L.at(b, "radio rusak");
    L.latar(ctx, t); L.tagBukti(ctx, 4, l);
    // baris kode menggunung
    const uk = ramp(l, 0.2, 0.6) * (1 - ramp(l, tPen - 0.4, 0.5)); if (uk > 0) { ctx.save(); ctx.globalAlpha *= uk;
      const r = D.rng(13); for (let i = 0; i < 26; i++) { ctx.fillStyle = [C.p1, C.biru, C.hijau, C.kuning][i % 4]; ctx.globalAlpha = uk * 0.5; ctx.fillRect(200 + (i % 3) * 30, 220 + i * 22, 300 + r() * 700, 10); }
      ctx.globalAlpha = uk; const n = 1200000 * eio(ramp(l, tBar - 1.2, 1.6));
      L.t(ctx, L.fmt(n) + "+", 960, 520, 150, { mono: true, weight: 900, color: C.ink, align: "center" }); L.t(ctx, "baris kode", 960, 600, 50, { weight: 700, color: C.ink2, align: "center" }); ctx.restore(); }
    const f2 = ramp(l, tPen - 0.3, 0.5); if (f2 > 0) { ctx.save(); ctx.globalAlpha *= f2;
      L.foto(ctx, "quasa_psd", 160, 180, 640, { sumber: "quasa.io (uji independen)", sumberA: f2 });
      // dialog error
      const pe = L.pop(l, tGag - 0.2); if (pe.a > 0) { ctx.save(); ctx.globalAlpha *= pe.a; const x = 900, y = 200, s = lerp(0.8, 1, pe.sp); ctx.translate(x + 420, y + 130); ctx.scale(s, s); ctx.translate(-x - 420, -y - 130);
        L.jendela(ctx, x, y, 840, 260, "Tiruan · Foto", "kosong", t); ctx.fillStyle = C.merah; ctx.beginPath(); ctx.arc(x + 80, y + 150, 36, 0, TAU); ctx.fill(); L.t(ctx, "!", x + 80, y + 168, 52, { weight: 900, color: C.ink, align: "center" });
        L.t(ctx, "Gagal menyimpan file berlapis", x + 140, y + 140, 36, { weight: 800, color: C.ink }); L.t(ctx, "di satu Mac yang diuji", x + 140, y + 186, 28, { weight: 600, color: C.ink2 }); ctx.restore(); }
      // gelombang audio rusak
      const pw = L.pop(l, tRad - 0.4); if (pw.a > 0) { ctx.save(); ctx.globalAlpha *= pw.a; L.panel(ctx, 900, 530, 840, 220, { isi: C.g1 }); L.t(ctx, "audio video", 930, 580, 28, { mono: true, weight: 700, color: C.ink2 });
        ctx.strokeStyle = C.kuning; ctx.lineWidth = 3; ctx.beginPath(); for (let x = 0; x < 780; x += 4) { const y = 670 + Math.sin(x * 0.05 + t * 8) * 30 + (Math.sin(x * 1.7 + t * 40) * 40) * (0.5 + 0.5 * Math.sin(x * 0.02)); x ? ctx.lineTo(930 + x, y) : ctx.moveTo(930, y); } ctx.stroke(); ctx.restore(); }
      ctx.restore(); }
  };

  S.b2_9 = function (ctx, b, l, t) {
    const tLem = L.at(b, "lembaga"), tSat = L.at(b, "satu koma enam"), tTig = L.at(b, "tiga bintang"), tWar = L.at(b, "kode warisan"), tTag = L.at(b, "tagihan");
    L.latar(ctx, t); L.tagBukti(ctx, 4, l);
    L.foto(ctx, "sig_judul", 160, 170, 760, { a: ramp(l, tLem - 0.2, 0.5), sumber: "softwareimprovementgroup.com", sumberA: ramp(l, tLem - 0.2, 0.5) });
    const um = ramp(l, tSat - 1.4, 0.5); if (um > 0) { ctx.save(); ctx.globalAlpha *= um;
      L.t(ctx, "KEMUDAHAN PERAWATAN", 1390, 178, 30, { mono: true, weight: 700, color: C.ink2, align: "center", ls: 2 });
      L.meter(ctx, 1390, 560, 280, 1.6, ramp(l, tSat - 0.6, 1.2), { rata: l > tTig - 0.3 });
      const pr = L.pop(l, tTig - 0.1); if (pr.a > 0) L.t(ctx, "rata-rata pasar: 3", 1390, 760, 34, { weight: 700, color: C.ink, align: "center", a: pr.a });
      ctx.restore(); }
    const pw = L.pop(l, tWar - 0.2); if (pw.a > 0) L.label(ctx, "lahir sebagai kode warisan", 540, 680, 38, C.kuning, { a: pw.a, rot: -0.03 });
    const pt = L.pop(l, tTag - 0.1); if (pt.a > 0) L.label(ctx, "penuh tagihan perbaikan teknis", 540, 770, 34, C.p3, { a: pt.a, rot: 0.03 });
    L.stempel(ctx, L.B5S[3][0], 1690, 800, L.B5S[3][1], clamp((l - tTag - 1.6) / 0.5), { size: 28, rot: 0.06 });
  };

  S.b2_10 = function (ctx, b, l, t) {
    const tLim = L.at(b, "Lima puluh jam"), tPem = L.at(b, "pembuatnya"), tTid = L.at(b, "tidak memeriksa"), tBia = L.at(b, "biaya komputasinya"), tSeb = L.at(b, "sebelas ribu");
    L.latar(ctx, t); L.tagBukti(ctx, 5, l);
    L.lembar(ctx, 160, 170, 900, 560, 1, t, { a: ramp(l, 0.1, 0.5) });
    const pl = L.pop(l, tLim); if (pl.a > 0) L.stempel(ctx, "50 JAM ✓", 610, 470, "benar", clamp((l - tLim - 0.2) / 0.5), { size: 56, rot: -0.08 });
    const pt = L.pop(l, tTid - 0.2); if (pt.a > 0) L.label(ctx, "tidak semua fitur diperiksa", 610, 790, 34, C.kuning, { a: pt.a });
    L.foto(ctx, "ff_excel", 1120, 180, 680, { a: ramp(l, tPem - 0.2, 0.5), sumber: "forwardfuture.com", sumberA: ramp(l, tPem - 0.2, 0.5) });
    // struk biaya
    const ps = L.pop(l, tBia - 0.2); if (ps.a > 0) { ctx.save(); ctx.globalAlpha *= ps.a; const x = 1220, y = 330, w = 480, h = 470, uh = eout(clamp((l - tBia + 0.2) / 0.8));
      ctx.save(); ctx.beginPath(); ctx.rect(x - 10, y, w + 30, h * uh + 10); ctx.clip();
      ctx.fillStyle = "#F4F1EA"; ctx.fillRect(x, y, w, h); ctx.fillStyle = "#222";
      L.t(ctx, "STRUK KOMPUTASI AI", x + w / 2, y + 56, 30, { mono: true, weight: 800, color: "#222", align: "center" });
      [["token masuk", "±8 miliar"], ["token keluar", "±15 juta"], ["waktu", "±50 jam"]].forEach(([a, c], i) => { L.t(ctx, a, x + 30, y + 130 + i * 60, 28, { mono: true, weight: 500, color: "#444" }); L.t(ctx, c, x + w - 30, y + 130 + i * 60, 28, { mono: true, weight: 700, color: "#222", align: "right" }); });
      ctx.setLineDash([6, 6]); ctx.strokeStyle = "#888"; ctx.beginPath(); ctx.moveTo(x + 20, y + 320); ctx.lineTo(x + w - 20, y + 320); ctx.stroke(); ctx.setLineDash([]);
      L.t(ctx, "TOTAL", x + 30, y + 390, 34, { mono: true, weight: 800, color: "#222" });
      if (l > tSeb - 0.1) L.t(ctx, "±US$11.700", x + w - 30, y + 390, 40, { mono: true, weight: 800, color: C.merah2, align: "right" });
      L.t(ctx, "perkiraan", x + w / 2, y + 440, 24, { mono: true, weight: 500, color: "#777", align: "center" });
      ctx.restore(); ctx.restore(); }
  };

  const TANGGA = [["2026", "50 jam", 50 * 3600], ["2027", "7 jam", 7 * 3600], ["2028", "57 menit", 57 * 60], ["2029", "8 menit", 480], ["2030", "1 menit", 60], ["2031", "8 detik", 8]];
  S.b2_11 = function (ctx, b, l, t) {
    const tTan = L.at(b, "tangga ramalan"), tTuj = L.at(b, "tujuh jam"), tLim = L.at(b, "lima puluh tujuh"), tDel = L.at(b, "delapan menit"), tSat = L.at(b, "satu menit"), tDet = L.at(b, "delapan detik"), tBuk = L.at(b, "bukan data"), tTeb = L.at(b, "tebakan");
    L.latar(ctx, t); L.tagBukti(ctx, 5, l);
    L.foto(ctx, "esai_tangga", 1300, 170, 500, { src: [0, 0, 2200, 1150], a: ramp(l, 0.1, 0.5), sumber: L.ESAI, sumberA: ramp(l, 0.1, 0.5) });
    const T = [0.2, tTuj, tLim, tDel, tSat, tDet], bx = 200, by = 780, bw = 160, gap = 22;
    TANGGA.forEach(([th, s, sec], i) => { const p = L.pop(l, T[i] - 0.1); if (p.a <= 0) return; const h = 40 + Math.log10(sec) / Math.log10(180000) * 520; const x = bx + i * (bw + gap);
      ctx.save(); ctx.globalAlpha *= p.a; const hh = h * lerp(0.2, 1, eout(clamp(p.sp)));
      if (i === 0) { ctx.fillStyle = C.p2; ctx.fillRect(x, by - hh, bw, hh); } else { ctx.strokeStyle = C.p2; ctx.lineWidth = 4; ctx.setLineDash([12, 8]); ctx.strokeRect(x, by - hh, bw, hh); ctx.setLineDash([]); ctx.fillStyle = D.hexA(C.p2, 0.1); ctx.fillRect(x, by - hh, bw, hh); }
      L.t(ctx, s, x + bw / 2, by - hh - 18, 34, { weight: 800, color: i ? C.ink : C.kuning, align: "center", fit: bw + 10 }); L.t(ctx, th, x + bw / 2, by + 40, 28, { mono: true, weight: 700, color: C.ink2, align: "center" }); ctx.restore(); });
    const pd = L.pop(l, tTan); if (pd.a > 0) { ctx.save(); ctx.globalAlpha *= pd.a; L.t(ctx, "data", bx + bw / 2, 880, 28, { mono: true, weight: 700, color: C.ink2, align: "center" }); L.t(ctx, "ramalan (garis lurus) →", bx + bw + gap, 880, 28, { mono: true, weight: 700, color: C.ink2 }); ctx.restore(); }
    // garis lurus menembus puncak
    const ug = ramp(l, tBuk - 0.2, 0.8); if (ug > 0) { ctx.save(); ctx.globalAlpha *= ug; ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(bx + bw / 2, 220); ctx.lineTo(lerp(bx + bw / 2, bx + 5 * (bw + gap) + bw / 2, ug), lerp(220, 660, ug)); ctx.stroke(); ctx.restore(); }
    L.stempel(ctx, L.B5S[4][0], 960, 250, L.B5S[4][1], clamp((l - tTeb) / 0.5), { size: 48, rot: -0.07 });
  };

  S.b2_12 = function (ctx, b, l, t) {
    const tNya = L.at(b, "nyata"), tBes = L.at(b, "dibesar-besarkan"), tInt = L.at(b, "inti esainya"), tKua = L.at(b, "begitu kuat");
    L.latar(ctx, t);
    const fk = 1 - ramp(l, tInt + 1.4, 0.6);
    if (fk > 0) { ctx.save(); ctx.globalAlpha *= fk;
      for (let i = 0; i < 5; i++) { const p = L.pop(l, 0.1 + i * 0.12); L.kartuBukti(ctx, 160 + i * 326, 230, 300, 470, i + 1, L.B5[i], { buka: true, size: 36, a: p.a, sp: p.sp, warna: L.STEMPEL[L.B5S[i][1]], stempel: L.B5S[i], stempelU: clamp((l - (i < 2 ? tNya : tBes) + 0.2 - i * 0.15) / 0.5), stempelSize: 24 }); }
      ctx.restore(); }
    // inti esai tetap berdiri
    const ui = ramp(l, tInt + 1.2, 0.6); if (ui > 0) { ctx.save(); ctx.globalAlpha *= ui;
      L.t(ctx, "INTI ESAI", 960, 300, 34, { mono: true, weight: 700, color: C.p2, align: "center", ls: 3 });
      L.para(ctx, "Keuntungan, pelindung, dan kekayaan dari menjual software sedang terkikis.", 960, 400, 58, 1400, { weight: 800, color: C.ink, align: "center" });
      const uq = ramp(l, tKua - 1.8, 0.6); if (uq > 0) L.t(ctx, "Mengapa bisnis software dulu begitu kuat?", 960, 680, 50, { weight: 800, color: C.kuning, align: "center", a: uq });
      ctx.restore(); }
  };

  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
