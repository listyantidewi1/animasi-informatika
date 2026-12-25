/* D35 — kartu bab "label rak": deretan 8 label harga di rak pasar skill (label bab ini menyala dan terangkat), panel besar berisi
   nomor + judul bab dan keterangan kecil. Label "bab n/8" kecil di kiri atas selama bab berjalan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d35, C = L.C;
  const { clamp, eout } = D, t = L.t, NB = 8;
  const CAP = { 1: "DASAR", 2: "9–22 DES", 3: "MENURUT JFROG", 4: "PENCURIAN", 5: "PRAKTIK", 6: "PRAKTIK", 7: "PRAKTIK", 8: "PEMULIHAN" };
  const beats = () => g.__beats || [];
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  D.cardFn = function (ctx, seg, title, a, tt) {
    if (!CAP[seg] || a <= 0) return; const ct = tt - cardStart(seg);
    ctx.save(); ctx.globalAlpha = a; L.latar(ctx, tt, { gelap: 0.3 });
    const tw = 180, x0 = 960 - (NB * tw + (NB - 1) * 16) / 2;
    ctx.fillStyle = "rgba(167,139,250,0.25)"; ctx.fillRect(x0 - 40, 236, NB * (tw + 16) + 64, 12);
    for (let i = 1; i <= NB; i++) { const on = i === seg, x = x0 + (i - 1) * (tw + 16), naik = on ? eout(clamp((ct - 0.1) / 0.5)) * 30 : 0;
      ctx.save(); ctx.globalAlpha *= i < seg ? 0.55 : on ? 1 : 0.3; const y = 150 - naik;
      ctx.fillStyle = on ? "#F4EBDD" : "rgba(244,235,221,0.18)"; ctx.beginPath(); ctx.moveTo(x + 20, y); ctx.lineTo(x + tw, y); ctx.lineTo(x + tw, y + 80); ctx.lineTo(x + 20, y + 80); ctx.lineTo(x, y + 40); ctx.closePath(); ctx.fill();
      ctx.fillStyle = on ? C.magenta : "rgba(255,255,255,0.3)"; ctx.beginPath(); ctx.arc(x + 26, y + 40, 7, 0, Math.PI * 2); ctx.fill();
      t(ctx, "Bab " + i, x + tw / 2 + 12, y + 52, 30, { weight: 800, color: on ? "#2A1E10" : C.ink2, align: "center" }); ctx.restore(); }
    const u = eout(clamp((ct - 0.25) / 0.6));
    L.kartu(ctx, 260, 330 + (1 - u) * 50, 1400, 430, C.ungu, 10, 0, (x, y, w, h) => {
      t(ctx, `BAB ${seg} DARI ${NB}`, x + 70, y + 110, 34, { mono: true, weight: 800, color: C.ungu, ls: 3 });
      t(ctx, title, x + 70, y + 250, 78, { weight: 900, color: C.ink, fit: w - 140, a: clamp((ct - 0.5) / 0.5) });
      t(ctx, CAP[seg], x + w - 70, y + h - 60, 34, { mono: true, weight: 800, color: C.kuning, align: "right", a: clamp((ct - 1.0) / 0.4) }); }, { a: u });
    ctx.restore();
  };
  function hud(ctx, b, l) { if (!b.seg) return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    const s = `bab ${b.seg}/${NB}`; ctx.save(); ctx.globalAlpha *= a * 0.95; ctx.font = `700 26px ${L.MONO}`; const w = ctx.measureText(s).width + 40;
    ctx.fillStyle = "rgba(16,11,30,0.85)"; ctx.fillRect(110, 40, w, 48); ctx.strokeStyle = "rgba(167,139,250,0.5)"; ctx.lineWidth = 2; ctx.strokeRect(110, 40, w, 48);
    t(ctx, s, 130, 73, 26, { mono: true, weight: 700, color: C.ungu }); ctx.restore(); }
  for (let seg = 0; seg <= NB; seg++) { const f = K.SCENES["d35_b" + seg]; if (!f) continue;
    K.SCENES["d35_b" + seg] = function (ctx, b, l, tt, TL) { f(ctx, b, l, tt, TL); D.post(c => hud(c, b, l)); }; }
})(typeof window !== "undefined" ? window : globalThis);
