/* D32 bab 5 — Ronde 2: film Maling Tempe. Tugas dan cerita, delapan poin, lalu tiap film diputar di layar tancap besar dengan
   catatan di samping (A = Helium, B = Opus 5.6, C = Opus 5.5; nama dibuka di b5_10), nilai, keterbukaan, waktu dan biaya. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d32, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, pop = L.pop;
  const S = {}, ACAK = L.ACAK, HUR = k => "ABC"[ACAK.indexOf(k)];
  // putar film k di layar besar; daftar [[mulai di beat, detik film, laju]] (potongan terakhir yang sudah mulai yang dipakai)
  function detikFilm(l, daftar) { let d = daftar[0]; for (const x of daftar) if (l >= x[0]) d = x; return clamp(d[1] + (l - d[0]) * (d[2] == null ? 1 : d[2]), 0, 23.96); }
  function layarBesar(ctx, tt, k, detik, o = {}) {
    const w = o.w || 1180, h = w * 9 / 16, x = o.x != null ? o.x : 960 - w / 2, y = o.y || 150;
    L.layar(ctx, x, y, w, h, tt, (cx, cy, cw, ch) => { L.film(ctx, k, detik, cx, cy, cw, ch);
      ctx.fillStyle = "rgba(5,8,18,0.78)"; ctx.beginPath(); ctx.roundRect(cx + 18, cy + 18, 150, 54, 10); ctx.fill();
      t(ctx, "FILM " + (o.nama ? L.MODEL[k][0] : HUR(k)), cx + 34, cy + 56, 30, { weight: 900, color: o.nama ? L.MODEL[k][1] : C.bohlam, fit: o.nama ? 300 : 130 });
      ctx.fillStyle = "rgba(5,8,18,0.7)"; ctx.beginPath(); ctx.roundRect(cx + cw - 150, cy + ch - 62, 132, 44, 8); ctx.fill();
      t(ctx, detik.toFixed(1).replace(".", ",") + " dtk", cx + cw - 84, cy + ch - 31, 26, { mono: true, weight: 700, color: C.krem2, align: "center" }); }, { a: o.a == null ? 1 : o.a });
    return { x, y, w, h };
  }
  function catatan(ctx, s, x, y, col, l, t0, o = {}) { const p = pop(l, t0); if (p.a <= 0) return; if (o.t1 != null && l > o.t1) { const f = 1 - clamp((l - o.t1) / 0.4); if (f <= 0) return; ctx.save(); ctx.globalAlpha *= f; }
    else ctx.save(); ctx.globalAlpha *= p.a; ctx.font = `800 34px ${L.SANS}`; const w = Math.min(ctx.measureText(s).width + 60, 900);
    ctx.fillStyle = "rgba(5,8,18,0.88)"; ctx.beginPath(); ctx.roundRect(x - w / 2, y - 40, w, 74, 14); ctx.fill(); ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - 40, 10, 74);
    t(ctx, s, x + 5, y + 10, 34, { weight: 800, color: C.krem, align: "center", fit: w - 50 }); ctx.restore(); }

  S.b5_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "jauh lebih berat", 1.5), t3 = at(b, "tiga dimensi", 4), tU = at(b, "tanpa mengunduh", 9), tK = at(b, "ditulis sebagai kode", 13);
    L.spanduk(ctx, "Ronde 2: film animasi 3D dari kode", l, tB - 0.5, { y: 170, size: 52 });
    const u = ramp(l, t3 - 0.3, 0.6);
    L.layar(ctx, 560, 280, 800, 450, tt, (cx, cy, cw, ch) => { ctx.fillStyle = "#0E1322"; ctx.fillRect(cx, cy, cw, ch);
      const baris = ["const kucing = buatKucing();", "kucing.lompat(t, 8.6, 9.75);", "tempe.jatuh(t, 12.3);", "ibu.menoleh(t, 12.0);", "kamera.ikuti(kucing, t);", "judul.muncul(t, 22.5);"];
      baris.forEach((s, i) => t(ctx, s.slice(0, Math.floor(s.length * clamp((l - t3 - i * 0.6) / 0.8))), cx + 40, cy + 70 + i * 62, 32, { mono: true, weight: 600, color: i % 2 ? C.hel : C.bohlam })); }, { a: u });
    L.pil(ctx, "24 detik · 1280×720 · three.js", 960, 800, C.bohlam, l, t3 + 1, { size: 32 });
    L.pil(ctx, "tanpa unduhan gambar atau model", 420, 880, C.salah, l, tU, { size: 30, ink: C.krem });
    L.pil(ctx, "semua ditulis sebagai kode", 1500, 880, C.benar, l, tK, { size: 30, ink: C.krem });
  };
  S.b5_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.1 });
    L.spanduk(ctx, "Cerita yang sama untuk ketiganya", l, 0.2, { y: 170, size: 50 });
    const P = [["0-5 dtk", "Ibu menggoreng, membelakangi etalase", at(b, "Seorang ibu", 2.5)], ["5-12 dtk", "Kucing oranye mengendap dan mencuri tempe", at(b, "seekor kucing", 6)],
      ["12-18 dtk", "Ibu menoleh, kucing pura-pura jadi pajangan, tempe jatuh memantul", at(b, "Ketika ibu menoleh", 10.5)], ["18-24 dtk", "Akhir bebas, asalkan lucu, lalu kartu judul", at(b, "Akhir ceritanya bebas", 17)]];
    P.forEach(([w0, s, t0], i) => { const u = ramp(l, t0 - 0.2, 0.5); L.panel(ctx, 150 + i * 415, 300, 380, 470, { a: u, dy: (1 - u) * 40, col: [C.krem2, C.o56, C.hel, C.bohlam][i], isi: (x, y, w, h) => {
      t(ctx, "BABAK " + (i + 1), x + 30, y + 60, 28, { mono: true, weight: 800, color: C.bohlam, ls: 3 }); t(ctx, w0, x + 30, y + 120, 46, { weight: 900, color: C.krem });
      L.para(ctx, s, x + 30, y + 200, 34, w - 60, { weight: 700, color: C.krem2 }); } }); });
  };
  S.b5_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.spanduk(ctx, "Delapan poin penilaian", l, 0.2, { y: 160, size: 50 });
    const P = ["Warung lengkap", "Kucing jelas kucing", "Ibu penjual berproporsi wajar", "Urutan cerita sesuai waktu", "Kamera sinematik", "Gerakan seperti fisika", "Tampilan realistis", "Momen lucu + kartu judul"];
    const ph = ["kelengkapan warung", "bentuk kucing", "ibu penjual", "urutan cerita", "gerakan kamera", "fisika sungguhan", "realistis", "momen lucunya"];
    P.forEach((s, i) => { const t0 = at(b, ph[i], 1 + i * 2), u = ramp(l, t0 - 0.1, 0.4), x = 260 + (i % 2) * 720, y = 270 + Math.floor(i / 2) * 140;
      L.panel(ctx, x, y, 680, 110, { a: u, dy: (1 - u) * 20, isi: (px, py) => { t(ctx, String(i + 1), px + 50, py + 74, 54, { weight: 900, color: C.bohlam, align: "center" });
        t(ctx, s, px + 110, py + 70, 38, { weight: 800, color: C.krem, fit: 540 }); } }); });
  };
  S.b5_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 });
    layarBesar(ctx, tt, "hel", detikFilm(l, [[0, 0.5, 1]]));
    catatan(ctx, "papan nama, tabung gas, bangku plastik", 960, 960, C.bohlam, l, at(b, "papan nama", 4), { t1: at(b, "Kucingnya jelas", 11) - 0.2 });
    catatan(ctx, "kucing hampir sebesar badan ibu", 960, 960, C.salah, l, at(b, "walaupun ukurannya", 15));
  };
  S.b5_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 });
    const tP = at(b, "patung kucing", 3), tS = at(b, "menyambar tempe", 12), tK = at(b, "Kekurangannya", 18), tA = at(b, "sudut yang sama", 24);
    layarBesar(ctx, tt, "hel", detikFilm(l, [[0, 9.5, 1], [tP, 12.6, 0.8], [tS - 0.5, 18.5, 0.9], [tK, 14.5, 0.25], [tA - 0.3, 3, 1.4]]));
    catatan(ctx, "meniru pose patung kucing pembawa rezeki", 960, 960, C.benar, l, tP + 0.8, { t1: tS - 0.7 });
    catatan(ctx, "pipi menggembung penuh tempe", 960, 960, C.benar, l, tS + 0.5, { t1: tK - 0.4 });
    catatan(ctx, "tokoh seperti mainan plastik", 960, 960, C.salah, l, tK + 0.6, { t1: tA - 0.5 });
    catatan(ctx, "hanya 7 bidikan, banyak dari sudut yang sama", 960, 960, C.salah, l, tA);
  };
  S.b5_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 });
    const tM = at(b, "matanya membesar", 5), tD = at(b, "dua belas kali", 9);
    layarBesar(ctx, tt, "o56", detikFilm(l, [[0, 5.5, 1], [tM - 0.4, 13.3, 0.6], [tD - 0.3, 0.5, 2.4]]));
    catatan(ctx, "bulu halus, mata membesar saat kaget", 960, 960, C.benar, l, at(b, "Bulu kucingnya", 2.5), { t1: tD - 0.5 });
    catatan(ctx, "12 bidikan kamera", 960, 960, C.benar, l, tD);
  };
  S.b5_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 });
    const tP = at(b, "memasang papan", 4), tB = at(b, "Kucing membaca", 9), tC = at(b, "Cacatnya", 19);
    layarBesar(ctx, tt, "o56", detikFilm(l, [[0, 15.5, 1], [tP - 0.3, 18.0, 0.8], [tB - 0.2, 19.6, 0.75], [tC, 8.6, 0.35]]));
    catatan(ctx, "papan “DIJUAL Rp 5.000” untuk si “pajangan”", 960, 960, C.benar, l, tP + 0.4, { t1: tB - 0.3 });
    catatan(ctx, "wajah tersinggung, lalu kabur membawa tempe", 960, 960, C.benar, l, tB + 0.6, { t1: tC - 0.4 });
    catatan(ctx, "lengan baju ibu kadang berbentuk aneh", 960, 960, C.salah, l, tC + 0.5);
  };
  S.b5_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 });
    const tB = at(b, "bayangan panjang", 4), tT = at(b, "tiga kali", 9), tE = at(b, "tolehan terakhir", 12);
    layarBesar(ctx, tt, "o55", detikFilm(l, [[0, 1.0, 1], [tB, 6.5, 0.8], [tT - 0.3, 15.5, 1.2], [tE - 0.4, 21.2, 0.8]]));
    catatan(ctx, "cahaya sore paling dramatis", 960, 960, C.benar, l, at(b, "cahaya sore", 1.5), { t1: tT - 0.5 });
    catatan(ctx, "ibu menoleh tiga kali", 960, 960, C.benar, l, tT, { t1: tE + 2.5 });
    catatan(ctx, "meja sudah kosong", 960, 960, C.benar, l, tE + 2.6);
  };
  S.b5_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 });
    const tM = at(b, "manekin", 3), tK = at(b, "terlalu besar", 7), tE = at(b, "ekor kucing", 12);
    layarBesar(ctx, tt, "o55", detikFilm(l, [[0, 15.2, 0.3], [tK - 0.3, 10.2, 0.3], [tE - 0.3, 10.6, 0.3]]));
    catatan(ctx, "ibu seperti manekin, wajahnya gelap", 960, 960, C.salah, l, tM, { t1: tK - 0.5 });
    catatan(ctx, "kucing terlalu besar untuk etalase", 960, 960, C.salah, l, tK, { t1: tE - 0.5 });
    catatan(ctx, "ekor sempat menembus kaca (diakui sendiri)", 960, 960, C.salah, l, tE);
  };
  S.b5_10 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.spanduk(ctx, "Jawabannya", l, 0.2, { y: 160, size: 54 });
    const lw = 520, lh = 292, gap = 60, x0 = 960 - (lw * 3 + gap * 2) / 2, y = 250, ph = ["Gemini Helium", "Film B", "Film C"];
    const T = [at(b, "Film A dibuat", 2.2), at(b, "Film B dibuat", 5), at(b, "Film C dibuat", 7.8)];
    ACAK.forEach((k, i) => { const x = x0 + i * (lw + gap);
      L.layar(ctx, x, y, lw, lh, tt, (cx, cy, cw, ch) => L.film(ctx, k, 14 + ((tt * 0.8) % 6), cx, cy, cw, ch));
      t(ctx, "ABC"[i], x + lw / 2, y + lh + 80, 64, { weight: 900, color: C.bohlam, align: "center" });
      L.peserta(ctx, k, x + lw / 2, y + lh + 250, 0.72, l, T[i] + 1.0, { glow: true, alat: false }); });
    L.pil(ctx, "Tebakanmu benar?", 960, 930, C.bohlam, l, at(b, "Apakah tebakanmu", 11), { size: 34 });
  };
  S.b5_11 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t6 = at(b, "nilai delapan", 3), t5 = at(b, "tujuh setengah", 5.5), tH = at(b, "enam setengah", 8), tK = at(b, "Di atas kertas", 10), tL = at(b, "di layar", 13);
    const NIL = [["o56", "8", t6], ["o55", "7,5", t5], ["hel", "6,5", tH]];
    const f = 1 - ramp(l, tL - 0.3, 0.6);
    if (f > 0) { ctx.save(); ctx.globalAlpha *= f;
      L.spanduk(ctx, "Nilai dari 8 poin", l, 0.2, { y: 160, size: 52 });
      const G = { o56: [1, 1, 1, 1, 1, 1, 1, 1], o55: [1, 1, .5, 1, 1, 1, 1, 1], hel: [1, 1, .5, 1, .5, 1, .5, 1] };
      NIL.forEach(([k, v, t0], i) => { const x = 380 + i * 580; L.juri(ctx, x, 470, v, L.MODEL[k][1], l - t0, { ket: L.MODEL[k][0], size: 92 });
        if (l > t0) G[k].forEach((g2, j) => { const cx = x - 154 + j * 44, a = ramp(l, t0 + 0.3 + j * 0.06, 0.2); ctx.save(); ctx.globalAlpha *= a;
          ctx.fillStyle = g2 === 1 ? C.benar : C.bohlam; ctx.beginPath(); ctx.arc(cx, 820, 17, 0, Math.PI * 2); ctx.fill();
          t(ctx, g2 === 1 ? "✓" : "½", cx, 830, 24, { weight: 900, color: "#10131C", align: "center" }); ctx.restore(); }); });
      L.pil(ctx, "selisihnya kecil di atas kertas", 960, 940, C.krem, l, tK, { size: 30 }); ctx.restore(); }
    if (l > tL - 0.3) { const a = ramp(l, tL - 0.3, 0.6); ctx.save(); ctx.globalAlpha *= a; L.spanduk(ctx, "Tetapi di layar, bedanya terasa", l, tL - 0.3, { y: 160, size: 50 });
      ["o56", "o55", "hel"].forEach((k, i) => { const x = 120 + i * 580;
        L.layar(ctx, x + 30, 330, 500, 281, tt, (cx, cy, cw, ch) => L.film(ctx, k, [13.6, 19.5, 16.5][i] + ((l - tL) * 0.5) % 2, cx, cy, cw, ch));
        t(ctx, L.MODEL[k][0], x + 280, 760, 44, { weight: 900, color: L.MODEL[k][1], align: "center" }); }); ctx.restore(); }
  };
  S.b5_12 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 });
    const tC = at(b, "memakai Claude", 3), tG = at(b, "GitHub", 7.5), tD = at(b, "deskripsi", 13);
    L.spanduk(ctx, "Keterbukaan", l, 0.2, { y: 160, size: 52 });
    L.panel(ctx, 360, 260, 1200, 150, { a: ramp(l, tC - 0.3, 0.5), col: C.o56, isi: (x, y, w, h) => L.para(ctx, "Kanal ini memakai Claude untuk produksi video.", x + 50, y + 92, 46, w - 100, { weight: 800, color: C.krem }) });
    L.panel(ctx, 360, 450, 1200, 330, { a: ramp(l, tG - 0.3, 0.5), isi: (x, y, w, h) => {
      t(ctx, "github.com/listyantidewi1/laravel-tiga-bahasa", x + 50, y + 80, 36, { mono: true, weight: 700, color: C.bohlam, fit: w - 100 });
      ["uji-gratis/d32/hasil/A/opus56/", "uji-gratis/d32/hasil/A/opus55/", "uji-gratis/d32/hasil/A/helium/"].forEach((s, i) =>
        t(ctx, s, x + 90, y + 160 + i * 56, 32, { mono: true, weight: 600, color: C.krem2, a: ramp(l, tG + 0.6 + i * 0.4, 0.3) })); } });
    L.pil(ctx, "tautan di deskripsi", 960, 880, C.bohlam, l, tD, { size: 32 });
  };
  function batang(ctx, l, R, maks, y0, gap) { R.forEach(([n, col, s, lab, t0], i) => { const y = y0 + i * gap, u = eio(clamp((l - t0) / 1.0)); if (l < t0 - 0.2) return;
    t(ctx, n, 200, y + 56, 42, { weight: 900, color: col }); ctx.fillStyle = "rgba(255,255,255,0.08)"; ctx.fillRect(560, y, 1000, 80);
    ctx.fillStyle = col; ctx.fillRect(560, y, 1000 * s / maks * u, 80); if (u > 0.2) t(ctx, lab, 580 + 1000 * s / maks * u, y + 56, 38, { weight: 800, color: C.krem }); }); }
  S.b5_13 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tH = at(b, "delapan menit", 4), tQ = at(b, "dua persen", 7), t6 = at(b, "empat puluh satu", 12), t5 = at(b, "tiga puluh delapan", 16);
    L.spanduk(ctx, "Lama bekerja (batas 45 menit)", l, 0.3, { y: 170, size: 50 });
    batang(ctx, l, [["Gemini Helium", C.hel, 8.4, "8 menit", tH], ["Opus 5.6", C.o56, 41.2, "41 menit", t6], ["Opus 5.5", C.o55, 38.4, "38 menit", t5]], 45, 320, 150);
    ctx.fillStyle = "rgba(255,210,122,0.5)"; ctx.fillRect(1559, 300, 4, 460); t(ctx, "45", 1561, 290, 28, { weight: 800, color: C.bohlam, align: "center" });
    L.pil(ctx, "±2% kuota mingguan Gemini", 960, 860, C.hel, l, tQ, { size: 32 });
  };
  S.b5_14 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tG = at(b, "seratus empat puluh tiga", 3), t9 = at(b, "seratus delapan puluh sembilan", 7), tB = at(b, "sembilan dolar", 13), tT = at(b, "tidak membayar", 21), tA = at(b, "perkiraan Claude Code", 27);
    const fb = 1 - ramp(l, tB - 0.4, 0.5);
    if (fb > 0) { ctx.save(); ctx.globalAlpha *= fb; L.spanduk(ctx, "Jumlah giliran kerja", l, 0.2, { y: 170, size: 50 });
      batang(ctx, l, [["Opus 5.6", C.o56, 143, "143 giliran", tG], ["Opus 5.5", C.o55, 189, "189 giliran", t9]], 200, 360, 180); ctx.restore(); }
    if (l > tB - 0.4) { ctx.save(); ctx.globalAlpha *= ramp(l, tB - 0.4, 0.5);
      L.papan(ctx, 460, 220, 1000, "Biaya setara API (perkiraan)", [["Opus 5.6", C.o56, "$9,69"], ["Opus 5.5", C.o55, "$11,67"], ["Gemini Helium", C.hel, "kuota langganan"]], { rh: 120, pw: 360, vs: 44 });
      ctx.restore(); }
    const p = pop(l, tT); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(1440, 760); ctx.rotate(-0.12); ctx.scale(lerp(1.6, 1, p.sp), lerp(1.6, 1, p.sp));
      ctx.strokeStyle = C.merah; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-250, -60, 500, 120, 14); ctx.stroke();
      t(ctx, "DIBAYAR LANGGANAN", 0, 16, 44, { weight: 900, color: C.merah, align: "center", fit: 460 }); ctx.restore(); }
    L.pil(ctx, "angka dari Claude Code, seandainya lewat API", 760, 900, C.krem, l, tA, { size: 30 });
  };
  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
