/* D40 bab 3 — Malam Natal di Google: laporan 8-K ke SEC, lingkungan uji 24-25 Des, berdiri sendiri, kredensial karyawan,
   kode Gemini 4 Hydrogen/Carbon, tiga pernyataan, bobot belum jelas, analogi restoran, ahli Reuters, distilasi vs salin langsung. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d40, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const TAU = Math.PI * 2;
  const S = {};
  function dok(ctx, x, y, w, h, judul, baris, l, t0, o = {}) { L.anot(ctx, x, y, w, h, l, t0, (ww, hh) => { ctx.fillStyle = C.kertas; ctx.fillRect(18, 18, ww - 36, hh - 36);
      t(ctx, judul, 44, 80, o.size || 40, { weight: 900, color: C.tinta, fit: ww - 90 });
      baris.forEach((s, i) => { if (s) t(ctx, s, 44, 136 + i * 44, 28, { weight: 600, color: "#3B5578", fit: ww - 90 }); else { ctx.fillStyle = "#B9C8DC"; ctx.fillRect(44, 118 + i * 44, ww * (0.5 + 0.3 * ((i * 7) % 3) / 2), 12); } }); }, o); }
  function kotak(ctx, x, y, s, label, col, a) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = "#2A1C12"; ctx.strokeStyle = col; ctx.lineWidth = 5;
    ctx.fillRect(-70, -50, 140, 100); ctx.strokeRect(-70, -50, 140, 100); ctx.beginPath(); ctx.moveTo(-70, -10); ctx.lineTo(70, -10); ctx.stroke(); t(ctx, label, 0, 30, 24, { mono: true, weight: 800, align: "center", color: col, fit: 130 }); ctx.restore(); }
  S.b3_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t29 = at(b, "dua puluh sembilan", 2), tA = at(b, "Alphabet", 4), tS = at(b, "SEC", 9);
    L.kepala(ctx, "Sekarang kita pindah ke Google", l, 0.1);
    L.tanggal(ctx, 190, 330, "29", "DES", l, t29 - 0.2, { ket: "laporan resmi" });
    dok(ctx, 520, 290, 560, 480, "Formulir 8-K", ["Alphabet Inc.", "Item 1.05", "Insiden keamanan siber", "", "", ""], l, tA - 0.2);
    L.anot(ctx, 1240, 380, 540, 220, l, tS - 0.3, (w, h) => { t(ctx, "SEC", w / 2, 110, 80, { weight: 900, align: "center", color: C.lampu }); t(ctx, "regulator pasar modal Amerika", w / 2, 170, 28, { weight: 700, align: "center", color: C.garis2 }); });
    L.sumber(ctx, "Alphabet, laporan 8-K ke SEC, 29 Des 2026", ramp(l, tA, 0.5));
  };
  S.b3_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tT = at(b, "dua puluh empat", 2), tM = at(b, "lingkungan uji", 5.5), tG = at(b, "Gemini", 8);
    L.tanggal(ctx, 190, 300, "24", "DES", l, tT - 0.2, { w: 150, h: 170 }); L.tanggal(ctx, 370, 300, "25", "DES", l, tT + 0.2, { w: 150, h: 170 });
    L.ruang(ctx, 740, 260, 1040, 520, ["LINGKUNGAN UJI DI CLOUD", ""], { lampu: 0.35, size: 38, labelY: 60, a: ramp(l, tM - 0.4, 0.5) });
    for (let i = 0; i < 4; i++) L.server(ctx, 880 + i * 250, 560, 0.95, tt, { a: ramp(l, tG - 0.3 + i * 0.15, 0.4), label: i < 2 ? "Gemini" : "" });
    L.agen(ctx, 360, 640, 0.9, tt, { a: ramp(l, tM, 0.5) });
    L.jejak(ctx, [[430, 640], [740, 640]], ramp(l, tM + 0.5, 0.8), { col: C.merah, tt });
  };
  S.b3_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "salinan sistem", 2), tP = at(b, "pengguna sungguhan", 6), tB = at(b, "berdiri sendiri", 10);
    L.kepala(ctx, "Apa itu lingkungan uji?", l, 0.1);
    L.ruang(ctx, 200, 320, 620, 400, ["LINGKUNGAN UJI", "tempat mencoba"], { lampu: 0.3, size: 38, labelY: 80, a: ramp(l, tS - 0.3, 0.5) });
    L.ruang(ctx, 1100, 320, 620, 400, ["SISTEM UTAMA", "dipakai pengguna sungguhan"], { lampu: 1, size: 38, labelY: 80, a: ramp(l, tP - 0.5, 0.5) });
    L.server(ctx, 510, 590, 0.8, tt, { a: ramp(l, tS, 0.5) }); for (let i = 0; i < 3; i++) L.server(ctx, 1270 + i * 140, 590, 0.75, tt, { a: ramp(l, tP - 0.3, 0.5) });
    // tembok pemisah
    const u = ramp(l, tB - 0.3, 0.6); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = C.garis2; for (let y = 300; y < 740; y += 36) ctx.fillRect(950 - (y / 36 % 2) * 10, y, 20 + 20 * ((y / 36) % 2), 30);
      t(ctx, "terpisah", 960, 285, 32, { weight: 800, align: "center", color: C.lampu }); ctx.restore(); }
  };
  S.b3_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "kredensial", 1.5), tS = at(b, "menyalin kode", 7), tH0 = at(b, "Hydrogen", 9.5), tH = Math.min(tH0, tS + 0.3), tC = Math.min(at(b, "Carbon", 11), tS + 1.0);
    L.kepala(ctx, "Masuk dengan data login karyawan", l, 0.1);
    L.anot(ctx, 170, 300, 460, 300, l, tK - 0.2, (w, h) => { ctx.fillStyle = C.kertas; ctx.fillRect(24, 24, w - 48, h - 48); ctx.fillStyle = "#9AB0CC"; ctx.fillRect(50, 60, 110, 140);
      t(ctx, "KARYAWAN", 190, 90, 30, { weight: 900, color: C.tinta }); for (let i = 0; i < 3; i++) { ctx.fillStyle = "#B9C8DC"; ctx.fillRect(190, 118 + i * 30, 180 - i * 30, 12); }
      t(ctx, "kredensial = data login", w / 2, 240, 26, { weight: 700, align: "center", color: C.tinta }); });
    L.agen(ctx, 800, 480, 1.0, tt, { a: ramp(l, tK + 0.5, 0.5) });
    L.server(ctx, 1150, 470, 1.1, tt, { a: ramp(l, tS - 1, 0.5) });
    kotak(ctx, lerp(1150, 1420, ramp(l, tH, 0.8)), lerp(470, 390, ramp(l, tH, 0.8)), 1.3, "Hydrogen", C.lampu, ramp(l, tH - 0.2, 0.3));
    kotak(ctx, lerp(1150, 1620, ramp(l, tC, 0.8)), lerp(470, 560, ramp(l, tC, 0.8)), 1.3, "Carbon", C.lampu, ramp(l, tC - 0.2, 0.3));
    t(ctx, "kode Gemini 4", 1520, 720, 36, { weight: 800, align: "center", color: C.lampu, a: ramp(l, tH, 0.5) });
  };
  S.b3_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t1 = at(b, "diubah", 3), t2 = at(b, "orang dalam", 6), t3 = at(b, "data pelanggan", 8.5);
    L.kepala(ctx, "Kata Google", l, 0.1);
    const B = [["Model tidak diubah", t1], ["Tidak ada keterlibatan orang dalam", t2], ["Tidak ada akses ke data pelanggan, pengguna, atau data pelatihan", t3]];
    B.forEach(([s, t0], i) => L.anot(ctx, 200, 290 + i * 160, 1400, 130, l, t0 - 0.3, (w, h) => { L.centang(ctx, 70, 66, 30, ramp(l, t0, 0.5)); t(ctx, s, 130, 80, 40, { weight: 800, fit: w - 160 }); }, { aksen: C.hijau }));
  };
  S.b3_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "bobot", 4);
    L.anot(ctx, 460, 300, 1000, 380, l, 0.3, (w, h) => { t(ctx, "Yang belum dijelaskan:", w / 2, 100, 44, { weight: 800, align: "center", color: C.garis2 });
      t(ctx, "Apakah bobot model", w / 2, 210, 64, { weight: 900, align: "center", color: C.lampu, a: ramp(l, tB - 0.5, 0.5) }); t(ctx, "ikut tersalin?", w / 2, 290, 64, { weight: 900, align: "center", color: C.lampu, a: ramp(l, tB - 0.3, 0.5) }); }, { aksen: C.jingga });
    t(ctx, "?", 1620, 520, 200, { weight: 900, align: "center", color: D.hexA(C.lampu, 0.35 + 0.15 * Math.sin(tt * 2)), a: ramp(l, tB, 0.5) });
  };
  S.b3_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tR = at(b, "restoran", 3.5), tK = at(b, "Kode adalah dapur", 5), tB = at(b, "bobot model", 8), tM = at(b, "miliaran angka", 11);
    L.kepala(ctx, "Bayangkan sebuah restoran", l, tR - 0.5);
    // dapur
    L.ruang(ctx, 180, 300, 700, 440, ["KODE", "= dapur dan cara kerjanya"], { lampu: 0.7, size: 40, labelY: 60, a: ramp(l, tK - 0.3, 0.5) });
    const ua = ramp(l, tK, 0.5); if (ua > 0) { ctx.save(); ctx.globalAlpha *= ua; ctx.strokeStyle = C.garis; ctx.lineWidth = 5; ctx.strokeRect(300, 560, 460, 100);
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(380 + i * 150, 540, 36, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(380 + i * 150, 500); ctx.quadraticCurveTo(370 + i * 150 + 14 * Math.sin(tt * 2 + i), 460, 384 + i * 150, 420); ctx.stroke(); } ctx.restore(); }
    // resep rahasia
    L.anot(ctx, 1040, 300, 700, 440, l, tB - 0.3, (w, h) => { t(ctx, "BOBOT MODEL", w / 2, 80, 40, { weight: 900, align: "center", color: C.lampu }); t(ctx, "= resep rahasia", w / 2, 126, 32, { weight: 700, align: "center", color: C.garis2 });
      ctx.save(); ctx.beginPath(); ctx.rect(30, 160, w - 60, h - 190); ctx.clip(); const um = ramp(l, tM - 0.5, 0.5);
      for (let r = 0; r < 7; r++) { let s = ""; for (let c = 0; c < 7; c++) { const v = Math.sin((r * 9 + c) * 12.9898 + Math.floor(tt * 3) * 0.7) * 43758.5; s += ((v - Math.floor(v)) * 2 - 1).toFixed(2).padStart(6) + " "; }
        t(ctx, s, 40, 200 + r * 36, 22, { mono: true, weight: 500, color: D.hexA(C.garis2, um) }); } ctx.restore(); }, { aksen: C.lampu });
    L.gembok(ctx, 1700, 330, 0.8, C.lampu);
  };
  S.b3_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tT = at(b, "Tanpa bobot", 0.3), tR = at(b, "Reuters", 7), tJ = at(b, "menjalankan model", 11);
    L.anot(ctx, 170, 290, 760, 260, l, tT, (w, h) => { t(ctx, "kode", 120, 150, 56, { weight: 900, align: "center", color: C.garis }); t(ctx, "+", 240, 150, 56, { weight: 900, align: "center", color: C.garis2 });
      t(ctx, "?", 350, 150, 56, { weight: 900, align: "center", color: C.redup }); t(ctx, "≠", 470, 150, 56, { weight: 900, align: "center", color: C.merah }); t(ctx, "Gemini tiruan", 620, 150, 40, { weight: 800, align: "center", color: C.garis2, fit: 250 }); });
    L.anot(ctx, 1040, 290, 740, 440, l, tR - 0.3, (w, h) => { t(ctx, "Dugaan ahli (Reuters):", 40, 70, 34, { weight: 800, color: C.garis2 });
      L.butir(ctx, "sistem untuk menjalankan model", 40, 160, l, tJ - 0.5, { size: 36, w: w - 100 }); L.butir(ctx, "atau sistem di sekitarnya", 40, 260, l, tJ + 1.5, { size: 36, w: w - 100 }); });
  };
  S.b3_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tM = at(b, "mengakses", 5), tD = at(b, "distilasi", 7), tC = at(b, "mencuri", 8.5), tL = at(b, "perusahaan AI yang lain", 11);
    L.kepala(ctx, "Google: percobaan seperti ini sering terjadi", l, 0.1);
    [["mengakses", tM], ["distilasi", tD], ["mencuri kode", tC]].forEach(([s, t0], i) => L.anot(ctx, 200 + i * 540, 330, 480, 150, l, t0 - 0.2, (w, h) => t(ctx, s, w / 2, 92, 46, { weight: 900, align: "center", color: C.merah }), { aksen: C.merah }));
    const u = ramp(l, tL - 0.5, 0.5); for (let i = 0; i < 5; i++) L.server(ctx, 420 + i * 270, 650, 0.6, tt, { a: u * (i === 0 ? 1 : 0.6), label: i === 0 ? "Google" : "lab AI lain" });
  };
  S.b3_10 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tJ = at(b, "jutaan pertanyaan", 2), tM = at(b, "lebih murah", 7), tB = at(b, "Kali ini berbeda", 9), tS = at(b, "menyalin isi server", 12);
    // distilasi: kiri
    L.anot(ctx, 170, 270, 820, 500, l, 0.2, (w, h) => { t(ctx, "DISTILASI", 40, 70, 40, { weight: 900, color: C.garis2 });
      ctx.strokeStyle = C.garis; ctx.lineWidth = 5; ctx.strokeRect(50, 160, 220, 200); t(ctx, "model besar", 160, 400, 28, { weight: 700, align: "center" });
      ctx.strokeRect(w - 240, 210, 170, 150); t(ctx, "model murah", w - 155, 400, 28, { weight: 700, align: "center", a: ramp(l, tM - 0.5, 0.5) });
      for (let i = 0; i < 6; i++) { const ph = ((tt * 0.6 + i / 6) % 1), u = ramp(l, tJ, 0.5); ctx.fillStyle = D.hexA(C.lampu, u * (1 - Math.abs(ph - 0.5) * 2)); ctx.beginPath(); ctx.arc(lerp(290, w - 260, ph), 260 + 30 * Math.sin(ph * 6 + i), 10, 0, TAU); ctx.fill(); }
      t(ctx, "tanya-jawab jutaan kali", w / 2, 160, 28, { weight: 700, align: "center", color: C.lampu, a: ramp(l, tJ, 0.5) }); });
    L.anot(ctx, 1060, 270, 700, 500, l, tB - 0.3, (w, h) => { t(ctx, "KALI INI", 40, 70, 40, { weight: 900, color: C.merah });
      L.server(ctx, 180, 280, 0.9, tt, {}); kotak(ctx, lerp(200, 520, ramp(l, tS - 0.5, 1)), 280, 1.1, "isi server", C.merah, 1);
      t(ctx, "salin langsung", w / 2, 440, 40, { weight: 900, align: "center", color: C.merah, a: ramp(l, tS, 0.5) }); }, { aksen: C.merah });
  };
  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
