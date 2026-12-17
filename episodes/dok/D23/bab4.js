/* D23 bab 4 — Astra: rencana dari log, cek pertama menit 4, dua skill, 10 fitur menit 8, uji ditolak, modal habis; hasil Teluk Sora. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d23, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, A = C.astra;
  const S = {};
  function jam(ctx, s, l, t0, o = {}) { L.lencana(ctx, "⏱ " + s, o.x || 1640, o.y || 130, A, l, t0, { size: 34 }); }
  S.b4_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "04" });
    L.peserta(ctx, "astra", 160, 200, 560, 260, l, 0.2, { isi: (X, Y, w, h) => t(ctx, "model yang membuat Vogel yakin", X + 40, Y + h - 46, 26, { weight: 600, color: C.tinta2 }) });
    const t0 = at(b, "menulis rencananya", 6);
    L.term(ctx, 780, 200, 980, 520, [{ s: "astra:", col: A, tebal: true, at: t0 }, { s: "Saya akan buat dulu versi yang bisa langsung dimainkan: kota, karakter, mobil, dan kamera.", at: t0 + 0.4 },
      { s: "Lalu saya tambahkan lalu lintas, misi, pengejaran, serta suara, dan periksa hasilnya lewat npm run cek.", at: at(b, "baru menambahkan", t0 + 3) }], l, tt, { judul: "log G06_astra.jsonl", size: 30, col: A });
    jam(ctx, "00:00", l, 0.6);
  };
  S.b4_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "04" });
    const F = ["geometry.js", "models.js", "city.js", "driving.js", "sky.js", "main.js"], t0 = at(b, "enam berkas", 3), tE = at(b, "empat menit", 1.5);
    // jam besar berputar cepat dari 00:00 ke 04:06, lalu mengecil ke pojok saat berkas muncul
    { const u = clamp((l - 0.2) / Math.max(0.5, tE + 0.6 - 0.2)), dt = Math.round(246 * eout(u)), mm = String(Math.floor(dt / 60)).padStart(2, "0"), ss = String(dt % 60).padStart(2, "0");
      const k = eio(clamp((l - t0 + 0.4) / 0.6)); if (k < 1) { ctx.save(); ctx.globalAlpha *= ramp(l, 0.2, 0.4) * (1 - k);
        t(ctx, `${mm}:${ss}`, 960, 600, 220, { mono: true, weight: 800, color: A, align: "center" }); t(ctx, "menit sejak mulai", 960, 680, 36, { weight: 700, color: C.tinta2, align: "center" }); ctx.restore(); }
      if (k > 0) jam(ctx, "04:06", l, t0 - 0.2); }
    F.forEach((s, i) => L.kartu(ctx, 160, 200 + i * 100, 420, 80, A, l, t0 + i * 0.25, (X, Y) => t(ctx, s, X + 24, Y + 52, 30, { mono: true, weight: 700 })));
    const tC = at(b, "pemeriksaan pertamanya", 5);
    L.klip(ctx, "astra", 0.4, 0, 700, 220, 1000, { a: ramp(l, tC, 0.5), rek: false, label: "cek pertama: 01_awal" });
    const tL = at(b, "tiang lampu", 9); if (l > tL) { const p = L19.pop(l, tL); ctx.save(); ctx.globalAlpha *= p.a; ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(1050, 420, 70 * p.sp, 160 * p.sp, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      L.lencana(ctx, "tiang lampu di belakang kepala → dipindah", 1200, 860, C.merah, l, tL + 0.3, { size: 30 }); }
  };
  S.b4_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "04" }); t(ctx, "Astra memanggil skill bawaan", 960, 210, 48, { weight: 800, align: "center", a: ramp(l, 0.4, 0.5) });
    const T = [["skill: run", "menjalankan aplikasi", at(b, "skill untuk menjalankan", 3)], ["skill: dataviz", "merancang tampilan data", at(b, "merancang tampilan", 5.5)]];
    T.forEach(([s, k, t0], i) => L.kartu(ctx, 220 + i * 760, 300, 700, 260, A, l, t0, (X, Y) => { t(ctx, s, X + 40, Y + 100, 52, { mono: true, weight: 800, color: A }); t(ctx, k, X + 40, Y + 170, 34, { weight: 600, color: C.tinta2 }); }, { tab: "BAWAAN CLAUDE CODE" }));
    L.lencana(ctx, "→ HUD dan peta mini", 960, 700, C.sian, l, at(b, "menyusun HUD", 9), { size: 40 });
  };
  S.b4_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "04" }); jam(ctx, "08:24", l, at(b, "menit kedelapan", 0.5));
    L.gridFitur(ctx, l, () => -1, { x: 150, y: 220, w: 310, h: 150, gy: 24, opsi: i => ({ ket: false, size: 28, cek: { a: ramp(l, at(b, "kesepuluh fitur", 2) + i * 0.15, 0.3) } }) });
    const tK = at(b, "Pemeriksaan keduanya", 5);
    [["paket terambil", 7.5], ["buronan naik", 9.5], ["polisi mengejar sampai malam", 27]].forEach(([s, rt], i) => {
      L.klip(ctx, "astra", rt, 0, 150 + i * 560, 600, 480, { a: ramp(l, tK + i * 1.2, 0.5), rek: false, label: s, foto: i === 1 ? "foto_astra_03" : null, fotoLabel: false }); });
  };
  S.b4_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "04" });
    const tM = at(b, "saling menembus", 3), u = (Math.sin(l * 1.5) + 1) / 2;
    L.kartu(ctx, 260, 200, 800, 420, C.merah, l, 0.4, (X, Y) => {
      ctx.save(); ctx.translate(X + 400, Y + 220); [[-90 + 70 * u, 0, C.tinta], [90 - 70 * u, 20, C.sian]].forEach(([dx, dy, col]) => { ctx.globalAlpha = 0.75; L.ikon(ctx, "mobil", dx, dy, 2.2, col); }); ctx.restore();
      t(ctx, "dua mobil patroli saling tembus", X + 400, Y + 380, 34, { weight: 700, color: C.merah, align: "center", a: ramp(l, tM, 0.4) }); });
    L.term(ctx, 1120, 200, 640, 420, [{ s: "uji simulasi:", col: A, tebal: true, at: at(b, "skrip uji", 6) }, { s: "• antar paket ke B", at: at(b, "pengantaran paket", 8) }, { s: "• syarat lolos dari polisi", at: at(b, "syarat lolos", 9.5) }], l, tt, { judul: "rencana uji Astra", size: 30, col: A });
  };
  S.b4_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "04" });
    L.term(ctx, 200, 200, 900, 360, [{ s: "node -e \"…heredoc uji…\"", cmd: true, at: 0.5, dur: 1.2 }, { s: "Permission denied:", col: C.merah, tebal: true, at: at(b, "ditolak", 2) },
      { s: "bentuk perintah mirip perintah yang disamarkan", col: C.merah, at: at(b, "disamarkan", 5) }], l, tt, { judul: "aturan keamanan Claude Code", size: 30, col: C.merah });
    const tH = at(b, "modalnya habis", 9), kuras = clamp((l - tH + 1.5) / 1.5);
    L.celengan(ctx, 1450, 440, 1.3, 0.25 * (1 - kuras), A, { label: "12,3 menit", a: ramp(l, tH - 1.5, 0.5) });
    L.lencana(ctx, "tanpa LAPORAN.md", 650, 720, C.tinta2, l, at(b, "tidak sempat menulis laporan", tH + 2), { size: 34, isi: false });
  };
  S.b4_7 = function (ctx, b, l, tt) { L.kartuHasil(ctx, "HASIL ASTRA", A, l, tt); };
  S.b4_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "04", gelap: 0.2 });
    // 0..12 dtk siang, lalu malam (rekaman 26..36) saat narasi menyebut malam
    const tN = at(b, "Saat malam tiba", 12), malam = l > tN;
    L.klip(ctx, "astra", malam ? 26 : 0, malam ? l - tN : Math.min(l, 11.9), 330, 150, 1260, { label: "Astra · “Teluk Sora”", laju: 1 });
    const T = [["Teluk Sora", "Kotanya"], ["kurir berompi kuning", "kurir"], ["Mie Lidi, Roti Pagi", "warung"], ["peta mini bulat", "peta mini"], ["km/jam", "spidometer"]];
    T.forEach(([s, ph], i) => L.lencana(ctx, s, 300 + i * 330, 905, A, l, at(b, ph, 1 + i * 2), { size: 24 }));
  };
  S.b4_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "04", gelap: 0.2 });
    const t3 = at(b, "tiga bintang", 4), tS = at(b, "tersangkut", 6), tK = at(b, "keluar dari mobil", 12);
    let o;
    if (l < t3) o = { k: "astra", m: 8, d: l };
    else if (l < tS) o = { foto: "foto_astra_03" };
    else if (l < tK) o = { k: "astra", m: 12, d: l - tS };
    else o = { foto: "foto_astra_15" };
    L.klip(ctx, o.k || "astra", o.m || 0, o.d || 0, 330, 150, 1260, { label: "Astra · uji main kami", foto: o.foto });
    if (l > tS && l < tK) { const det = Math.min(30, Math.round((l - tS) / (tK - tS) * 30)); L.lencana(ctx, `tersangkut ${det} dtk`, 960, 905, C.merah, l, tS + 0.3, { size: 34 }); }
    if (l >= tK) L.lencana(ctx, "dua mobil polisi sudah menunggu", 960, 905, C.merah, l, tK + 0.3, { size: 34 });
  };
  S.b4_10 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "04" });
    L.stat(ctx, 360, 200, 1200, [["biaya nyata", "$3,01", A], ["waktu", "12,3 menit"], ["langkah kerja", "77"], ["berkas", "11"], ["baris kode", "1.293"]], A, l, 0.3, { judul: "GPT-6.3 Astra", jeda: 1.2 });
    L.lencana(ctx, "kode sangat padat", 960, 880, C.sian, l, at(b, "sangat padat", 14), { size: 34 });
  };
  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
