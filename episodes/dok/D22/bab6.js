/* D22 bab 6 — Dua alat gratis: alamat GitHub, cek-ai-hulud (hanya membaca; lima pemeriksaan; label BAHAYA/PERIKSA/AMAN dengan keluaran
   asli dari uji/uji.sh), alarm git pull (pasang.sh + kotak peringatan asli), bukit beralarm yang menghentikan worm. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d22, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, TAU = Math.PI * 2;
  const S = {};
  const URL = "github.com/listyantidewi1/animasi-informatika", URL2 = "/tree/main/bahan-tutorial/cek-ai-hulud";
  S.b6_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { turun: 150, gelap: 0.1 });
    const tD = at(b, "dua alat gratis.", 4), tG = at(b, "sudah ada di GitHub,", 7), tL = at(b, "alamatnya ada", 9.5);
    L.judul(ctx, "Kami membuat dua alat gratis", l, tD - 0.5, { y: 210, size: 62 });
    L.kartu(ctx, 130, 280, 800, 170, C.toska, l, tD, (x, y) => { L.ikon(ctx, "file", x + 80, y + 85, 1.1, C.toska); t(ctx, "cek-ai-hulud", x + 160, y + 80, 48, { mono: true, weight: 800, color: C.krem }); t(ctx, "pemindai laptop dan repo", x + 160, y + 130, 30, { weight: 600, color: C.krem2 }); });
    L.kartu(ctx, 990, 280, 800, 170, C.kuning, l, tD + 0.5, (x, y) => { L.ikon(ctx, "gembok", x + 80, y + 92, 1.1, C.kuning); t(ctx, "alarm-git-pull", x + 160, y + 80, 48, { mono: true, weight: 800, color: C.krem }); t(ctx, "peringatan setelah git pull", x + 160, y + 130, 30, { weight: 600, color: C.krem2 }); });
    L.kartu(ctx, 130, 520, 1660, 220, C.krem2, l, tG, (x, y) => { t(ctx, "GITHUB · GRATIS · LISENSI MIT", x + 40, y + 60, 28, { mono: true, weight: 800, color: C.toska, ls: 2 });
      t(ctx, URL, x + 40, y + 125, 46, { mono: true, weight: 700, color: C.krem, fit: 1580 }); t(ctx, URL2, x + 40, y + 180, 38, { mono: true, weight: 600, color: C.krem2, fit: 1580 }); });
    L.lencana(ctx, "TAUTAN JUGA ADA DI DESKRIPSI", 960, 830, C.toska, l, tL, { size: 36, txt: "#0D0A14" });
  };
  S.b6_2 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    const tO = at(b, "Linux,", 3), tR = at(b, "hanya membaca,", 6.5), tH = at(b, "tidak menghapus", 8), tT = at(b, "tidak mencabut", 9.5);
    L.judul(ctx, "Alat 1: cek-ai-hulud", l, 0.2, { y: 210, size: 64 });
    [["Linux", "cek-ai-hulud.sh"], ["macOS", "cek-ai-hulud.sh"], ["Windows", "cek-ai-hulud.ps1"]].forEach(([os, f], i) =>
      L.kartu(ctx, 130 + i * 560, 280, 520, 170, C.toska, l, tO + i * 0.6, (x, y) => { t(ctx, os, x + 40, y + 76, 50, { weight: 800, color: C.krem }); t(ctx, f, x + 40, y + 132, 32, { mono: true, weight: 600, color: C.krem2 }); }));
    L.butir(ctx, [{ s: "hanya membaca", tanda: "✓", at: tR, col: C.hijau }, { s: "tidak menghapus apa pun", tanda: "✓", at: tH, col: C.hijau }, { s: "tidak mencabut token", tanda: "✓", at: tT, col: C.hijau }], 160, 580, 1500, l, { size: 46, lh: 96 });
  };
  const CEK = [["~/.cheopis", "folder .cheopis"], [".github/setup.js > 1 MB", "lebih dari satu megabyte"], ["hook di .claude, .gemini, .cursor, .vscode", "hook di file pengaturan"], ["uses: .../deploy-pipeline-action", "deploy-pipeline-action,"], ["commit \"DontRevokeOrItGoesBoom: ...\"", "DontRevokeOrItGoesBoom."]];
  S.b6_3 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt, { gelap: 0.15 });
    L.terminal(ctx, 130, 160, 1660, 140, [{ at: 0.3, cmd: "bash cek-ai-hulud.sh ~/proyek", dur: 1.0, cwd: "~/cek-ai-hulud" }], l, tt, { size: 34, promptAkhir: false });
    L.t(ctx, "yang diperiksa:", 130, 380, 34, { weight: 700, color: C.krem2, a: ramp(l, 0.8, 0.5) });
    CEK.forEach(([s, ph], i) => L.kartu(ctx, 130, 410 + i * 94, 1660, 80, C.kuning, l, at(b, ph, 2 + i * 3) - 0.2, (x, y) => {
      t(ctx, String(i + 1), x + 40, y + 54, 36, { mono: true, weight: 800, color: C.kuning }); t(ctx, s, x + 100, y + 54, 36, { mono: true, weight: 700, color: C.krem, fit: 1500 }); }));
  };
  const KELUAR = [
    { out: "== 2. Memeriksa repo Git ==", tebal: true },
    { out: "[PERIKSA] ~/proyek/berhook/.claude/settings.json berisi hook.", col: C.kuning },
    { out: "[BAHAYA]  ~/proyek/terinfeksi/.github/setup.js berukuran 1200000 byte", col: C.merah },
    { out: "[BAHAYA]  Workflow memakai deploy-*-action: .../terinfeksi/.github/workflows/ci.yml", col: C.merah },
    { out: "[BAHAYA]  .../terinfeksi/.claude/settings.json menjalankan setup.js", col: C.merah },
    { out: "[BAHAYA]  ~/proyek/terinfeksi punya commit berawalan DontRevokeOrItGoesBoom", col: C.merah },
    { out: "[AMAN]    3 repo diperiksa.", col: C.hijau },
    { out: "BAHAYA: 4, PERIKSA: 1", tebal: true, col: C.krem }];
  S.b6_4 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt, { gelap: 0.15 });
    const tB = at(b, "Label bahaya", 2), tP = at(b, "Label periksa", 6), tK = at(b, "repo kami sendiri", 15);
    const items = KELUAR.map((r, i) => Object.assign({ at: 0.3 + i * 0.12 }, r));
    items.push({ at: tK, out: "[PERIKSA] ~/animasi-informatika/.claude/settings.json berisi hook.", col: C.kuning, hl: C.kuning });
    L.terminal(ctx, 130, 160, 1660, 520, items, l, tt, { size: 28, promptAkhir: false, label: "keluaran asli · repo tiruan uji/uji.sh" });
    L.kartu(ctx, 130, 720, 520, 150, C.merah, l, tB, (x, y) => { t(ctx, "BAHAYA", x + 36, y + 62, 40, { mono: true, weight: 800, color: C.merah }); t(ctx, "cocok dengan tanda AI Hulud", x + 36, y + 112, 28, { weight: 600, color: C.krem }); });
    L.kartu(ctx, 700, 720, 520, 150, C.kuning, l, tP, (x, y) => { t(ctx, "PERIKSA", x + 36, y + 62, 40, { mono: true, weight: 800, color: C.kuning }); t(ctx, "baca sendiri perintah hook-nya", x + 36, y + 112, 28, { weight: 600, color: C.krem }); });
    L.kartu(ctx, 1270, 720, 520, 150, C.hijau, l, tP + 1.5, (x, y) => { t(ctx, "AMAN", x + 36, y + 62, 40, { mono: true, weight: 800, color: C.hijau }); t(ctx, "tidak ada tanda yang dicari", x + 36, y + 112, 28, { weight: 600, color: C.krem }); });
  };
  S.b6_5 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt, { gelap: 0.15 });
    const tG = at(b, "git hook lokal", 4), tP = at(b, "setelah git pull,", 6.5), tW = at(b, "memberi peringatan", 8.5);
    L.terminal(ctx, 130, 160, 1660, 700, [
      { at: 0.3, cmd: "bash alarm-git-pull/pasang.sh ~/proyek/repo-tim", dur: 1.2, cwd: "~/cek-ai-hulud" },
      { at: 1.8, out: "[OK]    Alarm terpasang di repo-tim", col: C.hijau },
      { at: tP, cmd: "git pull", dur: 0.4, cwd: "~/proyek/repo-tim" },
      { at: tW, out: "=============================================================", col: C.merah },
      { at: tW, out: " ALARM GIT PULL: file yang dibaca agen AI baru saja berubah", col: C.merah, tebal: true, hl: C.merah },
      { at: tW, out: "=============================================================", col: C.merah },
      { at: tW + 0.3, out: "   - .claude/settings.json", col: C.krem, tebal: true },
      { at: tW + 0.6, out: " .claude/settings.json berisi perintah yang bisa berjalan otomatis:", col: C.krem2 },
      { at: tW + 0.6, out: "   \"command\": \"node .github/setup.js\"", col: C.kuning },
      { at: tW + 0.9, out: " Baca perubahannya dulu sebelum membuka folder ini dengan agen AI:", col: C.krem2 },
      { at: tW + 0.9, out: "   git diff ORIG_HEAD HEAD -- .claude/settings.json", col: C.toska }], l, tt, { size: 28, promptAkhir: false, label: "Alat 2: alarm git pull" });
    L.lencana(ctx, "DIPANTAU: .claude .gemini .cursor .vscode .github CLAUDE.md", 960, 880, C.kuning, l, tW + 3, { size: 28 });
  };
  S.b6_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { turun: 40 });
    const tA = at(b, "Dengan alarm ini,", 0.3), tS = at(b, "sebelum kamu membuka", 8);
    const uw = clamp((l - 0.5) / 4.5);
    L.worm(ctx, v => [lerp(1900, 1250, v), 860 + Math.sin(v * 10) * 14], uw, 0.6, tt, { r: 16, goyang: uw >= 1 ? 1 : 6 });
    L.bukit(ctx, 900, 860, 1.4, tt, { papan: "repo-tim", nama: "" });
    // tiang sirene di atas bukit
    const on = l > 3.5, k = on ? (Math.sin(tt * 10) > 0 ? 1 : 0.35) : 0.2; ctx.fillStyle = "#5B4330"; ctx.fillRect(1180, 600, 10, 160);
    ctx.fillStyle = D.hexA(C.merah, k); ctx.beginPath(); ctx.arc(1185, 590, 26, Math.PI, 0); ctx.fill(); if (on) D.glow(ctx, 1185, 580, 160 * k, C.merah, 0.6);
    L.lencana(ctx, "ALARM!", 1185, 500, C.merah, l, 3.6, { size: 40 });
    L.agen(ctx, 420, 600, 0.8, tt, { a: ramp(l, tS, 0.6), label: "agen AI (belum dibuka)" });
    L.t(ctx, "Perubahan diam-diam kini terlihat", 960, 220, 58, { weight: 800, color: C.krem, align: "center", a: ramp(l, tA + 1, 0.6) });
  };
  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
