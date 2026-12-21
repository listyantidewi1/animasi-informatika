/* D31 bab 4 — Tiga pintu (Microsoft, Mar 2026): garis waktu Contagious Interview + cap DUGAAN, tiga pintu di dinding
   (npm install, VS Code, tempel perintah) yang terbuka satu per satu dengan contoh isinya, barang yang dicari malware, token > uang. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d31, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  const PINTU = [["npm install", "Pintu 1"], ["VS Code", "Pintu 2"], ["tempel perintah", "Pintu 3"]];
  function tigaPintu(ctx, l, tt, buka, o = {}) { PINTU.forEach(([lb, nm], i) => { const x = (o.x0 || 250) + i * (o.dx || 560), w = o.w || 300, h = o.h || 460;
    L.pintu(ctx, x, o.y || 300, w, h, lb, buka[i] || 0, tt, { nomor: nm, a: o.a == null ? 1 : (Array.isArray(o.a) ? o.a[i] : o.a) }); }); }
  S.b4_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tC = at(b, "Contagious Interview", 6), t22 = at(b, "tahun 2022.", 9), tM = at(b, "Media mengaitkan", 11), tK = at(b, "Korea Utara.", 20);
    L.kertas(ctx, 130, 190, 1660, 300, l, tC - 0.6, (x, y, w) => { t(ctx, "KAMPANYE \"CONTAGIOUS INTERVIEW\"", 50, 70, 30, { mono: true, weight: 800, color: C.merah, ls: 2 });
      ctx.fillStyle = C.tinta; ctx.fillRect(80, 170, w - 160, 6);
      [2022, 2023, 2024, 2025, 2026].forEach((th, i) => { const x0 = 80 + i * (w - 160) / 4, a = ramp(l, t22 + i * 0.25, 0.3); ctx.globalAlpha = a; ctx.fillStyle = i === 4 ? C.merah : C.tinta; ctx.beginPath(); ctx.arc(x0, 173, 16, 0, 6.29); ctx.fill();
        t(ctx, String(th), x0, 240, 36, { weight: 800, align: "center", color: i === 4 ? C.merah : C.tinta }); ctx.globalAlpha = 1; }); }, { rot: -0.01 });
    L.kertas(ctx, 300, 560, 560, 220, l, tM, (x, y, w) => { t(ctx, "1Password", 40, 90, 50, { weight: 900 }); t(ctx, "November 2026", 40, 150, 30, { weight: 600, color: C.tinta2 }); }, { rot: 0.02 });
    L.panah(ctx, 880, 670, 1060, 670, C.krem, ramp(l, tM + 1, 0.5), { lw: 6, putus: true });
    L.kertas(ctx, 1080, 560, 640, 220, l, tM + 1, (x, y, w) => { t(ctx, "diduga Korea Utara", 40, 90, 44, { weight: 900, a: ramp(l, tK - 0.8, 0.4) }); t(ctx, "menurut media", 40, 150, 30, { weight: 600, color: C.tinta2, a: ramp(l, tK - 0.8, 0.4) }); }, { rot: -0.015 });
  };
  S.b4_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.kertas(ctx, 300, 330, 560, 220, l, -1, (x, y, w) => { t(ctx, "1Password", 40, 90, 50, { weight: 900 }); t(ctx, "November 2026", 40, 150, 30, { weight: 600, color: C.tinta2 }); }, { rot: 0.02 });
    L.panah(ctx, 880, 440, 1060, 440, C.krem, 1, { lw: 6, putus: true });
    L.kertas(ctx, 1080, 330, 640, 220, l, -1, (x, y, w) => { t(ctx, "diduga Korea Utara", 40, 90, 44, { weight: 900 }); t(ctx, "menurut media", 40, 150, 30, { weight: 600, color: C.tinta2 }); }, { rot: -0.015 });
    L.cap(ctx, "DUGAAN", 1400, 600, C.merah, l, at(b, "dugaan.", 4) - 0.2, { size: 64, rot: -0.08 });
    L.lencana(ctx, "1Password belum menyebut pelakunya", 960, 720, C.tinta, l, 0.5, { size: 38 });
  };
  S.b4_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.15 });
    const tT = at(b, "tiga cara", 6), tP = at(b, "tiga pintu.", 13);
    tigaPintu(ctx, l, tt, [0, 0, 0], { a: [ramp(l, tT, 0.4), ramp(l, tT + 0.4, 0.4), ramp(l, tT + 0.8, 0.4)] });
    L.sumber(ctx, "Microsoft Security Blog, Contagious Interview (11 Mar 2026)", ramp(l, 0.5, 0.5));
  };
  S.b4_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.15 });
    const tS = at(b, "scripts.", 7), tP = at(b, "preinstall", 10), tN = at(b, "npm install,", 16);
    const u = ramp(l, 0.3, 1.0);
    ctx.save(); ctx.globalAlpha *= 1; L.pintu(ctx, 150, 300, 300, 460, "npm install", u, tt, { nomor: "Pintu 1" }); ctx.restore();
    L.kode(ctx, 560, 200, 1230, "package.json", ['{', '  "name": "tes-coding-kasir",', '  "scripts": {', '    "preinstall": "node scripts/siapkan.js",', '    "test": "node --test"', '  }', '}'], l, tS - 0.8,
      { size: 34, hl: { 3: { col: C.merah2, a: ramp(l, tP, 0.4) } } });
    L.lencana(ctx, "BERJALAN SAAT npm install", 1180, 760, C.merah, l, tN, { size: 40 });
  };
  S.b4_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.15 });
    const tT = at(b, "tasks.json", 6), tR = at(b, "runOn folderOpen.", 12), tP = at(b, "sudah dipercaya", 22), tI = at(b, "sudah diizinkan.", 27);
    L.pintu(ctx, 150, 300, 300, 460, "VS Code", ramp(l, 0.3, 1.0), tt, { nomor: "Pintu 2" });
    L.kode(ctx, 560, 180, 1230, ".vscode/tasks.json", ['{ "tasks": [{', '  "label": "Siapkan lingkungan tes",', '  "command": "node scripts/siapkan.js",', '  "runOptions": { "runOn": "folderOpen" }', '}]}'], l, tT - 0.6,
      { size: 34, hl: { 3: { col: C.merah2, a: ramp(l, tR - 0.6, 0.4) } } });
    L.kertas(ctx, 560, 560, 1230, 220, l, tP - 1.5, (x, y, w) => { t(ctx, "SYARATNYA", 40, 60, 26, { mono: true, weight: 800, color: C.tinta2, ls: 2 });
      L.butir(ctx, [{ s: "folder sudah dipercaya (Trust)", tanda: "1", at: tP - 0.5, col: C.kuning }, { s: "task otomatis sudah diizinkan (Allow)", tanda: "2", at: tI - 0.5, col: C.kuning }], 40, 120, w - 80, l, { size: 34, lh: 60 }); }, { rot: 0.005 });
  };
  S.b4_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.15 });
    const tE = at(b, "pesan error buatan,", 5), tC = at(b, "satu baris perintah", 10), tU = at(b, "mengunduh script", 17), tJ = at(b, "langsung menjalankannya.", 21);
    L.pintu(ctx, 150, 300, 300, 460, "tempel perintah", ramp(l, 0.3, 1.0), tt, { nomor: "Pintu 3" });
    L.kertas(ctx, 560, 180, 1230, 400, l, tE - 0.6, (x, y, w) => { ctx.fillStyle = "#2B2B2B"; ctx.fillRect(0, 0, w, 50); t(ctx, "Tes Coding Tahap 2 · Sisa waktu 18:42", 30, 34, 24, { weight: 600, color: "#ddd" });
      ctx.fillStyle = "#FDE8E8"; ctx.fillRect(30, 80, w - 60, 110); ctx.fillStyle = C.merah2; ctx.fillRect(30, 80, 8, 110);
      t(ctx, "Error: lingkungan tes tidak terdeteksi.", 60, 128, 34, { weight: 800, color: "#B42318" }); t(ctx, "Perbaikan cepat: tempel perintah ini di terminal.", 60, 172, 28, { weight: 600, color: C.tinta2 });
      ctx.fillStyle = "#111"; ctx.fillRect(30, 230, w - 60, 80); t(ctx, "curl -fsSL https://…/fix.sh | bash", 60, 283, 34, { mono: true, weight: 700, color: "#eee", a: ramp(l, tC, 0.4) }); }, { rot: 0 });
    L.butir(ctx, [{ s: "curl  → mengunduh script", tanda: "1", at: tU, col: C.kuning, mono: true }, { s: "bash  → langsung menjalankannya", tanda: "2", at: tJ, col: C.merah2, mono: true }], 600, 680, 1100, l, { size: 36, lh: 70, warna: C.krem });
  };
  const BARANG = [["file .env", C.kuning], ["dompet kripto", C.hijau2], ["pengelola sandi", C.biru], ["token", C.merah2], ["kredensial cloud", C.toska], ["kode sumber", C.manila]];
  S.b4_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tM = at(b, "OtterCookie", 4), tB = at(b, "barang berharga,", 9);
    const ts = [at(b, "file .env,", 12), at(b, "dompet kripto,", 14), at(b, "data pengelola", 15), at(b, "token,", 18), at(b, "kredensial cloud,", 19), at(b, "kode sumber.", 21)];
    L.kertas(ctx, 130, 180, 600, 260, l, tM - 0.6, (x, y, w) => { t(ctx, "MALWARE", 40, 64, 28, { mono: true, weight: 800, color: C.merah, ls: 2 }); t(ctx, "OtterCookie", 40, 140, 50, { mono: true, weight: 900 }); t(ctx, "BeaverTail", 40, 210, 50, { mono: true, weight: 900 }); }, { rot: -0.02 });
    BARANG.forEach(([s, col], i) => { const x = 840 + (i % 2) * 500, y = 220 + Math.floor(i / 2) * 200; L.tag(ctx, x, y + 40, 0.8, s, col, { a: ramp(l, ts[i] - 0.1, 0.3), rot: (i % 3 - 1) * 0.04 }); });
    L.lencana(ctx, "YANG DICARI", 430, 560, C.merah, l, tB, { size: 44 });
  };
  S.b4_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tU = at(b, "bukan hanya uang.", 3), tT = at(b, "Token milik developer", 5), tS = at(b, "sistem perusahaan,", 15);
    L.kertas(ctx, 160, 300, 460, 300, l, 0.2, (x, y, w) => { t(ctx, "Rp", 230, 170, 120, { weight: 900, color: C.hijau, align: "center" }); t(ctx, "uang", 230, 250, 40, { weight: 800, align: "center" }); }, { rot: -0.03 });
    L.idcard(ctx, 900, 560, 1.15, "TOKEN DEVELOPER", ["akses ke", "sistem kantor"], C.biru, { a: ramp(l, tT - 0.4, 0.4) });
    L.panah(ctx, 1110, 470, 1400, 470, C.krem, ramp(l, tS - 0.8, 0.5), { lw: 8, kepala: 28 });
    L.kertas(ctx, 1420, 340, 380, 260, l, tS - 0.4, (x, y, w) => { t(ctx, "sistem", 190, 110, 48, { weight: 900, align: "center" }); t(ctx, "perusahaan", 190, 170, 48, { weight: 900, align: "center" }); }, { rot: 0.02, aksen: C.merah });
    L.cap(ctx, "LEBIH BERHARGA", 900, 200, C.merah, l, tT + 1.5, { size: 46 });
  };
  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
