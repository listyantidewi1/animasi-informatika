/* D37 bab 5-8 — Audit dua lapis (statis vs dinamis dua akun), menambal keempat celah satu per satu,
   menyerang ulang versi aman (7/7 AMAN), dan lima pagar wajib sebelum rilis + penutup. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d37, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const SE = "Escape.tech (Des 2026)";

  // ================= BAB 5: MENGAPA PEMINDAI KODE SAJA TIDAK CUKUP =================
  const S5 = {};
  S5.b5_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "pemindai kode", 4), tB = at(b, "titik buta", 10);
    L.judul(ctx, "Titik buta pemindai kode statis (SAST)", l, 0.2, { y: 185, size: 56 });
    L.kartu(ctx, 130, 270, 780, 480, C.cyan, l, tS, (x, y, w) => {
      t(ctx, "PEMINDAI STATIS BISA MELIHAT", x + 40, y + 72, 26, { mono: true, weight: 800, color: C.cyan });
      L.daftar(ctx, [
        { s: "Kunci tertulis langsung di kode", at: tS + 0.3, col: C.hijau },
        { s: "Berkas .env belum masuk .gitignore", at: tS + 0.7, col: C.hijau },
        { s: "Pola berbahaya seperti eval()", at: tS + 1.1, col: C.hijau },
      ], x + 40, y + 170, w - 80, l, { size: 34, lh: 105 });
    });
    L.kartu(ctx, 1010, 270, 780, 480, C.merah, l, tB, (x, y, w) => {
      t(ctx, "TITIK BUTA (BARU MUNCUL SAAT JALAN)", x + 40, y + 72, 26, { mono: true, weight: 800, color: C.merah });
      L.daftar(ctx, [
        { s: "Apakah Budi bisa buka data Sinta?", at: tB + 0.2, col: C.merah, n: "?" },
        { s: "Apakah RLS benar-benar menyala?", at: tB + 0.6, col: C.merah, n: "?" },
        { s: "Apakah harga Rp1 & -5 ditolak?", at: tB + 1.0, col: C.merah, n: "?" },
      ], x + 40, y + 170, w - 80, l, { size: 34, lh: 105 });
    });
    L.sumber(SE, 1);
  };

  S5.b5_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tM1 = at(b, "audit statis", 7), tM2 = at(b, "dua akun", 11);
    L.judul(ctx, "cek_keamanan.py — pemeriksa dua lapis", l, 0.2, { y: 185, size: 56, kecil: "PUSTAKA STANDAR PYTHON 3 · TANPA INSTALASI" });
    L.kartu(ctx, 130, 270, 780, 480, C.cyan, l, tM1, (x, y, w) => {
      t(ctx, "MODE 1 · AUDIT STATIS", x + 40, y + 74, 28, { mono: true, weight: 800, color: C.cyan });
      L.para(ctx, "Memindai seluruh berkas proyek untuk rahasia tertanam, .gitignore, dan pola rawan.", x + 40, y + 165, 34, w - 80, { weight: 600 });
      L.chip(ctx, "python3 cek_keamanan.py folder", x + 40, y + 390, C.cyan, 1, { size: 26 });
    });
    L.kartu(ctx, 1010, 270, 780, 480, C.amber, l, tM2, (x, y, w) => {
      t(ctx, "MODE 2 · UJI DINAMIS DUA AKUN", x + 40, y + 74, 28, { mono: true, weight: 800, color: C.amber });
      L.para(ctx, "Menyerang server lokal sebagai Budi terhadap pesanan Sinta, menguji harga, admin, header, & rate limit.", x + 40, y + 165, 34, w - 80, { weight: 600 });
      L.chip(ctx, "python3 cek_keamanan.py --uji URL", x + 40, y + 390, C.amber, 1, { size: 26 });
    });
    L.salin("cek_keamanan.py", ramp(l, 0.8));
  };

  S5.b5_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { merah: 0.2 });
    const tB = at(b, "Budi", 4), tH = at(b, "harga", 8), tL = at(b, "login", 11);
    L.judul(ctx, "Yang terlewat oleh audit statis", l, 0.2, { y: 190, size: 58, col: C.amber });
    L.kartu(ctx, 130, 275, 560, 470, C.cyan, l, 0.3, (x, y, w) => {
      t(ctx, "TERTANGKAP STATIS", x + 36, y + 72, 26, { mono: true, weight: 800, color: C.cyan });
      t(ctx, "3 temuan", x + 36, y + 170, 68, { weight: 900, color: C.cyan });
      L.para(ctx, ".gitignore & kunci di server.js / app.js", x + 36, y + 250, 32, w - 72, { weight: 600, color: C.ink2 });
    });
    L.kartu(ctx, 740, 275, 1050, 470, C.merah, l, tB, (x, y, w) => {
      t(ctx, "TIDAK TERLIHAT TANPA MENJALANKAN SERVER", x + 40, y + 72, 26, { mono: true, weight: 800, color: C.merah });
      L.daftar(ctx, [
        { s: "Budi membuka pesanan #101 milik Sinta (IDOR)", at: tB, col: C.merah, n: "?" },
        { s: "Server menerima harga Rp1 dan jumlah -5", at: tH, col: C.merah, n: "?" },
        { s: "Login tanpa batas percobaan + 0 header keamanan", at: tL, col: C.merah, n: "?" },
      ], x + 40, y + 175, w - 80, l, { size: 34, lh: 102 });
    });
  };
  L.reg(5, S5);

  // ================= BAB 6: MENAMBAL KEEMPAT CELAH SATU PER SATU =================
  const S6 = {};
  S6.b6_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { hijau: 0.25 });
    const tS = at(b, "server", 6);
    L.judul(ctx, "Tampilan tetap sederhana, semua pagar pindah ke server", l, 0.2, { y: 185, size: 52, col: C.hijau });
    L.browser(ctx, 130, 260, 740, 520, "http://127.0.0.1:4011", (x, y, w, h) => L.isiToko(ctx, x, y, w, h, { aman: true }), { border: C.hijau });
    L.kartu(ctx, 930, 260, 860, 520, C.hijau, l, tS, (x, y, w) => {
      t(ctx, "4 TAMBALAN DI APLIKASI-AMAN", x + 40, y + 74, 28, { mono: true, weight: 800, color: C.hijau });
      L.daftar(ctx, [
        { s: "1. Wajib login & cek pemilikId (401 / 403)", at: tS + 0.2, col: C.hijau },
        { s: "2. Hapus kunci dari app.js + .gitignore .env", at: tS + 0.6, col: C.hijau },
        { s: "3. Harga dari katalog server & jumlah 1..20", at: tS + 1.0, col: C.hijau },
        { s: "4. Cek role admin, 3 header, & rate limit 429", at: tS + 1.4, col: C.hijau },
      ], x + 40, y + 165, w - 80, l, { size: 34, lh: 90 });
    });
    L.salin("aplikasi-aman/server.js", ramp(l, 0.6));
  };

  S6.b6_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { merah: 0.25 });
    const tH = at(b, "menghapus", 5), tR = at(b, "riwayat Git", 10), tG = at(b, "mencabut", 13);
    L.judul(ctx, "Peringatan Git: menghapus baris tidak menghapus riwayat", l, 0.2, { y: 190, size: 52, col: C.amber });
    const commits = [
      ["commit a1", "const KEY = 'rahasia...'", C.merah, 0.3],
      ["commit b2", "tambah fitur keranjang", C.cyan, 0.7],
      ["commit c3", "hapus baris KEY (masih ada di a1!)", C.amber, tH],
    ];
    commits.forEach(([nm, ket, col, t0], i) => {
      L.kartu(ctx, 130 + i * 575, 290, 520, 250, col, l, t0, (x, y, w) => {
        t(ctx, nm, x + 36, y + 72, 30, { mono: true, weight: 800, color: col });
        L.para(ctx, ket, x + 36, y + 148, 30, w - 72, { mono: i === 0, weight: 700 });
      });
      if (i < 2) L.panah(ctx, 655 + i * 575, 415, 700 + i * 575, 415, C.ink2, ramp(l, t0 + 0.3, 0.4), { lw: 6 });
    });
    L.lencana(ctx, "WAJIB CABUT & BUAT KUNCI BARU (ROTASI)", 960, 700, C.merah2, l, tG, { size: 42, isi: true, txt: "#FFFFFF" });
    L.chip(ctx, "git log -p tetap menyimpan nilai lama", 960, 820, C.amber, ramp(l, tR, 0.4), { size: 30, align: "center" });
  };

  S6.b6_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { hijau: 0.25 });
    const tH = at(b, "tiga header", 2), tL = at(b, "halaman login", 10), t429 = at(b, "empat dua sembilan", 16);
    L.judul(ctx, "Header keamanan & batas percobaan login", l, 0.2, { y: 185, size: 56, col: C.hijau });
    L.kartu(ctx, 120, 260, 820, 500, C.cyan, l, tH, (x, y, w) => {
      t(ctx, "3 HEADER DI SETIAP RESPONS", x + 40, y + 74, 28, { mono: true, weight: 800, color: C.cyan });
      L.daftar(ctx, [
        { s: "X-Content-Type-Options: nosniff", ket: "Cegah browser menebak tipe berkas", at: tH + 0.3, col: C.hijau, mono: false },
        { s: "X-Frame-Options: DENY", ket: "Cegah clickjacking lewat iframe", at: tH + 0.9, col: C.hijau },
        { s: "Content-Security-Policy", ket: "Batasi asal skrip yang boleh jalan", at: tH + 1.5, col: C.hijau },
      ], x + 40, y + 165, w - 80, l, { size: 30, lh: 112 });
    });
    L.kartu(ctx, 990, 260, 810, 500, C.hijau, l, tL, (x, y, w) => {
      t(ctx, "RATE LIMIT LOGIN (5x / MENIT)", x + 40, y + 74, 28, { mono: true, weight: 800, color: C.hijau });
      for (let i = 1; i <= 6; i++) {
        const stop = i === 6;
        const py = y + 135 + (i - 1) * 56;
        const col = stop ? C.merah : C.amber;
        const a = ramp(l, stop ? t429 - 0.5 : tL + i * 0.4, 0.3);
        if (a > 0.01) {
          ctx.save(); ctx.globalAlpha *= a;
          ctx.fillStyle = D.hexA(col, 0.16); ctx.fillRect(x + 40, py, w - 80, 44);
          t(ctx, `Percobaan #${i}`, x + 60, py + 31, 26, { mono: true, weight: 700, color: C.ink });
          t(ctx, stop ? "HTTP 429 Too Many Requests · DIBLOKIR!" : "HTTP 401 (dicatat)", x + w - 60, py + 31, 24, { mono: true, weight: 800, color: col, align: "right" });
          ctx.restore();
        }
      }
    });
    L.salin("aplikasi-aman/server.js", ramp(l, 0.8));
  };
  L.reg(6, S6);

  // ================= BAB 7: MENYERANG ULANG VERSI YANG SUDAH AMAN =================
  const TAG7 = {
    b7_2: ["UJI 1/4 · TANPA LOGIN -> 401 + 3 HEADER", C.hijau],
    b7_3: ["UJI 2/4 · IDOR BUDI -> 403 DITOLAK", C.hijau],
    b7_4: ["UJI 3/4 · HARGA Rp85.000 & JUMLAH -5 -> 400", C.hijau],
    b7_5: ["UJI 4/4 · ADMIN EKSPOR -> 403 DITOLAK", C.hijau],
    b7_6: ["HASIL AKHIR · 0 TEMUAN & 7/7 AMAN", C.hijau],
  };
  const S7 = {};
  S7.b7_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { hijau: 0.3 });
    const tN = at(b, "port empat nol satu satu", 5), tS = at(b, "serang ulang", 9);
    L.judul(ctx, "Jangan percaya kode rapi — serang ulang!", l, 0.2, { y: 195, size: 58, col: C.hijau });
    L.kartu(ctx, 140, 300, 620, 380, C.dim, l, 0.3, (x, y, w) => {
      t(ctx, "VERSI LAMA (MATI)", x + 40, y + 80, 28, { mono: true, weight: 800, color: C.dim });
      t(ctx, ":4010", x + 40, y + 200, 92, { mono: true, weight: 900, color: C.dim });
      t(ctx, "aplikasi-rentan · 0/7 AMAN", x + 40, y + 290, 30, { mono: true, color: C.merah });
    });
    L.panah(ctx, 780, 490, 1080, 490, C.hijau, ramp(l, tN - 0.5, 0.7), { label: "pindah ke versi aman", ly: 55 });
    L.kartu(ctx, 1100, 300, 680, 380, C.hijau, l, tN, (x, y, w) => {
      t(ctx, "VERSI AMAN (AKTIF)", x + 40, y + 80, 28, { mono: true, weight: 800, color: C.hijau });
      t(ctx, ":4011", x + 40, y + 200, 92, { mono: true, weight: 900, color: C.hijau });
      t(ctx, "Uji ulang dengan curl yang sama persis", x + 40, y + 290, 30, { weight: 700, color: C.ink, a: ramp(l, tS, 0.4) });
    });
    L.salin("PERINTAH.md#5-menyerang-ulang-versi-yang-sudah-ditambal", ramp(l, 0.8));
  };
  Object.keys(TAG7).forEach(id => {
    S7[id] = function (ctx, b, l, tt) {
      L.beatLayar(ctx, b, l, tt, { hijau: 0.55 });
      const [label, col] = TAG7[id];
      D.post(c => L.chip(c, label, 1810, 64, col, ramp(l, 0.25, 0.35), { align: "right", size: 26, isi: true, sans: true }));
    };
  });
  L.reg(7, S7);

  // ================= BAB 8: LIMA PAGAR WAJIB SEBELUM RILIS + PENUTUP =================
  const S8 = {};
  S8.b8_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { hijau: 0.2 });
    const tT = at(b, "Tidak", 2), tB = at(b, "berbahaya", 8);
    L.judul(ctx, "Apakah vibe coding harus dilarang?", l, 0.2, { y: 205, size: 60, x: 960, align: "center" });
    L.lencana(ctx, "TIDAK — TAPI WAJIB VERIFIKASI", 960, 380, C.hijau, l, tT, { size: 46, isi: true });
    L.kartu(ctx, 220, 495, 1480, 260, C.amber, l, tB, (x, y, w) => {
      L.para(ctx, "Vibe coding mempercepat pembuatan purwarupa. Yang berbahaya adalah merilis kode buatan AI ke pengguna sungguhan tanpa uji keamanan.", x + 54, y + 100, 38, w - 108, { weight: 700 });
    });
  };

  const PAGAR = [
    ["1", "Perlakukan kode AI seperti kode orang asing yang belum ditinjau", "Tinjau manual login, izin akses, pembayaran, dan validasi input", C.cyan],
    ["2", "Selalu uji aplikasi berjalan memakai dua akun berbeda", "Pengguna B tidak boleh baca/ubah data pengguna A; aktifkan RLS di Supabase", C.hijau],
    ["3", "Kunci rahasia keluar dari frontend dan riwayat Git", "Simpan di variabel lingkungan server; rotasi segera jika pernah ter-commit", C.amber],
    ["4", "Pisahkan database latihan dari database produksi", "Jangan pernah memberi agen coding kredensial produksi", C.merah],
    ["5", "Jadikan serangan yang pernah tembus sebagai uji regresi otomatis", "Jalankan ulang setiap kali AI mengubah kode agar celah tidak terbuka lagi", C.ungu],
  ];
  function gambarPagar(ctx, l, batas, aktifIdx) {
    L.latar(ctx, l);
    L.judul(ctx, "5 Pagar Wajib Sebelum Rilis Aplikasi Vibe Coding", l, 0, { y: 170, size: 52, col: C.cyan });
    PAGAR.slice(0, batas).forEach(([n, jd, ket, col], i) => {
      const fokus = i === aktifIdx;
      const t0 = fokus ? 0.2 : -2;
      L.kartu(ctx, 130, 215 + i * 136, 1660, 118, col, l, t0, (x, y, w) => {
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.roundRect(x + 30, y + 26, 66, 66, 14); ctx.fill();
        t(ctx, n, x + 63, y + 74, 42, { weight: 900, color: "#09121C", align: "center" });
        t(ctx, jd, x + 120, y + 58, 36, { weight: 800, color: fokus ? C.ink : C.ink2, fit: w - 150 });
        t(ctx, ket, x + 120, y + 98, 26, { weight: 500, color: fokus ? C.ink2 : C.dim, fit: w - 150 });
      }, { a: fokus ? 1 : 0.72 });
    });
  }
  S8.b8_2 = (ctx, b, l) => gambarPagar(ctx, l, 1, 0);
  S8.b8_3 = (ctx, b, l) => gambarPagar(ctx, l, 2, 1);
  S8.b8_4 = (ctx, b, l) => gambarPagar(ctx, l, 3, 2);
  S8.b8_5 = (ctx, b, l) => gambarPagar(ctx, l, 4, 3);
  S8.b8_6 = (ctx, b, l) => gambarPagar(ctx, l, 5, 4);

  S8.b8_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { hijau: 0.2 });
    const tG = at(b, "GitHub", 5), tD33 = at(b, "backup anti ransomware", 12), tD35 = at(b, "skill agen coding", 16), tK = at(b, "komentar", 24);
    L.kartu(ctx, 120, 150, 1680, 175, C.cyan, l, tG, (x, y, w) => {
      t(ctx, "LAB LENGKAP + CEK_KEAMANAN.PY DI GITHUB", x + 40, y + 58, 26, { mono: true, weight: 800, color: C.cyan });
      t(ctx, "github.com/listyantidewi1/animasi-informatika/tree/main/bahan-tutorial/vibe-coding-aman-lab", x + 40, y + 125, 32, { mono: true, weight: 700, fit: w - 80 });
    });
    // Ruang kanan bawah sengaja kosong untuk kartu layar akhir YouTube (20 detik terakhir)
    L.chip(ctx, "Tutorial Backup Anti Ransomware (Restic)", 120, 440, C.hijau, ramp(l, tD33, 0.4), { sans: true, size: 32, align: "left" });
    L.chip(ctx, "10.000 Skill Palsu Agen Coding", 120, 528, C.amber, ramp(l, tD35, 0.4), { sans: true, size: 32, align: "left" });
    L.kartu(ctx, 120, 640, 800, 240, C.amber, l, tK, (x, y, w) => {
      t(ctx, "TULIS DI KOMENTAR", x + 40, y + 60, 26, { mono: true, weight: 800, color: C.amber });
      L.para(ctx, "Celah keamanan mana yang paling sering terlewat saat kamu memakai AI untuk ngoding?", x + 40, y + 124, 34, w - 80, { weight: 800 });
    });
  };
  L.reg(8, S8);
})(typeof window !== "undefined" ? window : globalThis);
