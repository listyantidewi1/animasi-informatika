/* D17 bab 1 — Tiga mesin di balik satu nama: versi, beta, cara jalan PHP-FPM / Octane / binary Rust / binary Go. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d17, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  S.b1_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tGit = D.at(b, "GitHub");
    const p = L.pop(l, 0.2); ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = C.hitam2; ctx.fillRect(260, 230, 1400, 330); ctx.strokeStyle = "rgba(238,238,236,0.3)"; ctx.lineWidth = 2; ctx.strokeRect(260, 230, 1400, 330);
    L.t(ctx, "SEBELUMNYA", 310, 300, 32, { mono: true, weight: 700, color: C.merah, ls: 3 });
    L.t(ctx, "Laravel Kini Hadir dalam Rust dan Go", 310, 390, 56, { weight: 800, color: C.inkG, fit: 1300 });
    L.t(ctx, "Lalu Bagaimana Nasib Programmer PHP di Indonesia?", 310, 460, 40, { weight: 600, color: C.ink2G, fit: 1300 });
    L.balok(ctx, 1540, 520, 60, 60, 90, "merah", { glow: 20 }); ctx.restore();
    const u = ramp(l, tGit - 0.3, 0.6); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; ctx.translate(0, (1 - u) * 20);
      L.t(ctx, "Semua kode, cabang per bab:", 260, 660, 36, { weight: 700, color: C.ink2G });
      L.perintah(ctx, 260, 690, 1400, "github.com/listyantidewi1/laravel-tiga-bahasa", ramp(l, tGit, 1.2), t, { size: 40, h: 90 }); ctx.restore(); }
  };
  const VERSI = [["Laravel PHP", "laravel/framework", "13.45.0", "pasir"], ["Laravel Rust", "laravel-rust", "0.2.0", "merah"], ["Laravel Go", "go.laravel.com", "v0.2.0", "zaitun"], ["Laravel CLI", "laravel", "0.5.0", "gelap"]];
  S.b1_2 = function (ctx, b, l, t) {
    L.latar(ctx, "terang", t);
    L.judul(ctx, "Versi yang dipakai di video ini", l, 0.1, { y: 210, size: 60, col: C.inkT, kecil: "// dicek 4 Desember 2026" });
    const ts = [D.at(b, "Laravel PHP"), D.at(b, "Laravel Rust"), D.at(b, "Laravel Go"), D.at(b, "Laravel Go") + 1.2];
    VERSI.forEach(([n, p, v, w], i) => { const y = 300 + i * 125, u = ramp(l, ts[i] - 0.3, 0.5); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.translate((1 - u) * -30, 0);
      ctx.fillStyle = "#fff"; ctx.fillRect(230, y, 1460, 100); ctx.strokeStyle = "#21201C"; ctx.lineWidth = 2; ctx.strokeRect(230, y, 1460, 100);
      L.balok(ctx, 300, y + 80, 34, 34, 34, w);
      L.t(ctx, n, 380, y + 64, 44, { weight: 800, color: C.inkT }); L.t(ctx, p, 820, y + 64, 36, { mono: true, weight: 500, color: C.ink2T });
      L.t(ctx, v, 1650, y + 66, 48, { mono: true, weight: 700, color: w === "merah" ? C.merah2 : w === "zaitun" ? C.zaitun2 : C.inkT, align: "right" }); ctx.restore(); });
  };
  S.b1_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tNaik = D.at(b, "Keduanya sudah naik"), tJadi = D.at(b, "Jadi, kalau");
    L.judul(ctx, "Masih beta: berubah sangat cepat", l, 0.1, { y: 210, size: 60 });
    const u = ramp(l, 0.4, 1.2); ctx.strokeStyle = C.ink2G; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(260, 560); ctx.lineTo(260 + 1400 * u, 560); ctx.stroke();
    [["1 Des", "Rust 0.1.0", 380, "merah"], ["2 Des", "Go 0.1.0", 700, "zaitun"], ["4 Des", "0.2.0", 1400, "merah"]].forEach(([d, v, x, w], i) => { const a = ramp(l, (i < 2 ? 0.6 + i * 0.5 : tNaik + 0.8), 0.5); if (a <= 0) return;
      ctx.save(); ctx.globalAlpha *= a; L.balok(ctx, x, 560, 46, 46, 40 + 60 * eout(a), w, { glow: 18 }); L.t(ctx, d, x, 640, 38, { mono: true, weight: 700, color: C.inkG, align: "center" }); L.t(ctx, v, x, 430, 38, { mono: true, weight: 700, color: C.ink2G, align: "center" }); ctx.restore(); });
    L.lencana(ctx, "BETA", 1560, 330, C.merah, l, tNaik, { rot: -0.08, size: 60 });
    if (l > tJadi) L.perintah(ctx, 460, 730, 1000, "laravel --version", ramp(l, tJadi + 0.4, 1.0), t, { size: 42, h: 90 });
  };
  // mesin isometrik: balok besar dengan lampu; nyala 0..1
  function mesin(ctx, x, y, warna, nama, nyala, t) { L.balok(ctx, x, y, 170, 170, 150, warna, { glow: 40 * nyala, pancar: nyala });
    ctx.fillStyle = nyala > 0.5 ? "#FFE48A" : "#3A3933"; ctx.beginPath(); ctx.arc(x + 70, y - 150 - 60, 14, 0, 6.28); ctx.fill();
    L.t(ctx, nama, x, y + 70, 36, { mono: true, weight: 700, color: L.ink2(), align: "center" }); }
  function kubus(ctx, x0, x1, y, u, w = "merah") { if (u <= 0 || u >= 1) return; L.balok(ctx, lerp(x0, x1, u), y, 22, 22, 26, w, { garis: false }); }
  S.b1_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tReq = D.at(b, "setiap kali"), tLupa = D.at(b, "melupakan semuanya");
    L.judul(ctx, "PHP-FPM: hidup per request", l, 0.1, { y: 200, size: 60, kecil: "// Laravel PHP yang biasa" });
    const siklus = 3.2, ph = l > tReq ? ((l - tReq) % siklus) / siklus : -1, nyala = ph < 0 ? 0 : ph < 0.25 ? 0 : ph < 0.75 ? 1 : 0;
    mesin(ctx, 960, 760, "pasir", "PHP-FPM", nyala, t);
    if (ph >= 0) { kubus(ctx, 360, 860, 700, ph / 0.25); kubus(ctx, 1060, 1560, 700, (ph - 0.75) / 0.25, "zaitun"); }
    const langkah = ["baca berkas aplikasi", "siapkan framework", "jawab request", "lupakan semuanya"];
    langkah.forEach((s, i) => { const a = ramp(l, tReq + 0.8 + i * 1.3, 0.4); if (a <= 0) return; L.t(ctx, (i + 1) + ". " + s, 1340, 330 + i * 64, 38, { weight: 600, color: i === 3 && l > tLupa ? C.merah : C.inkG, a }); });
  };
  S.b1_5 = function (ctx, b, l, t) {
    L.latar(ctx, "terang", t);
    const tUbah = D.at(b, "mengubah satu baris"), tMuat = D.at(b, "memuat ulang"), tLgs = D.at(b, "langsung terlihat");
    const baru = l > tUbah + 1.2;
    L.editor(ctx, 150, 220, 900, 380, "catatan-php/routes/web.php", ["<?php", "", "Route::get('/halo', fn () =>", baru ? "    'Halo, kelas XI RPL!');" : "    'Halo, dunia!');"], l, t, { size: 32, hl: { 3: ramp(l, tUbah, 0.4) } });
    // browser sederhana
    const bx = 1110, by = 260; ctx.fillStyle = "rgba(33,32,28,0.9)"; ctx.fillRect(bx + 12, by + 12, 680, 340); ctx.fillStyle = "#fff"; ctx.fillRect(bx, by, 680, 340); ctx.fillStyle = "#F3F2EE"; ctx.fillRect(bx, by, 680, 60);
    ctx.strokeStyle = "#21201C"; ctx.lineWidth = 2.5; ctx.strokeRect(bx, by, 680, 340); L.t(ctx, "127.0.0.1:8000/halo", bx + 70, by + 40, 26, { mono: true, weight: 500, color: C.ink2T });
    const putar = l > tMuat ? clamp((l - tMuat) / 0.6) : 0; ctx.save(); ctx.translate(bx + 34, by + 31); ctx.rotate(putar * 6.28); ctx.strokeStyle = C.inkT; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 12, 0.5, 5.8); ctx.stroke(); ctx.restore();
    L.t(ctx, l > tMuat + 0.4 ? "Halo, kelas XI RPL!" : "Halo, dunia!", bx + 340, by + 220, 48, { weight: 800, color: C.inkT, align: "center" });
    L.lencana(ctx, "0,18 detik", 1450, 740, C.hijau, l, tLgs, { size: 44, rot: -0.04 });
  };
  S.b1_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tOct = D.at(b, "Octane"), tInt = D.at(b, "interpreter PHP");
    L.judul(ctx, "Octane: framework tetap hidup di memori", l, 0.1, { y: 200, size: 56 });
    mesin(ctx, 960, 760, "pasir", "OCTANE + PHP", ramp(l, tOct, 0.6), t);
    if (l > tOct) for (let k = 0; k < 4; k++) { const u = ((l - tOct) * 0.6 + k / 4) % 1; kubus(ctx, 360, 1560, 700, u); }
    L.lencana(ctx, "masih interpreter PHP", 960, 330, C.balokP, l, tInt, { size: 40 });
  };
  function lembar(ctx, x, y, ext, a) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#fff"; ctx.fillRect(x - 60, y - 80, 120, 150); ctx.strokeStyle = "#21201C"; ctx.lineWidth = 2; ctx.strokeRect(x - 60, y - 80, 120, 150);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = "#C9C6BE"; ctx.fillRect(x - 40, y - 50 + i * 24, 80 - (i % 2) * 24, 8); } L.t(ctx, ext, x, y + 110, 32, { mono: true, weight: 700, color: C.inkG, align: "center" }); ctx.restore(); }
  function binaryScene(ctx, b, l, t, warna, ext, lab, tComp, tBin, tLabel, tReq) {
    lembar(ctx, 330, 600, ext, ramp(l, 0.3, 0.5));
    const u = ramp(l, tComp, 1.2); if (u > 0 && u < 1) lembar(ctx, lerp(330, 760, u), 600, "", 1 - u);
    L.balok(ctx, 820, 780, 130, 130, 110, warna, { glow: 30 * ramp(l, tComp, 0.6) }); L.t(ctx, "COMPILER", 820, 850, 32, { mono: true, weight: 700, color: C.ink2G, align: "center" });
    const v = ramp(l, tBin, 0.7); if (v > 0) { L.balok(ctx, lerp(900, 1360, eout(v)), 780, 120, 60, 130, "gelap", { glow: 24, glowCol: warna === "merah" ? C.merah : C.zaitun });
      L.t(ctx, "BINARY", lerp(900, 1360, eout(v)), 850, 34, { mono: true, weight: 800, color: C.inkG, align: "center" }); }
    L.cetak(ctx, lab, 1380, 600, 1460, 430, { a: ramp(l, tLabel, 0.5), col: warna === "merah" ? C.merah : C.zaitun, txt: C.inkG, size: 36 });
    if (l > tReq) for (let k = 0; k < 8; k++) { const ph = ((l - tReq) * 0.5 + k / 8) % 1; L.balok(ctx, lerp(1560, 1440, ph), 760 - (k % 4) * 40 + 30, 14, 14, 16, warna, { garis: false, a: 1 - ph }); }
  }
  S.b1_7 = function (ctx, b, l, t) { L.latar(ctx, "gelap", t); L.judul(ctx, "Laravel Rust: satu binary", l, 0.1, { y: 200, size: 60 });
    binaryScene(ctx, b, l, t, "merah", ".rs", "AXUM + TOKIO", D.at(b, "diterjemahkan"), D.at(b, "binary"), D.at(b, "Axum"), D.at(b, "segelintir")); };
  S.b1_8 = function (ctx, b, l, t) { L.latar(ctx, "gelap", t); L.judul(ctx, "Laravel Go: juga satu binary", l, 0.1, { y: 200, size: 60, aksen: C.zaitun });
    binaryScene(ctx, b, l, t, "zaitun", ".go", "NET/HTTP", 0.6, D.at(b, "binary"), D.at(b, "net http"), D.at(b, "goroutine"));
    L.lencana(ctx, "goroutine = tugas ringan", 1300, 330, C.zaitun, l, D.at(b, "tugas ringan"), { size: 36 }); };
  S.b1_9 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const ts = [D.at(b, "saat memasang"), D.at(b, "menulis kode"), D.at(b, "dipasang di server")];
    [["PHP", "pasir"], ["RUST", "merah"], ["GO", "zaitun"]].forEach(([n, w], i) => { const x = 480 + i * 480; L.balok(ctx, x, 640, 120, 120, 110, w, { glow: 20 }); L.t(ctx, n, x, 720, 40, { weight: 800, color: C.inkG, align: "center" }); });
    ["instalasi", "kode", "server"].forEach((s, i) => L.lencana(ctx, s, 480 + i * 480, 330, C.merah, l, ts[i], { size: 40 }));
  };
  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
