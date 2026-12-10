/* D18 bab 3 — jawaban teka-teki: zoom menghapus gangguan (Henkel studi 2), kutipan Henkel, penyimpanan harus andal
   (Storm & Stone), jawaban, lalu Roediger & Karpicke 2006 Eksp. 2 (5 menit 83/78/71; 1 minggu 40/56/61), gudang -> tempat latihan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d18, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {}, TAU = Math.PI * 2;

  // patung besar + bingkai kamera
  L.patung = function (ctx, x, y, s, col) { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - s * 0.62, s * 0.2, 0, TAU); ctx.fill();
    ctx.fillRect(x - s * 0.08, y - s * 0.44, s * 0.16, s * 0.1); L.rr(ctx, x - s * 0.3, y - s * 0.36, s * 0.6, s * 0.56, s * 0.08); ctx.fill();
    ctx.fillStyle = C.p3; ctx.fillRect(x - s * 0.42, y + s * 0.2, s * 0.84, s * 0.16); ctx.restore(); };
  L.bingkai = function (ctx, x, y, w, h, col, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 5; const c = 34;
    [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].forEach(([p, q, sx, sy]) => { ctx.beginPath(); ctx.moveTo(p, q + sy * c); ctx.lineTo(p, q); ctx.lineTo(p + sx * c, q); ctx.stroke(); });
    ctx.fillStyle = C.re; ctx.beginPath(); ctx.arc(x + w - 30, y + 30, 9, 0, TAU); ctx.fill(); ctx.restore(); };

  S.b3_1 = function (ctx, b, l, t) {
    const tKem = L.at(b, "kembali ke teka-teki"), tPet = L.at(b, "Petunjuk pertama"), tMus = L.at(b, "penelitian museum");
    L.latar(ctx, t);
    const pm = L.pop(l, 0.05);
    L.museum(ctx, l, t, { a: pm.a, sp: pm.sp, mode: 1, tTanda: -5 });
    if (l > tPet - 0.2) { const u = ramp(l, tPet - 0.2, 0.6); ctx.save(); ctx.globalAlpha *= u; const x = lerp(1500, 980, eio(u)), y = 420;
      ctx.strokeStyle = C.ye; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(x, y, 90, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 64, y + 64); ctx.lineTo(x + 150, y + 150); ctx.stroke(); ctx.restore();
      L.pil(ctx, "petunjuk #1", 960, 790, 40, C.ye, { align: "center", isi: true, a: u }); }
  };

  S.b3_2 = function (ctx, b, l, t) {
    const tPer = L.at(b, "percobaan kedua"), tZoo = L.at(b, "dengan zoom"), tKep = L.at(b, "kepala sebuah patung"), tHil = L.at(b, "itu hilang"), tBah = L.at(b, "Bahkan");
    L.latar(ctx, t);
    const pp = L.pop(l, 0.05);
    L.panel(ctx, 110, 160, 820, 680, { num: "02", title: "percobaan kedua", right: "zoom", col: C.ye, a: pp.a, sp: pp.sp });
    if (pp.a > 0) { ctx.save(); ctx.globalAlpha *= pp.a; L.patung(ctx, 520, 660, 520, C.ink3);
      const z = ramp(l, tZoo - 0.1, 0.9), fx = lerp(180, 390, z), fy = lerp(260, 270, z), fw = lerp(680, 260, z), fh = lerp(540, 220, z);
      L.bingkai(ctx, fx, fy, fw, fh, l > tKep ? C.cy : C.ink2); if (l > tKep - 0.2) L.pil(ctx, "hanya kepala", 520, 800, 34, C.cy, { align: "center", a: ramp(l, tKep - 0.2, 0.3) }); ctx.restore(); }
    const pb = L.pop(l, tHil - 0.6);
    if (pb.a > 0) { L.panel(ctx, 990, 160, 820, 680, { num: "%", title: "yang diingat", col: C.ye, a: pb.a, sp: pb.sp, act: l > tHil });
      ctx.save(); ctx.globalAlpha *= pb.a; L.batang2(ctx, 1080, 700, 380, [0.85, 0.55, 0.85], ["diamati", "dipotret", "zoom"], [C.ye, C.cy, C.gr], ramp(l, tHil - 0.5, 1.2), { bw: 160, ls: 30 });
      if (l > tBah) L.pil(ctx, "bagian di luar bingkai pun diingat", 1400, 800, 28, C.gr, { align: "center", a: ramp(l, tBah, 0.3) }); ctx.restore(); }
  };

  S.b3_3 = function (ctx, b, l, t) {
    const tPer = L.at(b, "perhatian"), tMem = L.at(b, "harus memilih"), tOta = L.at(b, "otak ikut bekerja"), tHen = L.at(b, "Henkel sendiri"), tBuk = L.at(b, "bukan sekadar");
    L.latar(ctx, t);
    const out = ramp(l, tHen - 0.4, 0.5);
    if (out < 1) { ctx.save(); ctx.globalAlpha *= 1 - out; L.judul(ctx, "Bedanya ada di PERHATIAN", l, tPer - 0.4, { y: 300, size: 80, col: C.ye });
      if (l > tMem) L.pil(ctx, "memilih bagian yang penting", 960, 470, 44, C.cy, { align: "center", a: ramp(l, tMem, 0.3) });
      if (l > tOta) L.pil(ctx, "otak ikut bekerja", 960, 580, 44, C.gr, { align: "center", isi: true, a: ramp(l, tOta, 0.3) }); ctx.restore(); }
    const pq = L.pop(l, tHen - 0.2);
    if (pq.a > 0) L.kutip(ctx, 210, 220, 1500, "In order to remember, we have to access and interact with the photos, rather than just amass them.", "Untuk mengingat, kita harus membuka dan berinteraksi dengan foto itu, bukan sekadar menimbunnya.", "Linda Henkel, siaran pers APS", { a: pq.a, sp: pq.sp, col: C.ye, size: 50 });
    if (l > tBuk) L.pil(ctx, "berinteraksi, bukan menimbun", 960, 760, 40, C.ye, { align: "center", isi: true, a: ramp(l, tBuk, 0.3) });
  };

  S.b3_4 = function (ctx, b, l, t) {
    const tPet = L.at(b, "Petunjuk kedua"), tHil = L.at(b, "Efek baiknya hilang"), tMun = L.at(b, "mungkin tidak bisa"), tArt = L.at(b, "Artinya"), tAnd = L.at(b, "bisa diandalkan");
    L.latar(ctx, t);
    L.pil(ctx, "petunjuk #2", 960, 220, 40, C.gr, { align: "center", isi: true, a: ramp(l, tPet - 0.2, 0.3) });
    const p = L.pop(l, tHil - 0.5);
    L.panel(ctx, 210, 290, 700, 480, { num: "F", title: "folder penyimpanan", col: l > tMun ? C.re : C.gr, a: p.a, sp: p.sp, act: true });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; L.berkas(ctx, 300, 520, "File A.pdf", C.gr, { size: 56 });
      if (l > tMun) { const u = ramp(l, tMun, 0.4); ctx.strokeStyle = C.re; ctx.lineWidth = 7; ctx.globalAlpha *= u; ctx.beginPath(); ctx.moveTo(300, 440); ctx.lineTo(380, 520); ctx.lineTo(340, 560); ctx.lineTo(420, 640); ctx.stroke();
        L.t(ctx, "“mungkin hilang”", 560, 680, 40, { weight: 800, color: C.re, align: "center" }); } ctx.restore(); }
    const pb = L.pop(l, tHil);
    if (pb.a > 0) { L.panel(ctx, 1010, 290, 700, 480, { num: "T", title: "ingat File B", col: C.ye, a: pb.a, sp: pb.sp });
      ctx.save(); ctx.globalAlpha *= pb.a; const v = l > tMun ? lerp(0.75, 0.5, ramp(l, tMun + 0.3, 0.8)) : 0.75; L.batang2(ctx, 1200, 700, 280, [v], [l > tMun ? "tidak andal" : "disimpan"], [l > tMun ? C.re : C.gr], 1, { bw: 300 }); ctx.restore(); }
    if (l > tArt) { ctx.save(); ctx.globalAlpha *= ramp(l, tArt, 0.4); ctx.fillStyle = "rgba(16,15,15,0.95)"; L.rr(ctx, 260, 800, 1400, 90, 8); ctx.fill(); ctx.strokeStyle = C.gr; ctx.lineWidth = 3; ctx.stroke();
      L.t(ctx, "menyimpan membantu kalau tempatnya bisa diandalkan", 960, 860, 40, { weight: 800, color: C.gr, align: "center", fit: 1340 }); ctx.restore(); }
  };

  S.b3_5 = function (ctx, b, l, t) {
    const tJaw = L.at(b, "inilah jawabannya"), tBan = L.at(b, "akan membantu"), tKos = L.at(b, "mengosongkan kepala"), tRug = L.at(b, "akan merugikan"), tPen = L.at(b, "pengganti berpikir");
    L.latar(ctx, t);
    L.judul(ctx, "Jawabannya", l, tJaw - 0.2, { y: 190, size: 64, col: C.gr });
    const p1 = L.pop(l, tBan - 0.2), p2 = L.pop(l, tRug - 0.2);
    L.panel(ctx, 110, 260, 820, 520, { num: "✓", title: "menyimpan MEMBANTU", col: C.gr, a: p1.a, sp: p1.sp, act: l > tBan && l < tRug });
    if (p1.a > 0) { ctx.save(); ctx.globalAlpha *= p1.a; L.para(ctx, "kalau tujuannya mengosongkan kepala supaya bisa belajar hal yang baru", 160, 420, 50, 720, { weight: 800, color: C.ink, sans: true, a: ramp(l, tKos - 0.3, 0.5) });
      L.pil(ctx, "titipkan, lalu belajar", 160, 720, 34, C.gr, { isi: true, a: ramp(l, tKos + 0.8, 0.4) }); ctx.restore(); }
    L.panel(ctx, 990, 260, 820, 520, { num: "✗", title: "menyimpan MERUGIKAN", col: C.re, a: p2.a, sp: p2.sp, act: l > tRug });
    if (p2.a > 0) { ctx.save(); ctx.globalAlpha *= p2.a; L.para(ctx, "kalau kita memakainya sebagai pengganti berpikir", 1040, 420, 50, 720, { weight: 800, color: C.ink, sans: true, a: ramp(l, tPen - 0.6, 0.5) });
      L.pil(ctx, "simpan, lalu lupa", 1040, 720, 34, C.re, { isi: true, a: ramp(l, tPen + 0.3, 0.4) }); ctx.restore(); }
  };

  // tiga baris pola B/T
  L.POLA = [["BBBB", C.re, "baca 4 kali"], ["BBBT", C.ye, "baca 3 + ingat 1"], ["BTTT", C.gr, "baca 1 + ingat 3"]];
  L.pola = function (ctx, x, y, u, o = {}) { L.POLA.forEach(([p, col, s], i) => { const a = clamp(u * 3 - i); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
      for (let k = 0; k < 4; k++) { const tt = p[k] === "T"; ctx.fillStyle = tt ? D.hexA(C.gr, 0.85) : D.hexA(C.bl, 0.75); L.rr(ctx, x + k * 96, y + i * 120, 84, 84, 8); ctx.fill();
        L.t(ctx, tt ? "✎" : "B", x + k * 96 + 42, y + i * 120 + 58, 40, { weight: 800, color: C.bg, align: "center" }); }
      L.t(ctx, s, x + 410, y + i * 120 + 56, o.size || 34, { weight: 700, color: col }); ctx.restore(); }); };

  S.b3_6 = function (ctx, b, l, t) {
    const tSat = L.at(b, "satu penelitian lagi"), tRoe = L.at(b, "Henry Roediger"), tKar = L.at(b, "Jeffrey Karpicke"), tTig = L.at(b, "tiga cara");
    L.latar(ctx, t);
    L.judul(ctx, "Penelitian C", l, tSat - 0.2, { y: 210, size: 60, col: C.bl });
    const p1 = L.pop(l, tRoe - 0.2), p2 = L.pop(l, tKar - 0.2);
    L.profil(ctx, 140, 300, 800, "Henry Roediger", "psikolog", "HR", C.bl, { a: p1.a, sp: p1.sp, h: 200 });
    L.profil(ctx, 980, 300, 800, "Jeffrey Karpicke", "psikolog", "JK", C.bl, { a: p2.a, sp: p2.sp, h: 200 });
    L.pil(ctx, "2006", 960, 600, 46, C.bl, { align: "center", isi: true, a: ramp(l, tRoe - 0.4, 0.3) });
    if (l > tTig - 0.2) L.pil(ctx, "satu bacaan, tiga cara belajar", 960, 720, 40, C.ye, { align: "center", a: ramp(l, tTig - 0.2, 0.3) });
    L.sumber(ctx, "Roediger & Karpicke 2006, Psychological Science, Eksperimen 2", ramp(l, tRoe, 0.4));
  };

  S.b3_7 = function (ctx, b, l, t) {
    const t1 = L.at(b, "Kelompok pertama"), t2 = L.at(b, "Kelompok kedua"), t3 = L.at(b, "Kelompok ketiga"), tTan = L.at(b, "tanpa melihat");
    L.latar(ctx, t);
    const p = L.pop(l, 0.05);
    L.panel(ctx, 260, 180, 1400, 640, { num: "03", title: "tiga kelompok", right: "B = baca, ✎ = tulis dari ingatan", col: C.bl, a: p.a, sp: p.sp });
    const u = l < t2 - 0.2 ? 0.34 * ramp(l, t1 - 0.2, 0.4) : l < t3 - 0.2 ? 0.34 + 0.33 * ramp(l, t2 - 0.2, 0.4) : 0.67 + 0.33 * ramp(l, t3 - 0.2, 0.4);
    L.pola(ctx, 360, 320, u * 3 / 3 * 1.0001, { size: 40 });
    if (l > tTan - 0.2) L.pil(ctx, "tanpa melihat bacaan", 1290, 740, 34, C.gr, { align: "center", isi: true, a: ramp(l, tTan - 0.2, 0.3) });
  };

  // grafik dua titik waktu: 5 menit dan 1 minggu
  L.GRAF3 = [[0.83, 0.40], [0.78, 0.56], [0.71, 0.61]];
  L.grafRK = function (ctx, x, y, w, h, l, tA, tB, o = {}) { // tA: muncul titik 5 menit, tB: garis ke 1 minggu
    const yy = v => y + h - (v - 0.3) / 0.6 * h;
    ctx.strokeStyle = C.ln2; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.stroke();
    [0.4, 0.6, 0.8].forEach(v => { L.t(ctx, Math.round(v * 100) + "%", x - 16, yy(v) + 10, 26, { weight: 500, color: C.ink3, align: "right" }); ctx.strokeStyle = D.hexA(C.ln2, 0.4); ctx.beginPath(); ctx.moveTo(x, yy(v)); ctx.lineTo(x + w, yy(v)); ctx.stroke(); });
    L.t(ctx, "5 menit", x + w * 0.15, y + h + 46, 30, { weight: 700, color: C.ink2, align: "center" }); L.t(ctx, "1 minggu", x + w * 0.85, y + h + 46, 30, { weight: 700, color: C.ink2, align: "center" });
    L.GRAF3.forEach(([a, bb], i) => { const col = L.POLA[i][1], ua = ramp(l, tA + i * 0.15, 0.3); if (ua <= 0) return;
      const x0 = x + w * 0.15, x1 = x + w * 0.85, ub = ramp(l, tB + i * 0.2, 0.9);
      ctx.save(); ctx.globalAlpha *= ua; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x0, yy(a), 12, 0, TAU); ctx.fill();
      L.t(ctx, Math.round(a * 100) + "%", x0 - 24, yy(a) + 10 + (i - 1) * 14, 28, { weight: 800, color: col, align: "right" });
      if (ub > 0) { const xe = lerp(x0, x1, ub), ye = lerp(yy(a), yy(bb), ub); ctx.strokeStyle = col; ctx.lineWidth = o.tebal && i === o.tebal ? 8 : 5; ctx.beginPath(); ctx.moveTo(x0, yy(a)); ctx.lineTo(xe, ye); ctx.stroke();
        if (ub >= 1) { ctx.beginPath(); ctx.arc(x1, yy(bb), 12, 0, TAU); ctx.fill(); L.t(ctx, Math.round(bb * 100) + "%  " + L.POLA[i][2], x1 + 26, yy(bb) + 10, 30, { weight: 800, color: col }); } }
      ctx.restore(); }); };

  S.b3_8 = function (ctx, b, l, t) {
    const tLim = L.at(b, "Lima menit kemudian"), tMen = L.at(b, "memang menang"), tSem = L.at(b, "seminggu kemudian"), tBer = L.at(b, "berbalik"), t40 = L.at(b, "empat puluh persen"), t61 = L.at(b, "enam puluh satu");
    L.latar(ctx, t);
    const p = L.pop(l, 0.05);
    L.panel(ctx, 110, 160, 1700, 700, { num: "%", title: "isi bacaan yang diingat", right: "Roediger & Karpicke 2006", col: C.bl, a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; L.grafRK(ctx, 330, 290, 1000, 440, l, tLim, tSem + 0.2, { tebal: l > t61 ? 2 : null }); ctx.restore(); }
    if (l > tMen && l < tSem) L.pil(ctx, "membaca ulang menang", 560, 270, 30, C.re, { align: "center", a: ramp(l, tMen, 0.3) });
    if (l > tBer) L.stempel(ctx, "BERBALIK", 1560, 300, C.ye, clamp((l - tBer) / 0.4), { size: 44 });
  };

  S.b3_9 = function (ctx, b, l, t) {
    const tMen = L.at(b, "paling mengejutkan"), tYak = L.at(b, "paling yakin"), tNya = L.at(b, "terasa nyaman"), tUsa = L.at(b, "usaha untuk mengeluarkan");
    L.latar(ctx, t);
    L.panel(ctx, 110, 160, 1700, 700, { num: "%", title: "isi bacaan yang diingat", right: "Roediger & Karpicke 2006", col: C.bl });
    L.grafRK(ctx, 330, 290, 1000, 440, l, -10, -10, { tebal: 2 });
    if (l > tYak - 0.2) { const u = ramp(l, tYak - 0.2, 0.4); ctx.save(); ctx.globalAlpha *= u; L.pil(ctx, "paling yakin akan ingat", 1580, 780, 30, C.re, { isi: true, align: "center" }); L.panah(ctx, 1500, 740, 1420, 690, C.re, u, { lw: 4 }); ctx.restore(); }
    if (l > tNya) L.pil(ctx, "membaca ulang = terasa nyaman", 700, 830, 32, C.ink3, { align: "center", a: ramp(l, tNya, 0.3) });
    if (l > tUsa - 0.2) L.pil(ctx, "mengeluarkan isi kepala = bertahan", 1360, 380, 32, C.gr, { isi: true, a: ramp(l, tUsa - 0.2, 0.3) });
  };

  S.b3_10 = function (ctx, b, l, t) {
    const tGud = L.at(b, "bukanlah gudang"), tLat = L.at(b, "tempat latihan"), tTit = L.at(b, "menitipkan bahan"), tOla = L.at(b, "mengolahnya"), tUji = L.at(b, "menguji dirimu");
    L.latar(ctx, t);
    const pg = L.pop(l, tGud - 0.4), sw = ramp(l, tLat - 0.2, 0.7);
    // gudang (kotak penuh kardus) -> tempat latihan (barbel + kartu)
    ctx.save(); ctx.globalAlpha *= pg.a;
    L.panel(ctx, 460, 190, 1000, 560, { num: sw < 0.5 ? "✗" : "✓", title: sw < 0.5 ? "gudang" : "tempat latihan", col: sw < 0.5 ? C.re : C.gr, act: true, sp: pg.sp });
    if (sw < 1) { ctx.save(); ctx.globalAlpha *= 1 - sw; for (let i = 0; i < 12; i++) { const x = 560 + (i % 4) * 200, y = 320 + Math.floor(i / 4) * 130; ctx.fillStyle = "#8A6A3C"; ctx.fillRect(x, y, 170, 110); ctx.strokeStyle = "#5C4526"; ctx.lineWidth = 3; ctx.strokeRect(x, y, 170, 110); ctx.fillStyle = "#5C4526"; ctx.fillRect(x + 70, y, 30, 110); } ctx.restore(); }
    if (sw > 0) { ctx.save(); ctx.globalAlpha *= sw; ctx.fillStyle = C.ink2; ctx.fillRect(640, 470, 640, 22); [[600, 400, 50, 160], [660, 420, 30, 120], [1230, 420, 30, 120], [1270, 400, 50, 160]].forEach(([x, y, w, h]) => { ctx.fillStyle = C.gr; L.rr(ctx, x, y, w, h, 8); ctx.fill(); });
      [[tTit, "titipkan", C.or], [tOla, "olah", C.cy], [tUji, "uji dirimu", C.ye]].forEach(([t0, s, col], i) => L.pil(ctx, s, 640 + i * 300, 660, 38, col, { isi: true, a: ramp(l, t0 - 0.2, 0.3) })); ctx.restore(); }
    ctx.restore();
  };

  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
