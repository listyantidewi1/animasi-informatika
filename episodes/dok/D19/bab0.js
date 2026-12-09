/* D19 bab 0 — Kait: klaim "Claude Code gratis", laptop uji, tujuh peserta, dua tugas, peserta yang mengaku berhasil. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  S.b0_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tK = D.at(b, "Kami penasaran");
    // kotak pencarian generik
    const u = ramp(l, 0.2, 1.6); ctx.save(); ctx.globalAlpha *= ramp(l, 0, 0.4);
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(260, 300, 1400, 110); ctx.strokeStyle = C.merah; ctx.lineWidth = 4; ctx.strokeRect(260, 300, 1400, 110);
    const q = "claude code gratis", n = Math.floor(q.length * u); L.t(ctx, q.slice(0, n), 320, 374, 54, { weight: 600, color: C.inkT });
    if (u < 1 || Math.sin(t * 6) > -0.2) { ctx.font = `600 54px ${L.SANS}`; ctx.fillStyle = C.merah; ctx.fillRect(324 + ctx.measureText(q.slice(0, n)).width, 322, 5, 66); }
    ctx.strokeStyle = "#6F6D66"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(1585, 348, 22, 0, 6.283); ctx.moveTo(1601, 364); ctx.lineTo(1625, 388); ctx.stroke(); ctx.restore();
    ["claude code gratis selamanya", "claude code gratis pakai ollama", "claude code gratis tanpa api key"].forEach((s, i) => {
      const a = ramp(l, 1.9 + i * 0.25, 0.35); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#F3F2EE"; ctx.fillRect(260, 412 + i * 84, 1400, 82);
      L.t(ctx, s, 320, 466 + i * 84, 40, { weight: 500, color: C.ink2T }); ctx.restore(); });
    L.t(ctx, "contoh frasa pencarian, bukan tangkapan layar", 260, 690, 24, { weight: 500, color: C.ink2G, a: ramp(l, 2.6, 0.4) });
    L.lencana(ctx, "BENARKAH?", 1450, 760, C.merah, l, tK, { size: 64, rot: -0.05 });
  };
  S.b0_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tR = D.at(b, "RAM enam belas"), tV = D.at(b, "kartu grafis"), tT = D.at(b, "tujuh model");
    L.laptop(ctx, 560, 720, 1.05, l, t, { a: ramp(l, 0, 0.5), layar: (c, x, y, w, h) => { L.t(c, "PS C:\\uji-gratis>", x + 24, y + 50, 26, { mono: true, weight: 500, color: L.T.prompt }); } });
    L.lencana(ctx, "RAM 16 GB", 380, 250, C.kuning, l, tR, { size: 46 });
    L.lencana(ctx, "VRAM 4 GB", 760, 250, C.kuning, l, tV, { size: 46 });
    L.PESERTA.forEach((p, i) => { const a = ramp(l, tT + i * 0.16, 0.35); if (a <= 0) return; const G = L.GRUP[p.g], y = 200 + i * 92;
      ctx.save(); ctx.globalAlpha *= a; ctx.translate((1 - a) * 40, 0); ctx.fillStyle = C.hitam2; ctx.fillRect(1120, y, 680, 76); ctx.fillStyle = G.col; ctx.fillRect(1120, y, 10, 76);
      L.t(ctx, p.nama, 1156, y + 50, 30, { mono: true, weight: 700, color: C.inkG, fit: 620 }); ctx.restore(); });
  };
  S.b0_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const t1 = D.at(b, "Tugas pertama"), t2 = D.at(b, "Tugas kedua");
    [[t1, "TUGAS 1", "Laravel", "fitur kategori + test Pest", C.merah, 140], [t2, "TUGAS 2", "Remotion", "video intro 10 detik → MP4", C.cloud, 990]].forEach(([t0, k, j, s, col, x]) => {
      const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 30);
      ctx.fillStyle = C.hitam2; ctx.fillRect(x, 260, 790, 470); ctx.fillStyle = col; ctx.fillRect(x, 260, 790, 12);
      L.t(ctx, k, x + 50, 350, 36, { mono: true, weight: 800, color: col, ls: 3 }); L.t(ctx, j, x + 50, 470, 96, { weight: 800, color: C.inkG });
      L.t(ctx, s, x + 50, 560, 40, { weight: 600, color: C.ink2G, fit: 700 });
      if (k === "TUGAS 1") L.t(ctx, "✓ 24 passed", x + 50, 670, 40, { mono: true, weight: 700, color: C.ok, a: 0.35 });
      else { for (let i = 0; i < 6; i++) { ctx.fillStyle = D.hexA(col, 0.25 + 0.1 * i); ctx.fillRect(x + 50 + i * 110, 630, 96, 54); } }
      ctx.restore(); });
  };
  S.b0_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tP = D.at(b, "padahal hasilnya"), tS = D.at(b, "Siapa dia");
    const items = L.jadwal([{ out: ["The render is confirmed complete:", "", "- Status: ✅ Successfully rendered — all 300 frames encoded", "- Content: All 5 animation sequences ... drawn purely with code", "", "No further action needed."], per: 0.25 }], 0.3);
    L.term(ctx, 130, 170, 1000, 470, items, l, t, { size: 25, judul: "laporan peserta ???", promptAkhir: false });
    L.rem(ctx, "openrouter-gratis", 1190, 260, 600, clamp(l - tP, 0, 9.9), { a: ramp(l, tP - 0.2, 0.4), label: "HASILNYA", col: C.gagal });
    L.lencana(ctx, "???", 1490, 760, C.merah, l, tS, { size: 70, isi: true, rot: -0.04 });
  };
  S.b0_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Setelah menonton, kamu akan tahu:", l, 0.2, { y: 230, size: 60 });
    L.butir(ctx, [{ s: "cara menyambungkan Claude Code ke model lokal dan cloud", at: D.at(b, "cara menyambungkan") }, { s: "berapa biaya yang sebenarnya", at: D.at(b, "berapa biaya") },
      { s: "model mana yang cocok untuk laptopmu", at: D.at(b, "model mana") }], 170, 380, 1560, l, { size: 46, lh: 130 });
  };
  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
