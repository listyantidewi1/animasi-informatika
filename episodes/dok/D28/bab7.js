/* D28 bab 7 — Kapan model murah sudah cukup: tiga pelajaran di papan menu, tangga "mulai dari yang murah", repositori
   bahan uji, keterbukaan, dan pertanyaan untuk penonton (layar akhir tanpa kamera bergerak). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d28, C = L.C, M = L.M;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  const PEL = K.d28pelajaran || ["tugas jelas + test → model murah cukup", "tugas terbuka → beda di kerapian & disiplin", "jangan langsung percaya laporan AI"];
  function papanPelajaran(ctx, l, aktif, t0s) {
    PEL.forEach((s, i) => { const y = 330 + i * 170, a = l > t0s[i] ? 1 : 0; if (!a) return; const on = i === aktif;
      L.tulis(ctx, (i + 1) + ".", 200, y, 70, l, t0s[i], { color: on ? C.kuning : C.kapur2, weight: 900, dur: 0.2 });
      L.tulis(ctx, s, 300, y, on ? 56 : 46, l, t0s[i] + 0.2, { color: on ? C.kapur : C.kapur2, weight: 800, dur: 1.0 }); });
  }
  S.b7_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.judul(ctx, "Apakah $1,50 sudah cukup?", l, 0.3, { y: 190, size: 70 });
    const t3 = at(b, "tiga pelajaran", 4); papanPelajaran(ctx, l, -1, [t3, t3 + 0.5, t3 + 1.0]);
  };
  S.b7_2 = function (ctx, b, l, tt) { L.latar(ctx, tt); L.judul(ctx, "Tiga pelajaran", l, -9, { y: 190, size: 60 }); papanPelajaran(ctx, l, 0, [-9, -9, -9]); L.lingkari(ctx, 960, 330 - 18, 900, 80, l, 1.0, { col: C.pink }); };
  S.b7_3 = function (ctx, b, l, tt) { L.latar(ctx, tt); L.judul(ctx, "Tiga pelajaran", l, -9, { y: 190, size: 60 }); papanPelajaran(ctx, l, 1, [-9, -9, -9]); L.lingkari(ctx, 960, 500 - 18, 900, 80, l, 1.0, { col: C.pink });
    const ns = [["lupa hapus file sementara", "opus", at(b, "lupa menghapus", 9)], ["fitur yang tidak diminta", "helium", at(b, "tidak diminta", 11)], ["modal habis sebelum memeriksa", "astra", at(b, "kehabisan modal", 13)]];
    ns.forEach(([s, k, t0], i) => { if (l < t0) return; L.kertas(ctx, 170 + i * 540, 700, 500, 120, l, t0, (X, Y, w) => t(ctx, s, 30, 74, 34, { weight: 800, color: C.tinta, fit: w - 60 }), { rot: [-0.02, 0.012, -0.01][i], aksen: M[k].col, selotip: true }); }); };
  S.b7_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "semua fiturnya sudah berjalan", 3), tB = at(b, "membuktikannya sendiri", 7);
    L.kertas(ctx, 170, 200, 760, 420, l, tK, (X, Y, w) => { t(ctx, "LAPORAN.md", 40, 70, 34, { mono: true, weight: 800, color: C.tinta2 });
      ["✓ fitur 1-8 selesai", "✓ semua test lulus", "✓ tidak ada error"].forEach((s, i) => t(ctx, s, 40, 160 + i * 70, 44, { weight: 800, color: C.tinta })); }, { rot: -0.02 });
    t(ctx, "klaim", 550, 700, 50, { weight: 900, color: C.kuning, align: "center", kapur: true, a: ramp(l, tK + 0.6, 0.4) });
    L.panah(ctx, 960, 420, 1120, 420, l, tB - 0.5, { col: C.kapur });
    if (l > tB) { L.kertas(ctx, 1150, 200, 620, 420, l, tB, (X, Y, w) => { t(ctx, "BUKTI", 40, 70, 34, { weight: 900, color: "#2F6B57" });
      ["8 test tersembunyi", "pemain otomatis", "log + biaya asli"].forEach((s, i) => t(ctx, "✓ " + s, 40, 160 + i * 70, 44, { weight: 800, color: "#2F6B57" })); }, { rot: 0.02, aksen: "#2F6B57" }); }
  };
  S.b7_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const st = [["mulai dari model murah", at(b, "mulailah dari model", 1.5), "helium"], ["tulis tugas dengan jelas", at(b, "Tulis keluhan", 4), "neon"], ["siapkan test yang memeriksa hasil", at(b, "siapkan test", 7), "opus"], ["naik ke model mahal bila gagal test", at(b, "pindah ke model", 10), "fable"]];
    st.forEach(([s, t0, k], i) => { if (l < t0) return; const x = 170 + i * 120, y = 820 - i * 170, a = ramp(l, t0, 0.4);
      ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "rgba(10,22,19,0.75)"; ctx.beginPath(); ctx.roundRect(x, y - 80, 1100, 120, 16); ctx.fill(); ctx.restore();
      L.gelas(ctx, k, x + 60, y + 30, 0.55, { nama: false, a }); t(ctx, s, x + 130, y, 46, { weight: 800, color: C.kapur, kapur: true, a, fit: 950 }); });
  };
  S.b7_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.kertas(ctx, 260, 220, 1400, 520, l, 0.3, (X, Y, w) => { t(ctx, "github.com/listyantidewi1/laravel-tiga-bahasa", w / 2, 120, 50, { mono: true, weight: 800, color: C.tinta, align: "center", fit: w - 80 });
      ["uji-gratis/d28/ · proyek awal, perintah, hasil kelima model", "uji-gratis/d28/tersembunyi/ · 8 test tersembunyi + HASIL.md", "uji-gratis/log/ · log lengkap + biaya"].forEach((s, i) => t(ctx, s, 80, 240 + i * 80, 38, { mono: true, weight: 600, color: C.tinta2, fit: w - 160 })); }, { rot: -0.01, aksen: C.kuning });
  };
  S.b7_7 = function (ctx, b, l, tt) {
    L.kantin(ctx, tt);
    const tK = at(b, "Sebagai keterbukaan", 0.3), tQ = at(b, "Menurutmu", 14);
    L.URUT.forEach((k, i) => L.gelas(ctx, k, 250 + i * 200, 740, 0.95, { nama: false, a: ramp(l, 0.3 + i * 0.15, 0.4) }));
    L.kertas(ctx, 150, 120, 1000, 300, l, tK, (X, Y, w) => { L.para(ctx, "Video ini dibuat dengan bantuan Claude (Anthropic) untuk menyiapkan uji, menilai hasil, dan membuat animasi. Narasi memakai suara sintetis.", 40, 70, 34, w - 80, { weight: 700, color: C.tinta, lh: 1.3 }); }, { rot: -0.01 });
    if (l > tQ) t(ctx, "Model mana yang akan kamu pilih? Tulis di komentar.", 960, 960, 46, { weight: 900, color: C.kertas, align: "center", a: ramp(l, tQ, 0.5), shadow: true });
  };
  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
