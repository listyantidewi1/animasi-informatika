/* D19 bab 10 — Jadi, apakah Claude Code bisa gratis? Ringkasan dua tugas, kapan lokal layak, keterbukaan (dibuat dengan bantuan Claude), ajakan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  S.b10_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tB = D.at(b, "Bisa, tetapi");
    L.perintah(ctx, 260, 300, 1400, "claude --gratis?", ramp(l, 0.2, 1.0), t, { size: 56, h: 120 });
    L.t(ctx, "Bisa,", 260, 600, 100, { weight: 800, color: C.ok, a: ramp(l, tB, 0.4) }); L.t(ctx, "tetapi tidak dengan cara yang banyak dijanjikan.", 260, 700, 54, { weight: 700, color: C.inkG, a: ramp(l, tB + 0.6, 0.4), fit: 1400 });
  };
  const AKHIR = { q4: ["0 dari 4 tugas selesai", C.gagal], q9: ["0 dari 4 tugas selesai", C.gagal], n30: ["tidak muat di memori", C.gagal], nf: ["Laravel ✓* · animasi 0 · 1 · 1", C.kuning], glm: ["Laravel ✓ · animasi 4,5 · 5 · 3,5", C.ok], opus: ["Laravel ✓ · animasi 5 · 5 · 5", C.ok], haiku: ["Laravel ✓ · animasi 5 · 4,5 · 4", C.ok] };
  S.b10_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tG = D.at(b, "Gratis yang");
    L.papan(ctx, l, t, { hl: id => id === "nf" ? ramp(l, tG, 0.4) : 0, st: id => ({ s: AKHIR[id][0], col: AKHIR[id][1], at: (["q4", "q9", "n30"].includes(id) ? 0.4 : tG) + L.PESERTA.findIndex(p => p.id === id) * 0.1 }) });
    L.t(ctx, "* test lulus, tetapi kodenya tidak layak di-merge", 700, 960, 26, { weight: 600, color: C.kuning, a: ramp(l, tG + 1, 0.4) });
    L.t(ctx, "skor animasi dari 5: intro · kartun · penjelas", 700, 1005, 26, { weight: 600, color: C.ink2G, a: ramp(l, tG + 1, 0.4) });
  };
  S.b10_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); L.judul(ctx, "Model lokal mulai layak kalau…", l, 0.1, { y: 210, size: 58, aksen: C.lokal });
    L.butir(ctx, [{ s: "kartu grafis dengan VRAM yang besar", at: D.at(b, "kartu grafis") }, { s: "butuh privasi", at: D.at(b, "butuh privasi") }, { s: "sering bekerja tanpa internet", at: D.at(b, "tanpa internet") }], 170, 340, 1560, l, { size: 46, lh: 100 });
    L.t(ctx, "pelajar: mulai dari cloud gratis → naik ke model murah", 130, 760, 40, { weight: 800, color: C.cloud, a: ramp(l, D.at(b, "Untuk sebagian"), 0.4), fit: 1660 });
  };
  S.b10_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tK = D.at(b, "Karena itu");
    L.lencana(ctx, "DIBUAT DENGAN BANTUAN CLAUDE", 960, 210, C.claude, l, 0.2, { size: 44 });
    L.butir(ctx, [{ s: "menjalankan uji", at: D.at(b, "menjalankan uji") }, { s: "menulis naskah", at: D.at(b, "menulis naskah") }, { s: "menyusun animasi", at: D.at(b, "menyusun animasinya") }], 170, 360, 700, l, { size: 40, lh: 86 });
    L.pohon(ctx, 960, 320, 830, [["uji-gratis/", 0], ["log/  (log mentah tiap peserta)", 1], ["skrip/", 1], ["hasil-laravel/", 1], ["hasil-remotion/", 1], ["video/", 1], ["RINGKASAN.md", 1]], { judul: "laravel-tiga-bahasa", a: ramp(l, tK, 0.5), size: 26 });
    L.salin("uji-claude-code-gratis", "uji-gratis/RINGKASAN.md", ramp(l, tK, 0.4));
  };
  S.b10_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.gelembung(ctx, "Laptopku: RAM __ GB, VRAM __ GB. Model ____ berhasil / gagal karena ____.", 260, 280, 1400, l, 0.4, { size: 50 });
    L.t(ctx, "Tulis di kolom komentar", 960, 700, 64, { weight: 800, color: C.kuning, align: "center", a: ramp(l, 1.0, 0.4) });
    L.t(ctx, "siapa tahu laptopmu membuktikan kami salah", 960, 780, 40, { weight: 600, color: C.ink2G, align: "center", a: ramp(l, D.at(b, "Siapa tahu"), 0.4) });
  };
  L.reg(10, S);
})(typeof window !== "undefined" ? window : globalThis);
