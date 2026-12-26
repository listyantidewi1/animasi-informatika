/* D36 bab 5-8 — jasa war tiket dan modus lain (termasuk pengakuan warganet di X), lima langkah memeriksa sebelum transfer,
   kalau sudah terlanjur (hapus, simpan bukti, lapor IASC/bank/polisi), penutup. Semua angka dari SUMBER.md. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d36, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const SJ = "Jakarta Globe 16 Jul 2026; Kompas, Jawa Pos (Jul 2026)";

  // ================= BAB 5: JASA WAR TIKET DAN MODUS LAINNYA =================
  const S5 = {};
  S5.b5_1 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.5 }); const tJ = at(b, "jasa titip", 6), tB = at(b, "berebut tiket", 15);
    for (let k = 0; k < 8; k++) { const y = 230 + k * 75, a = ramp(l, tJ + k * 0.08, 0.3); ctx.globalAlpha = a; L.ikon(ctx, "orang", 300, y, 0.6, C.ungu); L.panah(ctx, 350, y, 780, 500, C.ink3, a, { lw: 3 }); }
    ctx.globalAlpha = 1;
    L.kartu(ctx, 800, 400, 360, 200, l, tJ, (x, y, w, h) => { t(ctx, "jasa war", w / 2, 90, 50, { weight: 900, align: "center", color: C.kuning }); t(ctx, "/ jastip", w / 2, 150, 36, { weight: 700, align: "center", color: C.ink2 }); }, { aksen: C.kuning });
    L.panah(ctx, 1180, 500, 1400, 500, C.kuning, ramp(l, tB, 0.5), { lw: 8 });
    L.kartu(ctx, 1420, 380, 360, 240, l, tB, (x, y, w, h) => { t(ctx, "penjualan dibuka", w / 2, 80, 32, { weight: 800, align: "center", color: C.ink2 }); t(ctx, "antrean", w / 2, 160, 56, { weight: 900, align: "center" }); }); };
  S5.b5_2 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tP = at(b, "puluhan ARMY", 3), tR = at(b, "dua koma satu", 21), tU = at(b, "uang kembali", 32);
    ["Surabaya", "Sidoarjo", "Papua", "Jepang"].forEach((s, k) => L.kartu(ctx, 180 + k * 400, 190, 360, 120, l, at(b, s, tP + k * 0.4), (x, y, w, h) => t(ctx, s, w / 2, 78, 44, { weight: 900, align: "center" })));
    L.angka(ctx, "Rp2,1–5 juta", 620, 560, 100, C.kuning, l, tR, { ket: "per tiket", fit: 820 });
    L.gelembung(ctx, "janji jasa war", "Kalau gagal dapat tiket, uang kembali.", 1120, 440, 640, l, tU, { size: 40, kanan: true });
    L.tanggal(ctx, "JULI 2026 · LAPOR POLISI", ramp(l, 0.3, 0.5)); L.sumber(ctx, SJ, ramp(l, tP, 0.5)); };
  S5.b5_3 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const t15 = at(b, "lima belas tiket", 7), tM = at(b, "dua miliar", 40), tB = at(b, "belum ada putusan", 52);
    for (let k = 0; k < 15; k++) { const a = ramp(l, t15 + k * 0.05, 0.3); ctx.save(); ctx.globalAlpha *= a; ctx.translate(240 + (k % 5) * 110, 260 + Math.floor(k / 5) * 80); ctx.rotate(-0.08); ctx.fillStyle = C.kertas; L.rr(ctx, -45, -26, 90, 52, 8); ctx.fill(); ctx.fillStyle = C.ungu2; ctx.fillRect(-45, -26, 20, 52); ctx.restore(); }
    t(ctx, "15 tiket didapat", 460, 560, 44, { weight: 900, align: "center", a: ramp(l, t15 + 0.8, 0.4) });
    for (let k = 0; k < 48; k++) { ctx.globalAlpha = ramp(l, t15 + 1 + k * 0.02, 0.3) * 0.9; L.ikon(ctx, "orang", 1000 + (k % 12) * 62, 250 + Math.floor(k / 12) * 72, 0.45, C.ink2); }
    ctx.globalAlpha = 1; t(ctx, "puluhan pembeli", 1340, 560, 44, { weight: 900, align: "center", a: ramp(l, t15 + 1.5, 0.4) });
    L.angka(ctx, "> Rp2 miliar", 960, 730, 80, C.merah, l, tM, { ket: "total klaim, termasuk paket wisata luar negeri" });
    L.label(ctx, "laporan polisi, belum ada putusan", 1180, 180, C.kuning, ramp(l, tB, 0.5)); L.sumber(ctx, SJ, ramp(l, t15, 0.5)); };
  S5.b5_4 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tE = at(b, "enam puluh pembeli", 15), tJ = at(b, "janji bertemu", 20), tM = at(b, "menunggu berjam-jam", 30), tT = at(b, "tidak ada", 50);
    // pos tunggu dekat stadion: kerumunan kecil + jam
    for (let k = 0; k < 9; k++) { const a = ramp(l, tE + k * 0.08, 0.3); if (a <= 0) continue; ctx.save(); ctx.globalAlpha *= a;
      (k % 2 ? L.fan : L.fan2)(ctx, 980 + (k % 5) * 150, 900 + Math.floor(k / 5) * 10 - (k >= 5 ? 40 : 0), k >= 5 ? 300 : 340, tt, { seed: 40 + k, pose: l > tM ? (k % 3 ? "pegangHP" : "garuk") : "berdiri", top: ["#6B4FD8", "#2FB59F", "#C2477F", "#4A64D8"][k % 4], face: l > tT ? "sedih" : "netral" }); ctx.restore(); }
    if (l > tM) { const jam = 15 + Math.min(6, (l - tM) * 1.5); L.kartu(ctx, 1400, 160, 340, 140, null, null, (x, y, w, h) => t(ctx, String(Math.floor(jam)).padStart(2, "0") + ":" + String(Math.floor((jam % 1) * 60)).padStart(2, "0"), w / 2, 100, 72, { weight: 900, align: "center", mono: true, color: C.kuning }), {}); }
    // unggahan X disamarkan
    L.kartu(ctx, 140, 170, 760, 480, l, 0.3, (x, y, w, h) => { ctx.fillStyle = "#4A3A80"; ctx.beginPath(); ctx.arc(60, 64, 28, 0, Math.PI * 2); ctx.fill(); t(ctx, "@akun_disamarkan", 104, 72, 28, { weight: 800, color: C.ink2 });
      L.para(ctx, "Buka jastip, ada ±60 pembeli. Janjian di dekat stadion, tapi penjualnya menghilang. Malamnya mengaku tiketnya tidak ada.", 40, 150, 36, w - 80, { weight: 700 }); }, { aksen: C.ink3 });
    L.label(ctx, "pengakuan warganet di X · 25 Des · belum dikonfirmasi polisi", 140, 720, C.kuning, ramp(l, 0.6, 0.5)); };
  S5.b5_5 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tL = at(b, "login akun", 9), tE = at(b, "e-voucher lalu", 25), tS = at(b, "siapa pun yang memegang", 33), tK = at(b, "dibawa kabur", 49);
    // kartu akun -> diserahkan ke jasa war
    const u = eio(clamp((l - tL - 0.3) / 1.2)), ax = lerp(240, 1060, u);
    L.kartu(ctx, ax, 230, 520, 300, l, tL - 0.3, (x, y, w, h) => { t(ctx, "AKUN TIKET", 40, 64, 26, { mono: true, weight: 800, color: C.toska, ls: 2 });
      t(ctx, "email   " + L.V.email, 40, 140, 30, { mono: true, weight: 700, fit: w - 80 }); t(ctx, "password  ••••••••", 40, 200, 30, { mono: true, weight: 700 });
      L.ikon(ctx, "kunci", w - 110, 250, 0.8, C.kuning); }, { aksen: C.toska });
    t(ctx, "pembeli", 300, 600, 36, { weight: 800, color: C.ink2, align: "center", a: 1 - u * 0.6 }); t(ctx, "jasa war", 1320, 600, 36, { weight: 800, color: C.kuning, align: "center", a: u });
    if (l > tE) { const p = L.pop(l, tE); ctx.save(); ctx.globalAlpha *= p.a; L.voucher(ctx, 1600, 220, 200, { rot: 0.06, tt }); ctx.restore(); }
    L.kartu(ctx, 340, 660, 1240, 130, l, tS, (x, y, w, h) => t(ctx, "Yang memegang login = bisa membuka e-voucher", w / 2, 86, 46, { weight: 900, align: "center", color: C.kuning, fit: w - 60 }));
    L.label(ctx, "pengakuan warganet di X", 140, 180, C.kuning, ramp(l, 0.4, 0.5)); L.cap(ctx, "DIBAWA KABUR", 1500, 560, C.merah, l, tK, { size: 46, isi: true }); };
  S5.b5_6 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.6 }); const tS = at(b, "sebelas menit", 14), tP = at(b, "pasti dapat", 21), tB = at(b, "tanda bahaya", 26);
    L.gelembung(ctx, "tawaran", "Dijamin PASTI DAPAT tiket!", 460, 300, 1000, l, tP - 0.3, { size: 50 });
    L.cap(ctx, "TANDA BAHAYA", 960, 720, C.merah, l, tB, { size: 80, isi: true }); t(ctx, "penjualan habis ±11 menit", 960, 220, 40, { weight: 800, color: C.ink2, align: "center", a: ramp(l, tS, 0.4) }); };
  S5.b5_7 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tD = at(b, "uang muka", 10), tH = at(b, "lalu menghilang", 14), tK = at(b, "foto KTP", 20), tV = at(b, "video call", 23), tH2 = at(b, "tetap menghilang", 31);
    const alur = (y, langkah, col) => langkah.forEach(([s, t0], k) => { L.kartu(ctx, 160 + k * 560, y, 480, 170, l, t0, (x, yy, w, h) => t(ctx, s, w / 2, 102, 44, { weight: 900, align: "center", fit: w - 40, color: k === langkah.length - 1 ? C.merah : C.ink }), { aksen: k === langkah.length - 1 ? C.merah : col });
      if (k) L.panah(ctx, 160 + k * 560 - 70, y + 85, 160 + k * 560 - 10, y + 85, C.ink2, ramp(l, t0 - 0.2, 0.3), { lw: 5 }); });
    alur(220, [["minta DP 50%", tD - 0.3], ["uang ditransfer", tD + 0.8], ["penjual hilang", tH]], C.oranye);
    alur(520, [["kirim foto KTP", tK], ["mau video call", tV], ["tetap hilang", tH2]], C.oranye);
    L.sumber(ctx, "CNBC Indonesia, 22 Jun 2026", ramp(l, tD, 0.5)); };
  S5.b5_8 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tS = at(b, "satu e-voucher", 2), tN = at(b, "orang terkenal", 16), tK = at(b, "Kaspersky", 21);
    // satu voucher -> banyak pembeli
    L.voucher(ctx, 180, 200, 220, { tt, a: ramp(l, tS, 0.4) }); for (let k = 0; k < 4; k++) { L.panah(ctx, 420, 340, 560, 220 + k * 80, C.ink2, ramp(l, tS + 0.6 + k * 0.15, 0.3), { lw: 3 }); ctx.globalAlpha = ramp(l, tS + 0.6 + k * 0.15, 0.3); L.ikon(ctx, "orang", 600, 220 + k * 80, 0.5, C.ungu); ctx.globalAlpha = 1; }
    L.label(ctx, "dugaan", 180, 180, C.kuning, ramp(l, tS + 0.4, 0.4));
    L.kartu(ctx, 760, 220, 460, 300, l, tN, (x, y, w, h) => { t(ctx, "nama orang terkenal", w / 2, 110, 36, { weight: 900, align: "center", fit: w - 40 }); t(ctx, "DICATUT", w / 2, 200, 60, { weight: 900, align: "center", color: C.merah }); }, { aksen: C.merah });
    L.kartu(ctx, 1300, 220, 460, 300, l, tK, (x, y, w, h) => { ctx.fillStyle = "#0F0A22"; ctx.fillRect(30, 40, w - 60, 56); t(ctx, "situs-penggemar-resmi.xyz", 50, 78, 26, { mono: true, weight: 700, color: C.merah, fit: w - 100 });
      t(ctx, "situs tiruan", w / 2, 180, 44, { weight: 900, align: "center" }); t(ctx, "mencuri data kartu", w / 2, 240, 32, { weight: 700, align: "center", color: C.ink2 }); }, { aksen: C.merah });
    L.sumber(ctx, "Harian Sentana (dugaan); Liputan6, 21 Feb 2026 (temuan Kaspersky)", ramp(l, tS, 0.5)); };
  S5.b5_9 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.6 }); const tT = at(b, "trik yang sama", 7), tB = at(b, "dibuat atau dipinjam", 20);
    [["foto KTP", -0.06], ["tangkapan layar", 0.04], ["video call", -0.02], ["bukti transfer", 0.05]].forEach(([s, r], k) => L.kartu(ctx, 200 + k * 400, 300 + (k % 2) * 40, 340, 220, l, tT + k * 0.3, (x, y, w, h) => {
      t(ctx, "BUKTI", w / 2, 70, 26, { mono: true, weight: 800, color: C.ink2, align: "center", ls: 2 }); t(ctx, s, w / 2, 150, 40, { weight: 900, align: "center", fit: w - 40 }); }, { rot: r }));
    L.cap(ctx, "BISA DIBUAT ATAU DIPINJAM", 960, 720, C.kuning, l, tB, { size: 58, isi: true }); };
  L.reg(5, S5);

  // ================= BAB 6: MEMERIKSA SEBELUM TRANSFER =================
  const S6 = {}; const LANGKAH = ["Beli lewat kanal resmi", "Ingat aturan nama", "Jangan berikan password/OTP", "Jangan transfer ke rekening beda nama", "Jangan unggah e-voucher"];
  const daftar = (ctx, l, n, aktif, tAt) => L.kartu(ctx, 110, 150, 760, 680, null, null, (x, y, w, h) => { t(ctx, "SEBELUM TRANSFER", 40, 70, 28, { mono: true, weight: 800, color: C.toska, ls: 2 });
    LANGKAH.forEach((s, k) => { const on = k < n, ak = k === aktif; const yy = 160 + k * 110; ctx.save(); ctx.globalAlpha *= on ? 1 : 0.3;
      if (ak) { ctx.fillStyle = "rgba(63,224,200,0.12)"; L.rr(ctx, 20, yy - 62, w - 40, 96, 12); ctx.fill(); }
      t(ctx, String(k + 1), 70, yy, 56, { weight: 900, color: ak ? C.toska : C.ink2, align: "center" }); t(ctx, s, 130, yy - 4, 34, { weight: ak ? 900 : 700, fit: w - 170 }); ctx.restore(); }); });
  S6.b6_1 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tL = at(b, "lima langkah", 9); const n = Math.round(clamp((l - tL) / 1.5) * 5);
    daftar(ctx, l, n, -1); L.ikon(ctx, "perisai", 1340, 480, 3.2, C.toska); };
  S6.b6_2 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tI = at(b, "akun Instagram", 15), tE = at(b, "email dari", 18);
    daftar(ctx, l, 5, 0);
    L.kartu(ctx, 960, 220, 820, 200, l, tI - 0.3, (x, y, w, h) => { L.ikon(ctx, "kamera", 90, 100, 1, C.pink); t(ctx, "Akun Instagram promotor", 180, 90, 40, { weight: 900, fit: w - 220 }); t(ctx, "pengumuman resmi", 180, 145, 30, { weight: 700, color: C.ink2 }); });
    L.kartu(ctx, 960, 470, 820, 200, l, tE - 0.3, (x, y, w, h) => { L.ikon(ctx, "dok", 90, 100, 1, C.biru); t(ctx, "Email dari tiket.com", 180, 90, 40, { weight: 900, fit: w - 220 }); t(ctx, "untuk pembeli resmi", 180, 145, 30, { weight: 700, color: C.ink2 }); }); };
  S6.b6_3 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tN = at(b, "Nama di identitas", 5), tO = at(b, "atas nama orang lain", 14), tD = at(b, "sudah ditukar", 40);
    daftar(ctx, l, 5, 1);
    const pv = L.voucher(ctx, 980, 200, 300, { tt, sorot: l > tN ? ["nama"] : [], tandai: { nama: C.toska } });
    L.ktp(ctx, 1330, 320, 420, { nama: l > tO ? "RINA AYU" : L.V.nama, label: l > tO ? "BEDA NAMA" : null, labelCol: C.merah, labelA: clamp((l - tO - 0.3) * 3), rot: 0.03 });
    t(ctx, l > tO ? "≠" : "=", 1300, 520, 90, { weight: 900, color: l > tO ? C.merah : C.toska, align: "center", a: ramp(l, tN, 0.4) });
    L.cap(ctx, "BISA DITUKAR LEBIH DULU", 1370, 760, C.merah, l, tD, { size: 40, isi: true }); };
  S6.b6_4 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tP = at(b, "password atau kode OTP", 5), tN = at(b, "sama nilainya", 20), tG = at(b, "ganti password", 30);
    daftar(ctx, l, 5, 2);
    L.kartu(ctx, 980, 200, 780, 300, l, tP - 0.3, (x, y, w, h) => { t(ctx, "password  ••••••••", 40, 100, 40, { mono: true, weight: 800 }); t(ctx, "kode OTP  4 8 2 • • •", 40, 180, 40, { mono: true, weight: 800 });
      ctx.strokeStyle = C.merah; ctx.lineWidth = 8; const u = clamp((l - tP - 0.8) / 0.4); if (u > 0) { ctx.beginPath(); ctx.moveTo(w - 160, 60); ctx.lineTo(w - 160 + 100 * u, 60 + 160 * u); ctx.moveTo(w - 60, 60); ctx.lineTo(w - 60 - 100 * u, 60 + 160 * u); ctx.stroke(); } });
    L.kartu(ctx, 980, 560, 780, 140, l, tN, (x, y, w, h) => t(ctx, "login akun = tiketmu", w / 2, 92, 50, { weight: 900, align: "center", color: C.kuning }));
    L.cap(ctx, "SUDAH TERLANJUR? GANTI PASSWORD", 1370, 800, C.toska, l, tG, { size: 36, isi: true }); };
  S6.b6_5 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tR = at(b, "rekening pribadi", 5), tM = at(b, "terlalu murah", 19), tF = at(b, "Foto KTP", 21), tH = at(b, "di bawah harga pasar", 40);
    daftar(ctx, l, 5, 3);
    L.hp(ctx, 1150, 470, 600, (c, w, h, t2) => K.kit.layar.transfer(c, w, h, { t: t2, ringkas: true, nominal: "Rp6.000.000", ke: "Nama berbeda", app: "Bank", peringatan: l > tR + 1 ? "Nama penerima beda dengan penjual" : false }), { t: tt });
    L.kartu(ctx, 1420, 200, 380, 220, l, tF, (x, y, w, h) => { t(ctx, "foto KTP", w / 2, 80, 38, { weight: 900, align: "center" }); t(ctx, "video call", w / 2, 140, 38, { weight: 900, align: "center" }); t(ctx, "bukan bukti", w / 2, 196, 32, { weight: 800, align: "center", color: C.merah }); }, { aksen: C.merah });
    L.kartu(ctx, 1420, 480, 380, 220, l, tM, (x, y, w, h) => { t(ctx, "terlalu murah?", w / 2, 90, 40, { weight: 900, align: "center", color: C.kuning }); L.para(ctx, "bisa tiket hasil penukaran curang", 30, 150, 28, w - 60, { weight: 700, color: C.ink2, a: ramp(l, tH, 0.4) }); }, { aksen: C.kuning }); };
  S6.b6_6 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tS = at(b, "sama sekali", 5), tN = at(b, "Nama, nomor pesanan", 15), tF = at(b, "foto suasana", 30);
    daftar(ctx, l, 5, 4);
    L.voucher(ctx, 980, 170, 320, { tt, stiker: 1, coret: ramp(l, tS + 0.3, 0.4), sorot: l > tN ? ["nama", "order", "email", "link"] : [], tandai: { nama: C.merah, order: C.merah, email: C.merah, link: C.merah } });
    L.kartu(ctx, 1380, 260, 400, 420, l, tF - 0.3, (x, y, w, h) => { ctx.save(); L.rr(ctx, 20, 20, w - 40, h - 120, 12); ctx.clip(); ctx.fillStyle = "#1A1238"; ctx.fillRect(20, 20, w - 40, h - 120);
        ctx.strokeStyle = C.toska; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(w / 2, 240, 200, 60, 0, Math.PI, Math.PI * 2); ctx.stroke(); L.orang(ctx, w / 2, h - 90, 220, tt, { pose: "lega", face: "senang", outfit: "hoodie", top: "#6B4FD8", hair: "hijab", hijab: "#B48CFF", skin: 2 }); ctx.restore();
      t(ctx, "foto suasana saja", w / 2, h - 40, 34, { weight: 900, align: "center", color: C.toska }); }, { aksen: C.toska }); };
  S6.b6_7 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); daftar(ctx, l, 5, -1);
    L.cap(ctx, "DAFTAR PERIKSA DI DESKRIPSI", 1340, 460, C.kuning, l, at(b, "daftar periksa", 2), { size: 44, isi: true }); };
  L.reg(6, S6);

  // ================= BAB 7: KALAU SUDAH TERLANJUR =================
  const S7 = {};
  S7.b7_1 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tT = at(b, "mentransfer uang", 6), tU = at(b, "mengunggah foto", 11);
    L.kartu(ctx, 220, 260, 680, 400, l, tT - 0.3, (x, y, w, h) => { L.ikon(ctx, "uang", w / 2, 150, 1.8, C.hijau); t(ctx, "sudah transfer", w / 2, 320, 50, { weight: 900, align: "center" }); }, { aksen: C.hijau });
    L.kartu(ctx, 1020, 260, 680, 400, l, tU - 0.3, (x, y, w, h) => { L.ikon(ctx, "kamera", w / 2, 150, 1.8, C.pink); t(ctx, "sudah mengunggah", w / 2, 320, 50, { weight: 900, align: "center" }); }, { aksen: C.pink }); };
  S7.b7_2 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tH = at(b, "segera hapus", 3), tC = at(b, "layanan pelanggan", 9), tA = at(b, "paling awal", 30);
    L.kartu(ctx, 300, 180, 1320, 560, l, 0.2, (x, y, w, h) => { t(ctx, "KALAU SUDAH MENGUNGGAH", 50, 70, 30, { mono: true, weight: 800, color: C.pink, ls: 2 });
      L.daftar(ctx, [{ s: "hapus foto e-voucher", at: tH }, { s: "hubungi layanan pelanggan resmi (lihat email pembelian)", at: tC }, { s: "datang di jam penukaran paling awal", at: tA }], 60, 210, w - 120, l, { size: 42, lh: 120 }); }, { aksen: C.pink }); };
  S7.b7_3 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const T = [["tangkapan layar percakapan", at(b, "tangkapan layar", 11)], ["bukti transfer", at(b, "bukti transfer", 14)], ["nama + nomor rekening tujuan", at(b, "nomor rekening", 18)], ["nama akun + tautannya", at(b, "nama akun", 22)], ["tanggal kejadian", at(b, "tanggal kejadian", 27)]];
    L.kartu(ctx, 160, 150, 1000, 680, l, 0.2, (x, y, w, h) => { t(ctx, "SIMPAN BUKTI DULU", 50, 70, 30, { mono: true, weight: 800, color: C.kuning, ls: 2 });
      L.daftar(ctx, T.map(([s, a]) => ({ s, at: a })), 60, 180, w - 120, l, { size: 40, lh: 104 }); }, { aksen: C.kuning });
    // map bukti
    ctx.save(); ctx.translate(1460, 480); ctx.fillStyle = "#3B2A78"; L.rr(ctx, -200, -150, 400, 300, 18); ctx.fill(); ctx.fillStyle = "#5B43B0"; L.rr(ctx, -200, -190, 180, 60, 12); ctx.fill();
    const n = T.filter(([, a]) => l > a).length; for (let k = 0; k < n; k++) { ctx.fillStyle = C.kertas; ctx.save(); ctx.rotate(-0.1 + k * 0.05); L.rr(ctx, -150 + k * 10, -120 - k * 12, 260, 160, 8); ctx.fill(); ctx.restore(); }
    ctx.restore(); t(ctx, "folder bukti", 1460, 700, 36, { weight: 800, color: C.ink2, align: "center" }); };
  S7.b7_4 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tB = at(b, "bank atau aplikasi", 3), tI = at(b, "Indonesia Anti-Scam Centre", 12);
    L.kartu(ctx, 200, 230, 680, 360, l, tB - 0.3, (x, y, w, h) => { t(ctx, "1", 60, 120, 90, { weight: 900, color: C.toska }); L.para(ctx, "bank atau aplikasi pembayaran yang kamu pakai", 160, 100, 42, w - 200, { weight: 900 }); }, { aksen: C.toska });
    L.kartu(ctx, 1000, 230, 720, 360, l, tI - 0.3, (x, y, w, h) => { t(ctx, "atau", 60, 90, 34, { weight: 700, color: C.ink2 }); t(ctx, "Indonesia Anti-Scam Centre", 60, 170, 44, { weight: 900, fit: w - 120 });
      ctx.fillStyle = "#0F0A22"; L.rr(ctx, 60, 220, w - 120, 80, 12); ctx.fill(); t(ctx, "iasc.ojk.go.id", w / 2, 276, 48, { mono: true, weight: 800, color: C.kuning, align: "center" }); }, { aksen: C.kuning });
    L.ikon(ctx, "lapor", 960, 760, 1.2, C.kuning); };
  S7.b7_5 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tD = at(b, "ditunda", 8), tB = at(b, "diblokir", 13), tJ = at(b, "beberapa jam", 24);
    // grafik peluang menurun terhadap waktu
    const x0 = 260, y0 = 760, w = 900, h = 460; ctx.strokeStyle = C.ink3; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, y0 - h); ctx.lineTo(x0, y0); ctx.lineTo(x0 + w, y0); ctx.stroke();
    const u = eout(clamp((l - 0.3) / Math.max(1, tJ))); ctx.strokeStyle = C.toska; ctx.lineWidth = 8; ctx.beginPath(); for (let k = 0; k <= 60 * u; k++) { const s = k / 60, yy = y0 - h * Math.exp(-3 * s) * 0.95; k ? ctx.lineTo(x0 + s * w, yy) : ctx.moveTo(x0 + s * w, yy); } ctx.stroke();
    t(ctx, "peluang dana diselamatkan", x0 + 20, y0 - h - 20, 32, { weight: 800, color: C.ink2 }); t(ctx, "waktu sejak transfer →", x0 + w, y0 + 50, 30, { weight: 700, color: C.ink2, align: "right" });
    L.cap(ctx, "LAPOR SECEPATNYA", x0 + 240, y0 - h + 80, C.toska, l, tD - 0.4, { size: 40, isi: true });
    L.kartu(ctx, 1260, 260, 520, 420, l, tD, (x, y, w2, h2) => { L.daftar(ctx, [{ s: "transaksi ditunda", at: tD }, { s: "rekening diblokir", at: tB }, { s: "sisa dana bisa diselamatkan", at: tB + 1.2 }], 30, 110, w2 - 60, l, { size: 34, lh: 110 }); }, { aksen: C.toska });
    L.sumber(ctx, "OJK; Kontan (data IASC per 31 Agu 2026)", ramp(l, tD, 0.5)); };
  S7.b7_6 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.55 }); const tP = at(b, "laporan polisi", 3), tS = at(b, "sehari setelah", 22);
    L.kartu(ctx, 260, 220, 640, 440, l, tP - 0.3, (x, y, w, h) => { L.ikon(ctx, "dok", 110, 150, 1.6, C.biru); L.para(ctx, "laporan polisi + semua bukti", 200, 120, 46, w - 240, { weight: 900 }); }, { aksen: C.biru });
    L.kartu(ctx, 1020, 220, 640, 440, l, tS - 0.6, (x, y, w, h) => { t(ctx, "3 DES", 60, 130, 64, { weight: 900, color: C.ink2 }); t(ctx, "lapor", 300, 125, 40, { weight: 700 }); t(ctx, "4 DES", 60, 290, 64, { weight: 900, color: C.toska }); t(ctx, "ditangkap", 300, 285, 40, { weight: 800, color: C.toska });
      t(ctx, "kasus 13 tiket (Jakarta Barat)", 60, h - 40, 28, { weight: 700, color: C.ink2 }); }, { aksen: C.toska }); };
  L.reg(7, S7);

  // ================= BAB 8: PENUTUP =================
  const S8 = {};
  S8.b8_2 = function (ctx, b, l, tt) { const tK = at(b, "kolom komentar", 30), e = D.speechEnd(b);
    L.latar(ctx, tt, { gelap: 0.45 + 0.3 * ramp(l, e, 3) });
    L.kartu(ctx, 220, 200, 700, 300, l, 0.4, (x, y, w, h) => { t(ctx, "BAGIKAN", 40, 66, 28, { mono: true, weight: 800, color: C.toska, ls: 2 }); L.para(ctx, "ke teman yang masih berburu atau akan menukar tiket", 40, 140, 42, w - 80, { weight: 900 }); }, { aksen: C.toska });
    L.kartu(ctx, 1000, 280, 720, 340, l, tK - 1.5, (x, y, w, h) => { t(ctx, "TULIS DI KOMENTAR", 40, 66, 28, { mono: true, weight: 800, color: C.pink, ls: 2 });
      L.para(ctx, "Pernah hampir tertipu tiket konser? Ceritakan modusnya.", 40, 140, 42, w - 80, { weight: 800 }); }, { aksen: C.pink }); };
  L.reg(8, S8);
})(typeof window !== "undefined" ? window : globalThis);
