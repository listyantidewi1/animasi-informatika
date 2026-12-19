/* D28 — angka hasil uji 19 Des 2026 (sumber: repo laravel-tiga-bahasa cabang claude/project-thread-y3qax9,
   uji-gratis/log/D28_* dan uji-gratis/d28/tersembunyi/HASIL.md). Dipakai bab 4, 6, 7. */
(function (g) {
  const K = g.Kiko;
  K.d28data = {
    // tugas B: menit, tes tersembunyi lulus, test baru, biaya (teks), setara USD
    B: {
      helium: { menit: 1.3, lulus: 8, baru: 4, biaya: "±1% kuota", usd: 0.19 },
      neon: { menit: 3.9, lulus: 8, baru: 4, biaya: "±0,3% kuota", usd: 0.80 },
      opus: { menit: 2.5, lulus: 8, baru: 5, biaya: "$0,51", usd: 0.51 },
      fable: { menit: 3.0, lulus: 8, baru: 8, biaya: "$1,30", usd: 1.30 },
      astra: { menit: 1.8, lulus: 8, baru: 4, biaya: "$0,50", usd: 0.50 }
    },
    E: {
      helium: { menit: 8, biaya: "<1% kuota", usd: 0.72, habis: false, laporan: true },
      neon: { menit: 16.1, biaya: "±1,6% kuota", usd: 1.87, habis: false, laporan: true },
      opus: { menit: 12.5, biaya: "$1,72", usd: 1.72, habis: false, laporan: true },
      fable: { menit: 9.3, biaya: "$3,31", usd: 3.31, habis: true, laporan: false },
      astra: { menit: 25, biaya: "$3,01", usd: 3.01, habis: true, laporan: false }
    }
  };
  K.d28uang = v => v == null ? "…" : "$" + v.toFixed(2).replace(".", ",");
})(typeof window !== "undefined" ? window : globalThis);
