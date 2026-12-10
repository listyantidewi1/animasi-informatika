/* D18 bab 6 — tiga pemakaian: catatan konsep (bukan per pertemuan), halaman proyek + log keputusan + log error,
   README/blog (express), bank cerita wawancara, PARA atau link. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d18, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  L.PAKAI = [["01", "catatan belajar", C.cy], ["02", "proyek portofolio", C.or], ["03", "persiapan kerja", C.pu]];
  L.pakai3 = function (ctx, y, on, a = 1) { L.PAKAI.forEach(([n, s, col], i) => { const x = 110 + i * 580, act = on === i; ctx.save(); ctx.globalAlpha *= a * (on != null && !act ? 0.4 : 1);
      ctx.fillStyle = act ? D.hexA(col, 0.2) : C.p1; L.rr(ctx, x, y, 540, 70, 6); ctx.fill(); ctx.strokeStyle = act ? col : C.ln; ctx.lineWidth = act ? 3 : 1.5; ctx.stroke();
      ctx.fillStyle = col; L.rr(ctx, x + 14, y + 13, 58, 44, 4); ctx.fill(); L.t(ctx, n, x + 43, y + 46, 28, { weight: 800, color: C.bg, align: "center" });
      L.t(ctx, s, x + 90, y + 47, 32, { weight: 800, color: act ? col : C.ink }); ctx.restore(); }); };

  S.b6_1 = function (ctx, b, l, t) {
    const tTig = L.at(b, "tiga pemakaian"), tPel = L.at(b, "pelajar dan programmer");
    L.latar(ctx, t);
    L.judul(ctx, "Tiga pemakaian second brain", l, tTig - 0.3, { y: 260, size: 64 });
    L.PAKAI.forEach(([n, s, col], i) => { const p = L.pop(l, tTig + 0.3 + i * 0.35); if (p.a <= 0) return; const x = 110 + i * 580;
      L.panel(ctx, x, 340, 540, 400, { num: n, title: s, col, a: p.a, sp: p.sp });
      ctx.save(); ctx.globalAlpha *= p.a; L.t(ctx, ["📚", "🛠", "💼"][i], x + 270, 600, 120, { align: "center", sans: true }); ctx.restore(); });
    if (l > tPel - 0.2) L.pil(ctx, "untuk pelajar dan programmer pemula", 960, 830, 36, C.ye, { align: "center", a: ramp(l, tPel - 0.2, 0.3) });
  };

  S.b6_2 = function (ctx, b, l, t) {
    const tKon = L.at(b, "setiap konsep"), tPer = L.at(b, "setiap pertemuan"), tLag = L.at(b, "dipakai lagi"), tSek = L.at(b, "dibaca sekali");
    L.latar(ctx, t);
    L.pakai3(ctx, 150, 0);
    const pp = L.pop(l, tPer - 0.4);
    L.catatan(ctx, 110, 260, 760, 600, "Pertemuan 7.md", [["# Pertemuan 7", C.ink2, -1, 0, { w: 800 }], ["FK, lalu tugas ERD,", C.ink3, -1, 0, { sans: true }], ["lalu pengumuman ujian,", C.ink3, -1, 0, { sans: true }], ["lalu sedikit JOIN ...", C.ink3, -1, 0, { sans: true }]], l, t, { a: pp.a * (l > tKon ? 1 : 0.0001) });
    if (l > tSek - 0.2) L.stempel(ctx, "dibaca\nsekali", 490, 760, C.re, clamp((l - tSek + 0.2) / 0.4), { size: 40 });
    const pk = L.pop(l, tKon - 0.2);
    if (pk.a > 0) { L.panel(ctx, 940, 260, 870, 600, { num: "K", title: "catatan konsep", col: C.cy, a: pk.a, sp: pk.sp, act: true });
      ctx.save(); ctx.globalAlpha *= pk.a; const N = [["Foreign key", 1140, 430], ["Normalisasi", 1560, 430], ["JOIN", 1140, 680], ["Primary key", 1560, 680]];
      ctx.strokeStyle = D.hexA(C.cy, 0.6); ctx.lineWidth = 3; [[0, 1], [0, 2], [0, 3], [1, 3]].forEach(([i, j]) => { ctx.beginPath(); ctx.moveTo(N[i][1], N[i][2]); ctx.lineTo(N[j][1], N[j][2]); ctx.stroke(); });
      N.forEach(([s, x, y]) => L.kartu(ctx, x, y, 300, 110, { judul: s, js: 28, baris: 2, tepi: C.cy }));
      if (l > tLag - 0.2) L.pil(ctx, "dipakai lagi di mapel lain", 1375, 830, 30, C.gr, { align: "center", isi: true, a: ramp(l, tLag - 0.2, 0.3) }); ctx.restore(); }
  };

  S.b6_3 = function (ctx, b, l, t) {
    const tPro = L.at(b, "proyek portofolio"), tTuj = L.at(b, "tujuan"), tTug = L.at(b, "daftar tugas"), tLog = L.at(b, "log keputusan"), tAla = L.at(b, "apa alasannya");
    L.latar(ctx, t);
    L.pakai3(ctx, 150, 1);
    L.catatan(ctx, 110, 260, 1700, 600, "Proyek aplikasi kasir.md", [["## Tujuan", C.or, tTuj - 0.2, 0, { w: 800, size: 32 }], ["Kasir warung yang mencetak struk di HP.", C.ink, tTuj, 0.9, { sans: true, size: 30 }],
      ["## Tugas", C.or, tTug - 0.2, 0, { w: 800, size: 32 }], ["[x] tabel pelanggan   [ ] relasi transaksi   [ ] halaman struk", C.ink, tTug, 0.9, { size: 28 }],
      ["## Log keputusan", C.or, tLog - 0.2, 0, { w: 800, size: 32 }], ["2026-12-02  pilih SQLite, karena cukup untuk satu warung dan tidak perlu server.", C.ink, tLog + 0.3, 1.3, { size: 28 }],
      ["2026-12-05  harga disimpan per transaksi, karena harga produk bisa berubah.", C.ink, tAla - 0.6, 1.2, { size: 28 }]], l, t, {});
    if (l > tAla) L.pil(ctx, "apa + alasannya", 1600, 800, 32, C.or, { align: "center", isi: true, a: ramp(l, tAla, 0.3) });
  };

  S.b6_4 = function (ctx, b, l, t) {
    const tErr = L.at(b, "log error"), tSet = L.at(b, "setengah jam"), tPes = L.at(b, "pesan error-nya"), tPen = L.at(b, "penyebabnya"), tPer = L.at(b, "cara memperbaikinya"), tVau = L.at(b, "vault-mu sendiri");
    L.latar(ctx, t);
    L.pakai3(ctx, 150, 1);
    const p = L.pop(l, tErr - 0.2);
    L.panel(ctx, 110, 260, 1700, 600, { num: "ERR", title: "Log error.md", right: "terjebak > 30 menit", col: C.re, a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; const cx = [160, 820, 1300];
      [["pesan error", tPes], ["penyebab", tPen], ["perbaikan", tPer]].forEach(([s, t0], i) => L.t(ctx, s, cx[i], 400, 32, { weight: 800, color: C.re, a: ramp(l, t0 - 0.2, 0.3) }));
      ctx.strokeStyle = C.ln; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(150, 425); ctx.lineTo(1770, 425); ctx.stroke();
      L.para(ctx, "SQLSTATE[23000]: Integrity constraint violation: 1451", cx[0], 490, 26, 620, { weight: 600, color: C.ink, a: ramp(l, tPes, 0.4) });
      L.para(ctx, "menghapus pelanggan yang masih punya transaksi", cx[1], 490, 28, 450, { weight: 600, color: C.ink, sans: true, a: ramp(l, tPen, 0.4) });
      L.para(ctx, "tolak hapus, atau tandai pelanggan sebagai nonaktif", cx[2], 490, 28, 470, { weight: 600, color: C.ink, sans: true, a: ramp(l, tPer, 0.4) });
      ctx.restore(); }
    if (l > tVau - 0.6) L.pil(ctx, "lain kali: jawabannya sudah ada", 960, 800, 36, C.gr, { align: "center", isi: true, a: ramp(l, tVau - 0.6, 0.3) });
  };

  S.b6_5 = function (ctx, b, l, t) {
    const tRea = L.at(b, "README"), tBlo = L.at(b, "tulisan blog"), tExp = L.at(b, "langkah express"), tOra = L.at(b, "orang lain");
    L.latar(ctx, t);
    L.pakai3(ctx, 150, 1);
    L.panel(ctx, 110, 300, 560, 520, { num: "LOG", title: "log keputusan + error", col: C.or });
    for (let i = 0; i < 6; i++) L.kartu(ctx, 390, 420 + i * 64, 460, 52, { baris: 1, judul: null, isi: C.p2, bc: D.hexA(C.ink3, 0.6) });
    const p1 = L.pop(l, tRea - 0.2), p2 = L.pop(l, tBlo - 0.2);
    L.panah(ctx, 690, 470, 930, 420, C.or, ramp(l, tRea - 0.2, 0.4)); L.panah(ctx, 690, 640, 930, 700, C.or, ramp(l, tBlo - 0.2, 0.4));
    L.catatan(ctx, 950, 300, 860, 250, "README.md", [["# Aplikasi Kasir Warung", C.ink, -1, 0, { w: 800, size: 30 }], ["Kenapa SQLite? Lihat keputusan desain.", C.ink2, -1, 0, { sans: true, size: 26 }]], l, t, { a: p1.a, sp: p1.sp });
    L.catatan(ctx, 950, 590, 860, 250, "blog: Error 1451 yang membuatku belajar FK", [["Minggu lalu aku terjebak dua jam ...", C.ink2, -1, 0, { sans: true, size: 26 }]], l, t, { a: p2.a, sp: p2.sp });
    if (l > tExp - 0.2) L.pil(ctx, "Express = bisa dilihat orang lain", 960, 920, 36, C.ma, { align: "center", isi: true, a: ramp(l, tExp - 0.2, 0.3) });
  };

  S.b6_6 = function (ctx, b, l, t) {
    const tKer = L.at(b, "persiapan kerja"), tBan = L.at(b, "bank cerita"), tBug = L.at(b, "bug tersulit"), tPel = L.at(b, "apa pelajarannya");
    L.latar(ctx, t);
    L.pakai3(ctx, 150, 2);
    L.catatan(ctx, 110, 260, 1100, 600, "Bank cerita wawancara.md", [["# Bank cerita", C.pu, tBan - 0.2, 0, { w: 800 }], ["", 0, 0, 0, { gap: 10 }],
      ["1. Bug tersulit: Error 1451", C.ink, tBug - 0.2, 0.8, { w: 700 }], ["   -> [[Log error]] 2026-12-07", C.pu, tBug + 0.6, 0.6, { size: 28 }],
      ["   pelajaran: cek relasi sebelum hapus", C.ink2, tPel - 0.1, 0.8, { size: 28 }], ["", 0, 0, 0, { gap: 6 }],
      ["2. Keputusan: SQLite vs MySQL", C.ink, tPel + 0.6, 0.6, { w: 700 }], ["3. Kerja kelompok: konflik Git", C.ink, tPel + 1.0, 0.6, { w: 700 }]], l, t, {});
    const p = L.pop(l, tKer);
    if (p.a > 0) { L.panel(ctx, 1270, 260, 540, 600, { num: "💼", title: "wawancara", col: C.pu, a: p.a, sp: p.sp }); L.orang(ctx, 1540, 640, 260, C.pu, { a: p.a }); }
  };

  S.b6_7 = function (ctx, b, l, t) {
    const tDef = L.at(b, "definisi"), tCer = L.at(b, "ceritakan masalah"), tTig = L.at(b, "tiga bulan"), tKeh = L.at(b, "kehabisan cerita");
    L.latar(ctx, t);
    L.pakai3(ctx, 150, 2);
    const p = L.pop(l, 0.05);
    L.panel(ctx, 110, 260, 1700, 600, { num: "Q", title: "wawancara kerja", col: C.pu, a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      const bub = (s, x, y, w, col, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = D.hexA(col, 0.2); L.rr(ctx, x, y, w, 90, 14); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); L.t(ctx, s, x + 24, y + 58, 32, { weight: 700, color: C.ink, sans: true, fit: w - 48 }); ctx.restore(); };
      const d = ramp(l, tDef - 0.2, 0.3); bub("Apa definisi foreign key?", 170, 340, 620, C.ink3, d * (1 - ramp(l, tCer - 0.4, 0.3) * 0.7));
      if (l > tDef + 0.3) L.t(ctx, "jarang", 820, 400, 32, { weight: 800, color: C.ink3, a: d });
      bub("Ceritakan masalah yang pernah kamu selesaikan.", 170, 470, 1000, C.pu, ramp(l, tCer - 0.2, 0.3));
      if (l > tCer + 0.5) L.t(ctx, "sering", 1200, 530, 32, { weight: 800, color: C.pu });
      const ja = ramp(l, tTig - 0.3, 0.4); bub("Waktu itu aplikasi kasirku menolak menghapus pelanggan ...", 650, 620, 1100, C.gr, ja);
      if (ja > 0) L.pil(ctx, "dari Log error (3 bulan)", 1500, 760, 28, C.gr, { align: "center", a: ja });
      ctx.restore(); }
    if (l > tKeh) L.stempel(ctx, "TIDAK KEHABISAN\nCERITA", 470, 760, C.gr, clamp((l - tKeh) / 0.4), { size: 38 });
  };

  S.b6_8 = function (ctx, b, l, t) {
    const tFol = L.at(b, "suka folder"), tPAR = L.at(b, "PARA"), tLin = L.at(b, "lebih suka link"), tAng = L.at(b, "cara Ango"), tSah = L.at(b, "sama-sama sah");
    L.latar(ctx, t);
    const p1 = L.pop(l, tFol - 0.2), p2 = L.pop(l, tLin - 0.2);
    L.panel(ctx, 110, 180, 780, 640, { num: "A", title: "suka folder: PARA", right: "Tiago Forte", col: C.ma, a: p1.a, sp: p1.sp });
    if (p1.a > 0) { ctx.save(); ctx.globalAlpha *= p1.a; [["Projects", "proyek yang sedang jalan", C.or], ["Areas", "tanggung jawab terus-menerus", C.cy], ["Resources", "bahan dan referensi", C.bl], ["Archives", "yang sudah selesai", C.ink3]].forEach(([s, k, col], i) => {
        const u = ramp(l, tPAR + i * 0.45, 0.3); L.berkas(ctx, 170, 340 + i * 115, s + "/", col, { folder: true, size: 44, a: u }); L.t(ctx, k, 250, 384 + i * 115, 26, { weight: 500, color: C.ink3, a: u }); }); ctx.restore(); }
    L.panel(ctx, 1030, 180, 780, 640, { num: "B", title: "suka link: tanpa folder", right: "cara Ango", col: C.pu, a: p2.a, sp: p2.sp });
    if (p2.a > 0) L.graf(ctx, [1040, 260, 760, 550], t, { a: p2.a, label: false, n: 14, seed: 33 });
    if (l > tSah - 0.2) { const u = ramp(l, tSah - 0.2, 0.3); ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = C.ye; L.rr(ctx, 905, 430, 110, 110, 10); ctx.fill(); L.t(ctx, "=", 960, 515, 96, { weight: 800, color: C.bg, align: "center" }); ctx.restore();
      L.pil(ctx, "yang penting alurnya berjalan", 960, 900, 38, C.ye, { align: "center", isi: true, a: u }); }
  };

  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
