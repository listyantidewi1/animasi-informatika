/* D24 bab 0 — Kait: es kopi tumpah di tikungan, 120 kali per detik, satu file HTML tanpa engine, isi video, misi penonton. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d24, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, SX = L.SISI.x;
  const S = {};
  S.b0_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 }); L.klip(ctx, b, l, tt, { label: "KURIR SENJA" });
    L.chip(ctx, "ES KOPI MULAI TUMPAH?", 1728, 34, C.merah, l, at(b, "tumpah", 2.3), { align: "right" });
  };
  S.b0_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt);
    const tA = at(b, "bukanlah animasi", 1.2), tR = at(b, "rumus fisika", 3.2), tN = at(b, "seratus dua puluh", 4.6);
    L.panelPop(ctx, SX, 190, 540, 190, l, tA, { col: C.merah, judul: "BUKAN" }, (x, y) => { t(ctx, "animasi yang", x + 30, y + 80, 44, { weight: 800 }); t(ctx, "sudah disiapkan", x + 30, y + 140, 44, { weight: 800 });
      ctx.strokeStyle = C.merah; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x + 20, y + 160); ctx.lineTo(x + 520, y + 40); ctx.stroke(); });
    L.panelPop(ctx, SX, 440, 540, 380, l, tR, { col: C.toska, judul: "TETAPI" }, (x, y) => { t(ctx, "rumus fisika", x + 30, y + 80, 48, { weight: 800, color: C.toska });
      const n = Math.floor(clamp((l - tN) / 1.4) * 120); L.px(ctx, String(n) + "×", x + 270, y + 140, 18, C.emas, { align: "center", a: ramp(l, tN, 0.3) });
      L.px(ctx, "PER DETIK", x + 270, y + 300, 6, C.krem, { align: "center", a: ramp(l, tN + 0.8, 0.3) }); });
  };
  S.b0_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt);
    const tU = at(b, "Unity", 2.2), tE = at(b, "Unreal", 3.2), tH = at(b, "satu file HTML", 7.5), tB = at(b, "di browser", 6.4), tF = at(b, "tanpa library", 9.2);
    const rows = [["UNITY", tU, false], ["UNREAL ENGINE", tE, false], ["BROWSER", tB, true], ["1 FILE HTML", tH, true], ["LIBRARY FISIKA", tF, false]];
    rows.forEach(([s, ti, ok], i) => { const y = 200 + i * 140, p = L19.pop(l, ti, 0.4); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a;
      L.panel(ctx, SX, y, 540, 100, { col: ok ? C.hijau : C.merah }); L.px(ctx, ok ? "✓" : "×", SX + 40, y + 30, 6, ok ? C.hijau : C.merah, {});
      L.px(ctx, s, SX + 110, y + 34, 5, C.krem, {}); ctx.restore(); });
    // tanda centang tidak ada di huruf piksel: gambar manual
  };
  S.b0_4 = function (ctx, b, l, tt) {
    const tA = at(b, "Kita juga", 9.5), tM = at(b, "motor yang", 3), tP = at(b, "paket yang bisa", 5.5), tK = at(b, "kota yang terasa", 7.5), u = ramp(l, tA, 0.5);
    L.latar(ctx, tt, { gelap: lerp(0.2, 0.45, u) });
    if (l < tA) { L.klip(ctx, b, l, tt);
      const lab = l < tP ? "MOTOR SESUAI RUMUS" : l < tK ? "PAKET BISA RUSAK" : "KOTA YANG HIDUP"; L.px(ctx, lab, 1728, 46, 5, C.emas, { align: "right" }); return; }
    t(ctx, "Lima agen AI mengaudit dan memperbaiki game", 960, 230, 60, { weight: 800, align: "center", a: u, fit: 1640 });
    const nama = ["FISIKA", "KOTA", "TAMPILAN", "PERBAIKI", "PERBAIKI"];
    for (let i = 0; i < 5; i++) { const x = 360 + i * 300, p = L19.pop(l, tA + 0.4 + i * 0.25, 0.4); if (p.a <= 0) continue; ctx.save(); ctx.globalAlpha *= p.a;
      const bob = Math.sin(tt * 3 + i) * 8; L.panel(ctx, x - 120, 380, 240, 300, { col: i < 3 ? C.toska : C.jingga });
      L.ikon(ctx, "robot", x, 500 + bob, 16, i < 3 ? C.toska : C.jingga, C.gelap); L.px(ctx, nama[i], x, 620, 4, C.krem, { align: "center" }); ctx.restore(); }
    const tB = at(b, "termasuk bug", 14); L.chip(ctx, "BUG YANG HAMPIR TIDAK KAMI SADARI", 960, 760, C.merah, l, tB, { align: "center", cell: 5 });
  };
  S.b0_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.5 });
    L.panelPop(ctx, 260, 170, 1400, 700, l, 0.2, { col: C.emas, judul: "MISI KAMU" }, (x, y) => {
      t(ctx, "Setelah menonton, kamu akan memahami cara game 3D di browser menghitung:", x + 60, y + 100, 40, { weight: 700, color: C.krem2, fit: 1280 });
      const items = [["fisika motor", at(b, "fisika", 6)], ["tabrakan", at(b, "tabrakan", 7.2)], ["lalu lintas", at(b, "lalu lintas", 8)]];
      items.forEach(([s, ti], i) => { const y2 = y + 200 + i * 120, done = l > ti + 0.4; ctx.fillStyle = "#07040E"; ctx.fillRect(x + 70, y2 - 50, 60, 60);
        ctx.fillStyle = done ? C.hijau : "#2B1A44"; ctx.fillRect(x + 78, y2 - 42, 44, 44); if (done) L.px(ctx, "★", x + 100, y2 - 34, 4, C.gelap, { align: "center", bayang: false });
        t(ctx, s, x + 170, y2, 56, { weight: 800, color: done ? C.krem : C.krem2 }); });
      t(ctx, "lalu memakai polanya di game buatanmu sendiri", x + 70, y + 600, 46, { weight: 800, color: C.emas, a: ramp(l, at(b, "game buatanmu", 10), 0.5), fit: 1260 });
    });
  };
  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
