/* D20 bab 1 — Peserta dan aturan modal: dari tujuh peserta D19 ke tiga model kelas atas, harga per sejuta token,
   token, jumlah token yang dibeli modal 3 USD, alasan modal sama, cara menyambungkan, keadilan, dan cara menghentikan agen. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, P = L.P20;
  const at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  const S = {};
  const XS = [460, 960, 1460];
  S.b1_1 = function (ctx, b, l, t) {
    L.panggung(ctx, t, { lantai: 800 });
    const tK = at(b, "Kali ini", 7), u = ramp(l, tK, 0.8);
    const ids = ["q4", "q9", "n30", "nf", "glm", "opus", "haiku"];
    ids.forEach((id, i) => { const r = L.RB[id], x = 300 + i * 220; L.robot(ctx, x, 800 - 128 * r.s * 0.8 - u * 120, r.s * 0.8, t, { col: r.col, label: r.lab, eks: "senang", fase: i, a: (1 - u) * ramp(l, 0.2 + i * 0.12, 0.4) }); });
    L.t(ctx, "Video sebelumnya: 7 model, dari laptop sampai Claude Opus", 960, 220, 44, { weight: 700, color: C.ink2G, align: "center", a: (1 - u) * ramp(l, 0.3, 0.5) });
    L.URUT20.forEach((id, i) => { const p = L.pop(l, tK + 0.5 + i * 0.25); if (p.a <= 0) return; L.rob20(ctx, id, XS[i], 800, t, { eks: "bangga", fase: i, a: p.a, lompat: (1 - p.sp) * 80, k: 1.3 }); });
    L.lencana(ctx, "FRONTIER MODEL", 960, 250, C.kuning, l, at(b, "frontier model", tK + 2), { size: 60, isi: true, txt: "#0A0A09", rot: -0.02 });
  };
  S.b1_2 = function (ctx, b, l, t) {
    L.panggung(ctx, t, { lantai: 760, sorot: XS.map((x, i) => [x, P[L.URUT20[i]].col]) });
    const T = [at(b, "Peserta pertama", 0.3), at(b, "Peserta kedua", 3.5), at(b, "Peserta ketiga", 7)];
    L.URUT20.forEach((id, i) => { const p = L.pop(l, T[i]); if (p.a <= 0) return; const r = P[id];
      L.rob20(ctx, id, XS[i], 760, t, { eks: "senang", fase: i, a: p.a, lompat: (1 - p.sp) * 60, k: 1.25 });
      L.t(ctx, r.nama, XS[i], 850, 44, { weight: 800, color: r.col, align: "center", a: p.a, fit: 460 });
      L.t(ctx, "buatan " + r.pembuat, XS[i], 900, 28, { weight: 600, color: C.ink2G, align: "center", a: p.a });
      L.t(ctx, `${i + 1}`, XS[i], 270, 64, { mono: true, weight: 800, color: r.col, align: "center", a: p.a }); });
    L.t(ctx, "urutan giliran uji", 960, 190, 30, { mono: true, weight: 600, color: C.ink2G, align: "center", a: ramp(l, 0.3, 0.5) });
  };
  S.b1_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Harga per satu juta token", l, 0.2, { y: 200, size: 64, kecil: "HARGA RESMI · 10 DES 2026" });
    const tA = at(b, "Astra dan Fable", 1.5), tC = at(b, "Carbon hanya", 10);
    ["astra", "fable", "carbon"].forEach((id, i) => L.harga(ctx, id, 130, 290 + i * 190, 760, l, id === "carbon" ? tC : tA + i * 0.4));
    const u = ramp(l, tA + 1.5, 0.8);
    [["dibaca (input)", "masuk"], ["ditulis (output)", "keluar"]].forEach(([lab, k], j) => { const y = 330 + j * 270;
      L.t(ctx, lab, 980, y, 34, { weight: 700, color: C.inkG, a: u });
      L.URUT20.forEach((id, i) => { const r = P[id], v = r[k], mx = j ? 40 : 8, uu = id === "carbon" ? ramp(l, tC, 0.8) : u;
        ctx.fillStyle = "rgba(238,238,236,0.08)"; ctx.fillRect(980, y + 30 + i * 62, 620, 44);
        ctx.fillStyle = r.col; ctx.fillRect(980, y + 30 + i * 62, 620 * (v / mx) * eout(uu), 44);
        if (uu > 0.05) L.t(ctx, `$${v}`, 980 + 620 * (v / mx) * eout(uu) + 14, y + 64 + i * 62, 30, { mono: true, weight: 800, color: C.inkG }); }); });
  };
  S.b1_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Token = potongan kecil teks", l, 0.2, { y: 200, size: 64, kecil: "APA ITU TOKEN?" });
    const kalimat = ["Buat", " anim", "asi", " robot", " 3", "D", " yang", " lucu", "."]; let x = 160; ctx.font = `700 54px ${L.MONO}`;
    kalimat.forEach((s, i) => { const p = L.pop(l, 0.8 + i * 0.18); const w = ctx.measureText(s).width + 26; if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 20);
      ctx.fillStyle = D.hexA([C.carbon, C.astra, C.fable][i % 3], 0.3); ctx.fillRect(x, 300, w, 86); ctx.strokeStyle = [C.carbon, C.astra, C.fable][i % 3]; ctx.lineWidth = 3; ctx.strokeRect(x, 300, w, 86);
      L.t(ctx, s.replace(" ", "·"), x + 13, 362, 54, { mono: true, weight: 700, color: C.inkG }); ctx.restore(); } x += w + 10; });
    const tS = at(b, "Semua yang dibaca", 4);
    L.butir(ctx, [{ s: "isi berkas proyek", at: tS + 0.6 }, { s: "hasil setiap perintah di terminal", at: tS + 1.4 }, { s: "kode yang ditulis agen", at: tS + 2.2 }], 160, 540, 900, l, { size: 40, lh: 84 });
    L.lencana(ctx, "= YANG KITA BAYAR", 1420, 640, C.kuning, l, at(b, "itulah yang kita bayar", 8), { size: 50, rot: -0.04 });
  };
  S.b1_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Modal 3 dolar bisa membeli berapa token output?", l, 0.2, { y: 200, size: 56 });
    const u = ramp(l, 1.0, 1.2), mx = 150000;
    [["carbon", 150000], ["astra", 75000], ["fable", 75000]].forEach(([id, n], i) => { const r = P[id], y = 340 + i * 160;
      L.dompet(ctx, 220, y + 60, 0.42, 3, r.col, t, {});
      L.t(ctx, r.nama, 340, y, 36, { weight: 800, color: r.col });
      ctx.fillStyle = D.hexA(r.col, 0.85); ctx.fillRect(340, y + 22, 1300 * (n / mx) * eout(u), 60);
      if (u > 0.3) L.t(ctx, L.fmt(n) + " token", 340 + 1300 * (n / mx) * eout(u) - 20, y + 66, 34, { mono: true, weight: 800, color: "#0A0A09", align: "right" }); });
    L.lencana(ctx, "2×", 1500, 560, C.carbon, l, at(b, "dua kali lebih banyak", 4), { size: 80, isi: true });
    L.t(ctx, "Lebih banyak token = hasil lebih bagus?", 960, 860, 44, { weight: 800, color: C.kuning, align: "center", a: ramp(l, at(b, "Apakah lebih banyak", 8), 0.5) });
  };
  S.b1_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tD = at(b, "Karena di dunia nyata", 4), tJ = at(b, "Jadi, pertanyaan", 9);
    L.kotak(ctx, 160, 260, 760, 300, "WAKTU SAMA", "mis. 30 menit untuk semua", C.ink2G, ramp(l, 0.3, 0.5), { size: 60 });
    L.kotak(ctx, 1000, 260, 760, 300, "MODAL SAMA", "3 dolar untuk semua", C.kuning, ramp(l, 0.8, 0.5), { size: 60 });
    L.lencana(ctx, "✓ DUNIA NYATA", 1380, 620, C.ok, l, tD, { size: 44, isi: true, txt: "#0A0A09" });
    ctx.save(); ctx.globalAlpha *= ramp(l, tD, 0.5) * 0.6; ctx.fillStyle = "#0A0A09"; ctx.fillRect(160, 260, 760, 300); ctx.restore();
    L.t(ctx, "Bukan: model mana yang paling pintar?", 960, 760, 42, { weight: 700, color: C.ink2G, align: "center", a: ramp(l, tJ, 0.5) });
    L.t(ctx, "Tetapi: hasil terbaik untuk uang yang sama?", 960, 840, 50, { weight: 800, color: C.kuning, align: "center", a: ramp(l, tJ + 2, 0.5) });
  };
  S.b1_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tF = at(b, "Fable memakai", 6), tO = at(b, "sedangkan Carbon", 8.5);
    L.kotak(ctx, 760, 240, 400, 150, "Claude Code", "agen untuk semua peserta", C.inkG, ramp(l, 0.2, 0.5), { size: 46 });
    L.butir(ctx, [{ s: "prompt sama", tanda: "✓", at: at(b, "prompt yang sama", 1.5) }, { s: "proyek awal sama", tanda: "✓", at: at(b, "salinan proyek", 2.5) }, { s: "batas 60 menit", tanda: "✓", at: at(b, "enam puluh menit", 4) }], 160, 280, 540, l, { size: 34, lh: 74 });
    L.panah(ctx, 960, 390, 560, 560, C.fable, ramp(l, tF, 0.5)); L.panah(ctx, 960, 390, 1360, 560, C.carbon, ramp(l, tO, 0.5));
    L.kotak(ctx, 260, 570, 600, 150, "API Anthropic", "API key · Fable", C.fable, ramp(l, tF + 0.3, 0.5), { size: 42 });
    L.kotak(ctx, 1060, 570, 600, 150, "OpenRouter", "Carbon · Astra (seperti D19)", C.carbon, ramp(l, tO + 0.3, 0.5), { size: 42 });
  };
  S.b1_8 = function (ctx, b, l, t) {
    L.panggung(ctx, t, { lantai: 800 });
    const tN = at(b, "Namun, prompt sistem", 5.5);
    // rumah kecil untuk Fable
    const a = ramp(l, at(b, "kandangnya sendiri", 3.5), 0.5); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = D.hexA(C.fable, 0.25); ctx.strokeStyle = C.fable; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(220, 800); ctx.lineTo(220, 520); ctx.lineTo(450, 360); ctx.lineTo(680, 520); ctx.lineTo(680, 800); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    L.rob20(ctx, "fable", 450, 800, t, { eks: "bangga", k: 1.2 });
    L.t(ctx, "kandang sendiri", 450, 300, 36, { weight: 800, color: C.fable, align: "center", a });
    const u = clamp((l - tN - 1.5) / 3); L.dompet(ctx, 1300, 660, 1.0, 3 - 0.45 * u, C.ink2G, t, { label: "modal setiap peserta", a: ramp(l, tN, 0.5) });
    L.t(ctx, "prompt sistem Claude Code", 1300, 300, 34, { weight: 700, color: C.kuning, align: "center", a: ramp(l, tN + 1, 0.5) });
    L.panah(ctx, 1300, 320, 1300, 420, C.kuning, ramp(l, tN + 1.3, 0.5));
    L.t(ctx, "terpakai di setiap langkah", 1300, 940 - 40, 30, { weight: 600, color: C.ink2G, align: "center", a: ramp(l, tN + 2, 0.5) });
  };
  S.b1_9 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tO = at(b, "Untuk Carbon dan Astra", 5);
    const it1 = L.jadwal([{ cmd: "claude --model claude-fable-5-2 --max-budget-usd 3", cwd: "D:\\uji\\fable", at: 0.6, cps: 26 }]);
    L.term(ctx, 130, 200, 1660, 230, it1, l, t, { judul: "Fable · API Anthropic", size: 30, label: "batas 3 USD", labelCol: C.fable });
    const it2 = L.jadwal([{ cmd: "cek-tagihan --setiap 15 detik --batas 3", cwd: "D:\\uji", cps: 26 }, { out: ["0,37 USD ... lanjut", "1,42 USD ... lanjut", "2,71 USD ... lanjut", "3,00 USD → HENTIKAN AGEN"], per: 0.9, warna: [null, null, null, L.T.err] }], tO);
    L.term(ctx, 130, 480, 1660, 380, it2, l, t, { judul: "Carbon & Astra · OpenRouter", size: 30, a: ramp(l, tO - 0.3, 0.4), promptAkhir: false });
  };
  L.reg20(1, S);
})(typeof window !== "undefined" ? window : globalThis);
