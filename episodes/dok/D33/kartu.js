/* D33 — kartu bab gaya ruang server: satu lemari rak berisi delapan unit server (bab). Unit bab ini meluncur keluar dan
   menyala toska, unit bab yang sudah lewat lampunya hijau, unit berikutnya redup. Label kata kunci bab, lalu nomor dan judul.
   Label bab kecil di kiri atas selama bab berjalan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d33, C = L.C;
  const { clamp, lerp, eio, eout } = D, t = L.t, NB = 8;
  const LABEL = { 1: "toko → gudang", 2: "rest-server --append-only", 3: "restic + toko.env", 4: "snapshot pertama", 5: "timer 02.00",
    6: "forget --prune, dari gudang", 7: "uji serangan", 8: "3 · 2 · 1 · 1 · 0" };
  const beats = () => g.__beats || [];
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  D.cardFn = function (ctx, seg, title, a, tt) {
    if (!LABEL[seg] || a <= 0) return; const ct = tt - cardStart(seg);
    ctx.save(); ctx.globalAlpha = a;
    L.latar(ctx, tt, { gelap: 0.25 });
    // lemari rak di kanan
    const rx = 1180, ry = 150, rw = 560, uh = 76;
    ctx.fillStyle = "#0B1222"; ctx.beginPath(); ctx.roundRect(rx - 30, ry - 40, rw + 60, NB * uh + 80, 18); ctx.fill(); ctx.strokeStyle = "rgba(120,150,200,0.25)"; ctx.lineWidth = 3; ctx.stroke();
    for (let i = 1; i <= NB; i++) { const now = i === seg, u = now ? eout(clamp((ct - 0.15) / 0.7)) : 0, y = ry + (i - 1) * uh, x = rx - u * 120;
      ctx.save(); ctx.globalAlpha *= i < seg ? 0.9 : now ? 1 : 0.4;
      if (now) D.glow(ctx, x + rw / 2, y + uh / 2, 340, C.gudang, 0.35 * u);
      ctx.fillStyle = now ? "#17263F" : "#131C30"; ctx.beginPath(); ctx.roundRect(x, y + 6, rw, uh - 12, 8); ctx.fill();
      ctx.strokeStyle = now ? C.gudang : "rgba(120,150,200,0.25)"; ctx.lineWidth = now ? 4 : 2; ctx.stroke();
      for (let k = 0; k < 6; k++) { ctx.fillStyle = "#0B1222"; ctx.fillRect(x + 150 + k * 52, y + 20, 40, uh - 40); }
      t(ctx, "BAB " + i, x + 24, y + uh / 2 + 10, 28, { mono: true, weight: 800, color: now ? C.gudang : C.ink2 });
      const led = i < seg ? C.hijau : now ? (Math.sin(tt * 8) > 0 ? C.gudang : "#0E5E58") : "#2A3550";
      ctx.fillStyle = led; ctx.beginPath(); ctx.arc(x + rw - 36, y + uh / 2, 9, 0, Math.PI * 2); ctx.fill();
      ctx.restore(); }
    // label kata kunci (tag kabel)
    const p = L.pop(ct, 0.2, 0.6); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(150, 300 + (1 - p.sp) * -30);
      ctx.font = `700 46px ${L.MONO}`; const w = Math.min(960, ctx.measureText(LABEL[seg]).width + 70);
      ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.roundRect(10, 12, w, 92, 14); ctx.fill();
      ctx.fillStyle = "#0E1A2E"; ctx.beginPath(); ctx.roundRect(0, 0, w, 92, 14); ctx.fill(); ctx.strokeStyle = C.gudang; ctx.lineWidth = 3; ctx.stroke();
      t(ctx, LABEL[seg], 35, 62, 46, { mono: true, weight: 700, color: C.gudang, fit: w - 60 }); ctx.restore(); }
    const s2 = clamp((ct - 0.8) / 0.5);
    if (s2 > 0) { ctx.save(); ctx.globalAlpha *= s2; ctx.translate(0, (1 - eout(s2)) * 24);
      t(ctx, `BAB ${seg} DARI ${NB}`, 154, 520, 36, { mono: true, weight: 700, color: C.kuning, ls: 3 });
      const ls = L.wrap(ctx, title, 92, 900, { weight: 800 }); ls.forEach((s, i) => t(ctx, s, 150, 630 + i * 104, 92, { weight: 800, color: C.ink })); ctx.restore(); }
    ctx.restore();
  };
  // label bab kecil di kiri atas
  function hud(ctx, b, l) { if (!b.seg) return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    const s = `bab ${b.seg}/${NB}`;
    ctx.save(); ctx.globalAlpha *= a * 0.95; ctx.font = `600 26px ${L.MONO}`; const w = ctx.measureText(s).width + 72;
    ctx.fillStyle = "rgba(6,9,16,0.88)"; ctx.beginPath(); ctx.roundRect(110, 40, w, 50, 10); ctx.fill(); ctx.strokeStyle = C.garis; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#18233B"; ctx.fillRect(126, 52, 30, 26); ctx.fillStyle = C.gudang; ctx.fillRect(147, 61, 5, 5); ctx.fillStyle = C.hijau; ctx.fillRect(147, 69, 5, 5);
    t(ctx, s, 168, 74, 26, { mono: true, weight: 600, color: C.ink }); ctx.restore(); }
  for (let seg = 0; seg <= NB; seg++) { const f = K.SCENES["d33_b" + seg]; if (!f) continue;
    K.SCENES["d33_b" + seg] = function (ctx, b, l, tt, TL) { f(ctx, b, l, tt, TL); D.post(c => hud(c, b, l)); }; }
})(typeof window !== "undefined" ? window : globalThis);
