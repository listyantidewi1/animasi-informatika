/* D30 bab 0 — Kait (pembuka "dua tokoh beradu"): pertanyaan judul di atas meja redaksi, lalu dua kartu cuitan yang berlawanan
   mendarat di meja, keduanya menunjuk ke satu cetakan pengumuman yang sama, kaca pembesar, dan dua janji keterampilan.
   Jawaban (stempel) belum dibuka. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d30, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  const CUIT_A = { nama: "Akun pengkritik", ket: "cuitan, 19 Des 2026 · dilihat lebih dari 160 ribu kali", aksen: C.pelintir,
    teks: "“Anthropic diam-diam melemahkan Claude, menyimpan model terbaik untuk dirinya sendiri, dan bertingkah seperti kartel.”", angka: "terjemahan ringkas dari bahasa Inggris" };
  const CUIT_B = { nama: "Peneliti independen", ket: "cuitan, 19 Des 2026 · balasan atas pengumuman", aksen: C.benar,
    teks: "“Orang yang hari ini marah, kelak akan berterima kasih kepada Anthropic.”", angka: "terjemahan ringkas dari bahasa Inggris" };
  L.CUIT_A = CUIT_A; L.CUIT_B = CUIT_B;
  // kenop "kecerdasan" yang diputar turun (pertanyaan, bukan jawaban)
  function kenop(ctx, x, y, r, v, tt) { ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.beginPath(); ctx.arc(10, 14, r + 30, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#2A2E37"; ctx.beginPath(); ctx.arc(0, 0, r + 30, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i <= 10; i++) { const a = Math.PI * 0.75 + i / 10 * Math.PI * 1.5, on = i / 10 <= v; ctx.strokeStyle = on ? C.lampu : "rgba(255,255,255,0.15)"; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * (r + 8), Math.sin(a) * (r + 8)); ctx.lineTo(Math.cos(a) * (r + 22), Math.sin(a) * (r + 22)); ctx.stroke(); }
    ctx.fillStyle = "#4A505C"; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    const a = Math.PI * 0.75 + v * Math.PI * 1.5; ctx.strokeStyle = C.krem; ctx.lineWidth = 10; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8); ctx.stroke();
    t(ctx, "KECERDASAN", 0, r + 80, 30, { mono: true, weight: 700, color: C.krem2, align: "center", ls: 3 }); ctx.restore(); }
  S.b0_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tQ = 0.2, tD = at(b, "diam-diam", 5.5), tB = at(b, "bodoh?", 7);
    const u = ramp(l, tQ, 0.5); ctx.save(); ctx.globalAlpha *= u;
    t(ctx, "Benarkah Claude sekarang", 960, 230, 84, { weight: 900, color: C.krem, align: "center" });
    t(ctx, "diam-diam dibuat lebih bodoh?", 960, 335, 84, { weight: 900, color: l > tD ? C.lampu : C.krem, align: "center" }); ctx.restore();
    L.chat(ctx, 230, 430, 820, 410, { a: ramp(l, 0.6, 0.5), judul: "Asisten AI", isi: (x, y, w) => {
      L.gelembung(ctx, "Tolong jelaskan cara kerja mesin pencari.", x + w - 30, y + 28, 560, true, l, 1.0, { size: 28 });
      const v = 1 - 0.55 * ramp(l, tD, 1.6); ctx.save(); ctx.globalAlpha *= 0.35 + 0.65 * v;
      L.gelembung(ctx, "Mesin pencari bekerja dalam tiga tahap, yaitu merayapi halaman, menyusun indeks, lalu mengurutkan hasil…", x + 30, y + 140, 640, false, l, 1.6, { size: 28 }); ctx.restore(); } });
    kenop(ctx, 1420, 640, 110, lerp(0.95, 0.4, ramp(l, tD, 1.6)), tt);
    t(ctx, "?", 1640, 520, 150, { weight: 900, color: C.lampu, align: "center", a: ramp(l, tB, 0.4) });
  };
  S.b0_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tC = at(b, "Cuitan pertama", 2.5), tV = at(b, "seratus enam puluh", 5), t1 = at(b, "diam-diam", 8.5), t2 = at(b, "menyimpan", 11), t3 = at(b, "kartel", 14.5);
    L.judul(ctx, "Dua cuitan, satu pengumuman", l, 0.3, { y: 190, size: 52, aksen: C.lampu });
    const m = L.kertasMasuk(l, tC);
    L.cuit(ctx, 260, 300, 1400, Object.assign({}, CUIT_A, { a: m.a, dy: m.dy, rot: -0.015, size: 54,
      stabilo: [[0, ramp(l, t1, 0.8), C.stabiloPink], [1, ramp(l, t2, 0.8), C.stabiloPink], [2, ramp(l, t3, 0.6), C.stabiloPink]] }));
    L.pil(ctx, "dilihat > 160 ribu kali", 1500, 250, C.pelintir, l, tV, { size: 30 });
  };
  S.b0_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "Cuitan kedua", 0.3), tY = at(b, "berterima kasih", 6);
    const sh = ramp(l, 0, 0.8);
    ctx.save(); ctx.globalAlpha *= lerp(1, 0.55, sh);
    L.cuit(ctx, lerp(300, 120, sh), lerp(270, 230, sh), lerp(1320, 820, sh), Object.assign({}, CUIT_A, { rot: -0.04 * sh, size: lerp(44, 30, sh) })); ctx.restore();
    const m = L.kertasMasuk(l, tB + 0.2);
    L.cuit(ctx, 990, 300, 820, Object.assign({}, CUIT_B, { a: m.a, dy: m.dy, rot: 0.03, size: 40, stabilo: [[2, ramp(l, tY, 0.8)], [3, ramp(l, tY + 0.4, 0.8)]] }));
    t(ctx, "VS", 960, 720, 90, { weight: 900, color: C.lampu, align: "center", a: ramp(l, tB + 0.8, 0.4) });
  };
  S.b0_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "pengumuman yang sama", 1.5), tQ = at(b, "siapa yang benar?", 4), tP = at(b, "satu per satu", 6.5);
    ctx.save(); ctx.globalAlpha *= 0.6; L.cuit(ctx, 110, 180, 640, Object.assign({}, CUIT_A, { rot: -0.06, size: 26 })); L.cuit(ctx, 1180, 200, 620, Object.assign({}, CUIT_B, { rot: 0.05, size: 26 })); ctx.restore();
    const m = L.kertasMasuk(l, tS);
    L.kertas(ctx, 640, 290, 640, 480, { a: m.a, dy: m.dy, rot: 0.01, lipat: true }, (x, y, w) => {
      t(ctx, "anthropic.com · 18 Des 2026", x + 40, y + 60, 24, { mono: true, weight: 600, color: C.tinta2 });
      t(ctx, "Expanding our safeguards", x + 40, y + 122, 40, { weight: 900, color: C.tinta, fit: w - 80 });
      t(ctx, "on AI research", x + 40, y + 170, 40, { weight: 900, color: C.tinta });
      for (let i = 0; i < 8; i++) { ctx.fillStyle = "rgba(30,34,48,0.2)"; ctx.fillRect(x + 40, y + 220 + i * 30, (w - 80) * (0.62 + ((i * 29) % 35) / 100), 10); } });
    L.panah(ctx, 520, 420, 640, 470, C.pelintir, ramp(l, tS + 0.3, 0.5)); L.panah(ctx, 1380, 430, 1280, 480, C.benar, ramp(l, tS + 0.3, 0.5));
    const k = ramp(l, tP, 1.2); L.kaca(ctx, lerp(1500, 1000, k), lerp(820, 560, k), 120, { a: ramp(l, tP - 0.2, 0.4) });
    t(ctx, "Siapa yang benar?", 960, 875, 64, { weight: 900, color: C.lampu, align: "center", a: ramp(l, tQ, 0.5) });
  };
  S.b0_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.1 });
    L.judul(ctx, "Setelah menonton, kamu bisa:", l, 0.3, { y: 220, size: 60, aksen: C.lampu });
    const t1 = at(b, "membaca kabar", 2), t2 = at(b, "kamu akan tahu", 8);
    L.tempel(ctx, "membaca kabar heboh tentang AI dengan lebih tenang", 170, 330, 760, l, t1, { size: 50, rot: -0.03 });
    L.tempel(ctx, "tahu apakah aturan baru ini berpengaruh pada caramu memakai Claude", 1000, 330, 760, l, t2, { size: 50, rot: 0.025, warna: "#A8E6C7" });
    L.kaca(ctx, 1640, 840, 70, { a: ramp(l, t2 + 0.6, 0.4), rot: 0.4 });
  };
  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
