/* D28 bab 1 — Cara AI ditagih: kalimat keluhan dipotong menjadi token, token masukan vs keluaran, papan menu harga per juta
   token kelima model, "harga sama ≠ tagihan sama", dan langganan dengan kuota mingguan dalam persen. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d28, C = L.C, M = L.M;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  const uang = v => "$" + (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(".", ","));
  const TOK = ["Stok", " gor", "engan", " ber", "kurang", " empat", ",", " pada", "hal", " yang", " di", "beli", " hanya", " satu", "."];
  const TCOL = ["#F7E07A", "#F6A9BD", "#9CD6F2", "#8FE0A6", "#C99BFF", "#F4A261"];
  S.b1_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tT = at(b, "potongan teks", 4), tI = at(b, "kata bahasa Indonesia", 8);
    L.tulis(ctx, "“Stok gorengan berkurang empat, padahal yang dibeli hanya satu.”", 960, 270, 52, l, 0.4, { align: "center", color: C.kapur, dur: 1.4 });
    // chip token
    ctx.font = `800 50px ${L.MONO}`; let x = 150, y = 520; const pos = [];
    TOK.forEach((s, i) => { const w = ctx.measureText(s.replace(" ", "·")).width + 28; if (x + w > 1770) { x = 150; y += 120; } pos.push([x, y, w]); x += w + 14; });
    TOK.forEach((s, i) => { const p = L.pop(l, tT + i * 0.12); if (p.a <= 0) return; const [x, y, w] = pos[i]; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 20);
      ctx.fillStyle = TCOL[i % TCOL.length]; ctx.beginPath(); ctx.roundRect(x, y - 62, w, 84, 14); ctx.fill();
      t(ctx, s.replace(" ", "·"), x + 14, y, 50, { mono: true, weight: 800, color: C.tinta }); ctx.restore(); });
    t(ctx, `${TOK.length} token`, 960, 830, 54, { weight: 900, color: C.kuning, align: "center", kapur: true, a: ramp(l, tT + 2, 0.5) });
    if (l > tI) { L.lingkari(ctx, pos[1][0] + (pos[1][2] + pos[2][2] + 14) / 2, pos[1][1] - 20, (pos[1][2] + pos[2][2]) / 2 + 40, 70, l, tI, { col: C.pink });
      t(ctx, "satu kata, dua token", pos[1][0] + 20, pos[1][1] - 110, 36, { weight: 800, color: C.pink, kapur: true, a: ramp(l, tI + 0.4, 0.4) }); }
    t(ctx, "contoh pemotongan; tiap model memotong dengan caranya sendiri", 960, 900, 28, { weight: 600, color: C.kapur2, align: "center", a: ramp(l, tT + 2.5, 0.5) });
  };
  S.b1_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tM = at(b, "Token masukan", 2), tK = at(b, "Token keluaran", 8), tH = at(b, "selalu lebih mahal", 13);
    L.gelas(ctx, "helium", 960, 640, 1.6, { nama: "model AI", namaCol: C.kapur, a: ramp(l, 0.2, 0.5) });
    // masukan: berkas kode masuk dari kiri
    L.kertas(ctx, 130, 330, 470, 330, l, tM, (X, Y, w) => { t(ctx, "MASUKAN", 30, 58, 30, { weight: 900, color: "#2F6B57" });
      ["perintah + keluhan", "Kasir.php", "LaporanController.php", "hasil test…"].forEach((s, i) => t(ctx, s, 30, 120 + i * 50, 30, { mono: true, weight: 600, color: C.tinta, fit: w - 60 })); }, { rot: -0.02, aksen: "#2F6B57" });
    L.panah(ctx, 620, 500, 820, 500, l, tM + 0.8, { col: C.kapur });
    t(ctx, "semua yang DIBACA", 365, 720, 36, { weight: 800, color: C.kapur, align: "center", kapur: true, a: ramp(l, tM + 1, 0.4) });
    L.kertas(ctx, 1320, 330, 470, 330, l, tK, (X, Y, w) => { t(ctx, "KELUARAN", 30, 58, 30, { weight: 900, color: C.merah });
      ["kode perbaikan", "test baru", "LAPORAN.md", "penjelasan…"].forEach((s, i) => t(ctx, s, 30, 120 + i * 50, 30, { mono: true, weight: 600, color: C.tinta, fit: w - 60 })); }, { rot: 0.02, aksen: C.merah });
    L.panah(ctx, 1100, 500, 1300, 500, l, tK + 0.8, { col: C.kapur });
    t(ctx, "semua yang DITULIS", 1555, 720, 36, { weight: 800, color: C.kapur, align: "center", kapur: true, a: ramp(l, tK + 1, 0.4) });
    L.lencana(ctx, "harga keluaran ±5× masukan", 1555, 820, C.pink, l, tH, { size: 36 });
  };
  S.b1_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const fr = ["Gemini Helium", "Gemini Neon", "Claude Opus 5.5", "Claude Fable 5.2", "GPT-6.3 Astra"];
    const rows = L.URUT.map((k, i) => ({ k, kiri: uang(M[k].harga[0]), kanan: uang(M[k].harga[1]), t0: at(b, fr[i], 2 + i * 3), sorot: k === "helium" && l > at(b, "Claude Opus 5.5", 9) }));
    L.papanHarga(ctx, 140, 170, 1640, rows, l, 0.2, { kolom: ["masukan", "keluaran"], rh: 128 });
    L.sumber(ctx, "openrouter.ai/models, harga per 1 juta token, dicek 19 Des 2026", ramp(l, 0.5, 0.5));
  };
  S.b1_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tL = at(b, "lebih dari lima kali", 1.5), tT = at(b, "hampir tidak pernah sama", 5), tP = at(b, "Model yang lebih pintar", 8), tM = at(b, "model murah bisa berputar-putar", 12);
    L.judul(ctx, "token sama → tagihan beda 5×", l, 0.3, { y: 180, size: 56 });
    L.batang(ctx, 160, 300, 1600, [{ k: "helium", v: 1.5, lab: "$1,50" }, { k: "fable", v: 8, lab: "$8" }, { k: "astra", v: 8, lab: "$8" }], l, tL, { rh: 90, maks: 8, labelW: 260 });
    if (l > tT) { const u = ramp(l, tT, 0.5); ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = C.pink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(150, 600); ctx.lineTo(1770, 600); ctx.stroke(); ctx.restore();
      t(ctx, "…tetapi jumlah tokennya hampir tidak pernah sama", 960, 650, 44, { weight: 800, color: C.pink, align: "center", kapur: true, a: u }); }
    // dua gelas: satu langsung, satu berputar
    const p1 = ramp(l, tP, 0.5), p2 = ramp(l, tM, 0.5);
    if (p1 > 0) { L.gelas(ctx, "fable", 560, 900, 0.9, { nama: false, a: p1 }); L.panah(ctx, 640, 820, 900, 820, l, tP + 0.3, { col: C.hijau });
      t(ctx, "sedikit token, langsung jadi", 650, 770, 34, { weight: 800, color: C.hijau, kapur: true, a: p1 }); }
    if (p2 > 0) { L.gelas(ctx, "helium", 1180, 900, 0.9, { nama: false, a: p2 }); ctx.save(); ctx.globalAlpha *= p2; ctx.strokeStyle = C.kuning; ctx.lineWidth = 6; ctx.beginPath();
      ctx.arc(1380, 820, 50, tt * 3, tt * 3 + 5); ctx.stroke(); ctx.restore(); t(ctx, "berputar-putar → bisa lebih mahal", 1180, 770, 34, { weight: 800, color: C.kuning, kapur: true, a: p2 }); }
  };
  S.b1_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tL = at(b, "langganan", 1), tA = at(b, "Antigravity CLI", 4), tK = at(b, "kuota mingguan", 8);
    L.kertas(ctx, 160, 220, 720, 520, l, tL, (X, Y, w, h) => { ctx.fillStyle = "#2F6B57"; ctx.fillRect(0, 0, w, 90); t(ctx, "LANGGANAN GEMINI", w / 2, 60, 40, { weight: 900, color: "#FFF", align: "center" });
      t(ctx, "Helium", 60, 190, 50, { weight: 900, color: C.tinta }); t(ctx, "Neon", 60, 270, 50, { weight: 900, color: C.tinta });
      t(ctx, "tanpa tagihan per token", 60, 370, 36, { weight: 700, color: C.tinta2 }); t(ctx, "dipakai lewat Antigravity CLI", 60, 430, 36, { weight: 700, color: C.tinta2 }); }, { rot: -0.015 });
    L.terminal(ctx, 1000, 220, 760, 240, [{ s: "$ agy usage", col: C.kuning }, "", { s: "kuota mingguan  ██████████░░  …%", col: C.kapur }], { a: ramp(l, tA, 0.5), judul: "Antigravity CLI", size: 30 });
    // meteran kuota
    const u = ramp(l, tK, 0.6); if (u > 0) { const x = 1000, y = 560, w = 760; ctx.save(); ctx.globalAlpha *= u; t(ctx, "kuota mingguan", x, y, 40, { weight: 800, color: C.kapur, kapur: true });
      ctx.strokeStyle = C.kapur; ctx.lineWidth = 4; ctx.strokeRect(x, y + 30, w, 70); const v = lerp(1, 0.62, clamp((l - tK - 0.5) / 2.5)); ctx.fillStyle = M.helium.col; ctx.fillRect(x + 6, y + 36, (w - 12) * v, 58);
      t(ctx, Math.round(v * 100) + "%", x + w, y - 4, 64, { weight: 900, color: C.kuning, align: "right", kapur: true }); t(ctx, "berkurang setiap dipakai, pulih tiap minggu", x, y + 160, 30, { weight: 600, color: C.kapur2 }); ctx.restore(); }
  };
  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
