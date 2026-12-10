/* D19 bab 9 — Panduan memilih model sesuai perangkat dan kebutuhan (hasil uji + panduan publik, ditandai sumbernya). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  S.b9_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); L.judul(ctx, "Model mana yang sebaiknya kamu pakai?", l, 0.2, { y: 220, size: 62 });
    L.kotak(ctx, 260, 400, 600, 260, "perangkat", "VRAM, RAM, internet", C.kuning, ramp(l, D.at(b, "perangkat"), 0.4), { size: 60 });
    L.t(ctx, "+", 960, 560, 90, { weight: 800, color: C.inkG, align: "center", a: ramp(l, D.at(b, "pekerjaan") - 0.3, 0.4) });
    L.kotak(ctx, 1060, 400, 600, 260, "pekerjaan", "chat, tugas kecil, agen coding", C.cloud, ramp(l, D.at(b, "pekerjaan"), 0.4), { size: 60 });
  };
  S.b9_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tN = D.at(b, "Namun, untuk agen");
    L.judul(ctx, "Laptop dengan VRAM 4 GB + model lokal", l, 0.1, { y: 200, size: 56 });
    L.butir(ctx, [{ s: "chat", at: D.at(b, "untuk chat") }, { s: "menjelaskan kode", at: D.at(b, "menjelaskan kode") }, { s: "menulis fungsi kecil", at: D.at(b, "menulis fungsi") },
      { s: "agen coding dengan banyak langkah", at: tN + 0.6, tanda: "✗", tebal: true, ket: "hasil uji kami: 0 dari 2 tugas selesai" }], 170, 340, 1560, l, { size: 48, lh: 120 });
  };
  S.b9_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const t16 = D.at(b, "enam belas gigabyte"), t24 = D.at(b, "dua puluh empat gigabyte"), tH = D.at(b, "Kartu grafis seperti");
    L.judul(ctx, "VRAM yang disarankan panduan publik", l, 0.1, { y: 200, size: 56 });
    [["4 GB", "laptop di video ini", "4B–9B: lambat, gagal sebagai agen (uji kami)", 4, C.merah, 0.3], ["16 GB", "model coding ±20-an miliar parameter", "", 16, C.kuning, t16], ["24 GB", "model 30B jenis mixture of experts", "", 24, C.ok, t24]].forEach(([v, s, k, n, col, t0], i) => {
      const u = ramp(l, t0 - 0.2, 0.6), y = 300 + i * 170; if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2);
      ctx.fillStyle = col; ctx.fillRect(130, y, 50 * n * eout(u), 110); L.t(ctx, v, 150, y + 72, 44, { mono: true, weight: 800, color: "#0A0A09" });
      L.t(ctx, s, 130 + 50 * n + 30, y + 52, 34, { weight: 700, color: C.inkG, fit: 1660 - 50 * n - 30 }); if (k) L.t(ctx, k, 130 + 50 * n + 30, y + 94, 26, { weight: 500, color: C.ink2G }); ctx.restore(); });
    L.lencana(ctx, "jauh lebih mahal dari laptop biasa", 1400, 770, C.kuning, l, tH, { size: 30 });
    L.sumber(ctx, "ringkasan beberapa panduan publik, Nov–Des 2026 (bukan uji kami)", ramp(l, 0.5, 0.4));
  };
  S.b9_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tN = D.at(b, "Namun, model-model"), tS = D.at(b, "hanya bisa");
    L.judul(ctx, "Model terbuka terbaik terus mengejar", l, 0.2, { y: 220, size: 58 });
    L.kotak(ctx, 160, 340, 700, 300, "ratusan GB", "ukuran model terbuka papan atas", C.merah, ramp(l, tN, 0.4), { size: 80 });
    L.panah(ctx, 880, 490, 1040, 490, C.inkG, ramp(l, tS - 0.3, 0.4));
    L.kotak(ctx, 1060, 340, 330, 300, "server ✓", null, C.ok, ramp(l, tS, 0.4), { size: 60 });
    L.kotak(ctx, 1450, 340, 330, 300, "laptop ✗", null, C.gagal, ramp(l, tS + 0.6, 0.4), { size: 60 });
    L.sumber(ctx, "papan peringkat SWE-bench Verified, Des 2026", ramp(l, 0.5, 0.4));
  };
  const persona = (ctx, b, l, judul, pilih, butir, col) => { L.judul(ctx, judul, l, 0.1, { y: 240, size: 54, kecil: "KALAU KAMU…", aksen: col });
    L.kotak(ctx, 130, 310, 1660, 150, pilih, null, col, ramp(l, 0.5, 0.4), { size: 52 }); L.butir(ctx, butir, 170, 560, 1560, l, { size: 40, lh: 100 }); };
  S.b9_5 = (ctx, b, l, t) => { L.latar(ctx, "gelap", t); persona(ctx, b, l, "pelajar dengan anggaran nol rupiah", "model gratis di cloud lewat OpenRouter", [{ s: "batas 50 request per hari", at: D.at(b, "ingat batas"), tanda: "!", col: C.kuning }, { s: "selalu periksa hasilnya (ingat video hitam)", at: D.at(b, "selalu periksa"), tanda: "!", col: C.kuning }], C.cloud); };
  S.b9_6 = (ctx, b, l, t) => { L.latar(ctx, "gelap", t); persona(ctx, b, l, "punya anggaran kecil", "model murah seperti GLM Flash", [{ s: "seluruh uji OpenRouter kami: ±0,22 USD", at: D.at(b, "Seluruh uji"), ket: "empat tugas, delapan sesi" }, { s: "< Rp4.000", at: D.at(b, "empat ribu"), tebal: true }], C.cloud); };
  S.b9_7 = (ctx, b, l, t) => { L.latar(ctx, "gelap", t); persona(ctx, b, l, "mengerjakan proyek sungguhan", "model papan atas seperti Claude", [{ s: "Haiku: tugas rutin", at: D.at(b, "Haiku cukup") }, { s: "Opus: tugas rumit yang perlu diperiksa teliti", at: D.at(b, "sedangkan Opus") }], C.claude); };
  S.b9_8 = (ctx, b, l, t) => { L.latar(ctx, "gelap", t); persona(ctx, b, l, "butuh data dan kode tetap di komputer", "model lokal", [{ s: "kartu grafis dengan VRAM besar", at: D.at(b, "siapkan kartu") }, { s: "tugas yang lebih kecil dan jelas", at: D.at(b, "pilih tugas") }], C.lokal); };
  S.b9_9 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); L.judul(ctx, "Uji dulu dengan tugas kecil dari proyekmu sendiri", l, 0.2, { y: 300, size: 58 });
    L.t(ctx, "benchmark orang lain ≠ hasil di komputermu", 130, 420, 44, { weight: 700, color: C.kuning, a: ramp(l, D.at(b, "Hasil benchmark"), 0.4) });
    L.salin("uji-claude-code-gratis", "uji-gratis/skrip/jalankan_peserta.ps1", ramp(l, 0.6, 0.4));
  };
  L.reg(9, S);
})(typeof window !== "undefined" ? window : globalThis);
