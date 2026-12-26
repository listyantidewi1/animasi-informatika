/* D36 bab 0-4 — kait (tiket sudah ditukar orang lain), mengapa tiket jadi sasaran, kasus penukaran di GBK,
   membedah e-voucher (jawaban kait di b3_5), dan "teman" yang menjanjikan 13 tiket. Semua angka dari SUMBER.md.
   Identitas terduga pelaku/korban tidak digambar: figur generik, tanpa nama. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d36, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const akhir = b => D.speechEnd(b);
  const SB = "Beritasatu, 25 Des 2026 (keterangan Polsek Tanah Abang)";

  // figur penggemar generik (tanpa ciri orang sungguhan)
  const fan = (ctx, x, y, h, tt, o = {}) => L.orang(ctx, x, y, h, tt, Object.assign({ outfit: "hoodie", top: "#6B4FD8", bottom: "#2A2550", hair: "hijab", hijab: "#B48CFF", skin: 2, seed: 9 }, o));
  const fan2 = (ctx, x, y, h, tt, o = {}) => L.orang(ctx, x, y, h, tt, Object.assign({ outfit: "kaos", top: "#2FB59F", bottom: "#23304F", hair: "pendek", skin: 3, seed: 4 }, o));
  const bayang = (ctx, x, y, h, tt, o = {}) => { ctx.save(); ctx.filter = "brightness(0.18)"; L.orang(ctx, x, y, h, tt, Object.assign({ outfit: "hoodie", hair: "hood", top: "#333", seed: 2 }, o)); ctx.restore(); };
  L.fan = fan; L.fan2 = fan2; L.bayang = bayang;

  // ================= BAB 0: KAIT =================
  const S0 = {};
  S0.b0_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tL = at(b, "loket", 2), tS = at(b, "sudah ditukar", 6), e = akhir(b);
    const zoom = lerp(1, 1.12, eio(clamp(l / e))); ctx.save(); ctx.translate(960, 600); ctx.scale(zoom, zoom); ctx.translate(-960, -600);
    L.loket(ctx, 880, 300, 820, tt);
    const jx = lerp(300, 760, eio(clamp((l - 0.3) / (tL + 1.2)))), panik = clamp((l - tS - 0.2) / 0.5);
    fan(ctx, jx, 900, 470, tt, { pose: panik > 0 ? "pegangHP" : "pegangHP", jalan: jx < 755, face: panik > 0.5 ? "panik" : "netral", look: [1, 0] });
    ctx.restore();
    L.cap(ctx, "SUDAH DITUKAR", 1290, 260, C.merah, l, tS, { size: 70, isi: true });
    L.tanggal(ctx, "LOKET PENUKARAN · GBK", ramp(l, 0.5, 0.5)); };
  S0.b0_2 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.35 }); const tU = at(b, "mengunggah", 3), tB = at(b, "barcode-nya", 6), tS = at(b, "stiker", 7);
    const p = pop(l, tU - 0.4); ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 30);
    L.unggahan(ctx, 560, 150, 560, tt, { h: 720, voucher: { stiker: clamp((l - tS + 0.3) / 0.4), tt } }); ctx.restore();
    L.kartu(ctx, 1220, 300, 560, 220, l, 0.4, (x, y, w, h) => { t(ctx, "Tidak pernah", 40, 90, 50, { weight: 900, color: C.toska }); t(ctx, "memberikan tiket", 40, 150, 46, { weight: 800 }); }, { aksen: C.toska });
    L.cap(ctx, "BARCODE DITUTUP", 1500, 650, C.pink, l, tB + 0.6, { size: 46 }); };
  function pop(l, t0) { return L.pop(l, t0); }
  S0.b0_3 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tP = at(b, "polisi", 6), tT = at(b, "terduga pelaku", 8);
    L.loket(ctx, 560, 470, 800, tt, { petugas: true }); L.redup(ctx, 0.45);
    L.kartu(ctx, 330, 200, 1260, 300, l, 0.3, (x, y, w, h) => { t(ctx, "MENJELANG KONSER BTS · JAKARTA", 50, 70, 28, { mono: true, weight: 800, color: C.kuning, ls: 2 });
      L.para(ctx, "Terduga pelaku diamankan di lokasi penukaran tiket", 50, 150, 56, w - 100, { weight: 900 }); }, { aksen: C.ungu });
    L.cap(ctx, "DITANGKAP", 1450, 640, C.toska, l, tT, { size: 60, isi: true }); L.tanggal(ctx, "23 DES 2026", ramp(l, tP - 0.3, 0.5)); L.sumber(ctx, SB, ramp(l, tP, 0.5)); };
  S0.b0_4 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tM = at(b, "bagian mana", 2), tK = at(b, "membedahnya", 8);
    const pos = L.voucher(ctx, 300, 140, 480, { stiker: 1, rot: -0.03, tt });
    ["nama", "order", "email", "link"].forEach((k, i) => { const p = pos[k], a = ramp(l, tM + 0.4 + i * 0.35, 0.4); if (!p) return; t(ctx, "?", p.x + p.w + 30, p.cy + 22, 64, { weight: 900, color: C.kuning, a }); });
    L.kartu(ctx, 960, 300, 820, 320, l, tM - 0.3, (x, y, w, h) => { L.para(ctx, "Barcode sudah ditutup. Bagian mana yang dipakai untuk mengambil tiket?", 50, 110, 52, w - 100, { weight: 900 }); }, { aksen: C.kuning });
    L.cap(ctx, "KITA BEDAH", 1370, 760, C.toska, l, tK, { size: 50 }); };
  S0.b0_5 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tA = at(b, "memeriksa foto", 2), tB = at(b, "menilai orang", 8);
    L.kartu(ctx, 300, 220, 1320, 480, l, 0.2, (x, y, w, h) => { t(ctx, "Setelah menonton, kamu bisa:", 60, 100, 54, { weight: 900 });
      L.daftar(ctx, [{ s: "memeriksa foto tiketmu sebelum diunggah", at: tA }, { s: "menilai orang yang menawarkan bantuan beli tiket", at: tB }], 70, 240, w - 140, l, { size: 46, lh: 120 }); }, { aksen: C.toska }); };
  L.reg(0, S0);

  // ================= BAB 1: MENGAPA TIKET INI JADI SASARAN =================
  const S1 = {}; const SC1 = "Jakarta Globe, Des 2026";
  S1.b1_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const t26 = at(b, "dua puluh enam", 4), t27 = at(b, "dua puluh tujuh", 5), t29 = at(b, "dua puluh sembilan", 6), tP = at(b, "seratus delapan puluh ribu", 9);
    [["26 DES", t26], ["27 DES", t27], ["29 DES", t29]].forEach(([s, a0], k) => L.kartu(ctx, 330 + k * 440, 220, 380, 180, l, a0, (x, y, w, h) => { t(ctx, "HARI " + (k + 1), w / 2, 64, 28, { mono: true, weight: 800, color: C.toska, align: "center", ls: 2 }); t(ctx, s, w / 2, 140, 64, { weight: 900, align: "center" }); }));
    L.angka(ctx, "±180.000", 960, 610, 140, C.kuning, l, tP, { ket: "penonton untuk tiga hari" }); L.sumber(ctx, SC1, ramp(l, tP, 0.5)); };
  S1.b1_2 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.4 }); const tS = at(b, "sebelas menit", 9), tH = at(b, "hari ketiga", 11), tK = at(b, "setengah jam", 18);
    const jam = (x, y, label, mnt, t0, col) => L.kartu(ctx, x, y, 680, 420, l, t0, (X, Y, w, h) => { t(ctx, label, w / 2, 70, 32, { weight: 800, color: C.ink2, align: "center" });
      const u = clamp((l - t0) / 1.6), cx = w / 2, cy = 230; ctx.strokeStyle = "rgba(200,175,255,0.25)"; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(cx, cy, 110, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(cx, cy, 110, -Math.PI / 2, -Math.PI / 2 + u * Math.PI * 2 * (mnt / 60)); ctx.stroke();
      t(ctx, "HABIS", cx, cy + 16, 46, { weight: 900, color: col, align: "center", a: clamp((u - 0.8) * 5) }); t(ctx, mnt === 11 ? "±11 menit" : "< 30 menit", cx, h - 40, 44, { weight: 900, align: "center" }); });
    jam(240, 220, "Hari 1 dan 2", 11, tS - 0.8, C.merah); jam(1000, 220, "Hari 3 (tambahan)", 30, Math.max(tH, tK - 1), C.oranye);
    L.sumber(ctx, "CNBC Indonesia, 22 Jun 2026", ramp(l, tS, 0.5)); };
  S1.b1_3 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.45 }); const tR = at(b, "lima juta", 10), tD = at(b, "dua puluh juta", 20);
    const bar = (y, label, nilai, frac, col, t0) => { const u = eout(clamp((l - t0) / 0.9)); if (u <= 0) return; t(ctx, label, 220, y - 20, 34, { weight: 800, color: C.ink2 });
      ctx.fillStyle = col; L.rr(ctx, 220, y, 1400 * frac * u, 110, 14); ctx.fill(); t(ctx, nilai, 220 + 1400 * frac * u + 24, y + 74, 52, { weight: 900, color: col, a: clamp((l - t0 - 0.5) * 3) }); };
    bar(330, "Harga resmi VIP (termasuk pajak dan admin)", "Rp5.075.000", 0.25, C.toska, tR - 0.3); bar(600, "Dibayar seorang penggemar untuk 1 tiket VIP hari 1", "Rp20.000.000", 0.76, C.merah, tD - 0.3);
    L.angka(ctx, "±4×", 1500, 830, 70, C.kuning, l, tD + 1.2); L.sumber(ctx, "CNN Indonesia, 25 Des 2026; harga resmi tiket.com", ramp(l, tR, 0.5)); };
  S1.b1_4 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.5 }); const tB = at(b, "barang yang dicari", 6), tP = at(b, "mudah percaya", 20);
    // sedikit tiket vs banyak pencari
    for (let k = 0; k < 5; k++) { const a = ramp(l, tB + k * 0.1, 0.3); ctx.save(); ctx.globalAlpha *= a; ctx.translate(360 + (k % 3) * 70, 360 + Math.floor(k / 3) * 70); ctx.rotate(-0.1);
      ctx.fillStyle = C.kertas; L.rr(ctx, -40, -24, 80, 48, 8); ctx.fill(); ctx.fillStyle = C.ungu2; ctx.fillRect(-40, -24, 18, 48); ctx.restore(); }
    t(ctx, "tiket", 430, 520, 40, { weight: 800, color: C.ink2, align: "center", a: ramp(l, tB, 0.4) });
    for (let k = 0; k < 60; k++) { const a = ramp(l, tB + 0.6 + k * 0.02, 0.3), x = 900 + (k % 12) * 70, y = 300 + Math.floor(k / 12) * 72; ctx.globalAlpha = a; L.ikon(ctx, "orang", x, y, 0.55, k % 3 ? C.ungu : C.toska); }
    ctx.globalAlpha = 1; t(ctx, "pencari tiket", 1280, 700, 40, { weight: 800, color: C.ink2, align: "center", a: ramp(l, tB + 0.8, 0.4) });
    L.cap(ctx, "MUDAH PERCAYA", 960, 820, C.kuning, l, tP, { size: 52, isi: true }); };
  S1.b1_5 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.5 }); const tR = at(b, "meretas", 3), tD = at(b, "data yang kita bagikan", 9), tK = at(b, "kepercayaan", 13);
    L.kartu(ctx, 560, 150, 800, 140, l, tR - 0.3, (x, y, w, h) => { t(ctx, "meretas sistem tiket", w / 2, 92, 52, { weight: 900, align: "center", color: C.ink2 });
      const u = clamp((l - tR - 0.6) / 0.4); if (u > 0) { ctx.strokeStyle = C.merah; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(60, 74); ctx.lineTo(60 + (w - 120) * u, 74); ctx.stroke(); } });
    L.kartu(ctx, 260, 380, 640, 380, l, tD, (x, y, w, h) => { L.ikon(ctx, "kamera", w / 2, 130, 1.6, C.pink); L.para(ctx, "data yang kita bagikan sendiri", 50, 270, 46, w - 100, { weight: 900, align: "left" }); }, { aksen: C.pink });
    L.kartu(ctx, 1020, 380, 640, 380, l, tK, (x, y, w, h) => { L.ikon(ctx, "orang", w / 2 - 50, 140, 1.3, C.toska); L.ikon(ctx, "orang", w / 2 + 50, 140, 1.3, C.ungu); L.para(ctx, "kepercayaan kita kepada orang lain", 50, 270, 46, w - 100, { weight: 900 }); }, { aksen: C.toska }); };
  L.reg(1, S1);

  // ================= BAB 2: TIKET YANG SUDAH DITUKAR ORANG LAIN =================
  const S2 = {};
  S2.b2_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tM = at(b, "mengamankan", 8), tP = at(b, "polisi", 18);
    L.loket(ctx, 1000, 300, 760, tt);
    const n = 6; for (let k = 0; k < n; k++) { const a = ramp(l, tM - 0.6 + k * 0.12, 0.4); if (a <= 0) continue; ctx.save(); ctx.globalAlpha *= a; const x = 220 + k * 110, sk = k % 2;
      (sk ? fan : fan2)(ctx, x, 900 + (k % 3) * 8, 400 - (k % 3) * 20, tt, { seed: 20 + k, top: ["#6B4FD8", "#2FB59F", "#C2477F", "#4A64D8"][k % 4], look: [1, 0], pose: k === 2 ? "panik" : "berdiri" }); ctx.restore(); }
    bayang(ctx, 860, 910, 400, tt, { flip: true, pose: "berdiri" });
    L.tanggal(ctx, "23 DES 2026 · HALL BASKET GBK", ramp(l, 0.4, 0.5)); L.label(ctx, "figur ilustrasi", 120, 160, C.ink3, ramp(l, 0.6, 0.5)); L.sumber(ctx, SB, ramp(l, tP, 0.5)); };
  S2.b2_2 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.45 }); const tF = at(b, "foto bukti pembelian", 8), tT = at(b, "tanpa menyamarkan", 14);
    const pos = L.unggahan(ctx, 220, 150, 520, tt, { h: 690, voucher: { tt, sorot: l > tT ? ["nama", "order", "link"] : [] } });
    const u = ramp(l, tT + 0.4, 0.8); L.panah(ctx, 780, 480, 1120, 480, C.kuning, u, { lw: 8 }); bayang(ctx, 1380, 860, 520, tt, { pose: "pegangHP", flip: true });
    L.kartu(ctx, 1080, 160, 680, 140, l, 0.3, (x, y, w, h) => { t(ctx, "Menurut polisi", 40, 60, 28, { weight: 800, color: C.kuning }); t(ctx, "data diambil dari foto yang diunggah", 40, 108, 34, { weight: 800, fit: w - 80 }); });
    L.sumber(ctx, SB, ramp(l, tF, 0.5)); };
  S2.b2_3 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.45 }); const tI = at(b, "identitas", 4), tN = at(b, "menukarkan", 9), tJ = at(b, "dijual lagi", 18);
    const st = (x, t0, isi) => { const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 20); isi(x); ctx.restore(); };
    st(140, 0.2, x => L.voucher(ctx, x, 260, 300, { rot: -0.04, sorot: ["nama", "order"], tt }));
    st(560, tI, x => L.ktp(ctx, x, 380, 380, { rot: 0.03, label: "PALSU", labelA: clamp((l - tI - 0.4) * 3) }));
    st(1060, tN, x => L.gelang(ctx, x + 180, 520, 1.3, { label: "DAY 2" }));
    st(1460, tJ, x => { L.kartu(ctx, x, 380, 340, 260, null, null, (X, Y, w, h) => { t(ctx, "dijual lagi", w / 2, 80, 34, { weight: 800, color: C.ink2, align: "center" }); t(ctx, "LEBIH MURAH", w / 2, 170, 46, { weight: 900, color: C.kuning, align: "center", fit: w - 40 }); }, { aksen: C.kuning }); });
    [[460, tI], [960, tN], [1410, tJ]].forEach(([x, t0]) => L.panah(ctx, x, 520, x + 80, 520, C.ink2, ramp(l, t0 - 0.3, 0.4), { lw: 6 }));
    L.label(ctx, "menurut keterangan polisi", 140, 200, C.kuning, ramp(l, 0.3, 0.5)); };
  S2.b2_4 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tD = at(b, "datang ke loket", 6), tS = at(b, "sudah lebih dulu", 11);
    L.loket(ctx, 880, 300, 820, tt); fan(ctx, 720, 900, 470, tt, { pose: l > tS ? "panik" : "pegangHP", face: l > tS ? "sedih" : "netral", look: [1, 0] });
    L.kartu(ctx, 140, 200, 520, 220, l, tD, (x, y, w, h) => { t(ctx, "STATUS TIKET", 40, 66, 26, { mono: true, weight: 800, color: C.ink2, ls: 2 }); t(ctx, "Sudah ditukar", 40, 150, 56, { weight: 900, color: C.merah, a: ramp(l, tS, 0.4) }); }, { aksen: C.merah }); };
  S2.b2_5 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const t7 = at(b, "tujuh tiket", 2), tR = at(b, "empat puluh tiga juta", 9), tA = at(b, "empat tahun", 30);
    const stat = (x, t0, besar, ket, col) => L.kartu(ctx, x, 270, 480, 360, l, t0, (X, Y, w, h) => { t(ctx, besar, w / 2, 170, 96, { weight: 900, color: col, align: "center", fit: w - 40 }); L.para(ctx, ket, 40, 250, 34, w - 80, { weight: 700, color: C.ink2 }); }, { aksen: col });
    stat(200, t7 - 0.2, "7 tiket", "disita sebagai barang bukti", C.toska); stat(720, tR - 0.2, "±Rp43 juta", "kerugian sementara, masih bisa bertambah", C.kuning); stat(1240, tA - 1.5, "maks. 4 tahun", "Pasal 492 dan/atau 486 KUHP (penipuan, penggelapan)", C.merah);
    L.sumber(ctx, SB, ramp(l, t7, 0.5)); };
  L.reg(2, S2);

  // ================= BAB 3: APA YANG SEBENARNYA BOCOR =================
  const S3 = {};
  S3.b3_1 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tP = at(b, "programmer", 6), tB = at(b, "tidak hanya", 13);
    const pos = L.voucher(ctx, 720, 120, 480, { tt, rot: 0 }); const yS = lerp(pos.judul.y, pos.link.y + 80, (Math.sin(l * 1.4) + 1) / 2);
    ctx.save(); ctx.globalAlpha = ramp(l, tP, 0.5) * 0.8; ctx.fillStyle = C.toska; ctx.fillRect(700, yS, 520, 6); ctx.restore();
    L.judul(ctx, "Membedah lembar e-voucher", l, 0.3, { y: 420, x: 400, size: 50, align: "center", fit: 560 });
    L.cap(ctx, "BUKAN CUMA BARCODE", 1500, 520, C.kuning, l, tB, { size: 38 }); };
  S3.b3_2 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const T = { nama: at(b, "nama pemesan", 3), order: at(b, "nomor pesanan", 6), kat: at(b, "kategori", 10), email: at(b, "alamat email", 15), link: at(b, "tautan", 20) };
    const sor = Object.keys(T).filter(k => l > T[k]); const pos = L.voucher(ctx, 260, 120, 500, { tt, sorot: sor });
    const LB = { nama: "nama pemesan", order: "order ID", kat: "kategori + hari", email: "email", link: "tautan detail pesanan" };
    Object.keys(T).forEach((k, i) => { const a = ramp(l, T[k], 0.4); if (a <= 0) return; const p = pos[k], y = 220 + i * 120;
      ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.kuning; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(p.x + p.w + 10, p.cy); ctx.lineTo(1000, y - 12); ctx.stroke(); ctx.restore();
      t(ctx, LB[k], 1020, y, 46, { weight: 900, a }); }); };
  S3.b3_3 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tA = at(b, "identitas asli", 9), tW = at(b, "diwakili", 22), tS = at(b, "surat kuasa", 30), tK = at(b, "salinan identitas", 33);
    L.judul(ctx, "Aturan penukaran resmi", l, 0.2, { y: 120, size: 48 });
    L.kartu(ctx, 160, 190, 760, 600, l, 0.4, (x, y, w, h) => { t(ctx, "PEMILIK DATANG", 40, 70, 30, { mono: true, weight: 800, color: C.toska, ls: 2 });
      L.daftar(ctx, [{ s: "e-voucher (cetak/digital)", at: 0.8 }, { s: "identitas asli", at: tA }, { s: "nama sama dengan tiket", at: tA + 0.8 }], 40, 200, w - 80, l, { size: 38, lh: 110 }); }, { aksen: C.toska });
    L.kartu(ctx, 1000, 190, 760, 600, l, tW, (x, y, w, h) => { t(ctx, "DIWAKILI ORANG LAIN", 40, 70, 30, { mono: true, weight: 800, color: C.kuning, ls: 2 });
      L.daftar(ctx, [{ s: "e-voucher cetak", at: tW + 0.6 }, { s: "surat kuasa bermeterai", at: tS }, { s: "salinan identitas pemilik", at: tK }], 40, 200, w - 80, l, { size: 38, lh: 110, }); }, { aksen: C.kuning });
    L.sumber(ctx, "Pengumuman promotor, dikutip kumparan, IDN Times, CNN Indonesia", ramp(l, 0.6, 0.5)); };
  S3.b3_4 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tN = at(b, "Nama bisa", 9), tO = at(b, "nomor pesanan", 14), tK = at(b, "salinan KTP", 19);
    const salin = (y, t0, label, isi) => { const a = ramp(l, t0, 0.4); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; isi(300, y, 1); const u = eout(clamp((l - t0 - 0.4) / 0.8));
      ctx.globalAlpha *= 0.85; isi(lerp(300, 1000, u), y, 0.9); ctx.restore(); L.ikon(ctx, "salin", 860, y + 40, 0.9, C.kuning); t(ctx, label, 1470, y + 56, 40, { weight: 900, a: clamp((l - t0 - 1) * 2) }); };
    salin(200, tN, "nama", (x, y) => { ctx.fillStyle = C.kertas; L.rr(ctx, x, y, 420, 90, 12); ctx.fill(); t(ctx, L.V.nama, x + 24, y + 60, 36, { weight: 900, color: C.tinta, fit: 380 }); });
    salin(380, tO, "nomor pesanan", (x, y) => { ctx.fillStyle = C.kertas; L.rr(ctx, x, y, 420, 90, 12); ctx.fill(); t(ctx, L.V.order, x + 24, y + 60, 36, { weight: 900, color: C.tinta, mono: true, fit: 380 }); });
    salin(560, tK, "salinan KTP", (x, y) => L.ktp(ctx, x + 60, y - 20, 300, {}));
    L.cap(ctx, "BISA DISALIN", 960, 860, C.kuning, l, at(b, "siapa saja", 22), { size: 48, isi: true }); };
  S3.b3_5 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.6 }); const tJ = at(b, "jawaban", 2), tM = at(b, "Menutup barcode", 6), tL = at(b, "laporan media", 13), tT = at(b, "tautan itu", 28);
    const sor = l > tL + 1 ? ["order", "link"] : [], pos = L.voucher(ctx, 280, 110, 500, { tt, stiker: 1, sorot: sor, tandai: { order: C.merah, link: C.merah } });
    L.cap(ctx, "AMAN", pos.barcode.cx, pos.barcode.cy, C.toska, l, tM + 0.6, { size: 54 });
    L.kartu(ctx, 960, 200, 820, 520, l, tL - 0.2, (x, y, w, h) => { t(ctx, "MASIH TERLIHAT", 40, 70, 30, { mono: true, weight: 800, color: C.merah, ls: 2 });
      L.daftar(ctx, [{ s: "nomor pesanan (order ID)", at: tL + 1, warna: C.merah }, { s: "tautan detail pesanan", at: tL + 2, warna: C.merah }], 40, 190, w - 80, l, { size: 40, lh: 110 });
      L.para(ctx, "Tautan itu disebut bisa membuka data pemilik tiket.", 40, 420, 34, w - 80, { weight: 700, color: C.ink2, a: ramp(l, tT, 0.5) }); }, { aksen: C.merah });
    L.label(ctx, "laporan media (InsertLive)", 960, 790, C.kuning, ramp(l, tL, 0.5)); };
  S3.b3_6 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.5 }); const tB = at(b, "bearer token", 4), tS = at(b, "Siapa pun yang memegang", 14), tD = at(b, "datang lebih dulu", 26), tW = at(b, "wristband", 34);
    L.kartu(ctx, 160, 170, 720, 300, l, tB - 0.2, (x, y, w, h) => { t(ctx, "bearer token", 40, 90, 62, { weight: 900, color: C.toska, mono: true });
      L.para(ctx, "tanda masuk yang tidak menanyakan siapa kamu", 40, 170, 38, w - 80, { weight: 700 }); }, { aksen: C.toska });
    L.kartu(ctx, 160, 510, 720, 200, l, tS, (x, y, w, h) => { L.para(ctx, "Pemegang data = dianggap pemilik", 40, 90, 44, w - 80, { weight: 900, color: C.kuning }); });
    // dua orang berlomba ke loket
    L.loket(ctx, 1260, 330, 520, tt, { petugas: false, papan: "LOKET" });
    const u = clamp((l - tD + 0.6) / 2.2), xa = lerp(980, 1380, eio(u)), xb = lerp(980, 1250, eio(u));
    fan2(ctx, xb, 900, 330, tt, { jalan: u < 1, look: [1, 0], seed: 31 }); bayang(ctx, xa, 905, 330, tt, { jalan: u < 1, seed: 33 });
    if (l > tW) L.gelang(ctx, 1500, 260, 0.6, { label: "SIAPA CEPAT" }); };
  S3.b3_7 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tK = at(b, "kunci rumah", 7), tS = at(b, "sebagian ditutup", 10), tT = at(b, "ditiru", 16);
    const kunci = (x, y, s, col, a) => { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(-160, 0, 90, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C.malam; ctx.beginPath(); ctx.arc(-160, 0, 36, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = col; ctx.fillRect(-80, -26, 300, 52);
      [[60, 50], [110, 30], [160, 60], [200, 40]].forEach(([dx, dh]) => ctx.fillRect(dx, 26, 30, dh)); ctx.restore(); };
    const a1 = ramp(l, tK - 0.3, 0.5); kunci(640, 460, 1.2, C.kuning, a1);
    if (l > tS) { ctx.fillStyle = C.pink; ctx.globalAlpha = ramp(l, tS, 0.4); L.rr(ctx, 380, 340, 300, 240, 30); ctx.fill(); ctx.globalAlpha = 1; t(ctx, "ditutup", 530, 475, 40, { weight: 900, color: "#fff", align: "center", a: ramp(l, tS, 0.4) }); }
    if (l > tT) { const u = eout(clamp((l - tT) / 0.8)); kunci(lerp(640, 1340, u), 460, 1.2, C.toska, 0.85); t(ctx, "tiruan", 1340, 700, 44, { weight: 900, color: C.toska, align: "center", a: u }); }
    L.judul(ctx, "Foto e-voucher = foto kunci rumah", l, tK, { y: 200, size: 56 }); };
  L.reg(3, S3);

  // ================= BAB 4: TEMAN YANG MENAWARKAN BANTUAN =================
  const S4 = {}; const SA = "ANTARA, 7 Des 2026 (keterangan Polsek Palmerah)";
  S4.b4_1 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.5 }); const tK = at(b, "kepercayaan", 10);
    fan(ctx, 760, 880, 460, tt, { pose: "pegangHP", look: [1, 0] }); fan2(ctx, 1160, 880, 470, tt, { pose: "pegangHP", flip: true, look: [-1, 0], seed: 12 });
    L.angka(ctx, "kepercayaan", 960, 300, 110, C.toska, l, tK - 0.2); L.label(ctx, "figur ilustrasi", 120, 160, C.ink3, 1); };
  S4.b4_2 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.5 }); const tJ = at(b, "Juni", 7), tB = at(b, "menawarkan bantuan", 15), tT = at(b, "tiga belas tiket", 19);
    const n = l > tT ? 3 : l > tB ? 2 : l > tJ ? 1 : 0.4;
    L.hp(ctx, 620, 500, 720, L.obrolan({ nama: "Kenalan", status: "online", muncul: n, pesan: [{ dari: "aku", teks: "Aku masih cari tiket BTS..." }, { dari: "dia", teks: "Aku bisa bantu belikan." }, { dari: "dia", teks: "13 tiket? Bisa, transfer dulu ya." }] }), { t: tt });
    L.label(ctx, "dramatisasi percakapan", 980, 240, C.ink3, ramp(l, 0.4, 0.5)); L.tanggal(ctx, "JUNI 2026", ramp(l, tJ, 0.5));
    L.angka(ctx, "13 tiket", 1380, 560, 120, C.kuning, l, tT, { ket: "dijanjikan" }); L.sumber(ctx, SA, ramp(l, tJ, 0.5)); };
  S4.b4_3 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.5 }); const tB = at(b, "bertahap", 4), tR = at(b, "sembilan puluh tiga juta", 11), tD = at(b, "hanya dua tiket", 22);
    const nT = Math.round(clamp((l - tB) / Math.max(0.5, tR - tB)) * 8); for (let k = 0; k < 8; k++) { const a = k < nT ? 1 : 0.12; ctx.globalAlpha = a; L.ikon(ctx, "uang", 260 + (k % 4) * 130, 330 + Math.floor(k / 4) * 110, 0.9, C.hijau); } ctx.globalAlpha = 1;
    L.angka(ctx, "Rp93 juta", 455, 660, 90, C.hijau, l, tR, { ket: "ditransfer bertahap" });
    for (let k = 0; k < 13; k++) { const x = 1000 + (k % 5) * 150, y = 300 + Math.floor(k / 5) * 130, dapat = k < 2, a = ramp(l, 0.3 + k * 0.06, 0.3);
      ctx.save(); ctx.globalAlpha *= a * (l > tD && !dapat ? 0.25 : 1); ctx.translate(x, y); ctx.rotate(-0.08); ctx.fillStyle = C.kertas; L.rr(ctx, -55, -32, 110, 64, 10); ctx.fill(); ctx.fillStyle = dapat && l > tD ? C.toska : C.ungu2; ctx.fillRect(-55, -32, 24, 64); ctx.restore(); }
    L.angka(ctx, "2 dari 13", 1310, 760, 80, C.merah, l, tD, { ket: "tiket yang benar-benar dibelikan" }); L.sumber(ctx, SA, ramp(l, tB, 0.5)); };
  S4.b4_4 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tJ = at(b, "judi online", 13), tU = at(b, "utang", 16), tK = at(b, "kebutuhan pribadi", 18), tT = at(b, "menangkapnya", 22);
    L.kartu(ctx, 160, 180, 820, 560, l, 0.3, (x, y, w, h) => { t(ctx, "MENURUT PENGAKUANNYA", 40, 70, 28, { mono: true, weight: 800, color: C.kuning, ls: 2 }); t(ctx, "uang untuk 11 tiket dipakai untuk:", 40, 140, 36, { weight: 800, color: C.ink2 });
      L.daftar(ctx, [{ s: "judi online", at: tJ, silang: true, warna: C.merah }, { s: "membayar utang", at: tU, silang: true, warna: C.merah }, { s: "kebutuhan pribadi", at: tK, silang: true, warna: C.merah }], 40, 260, w - 80, l, { size: 44, lh: 110 }); }, { aksen: C.kuning });
    L.kartu(ctx, 1060, 260, 700, 380, l, tT - 0.4, (x, y, w, h) => { t(ctx, "3 DES", 60, 120, 60, { weight: 900, color: C.ink2 }); t(ctx, "korban melapor", 280, 115, 36, { weight: 700 });
      t(ctx, "4 DES", 60, 270, 60, { weight: 900, color: C.toska }); t(ctx, "ditangkap", 280, 265, 36, { weight: 800, color: C.toska }); ctx.strokeStyle = C.kacaG; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(110, 145); ctx.lineTo(110, 210); ctx.stroke(); }, { aksen: C.toska });
    L.sumber(ctx, SA, ramp(l, tJ, 0.5)); };
  S4.b4_5 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tJ = at(b, "janji yang terlalu besar", 5), tP = at(b, "pembayaran bertahap", 10), tW = at(b, "berbulan-bulan", 23);
    // garis waktu Juni -> Desember
    const x0 = 220, x1 = 1700, y = 400, u = eout(clamp((l - 0.3) / 1.2)); ctx.strokeStyle = C.ink3; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, u), y); ctx.stroke();
    ["JUN", "JUL", "AGU", "SEP", "OKT", "NOV", "DES"].forEach((m, k) => { const x = lerp(x0, x1, k / 6); t(ctx, m, x, y + 60, 32, { weight: 800, color: k === 6 ? C.kuning : C.ink2, align: "center", a: clamp(u * 7 - k) });
      if (k < 5 && l > tP) L.ikon(ctx, "uang", x + 40, y - 60, 0.55, C.hijau); });
    if (l > tW) { const p = L.pop(l, tW); ctx.save(); ctx.globalAlpha *= p.a; ctx.strokeStyle = C.kuning; ctx.lineWidth = 4; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(x0, y - 120); ctx.lineTo(x1, y - 120); ctx.stroke(); ctx.setLineDash([]); t(ctx, "berbulan-bulan sampai ketahuan", 960, y - 140, 36, { weight: 800, color: C.kuning, align: "center" }); ctx.restore(); }
    [["janji terlalu besar", tJ, C.merah], ["bayar bertahap", tP, C.oranye], ["jarak waktu panjang", tW, C.kuning]].forEach(([s, t0, col], k) =>
      L.kartu(ctx, 220 + k * 520, 600, 460, 160, l, t0, (x, yy, w, h) => { t(ctx, s, w / 2, 98, 42, { weight: 900, color: col, align: "center", fit: w - 40 }); }, { aksen: col })); };
  L.reg(4, S4);
})(typeof window !== "undefined" ? window : globalThis);
