/* D14 bab 0 — pembuka: dua perintah "laravel new ... --rust / --go", balok PHP yang dicoret, menara 97 lawan 1.774,
   dua pertanyaan misteri, tiga hal yang akan diperiksa. Tidak membocorkan jawaban. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d14, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  S.b0_1 = function (ctx, b, l, t) {
    const tDes = D.at(b, "satu Desember"), tPhp = D.at(b, "tidak memakai"), tSeh = D.at(b, "Sehari kemudian"), tLagi = D.at(b, "satu lagi");
    L.latar(ctx, "gelap", t);
    // balok PHP di belakang (tengah), dicoret saat "tidak memakai PHP"
    const coret = ramp(l, tPhp + 0.3, 0.5), php = 1 - 0.6 * coret;
    L.balok(ctx, 960, 690, 120, 120, 190, "pasir", { a: php });
    L.cetak(ctx, "PHP", 1000, 520, 1120, 450, { a: php * ramp(l, 0.2), col: C.balokP });
    if (coret > 0) { ctx.save(); ctx.strokeStyle = C.merah; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(850, 470); ctx.lineTo(850 + 220 * coret, 470 + 230 * coret); ctx.moveTo(1070, 470); ctx.lineTo(1070 - 220 * coret, 470 + 230 * coret); ctx.stroke(); ctx.restore(); }
    // balok Rust (kiri) dan Go (kanan) naik
    const ur = ramp(l, tDes - 0.1, 1.0), ug = ramp(l, tLagi - 0.4, 1.0);
    L.balok(ctx, 560, 840, 150, 150, 250 * eout(ur), "merah", { a: clamp(ur * 3), glow: 40 * ur, pancar: 1 });
    L.balok(ctx, 1360, 840, 150, 150, 250 * eout(ug), "zaitun", { a: clamp(ug * 3), glow: 40 * ug, glowCol: C.zaitun, pancar: 1 });
    L.cetak(ctx, "1 DES 2026 · RUST", 540, 600, 700, 340, { a: ramp(l, tDes + 0.6), col: C.merah, txt: C.inkG, align: "right" });
    L.cetak(ctx, "2 DES 2026 · GO", 1380, 600, 1220, 340, { a: ramp(l, tLagi + 0.2), col: C.zaitun, txt: C.inkG });
    // kolom perintah: --rust lalu --go
    const go = l >= tSeh - 0.2;
    L.perintah(ctx, 360, 150, 1200, go ? "laravel new example-app --go" : "laravel new example-app --rust", go ? ramp(l, tSeh - 0.2, 1.0) : ramp(l, tDes - 0.4, 1.0), t, { a: ramp(l, 0, 0.4), size: 46 });
  };

  S.b0_2 = function (ctx, b, l, t) {
    const tUji = D.at(b, "pengujian mereka"), t18 = D.at(b, "delapan belas"), tKita = D.at(b, "yang selama");
    L.latar(ctx, "gelap", t);
    const p = L.pop(l, tUji - 0.2);
    L.foto(ctx, "bench_judul", 130, 150, 860, { src: [100, 120, 1400, 190], a: p.a, sp: p.sp, sumber: "laravel.com/blog, 1 Desember 2026", sumberA: p.a });
    const ug = ramp(l, tUji + 0.6, 1.6), ph = ramp(l, tKita - 0.4, 0.9);
    L.menara(ctx, 1180, 760, 120, 420, "merah", ug, 1774, "Laravel Rust", { glow: 30 * ug, pancar: 1 });
    L.menara(ctx, 760, 760, 120, 420 * 97 / 1774, "pasir", ph, 97, "Laravel PHP", {});
    const u = L.pop(l, t18 - 0.1, 0.5); if (u.a > 0) { ctx.save(); ctx.globalAlpha *= u.a; ctx.translate(1600, 560); const s = lerp(0.6, 1, u.sp); ctx.scale(s, s);
      L.t(ctx, "18×", 0, 0, 190, { mono: true, weight: 800, color: C.merah, align: "center" }); L.t(ctx, "menurut uji mereka", 0, 70, 34, { weight: 600, color: C.ink2G, align: "center" }); ctx.restore(); }
  };

  S.b0_3 = function (ctx, b, l, t) {
    const t15 = D.at(b, "lima belas"), tUl = D.at(b, "membangunnya ulang"), tLalu = D.at(b, "Lalu, apakah"), tOr = D.at(b, "orang lain");
    L.latar(ctx, "gelap", t);
    const f1 = 1 - ramp(l, tLalu - 0.3, 0.6);
    if (f1 > 0) { ctx.save(); ctx.globalAlpha *= f1;
      // tangga 15 tahun
      for (let i = 0; i < 15; i++) { const u = ramp(l, t15 - 0.3 + i * 0.07, 0.4); const cx = 330 + i * 72, cy = 820 - i * 4; L.balok(ctx, cx, cy, 34, 34, (40 + i * 18) * eout(u), "pasir", { a: clamp(u * 3), garis: false }); }
      L.t(ctx, "2011", 320, 870, 34, { mono: true, weight: 700, color: C.ink2G, align: "center" }); L.t(ctx, "2026", 330 + 14 * 72, 870, 34, { mono: true, weight: 700, color: C.ink2G, align: "center" });
      L.judul(ctx, "15 tahun membesarkan Laravel di PHP", l, t15, { y: 220, size: 60 });
      const q = L.pop(l, tUl - 0.2); if (q.a > 0) { ctx.save(); ctx.globalAlpha *= q.a; L.balok(ctx, 1560, 800, 110, 110, 170 * q.sp, "merah", { glow: 30, pancar: 1 }); L.balok(ctx, 1720, 860, 90, 90, 130 * q.sp, "zaitun", { glow: 20, glowCol: C.zaitun });
        L.t(ctx, "?", 1590, 520, 220, { weight: 800, color: C.merah, align: "center" }); ctx.restore(); }
      ctx.restore(); }
    const f2 = ramp(l, tLalu - 0.1, 0.6);
    if (f2 > 0) { ctx.save(); ctx.globalAlpha *= f2;
      L.t(ctx, "18×", 960, 520, 260, { mono: true, weight: 800, color: C.merah, align: "center" });
      L.t(ctx, "?", 1290, 520, 260, { weight: 800, color: C.inkG, align: "center" });
      ["PENGUJI LAIN", "MESIN LAIN", "APLIKASI LAIN"].forEach((s, i) => { const p = L.pop(l, tOr - 0.2 + i * 0.25); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; const x = 560 + i * 400;
        L.balok(ctx, x, 830, 60, 60, 60 * p.sp, "gelap", {}); L.t(ctx, s, x, 720, 34, { mono: true, weight: 700, color: C.ink2G, align: "center" }); ctx.restore(); });
      ctx.restore(); }
  };

  S.b0_4 = function (ctx, b, l, t) {
    const tSur = D.at(b, "membaca suratnya"), tKod = D.at(b, "membandingkan kodenya"), tAng = D.at(b, "memeriksa angkanya"), tPut = D.at(b, "memutuskan sendiri");
    L.latar(ctx, "gelap", t);
    const it = [[tSur, "SURAT", "merah", 560], [tKod, "KODE", "pasir", 960], [tAng, "ANGKA", "zaitun", 1360]];
    it.forEach(([t0, s, w, x], i) => { const u = ramp(l, t0 - 0.2, 0.7), on = clamp(u);
      L.balok(ctx, x, 860, 130, 130, 40 + 150 * eout(u), on > 0 ? w : "gelap", { a: lerp(0.35, 1, on), glow: 26 * on, glowCol: w === "zaitun" ? C.zaitun : w === "pasir" ? C.balokP : C.merah, pancar: on });
      L.t(ctx, `0${i + 1}`, x, 380, 34, { mono: true, weight: 700, color: on > 0 ? C.merah : C.ink2G, align: "center" });
      L.t(ctx, s, x, 450, 56, { weight: 800, color: on > 0 ? C.inkG : C.ink2G, align: "center" }); });
    L.perintah(ctx, 420, 170, 1080, "laravel new rencana-belajar", ramp(l, tPut - 0.3, 1.1), t, { a: ramp(l, tPut - 0.5, 0.4), size: 44 });
  };

  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
