/* D21 bab 6 — peta persaingan agen pribadi: papan catur dengan bidak komputer cloud berlabel teks (tanpa logo), Grok Bot dan
   Muse (10 juta pengguna), Dots (GPT-6 Astra, 4.000+ aplikasi), pilihan open source di server sendiri, papan skor tanpa pemenang tunggal,
   Duet untuk kerja vs urusan pribadi. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C, M = K.d21;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  // papan: x 110..1010, y 170..850; bidak di petak (c, r)
  const BID = { duet: ["Duet", C.or, 2, 3], grok: ["Grok Bot", C.ink2, 0, 1], muse: ["Muse", C.bl, 2, 1], dots: ["Dots", C.gr, 4, 1], nod: ["n8n Nod", C.cy, 0, 4], hermes: ["Hermes Agent", C.pu, 1, 4] };
  function papan(ctx, l, t, tampil, o = {}) {
    const x0 = 110, y0 = 150, cw = 150, ch = 132;
    ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { ctx.fillStyle = (r + c) % 2 ? C.p1 : C.p2; ctx.fillRect(x0 + c * cw, y0 + r * ch, cw, ch); }
    ctx.strokeStyle = C.ln2; ctx.lineWidth = 2; ctx.strokeRect(x0, y0, cw * 6, ch * 5);
    if (o.rumah) { const u = o.rumah; ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = C.cy; ctx.lineWidth = 4; ctx.setLineDash([12, 8]); ctx.strokeRect(x0 + 6, y0 + 4 * ch + 6, cw * 2 - 12, ch - 12); ctx.setLineDash([]);
      L.gembok(ctx, x0 + cw * 2 + 30, y0 + 4 * ch + 40, 40, false, C.cy); L.t(ctx, "server sendiri", x0 + cw * 2 + 60, y0 + 4 * ch + 100, 26, { weight: 800, color: C.cy }); ctx.restore(); }
    Object.keys(BID).forEach(k => { const a = tampil[k]; if (!a) return; const [s, col, c, r] = BID[k]; const maju = o.maju && o.maju[k] ? o.maju[k] : 0;
      const x = x0 + c * cw + cw / 2, y = y0 + r * ch + ch / 2 - maju * 30, hi = o.sorot === k;
      ctx.save(); ctx.globalAlpha *= clamp(a); if (hi) { ctx.shadowColor = col; ctx.shadowBlur = 30; }
      ctx.fillStyle = hi ? col : C.p3; L.rr(ctx, x - 52, y - 40, 104, 70, 12); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke();
      for (let i = 0; i < 2; i++) { ctx.fillStyle = hi ? C.bg : col; ctx.fillRect(x - 36, y - 24 + i * 22, 50, 8); ctx.beginPath(); ctx.arc(x + 30, y - 20 + i * 22, 5, 0, Math.PI * 2); ctx.fill(); }
      L.t(ctx, s, x, y + 64, 24, { weight: 800, color: col, align: "center", fit: cw + 20 }); ctx.restore(); });
    ctx.restore();
  }
  const semua = (l, t0, gap = 0.25) => { const o = {}; Object.keys(BID).forEach((k, i) => o[k] = clamp((l - t0 - i * gap) / 0.4)); return o; };

  S.b6_1 = function (ctx, b, l, t) {
    const tBuk = L.at(b, "bukan yang pertama"), tHam = L.at(b, "hampir semua perusahaan"), tCl = L.at(b, "komputer cloud");
    L.latar(ctx, t);
    const tam = Object.assign(semua(l, tHam - 0.2), { duet: ramp(l, 0.1, 0.4) });
    papan(ctx, l, t, tam, { sorot: l < tHam ? "duet" : null });
    const pb = L.pop(l, tBuk); if (pb.a > 0) { L.panel(ctx, 1080, 220, 730, 300, { num: "!", title: "bukan yang pertama", col: C.or, a: pb.a, sp: pb.sp });
      ctx.save(); ctx.globalAlpha *= pb.a; L.para(ctx, "Hampir semua perusahaan AI besar kini punya agen pribadi.", 1110, 340, 40, 670, { weight: 800, color: C.ink, sans: true }); ctx.restore(); }
    const pc = L.pop(l, tCl - 0.1); if (pc.a > 0) L.pil(ctx, "masing-masing di komputer cloud", 1110, 620, 32, C.bl, { a: pc.a });
  };

  S.b6_2 = function (ctx, b, l, t) {
    const tGro = L.at(b, "Grok Bot"), tMus = L.at(b, "meluncurkan Muse"), tGra = L.at(b, "secara gratis"), tSep = L.at(b, "sepuluh juta"), tEn = L.at(b, "enam minggu");
    L.latar(ctx, t);
    papan(ctx, l, t, semua(l, -5), { sorot: l < tMus - 0.2 ? "grok" : "muse", maju: { grok: ramp(l, tGro - 0.2, 0.6), muse: ramp(l, tMus - 0.2, 0.6) } });
    const pg = L.pop(l, tGro - 0.1); if (pg.a > 0) L.pil(ctx, "xAI · Grok Bot", 1100, 250, 34, C.ink2, { a: pg.a });
    const pm = L.pop(l, tMus - 0.1); if (pm.a > 0) { L.panel(ctx, 1080, 320, 730, 470, { num: "M", title: "Meta · Muse", col: C.bl, a: pm.a, sp: pm.sp, act: true });
      ctx.save(); ctx.globalAlpha *= pm.a; const u = ramp(l, tSep - 0.6, 1.4);
      L.t(ctx, L.fmt(Math.round(10 * u)) + " juta+", 1445, 560, 110, { weight: 800, color: C.ink, align: "center" }); L.t(ctx, "pengguna", 1445, 630, 40, { weight: 700, color: C.ink2, align: "center" });
      if (l > tEn - 0.2) L.t(ctx, "AS dan Kanada, 6 minggu", 1445, 720, 34, { weight: 800, color: C.bl, align: "center", a: ramp(l, tEn - 0.2, 0.4) }); ctx.restore();
      if (l > tGra) L.stempel(ctx, "GRATIS", 1700, 380, C.gr, clamp((l - tGra) / 0.4), { size: 40 }); }
    L.sumber(ctx, "CNBC, 21 Okt 2026", ramp(l, tSep, 0.4));
  };

  S.b6_3 = function (ctx, b, l, t) {
    const tDot = L.at(b, "meluncurkan Dots"), tSep = L.at(b, "akhir September"), tAst = L.at(b, "Astra"), tEmp = L.at(b, "empat ribu");
    L.latar(ctx, t);
    papan(ctx, l, t, semua(l, -5), { sorot: "dots", maju: { grok: 1, muse: 1, dots: ramp(l, tDot - 0.2, 0.6) } });
    const pd = L.pop(l, tDot - 0.1); if (pd.a > 0) { L.panel(ctx, 1080, 220, 730, 570, { num: "O", title: "OpenAI · Dots", col: C.gr, a: pd.a, sp: pd.sp, act: true });
      ctx.save(); ctx.globalAlpha *= pd.a;
      [[tSep, "rilis", "29 Sep 2026"], [tAst, "model", "GPT-6 Astra"], [tEmp, "jangkauan", "4.000+ aplikasi"]].forEach(([t0, k, v], i) => { const a = ramp(l, t0 - 0.2, 0.4); if (a <= 0) return;
        L.t(ctx, k, 1120, 380 + i * 130, 30, { weight: 700, color: C.ink3, a }); L.t(ctx, v, 1120, 432 + i * 130, 52, { weight: 800, color: C.ink, a, sans: true }); });
      ctx.restore(); }
    L.sumber(ctx, "TechCrunch, 29 Sep 2026", ramp(l, tSep, 0.4));
  };

  S.b6_4 = function (ctx, b, l, t) {
    const tOS = L.at(b, "open source"), tNod = L.at(b, "n8n Nod"), tHer = L.at(b, "Hermes Agent"), tSer = L.at(b, "server sendiri"), tKel = L.at(b, "tidak perlu keluar");
    L.latar(ctx, t);
    papan(ctx, l, t, semua(l, -5), { rumah: ramp(l, tSer - 0.2, 0.5), sorot: l < tHer - 0.1 ? "nod" : "hermes", maju: { grok: 1, muse: 1, dots: 1 } });
    const po = L.pop(l, tOS - 0.1); if (po.a > 0) { L.panel(ctx, 1080, 220, 730, 570, { num: "OS", title: "open source", col: C.cy, a: po.a, sp: po.sp, act: true });
      ctx.save(); ctx.globalAlpha *= po.a;
      [[tNod, "n8n Nod"], [tHer, "Hermes Agent"]].forEach(([t0, s], i) => { const a = ramp(l, t0 - 0.2, 0.4); if (a > 0) L.pil(ctx, s, 1120, 360 + i * 90, 38, C.cy, { a, isi: true }); });
      if (l > tSer - 0.2) { const a = ramp(l, tSer - 0.2, 0.4); L.t(ctx, "jalan di server sendiri", 1120, 590, 38, { weight: 800, color: C.ink, a, sans: true }); }
      if (l > tKel - 0.2) { const a = ramp(l, tKel - 0.2, 0.4); L.gembok(ctx, 1150, 660, 40, false, C.gr, { a }); L.t(ctx, "datamu tetap di mesinmu", 1200, 690, 34, { weight: 800, color: C.gr, a }); }
      ctx.restore(); }
  };

  S.b6_5 = function (ctx, b, l, t) {
    const tMan = L.at(b, "mana yang paling bagus"), tPod = L.at(b, "How I AI"), tSem = L.at(b, "sembilan tugas"), tTid = L.at(b, "tidak ada satu pemenang");
    L.latar(ctx, t);
    L.judul(ctx, "Mana yang paling bagus?", l, tMan - 0.3, { y: 230, size: 60 });
    const p = L.pop(l, tPod - 0.2); L.panel(ctx, 360, 290, 1200, 540, { num: "9×4", title: "papan skor: 9 tugas, 4 agen (ilustrasi)", col: C.ye, a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; const cols = [C.or, C.bl, C.gr, C.pu], menang = [0, 2, 1, 3, 1, 0, 2, 3, 1];
      ["agen A", "agen B", "agen C", "agen D"].forEach((s, j) => L.t(ctx, s, 760 + j * 190, 380, 28, { weight: 800, color: cols[j], align: "center" }));
      for (let i = 0; i < 9; i++) { const a = ramp(l, tSem - 0.2 + i * 0.18, 0.3); if (a <= 0) continue; const y = 410 + i * 44;
        L.t(ctx, "tugas " + (i + 1), 400, y + 30, 26, { weight: 700, color: C.ink2, a });
        for (let j = 0; j < 4; j++) { const win = menang[i] === j; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = win ? cols[j] : C.p3; ctx.fillRect(690 + j * 190, y + 8, 140, 30); ctx.restore(); } }
      ctx.restore(); }
    if (l > tTid) L.stempel(ctx, "TIDAK ADA PEMENANG TUNGGAL", 960, 800, C.re, clamp((l - tTid) / 0.4), { size: 46 });
    L.sumber(ctx, "podcast How I AI, 28 Okt 2026", ramp(l, tPod, 0.4));
  };

  S.b6_6 = function (ctx, b, l, t) {
    const tKer = L.at(b, "untuk pekerjaan"), tPri = L.at(b, "urusan pribadi"), tTik = L.at(b, "memesan tiket"), tKan = L.at(b, "urusan kantor");
    L.latar(ctx, t);
    const pk = L.pop(l, tKer - 0.3); if (pk.a > 0) { L.panel(ctx, 160, 220, 760, 560, { num: "✓", title: "pekerjaan", col: C.gr, a: pk.a, sp: pk.sp, act: true });
      ctx.save(); ctx.globalAlpha *= pk.a; ["email kantor", "kalender rapat", "dokumen", "grup kerja"].forEach((s, i) => { M.centang(ctx, 230, 360 + i * 100, 50, C.gr, ramp(l, tKer + i * 0.2, 0.4)); L.t(ctx, s, 290, 376 + i * 100, 40, { weight: 800, color: C.ink, sans: true }); }); ctx.restore(); }
    const pp = L.pop(l, tPri - 0.2); if (pp.a > 0) { L.panel(ctx, 1000, 220, 760, 560, { num: "½", title: "urusan pribadi", col: C.ye, a: pp.a, sp: pp.sp });
      ctx.save(); ctx.globalAlpha *= pp.a; const u = ramp(l, tTik - 0.2, 0.6); L.t(ctx, "pesan tiket", 1060, 400, 44, { weight: 800, color: C.ink, sans: true, a: u });
      ctx.fillStyle = C.p3; ctx.fillRect(1060, 450, 640, 50); ctx.fillStyle = C.ye; ctx.fillRect(1060, 450, 640 * 0.5 * u, 50); L.t(ctx, "belum sekuat urusan kantor", 1060, 580, 36, { weight: 800, color: C.ye, a: ramp(l, tKan - 0.4, 0.4) }); ctx.restore(); }
  };

  M.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
