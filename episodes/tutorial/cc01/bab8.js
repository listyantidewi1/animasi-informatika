/* CC01 bab 8 — jangan langsung percaya hasil AI: uji sendiri hal-hal aneh, minta Claude memeriksa script.js dengan pertanyaan
   spesifik (prompt 5), temuan dan perbaikannya (rekaman), lalu uji ulang sendiri. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.cc, C = L.C, L19 = K.d19;
  const { clamp, lerp } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  S.b8_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tT = at(b, "terlihat bekerja belum tentu benar.", 4), tU = at(b, "mengujinya.", 10);
    L.web(ctx, "web_t2", 260, 140, 1000, 760, { a: ramp(l, 0.1, 0.5) });
    t(ctx, "terlihat bekerja", 1300, 380, 46, { weight: 800, color: C.hijau, a: ramp(l, tT - 1, 0.4) });
    t(ctx, "≠ benar", 1300, 460, 64, { weight: 900, color: C.merah, a: ramp(l, tT, 0.4) });
    L.lingkar(ctx, 1450, 440, 230, 110, ramp(l, tT + 0.5, 0.6));
    L.catatan(ctx, "Uji dulu sebelum dipakai pembeli sungguhan.", 1300, 620, { a: ramp(l, tU - 0.5, 0.5), w: 440, size: 30, warna: "#FFD9CF" });
  };
  S.b8_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "menekan tombol kurang", 5), tT = at(b, "menambah lalu mengurangi", 8.5);
    t(ctx, "Coba hal-hal yang aneh", 300, 220, 54, { weight: 800 });
    L.webHp(ctx, "web_t2_hp", 1500, 560, 860, { a: ramp(l, 0.3, 0.5), rot: -0.02 });
    [["Tekan Kurang berkali-kali", tK, "− − − − −"], ["Tambah lalu kurangi sampai habis", tT, "+ + − − → 0 ?"]].forEach(([s, t0, k], i) => {
      const p = L19.pop(l, t0 - 0.2); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(300, 360 + i * 240);
      t(ctx, `${i + 1}. ${s}`, 0, 0, 44, { weight: 700 }); t(ctx, k, 40, 90, 52, { mono: true, weight: 800, color: C.jingga }); ctx.restore(); });
  };
  S.b8_3 = L.adegan({ m0: "b8_p5", lama: 6, mulai: "Ketik prompt kelima.", prompt: ["Prompt 5", L.PR[5], "prompt kelima.", 170, 560, 1360, 28],
    catatan: [["Pertanyaan yang spesifik → jawaban yang bisa dicek", "spesifik", null]], belum: "prompt 5 (rekaman laptop)" });
  // rekaman: 409.7 prompt 5 terkirim; 420.0 Claude menulis uji baru (Uji 1-3) dan minta izin; 433.2 tabel hasil, semua ✔
  S.b8_4 = L.adegan({ m0: 409.5, m1: 421.5, belum: "Claude menulis uji (rekaman laptop)",
    sorot: [[/Uji 1: tambah menu yang sama/, "Nasi Rendang tiga kali", null], [/Uji 2: klik Kurang/, "lima kali", "rgba(255,150,130,0.6)"], [/Uji 3: campuran/, "mencampur", "rgba(120,190,255,0.6)"]],
    catatan: [["Claude menulis uji baru dengan halaman tiruan", "uji baru", null]] });
  S.b8_5 = L.adegan({ m0: 433.3, m1: 433.4, belum: "hasil uji (rekaman laptop)",
    sorot: [[/Tetap 0, tidak minus/, "tidak pernah minus,", "rgba(120,220,150,0.6)"], [/Uji ini memakai halaman tiruan/, "perhatikan kalimat", null]],
    catatan: [["Semua lolos ✔ → tidak ada yang diperbaiki", "semuanya lolos.", "#D8F0DF"], ["Halaman tiruan ≠ browser sungguhan", "perhatikan kalimat", "#FFD9CF"]] });
  S.b8_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "bisa keliru,", 2), tY = at(b, "terlalu yakin.", 5), tC = at(b, "coba lagi sendiri", 11);
    t(ctx, "Claude bisa keliru.", 300, 300, 72, { weight: 900, color: C.merah, a: ramp(l, tK - 0.3, 0.4) });
    t(ctx, "Claude juga bisa terlalu yakin.", 300, 420, 60, { weight: 800, a: ramp(l, tY - 0.3, 0.4) });
    L.garisBawah(ctx, 300, 1180, 450, ramp(l, tY + 0.5, 0.6));
    L.catatan(ctx, "Ada temuan atau tidak: tetap coba sendiri di browser (F5) ✓", 300, 560, { a: ramp(l, tC - 0.5, 0.5), w: 900, size: 40, warna: "#D8F0DF" });
    L.webHp(ctx, "web_akhir_hp", 1550, 560, 820, { a: ramp(l, tC, 0.6), rot: 0.03 });
  };
  L.reg(8, S);
})(typeof window !== "undefined" ? window : globalThis);
