/* D27 bab 3 — Tiga minggu yang membuat pasar panik: rel waktu di dinding (30 Nov – 16 Des) selalu tampak di atas,
   tiap beat menyorot satu stasiun dan menampilkan kejadiannya di bawah. Perusahaan ditulis sebagai teks biasa, tanpa logo. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d27, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, TAU = Math.PI * 2;
  const S = {};
  const TGL = ["30 Nov", "2 Des", "3 Des", "5 Des", "9 Des", "11 Des", "15 Des", "16 Des"];
  const KET = ["serangan teoretis pasca-kuantum", "NSA & CISA: segera pindah", "Bitcoin −15% sehari", "pernyataan bersama", "kurva eliptik disebut", "GPT-6.3 Astra dirilis", "akun diblokir, izin terbit", "pracetak 37 halaman"];
  // rel ringkas di atas: aktif = daftar indeks yang disorot
  function rel(ctx, l, aktif, a = 1) { const x0 = 330, x1 = 1760, y = 190; ctx.save(); ctx.globalAlpha *= a;
    ctx.strokeStyle = C.kuningan2; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x0 - 30, y); ctx.lineTo(x1 + 30, y); ctx.stroke();
    const mx = Math.max(...aktif.map(x => x[0]));
    TGL.forEach((s, i) => { const x = lerp(x0, x1, i / 7), on = aktif.some(([k, t0]) => k === i && l >= t0), lewat = i < mx || on;
      if (on) D.glow(ctx, x, y, 70, C.kuningan, 0.5); ctx.fillStyle = on ? C.kuningan3 : lewat ? C.kuningan : "rgba(214,162,67,0.3)"; ctx.beginPath(); ctx.arc(x, y, on ? 16 : 10, 0, TAU); ctx.fill();
      t(ctx, s, x, y + 54, on ? 36 : 30, { mono: true, weight: 700, color: on ? C.krem : lewat ? C.krem2 : "rgba(191,181,159,0.45)", align: "center" }); });
    ctx.restore(); }
  S.b3_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "tiga minggu", 4), tB = at(b, "beruntun", 8);
    L.judul(ctx, "Mundur tiga minggu", l, 0.3, { y: 210, size: 66 });
    L.relWaktu(ctx, 560, TGL.map((s, i) => ({ tgl: s, s: KET[i], t0: 1.2 + i * 0.6, col: i === 2 ? C.merah : C.kuningan })), l, { x0: 260, x1: 1660, cw: 300, ch: 150 });
    t(ctx, "datang beruntun", 1790, 200, 44, { weight: 800, color: C.merah, align: "right", a: ramp(l, tB, 0.4) });
  };
  S.b3_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tT = at(b, "serangan teoretis", 3), tQ = at(b, "komputer kuantum", 7), tP = at(b, "masih sangat jauh", 10), tL = at(b, "diperiksa dengan Lean", 13.5);
    rel(ctx, l, [[0, 0.3]]);
    const p = L.pop(l, tQ - 1); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; L.gembok(ctx, 470, 580, 2.0, { retak: l > tT + 1 }); ctx.restore();
      ctx.save(); ctx.strokeStyle = "rgba(127,178,229,0.6)"; ctx.lineWidth = 3; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(470, 600, 230, 80, tt * 0.4 + k * 1.05, 0, TAU); ctx.stroke(); } ctx.restore(); }
    L.kertas(ctx, 900, 330, 880, 200, l, tT - 0.5, (X, Y, w) => { t(ctx, "30 November · makalah Anthropic", X + 30, Y + 60, 34, { mono: true, weight: 700, color: "#7A6A50" });
      t(ctx, "serangan teoretis terhadap", X + 30, Y + 120, 46, { weight: 900, color: C.tinta }); t(ctx, "standar pasca-kuantum", X + 30, Y + 172, 46, { weight: 900, color: C.tinta }); }, { aksen: C.biru });
    L.stempel(ctx, "MASIH JAUH DARI PRAKTIS", 1340, 640, C.kuningan, l, tP, { size: 40, rot: -0.04 });
    L.lencana(ctx, "✓ diperiksa dengan Lean", 1340, 780, C.mint, l, tL, { size: 40 });
    L.sumber(ctx, "makalah Anthropic, 30 Nov 2026", ramp(l, tT, 0.5));
  };
  S.b3_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { merah: ramp(l, at(b, "lima belas persen", 20), 0.6) * 0.5 });
    const tN = at(b, "NSA", 4), tB = at(b, "bukan ancaman", 10), tS = at(b, "segera", 14), tH = at(b, "harga Bitcoin", 18);
    rel(ctx, l, [[1, 0.3], [2, tH]]);
    L.kertas(ctx, 130, 320, 760, 330, l, tN - 0.6, (X, Y, w) => { t(ctx, "2 Desember · NSA & CISA", X + 30, Y + 62, 34, { mono: true, weight: 700, color: "#7A6A50" });
      L.para(ctx, "Semua pihak diminta segera pindah ke kriptografi pasca-kuantum.", X + 30, Y + 130, 46, w - 60, { weight: 900, color: C.tinta, lh: 1.18 }); }, { aksen: C.biru, rot: -0.01 });
    L.lencana(ctx, "“bukan ancaman langsung”", 510, 700, C.mint, l, tB, { size: 40 });
    L.lencana(ctx, "tapi kata “segera”…", 510, 785, C.kuningan, l, tS, { size: 40 });
    L.grafikHarga(ctx, 980, 330, 810, 430, ramp(l, tH, 1.2), { label: "harga Bitcoin, awal Desember", seed: 4 });
    L.stempel(ctx, "−15% DALAM SEHARI", 1385, 830, C.merah, l, tH + 1.4, { size: 46, rot: -0.04 });
    L.sumber(ctx, "pernyataan NSA/CISA 2 Des 2026; ringkasan Cloud Security Alliance", ramp(l, tN, 0.5) * (1 - ramp(l, tH + 1, 0.4)));
  };
  S.b3_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "pernyataan bersama", 3), tM = at(b, "belum dirilis", 8), tK = at(b, "menemukan kelemahan", 12), tA = at(b, "tidak menyebut algoritma", 18);
    rel(ctx, l, [[3, 0.3]]);
    ["OpenAI", "Anthropic"].forEach((nm, i) => L.kertas(ctx, 200 + i * 300, 330 + i * 30, 380, 120, l, tP - 0.6 + i * 0.4, (X, Y) => { t(ctx, nm, X + 30, Y + 78, 50, { weight: 900, color: C.tinta }); }, { rot: -0.04 + i * 0.07, aksen: C.kuningan }));
    t(ctx, "+", 560, 560, 70, { weight: 900, color: C.kuningan3, align: "center", a: ramp(l, tP, 0.4) });
    L.makalah(ctx, 960, 290, 820, 590, l, tP + 0.4, { label: "PERNYATAAN BERSAMA · 5 DES 2026", judul: "", js: 10, seed: 7, lakban: true, isi: (X, Y, w) => {
      const u = ramp(l, tK, 0.5); ctx.fillStyle = `rgba(243,208,138,${0.8 * u})`; ctx.fillRect(X + 40, Y + 110, w - 80, 170);
      L.para(ctx, "Saat menguji model yang belum dirilis, peneliti menemukan kelemahan di dasar matematika sebagian kriptografi internet.", X + 56, Y + 156, 34, w - 120, { weight: 800, color: C.tinta, lh: 1.2, a: ramp(l, tM, 0.5) });
      t(ctx, "Algoritma yang terdampak:", X + 56, Y + 380, 36, { weight: 800, color: C.tinta, a: ramp(l, tA, 0.4) });
      ctx.fillStyle = C.tinta; ctx.globalAlpha *= ramp(l, tA + 0.5, 0.3); ctx.fillRect(X + 56, Y + 410, w - 140, 60); ctx.fillRect(X + 56, Y + 490, w - 300, 60); } });
    L.lencana(ctx, "tidak diterbitkan caranya", 560, 830, C.merah, l, tA + 1.2, { size: 40 });
    L.sumber(ctx, "pernyataan bersama 5 Des 2026 (TechCrunch, BleepingComputer)", ramp(l, tP, 0.5) * (1 - ramp(l, tA + 1, 0.4)));
  };
  S.b3_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const ts = [at(b, "Pertama", 3), at(b, "Kedua", 7.5), at(b, "Ketiga", 12)], tQ = at(b, "teka-teki", 21);
    rel(ctx, l, [[3, 0.3]], 0.7);
    L.judul(ctx, "Yang mereka sebutkan:", l, 0.4, { y: 330, size: 60 });
    ["bukan ancaman langsung bagi masyarakat", "standar pasca-kuantum yang baru tetap aman", "migrasi mereka dipercepat ke paruh pertama 2027"].forEach((s, i) =>
      L.kertas(ctx, 130, 400 + i * 165, 1080, 135, l, ts[i], (X, Y) => { t(ctx, String(i + 1), X + 50, Y + 92, 64, { weight: 900, color: C.kuningan2, align: "center" }); t(ctx, s, X + 110, Y + 86, 44, { weight: 800, color: C.tinta, fit: 940 }); }, { aksen: C.kuningan, rot: (i - 1) * 0.008 }));
    t(ctx, "?", 1520, 700, 380, { weight: 900, color: C.kuningan3, align: "center", a: ramp(l, tQ, 0.6) * 0.85, shadow: true });
    t(ctx, "menakutkan, tapi tanpa detail", 1520, 330 + 60, 40, { weight: 800, color: C.krem, align: "center", a: ramp(l, tQ + 1, 0.5) });
  };
  S.b3_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "kurva eliptik", 4), tS = at(b, "sebelas Desember", 10);
    rel(ctx, l, [[4, 0.3], [5, tS]]);
    L.kertas(ctx, 150, 340, 760, 470, l, 0.6, (X, Y, w) => { t(ctx, "9 Desember · laporan media", X + 30, Y + 62, 34, { mono: true, weight: 700, color: "#7A6A50" });
      L.para(ctx, "Salah satu temuan menyangkut kurva eliptik", X + 30, Y + 130, 46, w - 60, { weight: 900, color: C.tinta, lh: 1.15 });
      ctx.save(); ctx.globalAlpha *= ramp(l, tK, 0.5); L.kurvaMulus(ctx, X + w / 2 - 40, Y + 340, 22, { col: C.kuningan2, lw: 5 }); ctx.restore();
      t(ctx, "← yang menjaga Bitcoin", X + w / 2 + 40, Y + 350, 34, { weight: 800, color: C.kuningan2, a: ramp(l, tK + 1, 0.4) }); }, { aksen: C.merah, rot: -0.012 });
    L.kertas(ctx, 1010, 400, 760, 300, l, tS, (X, Y, w) => { t(ctx, "11 Desember", X + 30, Y + 62, 34, { mono: true, weight: 700, color: "#7A6A50" });
      t(ctx, "GPT-6.3 Astra", X + 30, Y + 150, 70, { weight: 900, color: C.tinta }); t(ctx, "dirilis untuk umum", X + 30, Y + 220, 46, { weight: 800, color: "#5B4E3A" }); }, { aksen: C.kuningan, rot: 0.015 });
    L.sumber(ctx, "laporan The New York Times & Scientific American, 9 Des 2026", ramp(l, 0.6, 0.5) * (1 - ramp(l, tS, 0.4)));
  };
  S.b3_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lampu: 0.6 });
    const tZ = at(b, "Kaiyi Zhang masuk", 1), tT = at(b, "Tsinghua", 7), tC = at(b, "Codex", 12), tS = at(b, "tiga puluh dua", 15), tD = at(b, "dua ratus dolar", 19.5);
    rel(ctx, l, [[6, 0.3]], 0.5);
    // layar besar berisi 32 jendela kecil yang bekerja serempak
    const sx = 660, sy = 290, sw = 1140, sh = 520; ctx.fillStyle = "#0A1513"; ctx.fillRect(sx - 14, sy - 14, sw + 28, sh + 28); ctx.fillStyle = "#14231F"; ctx.fillRect(sx, sy, sw, sh);
    const nOn = Math.floor(clamp((l - tS + 1) / 2.5) * 32); const r = D.rng(32);
    for (let i = 0; i < 32; i++) { const c = i % 8, rw = Math.floor(i / 8), x = sx + 14 + c * 140, y = sy + 14 + rw * 126, on = i < nOn || l < tS - 1 && i < 1;
      ctx.fillStyle = on ? "#0C1C18" : "#1A2A26"; ctx.fillRect(x, y, 126, 112); if (!on) continue; ctx.fillStyle = C.kuningan2; ctx.fillRect(x, y, 126, 14);
      for (let k = 0; k < 6; k++) { const w = (0.3 + 0.6 * ((Math.sin(tt * (2 + r() * 3) + i * 7 + k) + 1) / 2)) * 110; ctx.fillStyle = k % 3 ? "rgba(127,214,180,0.7)" : "rgba(243,208,138,0.7)"; ctx.fillRect(x + 8, y + 24 + k * 14, w, 7); } }
    // siluet peneliti dari belakang (generik)
    ctx.fillStyle = "#050B0A"; ctx.beginPath(); ctx.arc(330, 640, 80, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(150, 960); ctx.quadraticCurveTo(160, 740, 330, 730); ctx.quadraticCurveTo(500, 740, 510, 960); ctx.fill();
    L.lencana(ctx, "peneliti pascadoktoral · Tsinghua", 330, 470, C.krem2, l, tT, { size: 28 });
    L.lencana(ctx, "GPT-6.3 Astra di dalam Codex", 1010, 895, C.kuningan, l, tC, { size: 34 });
    L.stempel(ctx, "32 SUBAGEN", 1480, 760, C.mint, l, tS, { size: 44, rot: -0.05 });
    L.lencana(ctx, "langganan $200/bulan", 1560, 895, C.kuningan, l, tD, { size: 34 });
  };
  S.b3_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "diblokir", 3.5), tA = at(b, "akun lain", 7), tI = at(b, "izin", 10), tG = at(b, "tiga puluh tujuh halaman", 17);
    rel(ctx, l, [[6, 0.3], [7, tG - 1]]);
    L.kertas(ctx, 140, 340, 520, 300, l, 0.5, (X, Y, w) => { t(ctx, "15 Des · pagi", X + 30, Y + 60, 34, { mono: true, weight: 700, color: "#7A6A50" });
      ctx.fillStyle = "#C9BEA6"; ctx.beginPath(); ctx.arc(X + 90, Y + 160, 44, 0, TAU); ctx.fill(); ctx.fillRect(X + 160, Y + 130, 300, 22); ctx.fillRect(X + 160, Y + 172, 220, 22);
      L.stempel(ctx, "DIBLOKIR", X + w / 2, Y + 160, C.merah, l, tB, { size: 52 }); }, { rot: -0.02 });
    t(ctx, "→", 720, 520, 70, { weight: 900, color: C.krem2, align: "center", a: ramp(l, tA, 0.4) });
    L.kertas(ctx, 780, 380, 460, 220, l, tA, (X, Y) => { t(ctx, "pindah ke akun lain", X + 30, Y + 80, 40, { weight: 800, color: C.tinta });
      t(ctx, "malam: izin terbit ✓", X + 30, Y + 160, 40, { weight: 900, color: "#2F7D5F", a: ramp(l, tI, 0.4) }); }, { aksen: C.mint, rot: 0.02 });
    for (let k = 4; k >= 0; k--) L.makalah(ctx, 1330 + k * 10, 330 + k * 12, 440, 520, l, tG - 0.4 + (4 - k) * 0.08, { label: k ? "" : "16 DES · GITHUB", judul: k ? "" : "37 halaman", js: 60, seed: 11 + k, lakban: !k, rot: 0.03 - k * 0.012 });
  };
  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
