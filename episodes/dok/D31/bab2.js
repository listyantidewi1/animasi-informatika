/* D31 bab 2 — Lima hari: dua laptop + kabel SSH, laptop kantor setengah terlindungi, token GitHub CLI (kartu akses bertali),
   cap waktu di kalender 17/19 Nov, branch tanpa perlindungan + secret tersandi lolos penyamaran log, tag rilis lolos gerbang,
   kode tayang 13.46 UTC (SELECT *), jam pasir 24 menit, ringkasan lima hari. Waktu UTC sesuai analisis teknis 1Password. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d31, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  const HARI = [14, 15, 16, 17, 18, 19].map((d, i) => ({ d, lbl: ["Jum", "Sab", "Min", "Sen", "Sel", "Rab"][i] }));
  const layarPribadi = (x, y, w, h) => { ctx0().fillStyle = "#1E2A30"; ctx0().fillRect(x, y, w, h); };
  let _c = null; const ctx0 = () => _c;
  function duaLaptop(ctx, l, tt, o = {}) { _c = ctx;
    L.laptop(ctx, 430, 420, 0.8, { label: "komputer pribadi", layar: (x, y, w, h) => { ctx.fillStyle = "#1E2A30"; ctx.fillRect(x, y, w, h); t(ctx, "tes-coding/", x + 30, y + 64, 28, { mono: true, weight: 600, color: C.krem });
      if (o.merah) { ctx.fillStyle = D.hexA(C.merah2, 0.25); ctx.fillRect(x, y, w, h); } } });
    L.laptop(ctx, 1490, 420, 0.8, { label: "laptop Linux kantor", col: "#2E3B4A", layar: (x, y, w, h) => { ctx.fillStyle = "#101820"; ctx.fillRect(x, y, w, h);
      t(ctx, "user@kantor:~$", x + 30, y + 64, 28, { mono: true, weight: 600, color: "#8FA3B8" }); if (o.kantorMerah) { ctx.fillStyle = D.hexA(C.merah2, 0.3 * o.kantorMerah); ctx.fillRect(x, y, w, h); } } });
    L.kabel(ctx, 640, 520, 1280, 520, o.kabel == null ? 1 : o.kabel, tt, { label: "koneksi SSH", lengkung: 140, putus: o.putus });
  }
  S.b2_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "koneksi SSH", 4), tA = at(b, "SSH adalah", 9), tB = at(b, "penyerang berpindah", 16);
    duaLaptop(ctx, l, tt, { kabel: ramp(l, tS - 0.3, 1.0), merah: true, kantorMerah: ramp(l, tB + 1, 0.6) });
    if (l > tB) { const u = clamp((l - tB) / 1.6); const a = 1 - u, cx = 960, cy = 520 + 140; const px = a * a * 640 + 2 * a * u * cx + u * u * 1280, py = a * a * 520 + 2 * a * u * cy + u * u * 520;
      D.glow(ctx, px, py, 70, C.merah2, 0.9); ctx.fillStyle = C.merah; ctx.beginPath(); ctx.arc(px, py, 14, 0, 6.29); ctx.fill(); }
    L.kertas(ctx, 560, 120, 800, 120, l, tA - 0.3, (x, y, w) => { L.para(ctx, "SSH: menjalankan perintah di komputer lain dari jarak jauh", 36, 52, 32, w - 72, { weight: 700 }); }, { rot: 0.01 });
    L.lencana(ctx, "14 – 17 NOV", 960, 830, C.tinta, l, 0.6, { size: 34 });
  };
  S.b2_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "sebagian alat keamanan", 4);
    L.laptop(ctx, 560, 460, 1.0, { label: "laptop Linux kantor", col: "#2E3B4A", layar: (x, y, w, h) => { ctx.fillStyle = "#101820"; ctx.fillRect(x, y, w, h); t(ctx, "user@kantor:~$", x + 30, y + 64, 28, { mono: true, weight: 600, color: "#8FA3B8" }); } });
    L.kertas(ctx, 1080, 200, 700, 600, l, 0.3, (x, y, w) => { t(ctx, "ALAT KEAMANAN WAJIB", 40, 70, 28, { mono: true, weight: 800, color: C.tinta2, ls: 2 });
      const n = 5; for (let i = 0; i < n; i++) { const on = i < 2, yy = 150 + i * 84; ctx.strokeStyle = C.tinta; ctx.lineWidth = 4; ctx.strokeRect(40, yy - 40, 50, 50);
        if (on) t(ctx, "✓", 65, yy, 46, { weight: 900, color: C.hijau, align: "center" }); ctx.fillStyle = D.hexA(C.tinta, on ? 0.75 : 0.25); ctx.fillRect(120, yy - 22, 380 - i * 30, 16); }
      L.cap(ctx, "SEBAGIAN", 430, 520, C.merah, l, tS + 0.4, { size: 54 }); }, { rot: 0.015, klip: true });
    L.sumber(ctx, "1Password, analisis teknis (17 Des 2026)", ramp(l, 0.6, 0.5));
  };
  S.b2_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tT = at(b, "token OAuth", 3), tK = at(b, "kartu akses,", 7), tI = at(b, "izinnya luas,", 13), tR = at(b, "membaca dan menulis", 15), tW = at(b, "mengatur workflow,", 18), tO = at(b, "data organisasi.", 20), tJ = at(b, "jaringan mana pun.", 25);
    const u = eio(clamp((l - tT) / 1.2));
    L.laptop(ctx, 420, 520, 0.75, { label: "laptop Linux kantor", col: "#2E3B4A", layar: (x, y, w, h) => { ctx.fillStyle = "#101820"; ctx.fillRect(x, y, w, h); } });
    L.idcard(ctx, lerp(420, 900, u), lerp(480, 560, u), lerp(0.6, 1.15, u), "TOKEN GITHUB CLI", ["akses luas", "tanpa login", "ulang"], C.biru, { a: ramp(l, tT - 0.4, 0.4), rot: lerp(0, -0.06, u) });
    L.kertas(ctx, 1210, 170, 580, 680, l, tI - 0.3, (x, y, w) => { t(ctx, "IZIN TOKEN", 40, 70, 28, { mono: true, weight: 800, color: C.tinta2, ls: 2 });
      const R = [["repo", "baca + tulis repository", tR], ["workflow", "mengatur workflow", tW], ["read:org", "baca data organisasi", tO], ["gist, read:packages", "", tO + 0.4]];
      R.forEach(([k, s, t0], i) => { const a = ramp(l, t0, 0.4); t(ctx, k, 40, 160 + i * 110, 36, { mono: true, weight: 800, color: C.biru, a, fit: w - 80 }); if (s) t(ctx, s, 40, 200 + i * 110, 28, { weight: 600, color: C.tinta2, a }); });
      t(ctx, "dipakai dari jaringan mana pun", 40, 620, 30, { weight: 800, color: C.merah, a: ramp(l, tJ - 0.6, 0.4), fit: w - 80 }); }, { rot: 0.01 });
    L.sumber(ctx, "1Password, analisis teknis (17 Des 2026)", ramp(l, tI, 0.5));
  };
  function stempelWaktu(ctx, x, y, jam, ket, col, l, t0) { L.kertas(ctx, x, y, 520, 150, l, t0, (x0, y0, w) => { t(ctx, jam, 34, 70, 50, { mono: true, weight: 900, color: col }); t(ctx, ket, 34, 120, 30, { weight: 700, fit: w - 68 }); }, { rot: (x % 3 - 1) * 0.015, aksen: col }); }
  S.b2_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "tujuh belas November,", 1), tP = at(b, "dipakai untuk pertama", 7), tR = at(b, "Delapan menit", 11);
    L.kalender(ctx, 260, 170, 1400, HARI, l, { aktif: 17, tanda: { 14: { s: "TES", at: -1, size: 24 }, 17: { s: "TOKEN", at: tD + 0.4, size: 24 } } });
    stempelWaktu(ctx, 300, 480, "20.35 UTC", "token dipakai penyerang", C.merah, l, tP - 0.3);
    stempelWaktu(ctx, 1100, 560, "20.43 UTC", "repository mulai disalin", C.merah, l, tR);
    L.panah(ctx, 830, 560, 1080, 620, C.krem, ramp(l, tR - 0.2, 0.5), { lw: 5 });
  };
  S.b2_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "sembilan belas November", 1), tK = at(b, "kunci AWS", 6), tU = at(b, "Untungnya,", 9), tB = at(b, "bukan bagian", 15);
    L.kalender(ctx, 260, 170, 1400, HARI, l, { aktif: 19, tanda: { 14: { s: "TES", at: -1, size: 24 }, 17: { s: "TOKEN", at: -1, size: 24 }, 19: { s: "AWS", at: tD + 0.4, size: 24 } } });
    stempelWaktu(ctx, 300, 480, "04.23 UTC", "kunci AWS di dalam kode dicoba", C.kuning, l, tK - 0.3);
    L.kartu(ctx, 1000, 470, 640, 330, C.hijau, l, tU, (x, y, w) => { t(ctx, "UNTUNGNYA", 40, 66, 28, { mono: true, weight: 800, color: C.hijau, ls: 2 });
      L.para(ctx, "hanya bisa melihat daftar nama file di satu tempat penyimpanan", 40, 130, 34, w - 80, { weight: 700 });
      t(ctx, "bukan sistem produksi", 40, 290, 34, { weight: 800, color: C.hijau, a: ramp(l, tB, 0.4) }); });
  };
  S.b2_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "branch yang tidak dilindungi,", 3), tW = at(b, "mengganti sebuah workflow", 6), tT = at(b, "bentuk tersandi.", 13), tF = at(b, "fitur penyamaran log", 16);
    L.kertas(ctx, 130, 170, 560, 200, l, tB - 0.4, (x, y, w) => { t(ctx, "BRANCH", 36, 60, 26, { mono: true, weight: 800, color: C.tinta2, ls: 2 }); t(ctx, "audit-<repo>-<n>", 36, 118, 36, { mono: true, weight: 800 });
      t(ctx, "tanpa branch protection", 36, 168, 28, { weight: 700, color: C.merah }); }, { rot: -0.02 });
    L.kode(ctx, 130, 420, 760, ".github/workflows/… (diubah penyerang)", ["steps:", "  - run: cetak secret", "    dalam bentuk tersandi"], l, tW, { size: 32, hl: { 1: { col: C.merah2, a: ramp(l, tT - 0.5, 0.4) }, 2: { col: C.merah2, a: ramp(l, tT - 0.5, 0.4) } } });
    L.terminal(ctx, 960, 170, 830, 420, [{ at: tW + 1, out: "log workflow:", col: C.krem2 }, { at: tW + 1.4, out: "secret biasa     →  ***", col: C.hijau2 },
      { at: tT, out: "secret tersandi  →  c2VjcmV0LWNvbnRvaA==", col: C.merah2, hl: C.merah2 }], l, tt, { judul: "Log GitHub Actions (ilustrasi)", promptAkhir: false, size: 30 });
    L.cap(ctx, "LOLOS", 1600, 520, C.merah, l, tF + 0.6, { size: 54 });
    L.kertas(ctx, 960, 640, 830, 150, l, tF, (x, y, w) => { L.para(ctx, "Penyamaran log mencari secret dalam bentuk aslinya, bukan bentuk tersandi.", 36, 58, 30, w - 72, { weight: 700 }); }, { rot: 0.01 });
  };
  S.b2_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tT = at(b, "tag rilis.", 5), tK = at(b, "keliru,", 10), tP = at(b, "lolos dari proses persetujuan,", 12), tS = at(b, "langsung menayangkannya", 17);
    const u = eio(clamp((l - tP) / 2.2));
    // gerbang persetujuan
    const gx = 900; ctx.fillStyle = "#3A2A1E"; ctx.fillRect(gx - 20, 440, 40, 320); L.bayang(ctx, gx + 30, 590, 320, 70, 0.3); ctx.fillStyle = C.kertas; ctx.fillRect(gx + 30, 590, 320, 70); t(ctx, "gerbang persetujuan", gx + 190, 636, 30, { weight: 800, align: "center", fit: 300 });
    const buka = ramp(l, tK, 0.6); ctx.save(); ctx.translate(gx, 520); ctx.rotate(-1.35 * buka); ctx.fillStyle = C.merah; ctx.fillRect(0, -14, 360, 28); ctx.fillStyle = "#fff"; for (let i = 0; i < 4; i++) ctx.fillRect(40 + i * 80, -14, 40, 28); ctx.restore();
    if (l > tK) L.cap(ctx, "SALAH ATUR", gx + 190, 780, C.merah, l, tK + 0.3, { size: 36 });
    L.tag(ctx, lerp(120, 740, u), 520, 0.9, "release/2026.11.19.dump-git", C.manila, { a: ramp(l, tT - 0.4, 0.4) });
    server(ctx, 1640, 470, l, tt, tS);
  };
  function server(ctx, x, y, l, tt, t0) { const a = ramp(l, t0 - 1.5, 0.5); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = "#3B3F45"; ctx.fillRect(-110, -150 + i * 76, 220, 66); ctx.fillStyle = l > t0 ? C.merah2 : C.hijau2; ctx.beginPath(); ctx.arc(76, -117 + i * 76, 8, 0, 6.29); ctx.fill(); }
    if (l > t0) D.glow(ctx, 0, 0, 220, C.merah2, 0.4 * (0.8 + 0.2 * Math.sin(tt * 5)));
    t(ctx, "server produksi", 0, 200, 32, { weight: 800, color: C.krem, align: "center" }); ctx.restore(); }
  S.b2_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tJ = at(b, "Kode penyerang tayang", 0.3), tQ = at(b, "SELECT bintang,", 7), tA = at(b, "artinya mengambil", 9), tU = at(b, "tautan unduhan", 14), tH = at(b, "dua puluh empat jam.", 17);
    L.kertas(ctx, 130, 170, 560, 200, l, tJ, (x, y, w) => { t(ctx, "19 NOV · SIANG", 36, 60, 26, { mono: true, weight: 800, color: C.merah, ls: 2 }); t(ctx, "13.46 UTC", 36, 150, 80, { mono: true, weight: 900 }); }, { rot: -0.02, aksen: C.merah });
    L.terminal(ctx, 760, 170, 1030, 420, [{ at: tQ - 0.8, out: "-- kode penyerang di server produksi (ilustrasi)", col: C.krem2 },
      { at: tQ, out: "SELECT * FROM <tabel>;", col: C.merah2, tebal: true, hl: C.merah2 }, { at: tA + 1.5, out: "→ semua kolom diambil", col: C.krem },
      { at: tU, out: "→ disimpan, dibagikan lewat tautan unduhan", col: C.krem }], l, tt, { judul: "Server produksi", promptAkhir: false, size: 30 });
    L.kertas(ctx, 130, 440, 560, 360, l, tA, (x, y, w) => { t(ctx, "SELECT *", 36, 86, 60, { mono: true, weight: 900, color: C.merah });
      L.para(ctx, "ambil semua kolom dari tabel database", 36, 160, 34, w - 72, { weight: 700 }); }, { rot: 0.015 });
    L.lencana(ctx, "TAUTAN BERLAKU 24 JAM", 1270, 720, C.merah, l, tH - 0.4, { size: 40 });
  };
  S.b2_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "Dua puluh empat menit", 0.2), tK = at(b, "mengembalikan layanan", 3), tG = at(b, "kredensial diganti,", 8), tA = at(b, "akun GitHub", 10);
    const u = clamp((l - 0.3) / Math.max(1, tK - 0.3));
    L.jamPasir(ctx, 480, 480, 1.4, u, tt);
    t(ctx, "13.46 → 14.10 UTC", 480, 800, 40, { mono: true, weight: 800, color: C.krem, align: "center" });
    L.lencana(ctx, "24 MENIT DI PRODUKSI", 480, 180, C.merah, l, tD, { size: 40 });
    L.kertas(ctx, 960, 220, 820, 560, l, tK - 0.3, (x, y, w) => { t(ctx, "HARI ITU JUGA", 40, 70, 28, { mono: true, weight: 800, color: C.hijau, ls: 2 });
      L.butir(ctx, [{ s: "layanan dikembalikan ke versi sebelumnya", tanda: "✓", at: tK, col: C.hijau }, { s: "kredensial diganti", tanda: "✓", at: tG, col: C.hijau }, { s: "akun GitHub penyerang dinonaktifkan", tanda: "✓", at: tA, col: C.hijau }], 40, 170, w - 80, l, { size: 36, lh: 110 }); }, { rot: 0.012 });
  };
  S.b2_10 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tL = at(b, "lima hari,", 1), tS = at(b, "server produksi", 7);
    L.kalender(ctx, 260, 200, 1400, HARI, l, { h: 240, tanda: { 14: { s: "TES", at: 0.3, size: 26 }, 17: { s: "TOKEN", at: 0.6, size: 26 }, 19: { s: "PRODUKSI", at: 0.9, size: 22 } } });
    L.lencana(ctx, "5 HARI", 960, 620, C.merah, l, tL, { size: 90 });
    t(ctx, "satu tes coding → kode penyerang di server produksi", 960, 790, 44, { weight: 800, color: C.krem, align: "center", a: ramp(l, tS - 1, 0.5) });
  };
  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
