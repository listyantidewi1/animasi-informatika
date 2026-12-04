/* D14 bab 6 — Jadi, apa artinya bagimu?: surat "Laravel PHP is not going anywhere" (tangkapan asli), konsep yang ikut pindah,
   Rust atau Go (data build lokal dari halaman benchmark, survei Stack Overflow), kemampuan memeriksa kode, ajakan berkomentar. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d14, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {}, SS = "laravel.com/blog, A letter to the Laravel community";

  S.b6_1 = function (ctx, b, l, t) {
    const tJel = D.at(b, "dengan jelas"), tMan = D.at(b, "ke mana-mana"), tMin = D.at(b, "Rilis mingguannya"), tBer = D.at(b, "bersamaan");
    L.latar(ctx, "terang", t);
    L.judul(ctx, "Apakah PHP akan ditinggalkan?", l, 0.05, { y: 200, size: 56, col: C.inkT });
    const p1 = L.pop(l, tJel - 0.4), p2 = L.pop(l, tMin - 0.4);
    L.foto(ctx, "surat_php", 300, 260, 1320, { src: [0, 0, 1544, 191], a: p1.a, sp: p1.sp, sorot: [{ x: 455, y: 44, w: 510, h: 50, a: ramp(l, tMan - 0.6, 0.4) }] });
    L.foto(ctx, "surat_mingguan", 300, 480, 1320, { src: [0, 0, 1544, 356], a: p2.a, sp: p2.sp, sorot: [{ x: 125, y: 99, w: 455, h: 50, a: ramp(l, tMin, 0.4) }, { x: 230, y: 209, w: 690, h: 50, a: ramp(l, tBer - 0.4, 0.4) }], sumber: SS, sumberA: p1.a });
  };

  S.b6_2 = function (ctx, b, l, t) {
    const tJut = D.at(b, "Jutaan aplikasi"), tLow = D.at(b, "lowongan kerja"), tBua = D.at(b, "membuang waktu");
    L.latar(ctx, "gelap", t);
    // kota balok: PHP di bawah, lapisan merah Laravel di atas
    const rr = D.rng(11); for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) { const x = 330 + c * 150 - r * 60, y = 520 + r * 70 + c * 0, h = 30 + rr() * 90, u = ramp(l, tJut - 0.3 + (r + c) * 0.04, 0.5);
      if (u <= 0) continue; L.balok(ctx, x, y, 44, 44, h * eout(u), "pasir", { garis: false }); L.balok(ctx, x, y - h * eout(u), 44, 44, 10 * u, "merah", { garis: false }); }
    L.t(ctx, "aplikasi Laravel PHP hari ini", 130, 220, 40, { weight: 700, color: C.ink2G });
    const p = L.pop(l, tLow - 0.2); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = C.hitam2; ctx.fillRect(1240, 250, 560, 130); ctx.strokeStyle = C.zaitun; ctx.lineWidth = 3; ctx.strokeRect(1240, 250, 560, 130);
      L.t(ctx, "lowongan Laravel", 1270, 305, 40, { weight: 800, color: C.inkG }); L.t(ctx, "di Indonesia: masih banyak", 1270, 355, 34, { weight: 600, color: C.ink2G }); ctx.restore(); }
    const k = L.pop(l, tBua - 0.6); if (k.a > 0) { ctx.save(); ctx.globalAlpha *= k.a; ctx.fillStyle = C.merah; ctx.fillRect(560, 400, 800, 110); L.t(ctx, "tidak membuang waktu ✓", 960, 474, 56, { weight: 800, color: "#fff", align: "center" }); ctx.restore(); }
  };

  S.b6_3 = function (ctx, b, l, t) {
    const tPin = D.at(b, "kini ikut"), tTer = D.at(b, "tidak terikat");
    L.latar(ctx, "gelap", t);
    const cols = [["PHP", "pasir", 460], ["RUST", "merah", 960], ["GO", "zaitun", 1460]], kons = ["route", "model", "validasi", "queue"];
    cols.forEach(([s, w, x], ci) => { L.balok(ctx, x, 860, 220, 220, 40, w, { a: ci === 0 ? 1 : ramp(l, tPin - 0.3, 0.5) }); L.t(ctx, s, x, 300, 50, { weight: 800, color: C.inkG, align: "center", a: 1 }); });
    kons.forEach((k, i) => { cols.forEach(([s, w, x], ci) => { const u = ci === 0 ? ramp(l, 0.1 + i * 0.15, 0.4) : ramp(l, tPin - 0.2 + i * 0.15 + ci * 0.1, 0.6); if (u <= 0) return;
      const sx = ci === 0 ? x : lerp(460, x, eio(u)), y = 400 + i * 100; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.fillStyle = C.hitam2; ctx.fillRect(sx - 140, y, 280, 70); ctx.strokeStyle = ci === 0 ? C.balokP : ci === 1 ? C.merah : C.zaitun; ctx.lineWidth = 3; ctx.strokeRect(sx - 140, y, 280, 70);
      L.t(ctx, k, sx, y + 48, 36, { mono: true, weight: 700, color: C.inkG, align: "center" }); ctx.restore(); }); });
    const q = L.pop(l, tTer - 0.2); if (q.a > 0) { ctx.save(); ctx.globalAlpha *= q.a; L.t(ctx, "ilmu yang tidak terikat pada satu bahasa", 960, 230, 40, { mono: true, weight: 700, color: C.merah, align: "center" }); ctx.restore(); }
  };

  S.b6_4 = function (ctx, b, l, t) {
    const tGo = D.at(b, "Go lebih mudah"), tKom = D.at(b, "kompilasinya cepat"), tLow = D.at(b, "lowongannya");
    L.latar(ctx, "terang", t);
    L.judul(ctx, "Bahasa kedua: Rust atau Go?", l, 0.05, { y: 210, size: 58, col: C.inkT });
    [["lebih mudah dipelajari", tGo], ["kompilasinya cepat", tKom], ["lowongan di Indonesia lebih banyak", tLow]].forEach(([s, t0], i) => { const p = L.pop(l, t0 - 0.1); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a;
      L.balok(ctx, 190, 360 + i * 110, 30, 30, 34, "zaitun", { garis: false }); L.t(ctx, s, 240, 352 + i * 110, 42, { weight: 700, color: C.inkT }); ctx.restore(); });
    L.t(ctx, "Go", 130, 290, 44, { weight: 800, color: C.zaitun2, a: 1 });
    const p = L.pop(l, tKom - 0.2);
    L.foto(ctx, "bench_build", 1000, 300, 800, { src: [0, 1160, 1500, 360], a: p.a, sp: p.sp, sorot: [{ x: 50, y: 1358, w: 760, h: 44, a: ramp(l, tKom + 0.2, 0.4), col: C.zaitun2 }, { x: 50, y: 1454, w: 1290, h: 44, a: ramp(l, tKom + 0.5, 0.4), col: C.inkT }], sumber: "laravel.com/blog, build lokal dari halaman benchmark" });
    if (p.a > 0) L.t(ctx, "build lokal pertama (detik)", 1000, 280, 30, { mono: true, weight: 600, color: C.ink2T });
  };

  S.b6_5 = function (ctx, b, l, t) {
    const tSul = D.at(b, "lebih sulit"), tSur = D.at(b, "survei Stack"), tMem = D.at(b, "cara kerja memori");
    L.latar(ctx, "gelap", t);
    L.t(ctx, "Rust", 130, 240, 60, { weight: 800, color: C.merah });
    // kurva belajar: curam di awal
    const u = ramp(l, tSul - 0.3, 1.0); if (u > 0) { ctx.save(); ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.beginPath(); const N = 40; for (let i = 0; i <= N * u; i++) { const f = i / N, x = 160 + f * 620, y = 800 - 420 * Math.pow(f, 0.45); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      ctx.strokeStyle = C.ink2G; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(160, 360); ctx.lineTo(160, 800); ctx.lineTo(800, 800); ctx.stroke(); ctx.restore();
      L.t(ctx, "awal yang menanjak", 180, 860, 32, { mono: true, weight: 600, color: C.ink2G }); }
    const p = L.pop(l, tSur - 0.2); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(1330, 470); const s = lerp(0.7, 1, p.sp); ctx.scale(s, s);
      L.t(ctx, "67,4%", 0, 0, 170, { mono: true, weight: 800, color: C.merah, align: "center" }); L.t(ctx, "admired · Stack Overflow Developer Survey 2026", 0, 66, 32, { weight: 600, color: C.inkG, align: "center" }); ctx.restore(); }
    const m = ramp(l, tMem - 0.3, 0.6); if (m > 0) { ctx.save(); ctx.globalAlpha *= m; L.balok(ctx, 1160, 840, 70, 70, 70, "merah", {}); L.balok(ctx, 1500, 840, 70, 70, 70, "gelap", {});
      const x = lerp(1180, 1480, (Math.sin(t * 1.5) + 1) / 2); L.balok(ctx, x, 720, 40, 40, 40, "terang", { garis: false }); L.t(ctx, "pemilik memori berpindah", 1330, 900 - 20, 30, { mono: true, weight: 600, color: C.ink2G, align: "center" }); ctx.restore(); }
  };

  S.b6_6 = function (ctx, b, l, t) {
    const tBac = D.at(b, "membaca dan memeriksa"), tAI = D.at(b, "buatan AI"), tBer = D.at(b, "makin berharga");
    L.latar(ctx, "gelap", t);
    const lines = ["#[laravel::input(fills = Post)]", "#[validate(authenticated)]", "pub struct StorePost {", "    pub title: String,", "    pub body: String,", "}"];
    const p = L.pop(l, 0.1); ctx.save(); ctx.globalAlpha *= p.a; const pk = L.panelKode(ctx, 260, 250, 1000, lines, { size: 40, judul: l > tAI - 0.3 ? "kode buatan AI?" : "kode", bayang: "rgba(255,45,32,0.85)" }); ctx.restore();
    const sc = ramp(l, tBac - 0.2, 2.2); if (sc > 0 && sc < 1) { const y = pk.y + 70 + (pk.h - 90) * sc; ctx.fillStyle = "rgba(255,45,32,0.18)"; ctx.fillRect(pk.x, y - 20, pk.w, 40); ctx.fillStyle = C.merah; ctx.fillRect(pk.x, y, pk.w, 3); }
    lines.forEach((_, i) => { const u = ramp(l, tBac + i * 0.35, 0.3); if (u > 0 && pk.baris) L.t(ctx, "✓", pk.x + pk.w + 40, pk.baris(i), 40, { weight: 800, color: C.hijau }); });
    const k = L.pop(l, tBer - 0.4); if (k.a > 0) { ctx.save(); ctx.globalAlpha *= k.a; L.t(ctx, "kemampuan", 1560, 480, 50, { weight: 800, color: C.inkG, align: "center" }); L.t(ctx, "memeriksa kode", 1560, 545, 50, { weight: 800, color: C.merah, align: "center" }); L.t(ctx, "makin berharga", 1560, 610, 50, { weight: 800, color: C.inkG, align: "center" }); ctx.restore(); }
  };

  S.b6_7 = function (ctx, b, l, t) {
    const tTul = D.at(b, "Tulis alasanmu");
    L.latar(ctx, "gelap", t);
    L.t(ctx, "Kamu pilih yang mana dulu?", 960, 230, 70, { weight: 800, color: C.inkG, align: "center" });
    L.perintah(ctx, 200, 340, 720, "laravel new app --rust", ramp(l, 0.3, 1.0), t, { size: 40, h: 90, kursor: false });
    L.perintah(ctx, 1000, 340, 720, "laravel new app --go", ramp(l, 0.9, 1.0), t, { size: 40, h: 90 });
    L.balok(ctx, 560, 800, 160, 160, 170, "merah", { glow: 30, pancar: 1 }); L.balok(ctx, 1360, 800, 160, 160, 170, "zaitun", { glow: 30, glowCol: C.zaitun, pancar: 1 });
    const p = L.pop(l, tTul - 0.2); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 20); ctx.fillStyle = C.pasir; ctx.fillRect(660, 520, 600, 96); L.t(ctx, "💬  tulis alasanmu di komentar", 960, 582, 38, { weight: 700, color: C.inkT, align: "center" }); ctx.restore(); }
  };

  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
