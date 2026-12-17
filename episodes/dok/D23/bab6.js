/* D23 bab 6 — Fable: gagal 402 di OpenRouter, jalan ulang lewat API key, 5 berkas rapi, main.js tak tersambung, token, +$0,48,
   hasil lantai abu-abu, kaitan dengan uji D20, janji babak lanjutan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d23, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, F = C.fable;
  const S = {};
  const MOD = ["kota.js", "mobil.js", "orang.js", "suara.js", "hud.js"];
  function modul(ctx, l, t0, o = {}) {   // main.js di kiri, lima modul di kanan, panah (terputus/tersambung)
    L.kartu(ctx, 220, 420, 380, 130, o.mainCol || C.tinta2, l, o.tMain == null ? -1 : o.tMain, (X, Y) => t(ctx, "main.js", X + 190, Y + 82, 46, { mono: true, weight: 800, align: "center", color: o.mainCol || C.tinta }));
    MOD.forEach((s, i) => { const y = 200 + i * 150; L.kartu(ctx, 1200, y, 420, 110, F, l, t0 + i * (o.jeda || 0.6), (X, Y) => t(ctx, s, X + 30, Y + 70, 40, { mono: true, weight: 800 }));
      const u = o.panah ? o.panah(i) : 0; if (u <= 0) return; ctx.strokeStyle = o.sambung ? C.hijau : C.merah; ctx.lineWidth = 4; ctx.setLineDash(o.sambung ? [] : [14, 12]);
      ctx.beginPath(); ctx.moveTo(600, 485); ctx.lineTo(lerp(600, 1190, u), lerp(485, y + 55, u)); ctx.stroke(); ctx.setLineDash([]);
      if (!o.sambung && u >= 1) t(ctx, "✕", 900, lerp(485, y + 55, 0.5) + 14, 40, { weight: 900, color: C.merah, align: "center" }); });
  }
  S.b6_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "06" });
    L.peserta(ctx, "fable", 610, 230, 700, 330, l, 0.2, {});
    const tG = at(b, "gagal", 4), p = L19.pop(l, tG);
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(960, 470); ctx.rotate(-0.1); ctx.scale(lerp(1.5, 1, p.sp), lerp(1.5, 1, p.sp)); ctx.strokeStyle = C.merah; ctx.lineWidth = 10; ctx.strokeRect(-180, -70, 360, 140);
      t(ctx, "402", 0, 40, 110, { mono: true, weight: 900, color: C.merah, align: "center" }); ctx.restore(); }
    L.lencana(ctx, "< 30 detik · $0", 960, 680, C.tinta2, l, at(b, "setengah menit", 6), { size: 34, isi: false });
    L.lencana(ctx, "penyebab: saldo OpenRouter kami", 960, 800, C.kuning, l, at(b, "saldo OpenRouter", 10), { size: 34 });
  };
  S.b6_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "06" });
    const tS = at(b, "lima koma delapan", 3), tP = at(b, "memesan biaya", 9), tT = at(b, "ditolak", 18);
    // timbangan
    const cx = 960, cy = 520, tilt = lerp(0, 0.22, eio(clamp((l - tP - 2) / 1.5)));
    ctx.save(); ctx.translate(cx, cy); ctx.strokeStyle = C.tinta; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 300); ctx.moveTo(-120, 300); ctx.lineTo(120, 300); ctx.stroke();
    ctx.rotate(tilt); ctx.beginPath(); ctx.moveTo(-460, 0); ctx.lineTo(460, 0); ctx.stroke();
    [[-460, "saldo $5,82", C.sian, tS], [460, "pesanan biaya maksimum", C.merah, tP]].forEach(([x, s, col, t0]) => { ctx.save(); ctx.translate(x, 0); ctx.rotate(-tilt);
      ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-110, 160); ctx.moveTo(0, 0); ctx.lineTo(110, 160); ctx.stroke();
      ctx.fillStyle = D.hexA(col, 0.25); ctx.fillRect(-150, 160, 300, 90); t(ctx, s, 0, 222, 30, { weight: 800, color: col, align: "center", fit: 290, a: ramp(l, t0, 0.4) }); ctx.restore(); });
    ctx.restore();
    t(ctx, "OpenRouter memesan biaya jawaban terpanjang sebelum model menjawab", 960, 200, 36, { weight: 700, align: "center", a: ramp(l, tP, 0.5), fit: 1600 });
    L.lencana(ctx, "error 402 · sama seperti uji sebelumnya", 960, 890, C.merah, l, tT, { size: 32 });
  };
  S.b6_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "06" }); t(ctx, "Fable dijalankan ulang dari awal", 960, 150, 46, { weight: 800, align: "center", a: ramp(l, 0.4, 0.5) });
    const T = [["jalur bayar", "OpenRouter → API key Anthropic", "API key", C.kuning], ["proyek", "dikosongkan lagi (bersih)", "proyek yang bersih", C.sian], ["modal", "$3 yang sama", "modal tiga dolar", C.hijau], ["penjaga batas", "--max-budget-usd", "max budget", F]];
    T.forEach(([k, v, ph, col], i) => L.kartu(ctx, 300, 200 + i * 175, 1320, 140, col, l, at(b, ph, 2 + i * 2.5), (X, Y) => { t(ctx, k, X + 40, Y + 86, 34, { weight: 600, color: C.tinta2 }); t(ctx, v, X + 440, Y + 88, 44, { weight: 800, color: col, mono: i === 3 }); }));
  };
  S.b6_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "06" });
    modul(ctx, l, at(b, "lima berkas", 3), { jeda: 0.8, tMain: 0.3 });
    L.lencana(ctx, "2 perintah membaca proyek", 410, 300, C.tinta2, l, at(b, "dua perintah", 1), { size: 28, isi: false });
    L.lencana(ctx, "rapi · komentar Bahasa Indonesia", 410, 700, F, l, at(b, "Kodenya rapi", 9), { size: 28 });
  };
  S.b6_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "06" });
    const tB = at(b, "membuka berkas main.js", 1.5), tH = at(b, "modalnya habis", 7);
    modul(ctx, l, -1, { tMain: tB - 0.3, mainCol: C.kuning, panah: i => clamp((l - tB - 1 - i * 0.3) / 0.8) * (l < tH ? 0.45 : 1) });
    L.lencana(ctx, "MODAL HABIS", 960, 875, C.merah, l, tH, { size: 44 });
  };
  S.b6_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "06" });
    // tiap langkah mengirim ulang seluruh percakapan: tumpukan batang makin tinggi
    const tL = at(b, "delapan langkah", 12), n = Math.min(8, Math.floor(clamp((l - 1) / Math.max(1, tL - 1)) * 8) + 1);
    for (let i = 0; i < 8; i++) { if (i >= n) break; const x = 260 + i * 170, h1 = 60 + i * 55, h2 = 40 + (i % 3) * 30;
      ctx.fillStyle = D.hexA(C.sian, 0.7); ctx.fillRect(x, 860 - h1, 120, h1); ctx.fillStyle = D.hexA(C.kuning, 0.85); ctx.fillRect(x, 860 - h1 - h2, 120, h2);
      t(ctx, "langkah " + (i + 1), x + 60, 900, 22, { mono: true, weight: 700, color: C.tinta2, align: "center" }); }
    t(ctx, "■ percakapan + kode yang dikirim ulang", 260, 220, 30, { weight: 700, color: C.sian, a: ramp(l, at(b, "mengirim ulang", 2), 0.4) });
    t(ctx, "■ token berpikir", 260, 270, 30, { weight: 700, color: C.kuning, a: ramp(l, at(b, "berpikir", 6), 0.4) });
    L.lencana(ctx, "8 langkah · 13 menit · $3,48", 1340, 250, F, l, tL, { size: 38 });
  };
  S.b6_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "06" });
    L.celengan(ctx, 700, 500, 1.7, 0.04, F, { retak: l > at(b, "ditagih penuh", 9), label: "$3,48" });
    L.term(ctx, 1080, 260, 640, 300, [{ s: "--max-budget-usd 3", cmd: true, at: 0.4, dur: 0.8 }, { s: "diperiksa SETELAH langkah selesai", col: C.kuning, at: at(b, "setelah satu langkah", 4) }, { s: "langkah terakhir: ditagih penuh", col: C.merah, at: at(b, "ditagih penuh", 9) }], l, tt, { judul: "Claude Code", size: 28, col: F });
    L.lencana(ctx, "+$0,48", 1400, 700, C.merah, l, at(b, "empat puluh delapan sen", 12), { size: 56 });
  };
  S.b6_8 = function (ctx, b, l, tt) { L.kartuHasil(ctx, "HASIL FABLE", F, l, tt); };
  S.b6_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "06", gelap: 0.2 });
    L.klip(ctx, "fable", 3.5, l, 330, 150, 1260, { label: "Fable · modal $3", rek: false });
    L.lencana(ctx, "lima berkas tidak pernah dipanggil", 960, 905, C.merah, l, at(b, "tidak pernah dipanggil", 6), { size: 32 });
  };
  S.b6_10 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "06" });
    L.kartu(ctx, 200, 260, 720, 420, C.tinta2, l, 0.3, (X, Y) => { t(ctx, "UJI SEBELUMNYA", X + 40, Y + 70, 28, { mono: true, weight: 700, color: C.tinta2, ls: 3 });
      t(ctx, "animasi 3D, modal $3", X + 40, Y + 150, 44, { weight: 800 }); ["berpikir lama", "menulis sekaligus", "modal habis sebelum memeriksa"].forEach((s, i) => t(ctx, "• " + s, X + 40, Y + 230 + i * 56, 32, { weight: 600, color: C.tinta, a: ramp(l, at(b, "berpikir lama", 4) + i * 1.2, 0.4) })); }, { putus: true });
    L.kartu(ctx, 1000, 260, 720, 420, F, l, at(b, "Bedanya", 9), (X, Y) => { t(ctx, "UJI KALI INI", X + 40, Y + 70, 28, { mono: true, weight: 700, color: F, ls: 3 });
      t(ctx, "game kota, modal $3", X + 40, Y + 150, 44, { weight: 800 }); t(ctx, "tugas jauh lebih besar", X + 40, Y + 240, 34, { weight: 700, color: C.kuning }); t(ctx, "→ belum bisa dimainkan", X + 40, Y + 300, 34, { weight: 700, color: C.merah, a: ramp(l, at(b, "sebelum gamenya", 14), 0.4) }); });
  };
  S.b6_11 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "06" });
    const tB = at(b, "Kami melanjutkan", 9);
    L.jamPasir(ctx, 960, 470, 1.8, clamp((l - tB) / 3), F, { a: ramp(l, 0.4, 0.5) });
    t(ctx, "kalau diberi waktu dan modal tambahan?", 960, 220, 46, { weight: 800, align: "center", a: ramp(l, at(b, "waktu dan modal tambahan", 3), 0.5) });
    L.kartu(ctx, 610, 760, 700, 130, F, l, at(b, "di akhir video", 14), (X, Y) => t(ctx, "BABAK LANJUTAN · di akhir video", X + 350, Y + 82, 40, { weight: 800, color: F, align: "center" }), { putus: true });
  };
  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
