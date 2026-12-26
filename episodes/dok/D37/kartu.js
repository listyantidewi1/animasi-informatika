/* D37 — kartu bab bergaya "stempel audit X-Ray": 8 tab pemeriksaan cetak biru di atas (tab bab ini menyala cyan
   dengan garis pindai), panel kartu bab besar di tengah, dan HUD "bab n/8" kecil di kiri atas. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d37, C = L.C;
  const { clamp, eout } = D, t = L.t, NB = 8;
  const CAP = {
    1: "DATA RISET 2025–2026",
    2: "ARSITEKTUR & RLS",
    3: "LAB LOKAL WARUNGBUKU",
    4: "SERANGAN 60 DETIK",
    5: "AUDIT DUA LAPIS",
    6: "EMPAT TAMBALAN",
    7: "UJI ULANG 7/7 AMAN",
    8: "DAFTAR PERIKSA RILIS",
  };
  const beats = () => g.__beats || [];
  function cardStart(seg) {
    const bs = beats();
    const i = bs.findIndex(x => x.seg === seg);
    if (i <= 0) return 0;
    const pb = bs[i - 1];
    return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3);
  }
  D.cardFn = function (ctx, seg, title, a, tt) {
    if (!CAP[seg] || a <= 0) return;
    const ct = tt - cardStart(seg);
    ctx.save();
    ctx.globalAlpha = a;
    L.latar(ctx, tt, { gelap: 0.25, merah: seg === 4 ? 0.45 : 0, hijau: seg === 7 ? 0.45 : 0 });
    const aks = seg === 4 ? C.merah : seg === 7 ? C.hijau : C.cyan;

    // 8 tab inspeksi X-Ray di bagian atas
    const tw = 178, gap = 16, x0 = 960 - (NB * tw + (NB - 1) * gap) / 2;
    ctx.fillStyle = "rgba(56,189,248,0.22)";
    ctx.fillRect(x0 - 30, 232, NB * (tw + gap) + 44, 6);
    for (let i = 1; i <= NB; i++) {
      const on = i === seg, x = x0 + (i - 1) * (tw + gap), naik = on ? eout(clamp((ct - 0.1) / 0.45)) * 24 : 0;
      ctx.save();
      ctx.globalAlpha *= i < seg ? 0.6 : on ? 1 : 0.32;
      const y = 148 - naik;
      ctx.fillStyle = on ? aks : "rgba(18,36,56,0.85)";
      ctx.beginPath(); ctx.roundRect(x, y, tw, 76, [12, 12, 0, 0]); ctx.fill();
      ctx.strokeStyle = on ? aks : "rgba(56,189,248,0.35)"; ctx.lineWidth = 2.5; ctx.stroke();
      t(ctx, "BAB 0" + i, x + tw / 2, y + 48, 28, { mono: true, weight: 800, color: on ? "#08121D" : C.ink2, align: "center" });
      ctx.restore();
    }

    const u = eout(clamp((ct - 0.22) / 0.55));
    L.kartu(ctx, 250, 325 + (1 - u) * 46, 1420, 440, aks, 10, 0, (x, y, w, h) => {
      t(ctx, `INSPEKSI · BAB ${seg} DARI ${NB}`, x + 70, y + 108, 32, { mono: true, weight: 800, color: aks, ls: 2 });
      L.para(ctx, title, x + 70, y + 225, 68, w - 140, { weight: 900, color: C.ink, a: clamp((ct - 0.45) / 0.5) });
      t(ctx, CAP[seg], x + w - 70, y + h - 55, 32, { mono: true, weight: 800, color: C.amber, align: "right", a: clamp((ct - 0.9) / 0.4) });
    }, { a: u });
    ctx.restore();
  };

  function hud(ctx, b, l) {
    if (!b.seg) return;
    const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1];
    if (i < 0) return;
    let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4);
    if (a <= 0) return;
    const s = `bab ${b.seg}/${NB}`;
    ctx.save();
    ctx.globalAlpha *= a * 0.95;
    ctx.font = `700 26px ${L.MONO}`;
    const w = ctx.measureText(s).width + 40;
    ctx.fillStyle = "rgba(10,20,34,0.88)";
    ctx.fillRect(110, 40, w, 48);
    ctx.strokeStyle = "rgba(56,189,248,0.55)"; ctx.lineWidth = 2; ctx.strokeRect(110, 40, w, 48);
    t(ctx, s, 130, 73, 26, { mono: true, weight: 700, color: C.cyan });
    ctx.restore();
  }

  for (let seg = 0; seg <= NB; seg++) {
    const f = K.SCENES["d37_b" + seg];
    if (!f) continue;
    K.SCENES["d37_b" + seg] = function (ctx, b, l, tt, TL) {
      f(ctx, b, l, tt, TL);
      D.post(c => hud(c, b, l));
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
