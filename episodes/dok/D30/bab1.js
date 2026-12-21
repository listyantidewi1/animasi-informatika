/* D30 bab 1 — Apa yang sebenarnya diumumkan: cetakan tulisan resmi dan kartu nama penulisnya (tanpa potret), langkah 1 blokir
   (lima label tergembok, alur permintaan -> pemberitahuan -> model lama), langkah 2 perubahan pelatihan (grafik kemampuan per versi
   dengan garis batas Opus 5.5), yang tidak disasar, dan pengakuan penulis yang distabilo. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d30, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, pop = L.pop;
  const S = {};
  function gembok(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = "#C9CED4"; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, -16, 14, Math.PI, 0); ctx.lineTo(14, -6); ctx.moveTo(-14, -16); ctx.lineTo(-14, -6); ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-22, -8, 44, 36, 6); ctx.fill(); ctx.restore(); }
  function cetakan(ctx, x, y, w, h, l, t0, o = {}) { const m = L.kertasMasuk(l, t0);
    L.kertas(ctx, x, y, w, h, { a: m.a, dy: m.dy, rot: o.rot || -0.01, lipat: true }, (x0, y0) => {
      t(ctx, "anthropic.com/news · 18 Des 2026", x0 + 40, y0 + 56, 24, { mono: true, weight: 600, color: C.tinta2, fit: w - 80 });
      t(ctx, "Expanding our safeguards", x0 + 40, y0 + 120, 46, { weight: 900, color: C.tinta, fit: w - 80 });
      t(ctx, "on AI research", x0 + 40, y0 + 172, 46, { weight: 900, color: C.tinta });
      t(ctx, "By Sam McCandlish, Co-Founder", x0 + 40, y0 + 226, 26, { weight: 600, color: C.tinta2 });
      for (let i = 0; i < (o.baris || 10); i++) { ctx.fillStyle = "rgba(30,34,48,0.18)"; ctx.fillRect(x0 + 40, y0 + 270 + i * 30, (w - 80) * (0.6 + ((i * 31) % 38) / 100), 10); }
      if (o.isi) o.isi(x0, y0); }); }
  S.b1_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lx: 700 });
    const tD = at(b, "delapan belas Desember", 0.5), tS = at(b, "Sam McCandlish", 3), tT = at(b, "menerbitkan tulisan", 8);
    L.judul(ctx, "18 Desember 2026", l, tD, { y: 180, size: 56, kecil: "SUMBER UTAMA", aksen: C.biru });
    cetakan(ctx, 170, 240, 820, 560, l, tT, { baris: 9 });
    const p = pop(l, tS); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(1140, 360 + (1 - p.sp) * 30); ctx.rotate(0.03);
      ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(10, 12, 620, 300); ctx.fillStyle = "#FBFAF7"; ctx.fillRect(0, 0, 620, 300); ctx.fillStyle = C.biru; ctx.fillRect(0, 0, 620, 16);
      t(ctx, "KARTU NAMA", 40, 70, 24, { mono: true, weight: 700, color: C.tinta2, ls: 3 });
      t(ctx, "Sam McCandlish", 40, 140, 56, { weight: 900, color: C.tinta });
      t(ctx, "salah satu pendiri Anthropic", 40, 200, 32, { weight: 600, color: C.tinta2 });
      t(ctx, "mengurus kebijakan keamanan", 40, 245, 32, { weight: 600, color: C.tinta2 }); ctx.restore(); }
    L.sumber(ctx, "anthropic.com/news/expanding-safeguards-ai-research", ramp(l, tT, 0.5));
  };
  S.b1_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t1 = at(b, "Langkah pertama", 2.5), tO = at(b, "Mulai model Opus", 5), tP = at(b, "riset pretraining", 8), tT = at(b, "tahap pertama", 10);
    L.judul(ctx, "Langkah 1: blokir", l, t1, { y: 180, size: 60, aksen: C.pelintir, kecil: "MULAI MODEL OPUS BERIKUTNYA" });
    // tiga tahap membangun LLM
    const ST = [["1", "Pretraining", "membaca teks dalam jumlah raksasa"], ["2", "Penyempurnaan", "dilatih menjawab dengan baik"], ["3", "Rilis", "dipakai orang lewat aplikasi"]];
    ST.forEach(([n, s, k], i) => { const x = 200 + i * 540, u = ramp(l, tP + i * 0.35, 0.5), hot = i === 0 && l > tT;
      L.kertas(ctx, x, 380, 460, 300, { a: u, rot: (i - 1) * 0.015, warna: hot ? "#FFF1E8" : C.kertas }, (x0, y0) => {
        ctx.fillStyle = hot ? C.pelintir : C.tinta2; ctx.beginPath(); ctx.arc(x0 + 70, y0 + 80, 40, 0, Math.PI * 2); ctx.fill();
        t(ctx, n, x0 + 70, y0 + 96, 44, { weight: 900, color: "#FFFFFF", align: "center" });
        t(ctx, s, x0 + 130, y0 + 96, 44, { weight: 900, color: C.tinta, fit: 300 });
        L.para(ctx, k, x0 + 40, y0 + 180, 32, 380, { weight: 600, color: C.tinta2 }); });
      if (i < 2) L.panah(ctx, x + 470, 530, x + 530, 530, C.krem2, u, { lw: 6 }); });
    if (l > tT) { gembok(ctx, 640, 380, 1.6 * L.pop(l, tT).sp, C.pelintir); L.pil(ctx, "diblokir", 430, 740, C.pelintir, l, tT + 0.2, { size: 34 }); }
    t(ctx, "LLM = large language model, model bahasa besar seperti Claude", 960, 840, 32, { weight: 600, color: C.krem2, align: "center", a: ramp(l, tT + 0.8, 0.5) });
  };
  S.b1_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const TAG = [["data pretraining", "data pretraining"], ["tokenizer", "tokenizer"], ["arsitektur model", "arsitektur model"], ["optimizer", "optimizer"], ["scaling", "scaling"]];
    L.judul(ctx, "Yang diblokir", l, 0.3, { y: 180, size: 56, aksen: C.pelintir });
    TAG.forEach(([s, ph], i) => { const t0 = at(b, ph, 0.8 + i * 0.7), x = 150 + i * 330, p = pop(l, t0); if (p.a <= 0) return;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x + 150, 300 + (1 - p.sp) * -30); ctx.rotate((i % 2 ? 1 : -1) * 0.03);
      ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(-140, -50, 290, 110); ctx.fillStyle = C.kertas; ctx.fillRect(-150, -60, 290, 110);
      t(ctx, s, -5, 12, 34, { weight: 800, color: C.tinta, align: "center", fit: 260 }); gembok(ctx, 120, -50, 0.9, C.pelintir); ctx.restore(); });
    // alur permintaan
    const tV = at(b, "terlihat oleh pengguna", 7.5), tL = at(b, "model Claude yang lebih lama", 11);
    L.model(ctx, 170, 520, 420, 170, "permintaan riset LLM", C.krem2, { a: ramp(l, tV - 0.6, 0.5), size: 34 });
    L.panah(ctx, 600, 605, 760, 605, C.krem2, ramp(l, tV - 0.2, 0.5));
    L.model(ctx, 770, 520, 440, 170, "pemberitahuan: diblokir", C.pelintir, { a: ramp(l, tV, 0.5), size: 34, ket: "terlihat, tidak diam-diam", glow: l > tV ? C.pelintir : null });
    L.panah(ctx, 1220, 605, 1380, 605, C.krem2, ramp(l, tL - 0.3, 0.5));
    L.model(ctx, 1390, 520, 380, 170, "model Claude lama", C.biru, { a: ramp(l, tL, 0.5), size: 36, ket: "melanjutkan pekerjaannya" });
  };
  S.b1_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t2 = at(b, "Langkah kedua", 0.3), tF = at(b, "Claude Fable 5.2", 4.5), tR = at(b, "riset LLM", 9), tO = at(b, "Claude Opus 5.5", 12);
    L.judul(ctx, "Langkah 2: perubahan cara melatih", l, t2, { y: 180, size: 56, aksen: C.sebagian, kecil: "SEJAK CLAUDE FABLE 5.2" });
    const x0 = 230, y0 = 820, w = 1400, h = 520, u = ramp(l, t2 + 0.6, 0.6);
    ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = C.krem2; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y0 - h); ctx.lineTo(x0, y0); ctx.lineTo(x0 + w, y0); ctx.stroke();
    t(ctx, "kemampuan", x0 - 20, y0 - h - 20, 28, { weight: 700, color: C.krem2 });
    const V = ["model lama", "Opus 5.5", "Fable 5.2", "model berikutnya"]; V.forEach((s, i) => t(ctx, s, x0 + 140 + i * 380, y0 + 44, 28, { weight: 700, color: C.krem2, align: "center" })); ctx.restore();
    const px = i => x0 + 140 + i * 380;
    const umum = [140, 250, 360, 460], riset = [130, 240, 270, 285];
    const draw = (arr, col, u2, lab) => { if (u2 <= 0) return; const n = u2 * 3; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(px(0), y0 - arr[0]);
      for (let i = 1; i <= 3; i++) { const f = clamp(n - (i - 1)); if (f <= 0) break; ctx.lineTo(lerp(px(i - 1), px(i), f), lerp(y0 - arr[i - 1], y0 - arr[i], f)); }
      ctx.stroke(); [0, 1, 2, 3].forEach(i => { if (n >= i) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(px(i), y0 - arr[i], 12, 0, Math.PI * 2); ctx.fill(); } });
      if (u2 >= 1) t(ctx, lab, px(3) - 20, y0 - arr[3] - 30, 32, { weight: 800, color: col, align: "right" }); ctx.restore(); };
    draw(umum, C.benar, ramp(l, tF, 1.4), "kemampuan lain");
    draw(riset, C.sebagian, ramp(l, tR, 1.4), "riset LLM");
    const tb = ramp(l, tO, 0.5); if (tb > 0) { ctx.save(); ctx.globalAlpha *= tb; ctx.setLineDash([16, 12]); ctx.strokeStyle = C.lampu; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, y0 - 300); ctx.lineTo(x0 + w, y0 - 300); ctx.stroke(); ctx.setLineDash([]);
      t(ctx, "batas: tidak jauh melampaui Opus 5.5", x0 + 20, y0 - 316, 30, { weight: 800, color: C.lampu }); ctx.restore(); }
    t(ctx, "ilustrasi arah, bukan data asli", x0 + w, y0 - h - 20, 24, { weight: 500, color: C.krem2, align: "right", a: u });
  };
  S.b1_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tC = at(b, "Coding sehari-hari", 0.3), tR = at(b, "sistem rekomendasi", 4), tF = at(b, "deteksi penipuan", 5.5), tM = at(b, "McCandlish juga", 8.5), tP = at(b, "tidak akan populer", 11), tS = at(b, "riset yang sah", 14);
    L.judul(ctx, "Yang tidak disasar", l, tC, { y: 180, size: 56, aksen: C.benar });
    [["coding sehari-hari", tC + 0.5], ["sistem rekomendasi", tR], ["deteksi penipuan", tF]].forEach(([s, t0], i) => { const p = pop(l, t0); if (p.a <= 0) return;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 20); const y = 310 + i * 130;
      ctx.fillStyle = C.benar; ctx.beginPath(); ctx.arc(200, y - 14, 34, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(184, y - 14); ctx.lineTo(196, y - 2); ctx.lineTo(218, y - 30); ctx.stroke();
      t(ctx, s, 260, y, 46, { weight: 800, color: C.krem }); ctx.restore(); });
    t(ctx, "juga machine learning di luar LLM", 170, 720, 32, { weight: 600, color: C.krem2, a: ramp(l, tR, 0.5) });
    cetakan(ctx, 900, 250, 880, 600, l, tM, { baris: 0, rot: 0.015, isi: (x0, y0) => {
      const Q = ["“We expect this approach to be", "unpopular…", "…some legitimate research will be", "blocked, and sometimes some", "unrelated work, as well.”"];
      Q.forEach((s, i) => { const y = y0 + 300 + i * 50; const hl = i < 2 ? ramp(l, tP, 0.8) : ramp(l, tS + (i - 2) * 0.3, 0.8);
        ctx.font = `600 34px ${L.SERIF}`; const w = ctx.measureText(s).width; ctx.fillStyle = C.stabilo; ctx.fillRect(x0 + 34, y - 32, (w + 12) * hl, 42);
        t(ctx, s, x0 + 40, y, 34, { weight: 600, color: C.tinta }); }); } });
    t(ctx, "“…tidak akan populer… sebagian riset yang sah akan ikut terblokir”", 960, 880, 30, { weight: 700, color: C.lampu, align: "center", a: ramp(l, tS + 1, 0.5) });
  };
  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
