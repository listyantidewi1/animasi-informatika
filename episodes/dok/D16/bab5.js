/* D16 bab 5 — Wiki yang ditulis AI: gagasan LLM Wiki (Karpathy, April 2026), RAG membongkar tumpukan tiap kali ditanya,
   tidak ada yang tersimpan, sekretaris kelas + buku rangkuman, tiga lapis, perumpamaan IDE, kembali ke VAULT = REPOSITORI. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  // tumpukan dokumen (kartu bertumpuk acak)
  L.tumpukan = function (ctx, cx, cy, n, t, o = {}) { const r = D.rng(o.seed || 7);
    for (let i = 0; i < n; i++) { const dx = (r() - 0.5) * (o.w || 260), dy = -i * (o.dy || 9) + (r() - 0.5) * 20, rot = (r() - 0.5) * 0.5;
      const ok = o.ambil && o.ambil.includes(i); if (ok && o.u > 0) continue;
      L.kartu(ctx, cx + dx, cy + dy, 170, 120, { rot, baris: 3, a: o.a, isi: i % 3 ? C.paper : C.paper2 }); } };

  S.b5_1 = function (ctx, b, l, t) {
    const tTib = L.at(b, "tiba-tiba"), tKar = L.at(b, "Andrej Karpathy"), tApr = L.at(b, "April"), tWik = L.at(b, "LLM Wiki");
    L.latar(ctx, t);
    // banyak vault tersambung ke agen
    const pv = L.pop(l, 0.1);
    L.panel(ctx, 110, 160, 820, 680, { num: "?", title: "mengapa tiba-tiba?", col: C.cy, a: pv.a, sp: pv.sp });
    if (pv.a > 0) { ctx.save(); ctx.globalAlpha *= pv.a;
      for (let i = 0; i < 6; i++) { const x = 180 + (i % 3) * 250, y = 330 + Math.floor(i / 3) * 260, u = ramp(l, 0.3 + i * 0.35 + (tTib - 0.5) * 0, 0.5);
        L.berkas(ctx, x, y, "vault/", C.ye, { folder: true, size: 34, a: u });
        L.agen(ctx, x + 70, y + 160, 90, t + i, { a: u * ramp(l, tTib - 0.2, 0.5) });
        if (l > tTib) { ctx.strokeStyle = D.hexA(C.pu, 0.7); ctx.setLineDash([6, 6]); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 40, y + 14); ctx.lineTo(x + 70, y + 50); ctx.stroke(); ctx.setLineDash([]); } }
      ctx.restore(); }
    const pk = L.pop(l, tKar - 0.2);
    L.profil(ctx, 1000, 160, 810, "Andrej Karpathy", "peneliti AI", "AK", C.cy, { a: pk.a, sp: pk.sp, h: 200 });
    const pg = L.pop(l, L.at(b, "gagasan") - 0.2);
    if (pg.a > 0) { L.panel(ctx, 1000, 410, 810, 430, { num: "01", title: "gagasan", right: "April 2026", col: C.ye, a: pg.a, sp: pg.sp, act: l > tWik });
      ctx.save(); ctx.globalAlpha *= pg.a; L.ketik(ctx, "LLM Wiki", 1050, 640, 110, ramp(l, tWik - 0.2, 0.6), t, { weight: 800, color: C.ye });
      L.t(ctx, "wiki yang ditulis dan dirawat AI", 1050, 740, 36, { weight: 600, color: C.ink2, a: ramp(l, tWik + 0.4, 0.5) }); ctx.restore(); }
    L.sumber(ctx, "gist.github.com/karpathy (LLM Wiki)", ramp(l, tKar, 0.5));
  };

  S.b5_2 = function (ctx, b, l, t) {
    const tUmu = L.at(b, "lebih umum"), tRag = L.at(b, "RAG."), tTan = L.at(b, "kamu bertanya"), tBon = L.at(b, "membongkar"), tPot = L.at(b, "potongan"), tSus = L.at(b, "menyusun jawaban");
    L.latar(ctx, t);
    const p = L.pop(l, tUmu - 0.3);
    L.panel(ctx, 110, 160, 1700, 680, { num: "01", title: "cara umum: RAG", right: "dicari saat ditanya", col: C.bl, a: p.a, sp: p.sp, act: l > tRag });
    if (p.a <= 0) return;
    ctx.save(); ctx.globalAlpha *= p.a;
    L.t(ctx, "RAG", 160, 330, 90, { weight: 800, color: C.bl, a: ramp(l, tRag - 0.2, 0.4) });
    // pertanyaan
    const pq = ramp(l, tTan - 0.2, 0.4); if (pq > 0) { ctx.save(); ctx.globalAlpha *= pq; ctx.fillStyle = C.p2; L.rr(ctx, 160, 400, 460, 110, 14); ctx.fill(); ctx.strokeStyle = C.ink3; ctx.lineWidth = 2; ctx.stroke();
      L.t(ctx, "kamu bertanya", 190, 470, 40, { weight: 700, color: C.ink }); ctx.restore(); }
    // tumpukan dokumen
    const ub = ramp(l, tPot, 0.9);
    L.tumpukan(ctx, 860, 700, 14, t, { seed: 4, ambil: [3, 8, 11], u: ub });
    L.t(ctx, "tumpukan dokumenmu", 860, 800, 32, { weight: 600, color: C.ink2, align: "center" });
    // robot membongkar
    const ua = ramp(l, tBon - 0.2, 0.4); L.agen(ctx, 1120, 520, 160, t, { a: ua });
    if (l > tBon && l < tPot + 0.5) { const sh = Math.sin(t * 22) * 6; ctx.save(); ctx.translate(sh, 0); L.kartu(ctx, 960 + Math.sin(t * 5) * 60, 520 + Math.cos(t * 7) * 30, 140, 100, { rot: Math.sin(t * 6) * 0.4, baris: 3 }); ctx.restore(); }
    // potongan berpindah ke jawaban
    [0, 1, 2].forEach(i => { const u = clamp(ub * 1.3 - i * 0.15); if (u <= 0) return; const x = lerp(860, 1400 + i * 110, eio(u)), y = lerp(620, 380, eio(u));
      L.kartu(ctx, x, y, 100, 80, { baris: 2, rot: (1 - u) * 0.4, tepi: C.ye }); });
    const pj = ramp(l, tSus - 0.2, 0.4);
    if (pj > 0) { ctx.save(); ctx.globalAlpha *= pj; ctx.fillStyle = D.hexA(C.gr, 0.15); L.rr(ctx, 1320, 520, 440, 200, 10); ctx.fill(); ctx.strokeStyle = C.gr; ctx.lineWidth = 3; ctx.stroke();
      L.t(ctx, "jawaban", 1350, 580, 40, { weight: 800, color: C.gr }); ctx.fillStyle = C.ln2; [0, 1, 2].forEach(k => ctx.fillRect(1350, 620 + k * 28, [360, 300, 220][k], 12)); ctx.restore(); }
    ctx.restore();
  };

  S.b5_3 = function (ctx, b, l, t) {
    const tTid = L.at(b, "tidak ada yang tersimpan"), tBes = L.at(b, "Besok,"), tAwa = L.at(b, "dari awal lagi");
    L.latar(ctx, t);
    const hari = l > tBes ? 2 : 1;
    const p = L.pop(l, 0.05);
    L.panel(ctx, 110, 160, 1080, 680, { num: "0" + hari, title: "HARI " + hari, right: hari === 1 ? "pertanyaan A" : "pertanyaan mirip A", col: C.bl, a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      const ph = hari === 1 ? l : l - tBes;
      L.tumpukan(ctx, 450, 720, 14, t, { seed: 4 });
      L.agen(ctx, 800, 560, 170, t);
      if (ph > 0.2 && ph < 3) { ctx.save(); ctx.translate(Math.sin(t * 22) * 6, 0); L.kartu(ctx, 560 + Math.sin(t * 5) * 70, 480 + Math.cos(t * 7) * 30, 140, 100, { rot: Math.sin(t * 6) * 0.4 }); ctx.restore(); }
      L.t(ctx, "membongkar tumpukan", 650, 300, 40, { weight: 800, color: C.bl, align: "center" });
      ctx.restore(); }
    const pm = L.pop(l, tTid - 0.3);
    L.panel(ctx, 1250, 160, 560, 680, { num: "M", title: "yang tersimpan", col: C.re, a: pm.a, sp: pm.sp, act: true });
    if (pm.a > 0) { ctx.save(); ctx.globalAlpha *= pm.a; L.t(ctx, "0", 1530, 560, 220, { weight: 800, color: C.re, align: "center" });
      L.t(ctx, "catatan baru", 1530, 660, 38, { weight: 600, color: C.ink2, align: "center" }); ctx.restore(); }
    if (l > tAwa) L.stempel(ctx, "DARI AWAL LAGI", 650, 790, C.re, clamp((l - tAwa) / 0.4), { size: 46 });
  };

  S.b5_4 = function (ctx, b, l, t) {
    const tBer = L.at(b, "berbeda."), tSek = L.at(b, "sekretaris kelas"), tMat = L.at(b, "materi baru"), tBuk = L.at(b, "buku rangkuman"), tRuj = L.at(b, "rujukan"), tTen = L.at(b, "bertentangan");
    L.latar(ctx, t);
    L.judul(ctx, "gagasan Karpathy: dirawat terus", l, tBer - 0.4, { y: 200, size: 52, col: C.ye });
    const pm = L.pop(l, tMat - 0.3);
    if (pm.a > 0) { const u = ramp(l, tMat, 1.2); L.kartu(ctx, lerp(260, 560, u), 520, 220, 150, { judul: "materi baru", tepi: C.cy, a: pm.a * (1 - clamp((u - 0.85) * 6)), rot: -0.05 }); }
    const ps = L.pop(l, tSek - 0.2);
    if (ps.a > 0) { L.agen(ctx, 690, 610, 200, t, { a: ps.a, col: C.ye }); L.pil(ctx, "sekretaris kelas", 690, 700, 32, C.ye, { align: "center", a: ps.a }); }
    const pb = L.pop(l, tBuk - 0.3);
    L.panel(ctx, 900, 260, 910, 580, { num: "W", title: "BUKU RANGKUMAN KELAS", col: C.ye, a: pb.a, sp: pb.sp, act: true });
    if (pb.a > 0) { ctx.save(); ctx.globalAlpha *= pb.a;
      const rows = [["hal. 4  Normalisasi", "→ lihat hal. 9", C.cy, tBuk + 0.3], ["hal. 9  Kunci primer", "→ lihat hal. 4", C.cy, tRuj], ["hal. 12 ERD kantin", "→ lihat hal. 9", C.cy, tRuj + 0.4]];
      rows.forEach(([s, r, col, t0], i) => { const a = ramp(l, t0 - 0.2, 0.4); const y = 400 + i * 90;
        L.t(ctx, s, 940, y, 38, { weight: 700, color: C.ink, a }); L.t(ctx, r, 1780, y, 32, { weight: 600, color: col, align: "right", a }); });
      const at = ramp(l, tTen - 0.3, 0.4);
      if (at > 0) { ctx.fillStyle = D.hexA(C.re, 0.16 * at); ctx.fillRect(930, 650, 850, 110); ctx.strokeStyle = D.hexA(C.re, at); ctx.lineWidth = 3; ctx.strokeRect(930, 650, 850, 110);
        L.t(ctx, "! materi baru bertentangan", 960, 700, 36, { weight: 800, color: C.re, a: at }); L.t(ctx, "  dengan hal. 12", 960, 744, 34, { weight: 600, color: C.re, a: at }); }
      ctx.restore(); }
  };

  S.b5_5 = function (ctx, b, l, t) {
    const tTig = L.at(b, "tiga lapis"), t1 = L.at(b, "Lapis pertama"), tUba = L.at(b, "tidak boleh diubah"), t2 = L.at(b, "Lapis kedua"), tRaw = L.at(b, "dirawat oleh AI"), t3 = L.at(b, "Lapis ketiga"), tSke = L.at(b, "skema");
    L.latar(ctx, t);
    L.judul(ctx, "tiga lapis LLM Wiki", l, tTig - 0.3, { y: 200, size: 54 });
    const L3 = [[t1, "01", "SUMBER MENTAH", "artikel, modul, catatan rapat", C.bl], [t2, "02", "WIKI", "halaman yang ditulis AI", C.pu], [t3, "03", "SKEMA", "satu berkas aturan", C.or]];
    L3.forEach(([t0, n, s, ket, col], i) => { const p = L.pop(l, t0 - 0.2); if (p.a <= 0) return; const y = 250 + i * 200;
      const on = l >= t0 - 0.2 && (i === 2 || l < L3[i + 1][0] - 0.2);
      L.panel(ctx, 260, y, 1400, 170, { col, a: p.a, sp: p.sp, act: on, siku: false });
      ctx.save(); ctx.globalAlpha *= p.a; L.pil(ctx, n, 300, y + 100, 34, col, { isi: true });
      L.t(ctx, s, 400, y + 100, 56, { weight: 800, color: col }); L.t(ctx, ket, 400, y + 146, 30, { weight: 500, color: C.ink2 });
      if (i === 0) { L.gembok(ctx, 1520, y + 50, 64, 0, C.bl, { a: ramp(l, tUba - 0.2, 0.4) }); L.t(ctx, "hanya dibaca", 1520, y + 140, 28, { weight: 700, color: C.bl, align: "center", a: ramp(l, tUba - 0.2, 0.4) }); }
      if (i === 1) { L.agen(ctx, 1540, y + 138, 100, t, { a: ramp(l, tRaw - 0.2, 0.4) }); L.t(ctx, "menulis + merawat", 1440, y + 100, 30, { weight: 700, color: C.pu, align: "right", a: ramp(l, tRaw - 0.2, 0.4) }); }
      if (i === 2) { L.pil(ctx, "aturan mengelola wiki", 1180, y + 100, 30, C.or, { align: "right", a: ramp(l, L.at(b, "menjelaskan") - 0.2, 0.4) }); const a = ramp(l, tSke, 0.4); L.berkas(ctx, 1240, y + 80, "CLAUDE.md", C.or, { size: 32, a }); L.berkas(ctx, 1240, y + 130, "AGENTS.md", C.or, { size: 32, a }); }
      ctx.restore(); });
  };

  S.b5_6 = function (ctx, b, l, t) {
    const tPer = L.at(b, "perumpamaan."), tIde = L.at(b, "IDE-nya,"), tPro = L.at(b, "programmernya,"), tCod = L.at(b, "codebase-nya.");
    L.latar(ctx, t);
    const p = L.pop(l, tPer - 0.3);
    L.kutip(ctx, 160, 170, 1600, "Obsidian is the IDE; the LLM is the programmer; the wiki is the codebase.", null, "Andrej Karpathy · LLM Wiki", { size: 52, col: C.cy, a: p.a, sp: p.sp });
    const M = [["Obsidian", "IDE", tIde, C.ye], ["AI", "programmer", tPro, C.pu], ["wiki", "codebase", tCod, C.cy]];
    M.forEach(([a1, b1, t0, col], i) => { const a = ramp(l, t0 - 0.3, 0.4); if (a <= 0) return; const x = 180 + i * 540, y = 600;
      L.panel(ctx, x, y, 500, 220, { col, a, act: l > t0 - 0.3 && (i === 2 || l < M[i + 1][2] - 0.3), siku: false });
      ctx.save(); ctx.globalAlpha *= a; L.t(ctx, a1, x + 250, y + 90, 50, { weight: 800, color: C.ink, align: "center" }); L.t(ctx, "= " + b1, x + 250, y + 170, 44, { weight: 800, color: col, align: "center" }); ctx.restore(); });
  };

  S.b5_7 = function (ctx, b, l, t) {
    const tIng = L.at(b, "Ingat kalimat"), tTid = L.at(b, "tidak berbeda"), tPro = L.at(b, "para programmer");
    L.latar(ctx, t);
    L.pil(ctx, "dari bab 2", 960, 220, 36, C.ye, { align: "center", a: ramp(l, tIng - 0.2, 0.4) });
    const p = L.pop(l, tIng);
    L.panel(ctx, 260, 280, 1400, 440, { num: "=", title: "dilihat dari mata agen", col: C.or, a: p.a, sp: p.sp, act: true });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      L.t(ctx, "VAULT", 620, 540, 120, { weight: 800, color: C.ye, align: "center" });
      L.t(ctx, "=", 960, 540, 120, { weight: 800, color: C.ink3, align: "center", a: ramp(l, tTid - 0.3, 0.4) });
      L.t(ctx, "REPOSITORI", 1330, 540, 110, { weight: 800, color: C.cy, align: "center", fit: 600, a: ramp(l, tTid, 0.4) });
      L.t(ctx, "catatanmu", 620, 630, 38, { weight: 600, color: C.ink2, align: "center" }); L.t(ctx, "kode program", 1330, 630, 38, { weight: 600, color: C.ink2, align: "center", a: ramp(l, tTid, 0.4) });
      ctx.restore(); }
    const pp = ramp(l, tPro - 0.3, 0.4);
    if (pp > 0) { for (let i = 0; i < 5; i++) L.orang(ctx, 640 + i * 160, 850 + (i % 2) * 6, 110, [C.cy, C.ye, C.pu, C.gr, C.or][i], { a: pp * ramp(l, tPro - 0.3 + i * 0.1, 0.3) }); }
  };

  S.b5_8 = function (ctx, b, l, t) {
    const tPik = L.at(b, "Pikirkan dulu"), tTum = L.at(b, "membongkar tumpukan"), tBuk = L.at(b, "buku rangkuman");
    L.latar(ctx, t);
    L.pikir(ctx, l, tPik - 0.2, { y: 210, detik: 3.2, mulai: Math.max(0.5, D.speechEnd(b) - tPik + 0.2) });
    const pa = L.pop(l, tTum - 0.3), pb = L.pop(l, tBuk - 0.3);
    L.panel(ctx, 160, 290, 760, 540, { num: "A", title: "TUMPUKAN", right: "RAG", col: C.bl, a: pa.a, sp: pa.sp });
    if (pa.a > 0) { ctx.save(); ctx.globalAlpha *= pa.a; L.tumpukan(ctx, 470, 720, 12, t, { seed: 4 }); L.agen(ctx, 780, 600, 140, t); L.t(ctx, "dibongkar tiap ditanya", 200, 430, 34, { weight: 600, color: C.ink2 }); ctx.restore(); }
    L.panel(ctx, 1000, 290, 760, 540, { num: "B", title: "BUKU RANGKUMAN", right: "LLM Wiki", col: C.ye, a: pb.a, sp: pb.sp });
    if (pb.a > 0) { ctx.save(); ctx.globalAlpha *= pb.a; L.t(ctx, "dirawat terus", 1040, 430, 34, { weight: 600, color: C.ink2 });
      L.graf(ctx, [1030, 470, 700, 330], t, { n: 12, label: false, seed: 9 }); ctx.restore(); }
    L.t(ctx, "?", 960, 600, 120, { weight: 800, color: C.ye, align: "center", a: ramp(l, tBuk + 0.6, 0.4) });
  };

  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
