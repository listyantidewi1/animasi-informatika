/* D27 bab 5 — Lolos Lean belum tentu dipahami: pengakuan penulis, peran manusia, editor Lean (Teorema 1.1 lengkap,
   1.2 sebagian), unit test hijau yang menguji hal yang salah, mesin abstrak ≠ komputer sungguhan, lalu kartu kedua papan skor. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d27, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, TAU = Math.PI * 2;
  const S = {};
  function gelembung(ctx, s, x, y, w, l, t0, o = {}) { const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y + (1 - p.sp) * 20);
    const ls = L.wrap(ctx, s, o.size || 42, w - 80, { weight: 800 }), h = ls.length * (o.size || 42) * 1.25 + 70;
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.beginPath(); ctx.roundRect(10, 12, w, h, 30); ctx.fill(); ctx.fillStyle = C.kertas; ctx.beginPath(); ctx.roundRect(0, 0, w, h, 30); ctx.fill();
    ctx.beginPath(); ctx.moveTo(60, h); ctx.lineTo(40, h + 50); ctx.lineTo(110, h); ctx.fill();
    ls.forEach((ln, i) => t(ctx, ln, 40, 66 + i * (o.size || 42) * 1.25, o.size || 42, { weight: 800, color: C.tinta })); ctx.restore(); }
  function editorLean(ctx, x, y, w, h, baris, l, t0, o = {}) {
    L.jendela(ctx, x, y, w, h, o.judul || "Bukti.lean", { a: ramp(l, t0, 0.4) });
    baris.forEach(([s, st], i) => { const a = ramp(l, t0 + 0.3 + i * 0.25, 0.3); if (a <= 0) return; const yy = y + 120 + i * 62;
      t(ctx, s, x + 40, yy, 32, { mono: true, weight: 600, color: st === 2 ? "rgba(244,238,223,0.45)" : C.krem, a, fit: w - 160 });
      const ca = ramp(l, (o.cek || t0) + i * 0.2, 0.3) * a; if (st === 1) t(ctx, "✓", x + w - 60, yy, 40, { weight: 900, color: C.mint, a: ca }); if (st === 2) t(ctx, "…", x + w - 60, yy, 40, { weight: 900, color: C.abu, a: ca }); });
  }
  S.b5_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "terutama dibuat oleh AI", 6), tB = at(b, "belum ada satu bagian", 10);
    L.lencana(ctx, "makalah ini terutama dibuat oleh AI", 960, 250, C.kuningan, l, tA, { size: 44 });
    L.kutip(ctx, "no part has been both checked and understood by a human", "belum ada satu bagian pun yang sudah diperiksa sekaligus dipahami oleh manusia", 230, 380, 1460, l, tB - 0.5, { oleh: "Kaiyi Zhang, di dalam pracetaknya", h: 380, size: 58 });
  };
  S.b5_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "sumbangan terbesarnya", 4), tK = at(b, "satu keputusan", 9), tG = at(b, "lattice Gaussian sums", 17), tP = at(b, "belum bisa memahaminya", 21);
    t(ctx, "Peran manusia, menurut Kaiyi Zhang (diringkas)", 130, 210, 46, { weight: 800, color: C.krem2, a: ramp(l, 0.4, 0.4) });
    gelembung(ctx, "Sumbangan terbesar saya: meminta AI mencari algoritma tanpa teknik lama yang sudah buntu.", 130, 280, 1000, l, tK, { size: 44 });
    gelembung(ctx, "Teknik intinya belum bisa saya pahami.", 760, 600, 960, l, tP - 1, { size: 48 });
    L.lencana(ctx, "lattice Gaussian sums", 1500, 380, C.biru, l, tG, { size: 44 });
  };
  S.b5_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tL = at(b, "Jawabannya adalah Lean", 3), tR = at(b, "Hipotesis Riemann", 6), tS = at(b, "setiap langkah bukti", 13), tV = at(b, "versi pertama", 17);
    t(ctx, "Bagaimana kita tahu isinya benar?", 130, 210, 56, { weight: 900, color: C.krem, a: ramp(l, 0.3, 0.4) });
    editorLean(ctx, 130, 280, 1060, 580, [["theorem ecdlp_L_half :", 1], ["  ∃ algo, waktu algo ≤ L q (1/2) c", 1], ["  := by", 1], ["  obtain ⟨B, hB⟩ := …", 1], ["  apply lattice_sum_bound", 1], ["  exact …", 1]], l, tL, { cek: tS, judul: "Teorema 1.1 · Lean (ilustrasi)" });
    L.lencana(ctx, "Lean memeriksa setiap langkah", 1500, 400, C.mint, l, tS, { size: 38 });
    L.kertas(ctx, 1260, 520, 520, 220, l, tV, (X, Y, w) => { t(ctx, "Teorema 1.1", X + 30, Y + 70, 46, { weight: 900, color: C.tinta }); t(ctx, "konstanta tidak disebut", X + 30, Y + 124, 34, { weight: 700, color: "#5B4E3A" });
      t(ctx, "lengkap di Lean ✓", X + 30, Y + 182, 40, { weight: 900, color: "#2F7D5F" }); }, { aksen: C.mint });
    t(ctx, "lihat juga: video Hipotesis Riemann & Apa Itu Lean", 1520, 860, 32, { weight: 700, color: C.krem2, align: "center", a: ramp(l, tR, 0.4) * (1 - ramp(l, tV, 0.4)) });
  };
  S.b5_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "akar dua belas", 3), tP = at(b, "sebagian langkahnya", 10), tG = at(b, "sehari kemudian", 13), tI = at(b, "belum ada pihak independen", 16);
    editorLean(ctx, 130, 220, 1060, 580, [["theorem ecdlp_sqrt12 :", 1], ["  waktu ≤ L q (1/2) √12", 1], ["  := by", 1], ["  langkah A", 1], ["  langkah B", 2], ["  langkah C", 2]], l, 0.3, { cek: tP, judul: "Teorema 1.2 (√12) · Lean (ilustrasi)" });
    L.lencana(ctx, "Teorema 1.2 (√12): baru sebagian", 1490, 300, C.kuningan, l, tP, { size: 38 });
    L.kertas(ctx, 1240, 430, 540, 200, l, tG, (X, Y) => { t(ctx, "17 Des: versi lebih lengkap", X + 30, Y + 80, 40, { weight: 900, color: C.tinta, fit: 480 }); t(ctx, "digabung ke repositori", X + 30, Y + 140, 38, { weight: 700, color: "#5B4E3A" }); }, { aksen: C.kuningan });
    L.stempel(ctx, "BELUM DITINJAU", 1510, 760, C.merah, l, tI, { size: 48, rot: -0.06 });
  };
  S.b5_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "dunia pemrograman", 3), tC = at(b, "cocok dengan pernyataan", 8), tM = at(b, "apa yang kita maksud", 13), tU = at(b, "unit test", 16), tW = at(b, "menguji hal yang salah", 20);
    const z = ramp(l, tW - 1.5, 0.8);
    L.jendela(ctx, 130, 200, 900, 640, "test runner", { a: ramp(l, tD, 0.4) });
    const nOk = Math.floor(clamp((l - tC) / 3) * 12);
    for (let i = 0; i < 12; i++) { const c = i % 4, r = Math.floor(i / 4), x = 180 + c * 205, y = 300 + r * 90; ctx.fillStyle = i < nOk ? "#2F7D5F" : "rgba(244,238,223,0.08)"; ctx.beginPath(); ctx.roundRect(x, y, 185, 70, 10); ctx.fill();
      if (i < nOk) t(ctx, "✓ test " + (i + 1), x + 92, y + 46, 30, { mono: true, weight: 700, color: C.krem, align: "center" }); }
    t(ctx, nOk >= 12 ? "12 passed" : "", 580, 640 + 100, 64, { mono: true, weight: 900, color: C.mint, align: "center" });
    t(ctx, "bukti ↔ pernyataan yang ditulis", 1440, 260, 40, { weight: 800, color: C.mint, align: "center", a: ramp(l, tC, 0.4) });
    t(ctx, "pernyataan ↔ maksud kita?", 1440, 330, 40, { weight: 800, color: C.kuningan3, align: "center", a: ramp(l, tM, 0.4) });
    if (z > 0) { ctx.save(); ctx.globalAlpha *= z; L.jendela(ctx, 1080, 420, 720, 360, "test_rho.py", {});
      ["def test_rho_menemukan_kunci():", "    k, _ = rho(G, Q, n, p)", "    assert k is not None"].forEach((s, i) => t(ctx, s, 1110, 530 + i * 56, 30, { mono: true, weight: 600, color: i === 2 ? C.kuningan3 : C.mint, fit: 660 }));
      t(ctx, "← tidak memeriksa k == rahasia", 1110, 720, 32, { weight: 800, color: C.merah }); ctx.restore(); }
    L.stempel(ctx, "BUG SPESIFIKASI", 1440, 870, C.merah, l, tW + 0.6, { size: 46 });
  };
  function mesinPita(ctx, x, y, tt, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const r = D.rng(6), off = (tt * 30) % 90;
    for (let i = -1; i < 7; i++) { const cx = x + i * 90 - off; ctx.fillStyle = C.kertas; ctx.fillRect(cx, y, 84, 84); t(ctx, String(Math.floor(r() * 2)), cx + 42, y + 58, 44, { mono: true, weight: 800, color: C.tinta, align: "center" }); }
    ctx.fillStyle = C.kuningan; ctx.beginPath(); ctx.moveTo(x + 270, y - 20); ctx.lineTo(x + 250, y - 70); ctx.lineTo(x + 290, y - 70); ctx.fill(); ctx.fillRect(x + 220, y - 150, 100, 80); ctx.restore(); }
  function rakServer(ctx, x, y, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#1B2523"; ctx.fillRect(x, y, 300, 480); ctx.strokeStyle = C.baja3; ctx.lineWidth = 4; ctx.strokeRect(x, y, 300, 480);
    for (let k = 0; k < 8; k++) { ctx.fillStyle = C.baja2; ctx.fillRect(x + 20, y + 20 + k * 57, 260, 44); ctx.fillStyle = k % 3 ? C.mint : C.kuningan; ctx.beginPath(); ctx.arc(x + 250, y + 42 + k * 57, 7, 0, TAU); ctx.fill(); } ctx.restore(); }
  S.b5_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tM = at(b, "mesin hitung abstrak", 3), tK = at(b, "komputer sungguhan", 12), tR = at(b, "memori", 16), tP = at(b, "paling penting", 21);
    ctx.save(); ctx.beginPath(); ctx.rect(120, 300, 720, 400); ctx.clip(); mesinPita(ctx, 150, 520, tt, ramp(l, tM, 0.5)); ctx.restore();
    t(ctx, "mesin hitung abstrak", 480, 280, 44, { weight: 900, color: C.krem, align: "center", a: ramp(l, tM, 0.4) });
    t(ctx, "kunci → sangat panjang", 480, 700, 38, { weight: 700, color: C.krem2, align: "center", a: ramp(l, tM + 1, 0.4) });
    t(ctx, "≠", 960, 560, 200, { weight: 900, color: C.merah, align: "center", a: ramp(l, tK - 0.5, 0.4), shadow: true });
    rakServer(ctx, 1290, 250, ramp(l, tK, 0.5));
    t(ctx, "komputer sungguhan · 256 bit", 1440, 800, 38, { weight: 800, color: C.krem, align: "center", a: ramp(l, tK, 0.4) });
    t(ctx, "berapa lama? berapa memori?", 1440, 860, 38, { weight: 700, color: C.kuningan3, align: "center", a: ramp(l, tR, 0.4) });
    L.lencana(ctx, "bagian terpenting bagi pemilik Bitcoin", 960, 200, C.kuningan, l, tP, { size: 40 });
  };
  S.b5_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "Pola seperti ini", 0.4), tB = at(b, "berbeda dengan teorema", 10), tS = at(b, "klaim yang serius", 25);
    const a1 = 1 - ramp(l, tS - 2.5, 0.6);
    if (a1 > 0) { ctx.save(); ctx.globalAlpha *= a1;
      L.kertas(ctx, 150, 260, 760, 300, l, tP, (X, Y, w) => { t(ctx, "teorema di makalah", X + 30, Y + 62, 34, { mono: true, weight: 700, color: "#7A6A50" }); L.para(ctx, "untuk SETIAP kurva, waktu ≤ …", X + 30, Y + 140, 46, w - 60, { weight: 900, color: C.tinta }); }, { rot: -0.015 });
      L.kertas(ctx, 1010, 260, 760, 300, l, tP + 0.6, (X, Y, w) => { t(ctx, "pernyataan di Lean", X + 30, Y + 62, 34, { mono: true, weight: 700, color: "#7A6A50" }); L.para(ctx, "untuk SEBAGIAN kurva, waktu ≤ …", X + 30, Y + 140, 46, w - 60, { weight: 900, color: C.tinta });
        if (l > tB) { ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(X + 255, Y + 125, 150, 48, 0, 0, TAU); ctx.stroke(); } }, { rot: 0.015 });
      t(ctx, "≠", 960, 430, 110, { weight: 900, color: C.merah, align: "center", a: ramp(l, tB, 0.4) });
      t(ctx, "contoh ilustrasi pola yang ditemukan pemeriksa", 960, 650, 36, { weight: 700, color: C.krem2, align: "center", a: ramp(l, tB + 0.5, 0.4) }); ctx.restore(); }
    L.papanSkor(ctx, 180, 240, 1560, 520, [{ kol: 0, s: "Pollard rho: ±2¹²⁸ langkah", t0: -9 }, { kol: 1, s: "Makalah Kaiyi Zhang: L[1/2]", t0: tS }], l, { hs: 34, is: 40, ih: 170, a: ramp(l, tS - 2, 0.6) });
    L.stempel(ctx, "BELUM DITINJAU MANUSIA", 1110, 840, C.kuningan, l, tS + 1.2, { size: 40, rot: -0.03 });
  };
  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
