/* D17 bab 8 — Deploy, ekosistem, kapan memilih, latihan, keterbukaan AI. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d17, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  // server isometrik (kotak gelap) dengan isi
  function server(ctx, x, y, a, label) { L.balok(ctx, x, y, 360, 260, 40, "gelap", { a }); L.t(ctx, label, x, y + 120, 32, { weight: 700, color: C.inkG, align: "center", a }); }
  S.b8_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Deploy Laravel PHP", l, 0.1, { y: 250, size: 60 });
    server(ctx, 760, 700, ramp(l, 0.3, 0.5), "server");
    const isi = [["PHP", D.at(b, "butuh PHP"), C.balokP], ["Composer", D.at(b, "Composer"), C.balokP], ["kode sumber + vendor", D.at(b, "seluruh kode"), C.inkG], ["Nginx + PHP-FPM", D.at(b, "web server"), C.zaitun], ["atau Octane", D.at(b, "atau Octane"), C.merah]];
    isi.forEach(([s, t0, col], i) => { const u = ramp(l, t0 - 0.2, 0.5); if (u <= 0) return; const yy = lerp(330, 640 - i * 56, eout(u));
      ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = "#FFFFFF"; ctx.fillRect(600, yy - 40, 320, 50); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(600, yy - 40, 320, 50);
      L.t(ctx, s, 760, yy - 6, 26, { weight: 700, color: C.inkT, align: "center", fit: 300 }); ctx.restore(); });
    L.lencana(ctx, "banyak bagian yang harus dipasang", 1450, 500, C.balokP, l, D.at(b, "atau Octane") + 0.6, { size: 30 });
  };
  S.b8_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Deploy Laravel Rust dan Go", l, 0.1, { y: 250, size: 60 });
    server(ctx, 760, 700, 1, "server");
    const u = ramp(l, D.at(b, "satu berkas"), 0.8); L.balok(ctx, 760, lerp(360, 600, eio(u)), 150, 110, 70, "merah", { a: ramp(l, D.at(b, "satu berkas") - 0.3, 0.4), glow: 16 });
    L.t(ctx, "BINARY", 760, 520, 30, { mono: true, weight: 800, color: C.inkG, align: "center", a: u });
    [["public/", 560], ["storage/", 960]].forEach(([s, x], i) => { const a = ramp(l, D.at(b, "public dan storage") + i * 0.3, 0.4); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
      ctx.fillStyle = C.balokP; ctx.fillRect(x - 60, 640, 120, 70); ctx.fillRect(x - 60, 628, 50, 16); L.t(ctx, s, x, 760, 24, { mono: true, weight: 700, color: C.inkG, align: "center" }); ctx.restore(); });
    L.lencana(ctx, "migration ikut di dalam binary", 1460, 420, C.merah, l, D.at(b, "Migration ikut"), { size: 28 });
    L.lencana(ctx, "Go: view ikut tertanam", 1460, 520, C.zaitun, l, D.at(b, "view juga"), { size: 28 });
  };
  S.b8_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tE = D.at(b, "APP ENV"), tD = D.at(b, "APP DEBUG"), tW = D.at(b, "Kalau debug");
    const ls = ["APP_NAME=Laravel", "APP_ENV=local", "APP_KEY=base64:...", "APP_DEBUG=true"];
    const g1 = L.ganti(ls, 1, "local", "production", (l - tE - 0.4) / 0.8), g2 = L.ganti(g1.lines, 3, "true", "false", (l - tD - 0.4) / 0.4);
    L.editor(ctx, 130, 170, 1100, 360, ".env (server)", g2.lines, l, t, { size: 30, hl: { 1: ramp(l, tE, 0.3), 3: ramp(l, tD, 0.3) }, kursor: g2.kursor || g1.kursor });
    L.t(ctx, "berlaku di ketiganya", 130, 600, 30, { weight: 600, color: C.ink2G, a: ramp(l, tD + 1, 0.4) });
    // stempel peringatan + contoh kebocoran (respons C4 PHP dari uji, APP_DEBUG=true)
    L.lencana(ctx, "DEBUG MENYALA = BOCOR", 1520, 300, C.merah, l, tW, { size: 40, rot: -0.08 });
    L.panelKode(ctx, 1260, 420, 540, ['"file": "C:\\\\Users\\\\ASUS\\\\...', '"line": 773,', '"trace": [ ... ]'], { size: 22, a: ramp(l, tW + 0.6, 0.4), judul: "isi error terlihat", aksen: C.merah });
  };
  S.b8_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Umur ekosistem", l, 0.1, { y: 250, size: 60 });
    const x0 = 200, x1 = 1720, yr = y => lerp(x0, x1, (y - 2011) / 15.92), u = ramp(l, D.at(b, "berumur lebih"), 1.6), xe = yr(2026.92);
    ctx.strokeStyle = "rgba(238,238,236,0.3)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, 700); ctx.lineTo(x1, 700); ctx.stroke();
    [2011, 2014, 2017, 2020, 2023, 2026].forEach(y => { ctx.fillStyle = "rgba(238,238,236,0.5)"; ctx.fillRect(yr(y) - 1, 692, 2, 16); L.t(ctx, String(y), yr(y), 750, 26, { mono: true, weight: 600, color: C.ink2G, align: "center" }); });
    ctx.fillStyle = C.balokP; ctx.fillRect(x0, 400, (xe - x0) * eio(u), 70); L.t(ctx, "Laravel PHP: 14+ tahun, ribuan paket Composer", x0 + 20, 446, 30, { weight: 700, color: C.hitam, a: u, fit: 1200 });
    const v = ramp(l, D.at(b, "baru berumur"), 0.5);
    [["Laravel Rust: beberapa hari, beta", C.merah], ["Laravel Go: beberapa hari, beta", C.zaitun]].forEach(([n, col], i) => { const y = 500 + i * 90;
      ctx.save(); ctx.globalAlpha *= v; ctx.fillStyle = col; ctx.fillRect(xe - 18, y, 18, 70); ctx.restore();
      L.t(ctx, n, xe - 30, y + 46, 30, { weight: 700, color: col, align: "right", a: v }); });
  };
  S.b8_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Panduan upgrade untuk agen AI", l, 0.1, { y: 250, size: 60 });
    L.panelKode(ctx, 200, 340, 700, ["docs/upgrade.md", "// ikut di dalam paket"], { size: 32, judul: "Laravel Go", aksen: C.zaitun, a: ramp(l, D.at(b, "panduan upgrade") - 0.3, 0.4) });
    L.panelKode(ctx, 1000, 340, 720, ["skill: upgrading-laravel-rust", "// dibaca agen AI saat upgrade"], { size: 32, judul: "Laravel Rust", aksen: C.merah, a: ramp(l, D.at(b, "agen AI"), 0.4) });
    L.lencana(ctx, "cara menulis kode masih akan berubah", 960, 720, C.kuning, l, D.at(b, "Ini tanda"), { size: 34 });
  };
  // kartu pilihan
  function kartu(ctx, x, w, judul, butir, col, l, t0, o = {}) {
    const a = ramp(l, t0 - 0.3, 0.5); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, (1 - a) * 20);
    const y = o.y || 230, h = o.h || 560; ctx.fillStyle = C.hitam2; ctx.fillRect(x, y, w, h); ctx.fillStyle = col; ctx.fillRect(x, y, w, 12);
    L.t(ctx, judul, x + 40, y + 90, o.size || 52, { weight: 800, color: col === C.balokP3 ? C.balokP : col, fit: w - 80 });
    butir.forEach(([s, tb], i) => { const ab = o.tanpaAnim ? 1 : ramp(l, tb, 0.4); ctx.save(); ctx.globalAlpha *= ab; ctx.fillStyle = col; ctx.fillRect(x + 40, y + 150 + i * (o.lh || 110), 14, 14);
      L.para(ctx, s, x + 76, y + 166 + i * (o.lh || 110), o.bsize || 34, w - 120, { weight: 600, color: C.inkG }); ctx.restore(); });
    ctx.restore();
  }
  S.b8_6 = (ctx, b, l, t) => { L.latar(ctx, "gelap", t); kartu(ctx, 300, 1320, "Pilih Laravel PHP kalau ...", [["baru belajar membuat web", D.at(b, "baru belajar")], ["proyek sekolah atau usaha kecil", D.at(b, "proyek sekolah")], ["butuh hosting murah dan paket lengkap", D.at(b, "hosting")]], C.balokP, l, 0.2); };
  S.b8_7 = (ctx, b, l, t) => { L.latar(ctx, "gelap", t); kartu(ctx, 300, 1320, "Pilih Laravel Go kalau ...", [["aplikasi dikirim sebagai satu berkas", D.at(b, "satu berkas")], ["kompilasi yang cepat", D.at(b, "kompilasi yang cepat")], ["bahasa dengan sedikit aturan, cepat dipelajari", D.at(b, "aturannya sedikit")]], C.zaitun, l, 0.2); };
  S.b8_8 = (ctx, b, l, t) => { L.latar(ctx, "gelap", t); kartu(ctx, 300, 1320, "Pilih Laravel Rust kalau ...", [["sangat sensitif terhadap kecepatan", D.at(b, "sangat sensitif")], ["kesalahan harus tertangkap sejak kompilasi", D.at(b, "dan kesalahan")], ["siap belajar aturan ketat, misalnya ownership", D.at(b, "siap belajar")]], C.merah, l, 0.2); };
  S.b8_9 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    [["PHP", C.balokP], ["Rust", C.merah], ["Go", C.zaitun]].forEach(([n, col], i) => { const k = L.KOL[i]; kartu(ctx, k.x + 10, L.KOLW - 40, "Laravel " + n, [], col, l, 0.2 + i * 0.15, { y: 300, h: 360, size: 44 }); });
    L.lencana(ctx, "STABIL", L.KOL[0].x + L.KOLW / 2, 540, C.balokP, l, 0.8, { size: 56, rot: -0.05 });
    L.lencana(ctx, "BETA", L.KOL[1].x + L.KOLW / 2, 540, C.merah, l, D.at(b, "versi beta"), { size: 64, rot: -0.12 });
    L.lencana(ctx, "BETA", L.KOL[2].x + L.KOLW / 2, 540, C.zaitun, l, D.at(b, "versi beta") + 0.3, { size: 64, rot: 0.1 });
    L.t(ctx, "untuk belajar dan proyek percobaan, sambil menunggu 1.0", 960, 780, 34, { weight: 600, color: C.kuning, align: "center", a: ramp(l, D.at(b, "pakailah"), 0.5) });
  };
  S.b8_10 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Latihan", l, 0.1, { y: 250, size: 64, kecil: "// coba sendiri", aksen: C.kuning });
    L.perintah(ctx, 130, 320, 1660, "DELETE /api/notes/{note}", ramp(l, D.at(b, "menghapus catatan") - 0.3, 0.8), t, { size: 46, h: 100 });
    L.t(ctx, "tambahkan di ketiga versi, lalu bandingkan kodenya", 130, 490, 36, { weight: 600, color: C.ink2G, a: ramp(l, D.at(b, "bandingkan sendiri"), 0.4) });
    const a = ramp(l, D.at(b, "Semua kode"), 0.5); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.hitam2; ctx.fillRect(130, 580, 1660, 140); ctx.strokeStyle = C.merah; ctx.lineWidth = 4; ctx.strokeRect(130, 580, 1660, 140);
      L.t(ctx, "github.com/listyantidewi1/laravel-tiga-bahasa", 960, 670, 54, { mono: true, weight: 800, color: C.inkG, align: "center", fit: 1580 }); ctx.restore();
      L.t(ctx, "cabang bab-2 sampai bab-5 = keadaan kode di akhir tiap bab", 960, 780, 28, { mono: true, weight: 500, color: C.ink2G, align: "center", a }); }
  };
  S.b8_11 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const a = ramp(l, 0.3, 0.6); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.hitam2; ctx.fillRect(460, 330, 1000, 300); ctx.strokeStyle = "rgba(238,238,236,0.3)"; ctx.lineWidth = 2; ctx.strokeRect(460, 330, 1000, 300);
    L.t(ctx, "KETERBUKAAN", 520, 400, 28, { mono: true, weight: 700, color: C.merah, ls: 3 });
    L.para(ctx, "Naskah dan animasi dibuat dengan bantuan AI. Semua perintah dan kode dijalankan sungguhan di laptop Windows 11, lalu diperiksa sebelum direkam.", 520, 470, 34, 880, { weight: 600, color: C.inkG });
    ctx.restore();
    L.t(ctx, "github.com/listyantidewi1/laravel-tiga-bahasa", 960, 760, 32, { mono: true, weight: 700, color: C.ink2G, align: "center", a: ramp(l, 2, 0.6) });
  };
  L.reg(8, S);
})(typeof window !== "undefined" ? window : globalThis);
