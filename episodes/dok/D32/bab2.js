/* D32 bab 2 — Pertanyaan yang dialihkan ke model lama: alur pertanyaan -> penjaga -> pemberitahuan -> model lama digambar sebagai
   pintu masuk layar tancap dengan petugas karcis; tiga jalur (biologi -> Opus 5, kriptografi dan matematika -> Opus 5.5, riset
   pretraining -> Opus 5.5), kartu kritik tanpa potret tokoh, dan daftar pekerjaan sehari-hari yang tidak terkena. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d32, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, pop = L.pop;
  const S = {};
  function kotak(ctx, x, y, w, h, s, col, a, o = {}) { if (a <= 0.01) return; L.panel(ctx, x, y, w, h, { a, col, isi: (x0, y0) => {
      t(ctx, s, x0 + w / 2, y0 + h / 2 + (o.ket ? 0 : 14), o.size || 40, { weight: 900, color: o.ink || C.krem, align: "center", fit: w - 30 });
      if (o.ket) t(ctx, o.ket, x0 + w / 2, y0 + h / 2 + 46, 28, { weight: 700, color: col, align: "center", fit: w - 30 }); } }); }
  S.b2_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.1 });
    const tS = at(b, "Sebagian pertanyaan", 4), tD = at(b, "dialihkan", 8), tN = at(b, "pemberitahuan", 11);
    L.spanduk(ctx, "Aturan yang membuat banyak orang marah", l, 0.2, { y: 175, size: 48, aksen: C.salah, tinta: C.salah });
    kotak(ctx, 160, 420, 360, 170, "Pertanyaan", C.krem2, ramp(l, tS, 0.4));
    L.panah(ctx, 530, 505, 700, 505, C.krem2, ramp(l, tS + 0.4, 0.5));
    kotak(ctx, 720, 420, 420, 170, "Opus 5.6", C.o56, ramp(l, tS + 0.6, 0.4), { ket: "pemeriksa otomatis" });
    L.panah(ctx, 1150, 505, 1330, 505, C.salah, ramp(l, tD, 0.5), { putus: true });
    kotak(ctx, 1350, 420, 420, 170, "model lama", C.salah, ramp(l, tD + 0.3, 0.4));
    const p = pop(l, tN); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(960, 760 + (1 - p.sp) * 20);
      L.panel(ctx, -470, -70, 940, 140, { col: C.bohlam, isi: (x, y, w, h) => { t(ctx, "Permintaan ini dijawab oleh model yang lebih lama.", x + w / 2, y + h / 2 + 13, 36, { weight: 700, color: C.krem, align: "center", fit: w - 40 }); } }); ctx.restore(); }
    t(ctx, "contoh pemberitahuan, bukan tangkapan layar asli", 960, 880, 28, { weight: 600, color: C.krem2, align: "center", a: ramp(l, tN + 0.5, 0.4) });
  };
  const JALUR = [["Biologi berisiko", "Opus 5", "ambang CB-2", "#E0584A"], ["Kriptografi, teori bilangan, kompleksitas, kuantum", "Opus 5.5", "", "#9B7BE0"], ["Riset pretraining", "Opus 5.5", "khusus Opus 5.6", "#55A9EE"]];
  function jalur(ctx, i, l, t0, o = {}) { const [s, ke, ket, col] = JALUR[i], y = 300 + i * 190, u = ramp(l, t0, 0.5); if (u <= 0) return;
    ctx.save(); ctx.globalAlpha *= u * (o.a == null ? 1 : o.a); ctx.translate((1 - u) * -40, 0);
    L.panel(ctx, 160, y, 860, 140, { col, isi: (x, yy, w, h) => { L.para(ctx, s, x + 40, yy + (s.length > 30 ? 58 : 84), s.length > 30 ? 34 : 42, w - 80, { weight: 800, color: C.krem }); } });
    L.panah(ctx, 1040, y + 70, 1240, y + 70, col, clamp((l - t0 - 0.4) / 0.5), { putus: true });
    L.panel(ctx, 1260, y, 460, 140, { col, a: clamp((l - t0 - 0.8) / 0.4), isi: (x, yy, w, h) => {
      t(ctx, ke, x + w / 2, yy + (ket ? 66 : 86), 48, { weight: 900, color: col, align: "center" }); if (ket) t(ctx, ket, x + w / 2, yy + 112, 28, { weight: 700, color: C.krem2, align: "center" }); } });
    ctx.restore(); }
  S.b2_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.1 });
    L.spanduk(ctx, "Tiga jenis pertanyaan yang dialihkan", l, 0.2, { y: 175, size: 48 });
    jalur(ctx, 0, l, at(b, "Pertanyaan biologi", 2.5)); jalur(ctx, 1, l, at(b, "riset kriptografi", 13));
    const tC = at(b, "CB-2", 9); L.pil(ctx, "tanpa pengaman: mencapai ambang senjata biologis", 960, 880, C.salah, l, tC, { size: 30, ink: "#FFFFFF" });
  };
  S.b2_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.1 });
    L.spanduk(ctx, "Tiga jenis pertanyaan yang dialihkan", l, -1, { y: 175, size: 48 });
    jalur(ctx, 0, l, -5, { a: 0.4 }); jalur(ctx, 1, l, -5, { a: 0.4 }); jalur(ctx, 2, l, at(b, "riset pretraining", 1));
    const tV = at(b, "video sebelumnya", 7), tP = at(b, "kurang dari", 10);
    L.pil(ctx, "dibahas lengkap di video sebelumnya", 590, 880, C.bohlam, l, tV, { size: 30 });
    L.pil(ctx, "< 0,1% sesi", 1490, 880, C.hel, l, tP, { size: 34 });
  };
  S.b2_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.15 });
    const tH = at(b, "Hugging Face", 2), tP = at(b, "banyak pengembang", 7), tA = at(b, "Anthropic tetap", 11), tJ = at(b, "berjanji", 14);
    L.spanduk(ctx, "Kritiknya keras", l, 0.2, { y: 175, size: 52, aksen: C.salah, tinta: C.salah });
    const c1 = ramp(l, tH, 0.5); L.panel(ctx, 170, 290, 760, 300, { a: c1, dy: (1 - c1) * 30, col: C.salah, isi: (x, y, w) => {
      t(ctx, "Clément Delangue, kepala Hugging Face", x + 40, y + 62, 30, { weight: 700, color: C.krem2, fit: w - 80 });
      L.para(ctx, "“Keputusan yang sangat buruk, yang membuat dunia jauh lebih tidak aman.”", x + 40, y + 130, 40, w - 80, { weight: 800, color: C.krem }); } });
    const c2 = ramp(l, tP, 0.5); L.panel(ctx, 170, 620, 760, 200, { a: c2, dy: (1 - c2) * 30, col: C.salah, isi: (x, y, w) => {
      L.para(ctx, "Banyak pengembang menilainya mematikan persaingan.", x + 40, y + 80, 38, w - 80, { weight: 800, color: C.krem }); } });
    const c3 = ramp(l, tA, 0.5); L.panel(ctx, 990, 400, 760, 330, { a: c3, dy: (1 - c3) * 30, col: C.o56, isi: (x, y, w) => {
      t(ctx, "Jawaban Anthropic", x + 40, y + 66, 32, { weight: 800, color: C.o56 });
      L.para(ctx, "Tetap pada pendiriannya, dan berjanji melonggarkan pengaman bila salah blokir berkurang.", x + 40, y + 130, 38, w - 80, { weight: 700, color: C.krem, a: ramp(l, tJ - 2, 0.5) }); } });
    L.sumber(ctx, "SiliconANGLE dan TNW, 21 Des 2026 (kutipan diterjemahkan)", ramp(l, tH, 0.5));
  };
  S.b2_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tH = at(b, "hampir tidak terasa", 3), T = [["Membuat aplikasi web", at(b, "aplikasi web", 6)], ["Membaca data", at(b, "membaca data", 7.5)], ["Membuat animasi", at(b, "membuat animasi", 9)]], tU = at(b, "mari kita uji", 13);
    L.spanduk(ctx, "Untuk murid, guru, dan programmer: hampir tidak terasa", l, tH - 0.5, { y: 175, size: 44, aksen: C.benar, tinta: "#1F6B47" });
    T.forEach(([s, t0], i) => { const u = ramp(l, t0, 0.4), x = 230 + i * 500; L.panel(ctx, x, 330, 460, 260, { a: u, dy: (1 - u) * 30, col: C.benar, isi: (x0, y0, w) => {
      t(ctx, "✓", x0 + w / 2, y0 + 110, 90, { weight: 900, color: C.benar, align: "center" }); t(ctx, s, x0 + w / 2, y0 + 200, 38, { weight: 800, color: C.krem, align: "center", fit: w - 40 }); } }); });
    t(ctx, "tetap dikerjakan Opus 5.6", 960, 680, 44, { weight: 800, color: C.o56, align: "center", a: ramp(l, T[2][1] + 1, 0.5) });
    L.pil(ctx, "Mari kita uji!", 960, 800, C.bohlam, l, tU, { size: 44 });
    L.penonton(ctx, tt);
  };
  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
