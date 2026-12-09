/* D18 bab 8 — penutup: jawaban pertanyaan awal (olah, sambungkan, uji), tantangan malam ini (1 materi, 3 kalimat, 1 pertanyaan),
   minggu depan, pikirkan dulu, kalimat penutup, keterbukaan AI + layar akhir 20 detik (bawah kosong untuk elemen YouTube). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d18, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  S.b8_1 = function (ctx, b, l, t) {
    const tAwa = L.at(b, "pertanyaan di awal"), tSim = L.at(b, "hanya disimpan"), t1 = L.at(b, "mengolahnya"), t2 = L.at(b, "menyambungkannya"), t3 = L.at(b, "menguji dirimu");
    L.latar(ctx, t);
    const p = L.pop(l, 0.05);
    L.panel(ctx, 110, 170, 760, 660, { num: "01", title: "VAULT-KU", col: C.or, a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; L.t(ctx, "1.284", 490, 440, 150, { weight: 800, color: C.or, align: "center" }); L.t(ctx, "catatan tersimpan", 490, 510, 38, { weight: 600, color: C.ink2, align: "center" });
      if (l > tSim) L.stempel(ctx, "HANYA\nDISIMPAN?", 490, 680, C.re, clamp((l - tSim) / 0.4), { size: 44 }); ctx.restore(); }
    [[t1, "olah", C.cy], [t2, "sambungkan", C.pu], [t3, "uji", C.gr]].forEach(([t0, s, col], i) => { const q = L.pop(l, t0 - 0.2); if (q.a <= 0) return;
      L.panel(ctx, 940, 170 + i * 230, 870, 200, { num: String(i + 1), title: "catatan bekerja kalau ...", col, a: q.a, sp: q.sp, act: true });
      ctx.save(); ctx.globalAlpha *= q.a; L.t(ctx, s, 1375, 330 + i * 230, 64, { weight: 800, color: col, align: "center" }); ctx.restore(); });
    if (l < tAwa + 1.2) L.pil(ctx, "kembali ke pertanyaan awal", 1375, 480, 36, C.ye, { align: "center", a: ramp(l, tAwa - 0.3, 0.3) * (1 - ramp(l, t1 - 0.6, 0.3)) });
  };

  S.b8_2 = function (ctx, b, l, t) {
    const tMal = L.at(b, "malam ini"), tSat = L.at(b, "satu materi"), tTig = L.at(b, "tiga kalimat"), tPer = L.at(b, "satu pertanyaan uji");
    L.latar(ctx, t);
    L.judul(ctx, "Tantangan MALAM INI", l, tMal - 0.3, { y: 230, size: 68, col: C.ye });
    [[tSat, "1", "materi hari ini", C.or], [tTig, "3", "kalimat dengan kata sendiri", C.cy], [tPer, "1", "pertanyaan uji", C.gr]].forEach(([t0, n, s, col], i) => { const p = L.pop(l, t0 - 0.2); if (p.a <= 0) return; const x = 110 + i * 580;
      L.panel(ctx, x, 320, 540, 460, { num: String(i + 1), title: ["pilih", "tulis ulang", "tulis"][i], col, a: p.a, sp: p.sp });
      ctx.save(); ctx.globalAlpha *= p.a; L.t(ctx, n, x + 270, 590, 200, { weight: 800, color: col, align: "center" }); L.para(ctx, s, x + 40, 680, 38, 470, { weight: 700, color: C.ink, sans: true }); ctx.restore(); });
  };

  S.b8_3 = function (ctx, b, l, t) {
    const tMin = L.at(b, "Minggu depan"), tTan = L.at(b, "tanpa melihat"), tBis = L.at(b, "bisa menjawabnya"), tBek = L.at(b, "mulai bekerja");
    L.latar(ctx, t);
    const p = L.pop(l, tMin - 0.3);
    L.panel(ctx, 110, 170, 900, 660, { num: "📅", title: "kalender", col: C.pu, a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; const u = ramp(l, tMin, 1.2);
      for (let i = 0; i < 14; i++) { const x = 170 + (i % 7) * 115, y = 330 + Math.floor(i / 7) * 160, on = i === 2 || (i === 9 && u >= 1), pass = i > 2 && i / 9 <= u + 0.25;
        ctx.fillStyle = on ? D.hexA(C.ye, 0.3) : pass ? C.p3 : C.p2; L.rr(ctx, x, y, 100, 130, 6); ctx.fill(); if (on) { ctx.strokeStyle = C.ye; ctx.lineWidth = 3; ctx.stroke(); }
        L.t(ctx, String(7 + i), x + 50, y + 80, 44, { weight: 800, color: on ? C.ye : C.ink2, align: "center" }); }
      L.t(ctx, "hari ini", 270, 660, 28, { weight: 700, color: C.ye, align: "center" }); if (u >= 1) L.t(ctx, "+7 hari", 445, 820, 28, { weight: 700, color: C.ye, align: "center" }); ctx.restore(); }
    const pk = L.pop(l, tTan - 0.3);
    if (pk.a > 0) { const fl = ramp(l, tBis - 0.2, 0.5); L.panel(ctx, 1080, 170, 730, 660, { num: "?", title: "pertanyaan uji", col: C.gr, a: pk.a, sp: pk.sp, act: fl >= 1 });
      ctx.save(); ctx.globalAlpha *= pk.a; L.para(ctx, "Apa yang terjadi kalau aku menghapus data pelanggan yang masih punya transaksi?", 1130, 330, 36, 640, { weight: 700, color: C.ink, sans: true });
      L.pil(ctx, "tanpa melihat catatan", 1445, 560, 30, C.ye, { align: "center" }); if (fl > 0) L.t(ctx, "✓", 1445, 760, 150, { weight: 800, color: C.gr, align: "center", a: fl }); ctx.restore(); }
    if (l > tBek - 0.3) L.pil(ctx, "second brain-mu mulai bekerja", 960, 900, 40, C.gr, { align: "center", isi: true, a: ramp(l, tBek - 0.3, 0.3) });
  };

  S.b8_4 = function (ctx, b, l, t) {
    const tPik = L.at(b, "Pikirkan dulu"), tBer = L.at(b, "berapa banyak");
    L.latar(ctx, t);
    L.pikir(ctx, l, tPik - 0.1, { y: 220, detik: 4.5, mulai: 0.4 });
    const p = L.pop(l, tBer - 0.4);
    if (p.a > 0) { L.panel(ctx, 160, 320, 760, 460, { num: "#", title: "tersimpan", col: C.or, a: p.a, sp: p.sp }); L.panel(ctx, 1000, 320, 760, 460, { num: "#", title: "ditulis sendiri", col: C.cy, a: p.a, sp: p.sp, act: true });
      ctx.save(); ctx.globalAlpha *= p.a; L.t(ctx, "1.284", 540, 630, 150, { weight: 800, color: C.or, align: "center" }); L.t(ctx, "?", 1380, 640, 180, { weight: 800, color: C.cy, align: "center" }); ctx.restore(); }
  };

  S.b8_5 = function (ctx, b, l, t) {
    const tBuk = L.at(b, "bukanlah pengganti"), tLat = L.at(b, "tempat latihan"), tSam = L.at(b, "Sampai jumpa");
    L.latar(ctx, t);
    L.graf(ctx, [110, 140, 1700, 720], t, { u: ramp(l, 0, 3), label: false, n: 30, seed: 18, a: 0.55 + 0.45 * ramp(l, tLat, 0.6) });
    const u1 = ramp(l, tBuk - 0.6, 0.5), u2 = ramp(l, tLat - 0.4, 0.5);
    if (u1 > 0) { ctx.save(); ctx.globalAlpha *= u1; ctx.fillStyle = "rgba(16,15,15,0.9)"; L.rr(ctx, 260, 330, 1400, 340, 10); ctx.fill(); ctx.strokeStyle = C.or; ctx.lineWidth = 3; ctx.stroke();
      L.t(ctx, "Otak kedua bukan pengganti otak pertamamu.", 960, 450, 50, { weight: 800, color: C.ink, align: "center", sans: true, fit: 1320 });
      L.t(ctx, "Ia tempat latihan bagi otak pertamamu.", 960, 560, 50, { weight: 800, color: C.or, align: "center", sans: true, fit: 1320, a: u2 }); ctx.restore(); }
    if (l > tSam) L.pil(ctx, "I Teach Software Engineering", 960, 800, 34, C.ink3, { align: "center", a: ramp(l, tSam, 0.4) });
  };

  // keterbukaan AI + layar akhir (bagian bawah 20 detik terakhir kosong untuk elemen layar akhir YouTube)
  S.b8_99 = function (ctx, b, l, t) {
    L.latar(ctx, t);
    const a = ramp(l, 0.1, 0.6);
    ctx.save(); ctx.globalAlpha *= a;
    L.t(ctx, "Keterbukaan", 960, 150, 40, { weight: 800, color: C.or, align: "center" });
    L.para(ctx, "Naskah disusun dengan bantuan AI (Claude buatan Anthropic), lalu diperiksa faktanya dan disunting manusia. Narasi: suara sintetis ElevenLabs. Animasi digambar dengan kode.", 260, 215, 30, 1400, { weight: 600, color: C.ink2, sans: true });
    L.t(ctx, "Sumber: Henkel 2014 · Storm & Stone 2015 · Roediger & Karpicke 2006 · Tietze 2014 · Kosmyna dkk. 2025 (preprint) · obsidian.md · notion.com", 960, 380, 24, { weight: 500, color: C.ink3, align: "center", fit: 1700 });
    L.t(ctx, "Raka adalah tokoh rekaan. Harga dan fitur aplikasi per 9 Desember 2026.", 960, 425, 24, { weight: 500, color: C.ink3, align: "center" });
    ctx.restore();
  };

  L.reg(8, S);
})(typeof window !== "undefined" ? window : globalThis);
