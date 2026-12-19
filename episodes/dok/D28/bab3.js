/* D28 bab 3 — Empat keluhan, empat bug: kertas keluhan ditempel di papan, lalu tiap bug dibedah dengan kode aslinya
   (jumlah berjalan, diskon terbalik, batas pukul 00.00, soft delete ikut diambil), 12 test hijau yang menipu, 8 test tersembunyi. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d28, C = L.C, M = L.M;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  const KELUHAN = ["stok gorengan berkurang 4", "Rp20.000 jadi Rp2.000", "30 November hilang", "mie ayam dihapus, masih bisa dipesan"];
  S.b3_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "SiKantin", 1), tL = at(b, "Laravel", 4), tB = at(b, "empat bug", 6), tK = at(b, "empat keluhan", 8.5);
    L.kertas(ctx, 150, 200, 560, 380, l, tS, (X, Y, w) => { ctx.fillStyle = "#2F6B57"; ctx.fillRect(0, 0, w, 90); t(ctx, "SiKantin", w / 2, 62, 48, { weight: 900, color: "#FFF", align: "center" });
      ["menu & stok", "pesanan + diskon pelajar", "laporan bulanan"].forEach((s, i) => t(ctx, "• " + s, 40, 160 + i * 56, 34, { weight: 700, color: C.tinta }));
      t(ctx, "Laravel · PHP · Pest", 40, 340, 30, { mono: true, weight: 700, color: C.tinta2, a: ramp(l, tL, 0.4) }); }, { rot: -0.02 });
    if (l > tB) { for (let i = 0; i < 4; i++) { const p = L.pop(l, tB + i * 0.2); if (p.a <= 0) continue; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(250 + i * 120, 680); ctx.scale(p.sp, p.sp);
      ctx.fillStyle = C.merah; ctx.beginPath(); ctx.ellipse(0, 0, 34, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = C.merah; ctx.lineWidth = 5; for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(-20, k * 14); ctx.lineTo(-46, k * 22); ctx.moveTo(20, k * 14); ctx.lineTo(46, k * 22); ctx.stroke(); } ctx.restore(); }
      t(ctx, "4 bug sengaja ditanam", 430, 790, 40, { weight: 900, color: C.merah, align: "center", kapur: true, a: ramp(l, tB + 0.6, 0.4) }); }
    KELUHAN.forEach((s, i) => L.kertas(ctx, 900 + (i % 2) * 450, 190 + Math.floor(i / 2) * 330, 400, 270, l, tK + i * 0.35, (X, Y, w) => {
      t(ctx, "Keluhan " + (i + 1), 30, 56, 30, { weight: 800, color: C.merah }); L.para(ctx, "“" + s + "”", 30, 120, 36, w - 60, { weight: 800, color: C.tinta, lh: 1.2 }); },
      { rot: [-0.03, 0.02, 0.015, -0.02][i], fill: ["#FFF3B0", "#FFD9E2", "#D9F2FF", "#E0F7E6"][i] }));
    t(ctx, "tanpa menunjuk baris kode mana pun", 1350, 880, 32, { weight: 700, color: C.kapur2, align: "center", a: ramp(l, tK + 2, 0.4) });
  };
  S.b3_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "Dito memesan", 1), tE = at(b, "Stok es teh berkurang tiga", 4), tG = at(b, "stok gorengan berkurang empat", 6), tP = at(b, "Penyebabnya", 8.5), tB = at(b, "baris gorengan", 13);
    L.kertas(ctx, 140, 160, 520, 270, l, tD, (X, Y, w) => { t(ctx, "Pesanan Dito", 30, 58, 34, { weight: 900, color: C.tinta }); t(ctx, "3 × es teh", 30, 130, 40, { weight: 800, color: C.tinta }); t(ctx, "1 × gorengan", 30, 200, 40, { weight: 800, color: C.tinta }); }, { rot: -0.02, fill: "#FFF3B0" });
    const kode = [[" ", "foreach ($data['items'] as $item) {"], [" ", "  $menu = Menu::...->findOrFail(...);"], [" ", "  $jumlahItem += $item['jumlah'];"], [" ", "  $menu->decrement('stok', $jumlahItem);"], [" ", "}"]];
    L.kode(ctx, 760, 160, 1020, kode, { judul: "app/Services/Kasir.php", size: 30, a: ramp(l, tP, 0.5), sorot: l > tP + 1 ? [2, 3] : null });
    // tabel jalannya loop
    const rows = [["es teh", "3", "3", "−3", true], ["gorengan", "1", "3 + 1 = 4", "−4", false]];
    t(ctx, "baris", 180, 560, 30, { weight: 700, color: C.kapur2, a: ramp(l, tE, 0.4) }); t(ctx, "dibeli", 520, 560, 30, { weight: 700, color: C.kapur2, a: ramp(l, tE, 0.4) });
    t(ctx, "$jumlahItem", 760, 560, 30, { mono: true, weight: 700, color: C.kapur2, a: ramp(l, tE, 0.4) }); t(ctx, "stok", 1260, 560, 30, { weight: 700, color: C.kapur2, a: ramp(l, tE, 0.4) });
    rows.forEach(([n, beli, j, st, ok], i) => { const t0 = i === 0 ? tE : Math.max(tG, tB - 0.6); if (l < t0) return; const y = 650 + i * 110, a = ramp(l, t0, 0.4);
      t(ctx, n, 180, y, 46, { weight: 900, color: C.kapur, kapur: true, a }); t(ctx, beli, 560, y, 46, { weight: 900, color: C.kapur, kapur: true, a, align: "center" });
      t(ctx, j, 760, y, 46, { mono: true, weight: 800, color: ok ? C.kapur : C.kuning, kapur: true, a }); t(ctx, st, 1260, y, 50, { weight: 900, color: ok ? C.hijau : C.merah, kapur: true, a });
      L.centang(ctx, 1450, y - 16, 1.1, ok, l, t0 + 0.4); });
  };
  S.b3_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "Sinta", 1), tT = at(b, "hanya dua ribu", 7), tF = at(b, "Fungsi diskon", 9), tB = at(b, "bukan harga setelah dipotong", 12);
    L.kertas(ctx, 140, 170, 560, 300, l, tS, (X, Y, w) => { t(ctx, "Struk Sinta · pelajar", 30, 58, 32, { weight: 900, color: C.tinta }); t(ctx, "Pesanan   Rp20.000", 30, 130, 38, { mono: true, weight: 700, color: C.tinta });
      t(ctx, "Diskon    10%", 30, 190, 38, { mono: true, weight: 700, color: C.tinta }); if (l > tT) t(ctx, "Total     Rp2.000", 30, 260, 40, { mono: true, weight: 900, color: "#C0392B" }); }, { rot: -0.02, fill: "#FFD9E2" });
    L.kode(ctx, 780, 170, 1000, [[" ", "public function potongDiskonPelajar(int $subtotal): int {"], [" ", "  $diskon = config('kantin.diskon_pelajar'); // 0.1"], [" ", "  return round($subtotal * $diskon);"], [" ", "}"]],
      { judul: "app/Services/Kasir.php", size: 28, a: ramp(l, tF, 0.5), sorot: l > tF + 1 ? 2 : null });
    if (l > tF + 1.5) { L.tulis(ctx, "20.000 × 0,1 = 2.000", 520, 640, 64, l, tF + 1.5, { align: "center", color: C.merah });
      t(ctx, "= besarnya potongan", 520, 720, 40, { weight: 800, color: C.merah, align: "center", kapur: true, a: ramp(l, tF + 2.3, 0.4) }); }
    if (l > tB) { L.tulis(ctx, "20.000 × 0,9 = 18.000", 1400, 640, 64, l, tB, { align: "center", color: C.hijau });
      t(ctx, "= harga setelah dipotong", 1400, 720, 40, { weight: 800, color: C.hijau, align: "center", kapur: true, a: ramp(l, tB + 0.8, 0.4) }); }
  };
  S.b3_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tL = at(b, "laporan bulan November", 1), tA = at(b, "pukul nol nol", 5.5), tX = at(b, "semua transaksi", 8);
    L.kode(ctx, 140, 150, 1640, [[" ", "$awal  = Carbon::createFromFormat('Y-m', $bulan)->startOfMonth();"], [" ", "$akhir = $awal->copy()->endOfMonth()->startOfDay();   // 30 Nov 00:00:00"], [" ", "Pesanan::whereBetween('created_at', [$awal, $akhir])"]],
      { judul: "app/Http/Controllers/LaporanController.php", size: 30, a: ramp(l, tL, 0.5), sorot: l > tA ? 1 : null });
    // garis waktu 29-30 Nov
    const x0 = 180, x1 = 1740, y = 680, u = ramp(l, tL + 0.8, 0.8); if (u <= 0) return;
    ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = C.kapur; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    [["29 Nov", 0], ["30 Nov 00.00", 0.42], ["1 Des 00.00", 0.96]].forEach(([s, f]) => { const x = lerp(x0, x1, f); ctx.beginPath(); ctx.moveTo(x, y - 22); ctx.lineTo(x, y + 22); ctx.stroke(); t(ctx, s, x, y + 70, 34, { weight: 800, color: C.kapur, align: "center", kapur: true }); });
    ctx.restore();
    const xs = [0.1, 0.22, 0.33, 0.5, 0.6, 0.71, 0.83, 0.9], cut = lerp(x0, x1, 0.42);
    xs.forEach((f, i) => { const x = lerp(x0, x1, f), luar = f > 0.42, p = L.pop(l, tL + 1 + i * 0.12); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a * (luar && l > tX ? 0.35 : 1);
      ctx.fillStyle = luar && l > tX ? C.merah : C.kuning; ctx.beginPath(); ctx.arc(x, y - 60 - (i % 2) * 40, 18, 0, Math.PI * 2); ctx.fill(); ctx.restore(); });
    if (l > tA) { ctx.save(); ctx.strokeStyle = C.pink; ctx.lineWidth = 6; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(cut, 430); ctx.lineTo(cut, 760); ctx.stroke(); ctx.restore();
      t(ctx, "batas akhir laporan", cut, 410, 34, { weight: 800, color: C.pink, align: "center", kapur: true, a: ramp(l, tA, 0.4) }); }
    if (l > tX) t(ctx, "seluruh transaksi 30 November terlewat", lerp(cut, x1, 0.5), 860, 40, { weight: 900, color: C.merah, align: "center", kapur: true, a: ramp(l, tX, 0.4) });
  };
  S.b3_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tM = at(b, "mie ayam", 1), tS = at(b, "soft delete", 5), tK = at(b, "kode kasir", 9);
    L.kertas(ctx, 170, 200, 560, 380, l, tM, (X, Y, w, h) => { t(ctx, "Mie Ayam", w / 2, 110, 60, { weight: 900, color: C.tinta, align: "center" }); t(ctx, "bahannya habis", w / 2, 180, 40, { weight: 700, color: C.tinta2, align: "center" });
      if (l > tS) { ctx.save(); ctx.translate(w / 2, 280); ctx.rotate(-0.12); ctx.globalAlpha *= ramp(l, tS, 0.3); ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.strokeRect(-200, -50, 400, 90);
        t(ctx, "deleted_at: 18 Des", 0, 12, 36, { mono: true, weight: 800, color: C.merah, align: "center" }); ctx.restore(); } }, { rot: -0.02 });
    t(ctx, "soft delete = hanya ditandai, datanya masih ada", 450, 700, 32, { weight: 800, color: C.kapur, align: "center", kapur: true, a: ramp(l, tS + 0.8, 0.4) });
    L.kode(ctx, 860, 200, 920, [[" ", "foreach ($data['items'] as $item) {"], [" ", "  $menu = Menu::withTrashed()"], [" ", "      ->lockForUpdate()"], [" ", "      ->findOrFail($item['menu_id']);"]],
      { judul: "app/Services/Kasir.php", size: 30, a: ramp(l, tK, 0.5), sorot: l > tK + 0.8 ? 1 : null });
    if (l > tK + 1.2) t(ctx, "withTrashed() = ikut ambil yang sudah ditandai terhapus", 1320, 620, 34, { weight: 800, color: C.pink, align: "center", kapur: true, a: ramp(l, tK + 1.2, 0.4) });
  };
  S.b3_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "dua belas test", 2), tJ = at(b, "Inilah jebakan", 6), tH = at(b, "test yang hijau", 9);
    L.terminal(ctx, 160, 160, 900, 640, [{ s: "$ php artisan test", col: C.kuning }, ""].concat(["MenuTest", "PesananTest", "LaporanTest"].map(s => ({ s: "PASS  Tests\\Feature\\" + s, col: C.hijau }))).concat(["", { s: "Tests:  12 passed", col: C.hijau, bold: true }]), { a: ramp(l, tD, 0.5), judul: "SiKantin (dengan 4 bug)", size: 32 });
    for (let i = 0; i < 12; i++) L.centang(ctx, 1200 + (i % 4) * 140, 260 + Math.floor(i / 4) * 130, 1.1, true, l, tD + 0.5 + i * 0.08);
    if (l > tJ) { L.lencana(ctx, "4 bug masih ada", 1410, 700, C.merah, l, tJ, { size: 40, ink: "#FFF", rot: -0.03 }); }
    if (l > tH) L.tulis(ctx, "hijau ≠ benar", 1410, 840, 64, l, tH, { align: "center", color: C.kuning });
  };
  S.b3_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "delapan test tersembunyi", 1), tT = at(b, "Tujuh test", 3), tS = at(b, "satu test menjaga", 6), tA = at(b, "Pada kode asli", 11);
    L.judul(ctx, "8 test tersembunyi", l, tD, { y: 190, size: 64 });
    const lab = ["stok 1", "stok 2", "diskon 1", "diskon 2", "laporan 1", "laporan 2", "menu terhapus", "riwayat lama (penjaga)"];
    lab.forEach((s, i) => { const x = 200 + (i % 4) * 400, y = 330 + Math.floor(i / 4) * 260, t0 = i < 7 ? tT + i * 0.15 : tS; const p = L.pop(l, t0); if (p.a <= 0) return;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = "rgba(10,22,19,0.75)"; ctx.beginPath(); ctx.roundRect(x, y, 360, 200, 16); ctx.fill(); ctx.strokeStyle = i < 7 ? C.garis : C.biru; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
      t(ctx, s, x + 180, y + 60, 32, { weight: 800, color: i < 7 ? C.kapur : C.biru, align: "center", a: p.a, fit: 330 });
      if (l > tA) L.centang(ctx, x + 180, y + 135, 1.3, i === 7, l, tA + 0.5 + i * 0.15); });
    if (l > tA + 1.8) t(ctx, "kode asli: 7 dari 8 gagal", 960, 880, 50, { weight: 900, color: C.merah, align: "center", kapur: true, a: ramp(l, tA + 1.8, 0.4) });
  };
  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
