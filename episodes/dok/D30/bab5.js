/* D30 bab 5 — Siapa yang terkena: murid, guru, programmer (pekerjaan sehari-hari bercentang), mahasiswa peneliti tokenizer dengan
   pemberitahuan blokir di jendela chat generik dan jalan lain, jawaban atas pertanyaan judul di dua kartu, lalu keterbukaan,
   ajakan berkomentar, dan daftar sumber di kiri saat layar akhir. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d30, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, pop = L.pop;
  const S = {};
  function centang(ctx, x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = r * 0.24; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - r * 0.45, y); ctx.lineTo(x - r * 0.1, y + r * 0.35); ctx.lineTo(x + r * 0.5, y - r * 0.4); ctx.stroke(); }
  S.b5_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tM = at(b, "murid", 4), tG = at(b, "guru", 4.6), tP = at(b, "programmer", 5.2), tH = at(b, "hampir tidak", 6.5);
    const J = [["membuat website", at(b, "Membuat website", 8.5)], ["belajar Python", at(b, "belajar Python", 10)], ["aplikasi Laravel", at(b, "aplikasi Laravel", 11.5)], ["melatih Teachable Machine", at(b, "Teachable Machine", 13)]];
    t(ctx, "Apakah aturan ini berpengaruh pada kita?", 960, 200, 58, { weight: 900, color: C.krem, align: "center", a: ramp(l, 0.3, 0.5), fit: 1700 });
    [["murid", "#3E8ED0", "buku", tM], ["guru", "#2E7A5B", "kapur", tG], ["programmer", "#7A5B8C", "laptop", tP]].forEach(([s, col, alat, t0], i) => {
      const p = pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; L.orang(ctx, 260 + i * 260, 560 + (1 - p.sp) * 30, 1.1, col, { alat, label: s }); ctx.restore(); });
    t(ctx, "hampir tidak", 520, 760, 64, { weight: 900, color: C.benar, align: "center", a: ramp(l, tH, 0.5) });
    J.forEach(([s, t0], i) => { const p = pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate((1 - p.sp) * 30, 0); const y = 340 + i * 120;
      centang(ctx, 1070, y - 14, 30, C.benar); t(ctx, s, 1120, y, 44, { weight: 800, color: C.krem, fit: 680 }); ctx.restore(); });
    t(ctx, "semuanya tidak disasar", 1300, 830, 38, { weight: 800, color: C.benar, align: "center", a: ramp(l, J[3][1] + 1.2, 0.5) });
  };
  S.b5_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tY = at(b, "meneliti cara melatih", 2), tT = at(b, "tokenizer sendiri", 5), tN = at(b, "melihat pemberitahuan", 8.5), tL = at(b, "model yang lebih lama", 11), tA = at(b, "makalah terbuka", 14), tO = at(b, "model open source", 15.5);
    t(ctx, "Yang terkena: peneliti cara melatih LLM", 960, 190, 52, { weight: 900, color: C.krem, align: "center", a: ramp(l, tY, 0.5), fit: 1700 });
    const p = pop(l, tT - 0.5); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; L.orang(ctx, 300, 700, 1.2, "#8C6A3E", { alat: "laptop", label: "mahasiswa" }); ctx.restore(); }
    L.chat(ctx, 560, 260, 900, 560, { a: ramp(l, tT, 0.5), judul: "Asisten AI · model terbaru", isi: (x, y, w) => {
      L.gelembung(ctx, "Bantu saya membuat tokenizer sendiri untuk skripsi.", x + w - 30, y + 30, 600, true, l, tT + 0.3, { size: 28 });
      const q = pop(l, tN); if (q.a > 0) { ctx.save(); ctx.globalAlpha *= q.a; ctx.translate(0, (1 - q.sp) * 16);
        ctx.fillStyle = "rgba(184,51,106,0.16)"; ctx.strokeStyle = C.pelintir; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x + 30, y + 150, w - 60, 130, 16); ctx.fill(); ctx.stroke();
        t(ctx, "ⓘ Permintaan ini termasuk riset pretraining.", x + 60, y + 200, 28, { weight: 700, color: "#F6C9DA" });
        t(ctx, "Pekerjaanmu dilanjutkan oleh model yang lebih lama.", x + 60, y + 250, 28, { weight: 600, color: "#F1F3F8" }); ctx.restore(); }
      if (l > tL) L.gelembung(ctx, "Baik, kita mulai dari pemecahan teks menjadi potongan kecil…", x + 30, y + 310, 640, false, l, tL + 0.3, { size: 28, warna: "#2C3F5C" });
      t(ctx, "ilustrasi, bukan tampilan aplikasi sungguhan", x + w - 24, y + 470, 22, { weight: 500, color: "#8D93A3", align: "right" }); } });
    L.tempel(ctx, "makalah terbuka", 1500, 330, 320, l, tA, { size: 36, rot: 0.03, warna: "#C9E4FF" });
    L.tempel(ctx, "model open source", 1500, 500, 320, l, tO, { size: 36, rot: -0.02, warna: "#A8E6C7" });
  };
  S.b5_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tQ = 0.3, tN = at(b, "jawabannya tidak", 5), tR = at(b, "Untuk riset", 7.5), tS = at(b, "sengaja dibatasi", 10.5), tO = at(b, "diumumkan secara terbuka", 13);
    t(ctx, "Benarkah Claude diam-diam dibuat lebih bodoh?", 960, 210, 60, { weight: 900, color: C.krem, align: "center", a: ramp(l, tQ, 0.5), fit: 1700 });
    const m1 = L.kertasMasuk(l, tN - 1.5);
    L.kertas(ctx, 170, 300, 760, 440, { a: m1.a, dy: m1.dy, rot: -0.02 }, (x0, y0, w) => {
      t(ctx, "hampir semua pekerjaan kita", x0 + w / 2, y0 + 90, 40, { weight: 800, color: C.tinta2, align: "center" });
      t(ctx, "TIDAK", x0 + w / 2, y0 + 280, 150, { weight: 900, color: C.benar, align: "center", a: ramp(l, tN, 0.4) }); });
    const m2 = L.kertasMasuk(l, tR);
    L.kertas(ctx, 990, 300, 760, 440, { a: m2.a, dy: m2.dy, rot: 0.02 }, (x0, y0, w) => {
      t(ctx, "riset tentang cara membuat AI", x0 + w / 2, y0 + 90, 40, { weight: 800, color: C.tinta2, align: "center" });
      t(ctx, "sengaja dibatasi", x0 + w / 2, y0 + 230, 70, { weight: 900, color: C.sebagian, align: "center", a: ramp(l, tS, 0.4) });
      t(ctx, "dan diumumkan secara terbuka", x0 + w / 2, y0 + 330, 40, { weight: 800, color: C.tinta, align: "center", a: ramp(l, tO, 0.4) }); });
  };
  const SUMBER = ["Anthropic, “Expanding our safeguards on AI research”, 18 Des 2026", "Cuitan Sam McCandlish, 18 Des 2026", "Fortune, 10 Jun 2026 (pengaman Claude Fable 5)",
    "Clash Report dan QUE.com, 19 Des 2026 (reaksi)", "Dua cuitan pribadi, 19 Des 2026 (nama akun tidak ditampilkan)"];
  S.b5_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.12 });
    const tK = at(b, "Sebagai keterbukaan", 0.3), tC = at(b, "buatan Anthropic", 3.5), tS = at(b, "sumber aslinya", 7.5), tN = at(b, "suara sintetis", 10), tQ = at(b, "bijak atau berlebihan", 12.5), tT = at(b, "kolom komentar", 15);
    const end = (b.words && b.words.length ? b.words[b.words.length - 1][2] : 17) + 1.2, sh = ramp(l, end, 0.8);
    ctx.save(); ctx.globalAlpha *= 1 - sh;
    L.kertas(ctx, 260, 200, 1400, 360, { a: ramp(l, tK, 0.5), rot: -0.01 }, (x0, y0, w) => {
      t(ctx, "KETERBUKAAN", x0 + 50, y0 + 70, 30, { mono: true, weight: 700, color: C.tinta2, ls: 4 });
      t(ctx, "Video ini dibuat dengan bantuan Claude, buatan Anthropic,", x0 + 50, y0 + 150, 42, { weight: 800, color: C.tinta, fit: w - 100 });
      t(ctx, "perusahaan yang dibahas di video ini.", x0 + 50, y0 + 205, 42, { weight: 800, color: C.pelintir, a: ramp(l, tC, 0.5) });
      t(ctx, "Setiap klaim dicocokkan dengan sumber aslinya.", x0 + 50, y0 + 270, 36, { weight: 700, color: C.tinta, a: ramp(l, tS, 0.5) });
      t(ctx, "Narasi memakai suara sintetis.", x0 + 50, y0 + 320, 36, { weight: 700, color: C.tinta2, a: ramp(l, tN, 0.5) }); });
    t(ctx, "Menurutmu, aturan ini bijak atau berlebihan?", 960, 700, 58, { weight: 900, color: C.lampu, align: "center", a: ramp(l, tQ, 0.5), fit: 1700 });
    t(ctx, "Tulis pendapatmu di kolom komentar.", 960, 790, 44, { weight: 800, color: C.krem, align: "center", a: ramp(l, tT, 0.5) });
    ctx.restore();
    if (sh > 0) { ctx.save(); ctx.globalAlpha *= sh;
      L.kertas(ctx, 130, 220, 780, 560, { rot: -0.015 }, (x0, y0, w) => {
        t(ctx, "SUMBER", x0 + 40, y0 + 70, 32, { mono: true, weight: 700, color: C.tinta2, ls: 4 });
        let y = y0 + 130; SUMBER.forEach(s => { y += L.para(ctx, "• " + s, x0 + 40, y, 28, w - 80, { weight: 600, color: C.tinta }) + 14; }); });
      t(ctx, "Terima kasih sudah menonton.", 1360, 250, 44, { weight: 800, color: C.krem, align: "center" }); ctx.restore(); }
  };
  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
