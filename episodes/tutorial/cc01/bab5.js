/* CC01 bab 5 — plan mode: prompt 2 (website Warung Bu Tini), cara menulis prompt yang jelas, Claude hanya membaca dan
   menyusun rencana, membaca rencana sebelum menyetujui. Rekaman laptop "utama" (tanda b5_plan, b5_p2, b6_setuju). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.cc, C = L.C, L19 = K.d19;
  const { clamp, lerp } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  S.b5_1 = L.adegan({ m0: "b5_plan", m1: "b5_p2", g1: 25, mulai: "Shift dan Tab", tuts: [[["Shift", "Tab"], "Shift dan Tab"]],
    sorot: [[/plan mode on/i, "plan mode on.", null]], prompt: ["Prompt 2", L.PR[2], "prompt kedua.", 170, 560, 1360, 24],
    catatan: [["Prompt panjang: jeda video, salin dari GitHub", "silakan jeda", "#FFE1C7"]], belum: "plan mode + prompt 2 (rekaman laptop)" });
  S.b5_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const bag = [["untuk siapa", "untuk siapa", /Warung Bu Tini, warung nasi rumahan di dekat sekolah/], ["apa isinya", "apa saja isinya", /Isinya:/],
      ["teknologinya", "teknologi yang dipakai", /HTML, CSS, dan JavaScript biasa/], ["nama file", "nama file-nya", /index\.html, style\.css, dan script\.js/], ["syaratnya", "rapi di layar HP", /rapi di layar HP/]];
    const h = L.kartuPrompt(ctx, "Prompt 2", L.PR[2], 200, 170, 1180, { size: 29 });
    bag.forEach(([s, fr, re], i) => { const t0 = at(b, fr, 3 + i * 2.5); L.catatan(ctx, `${i + 1}. ${s}`, 1460, 190 + i * 140, { a: ramp(l, t0, 0.4), w: 300, size: 30, warna: ["#FFF3B0", "#D8F0DF", "#DCE8F7", "#FFE1C7", "#F3D9F2"][i] }); });
    L.catatan(ctx, "Makin jelas permintaanmu, makin sedikit yang ditebak Claude.", 200, 200 + h + 30, { a: ramp(l, at(b, "Semakin jelas", 15), 0.5), w: 900, size: 32 });
  };
  S.b5_3 = L.adegan({ m0: "b5_p2", m1: "b6_setuju", dari: /esc to interrupt/i, g0: -0.5, mulai: null, lama: 0, belum: "Claude memeriksa folder (rekaman laptop)",
    catatan: [["plan mode: hanya membaca, belum ada file dibuat", "Belum ada", "#DCE8F7"]] });
  S.b5_4 = L.adegan({ m0: "b6_setuju", m1: "b6_setuju", g0: -2, belum: "rencana Claude (rekaman laptop)", catatan: [["Rencana: struktur, menu, warna, tombol WhatsApp", "Rencananya", null]] });
  S.b5_5 = L.adegan({ m0: "b6_setuju", m1: "b6_setuju", g0: -0.5, belum: "pilihan menyetujui rencana (rekaman laptop)",
    sorot: [[/keep planning/i, "terus merencanakan", "rgba(120,190,255,0.6)"]],
    catatan: [["Baca dulu rencananya!", "Bacalah rencana", "#FFD9CF"], ["Tidak sesuai? pilih terus merencanakan, tulis koreksi", "terus merencanakan", null], ["Mengubah rencana jauh lebih murah daripada mengubah kode", "jauh lebih murah", "#D8F0DF"]] });
  // b5_3/b5_4 memakai lama otomatis; adegan rencana panjang digulir mengikuti rekaman
  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
