/* D18 bab 5 — rutinitas: 10 menit harian (maks 3 catatan cepat diolah), tinjauan mingguan 30 menit (inbox, pertanyaan uji,
   halaman proyek, tiga kalimat), tangga tinjauan Ango (dari D16), jeda pikirkan dulu, jawabannya langkah 2. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d18, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  L.jam = function (ctx, x, y, s, sisa, col, o = {}) { const mm = Math.floor(sisa / 60), ss = Math.floor(sisa % 60);
    L.t(ctx, String(mm).padStart(2, "0") + ":" + String(ss).padStart(2, "0"), x, y, s, { weight: 800, color: col, align: o.align || "center" }); };
  // empat slot mingguan: o.on (indeks aktif), o.a per slot via n
  L.SLOT = [["1", "kosongkan inbox", C.ye], ["2", "jawab pertanyaan uji", C.gr], ["3", "perbarui halaman proyek", C.or], ["4", "tulis tiga kalimat", C.cy]];
  L.slot4 = function (ctx, x, y, w, l, o = {}) { const n = o.n == null ? 4 : o.n; L.SLOT.forEach(([k, s, col], i) => { const u = clamp(n - i); if (u <= 0) return; const on = o.on === i, yy = y + i * 120;
      ctx.save(); ctx.globalAlpha *= u * (o.on != null && !on ? 0.4 : 1); ctx.fillStyle = on ? D.hexA(col, 0.2) : C.p2; L.rr(ctx, x, yy, w, 100, 6); ctx.fill(); if (on) { ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke(); }
      ctx.fillStyle = col; L.rr(ctx, x + 16, yy + 20, 60, 60, 4); ctx.fill(); L.t(ctx, k, x + 46, yy + 64, 38, { weight: 800, color: C.bg, align: "center" });
      L.t(ctx, s, x + 100, yy + 64, 38, { weight: 800, color: on ? col : C.ink, fit: w - 130 }); ctx.restore(); }); };

  S.b5_1 = function (ctx, b, l, t) {
    const tRut = L.at(b, "rutinitasnya"), tRin = L.at(b, "paling ringan"), tSep = L.at(b, "sepuluh menit");
    L.latar(ctx, t);
    L.judul(ctx, "Alur butuh rutinitas", l, tRut - 0.5, { y: 230, size: 64 });
    const p = L.pop(l, tSep - 0.4);
    if (p.a > 0) { L.panel(ctx, 560, 320, 800, 460, { num: "01", title: "HARIAN", right: "paling ringan", col: C.cy, a: p.a, sp: p.sp, act: true });
      ctx.save(); ctx.globalAlpha *= p.a; L.jam(ctx, 960, 620, 180, 600, C.cy); L.t(ctx, "setiap hari", 960, 710, 40, { weight: 600, color: C.ink2, align: "center" }); ctx.restore(); }
  };

  S.b5_2 = function (ctx, b, l, t) {
    const tTid = L.at(b, "Sebelum tidur"), tDai = L.at(b, "daily note"), tTig = L.at(b, "paling banyak tiga"), tOla = L.at(b, "mengolahnya"), tSis = L.at(b, "Sisanya");
    L.latar(ctx, t);
    const pw = L.pop(l, tDai - 0.4);
    const ck = i => ramp(l, tTig + 0.3 + i * 0.5, 0.3);
    L.catatan(ctx, 110, 170, 1060, 660, "2026-12-09.md  (daily note)", [["# Rabu, 9 Desember", C.ye, -1, 0, { w: 800 }], ["", 0, 0, 0, { gap: 10 }],
      ["[ ] FK = kolom yg nunjuk ke PK??", C.ink, -1, 0], ["[ ] tanya: hapus data pelanggan", C.ink, -1, 0], ["[ ] JOIN vs subquery?", C.ink, -1, 0], ["[ ] link video normalisasi", C.ink3, -1, 0], ["[ ] beli kabel LAN", C.ink3, -1, 0], ["[ ] ide: fitur struk di HP", C.ink3, -1, 0]], l, t, { a: pw.a, sp: pw.sp });
    if (pw.a > 0) { ctx.save(); ctx.globalAlpha *= pw.a; for (let i = 0; i < 3; i++) { const u = ck(i); if (u <= 0) continue; ctx.globalAlpha = pw.a * u; ctx.fillStyle = D.hexA(C.cy, 0.18); ctx.fillRect(140, 280 + i * 49, 1000, 46);
        L.t(ctx, "✓ diolah", 1130, 315 + i * 49, 28, { weight: 800, color: C.cy, align: "right" }); }
      ctx.globalAlpha = pw.a * (1 - 0.6 * ramp(l, tSis - 0.2, 0.4)); ctx.restore(); }
    const pj = L.pop(l, tTid - 0.3);
    if (pj.a > 0) { L.panel(ctx, 1230, 170, 580, 380, { num: "🌙", title: "sebelum tidur", col: C.cy, a: pj.a, sp: pj.sp });
      ctx.save(); ctx.globalAlpha *= pj.a; L.jam(ctx, 1520, 440, 130, 600 - clamp((l - tTid) / Math.max(1, b.dur - tTid)) * 540, C.cy); ctx.restore(); }
    if (l > tTig - 0.2) L.pil(ctx, "maks. 3 catatan", 1520, 650, 40, C.ye, { align: "center", isi: true, a: ramp(l, tTig - 0.2, 0.3) });
    if (l > tSis) L.pil(ctx, "sisanya dibiarkan", 1520, 750, 34, C.ink3, { align: "center", a: ramp(l, tSis, 0.3) });
  };

  S.b5_3 = function (ctx, b, l, t) {
    const tMin = L.at(b, "tinjauan mingguan"), tTig = L.at(b, "tiga puluh menit"), tMal = L.at(b, "Minggu malam"), tEmp = L.at(b, "empat langkah");
    L.latar(ctx, t);
    const p = L.pop(l, tMin - 0.3);
    L.panel(ctx, 110, 170, 620, 660, { num: "02", title: "MINGGUAN", col: C.ye, a: p.a, sp: p.sp, act: true });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; L.jam(ctx, 420, 470, 150, 1800, C.ye); L.t(ctx, "30 menit", 420, 550, 40, { weight: 700, color: C.ink2, align: "center", a: ramp(l, tTig, 0.3) });
      if (l > tMal - 0.2) L.pil(ctx, "mis. Minggu malam", 420, 680, 36, C.pu, { align: "center", a: ramp(l, tMal - 0.2, 0.3) }); ctx.restore(); }
    L.slot4(ctx, 800, 250, 1010, l, { n: ramp(l, tEmp - 0.2, 1.2) * 4 });
  };

  S.b5_4 = function (ctx, b, l, t) {
    const tKos = L.at(b, "kosongkan inbox"), tOla = L.at(b, "diolah"), tArs = L.at(b, "arsip"), tHap = L.at(b, "dihapus");
    L.latar(ctx, t);
    L.slot4(ctx, 110, 170, 760, l, { on: 0 });
    const p = L.pop(l, tKos - 0.2);
    L.panel(ctx, 940, 170, 870, 660, { num: "IN", title: "inbox", col: C.ye, a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; const u = ramp(l, tOla - 0.2, Math.max(1, tHap - tOla + 0.8)); const n = Math.round(23 * (1 - u));
      L.t(ctx, String(n), 1375, 460, 160, { weight: 800, color: n ? C.ye : C.gr, align: "center" }); L.t(ctx, n ? "catatan cepat" : "inbox kosong", 1375, 530, 40, { weight: 700, color: C.ink2, align: "center" });
      [[tOla, "olah", C.cy], [tArs, "arsip", C.bl], [tHap, "hapus", C.re]].forEach(([t0, s, col], i) => { const a = ramp(l, t0 - 0.2, 0.3); if (a <= 0) return; const x = 1080 + i * 280;
        L.panah(ctx, 1375, 580, x, 680, col, a, { lw: 4 }); L.pil(ctx, s, x, 740, 36, col, { align: "center", isi: true, a }); }); ctx.restore(); }
  };

  S.b5_5 = function (ctx, b, l, t) {
    const tJaw = L.at(b, "jawab pertanyaan uji"), tTan = L.at(b, "tanpa melihat"), tBer = L.at(b, "terasa berat"), tBek = L.at(b, "ia bekerja"), tGag = L.at(b, "gagal dijawab"), tUla = L.at(b, "diulang minggu depan");
    L.latar(ctx, t);
    L.slot4(ctx, 110, 170, 760, l, { on: 1 });
    const kartu = [["Hapus pelanggan yang punya transaksi?", 1], ["Beda PK dan FK?", 1], ["Kapan pakai JOIN?", 0], ["Apa itu normalisasi 2NF?", 1], ["Kenapa index mempercepat query?", 0]];
    kartu.forEach(([q, ok], i) => { const t0 = tTan + i * 0.55, u = ramp(l, t0 - 0.3, 0.3); if (u <= 0) return; const x = 940, y = 180 + i * 130, fl = ramp(l, t0 + 0.4, 0.3);
      ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = C.p1; L.rr(ctx, x, y, 870, 110, 6); ctx.fill(); ctx.strokeStyle = fl > 0 ? (ok ? C.gr : C.re) : C.ln; ctx.lineWidth = 2.5; ctx.stroke();
      L.t(ctx, q, x + 24, y + 66, 32, { weight: 700, color: C.ink, sans: true, fit: 680 });
      if (fl > 0) L.t(ctx, ok ? "✓" : "✗", x + 820, y + 72, 54, { weight: 800, color: ok ? C.gr : C.re, align: "center", a: fl });
      ctx.restore(); });
    if (l > tGag - 0.2) L.pil(ctx, "✗ = diulang minggu depan", 490, 720, 34, C.re, { align: "center", isi: true, a: ramp(l, tGag - 0.2, 0.3) });
    if (l > tBer - 0.2 && l < tGag) L.stempel(ctx, "BERAT =\nBEKERJA", 490, 830, C.gr, clamp((l - tBek + 0.2) / 0.4), { size: 40 });
  };

  S.b5_6 = function (ctx, b, l, t) {
    const tPer = L.at(b, "perbarui halaman"), tSel = L.at(b, "sudah selesai"), tMac = L.at(b, "macet"), tBer = L.at(b, "langkah berikutnya");
    L.latar(ctx, t);
    L.slot4(ctx, 110, 170, 760, l, { on: 2 });
    const p = L.pop(l, tPer - 0.2);
    L.panel(ctx, 940, 170, 870, 660, { num: "P", title: "Proyek aplikasi kasir.md", col: C.or, a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      [[tSel, "Selesai", C.gr, ["tabel pelanggan", "tabel produk"]], [tMac, "Macet", C.re, ["relasi transaksi"]], [tBer, "Berikutnya", C.cy, ["uji hapus pelanggan", "halaman struk"]]].forEach(([t0, s, col, it], i) => {
        const a = ramp(l, t0 - 0.2, 0.3); if (a <= 0) return; const x = 970 + i * 280; ctx.save(); ctx.globalAlpha *= a; L.t(ctx, s, x, 300, 34, { weight: 800, color: col });
        it.forEach((z, k) => { ctx.fillStyle = C.p2; L.rr(ctx, x, 330 + k * 110, 250, 90, 6); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); L.para(ctx, z, x + 14, 368 + k * 110, 24, 225, { weight: 600, color: C.ink, sans: true }); }); ctx.restore(); });
      ctx.restore(); }
  };

  S.b5_7 = function (ctx, b, l, t) {
    const tTig = L.at(b, "tiga kalimat"), t1 = L.at(b, "apa yang aku pelajari"), t2 = L.at(b, "masih membingungkan"), t3 = L.at(b, "ingin aku coba");
    L.latar(ctx, t);
    L.slot4(ctx, 110, 170, 760, l, { on: 3 });
    L.catatan(ctx, 940, 170, 870, 660, "Minggu 2026-W50.md", [["# Minggu ini", C.cy, tTig - 0.3, 0, { w: 800 }], ["", 0, 0, 0, { gap: 10 }],
      ["Aku belajar: FK menjaga data", C.ink, t1, 1.0, { sans: true, size: 32 }], ["tidak disalin berulang.", C.ink, t1 + 0.9, 0.7, { sans: true, size: 32 }], ["", 0, 0, 0, { gap: 8 }],
      ["Masih bingung: JOIN vs subquery.", C.ink, t2, 1.0, { sans: true, size: 32 }], ["", 0, 0, 0, { gap: 8 }],
      ["Minggu depan: coba hapus data", C.ink, t3, 1.0, { sans: true, size: 32 }], ["pelanggan di proyek kasir.", C.ink, t3 + 0.9, 0.7, { sans: true, size: 32 }]], l, t, {});
  };

  S.b5_8 = function (ctx, b, l, t) {
    const tSeb = L.at(b, "video sebelumnya"), tAng = L.at(b, "Steph Ango"), tBer = L.at(b, "berlapis"), tHar = L.at(b, "dari harian"), tVer = L.at(b, "versi kecilnya");
    L.latar(ctx, t);
    L.pil(ctx, "dari video D16", 960, 210, 34, C.ink3, { align: "center", a: ramp(l, tSeb - 0.2, 0.3) });
    const st = ["harian", "mingguan", "bulanan", "tahunan"];
    st.forEach((s, i) => { const u = ramp(l, tHar - 0.2 + i * 0.35, 0.35); if (u <= 0) return; const x = 260 + i * 360, y = 720 - i * 130, on = l > tVer && i < 2;
      ctx.save(); ctx.globalAlpha *= u * (l > tVer && i >= 2 ? 0.35 : 1); ctx.fillStyle = on ? D.hexA(C.gr, 0.25) : C.p2; L.rr(ctx, x, y, 340, 110, 6); ctx.fill(); ctx.strokeStyle = on ? C.gr : C.ln2; ctx.lineWidth = on ? 3 : 2; ctx.stroke();
      L.t(ctx, s, x + 170, y + 68, 38, { weight: 800, color: on ? C.gr : C.ink, align: "center" }); ctx.restore(); });
    if (l > tAng - 0.2) L.pil(ctx, "cara Steph Ango (CEO Obsidian)", 620, 330, 32, C.or, { align: "center", a: ramp(l, tAng - 0.2, 0.3) });
    if (l > tVer) L.pil(ctx, "versi kecil untuk pelajar", 600, 900, 36, C.gr, { align: "center", isi: true, a: ramp(l, tVer, 0.3) });
  };

  S.b5_9 = function (ctx, b, l, t) {
    const tPik = L.at(b, "Pikirkan dulu"), tMan = L.at(b, "langkah mana");
    L.latar(ctx, t);
    L.slot4(ctx, 380, 330, 1160, l, {});
    L.pikir(ctx, l, tPik - 0.1, { y: 230, detik: 4.5, mulai: 0.4 });
    if (l > tMan - 0.2) L.pil(ctx, "hanya 10 menit seminggu: pilih satu", 960, 880, 38, C.ye, { align: "center", a: ramp(l, tMan - 0.2, 0.3) });
  };

  S.b5_10 = function (ctx, b, l, t) {
    const tRoe = L.at(b, "penelitian Roediger"), tKed = L.at(b, "langkah kedua"), tRap = L.at(b, "catatanmu rapi"), tIng = L.at(b, "membuatmu ingat");
    L.latar(ctx, t);
    L.slot4(ctx, 110, 250, 1100, l, { on: l > tKed - 0.2 ? 1 : null });
    const pg = L.pop(l, tRoe - 0.2);
    if (pg.a > 0) { L.panel(ctx, 1260, 250, 550, 460, { num: "C", title: "Roediger 2006", col: C.bl, a: pg.a, sp: pg.sp });
      ctx.save(); ctx.globalAlpha *= pg.a; L.t(ctx, "61%", 1535, 470, 110, { weight: 800, color: C.gr, align: "center" }); L.t(ctx, "vs 40%", 1535, 560, 56, { weight: 800, color: C.re, align: "center" });
      L.t(ctx, "seminggu kemudian", 1535, 640, 30, { weight: 600, color: C.ink2, align: "center" }); ctx.restore(); }
    if (l > tRap) L.pil(ctx, "langkah lain = rapi", 500, 820, 34, C.ink3, { align: "center", a: ramp(l, tRap, 0.3) });
    if (l > tIng - 0.2) L.pil(ctx, "langkah 2 = ingat", 950, 820, 38, C.gr, { align: "center", isi: true, a: ramp(l, tIng - 0.2, 0.3) });
  };

  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
