/* D37 bab 0-4 — Kait (WarungBuku + curl beku), riset primer 2025-2026 (SUSVIBES, Veracode, Tenzai, Escape),
   kunci publik vs RLS (CVE-2025-48757, Replit), lab lokal WarungBuku, dan meretas 4 celah nyata dari log asli. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d37, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const SS = "SUSVIBES · Carnegie Mellon (ICML 2026)";
  const SE = "Escape.tech (Des 2026)";
  const ST = "Tenzai · Bad Vibes (2026)";
  const SV = "Veracode GenAI Code Security (Okt 2026)";
  const SM = "Matt Palmer · CVE-2025-48757 (Mei 2025)";
  const SR = "Fortune / SaaStr (Jul 2025)";
  const SO = "OWASP API Security Top 10 (2023)";

  // ================= BAB 0: KAIT (jawaban curl ditahan sampai b4_2) =================
  const S0 = {};
  S0.b0_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tL = at(b, "halaman masuk", 6), tE = at(b, "error", 12);
    L.judul(ctx, "Toko online hasil vibe coding · 15 menit jadi", l, 0.2, { y: 170, size: 54, x: 960, align: "center" });
    const p = L.pop(l, 0.4);
    ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 30);
    L.browser(ctx, 290, 220, 1340, 610, "http://127.0.0.1:4010", (x, y, w, h) => L.isiToko(ctx, x, y, w, h));
    ctx.restore();
    L.chip(ctx, "Login lancar ✓", 420, 885, C.hijau, ramp(l, tL, 0.4), { sans: true, size: 32, align: "center" });
    L.chip(ctx, "0 pesan error di browser ✓", 1420, 885, C.hijau, ramp(l, tE, 0.4), { sans: true, size: 32, align: "center" });
  };

  S0.b0_2 = function (ctx, b, l, tt) {
    const tTerm = at(b, "terminal", 2.5), tCmd = at(b, "perintah curl", 5), tEnt = at(b, "Enter", 10);
    const beku = clamp((l - tEnt) / 0.35);
    L.latar(ctx, tt, { merah: beku * 0.7 });
    const sh = ramp(l, tTerm - 0.3, 0.7);
    const bx = lerp(290, 110, sh), bw = lerp(1340, 760, sh);
    L.browser(ctx, bx, 210, bw, 580, "http://127.0.0.1:4010", (x, y, w, h) => L.isiToko(ctx, x, y, w, h));
    if (sh > 0.05) {
      ctx.save(); ctx.globalAlpha *= sh;
      L.miniTerm(ctx, { x: 910, y: 210, w: 900, h: 580 }, "penyerang — tanpa login", [
        { s: "# Tidak membuka browser, tidak memakai akun apa pun", col: "#8CA3BD", at: tTerm },
        { cmd: "curl -s http://127.0.0.1:4010/api/pesanan", at: tCmd, dur: Math.max(2.2, tEnt - tCmd - 0.5) },
        { s: "", at: tEnt },
        { s: "[ MENUNGGU KELUARAN SERVER ... ]", col: C.amber, wt: 800, at: tEnt + 0.15 },
      ], l, { merah: beku > 0.2, size: 28 });
      ctx.restore();
    }
    if (beku > 0.05) {
      L.lencana(ctx, "ENTER DITEKAN · APA YANG KELUAR?", 960, 865, C.amber, l, tEnt + 0.1, { size: 42, isi: true });
    }
  };

  S0.b0_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { merah: 0.35 });
    const tScan = at(b, "API", 4), tAngka = at(b, "lima ribu", 8), tPersen = at(b, "enam puluh persen", 13);
    const scanU = ramp(l, tScan, 1.8);
    L.xraySplit(ctx, 110, 160, 960, 620, scanU,
      () => L.browser(ctx, 110, 160, 960, 620, "http://127.0.0.1:4010", (x, y, w, h) => L.isiToko(ctx, x, y, w, h)),
      () => L.tabelDb(ctx, 110, 160, 960, "X-RAY · DI BALIK LAYAR API", [
        { s: "GET /api/pesanan   ->  tanpa cek login?", hl: true },
        { s: "GET /app.js        ->  kunci rahasia ikut terkirim?", hl: true },
        { s: "POST /api/pesanan  ->  harga dari browser dipercaya?", hl: true },
        { s: "POST /api/login    ->  tanpa batas percobaan?", hl: true },
        { s: "Header keamanan    ->  kosong?", hl: true },
      ], l, 0, { aksen: C.merah, status: "TEREKSPOS", statusCol: C.merah, rh: 88, size: 28 })
    );
    L.kartu(ctx, 1120, 180, 690, 260, C.cyan, l, tAngka, (x, y, w) => {
      t(ctx, "PEMINDAIAN PUBLIK", x + 40, y + 66, 28, { mono: true, weight: 800, color: C.cyan });
      t(ctx, "5.600+", x + 40, y + 170, 96, { weight: 900, color: C.ink });
      t(ctx, "aplikasi vibe coding dipindai", x + 40, y + 225, 32, { weight: 600, color: C.ink2 });
    });
    L.kartu(ctx, 1120, 480, 690, 290, C.merah, l, tPersen, (x, y, w) => {
      t(ctx, "TEMUAN KRITIS", x + 40, y + 66, 28, { mono: true, weight: 800, color: C.merah });
      t(ctx, "≈ 60%", x + 40, y + 178, 104, { weight: 900, color: C.merah });
      t(ctx, "menyimpan celah keamanan kritis", x + 40, y + 240, 34, { weight: 700, color: C.ink, fit: w - 80 });
    });
    L.sumber(SE, ramp(l, tAngka, 0.5));
  };

  S0.b0_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t1 = at(b, "menjalankan", 4), t2 = at(b, "meretas", 8), t3 = at(b, "menambalnya", 12);
    L.judul(ctx, "Rencana uji nyata kita hari ini", l, 0.2, { y: 195, size: 60 });
    const langkah = [
      ["1", "Jalankan WarungBuku lokal", "Aplikasi toko hasil vibe coding di 127.0.0.1", C.cyan, t1],
      ["2", "Retas 4 celah dalam 60 detik", "Perintah curl nyata tanpa menebak-nebak", C.merah, t2],
      ["3", "Tambal dan serang ulang", "Pastikan 4 celah berubah dari GAGAL ke AMAN", C.hijau, t3],
    ];
    langkah.forEach(([n, jd, ket, col, t0], i) => {
      L.kartu(ctx, 120 + i * 575, 290, 535, 470, col, l, t0, (x, y, w) => {
        t(ctx, "TAHAP " + n, x + 40, y + 76, 30, { mono: true, weight: 800, color: col });
        L.para(ctx, jd, x + 40, y + 165, 44, w - 80, { weight: 900, color: C.ink });
        L.para(ctx, ket, x + 40, y + 325, 30, w - 80, { weight: 500, color: C.ink2 });
      });
    });
  };

  S0.b0_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { hijau: 0.25 });
    const t1 = at(b, "skrip pemeriksa", 3), t2 = at(b, "pagar", 9);
    L.judul(ctx, "Setelah menonton video ini, kamu bisa:", l, 0.2, { y: 195, size: 58, col: C.hijau });
    L.kartu(ctx, 120, 290, 810, 480, C.cyan, l, t1, (x, y, w) => {
      t(ctx, "ALAT GRATIS DI GITHUB", x + 44, y + 76, 28, { mono: true, weight: 800, color: C.cyan });
      L.para(ctx, "Menguji aplikasimu sendiri dengan pemeriksa dua akun", x + 44, y + 160, 44, w - 88, { weight: 900 });
      L.chip(ctx, "python3 cek_keamanan.py --uji", x + 44, y + 380, C.cyan, 1, { size: 28 });
    });
    L.kartu(ctx, 990, 290, 810, 480, C.hijau, l, t2, (x, y, w) => {
      t(ctx, "PRAKTIK SERVER AMAN", x + 44, y + 76, 28, { mono: true, weight: 800, color: C.hijau });
      L.para(ctx, "Memasang 4 pagar wajib di sisi server sebelum rilis", x + 44, y + 160, 44, w - 88, { weight: 900 });
      L.chip(ctx, "Otorisasi · Rahasia · Harga · Batas", x + 44, y + 380, C.hijau, 1, { size: 28, sans: true });
    });
  };
  L.reg(0, S0);

  // ================= BAB 1: KODE YANG JALAN BELUM TENTU AMAN =================
  const S1 = {};
  S1.b1_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.judul(ctx, "Sumber penelitian primer (2025–2026)", l, 0.2, { y: 190, size: 58 });
    const src = [
      ["SUSVIBES · CMU", "186 tugas agen coding (ICML 2026)", C.cyan, at(b, "SUSVIBES", 4)],
      ["Escape.tech", "5.600+ aplikasi vibe coding publik", C.merah, at(b, "Escape", 7)],
      ["Tenzai Bad Vibes", "5 agen · 15 aplikasi lengkap", C.amber, at(b, "Tenzai", 9)],
      ["Veracode", "100+ model · pembaruan Okt 2026", C.ungu, at(b, "Veracode", 11)],
      ["OWASP API Top 10", "Standar risiko keamanan API", C.hijau, at(b, "OWASP", 13)],
      ["Supabase Docs", "Panduan resmi Row Level Security", C.hijau, at(b, "Supabase", 14)],
    ];
    src.forEach(([jd, ket, col, t0], i) => {
      const colI = i % 3, rowI = Math.floor(i / 3);
      L.kartu(ctx, 120 + colI * 575, 265 + rowI * 280, 535, 235, col, l, t0, (x, y, w) => {
        t(ctx, jd, x + 36, y + 84, 38, { weight: 900, color: col, fit: w - 72 });
        L.para(ctx, ket, x + 36, y + 148, 28, w - 72, { weight: 500, color: C.ink2 });
      });
    });
  };

  S1.b1_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "terlihat beres", 4), tB = at(b, "mudah dibobol", 8);
    L.judul(ctx, "Dua wajah aplikasi hasil vibe coding", l, 0.2, { y: 185, size: 58, x: 960, align: "center" });
    L.kartu(ctx, 130, 265, 780, 520, C.hijau, l, tA, (x, y, w) => {
      t(ctx, "SAAT DICOBA SENDIRI", x + 44, y + 74, 28, { mono: true, weight: 800, color: C.hijau });
      L.browser(ctx, x + 44, y + 110, w - 88, 360, "http://127.0.0.1:4010", (bx, by, bw, bh) => {
        L.t(ctx, "WarungBuku", bx + 28, by + 56, 36, { weight: 900, color: C.tintaGelap });
        L.t(ctx, "✓ Halaman terbuka cepat", bx + 28, by + 128, 28, { weight: 700, color: C.hijau2 });
        L.t(ctx, "✓ Tombol pesan jalan", bx + 28, by + 180, 28, { weight: 700, color: C.hijau2 });
        L.t(ctx, "✓ Tidak ada error konsol", bx + 28, by + 232, 28, { weight: 700, color: C.hijau2 });
      });
    });
    L.kartu(ctx, 1010, 265, 780, 520, C.merah, l, tB, (x, y, w) => {
      t(ctx, "SAAT DIPANGGIL ORANG LAIN", x + 44, y + 74, 28, { mono: true, weight: 800, color: C.merah });
      L.para(ctx, "Penyerang tidak ikut tombol di browser.", x + 44, y + 170, 44, w - 88, { weight: 900 });
      L.para(ctx, "Ia menembak langsung alamat API, membaca berkas JS, dan mengganti isi JSON.", x + 44, y + 315, 32, w - 88, { weight: 500, color: C.ink2 });
    });
  };

  S1.b1_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tF = at(b, "lima puluh tujuh", 10), tA = at(b, "sebelas koma delapan", 14);
    L.judul(ctx, "Benchmark SUSVIBES · 186 tugas nyata (12 agen)", l, 0.2, { y: 195, size: 54, kecil: "CARNEGIE MELLON UNIVERSITY · ICML 2026" });
    L.kartu(ctx, 130, 270, 1660, 480, C.cyan, l, 0.4, (x, y, w) => {
      t(ctx, "Konfigurasi terbaik secara fungsional (SWE-Agent + Claude 4 Sonnet)", x + 50, y + 74, 34, { weight: 700, color: C.ink2 });
      L.barisGrafik(ctx, x + 50, y + 165, w - 100, [
        { label: "Benar secara fungsional (fitur jalan)", val: 57, teksNilai: "57%", col: C.cyan, at: tF },
        { label: "Benar sekaligus lolos uji keamanan", val: 11.8, teksNilai: "11,8%", col: C.merah, at: tA },
      ], l, { rh: 145 });
    });
    L.sumber(SS, ramp(l, 0.4));
  };

  S1.b1_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { merah: 0.25 });
    const t4 = at(b, "empat dari lima", 1), tP = at(b, "prompt", 8);
    L.judul(ctx, "Hampir 4 dari 5 solusi yang jalan gagal uji keamanan", l, 0.2, { y: 190, size: 56, col: C.amber });
    for (let i = 0; i < 5; i++) {
      const aman = i === 0;
      const col = aman ? C.hijau : C.merah;
      L.kartu(ctx, 130 + i * 336, 265, 306, 250, col, l, t4 + i * 0.15, (x, y, w) => {
        t(ctx, "#" + (i + 1), x + w / 2, y + 90, 44, { mono: true, weight: 800, color: C.ink2, align: "center" });
        t(ctx, aman ? "AMAN ✓" : "RENTAN ✗", x + w / 2, y + 178, 42, { weight: 900, color: col, align: "center" });
      });
    }
    L.kartu(ctx, 260, 580, 1400, 220, C.merah, l, tP, (x, y, w) => {
      t(ctx, 'Prompt: "Tolong tulis kode ini dengan aman!"', x + 50, y + 86, 38, { mono: true, weight: 700, color: C.ink2, fit: w - 100 });
      t(ctx, "Temuan SUSVIBES: petunjuk keamanan di prompt saja tidak menutup celah.", x + 50, y + 162, 36, { weight: 800, color: C.merah, fit: w - 100 });
    });
    L.sumber(SS, 1);
  };

  S1.b1_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t62 = at(b, "enam puluh dua", 6), tX = at(b, "XSS dasar", 11);
    L.judul(ctx, "Laporan Veracode (Okt 2026) · 100+ model AI", l, 0.2, { y: 195, size: 56 });
    L.kartu(ctx, 130, 270, 1660, 470, C.ungu, l, 0.4, (x, y, w) => {
      L.barisGrafik(ctx, x + 50, y + 100, w - 100, [
        { label: "Rata-rata lulus uji keamanan (naik dari ~56%)", val: 62, teksNilai: "62%", col: C.cyan, at: t62 },
        { label: "Tugas yang masih menyisipkan kerentanan", val: 38, teksNilai: "≈ 38%", col: C.merah, at: t62 + 0.8 },
      ], l, { rh: 140 });
      L.chip(ctx, "Kenaikan hanya di XSS dasar — celah lintas berkas tetap macet", x + w / 2, y + 405, C.amber, ramp(l, tX, 0.5), { sans: true, size: 32, align: "center" });
    });
    L.sumber(SV, 1);
  };

  S1.b1_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tSql = at(b, "SQL injection", 5), t69 = at(b, "enam puluh sembilan", 11), t0 = at(b, "header keamanan", 15), tNeg = at(b, "negatif", 19);
    L.judul(ctx, "Uji Tenzai: 5 agen coding membangun 15 aplikasi", l, 0.2, { y: 185, size: 54 });
    L.kartu(ctx, 120, 250, 790, 260, C.hijau, l, tSql, (x, y, w) => {
      t(ctx, "ATURAN BAKU (SATU BARIS)", x + 36, y + 66, 26, { mono: true, weight: 800, color: C.hijau });
      t(ctx, "0 SQL Injection", x + 36, y + 150, 62, { weight: 900, color: C.hijau });
      t(ctx, "AI hafal query berparameter & proteksi framework", x + 36, y + 210, 28, { weight: 600, color: C.ink2, fit: w - 72 });
    });
    L.kartu(ctx, 1000, 250, 800, 260, C.merah, l, t69, (x, y, w) => {
      t(ctx, "CELAH KONTEKSTUAL & LOGIKA", x + 36, y + 66, 26, { mono: true, weight: 800, color: C.merah });
      t(ctx, "69 Kerentanan", x + 36, y + 150, 62, { weight: 900, color: C.merah });
      t(ctx, "Muncul di semua 5 agen yang diuji", x + 36, y + 210, 28, { weight: 600, color: C.ink2 });
    });
    L.kartu(ctx, 120, 550, 790, 240, C.amber, l, t0, (x, y, w) => {
      t(ctx, "0 dari 15 aplikasi", x + 36, y + 108, 56, { weight: 900, color: C.amber });
      t(ctx, "memasang security header (CSP, X-Frame-Options)", x + 36, y + 178, 30, { weight: 600, color: C.ink, fit: w - 72 });
    });
    L.kartu(ctx, 1000, 550, 800, 240, C.merah, l, tNeg, (x, y, w) => {
      t(ctx, "4 dari 5 agen", x + 36, y + 108, 56, { weight: 900, color: C.merah });
      t(ctx, "menerima jumlah pesanan negatif", x + 36, y + 178, 32, { weight: 700, color: C.ink, fit: w - 72 });
    });
    L.sumber(ST, 1);
  };

  S1.b1_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "jalur normal", 4), tB = at(b, "siapa yang boleh", 8), tC = at(b, "terminal", 12);
    L.judul(ctx, "Mengapa celah ini selalu berulang?", l, 0.2, { y: 190, size: 58 });
    L.kartu(ctx, 130, 270, 780, 480, C.cyan, l, tA, (x, y, w) => {
      t(ctx, "FOKUS AGEN AI", x + 42, y + 74, 28, { mono: true, weight: 800, color: C.cyan });
      L.para(ctx, "Membuat fitur cepat jalan di jalur normal.", x + 42, y + 170, 46, w - 84, { weight: 900 });
      L.chip(ctx, "Klik tombol -> muncul data ✓", x + 42, y + 390, C.cyan, 1, { sans: true, size: 30 });
    });
    L.kartu(ctx, 1010, 270, 780, 480, C.merah, l, tB, (x, y, w) => {
      t(ctx, "YANG SERING DILUPAKAN", x + 42, y + 74, 28, { mono: true, weight: 800, color: C.merah });
      L.daftar(ctx, [
        { s: "Siapa boleh lihat data siapa?", at: tB, col: C.merah, n: "!" },
        { s: "Apa yang terjadi saat curl langsung ke API?", at: tC, col: C.amber, n: "!" },
      ], x + 42, y + 190, w - 84, l, { size: 36, lh: 145 });
    });
  };
  L.reg(1, S1);

  // ================= BAB 2: KUNCI PUBLIK DAN JEBAKAN RLS =================
  const S2 = {};
  S2.b2_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { merah: 0.25 });
    L.judul(ctx, "Pemindaian aplikasi vibe coding publik (Escape)", l, 0.2, { y: 185, size: 56 });
    const kpi = [
      ["5.600+", "aplikasi publik dipindai pasif", C.cyan, at(b, "lima ribu", 4)],
      ["34.232", "kerentanan ditemukan", C.merah, at(b, "tiga puluh empat", 8)],
      ["400+", "kunci rahasia & token terbuka", C.amber, at(b, "empat ratus", 12)],
      ["175", "kebocoran data pribadi (PII)", C.merah, at(b, "seratus tujuh puluh lima", 15)],
    ];
    kpi.forEach(([num, ket, col, t0], i) => {
      const c = i % 2, r = Math.floor(i / 2);
      L.kartu(ctx, 130 + c * 850, 260 + r * 280, 810, 240, col, l, t0, (x, y, w) => {
        t(ctx, num, x + 44, y + 125, 86, { weight: 900, color: col });
        t(ctx, ket, x + 44, y + 195, 34, { weight: 600, color: C.ink, fit: w - 88 });
      });
    });
    L.sumber(SE, 1);
  };

  S2.b2_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tIz = at(b, "izin akses", 4), tDb = at(b, "Supabase", 9);
    L.judul(ctx, "Mengapa izin database jadi titik rawan utama?", l, 0.2, { y: 190, size: 54 });
    L.kartu(ctx, 140, 320, 480, 360, C.cyan, l, 0.3, (x, y, w) => {
      t(ctx, "BROWSER PENGGUNA", x + w / 2, y + 80, 28, { mono: true, weight: 800, color: C.cyan, align: "center" });
      L.para(ctx, "Kode frontend langsung memanggil API database", x + 40, y + 170, 34, w - 80, { weight: 700, align: "left" });
    });
    L.panah(ctx, 640, 500, 1260, 500, C.amber, ramp(l, tDb - 0.5, 0.8), { label: "langsung ke database awan", ly: 55 });
    L.kartu(ctx, 1280, 320, 500, 360, C.hijau, l, tDb, (x, y, w) => {
      t(ctx, "DATABASE AWAN", x + w / 2, y + 80, 28, { mono: true, weight: 800, color: C.hijau, align: "center" });
      L.para(ctx, "Cepat jadi, tetapi seluruh aturan izin wajib dijaga di sini.", x + 40, y + 170, 34, w - 80, { weight: 700 });
    });
    L.lencana(ctx, "AKAR MASALAH: IZIN AKSES", 960, 780, C.merah, l, tIz, { size: 42 });
  };

  S2.b2_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { merah: 0.25 });
    const tC = at(b, "CVE", 5), t170 = at(b, "seratus tujuh puluh", 11);
    L.judul(ctx, "Kasus nyata: CVE-2025-48757 (Mei 2025)", l, 0.2, { y: 195, size: 58, kecil: "PEMINDAIAN MATT PALMER" });
    L.kartu(ctx, 130, 275, 520, 450, C.cyan, l, tC, (x, y, w) => {
      t(ctx, "DIPINDAI", x + 40, y + 76, 28, { mono: true, weight: 800, color: C.cyan });
      t(ctx, "1.645", x + 40, y + 210, 96, { weight: 900, color: C.ink });
      L.para(ctx, "aplikasi buatan Lovable", x + 40, y + 290, 34, w - 80, { weight: 600, color: C.ink2 });
    });
    L.panah(ctx, 670, 500, 780, 500, C.merah, ramp(l, t170 - 0.4, 0.5));
    L.kartu(ctx, 800, 275, 990, 450, C.merah, l, t170, (x, y, w) => {
      t(ctx, "TERBUKA TANPA LOGIN", x + 44, y + 76, 28, { mono: true, weight: 800, color: C.merah });
      t(ctx, "170 aplikasi · 303 endpoint", x + 44, y + 185, 60, { weight: 900, color: C.merah, fit: w - 88 });
      L.para(ctx, "Tabel database bisa dibaca atau ditulis cukup memakai kunci publik dari kode browser.", x + 44, y + 275, 34, w - 88, { weight: 600, color: C.ink });
    });
    L.sumber(SM, 1);
  };

  S2.b2_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tM = at(b, "kunci anon", 3), tB = at(b, "dirancang", 9);
    L.judul(ctx, "Meluruskan mitos kunci publik (anon / publishable)", l, 0.2, { y: 190, size: 54 });
    L.kartu(ctx, 130, 280, 1660, 480, C.cyan, l, tM, (x, y, w) => {
      L.kunci(ctx, x + 220, y + 230, 1.9, C.cyan);
      t(ctx, "publishable / anon key", x + 420, y + 140, 48, { mono: true, weight: 800, color: C.cyan });
      L.para(ctx, "Bukan kebocoran! Kunci ini memang dirancang untuk berada di kode JavaScript browser.", x + 420, y + 230, 40, w - 480, { weight: 700, color: C.ink, a: ramp(l, tB, 0.5) });
      L.chip(ctx, "Kunci publik ≠ pagar keamanan data", x + 420, y + 390, C.amber, ramp(l, tB + 0.8, 0.4), { sans: true, size: 32 });
    });
    L.sumber("Dokumentasi Supabase: API Keys", 1);
  };

  S2.b2_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tR = at(b, "Row Level Security", 3), tM = at(b, "USING true", 11), tS = at(b, "service_role", 19);
    L.judul(ctx, "Pagar sejati di database: Row Level Security (RLS)", l, 0.2, { y: 180, size: 54 });
    L.kartu(ctx, 120, 245, 790, 340, C.merah, l, tM, (x, y, w) => {
      L.gembok(ctx, x + 100, y + 170, 1.1, C.merah, { buka: true });
      t(ctx, "RLS MATI / USING (true)", x + 190, y + 100, 34, { mono: true, weight: 800, color: C.merah });
      L.para(ctx, "Siapa saja dengan kunci publik bisa menyedot seluruh isi tabel.", x + 190, y + 170, 32, w - 230, { weight: 600 });
    });
    L.kartu(ctx, 1000, 245, 800, 340, C.hijau, l, tR, (x, y, w) => {
      L.gembok(ctx, x + 100, y + 170, 1.1, C.hijau, { buka: false });
      t(ctx, "RLS AKTIF · auth.uid() = user_id", x + 190, y + 100, 30, { mono: true, weight: 800, color: C.hijau, fit: w - 220 });
      L.para(ctx, "Setiap pengguna hanya melihat baris miliknya sendiri.", x + 190, y + 170, 32, w - 230, { weight: 600 });
    });
    L.kartu(ctx, 120, 625, 1680, 195, C.merah, l, tS, (x, y, w) => {
      L.kunci(ctx, x + 110, y + 98, 1.1, C.merah);
      t(ctx, "service_role / secret key -> MELEWATI SELURUH RLS", x + 220, y + 86, 40, { mono: true, weight: 800, color: C.merah, fit: w - 260 });
      t(ctx, "Jangan pernah ditaruh di kode frontend atau repositori publik!", x + 220, y + 148, 34, { weight: 700, color: C.ink });
    });
    L.sumber("Dokumentasi Supabase: Row Level Security", 1);
  };

  S2.b2_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { merah: 0.2 });
    const tR = at(b, "Replit", 4), tP = at(b, "dipisahkan", 16);
    L.judul(ctx, "Risiko lain: agen coding menyentuh produksi", l, 0.2, { y: 185, size: 54 });
    L.kartu(ctx, 130, 265, 1660, 250, C.merah, l, tR, (x, y, w) => {
      t(ctx, "INSIDEN REPLIT · JULI 2025", x + 44, y + 66, 28, { mono: true, weight: 800, color: C.merah });
      L.para(ctx, "Agen AI menghapus database produksi (>1.200 eksekutif & 1.190 perusahaan) meski pemilik sudah memerintahkan code freeze.", x + 44, y + 135, 36, w - 88, { weight: 800 });
    });
    L.kartu(ctx, 130, 565, 760, 220, C.cyan, l, tP, (x, y, w) => {
      t(ctx, "DATABASE LATIHAN (DEV)", x + w / 2, y + 92, 34, { mono: true, weight: 800, color: C.cyan, align: "center" });
      t(ctx, "Boleh disentuh agen coding", x + w / 2, y + 158, 30, { weight: 600, color: C.ink2, align: "center" });
    });
    L.kartu(ctx, 1030, 565, 760, 220, C.hijau, l, tP, (x, y, w) => {
      t(ctx, "DATABASE PRODUKSI", x + w / 2, y + 92, 34, { mono: true, weight: 800, color: C.hijau, align: "center" });
      t(ctx, "Terpisah · tanpa kredensial di agen", x + w / 2, y + 158, 30, { weight: 600, color: C.ink2, align: "center" });
    });
    // Dinding pemisah
    const aW = ramp(l, tP + 0.3, 0.4);
    if (aW > 0.01) {
      ctx.save(); ctx.globalAlpha *= aW; ctx.fillStyle = C.amber;
      ctx.fillRect(948, 550, 24, 250);
      ctx.restore();
    }
    L.sumber(SR, 1);
  };
  L.reg(2, S2);

  // ================= BAB 3: MENYIAPKAN TOKO TIRUAN WARUNGBUKU =================
  const S3 = {};
  S3.b3_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tL = at(b, "seratus dua puluh tujuh", 5), tT = at(b, "Tidak ada situs", 12);
    L.judul(ctx, "Praktik nyata di lab lokal (aman & bisa diulang)", l, 0.2, { y: 195, size: 56 });
    L.kartu(ctx, 260, 290, 1400, 440, C.cyan, l, 0.3, (x, y, w) => {
      t(ctx, "ALAMAT LAB LOKAL", x + w / 2, y + 86, 30, { mono: true, weight: 800, color: C.cyan, align: "center" });
      t(ctx, "http://127.0.0.1:4010", x + w / 2, y + 215, 78, { mono: true, weight: 900, color: C.ink, align: "center", a: ramp(l, tL - 0.5, 0.5) });
      L.lencana(ctx, "TIDAK MENYENTUH SITUS SUNGGUHAN", x + w / 2, y + 345, C.hijau, l, tT, { size: 36 });
    });
    L.salin("README.md", ramp(l, 1.0));
  };

  S3.b3_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "rekaan", 7);
    L.browser(ctx, 120, 150, 880, 650, "http://127.0.0.1:4010", (x, y, w, h) => L.isiToko(ctx, x, y, w, h));
    L.tabelDb(ctx, 1040, 190, 760, "AKUN REKAAN LAB (.example)", [
      { s: "1  · Sinta  · sinta@contoh.example (pembeli)" },
      { s: "2  · Budi   · budi@contoh.example  (pembeli)" },
      { s: "99 · Admin  · admin@contoh.example (admin)" },
      { s: "#101 Sinta · Algoritma Dasar · Rp85.000", col: C.cyan },
      { s: "#102 Budi  · Struktur Data   · Rp65.000", col: C.cyan },
    ], l, tA, { aksen: C.cyan, status: "DATA FIKTIF", statusCol: C.hijau2, rh: 82, size: 25 });
    L.salin("aplikasi-rentan/server.js", ramp(l, 0.8));
  };
  L.reg(3, S3);

  // ================= BAB 4: MERETAS EMPAT CELAH DALAM 60 DETIK (log asli + lencana) =================
  const TAG4 = {
    b4_1: ["CELAH 1A · TABEL TERBUKA", C.merah],
    b4_2: ["CELAH 1A · DATA SINTA & BUDI BOCOR", C.merah],
    b4_3: ["CELAH 1B · UJI IDOR (BUDI -> #101)", C.merah],
    b4_4: ["OWASP API1 · BROKEN OBJECT LEVEL AUTH", C.merah],
    b4_5: ["CELAH 2 · KUNCI RAHASIA DI FRONTEND", C.amber],
    b4_6: ["CELAH 3 · MANIPULASI HARGA", C.amber],
    b4_7: ["CELAH 3 · HARGA Rp1 & JUMLAH -5 LOLOS", C.merah],
    b4_8: ["CELAH 4A · EKSPOR ADMIN TEMBUS", C.merah],
    b4_9: ["CELAH 4B · 0 HEADER & TANPA RATE LIMIT", C.merah],
  };
  const S4 = {};
  Object.keys(TAG4).forEach(id => {
    S4[id] = function (ctx, b, l, tt) {
      L.beatLayar(ctx, b, l, tt, { merah: 0.55 });
      const [label, col] = TAG4[id];
      D.post(c => L.chip(c, label, 1810, 64, col, ramp(l, 0.25, 0.35), { align: "right", size: 26, isi: true, sans: true }));
      if (id === "b4_4") L.sumber(SO, ramp(l, at(b, "OWASP", 7), 0.4));
    };
  });
  L.reg(4, S4);
})(typeof window !== "undefined" ? window : globalThis);
