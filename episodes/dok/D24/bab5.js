/* D24 bab 5 — Kota yang hidup: versi awal sepi, siklus lampu 22 dtk, jarak henti, deadlock pertigaan, pejalan kaki, InstancedMesh,
   ojol + RHK + angkot, gerobak + kucing, finite state machine, suara Web Audio, momen pengantaran. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d24, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, SX = L.SISI.x;
  const S = {}, TAU = Math.PI * 2;
  const pop = (l, t0) => L19.pop(l, t0, 0.4);
  const garis = (ctx, pts, col, w = 6) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = "round"; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore(); };
  const mobil = (ctx, x, y, ang, col, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.fillStyle = col; ctx.fillRect(-60, -30, 120, 60); ctx.fillStyle = "#1A2A44"; ctx.fillRect(-20, -24, 46, 48); ctx.fillStyle = C.emas; ctx.fillRect(52, -26, 8, 12); ctx.fillRect(52, 14, 8, 12); ctx.restore(); };
  const orang = (ctx, x, y, s, col, ph) => { ctx.fillStyle = col; ctx.fillRect(x - 5 * s, y - 34 * s, 10 * s, 10 * s); ctx.fillRect(x - 6 * s, y - 23 * s, 12 * s, 14 * s); const k = Math.sin(ph) * 4 * s; ctx.fillRect(x - 6 * s + k, y - 9 * s, 4 * s, 9 * s); ctx.fillRect(x + 2 * s - k, y - 9 * s, 4 * s, 9 * s); };

  S.b5_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: "VERSI AWAL", col: C.krem2 });
    const rows = [["LANGIT SENJA", true, at(b, "langit senja", 6)], ["TROTOAR RAMAI", false, at(b, "trotoarnya sepi", 9.5)], ["KENDARAAN LAIN", false, at(b, "kendaraan lain", 12.5)]];
    rows.forEach(([s, ok, ti], i) => { const y = 220 + i * 150, p = pop(l, ti); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a;
      L.panel(ctx, SX, y, 540, 100, { col: ok ? C.hijau : C.merah }); L.px(ctx, ok ? "✓" : "×", SX + 40, y + 30, 6, ok ? C.hijau : C.merah, {}); L.px(ctx, s, SX + 110, y + 34, 5, C.krem, {}); ctx.restore(); });
    L.chip(ctx, "KOTA TERASA KOSONG", SX + 270, 720, C.merah, l, at(b, "hampir tidak", 12.5) + 1, { align: "center" });
  };
  S.b5_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: "LALU LINTAS" });
    const t22 = at(b, "dua puluh dua", 4), tM = at(b, "Detik semua merah", 12);
    L.panelPop(ctx, SX - 10, 190, 560, 420, l, t22, { col: C.emas, judul: "SIKLUS 22 DETIK" }, (x, y) => {
      const seg = [[7, C.hijau, "7 HIJAU"], [3, C.emas, "3 KUNING"], [1, C.merah, "1 MERAH"]]; let xx = x + 30; const sc = 480 / 11;
      seg.forEach(([d, c, s], i) => { const ti = t22 + 1 + i * 1.2, u = eout(clamp((l - ti) / 0.5)); ctx.fillStyle = c; ctx.fillRect(xx, y + 80, d * sc * u - 4, 60);
        L.px(ctx, s, x + 30, y + 170 + i * 50, 4, c, { a: ramp(l, ti, 0.3) }); xx += d * sc; });
      const cyc = ((l - t22) % 11 + 11) % 11; if (l > t22 + 4) { ctx.fillStyle = C.krem; ctx.fillRect(x + 30 + cyc * sc - 3, y + 66, 6, 88); }
      t(ctx, "lalu arah lain bergantian", x + 30, y + 380, 32, { weight: 700, color: C.krem2, a: ramp(l, t22 + 4, 0.3) }); });
    L.panelPop(ctx, SX - 10, 660, 560, 180, l, tM, { col: C.merah, judul: "SEMUA MERAH" }, (x, y) => { L19.para(ctx, "waktu bagi kendaraan yang terlambat untuk mengosongkan simpang", x + 30, y + 70, 32, 500, { weight: 700 }); });
  };
  S.b5_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    const tR = at(b, "rumus jarak henti", 5), tL = at(b, "Pada versi lama", 10.5), tN = at(b, "Di dunia nyata", 16.5);
    L.judul(ctx, "Mobil menjaga jarak dan mengerem halus", l, 0.3, { x: 960, y: 190, align: "center" });
    ctx.fillStyle = "#24163A"; ctx.fillRect(140, 330, 1640, 160); ctx.fillStyle = D.hexA(C.emas, 0.5); for (let x = 160; x < 1780; x += 120) ctx.fillRect(x, 406, 60, 8);
    const cyc = (l % 6) / 6, lead = 1200, f = lead - 160 - 260 * (1 - eout(clamp(cyc * 1.6)));
    mobil(ctx, lead, 410, 0, C.merah); mobil(ctx, f, 410, 0, C.biru); garis(ctx, [[f + 70, 470], [lead - 70, 470]], C.toska, 4); L.px(ctx, "JARAK AMAN", (f + lead) / 2, 500, 3, C.toska, { align: "center" });
    L.rumus(ctx, "jarak henti = v² / (2 · a)", 960, 540, 50, l, tR, { align: "center", col: C.toska });
    L.panelPop(ctx, 300, 690, 1320, 200, l, tL, { col: C.merah, judul: "VERSI LAMA" }, (x, y) => { t(ctx, "perlambatan > 1.000 m/s²", x + 40, y + 90, 54, { weight: 800, mono: true, color: C.merah });
      t(ctx, "berhenti seketika", x + 40, y + 150, 36, { weight: 700, color: C.krem2 });
      if (l > tN) { const u = clamp((l - tN) / 1.2); ctx.save(); ctx.translate(x + 1050 + u * 160, y + 140 - Math.sin(u * Math.PI) * 120); ctx.rotate(u * 5); orang(ctx, 0, 0, 3, C.krem, 0); ctx.restore(); L.px(ctx, "PENUMPANG TERLEMPAR", x + 1250, y + 40, 3, C.merah, { align: "right" }); } });
  };
  S.b5_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.65 });
    const tP = at(b, "sebuah pertigaan", 2.5), tM = at(b, "saling menunggu", 6), tS = at(b, "simulasi empat menit", 12.5), tF = at(b, "salah satunya", 20);
    L.judul(ctx, "Bug lucu: dua mobil saling menunggu", l, 0.3, { x: 960, y: 190, align: "center" });
    const cx = 640, cy = 560; ctx.fillStyle = "#24163A"; ctx.fillRect(140, cy - 90, 1000, 180); ctx.fillRect(cx - 90, cy + 90, 180, 330);
    const go = clamp((l - tF - 0.5) / 2);
    mobil(ctx, cx - 120 + go * 0, cy - 40, 0.4, C.biru); mobil(ctx, cx + 60 + go * 500, cy + 40 + go * -80, Math.PI + 0.6 - go * 0.6, C.merah);
    if (l > tM && go < 0.05) { const bl = Math.sin(tt * 6) > 0; [[cx - 140, cy - 150], [cx + 90, cy - 70]].forEach(([x, y]) => { L.panel(ctx, x - 40, y - 40, 80, 70, { col: C.emas }); if (bl) L.px(ctx, "?", x, y - 22, 5, C.emas, { align: "center" }); }); }
    L.chip(ctx, "SAMA-SAMA MENGANGGAP YANG LAIN DI DEPAN", 640, 860, C.emas, l, tM + 1.5, { align: "center", cell: 3 });
    L.panelPop(ctx, 1220, 300, 560, 330, l, tS, { col: C.merah, judul: "SIMULASI 4 MENIT" }, (x, y) => { L.px(ctx, "4/18", x + 280, y + 60, 16, C.merah, { align: "center" }); t(ctx, "mobil macet selamanya", x + 280, y + 270, 36, { weight: 800, align: "center" }); });
    L.panelPop(ctx, 1220, 680, 560, 180, l, tF, { col: C.hijau, judul: "PERBAIKAN" }, (x, y) => { t(ctx, "salah satu harus mengalah", x + 280, y + 105, 38, { weight: 800, align: "center", color: C.hijau, fit: 500 }); });
  };
  S.b5_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 }); L.klip(ctx, b, l, tt, { label: "PEJALAN KAKI" });
    const tA = at(b, "seratus pejalan", 2), tZ = at(b, "zebra cross", 12);
    if (l < tZ) L.px(ctx, "±100 PEJALAN KAKI", 1728, 46, 5, C.emas, { align: "right", a: ramp(l, tA, 0.3) });
    else L.px(ctx, "MENYEBERANG SAAT LAMPU MERAH", 1728, 46, 5, C.hijau, { align: "right", a: ramp(l, tZ, 0.3) });
  };
  S.b5_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.65 });
    const tI = at(b, "InstancedMesh", 7), tV = at(b, "vertex shader", 17);
    L.panelPop(ctx, 120, 190, 800, 560, l, 0.3, { col: C.merah, judul: "SATU PER SATU" }, (x, y) => { for (let i = 0; i < 100; i++) { const q = i % 20, r = Math.floor(i / 20); orang(ctx, x + 50 + q * 36, y + 100 + r * 70, 1.4, i < (l - 0.5) * 30 ? C.krem2 : "#3A2458", tt * 6 + i); }
      t(ctx, "100 draw call", x + 400, y + 500, 52, { weight: 800, align: "center", color: C.merah }); });
    L.panelPop(ctx, 1000, 190, 800, 560, l, tI, { col: C.hijau, judul: "INSTANCEDMESH" }, (x, y) => { for (let i = 0; i < 100; i++) { const q = i % 20, r = Math.floor(i / 20); orang(ctx, x + 50 + q * 36, y + 100 + r * 70, 1.4, l > tI + 0.6 ? C.hijau : "#3A2458", tt * 6 + i * 0.7); }
      t(ctx, "1 draw call", x + 400, y + 500, 52, { weight: 800, align: "center", color: C.hijau }); });
    L.panelPop(ctx, 360, 800, 1200, 110, l, tV, { col: C.toska }, (x, y) => { t(ctx, "ayunan tangan dan kaki dihitung vertex shader di kartu grafis", x + 600, y + 70, 36, { weight: 800, align: "center", color: C.toska, fit: 1140 }); });
  };
  S.b5_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: "SIMPANG" });
    const t30 = at(b, "tiga puluh motor", 2), tO = at(b, "ojol", 4.5), tR = at(b, "Ruang Henti Khusus", 9), tA = at(b, "Angkot juga", 15);
    L.panelPop(ctx, SX, 190, 540, 220, l, t30, { col: C.hijau, judul: "30 MOTOR LAIN" }, (x, y) => { [C.hijau, "#222", C.hijau].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(x + 40 + i * 70, y + 60, 50, 60); ctx.fillStyle = C.krem; ctx.fillRect(x + 50 + i * 70, y + 40, 30, 22); });
      t(ctx, "ojol tanpa logo", x + 260, y + 100, 36, { weight: 800, a: ramp(l, tO, 0.3) }); t(ctx, "jaket hijau / hitam", x + 40, y + 180, 32, { weight: 700, color: C.krem2, a: ramp(l, tO, 0.3) }); });
    L.panelPop(ctx, SX, 460, 540, 230, l, tR, { col: C.merah, judul: "RUANG HENTI KHUSUS" }, (x, y) => { ctx.fillStyle = D.hexA(C.merah, 0.7); ctx.fillRect(x + 40, y + 50, 460, 70); L.px(ctx, "KHUSUS SEPEDA MOTOR", x + 270, y + 74, 3, C.krem, { align: "center" });
      ctx.fillStyle = C.krem; ctx.fillRect(x + 40, y + 130, 460, 8); t(ctx, "di depan garis henti mobil", x + 40, y + 190, 32, { weight: 700, color: C.krem2 }); });
    L.chip(ctx, "ANGKOT NGETEM", SX + 270, 740, C.emas, l, tA, { align: "center", cell: 5 });
  };
  S.b5_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: l < at(b, "Di dekat Gang", 9) ? "GEROBAK" : "KUCING OREN" });
    const tG = at(b, "gerobak nasi goreng", 2), tP = at(b, "sistem partikel", 6.5), tK = at(b, "kucing oren", 12), tB = at(b, "bisa tidur", 16);
    L.panelPop(ctx, SX, 190, 540, 300, l, tG, { col: C.jingga, judul: "GEROBAK" }, (x, y) => { [["nasi", "nasi goreng"], ["gelas", "bakso"], ["kertas", "sate"]].forEach(([ik, s], i) => { const a = ramp(l, tG + i * 0.6, 0.3);
      L.ikon(ctx, ik === "kertas" ? "nasi" : ik, x + 60, y + 70 + i * 70, 4, C.jingga, C.krem, { a }); t(ctx, s, x + 110, y + 84 + i * 70, 36, { weight: 800, a }); });
      for (let i = 0; i < 8; i++) { const u = (tt * 0.6 + i / 8) % 1; ctx.fillStyle = D.hexA(C.krem, 0.4 * (1 - u)); ctx.fillRect(x + 440 + Math.sin(u * 6 + i) * 20, y + 230 - u * 180, 16, 16); }
      L.px(ctx, "1 SISTEM PARTIKEL", x + 30, y + 250, 3, C.toska, { a: ramp(l, tP, 0.3) }); });
    L.panelPop(ctx, SX, 540, 540, 300, l, tK, { col: C.jingga, judul: "KUCING OREN" }, (x, y) => { L.ikon(ctx, "kucing", x + 110, y + 150, 14, C.jingga, C.krem);
      ["tidur", "jalan", "duduk", "kabur"].forEach((s, i) => t(ctx, s, x + 260, y + 80 + i * 56, 36, { weight: 800, a: ramp(l, tB + i * 0.6, 0.3), color: i === 3 ? C.merah : C.krem })); });
  };
  S.b5_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.65 });
    const tF = at(b, "finite state machine", 4), tC = at(b, "Contohnya", 11), t6 = at(b, "kurang dari enam", 15);
    L.judul(ctx, "Finite state machine si kucing", l, 0.3, { x: 960, y: 180, align: "center" });
    const N = { TIDUR: [420, 430], JALAN: [960, 330], DUDUK: [1500, 430], KABUR: [960, 760] };
    const E = [["TIDUR", "JALAN"], ["JALAN", "DUDUK"], ["DUDUK", "TIDUR"], ["JALAN", "KABUR"], ["DUDUK", "KABUR"], ["TIDUR", "KABUR"]];
    const aE = ramp(l, tF + 1, 0.5); E.forEach(([a, c], i) => { const [x0, y0] = N[a], [x1, y1] = N[c], hot = i === 5 && l > tC; ctx.save(); ctx.globalAlpha *= aE * (hot ? 1 : 0.6);
      const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d; L.panahPx(ctx, x0 + ux * 150, y0 + uy * 70, x1 - ux * 150, y1 - uy * 70, hot ? C.merah : C.garis, hot ? clamp((l - tC) / 0.6) : 1, { tebal: hot ? 10 : 6 }); ctx.restore(); });
    const aktif = l > t6 + 0.5 ? "KABUR" : l > tC ? "TIDUR" : ["TIDUR", "JALAN", "DUDUK"][Math.floor(tt / 1.5) % 3];
    Object.entries(N).forEach(([n, [x, y]], i) => { const p = pop(l, tF + i * 0.3); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; const on = n === aktif;
      L.panel(ctx, x - 140, y - 60, 280, 120, { col: on ? (n === "KABUR" ? C.merah : C.emas) : C.garis, fill: on ? "rgba(60,30,40,0.97)" : undefined }); L.px(ctx, n, x, y - 18, 6, on ? C.krem : C.krem2, { align: "center" });
      if (on) L.ikon(ctx, "kucing", x + 170, y - 60, 5, C.jingga, C.krem); ctx.restore(); });
    L.panelPop(ctx, 1260, 660, 560, 200, l, t6, { col: C.merah, judul: "SYARAT TIDUR → KABUR" }, (x, y) => { t(ctx, "motor < 6 meter", x + 30, y + 80, 40, { weight: 800, mono: true }); t(ctx, "dan melaju cukup cepat", x + 30, y + 140, 36, { weight: 700, color: C.krem2 }); });
  };
  S.b5_10 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.65 });
    const t0 = at(b, "tanpa satu file", 2), tW = at(b, "Web Audio API", 12), tV = at(b, "Volumenya", 16);
    L.chip(ctx, "0 FILE AUDIO", 960, 150, C.emas, l, t0, { align: "center", cell: 6, isi: true });
    const S5 = [["jangkrik", at(b, "jangkrik", 5), (x) => Math.sin(x * 0.9) * (Math.sin(x * 0.05) > 0 ? 1 : 0.1)], ["dengung lalu lintas", at(b, "dengung", 6), (x) => Math.sin(x * 0.08) * 0.6 + Math.sin(x * 0.21) * 0.3],
      ["desis wajan", at(b, "desis wajan", 7.5), (x) => (Math.sin(x * 12.9898) * 43758.5453 % 1) * 1.6 - 0.3], ["tek-tek nasi goreng", at(b, "tek-tek", 8.5), (x) => (x % 60 < 6 ? Math.sin(x * 2) : 0)], ["denting mangkuk bakso", at(b, "denting", 10), (x) => Math.sin(x * 0.7) * Math.exp(-((x % 150) / 50))]];
    S5.forEach(([n, ti, fn], i) => { const y = 280 + i * 120, a = ramp(l, ti, 0.3); if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; t(ctx, n, 160, y + 20, 36, { weight: 800, fit: 420 });
      ctx.fillStyle = "#1A0E2C"; ctx.fillRect(620, y - 40, 1140, 80); ctx.fillStyle = [C.hijau, C.toska, C.krem2, C.emas, C.jingga][i];
      for (let x = 0; x < 1140; x += 8) { const v = clamp(fn(x + tt * 120), -1, 1); ctx.fillRect(620 + x, y - Math.abs(v) * 34, 6, Math.max(4, Math.abs(v) * 68)); } ctx.restore(); });
    L.panelPop(ctx, 160, 880, 760, 80, l, tW, { col: C.toska }, (x, y) => t(ctx, "Web Audio API: gelombang + noise", x + 380, y + 54, 34, { weight: 800, align: "center", color: C.toska }));
    L.panelPop(ctx, 1000, 880, 760, 80, l, tV, { col: C.emas }, (x, y) => t(ctx, "makin jauh makin pelan, arah ikut motor", x + 380, y + 54, 32, { weight: 800, align: "center", color: C.emas, fit: 720 }));
  };
  S.b5_11 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: "PENGANTARAN" });
    const tJ = at(b, "Penjaga toko", 5), tP = at(b, "meniup peluit", 8), tM = at(b, "makasih", 12), tK = at(b, "mengeluh", 18);
    const steps = [["1", "penjaga menyerahkan pesanan", tJ, C.toska], ["2", "tukang parkir meniup peluit", tP, C.emas]];
    steps.forEach(([n, s, ti, c], i) => { const p = pop(l, ti); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; L.panel(ctx, SX, 190 + i * 150, 540, 110, { col: c }); L.px(ctx, n, SX + 40, 222 + i * 150, 7, c, {}); L19.para(ctx, s, SX + 110, 230 + i * 150, 32, 400, { weight: 800 }); ctx.restore(); });
    L.dialog(ctx, "PELANGGAN", "Makasih, Mas Adit!", l, tM, { x: SX, y: 530, w: 540, h: 170, size: 40 });
    L.chip(ctx, "RUSAK / TERLAMBAT: MENGELUH", SX + 270, 760, C.merah, l, tK, { align: "center", cell: 3 });
  };
  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
