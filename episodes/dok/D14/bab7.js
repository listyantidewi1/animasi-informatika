/* D14 bab 7 — Penutup: kartu video sebelumnya (D09, celah keamanan PHP), lalu pengungkapan AI dan daftar sumber. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d14, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  S.b7_1 = function (ctx, b, l, t) {
    const tTon = D.at(b, "tonton juga"), tSam = D.at(b, "Sampai jumpa");
    L.latar(ctx, "gelap", t);
    const p = L.pop(l, 0.1); L.foto(ctx, "d09", 460, 160, 1000, { src: [0, 0, 1920, 1080], a: p.a, sp: p.sp });
    if (p.a > 0) { L.t(ctx, "Celah Keamanan PHP Bocor Lagi,", 960, 800, 46, { weight: 800, color: C.inkG, align: "center" }); L.t(ctx, "dan Kini AI Ikut Memburunya", 960, 854, 46, { weight: 800, color: C.inkG, align: "center" }); }
    L.lencana(ctx, "TONTON JUGA", 1500, 230, C.merah, l, tTon - 0.1, { rot: 0.06, size: 40, isi: true });
    L.perintah(ctx, 560, 60, 800, "laravel new video-berikutnya", ramp(l, tSam - 0.3, 1.1), t, { a: ramp(l, tSam - 0.5, 0.4), size: 34, h: 76 });
  };

  S.b7_99 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t, { grid: false });
    const a = ramp(l, 0.1, 0.6); ctx.save(); ctx.globalAlpha *= a;
    L.t(ctx, "CATATAN PEMBUATAN", 160, 170, 36, { mono: true, weight: 700, color: C.merah, ls: 3 });
    L.para(ctx, "Naskah video ini disusun dengan bantuan AI, termasuk Claude buatan Anthropic, lalu diperiksa faktanya dan disunting oleh manusia.", 160, 250, 42, 1600, { weight: 700, color: C.inkG });
    L.t(ctx, "SUMBER", 160, 420, 36, { mono: true, weight: 700, color: C.merah, ls: 3 });
    ["laravel.com/blog: Introducing Laravel Rust, Introducing Laravel Go, A letter to the Laravel community", "laravel.com/blog: Laravel Rust: 18× the throughput of Laravel PHP (Sam Rose)",
      "dev.to/hafiz619: uji ulang di Hetzner · dev.to/rebinma: The End of an Era?", "rapira.rs/blog: Laravel Rust vs PHP: is PHP the bottleneck?",
      "news.ycombinator.com: diskusi Laravel Go dan Ask HN Laravel Rust", "Stack Overflow Developer Survey 2026", "Tangkapan layar dikutip untuk ulasan; tautan lengkap ada di deskripsi."].forEach((s, i) =>
      L.t(ctx, s, 160, 490 + i * 56, 32, { weight: 500, color: i === 6 ? C.ink2G : C.inkG, fit: 1600 }));
    ctx.restore();
  };

  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
