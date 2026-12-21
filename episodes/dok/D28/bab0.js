/* D28 bab 0 — Kait "kejadian sehari-hari": pesan Bu Ratna masuk ke HP saat aplikasi kasir menunjukkan stok yang meleset,
   pertanyaan "AI yang mana", harga Helium, lima gelas peserta di meja kantin, cara menilai, dan janji keterampilan.
   Hasil uji belum dibuka sama sekali. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d28, C = L.C, M = L.M;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  // layar aplikasi kasir generik (digambar dengan kode)
  function layarKasir(ctx, x, y, w, h, l, tG, tR) {
    ctx.fillStyle = "#F5F7F4"; ctx.fillRect(x, y, w, h); ctx.fillStyle = "#2F6B57"; ctx.fillRect(x, y, w, 64);
    t(ctx, "SiKantin · Stok hari ini", x + 24, y + 42, 28, { weight: 800, color: "#FFF" });
    const rows = [["Es Teh", 40, 37], ["Gorengan", 25, 21], ["Kopi Susu", 18, 18], ["Mie Ayam (dihapus)", 0, 0]];
    t(ctx, "Menu", x + 30, y + 110, 24, { weight: 700, color: C.tinta2 }); t(ctx, "Awal", x + w - 250, y + 110, 24, { weight: 700, color: C.tinta2, align: "right" }); t(ctx, "Sekarang", x + w - 40, y + 110, 24, { weight: 700, color: C.tinta2, align: "right" });
    rows.forEach(([n, a, b], i) => { const yy = y + 168 + i * 62, salah = i === 1 && l > tG; ctx.fillStyle = salah ? "rgba(240,117,96,0.22)" : i % 2 ? "#ECEFEA" : "#F5F7F4"; ctx.fillRect(x + 12, yy - 40, w - 24, 58);
      t(ctx, n, x + 30, yy, 30, { weight: 600, color: i === 3 ? C.tinta2 : C.tinta }); t(ctx, String(a), x + w - 250, yy, 30, { weight: 700, color: C.tinta, align: "right" });
      t(ctx, String(i === 1 ? (l > tG ? 21 : 25) : b), x + w - 40, yy, 30, { weight: 800, color: salah ? "#C0392B" : C.tinta, align: "right" }); });
    if (l > tR) { const u = ramp(l, tR, 0.4); ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = "#FFF7E0"; ctx.fillRect(x + 20, y + h - 120, w - 40, 96);
      t(ctx, "Struk Sinta · pelajar", x + 40, y + h - 78, 24, { weight: 700, color: C.tinta2 }); t(ctx, "Pesanan Rp20.000", x + 40, y + h - 40, 28, { weight: 700, color: C.tinta });
      t(ctx, "Total Rp2.000", x + w - 40, y + h - 46, 40, { weight: 900, color: "#C0392B", align: "right" }); ctx.restore(); }
  }
  S.b0_1 = function (ctx, b, l, tt) {
    L.kantin(ctx, tt, { papan: false });
    const tP = at(b, "Suatu pagi", 3), tG = at(b, "Stok gorengan", 6), tR = at(b, "Seorang murid", 9.5);
    L.monitor(ctx, 150, 170, 860, (x, y, w, h) => layarKasir(ctx, x, y, w, h, l, tG, tR), { a: ramp(l, 0.1, 0.5) });
    L.hp(ctx, 1240, 110, 760, [
      { s: "Pak, aplikasi kasirnya aneh lagi 🙏", t0: tP + 0.3, jam: "06.48" },
      { s: "Dito beli 3 es teh + 1 gorengan, stok gorengan berkurang 4!", t0: tG, jam: "06.49" },
      { s: "Sinta pelajar, pesan Rp20.000, di struk cuma Rp2.000. Kantin bisa rugi 😟", t0: tR, jam: "06.51" }
    ], l, { a: ramp(l, tP - 0.2, 0.5) });
    // gelas es teh di meja
    L.gelas(ctx, "helium", 1110, 900, 0.7, { nama: false, isi: 0.8, a: 0.0 });
  };
  S.b0_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "Sekarang", 3), tQ = at(b, "AI yang mana", 7);
    L.tulis(ctx, "laporan bug masuk → programmer", 960, 230, 56, l, 0.3, { align: "center", color: C.kapur });
    L.tulis(ctx, "laporan bug masuk → AI", 960, 330, 56, l, tS, { align: "center", color: C.kapur2 });
    const cups = ["helium", "neon", "opus", "fable", "astra"];
    cups.forEach((k, i) => { const p = L.pop(l, tQ - 1.2 + i * 0.15); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a;
      L.gelas(ctx, k, 420 + i * 270, 760 + (1 - p.sp) * 30, 1.05, { nama: false, isi: 0.75 }); ctx.restore();
      t(ctx, "?", 420 + i * 270, 600, 70, { weight: 900, color: C.kapur, align: "center", kapur: true, a: p.a }); });
    L.tulis(ctx, "AI yang mana yang pantas kamu bayar?", 960, 470, 70, l, tQ, { align: "center", color: C.kuning, weight: 900 });
  };
  S.b0_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "delapan belas Desember", 0.5), tH = at(b, "satu setengah dolar", 3), tF = at(b, "Model frontier", 7), tX = at(b, "lebih dari lima kali lipat", 9);
    // kalender sobek
    L.kertas(ctx, 170, 180, 300, 320, l, tD, (X, Y, w, h) => { ctx.fillStyle = C.merah; ctx.fillRect(0, 0, w, 80); t(ctx, "DESEMBER 2026", w / 2, 52, 28, { weight: 800, color: "#FFF", align: "center" });
      t(ctx, "18", w / 2, 230, 150, { weight: 900, color: C.tinta, align: "center" }); t(ctx, "Gemini Helium rilis", w / 2, 290, 26, { weight: 700, color: C.tinta2, align: "center" }); }, { rot: -0.03 });
    L.gelas(ctx, "helium", 720, 640, 1.5, { nama: "Gemini Helium", a: ramp(l, tD + 0.6, 0.5) });
    L.lencana(ctx, "$1,50 / 1 juta token masukan", 720, 760, M.helium.col, l, tH, { size: 34 });
    ["fable", "astra"].forEach((k, i) => { const x = 1200 + i * 470; L.gelas(ctx, k, x, 640, 1.5, { nama: M[k].nama, a: ramp(l, tF + i * 0.3, 0.5) });
      L.lencana(ctx, "$8 / 1 juta token", x, 760, M[k].col, l, tF + 0.4 + i * 0.3, { size: 34 }); });
    if (l > tX) { L.tulis(ctx, "± 5 × lebih mahal", 1435, 260, 64, l, tX, { align: "center", color: C.pink, weight: 900 });
      L.panah(ctx, 1080, 330, 860, 420, l, tX + 0.5, { col: C.pink }); }
    L.sumber(ctx, "harga per 1 juta token masukan, OpenRouter, 19 Des 2026", ramp(l, tH, 0.5));
  };
  S.b0_4 = function (ctx, b, l, tt) {
    L.kantin(ctx, tt, { papan: false });
    const ks = ["helium", "neon", "opus", "fable", "astra"], frasa = ["Maka kami", "Gemini Neon", "Claude Opus 5.5", "Claude Fable 5.2", "GPT-6.3 Astra"];
    ks.forEach((k, i) => { const t0 = at(b, frasa[i], 1 + i * 0.8) + (i === 0 ? 0.6 : 0); const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a;
      const x = 330 + i * 315; L.gelas(ctx, k, x, 760 - (1 - p.sp) * 60, 1.45, { nama: false, isi: 0.8 }); ctx.restore();
      ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = "rgba(43,36,26,0.85)"; ctx.beginPath(); ctx.roundRect(x - 140, 820, 280, 70, 12); ctx.fill(); ctx.restore();
      t(ctx, M[k].nama, x, 866, 30, { weight: 800, color: M[k].col, align: "center", a: p.a, fit: 260 }); });
    const tT = at(b, "dua tugas", 9), t1 = at(b, "memperbaiki bug", 11), t2 = at(b, "membuat sebuah game", 13);
    L.kertas(ctx, 230, 120, 660, 200, l, t1, (X, Y, w) => { t(ctx, "TUGAS 1", 40, 64, 30, { weight: 800, color: C.merah }); t(ctx, "Perbaiki bug dari keluhan Bu Ratna", 40, 130, 38, { weight: 800, color: C.tinta, fit: w - 80 }); }, { rot: -0.02, aksen: C.merah });
    L.kertas(ctx, 1030, 120, 660, 200, l, t2, (X, Y, w) => { t(ctx, "TUGAS 2", 40, 64, 30, { weight: 800, color: "#2F6B57" }); t(ctx, "Buat game Es Teh Ngebut dari nol", 40, 130, 38, { weight: 800, color: C.tinta, fit: w - 80 }); }, { rot: 0.02, aksen: "#2F6B57" });
    t(ctx, "soal yang sama persis untuk semua", 960, 410, 34, { weight: 700, color: C.tinta2, align: "center", a: ramp(l, tT, 0.5) });
  };
  S.b0_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "tidak menilai", 0.5), tT = at(b, "test tersembunyi", 2.5), tP = at(b, "pemain otomatis", 7);
    L.tulis(ctx, "bukan dari kesan", 960, 200, 60, l, tK, { align: "center", color: C.kapur2 });
    if (l > tK + 0.8) { ctx.save(); ctx.strokeStyle = C.pink; ctx.lineWidth = 6; const u = eio((l - tK - 0.8) / 0.4); ctx.beginPath(); ctx.moveTo(720, 180); ctx.lineTo(720 + 480 * u, 180); ctx.stroke(); ctx.restore(); }
    // amplop test tersembunyi
    const p = L.pop(l, tT); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(520, 560 + (1 - p.sp) * 30); ctx.rotate(-0.04);
      ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(-300 + 10, -170 + 12, 600, 340); ctx.fillStyle = C.kertas2; ctx.fillRect(-300, -170, 600, 340);
      ctx.strokeStyle = "rgba(0,0,0,0.15)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-300, -170); ctx.lineTo(0, 30); ctx.lineTo(300, -170); ctx.stroke();
      ctx.fillStyle = C.merah; ctx.beginPath(); ctx.arc(0, 30, 46, 0, Math.PI * 2); ctx.fill(); t(ctx, "8", 0, 46, 46, { weight: 900, color: "#FFF", align: "center" });
      t(ctx, "TEST TERSEMBUNYI", 0, 130, 36, { weight: 900, color: C.tinta, align: "center" }); ctx.restore(); }
    t(ctx, "tidak pernah dilihat model mana pun", 520, 820, 32, { weight: 700, color: C.kapur, align: "center", kapur: true, a: ramp(l, tT + 1, 0.5) });
    L.monitor(ctx, 1080, 400, 640, (x, y, w, h) => L.layarRek(ctx, "helium", 9, l - tP, x, y, w, h), { a: ramp(l, tP, 0.5) });
    t(ctx, "dimainkan pemain otomatis sampai kalah", 1400, 820, 32, { weight: 700, color: C.kapur, align: "center", kapur: true, a: ramp(l, tP + 0.8, 0.5) });
  };
  S.b0_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.judul(ctx, "Setelah menonton, kamu bisa:", l, 0.3, { y: 230, size: 66 });
    const t1 = at(b, "memilih model AI", 1.5), t2 = at(b, "tahu cara mengujinya", 5);
    L.kertas(ctx, 150, 330, 1620, 200, l, t1, (X, Y, w) => { L.gelas(ctx, "helium", 110, 160, 0.62, { nama: false }); L.gelas(ctx, "fable", 190, 160, 0.62, { nama: false });
      t(ctx, "memilih model AI yang tepat untuk pekerjaan programming", 300, 118, 48, { weight: 800, color: C.tinta, fit: w - 340 }); }, { aksen: M.helium.col });
    L.kertas(ctx, 150, 600, 1620, 200, l, t2, (X, Y, w) => { L.centang(ctx, 150, 100, 2, true, 99, 0, { col: "#2F8F5B" });
      t(ctx, "menguji sendiri hasil AI sebelum memercayainya", 300, 118, 48, { weight: 800, color: C.tinta, fit: w - 340 }); }, { aksen: C.hijau, rot: 0.006 });
  };
  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
