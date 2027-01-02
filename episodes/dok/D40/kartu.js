/* D40 — kartu bab "lembar denah baru": lembar cetak biru digulung turun dari atas, nomor lembar, judul bab, garis ukur,
   stempel kecil keterangan. Label "lembar n/7" kecil di kanan atas selama bab berjalan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d40, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, t = L.t, NB = 7;
  const CAP = { 1: "24 DES · INDONESIA", 2: "CVE-2026-142748", 3: "24–25 DES · GOOGLE", 4: "DUA GEDUNG", 5: "TANPA LELAH", 6: "PRAKTIK LEGAL", 7: "UNTUK SEMUA" };
  const beats = () => g.__beats || [];
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  D.cardFn = function (ctx, seg, title, a, tt) {
    if (!CAP[seg] || a <= 0) return; const ct = tt - cardStart(seg);
    ctx.save(); ctx.globalAlpha = a;
    L.latar(ctx, tt, { gelap: 0.25 });
    // lembar turun dari atas
    const sw = eio(clamp(ct / 0.8)), yb = lerp(60, 1020, sw);
    ctx.save(); ctx.beginPath(); ctx.rect(110, 60, 1700, yb - 60); ctx.clip(); L.latar(ctx, tt); ctx.restore();
    if (sw < 1) { ctx.fillStyle = C.malam2; ctx.fillRect(100, yb - 18, 1720, 36); ctx.strokeStyle = C.garis2; ctx.lineWidth = 3; ctx.strokeRect(100, yb - 18, 1720, 36); }
    const u = eout(clamp((ct - 0.45) / 0.6));
    ctx.save(); ctx.globalAlpha *= u; ctx.translate(0, (1 - u) * 20);
    t(ctx, `LEMBAR ${seg} DARI ${NB}`, 260, 320, 40, { mono: true, weight: 800, color: C.lampu, ls: 4 });
    L.para(ctx, title, 260, 440, 92, 1300, { weight: 900, color: C.kertas });
    // garis ukur dengan tanda
    const gu = eout(clamp((ct - 0.7) / 0.6)), gx = 260 + 1000 * gu; ctx.strokeStyle = C.garis2; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(260, 650); ctx.lineTo(gx, 650); ctx.stroke();
    for (let xx = 260; xx <= gx; xx += 50) { ctx.beginPath(); ctx.moveTo(xx, 640); ctx.lineTo(xx, (xx - 260) % 250 === 0 ? 622 : 660); ctx.stroke(); }
    ctx.restore();
    if (ct > 1.2) L.stempel(ctx, CAP[seg], 1460, 770, ct, 1.2, { size: 34, rot: -0.06, col: seg === 6 || seg === 7 ? C.hijau : C.merah });
    ctx.restore();
  };
  function hud(ctx, b, l) { if (!b.seg || b.id === "b7_8") return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    const s = `lembar ${b.seg}/${NB}`;
    ctx.save(); ctx.globalAlpha *= a * 0.9; ctx.font = `700 24px ${L19.MONO}`; const w = ctx.measureText(s).width + 36;
    const x0 = 1780 - w; ctx.fillStyle = "rgba(10,22,38,0.85)"; ctx.fillRect(x0, 108, w, 42); ctx.strokeStyle = C.garis2; ctx.lineWidth = 2; ctx.strokeRect(x0, 108, w, 42);
    t(ctx, s, x0 + 18, 137, 24, { mono: true, weight: 700, color: C.garis2 }); ctx.restore(); }
  for (let seg = 0; seg <= NB; seg++) { const f = K.SCENES["d40_b" + seg]; if (!f) continue;
    K.SCENES["d40_b" + seg] = function (ctx, b, l, tt, TL) { f(ctx, b, l, tt, TL); D.post(c => hud(c, b, l)); }; }
})(typeof window !== "undefined" ? window : globalThis);
