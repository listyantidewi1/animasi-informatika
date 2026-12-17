/* D25 — kartu bab gaya gudang: satu rak berisi tujuh kardus bab (bab ini diangkat dan menyala toska, bab lewat bercentang,
   bab berikutnya redup), label kertas gantung berisi kata kunci bab, lalu nomor dan judul bab. Label bab kecil di kiri atas. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d25, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, t = L.t, NB = 7;
  const LABEL = { 1: "Desember 2026", 2: "klaim → bukti?", 3: "pintu masuk", 4: "backup ikut terkunci", 5: "3 · 2 · 1 · 1 · 0", 6: "--append-only", 7: "mulai hari ini" };
  const beats = () => g.__beats || [];
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  D.cardFn = function (ctx, seg, title, a, tt) {
    if (!LABEL[seg] || a <= 0) return; const ct = tt - cardStart(seg);
    ctx.save(); ctx.globalAlpha = a;
    L.latar(ctx, tt, { rak: false });
    // rak tujuh kardus
    const x0 = 960 - (NB - 1) * 120, y = 900;
    ctx.fillStyle = C.rak2; ctx.fillRect(x0 - 140, y - 10, 14, 120); ctx.fillRect(x0 + (NB - 1) * 240 + 126, y - 10, 14, 120);
    for (let i = 1; i <= NB; i++) { const x = x0 + (i - 1) * 240, now = i === seg, u = now ? eout(clamp((ct - 0.2) / 0.7)) : 0;
      ctx.save(); ctx.globalAlpha *= i < seg ? 0.75 : now ? 1 : 0.35;
      L.kardus(ctx, x, y - u * 40, now ? lerp(0.75, 0.95, u) : 0.75, tt, { label: "BAB " + i, glow: now ? C.toska : null, centang: i < seg ? 1 : 0 });
      ctx.restore(); }
    ctx.fillStyle = C.rak; ctx.fillRect(x0 - 140, y, (NB - 1) * 240 + 280, 14); ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(x0 - 140, y + 14, (NB - 1) * 240 + 280, 6);
    // label kertas gantung
    const p = L19.pop(ct, 0.15, 0.6); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; const sw = Math.sin(tt * 1.6) * 0.03 * (1 - clamp(ct / 3));
      ctx.translate(260, 250 + (1 - p.sp) * -40); ctx.rotate(-0.02 + sw);
      ctx.font = `700 52px ${L19.MONO}`; const w = ctx.measureText(LABEL[seg]).width + 90;
      ctx.strokeStyle = "#9AA3AD"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(40, -120); ctx.lineTo(40, -6); ctx.stroke();
      ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.fillRect(10, 10, w, 110); ctx.fillStyle = "#F3EEE4"; ctx.fillRect(0, 0, w, 110);
      ctx.fillStyle = C.lakban; ctx.globalAlpha *= 0.8; ctx.fillRect(20, -14, 60, 30); ctx.globalAlpha /= 0.8;
      t(ctx, LABEL[seg], 45, 74, 52, { mono: true, weight: 700, color: "#2A2118" }); ctx.restore(); }
    const s2 = clamp((ct - 0.9) / 0.5);
    if (s2 > 0) { ctx.save(); ctx.globalAlpha *= s2; ctx.translate(0, (1 - eout(s2)) * 24);
      t(ctx, `BAB ${seg} DARI ${NB}`, 264, 500, 38, { mono: true, weight: 700, color: C.toska, ls: 3 });
      t(ctx, title, 260, 610, 92, { weight: 800, color: C.krem, fit: 1420 }); ctx.restore(); }
    ctx.restore();
  };
  // label bab kecil di kiri atas
  function hud(ctx, b, l) { if (!b.seg) return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    const s = `bab ${b.seg}/${NB}`;
    ctx.save(); ctx.globalAlpha *= a * 0.95; ctx.font = `600 26px ${L19.MONO}`; const w = ctx.measureText(s).width + 70;
    ctx.fillStyle = "rgba(14,17,22,0.85)"; ctx.fillRect(110, 40, w, 50); ctx.strokeStyle = C.garis; ctx.lineWidth = 2; ctx.strokeRect(110, 40, w, 50);
    ctx.fillStyle = C.kardus; ctx.fillRect(126, 52, 28, 26); ctx.fillStyle = C.lakban; ctx.fillRect(137, 52, 6, 12);
    t(ctx, s, 166, 74, 26, { mono: true, weight: 600, color: C.krem }); ctx.restore(); }
  for (let seg = 0; seg <= NB; seg++) { const f = K.SCENES["d25_b" + seg]; if (!f) continue;
    K.SCENES["d25_b" + seg] = function (ctx, b, l, tt, TL) { f(ctx, b, l, tt, TL); D.post(c => hud(c, b, l)); }; }
})(typeof window !== "undefined" ? window : globalThis);
