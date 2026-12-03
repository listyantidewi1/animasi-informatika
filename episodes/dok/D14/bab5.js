/* D14 bab 5 — Dua bulan bersama agen AI: surat Taylor untuk komunitas (tangkapan asli), pertanyaan 2027, dua bulan + kurasi,
   jawaban pertanyaan "mengapa cerewet", compiler sebagai penjaga kode buatan agen, agent skills, alasan memilih Rust dan Go, pendapat yang berbeda. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d14, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {}, SS = "laravel.com/blog, A letter to the Laravel community", SG = "laravel.com/blog, Introducing Laravel Go";

  S.b5_1 = function (ctx, b, l, t) {
    const tJaw = D.at(b, "Jawabannya"), tSur = D.at(b, "surat");
    L.latar(ctx, "terang", t);
    const q = L.pop(l, 0.05); if (q.a > 0) { ctx.save(); ctx.globalAlpha *= q.a * (1 - 0.5 * ramp(l, tJaw, 0.5)); L.t(ctx, "Kalau PHP masih bisa dibuat cepat,", 960, 220, 56, { weight: 800, color: C.inkT, align: "center" }); L.t(ctx, "mengapa membangun Laravel dalam bahasa lain?", 960, 290, 56, { weight: 800, color: C.merah, align: "center", fit: 1640 }); ctx.restore(); }
    const p = L.pop(l, tJaw - 0.3);
    L.foto(ctx, "surat_judul", 360, 380, 1200, { src: [100, 100, 1300, 420], a: p.a, sp: p.sp, sorot: [{ x: 150, y: 175, w: 720, h: 80, a: ramp(l, tSur + 0.5, 0.4) }], sumber: SS + ", 1 Des 2026" });
  };

  S.b5_2 = function (ctx, b, l, t) {
    const tMan = D.at(b, "Kalau manusia"), tBer = D.at(b, "Berapa banyak"), t27 = D.at(b, "dua ribu dua puluh tujuh");
    L.latar(ctx, "terang", t);
    L.judul(ctx, "Pertanyaan yang jujur", l, 0.05, { y: 220, size: 58, col: C.inkT, kecil: "// dari surat Taylor" });
    const p = L.pop(l, 0.2);
    L.foto(ctx, "surat_pertanyaan", 130, 290, 1660, { src: [0, 0, 1544, 301], a: p.a, sp: p.sp, sumber: SS,
      sorot: [{ x: 40, y: 43, w: 1440, h: 50, a: ramp(l, tMan - 0.2, 0.4) * (1 - ramp(l, tBer - 0.3, 0.3)) }, { x: 40, y: 99, w: 680, h: 50, a: ramp(l, tMan, 0.4) * (1 - ramp(l, tBer - 0.3, 0.3)) }, { x: 350, y: 153, w: 1065, h: 50, a: ramp(l, tBer - 0.2, 0.4) }, { x: 40, y: 209, w: 200, h: 50, a: ramp(l, tBer, 0.4) }] });
    L.angkaBesar(ctx, "2027 → PHP?", 960, 820, 110, C.merah, l, t27 + 0.2);
  };

  S.b5_3 = function (ctx, b, l, t) {
    const tDua = D.at(b, "dua bulan"), tAg = D.at(b, "agen AI"), tTeg = D.at(b, "menegaskan"), tSen = D.at(b, "rapikan sendiri");
    L.latar(ctx, "terang", t);
    const p1 = L.pop(l, tDua - 0.4), p2 = L.pop(l, tTeg - 0.3);
    L.foto(ctx, "surat_dua_bulan", 130, 170, 1100, { src: [0, 0, 1544, 246], a: p1.a, sp: p1.sp, sorot: [{ x: 1130, y: 98, w: 335, h: 50, a: ramp(l, tDua, 0.4) }, { x: 40, y: 155, w: 425, h: 50, a: ramp(l, tDua + 0.3, 0.4) }] });
    L.foto(ctx, "surat_kurasi", 130, 520, 1100, { src: [0, 0, 1544, 301], a: p2.a, sp: p2.sp, sorot: [{ x: 295, y: 155, w: 530, h: 50, a: ramp(l, tSen - 0.4, 0.4) }], sumber: SS, sumberA: Math.max(p1.a, p2.a) });
    // agen AI di cloud: kubus kecil yang bekerja
    const a = ramp(l, tAg - 0.3, 0.6); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; L.t(ctx, "agen AI di cloud", 1520, 250, 34, { mono: true, weight: 700, color: C.ink2T, align: "center" });
      for (let i = 0; i < 12; i++) { const c = i % 4, r = Math.floor(i / 4), bob = Math.sin(t * 3 + i) * 6; L.balok(ctx, 1370 + c * 100 - r * 50, 420 + r * 60 + bob, 34, 34, 34, i % 3 ? "gelap" : "merah", { garis: false }); }
      ctx.restore(); }
    const k = ramp(l, tTeg - 0.1, 0.6); if (k > 0) { ctx.save(); ctx.globalAlpha *= k; L.balok(ctx, 1520, 840, 90, 90, 90, "merah", { glow: 20 }); L.t(ctx, "diperiksa manusia", 1520, 640, 34, { mono: true, weight: 700, color: C.merah, align: "center" }); ctx.restore(); }
  };

  S.b5_4 = function (ctx, b, l, t) {
    const tMen = D.at(b, "Mengapa"), tKar = D.at(b, "Karena"), tAI = D.at(b, "oleh AI");
    L.latar(ctx, "gelap", t);
    // balok "disimpan" dari bab 2 kembali ke tengah
    const r = ramp(l, 0.1, 0.9); L.balok(ctx, lerp(1640, 960, eio(r)), lerp(300, 820, eio(r)), 50 + 40 * r, 50 + 40 * r, 50 + 60 * r, "merah", { glow: 30 });
    const q = L.pop(l, tMen - 0.2); if (q.a > 0) { ctx.save(); ctx.globalAlpha *= q.a * (1 - 0.6 * ramp(l, tKar, 0.4)); L.t(ctx, "Mengapa framework-nya sengaja dibuat cerewet?", 960, 280, 60, { weight: 800, color: C.inkG, align: "center", fit: 1640 }); ctx.restore(); }
    const k = L.pop(l, tKar - 0.1); if (k.a > 0) { ctx.save(); ctx.globalAlpha *= k.a; L.t(ctx, "Karena sebagian besar kode", 960, 430, 76, { weight: 800, color: C.inkG, align: "center" });
      L.t(ctx, "akan ditulis oleh AI.", 960, 530, 76, { weight: 800, color: l > tAI - 0.2 ? C.merah : C.inkG, align: "center" }); ctx.restore(); }
  };

  S.b5_5 = function (ctx, b, l, t) {
    const tSal = D.at(b, "bisa salah"), tTang = D.at(b, "menangkap"), tSk = D.at(b, "agent skills");
    L.latar(ctx, "gelap", t);
    const f1 = 1 - 0.55 * ramp(l, tSk - 0.6, 0.5), yy = 560 - 160 * ramp(l, tSk - 0.6, 0.5);
    ctx.save(); ctx.globalAlpha *= f1;
    L.balok(ctx, 340, yy, 120, 120, 110, "terang", { garisCol: "rgba(0,0,0,0.2)" }); L.t(ctx, "AGEN AI", 340, yy + 60, 32, { mono: true, weight: 700, color: C.inkG, align: "center" });
    L.balok(ctx, 960, yy, 150, 150, 160, "merah", { glow: 30 }); L.t(ctx, "COMPILER", 960, yy + 60, 32, { mono: true, weight: 700, color: C.merah, align: "center" });
    L.balok(ctx, 1560, yy, 120, 120, 110, "zaitun", {}); L.t(ctx, "APLIKASI", 1560, yy + 60, 32, { mono: true, weight: 700, color: C.inkG, align: "center" });
    const run = ramp(l, tSal - 0.3, 0.5); if (run > 0) for (let i = 0; i < 9; i++) { const f = (t * 0.35 + i / 9) % 1, bad = i % 3 === 1; let x, y0 = yy - 70;
      if (bad) { x = f < 0.5 ? lerp(420, 860, f / 0.5) : lerp(860, 700, (f - 0.5) / 0.5); } else x = lerp(420, 1480, f);
      if (!bad && x > 860 && x < 1060) continue; L.balok(ctx, x, y0, 16, 16, 20, bad && f > 0.5 && l > tTang - 0.2 ? "merah" : "terang", { garis: false, a: run });
      if (bad && f > 0.5 && l > tTang - 0.2) L.t(ctx, "✗", x, y0 - 40, 34, { weight: 800, color: C.merah, align: "center" }); }
    ctx.restore();
    const p = L.pop(l, tSk - 0.3); L.foto(ctx, "blog_go_agentskills", 260, 560, 1400, { src: [0, 0, 1544, 301], a: p.a, sp: p.sp, sorot: [{ x: 930, y: 154, w: 475, h: 50, a: ramp(l, tSk + 0.2, 0.4) }, { x: 40, y: 208, w: 995, h: 50, a: ramp(l, tSk + 0.4, 0.4) }], sumber: SG });
  };

  S.b5_6 = function (ctx, b, l, t) {
    const tCep = D.at(b, "sangat cepat"), tTip = D.at(b, "tipe datanya"), tKom = D.at(b, "dikompilasi"), tZam = D.at(b, "zaman AI");
    L.latar(ctx, "terang", t);
    const p = L.pop(l, 0.05);
    L.foto(ctx, "blog_go_alasan", 130, 180, 1660, { src: [0, 0, 1544, 301], a: p.a, sp: p.sp, sumber: SG, sorot: [{ x: 240, y: 97, w: 835, h: 50, a: ramp(l, tCep - 0.3, 0.4) }, { x: 1065, y: 97, w: 240, h: 50, a: ramp(l, tZam - 0.3, 0.4) }] });
    [["CEPAT", tCep, "merah"], ["TIPE KETAT", tTip, "gelap"], ["DIKOMPILASI", tKom, "zaitun"]].forEach(([s, t0, w], i) => { const u = ramp(l, t0 - 0.15, 0.5), x = 520 + i * 440;
      L.balok(ctx, x, 820, 100, 100, 30 + 70 * eout(u), w, { a: clamp(0.2 + u) }); if (u > 0) L.t(ctx, s, x, 600, 44, { weight: 800, color: C.inkT, align: "center" }); });
  };

  S.b5_7 = function (ctx, b, l, t) {
    const tPus = D.at(b, "Sebagian programmer"), tUnt = D.at(b, "untuk apa");
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Tidak semua orang setuju", l, 0.05, { y: 220, size: 60, kecil: "// ringkasan pendapat di Hacker News" });
    L.gelembung(ctx, "Programmer Go: lebih suka pustaka kecil daripada framework besar.", 200, 340, 900, l, tPus - 0.2, { size: 44, col: C.zaitun });
    L.gelembung(ctx, "Kalau AI bisa menulis semua kode, untuk apa kita masih memakai framework?", 820, 600, 900, l, tUnt - 1.2, { size: 44, col: C.merah });
  };

  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
