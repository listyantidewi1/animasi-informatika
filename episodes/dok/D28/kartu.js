/* D28 — transisi bab "papan menu dihapus lalu ditulis ulang": layar menjadi papan kapur, penghapus menyapu dua kali
   meninggalkan bekas hapusan, lalu kapur menulis "MENU BAB n" dan judul bab seperti menu hari ini, dengan gelas es teh
   kecil di samping yang terisi sesuai kemajuan bab. Penanda di kiri atas: label harga kertas kecil "bab n/7". */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d28, C = L.C;
  const { clamp, lerp, eio, eout } = D, t = L.t, NB = 7;
  const KATA = { 1: "token masuk · token keluar", 2: "modal $3 · 45 menit", 3: "4 keluhan Bu Ratna", 4: "8 test tersembunyi", 5: "1 · 2 · 3 · Spasi", 6: "total belanja", 7: "pilih dengan bukti" };
  function waktuKartu(seg, b, l) { if (!b) return 9; if (b.seg !== seg) return l - (D.speechEnd(b) + (b.cardDelay != null ? b.cardDelay : 0.3)); return 9 + l; }
  D.cardFn = function (ctx, seg, title, a, tt, b, l) {
    if (!KATA[seg] || a <= 0) return; const ct = waktuKartu(seg, b, l);
    ctx.save(); ctx.globalAlpha = a;
    L.latar(ctx, tt, { vig: 0.4 });
    // dua sapuan penghapus
    const sap = (t0, y0, y1) => { const u = clamp((ct - t0) / 0.5); if (u <= 0) return; const x = lerp(-200, 2100, eio(u)), y = lerp(y0, y1, eio(u));
      ctx.save(); ctx.globalAlpha *= 0.10; ctx.fillStyle = C.kapur; ctx.beginPath(); ctx.moveTo(-200, y0 - 90); ctx.lineTo(x, y - 90); ctx.lineTo(x, y + 90); ctx.lineTo(-200, y0 + 90); ctx.fill(); ctx.restore();
      if (u < 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.08); ctx.fillStyle = "#3B3F4A"; ctx.fillRect(-120, -60, 240, 90); ctx.fillStyle = "#C8B48E"; ctx.fillRect(-120, 20, 240, 22); ctx.restore(); } };
    sap(0.05, 420, 380); sap(0.5, 700, 660);
    // gelas kemajuan bab
    L.gelas(ctx, ["helium", "neon", "opus", "fable", "astra", "helium", "neon"][seg - 1], 420, 760, 2.1, { nama: false, isi: 0.12 + 0.8 * (seg / NB), a: clamp((ct - 0.9) / 0.4) });
    const s1 = clamp((ct - 1.0) / 0.3);
    if (s1 > 0) { t(ctx, `MENU BAB ${seg} DARI ${NB}`, 760, 360, 40, { weight: 800, color: C.kuning, kapur: true, a: s1 }); }
    L.tulis(ctx, title, 760, 500, 80, ct, 1.2, { color: C.kapur, weight: 900, dur: 0.9 });
    const s3 = clamp((ct - 2.2) / 0.4); if (s3 > 0) { t(ctx, KATA[seg], 760, 620, 46, { weight: 700, color: C.pink, kapur: true, a: s3 });
      ctx.save(); ctx.globalAlpha *= s3 * 0.7; ctx.strokeStyle = C.kapur; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(760, 530); ctx.quadraticCurveTo(1100, 542, 1500 * 1 + 0, 524); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  };
  function hud(ctx, b, l, TL) { if (!b.seg) return; const bs = TL.beats, i = bs.indexOf(b), pv = bs[i - 1]; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a * 0.95; ctx.translate(120, 40); ctx.rotate(-0.03); const s = `bab ${b.seg}/${NB}`; ctx.font = `800 28px ${L.SANS}`; const w = ctx.measureText(s).width + 70;
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(5, 7, w, 52); ctx.fillStyle = C.kertas; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w - 22, 0); ctx.lineTo(w, 26); ctx.lineTo(w - 22, 52); ctx.lineTo(0, 52); ctx.fill();
    ctx.fillStyle = C.papan0; ctx.beginPath(); ctx.arc(w - 26, 26, 6, 0, Math.PI * 2); ctx.fill();
    t(ctx, s, 22, 36, 28, { weight: 800, color: C.tinta }); ctx.restore(); }
  for (let seg = 1; seg <= NB; seg++) { const f = K.SCENES["d28_b" + seg]; if (!f) continue;
    K.SCENES["d28_b" + seg] = function (ctx, b, l, tt, TL) { f(ctx, b, l, tt, TL); D.post(c => hud(c, b, l, TL)); }; }
})(typeof window !== "undefined" ? window : globalThis);
