/* D24 bab 6 — Lima agen AI, satu game: apa itu agen, tiga auditor, tiga bug, empat pembangun di cabang Git, bentrok nama KS/kr, peran manusia. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d24, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, SX = L.SISI.x;
  const S = {};
  const pop = (l, t0) => L19.pop(l, t0, 0.4);
  const garis = (ctx, pts, col, w = 6) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = "round"; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore(); };
  const bugKartu = (ctx, n, l, t0, x = 110, y = 150) => L.chip(ctx, "BUG #" + n, x, y, C.merah, l, t0, { cell: 6, isi: true });

  S.b6_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    const tA = at(b, "Agen di sini", 9);
    L.judul(ctx, "Di balik layar: agen AI memeriksa game", l, 0.3, { x: 960, y: 190, align: "center" });
    const st = [["kertas", "membaca kode", at(b, "membaca kode", 13)], ["robot", "menjalankan game di browser tanpa layar", at(b, "menjalankan game", 14.5)], ["jam", "mengukur angka", at(b, "mengukur angka", 17.5)], ["kertas", "menulis laporan", at(b, "menulis laporan", 19)]];
    L.panelPop(ctx, 560, 270, 800, 120, l, tA, { col: C.toska }, (x, y) => { L.ikon(ctx, "robot", x + 70, y + 60, 7, C.toska, C.gelap); t(ctx, "Agen = Claude yang bekerja sendiri", x + 130, y + 76, 40, { weight: 800, fit: 640 }); });
    st.forEach(([ik, s, ti], i) => { const x = 170 + i * 420, p = pop(l, ti); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a;
      L.panel(ctx, x, 470, 340, 340, { col: C.emas, judul: String(i + 1) }); L.ikon(ctx, ik, x + 170, 590, 12, C.emas, C.gelap); L19.para(ctx, s, x + 170, 710, 34, 300, { weight: 800, align: "center" });
      if (i) L.panahPx(ctx, x - 70, 640, x - 14, 640, C.krem2, 1, { tebal: 7 }); ctx.restore(); });
  };
  S.b6_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    const R = [["AGEN 1", "fisika & gameplay", at(b, "Agen pertama", 0.3)], ["AGEN 2", "kota yang hidup", at(b, "Agen kedua", 3.5)], ["AGEN 3", "tampilan, performa HP, bug", at(b, "Agen ketiga", 6)]];
    const tB = at(b, "bersamaan", 11), tK = at(b, "tidak ada satu pun", 13.5);
    R.forEach(([n, s, ti], i) => { const x = 210 + i * 520; L.panelPop(ctx, x, 200, 460, 470, l, ti, { col: C.toska, judul: n }, (px, py) => {
      L.ikon(ctx, "robot", px + 230, py + 170 + Math.sin(tt * 3 + i) * 8, 18, C.toska, C.gelap); L19.para(ctx, s, px + 230, py + 340, 38, 400, { weight: 800, align: "center" }); }); });
    L.chip(ctx, "BEKERJA BERSAMAAN", 640, 740, C.emas, l, tB, { align: "center", cell: 5 });
    if (l > tK) { const p = pop(l, tK); ctx.save(); ctx.globalAlpha *= p.a; L.panel(ctx, 1040, 730, 660, 110, { col: C.merah }); L.ikon(ctx, "gembok", 1100, 785, 6, C.merah, C.gelap); t(ctx, "belum boleh mengubah kode", 1160, 800, 38, { weight: 800, color: C.merah, fit: 520 }); ctx.restore(); }
  };
  S.b6_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.65 }); bugKartu(ctx, 1, l, 0.3);
    const t66 = at(b, "enam puluh enam", 6), tP = at(b, "Penyebabnya", 12), t03 = at(b, "nol koma nol tiga", 16), tG = at(b, "gaya belok lebih besar", 19.5);
    L.judul(ctx, "Motor selalu jatuh saat setang ditahan penuh", l, 0.6, { x: 960, y: 290, align: "center", size: 56 });
    L.panelPop(ctx, 140, 360, 760, 480, l, t66 - 1, { col: C.emas, judul: "SPEEDOMETER" }, (x, y) => { const v = Math.min(80, (l - t66 + 1) * 30), cx = x + 380, cy = y + 330;
      ctx.strokeStyle = "#3A2458"; ctx.lineWidth = 30; ctx.beginPath(); ctx.arc(cx, cy, 220, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.strokeStyle = C.merah; ctx.beginPath(); ctx.arc(cx, cy, 220, Math.PI + Math.PI * 66 / 90, 2 * Math.PI); ctx.stroke();
      const an = Math.PI + Math.PI * clamp(v / 90); garis(ctx, [[cx, cy], [cx + Math.cos(an) * 190, cy + Math.sin(an) * 190]], C.krem, 8); L.px(ctx, Math.round(v) + " KM/J", cx, cy + 40, 6, v > 66 ? C.merah : C.krem, { align: "center" });
      if (v > 66 && Math.sin(tt * 8) > 0) L.px(ctx, "JATUH!", cx, y + 60, 7, C.merah, { align: "center" }); });
    L.panelPop(ctx, 1000, 360, 780, 480, l, tP, { col: C.merah, judul: "PENYEBAB" }, (x, y) => { t(ctx, "batas minimum setang", x + 40, y + 90, 40, { weight: 800 });
      t(ctx, "0,03 radian", x + 40, y + 170, 70, { weight: 800, mono: true, color: C.merah, a: ramp(l, t03, 0.3) });
      L.bar(ctx, x + 40, y + 280, 700, 44, 1, C.merah, { label: "gaya belok yang diminta", a: ramp(l, tG, 0.3), seg: 24 }); L.bar(ctx, x + 40, y + 400, 700, 44, 0.7, C.hijau, { label: "gaya yang bisa diberikan ban", a: ramp(l, tG + 0.6, 0.3), seg: 24 }); });
  };
  S.b6_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.65 }); bugKartu(ctx, 2, l, 0.3);
    const tM = at(b, "perlahan mundur", 5), t4 = at(b, "hampir empat meter", 13), tA = at(b, "Akhirnya", 17.5);
    L.judul(ctx, "Menahan rem di lampu merah malah membuat motor mundur", l, 0.6, { x: 960, y: 290, align: "center", size: 50 });
    const gy = 720; ctx.fillStyle = "#24163A"; ctx.fillRect(140, gy, 1640, 12);
    ctx.fillStyle = "#07040E"; ctx.fillRect(1540, 380, 70, 190); ctx.fillStyle = C.merah; ctx.fillRect(1550, 395, 50, 50); ctx.fillStyle = "#3A2A1A"; ctx.fillRect(1550, 455, 50, 50); ctx.fillRect(1550, 510, 50, 50); ctx.fillStyle = "#555"; ctx.fillRect(1568, 570, 14, 150);
    const back = clamp((l - tM) / Math.max(1, t4 - tM)) * 300; L.motorSamping(ctx, 1250 - back, gy, 1.2, tt); mobil(ctx, 640, gy - 60);
    if (l > tM) L.px(ctx, "TAHAN REM", 1250 - back, gy - 330, 4, C.emas, { align: "center" });
    if (l > t4 - 0.5) { L.px(ctx, "±4 M DALAM 5 DETIK", 960, gy + 50, 5, C.merah, { align: "center", a: ramp(l, t4 - 0.5, 0.3) }); if (back > 280 && Math.sin(tt * 8) > 0) L.px(ctx, "DUK!", 820, gy - 260, 7, C.merah, {}); }
    L.chip(ctx, "MUNDUR PINDAH KE TOMBOL R", 960, 860, C.hijau, l, tA, { align: "center", cell: 5, isi: true });
    function mobil(c, x, y) { c.fillStyle = C.biru; c.fillRect(x - 200, y - 70, 400, 120); c.fillRect(x - 120, y - 140, 220, 80); c.fillStyle = "#9FE7FF"; c.fillRect(x - 100, y - 128, 80, 56); c.fillRect(x, y - 128, 80, 56);
      c.fillStyle = "#111"; c.fillRect(x - 160, y + 20, 80, 50); c.fillRect(x + 80, y + 20, 80, 50); }
  };
  S.b6_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: "TANGKAPAN AUDIT", rec: false }); bugKartu(ctx, 3, l, 0.3, SX, 860);
    const t15 = at(b, "lima belas sentimeter", 6), tD = at(b, "ditambahkan dua kali", 9.5);
    L.panelPop(ctx, SX, 190, 540, 260, l, t15, { col: C.merah, judul: "MELAYANG" }, (x, y) => { L.px(ctx, "15 CM", x + 270, y + 60, 14, C.merah, { align: "center" }); t(ctx, "di atas trotoar", x + 270, y + 210, 36, { weight: 800, align: "center" }); });
    L.panelPop(ctx, SX, 500, 540, 320, l, tD, { col: C.emas, judul: "TINGGI TROTOAR ×2" }, (x, y) => { [["+15 cm", "di fisika", tD + 1.5], ["+15 cm", "saat digambar", tD + 3.5]].forEach(([a, s2, ti], i) => {
      t(ctx, a, x + 40, y + 100 + i * 100, 52, { weight: 800, mono: true, color: C.emas, a: ramp(l, ti, 0.3) }); t(ctx, s2, x + 260, y + 100 + i * 100, 36, { weight: 700, a: ramp(l, ti, 0.3) }); });
      t(ctx, "seharusnya sekali saja", x + 40, y + 290, 32, { weight: 800, color: C.hijau, a: ramp(l, tD + 5, 0.3) }); });
  };
  S.b6_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.65 });
    const tA = at(b, "empat agen lain", 1.5), tB = at(b, "cabang Git", 5.5), tF = at(b, "untuk fisika", 9), tT = at(b, "tampilan dan performa", 11.5), tO = at(b, "orang dan kendaraan", 17), tS = at(b, "suasana dan suara", 20);
    L.judul(ctx, "Empat agen memperbaiki, masing-masing di cabang Git", l, tA, { x: 960, y: 190, align: "center", size: 54 });
    const x0 = 180, x1 = 1740, my = 560, ua = ramp(l, tB, 0.4);
    ctx.save(); ctx.globalAlpha *= ua; ctx.fillStyle = C.krem2; ctx.fillRect(x0, my - 5, (x1 - x0) * eout(clamp((l - tB) / 1.5)), 10); L.px(ctx, "MAIN", x0, my + 30, 4, C.krem2, {}); ctx.restore();
    const cab = [["FISIKA", -1, 380, 820, C.toska, tF], ["TAMPILAN", 1, 380, 820, C.hijau, tT], ["ORANG + KENDARAAN", -1, 980, 1480, C.jingga, tO], ["SUASANA + SUARA", 1, 980, 1480, C.emas, tS]];
    cab.forEach(([n, sg, a, z, c, ti]) => { const u = clamp((l - ti) / 1.2); if (u <= 0) return; const yy = my + sg * 170;
      garis(ctx, [[a, my], [a + 60, yy], [lerp(a + 60, z - 60, u), yy]].concat(u >= 1 ? [[z, my]] : []), c, 8);
      [0.25, 0.55, 0.85].forEach(f => { if (u > f) { ctx.fillStyle = c; ctx.fillRect(lerp(a + 60, z - 60, f) - 14, yy - 14, 28, 28); } });
      L.ikon(ctx, "robot", a + 30, yy + sg * 70, 6, c, C.gelap, { a: ramp(l, ti, 0.3) }); L.px(ctx, n, a + 80, yy + sg * 50 - 14, 4, c, { a: ramp(l, ti, 0.3) }); });
  };
  S.b6_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.65 });
    const tK = at(b, "bernama KS", 8), tR = at(b, "bernama kr", 11), tG = at(b, "Git menggabungkan", 13), tJ = at(b, "JavaScript menolaknya", 16), tN = at(b, "harus diganti", 22);
    L.judul(ctx, "Masalah klasik kerja tim: nama yang sama", l, 0.3, { x: 960, y: 180, align: "center" });
    const kodeA = [{ s: "// agen orang + kendaraan", c: C.krem2 }, { s: "const KS = {...};", sorot: C.merah }, { s: "function kr(a) {...}", sorot: l > tR ? C.merah : null }], kodeB = [{ s: "// agen suasana + suara", c: C.krem2 }, { s: "const KS = {...};", sorot: C.merah }, { s: "function kr(n) {...}", sorot: l > tR ? C.merah : null }];
    if (l < tN) { L.kode(ctx, 150, 250, 760, kodeA, l, 1, { judul: "CABANG A", col: C.jingga, size: 34 }); L.kode(ctx, 1010, 250, 760, kodeB, l, 1.5, { judul: "CABANG B", col: C.emas, size: 34 }); }
    else { L.kode(ctx, 150, 250, 760, [kodeA[0], { s: "const KHS = {...};", sorot: C.hijau }, { s: "function kr(a) {...}" }], l, tN, { judul: "CABANG A", col: C.hijau, size: 34 }); L.kode(ctx, 1010, 250, 760, [kodeB[0], { s: "const KS = {...};" }, { s: "function ksr(n) {...}", sorot: C.hijau }], l, tN, { judul: "CABANG B", col: C.hijau, size: 34 }); }
    L.panelPop(ctx, 360, 600, 520, 140, l, tG, { col: C.hijau, judul: "GIT MERGE" }, (x, y) => { L.px(ctx, "✓", x + 50, y + 44, 7, C.hijau, {}); t(ctx, "tanpa protes", x + 130, y + 92, 42, { weight: 800, color: C.hijau }); });
    L.panelPop(ctx, 980, 600, 800, 200, l, tJ, { col: C.merah, judul: l < tN ? "JAVASCRIPT" : "SESUDAH DIGANTI" }, (x, y) => {
      if (l < tN) { t(ctx, "SyntaxError: Identifier 'KS'", x + 30, y + 80, 36, { weight: 700, mono: true, color: C.merah }); t(ctx, "has already been declared", x + 30, y + 130, 36, { weight: 700, mono: true, color: C.merah }); }
      else { L.px(ctx, "GAME BERJALAN", x + 400, y + 70, 7, C.hijau, { align: "center" }); } });
  };
  S.b6_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.65 });
    const tA = at(b, "membagi tugas", 8), tP = at(b, "Peran manusia", 17), tG = at(b, "pengarah dan pemeriksa", 21);
    const cx = 960, cy = 540, R = 330;
    const ap = ramp(l, 0.5, 0.4); ctx.save(); ctx.globalAlpha *= ap; L.panel(ctx, cx - 140, cy - 140, 280, 280, { col: C.emas }); ctx.translate(cx, cy + 90); ctx.fillStyle = C.krem;
    ctx.fillRect(-30, -170, 60, 60); ctx.fillStyle = C.biru; ctx.fillRect(-50, -105, 100, 90); ctx.fillStyle = C.emas; ctx.fillRect(-70, -200, 140, 20); ctx.restore(); L.px(ctx, "MANUSIA", cx, cy + 100, 4, C.emas, { align: "center", a: ap });
    for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + i * 1.256 + 0.6, x = cx + Math.cos(an) * R * 1.45, y = cy + Math.sin(an) * R * 0.95; L.ikon(ctx, "robot", x, y + Math.sin(tt * 3 + i) * 6, 8, C.toska, C.gelap, { a: ap * 0.9 }); }
    const T = [["membagi tugas", -1, -1, tA], ["memberi batas", 1, -1, at(b, "memberi batas", 10)], ["menggabungkan", -1, 1, at(b, "menggabungkan", 12)], ["menguji ulang", 1, 1, at(b, "menguji ulang", 14)]];
    T.forEach(([s, sx, sy, ti]) => { const p = pop(l, ti); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; const x = cx + sx * 460 - 190, y = cy + sy * 190 - 50;
      L.panel(ctx, x, y, 380, 100, { col: C.emas }); t(ctx, s, x + 190, y + 64, 38, { weight: 800, align: "center" }); ctx.restore(); });
    L.chip(ctx, "PERAN MANUSIA TIDAK HILANG", 960, 150, C.krem, l, tP, { align: "center", cell: 5 });
    L.chip(ctx, "PENGARAH DAN PEMERIKSA", 960, 880, C.emas, l, tG, { align: "center", cell: 6, isi: true });
  };
  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
