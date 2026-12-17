/* D24 — kartu bab gaya peta dunia game: delapan titik level di jalur berkelok, motor Mas Adit (ikon piksel) berjalan dari level
   sebelumnya ke level ini, lalu tulisan piksel "LEVEL n" (bab terakhir "BONUS") dan judul bab. Selama bab berjalan: label "LV n/8"
   dan bilah XP kemajuan video di kiri atas. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d24, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, t = L.t, NB = 8;
  const beats = () => g.__beats || [];
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  const NODE = i => [220 + (i - 1) * 211, 860 - ((i % 2) ? 0 : 90)];
  function jalur(ctx, seg, ct) {
    ctx.strokeStyle = "#3B2560"; ctx.lineWidth = 26; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
    for (let i = 1; i <= NB; i++) { const [x, y] = NODE(i); i === 1 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    ctx.setLineDash([16, 16]); ctx.strokeStyle = D.hexA(C.emas, 0.7); ctx.lineWidth = 6; ctx.beginPath();
    for (let i = 1; i <= seg; i++) { const [x, y] = NODE(i); i === 1 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.setLineDash([]);
    for (let i = 1; i <= NB; i++) { const [x, y] = NODE(i), cur = i === seg, past = i < seg;
      const r = cur ? 40 + 6 * Math.sin(ct * 6) : 32; ctx.fillStyle = "#07040E"; ctx.fillRect(x - r - 6, y - r - 6, 2 * r + 12, 2 * r + 12);
      ctx.fillStyle = cur ? C.jingga : past ? C.emas : "#2B1A44"; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
      if (past) L.ikon(ctx, "bintang", x, y, 5, C.gelap); else L.px(ctx, i === NB ? "B" : String(i), x, y - 14, 4, cur ? C.gelap : C.krem2, { align: "center", bayang: false });
      if (cur) D.glow(ctx, x, y, 160, C.jingga, 0.45); }
    // motor bergerak dari titik sebelumnya
    const u = eio(clamp((ct - 0.2) / 1.1)), [x0, y0] = NODE(Math.max(1, seg - 1)), [x1, y1] = NODE(seg), bx = lerp(x0, x1, seg === 1 ? 1 : u), by = lerp(y0, y1, seg === 1 ? 1 : u) - 70;
    ctx.save(); ctx.translate(bx, by + Math.abs(Math.sin(ct * 14)) * -4); L.motorSamping(ctx, 0, 40, 0.34, ct); ctx.restore();
  }
  D.cardFn = function (ctx, seg, title, a, tt) {
    if (!seg || a <= 0) return; const ct = tt - cardStart(seg);
    ctx.save(); ctx.globalAlpha = a;
    L.latar(ctx, tt, { gelap: 0.35, matahari: true });
    ctx.fillStyle = "rgba(13,7,24,0.55)"; ctx.fillRect(0, 700, 1920, 380);
    jalur(ctx, seg, ct);
    const p = L19.pop(ct, 0.5, 0.6); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(960, 300); const s = lerp(1.25, 1, p.sp); ctx.scale(s, s);
      L.px(ctx, seg === NB ? "BONUS" : "LEVEL " + seg, 0, -70, 20, C.emas, { align: "center", bayang: "#5A1E3C" }); ctx.restore(); }
    const s2 = clamp((ct - 1.1) / 0.5);
    if (s2 > 0) { ctx.save(); ctx.globalAlpha *= s2; ctx.translate(0, (1 - eout(s2)) * 24);
      t(ctx, title, 960, 470, 84, { weight: 800, color: C.krem, align: "center", fit: 1600 });
      if (Math.sin(ct * 5) > -0.3) L.px(ctx, "▶ MULAI", 960, 540, 5, C.toska, { align: "center" }); ctx.restore(); }
    ctx.restore();
  };
  // label LV n/8 + bilah XP di kiri atas
  function hud(ctx, b, l, tt, TL) { if (!b.seg) return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    const last = bs[bs.length - 1], tot = last.start + last.dur, f = clamp(tt / tot);
    ctx.save(); ctx.globalAlpha *= a * 0.95; ctx.fillStyle = "rgba(13,7,24,0.85)"; ctx.fillRect(96, 34, 380, 64);
    ctx.fillStyle = C.garis; ctx.fillRect(96, 34, 380, 4); ctx.fillRect(96, 94, 380, 4);
    L.px(ctx, b.seg === NB ? "BONUS" : `LV ${b.seg}/${NB - 1}`, 112, 52, 4, C.emas);
    ctx.fillStyle = "#24163A"; ctx.fillRect(280, 56, 180, 20); ctx.fillStyle = C.toska; ctx.fillRect(280, 56, 180 * f, 20);
    L.px(ctx, "XP", 250, 58, 2, C.krem2, { bayang: false }); ctx.restore(); }
  for (let seg = 0; seg <= NB; seg++) { const f = K.SCENES["d24_b" + seg]; if (!f) continue;
    K.SCENES["d24_b" + seg] = function (ctx, b, l, tt, TL) { f(ctx, b, l, tt, TL); D.post(c => hud(c, b, l, tt, TL)); }; }
})(typeof window !== "undefined" ? window : globalThis);
