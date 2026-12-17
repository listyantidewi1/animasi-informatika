/* D23 bab 2 — Membongkar GTA menjadi fitur: pohon fitur tumbuh, dua cabang mekar, semua ranting hijau (argumen Vogel),
   sepuluh ranting dipetik menjadi sepuluh kartu fitur, cap ORISINAL. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d23, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  const RANT = { 1: ["melaju", "mengerem", "berbelok", "menabrak", "rusak"], 2: ["berjalan", "menghindar", "bereaksi"] };
  function pohon(ctx, l, b, o = {}) {
    L.pohon(ctx, l, Object.assign({ cx: 960, by: 850 }, o));
  }
  S.b2_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "02" });
    L.judul(ctx, "Apa maksud “fitur yang bisa dipecah”?", l, 0.2, { y: 150, size: 52 });
    pohon(ctx, l, b, { u: clamp((l - at(b, "Bayangkan", 3)) / 9) });
  };
  S.b2_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "02" });
    const tK = at(b, "Cabang kendaraan", 2), tO = at(b, "Cabang orang-orang", 9);
    pohon(ctx, l, b, { u: 1, warna: i => (i === 1 && l > tK) || (i === 2 && l > tO) ? C.kuning : C.sian,
      ranting: (i, ex, ey) => { const R = RANT[i]; if (!R) return; const t0 = i === 1 ? tK + 0.8 : tO + 0.8;
        R.forEach((s, k) => { const u = eout(clamp((l - t0 - k * 0.55) / 0.5)); if (u <= 0) return; const rx = i === 1 ? ex + (k - 2) * 125 : ex + 185 + k * 130, ry = (i === 1 ? ey - 200 : ey - 170) - (k % 2) * 45;
          ctx.strokeStyle = D.hexA(C.kuning, 0.8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ex, ey - 52); ctx.lineTo(lerp(ex, rx, u), lerp(ey - 52, ry + 16, u)); ctx.stroke();
          t(ctx, s, rx, ry, 26, { weight: 700, color: C.kuning, align: "center", a: u }); }); } });
  };
  S.b2_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "02" });
    const t0 = at(b, "Kalau setiap ranting", 1);
    pohon(ctx, l, b, { u: 1, warna: i => (l > t0 + 0.5 + i * 0.5 ? C.hijau : C.sian) });
    t(ctx, "setiap ranting bisa dikerjakan AI  ⇒  seluruh pohon bisa?", 960, 170, 44, { weight: 800, color: C.hijau, align: "center", a: ramp(l, t0 + 2, 0.5) });
  };
  S.b2_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "02" });
    const u = eio(clamp((l - at(b, "sepuluh ranting", 3)) / 1.6));
    ctx.save(); ctx.globalAlpha *= 1 - u * 0.75; pohon(ctx, l, b, { u: 1 }); ctx.restore();
    L.judul(ctx, "Skala kecil: 10 ranting paling khas", l, 0.3, { y: 160, size: 54 });
    for (let i = 0; i < 10; i++) { const a = eout(clamp((u - i * 0.04) * 1.6)); if (a <= 0) continue;
      const x = lerp(960 + Math.cos(i) * 400, 150 + (i % 5) * 332, a), y = lerp(500 + Math.sin(i) * 200, 300 + Math.floor(i / 5) * 250, a);
      L.kartuFitur(ctx, i, x, y, 310, 210, l, -1, { ket: false, size: 30 }); }
  };
  function grid(ctx, b, l, buka, o = {}) {
    L.gridFitur(ctx, l, i => (i < buka[0] ? -1 : i <= buka[1] ? at(b, o.ph[i - buka[0]], 1 + (i - buka[0]) * 4) : 1e9), { opsi: i => ({ col: i >= buka[0] && i <= buka[1] ? C.kuning : C.sian }) });
    for (let i = buka[1] + 1; i < 10; i++) { const x = 150 + (i % 5) * 332, y = 300 + Math.floor(i / 5) * 250; ctx.setLineDash([10, 8]); ctx.strokeStyle = C.garis; ctx.lineWidth = 2; ctx.strokeRect(x, y, 310, 210); ctx.setLineDash([]);
      t(ctx, String(i + 1).padStart(2, "0"), x + 22, y + 44, 28, { mono: true, weight: 800, color: C.tinta2 }); }
  }
  S.b2_5 = function (ctx, b, l, tt) { L.latar(ctx, tt, { lembar: "02" }); L.judul(ctx, "Sepuluh fitur uji", l, 0, { y: 180, size: 50 }); grid(ctx, b, l, [0, 3], { ph: ["Pertama,", "Kedua,", "Ketiga,", "Keempat,"] }); };
  S.b2_6 = function (ctx, b, l, tt) { L.latar(ctx, tt, { lembar: "02" }); L.judul(ctx, "Sepuluh fitur uji", l, -1, { y: 180, size: 50 }); grid(ctx, b, l, [4, 6], { ph: ["Kelima,", "Keenam,", "Ketujuh,"] }); };
  S.b2_7 = function (ctx, b, l, tt) { L.latar(ctx, tt, { lembar: "02" }); L.judul(ctx, "Sepuluh fitur uji", l, -1, { y: 180, size: 50 }); grid(ctx, b, l, [7, 9], { ph: ["Kedelapan,", "Kesembilan,", "Kesepuluh,"] }); };
  S.b2_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "02" }); L.judul(ctx, "Satu aturan penting", l, 0, { y: 180, size: 50 });
    ctx.save(); ctx.globalAlpha *= 0.55; L.gridFitur(ctx, l, () => -1, {}); ctx.restore();
    const tC = at(b, "orisinal", 2), p = L19.pop(l, tC, 0.5);
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(960, 520); ctx.rotate(-0.12); ctx.scale(lerp(1.6, 1, p.sp), lerp(1.6, 1, p.sp));
      ctx.strokeStyle = C.merah; ctx.lineWidth = 10; ctx.strokeRect(-330, -80, 660, 160); t(ctx, "ORISINAL", 0, 40, 112, { weight: 900, color: C.merah, align: "center", ls: 10 }); ctx.restore(); }
    const X = ["nama", "tokoh", "logo", "peta", "musik"]; X.forEach((s, i) => L.lencana(ctx, "✕ " + s, 360 + i * 300, 860, C.tinta2, l, at(b, "Tidak boleh", 4) + i * 0.35, { size: 30, isi: false }));
  };
  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
