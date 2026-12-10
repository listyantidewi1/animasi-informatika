/* D19 — kartu bab (dari D17) gaya terminal: perintah bab diketik dengan kursor merah,
   balok isometrik bernomor bab naik dari lantai kisi, lalu judul bab. Label bab kecil di kiri atas selama bab berjalan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080;
  const KARTU = {
    1: { cmd: "claude --peserta 7 --tugas 2", warna: "merah" },
    2: { cmd: "$env:ANTHROPIC_BASE_URL", warna: "zaitun" },
    3: { cmd: "ollama ps", warna: "merah" },
    4: { cmd: "php artisan test", warna: "zaitun" },
    5: { cmd: "cek tagihan --yang-asli", warna: "merah" },
    6: { cmd: "npx remotion render Intro", warna: "zaitun" },
    7: { cmd: "npx remotion render Kartun", warna: "merah" },
    8: { cmd: "npx remotion render Penjelasan", warna: "zaitun" },
    9: { cmd: "pilih-model --sesuai-kebutuhan", warna: "merah" },
    10: { cmd: "claude --gratis?", warna: "zaitun" }
  };
  const beats = () => g.__beats || [];
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  D.cardFn = function (ctx, seg, title, a, t) {
    const k = KARTU[seg]; if (!k || a <= 0) return; const ct = t - cardStart(seg);
    ctx.save(); ctx.globalAlpha = a;
    L.latar(ctx, "gelap", t, { gy: 760 });
    // balok-balok bab: bab yang sudah lewat abu-abu pendek, bab ini merah/zaitun naik
    const n = 10, x0 = 960 - (n - 1) * 85;
    for (let i = 1; i <= n; i++) { const cx = x0 + (i - 1) * 170, cy = 930 - (i - 1) * 0, u = i < seg ? 1 : i === seg ? eout(clamp((ct - 0.2) / 0.8)) : 0;
      const h = i < seg ? 40 : i === seg ? 40 + 70 * u : 14;
      L.balok(ctx, cx, cy, 56, 56, h, i === seg ? k.warna : i < seg ? "gelap" : ["#24231F", "#1A1916", "#141310"], { glow: i === seg ? 30 * u : 0, garis: i <= seg });
      L.t(ctx, String(i), cx, cy + 58, 30, { mono: true, weight: 700, color: i === seg ? C.inkG : C.ink2G, align: "center" }); }
    // kotak perintah
    const u = clamp((ct - 0.15) / 1.1);
    L.perintah(ctx, 260, 330, 1400, k.cmd, u, t, { a: clamp(ct / 0.25), size: 50, h: 108 });
    const s2 = clamp((ct - 1.25) / 0.45);
    if (s2 > 0) { ctx.save(); ctx.globalAlpha *= s2; ctx.translate(0, (1 - eout(s2)) * 24);
      L.t(ctx, `BAB ${seg} DARI 10`, 264, 540, 38, { mono: true, weight: 700, color: C.merah, ls: 3 });
      L.t(ctx, title, 260, 640, 96, { weight: 800, color: C.inkG, fit: 1420 }); ctx.restore(); }
    ctx.restore();
  };
  // label bab kecil di kiri atas
  function hud(ctx, b, l) { if (!b.seg) return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (a <= 0) return;
    const nama = (K.__script && K.__script.segments && K.__script.segments[b.seg]) || "";
    ctx.save(); ctx.globalAlpha *= a * 0.95; const gelap = L.mode === "gelap", s = ("bab-" + b.seg);
    ctx.font = `600 28px ${L.MONO}`; const w = ctx.measureText("$ " + s).width + 44;
    ctx.fillStyle = gelap ? "rgba(10,10,9,0.86)" : "rgba(255,255,255,0.94)"; ctx.fillRect(110, 40, w, 52); ctx.strokeStyle = gelap ? "rgba(238,238,236,0.25)" : "rgba(33,32,28,0.3)"; ctx.lineWidth = 2; ctx.strokeRect(110, 40, w, 52);
    L.t(ctx, "$", 130, 76, 28, { mono: true, weight: 700, color: C.merah }); L.t(ctx, s, 130 + 28 * 0.95, 76, 28, { mono: true, weight: 600, color: gelap ? C.inkG : C.inkT });
    ctx.restore(); }
  for (let seg = 0; seg <= 10; seg++) { const f = K.SCENES["d19_b" + seg]; if (!f) continue;
    K.SCENES["d19_b" + seg] = function (ctx, b, l, t, TL) { f(ctx, b, l, t, TL); D.post(c => hud(c, b, l)); }; }
})(typeof window !== "undefined" ? window : globalThis);
