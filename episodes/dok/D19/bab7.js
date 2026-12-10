/* D19 bab 7 — Tugas ketiga: kartun lucu 15 detik dengan Remotion. Video asli hasil peserta (uji-gratis/video/W-*.mp4, dipotong siapkan_aset.sh):
   k3_opus dan k3_glm bergerak 8 fps; k3_haiku dan k3_nf berupa bingkai per detik. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  const at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  // potongan klip: daftar [mulaiNarasi, detikKlipAwal]; klip berjalan normal dari titik terakhir yang sudah lewat
  const potong = (l, daftar) => { let d = 0; daftar.forEach(([t0, s0]) => { if (l >= t0) d = s0 + (l - t0); }); return clamp(d, 0, 14.99); };
  // kisi 4 bingkai diam (detik 2, 5, 9, 13)
  function kisi(ctx, k, l, x, y, w, t0, o = {}) { [2, 5, 9, 13].forEach((s, i) => { const p = L.pop(l, t0 + i * 0.25); if (p.a <= 0) return;
    const xx = x + (i % 2) * (w / 2 + 20), yy = y + Math.floor(i / 2) * ((w / 2) * 9 / 16 + 90);
    L.rem(ctx, k, xx, yy, w / 2 - 20, s, { a: p.a, dur: 15, file: `detik ${s}`, col: o.col }); if (o.tanda && o.tanda[i]) L.lencana(ctx, o.tanda[i], xx + w / 4, yy + 40, C.gagal, l, o.tandaAt || t0 + 1, { size: 30, rot: -0.04 }); }); }

  S.b7_1 = function (ctx, b, l, t) {
    L.kamar(ctx, t, { senja: 1, poster: false });
    L.laptop(ctx, 1010, 690, 0.62, l, t, { layar: (c, x, y, w, h) => { L.t(c, "npx remotion render Kartun", x + 24, y + 60, 24, { mono: true, weight: 600, color: L.T.prompt }); } });
    L.raka(ctx, 620, 700, 1.15, t, { duduk: true, pose: "tanya", eks: "kagum" });
    L.ucap(ctx, "AI bisa bikin kartun lucu?", 120, 200, 520, 600, 420, l, 0.4, { size: 40 });
    L.lencana(ctx, "TUGAS 3 · KARTUN 15 DETIK", 1440, 230, C.kuning, l, at(b, "Tugas ketiga", 6), { size: 40, rot: 0.03 });
  };
  S.b7_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const P = [["mengantuk", at(b, "mengantuk", 1.5)], ["kode muncul sendiri", at(b, "kode muncul", 3.5)], ["laptop berasap", at(b, "kepanasan", 5.5)], ["kehabisan memori", at(b, "kehabisan memori", 7.5)]];
    P.forEach(([s, t0], i) => { const p = L.pop(l, t0); if (p.a <= 0) return; const x = 130 + i * 425, y = 200;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 30); ctx.fillStyle = "#F4EEDF"; ctx.fillRect(x, y, 390, 300); ctx.strokeStyle = "#1A1512"; ctx.lineWidth = 6; ctx.strokeRect(x, y, 390, 300);
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, 390, 300); ctx.clip();
      if (i === 0) L.raka(ctx, x + 195, y + 250, 0.55, t, { pose: "diam", eks: "ngantuk", kursi: false });
      if (i === 1) { ctx.fillStyle = "#111"; ctx.fillRect(x + 60, y + 60, 270, 170); for (let j = 0; j < 5; j++) { ctx.fillStyle = [C.cloud, C.ok, C.kuning][j % 3]; ctx.fillRect(x + 80, y + 85 + j * 28, 60 + ((j * 47) % 150) * ramp(l, t0 + j * 0.15, 0.3), 12); } }
      if (i === 2) { ctx.fillStyle = "#111"; ctx.fillRect(x + 60, y + 100, 270, 150); L.asap(ctx, x + 195, y + 110, t, 5, 0.45); }
      if (i === 3) { ctx.fillStyle = "#3a0d0b"; ctx.fillRect(x + 40, y + 70, 310, 160); L.t(ctx, "KEHABISAN", x + 195, y + 140, 40, { weight: 900, color: C.gagal, align: "center" }); L.t(ctx, "MEMORI", x + 195, y + 190, 40, { weight: 900, color: C.gagal, align: "center" }); }
      ctx.restore(); L.t(ctx, `${i + 1}. ${s}`, x, y + 350, 32, { weight: 700, color: C.inkG, fit: 390 }); ctx.restore(); });
    L.butir(ctx, [{ s: "tokoh bebas dipilih model", at: at(b, "Tokohnya bebas", 9.5) }, { s: "wajah ekspresif + tubuh bergerak", at: at(b, "wajahnya ekspresif", 11.5) }], 130, 680, 1600, l, { size: 40, lh: 80 });
  };
  S.b7_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.rem(ctx, "k3_opus", 360, 150, 1200, clamp(l, 0, 14.99), { dur: 15, label: "OPUS · kartun", col: C.claude, file: "out/whatif.mp4" });
  };
  S.b7_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tD = at(b, "deadline", 2), tS = at(b, "sate", 6), tR = at(b, "download RAM", 10);
    L.rem(ctx, "k3_opus", 360, 150, 1200, potong(l, [[0, 0.5], [tS - 0.3, 8], [tR - 0.3, 11.5]]), { dur: 15, label: "OPUS · kartun", col: C.claude, file: "out/whatif.mp4" });
  };
  S.b7_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.rem(ctx, "k3_opus", 130, 200, 720, 13.5, { dur: 15, label: "OPUS", col: C.claude, a: 0.9 });
    L.stat(ctx, 950, 200, 400, 200, "waktu kerja", "37 mnt", C.claude, l, at(b, "tiga puluh tujuh", 4));
    L.stat(ctx, 1400, 200, 400, 200, "pemanggilan tool", "81", C.claude, l, at(b, "delapan puluh satu", 5.5));
    L.stat(ctx, 950, 480, 850, 200, "harga daftar API (dari kuota langganan)", "6,76 USD", C.kuning, l, at(b, "enam koma", 9.5), { ket: "tugas intro: 1,45 USD → hampir 5×" });
  };
  S.b7_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tK = at(b, "kucing oranye", 2.5);
    L.rem(ctx, "k3_glm", 860, 170, 940, clamp(l, 0, 14.99), { dur: 15, label: "GLM-5.3-FLASH · kartun", col: C.cloud, file: "out/whatif.mp4" });
    L.rem(ctx, "k3_opus", 130, 250, 620, 2.5, { dur: 15, label: "OPUS", col: C.claude, a: ramp(l, tK, 0.4) });
    L.lencana(ctx, "kucing oranye juga!", 1330, 800, C.kuning, l, tK + 0.4, { size: 40, rot: -0.03 });
  };
  S.b7_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tL = at(b, "layar biru", 4.5), tH = at(b, "Hasilnya hampir", 9);
    L.rem(ctx, "k3_glm", 130, 160, 1020, potong(l, [[0, 4.5], [tL - 0.3, 11.5]]), { dur: 15, label: "GLM-5.3-FLASH · kartun", col: C.cloud });
    L.stat(ctx, 1250, 170, 540, 200, "biaya nyata OpenRouter", "≈ 0,10 USD", C.ok, l, tH, { ket: "± Rp1.700" });
    L.stat(ctx, 1250, 470, 540, 200, "Opus (harga daftar)", "6,76 USD", C.claude, l, tH + 0.8);
    L.lencana(ctx, "SKOR 5/5", 1520, 780, C.ok, l, tH + 1.4, { size: 46 });
  };
  S.b7_8 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tS = at(b, "sudah bersorak", 7);
    kisi(ctx, "k3_haiku", l, 130, 150, 1100, 0.3, { col: C.claude, tanda: [null, "layar masih kosong", null, null], tandaAt: tS });
    L.stat(ctx, 1300, 170, 500, 200, "Haiku · waktu", "6,7 mnt", C.claude, l, at(b, "kurang dari tujuh", 4));
    L.stat(ctx, 1300, 470, 500, 200, "harga daftar", "0,23 USD", C.claude, l, at(b, "kurang dari tujuh", 4) + 0.5);
    L.lencana(ctx, "SKOR 4,5/5", 1550, 790, C.kuning, l, tS + 1, { size: 44 });
  };
  S.b7_9 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tN = at(b, "nama dan", 10);
    kisi(ctx, "k3_nf", l, 130, 150, 1100, 0.3, { col: C.gagal });
    L.butir(ctx, [{ s: "tokoh tanpa wajah", tanda: "✗", at: at(b, "tanpa wajah", 4) }, { s: "hampir tidak bergerak", tanda: "✗", at: at(b, "tidak ada yang bergerak", 5.5) },
      { s: "tidak ada \"kehabisan memori\"", tanda: "✗", at: at(b, "tidak pernah", 7.5) }, { s: "disimpan sebagai 1.mp4", tanda: "✗", at: tN, mono: true }], 1290, 240, 540, l, { size: 32, lh: 110 });
    L.lencana(ctx, "SKOR 1/5", 1550, 790, C.gagal, l, tN + 1, { size: 46 });
  };
  S.b7_10 = function (ctx, b, l, t) {
    L.panggung(ctx, t, { lantai: 820, sorot: [[420], [960], [1500]] });
    L.t(ctx, "Model lokal · tugas kartun", 960, 130, 54, { weight: 800, color: C.ink, align: "center", a: ramp(l, 0.2, 0.4) });
    const RB = L.RB, d = [
      ["q4", 420, at(b, "empat miliar", 3), "tidur", "hanya membaca berkas", "4 tool · 45 mnt"],
      ["q9", 960, at(b, "sembilan miliar", 7), "error", "tool error 5 dari 7", "7 tool · 45 mnt"],
      ["n30", 1500, at(b, "tidak pernah", 11), "pusing", "tidak pernah termuat", "OOM · 45 mnt"]];
    d.forEach(([id, x, t0, eks, ket, sub], i) => { const r = RB[id], p = L.pop(l, 0.4 + i * 0.3); if (p.a <= 0) return;
      const on = l >= t0, s = r.s * 1.1;
      L.robot(ctx, x, 820 - 128 * s, s, t, { col: r.col, label: r.lab, eks: on ? eks : "fokus", goyang: on && eks === "pusing", fase: i, a: p.a });
      L.t(ctx, sub, x, 880, 28, { mono: true, weight: 700, color: C.ink2G, align: "center", a: p.a });
      if (on) { L.t(ctx, ket, x, 940, 32, { weight: 700, color: C.gagal, align: "center", a: ramp(l, t0, 0.4) }); L.lencana(ctx, "0/5", x, 300, C.gagal, l, t0 + 0.3, { size: 50, rot: (i - 1) * 0.04 }); } });
  };
  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
