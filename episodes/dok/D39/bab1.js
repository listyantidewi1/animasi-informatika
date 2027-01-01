/* D39 bab 1 — Bagaimana modul ditemukan: pengembang mengutak-atik (bukan pengumuman resmi), Electron dibongkar, laporan LiteLoaderCC,
   modul terenkripsi AES-256-GCM berisi WebAssembly, kunci dikirim server ±30 detik setelah login, dua laptop beda nasib, menyebar di X/HN. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d39, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  function modul(ctx, x, y, s, l, buka, o = {}) { // kotak modul: gembok + isi program WebAssembly
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = "rgba(0,0,0,0.22)"; ctx.fillRect(-190, -110, 400, 260); ctx.fillStyle = "#5A4A3A"; ctx.fillRect(-200, -120, 400, 260); ctx.strokeStyle = C.pensil; ctx.lineWidth = 5; ctx.strokeRect(-200, -120, 400, 260);
    const bk = clamp(buka); ctx.fillStyle = "#1F2328"; ctx.fillRect(-180, -100, 360, 220);
    if (bk > 0) { ctx.save(); ctx.globalAlpha *= bk; for (let i = 0; i < 6; i++) { ctx.fillStyle = ["#7BD389", "#E3B341", "#8FB8DE"][i % 3]; ctx.fillRect(-160, -80 + i * 34, 120 + ((i * 53) % 160), 14); }
      t(ctx, "WebAssembly", 0, 108, 30, { weight: 800, mono: true, color: "#E6EDF3", align: "center" }); ctx.restore(); }
    if (bk < 1) { ctx.save(); ctx.globalAlpha *= 1 - bk; ctx.fillStyle = "#3A3F45"; ctx.fillRect(-180, -100, 360, 220); for (let i = 0; i < 9; i++) t(ctx, "a9f3 0c7e 51bd e2", -160, -64 + i * 22, 18, { mono: true, weight: 500, color: "#8A9199" }); ctx.restore(); }
    ctx.restore(); if (o.gembok !== false) L.gembok(ctx, x + 150 * s, y - 120 * s, 0.9 * s, o.gembokBuka || 0, { label: o.label });
  }
  S.b1_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "pengumuman resmi,", 1.5), tK = at(b, "para pengembang", 3.5);
    L.catatan(ctx, 220, 260, 620, 260, l, 0.2, (x, y, w) => { t(ctx, "PENGUMUMAN RESMI", 40, 70, 30, { mono: true, weight: 800, color: C.pensil2, ls: 2 }); L.para(ctx, "(tidak ada)", 40, 150, 44, w - 80, { weight: 700, color: C.pensil2 }); }, { rot: -0.03 });
    if (l > tP + 0.5) L.stempel(ctx, "BUKAN DARI SINI", 530, 560, l, tP + 0.5, { size: 40 });
    L.laptop(ctx, 1380, 520, 0.95, { a: ramp(l, tK - 0.3, 0.5), layar: (x, y, w, h) => { ctx.fillStyle = "#1F2328"; ctx.fillRect(x, y, w, h); for (let i = 0; i < 6; i++) { ctx.fillStyle = "#8FB8DE"; ctx.fillRect(x + 30, y + 30 + i * 38, 90 + (i * 61) % 240, 12); } } });
    // obeng
    const u = ramp(l, tK, 0.5); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; ctx.translate(1660, 720); ctx.rotate(-0.7 + Math.sin(tt * 3) * 0.05); ctx.fillStyle = "#C8312B"; ctx.beginPath(); ctx.roundRect(-20, -100, 40, 110, 10); ctx.fill(); ctx.fillStyle = "#9AA0A6"; ctx.fillRect(-5, 10, 10, 120); ctx.restore(); }
    L.catatan(ctx, 1100, 760 - 30, 560, 80, l, tK + 0.4, (x, y, w) => t(ctx, "pengembang yang penasaran", w / 2, 52, 32, { weight: 800, align: "center" }), { selotip: false, rot: 0.02 });
  };
  S.b1_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tE = at(b, "Electron,", 2), tB = at(b, "dibongkar", 3.5);
    L.label(ctx, 520, 300, 1.15, ["DIBANGUN DENGAN", "Electron"], { a: ramp(l, tE - 0.2, 0.5), w: 400, h: 150, size: 48 });
    const bk = eio(clamp((l - tB) / 0.9));
    L.laptop(ctx, 600, 640, 0.9, { layar: (x, y, w, h) => { ctx.fillStyle = "#F4F1EA"; ctx.fillRect(x, y, w, h); t(ctx, "Claude Desktop", x + w / 2, y + h / 2 + 12, 36, { weight: 800, align: "center", color: C.tinta2 }); } });
    const F = ["app.asar", "main.js", "index.html", "preload.js", "modul terenkripsi ?"];
    F.forEach((s, i) => { const u = clamp(bk * 1.6 - i * 0.15); if (u <= 0) return; const x = lerp(700, 1120 + (i % 2) * 330, eout(u)), y = lerp(560, 280 + i * 105, eout(u));
      L.catatan(ctx, x, y, 300, 80, null, null, (x0, y0, w) => t(ctx, s, 24, 52, i === 4 ? 26 : 30, { mono: true, weight: 700, color: i === 4 ? C.ungu : C.pensil, fit: w - 40 }), { a: u, selotip: false, rot: (i - 2) * 0.02 }); });
  };
  S.b1_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tL = at(b, "laporan teknis", 2), tA = at(b, "adalah proyek plugin", 6), tH = at(b, "menghindari deteksi.", 10);
    L.catatan(ctx, 220, 230, 820, 420, l, tL - 0.4, (x, y, w) => { t(ctx, "± 25 DESEMBER 2026", 40, 70, 28, { mono: true, weight: 800, color: C.umber2, ls: 2 });
      t(ctx, "Laporan teknis", 40, 150, 56, { weight: 900 }); t(ctx, "LiteLoaderCC", 40, 230, 48, { weight: 800, mono: true, color: C.ungu });
      L.para(ctx, "\"satu modul yang aneh\"", 40, 320, 36, w - 80, { weight: 600, color: C.pensil2 }); }, { rot: -0.02, garis: true });
    L.label(ctx, 1450, 330, 1.05, ["SIAPA MEREKA", "plugin tidak resmi", "untuk Claude Desktop"], { a: ramp(l, tA, 0.5), w: 480, h: 200, size: 36 });
    L.label(ctx, 1450, 600, 1.05, ["CATATAN", "juga membuat plugin", "untuk menghindari deteksi"], { a: ramp(l, tH - 1.2, 0.5), w: 480, h: 200, size: 36, warna: "#E6D9F2", rot: 0.03 });
    L.sumber(ctx, "LiteLoaderCC, claude-risk-control-report (Des 2026)", ramp(l, tL, 0.5));
  };
  S.b1_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tE = at(b, "dienkripsi", 2.5), tW = at(b, "WebAssembly.", 5);
    modul(ctx, 760, 520, 1.25, l, ramp(l, tW - 0.3, 0.8), {});
    L.catatan(ctx, 1260, 300, 520, 210, l, tE, (x, y, w) => { t(ctx, "dienkripsi", 36, 80, 46, { weight: 900, color: C.ungu }); t(ctx, "AES-256-GCM", 36, 150, 40, { mono: true, weight: 700 }); }, { rot: 0.03 });
    L.catatan(ctx, 1260, 560, 520, 160, l, tW, (x, y, w) => { t(ctx, "isi: program", 36, 70, 34, { weight: 600, color: C.pensil2 }); t(ctx, "WebAssembly", 36, 125, 44, { mono: true, weight: 800 }); }, { rot: -0.02 });
  };
  S.b1_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "dikirim oleh server", 3), tT = at(b, "tiga puluh detik", 6.5);
    L.server(ctx, 1500, 420, 1.1, tt, { label: "server" });
    L.laptop(ctx, 470, 600, 0.75, { layar: (x, y, w, h) => { ctx.fillStyle = "#F4F1EA"; ctx.fillRect(x, y, w, h); t(ctx, "login ✓", x + w / 2, y + h / 2 + 12, 40, { weight: 800, align: "center", color: C.hijau }); } });
    const u = clamp((l - tS) / 1.4);
    L.migrasi(ctx, 1380, 330, 600, 420, u, tt, { tinggi: 140, label: "kunci", benda: u < 1 ? (mx, my) => L.kunci(ctx, mx, my, 1.0, { rot: Math.sin(tt * 4) * 0.1 }) : null });
    if (u >= 1) L.kunci(ctx, 640, 440, 1.0, { rot: -0.2 });
    // jam tiga puluh detik
    const uj = ramp(l, tT - 0.3, 0.4); if (uj > 0) { ctx.save(); ctx.globalAlpha *= uj; const cx = 960, cy = 640; ctx.fillStyle = C.putih; ctx.beginPath(); ctx.arc(cx, cy, 90, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = C.pensil; ctx.lineWidth = 5; ctx.stroke();
      const p = clamp((l - tT) / 2); ctx.fillStyle = D.hexA(C.umber, 0.35); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 84, -Math.PI / 2, -Math.PI / 2 + Math.PI * p); ctx.fill();
      t(ctx, "± 30 detik", cx, cy + 140, 40, { weight: 900, align: "center", color: C.umber2 }); t(ctx, "setelah login", cx, cy + 186, 30, { weight: 600, align: "center", color: C.pensil2 }); ctx.restore(); }
  };
  S.b1_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "diam saja", 2.5), tP = at(b, "menjalankan pemeriksaan", 5), tS = at(b, "keputusan dari server.", 7);
    L.server(ctx, 960, 330, 0.8, tt, { a: ramp(l, tS - 0.6, 0.5) });
    [[520, tD, false, "diam saja"], [1400, tP, true, "memeriksa"]].forEach(([x, t0, buka, lbl]) => {
      L.laptop(ctx, x, 600, 0.7, { a: ramp(l, t0 - 0.6, 0.5), layar: (x0, y0, w, h) => { ctx.fillStyle = "#F4F1EA"; ctx.fillRect(x0, y0, w, h); } });
      L.gembok(ctx, x, 560, 0.7, buka ? ramp(l, t0, 0.6) : 0, { a: ramp(l, t0 - 0.4, 0.5) });
      L.catatan(ctx, x - 160, 790 - 40, 320, 74, l, t0, (x0, y0, w) => t(ctx, lbl, w / 2, 50, 34, { weight: 800, align: "center", color: buka ? C.ungu : C.pensil2 }), { selotip: false }); });
    if (l > tS) { L.migrasi(ctx, 900, 400, 560, 470, clamp((l - tS) / 0.8), tt, { tinggi: 40, col: C.pensil2 }); L.migrasi(ctx, 1020, 400, 1360, 470, clamp((l - tS) / 0.8), tt, { tinggi: 40, col: C.ungu }); }
  };
  S.b1_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tX = at(b, "di X", 2), tH = at(b, "Hacker News,", 3), tQ = at(b, "mulai bertanya", 5);
    L.catatan(ctx, 200, 280, 560, 240, l, tX - 0.3, (x, y, w) => { t(ctx, "X", 40, 110, 90, { weight: 900 }); t(ctx, "unggahan pertama", 150, 100, 34, { weight: 700, color: C.pensil2 }); }, { rot: -0.03 });
    L.catatan(ctx, 860, 280, 560, 240, l, tH - 0.3, (x, y, w) => { t(ctx, "Hacker News", 40, 110, 56, { weight: 900 }); t(ctx, "ribuan komentar", 40, 180, 34, { weight: 700, color: C.pensil2 }); }, { rot: 0.02 });
    if (l > tH) L.panah(ctx, 770, 400, 850, 400, C.umber2, clamp((l - tH) / 0.5), { lw: 6 });
    ["?", "?", "?"].forEach((s, i) => L.stempel(ctx, s, 600 + i * 330, 680, l, tQ + i * 0.25, { size: 70, rot: (i - 1) * 0.15 }));
    L.finch(ctx, 1640, 560, 0.95, tt, { a: ramp(l, tQ, 0.5), kaca: true, arah: -1 });
  };
  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
