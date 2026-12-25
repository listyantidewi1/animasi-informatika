/* D33 bab 6 — Merapikan backup lama dari gudang: kenapa perlu, aturan simpan 7/4/6, dry-run, skrip + timer di gudang. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d33, C = L.C, ramp = L.ramp, at = L.at, t = L.t;
  const { clamp, lerp, eio } = D;
  const S = {};
  S.b6_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.judul(ctx, "Gudang lama-kelamaan akan penuh", l, 0.2, { y: 190, size: 58 });
    const tA = at(b, "aturan simpan"), tG = at(b, "di mesin gudang");
    // malam demi malam: snapshot menumpuk
    const n = Math.min(28, Math.floor(clamp((l - 0.5) / Math.max(1, tA - 0.5)) * 28));
    for (let i = 0; i < n; i++) { const x = 200 + (i % 14) * 78, y = 330 + Math.floor(i / 14) * 110; L.snap(ctx, x + 30, y, 0.5, "", C.gudang); }
    L.mesin(ctx, 1560, 760, 0.85, "gudang", tt, { glow: l > tG ? true : null });
    ctx.fillStyle = "#10182A"; ctx.fillRect(1740, 420, 60, 330); const f = clamp(n / 28) * 0.95; ctx.fillStyle = f > 0.75 ? C.merah : C.gudang; ctx.fillRect(1746, 750 - 324 * f, 48, 324 * f - 6);
    D.post(c => { L.chip(c, "aturan simpan", 700, 640, C.kuning, ramp(l, tA, 0.4), { align: "center", sans: true, size: 36 });
      L.chip(c, "dijalankan di gudang, bukan dari toko", 700, 720, C.gudang, ramp(l, tG, 0.4), { align: "center", sans: true, size: 36 }); });
  };
  S.b6_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.15 });
    L.judul(ctx, "7 harian · 4 mingguan · 6 bulanan", l, 0.2, { y: 200, size: 60, kecil: "ATURAN SIMPAN" });
    const tD = at(b, "tujuh snapshot"), tW = at(b, "empat mingguan"), tM = at(b, "enam bulanan"), tP = at(b, "penyerang sering"), tT = at(b, "sudah tercemar");
    const ROW = [["harian", C.gudang, ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"], tD], ["mingguan", C.kuning, ["mg 4", "mg 3", "mg 2", "mg 1"], tW], ["bulanan", C.ungu, ["Jul", "Agu", "Sep", "Okt", "Nov", "Des"], tM]];
    ROW.forEach(([nama, col, ks, t0], r) => { const y = 330 + r * 150, a0 = ramp(l, t0 - 0.2, 0.4); if (a0 <= 0) return;
      t(ctx, nama, 170, y + 62, 40, { weight: 800, color: col, a: a0 });
      const x0 = 470, wbox = (1750 - x0) / 7; ks.forEach((k, i) => { const x = x0 + (7 - ks.length + i) * wbox, a = ramp(l, t0 + i * 0.12, 0.3); if (a <= 0) return;
        ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = D.hexA(col, 0.18); ctx.beginPath(); ctx.roundRect(x + 8, y, wbox - 16, 100, 14); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
        L.gembok(ctx, x + wbox / 2, y + 46, 0.4, col); t(ctx, k, x + wbox / 2, y + 90, 24, { mono: true, weight: 700, color: C.ink, align: "center" }); ctx.restore(); }); });
    t(ctx, "← lebih lama", 470, 820, 28, { weight: 700, color: C.ink2, a: ramp(l, tW, 0.4) }); 
    const aP = ramp(l, tP, 0.6); if (aP > 0) { ctx.save(); ctx.globalAlpha *= aP; const x = 1750 - (1750 - 470) / 7 * 3.4; ctx.fillStyle = "rgba(255,77,94,0.16)"; ctx.fillRect(x, 310, 1760 - x, 290); ctx.strokeStyle = C.merah; ctx.setLineDash([12, 8]); ctx.lineWidth = 4; ctx.strokeRect(x, 310, 1760 - x, 290); ctx.setLineDash([]); ctx.restore(); }
    D.post(c => L.chip(c, "yang terbaru bisa saja sudah tercemar", 1750, 820, C.merah, ramp(l, tT - 0.6, 0.4), { align: "right", sans: true, size: 32 }));
  };
  S.b6_4 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt);
    D.post(c => L.lencana(c, "--dry-run: belum menghapus apa pun", 1300, 760, C.kuning, l, at(b, "tanpa benar-benar"), { size: 34, mono: true })); };
  S.b6_6 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt); };
  S.b6_7 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt, { sorotBerkas: ["OnCalendar"] }); };
  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
