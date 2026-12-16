/* D22 — kartu bab gaya gurun: deretan bukit bab di cakrawala (bab ini menyala toska, bab lewat redup), papan petunjuk berisi
   nama file/kata kunci bab yang tertancap di pasir, lalu nomor dan judul bab. Label bab kecil di kiri atas selama bab berjalan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d22, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, t = L.t, NB = 7;
  const PAPAN = { 1: "github.com/?", 2: "shai-hulud → ?", 3: ".claude/settings.json", 4: "halo.txt", 5: "~/.ssh  ~/.aws", 6: "cek-ai-hulud", 7: "bersihkan, lalu cegah" };
  const beats = () => g.__beats || [];
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  D.cardFn = function (ctx, seg, title, a, tt) {
    if (!PAPAN[seg] || a <= 0) return; const ct = tt - cardStart(seg);
    ctx.save(); ctx.globalAlpha = a;
    L.latar(ctx, tt, { turun: 60 });
    // bukit-bukit bab di cakrawala
    const x0 = 960 - (NB - 1) * 120;
    for (let i = 1; i <= NB; i++) { const x = x0 + (i - 1) * 240, u = i === seg ? eout(clamp((ct - 0.2) / 0.8)) : 1, y = 900;
      L.bukit(ctx, x, y, i === seg ? lerp(0.35, 0.55, u) : 0.35, tt, { a: i < seg ? 0.55 : i === seg ? 1 : 0.3, terang: i === seg });
      if (i === seg) D.glow(ctx, x, y - 60, 120 * u, C.toska, 0.5);
      t(ctx, String(i), x, y + 44, 30, { mono: true, weight: 700, color: i === seg ? C.toska : C.krem2, align: "center" }); }
    // papan petunjuk
    const p = L19.pop(ct, 0.15, 0.6); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(260, 400 + (1 - p.sp) * 40); ctx.rotate(-0.025);
      ctx.font = `700 50px ${L19.MONO}`; const w = ctx.measureText(PAPAN[seg]).width + 70;
      ctx.fillStyle = "#5B4330"; ctx.fillRect(40, 0, 14, 70);
      ctx.fillStyle = "#E9DDC5"; ctx.fillRect(0, -100, w, 100); ctx.strokeStyle = "#5B4330"; ctx.lineWidth = 6; ctx.strokeRect(0, -100, w, 100);
      t(ctx, PAPAN[seg], 35, -32, 50, { mono: true, weight: 700, color: "#3A2A1C" }); ctx.restore(); }
    const s2 = clamp((ct - 0.9) / 0.5);
    if (s2 > 0) { ctx.save(); ctx.globalAlpha *= s2; ctx.translate(0, (1 - eout(s2)) * 24);
      t(ctx, `BAB ${seg} DARI ${NB}`, 264, 560, 38, { mono: true, weight: 700, color: C.toska, ls: 3 });
      t(ctx, title, 260, 660, 92, { weight: 800, color: C.krem, fit: 1420 }); ctx.restore(); }
    ctx.restore();
  };
  // label bab kecil di kiri atas
  function hud(ctx, b, l) { if (!b.seg) return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    const s = `bab ${b.seg}/${NB}`;
    ctx.save(); ctx.globalAlpha *= a * 0.95; ctx.font = `600 26px ${L19.MONO}`; const w = ctx.measureText(s).width + 64;
    ctx.fillStyle = "rgba(13,10,20,0.85)"; ctx.fillRect(110, 40, w, 50); ctx.strokeStyle = C.garis; ctx.lineWidth = 2; ctx.strokeRect(110, 40, w, 50);
    ctx.fillStyle = C.toska; ctx.beginPath(); ctx.moveTo(128, 78); ctx.quadraticCurveTo(140, 52, 152, 78); ctx.closePath(); ctx.fill();
    t(ctx, s, 162, 74, 26, { mono: true, weight: 600, color: C.krem }); ctx.restore(); }
  for (let seg = 0; seg <= NB; seg++) { const f = K.SCENES["d22_b" + seg]; if (!f) continue;
    K.SCENES["d22_b" + seg] = function (ctx, b, l, tt, TL) { f(ctx, b, l, tt, TL); D.post(c => hud(c, b, l)); }; }
})(typeof window !== "undefined" ? window : globalThis);
