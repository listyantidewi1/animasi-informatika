/* D38 — kartu bab "map audit": deretan sembilan tab map di atas meja (tab bab ini terangkat dan menyala), kartu kertas besar berisi
   nomor + judul bab dengan stempel kecil, dan keterangan. Label "bab n/9" kecil di kiri atas selama bab berjalan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d38, C = L.C;
  const { clamp, eout } = D, t = L.t, NB = 9;
  const CAP = { 1: "METODE", 2: "HASIL AWAL", 3: "PEMERIKSAAN 1/5", 4: "PEMERIKSAAN 2/5", 5: "PEMERIKSAAN 3/5", 6: "PEMERIKSAAN 4/5", 7: "PERBAIKAN", 8: "PEMERIKSAAN 5/5", 9: "KESIMPULAN" };
  const beats = () => g.__beats || [];
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  D.cardFn = function (ctx, seg, title, a, tt) {
    if (!CAP[seg] || a <= 0) return; const ct = tt - cardStart(seg);
    ctx.save(); ctx.globalAlpha = a; L.latar(ctx, tt, { gelap: 0.25 });
    const tw = 168, gap = 12, x0 = 960 - (NB * tw + (NB - 1) * gap) / 2;
    for (let i = 1; i <= NB; i++) { const on = i === seg, x = x0 + (i - 1) * (tw + gap), naik = on ? eout(clamp((ct - 0.1) / 0.5)) * 34 : 0, y = 200 - naik;
      ctx.save(); ctx.globalAlpha *= i < seg ? 0.6 : on ? 1 : 0.3;
      ctx.fillStyle = on ? "#E9C98F" : "rgba(233,201,143,0.35)"; ctx.beginPath(); ctx.roundRect(x, y, tw, 90, [16, 16, 0, 0]); ctx.fill();
      t(ctx, "Bab " + i, x + tw / 2, y + 58, 30, { weight: 800, color: on ? "#3A2412" : C.ink2, align: "center" }); ctx.restore(); }
    const u = eout(clamp((ct - 0.25) / 0.6)), y = 290 + (1 - u) * 50;
    ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(274, y + 16, 1400, 440); ctx.fillStyle = C.kertas; ctx.fillRect(260, y, 1400, 440);
    ctx.fillStyle = "#E9C98F"; ctx.fillRect(260, y, 1400, 14);
    t(ctx, `BAB ${seg} DARI ${NB}`, 340, y + 110, 34, { mono: true, weight: 800, color: "#8E3B2E", ls: 3 });
    t(ctx, title, 340, y + 250, 76, { weight: 900, color: C.tinta, fit: 1240, a: clamp((ct - 0.5) / 0.5) });
    t(ctx, CAP[seg], 1600, y + 380, 34, { mono: true, weight: 800, color: C.tinta2, align: "right", a: clamp((ct - 1.0) / 0.4) }); ctx.restore();
    ctx.restore();
  };
  function hud(ctx, b, l) { if (!b.seg) return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    const s = `bab ${b.seg}/${NB}`; ctx.save(); ctx.globalAlpha *= a * 0.95; ctx.font = `700 26px ${L.MONO}`; const w = ctx.measureText(s).width + 40;
    ctx.fillStyle = "rgba(20,14,10,0.88)"; ctx.fillRect(110, 40, w, 48); ctx.strokeStyle = "rgba(255,212,138,0.55)"; ctx.lineWidth = 2; ctx.strokeRect(110, 40, w, 48);
    t(ctx, s, 130, 73, 26, { mono: true, weight: 700, color: C.lampu }); ctx.restore(); }
  for (let seg = 0; seg <= NB; seg++) { const f = K.SCENES["d38_b" + seg]; if (!f) continue;
    K.SCENES["d38_b" + seg] = function (ctx, b, l, tt, TL) { f(ctx, b, l, tt, TL); D.post(c => hud(c, b, l)); }; }
})(typeof window !== "undefined" ? window : globalThis);
