/* CC01 bab 5 — plan mode: prompt 2 (website Warung Bu Tini), cara menulis prompt yang jelas, Claude hanya membaca dan
   menyusun rencana, membaca rencana sebelum menyetujui. Rekaman laptop "utama" (tanda b5_plan, b5_p2, b6_setuju). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.cc, C = L.C, L19 = K.d19;
  const { clamp, lerp } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {}, KX = 1565;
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
  // waktu rekaman (detik): 160.8 prompt 2 terkirim, 185.6 "Updated plan", 189.9 dialog "Ready to code?" (bertahan sampai 201.0),
  // 201.1 rencana tercetak utuh (tabel menu, cara mengecek) setelah disetujui
  S.b5_3 = L.adegan({ m0: 160.6, m1: 190.2, belum: "Claude menyusun rencana (rekaman laptop)",
    sorot: [[/Ready to code\?/, "Ready to code?", null]],
    catatan: [["plan mode: hanya berpikir dan menyusun rencana, belum ada file dibuat", "Belum ada", "#DCE8F7"]] });
  S.b5_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = L.layar("utama"), tM = at(b, "enam menu contoh", 6), tC = at(b, "cara mengecek", 14), ct = l < tM - 0.3 ? 190.2 : 201.3;
    const T = L.term(ctx, Ld, ct, { w: 1360, tt });
    if (Ld) { if (l < tM - 0.3) { L.stabiloBaris(ctx, T, Ld, ct, /^\s*Konteks/, ramp(l, at(b, "latar belakang", 2), 0.4), { n: 20 }); L.stabiloBaris(ctx, T, Ld, ct, /File yang dibuat/, ramp(l, at(b, "tiga file", 4), 0.4), { n: 60 }); }
      else { L.stabiloBaris(ctx, T, Ld, ct, /Nomor WA: 62/, ramp(l, at(b, "alamat dan nomor", 9), 0.4), { n: 50 }); L.stabiloBaris(ctx, T, Ld, ct, /\/\/ GANTI/, ramp(l, at(b, "tanda GANTI", 11), 0.4), { n: 60 });
        L.stabiloBaris(ctx, T, Ld, ct, /Cara mengecek hasilnya/, ramp(l, tC, 0.4), { n: 30 }); } }
    L.catatan(ctx, "Rencana dalam Bahasa Indonesia", KX - 40, 200, { a: ramp(l, 0.5, 0.5), w: 320, size: 27 });
    L.catatan(ctx, "konteks · 3 file · 6 menu contoh · data sementara // GANTI · cara mengecek", KX - 40, 400, { a: ramp(l, tM, 0.5), w: 320, size: 24, warna: "#D8F0DF" });
    if (l > tM - 0.3) L.catatan(ctx, "(bagian bawah rencana)", KX - 40, 700, { a: ramp(l, tM, 0.5), w: 320, size: 22, warna: "#EEE" });
  };
  S.b5_5 = L.adegan({ m0: 190.2, m1: 190.3, belum: "pilihan menyetujui rencana (rekaman laptop)",
    sorot: [[/3\. Tell Claude what to change/, "nomor tiga", "rgba(255,150,130,0.6)"]],
    catatan: [["Baca dulu rencananya!", "Bacalah rencana", "#FFD9CF"], ["Tidak sesuai? pilih 3, Tell Claude what to change, lalu tulis koreksi", "nomor tiga", null], ["Mengubah rencana jauh lebih murah daripada mengubah kode", "jauh lebih murah", "#D8F0DF"]] });
  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
