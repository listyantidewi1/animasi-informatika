/* D36 — kartu bab "deret gelang tiket": 8 gelang bernomor (panel bab ini menyala), panel besar berisi nomor + judul bab,
   label jam/tanggal kecil. Label "bab n/8" kecil di kiri atas selama bab berjalan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d36, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, t = L.t, NB = 8;
  const CAP = { 1: "26 · 27 · 29 DES", 2: "23 DES · GBK", 3: "E-VOUCHER", 4: "JAKARTA BARAT", 5: "JASTIP · JASA WAR", 6: "5 LANGKAH", 7: "LAPOR", 8: "PENUTUP" };
  const beats = () => g.__beats || [];
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  D.cardFn = function (ctx, seg, title, a, tt) {
    if (!CAP[seg] || a <= 0) return; const ct = tt - cardStart(seg);
    ctx.save(); ctx.globalAlpha = a; L.latar(ctx, tt, { gelap: 0.25 });
    const tw = 170, x0 = 960 - (NB * tw + (NB - 1) * 14) / 2;
    for (let i = 1; i <= NB; i++) { const on = i === seg, x = x0 + (i - 1) * (tw + 14), naik = on ? eout(clamp((ct - 0.1) / 0.5)) * 24 : 0;
      ctx.save(); ctx.globalAlpha *= i < seg ? 0.55 : on ? 1 : 0.3; const y = 150 - naik;
      ctx.fillStyle = on ? "rgba(63,224,200,0.20)" : "rgba(190,160,255,0.10)"; ctx.fillRect(x, y, tw, 70); ctx.strokeStyle = on ? C.toska : C.kacaG; ctx.lineWidth = on ? 4 : 2; ctx.strokeRect(x, y, tw, 70);
      t(ctx, "Bab " + i, x + tw / 2, y + 46, 28, { weight: 800, color: on ? C.toska : C.ink2, align: "center" }); ctx.restore(); }
    const u = eout(clamp((ct - 0.25) / 0.6));
    L.kartu(ctx, 260, 320 + (1 - u) * 50, 1400, 440, null, null, (x, y, w, h) => {
      t(ctx, `BAB ${seg} DARI ${NB}`, 70, 110, 34, { mono: true, weight: 800, color: C.toska, ls: 3 });
      t(ctx, title, 70, 250, 80, { weight: 900, color: C.ink, fit: w - 140, a: clamp((ct - 0.5) / 0.5) });
      t(ctx, CAP[seg], w - 70, h - 60, 34, { mono: true, weight: 800, color: C.kuning, align: "right", a: clamp((ct - 1.0) / 0.4) }); }, { a: u, aksen: C.toska });
    ctx.restore();
  };
  function hud(ctx, b, l) { if (!b.seg) return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    const s = `bab ${b.seg}/${NB}`; ctx.save(); ctx.globalAlpha *= a * 0.95; ctx.font = `700 26px ${L19.MONO}`; const w = ctx.measureText(s).width + 40;
    ctx.fillStyle = "rgba(18,11,42,0.88)"; ctx.fillRect(110, 40, w, 48); ctx.strokeStyle = C.kacaG; ctx.lineWidth = 2; ctx.strokeRect(110, 40, w, 48);
    t(ctx, s, 130, 73, 26, { mono: true, weight: 700, color: C.toska }); ctx.restore(); }
  for (let seg = 0; seg <= NB; seg++) { const f = K.SCENES["d36_b" + seg]; if (!f) continue;
    K.SCENES["d36_b" + seg] = function (ctx, b, l, tt, TL) { f(ctx, b, l, tt, TL); D.post(c => hud(c, b, l)); }; }
})(typeof window !== "undefined" ? window : globalThis);
