/* D21 bab 1 — dari chatbot ke agen yang chat duluan: tangga tiga tahap (menjawab, mengerjakan, datang lebih dulu), resepsionis
   vs sekretaris, linimasa 21 Okt -> 10 Des 2026, paket, 845 ribu tayangan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C, M = K.d21;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  const TAHAP = [["MENJAWAB", C.ink3], ["MENGERJAKAN", C.bl], ["DATANG LEBIH DULU", C.or]];
  function tangga(ctx, l, n, act, t) {
    TAHAP.forEach(([s, col], i) => { const u = clamp(n - i); if (u <= 0) return; const x = 110 + i * 290, y = 690 - i * 150, w = 280;
      ctx.save(); ctx.globalAlpha *= eout(u) * (act === i ? 1 : 0.55);
      ctx.fillStyle = act === i ? D.hexA(col, 0.25) : C.p1; ctx.fillRect(x, y, w, 880 - y); ctx.strokeStyle = col; ctx.lineWidth = act === i ? 4 : 2; ctx.strokeRect(x, y, w, 880 - y);
      L.t(ctx, String(i + 1), x + 24, y + 62, 52, { weight: 800, color: col }); L.para(ctx, s, x + 24, y + 116, 34, w - 40, { weight: 800, color: act === i ? C.ink : C.ink2 });
      ctx.restore(); });
  }

  S.b1_1 = function (ctx, b, l, t) {
    const tBer = L.at(b, "Kita bertanya"), tJaw = L.at(b, "AI menjawab"), tDia = L.at(b, "Kalau kita diam");
    L.latar(ctx, t);
    tangga(ctx, l, 1, 0, t);
    const p = L.pop(l, 0.1); L.panel(ctx, 1000, 170, 810, 680, { num: "1", title: "chatbot", col: C.ink3, a: p.a, sp: p.sp });
    ctx.save(); ctx.globalAlpha *= p.a;
    const q = ramp(l, tBer - 0.2, 0.4); if (q > 0) { ctx.globalAlpha = p.a * q; ctx.fillStyle = D.hexA(C.bl, 0.35); L.rr(ctx, 1300, 290, 470, 100, 18); ctx.fill(); L.t(ctx, "Apa itu agen AI?", 1330, 355, 40, { weight: 700, color: C.ink, sans: true }); }
    const j = ramp(l, tJaw - 0.2, 0.4); if (j > 0) { ctx.globalAlpha = p.a * j; ctx.fillStyle = C.p3; L.rr(ctx, 1040, 430, 560, 150, 18); ctx.fill(); for (let r = 0; r < 3; r++) { ctx.fillStyle = C.ln2; ctx.fillRect(1070, 470 + r * 34, [480, 420, 300][r], 16); } }
    ctx.globalAlpha = p.a;
    if (l > tDia) { const k = Math.floor(t * 2.4) % 2 === 0; if (k) { ctx.fillStyle = C.or; ctx.fillRect(1060, 680, 26, 50); } L.t(ctx, "... diam", 1110, 724, 48, { weight: 800, color: C.ink3, a: ramp(l, tDia, 0.5) }); }
    ctx.restore();
  };

  S.b1_2 = function (ctx, b, l, t) {
    const tAg = L.at(b, "adalah agen"), tBr = L.at(b, "membuka browser"), tKo = L.at(b, "menulis kode"), tSp = L.at(b, "mengisi spreadsheet"), tTu = L.at(b, "tetap menunggu");
    L.latar(ctx, t);
    tangga(ctx, l, 1 + ramp(l, tAg - 0.3, 0.6), 1, t);
    const win = [[tBr, "browser", 1000, 170], [tKo, "editor kode", 1410, 170], [tSp, "spreadsheet", 1000, 490]];
    win.forEach(([t0, s, x, y], i) => { const p = L.pop(l, t0 - 0.15); if (p.a <= 0) return; L.jendela(ctx, x, y, 390, 290, s, { a: p.a, sp: p.sp });
      ctx.save(); ctx.globalAlpha *= p.a; const u = ramp(l, t0, 1.2);
      if (i === 0) { ctx.fillStyle = C.p3; L.rr(ctx, x + 20, y + 66, 350, 40, 20); ctx.fill(); L.t(ctx, "cari tiket...", x + 40, y + 96, 26, { color: C.ink2 }); for (let r = 0; r < 3; r++) { ctx.fillStyle = C.ln2; ctx.fillRect(x + 24, y + 140 + r * 40, 340 * Math.min(1, u * 1.5 - r * 0.2), 18); } }
      if (i === 1) { ["def hitung():", "  total = 0", "  return total"].forEach((s2, r) => L.ketik(ctx, s2, x + 24, y + 110 + r * 50, 30, clamp(u * 3 - r), t, { color: [C.pu, C.ink, C.or][r], kursor: false })); }
      if (i === 2) { for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { ctx.strokeStyle = C.ln2; ctx.lineWidth = 1; ctx.strokeRect(x + 20 + c * 88, y + 66 + r * 52, 88, 52); if ((r * 4 + c) / 16 < u) L.t(ctx, String((r + 1) * (c + 2)), x + 64 + c * 88, y + 102 + r * 52, 26, { color: C.ink, align: "center" }); } }
      ctx.restore(); });
    const pt = L.pop(l, tTu - 0.1); if (pt.a > 0) { L.panel(ctx, 1410, 490, 390, 290, { title: "menunggu", col: C.ye, a: pt.a, sp: pt.sp, act: true });
      ctx.save(); ctx.globalAlpha *= pt.a; M.jamPasir(ctx, 1605, 660, 90, t, C.ye); L.t(ctx, "perintah?", 1605, 760, 32, { weight: 700, color: C.ye, align: "center" }); ctx.restore(); }
  };

  S.b1_3 = function (ctx, b, l, t) {
    const tTig = L.at(b, "tahap ketiga"), tRes = L.at(b, "Resepsionis menunggu"), tSek = L.at(b, "sekretaris datang"), tRap = L.at(b, "rapatmu dimulai");
    L.latar(ctx, t);
    tangga(ctx, l, 2 + ramp(l, tTig - 0.3, 0.6), 2, t);
    const pr = L.pop(l, tRes - 0.2); if (pr.a > 0) { L.panel(ctx, 1000, 170, 390, 640, { title: "resepsionis", col: C.ink3, a: pr.a, sp: pr.sp });
      ctx.save(); ctx.globalAlpha *= pr.a; ctx.fillStyle = C.p3; ctx.fillRect(1030, 600, 330, 30); M.tokoh(ctx, 1195, 600, 220, C.ink3); M.jamPasir(ctx, 1195, 330, 70, t, C.ink3); L.t(ctx, "menunggu", 1195, 760, 36, { weight: 800, color: C.ink3, align: "center" }); ctx.restore(); }
    const ps = L.pop(l, tSek - 0.2); if (ps.a > 0) { L.panel(ctx, 1420, 170, 390, 640, { title: "sekretaris", col: C.or, a: ps.a, sp: ps.sp, act: true });
      ctx.save(); ctx.globalAlpha *= ps.a; const wx = lerp(1500, 1620, eio(ramp(l, tSek, 1.4))); M.tokoh(ctx, wx, 640, 240, C.or, { wajah: "senang" });
      ctx.fillStyle = C.ye; ctx.fillRect(wx + 40, 520, 60, 76); ctx.restore();
      const pq = L.pop(l, tRap - 0.1); if (pq.a > 0) { ctx.save(); ctx.globalAlpha *= pq.a; ctx.fillStyle = C.paper; L.rr(ctx, 1440, 230, 350, 150, 16); ctx.fill();
        L.para(ctx, "Rapat 10 menit lagi. Bahan belum dibaca!", 1460, 280, 30, 320, { weight: 800, color: C.bg, sans: true }); ctx.restore(); } }
  };

  // linimasa preview -> rilis
  function linimasa(ctx, l, u, t, o = {}) {
    const x0 = 420, x1 = 1500, y = 560; ctx.strokeStyle = C.ln2; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    ctx.strokeStyle = C.or; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, clamp(u)), y); ctx.stroke();
    [[0, "21 OKT 2026", "research preview", C.ye], [1, "10 DES 2026", "dibuka untuk umum", C.gr]].forEach(([k, d, s, col]) => { if (u < k - 0.02) return; const x = lerp(x0, x1, k);
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 20, 0, Math.PI * 2); ctx.fill(); L.t(ctx, d, x, y - 50, 44, { weight: 800, color: col, align: "center" }); L.t(ctx, s, x, y + 80, 36, { weight: 700, color: C.ink, align: "center" }); });
  }

  S.b1_4 = function (ctx, b, l, t) {
    const tDua = L.at(b, "dua puluh satu Oktober"), tRes = L.at(b, "research preview"), tAS = L.at(b, "Amerika Serikat"), tDaf = L.at(b, "daftar tunggu");
    L.latar(ctx, t);
    const pw = L.pop(l, 0.1);
    // artikel perkenalan resmi (hanya judul dan tanggal; subjudulnya kini sudah diperbarui 10 Des)
    M.bukti(ctx, "web_preview", 110, 250, 980, { a: pw.a, sp: pw.sp, url: "claude.com/resources/articles/claude-duet", src: [0, 40, 2320, 640],
      sorot: [{ x: 1872, y: 616, w: 270, h: 66, u: ramp(l, tDua - 0.1, 0.5), col: C.ye }] });
    const pv = L.pop(l, 0.6);
    M.cuplikan(ctx, ["vid_intro_0", "vid_intro_2", "vid_intro_1", "vid_intro_3"], 1120, 200, 690, l - 0.6, { a: pv.a, sp: pv.sp, per: 2.9, judul: "Introducing Claude Duet", kanal: "youtube.com/watch?v=Fb-68zqcSVs · kanal Claude" });
    if (l > tDua) L.stempel(ctx, "21 OKT 2026", 600, 640, C.ye, clamp((l - tDua) / 0.4), { size: 50 });
    const pills = [[tRes, "research preview", C.ye, 420], [tAS, "hanya Amerika Serikat", C.ye, 960], [tDaf, "pakai daftar tunggu", C.re, 1500]];
    pills.forEach(([t0, s, col, x]) => { const q = L.pop(l, t0 - 0.15); if (q.a > 0) L.pil(ctx, s, x, 800, 36, col, { a: q.a, align: "center" }); });
    L.sumber(ctx, "claude.com · kanal YouTube Claude", pw.a);
  };

  S.b1_5 = function (ctx, b, l, t) {
    const tSel = L.at(b, "masa uji coba itu selesai"), tPak = L.at(b, "paket Pro"), tTan = L.at(b, "tanpa biaya tambahan"), tEro = L.at(b, "Eropa");
    L.latar(ctx, t);
    L.judul(ctx, "Perjalanan Claude Duet", 0, -1, { y: 230, size: 60 });
    linimasa(ctx, l, ramp(l, tSel - 0.8, 1.2), t);
    const pk = ["Pro", "Max", "Ultra", "Team"]; pk.forEach((s, i) => { const p = L.pop(l, tPak + i * 0.25); if (p.a > 0) L.pil(ctx, s, 1180 + i * 150, 760, 38, C.gr, { a: p.a, isi: true, align: "center" }); });
    if (l > tTan) L.stempel(ctx, "TANPA BIAYA\nTAMBAHAN", 1560, 300, C.gr, clamp((l - tTan) / 0.4), { size: 36 });
    const pe = L.pop(l, tEro - 0.1); if (pe.a > 0) { ctx.save(); ctx.globalAlpha *= pe.a; L.panel(ctx, 160, 700, 700, 150, { title: "masih menunggu", col: C.re, a: 1 });
      L.t(ctx, "Eropa · Inggris · Swiss", 190, 820, 40, { weight: 800, color: C.re, sans: true }); ctx.restore(); }
    const pt = L.pop(l, tTan + 1.0); if (pt.a > 0) L.pil(ctx, "Team aktif 17 Des", 1450, 860, 30, C.cy, { a: pt.a, align: "center" });
    L.sumber(ctx, "support.claude.com", ramp(l, tPak, 0.5) * (1 - ramp(l, tEro - 0.2, 0.3)));
  };

  S.b1_6 = function (ctx, b, l, t) {
    const tDel = L.at(b, "delapan ratus ribu"), tKur = L.at(b, "kurang dari satu hari"), tApa = L.at(b, "apa yang sebenarnya");
    L.latar(ctx, t);
    const pv = L.pop(l, 0.1);
    M.cuplikan(ctx, ["vid_rilis_0", "vid_rilis_1", "vid_rilis_2", "vid_rilis_3"], 120, 160, 1000, l - 0.1, { a: pv.a, sp: pv.sp, per: 3.4, judul: "Claude Duet: Work has a new rhythm", kanal: "youtube.com/watch?v=EGV79NQS7O0 · kanal Claude, 10 Des 2026" });
    const p = L.pop(l, tDel - 0.6); L.panel(ctx, 1240, 180, 570, 420, { num: "▶", title: "ditonton", right: "< 24 jam", col: C.re, a: p.a, sp: p.sp, act: true });
    ctx.save(); ctx.globalAlpha *= p.a; const u = ramp(l, tDel - 0.4, 1.6);
    L.t(ctx, L.fmt(Math.round(845000 * u)), 1525, 410, 110, { weight: 800, color: C.ink, align: "center" }); L.t(ctx, "tayangan", 1525, 490, 44, { weight: 700, color: C.ink2, align: "center" });
    ctx.restore();
    if (l > tKur) L.stempel(ctx, "< 1 HARI", 1640, 600, C.or, clamp((l - tKur) / 0.4), { size: 50 });
    const pa = L.pop(l, tApa - 0.2); if (pa.a > 0) { L.panel(ctx, 1240, 680, 570, 170, { num: "?", title: "pertanyaannya", col: C.or, a: pa.a, sp: pa.sp });
      ctx.save(); ctx.globalAlpha *= pa.a; L.para(ctx, "Apa yang terjadi di dalam aplikasinya?", 1270, 780, 34, 520, { weight: 800, color: C.ink, sans: true }); ctx.restore(); }
    L.sumber(ctx, "youtube.com/watch?v=EGV79NQS7O0, dilihat 11 Des 2026", ramp(l, tDel, 0.5));
  };

  M.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
