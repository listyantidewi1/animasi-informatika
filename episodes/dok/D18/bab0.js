/* D18 bab 0 — pembuka: ratusan catatan tetapi tidak bisa menjelaskan, galeri foto papan tulis yang tak pernah dibuka,
   dua penelitian yang tampak bertentangan (jawaban TIDAK dibuka di sini), prasyarat D16, tiga keterampilan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d18, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  // HP generik digambar kode: x,y = kiri atas, w,h ukuran badan
  L.hp = function (ctx, x, y, w, h, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    if (o.sp != null) { const s = lerp(0.9, 1, o.sp); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-x - w / 2, -y - h / 2); }
    ctx.fillStyle = "#0A0A0A"; L.rr(ctx, x, y, w, h, 46); ctx.fill(); ctx.strokeStyle = C.ln2; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = o.layar || C.p1; L.rr(ctx, x + 16, y + 16, w - 32, h - 32, 34); ctx.fill();
    ctx.fillStyle = "#0A0A0A"; L.rr(ctx, x + w / 2 - 60, y + 26, 120, 26, 13); ctx.fill(); ctx.restore(); };
  // papan tulis mini (isi foto galeri)
  L.papan = function (ctx, x, y, w, h, seed) { const r = D.rng(seed); ctx.fillStyle = "#24392F"; ctx.fillRect(x, y, w, h); ctx.strokeStyle = "rgba(242,240,229,0.75)"; ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) { const yy = y + h * (0.2 + i * 0.2); ctx.beginPath(); ctx.moveTo(x + w * 0.1, yy); ctx.lineTo(x + w * (0.35 + r() * 0.5), yy + (r() - 0.5) * 4); ctx.stroke(); }
    if (r() < 0.5) { ctx.strokeRect(x + w * 0.6, y + h * 0.5, w * 0.25, h * 0.3); } };
  // panel obrolan pertanyaan + kursor jawaban kosong
  L.tanya = function (ctx, x, y, w, h, q, l, t0, t, o = {}) { const p = L.pop(l, t0); if (p.a <= 0) return;
    L.panel(ctx, x, y, w, h, { num: o.num || "?", title: o.title || "pertanyaan", col: o.col || C.re, a: p.a, sp: p.sp, act: o.act });
    ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = C.p2; L.rr(ctx, x + 30, y + 110, w - 60, 120, 14); ctx.fill();
    L.para(ctx, q, x + 54, y + 160, 36, w - 110, { weight: 700, color: C.ink, sans: true });
    ctx.fillStyle = D.hexA(C.ink3, 0.12); L.rr(ctx, x + 30, y + 260, w - 60, h - 300, 14); ctx.fill();
    L.t(ctx, o.jawab || "jawabanmu:", x + 54, y + 310, 28, { weight: 600, color: C.ink3 });
    if (Math.floor(t * 2.2) % 2 === 0) { ctx.fillStyle = C.or; ctx.fillRect(x + 54, y + 336, 22, 40); }
    ctx.restore(); };

  S.b0_1 = function (ctx, b, l, t) {
    const tRat = L.at(b, "ratusan halaman"), tGur = L.at(b, "ketika guru"), tTid = L.at(b, "tidak bisa");
    L.latar(ctx, t);
    const pa = L.pop(l, 0.05);
    L.panel(ctx, 110, 150, 820, 700, { num: "01", title: "VAULT-KU", right: "catatan", col: C.or, a: pa.a, sp: pa.sp });
    const u = eio(clamp((l - 0.1) / Math.max(0.6, tGur - 0.2)));
    if (pa.a > 0) { ctx.save(); ctx.globalAlpha *= pa.a;
      L.t(ctx, L.fmt(Math.round(1284 * u)), 520, 430, 170, { weight: 800, color: C.or, align: "center" });
      L.t(ctx, "catatan tersimpan", 520, 500, 40, { weight: 600, color: C.ink2, align: "center" });
      ctx.restore(); L.graf(ctx, [130, 540, 780, 290], t, { u, label: false, n: 22, a: pa.a, seed: 18 }); }
    L.tanya(ctx, 990, 150, 820, 700, "Coba jelaskan, apa itu foreign key?", l, tGur - 0.2, t, { title: "guru / pewawancara", act: l > tTid });
    if (l > tTid) L.stempel(ctx, "TIDAK BISA\nMENJELASKAN", 1400, 700, C.re, clamp((l - tTid) / 0.4), { size: 44 });
  };

  S.b0_2 = function (ctx, b, l, t) {
    const tGal = L.at(b, "galeri"), tBer = L.at(b, "Berapa banyak"), tTid = L.at(b, "tidak pernah"), tDip = L.at(b, "dipotret");
    L.latar(ctx, t);
    const ph = L.pop(l, tGal - 0.3);
    L.hp(ctx, 700, 130, 520, 760, { a: ph.a, sp: ph.sp });
    if (ph.a > 0) { ctx.save(); ctx.globalAlpha *= ph.a; L.t(ctx, "Galeri", 750, 230, 40, { weight: 800, color: C.ink, sans: true });
      const n = Math.floor(lerp(3, 24, ramp(l, tGal, Math.max(0.5, tBer - tGal + 0.6))));
      ctx.beginPath(); ctx.rect(716, 250, 488, 620); ctx.clip();
      for (let i = 0; i < 24; i++) { if (i >= n) break; const cx = 736 + (i % 3) * 156, cy = 260 + Math.floor(i / 3) * 104; L.papan(ctx, cx, cy, 148, 96, 40 + i); }
      ctx.restore(); }
    const pc = L.pop(l, tBer - 0.2);
    if (pc.a > 0) { L.panel(ctx, 1290, 300, 520, 320, { num: "#", title: "foto papan tulis", col: C.cy, a: pc.a, sp: pc.sp });
      ctx.save(); ctx.globalAlpha *= pc.a; L.t(ctx, L.fmt(Math.round(lerp(0, 2318, ramp(l, tBer, 1.4)))), 1550, 520, 110, { weight: 800, color: C.cy, align: "center" }); ctx.restore(); }
    const pd = L.pop(l, tTid - 0.1);
    if (pd.a > 0) { L.panel(ctx, 110, 300, 520, 320, { num: "0", title: "dibuka lagi", col: C.re, a: pd.a, sp: pd.sp, act: true });
      ctx.save(); ctx.globalAlpha *= pd.a; L.t(ctx, "0", 370, 540, 150, { weight: 800, color: C.re, align: "center" }); ctx.restore(); }
    if (l > tDip) L.t(ctx, "sejak hari itu dipotret", 370, 680, 32, { weight: 600, color: C.ink2, align: "center", a: ramp(l, tDip, 0.4) });
  };

  // dua panel penelitian yang bertentangan (dipakai lagi di bab 1 dan 3)
  L.duaKubu = function (ctx, l, t, o = {}) { const a1 = o.a1 == null ? 1 : o.a1, a2 = o.a2 == null ? 1 : o.a2;
    L.panel(ctx, 110, 220, 780, 560, { num: "A", title: o.t1 || "penelitian A", col: C.re, a: a1, sp: o.sp1, act: o.act1 });
    L.panel(ctx, 1030, 220, 780, 560, { num: "B", title: o.t2 || "penelitian B", col: C.gr, a: a2, sp: o.sp2, act: o.act2 });
    if (a1 > 0) { ctx.save(); ctx.globalAlpha *= a1; L.t(ctx, o.k1 || "MENYIMPAN", 500, 450, 72, { weight: 800, color: C.ink, align: "center" }); L.t(ctx, "=", 500, 540, 72, { weight: 800, color: C.ink3, align: "center" });
      L.t(ctx, o.h1 || "LEBIH LUPA", 500, 640, 72, { weight: 800, color: C.re, align: "center" }); ctx.restore(); }
    if (a2 > 0) { ctx.save(); ctx.globalAlpha *= a2; L.t(ctx, o.k2 || "MENYIMPAN", 1420, 450, 72, { weight: 800, color: C.ink, align: "center" }); L.t(ctx, "=", 1420, 540, 72, { weight: 800, color: C.ink3, align: "center" });
      L.t(ctx, o.h2 || "LEBIH INGAT", 1420, 640, 72, { weight: 800, color: C.gr, align: "center" }); ctx.restore(); }
    if (o.petir > 0) { ctx.save(); ctx.globalAlpha *= o.petir; ctx.translate(960, 500 + Math.sin(t * 9) * 3); ctx.fillStyle = C.ye; ctx.beginPath();
      ctx.moveTo(10, -110); ctx.lineTo(-40, 10); ctx.lineTo(0, 10); ctx.lineTo(-14, 110); ctx.lineTo(44, -20); ctx.lineTo(4, -20); ctx.closePath(); ctx.fill(); ctx.restore(); }
  };

  S.b0_3 = function (ctx, b, l, t) {
    const tDit = L.at(b, "pernah diteliti"), tAne = L.at(b, "aneh"), tDua = L.at(b, "dua penelitian"), tSat = L.at(b, "Yang satu"), tLai = L.at(b, "yang lain");
    L.latar(ctx, t);
    const pd = L.pop(l, tDit - 0.2);
    if (l < tDua + 0.3) { ctx.save(); ctx.globalAlpha *= pd.a * (1 - ramp(l, tDua - 0.1, 0.4)); L.t(ctx, "sudah pernah diteliti", 960, 470, 76, { weight: 800, color: C.ink, align: "center" });
      if (l > tAne) L.pil(ctx, "hasilnya aneh", 960, 600, 40, C.ye, { align: "center", a: ramp(l, tAne, 0.3) }); ctx.restore(); }
    L.judul(ctx, "Dua penelitian yang saling bertentangan", l, tDua, { y: 170, size: 52 });
    const p1 = L.pop(l, tSat - 0.1), p2 = L.pop(l, tLai - 0.1);
    L.duaKubu(ctx, l, t, { a1: p1.a, sp1: p1.sp, a2: p2.a, sp2: p2.sp, petir: ramp(l, tLai + 1.2, 0.4) });
  };

  S.b0_4 = function (ctx, b, l, t) {
    const tSeb = L.at(b, "video sebelumnya"), tKal = L.at(b, "Kali ini"), tJar = L.at(b, "jarang diajarkan"), tSet = L.at(b, "setiap hari"), tPah = L.at(b, "lebih paham");
    L.latar(ctx, t);
    const mv = ramp(l, tKal - 0.2, 0.8);
    const pv = L.pop(l, tSeb - 0.2);
    const x = lerp(560, 110, mv), w = lerp(800, 600, mv), sc = lerp(1, 0.85, mv);
    if (pv.a > 0) { ctx.save(); ctx.globalAlpha *= lerp(1, 0.55, mv); L.panel(ctx, x, 230, w, 520, { num: "D16", title: "video sebelumnya", col: C.ink3, a: pv.a, sp: pv.sp });
      ctx.globalAlpha *= pv.a; L.para(ctx, "Membangun second brain dengan Obsidian dan agen AI", x + 40, 400, 46 * sc, w - 80, { weight: 800, color: C.ink, sans: true });
      L.pil(ctx, "cara MEMASANG", x + 40, 660, 34, C.ink3); ctx.restore(); }
    const pn = L.pop(l, tKal);
    if (pn.a > 0) { L.panel(ctx, 780, 180, 1030, 620, { num: "D18", title: "video ini", col: C.or, a: pn.a, sp: pn.sp, act: true });
      ctx.save(); ctx.globalAlpha *= pn.a; L.t(ctx, "cara MEMAKAI", 1295, 420, 96, { weight: 800, color: C.or, align: "center" });
      L.t(ctx, "setiap hari", 1295, 510, 52, { weight: 700, color: C.ink, align: "center", a: ramp(l, tSet - 0.2, 0.4) });
      if (l > tJar) L.pil(ctx, "jarang diajarkan", 1295, 620, 36, C.ye, { align: "center", a: ramp(l, tJar, 0.3) });
      if (l > tPah) L.pil(ctx, "supaya lebih paham", 1295, 720, 36, C.gr, { align: "center", isi: true, a: ramp(l, tPah - 0.2, 0.3) });
      ctx.restore(); }
  };

  S.b0_5 = function (ctx, b, l, t) {
    const t1 = L.at(b, "alur sederhana"), t2 = L.at(b, "rutinitas sepuluh"), t3 = L.at(b, "tinjauan mingguan"), tMal = L.at(b, "malam ini");
    L.latar(ctx, t);
    L.judul(ctx, "Setelah menonton, kamu punya:", l, 0.1, { y: 210, size: 56 });
    [[t1, "01", "alur untuk mengolah satu catatan", C.or], [t2, "02", "rutinitas 10 menit setiap hari", C.cy], [t3, "03", "tinjauan mingguan 30 menit", C.ye]].forEach(([t0, n, s, col], i) => {
      const p = L.pop(l, t0 - 0.2); if (p.a <= 0) return; const x = 110 + i * 580;
      L.panel(ctx, x, 300, 540, 450, { num: n, title: ["satu catatan", "harian", "mingguan"][i], col, a: p.a, sp: p.sp });
      ctx.save(); ctx.globalAlpha *= p.a; L.para(ctx, s, x + 36, 460, 46, 470, { weight: 800, color: C.ink, sans: true }); ctx.restore(); });
    if (l > tMal) L.pil(ctx, "bisa dicoba malam ini", 960, 830, 38, C.gr, { align: "center", isi: true, a: ramp(l, tMal - 0.1, 0.3) });
  };

  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
