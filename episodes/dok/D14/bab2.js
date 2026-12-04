/* D14 bab 2 — Kode yang sama dalam tiga bahasa: route Hello World di PHP (digambar dari dokumentasi), Rust dan Go
   (tangkapan blog resmi), interpreter lawan compiler, compiler Rust yang cerewet (StorePost), jeda "pikirkan dulu". */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d14, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  const PHP = ["// routes/web.php", "Route::get('/greeting', function () {", "    return 'Hello World';", "});"];

  S.b2_1 = function (ctx, b, l, t) {
    const tHW = D.at(b, "Hello World"), tTiga = D.at(b, "tiga versi");
    L.latar(ctx, "gelap", t);
    L.perintah(ctx, 560, 160, 800, "curl localhost/greeting", ramp(l, 0.1, 1.0), t, { size: 42, h: 90 });
    [["PHP", "pasir", 460], ["RUST", "merah", 960], ["GO", "zaitun", 1460]].forEach(([s, w, x], i) => { const u = ramp(l, 0.4 + i * 0.3, 0.6);
      L.balok(ctx, x, 800, 150, 150, 30 + 150 * eout(u), w, { a: clamp(0.25 + u), glow: 24 * u, glowCol: w === "zaitun" ? C.zaitun : w === "pasir" ? C.balokP : C.merah, pancar: u });
      L.t(ctx, s, x, 470, 52, { weight: 800, color: u > 0 ? C.inkG : C.ink2G, align: "center" });
      const h = ramp(l, tHW + 0.2 + i * 0.15, 0.5); if (h > 0) L.t(ctx, '"Hello World"', x, 900 - 40, 34, { mono: true, weight: 600, color: C.ink2G, align: "center" }); });
  };

  S.b2_2 = function (ctx, b, l, t) {
    const tRg = D.at(b, "Route get"), tTeks = D.at(b, "mengembalikan teks"), tJut = D.at(b, "jutaan");
    L.latar(ctx, "terang", t);
    L.judul(ctx, "Laravel PHP", l, 0.05, { y: 220, size: 60, col: C.inkT, kecil: "// contoh dari dokumentasi Laravel" });
    const p = L.pop(l, 0.2); ctx.save(); ctx.globalAlpha *= p.a;
    L.panelKode(ctx, 230, 300, 1300, PHP, { size: 50, hl: { 1: ramp(l, tRg - 0.2, 0.4) * (1 - ramp(l, tTeks - 0.3, 0.3)), 2: ramp(l, tTeks - 0.2, 0.4) }, aksen: C.balokP3 }); ctx.restore();
    L.cetak(ctx, "JUTAAN PROGRAMMER", 1400, 690, 1450, 800, { a: ramp(l, tJut - 0.2, 0.5), col: C.ink2T, txt: C.inkT, size: 34 });
  };

  S.b2_3 = function (ctx, b, l, t) {
    const tRg = D.at(b, "route titik get"), tAs = D.at(b, "async"), tTip = D.at(b, "tipe"), tUs = D.at(b, "misalnya User");
    L.latar(ctx, "terang", t);
    L.judul(ctx, "Laravel Rust", l, 0.05, { y: 220, size: 60, col: C.inkT, kecil: "// src/routes/web.rs" });
    const p = L.pop(l, 0.2);
    L.foto(ctx, "blog_rust_kode_route", 130, 300, 1660, { src: [40, 380, 1460, 225], a: p.a, sp: p.sp, sumber: "laravel.com/blog, Introducing Laravel Rust",
      sorot: [{ x: 200, y: 438, w: 150, h: 52, a: ramp(l, tRg - 0.2, 0.4) }, { x: 560, y: 438, w: 130, h: 52, a: ramp(l, tAs - 0.1, 0.4) }, { x: 620, y: 542, w: 95, h: 52, a: ramp(l, tAs + 0.2, 0.4) },
        { x: 820, y: 542, w: 90, h: 52, a: ramp(l, tUs - 0.1, 0.4), col: "#6A3FB0" }] });
    L.lencana(ctx, "async", 1360, 760, C.merah, l, tAs, { rot: -0.04, size: 44 });
    L.lencana(ctx, "tipe: User", 1620, 760, "#6A3FB0", l, tTip, { rot: 0.04, size: 44 });
  };

  S.b2_4 = function (ctx, b, l, t) {
    const tRg = D.at(b, "route titik Get"), tReq = D.at(b, "menerima request"), tRes = D.at(b, "mengembalikan response"), tGaya = D.at(b, "Gaya Go");
    L.latar(ctx, "terang", t);
    L.judul(ctx, "Laravel Go", l, 0.05, { y: 220, size: 60, col: C.inkT, kecil: "// routes/web.go", aksen: C.zaitun2 });
    const p = L.pop(l, 0.2), sh = 1;
    L.foto(ctx, "blog_go_kode_route", 130, 290, 1660 * sh, { src: [40, 640, 1460, 220], a: p.a, sp: p.sp, sumber: "laravel.com/blog, Introducing Laravel Go",
      sorot: [{ x: 200, y: 696, w: 150, h: 54, a: ramp(l, tRg - 0.2, 0.4), col: C.zaitun2 }, { x: 560, y: 696, w: 310, h: 54, a: ramp(l, tReq - 0.2, 0.4), col: C.zaitun2 }, { x: 875, y: 696, w: 230, h: 54, a: ramp(l, tRes - 0.2, 0.4), col: C.zaitun2 }] });
    const u = ramp(l, tGaya - 0.1, 0.8); if (u > 0) { ctx.save(); ctx.globalAlpha *= u;
      L.t(ctx, "panjang satu route Hello World (karakter)", 230, 600, 34, { mono: true, weight: 600, color: C.ink2T });
      [["PHP", 62, C.balokP2], ["Rust", 47, C.merah], ["Go", 91, C.zaitun]].forEach(([s, n, col], i) => { const y = 620 + i * 66; L.t(ctx, s, 230, y + 40, 38, { weight: 700, color: C.inkT });
        ctx.fillStyle = col; ctx.fillRect(360, y + 6, 12 * n * eout(ramp(l, tGaya + i * 0.15, 0.7)), 44); L.t(ctx, String(n), 380 + 12 * n * eout(ramp(l, tGaya + i * 0.15, 0.7)), y + 42, 36, { mono: true, weight: 700, color: C.inkT }); });
      ctx.restore(); }
  };

  S.b2_5 = function (ctx, b, l, t) {
    const tInt = D.at(b, "interpreter PHP"), tComp = D.at(b, "diterjemahkan"), tMes = D.at(b, "bahasa mesin");
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Perbedaan yang tidak terlihat di layar", l, 0.1, { y: 210, size: 56 });
    // jalur atas: PHP -> interpreter (dibaca saat berjalan)
    const a1 = ramp(l, tInt - 0.4, 0.6); ctx.save(); ctx.globalAlpha *= a1;
    L.balok(ctx, 330, 470, 80, 80, 90, "terang", { garisCol: "rgba(0,0,0,0.2)" }); L.t(ctx, ".php", 330, 520, 32, { mono: true, weight: 700, color: C.ink2G, align: "center" });
    L.balok(ctx, 900, 480, 140, 140, 120, "pasir", { pancar: 1 }); L.t(ctx, "INTERPRETER", 900, 530, 32, { mono: true, weight: 700, color: C.balokP, align: "center" });
    ctx.save(); ctx.beginPath(); ctx.rect(400, 330, 1400, 120); ctx.clip(); L.lajur(ctx, 420, 400, 780, 1, 2, t, { warna: "terang", seed: 2 }); L.lajur(ctx, 1040, 400, 1780, 1, 2, t * 0.7, { warna: "pasir", seed: 9 }); ctx.restore();
    L.t(ctx, "dibaca dan dijalankan saat aplikasi berjalan", 1080, 360, 32, { weight: 600, color: C.ink2G }); ctx.restore();
    // jalur bawah: Rust/Go -> compiler -> bahasa mesin
    const a2 = ramp(l, tComp - 0.4, 0.6); ctx.save(); ctx.globalAlpha *= a2;
    L.balok(ctx, 300, 800, 70, 70, 80, "merah", {}); L.balok(ctx, 400, 830, 70, 70, 80, "zaitun", {}); L.t(ctx, ".rs  .go", 350, 880, 32, { mono: true, weight: 700, color: C.ink2G, align: "center" });
    L.balok(ctx, 820, 820, 150, 150, 140, "gelap", { glow: 24, glowCol: C.merah, garisCol: "rgba(255,45,32,0.6)" }); L.t(ctx, "COMPILER", 820, 875, 32, { mono: true, weight: 700, color: C.merah, align: "center" });
    const um = ramp(l, tMes - 0.3, 0.7); if (um > 0) { L.balok(ctx, 1360, 820, 150, 150, 120 * eout(um), "terang", { garisCol: "rgba(0,0,0,0.2)" });
      const rr = D.rng(4); ctx.save(); ctx.globalAlpha *= um; for (let i = 0; i < 4; i++) { let s = ""; for (let j = 0; j < 8; j++) s += rr() > 0.5 ? "1" : "0"; L.t(ctx, s, 1560, 610 + i * 44, 34, { mono: true, weight: 600, color: C.inkG }); } ctx.restore();
      L.t(ctx, "bahasa mesin, siap dijalankan", 1360, 880, 32, { weight: 600, color: C.ink2G, align: "center" }); }
    ctx.save(); ctx.globalAlpha *= 0.9; L.t(ctx, "→", 580, 760, 70, { weight: 700, color: C.ink2G, align: "center" }); if (um > 0) L.t(ctx, "→", 1090, 760, 70, { weight: 700, color: C.ink2G, align: "center" }); ctx.restore();
    ctx.restore();
  };

  S.b2_6 = function (ctx, b, l, t) {
    const tCer = D.at(b, "cerewet"), tSiapa = D.at(b, "siapa yang"), tLupa = D.at(b, "Kalau itu lupa"), tTid = D.at(b, "tidak akan");
    L.latar(ctx, "terang", t);
    const p = L.pop(l, tCer - 0.2);
    L.foto(ctx, "blog_rust_otorisasi", 130, 160, 1500, { src: [0, 20, 1544, 150], a: p.a, sp: p.sp, sorot: [{ x: 115, y: 40, w: 1360, h: 108, a: ramp(l, tSiapa - 0.3, 0.5) }] });
    const q = L.pop(l, tSiapa - 0.5), cr = ramp(l, tLupa - 0.1, 0.6);
    const f = L.foto(ctx, "blog_rust_kode_storepost", 130, 400, 1100, { src: [30, 350, 1320, 400], a: q.a, sp: q.sp, sumber: "laravel.com/blog, Introducing Laravel Rust",
      sorot: [{ x: 100, y: 402, w: 430, h: 54, a: ramp(l, tSiapa, 0.4) * (1 - cr) }] });
    if (f && cr > 0) { const sx = f.w / 1320, y = f.y + (430 - 350) * sx; ctx.save(); ctx.strokeStyle = C.merah; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(f.x + 70 * sx, y); ctx.lineTo(f.x + (70 + 470 * cr) * sx, y); ctx.stroke(); ctx.restore(); }
    L.lencana(ctx, "TIDAK BISA", 1540, 560, C.merah, l, tTid, { rot: -0.06, size: 52, isi: true });
    L.lencana(ctx, "DIKOMPILASI", 1540, 680, C.merah, l, tTid + 0.25, { rot: -0.06, size: 52, isi: true });
  };

  S.b2_7 = function (ctx, b, l, t) {
    const tMen = D.at(b, "Mengapa"), tSim = D.at(b, "Simpan dulu"), tKem = D.at(b, "kembali");
    L.latar(ctx, "gelap", t);
    L.t(ctx, "PIKIRKAN DULU", 960, 280, 44, { mono: true, weight: 700, color: C.merah, align: "center", ls: 4 });
    const p = L.pop(l, tMen - 0.2); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; L.t(ctx, "Mengapa sebuah framework", 960, 440, 84, { weight: 800, color: C.inkG, align: "center" }); L.t(ctx, "sengaja dibuat secerewet itu?", 960, 550, 84, { weight: 800, color: C.inkG, align: "center" }); ctx.restore(); }
    // cincin waktu berpikir
    const u = clamp((l - tMen) / (D.speechEnd(b) + 3.5 - tMen)); ctx.save(); ctx.strokeStyle = "rgba(238,238,236,0.15)"; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(960, 730, 70, 0, 7); ctx.stroke();
    ctx.strokeStyle = C.merah; ctx.beginPath(); ctx.arc(960, 730, 70, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * u); ctx.stroke(); ctx.restore();
    const sv = ramp(l, tSim, 0.8); if (sv > 0) { L.balok(ctx, lerp(960, 1640, eio(sv)), lerp(780, 300, eio(sv)), 50, 50, 50, "merah", { glow: 20 }); L.t(ctx, "disimpan", 1640, 360, 30, { mono: true, weight: 700, color: C.ink2G, align: "center" }); }
  };

  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
