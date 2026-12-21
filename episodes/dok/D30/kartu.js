/* D30 — kartu bab gaya map manila: lima map berjajar di meja (bab ini ditarik maju dan bertab kuning, bab lewat bercap kecil
   "DIPERIKSA", bab berikutnya redup), nomor dan judul bab diketik di label map, lalu cap kecil di pojok. Label bab kecil di kiri atas
   berbentuk tab map. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d30, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, t = L.t, NB = 5;
  const beats = () => g.__beats || [];
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  function map(ctx, x, y, w, h, col, tab, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
    ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.fillRect(-w / 2 + 14, -h / 2 + 16, w, h);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(-w / 2 + 40, -h / 2 - 50); ctx.lineTo(-w / 2 + 260, -h / 2 - 50); ctx.lineTo(-w / 2 + 300, -h / 2); ctx.closePath(); ctx.fill();
    ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = "rgba(0,0,0,0.08)"; ctx.fillRect(-w / 2, -h / 2, w, 14);
    if (tab) t(ctx, tab, -w / 2 + 150, -h / 2 - 14, 30, { mono: true, weight: 700, color: "#5A4520", align: "center" });
    if (o.isi) o.isi(-w / 2, -h / 2, w, h); ctx.restore(); }
  D.cardFn = function (ctx, seg, title, a, tt) {
    if (seg < 1 || a <= 0) return; const ct = tt - cardStart(seg);
    ctx.save(); ctx.globalAlpha = a;
    L.latar(ctx, tt, { tepi: false, kopi: false, terang: 0.24 });
    for (let i = 1; i <= NB; i++) { if (i === seg) continue; const x = 960 + (i - seg) * 170 + (i > seg ? 520 : -520), y = 560;
      ctx.save(); ctx.globalAlpha *= i < seg ? 0.55 : 0.3; map(ctx, x, y, 560, 380, "#C9A86A", "BAB " + i, { rot: (i - seg) * 0.02 });
      if (i < seg) L.stempel(ctx, "DIPERIKSA", x + 60, y + 60, 2, { col: C.benar, size: 26, rot: -0.15 }); ctx.restore(); }
    const u = eout(clamp((ct - 0.1) / 0.7));
    map(ctx, 960, lerp(700, 560, u), 1240, 520, "#E2C27F", "BAB " + seg + " / " + NB, { rot: lerp(0.04, -0.01, u), isi: (x0, y0, w, h) => {
      ctx.fillStyle = "#FBF6EA"; ctx.fillRect(x0 + 60, y0 + 80, w - 120, 300); ctx.strokeStyle = "rgba(90,69,32,0.35)"; ctx.lineWidth = 2; ctx.strokeRect(x0 + 60, y0 + 80, w - 120, 300);
      const s2 = clamp((ct - 0.6) / 0.6), n = Math.floor(title.length * clamp((ct - 0.7) / 1.0));
      t(ctx, "BAB " + seg, x0 + 110, y0 + 160, 40, { mono: true, weight: 700, color: C.pelintir, ls: 4, a: s2 });
      L.para(ctx, title.slice(0, Math.max(0, n)), x0 + 110, y0 + 250, 64, w - 240, { weight: 800, color: C.tinta });
      L.stempel(ctx, "DIPERIKSA", x0 + w - 230, y0 + h - 90, ct - 1.9, { col: C.benar, size: 34, rot: -0.12 }); } });
    ctx.restore();
  };
  function hud(ctx, b, l) { if (!b.seg) return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    const s = `bab ${b.seg}/${NB}`; ctx.save(); ctx.globalAlpha *= a * 0.95; ctx.font = `700 26px ${L19.MONO}`; const w = ctx.measureText(s).width + 50;
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(1810 - w + 6, 46, w, 46); ctx.fillStyle = "#E2C27F"; ctx.beginPath(); ctx.moveTo(1810 - w, 86); ctx.lineTo(1810 - w + 14, 40); ctx.lineTo(1810 - 14, 40); ctx.lineTo(1810, 86); ctx.closePath(); ctx.fill();
    t(ctx, s, 1810 - w / 2, 74, 26, { mono: true, weight: 700, color: "#5A4520", align: "center" }); ctx.restore(); }
  for (let seg = 0; seg <= NB; seg++) { const f = K.SCENES["d30_b" + seg]; if (!f) continue;
    K.SCENES["d30_b" + seg] = function (ctx, b, l, tt, TL) { f(ctx, b, l, tt, TL); D.post(c => hud(c, b, l)); }; }
})(typeof window !== "undefined" ? window : globalThis);
