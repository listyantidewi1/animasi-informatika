/* D27 bab 6 — Serangan yang belum dirilis: webinar generik (tanpa wajah), dua nasihat, amplop tersegel + jam hitung mundur,
   pindah brankas, timbangan amplop vs tanda tanya, truk memindahkan brankas, papan diskusi pengembang, kartu abu-abu di papan skor. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d27, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, TAU = Math.PI * 2;
  const S = {};
  function avatar(ctx, x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - r * 0.25, r * 0.42, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y + r * 0.75, r * 0.8, r * 0.55, 0, Math.PI, 0); ctx.fill(); }
  S.b6_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tW = at(b, "webinar", 3), tD = at(b, "Justin Drake", 7.5), tT = at(b, "tujuh peneliti", 11), tJ = at(b, "jauh lebih dahsyat", 15);
    L.jendela(ctx, 130, 180, 900, 620, "webinar · 16 Desember", { a: ramp(l, tW - 0.5, 0.4) });
    if (l > tW - 0.5) { const cols = ["#7FB2E5", "#B79CF0", "#7FD6B4", "#E9A86A"]; for (let i = 0; i < 4; i++) { const x = 150 + (i % 2) * 435, y = 260 + Math.floor(i / 2) * 265, sp = i === 0;
      ctx.fillStyle = "#1A2C28"; ctx.fillRect(x, y, 425, 255); if (sp) { ctx.strokeStyle = C.kuningan; ctx.lineWidth = 5; ctx.strokeRect(x, y, 425, 255); } ctx.save(); ctx.beginPath(); ctx.rect(x, y, 425, 255); ctx.clip(); avatar(ctx, x + 212, y + 140, 120, cols[i]); ctx.restore();
      if (sp) t(ctx, "Justin Drake · Ethereum Foundation", x + 14, y + 240, 24, { weight: 800, color: C.krem, a: ramp(l, tD, 0.4) }); } }
    L.lencana(ctx, "7 peneliti di timnya", 1400, 250, C.kuningan, l, tT, { size: 42 });
    L.kutip(ctx, "much more devastating attack", "serangan yang jauh lebih dahsyat daripada makalah Zhang", 1080, 340, 720, l, tJ, { h: 380, size: 52, oleh: "webinar 16 Des" });
    t(ctx, "gambar webinar ilustrasi", 580, 850, 32, { weight: 600, color: C.krem2, align: "center", a: ramp(l, tW, 0.4) });
  };
  S.b6_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "belum dirilis", 1), tI = at(b, "satu miliar dolar", 7), tT = at(b, "Tornado Cash", 17), tN = at(b, "BN254", 23);
    L.amplop(ctx, 370, 470, 1.0, { label: "detail serangan: belum dirilis", a: ramp(l, tB - 0.5, 0.5), rot: -0.04 });
    L.kertas(ctx, 760, 220, 1020, 260, l, tI - 0.4, (X, Y, w) => { t(ctx, "NASIHAT 1", X + 30, Y + 60, 32, { mono: true, weight: 800, color: "#7A6A50" });
      L.para(ctx, "Institusi > $1 miliar dengan kunci publik terlihat: pindahkan dana dalam waktu dekat", X + 30, Y + 120, 44, w - 60, { weight: 900, color: C.tinta, lh: 1.18 }); }, { aksen: C.kuningan });
    L.kertas(ctx, 760, 550, 1020, 260, l, tT - 0.3, (X, Y, w) => { t(ctx, "NASIHAT 2", X + 30, Y + 60, 32, { mono: true, weight: 800, color: "#7A6A50" });
      L.para(ctx, "Pengguna Tornado Cash: keluar secepatnya", X + 30, Y + 120, 44, w - 60, { weight: 900, color: C.tinta, lh: 1.18 });
      t(ctx, "kurva BN254, batas keamanan lebih rendah sejak awal", X + 30, Y + 220, 34, { weight: 700, color: C.merah, a: ramp(l, tN, 0.4), fit: w - 60 }); }, { aksen: C.merah, rot: 0.008 });
    L.sumber(ctx, "webinar Justin Drake, 16 Des 2026", ramp(l, tB, 0.5));
  };
  S.b6_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tR = at(b, "pengungkapan yang bertanggung jawab", 4), tP = at(b, "penjahatlah", 11), tO = at(b, "Itu juga alasan", 15);
    L.amplop(ctx, 420, 360, 0.9, { label: "cara membobol", rot: -0.03 });
    L.jam(ctx, 760, 330, 110, tt, { v: 12 - (tt * 0.8) % 12, mini: true, glow: C.merah });
    L.lencana(ctx, "pengungkapan yang bertanggung jawab", 600, 600, C.kuningan, l, tR, { size: 40 });
    // brankas lama -> brankas baru, kotak-kotak berpindah
    L.brankas(ctx, 1150, 420, 0.42, tt, { label: "LAMA", retak: 0.6 }); L.brankas(ctx, 1630, 420, 0.42, tt, { label: "BARU", glow: C.mint });
    for (let i = 0; i < 4; i++) { const u = ((tt * 0.35 + i / 4) % 1); const x = lerp(1250, 1530, eio(u)), y = 420 - Math.sin(u * Math.PI) * 120; ctx.fillStyle = C.kuningan; ctx.fillRect(x - 24, y - 24, 48, 48); ctx.strokeStyle = C.kuningan2; ctx.lineWidth = 3; ctx.strokeRect(x - 24, y - 24, 48, 48); }
    t(ctx, "pindah dulu, umumkan kemudian", 1390, 640, 40, { weight: 800, color: C.krem, align: "center", a: ramp(l, tR + 1, 0.4) });
    L.kertas(ctx, 300, 720, 1320, 130, l, tP, (X, Y) => { t(ctx, "Kalau diumumkan terlalu cepat, penjahat yang pertama memakainya.", X + 30, Y + 82, 40, { weight: 900, color: C.tinta, fit: 1260 }); }, { aksen: C.merah });
    L.lencana(ctx, "alasan algoritma tidak disebut", 1390, 210, C.krem2, l, tO, { size: 34 });
  };
  S.b6_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "sulit menilai", 2), tT = at(b, "tidak bisa kita anggap terbukti", 7), tA = at(b, "abaikan", 11);
    const m = Math.sin(tt * 1.6) * 0.5;
    L.timbangan(ctx, 960, 320, 1.0, m, () => L.amplop(ctx, 0, -70, 0.42, {}), () => t(ctx, "?", 0, -10, 160, { weight: 900, color: C.kuningan3, align: "center" }));
    t(ctx, "Seberapa besar bahayanya?", 960, 210, 56, { weight: 900, color: C.krem, align: "center", a: ramp(l, tS, 0.4) });
    L.lencana(ctx, "belum terbukti", 520, 880, C.abu, l, tT, { size: 42 });
    L.lencana(ctx, "tetapi jangan diabaikan", 1400, 880, C.kuningan, l, tA, { size: 42 });
  };
  function truk(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = "#3F6E62"; ctx.fillRect(-300, -200, 420, 200); ctx.fillStyle = "#2F5A4F"; ctx.fillRect(120, -140, 150, 140);
    ctx.fillStyle = "#A9D6E5"; ctx.fillRect(160, -125, 90, 60); ctx.fillStyle = "#111"; [-220, -40, 200].forEach(wx => { ctx.beginPath(); ctx.arc(wx, 0, 42, 0, TAU); ctx.fill(); ctx.fillStyle = C.baja3; ctx.beginPath(); ctx.arc(wx, 0, 16, 0, TAU); ctx.fill(); ctx.fillStyle = "#111"; }); ctx.restore(); }
  S.b6_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "Binance", 2), tD = at(b, "tanda tangan digital", 12), tS = at(b, "masih berupa persiapan", 18);
    const a1 = 1 - ramp(l, tS - 1, 0.6);
    if (a1 > 0) { ctx.save(); ctx.globalAlpha *= a1; const u = ramp(l, tB, 5);
      ctx.fillStyle = "#2A3A35"; ctx.fillRect(-40, 610, 2000, 60); ctx.fillStyle = "rgba(244,238,223,0.3)"; for (let x = -40; x < 2000; x += 120) ctx.fillRect(x + (tt * 60) % 120, 636, 60, 8);
      ctx.save(); ctx.translate(lerp(150, 520, u), 0); L.brankas(ctx, -60, 430, 0.24, tt, {}); truk(ctx, 0, 600, 0.75); ctx.restore();
      t(ctx, "dompet dingin → alamat baru", 400, 260, 44, { weight: 900, color: C.krem, a: ramp(l, tB + 1, 0.4) }); t(ctx, "bursa kripto Binance, sejak awal Desember", 400, 320, 34, { weight: 700, color: C.krem2, a: ramp(l, tB + 1.4, 0.4) });
      L.jendela(ctx, 1040, 190, 760, 380, "forum pengembang Bitcoin", { a: ramp(l, tD - 0.6, 0.4) });
      if (l > tD - 0.6) { t(ctx, "Usulan: pindah ke tanda tangan", 1080, 320, 40, { weight: 900, color: C.krem }); t(ctx, "digital yang tahan serangan baru", 1080, 372, 40, { weight: 900, color: C.krem });
        [0, 1, 2].forEach(k => { ctx.fillStyle = "rgba(244,238,223,0.12)"; ctx.fillRect(1080, 420 + k * 40, 560 - k * 120, 18); }); }
      ctx.restore(); }
    L.papanSkor(ctx, 180, 200, 1560, 560, [{ kol: 0, s: "Pollard rho: ±2¹²⁸ langkah", t0: -9 }, { kol: 1, s: "Makalah Kaiyi Zhang: L[1/2]", t0: -9 },
      { kol: 2, s: "Serangan Ethereum Foundation", t0: tS + 0.4 }, { kol: 2, s: "Temuan OpenAI & Anthropic", t0: tS + 1.0 }], l, { hs: 34, is: 40, ih: 170, a: ramp(l, tS - 1, 0.6) });
    L.stempel(ctx, "PERSIAPAN, BUKAN PEMBOBOLAN", 960, 860, C.mint, l, tS + 2, { size: 40, rot: -0.02 });
  };
  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
