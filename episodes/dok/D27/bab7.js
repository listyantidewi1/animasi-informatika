/* D27 bab 7 — Apa artinya bagi kita: kurva eliptik di gembok browser, chat, passkey; kunci gabungan X25519 + ML-KEM dan
   daftar periksa admin; tiga hal bagi pemilik kripto; pesan "migrasi darurat" palsu dicap PENIPUAN; bukan saran investasi;
   papan skor lengkap; brankas retak rambut + tiga pertanyaan; kartu akhir. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d27, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, TAU = Math.PI * 2;
  const S = {};
  S.b7_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "Gembok kecil", 3), tW = at(b, "WhatsApp", 8), tP = at(b, "passkey", 12), tH = at(b, "hampir semua orang", 17);
    const cx = 960, cy = 600; L.kurvaMulus(ctx, cx, cy, 42, { lw: 6, a: 1 }); t(ctx, "kurva eliptik", cx, 300, 44, { weight: 900, color: C.kuningan3, align: "center", a: ramp(l, 0.5, 0.4) });
    const ik = [[360, 470, tB, "browser · situs bank", (x, y) => L.gembok(ctx, x, y, 0.9, {})], [960, 860, tW, "aplikasi chat", (x, y) => L.chat(ctx, x, y, 0.9, {})], [1560, 470, tP, "passkey", (x, y) => L.sidik(ctx, x, y, 1.2, {})]];
    ik.forEach(([x, y, t0, s, fn]) => { const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a;
      ctx.save(); ctx.setLineDash([10, 10]); ctx.strokeStyle = "rgba(214,162,67,0.6)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(cx, cy); ctx.stroke(); ctx.restore();
      L.panel(ctx, x - 150, y - 130, 300, 240); fn(x, y - 20); t(ctx, s, x, y + 90, 32, { weight: 800, color: C.krem, align: "center" }); ctx.restore(); });
    L.lencana(ctx, "menyangkut hampir semua pengguna internet", 960, 200, C.kuningan, l, tH, { size: 40 });
  };
  S.b7_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tG = at(b, "kunci gabungan", 4), tM = at(b, "ML-KEM", 9), tJ = at(b, "salah satunya jebol", 12), tC = at(b, "mencatat", 18), tN = at(b, "menyalakan mode gabungan", 22);
    L.gembok(ctx, 420, 560, 2.1, { col: C.kuningan });
    L.anakKunci(ctx, 110, 820, 170, { a: ramp(l, tG, 0.4), col: C.kuningan3, rot: -0.1, seed: 2 }); t(ctx, "X25519", 230, 900, 34, { mono: true, weight: 800, color: C.kuningan3, a: ramp(l, tG, 0.4) });
    L.anakKunci(ctx, 500, 820, 170, { a: ramp(l, tM, 0.4), col: C.biru, rot: -0.1, seed: 9 }); t(ctx, "ML-KEM", 620, 900, 34, { mono: true, weight: 800, color: C.biru, a: ramp(l, tM, 0.4) });
    t(ctx, "satu jebol, yang lain masih menjaga", 420, 230, 40, { weight: 800, color: C.mint, align: "center", a: ramp(l, tJ, 0.4) });
    L.kertas(ctx, 860, 260, 920, 540, l, tC - 1, (X, Y, w) => { t(ctx, "Untuk programmer & admin server", X + 40, Y + 70, 40, { weight: 900, color: C.tinta });
      [["catat di mana aplikasi memakai kurva eliptik", tC], ["nyalakan mode gabungan bila sudah didukung", tN], ["jangan ganti kunci karena panik", tN + 1.5]].forEach(([s, t0], i) => { const a = ramp(l, t0, 0.4);
        ctx.strokeStyle = C.tinta; ctx.lineWidth = 3; ctx.strokeRect(X + 40, Y + 140 + i * 120, 44, 44); if (a > 0) t(ctx, "✓", X + 46, Y + 178 + i * 120, 44, { weight: 900, color: "#2F7D5F", a });
        L.para(ctx, s, X + 110, Y + 176 + i * 120, 38, w - 160, { weight: 800, color: C.tinta, a: Math.max(0.35, a), lh: 1.1 }); }); }, { aksen: C.mint });
  };
  S.b7_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t1 = at(b, "Pertama", 4), t2 = at(b, "Kedua", 10), tA = at(b, "alamat baru", 21);
    L.judul(ctx, "Bagi pemilik kripto", l, 0.4, { y: 200, size: 62 });
    L.kertas(ctx, 130, 280, 760, 560, l, t1, (X, Y, w) => { t(ctx, "1", X + 40, Y + 110, 90, { weight: 900, color: C.kuningan2 });
      L.para(ctx, "Belum ada yang menunjukkan pembobolan praktis terhadap kunci Bitcoin.", X + 40, Y + 200, 48, w - 80, { weight: 900, color: C.tinta, lh: 1.18 }); }, { aksen: C.mint, rot: -0.01 });
    L.kertas(ctx, 1000, 280, 790, 560, l, t2, (X, Y, w) => { t(ctx, "2", X + 40, Y + 110, 90, { weight: 900, color: C.kuningan2 });
      L.para(ctx, "Kunci publik biasanya baru terlihat setelah alamat dipakai mengirim.", X + 120, Y + 70, 36, w - 160, { weight: 800, color: C.tinta, lh: 1.15 });
      L.amplop(ctx, X + 200, Y + 330, 0.5, { label: "belum dipakai" }); L.amplop(ctx, X + 570, Y + 330, 0.5, { label: "sudah dipakai", buka: 1, segel: false });
      t(ctx, "kunci publik terlihat", X + 570, Y + 470, 30, { weight: 800, color: C.merah, align: "center" });
      t(ctx, "Kebiasaan baik: alamat baru tiap penerimaan", X + 40, Y + 530, 36, { weight: 900, color: "#2F7D5F", a: ramp(l, tA, 0.4), fit: w - 80 }); }, { aksen: C.kuningan, rot: 0.008 });
  };
  S.b7_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { merah: ramp(l, at(b, "migrasi darurat", 6), 0.6) * 0.5 });
    const tW = at(b, "waspadai penipuan", 1), tM = at(b, "migrasi darurat", 6), tD = at(b, "dua belas atau dua puluh empat", 14);
    L.lencana(ctx, "3 · waspadai penipuan", 420, 220, C.merah, l, tW, { size: 46 });
    // HP generik dengan pesan palsu
    const x = 1060, y = 140, w = 520, h = 760; ctx.fillStyle = "#0B0F0E"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 56); ctx.fill(); ctx.fillStyle = "#EDEDE6"; ctx.beginPath(); ctx.roundRect(x + 22, y + 22, w - 44, h - 44, 40); ctx.fill();
    t(ctx, "Pesan", x + w / 2, y + 90, 32, { weight: 800, color: "#555", align: "center" });
    const p = L.pop(l, tM - 0.5); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = "#D9E4F2"; ctx.beginPath(); ctx.roundRect(x + 50, y + 140, w - 100, 380, 24); ctx.fill();
      L.para(ctx, "MIGRASI DARURAT! Bitcoin Anda dalam bahaya. Masukkan 24 kata pemulihan Anda di link berikut:", x + 76, y + 200, 34, w - 150, { weight: 800, color: "#1B2430", lh: 1.2 });
      t(ctx, "bit.ly/••••••", x + 76, y + 480, 34, { weight: 800, color: "#2A62C9" }); ctx.restore(); }
    L.stempel(ctx, "PENIPUAN", x + w / 2, y + 640, C.merah, l, tM + 1.5, { size: 70, rot: -0.12 });
    L.kertas(ctx, 130, 400, 820, 340, l, tD - 0.5, (X, Y, w2) => { L.para(ctx, "Tidak ada migrasi resmi yang memintamu mengetik 12 atau 24 kata rahasia di situs atau pesan kiriman orang lain.", X + 40, Y + 80, 44, w2 - 80, { weight: 900, color: C.tinta, lh: 1.2 }); }, { aksen: C.merah });
  };
  S.b7_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.15 });
    t(ctx, "bukan saran investasi", 960, 470, 96, { weight: 900, color: C.krem, align: "center", a: ramp(l, 0.4, 0.5) });
    t(ctx, "matematika tidak bisa meramal harga", 960, 590, 50, { weight: 700, color: C.kuningan3, align: "center", a: ramp(l, at(b, "matematika tidak bisa", 6), 0.5) });
  };
  S.b7_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tT = at(b, "Yang sudah terbukti", 4), tK = at(b, "Yang berstatus klaim serius", 15), tB = at(b, "Yang belum bisa diperiksa", 26), tO = at(b, "temuan OpenAI", 30);
    t(ctx, "Papan skor klaim", 960, 170, 60, { weight: 900, color: C.krem, align: "center", a: ramp(l, 0.4, 0.4) });
    L.papanSkor(ctx, 140, 230, 1640, 640, [{ kol: 0, s: "Pollard rho masih cara terbaik yang diketahui publik", t0: tT + 1.5 }, { kol: 0, s: "256 bit: ±2¹²⁸ langkah (kita uji versi mininya)", t0: tT + 5 },
      { kol: 1, s: "Makalah Kaiyi Zhang + perbaikannya", t0: tK + 1 }, { kol: 1, s: "belum ditinjau, belum praktis", t0: tK + 5 },
      { kol: 2, s: "Serangan Ethereum Foundation", t0: tB + 1.5 }, { kol: 2, s: "Temuan OpenAI & Anthropic", t0: tO + 0.5 }], l, { hs: 32, is: 36, ih: 180 });
  };
  S.b7_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "belum", 4), tR = at(b, "retakan di atas kertas", 6.5), q = [at(b, "siapa yang mengklaim", 17), at(b, "apa buktinya", 19), at(b, "siapa yang sudah memeriksanya", 21)];
    L.brankas(ctx, 520, 560, 0.85, tt, { putar: Math.sin(tt * 0.5) * 0.2, retak: ramp(l, tR, 1.5), glow: C.kuningan });
    t(ctx, "Sudah dibobol?", 1120, 260, 60, { weight: 900, color: C.krem, a: ramp(l, 0.5, 0.4) });
    t(ctx, "Belum.", 1120, 350, 70, { weight: 900, color: C.mint, a: ramp(l, tB, 0.4) });
    t(ctx, "Tapi ada retakan di atas kertas.", 1120, 430, 46, { weight: 800, color: C.kuningan3, a: ramp(l, tR, 0.4) });
    ["Siapa yang mengklaim?", "Apa buktinya?", "Siapa yang sudah memeriksanya?"].forEach((s, i) => L.kertas(ctx, 1080, 510 + i * 120, 700, 96, l, q[i], (X, Y) => { t(ctx, (i + 1) + ". " + s, X + 30, Y + 64, 42, { weight: 900, color: C.tinta, fit: 640 }); }, { aksen: [C.kuningan, C.mint, C.biru][i], lakban: false }));
  };
  S.b7_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "Kode demo", 0.5), tR = at(b, "Hipotesis Riemann", 9), tA = at(b, "Sebagai keterbukaan", 18), tQ = at(b, "Menurutmu", 28);
    L.terminal(ctx, 130, 160, 860, 300, [{ s: "$ python3 rho.py 32 36 40 44", col: C.kuningan3 }, { s: "coba sendiri di komputermu", col: C.krem2 }], { size: 36, judul: "kode demo · link di deskripsi", a: ramp(l, tK, 0.5) });
    t(ctx, "github.com/listyantidewi1/animasi-informatika", 140, 520, 32, { mono: true, weight: 700, color: C.kuningan3, a: ramp(l, tK + 0.5, 0.4) });
    t(ctx, "→ bahan-tutorial/kunci-bitcoin-mini", 140, 566, 32, { mono: true, weight: 700, color: C.krem2, a: ramp(l, tK + 0.8, 0.4) });
    [["Hipotesis Riemann oleh AI?", "bukti buatan AI diperiksa Lean"], ["Apa Itu Lean 4?", "pemeriksa bukti, dari nol"]].forEach(([j, s], i) => { const p = L.pop(l, tR + i * 0.4); if (p.a <= 0) return;
      ctx.save(); ctx.globalAlpha *= p.a; const x = 1080, y = 170 + i * 220; L.panel(ctx, x, y, 700, 190, { stroke: C.kuningan }); ctx.fillStyle = "#1F3530"; ctx.fillRect(x + 20, y + 20, 260, 150);
      ctx.fillStyle = C.kuningan; ctx.beginPath(); ctx.moveTo(x + 130, y + 60); ctx.lineTo(x + 180, y + 95); ctx.lineTo(x + 130, y + 130); ctx.fill();
      t(ctx, j, x + 300, y + 80, 36, { weight: 900, color: C.krem, fit: 380 }); t(ctx, s, x + 300, y + 130, 28, { weight: 600, color: C.krem2, fit: 380 }); ctx.restore(); });
    t(ctx, "Dibuat dengan bantuan Claude (Anthropic) untuk riset, pengujian, dan animasi · narasi suara sintetis", 960, 690, 30, { weight: 600, color: C.krem2, align: "center", a: ramp(l, tA, 0.5), fit: 1660 });
    L.kertas(ctx, 260, 740, 1400, 140, l, tQ, (X, Y) => { t(ctx, "Perlukah perusahaan AI merahasiakan temuan seperti ini?", X + 40, Y + 70, 44, { weight: 900, color: C.tinta, fit: 1320 }); t(ctx, "tulis pendapatmu di kolom komentar", X + 40, Y + 116, 30, { weight: 700, color: "#5B4E3A" }); }, { aksen: C.kuningan, lakban: false });
  };
  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
