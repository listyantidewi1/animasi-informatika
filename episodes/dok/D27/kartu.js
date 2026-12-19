/* D27 — transisi bab "jarum jam berputar" (bukan kartu bab biasa): layar meredup ke dinding arsip, sebuah jam kuningan
   bertujuh angka muncul, jarumnya berputar satu putaran penuh lalu mendarat di nomor bab baru (bab yang sudah lewat
   ditandai busur merah), lalu nomor dan judul bab muncul di kanan seperti diketik mesin tik. Penanda kecil di kiri atas
   berupa jam mini dengan jarum di bab yang sedang berjalan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d27, C = L.C;
  const { clamp, lerp, eio, eout } = D, t = L.t, NB = 7;
  const KATA = { 1: "kunci = jumlah lompatan", 2: "python3 rho.py", 3: "30 Nov – 16 Des", 4: "L[1/2]", 5: "✓ Lean ≠ paham", 6: "dirahasiakan", 7: "papan skor" };
  // waktu sejak kartu mulai: di ekor beat terakhir bab lama dihitung dari akhir ucapan + cardDelay; di awal bab baru kartu sudah penuh
  function waktuKartu(seg, b, l) { if (!b) return 9; if (b.seg !== seg) return l - (D.speechEnd(b) + (b.cardDelay != null ? b.cardDelay : 0.3)); return 9 + l; }
  D.cardFn = function (ctx, seg, title, a, tt, b, l) {
    if (!KATA[seg] || a <= 0) return; const ct = waktuKartu(seg, b, l);
    ctx.save(); ctx.globalAlpha = a;
    L.latar(ctx, tt, { lampu: 1.3, vig: 0.5 });
    // jam bertujuh angka; jarum: satu putaran penuh dari bab sebelumnya lalu mendarat di bab ini dengan sedikit pantulan
    const u = clamp((ct - 0.15) / 1.45), sp = u <= 0 ? 0 : D.spring(u * 1.45, 7, 0.42);
    const v = lerp(seg - 1, seg + NB, Math.min(1.08, sp));
    const jx = 560, jy = 540, r = 300;
    L.jam(ctx, jx, jy, r, tt, { n: NB, v, sorot: [seg], jejak: seg > 1 ? [0.0001, seg - 1] : null, jejakCol: C.kuningan2, glow: ct > 1.3 ? C.kuningan : null });
    // tik-tik garis gerak saat jarum berputar
    if (u > 0 && u < 1) { ctx.save(); ctx.globalAlpha *= 0.35 * (1 - u); ctx.strokeStyle = C.kuningan3; ctx.lineWidth = 3;
      for (let i = 0; i < 6; i++) { const an = -Math.PI / 2 + ((v - i * 0.12) / NB) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(jx + Math.cos(an) * r * 0.3, jy + Math.sin(an) * r * 0.3); ctx.lineTo(jx + Math.cos(an) * r * 0.78, jy + Math.sin(an) * r * 0.78); ctx.stroke(); } ctx.restore(); }
    // teks kanan
    const s1 = clamp((ct - 0.9) / 0.4);
    if (s1 > 0) { ctx.save(); ctx.globalAlpha *= s1; ctx.translate((1 - eout(s1)) * 40, 0);
      t(ctx, `BAB ${seg} DARI ${NB}`, 1000, 360, 40, { mono: true, weight: 700, color: C.kuningan, ls: 4 });
      ctx.fillStyle = C.kuningan; ctx.fillRect(1000, 384, 220 * eout(s1), 6); ctx.restore(); }
    const ket = L.ketik(title, ct, 1.1, 34);
    if (ket) { const ls = L.wrap(ctx, title, 76, 800, { weight: 900 }); let n = ket.length;
      ls.forEach((ln, i) => { const part = ln.slice(0, Math.max(0, n)); n -= ln.length + 1; if (part) t(ctx, part, 1000, 500 + i * 96, 76, { weight: 900, color: C.krem }); }); }
    const s3 = clamp((ct - 1.9) / 0.4);
    if (s3 > 0) { ctx.save(); ctx.globalAlpha *= s3; ctx.font = `700 40px ${L.MONO}`; const w = ctx.measureText(KATA[seg]).width + 56;
      ctx.translate(1000, 780); ctx.rotate(-0.02); ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(8, 10, w, 72); ctx.fillStyle = C.kertas; ctx.fillRect(0, 0, w, 72);
      t(ctx, KATA[seg], 28, 50, 40, { mono: true, weight: 700, color: C.tinta }); ctx.restore(); }
    ctx.restore();
  };
  // penanda bab: jam mini di kiri atas
  function hud(ctx, b, l, TL) { if (!b.seg) return; const bs = TL.beats, i = bs.indexOf(b), pv = bs[i - 1]; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a * 0.95; const s = `bab ${b.seg}/${NB}`; ctx.font = `600 30px ${L.MONO}`; const w = ctx.measureText(s).width + 96;
    ctx.fillStyle = "rgba(9,20,18,0.86)"; ctx.beginPath(); ctx.roundRect(110, 38, w, 60, 30); ctx.fill(); ctx.strokeStyle = C.garis; ctx.lineWidth = 2; ctx.stroke();
    L.jam(ctx, 142, 68, 20, 0, { n: NB, v: b.seg, mini: true });
    t(ctx, s, 178, 79, 30, { mono: true, weight: 600, color: C.krem }); ctx.restore(); }
  for (let seg = 1; seg <= NB; seg++) { const f = K.SCENES["d27_b" + seg]; if (!f) continue;
    K.SCENES["d27_b" + seg] = function (ctx, b, l, tt, TL) { f(ctx, b, l, tt, TL); D.post(c => hud(c, b, l, TL)); }; }
})(typeof window !== "undefined" ? window : globalThis);
