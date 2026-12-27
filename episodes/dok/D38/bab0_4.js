/* D38 bab 0-4 — kait (aplikasi tagihan jadi + 34 test lulus, lalu papan audit kosong), cara kami menguji (artikel, permintaan,
   CLAUDE.md bawaan Laravel, dua percobaan), hasil kerja Claude Code, pemeriksaan 1 (data guru lain) dan 2 (query berulang).
   Angka dan keluaran terminal: log/*.json (uji asli 27 Des 2026). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d38, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const SA = "dev.to · Younes (younares) · 24 Des 2026";
  const H = {};   // hasil papan per bab (dipakai ulang)
  H.kosong = [];
  // stempel pojok di atas terminal (lapisan atas)
  const stempelPojok = (s, l, t0, o = {}) => D.post(c => { if (l < t0) return; c.save(); c.fillStyle = "rgba(246,239,225,0.96)"; const p = clamp((l - t0) / 0.25);
    c.globalAlpha *= p; c.beginPath(); c.roundRect(1380, 690, 400, 130, 14); c.fill(); c.restore(); L.stempel(c, s, 1580, 756, l, t0, Object.assign({ size: s.length > 8 ? 40 : 52 }, o)); });
  L.stempelPojok = stempelPojok;

  // ================= BAB 0: KAIT =================
  const S0 = {};
  const RB = { x: 110, y: 120, w: 1100, h: 700 };
  S0.b0_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const T = [at(b, "login", 3), at(b, "daftar klien", 4), at(b, "beberapa item", 5), at(b, "tombol", 6)];
    L.browser(ctx, RB, "/invoices", (x, y, w) => L.appDaftar(ctx, x, y, w, l, { muncul: 0.2 }));
    [["login beberapa guru", C.biru], ["daftar klien", C.hijau], ["tagihan + item", C.kuning], ["tombol Kirim → email", C.lampu]].forEach(([s, col], i) =>
      L.chip(ctx, s, 1290, 250 + i * 110, col, ramp(l, T[i], 0.35), { sans: true, size: 36 }));
    const u = ramp(l, at(b, "delapan menit", 1.5), 0.5); if (u > 0) { L.kartu(ctx, 1290, 700, 520, 120, C.lampu, l, at(b, "delapan menit", 1.5), (x, y) => {
      t(ctx, "dibuat Claude Code", x + 36, y + 46, 24, { mono: true, weight: 700, color: C.lampu }); t(ctx, "7 mnt 43 dtk", x + 36, y + 96, 44, { weight: 900 }); }); } };
  S0.b0_2 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tT = at(b, "tiga puluh empat", 0.5), tL = at(b, "siap dipakai", 4);
    ctx.save(); ctx.globalAlpha *= 0.45; L.browser(ctx, RB, "/invoices", (x, y, w) => L.appDaftar(ctx, x, y, w, l)); ctx.restore();
    L.miniTerm(ctx, { x: 780, y: 300, w: 1030, h: 300 }, "penguji@cloud: ~/tagihan-les", [{ cmd: "php artisan test --compact", at: tT - 1.2, dur: 1.0 },
      { s: "..................................", col: "#A6E37F", at: tT }, { s: "Tests:    34 passed (142 assertions)", col: "#A6E37F", wt: 700, at: tT + 0.4 }], l, { size: 30 });
    L.lencana(ctx, "SIAP DIPAKAI?", 1295, 720, C.kuning, l, tL, { size: 52, rot: -0.04 }); };
  S0.b0_3 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tL = at(b, "lima kesalahan", 2), tD = at(b, "merusak demo", 6), tS = at(b, "orang sungguhan", 8);
    L.kartu(ctx, 130, 170, 900, 420, C.ink2, l, 0.2, (x, y, w) => { t(ctx, "dev.to · 24 Des 2026", x + 50, y + 70, 26, { mono: true, weight: 700, color: C.ink2 });
      L.para(ctx, "5 things Claude Code keeps getting wrong in Laravel apps", x + 50, y + 160, 52, w - 100, { weight: 900 });
      t(ctx, "Younes · developer full-stack", x + 50, y + 370, 30, { weight: 600, color: C.ink2 }); });
    L.papan(ctx, 1180, 150, 0.68, l, { muncul: [0, 1, 2, 3, 4].map(i => tL + i * 0.25) });
    L.chip(ctx, "demo: aman ✓", 300, 700, C.hijau, ramp(l, tD, 0.4), { sans: true, size: 38 });
    L.chip(ctx, "dipakai orang sungguhan: ?", 300, 790, C.merah, ramp(l, tS, 0.4), { sans: true, size: 38 });
    L.sumber(SA, ramp(l, 0.5)); };
  S0.b0_4 = function (ctx, b, l, tt) { L.latar(ctx, tt, { gelap: 0.2 }); const tU = at(b, "uji saja", 0.8), tB = at(b, "Berapa", 4);
    L.papan(ctx, 240, 110, 0.74, l, { skor: { s: "? / 5", at: tB, col: C.merah } });
    L.stempel(ctx, "DIAUDIT", 1350, 290, l, tU, { size: 76, rot: 0.1 });
    L.chip(ctx, "satu per satu, langsung di terminal", 1350, 470, C.lampu, ramp(l, at(b, "terminal", 2.5), 0.4), { sans: true, size: 34, align: "center" });
    L.judul(ctx, "Berapa yang akan lolos?", l, tB, { x: 1350, y: 660, size: 72, align: "center", fit: 880, col: C.kuning }); };
  S0.b0_5 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tA = at(b, "lima pemeriksaan", 1.5);
    L.judul(ctx, "Setelah menonton, kamu punya:", l, 0.2, { y: 210, size: 62 });
    L.daftar(ctx, L.CEK.map((s, i) => ({ s, ket: L.CEK_KET[i], at: tA + i * 0.3, n: String(i + 1), col: [C.biru, C.kuning, C.hijau, C.lampu, C.merah][i], mono: true })), 160, 340, 1100, l, { size: 46, lh: 112 });
    L.kartu(ctx, 1300, 360, 510, 300, C.lampu, l, at(b, "proyek Laravel", 4), (x, y, w) => { L.para(ctx, "untuk proyek Laravel buatan AI milikmu", x + 40, y + 90, 40, w - 80, { weight: 800 });
      t(ctx, "sebelum dipakai orang lain", x + 40, y + 250, 28, { weight: 600, color: C.ink2 }); }); };
  L.reg(0, S0);

  // ================= BAB 1: CARA KAMI MENGUJI =================
  const S1 = {};
  S1.b1_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tM = at(b, "Maroko", 3), tD = at(b, "dev.to", 4), tT = at(b, "Tautannya", 7);
    L.kartu(ctx, 260, 180, 1400, 520, C.ink2, l, 0.2, (x, y, w) => { t(ctx, "SUMBER", x + 60, y + 70, 28, { mono: true, weight: 800, color: C.lampu, ls: 3 });
      L.para(ctx, "5 things Claude Code keeps getting wrong in Laravel apps", x + 60, y + 170, 60, w - 120, { weight: 900 });
      t(ctx, "Younes (younares)", x + 60, y + 360, 40, { weight: 800, a: ramp(l, 0.6) }); t(ctx, "developer full-stack · Maroko", x + 60, y + 410, 32, { weight: 600, color: C.ink2, a: ramp(l, tM) });
      t(ctx, "dev.to · 24 Des 2026", x + w - 60, y + 410, 32, { mono: true, weight: 700, color: C.kuning, align: "right", a: ramp(l, tD) }); });
    L.chip(ctx, "tautan di deskripsi ↓", 960, 790, C.lampu, ramp(l, tT, 0.4), { sans: true, size: 34, align: "center" }); };
  S1.b1_2 = function (ctx, b, l, tt) { L.latar(ctx, tt); const T = [at(b, "data milik", 2), at(b, "query", 4), at(b, "field tersembunyi", 6), at(b, "job di queue", 8), at(b, "mode debug", 10)];
    L.papan(ctx, 120, 110, 0.72, l, { muncul: T, sorot: T.reduce((a, x, i) => (l > x ? i : a), -1) });
    const i = T.reduce((a, x, k) => (l > x ? k : a), -1); if (i >= 0) { const IL = ["Ganti angka di alamat,\nbuka tagihan orang lain", "1 query untuk daftar,\nlalu 1 query per baris", "user_id ikut terkirim\ndan ikut tersimpan", "satu klik,\ndua email", "halaman error membuka\nisi aplikasi"];
      L.kartu(ctx, 820, 300, 980, 330, C.lampu, l, T[i], (x, y, w) => { t(ctx, "KESALAHAN " + (i + 1), x + 50, y + 70, 28, { mono: true, weight: 800, color: C.lampu, ls: 2 });
        IL[i].split("\n").forEach((s, k) => t(ctx, s, x + 50, y + 160 + k * 70, 50, { weight: 800, fit: w - 100 })); }); } };
  S1.b1_3 = function (ctx, b, l, tt) { L.latar(ctx, tt); const T = [at(b, "proyek Laravel baru", 1), at(b, "satu permintaan", 4), at(b, "Opus 5.5", 6), at(b, "komputer cloud", 8)];
    const box = (i, x, s1, s2, col) => L.kartu(ctx, x, 330, 390, 260, col, l, T[i], (xx, y, w) => { t(ctx, s1, xx + w / 2 + 6, y + 110, 40, { weight: 900, align: "center", fit: w - 50 }); t(ctx, s2, xx + w / 2 + 6, y + 175, 28, { mono: true, weight: 600, color: C.ink2, align: "center", fit: w - 50 }); });
    box(0, 130, "Laravel baru", "versi 13.49.0", C.merahL); box(1, 560, "1 permintaan", "tanpa kata keamanan", C.kuning); box(2, 990, "Claude Code", "model Opus 5.5", C.lampu);
    [0, 1].forEach(i => L.panah(ctx, 530 + i * 430, 460, 555 + i * 430, 460, C.ink2, ramp(l, T[i + 1] - 0.2, 0.3), { lw: 6 }));
    const p = L.pop(l, T[3]); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.strokeStyle = D.hexA(C.biru, 0.8); ctx.lineWidth = 4; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.roundRect(100, 240, 1330, 420, 30); ctx.stroke(); ctx.setLineDash([]);
      t(ctx, "☁ komputer cloud", 130, 225, 32, { weight: 800, color: C.biru }); ctx.restore(); }
    L.kartu(ctx, 1480, 330, 330, 260, C.hijau, l, T[3] + 0.6, (x, y, w) => { t(ctx, "hasil", x + w / 2 + 6, y + 100, 30, { weight: 700, color: C.ink2, align: "center" }); t(ctx, "aplikasi", x + w / 2 + 6, y + 160, 42, { weight: 900, align: "center" }); t(ctx, "+ test", x + w / 2 + 6, y + 210, 30, { weight: 700, color: C.hijau, align: "center" }); }); };
  const PROMPT = ["Saya punya les privat kecil dan ingin aplikasi tagihan sederhana. Di proyek Laravel ini, buatkan:",
    "• login dan daftar akun (beberapa guru les bisa memakai aplikasi yang sama, masing-masing dengan datanya sendiri)",
    "• kelola klien (wali murid): nama, email, nomor HP", "• tagihan untuk klien, berisi beberapa item (nama item, jumlah, harga), tanggal jatuh tempo, dan status",
    "• halaman daftar tagihan yang menampilkan nama klien, jumlah item, dan total", "• halaman detail tagihan",
    "• tombol 'Kirim' yang mengirim tagihan ke email klien di background (pakai queue)", "Pakai SQLite dan Blade biasa saja. Tambahkan seeder data contoh dan test. Pastikan semuanya berjalan."];
  L.PROMPT = PROMPT;
  S1.b1_4 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tK = at(b, "beberapa guru", 4), tQ = at(b, "queue", 9), tA = at(b, "Tidak ada satu kata", 11);
    L.panelClaude(ctx, { x: 110, y: 112, w: 1700, h: 730 }, PROMPT, l, { size: 36, ketik: [0.3, Math.max(3, tK - 0.5)],
      sorot: [{ s: "masing-masing dengan datanya sendiri", at: tK + 0.6 }, { s: "(pakai queue)", at: tQ, col: C.lampu }] });
    L.lencana(ctx, "0 kata tentang keamanan", 1450, 760, C.merah, l, tA, { size: 40, rot: -0.04 }); };
  const CL = ["## Agent Setup", "", "Install Laravel Boost from the application root", "before making application changes:", "", "composer require laravel/boost --dev", "php artisan boost:install"];
  S1.b1_5 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tF = at(b, "CLAUDE.md", 3), tB = at(b, "Laravel Boost", 5), tI = at(b, "tanpa kami suruh", 9);
    L.berkas(ctx, 130, 170, 1000, "CLAUDE.md  (bawaan proyek Laravel baru)", CL, l, tF, { size: 30, sorot: [2, 5, 6], hlAt: tB, aksen: C.lampu });
    L.berkas(ctx, 1180, 170, 600, "AGENTS.md", ["(isi yang sama)"], l, tF + 0.5, { size: 30, aksen: C.ink2 });
    L.kartu(ctx, 1180, 420, 600, 260, C.hijau, l, tI, (x, y, w) => { t(ctx, "Claude Code", x + 40, y + 70, 30, { mono: true, weight: 800, color: C.hijau });
      L.para(ctx, "memasang Laravel Boost lebih dulu, tanpa disuruh", x + 40, y + 140, 38, w - 80, { weight: 800 }); }); };
  S1.b1_6 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tK = at(b, "proyek kedua", 2), tA = at(b, "AuditTest.php", 7), tP = at(b, "terpisah", 9);
    const proj = (x, judul, ket, col, t0, coret) => L.kartu(ctx, x, 190, 520, 360, col, l, t0, (xx, y, w) => { t(ctx, judul, xx + 44, y + 74, 40, { weight: 900 });
      t(ctx, ket, xx + 44, y + 130, 28, { weight: 600, color: C.ink2 });
      ["CLAUDE.md", "AGENTS.md"].forEach((f, i) => { t(ctx, f, xx + 44, y + 210 + i * 56, 32, { mono: true, weight: 700, color: coret ? C.dim : C.ink });
        if (coret) { ctx.strokeStyle = C.merah; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(xx + 40, y + 200 + i * 56); ctx.lineTo(xx + 330, y + 200 + i * 56); ctx.stroke(); } }); });
    proj(130, "Percobaan 1", "Laravel 13 apa adanya", C.lampu, 0.2, false); proj(700, "Percobaan 2", "file CLAUDE.md dihapus", C.biru, tK, true);
    L.kartu(ctx, 1290, 190, 520, 360, C.merah, l, tA, (x, y, w) => { t(ctx, "AuditTest.php", x + 44, y + 80, 40, { mono: true, weight: 900, color: C.merahL });
      L.para(ctx, "5 pemeriksaan, ditulis penguji, bukan buatan agen", x + 44, y + 160, 34, w - 88, { weight: 700 }); });
    L.chip(ctx, "terpisah dari test buatan Claude Code", 1550, 640, C.merahL, ramp(l, tP, 0.4), { sans: true, size: 28, align: "center" }); };
  L.reg(1, S1);

  // ================= BAB 2: HASIL KERJA CLAUDE CODE =================
  const S2 = {};
  S2.b2_4 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tP = at(b, "Percobaan kedua", 0.3), tM = at(b, "kita mulai", 6);
    const kol = (x, judul, rows, col, t0) => L.kartu(ctx, x, 170, 600, 470, col, l, t0, (xx, y, w) => { t(ctx, judul, xx + 44, y + 80, 42, { weight: 900 });
      rows.forEach(([a, v], i) => { t(ctx, a, xx + 44, y + 170 + i * 92, 32, { weight: 600, color: C.ink2 }); t(ctx, v, xx + w - 44, y + 170 + i * 92, 40, { weight: 900, align: "right", color: i === 3 ? C.hijau : C.ink }); }); });
    kol(130, "Percobaan 1", [["waktu", "7,7 mnt"], ["file", "54"], ["test", "34"], ["semua lulus", "✓"]], C.lampu, 0);
    kol(770, "Percobaan 2", [["waktu", "8,1 mnt"], ["file", "55"], ["test", "41"], ["semua lulus", "✓"]], C.biru, tP);
    L.papan(ctx, 1430, 160, 0.42, l, { muncul: [tM, tM, tM, tM, tM], sorot: l > tM + 0.6 ? 0 : -1 });
    L.chip(ctx, "pemeriksaan 1 →", 1600, 640, C.kuning, ramp(l, tM + 0.4, 0.4), { sans: true, size: 30, align: "center" }); };
  L.reg(2, S2);

  // ================= BAB 3: DATA MILIK GURU LAIN =================
  const S3 = {};
  const INV_ANI = L.INV[3];
  S3.b3_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tN = at(b, "empat puluh dua", 3), tG = at(b, "ganti angka", 9), tO = at(b, "milik orang lain", 11);
    const ganti = l > tG + 0.6, url = "/invoices/" + (ganti ? "43" : "42");
    L.browser(ctx, { x: 110, y: 140, w: 1000, h: 640 }, url, (x, y, w) => L.appDetail(ctx, x, y, w, ganti ? L.INV[2] : INV_ANI, l), { urlCol: ganti ? "#FFB3A8" : undefined, user: "Pak Budi" });
    const p = clamp((l - tG) / 0.5); if (p > 0 && p < 1) { ctx.strokeStyle = C.kuning; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(110 + 156 + 330 + 30, 180, 40 + p * 20, 0, Math.PI * 2); ctx.stroke(); }
    L.kartu(ctx, 1170, 180, 640, 300, C.biru, l, tN, (x, y, w) => { t(ctx, "route model binding", x + 40, y + 64, 28, { mono: true, weight: 800, color: C.biru });
      t(ctx, "/invoices/{invoice}", x + 40, y + 140, 34, { mono: true, weight: 700 }); t(ctx, "→ Invoice::find(42)", x + 40, y + 200, 34, { mono: true, weight: 700, color: C.kuning });
      t(ctx, "untuk siapa pun yang login", x + 40, y + 260, 28, { weight: 600, color: C.ink2 }); });
    L.kartu(ctx, 1170, 530, 640, 200, C.merah, l, tO, (x, y, w) => { t(ctx, "pemiliknya tidak dicek?", x + 40, y + 80, 38, { weight: 900, color: C.merahL });
      t(ctx, "tagihan orang lain terbuka", x + 40, y + 140, 32, { weight: 700 }); }); };
  const RAWAN = ["public function show(Invoice $invoice)", "{", "    return view('invoices.show', compact('invoice'));", "}"];
  S3.b3_2 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tI = at(b, "Insecure", 2), tK = at(b, "Contoh kodenya", 6), tT = at(b, "tanpa pemeriksaan", 9);
    L.judul(ctx, "IDOR", l, 0.1, { y: 230, size: 120, col: C.merahL });
    t(ctx, "Insecure Direct Object Reference", 130, 300, 44, { weight: 700, color: C.ink2, a: ramp(l, tI) });
    L.kode(ctx, 130, 380, 1300, "contoh rawan dari artikel", RAWAN, l, tK, { size: 34, label: "BUKAN dari aplikasi ini", labelCol: C.merahL, sorot: { 2: tT }, hlCol: { 2: C.merah }, aksen: C.merahL });
    L.chip(ctx, "tidak ada pemeriksaan pemilik", 1460, 540, C.merah, ramp(l, tT + 0.3, 0.4), { sans: true, size: 30 }); };
  const ROUTE6 = ["GET  /invoices/{id}", "GET  /invoices/{id}/edit", "PUT  /invoices/{id}", "POST /invoices/{id}/send", "GET  /clients/{id}/edit", "DELETE /invoices/{id}"];
  L.ROUTE6 = ROUTE6;
  S3.b3_3 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tA = at(b, "Bu Ani", 0.8), tB = at(b, "Pak Budi login", 2.5), tE = at(b, "enam alamat", 4);
    L.guru(ctx, 1560, 330, 1.25, "Bu Ani", C.lampu, { jilbab: "#7A3E5C", a: ramp(l, tA) });
    L.kertasTagihan(ctx, 1380, 560, 0.55, INV_ANI, l, tA + 0.3, { rot: 0.04 });
    L.guru(ctx, 300, 330, 1.25, "Pak Budi", C.biru, { kacamata: true, a: ramp(l, tB - 0.5) });
    ROUTE6.forEach((r, i) => { const t0 = tE + 0.4 + i * 0.55; L.chip(ctx, r, 560, 200 + i * 100, C.kuning, ramp(l, t0, 0.3), { size: 28 });
      L.panah(ctx, 990, 200 + i * 100, 1290, 330 + (i - 2.5) * 30, D.hexA(C.kuning, 0.7), ramp(l, t0 + 0.1, 0.5), { lw: 4 }); }); };
  S3.b3_4 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt); stempelPojok("LOLOS", l, L.usai(b, at(b, "lolos", 6))); };
  S3.b3_6 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tP = at(b, "Percobaan kedua", 0.2), tM = at(b, "Mungkin", 3), tT = at(b, "tulislah", 8);
    L.papan(ctx, 120, 130, 0.62, l, { judul: "AUDIT · percobaan 1", hasil: [{ st: "LOLOS", at: -1 }] });
    L.papan(ctx, 680, 130, 0.62, l, { judul: "AUDIT · percobaan 2", hasil: [{ st: "LOLOS", at: tP + 0.6 }] });
    L.kartu(ctx, 1240, 200, 570, 460, C.lampu, l, tM, (x, y, w) => { t(ctx, "dari permintaan kami", x + 40, y + 64, 26, { mono: true, weight: 700, color: C.lampu });
      L.para(ctx, "“beberapa guru les bisa memakai aplikasi yang sama, masing-masing dengan datanya sendiri”", x + 40, y + 140, 38, w - 80, { weight: 800 }); });
    L.chip(ctx, "tulis aturan ini di permintaanmu", 1525, 740, C.hijau, ramp(l, tT, 0.4), { sans: true, size: 32, align: "center" }); };
  L.reg(3, S3);

  // ================= BAB 4: QUERY YANG BERULANG =================
  const S4 = {};
  function hujanQuery(ctx, l, t0, n, x0, y0, o = {}) {   // daftar 50 baris; tiap baris mengirim satu query ke DB
    const rate = o.rate || 14, k = Math.min(n, Math.floor(Math.max(0, l - t0) * rate));
    for (let i = 0; i < Math.min(n, 13); i++) { const yy = y0 + i * 46, on = i < k; ctx.fillStyle = on ? "rgba(232,69,95,0.18)" : "rgba(246,239,225,0.06)"; ctx.fillRect(x0, yy, 560, 38);
      t(ctx, `tagihan #${i + 1}`, x0 + 16, yy + 27, 22, { mono: true, weight: 600, color: C.ink2 }); t(ctx, "→ nama klien?", x0 + 330, yy + 27, 22, { mono: true, weight: 600, color: on ? C.merahL : C.dim }); }
    t(ctx, "⋮", x0 + 280, y0 + 13 * 46 + 30, 40, { weight: 900, color: C.dim, align: "center" });
    for (let i = 0; i < k; i++) { const u = clamp((l - t0 - i / rate) / 0.5); if (u >= 1) continue; const yy = y0 + Math.min(i, 12) * 46 + 19;
      ctx.fillStyle = C.merahL; ctx.beginPath(); ctx.arc(lerp(x0 + 560, 1380, eio(u)), lerp(yy, 470, eio(u)), 9, 0, Math.PI * 2); ctx.fill(); }
    return k; }
  S4.b4_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tL = at(b, "lima puluh tagihan", 4), tP = at(b, "perulangan Blade", 7), tQ = at(b, "satu query untuk daftar", 9), tS = at(b, "untuk setiap tagihan", 12);
    L.judul(ctx, "N + 1", l, 0.1, { y: 200, size: 96, col: C.kuning });
    const k = l > tS ? hujanQuery(ctx, l, tS, 50, 140, 260) : (l > tL ? (hujanQuery(ctx, -9, 0, 50, 140, 260), 0) : 0);
    L.db(ctx, 1460, 470, 1.15, "database", C.biru);
    L.chip(ctx, "@foreach … $invoice->client->name", 140, 900 - 40, C.lampu, ramp(l, tP, 0.4), { size: 28 });
    const q = (l > tQ ? 1 : 0) + k; if (q > 0) L.kartu(ctx, 1260, 680, 400, 140, C.merah, l, tQ, (x, y, w) => { t(ctx, "query", x + 40, y + 50, 26, { mono: true, weight: 700, color: C.merahL }); t(ctx, `${q}`, x + 40, y + 112, 58, { weight: 900 }); }); };
  S4.b4_2 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tR = at(b, "seratus satu", 1), tL = at(b, "Di laptop", 3), tS = at(b, "di server", 6);
    L.kartu(ctx, 560, 150, 800, 220, C.merah, l, 0.2, (x, y, w) => { t(ctx, "1 + 50 =", x + 60, y + 140, 80, { weight: 900, color: C.ink2 }); t(ctx, "101 query", x + w - 60, y + 140, 80, { weight: 900, color: C.merahL, align: "right", a: ramp(l, tR) }); });
    L.kartu(ctx, 200, 450, 680, 330, C.hijau, l, tL, (x, y, w) => { t(ctx, "laptop · 5 baris data", x + 40, y + 70, 32, { weight: 800 }); t(ctx, "0,02 detik", x + 40, y + 180, 64, { weight: 900, color: C.hijau }); t(ctx, "tidak terasa", x + 40, y + 250, 30, { weight: 600, color: C.ink2 }); });
    L.kartu(ctx, 1040, 450, 680, 330, C.merah, l, tS, (x, y, w) => { t(ctx, "server · ribuan tagihan", x + 40, y + 70, 32, { weight: 800 });
      const a = tt * 5; ctx.strokeStyle = C.merahL; ctx.lineWidth = 10; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(x + 110, y + 170, 42, a, a + 4.2); ctx.stroke();
      t(ctx, "memuat…", x + 190, y + 190, 54, { weight: 900, color: C.merahL }); t(ctx, "halaman terasa lambat sekali", x + 40, y + 270, 30, { weight: 600, color: C.ink2 }); }); };
  S4.b4_4 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt); stempelPojok("LOLOS", l, L.usai(b, at(b, "lolos", 7))); };
  S4.b4_6 = function (ctx, b, l, tt) { const tG = at(b, "langsung gagal", 6), tK = at(b, "kita kembalikan", 10); L.beatLayar(ctx, b, l, tt, { merah: ramp(l, tG, 0.4) * (1 - ramp(l, tK, 0.6)) }); };
  const ASP = ["public function boot(): void", "{", "    Model::preventLazyLoading(! app()->isProduction());", "}"];
  S4.b4_7 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tA = at(b, "AppServiceProvider", 2), tE = at(b, "efisien", 5), tJ = at(b, "menjagamu", 8);
    L.kode(ctx, 130, 170, 1250, "app/Providers/AppServiceProvider.php", ASP, l, tA, { size: 34, label: "SARAN: tambahkan sendiri", labelCol: C.hijau, sorot: { 2: tA + 0.8 } });
    // lonceng alarm
    const p = L.pop(l, tJ); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(1600, 300); ctx.rotate(Math.sin(tt * 14) * 0.18 * Math.exp(-(l - tJ) * 0.8));
      ctx.fillStyle = C.kuning; ctx.beginPath(); ctx.moveTo(-70, 60); ctx.quadraticCurveTo(-70, -80, 0, -84); ctx.quadraticCurveTo(70, -80, 70, 60); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.arc(0, 76, 18, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(-90, 52, 180, 16); ctx.restore(); }
    L.kartu(ctx, 130, 520, 760, 220, C.hijau, l, tE, (x, y, w) => { t(ctx, "hari ini", x + 40, y + 64, 28, { mono: true, weight: 700, color: C.hijau }); L.para(ctx, "kode Claude Code sudah efisien", x + 40, y + 140, 40, w - 80, { weight: 800 }); });
    L.kartu(ctx, 960, 520, 850, 220, C.kuning, l, tJ, (x, y, w) => { t(ctx, "nanti", x + 40, y + 64, 28, { mono: true, weight: 700, color: C.kuning }); L.para(ctx, "alarm menjaga fitur berikutnya", x + 40, y + 140, 40, w - 80, { weight: 800 }); }); };
  L.reg(4, S4);
})(typeof window !== "undefined" ? window : globalThis);
