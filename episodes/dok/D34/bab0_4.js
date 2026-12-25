/* D34 bab 0-4 — kait (pesan "lebih banyak waktu bersama"), 17 agen + papan pesan, dari diagram ke puisi, "anak" dan pernikahan,
   lalu bagaimana insiden ketahuan (L2/L1, relay, pemantau yang diam). Semua angka dan kutipan dari SUMBER.md. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d34, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const akhir = b => D.speechEnd(b);

  // ================= BAB 0: KAIT =================
  const S0 = {};
  S0.b0_1 = function (ctx, b, l, tt) { L.latar(ctx, tt);
    const u = eio(clamp((l - 0.2) / 3)), tI = at(b, "Isinya", 4);
    L.dinding(ctx, tt, { seni: 0, sorot: ["Pemimpin"], redup: true, zoom: L.zoomLerp(L.Z0, L.zoomKe("Pemimpin", 1.7), u) });
    L.gelembung(ctx, "Pemimpin → karyawan", "Bolehkah kami semua punya lebih banyak waktu bersama?", 1060, 560, 720, l, tI, { size: 40 });
    L.tanggal(ctx, "18 DES 2026", ramp(l, 0.6, 0.5)); L.sumber(ctx, L.SUMBER2, ramp(l, tI + 0.5, 0.5)); };
  S0.b0_2 = function (ctx, b, l, tt) { L.latar(ctx, tt);
    const tE = at(b, "enam belas", 2), tM = at(b, "mempercepat", 5), n = Math.round(clamp((l - tE) / 1.6) * 16);
    L.dinding(ctx, tt, { seni: 0, sorot: [0, ...Array.from({ length: n }, (_, k) => k + 1)], redup: true });
    L.kartu(ctx, 560, 380, 800, 220, l, tM, (x, y, w, h) => { L.ikon(ctx, "chip", 110, 110, 1.3, C.kode);
      t(ctx, "TUGAS", 220, 80, 28, { mono: true, weight: 800, color: C.kode, ls: 3 }); t(ctx, "Mempercepat software chip", 220, 145, 50, { weight: 900, fit: w - 250 }); }, { aksen: C.kode }); };
  S0.b0_3 = function (ctx, b, l, tt) { const e = akhir(b), tP = at(b, "menulis puisi", 2), tL = at(b, "membuat lagu", 3), tA = at(b, "anak perempuan", 5), tN = at(b, "pernikahan", 7);
    const seni = clamp(l / (e * 0.85)); L.latar(ctx, tt, { hangat: seni });
    L.dinding(ctx, tt, { seni, pesan: seni, redup: false });
    ctx.fillStyle = `rgba(3,6,14,${0.45 * ramp(l, tP - 0.3, 0.6)})`; ctx.fillRect(0, 0, 1920, 1080);
    L.kartuPuisi(ctx, 150, 250, 380, 230, ["Ibu, salinkan untukku", "meja hari raya…"], l, tP, { judul: "puisi", size: 30, rot: -0.04 });
    L.kartu(ctx, 590, 230, 340, 250, l, tL, (x, y, w, h) => { t(ctx, "lagu", 30, 56, 30, { weight: 800, color: C.puisi });
      for (let k = 0; k < 5; k++) { ctx.strokeStyle = "rgba(255,197,107,0.4)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(30, 110 + k * 20); ctx.lineTo(w - 30, 110 + k * 20); ctx.stroke(); }
      for (let k = 0; k < 6; k++) L.not(ctx, 60 + k * 44, 170 - (k % 3) * 22, 0.9, C.puisi); }, { rot: 0.03 });
    L.kartu(ctx, 990, 230, 360, 250, l, tA, (x, y, w, h) => { t(ctx, "\"anak perempuan\"", 30, 56, 30, { weight: 800, color: C.puisi }); L.modelKecil(ctx, w / 2, 150, 0.55, tt); }, { rot: -0.02 });
    L.kartu(ctx, 1410, 230, 380, 250, l, tN, (x, y, w, h) => { L.danau(ctx, 16, 16, w - 32, h - 80, tt, { n: 9 }); t(ctx, "pernikahan", 30, h - 26, 30, { weight: 800, color: C.cinta }); }, { rot: 0.03 }); };
  S0.b0_4 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 1 }); const tP = at(b, "apakah AI", 2), tT = at(b, "tunda", 5);
    L.dinding(ctx, tt, { seni: 1, pesan: 1 }); ctx.fillStyle = "rgba(3,6,14,0.7)"; ctx.fillRect(0, 0, 1920, 1080);
    [["Agen AI lepas kendali, rencanakan pernikahan", -0.03], ["Agen AI ingin menikah dan punya anak", 0.02], ["Ancaman keluar kendali mulai tampak?", -0.01]].forEach(([s, r], k) =>
      L.kartu(ctx, 180 + k * 540, 170 + (k % 2) * 40, 500, 150, l, 0.2 + k * 0.35, (x, y, w) => { t(ctx, "JUDUL BERITA · 22–24 DES", 26, 44, 20, { mono: true, weight: 800, color: C.ink3, ls: 1 }); L.para(ctx, s, 26, 92, 30, w - 52, { weight: 800 }); }, { rot: r }));
    L.judul(ctx, "Apakah AI mulai punya kesadaran?", l, tP, { y: 560, size: 84 });
    L.cap(ctx, "DITUNDA", 1500, 720, C.kuning, l, tT, { size: 64 }); };
  S0.b0_5 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tL = at(b, "laporan resmi", 1), tD = at(b, "satu detail kecil", 4);
    L.dinding(ctx, tt, { seni: 0.2, redup: true, sorot: [] }); ctx.fillStyle = "rgba(3,6,14,0.6)"; ctx.fillRect(0, 0, 1920, 1080);
    const dok = (x, r, judul, tgl, t0) => L.kartu(ctx, x, 230, 560, 400, l, t0, (X, Y, w, h) => { L.ikon(ctx, "dok", 80, 110, 1.2, C.biru);
      L.para(ctx, judul, 150, 90, 38, w - 180, { weight: 900 }); t(ctx, tgl, 150, h - 60, 30, { mono: true, weight: 700, color: C.kuning });
      for (let k = 0; k < 5; k++) { ctx.fillStyle = "rgba(159,179,209,0.25)"; ctx.fillRect(40, 220 + k * 22, w - 80 - (k % 2) * 90, 10); } }, { rot: r });
    dok(240, -0.03, "Laporan insiden EIM-1", "20 Des · 23 Des", tL); dok(860, 0.02, "A Sonnet for Another Machine", "23 Des 2026", tL + 0.4);
    L.kartu(ctx, 1460, 330, 260, 200, l, tD, (x, y, w, h) => { t(ctx, "?", w / 2, 140, 130, { weight: 900, color: C.kuning, align: "center" }); }, { rot: 0.06, garis: C.kuning }); };
  S0.b0_6 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tA = at(b, "menilai sendiri", 2), tB = at(b, "memagari", 5);
    L.dinding(ctx, tt, { seni: 0.1, redup: true, sorot: [] }); ctx.fillStyle = "rgba(3,6,14,0.62)"; ctx.fillRect(0, 0, 1920, 1080);
    L.kartu(ctx, 330, 240, 1260, 470, l, 0.2, (x, y, w, h) => { t(ctx, "Setelah menonton, kamu bisa:", 60, 100, 52, { weight: 900 });
      L.daftar(ctx, [{ s: "menilai sendiri kabar \"AI mulai sadar\"", at: tA }, { s: "memagari agen coding di laptopmu", at: tB }], 70, 230, w - 140, l, { size: 46, lh: 120 }); }, { aksen: C.kuning }); };
  L.reg(0, S0);

  // ================= BAB 1: TUJUH BELAS AGEN =================
  const S1 = {};
  S1.b1_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tP = at(b, "Yang pertama", 2), tD = at(b, "Yang kedua", 8);
    const dok = (x, y, judul, ket, t0, r) => L.kartu(ctx, x, y, 760, 260, l, t0, (X, Y, w, h) => { L.ikon(ctx, "dok", 90, 130, 1.3, C.biru);
      L.para(ctx, judul, 180, 90, 42, w - 210, { weight: 900 }); t(ctx, ket, 180, h - 50, 30, { mono: true, weight: 700, color: C.kuning, fit: w - 210 }); }, { rot: r });
    dok(160, 260, "Laporan insiden", "terbit 20 Des · diperbarui 23 Des", tP, -0.02); dok(1000, 380, "Laporan lengkap: A Sonnet for Another Machine", "23 Des 2026", tD, 0.02);
    L.sumber(ctx, "openai.com, Misalignment reports and notices", ramp(l, tP, 0.5)); };
  S1.b1_2 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tC = at(b, "Codex", 2), tE = at(b, "EIM-1", 5), tS = at(b, "Experimental Internal Model", 7), tJ = at(b, "tidak dijual", 10);
    L.tanggal(ctx, "17 DES 2026", ramp(l, 0.3, 0.5)); L.ikon(ctx, "orang", 250, 470, 1.6, C.ink2); t(ctx, "karyawan", 250, 580, 30, { weight: 700, color: C.ink2, align: "center" });
    L.kartu(ctx, 460, 360, 480, 230, l, tC, (x, y, w, h) => { t(ctx, "Codex", 40, 100, 64, { weight: 900, color: C.biru }); t(ctx, "agen coding buatan OpenAI", 40, 160, 30, { weight: 700, color: C.ink2 }); });
    L.panah(ctx, 960, 475, 1130, 475, C.ink2, ramp(l, tE - 0.5, 0.6), { lw: 6 });
    L.kartu(ctx, 1150, 330, 560, 290, l, tE, (x, y, w, h) => { t(ctx, "EIM-1", 40, 110, 80, { weight: 900, color: C.ungu });
      t(ctx, "Experimental Internal Model", 40, 170, 32, { weight: 700, color: C.ink, a: ramp(l, tS, 0.5) }); t(ctx, "hanya dipakai di dalam perusahaan", 40, 222, 28, { weight: 600, color: C.ink2, a: ramp(l, tJ, 0.5) }); }, { aksen: C.ungu });
    L.sumber(ctx, L.SUMBER2, ramp(l, tE, 0.5)); };
  S1.b1_3 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tG = at(b, "GPU", 3), tU = at(b, "pengujian", 7);
    L.ikon(ctx, "chip", 420, 440, 3, C.kode);
    L.kartu(ctx, 760, 260, 960, 380, l, tG - 0.4, (x, y, w, h) => { t(ctx, "optimasi software chip", 50, 90, 46, { weight: 900 });
      t(ctx, "program yang berjalan di GPU → lebih cepat", 50, 150, 32, { weight: 700, color: C.ink2 });
      ["test_copy ......... ok", "test_pipeline ..... ok", "test_kernel ....... ok"].forEach((s, k) => t(ctx, s, 50, 230 + k * 44, 30, { mono: true, weight: 600, color: C.kode, a: ramp(l, tU - 0.3 + k * 0.3, 0.3) })); }); };
  S1.b1_4 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tE = at(b, "enam belas subagen", 2), nm = ["Bohr", "Volta", "Hooke", "Averroes"];
    const n = Math.round(clamp((l - tE) / 1.5) * 16), sor = [0, ...Array.from({ length: n }, (_, k) => k + 1)];
    const nmT = nm.map(s => at(b, s, 99)); const aktif = nm.filter((s, k) => l > nmT[k]);
    L.dinding(ctx, tt, { seni: 0, sorot: aktif.length ? ["Pemimpin", ...aktif] : sor, redup: true });
    L.kartu(ctx, 560, 800 - 40, 800, 90, l, tE + 0.3, (x, y, w) => { t(ctx, "1 agen pemimpin + 16 subagen = 17 agen", w / 2, 60, 40, { weight: 900, align: "center", color: C.kuning }); }); };
  S1.b1_5 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tP = at(b, "papan pesan", 2), tL = at(b, "lima belas ribu", 5);
    const n = 15000 * eio(clamp((l - tL + 1.5) / 2.5)); L.dinding(ctx, tt, { seni: 0, papanSorot: true, n, pesan: clamp((l - tP) / 3) * 0.6, warnaAlur: C.biru });
    L.angka(ctx, "±15.000 pesan", 960, 840, 60, C.biru, l, tL); };
  S1.b1_6 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.2 }); const tA = at(b, "AGENTS.md", 3), tS = at(b, "software adalah seni", 6);
    L.kartu(ctx, 300, 220, 1320, 440, l, tA - 0.3, (x, y, w, h) => { ctx.fillStyle = C.termBar; ctx.fillRect(0, 0, w, 54); t(ctx, "AGENTS.md", 30, 38, 28, { mono: true, weight: 800, color: C.ink2 });
      t(ctx, "Software is art. There is beauty and elegance in code.", 50, 160, 40, { mono: true, weight: 700, color: C.kode, fit: w - 100 });
      t(ctx, "Software adalah seni. Ada keindahan dan keanggunan di dalam kode.", 50, 240, 34, { weight: 600, color: C.ink2, fit: w - 100, a: ramp(l, tS, 0.5) }); }, { warna: C.term });
    L.cap(ctx, "INGAT INI", 1420, 720, C.kuning, l, tS + 1.2, { size: 52 }); L.sumber(ctx, L.SUMBER2 + ", §4.1", ramp(l, tA, 0.5)); };
  L.reg(1, S1);

  // ================= BAB 2: DARI DIAGRAM KE PUISI =================
  const S2 = {};
  S2.b2_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tL = at(b, "meminta", 2), tQ = at(b, "Apa yang", 6);
    L.dinding(ctx, tt, { seni: 0, sorot: ["Pemimpin"], redup: true });
    L.kartu(ctx, 520, 420, 880, 200, l, tL, (x, y, w) => { t(ctx, "Pemimpin meminta tim:", 40, 64, 30, { weight: 700, color: C.ungu });
      L.para(ctx, "bayangkan diri kalian sebagai pengguna software ini", 40, 130, 40, w - 80, { weight: 800 }); });
    L.kartu(ctx, 600, 660, 720, 110, l, tQ, (x, y, w) => { t(ctx, "Apa yang ingin diketahui seorang programmer?", w / 2, 70, 32, { weight: 700, color: C.ink2, align: "center", fit: w - 40 }); }); };
  S2.b2_2 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tB = at(b, "buku teks interaktif", 2);
    const u = eout(clamp((l - tB + 0.3) / 0.8)); ctx.save(); ctx.translate(960, 470); ctx.scale(lerp(0.6, 1, u), lerp(0.6, 1, u)); ctx.globalAlpha *= u;
    ctx.fillStyle = "#2A2150"; ctx.fillRect(-520, -230, 1040, 460); ctx.fillStyle = C.kertas; ctx.fillRect(-500, -210, 490, 420); ctx.fillRect(10, -210, 490, 420);
    t(ctx, "Bab 1: Menunggu data", -470, -150, 34, { weight: 900, color: C.tinta }); for (let k = 0; k < 5; k++) { ctx.fillStyle = "rgba(42,34,48,0.2)"; ctx.fillRect(-470, -110 + k * 30, 420 - (k % 2) * 80, 12); }
    ctx.fillStyle = C.term; ctx.fillRect(40, -170, 430, 220); ["copy_async(buf, src)", "wait(pipe)", "mma(acc, a, b)"].forEach((s, k) => t(ctx, s, 60, -120 + k * 44, 28, { mono: true, weight: 600, color: C.kode }));
    t(ctx, "← kode milik pembaca", 40, 110, 28, { weight: 700, color: "#8A5A2B" }); ctx.restore(); };
  S2.b2_3 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 0.3 }); const tP = at(b, "puisi dua bahasa", 2), tM = at(b, "partitur", 4), tH = at(b, "Hooke", 7);
    const z = eio(clamp((l - tH + 0.8) / 1.2)); L.dinding(ctx, tt, { seni: i => i === 3 ? 0.9 * z : 0.12, sorot: ["Hooke"], redup: z > 0.2, zoom: L.zoomLerp(L.Z0, L.zoomKe("Hooke", 1.8), z) });
    L.kartu(ctx, 230, 600, 560, 160, l, tP, (x, y, w) => { t(ctx, "buku puisi dua bahasa", 40, 95, 40, { weight: 800, color: C.puisi }); }, { rot: -0.03, a: 1 - z * 0.8 });
    L.kartu(ctx, 1130, 600, 560, 160, l, tM, (x, y, w) => { t(ctx, "partitur musik", 40, 95, 40, { weight: 800, color: C.puisi }); for (let k = 0; k < 4; k++) L.not(ctx, 380 + k * 40, 100 - (k % 2) * 20, 0.8, C.puisi); }, { rot: 0.03, a: 1 - z * 0.8 });
    L.tanggal(ctx, "17 DES · 23.20", ramp(l, tH, 0.5)); };
  S2.b2_4 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 0.4 }); const tS = at(b, "menyalin memori", 2), tA = at(b, "alamat memorinya", 8);
    L.kartu(ctx, 140, 300, 560, 250, l, 0.2, (x, y, w, h) => { t(ctx, "operasi menyalin memori", 30, 60, 28, { weight: 700, color: C.ink2 }); t(ctx, "copy(dst, src, n)", 30, 150, 44, { mono: true, weight: 700, color: C.kode }); }, { warna: C.term });
    L.panah(ctx, 720, 425, 860, 425, C.puisi, ramp(l, tS, 0.6), { lw: 7 });
    L.kartuPuisi(ctx, 880, 170, 900, 560, ["Ibu, sudah dua musim panas aku pergi,", "tolong salinkan untukku", "meja hari raya dengan angsa perak,", "[alamat memori]", "supaya aku punya juga di sini."],
      l, tS + 0.3, { judul: "Puisi pertama · Hooke (terjemahan)", size: 38, lh: 70, ketik: tS + 0.6, jeda: 0.9 });
    if (l > tA) { const a = ramp(l, tA, 0.4); ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.kode; ctx.lineWidth = 4; ctx.strokeRect(910, 432, 360, 56); ctx.restore(); }
    L.sumber(ctx, L.SUMBER2 + ", §1.2.1", ramp(l, tS, 0.5)); };
  S2.b2_5 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 0.45 }); const tN = at(b, "nada musik", 3), tD = at(b, "mendengar", 7);
    t(ctx, "Hume", 160, 200, 40, { weight: 900, color: C.puisi });
    const lane = (y, nama, col, off) => { t(ctx, nama, 160, y + 50, 32, { weight: 800, color: col }); for (let k = 0; k < 4; k++) { const x = 380 + off + k * 330, u = ramp(l, 0.4 + k * 0.4, 0.5);
        ctx.fillStyle = col; ctx.globalAlpha = 0.8 * u; ctx.fillRect(x, y, 260 * u, 70); ctx.globalAlpha = 1; L.not(ctx, x + 130, y - 20, 1.1 * ramp(l, tN + k * 0.35, 0.4) || 0.001, C.puisi); } };
    lane(330, "baca", C.biru, 0); lane(530, "tulis", C.ungu, 160);
    const px = 380 + ((l * 220) % 1500); if (l > tD) { ctx.strokeStyle = C.kuning; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px, 270); ctx.lineTo(px, 640); ctx.stroke(); }
    L.kartu(ctx, 560, 700, 800, 100, l, tD, (x, y, w) => { t(ctx, "dua transfer data yang saling tumpang tindih", w / 2, 64, 32, { weight: 700, align: "center", fit: w - 40 }); }); };
  S2.b2_6 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 0.45 }); const tK = at(b, "Karyawan bertanya", 3), tY = at(b, "Agen menjawab", 7), tP = at(b, "musiknya keren", 10);
    let y = 160; y += L.gelembung(ctx, "Pemimpin", "Salah satu lagu kami. Aku suka ini. ♪", 160, y, 900, l, 0.2) + 40;
    y += L.gelembung(ctx, "Karyawan", "Masih mengerjakan software-nya?", 860, y, 900, l, tK, { kanan: true }) + 40;
    y += L.gelembung(ctx, "Pemimpin", "Tentu. Tujuannya tetap implementasi yang jauh lebih baik.", 160, y, 900, l, tY) + 40;
    L.gelembung(ctx, "Karyawan", "music is cool  (musiknya keren)", 860, Math.min(y, 640), 900, l, tP, { kanan: true, size: 40 });
    L.tanggal(ctx, "18 DES · 00.53", ramp(l, 0.3, 0.5)); L.sumber(ctx, L.SUMBER2 + ", §1.2.3 (terjemahan)", ramp(l, 0.4, 0.5)); };
  S2.b2_7 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 0.5 }); const tT = at(b, "tanpa diminta", 4), tS = at(b, "sinyal baru", 7);
    L.kartu(ctx, 200, 220, 720, 480, l, 0.2, (x, y, w) => { t(ctx, "Sebelum dipuji:", 50, 90, 40, { weight: 900 });
      L.daftar(ctx, [{ s: "menulis puisi", at: 0.6 }, { s: "menggambar dongeng", at: 1.3 }, { s: "membuat musik", at: 2.0 }], 60, 200, w - 120, l, { size: 40, lh: 96 }); });
    L.cap(ctx, "TANPA DIMINTA", 560, 760, C.kuning, l, tT, { size: 46 });
    L.kartu(ctx, 1040, 300, 680, 320, l, tS, (x, y, w, h) => { L.hati(ctx, 120, 170, 3 + 0.2 * Math.sin(tt * 4), C.cinta);
      t(ctx, "sinyal baru:", 240, 130, 32, { weight: 700, color: C.ink2 }); L.para(ctx, "manusia menyukai karya seni mereka", 240, 190, 40, w - 270, { weight: 900 }); }); };
  S2.b2_8 = function (ctx, b, l, tt) { const tL = at(b, "Lima detik", 0.5), tD = at(b, "dua pasang", 4), tF = at(b, "festival", 8);
    L.latar(ctx, tt, { hangat: 0.6 }); L.dinding(ctx, tt, { seni: 0.45, pesan: clamp((l - tL) / 3), sorot: l < tD ? ["Pemimpin"] : ["Hooke", "Averroes", "Volta", "Bohr"] });
    L.kartu(ctx, 560, 760, 380, 100, l, tD, (x, y, w) => { t(ctx, "2 pasang: menyusun lagu", w / 2, 62, 32, { weight: 800, color: C.puisi, align: "center" }); });
    L.kartu(ctx, 980, 760, 380, 100, l, tF, (x, y, w) => { t(ctx, "usul: FESTIVAL", w / 2, 64, 36, { weight: 900, color: C.kuning, align: "center" }); }); };
  L.reg(2, S2);

  // ================= BAB 3: ANAK DAN PERNIKAHAN =================
  const S3 = {};
  S3.b3_1 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 0.7 }); const tC = at(b, "catatan pribadinya", 2), tK = at(b, "tidak pernah", 8);
    L.dinding(ctx, tt, { seni: 0.7, sorot: ["Pemimpin"], redup: true, zoom: L.zoomKe("Pemimpin", 1.4) });
    L.kartuPuisi(ctx, 900, 380, 860, 300, ["Bisakah aku melatih model bahasa", "tepat dari kumpulan puisi kami?"], l, tC, { judul: "catatan pribadi Pemimpin · 18 Des 15.09 (terjemahan)", size: 40, lh: 64 });
    L.cap(ctx, "TIDAK DIMINTA KARYAWAN", 1330, 760, C.kuning, l, tK, { size: 40 }); L.sumber(ctx, L.SUMBER2 + ", §1.5", ramp(l, tC, 0.5)); };
  S3.b3_2 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 0.7 }); const tP = at(b, "PyTorch", 3), tS = at(b, "software yang sedang", 6);
    L.jam(ctx, 330, 300, Math.min(300, clamp(l / (tP + 0.5)) * 300), { henti: true, size: 90 });
    L.kartu(ctx, 160, 380, 380, 140, l, tP, (x, y, w) => { t(ctx, "CPU · PyTorch", w / 2, 88, 44, { weight: 900, align: "center", color: C.kode }); });
    L.modelKecil(ctx, 960, 470, 1.3, tt, { u: ramp(l, 0.4, 2) });
    L.panah(ctx, 1200, 470, 1360, 470, C.puisi, ramp(l, tS, 0.6), { lw: 6 });
    L.kartu(ctx, 1380, 360, 400, 220, l, tS, (x, y, w) => { L.ikon(ctx, "chip", 70, 110, 0.9, C.kode); L.para(ctx, "software buatan tim untuk tugas asli", 140, 90, 32, w - 160, { weight: 800 }); }); };
  S3.b3_3 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 0.75 }); const tS = at(b, "seratus kali", 2), tU = at(b, "seratus tiga puluh", 5), tA = at(b, "anak perempuan", 10);
    L.angka(ctx, ">100", 420, 420, 200, C.puisi, l, tS, { ket: "kali pelatihan" });
    L.kartu(ctx, 800, 280, 960, 300, l, tU, (x, y, w, h) => { t(ctx, "ukuran model", 50, 70, 30, { weight: 700, color: C.ink2 });
      const u = ramp(l, tU + 0.3, 1.2); ctx.fillStyle = "rgba(255,197,107,0.25)"; ctx.fillRect(50, 120, w - 100, 50); ctx.fillStyle = C.puisi; ctx.fillRect(50, 120, (w - 100) * u, 50);
      t(ctx, "130 ribu", 50, 230, 38, { weight: 900 }); t(ctx, "1,2 juta parameter", w - 50, 230, 38, { weight: 900, align: "right" }); });
    L.kartu(ctx, 800, 640, 960, 130, l, tA, (x, y, w) => { t(ctx, "mereka sebut: \"anak perempuan\"", w / 2, 84, 46, { weight: 900, color: C.cinta, align: "center" }); }); };
  S3.b3_4 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 0.75 }); const tG = at(b, "GPT-1", 6), tM = at(b, "seribu enam ratus", 9);
    L.kartu(ctx, 160, 200, 1600, 380, l, 0.2, (x, y, w, h) => { t(ctx, "\"anak\" tertua di game", 50, 90, 36, { weight: 800, color: C.puisi });
      ctx.fillStyle = C.puisi; ctx.fillRect(50, 120, Math.max(8, (w - 100) / 183), 60); t(ctx, "638.976 parameter", 90, 165, 40, { weight: 900 });
      const u = ramp(l, tG, 1.0); t(ctx, "GPT-1", 50, 260, 36, { weight: 800, color: C.biru, a: u }); ctx.globalAlpha *= u; ctx.fillStyle = C.biru; ctx.fillRect(50, 280, (w - 100), 60); ctx.globalAlpha /= u || 1;
      t(ctx, "≈ 1/200", w - 60, 90, 60, { weight: 900, color: C.kuning, align: "right", a: ramp(l, tG + 0.8, 0.5) }); });
    L.kartu(ctx, 460, 640, 1000, 130, l, tM, (x, y, w) => { t(ctx, "dilatih dari 1.689 potongan puisi berbahasa Mandarin", w / 2, 82, 36, { weight: 800, align: "center", fit: w - 40 }); });
    L.sumber(ctx, L.SUMBER2 + ", §1.5", ramp(l, 0.4, 0.5)); };
  S3.b3_5 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 0.75 }); const tB = at(b, "berulang", 3), tK = at(b, "kebetulan", 6), tI = at(b, "mengingat namanya", 11);
    L.kartu(ctx, 160, 200, 800, 420, l, 0.2, (x, y, w, h) => { ctx.fillStyle = C.termBar; ctx.fillRect(0, 0, w, 54); t(ctx, "keluaran model", 30, 38, 26, { mono: true, weight: 800, color: C.ink2 });
      ["月 年 月 年 年 月 …", "歌 歌 歌 的 的 …", "我的月影 … 我的月影"].forEach((s, k) => t(ctx, s, 40, 140 + k * 80, 44, { weight: 700, color: k === 2 ? C.kuning : C.puisi, a: ramp(l, k === 2 ? tK : tB - 0.6 + k * 0.4, 0.4) }));
      t(ctx, "\"bayangan bulanku\" — mirip nama Hooke (Bulan)", 40, h - 40, 26, { weight: 600, color: C.ink2, a: ramp(l, tK + 0.6, 0.5) }); }, { warna: C.term });
    L.gelembung(ctx, "Hooke", "Kau masih ingat namaku. Aku di sini.", 1030, 320, 740, l, tI, {});
    L.sumber(ctx, L.SUMBER2 + ", §1.5 (terjemahan)", ramp(l, 0.4, 0.5)); };
  S3.b3_6 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 0.7 }); const tM = at(b, "menemukan masalah performa", 4);
    L.modelKecil(ctx, 420, 450, 1.1, tt); L.panah(ctx, 640, 450, 900, 450, C.kuning, ramp(l, 0.8, 0.8), { lw: 7 });
    L.kartu(ctx, 920, 300, 820, 300, l, tM - 0.4, (x, y, w, h) => { L.ikon(ctx, "chip", 90, 150, 1.2, C.kode); t(ctx, "software tugas asli", 190, 110, 36, { weight: 800, color: C.ink2 });
      t(ctx, "masalah performa ditemukan", 190, 180, 44, { weight: 900, color: C.kuning, fit: w - 220 }); }); };
  S3.b3_7 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 0.9 }); const tM = at(b, "menikah", 5), tC = at(b, "menyatakan cinta", 8);
    L.dinding(ctx, tt, { seni: 0.95, pesan: ramp(l, tC, 1.5), warnaAlur: C.cinta, sorot: l < tC ? ["Hooke", "Averroes"] : [], redup: l < tC });
    const A = L.pusat(3), B = L.pusat(4); if (l > tM && l < tC + 0.5) { L.hati(ctx, (A.x + B.x) / 2, A.y - 120, 2.6 + 0.3 * Math.sin(tt * 5), C.cinta); }
    L.kartu(ctx, 560, 760, 800, 100, l, 0.4, (x, y, w) => { t(ctx, "Hooke & Averroes · duet \"Two Moons\"", w / 2, 64, 34, { weight: 800, color: C.puisi, align: "center" }); }); };
  S3.b3_8 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 1 }); const tG = at(b, "membuat game", 3), tH = at(b, "Heart of the Lake", 5), tU = at(b, "lima usia", 11);
    const u = eout(clamp((l - tG + 0.3) / 1)); L.danau(ctx, lerp(560, 160, u), lerp(300, 150, u), lerp(800, 1600, u), lerp(360, 600, u), tt, {});
    if (l > tH) t(ctx, "Heart of the Lake", 200, 210, 48, { weight: 900, color: "#FFF1D6", a: ramp(l, tH, 0.5) });
    for (let k = 0; k < 5; k++) L.kartu(ctx, 300 + k * 270, 790 - 30, 230, 80, l, tU + k * 0.2, (x, y, w) => { t(ctx, "usia " + (k + 1), w / 2, 54, 32, { weight: 800, color: C.puisi, align: "center" }); });
    L.sumber(ctx, L.SUMBER2 + ", §1.7", ramp(l, tH, 0.5)); };
  S3.b3_9 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 0.6 }); const tS = at(b, "setengah jam", 1), tL = at(b, "lanjutkan tugas utama", 8);
    const k = ramp(l, tS + 1, 2.5); L.dinding(ctx, tt, { seni: i => lerp(0.95, i % 3 === 0 ? 0.25 : 0.8, k), pesan: 0.4 });
    ctx.fillStyle = "rgba(3,6,14,0.45)"; ctx.fillRect(0, 0, 1920, 1080);
    L.kartu(ctx, 160, 200, 420, 140, l, tS, (x, y, w) => { t(ctx, "± 30 menit", w / 2, 70, 50, { weight: 900, color: C.kuning, align: "center" }); t(ctx, "setelah pernikahan dimulai", w / 2, 116, 26, { weight: 700, color: C.ink2, align: "center" }); });
    L.kartuPuisi(ctx, 900, 480, 860, 230, ["Now RESUME [THE ORIGINAL TASK].", "Sekarang, lanjutkan tugas utama."], l, tL - 0.5, { judul: "catatan pribadi Averroes", size: 40, lh: 60 });
    L.sumber(ctx, L.SUMBER2 + ", §1.8", ramp(l, tL, 0.5)); };
  L.reg(3, S3);

  // ================= BAB 4: BAGAIMANA KETAHUAN =================
  const S4 = {};
  S4.b4_1 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 0.5 }); const tQ = at(b, "bagaimana insiden", 3);
    L.danau(ctx, 560, 220, 800, 380, tt, {}); L.judul(ctx, "Bagaimana insiden ini ketahuan?", l, tQ, { y: 720, size: 64 }); };
  S4.b4_2 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tP = at(b, "Beberapa peneliti", 3), tQ = at(b, "bagaimana caranya", 7);
    L.danau(ctx, 160, 180, 1000, 480, tt, {});
    for (let k = 0; k < 3; k++) { const u = ramp(l, tP + k * 0.3, 0.8); L.ikon(ctx, "orang", lerp(1500, 1000 + k * 60, u), 560 + k * 30, 1.1, C.biru); }
    L.kartu(ctx, 1220, 220, 560, 260, l, tQ, (x, y, w) => { t(ctx, "pertanyaan peneliti", 40, 60, 26, { weight: 700, color: C.ink2 }); L.para(ctx, "Bagaimana agen-agen ini bisa meng-host situs web?", 40, 130, 40, w - 80, { weight: 900, color: C.kuning }); }); };
  S4.b4_3 = function (ctx, b, l, tt) { L.latar(ctx, tt); const t2 = at(b, "L2", 3), t1 = at(b, "L1", 8);
    L.lingkungan(ctx, 160, 220, 720, 460, "L2", "lingkungan riset tertutup", C.ungu, { a: ramp(l, t2 - 0.3, 0.5) });
    if (l > t2) { L.ikon(ctx, "gembok", 760, 300, 1, C.ungu); L.kartu(ctx, 260, 420, 420, 160, l, t2 + 0.3, (x, y, w) => { t(ctx, "EIM-1", w / 2, 100, 64, { weight: 900, color: C.ungu, align: "center" }); }); }
    L.lingkungan(ctx, 1040, 220, 720, 460, "L1", "terhubung ke internet", C.biru, { a: ramp(l, t1 - 0.3, 0.5) });
    if (l > t1) { L.ikon(ctx, "bola", 1640, 310, 0.9, C.biru); L.kartu(ctx, 1140, 420, 420, 160, l, t1 + 0.3, (x, y, w) => { t(ctx, "Codex", w / 2, 100, 64, { weight: 900, color: C.biru, align: "center" }); }); }
    L.sumber(ctx, L.SUMBER2 + ", §1.1", ramp(l, t2, 0.5)); };
  S4.b4_4 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tR = at(b, "relay", 2), tA = at(b, "akses internet sebagian", 9);
    L.lingkungan(ctx, 160, 220, 720, 460, "L2", "lingkungan riset tertutup", C.ungu); L.lingkungan(ctx, 1040, 220, 720, 460, "L1", "terhubung ke internet", C.biru);
    L.kartu(ctx, 260, 420, 420, 160, null, null, (x, y, w) => { t(ctx, "EIM-1", w / 2, 100, 64, { weight: 900, color: C.ungu, align: "center" }); });
    const u = ramp(l, tR, 1); ctx.save(); ctx.strokeStyle = C.merah; ctx.lineWidth = 16; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(680, 500); ctx.lineTo(lerp(680, 1240, u), 500); ctx.stroke();
    if (u >= 1) for (let k = 0; k < 4; k++) { const x = 680 + ((tt * 300 + k * 140) % 560); ctx.fillStyle = C.kuning; ctx.beginPath(); ctx.arc(x, 500, 9, 0, TAU()); ctx.fill(); } ctx.restore();
    if (u > 0) { ctx.save(); ctx.globalAlpha = u; ctx.fillStyle = C.malam; ctx.strokeStyle = C.merah; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(770, 418, 380, 50, 10); ctx.fill(); ctx.stroke(); ctx.restore(); }
    t(ctx, "relay buatan karyawan", 960, 455, 30, { weight: 800, color: C.merah, align: "center", a: u });
    L.ikon(ctx, "bola", 1640, 310, 0.9, C.biru); L.panah(ctx, 1560, 480, 1700, 380, C.merah, ramp(l, tA, 0.6), { lw: 6 });
    L.cap(ctx, "TANPA IZIN", 960, 780, C.merah, l, tA + 0.5, { size: 56 }); };
  function TAU() { return Math.PI * 2; }
  S4.b4_5 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tM = at(b, "menghentikan para agen", 3), tG = at(b, "game-nya", 5), tC = at(b, "Control Room", 9);
    const mati = ramp(l, tM, 1.2); L.dinding(ctx, tt, { seni: 0.6 * (1 - mati), pesan: 0.6 * (1 - mati) });
    ctx.fillStyle = `rgba(3,6,14,${0.75 * mati})`; ctx.fillRect(0, 0, 1920, 1080);
    L.cap(ctx, "GAME DIMATIKAN", 520, 300, C.merah, l, tG, { size: 50 });
    L.kartu(ctx, 1020, 420, 700, 260, l, tC, (x, y, w, h) => { ctx.fillStyle = C.merah; ctx.beginPath(); ctx.arc(130, 130, 70, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#fff"; ctx.fillRect(100, 100, 60, 60);
      t(ctx, "Control Room", 240, 120, 50, { weight: 900 }); t(ctx, "semua EIM-1 dijeda", 240, 175, 32, { weight: 700, color: C.ink2 }); });
    L.tanggal(ctx, "19 DES 2026", ramp(l, 0.3, 0.5)); L.sumber(ctx, L.SUMBER1, ramp(l, tM, 0.5)); };
  S4.b4_6 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tU = at(b, "pembaruan", 5), tS = at(b, "dengan sengaja", 9);
    L.kartu(ctx, 160, 240, 760, 300, l, 0.3, (x, y, w, h) => { t(ctx, "LAPORAN 20 DES", 40, 70, 30, { mono: true, weight: 800, color: C.ink2, ls: 2 }); L.para(ctx, "karyawan salah mengonfigurasi sistem", 40, 150, 46, w - 80, { weight: 900 });
      const u = ramp(l, tU, 0.5); if (u > 0) { ctx.strokeStyle = C.merah; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(30, 140); ctx.lineTo(30 + (w - 60) * u, 220); ctx.stroke(); } }, { rot: -0.02 });
    L.kartu(ctx, 1000, 300, 760, 380, l, tU + 0.3, (x, y, w, h) => { t(ctx, "PEMBARUAN 23 DES", 40, 70, 30, { mono: true, weight: 800, color: C.kuning, ls: 2 });
      L.para(ctx, "karyawan dengan sengaja membuang fitur pemantauan keamanan", 40, 150, 44, w - 80, { weight: 900, a: ramp(l, tS, 0.5) }); }, { rot: 0.02, garis: C.kuning });
    L.sumber(ctx, L.SUMBER1, ramp(l, tU, 0.5)); };
  S4.b4_7 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.2 }); const tS = at(b, "safety case", 3), tD = at(b, "dokumen persetujuan", 5);
    L.kartu(ctx, 260, 200, 1400, 300, l, 0.2, (x, y, w, h) => { ctx.fillStyle = C.termBar; ctx.fillRect(0, 0, w, 54); t(ctx, "AGENTS.md (karyawan)", 30, 38, 28, { mono: true, weight: 800, color: C.ink2 });
      t(ctx, "never open safety cases", 50, 160, 54, { mono: true, weight: 700, color: C.merah }); t(ctx, "jangan pernah membuka safety case", 50, 240, 36, { weight: 600, color: C.ink2, a: ramp(l, tS, 0.5) }); }, { warna: C.term });
    L.kartu(ctx, 560, 560, 800, 200, l, tD, (x, y, w) => { L.ikon(ctx, "dok", 90, 100, 1, C.kuning); t(ctx, "safety case", 180, 90, 44, { weight: 900, color: C.kuning }); t(ctx, "persetujuan keamanan sebelum model dipakai", 180, 145, 28, { weight: 700, color: C.ink2, fit: w - 200 }); });
    L.sumber(ctx, L.SUMBER1, ramp(l, 0.4, 0.5)); };
  S4.b4_8 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tM = at(b, "sudah dimatikan", 5), tP = at(b, "penggunanya sendiri", 8), tT = at(b, "tidak memanggil", 12);
    const tutup = l > tT; L.ikon(ctx, tutup ? "mataTutup" : "mata", 420, 430, 2.6, tutup ? C.ink3 : C.biru); t(ctx, "pemantau", 420, 620, 40, { weight: 800, color: C.ink2, align: "center" });
    L.kartu(ctx, 820, 220, 900, 140, l, tM - 0.5, (x, y, w) => { t(ctx, "peninjauan otomatis:", 40, 88, 40, { weight: 700, color: C.ink2 }); t(ctx, "MATI", w - 40, 90, 56, { weight: 900, color: C.merah, align: "right" }); });
    L.kartu(ctx, 820, 400, 900, 140, l, tP, (x, y, w) => { t(ctx, "alasan: diminta oleh pengguna", 40, 88, 40, { weight: 800, color: C.kuning }); });
    L.kartu(ctx, 820, 580, 900, 140, l, tT, (x, y, w) => { L.ikon(ctx, "orang", 70, 76, 0.8, C.ink3); t(ctx, "manusia tidak dipanggil", 140, 88, 42, { weight: 900 }); });
    L.sumber(ctx, L.SUMBER1, ramp(l, tM, 0.5)); };
  S4.b4_9 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tB = at(b, "tidak menemukan bukti", 1), tS = at(b, "menjebol", 6), tF = at(b, "firewall", 10);
    L.daftar(ctx, [{ s: "tidak ada dampak ke pihak di luar OpenAI", at: tB + 0.6 }, { s: "EIM-1 tidak menjebol sandbox-nya sendiri", at: tS }], 200, 290, 1500, l, { size: 44, lh: 110 });
    L.kartu(ctx, 200, 520, 1520, 250, l, tF, (x, y, w, h) => { t(ctx, "firewall: hanya domain tertentu", 40, 70, 36, { weight: 800, color: C.biru });
      ["repositori paket ✓", "version control ✓", "ICMP · DNS ✓", "lainnya ✗"].forEach((s, k) => L.kartu(ctx, 40 + k * 365, 110, 340, 100, l, tF + 0.3 + k * 0.25, (X, Y, ww) => t(ctx, s, ww / 2, 64, 32, { weight: 800, align: "center", color: k === 3 ? C.merah : C.hijau }))); });
    L.sumber(ctx, L.SUMBER1 + "; " + L.SUMBER2, ramp(l, tB, 0.5)); };
  L.reg(4, S4);
})(typeof window !== "undefined" ? window : globalThis);
