/* D31 bab 6 — Cara aman: lima butir di map daftar periksa (cap hijau AMAN), mesin terpisah, kabel SSH digunting + gh auth status,
   baca dulu sebelum menjalankan, alat cek-tes-coding (keluaran asli pada repo tiruan), kalau terlanjur. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d31, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  const nomor = (ctx, n, judul, l, t0) => L.kertas(ctx, 130, 160, 900, 120, l, t0, () => { t(ctx, n, 40, 82, 60, { weight: 900, color: C.hijau }); t(ctx, judul, 130, 80, 44, { weight: 800, fit: 740 }); }, { rot: -0.01, aksen: C.hijau });
  S.b6_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tT = at(b, "Tentu tidak.", 4), tS = at(b, "perusahaan sungguhan.", 9), tC = at(b, "cara mengerjakannya.", 13);
    L.map(ctx, 160, 340, 720, 480, { judul: "TES CODING", label: "Kandidat #031", rot: -0.03 });
    L.cap(ctx, "TETAP DIKERJAKAN", 520, 600, C.hijau, l, tT, { size: 44 });
    L.kertas(ctx, 1000, 300, 780, 420, l, tS - 0.5, (x, y, w) => { L.para(ctx, "Sebagian besar tes dikirim perusahaan sungguhan.", 40, 90, 40, w - 80, { weight: 700 });
      t(ctx, "Yang diubah:", 40, 260, 34, { weight: 700, color: C.tinta2, a: ramp(l, tC - 1, 0.4) }); t(ctx, "cara mengerjakannya", 40, 330, 50, { weight: 900, color: C.hijau, a: ramp(l, tC - 0.6, 0.4) }); }, { rot: 0.015, klip: true });
  };
  S.b6_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    nomor(ctx, "1", "Periksa rekruternya", l, 0.2);
    L.kertas(ctx, 130, 330, 900, 480, l, 0.8, (x, y, w) => { t(ctx, "cek di situs resmi perusahaan", 40, 80, 38, { weight: 800 });
      t(ctx, "TANDA BAHAYA", 40, 170, 28, { mono: true, weight: 800, color: C.merah, ls: 2 });
      L.butir(ctx, [{ s: "tenggat sangat mendesak", tanda: "!", at: at(b, "tenggat", 4), col: C.merah }, { s: "diminta mematikan antivirus", tanda: "!", at: at(b, "mematikan antivirus,", 7), col: C.merah }, { s: "perintah yang tidak ada hubungannya dengan soal", tanda: "!", at: at(b, "perintah yang", 9), col: C.merah }], 40, 250, w - 80, l, { size: 34, lh: 74 }); }, { rot: 0.01 });
    L.chat(ctx, 1110, 170, 690, 640, [{ at: 0.6, s: "Waktunya tinggal 30 menit ya.", dari: "r" }, { at: at(b, "mematikan antivirus,", 7), s: "Kalau error, matikan antivirus dulu.", dari: "r" }], l, tt, { nama: "Rekruter?", peran: "belum terverifikasi" });
  };
  S.b6_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    nomor(ctx, "2", "Kerjakan di tempat terpisah", l, 0.2);
    const tV = at(b, "mesin virtual,", 5), tD = at(b, "Dev Container,", 6), tC = at(b, "Codespaces.", 9), tJ = at(b, "jangan mengerjakannya", 13);
    L.butir(ctx, [{ s: "mesin virtual", tanda: "✓", at: tV, col: C.hijau2 }, { s: "Dev Container", tanda: "✓", at: tD, col: C.hijau2 }, { s: "GitHub Codespaces", tanda: "✓", at: tC, col: C.hijau2 }], 170, 400, 800, l, { size: 44, lh: 110, warna: C.krem });
    L.laptop(ctx, 1450, 420, 0.85, { label: "laptop kerja", col: "#2E3B4A", a: ramp(l, tJ - 0.5, 0.4), layar: (x, y, w, h) => { ctx.fillStyle = "#101820"; ctx.fillRect(x, y, w, h);
      L.ikon(ctx, "kunci", x + 120, y + 140, 1.6, C.kuning); t(ctx, "token kantor", x + 200, y + 110, 26, { weight: 700, color: C.krem }); t(ctx, "kunci SSH", x + 200, y + 150, 26, { weight: 700, color: C.krem }); t(ctx, "akses produksi", x + 200, y + 190, 26, { weight: 700, color: C.krem }); } });
    L.cap(ctx, "JANGAN DI SINI", 1450, 760, C.merah, l, tJ + 0.4, { size: 42 });
  };
  S.b6_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    nomor(ctx, "3", "Putuskan jalur ke tempat lain", l, 0.2);
    const tS = at(b, "koneksi SSH", 6), tT = at(b, "Tutup koneksi", 15), tG = at(b, "gh auth status.", 23);
    const geser = 60;
    L.laptop(ctx, 400, 460 + geser, 0.65, { label: "komputer tes", layar: (x, y, w, h) => { ctx.fillStyle = "#1E2A30"; ctx.fillRect(x, y, w, h); } });
    L.laptop(ctx, 1000, 460 + geser, 0.65, { label: "laptop kantor", col: "#2E3B4A", layar: (x, y, w, h) => { ctx.fillStyle = "#101820"; ctx.fillRect(x, y, w, h); } });
    L.kabel(ctx, 570, 540 + geser, 830, 540 + geser, ramp(l, tS - 0.6, 0.6), tt, { lengkung: 80, putus: ramp(l, tT, 0.4) });
    if (l > tT) L.cap(ctx, "DIPUTUS", 700, 330, C.hijau, l, tT + 0.3, { size: 40 });
    L.terminal(ctx, 1280, 320, 520, 330, [{ at: tG - 1.4, cmd: "gh auth status", dur: 0.8, cwd: "~" }, { at: tG, out: "You are not logged into", col: C.hijau2 }, { at: tG, out: "any GitHub hosts.", col: C.hijau2 }], l, tt, { size: 26, promptAkhir: false, a: ramp(l, tG - 2, 0.4) });
  };
  S.b6_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    nomor(ctx, "4", "Baca dulu sebelum menjalankan", l, 0.2);
    const ts = [at(b, "bagian scripts", 4), at(b, "file tasks.json", 9), at(b, "Restricted Mode,", 13), at(b, "jangan menekan Allow", 16), at(b, "--ignore-scripts.", 22), at(b, "tempel dulu ke editor teks.", 28)];
    const R = ["lihat \"scripts\" di package.json", "cek .vscode/tasks.json", "biarkan Restricted Mode", "jangan klik Allow untuk task otomatis", "npm install --ignore-scripts", "tempel perintah ke editor teks dulu"];
    L.kertas(ctx, 130, 320, 1660, 500, l, 0.6, (x, y, w) => { R.forEach((s, i) => { const xx = 40 + (i % 2) * 820, yy = 90 + Math.floor(i / 2) * 140, a = ramp(l, ts[i], 0.3);
      t(ctx, s, xx + 70, yy, 36, { mono: i === 1 || i === 4, weight: 800, a, fit: 720 }); ctx.globalAlpha = a; ctx.strokeStyle = C.hijau; ctx.lineWidth = 4; ctx.strokeRect(xx, yy - 38, 46, 46); ctx.globalAlpha = 1;
      if (l > ts[i] + 0.3) t(ctx, "✓", xx + 23, yy, 44, { weight: 900, color: C.hijau, align: "center" }); }); }, { rot: 0.004 });
    L.cap(ctx, "AMAN", 1640, 250, C.hijau, l, ts[5] + 1, { size: 60 });
  };
  const ALAT = [["== 1. Script yang berjalan saat npm install (package.json) ==", C.krem], ["[PERIKSA] package.json: script \"preinstall\" berjalan otomatis saat npm install.", C.kuning],
    ["== 2. Task yang berjalan saat folder dibuka (VS Code, Cursor) ==", C.krem], ["[BAHAYA]  .vscode/tasks.json: ada task yang berjalan otomatis saat folder dibuka (runOn: folderOpen).", C.merah2],
    ["== 3-6. dev container, Composer, pola kode, file biner ==", C.krem], ["[AMAN]    tidak ada temuan", C.hijau2], ["== Ringkasan ==", C.krem], ["BAHAYA: 1   PERIKSA: 1", C.krem]];
  S.b6_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "cek-tes-coding,", 8), tL = at(b, "Linux, macOS, dan Windows.", 10), tB = at(b, "hanya membaca file,", 13), tT = at(b, "aman, periksa, atau bahaya.", 18);
    L.kertas(ctx, 130, 170, 1660, 200, l, tA - 0.5, (x, y, w) => { t(ctx, "ALAT GRATIS · LISENSI MIT", 40, 60, 26, { mono: true, weight: 800, color: C.hijau, ls: 2 });
      t(ctx, "cek-tes-coding", 40, 140, 70, { mono: true, weight: 900 }); t(ctx, "github.com/listyantidewi1/animasi-informatika", w - 40, 110, 28, { mono: true, weight: 700, color: C.biru, align: "right" });
      t(ctx, "folder bahan-tutorial/cek-tes-coding", w - 40, 152, 28, { mono: true, weight: 700, color: C.biru, align: "right" }); }, { rot: -0.005 });
    L.butir(ctx, [{ s: "bash cek-tes-coding.sh  (Linux, macOS)", tanda: "✓", at: tL - 0.5, col: C.hijau2, mono: true }, { s: "cek-tes-coding.ps1  (Windows)", tanda: "✓", at: tL, col: C.hijau2, mono: true }, { s: "hanya membaca, tidak menjalankan apa pun", tanda: "✓", at: tB, col: C.hijau2 }], 170, 470, 1100, l, { size: 38, lh: 86, warna: C.krem });
    [["AMAN", C.hijau], ["PERIKSA", C.kuning], ["BAHAYA", C.merah]].forEach(([s, col], i) => L.cap(ctx, s, 1560, 480 + i * 120, col, l, tT - 0.6 + i * 0.4, { size: 40, latar: "rgba(0,0,0,0)" }));
  };
  S.b6_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 });
    const tR = at(b, "repository tiruan tadi,", 4), tB = at(b, "label bahaya", 8), tP = at(b, "label periksa", 12), tN = at(b, "bukan antivirus.", 18), tE = at(b, "menekan Enter.", 30);
    const items = [{ at: 0.2, cmd: "bash cek-tes-coding.sh tes-coding-kasir", dur: 1.0, cwd: "~" }];
    ALAT.forEach(([s, col], i) => items.push({ at: tR + i * 0.15, out: s, col, tebal: s.startsWith("["), hl: (i === 3 && l > tB) ? C.merah2 : (i === 1 && l > tP) ? C.kuning : null }));
    L.terminal(ctx, 130, 160, 1660, 520, items, l, tt, { size: 26, promptAkhir: false, label: "alat cek-tes-coding" });
    L.lencana(ctx, "BUKAN ANTIVIRUS", 520, 780, C.tinta, l, tN, { size: 42 });
    L.kertas(ctx, 960, 720, 840, 110, l, tN + 1.2, () => { t(ctx, "hanya menunjukkan bagian yang perlu dibaca", 420, 70, 32, { weight: 800, align: "center", fit: 780 }); }, { rot: 0.01 });
  };
  S.b6_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    nomor(ctx, "5", "Kalau sudah terlanjur", l, 0.2);
    L.kertas(ctx, 130, 330, 1100, 480, l, 0.8, (x, y, w) => { t(ctx, "DARI KOMPUTER LAIN", 40, 70, 28, { mono: true, weight: 800, color: C.merah, ls: 2 });
      L.butir(ctx, [{ s: "ganti kata sandi dan token", tanda: "1", at: at(b, "ganti kata sandi", 6), col: C.merah }, { s: "cabut sesi login GitHub", tanda: "2", at: at(b, "cabut sesi", 10), col: C.merah }, { s: "beri tahu tim keamanan", tanda: "3", at: at(b, "beri tahu", 13), col: C.merah }], 40, 170, w - 80, l, { size: 40, lh: 100 }); }, { rot: 0.01 });
    L.laptop(ctx, 1520, 520, 0.6, { label: "komputer lain (bersih)", layar: (x, y, w, h) => { ctx.fillStyle = "#1E3A2A"; ctx.fillRect(x, y, w, h); L.ikon(ctx, "gembok", x + w / 2, y + h / 2, 1.6, C.hijau2); } });
  };
  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
