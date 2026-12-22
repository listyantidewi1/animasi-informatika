/* D32 — kartu bab gaya karcis layar tancap: karcis bab ini disobek keluar dari gulungan karcis di depan layar (bab lewat bercap
   "SUDAH DITONTON" kecil di kiri, bab berikutnya redup di kanan), nomor dan judul bab tercetak, lalu cap merah. Label bab kecil di
   kanan atas berbentuk sobekan karcis. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d32, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, t = L.t;
  const beats = () => g.__beats || [];
  const NB = () => Math.max(...beats().map(b => b.seg || 0), 1);
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  function cap(ctx, s, x, y, p, col, sz = 34) { if (p <= 0) return; const u = clamp(p / 0.22), sc = p < 0.22 ? lerp(1.8, 1, eio(u)) : 1;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.14); ctx.scale(sc, sc); ctx.globalAlpha *= 0.9 * u; ctx.font = `900 ${sz}px ${L.SANS}`; const w = ctx.measureText(s).width + sz, h = sz * 1.7;
    ctx.strokeStyle = col; ctx.lineWidth = sz * 0.12; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 10); ctx.stroke();
    t(ctx, s, 0, sz * 0.36, sz, { weight: 900, color: col, align: "center" }); ctx.restore(); }
  D.cardFn = function (ctx, seg, title, a, tt) {
    if (seg < 1 || a <= 0) return; const ct = tt - cardStart(seg), nb = NB();
    ctx.save(); ctx.globalAlpha = a;
    L.latar(ctx, tt, { gelap: 0.25 }); L.layar(ctx, 330, 160, 1260, 300, tt, null, { a: 0.35 });
    for (let i = 1; i <= nb; i++) { if (i === seg) continue; const x = 960 + (i - seg) * 150 + (i > seg ? 560 : -560);
      ctx.save(); ctx.globalAlpha *= i < seg ? 0.5 : 0.28; L.karcis(ctx, x, 620, 520, 200, { rot: (i - seg) * 0.03, isi: (x0, y0, w, h) => t(ctx, "BAB " + i, x0 + 60, y0 + h / 2 + 14, 40, { weight: 900, color: "#6A2A18" }) });
      if (i < seg) cap(ctx, "DITONTON", x + 40, 640, 2, C.benar, 22); ctx.restore(); }
    const u = eout(clamp((ct - 0.1) / 0.7));
    L.karcis(ctx, 960, lerp(760, 600, u), 1300, 340, { rot: lerp(0.05, -0.012, u), isi: (x0, y0, w, h) => {
      const s2 = clamp((ct - 0.5) / 0.5), n = Math.floor(title.length * clamp((ct - 0.6) / 1.0));
      t(ctx, "BAB " + seg + " / " + nb, x0 + 70, y0 + 96, 40, { mono: true, weight: 800, color: "#A02A1E", ls: 4, a: s2 });
      L.para(ctx, title.slice(0, Math.max(0, n)), x0 + 70, y0 + 180, 62, w - 400, { weight: 900, color: "#3A1A10" });
      t(ctx, "No. " + String(seg).padStart(2, "0"), x0 + w - 115, y0 + h / 2 + 12, 36, { mono: true, weight: 800, color: "#A02A1E", align: "center", a: s2 });
      cap(ctx, "MASUK", x0 + w - 420, y0 + h - 70, ct - 1.8, C.merah, 34); } });
    ctx.restore();
  };
  function hud(ctx, b, l) { if (!b.seg || (K.d32tanpaHud && K.d32tanpaHud(b, l))) return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    const s = `bab ${b.seg}/${NB()}`; ctx.save(); ctx.globalAlpha *= a * 0.95; ctx.font = `800 26px ${L19.MONO}`; const w = ctx.measureText(s).width + 50;
    ctx.fillStyle = "#F4D9A0"; ctx.beginPath(); ctx.roundRect(1810 - w, 42, w, 46, 6); ctx.fill(); ctx.fillStyle = "rgba(160,40,30,0.6)"; ctx.fillRect(1810 - w, 42, 6, 46);
    t(ctx, s, 1810 - w / 2 + 3, 74, 26, { mono: true, weight: 800, color: "#6A2A18", align: "center" }); ctx.restore(); }
  Object.keys(K.SCENES).filter(k => k.startsWith("d32_b")).forEach(k => { const f = K.SCENES[k];
    K.SCENES[k] = function (ctx, b, l, tt, TL) { f(ctx, b, l, tt, TL); D.post(c => hud(c, b, l)); }; });
})(typeof window !== "undefined" ? window : globalThis);
