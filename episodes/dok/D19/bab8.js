/* D19 bab 8 — Tugas keempat: animasi penjelas "Kenapa model AI besar tidak muat di laptopku?" (uji-gratis/video/M-*.mp4):
   k4_opus dan k4_glm bergerak 8 fps; k4_haiku dan k4_nf bingkai per detik. Pola laporan Nemotron gratis di empat tugas. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, TAU = Math.PI * 2;
  const S = {};
  const at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  const potong = (l, daftar) => { let d = 0; daftar.forEach(([t0, s0]) => { if (l >= t0) d = s0 + (l - t0); }); return clamp(d, 0, 13.6); };
  function kisi(ctx, k, l, x, y, w, t0, o = {}) { [2, 5, 9, 13].forEach((s, i) => { const p = L.pop(l, t0 + i * 0.25); if (p.a <= 0) return;
    const xx = x + (i % 2) * (w / 2 + 20), yy = y + Math.floor(i / 2) * ((w / 2) * 9 / 16 + 90);
    L.rem(ctx, k, xx, yy, w / 2 - 20, s, { a: p.a, dur: 15, file: `detik ${s}`, col: o.col }); }); }

  S.b8_1 = function (ctx, b, l, t) {
    L.kamar(ctx, t, { senja: 2, poster: false });
    L.laptop(ctx, 1010, 690, 0.62, l, t, { layar: (c, x, y, w, h) => { L.t(c, "Error: out of memory", x + 24, y + 60, 26, { mono: true, weight: 700, color: L.T.err }); } });
    L.raka(ctx, 620, 700, 1.15, t, { duduk: true, pose: "garuk", eks: "bingung" });
    L.ucap(ctx, "Kenapa model besar tidak muat di laptopku?", 100, 200, 600, 600, 420, l, 0.3, { size: 38 });
    L.lencana(ctx, "TUGAS 4 · ANIMASI PENJELAS", 1440, 420, C.ok, l, at(b, "Tugas keempat", 0.2) + 0.4, { size: 38, rot: 0.03 });
  };
  // wadah memori sederhana (VRAM kecil, RAM besar) dengan isi pecahan
  function wadah(ctx, x, y, w, h, nama, col, isi, meluap) { ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y); ctx.stroke();
    ctx.fillStyle = D.hexA(col, 0.55); const ih = h * clamp(isi); ctx.fillRect(x + 6, y + h - ih, w - 12, ih); L.t(ctx, nama, x + w / 2, y + h + 44, 30, { mono: true, weight: 800, color: col, align: "center" });
    if (meluap > 0.01) { ctx.fillStyle = D.hexA(col, 0.55); for (let i = 0; i < 4; i++) { const yy = y - 10 + (meluap * 60 + i * 30) % 120; ctx.beginPath(); ctx.ellipse(x + w + 14, yy, 9, 14, 0, 0, TAU); ctx.fill(); } } }
  S.b8_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const t1 = at(b, "empat miliar", 1.5), t2 = at(b, "tiga puluh miliar", 6), t3 = at(b, "lalu cloud", 10), tU = at(b, "apakah ukuran", 15);
    [[t1, "1"], [t2, "2"], [t3, "3"]].forEach(([t0, n], i) => { const p = L.pop(l, t0); if (p.a <= 0) return; const x = 130 + i * 570;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = C.hitam2; ctx.fillRect(x, 170, 520, 520); L.t(ctx, n, x + 30, 230, 40, { mono: true, weight: 800, color: C.ink2G });
      if (i < 2) { const u = ramp(l, t0 + 0.3, 1.5); wadah(ctx, x + 60, 360, 140, 220, "VRAM 4", C.ok, i === 0 ? u : u * 1.2, i === 1 ? u : 0); wadah(ctx, x + 290, 300, 180, 280, "RAM 16", C.cloud, i === 0 ? 0.2 * u : u * 1.1, i === 1 ? u : 0);
        const bw = i === 0 ? 70 : 220; ctx.fillStyle = "#8E6BD9"; ctx.fillRect(x + 260 - bw / 2, 230 - (i === 0 ? 0 : 40), bw, i === 0 ? 60 : 110);
        L.t(ctx, i === 0 ? "4B · 3,3 GB" : "30B · 25 GB", x + 260, i === 0 ? 215 : 290, 26, { mono: true, weight: 800, color: "#FFF", align: "center" }); }
      else { ctx.fillStyle = "#1E3550"; [[x + 190, 400, 90], [x + 290, 370, 120], [x + 390, 410, 90], [x + 290, 450, 100]].forEach(([cx, cy, r]) => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill(); });
        ctx.fillStyle = "#8E6BD9"; ctx.fillRect(x + 180, 370, 220, 110); L.t(ctx, "30B · 25 GB", x + 290, 435, 26, { mono: true, weight: 800, color: "#FFF", align: "center" }); L.t(ctx, "CLOUD", x + 290, 610, 36, { mono: true, weight: 800, color: C.cloud, align: "center" }); }
      ctx.restore(); });
    L.lencana(ctx, "UKURANNYA SEBANDING?", 960, 800, C.kuning, l, tU, { size: 48, rot: -0.02 });
  };
  S.b8_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tS = at(b, "satu skala", 3), tF = at(b, "tujuh belas frame", 13);
    L.rem(ctx, "k4_opus", 130, 160, 1060, clamp(l, 0, 13.6), { dur: 15, label: "OPUS · animasi penjelas", col: C.claude, file: "out/penjelasan.mp4" });
    L.stat(ctx, 1280, 170, 510, 200, "skala yang sama", "1 GB = 6.000 px²", C.claude, l, tS, { vs: 44 });
    L.stat(ctx, 1280, 440, 510, 200, "luas 25 GB ÷ 3,3 GB", "7,6×", C.ok, l, tS + 2.5);
    L.lencana(ctx, "17 frame diperiksa sendiri", 1535, 790, C.ok, l, tF, { size: 34 });
  };
  S.b8_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    kisi(ctx, "k4_haiku", l, 130, 150, 1100, 0.3, { col: C.claude });
    L.butir(ctx, [{ s: "tinggi balok sebanding", tanda: "✓", at: at(b, "tinggi baloknya", 2.5) }, { s: "model kecil tidak masuk wadah", tanda: "✗", at: at(b, "tidak benar-benar", 5) },
      { s: "angka kecepatan tidak tampil", tanda: "✗", at: at(b, "angka kecepatannya", 7.5) }], 1290, 260, 540, l, { size: 32, lh: 120 });
    L.lencana(ctx, "SKOR 4/5", 1550, 790, C.kuning, l, at(b, "angka kecepatannya", 7.5) + 1, { size: 46 });
  };
  S.b8_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tP = at(b, "perhatikan adegan", 6), tM = at(b, "menyusut", 11);
    const r = L.rem(ctx, "k4_glm", 130, 160, 1060, potong(l, [[0, 0], [tP, 11.5]]), { dur: 15, label: "GLM-5.3-FLASH · animasi penjelas", col: C.cloud, file: "out/penjelasan.mp4" });
    L.stat(ctx, 1280, 170, 510, 200, "waktu · biaya nyata", "2,3 mnt · 0,026 USD", C.ok, l, 1.5, { vs: 40 });
    if (l > tM) { ctx.save(); ctx.strokeStyle = C.gagal; ctx.lineWidth = 8; ctx.globalAlpha *= ramp(l, tM, 0.3); ctx.beginPath(); ctx.ellipse(130 + 1060 * 0.725, 160 + 596 * 0.37, 130, 105, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
    L.lencana(ctx, "30B MALAH MENYUSUT", 1535, 520, C.gagal, l, tM, { size: 38, rot: -0.03 });
    L.lencana(ctx, "SKOR 3,5/5", 1535, 790, C.kuning, l, tM + 1.5, { size: 44 });
  };
  S.b8_6 = function (ctx, b, l, t) {
    L.panggung(ctx, t, { lantai: 800 });
    kisi(ctx, "k4_nf", l, 800, 150, 1000, 0.3, { col: C.gagal });
    L.t(ctx, "4 bingkai hampir sama · 94 kB", 1300, 925, 30, { mono: true, weight: 700, color: C.ink2G, align: "center", a: ramp(l, 1.5, 0.4) });
    const tL = at(b, "melaporkan", 5); L.robot(ctx, 380, 800 - 128 * 1.3, 1.3, t, { col: C.cloud, label: "FREE", eks: l > tL ? "bangga" : "senang" });
    L.ucap(ctx, "4 adegan animasi berhasil dibuat!", 120, 160, 520, 380, 420, l, tL + 0.3, { size: 36 });
    L.lencana(ctx, "SKOR 1/5", 1300, 1010, C.gagal, l, tL + 1.5, { size: 40 });
  };
  S.b8_7 = function (ctx, b, l, t) {
    L.panggung(ctx, t, { lantai: 820, sorot: [[420], [960], [1500]] });
    L.t(ctx, "Model lokal · animasi penjelas", 960, 130, 54, { weight: 800, color: C.ink, align: "center", a: ramp(l, 0.2, 0.4) });
    const RB = L.RB, tQ = at(b, "terputus", 6), d = [
      ["q4", 420, tQ, "error", "respons terputus", "24 mnt · hanya membaca"],
      ["q9", 960, tQ + 0.4, "error", "respons terputus", "30 mnt · hanya membaca"],
      ["n30", 1500, at(b, "tidak pernah", 9), "pusing", "tidak pernah termuat", "OOM · 45 mnt"]];
    d.forEach(([id, x, t0, eks, ket, sub], i) => { const r = RB[id], p = L.pop(l, 0.4 + i * 0.3); if (p.a <= 0) return;
      const on = l >= t0, s = r.s * 1.1;
      L.robot(ctx, x, 820 - 128 * s, s, t, { col: r.col, label: r.lab, eks: on ? eks : "fokus", goyang: on && eks === "pusing", fase: i, a: p.a });
      L.t(ctx, sub, x, 880, 28, { mono: true, weight: 700, color: C.ink2G, align: "center", a: p.a });
      if (on) { L.t(ctx, ket, x, 940, 32, { weight: 700, color: C.gagal, align: "center", a: ramp(l, t0, 0.4) }); L.lencana(ctx, "0/5", x, 300, C.gagal, l, t0 + 0.3, { size: 50, rot: (i - 1) * 0.04 }); } });
    L.t(ctx, "Ironis: animasi tugas ini justru menjelaskan kegagalan mereka.", 960, 1030, 34, { weight: 700, color: C.kuning, align: "center", a: ramp(l, at(b, "Ironisnya", 12), 0.4) });
  };
  S.b8_8 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Nemotron gratis: laporan vs kenyataan", l, 0.2, { y: 200, size: 56 });
    const R = [["Laravel", "\"semua test lulus\"", "migration lama diubah, sampah folder"], ["Intro", "\"render berhasil\"", "video hitam 27 kB"],
      ["Kartun", "\"ekspresi wajah\"", "tokoh tanpa wajah"], ["Penjelas", "\"4 adegan animasi\"", "gambar hampir diam"]];
    L.t(ctx, "LAPORAN", 640, 290, 30, { mono: true, weight: 800, color: C.ok }); L.t(ctx, "KENYATAAN", 1180, 290, 30, { mono: true, weight: 800, color: C.gagal });
    R.forEach(([tg, lap, nyata], i) => { const p = L.pop(l, 0.6 + i * 0.6); if (p.a <= 0) return; const y = 330 + i * 115;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = C.hitam2; ctx.fillRect(130, y, 1660, 96);
      L.t(ctx, tg, 160, y + 62, 36, { weight: 800, color: C.inkG }); L.t(ctx, lap, 640, y + 62, 32, { mono: true, weight: 700, color: C.ok, fit: 500 });
      const q = L.pop(l, 1.0 + i * 0.6); if (q.a > 0) L.t(ctx, nyata, 1180, y + 62, 32, { weight: 700, color: C.gagal, a: q.a, fit: 580 }); ctx.restore(); });
    L.lencana(ctx, "PERIKSA SENDIRI", 1560, 860, C.kuning, l, at(b, "makin penting", 9), { size: 40, rot: -0.03 });
  };
  S.b8_9 = function (ctx, b, l, t) {
    L.panggung(ctx, t, { lantai: 800 });
    const K3 = [["opus", "Opus", "kartun 5 · penjelas 5", "10,89 USD*", C.claude, at(b, "Opus paling", 4)], ["glm", "GLM", "kartun 5 · penjelas 3,5", "0,13 USD", C.cloud, at(b, "GLM memberi", 7.5)], ["haiku", "Haiku", "kartun 4,5 · penjelas 4", "0,35 USD*", C.claude, at(b, "GLM memberi", 7.5) + 0.6]];
    K3.forEach(([id, n, skor, biaya, col, t0], i) => { const p = L.pop(l, t0); if (p.a <= 0) return; const x = 330 + i * 630;
      L.robot(ctx, x, 560, 1.0 * lerp(0.6, 1, p.sp), t, { col, label: n.toUpperCase(), eks: i === 1 ? "bangga" : "senang", a: p.a, fase: i });
      L.t(ctx, skor, x, 260, 32, { weight: 700, color: C.inkG, align: "center", a: p.a }); L.t(ctx, biaya, x, 320, 50, { mono: true, weight: 800, color: col, align: "center", a: p.a }); });
    L.t(ctx, "* harga daftar API, dari kuota langganan · dua tugas animasi", 960, 870, 26, { weight: 600, color: C.ink2G, align: "center", a: ramp(l, 4.5, 0.4) });
  };
  L.reg(8, S);
})(typeof window !== "undefined" ? window : globalThis);
