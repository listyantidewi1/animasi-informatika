/* D33 bab 8 — Batas dan daftar periksa: akses gudang terpisah, disk penuh (--max-size), 3-2-1-1-0, uji pemulihan bulanan,
   bahan di GitHub, keterbukaan + ajakan komentar (beat terakhir menyisakan ruang layar akhir). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d33, C = L.C, ramp = L.ramp, at = L.at, t = L.t;
  const { clamp, lerp, eio } = D;
  const S = {};
  S.b8_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.judul(ctx, "Append-only tidak berguna kalau gudang dibobol", l, 0.2, { y: 190, size: 54, kecil: "BATAS 1", aksen: C.kuning });
    const tK = at(b, "kunci SSH yang sama"), tS = at(b, "akses login");
    L.mesin(ctx, 480, 760, 0.9, "toko", tt); L.mesin(ctx, 1440, 760, 0.9, "gudang", tt);
    L.penyerang(ctx, 960, 840, 0.6, tt, { a: ramp(l, 1.0, 0.5) });
    L.panah(ctx, 1080, 520, 1270, 520, C.merah, ramp(l, 2.0, 0.6), { putus: 0.75, dash: [18, 12] });
    D.post(c => { L.chip(c, "kunci SSH berbeda untuk toko dan gudang", 960, 290, C.kuning, ramp(l, tK, 0.4), { align: "center", sans: true, size: 32 });
      L.chip(c, "jangan simpan akses gudang di server toko", 960, 360, C.kuning, ramp(l, tS, 0.4), { align: "center", sans: true, size: 32 }); });
  };
  S.b8_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.judul(ctx, "Disk gudang bisa dipenuhi data sampah", l, 0.2, { y: 190, size: 54, kecil: "BATAS 2", aksen: C.kuning });
    const tM = at(b, "Opsi max-size"), tP = at(b, "pemantauan");
    L.mesin(ctx, 760, 760, 0.95, "gudang", tt);
    const f = clamp((l - 0.5) / 4) * 0.9 * (l < tM ? 1 : 0.6);
    ctx.fillStyle = "#10182A"; ctx.fillRect(980, 400, 80, 350); ctx.fillStyle = f > 0.75 ? C.merah : C.gudang; ctx.fillRect(986, 750 - 344 * f, 68, 344 * f - 6);
    if (l >= tM) { ctx.strokeStyle = C.kuning; ctx.lineWidth = 5; ctx.setLineDash([12, 8]); ctx.beginPath(); ctx.moveTo(960, 750 - 344 * 0.6); ctx.lineTo(1080, 750 - 344 * 0.6); ctx.stroke(); ctx.setLineDash([]); }
    D.post(c => { L.chip(c, "rest-server --max-size", 1150, 520, C.kuning, ramp(l, tM, 0.4), { size: 34 });
      L.chip(c, "pantau ruang disk", 1150, 620, C.hijau, ramp(l, tP, 0.4), { sans: true, size: 34 }); });
  };
  S.b8_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.15 });
    L.judul(ctx, "Aturan 3 · 2 · 1 · 1 · 0", l, 0.2, { y: 190, size: 62 });
    const N = [["3", "salinan data"], ["2", "media berbeda"], ["1", "di luar lokasi"], ["1", "tidak bisa dihapus"], ["0", "error saat uji pulih"]];
    const tO = at(b, "di luar lokasi"), tH = at(b, "tidak bisa dihapus"), tC = at(b, "restic copy");
    N.forEach(([n, s], i) => { const x = 170 + i * 330, on = (i === 2 && l > tO) || (i === 3 && l > tH), a = ramp(l, 0.5 + i * 0.15, 0.4); if (a <= 0) return;
      ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = on ? "#12302E" : "#111A2E"; ctx.beginPath(); ctx.roundRect(x, 290, 290, 300, 20); ctx.fill(); ctx.strokeStyle = on ? C.gudang : C.garis; ctx.lineWidth = on ? 5 : 2; ctx.stroke();
      t(ctx, n, x + 145, 440, 140, { weight: 900, color: on ? C.gudang : C.ink, align: "center" }); L.para(ctx, s, x + 24, 510, 32, 250, { weight: 700, color: C.ink2 });
      if (on) t(ctx, "✓ gudang", x + 145, 640, 34, { weight: 800, color: C.gudang, align: "center" }); ctx.restore(); });
    D.post(c => L.chip(c, "tambah: restic copy → cloud dengan object lock", 960, 760, C.kuning, ramp(l, tC, 0.4), { align: "center", size: 32 }));
  };
  S.b8_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.judul(ctx, "Angka 0: uji pemulihan", l, 0.2, { y: 190, size: 60 });
    const tJ = at(b, "sebulan sekali"), tB = at(b, "belum pernah dipulihkan");
    const bl = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    bl.forEach((s, i) => { const x = 180 + (i % 6) * 270, y = 300 + Math.floor(i / 6) * 220, a = ramp(l, tJ + i * 0.1, 0.3);
      ctx.fillStyle = "#111A2E"; ctx.beginPath(); ctx.roundRect(x, y, 230, 180, 16); ctx.fill(); ctx.strokeStyle = C.garis; ctx.lineWidth = 2; ctx.stroke();
      t(ctx, s, x + 24, y + 50, 34, { weight: 800, color: C.ink2 }); if (a > 0) t(ctx, "✓ pulihkan", x + 24, y + 130, 34, { weight: 800, color: C.hijau, a }); });
    D.post(c => L.chip(c, "backup yang belum pernah dipulihkan = belum terbukti", 960, 800, C.kuning, ramp(l, tB, 0.4), { align: "center", sans: true, size: 32 }));
  };
  S.b8_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.25 });
    L.judul(ctx, "Semua file ada di GitHub", l, 0.2, { y: 190, size: 60 });
    const it = [{ s: "unit systemd", ket: "gudang/rest-server.service, toko/backup-toko.service + .timer", at: at(b, "unit systemd"), mono: true },
      { s: "skrip backup", ket: "toko/backup-toko.sh, toko/toko.env", at: at(b, "skrip backup"), mono: true },
      { s: "skrip rapikan", ket: "gudang/rapikan-gudang.sh + .service + .timer", at: at(b, "skrip rapikan"), mono: true },
      { s: "ransomware tiruan", ket: "latihan/ransomware_tiruan.sh, latihan/siapkan-toko.sh", at: at(b, "ransomware tiruan"), mono: true, col: C.kuning },
      { s: "README + daftar perintah", ket: "README.md, PERINTAH.md", at: at(b, "README"), mono: true }];
    L.daftar(ctx, it, 160, 330, 1600, l, { size: 40, lh: 100 });
    const aU = ramp(l, at(b, "Alamatnya"), 0.4);
    D.post(c => { if (aU <= 0) return; c.save(); c.globalAlpha *= aU; c.fillStyle = "rgba(6,9,16,0.94)"; c.beginPath(); c.roundRect(160, 822, 1600, 64, 12); c.fill(); c.strokeStyle = C.gudang; c.lineWidth = 3; c.stroke();
      L.t(c, "github.com/listyantidewi1/animasi-informatika → bahan-tutorial/backup-offsite", 960, 866, 32, { mono: true, weight: 700, color: C.gudang, align: "center", fit: 1560 }); c.restore(); });
  };
  S.b8_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 });
    const tK = at(b, "ceritakan di kolom komentar");
    L.kartu(ctx, 140, 140, 1640, 230, C.ungu, l, 0.3, (x, y, w) => {
      t(ctx, "KETERBUKAAN", x + 50, y + 62, 30, { mono: true, weight: 700, color: C.ungu, ls: 2 });
      L.para(ctx, "Riset, pengujian, dan animasi dibantu Claude. Narasi memakai suara sintetis.", x + 50, y + 122, 44, w - 100, { weight: 700, color: C.ink }); });
    const it = ["Borg", "Kopia", "object lock di S3"]; it.forEach((s, i) => L.chip(ctx, s, 300 + i * 360, 470, C.gudang, ramp(l, at(b, s.split(" ")[0]), 0.4), { align: "center", sans: true, size: 38 }));
    t(ctx, "Cara backup-mu yang lain? Ceritakan di komentar.", 960, 590, 50, { weight: 800, color: C.kuning, align: "center", a: ramp(l, tK - 0.5, 0.5) });
  };
  L.reg(8, S);
})(typeof window !== "undefined" ? window : globalThis);
