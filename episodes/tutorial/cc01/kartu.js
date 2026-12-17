/* CC01 — kartu bab gaya buku tulis: halaman "Daftar isi" ditulis tangan, bab yang sudah lewat dicentang, bab ini distabilo,
   lalu nomor dan judul bab besar. Label bab kecil (sobekan kertas) di kiri atas selama bab berjalan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.cc, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, t = L.t, NB = 11;
  const PENDEK = ["", "Apa itu Claude Code", "Memasang di Windows", "Folder proyek dan login", "Layar dan mode izin", "Rencana dulu: plan mode",
    "Claude menulis, kamu mengizinkan", "Keranjang dan WhatsApp", "Jangan langsung percaya", "Catatan proyek CLAUDE.md", "git dan rewind", "Kuota dan langkah berikutnya"];
  L.PENDEK = PENDEK;
  const beats = () => g.__beats || [];
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  D.cardFn = function (ctx, seg, title, a, tt) {
    if (!seg || a <= 0) return; const ct = tt - cardStart(seg);
    ctx.save(); ctx.globalAlpha = a;
    L.latar(ctx, tt);
    // daftar isi di kiri
    t(ctx, "Daftar isi", 230, 190, 40, { weight: 800, color: C.tinta2 });
    for (let i = 1; i <= NB; i++) { const y = 260 + (i - 1) * 64, ini = i === seg, lewat = i < seg;
      if (ini) { const u = eout(clamp((ct - 0.15) / 0.6)); ctx.fillStyle = C.stabilo; ctx.fillRect(222, y - 40, 560 * u, 54); }
      t(ctx, `${i}.`, 250, y, 30, { weight: 700, color: ini ? C.tinta : C.tinta2, align: "right", a: lewat || ini ? 1 : 0.55 });
      t(ctx, PENDEK[i], 268, y, 30, { weight: ini ? 800 : 600, color: ini ? C.tinta : C.tinta2, a: lewat || ini ? 1 : 0.55, fit: 500 });
      if (lewat) t(ctx, "✓", 800, y, 32, { weight: 800, color: C.hijau }); }
    // judul bab besar di kanan
    const p = L19.pop(ct, 0.6, 0.6);
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(1000, 470 + (1 - p.sp) * 30); ctx.rotate(-0.02);
      t(ctx, `BAB ${seg}`, 0, 0, 120, { weight: 900, color: C.jingga });
      L.garisBawah(ctx, 0, 380, 26, clamp((ct - 0.9) / 0.5), { warna: C.jingga, lw: 7, s: seg });
      const ls = L19.wrap(ctx, title, 64, 800, { weight: 800 }); ls.forEach((ln, i) => t(ctx, ln, 0, 130 + i * 80, 64, { weight: 800, color: C.tinta }));
      ctx.restore(); }
    ctx.restore();
  };
  // label bab kecil di kiri atas (tertempel di margin)
  function hud(ctx, b, l) { if (!b.seg || b.noHud) return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    const s = `Bab ${b.seg} · ${PENDEK[b.seg]}`;
    ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 22px ${L19.SANS}`; const w = ctx.measureText(s).width + 40;
    ctx.translate(176, 22); ctx.rotate(-0.01); ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.shadowColor = "rgba(60,40,10,0.18)"; ctx.shadowBlur = 8; ctx.fillRect(0, 0, w, 42); ctx.shadowColor = "transparent";
    ctx.fillStyle = C.jingga; ctx.fillRect(0, 0, 6, 42); t(ctx, s, 20, 29, 22, { weight: 700, color: C.tinta }); ctx.restore(); }
  for (let seg = 0; seg <= NB; seg++) { const f = K.SCENES["cc_b" + seg]; if (!f) continue;
    K.SCENES["cc_b" + seg] = function (ctx, b, l, tt, TL) { f(ctx, b, l, tt, TL); D.post(c => hud(c, b, l)); }; }
})(typeof window !== "undefined" ? window : globalThis);
