/* D14 bab 1 — Dua rilis dalam dua hari: Laravel di atas PHP, pengumuman resmi Laravel Rust dan Laravel Go (tangkapan blog),
   tumpukan pustaka, fitur yang akrab, status beta (tangkapan GitHub), keramaian Hacker News, dan pelajaran alamat resmi. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d14, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  // tumpukan lapisan isometrik: [label, tinggi, warna]
  function tumpuk(ctx, cx, cy, s, lap, l, t0s, o = {}) {
    let y = cy; lap.forEach(([nama, h, w], i) => { const u = ramp(l, t0s[i], 0.6); if (u <= 0) { return; }
      const yy = y - (1 - eout(u)) * 120; L.balok(ctx, cx, yy, s, s, h, w, { a: clamp(u * 2), glow: i === lap.length - 1 ? 30 * u : 0, glowCol: w === "zaitun" ? C.zaitun : C.merah, pancar: i === lap.length - 1 ? 1 : 0 });
      L.cetak(ctx, nama, cx + s * 0.866, yy - s * 0.5 - h / 2, cx + s * 0.866 + 70, yy - s * 0.5 - h / 2 - 10, { a: clamp(u * 2) * (o.labelA == null ? 1 : o.labelA), col: o.col || L.ink2(), txt: L.ink(), size: 34 });
      y -= h; });
  }

  S.b1_1 = function (ctx, b, l, t) {
    const tFw = D.at(b, "framework PHP"), tWeb = D.at(b, "aplikasi web"), tBan = D.at(b, "Banyak siswa");
    L.latar(ctx, "gelap", t);
    tumpuk(ctx, 1120, 820, 230, [["PHP", 90, "pasir"], ["LARAVEL", 110, "merah"]], l, [0.1, tFw - 0.3]);
    const p = L.pop(l, tWeb - 0.1); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; L.balok(ctx, 1120, 820 - 200 - (1 - p.sp) * 60, 110, 110, 70, "terang", { garisCol: "rgba(0,0,0,0.25)" }); ctx.restore();
      L.cetak(ctx, "APLIKASI WEB", 1120 - 95, 420, 760, 330, { a: p.a, col: C.ink2G, txt: C.inkG, size: 34, align: "right" }); }
    const lj = ramp(l, tBan - 0.3, 0.8); if (lj > 0) { ctx.save(); ctx.globalAlpha *= lj; L.lajur(ctx, 140, 560, 820, 5, 3, t, { gap: 62, seed: 5, warna: "terang" }); ctx.restore();
      L.t(ctx, "siswa SMK · mahasiswa", 140, 520, 40, { weight: 700, color: C.inkG }); L.t(ctx, "→ web pertama mereka", 140, 900 - 20, 36, { mono: true, weight: 600, color: C.merah }); }
  };

  S.b1_2 = function (ctx, b, l, t) {
    const tTay = D.at(b, "Taylor Otwell"), tBeta = D.at(b, "versi beta"), tTok = D.at(b, "Tokio"), tAx = D.at(b, "Axum"), tCep = D.at(b, "terkenal cepat");
    L.latar(ctx, "terang", t);
    const p = L.pop(l, 0.05); L.foto(ctx, "blog_rust_judul", 130, 160, 1000, { src: [100, 120, 1300, 380], a: p.a, sp: p.sp, sorot: [{ x: 140, y: 170, w: 560, h: 80, a: ramp(l, tBeta, 0.4) }], sumber: "laravel.com/blog, 1 Desember 2026" });
    L.foto(ctx, "web_rust_hero", 130, 560, 560, { src: [0, 0, 2200, 1375], h: 300, a: ramp(l, tTay + 0.3, 0.5) });
    L.cetak(ctx, "TAYLOR OTWELL · PEMBUAT LARAVEL", 760, 580, 790, 640, { a: ramp(l, tTay - 0.1, 0.4), col: C.ink2T, txt: C.inkT, size: 30 });
    L.lencana(ctx, "BETA", 900, 780, C.merah, l, tBeta - 0.1, { rot: -0.06, size: 50 });
    tumpuk(ctx, 1380, 860, 170, [["TOKIO", 70, "gelap"], ["AXUM", 70, "gelap"], ["LARAVEL RUST", 120, "merah"]], l, [tTok - 0.2, tAx - 0.2, tCep - 0.6], { col: C.ink2T });
  };

  S.b1_3 = function (ctx, b, l, t) {
    const tNet = D.at(b, "net http"), tGo = D.at(b, "Laravel Go"), tMit = D.at(b, "MIT"), tSiapa = D.at(b, "siapa pun");
    L.latar(ctx, "terang", t);
    const p = L.pop(l, 0.05); L.foto(ctx, "blog_go_judul", 130, 160, 1000, { src: [100, 120, 1300, 380], a: p.a, sp: p.sp, sorot: [{ x: 140, y: 170, w: 520, h: 80, col: C.zaitun2, a: ramp(l, tGo, 0.4) }], sumber: "laravel.com/blog, 2 Desember 2026" });
    L.foto(ctx, "web_go_hero", 130, 560, 560, { src: [0, 0, 2200, 1375], h: 300, a: ramp(l, tGo + 0.4, 0.5) });
    tumpuk(ctx, 1380, 860, 170, [["NET/HTTP", 100, "gelap"], ["LARAVEL GO", 120, "zaitun"]], l, [tNet - 0.3, tNet + 0.5], { col: C.ink2T });
    L.lencana(ctx, "LISENSI MIT", 880, 720, C.inkT, l, tMit - 0.1, { rot: -0.05, size: 40 });
    L.lencana(ctx, "GRATIS", 900, 820, C.zaitun2, l, tSiapa - 0.2, { rot: 0.04, size: 40, isi: true });
  };

  S.b1_4 = function (ctx, b, l, t) {
    const fit = [["route", "route"], ["middleware", "middleware"], ["validasi", "validasi"], ["model database", "model database"], ["queue", "queue"], ["email", "pengiriman email"]];
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Yang sudah akrab, kini ada di Rust dan Go", l, 0.1, { y: 210, size: 58, kecil: "// fitur yang dibawa" });
    fit.forEach(([nama, kata], i) => { const t0 = D.at(b, kata) - 0.15, u = ramp(l, t0, 0.5); const col = i % 3, row = Math.floor(i / 3);
      const cx = 460 + col * 500, cy = 560 + row * 260; const on = clamp(u);
      L.balok(ctx, cx - 50, cy, 70, 70, 20 + 70 * eout(u), on ? "merah" : "gelap", { a: lerp(0.35, 1, on), glow: 18 * on });
      L.balok(ctx, cx + 70, cy + 26, 70, 70, 20 + 70 * eout(u), on ? "zaitun" : "gelap", { a: lerp(0.35, 1, on), glow: 18 * on, glowCol: C.zaitun });
      L.t(ctx, nama, cx + 20, cy + 80, 40, { mono: true, weight: 700, color: on ? C.inkG : C.ink2G, align: "center" }); });
    D.post(c => { const a = ramp(l, 0.3); c.save(); c.globalAlpha *= a; c.fillStyle = C.merah; c.fillRect(1430, 250, 26, 26); L.t(c, "Rust", 1468, 274, 32, { weight: 700, color: C.inkG }); c.fillStyle = C.zaitun; c.fillRect(1580, 250, 26, 26); L.t(c, "Go", 1618, 274, 32, { weight: 700, color: C.inkG }); c.restore(); });
  };

  S.b1_5 = function (ctx, b, l, t) {
    const tBeta = D.at(b, "berstatus beta"), tArt = D.at(b, "Artinya"), tSat = D.at(b, "satu titik");
    L.latar(ctx, "terang", t);
    const p1 = L.pop(l, 0.05), p2 = L.pop(l, 0.4);
    L.foto(ctx, "gh_rust", 130, 160, 1060, { src: [140, 240, 1300, 320], a: p1.a, sp: p1.sp, sorot: [{ x: 170, y: 398, w: 150, h: 50, a: ramp(l, tBeta, 0.4) }, { x: 520, y: 494, w: 150, h: 42, a: ramp(l, tBeta + 0.3, 0.4) }] });
    L.foto(ctx, "gh_go", 130, 510, 1060, { src: [140, 240, 1300, 320], a: p2.a, sp: p2.sp, col: C.zaitun2, sorot: [{ x: 170, y: 398, w: 150, h: 50, a: ramp(l, tBeta, 0.4), col: C.zaitun2 }], sumber: "github.com/laravel, 3 Desember 2026" });
    L.lencana(ctx, "BETA", 1530, 290, C.merah, l, tBeta - 0.1, { rot: -0.08, size: 70, isi: true });
    // jalur versi 0.x -> 1.0
    const u = ramp(l, tArt - 0.2, 1.0); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; const x0 = 1300, x1 = 1760, y = 560;
      ctx.strokeStyle = C.inkT; ctx.lineWidth = 4; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = C.merah; ctx.beginPath(); ctx.arc(x0 + 40, y, 14, 0, 7); ctx.fill(); L.t(ctx, "0.x", x0 + 40, y - 36, 40, { mono: true, weight: 700, color: C.merah, align: "center" });
      const v = ramp(l, tSat - 0.3, 0.5); ctx.globalAlpha *= 0.4 + 0.6 * v; ctx.strokeStyle = C.inkT; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x1 - 20, y, 14, 0, 7); ctx.stroke(); L.t(ctx, "1.0", x1 - 20, y - 36, 40, { mono: true, weight: 700, color: C.inkT, align: "center" }); ctx.restore();
      L.t(ctx, "cara menulis kode", 1530, 650, 36, { weight: 700, color: C.inkT, align: "center" }); L.t(ctx, "masih bisa berubah", 1530, 698, 36, { weight: 700, color: C.merah, align: "center" }); }
  };

  S.b1_6 = function (ctx, b, l, t) {
    const tHN = D.at(b, "Hacker News"), tDua = D.at(b, "dua ratus"), tDis = D.at(b, "diskusi");
    L.latar(ctx, "terang", t);
    const p = L.pop(l, tHN - 0.3);
    L.foto(ctx, "hn_go", 130, 170, 1660, { src: [0, 0, 2200, 300], a: p.a, sp: p.sp, sorot: [{ x: 95, y: 140, w: 240, h: 62, a: ramp(l, tHN + 0.6, 0.4) }, { x: 862, y: 206, w: 215, h: 48, a: ramp(l, tDua - 0.2, 0.4) }], sumber: "news.ycombinator.com, 3 Desember 2026" });
    // 206 kotak kecil = 206 komentar
    const n = Math.floor(206 * eio(ramp(l, tDis, Math.max(1.5, tDua - tDis + 0.6)))); for (let i = 0; i < n; i++) { const c = i % 26, r = Math.floor(i / 26); ctx.fillStyle = i % 9 === 0 ? C.merah : i % 5 === 0 ? C.zaitun : C.balokP2; ctx.fillRect(330 + c * 48, 520 + r * 40, 36, 28); }
    if (n > 0) L.t(ctx, n + " komentar", 1600, 860, 50, { mono: true, weight: 800, color: C.inkT, align: "right" });
  };

  S.b1_7 = function (ctx, b, l, t) {
    const tGH = D.at(b, "akun GitHub"), tRes = D.at(b, "Rilisnya memang"), tPel = D.at(b, "pelajaran penting");
    L.latar(ctx, "terang", t);
    const f1 = 1 - ramp(l, tPel - 0.3, 0.6);
    if (f1 > 0) { ctx.save(); ctx.globalAlpha *= f1; const p = L.pop(l, 0.05);
      L.foto(ctx, "hn_ask", 130, 160, 1660, { src: [0, 0, 2200, 716], a: p.a, sp: p.sp, sorot: [{ x: 1275, y: 452, w: 925, h: 56, a: ramp(l, tGH - 0.3, 0.5) }, { x: 98, y: 508, w: 850, h: 52, a: ramp(l, tGH, 0.5) }], sumber: "news.ycombinator.com, Ask HN, 2 Desember 2026", sumberA: f1 });
      L.lencana(ctx, "RESMI · laravel.com", 1440, 700, C.hijau, l, tRes, { rot: -0.05, size: 46 }); ctx.restore(); }
    const f2 = ramp(l, tPel - 0.1, 0.6);
    if (f2 > 0) { ctx.save(); ctx.globalAlpha *= f2;
      L.judul(ctx, "Sebelum memasang paket baru:", l, tPel, { y: 250, size: 60, col: C.inkT, kecil: "// pelajaran" });
      // bilah alamat browser digambar dengan kode
      const x = 260, y = 360, w = 1400, h = 110; ctx.fillStyle = "rgba(33,32,28,0.9)"; ctx.fillRect(x + 12, y + 12, w, h); ctx.fillStyle = "#fff"; ctx.fillRect(x, y, w, h); ctx.strokeStyle = C.inkT; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, w, h);
      ctx.strokeStyle = C.hijau; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x + 62, y + 50, 16, Math.PI, 0); ctx.stroke(); ctx.fillStyle = C.hijau; ctx.fillRect(x + 40, y + 50, 44, 34);
      L.t(ctx, "https://laravel.com/blog", x + 120, y + 72, 50, { mono: true, weight: 600, color: C.inkT });
      const c = L.pop(l, tPel + 1.2); if (c.a > 0) { ctx.save(); ctx.globalAlpha *= c.a; ctx.strokeStyle = C.hijau; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + w - 110, y + 55); ctx.lineTo(x + w - 80, y + 85); ctx.lineTo(x + w - 30, y + 25); ctx.stroke(); ctx.restore(); }
      L.para(ctx, "Pastikan alamatnya berasal dari situs resmi pembuatnya, bukan dari akun yang namanya mirip.", 260, 600, 50, 1400, { weight: 700, color: C.inkT });
      ctx.restore(); }
  };

  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
