/* D14 bab 3 — Angka 97 lawan 1.774: tangkapan halaman benchmark resmi (judul, tabel, metodologi, waktu build),
   beban yang naik bertahap, menara tujuh framework, dan catatan yang jarang dibaca. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d14, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {}, SB = "laravel.com/blog, benchmark oleh Sam Rose";
  const FW = [["Laravel Rust", 1774, "merah"], ["Rocket", 1623, ["#D9574C", "#A8433A", "#7A3029"]], ["Beego", 1596, ["#A4AB74", "#80865A", "#5D6141"]], ["Laravel Go", 1294, "zaitun"],
    ["Rails", 253, "pasir"], ["Django", 183, "pasir"], ["Laravel PHP", 97, "pasir"]];

  S.b3_1 = function (ctx, b, l, t) {
    const tKl = D.at(b, "klaim"), t18 = D.at(b, "delapan belas");
    L.latar(ctx, "gelap", t);
    const p = L.pop(l, 0.1);
    L.foto(ctx, "bench_judul", 230, 170, 1460, { src: [100, 120, 1400, 190], a: p.a, sp: p.sp, sorot: [{ x: 150, y: 175, w: 520, h: 75, a: ramp(l, t18 - 0.2, 0.4) }], sumber: SB });
    L.angkaBesar(ctx, "18×", 960, 720, 260, C.merah, l, t18 - 0.1);
    L.lencana(ctx, "KLAIM", 1460, 640, C.inkG, l, tKl, { rot: -0.08, size: 48 });
  };

  S.b3_2 = function (ctx, b, l, t) {
    const tSama = D.at(b, "aplikasi yang sama"), tGo = D.at(b, "Laravel Go"), tApi = D.at(b, "API untuk"), tLin = D.at(b, "linimasa");
    L.latar(ctx, "terang", t);
    FW.forEach(([n, v, w], i) => { const go = n === "Laravel Go", t0 = go ? tGo - 0.2 : tSama - 0.2 + i * 0.12, u = ramp(l, t0, 0.5); if (u <= 0) return;
      const x = 270 + i * 230; L.balok(ctx, x, 470, 56, 56, 70 * eout(u), w, { a: clamp(u * 2), garisCol: "rgba(0,0,0,0.2)" });
      L.t(ctx, n, x, 530, 30, { weight: 700, color: C.inkT, align: "center", fit: 210 }); if (go) L.t(ctx, "+ 3 Des", x, 330, 28, { mono: true, weight: 700, color: C.zaitun2, align: "center" }); });
    L.judul(ctx, "Aplikasi yang sama, tujuh framework", l, 0.1, { y: 220, size: 56, col: C.inkT });
    const a = ramp(l, tApi - 0.3, 0.5); if (a > 0) { ctx.save(); ctx.globalAlpha *= a;
      L.panelKode(ctx, 230, 600, 820, ["GET /api/v1/chirps", "GET /api/v1/chirps/:id"], { size: 38 });
      for (let i = 0; i < 3; i++) { const p = L.pop(l, tLin - 0.4 + i * 0.2); if (p.a <= 0) continue; ctx.save(); ctx.globalAlpha *= p.a; const x = 1180, y = 640 + i * 84 + (1 - p.sp) * 20;
        ctx.fillStyle = "#fff"; ctx.fillRect(x, y, 600, 72); ctx.strokeStyle = C.inkT; ctx.lineWidth = 2; ctx.strokeRect(x, y, 600, 72);
        ctx.fillStyle = [C.merah, C.zaitun, C.balokP2][i]; ctx.beginPath(); ctx.arc(x + 44, y + 36, 20, 0, 7); ctx.fill();
        ctx.fillStyle = C.pasir3; ctx.fillRect(x + 86, y + 20, 320 - i * 60, 12); ctx.fillRect(x + 86, y + 42, 440 - i * 40, 12); ctx.restore(); }
      L.t(ctx, "postingan pendek (chirp)", 1180, 615, 30, { mono: true, weight: 600, color: C.ink2T }); ctx.restore(); }
  };

  S.b3_3 = function (ctx, b, l, t) {
    const tSatu = D.at(b, "dari satu"), tDua = D.at(b, "dua ribu"), tMen = D.at(b, "dua puluh menit"), tRps = D.at(b, "R P S");
    L.latar(ctx, "gelap", t);
    const x0 = 300, x1 = 1640, y0 = 820, y1 = 320, u = ramp(l, tSatu - 0.2, Math.max(1, tMen - tSatu + 0.8));
    ctx.save(); ctx.strokeStyle = C.ink2G; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y1 - 20); ctx.lineTo(x0, y0); ctx.lineTo(x1 + 20, y0); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, u), lerp(y0, y1, u)); ctx.lineTo(lerp(x0, x1, u), y0); ctx.closePath(); ctx.fillStyle = "rgba(255,45,32,0.14)"; ctx.fill();
    ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, u), lerp(y0, y1, u)); ctx.stroke(); ctx.restore();
    // kubus request makin rapat mengikuti garis
    const n = Math.floor(3 + 30 * u); for (let i = 0; i < n; i++) { const f = ((i / n + t * 0.15) % 1) * u; L.balok(ctx, lerp(x0, x1, f), lerp(y0, y1, f) - 14, 11, 11, 14, "merah", { garis: false }); }
    L.t(ctx, "1", x0 - 20, y0 + 10, 36, { mono: true, weight: 700, color: C.ink2G, align: "right" });
    if (l > tDua - 0.2) L.t(ctx, "2.000", x0 - 20, y1 + 10, 36, { mono: true, weight: 700, color: C.merah, align: "right" });
    L.t(ctx, "0 menit", x0, y0 + 56, 32, { mono: true, weight: 600, color: C.ink2G, align: "center" }); if (l > tMen - 0.2) L.t(ctx, "20 menit", x1, y0 + 56, 32, { mono: true, weight: 600, color: C.ink2G, align: "center" });
    L.t(ctx, "permintaan per detik", x0, y1 - 50, 34, { weight: 700, color: C.inkG });
    const p = L.pop(l, tRps - 0.1); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(1180, 600); const s = lerp(0.7, 1, p.sp); ctx.scale(s, s);
      ctx.fillStyle = C.hitam2; ctx.fillRect(-330, -110, 660, 190); ctx.strokeStyle = C.merah; ctx.lineWidth = 4; ctx.strokeRect(-330, -110, 660, 190);
      L.t(ctx, "RPS", 0, 0, 110, { mono: true, weight: 800, color: C.merah, align: "center" }); L.t(ctx, "requests per second", 0, 54, 38, { mono: true, weight: 600, color: C.inkG, align: "center" }); ctx.restore(); }
  };

  S.b3_4 = function (ctx, b, l, t) {
    const tR = D.at(b, "seribu tujuh"), tP = D.at(b, "sembilan puluh tujuh"), tBagi = D.at(b, "dibagi"), tHas = D.at(b, "sekitar delapan");
    L.latar(ctx, "terang", t);
    const p = L.pop(l, 0.05);
    L.foto(ctx, "bench_tabel", 130, 180, 1020, { src: [40, 420, 1500, 680], a: p.a, sp: p.sp, sumber: SB,
      sorot: [{ x: 64, y: 512, w: 1442, h: 80, a: ramp(l, tR - 0.2, 0.4) }, { x: 64, y: 1004, w: 1442, h: 80, a: ramp(l, tP - 0.2, 0.4), col: C.inkT }] });
    const u = ramp(l, tBagi - 0.3, 0.5); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; const x = 1490;
      L.t(ctx, "1.774", x, 360, 110, { mono: true, weight: 800, color: C.merah, align: "center" });
      ctx.fillStyle = C.inkT; ctx.fillRect(x - 190, 400, 380, 8);
      L.t(ctx, "97", x, 520, 110, { mono: true, weight: 800, color: C.inkT, align: "center" }); ctx.restore(); }
    L.angkaBesar(ctx, "≈ 18", 1490, 720, 140, C.merah, l, tHas);
  };

  S.b3_5 = function (ctx, b, l, t) {
    const ts = [0, D.at(b, "Rocket"), D.at(b, "Beego"), D.at(b, "Laravel Go"), D.at(b, "Rails"), D.at(b, "Django"), 0];
    L.latar(ctx, "gelap", t);
    FW.forEach(([n, v, w], i) => { const t0 = i === 0 || i === 6 ? 0.05 : ts[i] - 0.3, u = ramp(l, t0, 0.9); const x = 290 + i * 225;
      const r = L.menara(ctx, x, 830, 80, 450 * v / 1774, w, u, v, null, { size: 38, glow: i === 0 ? 24 : 0 });
      L.t(ctx, n, x, 896, 30, { weight: 700, color: (i === 0 || i === 6) ? C.inkG : C.ink2G, align: "center", fit: 210 }); });
    L.t(ctx, "RPS terbaik tanpa gagal", 130, 200, 38, { mono: true, weight: 600, color: C.ink2G });
  };

  S.b3_6 = function (ctx, b, l, t) {
    const tCur = D.at(b, "curang"), tOct = D.at(b, "Octane"), tKod = D.at(b, "Kodenya pun"), tUnd = D.at(b, "mengundang");
    L.latar(ctx, "terang", t);
    L.judul(ctx, "Apakah pengujiannya curang?", l, tCur - 0.3, { y: 220, size: 60, col: C.inkT });
    const a = ramp(l, tOct - 0.3, 0.6); if (a > 0) { ctx.save(); ctx.globalAlpha *= a;
      L.balok(ctx, 360, 640, 120, 120, 70, "pasir", {}); L.balok(ctx, 360, 570, 120, 120, 60, "gelap", {}); L.balok(ctx, 360, 510, 120, 120, 60, "merah", { glow: 20 });
      L.cetak(ctx, "LARAVEL PHP", 470, 420, 520, 380, { col: C.ink2T, txt: C.inkT, size: 32 }); L.cetak(ctx, "OCTANE", 470, 490, 520, 470, { col: C.ink2T, txt: C.inkT, size: 32 }); L.cetak(ctx, "FRANKENPHP", 470, 560, 520, 560, { col: C.ink2T, txt: C.inkT, size: 32 });
      L.t(ctx, "salah satu cara tercepat", 230, 780, 36, { weight: 700, color: C.merah }); L.t(ctx, "menjalankan Laravel", 230, 826, 36, { weight: 700, color: C.merah }); ctx.restore(); }
    const p1 = L.pop(l, tKod - 0.2), p2 = L.pop(l, tUnd - 0.2);
    L.foto(ctx, "bench_tabel", 960, 330, 840, { src: [40, 1622, 1000, 70], a: p1.a, sp: p1.sp, sorot: [{ x: 56, y: 1630, w: 334, h: 56, a: ramp(l, tKod + 0.2, 0.4) }] });
    L.foto(ctx, "bench_kesalahan", 960, 470, 840, { src: [0, 0, 1544, 135], a: p2.a, sp: p2.sp, sorot: [{ x: 40, y: 43, w: 1100, h: 50, a: ramp(l, tUnd + 0.2, 0.4) }], sumber: SB, sumberA: Math.max(p1.a, p2.a) });
  };

  S.b3_7 = function (ctx, b, l, t) {
    const tKec = D.at(b, "sangat kecil"), tDua = D.at(b, "dua ratus"), tBac = D.at(b, "hanya membaca"), tTul = D.at(b, "tidak ada");
    L.latar(ctx, "terang", t);
    L.judul(ctx, "Yang jarang dibaca", l, 0.05, { y: 220, size: 60, col: C.inkT, kecil: "// catatan kecil" });
    const p1 = L.pop(l, tKec - 0.3), p2 = L.pop(l, tBac - 0.4);
    L.foto(ctx, "bench_200", 130, 300, 1060, { src: [0, 0, 1544, 246], a: p1.a, sp: p1.sp, sorot: [{ x: 665, y: 43, w: 470, h: 50, a: ramp(l, tDua - 0.2, 0.4) }] });
    L.foto(ctx, "bench_tabel", 130, 560, 1060, { src: [40, 140, 1460, 170], a: p2.a, sp: p2.sp, sorot: [{ x: 410, y: 150, w: 400, h: 56, a: ramp(l, tBac, 0.4) }], sumber: SB, sumberA: Math.max(p1.a, p2.a) });
    // basis data mini: 200 baris, BACA ya, TULIS tidak
    const u = ramp(l, tDua - 0.1, 0.6); if (u > 0) { ctx.save(); ctx.globalAlpha *= u;
      for (let i = 0; i < 3; i++) L.balok(ctx, 1520, 640 - i * 56, 110, 110, 44, "gelap", {}); L.t(ctx, "200 baris", 1520, 700, 36, { mono: true, weight: 700, color: C.inkT, align: "center" }); ctx.restore(); }
    const r = ramp(l, tBac - 0.1, 0.4), w2 = ramp(l, tTul - 0.1, 0.4);
    if (r > 0) { ctx.save(); ctx.globalAlpha *= r; L.t(ctx, "BACA  ✓", 1430, 310, 44, { mono: true, weight: 800, color: C.hijau }); ctx.restore(); }
    if (w2 > 0) { ctx.save(); ctx.globalAlpha *= w2; L.t(ctx, "TULIS ✗", 1430, 370, 44, { mono: true, weight: 800, color: C.merah }); ctx.restore(); }
  };

  S.b3_8 = function (ctx, b, l, t) {
    const tBan = D.at(b, "membangun"), tTiga = D.at(b, "tiga menit"), tDua = D.at(b, "dua puluh tujuh");
    L.latar(ctx, "terang", t);
    const p = L.pop(l, 0.05);
    L.foto(ctx, "bench_build", 130, 190, 1000, { src: [0, 0, 1500, 560], a: p.a, sp: p.sp, sumber: SB,
      sorot: [{ x: 50, y: 450, w: 1250, h: 40, a: ramp(l, tTiga - 0.2, 0.4) }, { x: 50, y: 162, w: 500, h: 40, a: ramp(l, tDua - 0.2, 0.4), col: C.inkT }] });
    L.t(ctx, "waktu build di Laravel Cloud", 1230, 300, 34, { mono: true, weight: 600, color: C.ink2T, a: ramp(l, tBan) });
    L.bilah(ctx, 1230, 420, 400, 1, C.merah, "Laravel Rust", "3m 1s", ramp(l, tTiga - 0.3, 0.9));
    L.bilah(ctx, 1230, 600, 400, 27 / 181, C.balokP2, "Laravel PHP", "27s", ramp(l, tDua - 0.3, 0.9));
  };

  S.b3_9 = function (ctx, b, l, t) {
    const tBen = D.at(b, "itu benar"), tSatu = D.at(b, "satu jenis"), tLalu = D.at(b, "Lalu");
    L.latar(ctx, "gelap", t);
    const f1 = 1 - ramp(l, tLalu - 0.2, 0.5);
    if (f1 > 0) { ctx.save(); ctx.globalAlpha *= f1;
      L.balok(ctx, 960, 820, 260, 260, 60, "gelap", {}); L.balok(ctx, 960, 760, 160, 160, 220, "merah", { glow: 40, pancar: 1 });
      L.t(ctx, "18×", 960, 360, 150, { mono: true, weight: 800, color: C.merah, align: "center" });
      L.lencana(ctx, "BENAR", 1400, 420, C.hijau, l, tBen, { rot: -0.06, size: 46 });
      L.cetak(ctx, "DATA KECIL · HANYA MEMBACA", 1120, 790, 1260, 860, { a: ramp(l, tSatu - 0.1), col: C.ink2G, txt: C.inkG, size: 32 }); ctx.restore(); }
    const f2 = ramp(l, tLalu - 0.1, 0.5); if (f2 > 0) { ctx.save(); ctx.globalAlpha *= f2;
      for (let i = 0; i < 3; i++) { const p = L.pop(l, tLalu + 0.3 + i * 0.3); if (p.a <= 0) continue; ctx.save(); ctx.globalAlpha *= p.a; const x = 560 + i * 400;
        L.balok(ctx, x, 800, 120, 120, 170 * p.sp, "gelap", { garisCol: "rgba(238,238,236,0.4)" }); L.t(ctx, "?", x + 10, 520, 110, { weight: 800, color: C.inkG, align: "center" }); L.t(ctx, "penguji " + (i + 1), x, 880, 34, { mono: true, weight: 700, color: C.ink2G, align: "center" }); ctx.restore(); }
      ctx.restore(); }
  };

  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
