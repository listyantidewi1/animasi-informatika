/* D39 — kartu bab "halaman jurnal baru": halaman dibalik dari kanan (lengkung kertas), nomor pengamatan bertanggal, judul bab
   tulisan tangan, sketsa finch kecil di pojok. Label "pengamatan n/7" kecil di kiri atas selama bab berjalan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d39, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, t = L.t, NB = 7;
  const CAP = { 1: "25 DES", 2: "153 PERTANYAAN", 3: "27–28 DES", 4: "DUA SISI", 5: "PRAKTIK", 6: "UNTUK SEMUA APLIKASI", 7: "CATATAN AKHIR" };
  const beats = () => g.__beats || [];
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  D.cardFn = function (ctx, seg, title, a, tt) {
    if (!CAP[seg] || a <= 0) return; const ct = tt - cardStart(seg);
    ctx.save(); ctx.globalAlpha = a;
    L.latar(ctx, tt, { properti: false });
    // halaman yang sedang dibalik (lengkung) menyapu dari kanan ke kiri
    const sw = eio(clamp(ct / 0.7)); if (sw < 1) { const x = lerp(1850, 70, sw); ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.fillRect(x, 64, 60, 1016);
      const gr = ctx.createLinearGradient(x - 120, 0, x, 0); gr.addColorStop(0, "rgba(243,235,216,0)"); gr.addColorStop(1, "#E7DCC2"); ctx.fillStyle = gr; ctx.fillRect(x - 120, 64, 120, 1016); }
    const u = eout(clamp((ct - 0.35) / 0.6));
    ctx.save(); ctx.globalAlpha *= u; ctx.translate(0, (1 - u) * 20);
    t(ctx, `PENGAMATAN ${seg} DARI ${NB}`, 260, 330, 40, { mono: true, weight: 800, color: C.umber2, ls: 4 });
    L.para(ctx, title, 260, 450, 92, 1180, { weight: 900 });
    ctx.strokeStyle = C.umber; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(260, 610); for (let xx = 0; xx <= 900 * eout(clamp((ct - 0.6) / 0.6)); xx += 30) ctx.lineTo(260 + xx, 610 + Math.sin(xx * 0.04) * 4); ctx.stroke();
    ctx.restore();
    L.finch(ctx, 1560, 560, 1.25, tt, { a: u, sayap: Math.max(0, Math.sin(ct * 6)) * clamp(1.2 - ct), miring: -0.1 });
    if (ct > 1.1) L.stempel(ctx, CAP[seg], 1500, 760, ct, 1.1, { size: 34, rot: -0.08 });
    ctx.restore();
  };
  function hud(ctx, b, l) { if (!b.seg) return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    const s = `pengamatan ${b.seg}/${NB}`;
    ctx.save(); ctx.globalAlpha *= a * 0.95; ctx.font = `700 26px ${L19.MONO}`; const w = ctx.measureText(s).width + 40;
    const x0 = 1770 - w; ctx.fillStyle = C.label; ctx.fillRect(x0, 116, w, 46); L.selotip(ctx, x0 + w / 2, 116, 90, -0.06);
    t(ctx, s, x0 + 20, 148, 26, { mono: true, weight: 700, color: C.umber2 }); ctx.restore(); }
  for (let seg = 0; seg <= NB; seg++) { const f = K.SCENES["d39_b" + seg]; if (!f) continue;
    K.SCENES["d39_b" + seg] = function (ctx, b, l, tt, TL) { f(ctx, b, l, tt, TL); D.post(c => hud(c, b, l)); }; }
})(typeof window !== "undefined" ? window : globalThis);
