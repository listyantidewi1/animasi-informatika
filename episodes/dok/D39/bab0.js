/* D39 bab 0 — Kait "temuan kecil dulu": explorer generik dengan satu file umber-finch.json disorot, pertanyaan langsung;
   label spesimen Claude Desktop; garis waktu 15–27 Des; finch mengintip dari engsel laptop; empat kartu berita HN; dua pertanyaan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d39, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  const ROWS = [{ nama: "Cache", ikon: "folder", ket: "folder" }, { nama: "logs", ikon: "folder", ket: "folder" }, { nama: "config.json", ket: "2 KB" },
                { nama: "window-state.json", ket: "1 KB" }, { nama: "umber-finch.json", ket: "1 KB" }];
  function folder(ctx, l, hlAt, o = {}) {
    const rows = ROWS.map((r, i) => Object.assign({}, r, i === 4 && l >= hlAt ? { hl: "#E3B341" } : {}));
    L.explorer(ctx, o.x || 200, o.y || 250, o.w || 980, o.h || 560, "AppData > Claude", rows, l, { size: 32, a: o.a, judul: "Folder data aplikasi" });
  }
  S.b0_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tF = at(b, "umber-finch.json.", 3.6), tQ = at(b, "Apa yang sebenarnya", 5);
    folder(ctx, l, tF);
    // kursor menuju baris file
    const u = eio(clamp((l - (tF - 1.2)) / 1.0)); ctx.save(); ctx.translate(lerp(1120, 860, u), lerp(300, 742, u)); ctx.fillStyle = "#fff"; ctx.strokeStyle = C.pensil; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 42); ctx.lineTo(11, 32); ctx.lineTo(20, 52); ctx.lineTo(28, 48); ctx.lineTo(19, 29); ctx.lineTo(33, 28); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    L.catatan(ctx, 1260, 300, 520, 300, l, tQ - 0.2, (x, y, w) => { L.para(ctx, "Apa yang dilakukan file ini di laptopmu?", 36, 96, 48, w - 72, { weight: 800 }); }, { rot: 0.03 });
    L.stempel(ctx, "?", 1660, 660, l, tQ + 1.2, { size: 80, rot: 0.1 });
  };
  S.b0_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    folder(ctx, l, -1, { x: 150, y: 300, w: 760, h: 470, a: 0.9 });
    const tA = at(b, "aplikasi Claude", 1.5), tP = at(b, "programmer dan pelajar.", 4);
    L.label(ctx, 1370, 360, 1.25, ["SPESIMEN NO. 1", "Claude Desktop", "aplikasi chat AI", "untuk komputer"], { a: ramp(l, 0.2, 0.5), rot: -0.04, w: 420, h: 250, size: 36 });
    L.laptop(ctx, 1380, 700, 0.55, { a: ramp(l, tA, 0.5), layar: (x, y, w, h) => { ctx.fillStyle = "#F4F1EA"; ctx.fillRect(x, y, w, h); ctx.fillStyle = "#DCEBFF"; ctx.beginPath(); ctx.roundRect(x + w - 230, y + 40, 200, 50, 14); ctx.fill();
      ctx.fillStyle = "#E7E2D8"; ctx.beginPath(); ctx.roundRect(x + 30, y + 110, 280, 70, 14); ctx.fill(); } });
    ["programmer", "pelajar"].forEach((s, i) => L.catatan(ctx, 1040 + i * 300, 830 - 60, 260, 80, l, tP + i * 0.3, (x, y, w) => t(ctx, s, w / 2, 54, 32, { weight: 800, align: "center" }), { rot: (i ? 0.04 : -0.04), selotip: false }));
  };
  S.b0_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t15 = at(b, "lima belas", 1), t27 = at(b, "dua puluh tujuh", 2), tP = at(b, "pemeriksaan tersembunyi", 5);
    L.kepala(ctx, "Desember 2026", l, 0.1);
    const x0 = 220, x1 = 1700, y = 470; ctx.strokeStyle = C.pensil; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + (x1 - x0) * eout(clamp(l / 1.2)), y); ctx.stroke();
    for (let d = 1; d <= 31; d++) { const x = x0 + (d - 1) / 30 * (x1 - x0); if (x > x0 + (x1 - x0) * eout(clamp(l / 1.2))) break; ctx.fillStyle = C.pensil; ctx.fillRect(x - 1.5, y - (d % 5 === 0 ? 18 : 10), 3, d % 5 === 0 ? 36 : 20);
      if (d === 1 || d % 5 === 0 || d === 31) t(ctx, String(d), x, y + 52, 26, { weight: 700, color: C.pensil2, align: "center" }); }
    const xa = x0 + 14 / 30 * (x1 - x0), xb = x0 + 26 / 30 * (x1 - x0), ub = eio(clamp((l - t27) / 0.7));
    if (l > t15) { ctx.fillStyle = D.hexA(C.umber, 0.25); ctx.fillRect(xa, y - 40, (xb - xa) * ub, 80); L.selotip(ctx, xa, y - 40, 90, -0.2); }
    if (l > t15) t(ctx, "15", xa, y - 70, 44, { weight: 900, color: C.umber2, align: "center" }); if (l > t27) { t(ctx, "27", xb, y - 70, 44, { weight: 900, color: C.umber2, align: "center" }); L.selotip(ctx, xb, y + 40, 90, 0.2); }
    L.catatan(ctx, 560, 600, 800, 170, l, tP - 0.2, (x, y2, w) => { t(ctx, "pemeriksaan tersembunyi", w / 2, 78, 50, { weight: 900, align: "center", color: C.ungu }); t(ctx, "pada sebagian pengguna", w / 2, 130, 32, { weight: 600, align: "center", color: C.pensil2 }); }, { rot: -0.01 });
  };
  S.b0_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tU = at(b, "Umber Finch,", 2), tB = at(b, "burung kecil", 3.6);
    const ui = eout(clamp((l - tU) / 0.8));
    L.laptop(ctx, 640, 560, 1.05, { layar: (x, y, w, h) => { ctx.fillStyle = "#F4F1EA"; ctx.fillRect(x, y, w, h); t(ctx, "Claude Desktop", x + w / 2, y + h / 2 + 12, 38, { weight: 800, align: "center", color: C.tinta2 }); } });
    // finch mengintip dari belakang layar (kanan atas laptop)
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1920, 560 - 1.05 * 172 + 6); ctx.clip(); L.finch(ctx, 820, lerp(560 - 1.05 * 172 + 120, 560 - 1.05 * 172 - 10, ui), 1.3, tt, { intip: true, arah: -1 }); ctx.restore();
    L.label(ctx, 1450, 360, 1.2, ["NAMA SANDI", "Umber Finch"], { a: ramp(l, tU, 0.5), w: 420, h: 160, size: 48, rot: 0.03 });
    L.finch(ctx, 1450, 640, 1.2, tt, { a: ramp(l, tB, 0.5) }); L.catatan(ctx, 1260, 760, 380, 70, l, tB + 0.6, (x, y, w) => t(ctx, "cokelat tanah", w / 2, 48, 30, { weight: 700, align: "center", color: C.umber2 }), { selotip: false, rot: 0.02 });
  };
  S.b0_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tH = at(b, "Hacker News", 3), tK = at(b, "kampanye", 7);
    L.kepala(ctx, "Halaman depan Hacker News, 29 Desember", l, 0.1, { size: 46, y: 205 });
    const KB = [["Time to DeClaude", "1.981 poin"], ["Check if Claude Desktop's hidden device check ran…", "1.092 poin"], ["Removing a fraud prevention test from Claude", "1.063 poin"], ["Anthropic removes Claude feature that…", "588 poin"]];
    KB.forEach(([j, p], i) => L.catatan(ctx, 200 + (i % 2) * 780, 280 + Math.floor(i / 2) * 230, 720, 190, l, tH - 0.6 + i * 0.35, (x, y, w) => {
      t(ctx, j, 30, 80, 32, { weight: 800, fit: w - 60 }); t(ctx, p, 30, 140, 30, { mono: true, weight: 700, color: C.umber2 }); }, { rot: [-0.02, 0.015, 0.02, -0.015][i] }));
    if (l > tK) L.stempel(ctx, "AJAKAN BERHENTI LANGGANAN", 960, 770, l, tK, { size: 38, rot: -0.04 });
    L.sumber(ctx, "arsip halaman depan Hacker News, 29 Des 2026", ramp(l, tH, 0.5));
  };
  S.b0_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "Apa saja yang diperiksa", 2.5), tC = at(b, "apakah percakapan", 5), tM = at(b, "Mari kita", 8);
    L.catatan(ctx, 200, 250, 700, 330, l, tA - 0.2, (x, y, w) => { t(ctx, "1", 40, 90, 60, { weight: 900, color: C.umber }); L.para(ctx, "Apa saja yang diperiksa di laptop?", 110, 90, 46, w - 150, { weight: 800 }); }, { rot: -0.02, garis: true });
    L.catatan(ctx, 1000, 250, 700, 330, l, tC - 0.2, (x, y, w) => { t(ctx, "2", 40, 90, 60, { weight: 900, color: C.umber }); L.para(ctx, "Apakah percakapan ikut dibaca?", 110, 90, 46, w - 150, { weight: 800 }); }, { rot: 0.02, garis: true });
    // jejak kaki burung menuju kanan
    for (let i = 0; i < 9; i++) { const u = ramp(l, tM + i * 0.12, 0.2); if (u <= 0) break; ctx.save(); ctx.globalAlpha *= u; ctx.translate(300 + i * 150, 720 + (i % 2) * 34); ctx.strokeStyle = C.pensil2; ctx.lineWidth = 4;
      [-0.5, 0, 0.5].forEach(r => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(r) * 26, -Math.cos(r) * 26); ctx.stroke(); }); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 14); ctx.stroke(); ctx.restore(); }
  };
  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
