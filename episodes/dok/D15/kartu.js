/* D15 — kartu bab "kertas aluminium": selembar foil tersobek dari gulungan di atas, lalu nomor bab dan judul muncul di atasnya.
   Label bab kecil (gaya label harga perak) di kiri atas selama bab berjalan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d15, C = L.C;
  const { clamp, lerp, eio, eout } = D;
  const beats = () => g.__beats || [];
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  D.cardFn = function (ctx, seg, title, a, t) {
    if (seg < 1 || a <= 0) return; const ct = t - cardStart(seg);
    ctx.save(); ctx.globalAlpha = a;
    L.latar(ctx, t);
    // gulungan di atas, lembar foil turun lalu "tersobek"
    const u = eout(clamp((ct - 0.1) / 0.9));
    L.gulungan(ctx, 960, 150, 1500, t, { r: 54, julur: 0 });
    L.foil(ctx, 960, 150 + 54 + 330 * u, 1440, 660 * u + 2, t, { seed: 20 + seg, sobek: true, kerut: 34, a: clamp(u * 4) });
    // titik-titik kemajuan bab
    for (let i = 1; i <= 7; i++) { const x = 960 - 3 * 70 + (i - 1) * 70, on = i <= seg; ctx.fillStyle = i === seg ? C.kuning : on ? C.p2 : C.g4; ctx.beginPath(); ctx.arc(x, 960, i === seg ? 12 : 8, 0, Math.PI * 2); ctx.fill(); }
    const s2 = clamp((ct - 0.85) / 0.45);
    if (s2 > 0) { ctx.save(); ctx.globalAlpha *= s2; ctx.translate(0, (1 - eout(s2)) * 24);
      L.t(ctx, seg === 7 ? "PENUTUP" : `BAB ${seg} DARI 6`, 300, 430, 40, { mono: true, weight: 800, color: C.g1, ls: 4 });
      const ls = L.wrap(ctx, title, 88, 1320, { weight: 800 });
      ls.forEach((ln, i) => L.t(ctx, ln, 296, 540 + i * 104, 88, { weight: 800, color: C.g0 }));
      ctx.restore(); }
    ctx.restore();
  };
  function hud(ctx, b, l) { if (!b.seg || b.id === "b7_99") return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a * 0.95; const s = b.seg === 7 ? "PENUTUP" : "BAB " + b.seg;
    ctx.font = `700 28px ${L.MONO}`; const w = ctx.measureText(s).width + 44;
    ctx.fillStyle = "rgba(18,20,23,0.88)"; ctx.fillRect(110, 40, w, 52); ctx.strokeStyle = "rgba(201,205,210,0.4)"; ctx.lineWidth = 2; ctx.strokeRect(110, 40, w, 52);
    ctx.fillStyle = C.p2; ctx.fillRect(110, 40, 6, 52);
    L.t(ctx, s, 110 + 26, 76, 28, { mono: true, weight: 700, color: C.p3 });
    ctx.restore(); }
  for (let seg = 0; seg <= 7; seg++) { const f = K.SCENES["d15_b" + seg]; if (!f) continue;
    K.SCENES["d15_b" + seg] = function (ctx, b, l, t, TL) { f(ctx, b, l, t, TL); D.post(c => hud(c, b, l)); }; }
})(typeof window !== "undefined" ? window : globalThis);
