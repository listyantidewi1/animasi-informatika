/* D15 bab 0 — pembuka: lembar kerja yang menyusun diri dalam 50 jam, esai "sedang sekarat", pertanyaan "belajar coding percuma?",
   lalu esai aslinya (permintaan Bu Dewi) dan lima kartu bukti tertutup. Tidak membocorkan jawaban. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d15, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  // potongan esai_awal (2200 x 2003): judul+byline, paragraf 1, 2, 3, "Now?", "portrait painters"
  L.ES = { judul: [0, 60, 2200, 360], p1: [0, 480, 2200, 280], p2: [0, 790, 2200, 360], p3: [0, 1190, 2200, 420], now: [0, 1650, 2200, 120], cam: [0, 1775, 2200, 120] };

  // laptop sederhana
  L.laptop = function (ctx, x, y, w, t, o = {}) {
    const h = w * 0.62; ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    ctx.fillStyle = C.g4; ctx.fillRect(x - w / 2, y - h, w, h); ctx.fillStyle = "#0E1012"; ctx.fillRect(x - w / 2 + 16, y - h + 16, w - 32, h - 32);
    // baris kode berkedip
    for (let i = 0; i < 7; i++) { ctx.fillStyle = [C.hijau, C.p2, C.kuning, C.biru][i % 4]; ctx.globalAlpha *= 1; ctx.fillRect(x - w / 2 + 40 + (i % 3) * 24, y - h + 44 + i * 30, (w - 160) * (0.3 + ((i * 37) % 10) / 16), 12); }
    ctx.fillStyle = C.p1; ctx.beginPath(); ctx.moveTo(x - w * 0.6, y + 26); ctx.lineTo(x + w * 0.6, y + 26); ctx.lineTo(x + w / 2, y); ctx.lineTo(x - w / 2, y); ctx.closePath(); ctx.fill();
    ctx.restore();
  };

  S.b0_1 = function (ctx, b, l, t) {
    const tEx = L.at(b, "Microsoft Excel"), tRu = L.at(b, "rumus"), tPv = L.at(b, "pivot"), t50 = L.at(b, "lima puluh");
    L.latar(ctx, t);
    const u = clamp(l / Math.max(1, t50 + 1.2));
    const uu = l < tRu ? 0.45 * clamp((l - 0.2) / Math.max(0.5, tRu - 0.2)) : l < tPv ? lerp(0.45, 0.7, clamp((l - tRu) / Math.max(0.4, tPv - tRu))) : lerp(0.7, 1, clamp((l - tPv) / 1.2));
    L.lembar(ctx, 250, 190, 1100, 640, uu, t, { a: ramp(l, 0, 0.5) });
    // penghitung jam
    const jam = Math.min(50, 50 * eio(clamp((l - 0.3) / Math.max(1, t50 + 0.6 - 0.3))));
    L.panel(ctx, 1420, 260, 400, 260, { isi: C.g1 });
    L.t(ctx, "WAKTU KERJA AI", 1620, 320, 28, { mono: true, weight: 700, color: C.ink2, align: "center", ls: 2 });
    L.t(ctx, String(Math.floor(jam)).padStart(2, "0") + ":" + String(Math.floor((jam % 1) * 60)).padStart(2, "0"), 1620, 440, 104, { mono: true, weight: 800, color: jam >= 50 ? C.kuning : C.ink, align: "center" });
    L.t(ctx, "jam", 1620, 494, 32, { weight: 700, color: C.ink2, align: "center" });
    const p = L.pop(l, t50 + 0.4); if (p.a > 0) L.stempel(ctx, "±50 JAM", 1620, 640, "sebagian", clamp((l - t50 - 0.4) / 0.4), { size: 44, rot: -0.06 });
    if (l > tEx) L.t(ctx, "Lembar kerja tiruan Excel buatan AI (digambar ulang)", 250, 880, 26, { weight: 500, color: C.ink3 });
  };

  S.b0_2 = function (ctx, b, l, t) {
    const tPem = L.at(b, "pemilik"), tTul = L.at(b, "menulis"), tSek = L.at(b, "sekarat");
    L.latar(ctx, t);
    // portofolio kecil di kiri saat "pemilik puluhan perusahaan"
    const up = ramp(l, tPem - 0.3, 0.8), fp = 1 - ramp(l, tTul - 0.2, 0.5);
    if (up * fp > 0) { ctx.save(); ctx.globalAlpha *= up * fp; const r = D.rng(9);
      for (let i = 0; i < 40; i++) { const x = 260 + (i % 10) * 140, y = 300 + Math.floor(i / 10) * 140, s = eout(clamp(up * 2 - i / 40)); ctx.fillStyle = [C.p2, C.p1, C.g4, C.p3][Math.floor(r() * 4)]; ctx.fillRect(x, y, 110 * s, 110 * s); }
      L.t(ctx, "puluhan perusahaan software", 960, 260, 48, { weight: 800, color: C.ink, align: "center" }); ctx.restore(); }
    const pf = L.pop(l, tTul - 0.1);
    if (pf.a > 0) L.foto(ctx, "esai_awal", 260, 230, 1400, { src: L.ES.judul, a: pf.a, sp: pf.sp, sumber: "x.com/awilkinson, 30 November 2026" });
    if (l > tSek - 0.1) { const u = clamp((l - tSek + 0.1) / 0.6); ctx.save(); ctx.strokeStyle = C.merah; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(1040, 300 + 1400 / 2200 * 230); ctx.lineTo(1040 + 600 * eout(u), 300 + 1400 / 2200 * 230); ctx.stroke(); ctx.restore();
      L.t(ctx, "\"sedang sekarat\"", 960, 760, 66, { weight: 800, color: C.merah, align: "center", serif: true }); }
  };

  S.b0_3 = function (ctx, b, l, t) {
    const tBel = L.at(b, "sedang belajar"), tPer = L.at(b, "percuma");
    L.latar(ctx, t);
    L.laptop(ctx, 960, 760, 520, t, { a: ramp(l, 0, 0.5) });
    // lembar foil perlahan menutupi laptop
    const uf = ramp(l, tBel, 2.4);
    if (uf > 0) L.foil(ctx, 960, 760 - 330 * 0.5 + (1 - uf) * -600, 620, 340, t, { seed: 5, a: uf, rot: -0.04 * (1 - uf) });
    const p = L.pop(l, tPer - 0.3, 0.5); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; const s = lerp(0.8, 1, p.sp); ctx.translate(960, 290); ctx.scale(s, s);
      const w = L.t(ctx, "BELAJAR CODING PERCUMA?", 0, 0, 92, { weight: 900, color: C.ink, align: "center" });
      if (Math.sin(t * 6) > -0.2) { ctx.fillStyle = C.kuning; ctx.fillRect(w / 2 + 12, -72, 36, 84); } ctx.restore(); }
  };

  S.b0_4 = function (ctx, b, l, t) {
    const tDib = L.at(b, "dibaca"), tEmp = L.at(b, "empat hari"), tVid = L.at(b, "Di video ini"), tSat = L.at(b, "satu per satu"), tBag = L.at(b, "satu bagian");
    L.latar(ctx, t);
    const f1 = 1 - ramp(l, tVid - 0.2, 0.6);
    if (f1 > 0) { ctx.save(); ctx.globalAlpha *= f1;
      // cuitan asli + esai (bergulir pelan)
      const p = L.pop(l, 0.1); L.foto(ctx, "x_tweet", 140, 190, 720, { a: p.a, sp: p.sp });
      const sc = clamp(l / Math.max(1, tVid)); const y0 = 100 + 1600 * 0.12 * sc;
      L.foto(ctx, "esai_awal", 940, 170, 840, { src: [0, y0, 2200, 1600], h: 840 * 1600 / 2200 * 0.82, a: ramp(l, 0.4, 0.5), sumber: "x.com/awilkinson, 30 November 2026" });
      const u = ramp(l, tDib - 0.1, Math.max(0.8, tEmp - tDib + 0.4));
      L.panel(ctx, 140, 560, 720, 230, { isi: C.g1 });
      L.t(ctx, "DILIHAT", 180, 620, 30, { mono: true, weight: 700, color: C.ink2, ls: 2 });
      L.t(ctx, L.fmt(3856080 * eio(u)), 180, 720, 92, { mono: true, weight: 800, color: C.kuning });
      L.t(ctx, "kali dalam 4 hari · 18.604 kali disimpan", 180, 770, 28, { weight: 600, color: C.ink2 });
      ctx.restore(); }
    const f2 = ramp(l, tVid - 0.1, 0.6);
    if (f2 > 0) { ctx.save(); ctx.globalAlpha *= f2;
      for (let i = 0; i < 5; i++) { const p = L.pop(l, tSat - 0.3 + i * 0.15); const x = 210 + i * 310; L.kartuBukti(ctx, x, 330, 260, 360, i + 1, null, { a: p.a, sp: p.sp }); }
      const g2 = ramp(l, tBag - 0.1, 0.8); if (g2 > 0) { ctx.save(); ctx.globalAlpha *= g2; ctx.strokeStyle = C.kuning; ctx.lineWidth = 6; ctx.shadowColor = C.kuning; ctx.shadowBlur = 30; ctx.strokeRect(210 - 14, 330 - 14, 5 * 310 - 50 + 28, 360 + 28); ctx.restore();
        L.t(ctx, "+ satu bagian yang sering terlewat", 960, 790, 44, { weight: 800, color: C.kuning, align: "center" }); }
      L.judul(ctx, "Kita periksa buktinya satu per satu", l, tVid, { x: 960, align: "center", y: 230, size: 60 });
      ctx.restore(); }
  };

  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
