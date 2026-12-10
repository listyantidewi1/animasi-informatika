/* D18 bab 1 — dua penelitian: museum Henkel 2014 (diamati vs dipotret) dan file PDF Storm & Stone 2015 (disimpan dulu),
   lalu dua kubu bertentangan dan jeda "pikirkan dulu". Jawaban belum dibuka. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d18, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {}, TAU = Math.PI * 2;

  // ikon mata & kamera
  L.ikMata = function (ctx, x, y, s, col) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * 0.1; ctx.beginPath(); ctx.moveTo(x - s * 0.5, y); ctx.quadraticCurveTo(x, y - s * 0.45, x + s * 0.5, y); ctx.quadraticCurveTo(x, y + s * 0.45, x - s * 0.5, y); ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, s * 0.14, 0, TAU); ctx.fill(); ctx.restore(); };
  L.ikKamera = function (ctx, x, y, s, col) { ctx.save(); ctx.fillStyle = col; L.rr(ctx, x - s * 0.5, y - s * 0.3, s, s * 0.62, s * 0.08); ctx.fill(); ctx.fillRect(x - s * 0.18, y - s * 0.42, s * 0.36, s * 0.14);
    ctx.fillStyle = C.bg; ctx.beginPath(); ctx.arc(x, y + 0.01 * s, s * 0.2, 0, TAU); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, s * 0.11, 0, TAU); ctx.fill(); ctx.restore(); };
  // denah museum: 8 benda di jalur tur; mode: 0 polos, 1 tandai mata/kamera, 2 hasil ingat
  L.BENDA = [[300, 360, 0], [520, 300, 1], [760, 360, 0], [980, 300, 1], [1200, 360, 0], [1420, 300, 1], [1620, 420, 0], [1620, 620, 1]];
  L.museum = function (ctx, l, t, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return;
    L.panel(ctx, 110, 160, 1700, 680, { num: "01", title: "Museum seni", right: "Henkel, 2014", col: C.ye, a, sp: o.sp });
    ctx.save(); ctx.globalAlpha *= a;
    const jl = o.jalur == null ? 1 : o.jalur; ctx.strokeStyle = D.hexA(C.ink3, 0.6); ctx.lineWidth = 4; ctx.setLineDash([10, 12]); ctx.beginPath();
    L.BENDA.forEach(([x, y], i) => { if (i / (L.BENDA.length - 1) > jl + 0.001) return; i ? ctx.lineTo(x, y + 150) : ctx.moveTo(x, y + 150); }); ctx.stroke(); ctx.setLineDash([]);
    L.BENDA.forEach(([x, y, f], i) => { ctx.fillStyle = C.p2; L.rr(ctx, x - 70, y - 60, 140, 120, 8); ctx.fill(); ctx.strokeStyle = C.ln2; ctx.lineWidth = 2; ctx.stroke();
      // bingkai lukisan / patung
      if (i % 3 === 2) { ctx.fillStyle = C.ink3; ctx.beginPath(); ctx.arc(x, y - 18, 18, 0, TAU); ctx.fill(); ctx.fillRect(x - 22, y + 2, 44, 44); }
      else { ctx.strokeStyle = [C.or, C.bl, C.ma, C.gr][i % 4]; ctx.lineWidth = 6; ctx.strokeRect(x - 46, y - 40, 92, 72); ctx.fillStyle = D.hexA([C.or, C.bl, C.ma, C.gr][i % 4], 0.35); ctx.fillRect(x - 40, y - 34, 80, 60); }
      const m = o.mode || 0, ui = ramp(l, (o.tTanda || 0) + i * 0.12, 0.3);
      if (m >= 1 && ui > 0) { ctx.save(); ctx.globalAlpha *= ui; ctx.fillStyle = "rgba(16,15,15,0.9)"; ctx.beginPath(); ctx.arc(x, y + 100, 34, 0, TAU); ctx.fill();
        f ? L.ikKamera(ctx, x, y + 100, 40, C.cy) : L.ikMata(ctx, x, y + 100, 44, C.ye); ctx.restore(); }
      if (m === 2) { const u2 = ramp(l, (o.tHasil || 0) + i * 0.1, 0.3); if (u2 > 0) { ctx.save(); ctx.globalAlpha *= u2;
        L.t(ctx, f ? "?" : "✓", x + 50, y - 40, 50, { weight: 800, color: f ? C.re : C.gr, align: "center" }); if (f) { ctx.globalAlpha *= 0.55; ctx.fillStyle = C.bg; L.rr(ctx, x - 70, y - 60, 140, 120, 8); ctx.fill(); } ctx.restore(); } }
    });
    ctx.restore(); };
  // batang perbandingan sederhana (tanpa angka)
  L.batang2 = function (ctx, x, y, h, vals, labs, cols, u, o = {}) { vals.forEach((v, i) => { const bw = o.bw || 150, bx = x + i * (bw + 70), hh = h * v * eio(clamp(u - i * 0.15));
    ctx.fillStyle = cols[i]; ctx.fillRect(bx, y - hh, bw, hh); L.t(ctx, labs[i], bx + bw / 2, y + 46, o.ls || 32, { weight: 700, color: C.ink2, align: "center" }); }); };

  S.b1_1 = function (ctx, b, l, t) {
    const tHen = L.at(b, "Linda Henkel"), tPsi = L.at(b, "psikolog"), tTah = L.at(b, "dua ribu empat belas");
    L.latar(ctx, t);
    L.judul(ctx, "Penelitian A", l, 0.1, { y: 220, size: 60, col: C.re });
    const pp = L.pop(l, tHen - 0.2);
    L.profil(ctx, 410, 330, 1100, "Linda Henkel", "psikolog, Fairfield University (Amerika Serikat)", "LH", C.ye, { a: pp.a, sp: pp.sp, h: 220 });
    if (l > tPsi) L.pil(ctx, "terbit di Psychological Science", 960, 650, 34, C.ink3, { align: "center", a: ramp(l, tPsi, 0.4) });
    if (l > tTah - 0.2) L.pil(ctx, "2014", 960, 740, 46, C.ye, { align: "center", isi: true, a: ramp(l, tTah - 0.2, 0.3) });
    L.sumber(ctx, "psychologicalscience.org (Henkel, 2014)", ramp(l, tHen, 0.4));
  };

  S.b1_2 = function (ctx, b, l, t) {
    const tMus = L.at(b, "museum seni"), tSeb = L.at(b, "Sebagian benda"), tAma = L.at(b, "diamati"), tPot = L.at(b, "dipotret.");
    L.latar(ctx, t);
    const pm = L.pop(l, 0.05);
    L.museum(ctx, l, t, { a: pm.a, sp: pm.sp, jalur: ramp(l, tMus - 0.3, 1.4), mode: l > tSeb - 0.2 ? 1 : 0, tTanda: tSeb });
    const ka = ramp(l, tAma - 0.1, 0.3), kb = ramp(l, tPot - 0.2, 0.3);
    if (ka > 0) { ctx.save(); ctx.globalAlpha *= ka; ctx.fillStyle = "rgba(16,15,15,0.92)"; L.rr(ctx, 180, 720, 360, 80, 6); ctx.fill(); L.ikMata(ctx, 230, 760, 46, C.ye); L.t(ctx, "diamati saja", 280, 772, 34, { weight: 700, color: C.ye }); ctx.restore(); }
    if (kb > 0) { ctx.save(); ctx.globalAlpha *= kb; ctx.fillStyle = "rgba(16,15,15,0.92)"; L.rr(ctx, 580, 720, 360, 80, 6); ctx.fill(); L.ikKamera(ctx, 630, 760, 46, C.cy); L.t(ctx, "dipotret", 680, 772, 34, { weight: 700, color: C.cy }); ctx.restore(); }
  };

  S.b1_3 = function (ctx, b, l, t) {
    const tKee = L.at(b, "Keesokan harinya"), tSed = L.at(b, "lebih sedikit"), tDet = L.at(b, "detailnya"), tPho = L.at(b, "photo-taking");
    L.latar(ctx, t);
    const pm = L.pop(l, 0.05);
    ctx.save(); ctx.translate(0, 0); L.museum(ctx, l, t, { a: pm.a * (1 - ramp(l, tSed + 0.6, 0.5) * 0.75), mode: 2, tHasil: tKee + 0.4 }); ctx.restore();
    if (l < tKee + 1.2) L.pil(ctx, "esok harinya: tes ingatan", 960, 820, 38, C.ye, { align: "center", isi: true, a: ramp(l, tKee - 0.2, 0.3) * (1 - ramp(l, tKee + 1.0, 0.3)) });
    const pb = L.pop(l, tSed + 0.5);
    if (pb.a > 0) { L.panel(ctx, 560, 220, 800, 560, { num: "%", title: "yang diingat", col: C.ye, a: pb.a, sp: pb.sp, act: true });
      ctx.save(); ctx.globalAlpha *= pb.a; L.batang2(ctx, 720, 640, 280, [0.85, 0.55], ["diamati", "dipotret"], [C.ye, C.cy], ramp(l, tSed + 0.6, 1.0), { bw: 200 });
      if (l > tDet) L.pil(ctx, "detail pun lebih banyak terlupa", 960, 740, 30, C.re, { align: "center", a: ramp(l, tDet, 0.3) }); ctx.restore(); }
    if (l > tPho - 0.2) L.stempel(ctx, "photo-taking\nimpairment effect", 960, 870, C.re, clamp((l - tPho + 0.2) / 0.4), { size: 40, rot: -0.02 });
  };

  // jendela file PDF berisi 10 kata
  L.KATA_A = ["meja", "sungai", "kapur", "lampu", "garam", "pintu", "awan", "batu", "kopi", "tali"];
  L.KATA_B = ["buku", "kunci", "daun", "roti", "jam", "kursi", "bola", "pasir", "tinta", "gelas"];
  L.filePdf = function (ctx, x, y, w, h, nama, kata, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return;
    L.jendela(ctx, x, y, w, h, nama, { a, sp: o.sp, isi: C.paper2 }); ctx.save(); ctx.globalAlpha *= a;
    kata.forEach((k, i) => L.t(ctx, (i + 1) + ". " + k, x + 40 + (i >= 5 ? w / 2 - 10 : 0), y + 120 + (i % 5) * 52, 34, { weight: 600, color: C.bg, a: o.redup ? 0.35 : 1 })); ctx.restore(); };

  S.b1_4 = function (ctx, b, l, t) {
    const tSto = L.at(b, "Benjamin Storm"), tSto2 = L.at(b, "Sean Stone"), tTah = L.at(b, "dua ribu lima belas"), tDua = L.at(b, "dua file PDF"), tSep = L.at(b, "sepuluh kata");
    L.latar(ctx, t);
    const out = ramp(l, tDua - 0.4, 0.5);
    if (out < 1) { ctx.save(); ctx.globalAlpha *= 1 - out; L.judul(ctx, "Penelitian B", l, 0.1, { y: 220, size: 60, col: C.gr });
      const p1 = L.pop(l, tSto - 0.2), p2 = L.pop(l, tSto2 - 0.2);
      L.profil(ctx, 140, 330, 800, "Benjamin Storm", "psikolog", "BS", C.gr, { a: p1.a, sp: p1.sp, h: 200 });
      L.profil(ctx, 980, 330, 800, "Sean Stone", "rekan peneliti", "SS", C.gr, { a: p2.a, sp: p2.sp, h: 200 });
      if (l > tTah - 0.2) L.pil(ctx, "2015", 960, 680, 46, C.gr, { align: "center", isi: true, a: ramp(l, tTah - 0.2, 0.3) }); ctx.restore(); }
    if (out > 0) { const pa = L.pop(l, tDua), pb = L.pop(l, tDua + 0.5);
      L.filePdf(ctx, 180, 220, 720, 440, "File A.pdf", L.KATA_A, { a: pa.a, sp: pa.sp }); L.filePdf(ctx, 1020, 220, 720, 440, "File B.pdf", L.KATA_B, { a: pb.a, sp: pb.sp });
      if (l > tSep - 0.2) L.pil(ctx, "masing-masing 10 kata", 960, 760, 40, C.ye, { align: "center", a: ramp(l, tSep - 0.2, 0.3) }); }
    L.sumber(ctx, "psychologicalscience.org (Storm & Stone, 2015)", ramp(l, tSto, 0.4));
  };

  S.b1_5 = function (ctx, b, l, t) {
    const tPer = L.at(b, "file pertama, lalu"), tKed = L.at(b, "file kedua, kemudian"), tDiu = L.at(b, "diuji"), tSim = L.at(b, "disimpan dulu"), tLeb = L.at(b, "lebih banyak diingat");
    L.latar(ctx, t);
    // urutan: A dipelajari -> (simpan) -> ditutup ; B dipelajari ; tes B
    const sv = ramp(l, tSim - 0.1, 0.7), pa = L.pop(l, 0.05);
    const ax = lerp(150, 120, sv), as = lerp(1, 0.55, sv);
    ctx.save(); ctx.translate(ax, 200); ctx.scale(as, as); L.filePdf(ctx, 0, 0, 680, 420, "File A.pdf", L.KATA_A, { a: pa.a, sp: pa.sp, redup: l > tKed }); ctx.restore();
    if (sv > 0) { ctx.save(); ctx.globalAlpha *= sv; L.panah(ctx, 360, 470, 360, 600, C.gr, sv); L.berkas(ctx, 250, 680, "folder/ (disimpan)", C.gr, { folder: true, size: 40 });
      L.pil(ctx, "Save", 470, 540, 34, C.gr, { isi: true }); ctx.restore(); }
    const pb = L.pop(l, tKed - 0.1);
    L.filePdf(ctx, 900, 200, 680, 420, "File B.pdf", L.KATA_B, { a: pb.a, sp: pb.sp });
    if (l > tDiu - 0.1) { const pt = L.pop(l, tDiu - 0.1); L.panel(ctx, 900, 660, 900, 200, { num: "T", title: "tes kata di File B", col: C.ye, a: pt.a, sp: pt.sp, act: l > tLeb });
      ctx.save(); ctx.globalAlpha *= pt.a; const v = l > tLeb - 0.2 ? lerp(5, 7, ramp(l, tLeb - 0.2, 0.8)) : 5; // ilustrasi arah, bukan angka penelitian
      for (let i = 0; i < 10; i++) { ctx.fillStyle = i < v ? C.gr : C.ln; ctx.fillRect(940 + i * 82, 790, 66, 34); }
      if (l > tLeb) L.pil(ctx, "lebih banyak diingat", 1750, 760, 28, C.gr, { align: "right", isi: true }); ctx.restore(); }
    if (l > tLeb) L.t(ctx, "ilustrasi arah hasil", 1790, 890, 24, { weight: 500, color: C.ink3, align: "right" });
  };

  S.b1_6 = function (ctx, b, l, t) {
    const tPer = L.at(b, "penelitian pertama"), tLup = L.at(b, "membuat kita lupa"), tKed = L.at(b, "penelitian kedua"), tLeg = L.at(b, "lebih lega");
    L.latar(ctx, t);
    const p1 = L.pop(l, tPer - 0.2), p2 = L.pop(l, tKed - 0.2);
    L.duaKubu(ctx, l, t, { t1: "museum, Henkel 2014", t2: "file, Storm & Stone 2015", k1: "MEMOTRET", k2: "MENYIMPAN FILE", a1: p1.a, sp1: p1.sp, a2: p2.a, sp2: p2.sp, act1: l > tLup && l < tKed, act2: l > tLeg, petir: ramp(l, tLeg + 0.8, 0.4) });
    if (l > tLup) L.stempel(ctx, "LUPA", 500, 780, C.re, clamp((l - tLup) / 0.4), { size: 50 });
    if (l > tLeg) L.stempel(ctx, "INGAT", 1420, 780, C.gr, clamp((l - tLeg) / 0.4), { size: 50 });
  };

  S.b1_7 = function (ctx, b, l, t) {
    const tPik = L.at(b, "Pikirkan dulu"), tBed = L.at(b, "apa yang membedakan");
    L.latar(ctx, t);
    ctx.save(); ctx.globalAlpha *= 0.45; L.duaKubu(ctx, l, t, { t1: "museum, Henkel 2014", t2: "file, Storm & Stone 2015", k1: "MEMOTRET", k2: "MENYIMPAN FILE", petir: 1 }); ctx.restore();
    L.pikir(ctx, l, tPik - 0.1, { y: 200, detik: 4.5, mulai: 0.4 });
    if (l > tBed - 0.2) { const u = ramp(l, tBed - 0.2, 0.4); ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = "rgba(16,15,15,0.94)"; L.rr(ctx, 360, 860 - 60, 1200, 96, 8); ctx.fill(); ctx.strokeStyle = C.ye; ctx.lineWidth = 3; ctx.stroke();
      L.t(ctx, "Apa yang membedakan keduanya?", 960, 866, 48, { weight: 800, color: C.ye, align: "center" }); ctx.restore(); }
  };

  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
