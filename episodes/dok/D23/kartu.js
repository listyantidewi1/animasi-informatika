/* D23 — kartu bab gaya cetak biru: nomor lembar besar dengan garis ukur, label komponen bab, judul. Label bab kecil di kiri atas. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d23, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, t = L.t, NB = 8;
  const LABEL = { 1: "klaim", 2: "pohon fitur", 3: "aturan uji", 4: "peserta A", 5: "peserta B", 6: "peserta C", 7: "skala", 8: "babak lanjutan" };
  const WARNA = { 4: C.astra, 5: C.neon, 6: C.fable, 8: C.fable };
  const beats = () => g.__beats || [];
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  D.cardFn = function (ctx, seg, title, a, tt) {
    if (!LABEL[seg] || a <= 0) return; const ct = tt - cardStart(seg), col = WARNA[seg] || C.sian;
    ctx.save(); ctx.globalAlpha = a; L.latar(ctx, tt, { lembar: String(seg).padStart(2, "0") });
    const u = eout(clamp((ct - 0.1) / 0.8));
    t(ctx, String(seg).padStart(2, "0"), 260, 600, 340, { mono: true, weight: 800, color: D.hexA(col, 0.9), a: u });
    L.garisUkur(ctx, 260, 660, 860, 660, "BAB " + seg + " / " + NB, { u: eout(clamp((ct - 0.4) / 0.8)), col, size: 28 });
    L.garisUkur(ctx, 920, 300, 920, 640, "", { u: eout(clamp((ct - 0.5) / 0.8)), col: C.tinta2 });
    const s2 = clamp((ct - 0.9) / 0.5);
    if (s2 > 0) { ctx.save(); ctx.globalAlpha *= s2; ctx.translate((1 - eout(s2)) * 30, 0);
      t(ctx, "KOMPONEN: " + LABEL[seg].toUpperCase(), 990, 420, 32, { mono: true, weight: 700, color: col, ls: 3 });
      L.para(ctx, title, 990, 520, 72, 800, { weight: 900 }); ctx.restore(); }
    ctx.restore();
  };
  function hud(ctx, b, l) { if (!b.seg) return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    const s = `bab ${b.seg}/${NB} · ${LABEL[b.seg]}`, col = WARNA[b.seg] || C.sian;
    ctx.save(); ctx.globalAlpha *= a * 0.95; ctx.font = `600 24px ${L19.MONO}`; const w = ctx.measureText(s).width + 50;
    ctx.fillStyle = "rgba(6,22,44,0.88)"; ctx.fillRect(70, 52, w, 46); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(70, 52, w, 46);
    t(ctx, s, 95, 84, 24, { mono: true, weight: 600, color: C.tinta }); ctx.restore(); }
  for (let seg = 0; seg <= NB; seg++) { const f = K.SCENES["d23_b" + seg]; if (!f) continue;
    K.SCENES["d23_b" + seg] = function (ctx, b, l, tt, TL) { f(ctx, b, l, tt, TL); D.post(c => hud(c, b, l)); }; }
})(typeof window !== "undefined" ? window : globalThis);
