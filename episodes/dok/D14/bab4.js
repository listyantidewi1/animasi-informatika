/* D14 bab 4 — Ketika orang lain mengulang ujinya: tiga penguji (DEV Hetzner, DEV dosen, Rapira) dengan tangkapan aslinya,
   kehabisan memori di server kecil, database sebagai penyeimbang, Symfony di PHP, biaya ORM, memori, dan pelajaran "ukur dulu". */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d14, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {}, SH = "dev.to/hafiz619, 2 Desember 2026", SD = "dev.to/rebinma, 2 Desember 2026", SR = "rapira.rs/blog, 2 Desember 2026";

  S.b4_1 = function (ctx, b, l, t) {
    const tTiga = D.at(b, "tiga pihak"), tTer = D.at(b, "menerbitkan");
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Dalam dua hari, tiga uji ulang", l, 0.1, { y: 220, size: 60 });
    [["dev_hetzner_judul", [0, 760, 1753, 700]], ["dev_dosen_judul", [0, 0, 1753, 732]], ["rapira_judul", [0, 0, 2200, 733]]].forEach(([k, src], i) => {
      const p = L.pop(l, tTiga - 0.2 + i * 0.3); const x = 140 + i * 570;
      L.foto(ctx, k, x, 360, 520, { src, h: 230, a: p.a, sp: p.sp });
      L.t(ctx, "PENGUJI " + (i + 1), x, 680, 36, { mono: true, weight: 700, color: C.merah, a: p.a });
      if (p.a > 0) L.t(ctx, ["server Hetzner", "dosen Laravel", "pembuat Rapira"][i], x, 730, 38, { weight: 700, color: C.inkG }); });
    L.sumber(ctx, "dev.to dan rapira.rs, 2 Desember 2026", ramp(l, tTer));
  };

  S.b4_2 = function (ctx, b, l, t) {
    const tHet = D.at(b, "Hetzner"), tSam = D.at(b, "sama persis"), tSeb = D.at(b, "sebelas"), tBuk = D.at(b, "bukan delapan");
    L.latar(ctx, "terang", t);
    const p1 = L.pop(l, tHet - 0.3), p2 = L.pop(l, tSeb - 0.4);
    L.foto(ctx, "dev_hetzner_judul", 130, 170, 760, { src: [0, 760, 1753, 700], a: p1.a, sp: p1.sp });
    L.foto(ctx, "dev_hetzner", 130, 560, 760, { src: [0, 0, 1593, 200], a: p2.a, sp: p2.sp, sorot: [{ x: 40, y: 44, w: 1480, h: 50, a: ramp(l, tSeb, 0.4) }], sumber: SH, sumberA: p1.a });
    // batang 11,9 / 11,2 / 12,6 terhadap garis 18
    const X = 1050, Y = 820, H = 520 / 18;
    const r = ramp(l, tBuk - 0.3, 0.6); if (r > 0) { ctx.save(); ctx.globalAlpha *= r; ctx.strokeStyle = C.merah; ctx.lineWidth = 4; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(X - 20, Y - 18 * H); ctx.lineTo(X + 720, Y - 18 * H); ctx.stroke(); ctx.setLineDash([]);
      L.t(ctx, "18× (klaim)", X + 720, Y - 18 * H - 16, 34, { mono: true, weight: 700, color: C.merah, align: "right" }); ctx.restore(); }
    [[11.9, "server 1"], [11.2, "server 2"], [12.6, "server 3"]].forEach(([v, n], i) => { const u = ramp(l, tSeb - 0.2 + i * 0.2, 0.8), x = X + 60 + i * 230;
      L.balok(ctx, x, Y, 70, 70, v * H * eout(u), "merah", { a: clamp(u * 3), glow: 14 * u });
      if (u > 0.3) L.t(ctx, v.toLocaleString("id-ID") + "×", x, Y - v * H * eout(u) - 92, 40, { mono: true, weight: 800, color: C.inkT, align: "center" });
      L.t(ctx, n, x, Y + 60, 30, { mono: true, weight: 600, color: C.ink2T, align: "center" }); });
    L.t(ctx, "Laravel Rust dibanding Octane", X, 200, 32, { mono: true, weight: 600, color: C.ink2T });
  };

  S.b4_3 = function (ctx, b, l, t) {
    const tMur = D.at(b, "server murah"), tHab = D.at(b, "memori habis"), tMat = D.at(b, "mematikan database"), tTid = D.at(b, "tidak pernah");
    L.latar(ctx, "gelap", t);
    const p = L.pop(l, 0.05);
    L.foto(ctx, "dev_hetzner_oom", 410, 160, 1100, { src: [0, 30, 1593, 290], a: p.a, sp: p.sp, sorot: [{ x: 330, y: 166, w: 510, h: 54, a: ramp(l, tMat - 0.2, 0.4) }, { x: 40, y: 226, w: 740, h: 54, a: ramp(l, tTid - 0.2, 0.4), col: C.hijau }], sumber: SH });
    // dua VPS kecil 961 MiB
    function vps(x, label, isi, warna, mati) { ctx.save(); const w = 440, y = 440, h = 330; ctx.strokeStyle = C.ink2G; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h);
      L.t(ctx, label, x, y - 18, 36, { weight: 700, color: C.inkG });
      ctx.fillStyle = isi > 0.95 ? C.merah : warna; ctx.fillRect(x + 12, y + h - 12 - (h - 24) * isi, 160, (h - 24) * isi); L.t(ctx, "memori", x + 92, y + h + 40, 28, { mono: true, weight: 600, color: C.ink2G, align: "center" });
      L.balok(ctx, x + 310, y + 250, 70, 70, 90, mati ? "gelap" : "biru", { a: mati ? 0.6 : 1 }); L.t(ctx, "MySQL", x + 310, y + 320, 30, { mono: true, weight: 700, color: C.inkG, align: "center" });
      if (mati) { ctx.strokeStyle = C.merah; ctx.lineWidth = 10; ctx.lineCap = "round"; const cx = x + 316, cy = y + 160, s = 56 * mati; ctx.beginPath(); ctx.moveTo(cx - s, cy - s); ctx.lineTo(cx + s, cy + s); ctx.moveTo(cx + s, cy - s); ctx.lineTo(cx - s, cy + s); ctx.stroke(); }
      ctx.restore(); }
    const a = ramp(l, tMur - 0.3, 0.5); if (a > 0) { ctx.save(); ctx.globalAlpha *= a;
      vps(260, "PHP · VPS 961 MiB", lerp(0.3, 1, ramp(l, tMur, Math.max(0.5, tHab - tMur + 0.4))), C.balokP2, ramp(l, tMat, 0.4));
      const ar = ramp(l, tTid - 0.4, 0.5); ctx.globalAlpha *= lerp(0.25, 1, ar); vps(1220, "Rust · VPS 961 MiB", 0.25, C.merah2, 0); ctx.restore(); }
  };

  S.b4_4 = function (ctx, b, l, t) {
    const tDos = D.at(b, "seorang dosen"), tEnam = D.at(b, "enam kali"), tTul = D.at(b, "mulai menulis"), tDua = D.at(b, "dua kali");
    L.latar(ctx, "terang", t);
    const p1 = L.pop(l, tDos - 0.3), p2 = L.pop(l, tTul - 0.4);
    L.foto(ctx, "dev_dosen_judul", 130, 170, 900, { src: [0, 0, 1753, 732], a: p1.a, sp: p1.sp, sorot: [{ x: 80, y: 430, w: 340, h: 160, a: ramp(l, tEnam - 0.2, 0.4) }] });
    L.foto(ctx, "dev_dosen_equalizer", 130, 600, 900, { src: [0, 30, 1593, 410], h: 232, a: p2.a, sp: p2.sp, sorot: [{ x: 300, y: 107, w: 1160, h: 54, a: ramp(l, tDua - 0.3, 0.4) }, { x: 40, y: 167, w: 720, h: 54, a: ramp(l, tDua - 0.1, 0.4) }], sumber: SD, sumberA: p1.a });
    const u1 = ramp(l, tEnam - 0.2, 0.8), u2 = ramp(l, tDua - 0.3, 0.8);
    L.t(ctx, "Rust dibanding Octane", 1180, 260, 32, { mono: true, weight: 600, color: C.ink2T });
    L.bilah(ctx, 1180, 380, 560, 1, C.merah, "endpoint sederhana", "≈ 6×", u1);
    L.bilah(ctx, 1180, 560, 560, 2 / 6, C.merah2, "menulis ke database", "≈ 2×", u2);
  };

  S.b4_5 = function (ctx, b, l, t) {
    const tDb = D.at(b, "paling lambat"), tBah = D.at(b, "bukan bahasanya");
    L.latar(ctx, "gelap", t);
    const xA = 520, xD = 1320, y = 760;
    L.balok(ctx, xA, y, 150, 150, 140, "merah", { glow: 20 }); L.t(ctx, "APLIKASI", xA, y + 70, 34, { mono: true, weight: 700, color: C.inkG, align: "center" });
    const dbg = ramp(l, tDb - 0.3, 0.6);
    L.balok(ctx, xD, y, 200, 200, 230, "biru", { glow: 40 * dbg, glowCol: C.merah, garisCol: dbg ? "rgba(255,45,32,0.8)" : undefined }); L.t(ctx, "DATABASE", xD, y + 70, 34, { mono: true, weight: 700, color: C.inkG, align: "center" });
    // kubus melesat lewat aplikasi lalu mengantre di database
    for (let i = 0; i < 14; i++) { const f = (t * 0.5 + i / 14) % 1; let x; if (f < 0.4) x = lerp(160, xA, f / 0.4); else if (f < 0.55) x = lerp(xA, xD - 260, (f - 0.4) / 0.15); else x = xD - 260 - (i % 6) * 34;
      L.balok(ctx, x, y - 60 - (f > 0.55 ? (i % 2) * 30 : 0), 16, 16, 20, "terang", { garis: false }); }
    L.cetak(ctx, "CEPAT", xA - 60, y - 200, xA - 200, y - 300, { col: C.ink2G, txt: C.inkG, size: 34, align: "right" });
    L.cetak(ctx, "BAGIAN PALING LAMBAT", xD - 40, y - 330, xD - 100, y - 450, { a: dbg, col: C.merah, txt: C.inkG, size: 32, align: "right" });
    const bb = L.pop(l, tBah - 0.2); if (bb.a > 0) { ctx.save(); ctx.globalAlpha *= bb.a; L.t(ctx, "bukan bahasanya", 960, 250, 70, { weight: 800, color: C.inkG, align: "center" }); ctx.restore(); }
  };

  S.b4_6 = function (ctx, b, l, t) {
    const tRap = D.at(b, "Rapira"), tKep = D.at(b, "kepentingan"), tSym = D.at(b, "Symfony"), tHem = D.at(b, "lebih hemat");
    L.latar(ctx, "terang", t);
    const p = L.pop(l, tRap - 0.4);
    L.foto(ctx, "rapira_judul", 130, 190, 1060, { src: [0, 0, 2200, 733], a: p.a, sp: p.sp, sumber: SR });
    L.lencana(ctx, "PIHAK BERKEPENTINGAN", 660, 640, C.inkT, l, tKep - 0.1, { rot: -0.04, size: 40 });
    const s = ramp(l, tSym - 0.3, 0.7); if (s > 0) { L.balok(ctx, 1500, 800, 150, 150, 60, "pasir", { a: s }); L.balok(ctx, 1500, 740, 150, 150, 130 * eout(s), "gelap", { a: s, glow: 20 * s, glowCol: C.balokP });
      L.cetak(ctx, "PHP", 1640, 760, 1700, 800, { a: s, col: C.ink2T, txt: C.inkT, size: 32 }); L.cetak(ctx, "SYMFONY", 1640, 640, 1690, 560, { a: s, col: C.ink2T, txt: C.inkT, size: 32 }); }
    L.t(ctx, "mengambil data dengan cara", 1500, 300, 36, { weight: 700, color: C.inkT, align: "center", a: 1 });
    if (l > tHem - 0.3) L.t(ctx, "yang lebih hemat", 1500, 350, 36, { weight: 700, color: C.merah, align: "center" });
  };

  S.b4_7 = function (ctx, b, l, t) {
    const tCpu = D.at(b, "satu CPU"), tSym = D.at(b, "Symfony"), tLR = D.at(b, "melampaui"), tLP = D.at(b, "Laravel PHP");
    L.latar(ctx, "terang", t);
    const p = L.pop(l, 0.05);
    L.foto(ctx, "rapira_tabel", 130, 160, 1100, { src: [40, 0, 2000, 860], a: p.a, sp: p.sp, sumber: SR,
      sorot: [{ x: 60, y: 494, w: 1980, h: 80, a: ramp(l, tSym, 0.4) }, { x: 60, y: 620, w: 1980, h: 80, a: ramp(l, tLR + 0.2, 0.4), col: C.inkT }, { x: 300, y: 90, w: 1180, h: 50, a: ramp(l, tCpu - 0.2, 0.4), col: C.biru }] });
    L.lencana(ctx, "1 vCPU", 1520, 260, C.biru, l, tCpu - 0.1, { size: 48 });
    [["Symfony (PHP)", 2912, "gelap"], ["Laravel Rust", 2638, "merah"], ["Laravel PHP", 191, "pasir"]].forEach(([n, v, w], i) => { const t0 = [tSym, tLR, tLP][i] - 0.1, u = ramp(l, t0, 0.8), x = 1340 + i * 170;
      L.menara(ctx, x, 830, 70, 380 * v / 2912, w, u, i === 2 ? "≈190" : v, null, { size: 32 }); if (u > 0) L.t(ctx, n, x, 890, 26, { weight: 700, color: C.inkT, align: "center", fit: 165 }); });
  };

  S.b4_8 = function (ctx, b, l, t) {
    const tWak = D.at(b, "sebagian besar"), tObj = D.at(b, "objek model"), tCar = D.at(b, "cara framework");
    L.latar(ctx, "terang", t);
    const p = L.pop(l, 0.05);
    L.foto(ctx, "rapira_orm", 130, 170, 1660, { src: [0, 0, 2036, 270], a: p.a, sp: p.sp, sorot: [{ x: 0, y: 45, w: 575, h: 50, a: ramp(l, tWak - 0.2, 0.4) }, { x: 200, y: 99, w: 1670, h: 50, a: ramp(l, tObj - 0.2, 0.4) }], sumber: SR });
    // baris database -> objek model
    const u = ramp(l, tWak + 0.3, 0.6); if (u > 0) { ctx.save(); ctx.globalAlpha *= u;
      for (let i = 0; i < 5; i++) { ctx.fillStyle = "#fff"; ctx.fillRect(260, 520 + i * 60, 360, 46); ctx.strokeStyle = C.inkT; ctx.lineWidth = 2; ctx.strokeRect(260, 520 + i * 60, 360, 46); L.t(ctx, `| ${i + 1} | chirp … |`, 280, 553 + i * 60, 28, { mono: true, weight: 500, color: C.inkT }); }
      L.t(ctx, "baris database", 260, 500, 30, { mono: true, weight: 700, color: C.ink2T });
      const v = ramp(l, tObj - 0.4, 1.0); for (let i = 0; i < 5; i++) { const f = clamp(v * 1.6 - i * 0.15); if (f <= 0) continue; const x = lerp(640, 1180, eio(f)); L.balok(ctx, x + (i % 2) * 110, 800 - i * 50 + (i % 2) * 30, 50, 50, 60, "merah", { a: f, glow: 10 }); }
      L.t(ctx, "→ objek model", 760, 500, 30, { mono: true, weight: 700, color: C.merah }); ctx.restore(); }
    const c = L.pop(l, tCar - 0.3); if (c.a > 0) { ctx.save(); ctx.globalAlpha *= c.a; L.t(ctx, "bukan hanya PHP-nya,", 1700, 640, 44, { weight: 800, color: C.inkT, align: "right" }); L.t(ctx, "tetapi juga cara kerja framework", 1700, 700, 44, { weight: 800, color: C.merah, align: "right" }); ctx.restore(); }
  };

  S.b4_9 = function (ctx, b, l, t) {
    const tMem = D.at(b, "memori jauh"), tSep = D.at(b, "sepersepuluh"), tHar = D.at(b, "harga memori");
    L.latar(ctx, "gelap", t);
    const p = L.pop(l, tMem - 0.3);
    L.foto(ctx, "dev_dosen_memori", 130, 170, 1000, { src: [0, 0, 1593, 440], a: p.a, sp: p.sp, sorot: [{ x: 40, y: 106, w: 800, h: 54, a: ramp(l, tSep - 0.2, 0.4) }, { x: 315, y: 226, w: 1020, h: 54, a: ramp(l, tHar - 0.2, 0.4), col: C.kuning }], sumber: SD });
    // 10 balok PHP-FPM lawan 1 balok Rust
    const u = ramp(l, tSep - 0.3, 1.0); if (u > 0) { for (let i = 0; i < 10; i++) { const f = clamp(u * 2 - i * 0.1); L.balok(ctx, 1260 + (i % 5) * 100, 560 + Math.floor(i / 5) * 90, 40, 40, 44, "pasir", { a: f }); }
      L.t(ctx, "PHP-FPM", 1260, 450, 34, { mono: true, weight: 700, color: C.ink2G }); L.balok(ctx, 1460, 820, 40, 40, 44, "merah", { a: clamp(u * 2 - 1), glow: 14 }); L.t(ctx, "Rust", 1530, 810, 34, { mono: true, weight: 700, color: C.merah }); }
    const h = L.pop(l, tHar - 0.2); if (h.a > 0) { ctx.save(); ctx.globalAlpha *= h.a; L.t(ctx, "harga memori server naik", 130, 640, 44, { weight: 800, color: C.kuning }); L.t(ctx, "→ penghematan ini terasa", 130, 700, 40, { weight: 700, color: C.inkG }); ctx.restore(); }
  };

  S.b4_10 = function (ctx, b, l, t) {
    const tSeb = D.at(b, "Sebelum"), tUk = D.at(b, "ukur dulu");
    L.latar(ctx, "gelap", t);
    L.t(ctx, "PELAJARAN", 960, 230, 40, { mono: true, weight: 700, color: C.merah, align: "center", ls: 4 });
    const p = L.pop(l, tUk - 0.2); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; L.t(ctx, "Ukur dulu, baru tulis ulang.", 960, 360, 92, { weight: 800, color: C.inkG, align: "center" }); ctx.restore(); }
    [["BAHASA", 0.25], ["FRAMEWORK", 0.55], ["DATABASE", 0.9]].forEach(([n, v], i) => { const u = ramp(l, tSeb + i * 0.3, 0.6), y = 520 + i * 110;
      L.t(ctx, n, 560, y + 44, 40, { mono: true, weight: 700, color: C.inkG, align: "right" }); ctx.fillStyle = "rgba(238,238,236,0.08)"; ctx.fillRect(600, y, 760, 56);
      ctx.fillStyle = v > 0.8 ? C.merah : v > 0.5 ? C.kuning : C.zaitun; ctx.fillRect(600, y, 760 * v * eout(u), 56); });
    L.t(ctx, "contoh hasil pengukuran", 600, 870, 30, { mono: true, weight: 600, color: C.ink2G });
  };

  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
