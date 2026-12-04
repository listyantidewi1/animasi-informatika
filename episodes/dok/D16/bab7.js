/* D16 bab 7 — Paragraf yang dilewatkan: halaman /vault kembali, jurnal fraktal, lompat ke catatan acak, gembok terbuka
   (pertanyaan otomatisasi + "ia tidak mau"), kutipan "Don't delegate understanding.", merapikan vs memahami,
   kemiripan dengan gagasan Karpathy (administrasinya yang melelahkan), pembagian tugas manusia dan AI. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  const ISI = [["Banyak orang bertanya: bisakah proses ini diotomatiskan", 0], ["dengan model bahasa AI? Saya tidak mau.", 1],
    ["Saya menikmati prosesnya. Merawat catatan sendiri membantu", 0], ["saya memahami pola diri saya sendiri.", 0], ["Don't delegate understanding.", 1]];

  S.b7_1 = function (ctx, b, l, t) {
    const tKem = L.at(b, "kembali ke paragraf"), tSam = L.at(b, "halaman yang sama"), tTau = L.at(b, "tautan unduhan"), tCar = L.at(b, "cara ia memakai");
    L.latar(ctx, t);
    const p = L.pop(l, 0.05);
    L.halaman(ctx, 360, 200, 1200, 650, t, { a: p.a, sp: p.sp, goyang: l > tKem && l < tKem + 0.9 ? l : 0 });
    if (p.a > 0) { const a = ramp(l, tTau - 0.2, 0.4);
      if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.or; ctx.lineWidth = 4; ctx.strokeRect(400, 496, 1120, 100); ctx.restore();
        L.pil(ctx, "↓ unduh template vault", 1500, 560, 34, C.or, { align: "right", isi: true, a }); }
      L.pil(ctx, "halaman yang sama", 1560, 172, 30, C.ye, { align: "right", a: ramp(l, tSam - 0.2, 0.4) });
      L.pil(ctx, "cara Ango memakai Obsidian", 360, 172, 30, C.cy, { a: ramp(l, tCar - 0.2, 0.4) }); }
  };

  S.b7_2 = function (ctx, b, l, t) {
    const tFra = L.at(b, "jurnal fraktal"), tHar = L.at(b, "Sepanjang hari"), tBeb = L.at(b, "Beberapa hari sekali"), tBul = L.at(b, "setiap bulan"), tTah = L.at(b, "setiap tahun");
    L.latar(ctx, t);
    L.judul(ctx, "jurnal fraktal", l, tFra - 0.3, { y: 200, size: 60, col: C.ye });
    const LV = [[tHar, "sepanjang hari", "pikiran kecil", 14, 74, C.bl], [tBeb, "beberapa hari", "tinjauan", 5, 150, C.cy], [tBul, "setiap bulan", "tinjauan dari tinjauan", 2, 210, C.pu], [tTah, "setiap tahun", "tinjauan bulanan", 1, 280, C.ye]];
    const pos = LV.map(([t0, lab, ket, n, w], i) => { const y = 300 + i * 150; const gap = 1080 / n; return Array.from({ length: n }, (_, k) => [620 + gap * (k + 0.5), y + 30]); });
    LV.forEach(([t0, lab, ket, n, w, col], i) => { const a = ramp(l, t0 - 0.2, 0.5); if (a <= 0) return; const y = 300 + i * 150;
      L.t(ctx, lab, 110, y + 30, 36, { weight: 800, color: col, a }); L.t(ctx, ket, 110, y + 74, 28, { weight: 500, color: C.ink2, a });
      // garis ke tingkat sebelumnya
      if (i > 0) pos[i].forEach(([x, yy], k) => { const per = pos[i - 1].length / n; for (let j = Math.floor(k * per); j < Math.floor((k + 1) * per); j++) { const [x0, y0] = pos[i - 1][j];
          ctx.save(); ctx.globalAlpha *= a * 0.6; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y0 + 28); ctx.lineTo(x, yy - 34); ctx.stroke(); ctx.restore(); } });
      pos[i].forEach(([x, yy], k) => L.kartu(ctx, x, yy, w, 58 + i * 6, { a: a * ramp(l, t0 - 0.2 + k * 0.04, 0.3), baris: Math.min(2, i + 1), tepi: col, rot: i ? 0 : ((k * 37) % 7 - 3) * 0.02 })); });
  };

  S.b7_3 = function (ctx, b, l, t) {
    const tSet = L.at(b, "Setiap beberapa bulan"), tAca = L.at(b, "catatan acak"), tLin = L.at(b, "link yang hilang"), tIde = L.at(b, "ide lama");
    L.latar(ctx, t);
    const p = L.pop(l, 0.05);
    L.panel(ctx, 110, 160, 1700, 680, { num: "↻", title: "melompat ke catatan acak", right: "beberapa bulan sekali", col: C.ye, a: p.a, sp: p.sp });
    if (p.a <= 0) return;
    const { P } = L.graf(ctx, [130, 240, 1660, 590], t, { n: 16, label: false, seed: 23, redup: 0.75, a: p.a });
    const r = D.rng(5), seq = Array.from({ length: 12 }, () => Math.floor(r() * P.length));
    const st = (l - tAca + 0.3) / 0.7, k = Math.floor(clamp(st, 0, seq.length - 1.001)), f = eio(clamp(st - k));
    if (st > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      ctx.strokeStyle = D.hexA(C.ye, 0.6); ctx.setLineDash([10, 8]); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(...P[seq[0]]);
      for (let i = 1; i <= k; i++) ctx.lineTo(...P[seq[i]]); const a = P[seq[k]], c = P[seq[Math.min(k + 1, seq.length - 1)]]; const cur = [lerp(a[0], c[0], f), lerp(a[1], c[1], f)]; ctx.lineTo(...cur); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = C.ye; ctx.beginPath(); ctx.arc(...cur, 14, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = C.paper; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(...cur, 24 + Math.sin(t * 6) * 4, 0, Math.PI * 2); ctx.stroke();
      // link baru yang ditemukan
      const ul = ramp(l, tLin - 0.2, 0.6); if (ul > 0) { ctx.strokeStyle = C.gr; ctx.lineWidth = 5; [[1, 6], [3, 9], [4, 10]].forEach(([i, j]) => { const A = P[seq[i]], B = P[seq[j]]; ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(lerp(A[0], B[0], ul), lerp(A[1], B[1], ul)); ctx.stroke(); }); }
      ctx.restore(); }
    L.pil(ctx, "+ link yang hilang", 160, 800, 36, C.gr, { a: ramp(l, tLin, 0.4) });
    L.pil(ctx, "ide lama ditemukan lagi", 1770, 800, 36, C.ye, { align: "right", a: ramp(l, tIde - 0.2, 0.4) });
  };

  // panel paragraf besar (terjemahan bebas) supaya terbaca
  function paragraf(ctx, a, sp, act) { L.panel(ctx, 210, 220, 1500, 600, { num: "¶", title: "paragraf yang dilewatkan", right: "terjemahan bebas", col: C.ye, a, sp, act }); }

  S.b7_4 = function (ctx, b, l, t) {
    const tBan = L.at(b, "banyak orang bertanya"), tOto = L.at(b, "diotomatiskan"), tJaw = L.at(b, "Jawabannya:"), tTid = L.at(b, "tidak mau");
    L.latar(ctx, t);
    const buka = ramp(l, tBan - 0.5, 0.7), dim = ramp(l, tBan + 0.3, 0.5);
    ctx.save(); ctx.globalAlpha *= 1 - dim * 0.8; L.halaman(ctx, 360, 200, 1200, 650, t, { buka, isi: [[ISI[0][0], 0], ["", 0], ["", 0], ["", 0], ["", 0]], goyang: l < tBan - 0.5 ? l : 0 }); ctx.restore();
    const p = L.pop(l, tBan + 0.3);
    paragraf(ctx, p.a, p.sp, true);
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      L.para(ctx, "Banyak orang bertanya kepadanya:", 270, 390, 48, 1380, { weight: 700, color: C.ink2, sans: true });
      const hq = ramp(l, tOto - 0.3, 0.4); L.para(ctx, "bisakah proses ini diotomatiskan dengan model bahasa AI?", 270, 470, 52, 1380, { weight: 800, color: C.cy, sans: true, a: hq });
      L.t(ctx, "Jawabannya:", 270, 690, 48, { weight: 700, color: C.ink2, sans: true, a: ramp(l, tJaw - 0.2, 0.4) });
      L.t(ctx, "ia tidak mau.", 600, 690, 60, { weight: 800, color: C.re, sans: true, a: ramp(l, tTid - 0.2, 0.4) });
      ctx.restore(); }
    if (l > tTid + 0.3) L.stempel(ctx, "TIDAK MAU", 1500, 690, C.re, clamp((l - tTid - 0.3) / 0.4), { size: 46, rot: 0.06 });
  };

  S.b7_5 = function (ctx, b, l, t) {
    const tNik = L.at(b, "menikmati prosesnya"), tPol = L.at(b, "memahami pola"), tPen = L.at(b, "sangat pendek"), tJan = L.at(b, "jangan mendelegasikan");
    L.latar(ctx, t);
    const sh = ramp(l, tPen - 0.3, 0.6);
    ctx.save(); ctx.globalAlpha *= 1 - sh * 0.85; paragraf(ctx, 1, null, false);
    L.para(ctx, "Ia menikmati prosesnya.", 270, 400, 56, 1380, { weight: 800, color: C.gr, sans: true, a: ramp(l, tNik - 0.3, 0.4) });
    L.para(ctx, "Merawat catatan sendiri membantunya memahami pola dirinya.", 270, 520, 48, 1380, { weight: 700, color: C.ink, sans: true, a: ramp(l, tPol - 0.4, 0.4) });
    L.t(ctx, "kalimat penutupnya:", 270, 740, 40, { weight: 700, color: C.ink2, sans: true, a: ramp(l, tPen - 0.5, 0.3) });
    ctx.restore();
    const pk = L.pop(l, tJan - 0.3);
    if (pk.a > 0) { L.kutip(ctx, 260, 290, 1400, "Don't delegate understanding.", "Jangan mendelegasikan pemahaman.", "Steph Ango · stephango.com/vault", { size: 86, col: C.ye, a: pk.a, sp: pk.sp }); }
  };

  S.b7_6 = function (ctx, b, l, t) {
    const tBuk = L.at(b, "bukan berarti"), tSki = L.at(b, "merawat skill"), tDua = L.at(b, "dua pekerjaan"), tRap = L.at(b, "merapikan berkas"), tMem = L.at(b, "memahami isinya");
    L.latar(ctx, t);
    L.pil(ctx, "bukan anti AI", 960, 210, 40, C.ink2, { align: "center", a: ramp(l, tBuk - 0.2, 0.4) * (1 - ramp(l, tSki - 0.3, 0.3)) });
    L.pil(ctx, "obsidian-skills: ditulis dan dirawat Ango", 960, 210, 36, C.pu, { align: "center", a: ramp(l, tSki - 0.3, 0.4) });
    const pa = L.pop(l, tRap - 0.3), pb = L.pop(l, tMem - 0.3);
    L.panel(ctx, 160, 290, 760, 550, { num: "01", title: "MERAPIKAN BERKAS", col: C.pu, a: Math.max(pa.a, 0.3 * ramp(l, tDua, 0.4)), sp: pa.sp, act: l > tRap && l < tMem - 0.3 });
    if (pa.a > 0) { L.agen(ctx, 540, 650, 210, t, { a: pa.a }); L.pil(ctx, "boleh dibantu AI", 540, 790, 36, C.pu, { align: "center", isi: true, a: pa.a }); }
    L.panel(ctx, 1000, 290, 760, 550, { num: "02", title: "MEMAHAMI ISI", col: C.ye, a: Math.max(pb.a, 0.3 * ramp(l, tDua, 0.4)), sp: pb.sp, act: l > tMem - 0.3 });
    if (pb.a > 0) { L.orang(ctx, 1380, 690, 270, C.ye, { a: pb.a }); L.pil(ctx, "tetap tugasnya sendiri", 1380, 790, 36, C.ye, { align: "center", isi: true, a: pb.a }); }
  };

  S.b7_7 = function (ctx, b, l, t) {
    const tMen = L.at(b, "Menariknya,"), tAsl = L.at(b, "gagasan aslinya"), tLel = L.at(b, "melelahkan"), tBac = L.at(b, "membaca atau berpikir"), tAdm = L.at(b, "administrasinya");
    L.latar(ctx, t);
    const pg = L.pop(l, tMen);
    L.profil(ctx, 160, 160, 760, "Andrej Karpathy", "gagasan LLM Wiki", "AK", C.cy, { a: pg.a, sp: pg.sp, h: 170 });
    L.pil(ctx, "mirip dengan Ango", 1760, 260, 36, C.ye, { align: "right", a: ramp(l, tMen + 0.3, 0.4) });
    L.judul(ctx, "bagian yang melelahkan dari merawat catatan?", l, tLel - 0.4, { y: 420, size: 44, col: C.ink });
    const T3 = [["MEMBACA", tBac, 0], ["BERPIKIR", tBac + 0.4, 0], ["ADMINISTRASI", tAdm, 1]];
    T3.forEach(([s, t0, on], i) => { const p = L.pop(l, t0 - 0.2); if (p.a <= 0) return; const x = 160 + i * 540;
      L.panel(ctx, x, 480, 500, 340, { col: on ? C.re : C.ln2, act: !!on, a: p.a, sp: p.sp, siku: !!on });
      ctx.save(); ctx.globalAlpha *= p.a; L.t(ctx, s, x + 250, 640, on ? 52 : 56, { weight: 800, color: on ? C.re : C.ink2, align: "center", fit: 440 });
      L.pil(ctx, on ? "ini yang melelahkan" : "bukan masalahnya", x + 250, 750, 30, on ? C.re : C.ink3, { align: "center", isi: !!on });
      if (on) { L.t(ctx, "merapikan · menautkan · mencatat", x + 250, 560, 26, { weight: 600, color: C.ink2, align: "center", fit: 450 }); }
      ctx.restore(); });
    L.sumber(ctx, "gist.github.com/karpathy (LLM Wiki)", ramp(l, tAsl, 0.5));
  };

  S.b7_8 = function (ctx, b, l, t) {
    const tSat = L.at(b, "satu per satu"), tBac = L.at(b, "membaca ringkasannya"), tAra = L.at(b, "mengarahkan AI"), tTug = L.at(b, "Tugas manusia"), tPil = L.at(b, "memilih sumber"), tTan = L.at(b, "bertanya,"), tMak = L.at(b, "memikirkan maknanya"), tSis = L.at(b, "urusan AI");
    L.latar(ctx, t);
    const ps = L.pop(l, tSat - 0.3);
    L.panel(ctx, 110, 160, 720, 680, { num: "AK", title: "cara Karpathy", col: C.cy, a: ps.a, sp: ps.sp });
    if (ps.a > 0) { ctx.save(); ctx.globalAlpha *= ps.a;
      [["1", "masukkan satu sumber", tSat], ["2", "baca ringkasannya", tBac], ["3", "arahkan AI", tAra]].forEach(([n, s, t0], i) => { const a = ramp(l, t0 - 0.2, 0.4); const y = 340 + i * 150;
        L.pil(ctx, n, 170, y, 40, C.cy, { isi: true, a }); L.t(ctx, s, 262, y, 40, { weight: 800, color: C.ink, a });
        if (i < 2) L.panah(ctx, 190, y + 30, 190, y + 90, C.cy, a); });
      L.t(ctx, "lalu ulangi", 170, 770, 32, { weight: 600, color: C.ink2, a: ramp(l, tAra + 0.3, 0.4) }); ctx.restore(); }
    const pm = L.pop(l, tTug - 0.3);
    L.panel(ctx, 900, 160, 450, 680, { num: "01", title: "MANUSIA", col: C.ye, a: pm.a, sp: pm.sp, act: l > tTug && l < tSis - 0.3 });
    if (pm.a > 0) { L.orang(ctx, 1125, 400, 150, C.ye, { a: pm.a });
      [["pilih sumber", tPil], ["bertanya", tTan], ["memaknai", tMak]].forEach(([s, t0], i) => L.pil(ctx, s, 1125, 520 + i * 95, 34, C.ye, { align: "center", a: ramp(l, t0 - 0.2, 0.4) })); }
    const pa = L.pop(l, tSis - 0.4);
    L.panel(ctx, 1400, 160, 410, 680, { num: "02", title: "AI", col: C.pu, a: Math.max(pa.a, 0.25 * pm.a), sp: pa.sp, act: l > tSis - 0.3 });
    if (pa.a > 0) { L.agen(ctx, 1605, 420, 150, t, { a: pa.a });
      ["merapikan", "menautkan", "mencatat"].forEach((s, i) => L.pil(ctx, s, 1605, 520 + i * 95, 34, C.pu, { align: "center", a: pa.a * ramp(l, tSis - 0.2 + i * 0.15, 0.3) })); }
  };

  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
