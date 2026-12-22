/* D31 — kartu bab "map lamaran": deretan tab map Bab 1-7 di atas meja (tab bab ini terangkat + menyala), map terbuka dengan
   nomor + judul bab tertulis di kertas, cap kecil bertanggal. Label bab kecil di kiri atas selama bab berjalan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d31, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, t = L.t, NB = 7;
  const CAP = { 1: "AWAL NOV", 2: "14–19 NOV", 3: "DATA", 4: "MICROSOFT", 5: "UJI 21 DES", 6: "DAFTAR PERIKSA", 7: "UNTUK TIM" };
  const beats = () => g.__beats || [];
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  D.cardFn = function (ctx, seg, title, a, tt) {
    if (!CAP[seg] || a <= 0) return; const ct = tt - cardStart(seg);
    ctx.save(); ctx.globalAlpha = a;
    L.latar(ctx, tt, { gelap: 0.18 });
    // deretan tab
    const tw = 200, x0 = 960 - (NB * tw + (NB - 1) * 16) / 2;
    for (let i = 1; i <= NB; i++) { const on = i === seg, x = x0 + (i - 1) * (tw + 16), naik = on ? eout(clamp((ct - 0.1) / 0.5)) * 30 : 0;
      ctx.save(); ctx.globalAlpha *= i < seg ? 0.6 : on ? 1 : 0.4; const y = 150 - naik;
      ctx.fillStyle = on ? C.manila : C.manila2; ctx.beginPath(); ctx.moveTo(x, y + 60); ctx.lineTo(x + 18, y); ctx.lineTo(x + tw - 18, y); ctx.lineTo(x + tw, y + 60); ctx.closePath(); ctx.fill();
      t(ctx, "Bab " + i, x + tw / 2, y + 42, 30, { weight: 800, color: C.tinta, align: "center" }); ctx.restore(); }
    // map terbuka
    const u = eout(clamp((ct - 0.25) / 0.6));
    L.map(ctx, 260, 300 + (1 - u) * 60, 1400, 520, { a: u, tabX: x0 + (seg - 1) * (tw + 16) - 260, tabW: tw, label: "Bab " + seg, buka: eio(clamp((ct - 0.5) / 0.6)), isi: (x, y, w, h) => {
      t(ctx, `BAB ${seg} DARI ${NB}`, 60, 100, 34, { mono: true, weight: 800, color: C.merah, ls: 3 });
      t(ctx, title, 60, 240, 84, { weight: 900, color: C.tinta, fit: w - 120 });
      if (ct > 1.1) L.cap(ctx, CAP[seg], w - 220, h - 90, C.merah, ct, 1.1, { size: 34 }); } });
    ctx.restore();
  };
  function hud(ctx, b, l) { if (!b.seg) return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    const s = `bab ${b.seg}/${NB}`;
    ctx.save(); ctx.globalAlpha *= a * 0.95; ctx.font = `700 26px ${L19.MONO}`; const w = ctx.measureText(s).width + 40;
    ctx.fillStyle = "rgba(20,10,4,0.3)"; ctx.fillRect(118, 48, w, 48); ctx.fillStyle = C.manila; ctx.fillRect(110, 40, w, 48);
    t(ctx, s, 130, 73, 26, { mono: true, weight: 700, color: C.tinta }); ctx.restore(); }
  for (let seg = 0; seg <= NB; seg++) { const f = K.SCENES["d31_b" + seg]; if (!f) continue;
    K.SCENES["d31_b" + seg] = function (ctx, b, l, tt, TL) { f(ctx, b, l, tt, TL); D.post(c => hud(c, b, l)); }; }
})(typeof window !== "undefined" ? window : globalThis);
