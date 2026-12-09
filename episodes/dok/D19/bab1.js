/* D19 bab 1 — Peserta dan aturan main: Claude Code, alamat server model, tujuh peserta, keadilan perbandingan, aturan uji. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  S.b1_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Claude Code = agen coding di terminal", l, 0.2, { y: 200, size: 60, kecil: "APA ITU" });
    const st = [[D.at(b, "membaca berkas"), "baca berkas", 520], [D.at(b, "menulis kode"), "tulis kode", 960], [D.at(b, "menjalankan perintah"), "jalankan perintah", 1400]];
    st.forEach(([t0, s, x], i) => { const a = ramp(l, t0 - 0.2, 0.4); L.kotak(ctx, x - 190, 430, 380, 150, s, null, C.merah, a, { size: 40 });
      if (i < 2) L.panah(ctx, x + 200, 505, x + 250, 505, C.inkG, ramp(l, st[i + 1][0] - 0.3, 0.3)); });
    const tS = D.at(b, "sampai tugasnya"), ua = ramp(l, tS - 0.2, 0.6);
    if (ua > 0) { ctx.save(); ctx.globalAlpha *= ua; ctx.strokeStyle = C.inkG; ctx.lineWidth = 4; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(1400, 590); ctx.lineTo(1400, 690); ctx.lineTo(520, 690); ctx.lineTo(520, 600); ctx.stroke(); ctx.setLineDash([]);
      L.t(ctx, "ulangi sampai selesai", 960, 740, 34, { weight: 700, color: C.kuning, align: "center" }); ctx.restore(); }
    L.perintah(ctx, 130, 250, 500, "claude", 1, t, { size: 40, h: 84, a: ramp(l, 0.1, 0.4) });
  };
  S.b1_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tN = D.at(b, "Namun, alamat"), tL = D.at(b, "termasuk model");
    L.kotak(ctx, 130, 400, 420, 200, "Claude Code", "di laptopmu", C.merah, ramp(l, 0, 0.4), { size: 46 });
    L.t(ctx, "ANTHROPIC_BASE_URL", 600, 380, 30, { mono: true, weight: 700, color: C.kuning, a: ramp(l, tN, 0.4) });
    const tj = [["server Claude", "bawaan · berbayar", C.claude, 0.3, 220], ["model lain di cloud", "OpenRouter", C.cloud, tN + 0.6, 450], ["model di laptop sendiri", "localhost:11434 · Ollama", C.lokal, tL, 680]];
    tj.forEach(([j, s, col, t0, y], i) => { const a = ramp(l, t0, 0.5); L.panah(ctx, 560, 500, 1180, y + 70, col, a, { putus: i > 0 && l < t0 + 0.5 });
      L.kotak(ctx, 1200, y, 600, 140, j, s, col, a, { size: 36, monoSub: i === 2 }); });
  };
  const grupA = (b, l) => k => ({ lokal: ramp(l, 0.2, 0.5), cloud: b.id >= "b1_4" ? ramp(l, b.id === "b1_4" ? 0.2 : -1, 0.5) : 0, claude: b.id >= "b1_5" ? ramp(l, b.id === "b1_5" ? 0.2 : -1, 0.5) : 0 })[k];
  S.b1_3 = function (ctx, b, l, t) { L.latar(ctx, "gelap", t); const t4 = D.at(b, "Qwen tiga koma lima dengan empat"), t9 = D.at(b, "Qwen tiga koma lima dengan sembilan"), tN = D.at(b, "dan Nemotron");
    L.papan(ctx, l, t, { grup: grupA(b, l), redup: id => ({ q4: 1 - ramp(l, t4 - 0.2, 0.4), q9: 1 - ramp(l, t9 - 0.2, 0.4), n30: 1 - ramp(l, tN - 0.2, 0.4) })[id] || 0 }); };
  S.b1_4 = function (ctx, b, l, t) { L.latar(ctx, "gelap", t); const tN = D.at(b, "Nemotron versi"), tG = D.at(b, "dan GLM");
    L.papan(ctx, l, t, { grup: grupA(b, l), redup: id => ({ nf: 1 - ramp(l, tN - 0.2, 0.4), glm: 1 - ramp(l, tG - 0.2, 0.4) })[id] || 0 }); };
  S.b1_5 = function (ctx, b, l, t) { L.latar(ctx, "gelap", t); L.papan(ctx, l, t, { grup: grupA(b, l) }); };
  S.b1_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tP = D.at(b, "sebagai patokan"), tK = D.at(b, "kelas biaya");
    L.papan(ctx, l, t, { redup: id => (id === "opus" || id === "haiku") ? 0.5 * ramp(l, tP, 0.4) : 0 });
    L.lencana(ctx, "PATOKAN, BUKAN LAWAN", 1530, 820, C.claude, l, tP, { size: 34, rot: -0.03 });
    const u = ramp(l, tK, 0.5); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; [130, 700].forEach(x => { ctx.strokeStyle = C.kuning; ctx.lineWidth = 4; ctx.setLineDash([12, 8]); ctx.strokeRect(x - 14, 186, 548, 680); }); ctx.setLineDash([]); ctx.restore(); }
  };
  S.b1_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tK = D.at(b, "kandang lawan"), tN = D.at(b, "Perbandingan yang paling adil"), tD = D.at(b, "dua kali");
    L.papan(ctx, l, t, { redup: id => (id === "n30" || id === "nf") ? 0 : 0.8 * ramp(l, tN, 0.5), hl: id => (id === "n30" || id === "nf") ? ramp(l, tD, 0.4) : 0 });
    const a = L.kartuPos("n30"), c = L.kartuPos("nf"), u = ramp(l, tD + 0.3, 0.6);
    L.panah(ctx, a.x + a.w + 6, a.y + 18 + a.h / 2, c.x - 6, c.y + 18 + c.h / 2, C.kuning, u, { putus: true });
    L.t(ctx, "model yang sama", (a.x + a.w + c.x) / 2, c.y + 300, 32, { weight: 800, color: C.kuning, align: "center", a: u });
    L.lencana(ctx, "dirancang untuk Claude", 1530, 160, C.claude, l, tK - 1.2, { size: 30 });
  };
  S.b1_8 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); L.judul(ctx, "Aturan main", l, 0.1, { y: 200, size: 66 });
    L.butir(ctx, [{ s: "prompt yang sama persis", at: D.at(b, "prompt yang sama") }, { s: "salinan proyek yang sama", at: D.at(b, "salinan proyek") }, { s: "batas waktu 45 menit", at: D.at(b, "batas waktu") },
      { s: "test lulus?", at: D.at(b, "apakah test-nya") }, { s: "kode dibaca: layak di-merge?", at: D.at(b, "Kami juga membaca"), tebal: true, col: C.kuning }], 170, 330, 1500, l, { size: 44, lh: 100 });
    L.salin("uji-claude-code-gratis", "uji-gratis/PROMPT.md", ramp(l, 0.3, 0.4));
  };
  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
