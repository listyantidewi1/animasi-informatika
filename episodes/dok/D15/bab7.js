/* D15 bab 7 — Penutup: software seperti aluminium (di mana-mana, makin murah), pertanyaan akhir, kartu video D14, keterbukaan AI + sumber. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d15, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, TAU = Math.PI * 2;
  const S = {};

  S.b7_1 = function (ctx, b, l, t) {
    const tMat = L.at(b, "tidak sedang mati"), tAlu = L.at(b, "seperti aluminium"), tMan = L.at(b, "di mana-mana"), tMur = L.at(b, "semakin murah");
    L.latar(ctx, t);
    // jendela aplikasi kecil bertebaran seperti lembar foil
    const n = Math.floor(40 * eio(ramp(l, tMan - 0.5, 2))), r = D.rng(77);
    for (let i = 0; i < 40; i++) { const x = 160 + r() * 1560, y = 310 + r() * 330, w = 120 + r() * 90, ro = (r() - 0.5) * 0.3; if (i >= n) continue;
      ctx.save(); ctx.translate(x + w / 2, y + w * 0.35); ctx.rotate(ro); ctx.fillStyle = L.isiPerak(ctx, -w / 2, 0, w / 2, 0, t + i * 0.1); ctx.fillRect(-w / 2, -w * 0.35, w, w * 0.7);
      ctx.fillStyle = C.g2; ctx.fillRect(-w / 2 + 6, -w * 0.35 + 6, w - 12, 10); ctx.restore(); }
    const pm = L.pop(l, tMat - 0.4); if (pm.a > 0) L.t(ctx, "Software tidak sedang mati.", 960, 230, 66, { weight: 900, color: C.ink, align: "center", a: pm.a });
    const pa = L.pop(l, tAlu - 0.2); if (pa.a > 0) L.t(ctx, "Software sedang menjadi seperti aluminium.", 960, 860, 50, { weight: 800, color: C.p3, align: "center", a: pa.a });
    const pu = L.pop(l, tMur - 0.1); if (pu.a > 0) L.label(ctx, "makin murah dibuat", 1500, 300, 32, C.hijau, { a: pu.a, rot: 0.05 });
  };

  S.b7_2 = function (ctx, b, l, t) {
    const tBuk = L.at(b, "bukan lagi"), tTet = L.at(b, "tetapi apakah"), tSal = L.at(b, "tidak boleh salah");
    L.latar(ctx, t);
    const p1 = L.pop(l, tBuk - 0.3); if (p1.a > 0) { ctx.save(); ctx.globalAlpha *= p1.a * (1 - 0.55 * ramp(l, tTet - 0.2, 0.5));
      L.t(ctx, "Bisakah kamu membuat program?", 960, 380, 64, { weight: 800, color: C.ink2, align: "center" });
      const ux = ramp(l, tTet - 0.2, 0.5); if (ux > 0) { ctx.strokeStyle = C.merah; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(470, 360); ctx.lineTo(470 + 980 * ux, 360); ctx.stroke(); } ctx.restore(); }
    const p2 = L.pop(l, tTet - 0.1); if (p2.a > 0) { ctx.save(); ctx.globalAlpha *= p2.a; L.t(ctx, "Bisakah kamu membuat program", 960, 560, 74, { weight: 900, color: C.ink, align: "center" });
      if (l > tSal - 0.3) { const u = ramp(l, tSal - 0.3, 0.5); L.t(ctx, "yang tidak boleh salah?", 960, 670, 86, { weight: 900, color: C.kuning, align: "center", a: u }); } ctx.restore(); }
  };

  S.b7_3 = function (ctx, b, l, t) {
    const tTon = L.at(b, "tonton juga"), tSam = L.at(b, "Sampai jumpa");
    L.latar(ctx, t);
    const p = L.pop(l, 0.1); L.foto(ctx, "d14", 460, 150, 1000, { a: p.a, sp: p.sp });
    if (p.a > 0) { L.t(ctx, "Laravel Kini Hadir dalam Rust dan Go, Lalu", 960, 790, 44, { weight: 800, color: C.ink, align: "center", a: p.a }); L.t(ctx, "Bagaimana Nasib Programmer PHP di Indonesia?", 960, 844, 44, { weight: 800, color: C.ink, align: "center", a: p.a }); }
    const pt = L.pop(l, tTon - 0.1); if (pt.a > 0) L.stempel(ctx, "TONTON JUGA", 1560, 220, "sebagian", clamp((l - tTon) / 0.5), { size: 40, rot: 0.06 });
    const ps = L.pop(l, tSam - 0.2); if (ps.a > 0) L.label(ctx, "sampai jumpa", 330, 220, 34, C.p3, { a: ps.a, rot: -0.05 });
  };

  S.b7_99 = function (ctx, b, l, t) {
    L.latar(ctx, t, { kilap: false });
    const a = ramp(l, 0.1, 0.6); ctx.save(); ctx.globalAlpha *= a;
    L.t(ctx, "CATATAN PEMBUATAN", 160, 170, 36, { mono: true, weight: 700, color: C.kuning, ls: 3 });
    L.para(ctx, "Naskah video ini disusun dengan bantuan AI, termasuk Claude buatan Anthropic, lalu diperiksa faktanya dan disunting oleh manusia.", 160, 250, 42, 1600, { weight: 700, color: C.ink });
    L.t(ctx, "SUMBER", 160, 420, 36, { mono: true, weight: 700, color: C.kuning, ls: 3 });
    ["Andrew Wilkinson, esai di x.com/awilkinson (30 November 2026)", "API Stack Exchange (dihitung 4 Desember 2026) · The Batch, deeplearning.ai · CNBC · techstartups.com",
      "Software Improvement Group · quasa.io · forwardfuture.com · METR", "Pernyataan CEO Salesforce (2025) · sejarah aluminium, fotografi, dan impresionisme",
      "Tangkapan layar dikutip untuk ulasan; tautan lengkap ada di deskripsi."].forEach((s, i) =>
      L.t(ctx, s, 160, 490 + i * 56, 32, { weight: 500, color: i === 4 ? C.ink2 : C.ink, fit: 1600 }));
    ctx.restore();
  };

  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
