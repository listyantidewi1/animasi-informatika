/* D30 bab 3 — Cek fakta empat klaim: empat stempel diperkenalkan, tiap klaim jadi berkas di kiri, bukti dari sumber utama di kanan
   (kutipan asli distabilo), konteks Fortune dengan kisi 10.000 kotak (3 kotak = 0,03%), lalu stempel dicap. Ringkasan 2x2 di akhir. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d30, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, pop = L.pop;
  const S = {};
  const KLAIM = [
    ["Anthropic diam-diam melemahkan Claude pada bulan Juni.", "sebagian"],
    ["Semua yang merasa Claude makin bodoh ternyata benar.", "lebih"],
    ["Mulai Opus berikutnya, pertanyaan soal pretraining, tokenizer, atau arsitektur dialihkan ke model lama.", "benar"],
    ["Anthropic melobi pemerintah supaya pihak lain tidak bisa mengejar.", "pelintir"]];
  L.KLAIM = KLAIM;
  function berkas(ctx, i, x, y, w, h, o = {}) { const [s] = KLAIM[i]; L.kertas(ctx, x, y, w, h, { a: o.a, dy: o.dy, rot: o.rot || -0.015, warna: "#FBF6EA" }, (x0, y0) => {
      ctx.fillStyle = C.tinta; ctx.fillRect(x0, y0, w, 64); t(ctx, `KLAIM ${i + 1}`, x0 + 30, y0 + 44, 30, { mono: true, weight: 700, color: C.lampu, ls: 3 });
      L.para(ctx, "“" + s + "”", x0 + 34, y0 + 64 + (o.size || 44) * 1.25, o.size || 44, w - 70, { weight: 800, color: C.tinta }); }); }
  function kutipan(ctx, x, y, w, h, sumber, baris, hl, o = {}) { L.kertas(ctx, x, y, w, h, { a: o.a, dy: o.dy, rot: o.rot || 0.012, lipat: true }, (x0, y0) => {
      t(ctx, sumber, x0 + 36, y0 + 52, 24, { mono: true, weight: 600, color: C.tinta2, fit: w - 90 });
      baris.forEach((s, i) => { const yy = y0 + 120 + i * 50, u = hl ? hl(i) : 0; ctx.font = `600 33px ${L.SERIF}`; const ww = ctx.measureText(s).width;
        if (u > 0) { ctx.fillStyle = o.warnaHL || C.stabilo; ctx.fillRect(x0 + 30, yy - 33, (ww + 12) * u, 44); }
        t(ctx, s, x0 + 36, yy, 33, { weight: 600, color: C.tinta }); }); }); }
  // cap stempel dengan gagang
  function cap(ctx, kunci, x, y, l, t0, o = {}) { const col = L.STEMPEL[kunci][1]; L.gagang(ctx, x, y, l - t0, col); L.stempel(ctx, kunci, x, y, l - t0, o); }
  L.cap30 = cap;
  S.b3_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "empat klaimnya", 3.5), tS = at(b, "empat stempel", 6);
    ctx.save(); ctx.globalAlpha *= 1 - 0.5 * ramp(l, tK, 0.6);
    L.cuit(ctx, 460, 130, 1000, Object.assign({}, L.CUIT_A, { size: 36, rot: -0.01 })); ctx.restore();
    [0, 1, 2, 3].forEach(i => { const p = pop(l, tK + i * 0.25); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(250 + i * 470, 580 + (1 - p.sp) * 30);
      ctx.fillStyle = C.tinta; ctx.beginPath(); ctx.roundRect(-90, -40, 180, 70, 12); ctx.fill(); t(ctx, `KLAIM ${i + 1}`, 0, 8, 32, { mono: true, weight: 700, color: C.lampu, align: "center" }); ctx.restore(); });
    const ks = ["benar", "sebagian", "lebih", "pelintir"], ph = ["benar,", "sebagian benar,", "dilebih-lebihkan,", "dipelintir."];
    ks.forEach((k, i) => { const t0 = at(b, ph[i], tS + 0.6 + i * 0.7); L.stempel(ctx, k, 250 + i * 470, 760, l - t0, { size: i === 2 ? 29 : i === 1 ? 32 : 40, rot: (i % 2 ? 0.06 : -0.06) }); });
  };
  S.b3_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lx: 900 });
    const m = L.kertasMasuk(l, 0.2), tD = at(b, "ada dasarnya", 5), tM = at(b, "melemahkan jawaban", 8.5), tS = at(b, "pilihan yang salah", 13);
    berkas(ctx, 0, 140, 210, 640, 420, { a: m.a, dy: m.dy, size: 46 });
    const m2 = L.kertasMasuk(l, tD);
    kutipan(ctx, 860, 200, 940, 470, "anthropic.com · 18 Des 2026 (kutipan asli)", ["“in June, we launched a safeguard", "that weakened Claude’s responses", "without telling users when it", "affected their requests… triggering", "the safeguard invisibly was the", "wrong choice.”"],
      i => i < 4 ? ramp(l, tM + i * 0.4, 0.7) : ramp(l, tS + (i - 4) * 0.4, 0.7), { a: m2.a, dy: m2.dy });
    L.pil(ctx, "diakui sendiri oleh Anthropic", 1330, 760, C.biru, l, tS + 0.6, { size: 32 });
  };
  function kisi(ctx, x, y, cell, l, t0) { const u = ramp(l, t0, 0.8); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u;
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(x - 6, y - 6, cell * 100 + 12, cell * 100 + 12);
    ctx.fillStyle = "#3A3F4A"; ctx.fillRect(x, y, cell * 100, cell * 100);
    ctx.fillStyle = "rgba(247,240,227,0.55)"; for (let r = 0; r < 100; r++) for (let c = 0; c < 100; c++) if ((r + c) % 2 === 0) ctx.fillRect(x + c * cell, y + r * cell, cell - 0.6, cell - 0.6);
    [[37, 61], [12, 84], [73, 22]].forEach(([r, c]) => { D.glow(ctx, x + c * cell, y + r * cell, 40, C.pelintir, 0.7); ctx.fillStyle = C.pelintir; ctx.fillRect(x + c * cell - 1, y + r * cell - 1, cell + 2, cell + 2); });
    ctx.restore(); }
  S.b3_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tF = at(b, "menurut laporan Fortune", 0.8), t1 = at(b, "tertulis di dokumen", 3.5), t2 = at(b, "hanya menyasar", 7), t3 = at(b, "nol koma nol tiga", 11), t4 = at(b, "Setelah diprotes", 15), tS = at(b, "Stempelnya", 18.5);
    L.judul(ctx, "Konteks yang hilang", l, tF, { y: 175, size: 52, aksen: C.sebagian, kecil: "FORTUNE, 10 JUNI 2026" });
    L.tempel(ctx, "tertulis di dokumen keamanan Claude Fable 5", 140, 250, 560, l, t1, { size: 36, rot: -0.02 });
    L.tempel(ctx, "hanya permintaan pengembangan AI tingkat lanjut", 140, 440, 560, l, t2, { size: 36, rot: 0.015, warna: "#C9E4FF" });
    L.tempel(ctx, "setelah diprotes, diubah supaya terlihat", 140, 630, 560, l, t4, { size: 36, rot: -0.01, warna: "#A8E6C7" });
    kisi(ctx, 840, 230, 4.9, l, t3 - 0.6);
    t(ctx, "10.000 permintaan", 1085, 775, 32, { weight: 700, color: C.krem2, align: "center", a: ramp(l, t3 - 0.6, 0.5) });
    t(ctx, "± 3 kotak", 1560, 420, 56, { weight: 900, color: C.pelintir, align: "center", a: ramp(l, t3 + 0.8, 0.5) });
    t(ctx, "= ± 0,03%", 1560, 500, 56, { weight: 900, color: C.pelintir, align: "center", a: ramp(l, t3 + 1.2, 0.5) });
    cap(ctx, "sebagian", 1580, 680, l, tS + 0.9, { size: 44, rot: -0.1 });
    L.sumber(ctx, "Fortune, 10 Jun 2026 · perkiraan Anthropic di dokumen keamanan model", ramp(l, tF, 0.5));
  };
  S.b3_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const m = L.kertasMasuk(l, 0.2), tJ = at(b, "melompat terlalu jauh", 6), tK = at(b, "sebagian sangat kecil", 9.5), tL = at(b, "banyak penyebab lain", 14), tS = at(b, "Stempelnya", 17.5);
    berkas(ctx, 1, 140, 200, 700, 380, { a: m.a, dy: m.dy, size: 46 });
    // kerumunan "merasa makin bodoh" vs irisan kecil
    const u = ramp(l, tJ, 0.6); if (u > 0) { ctx.save(); ctx.globalAlpha *= u;
      for (let i = 0; i < 24; i++) { const x = 1000 + (i % 8) * 100, y = 330 + Math.floor(i / 8) * 150; L.orang(ctx, x, y + 60, 0.42, ["#5B6B8C", "#7A5B8C", "#5B8C7A", "#8C7A5B"][i % 4], {}); }
      t(ctx, "yang merasa Claude makin bodoh", 1350, 250, 34, { weight: 800, color: C.krem, align: "center" }); ctx.restore(); }
    const k = ramp(l, tK, 0.6); if (k > 0) { ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = C.pelintir; ctx.fillRect(950, 300, 8, 520); t(ctx, "garis merah = yang tersentuh pengaman Juni", 1370, 865, 28, { weight: 800, color: C.pelintir, align: "center" }); ctx.restore(); }
    const q = ramp(l, tL, 0.5); if (q > 0) [0, 1, 2, 3, 4].forEach(i => t(ctx, "?", 260 + i * 110, 640 + (i % 2) * 30 + Math.sin(tt * 2 + i) * 8, 64, { weight: 900, color: C.lampu, a: q * ramp(l, tL + i * 0.15, 0.3) }));
    t(ctx, "banyak penyebab lain", 480, 740, 40, { weight: 800, color: C.lampu, align: "center", a: q });
    cap(ctx, "lebih", 480, 840, l, tS + 0.9, { size: 42, rot: -0.08 });
  };
  S.b3_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const m = L.kertasMasuk(l, 0.2), tS0 = at(b, "sesuai dengan tulisan resminya", 10), tS = at(b, "stempelnya adalah benar", 12.5), tB = at(b, "belum berlaku", 15);
    berkas(ctx, 2, 140, 200, 760, 470, { a: m.a, dy: m.dy, size: 42 });
    const m2 = L.kertasMasuk(l, tS0 - 1.5);
    kutipan(ctx, 960, 200, 840, 380, "anthropic.com · 18 Des 2026 (kutipan asli)", ["“we’ll block work on LLM", "pretraining data, tokenizers,", "model architectures, optimizers,", "and scaling, at all model sizes.”"],
      i => ramp(l, tS0 + i * 0.35, 0.6), { a: m2.a, dy: m2.dy });
    cap(ctx, "benar", 1380, 700, l, tS + 0.5, { size: 60, rot: -0.1 });
    L.tempel(ctx, "belum berlaku untuk model yang kita pakai hari ini", 160, 720, 760, l, tB, { size: 38, rot: 0.01, warna: "#C9E4FF" });
  };
  S.b3_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const m = L.kertasMasuk(l, 0.2), tM = at(b, "memang mendukung", 6.5), t6 = at(b, "enam puluh", 9), tW = at(b, "wewenang pemerintah", 12);
    berkas(ctx, 3, 140, 210, 700, 380, { a: m.a, dy: m.dy, size: 46 });
    const m2 = L.kertasMasuk(l, tM - 0.6);
    kutipan(ctx, 900, 200, 900, 430, "anthropic.com · 18 Des 2026 (kutipan asli)", ["“we support laws that would", "apply to every frontier developer,", "including us, with waiting periods", "of perhaps 60–90 days and", "government power to block", "training runs or model releases.”"],
      i => i >= 2 && i <= 3 ? ramp(l, t6 + (i - 2) * 0.5, 0.6) : i >= 4 ? ramp(l, tW + (i - 4) * 0.4, 0.6) : 0, { a: m2.a, dy: m2.dy });
    L.pil(ctx, "masa tunggu 60–90 hari", 480, 700, C.sebagian, l, t6 + 0.3, { size: 36 });
    L.pil(ctx, "pemerintah boleh menahan rilis", 480, 800, C.sebagian, l, tW + 0.3, { size: 36 });
  };
  S.b3_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "semua pengembang", 2), tI = at(b, "termasuk Anthropic sendiri", 4), tQ = at(b, "pertanyaan yang sah", 9), tP = at(b, "dipelintir", 16.5);
    kutipan(ctx, 140, 190, 900, 430, "anthropic.com · 18 Des 2026 (kutipan asli)", ["“we support laws that would", "apply to every frontier developer,", "including us, with waiting periods", "of perhaps 60–90 days and", "government power to block", "training runs or model releases.”"],
      i => i === 1 ? ramp(l, tS, 0.6) : i === 2 ? ramp(l, tI, 0.6) * 0.42 : 0, { warnaHL: "rgba(80,200,140,0.5)" });
    L.tempel(ctx, "Apakah aturan seperti itu lebih menguntungkan perusahaan besar? Pertanyaan ini sah.", 1120, 210, 660, l, tQ, { size: 38, rot: 0.02, warna: "#FFE27A" });
    t(ctx, "“membuat pesaing menjadi ilegal”", 590, 730, 44, { weight: 800, color: C.krem, align: "center", a: ramp(l, tP - 3, 0.5) });
    if (l > tP + 0.3) { ctx.save(); ctx.strokeStyle = C.pelintir; ctx.lineWidth = 6; const u = ramp(l, tP + 0.3, 0.4); ctx.beginPath(); ctx.moveTo(250, 718); ctx.lineTo(lerp(250, 930, u), 718); ctx.stroke(); ctx.restore(); }
    cap(ctx, "pelintir", 1450, 680, l, tP + 0.2, { size: 60, rot: -0.1 });
  };
  S.b3_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.05 });
    const tA = at(b, "tidak sepenuhnya salah", 2), tB = at(b, "tidak bisa dipercaya", 5);
    KLAIM.forEach(([s, k], i) => { const x = 140 + (i % 2) * 850, y = 150 + Math.floor(i / 2) * 300, u = ramp(l, i * 0.2, 0.4);
      L.kertas(ctx, x, y, 790, 270, { a: u, rot: (i % 2 ? 0.01 : -0.01), warna: "#FBF6EA" }, (x0, y0, w) => {
        t(ctx, `KLAIM ${i + 1}`, x0 + 30, y0 + 50, 26, { mono: true, weight: 700, color: C.tinta2, ls: 3 });
        L.para(ctx, s, x0 + 30, y0 + 100, 30, 440, { weight: 700, color: C.tinta }); });
      L.stempel(ctx, k, x + 590, y + 170, 1 + l, { size: k === "lebih" ? 28 : 32, rot: -0.12 }); });
    t(ctx, "Tidak sepenuhnya salah,", 960, 805, 50, { weight: 900, color: C.krem, align: "center", a: ramp(l, tA, 0.5) });
    t(ctx, "tetapi juga tidak bisa dipercaya begitu saja.", 960, 870, 50, { weight: 900, color: C.lampu, align: "center", a: ramp(l, tB, 0.5) });
  };
  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
