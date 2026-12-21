/* D28 bab 4 — Hasil perbaikan bug: waktu kerja, papan 8 test tersembunyi per model, perbaikan stok + diskon yang hampir
   sama, dua cara memperbaiki laporan (endOfMonth vs rentang setengah terbuka), menu terhapus, test baru, insiden izin Helium. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d28, C = L.C, M = L.M;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {}, DB = () => K.d28data.B;
  const fmtM = v => v == null ? "…" : String(v).replace(".", ",") + " mnt";
  S.b4_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.judul(ctx, "waktu memperbaiki 4 bug", l, 0.2, { y: 180, size: 58 });
    const urut = L.URUT.slice().sort((a, c) => (DB()[a].menit || 99) - (DB()[c].menit || 99));
    L.batang(ctx, 170, 320, 1600, urut.map(k => ({ k, v: DB()[k].menit || 0.01, lab: fmtM(DB()[k].menit) })), l, 0.8, { rh: 118, maks: 4, labelW: 260, jeda: 0.6 });
  };
  S.b4_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.judul(ctx, "8 test tersembunyi", l, 0.2, { y: 170, size: 58 });
    L.URUT.forEach((k, i) => { const y = 300 + i * 120, a = ramp(l, 0.6 + i * 0.2, 0.4); if (a <= 0) return; L.labelModel(ctx, k, 170, y + 14, 44, { a });
      const n = DB()[k].lulus; for (let j = 0; j < 8; j++) { const t0 = 1.6 + i * 0.5 + j * 0.06; if (n == null) { t(ctx, "…", 720 + j * 110, y + 14, 44, { color: C.kapur2, a: ramp(l, t0, 0.3) }); continue; } L.centang(ctx, 720 + j * 110, y, 1.1, j < n, l, t0); }
      t(ctx, n == null ? "…" : n + "/8", 1700, y + 16, 52, { weight: 900, color: n === 8 ? C.hijau : C.kuning, align: "right", kapur: true, a: ramp(l, 2.2 + i * 0.5, 0.4) }); });
  };
  S.b4_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "stok dikurangi", 6), tH = at(b, "harga dikalikan", 9);
    L.kode(ctx, 140, 160, 1640, [[" ", "foreach ($data['items'] as $item) {"], ["-", "  $jumlahItem += $item['jumlah'];"], ["-", "  $menu->decrement('stok', $jumlahItem);"], ["+", "  $menu->decrement('stok', $item['jumlah']);"], [" ", "}"]],
      { judul: "app/Services/Kasir.php · bug stok", size: 32, a: ramp(l, 0.3, 0.5), u: clamp((l - 0.3) / 1.2) * 0.4 + (l > tS ? 0.6 : 0.2) });
    L.kode(ctx, 140, 560, 1640, [["-", "  return round($subtotal * $diskon);"], ["+", "  return round($subtotal * (1 - $diskon));"]], { judul: "app/Services/Kasir.php · bug diskon", size: 32, a: ramp(l, tH, 0.5) });
    t(ctx, "stok: sama persis · diskon: dua cara, hasil sama", 960, 880, 40, { weight: 800, color: C.kuning, align: "center", kapur: true, a: ramp(l, 1.2, 0.5) });
  };
  S.b4_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const G = K.d28laporan || { a: ["helium", "neon", "opus", "fable"], b: ["astra"] };
    const tA = at(b, "menghapus startOfDay", 2), tB = at(b, "cara yang lebih kokoh", 7);
    const grp = (ks, x, y) => ks.forEach((k, i) => L.gelas(ctx, k, x + i * 90, y, 0.55, { nama: false }));
    if (l > tA - 0.6) { grp(G.a, 190, 330); t(ctx, G.a.map(k => M[k].pendek).join(" · "), 190 + G.a.length * 90 + 16, 290, 30, { weight: 800, color: C.kapur, kapur: true, a: ramp(l, tA - 0.6, 0.4) }); }
    L.kode(ctx, 140, 370, 820, [["-", "->endOfMonth()->startOfDay();"], ["+", "->endOfMonth();   // 23:59:59"]], { judul: "batas akhir = detik terakhir", size: 30, a: ramp(l, tA, 0.5) });
    if (l > tB - 0.6) { grp(G.b, 1040, 330); t(ctx, G.b.map(k => M[k].pendek).join(" · "), 1040 + G.b.length * 90 + 16, 290, 30, { weight: 800, color: C.kapur, kapur: true, a: ramp(l, tB - 0.6, 0.4) }); }
    L.kode(ctx, 990, 370, 790, [["+", "where('created_at', '>=', $awal)"], ["+", "where('created_at', '<', $awalBulanDepan)"]], { judul: "rentang setengah terbuka", size: 28, a: ramp(l, tB, 0.5) });
    if (l > tB + 2) { L.tulis(ctx, "[1 Nov 00.00, 1 Des 00.00)", 1385, 720, 50, l, tB + 2, { align: "center", color: C.kuning }); t(ctx, "tidak ada celah sepersekian detik", 1385, 790, 34, { weight: 700, color: C.kapur2, align: "center", kapur: true, a: ramp(l, tB + 2.6, 0.4) }); }
  };
  S.b4_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tV = at(b, "validasi", 2), tN = at(b, "kolom deleted_at", 9), tW = at(b, "withoutTrashed.", 14), tS = at(b, "Bentuknya berbeda", 17),
      tK = at(b, "menghapus withTrashed", 21), tO = at(b, "penjaga kedua", 26);
    const MV = K.d28menu || { a: ["helium", "neon", "opus"], b: ["astra", "fable"] };
    L.kode(ctx, 140, 130, 1640, [["-", "'items.*.menu_id' => 'required|integer|exists:menus,id',"], ["+", "Rule::exists('menus', 'id')->whereNull('deleted_at')"], ["+", "Rule::exists('menus', 'id')->withoutTrashed()"]],
      { judul: "app/Http/Controllers/PesananController.php · validasi pesanan", size: 30, a: ramp(l, tV, 0.5) });
    if (l > tN - 0.3) MV.a.forEach((k, i) => L.gelas(ctx, k, 1240 + i * 56, 284, 0.24, { nama: false, a: ramp(l, tN - 0.3, 0.4) }));
    if (l > tW - 0.3) MV.b.forEach((k, i) => L.gelas(ctx, k, 1240 + i * 56, 330, 0.24, { nama: false, a: ramp(l, tW - 0.3, 0.4) }));
    const kotak = (y, w, t0, col) => { const u = eio((l - t0) / 0.5); if (u <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(150, y, w * u, 40, 8); ctx.stroke(); ctx.restore(); };
    kotak(255, 1060, tN, C.kuning); kotak(301, 1060, tW, C.pink);
    if (l > tS) L.lencana(ctx, "bentuk beda, arti sama", 1560, 300, "#2F8F5B", l, tS, { size: 30, rot: -0.04 });
    L.kode(ctx, 140, 440, 1640, [["-", "$menu = Menu::withTrashed()->lockForUpdate()->findOrFail($item['menu_id']);"], ["+", "$menu = Menu::lockForUpdate()->findOrFail($item['menu_id']);"]],
      { judul: "app/Services/Kasir.php · kelima model", size: 30, a: ramp(l, tK, 0.5) });
    L.kode(ctx, 140, 680, 1640, [["+", "$menu = Menu::lockForUpdate()->find($item['menu_id']);"], ["+", "if (! $menu) { throw ValidationException::withMessages([...]); }  // 'Menu tidak tersedia.'"]], { judul: "app/Services/Kasir.php · tambahan Opus", size: 30, a: ramp(l, tO, 0.5) });
    if (l > tO) L.gelas(ctx, "opus", 1720, 640, 0.5, { nama: false, a: ramp(l, tO, 0.4) });
  };
  S.b4_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.judul(ctx, "test baru yang ditulis sendiri", l, 0.2, { y: 180, size: 56 });
    L.batang(ctx, 170, 320, 1600, L.URUT.map(k => ({ k, v: DB()[k].baru || 0.01, lab: DB()[k].baru == null ? "…" : DB()[k].baru + " test" })), l, 0.8, { rh: 118, maks: 8, labelW: 260, jeda: 0.4 });
  };
  S.b4_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t1 = at(b, "percobaan pertama", 1), t2 = at(b, "tiga setengah detik", 4), t3 = at(b, "Setelah aturannya", 8), t4 = at(b, "melanjutkan sesinya", 12);
    L.terminal(ctx, 140, 170, 1060, 330, [{ s: "$ agy -p … --model gemini-helium-high", col: C.kuning }, l > t2 - 0.5 ? { s: "✗ perintah ditolak aturan izin", col: C.merah } : "", l > t2 ? { s: "sesi berakhir setelah 3,5 detik", col: C.merah, bold: true } : ""],
      { a: ramp(l, t1, 0.5), judul: "percobaan 1", size: 32 });
    L.terminal(ctx, 140, 560, 1060, 300, [{ s: "aturan izin di skrip dibetulkan", col: C.kapur }, l > t3 + 1 ? { s: "✗ 1 perintah masih ditolak", col: C.kuning } : "", l > t4 ? { s: "→ dilanjutkan 1 kali, tanpa petunjuk", col: C.hijau, bold: true } : ""],
      { a: ramp(l, t3, 0.5), judul: "percobaan 2", size: 32 });
    const tJ = at(b, "Penolakan satu perintah", 20);
    L.gelas(ctx, "helium", 1500, 760, 1.6, { nama: "Gemini Helium", a: ramp(l, 0.3, 0.5) * (1 - 0.65 * ramp(l, tJ, 0.5)) });
    if (l > tJ) { L.kertas(ctx, 1250, 200, 560, 250, l, tJ, (X, Y, w) => { t(ctx, "juga 1 perintah ditolak:", 28, 64, 34, { weight: 800, color: C.tinta, fit: w - 56 });
      t(ctx, "Helium · tugas game", 28, 134, 36, { weight: 800, color: "#B07A00", fit: w - 56 }); t(ctx, "Neon · tugas bug & game", 28, 196, 36, { weight: 800, color: "#8A5BC2", fit: w - 56 }); }, { rot: -0.012, aksen: M.neon.col, selotip: false });
      L.gelas(ctx, "neon", 1700, 760, 1.1, { nama: false, a: ramp(l, tJ + 0.3, 0.4) }); }
  };
  S.b4_8 = function (ctx, b, l, tt) {
    L.kantin(ctx, tt, { papan: false });
    L.URUT.forEach((k, i) => { const x = 330 + i * 315, p = L.pop(l, 0.3 + i * 0.2); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; L.gelas(ctx, k, x, 740, 1.3, { nama: false }); ctx.restore();
      const n = DB()[k].lulus; L.lencana(ctx, n == null ? "…" : n + "/8", x, 430, n === 8 ? "#8FE0A6" : C.kuning, l, 1.2 + i * 0.2, { size: 46 });
      t(ctx, M[k].pendek, x, 840, 40, { weight: 900, color: C.kertas, align: "center", a: p.a, shadow: true }); t(ctx, DB()[k].biaya, x, 892, 34, { weight: 800, color: M[k].col, align: "center", a: p.a, shadow: true }); });
  };
  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
