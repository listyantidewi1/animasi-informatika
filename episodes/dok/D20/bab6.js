/* D20 bab 6 — Hasil akhir dan biaya sebenarnya. Angka token dari baris "result" log T06_*.jsonl:
   Carbon input 297.113 + cache baca 1.415.517 (≈1,7 juta), output 66.171 (berpikir 30.477); Astra cache baca 2.207.358 + tulis 61.513, output 19.717;
   Fable cache tulis 88.610 + baca 191.903, output 51.743 (berpikir 32.868 → ×40 USD/juta = 1,31 USD). Claude Code menampilkan Carbon 2,79 / Astra 1,14 / Fable 2,99;
   tagihan nyata OpenRouter Carbon 2,69 / Astra 2,21; total OpenRouter 5,43 (termasuk run Astra gagal 0,38) + kredit API Fable 2,99. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, P = L.P20;
  const at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  const S = {};
  S.b6_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Menurutmu, mana yang paling lucu?", l, 0.2, { y: 210, size: 60, align: "center", x: 960 });
    L.tigaKlip(ctx, l, clamp(l - 0.8, 0, 7.99), { y: 330 });
  };
  S.b6_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const N = { carbon: "5", astra: "4,5", fable: "4,5" };
    L.URUT20.forEach((id, i) => { const x = 110 + i * 580, r = P[id];
      L.klip(ctx, "t_" + id, x, 200, 540, [6.4, 7.3, 7.7][i], { col: r.col });
      L.t(ctx, r.nama, x, 560, 36, { weight: 800, color: r.col });
      L.angkaBesar(ctx, N[id], x + 270, 720, 120, r.col, l, at(b, id === "carbon" ? "Carbon unggul" : "sama-sama", 1 + i)); });
    L.lencana(ctx, "SELERA = KOMENTARMU", 960, 850, C.kuning, l, at(b, "Tulis pilihanmu", 9), { size: 38, rot: -0.02 });
  };
  // bilah token bertumpuk
  function tumpuk(ctx, x, y, w, total, parts, u, o = {}) { let cx = x; parts.forEach(([n, col, lab]) => { const ww = w * (n / total) * eout(u); ctx.fillStyle = col; ctx.fillRect(cx, y, ww, o.h || 70);
      if (lab && ww > 120 && u > 0.6) L.t(ctx, lab, cx + 14, y + (o.h || 70) * 0.65, 26, { weight: 700, color: "#0A0A09", fit: ww - 20 }); cx += ww; }); }
  S.b6_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Ke mana modal Fable pergi?", l, 0.2, { y: 200, size: 60, kecil: "TOKEN OUTPUT FABLE" });
    const tB = at(b, "token berpikir", 6), tH = at(b, "berpikir saja", 10);
    tumpuk(ctx, 160, 320, 1600, 51743, [[32868, C.kuning, "berpikir · 32.868"], [18875, C.fable, "kode + pesan · 18.875"]], ramp(l, at(b, "lima puluh dua ribu", 2), 1));
    L.t(ctx, "51.743 token output", 160, 300, 30, { mono: true, weight: 700, color: C.ink2G, a: ramp(l, 1.5, 0.5) });
    L.t(ctx, "32.868 × $40 / 1.000.000 = $1,31", 160, 520, 50, { mono: true, weight: 800, color: C.kuning, a: ramp(l, tH, 0.5) });
    L.dompet(ctx, 1560, 760, 0.85, 3 - 1.31 * ramp(l, tH + 1, 1), C.fable, t, { label: "hampir separuh modal", a: ramp(l, tH, 0.5) });
    L.rob20(ctx, "fable", 700, 860, t, { eks: "fokus", k: 0.9, a: ramp(l, tB, 0.5) });
  };
  const TOK = { carbon: [[297113, "#2E6FB0", "input"], [1415517, D.hexA(C.carbon, 0.7), "cache"], [66171, C.kuning, "output"]], astra: [[61513, "#2A8F72", "input"], [2207358, D.hexA(C.astra, 0.7), "cache"], [19717, C.kuning, ""]], fable: [[88610, "#A85A40", ""], [191903, D.hexA(C.fable, 0.7), ""], [51743, C.kuning, ""]] };
  function papanToken(ctx, l, t, fokus, t0) { const mx = 2300000; L.URUT20.forEach((id, i) => { const y = 300 + i * 170, r = P[id], tot = TOK[id].reduce((s, p) => s + p[0], 0), baca = TOK[id][0][0] + TOK[id][1][0], a = fokus && fokus !== id ? 0.35 : 1;
      ctx.save(); ctx.globalAlpha *= a; L.t(ctx, r.nama, 160, y - 14, 34, { weight: 800, color: r.col }); tumpuk(ctx, 160, y, 1400, mx, TOK[id], ramp(l, t0 + i * 0.2, 0.8));
      L.t(ctx, "dibaca " + (baca / 1e6).toFixed(1).replace(".", ",") + " jt", 160 + 1400 * tot / mx + 20, y + 48, 32, { mono: true, weight: 800, color: C.inkG, a: ramp(l, t0 + 0.8, 0.4) }); ctx.restore(); });
    [["input baru", "#5A86B0"], ["dibaca dari cache (lebih murah)", "#7A9AB8"], ["output", C.kuning]].forEach(([s, c], i) => { const a = ramp(l, t0 + 0.6, 0.4), x = 160 + i * 420; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = c; ctx.fillRect(x, 822, 30, 30); ctx.restore(); L.t(ctx, s, x + 44, 848, 26, { weight: 600, color: C.ink2G, a }); }); }
  S.b6_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); L.judul(ctx, "Token yang dibaca dan ditulis", l, 0.2, { y: 190, size: 56 });
    papanToken(ctx, l, t, "carbon", 0.4);
    L.lencana(ctx, "MURAH PER TOKEN = BEKERJA LEBIH LAMA", 1180, 760, C.carbon, l, at(b, "Harga per token", 6), { size: 30 });
  };
  S.b6_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); L.judul(ctx, "Token yang dibaca dan ditulis", l, 0, { y: 190, size: 56 });
    papanToken(ctx, l, t, "astra", -1);
    L.lencana(ctx, "OUTPUT HANYA ±20 RIBU", 1300, 760, C.astra, l, at(b, "hanya menulis", 8), { size: 32 });
  };
  S.b6_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Angka di Claude Code vs tagihan asli", l, 0.2, { y: 200, size: 56, kecil: "AWAS" });
    const tA = at(b, "Untuk Astra", 4);
    [["carbon", 2.79, 2.69], ["astra", 1.14, 2.21]].forEach(([id, cc, real], i) => { const y = 340 + i * 250, r = P[id], u = ramp(l, i ? tA : 1, 0.8);
      L.t(ctx, r.nama, 160, y - 20, 36, { weight: 800, color: r.col, a: u });
      ctx.fillStyle = "rgba(238,238,236,0.35)"; ctx.fillRect(160, y, 450 * cc * eout(u), 60); L.t(ctx, "Claude Code: $" + cc.toFixed(2).replace(".", ","), 180 + 450 * cc * eout(u), y + 44, 30, { mono: true, weight: 700, color: C.ink2G, a: u });
      ctx.fillStyle = r.col; ctx.fillRect(160, y + 74, 450 * real * eout(ramp(l, (i ? tA : 1) + 1.5, 0.8)), 60); L.t(ctx, "tagihan asli: $" + real.toFixed(2).replace(".", ","), 180 + 450 * real * eout(ramp(l, (i ? tA : 1) + 1.5, 0.8)), y + 118, 30, { mono: true, weight: 800, color: C.inkG, a: ramp(l, (i ? tA : 1) + 1.5, 0.5) }); });
    L.lencana(ctx, "≈ 2×", 1600, 760, C.gagal, l, at(b, "dua kali lipat", tA + 4), { size: 64, isi: true });
    L.t(ctx, "selalu periksa dasbor penyedia", 960, 880, 34, { weight: 700, color: C.kuning, align: "center", a: ramp(l, at(b, "selalu periksa", 12), 0.5) });
  };
  S.b6_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const R = [["Gemini 4 Carbon (OpenRouter)", "$2,69"], ["GPT-6.2 Astra (OpenRouter)", "$2,21"], ["Astra percobaan gagal (402)", "$0,38"], ["tercatat terlambat di antara run", "$0,15"], ["Fable 5.2 (kredit API Anthropic)", "$2,99"]];
    ctx.save(); ctx.fillStyle = "#F4EEDF"; ctx.fillRect(560, 170, 800, 700); ctx.restore();
    L.t(ctx, "STRUK UJI 3D", 960, 240, 44, { mono: true, weight: 800, color: "#1A1512", align: "center" });
    R.forEach(([n, v], i) => { const a = ramp(l, 0.5 + i * 0.5, 0.4); L.t(ctx, n, 610, 330 + i * 70, 30, { mono: true, weight: 600, color: "#1A1512", a, fit: 560 }); L.t(ctx, v, 1310, 330 + i * 70, 30, { mono: true, weight: 800, color: "#1A1512", align: "right", a }); });
    const tT = at(b, "Jumlahnya", 8), a = ramp(l, tT, 0.5);
    ctx.save(); ctx.globalAlpha *= a; ctx.setLineDash([10, 8]); ctx.strokeStyle = "#1A1512"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(610, 700); ctx.lineTo(1310, 700); ctx.stroke(); ctx.restore();
    L.t(ctx, "TOTAL ≈ $8,42", 610, 770, 46, { mono: true, weight: 800, color: "#1A1512", a });
    L.t(ctx, "≈ Rp150.000", 1310, 830, 34, { mono: true, weight: 700, color: "#8E1C14", align: "right", a: ramp(l, at(b, "seratus lima puluh", tT + 2), 0.5) });
  };
  L.reg20(6, S);
})(typeof window !== "undefined" ? window : globalThis);
