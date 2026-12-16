/* D23 bab 5 — Neon: 13 berkas dulu tanpa menjalankan apa pun, cek bersih menit 10, jam simulasi dipisah, tiga perbaikan,
   berhenti sendiri dengan sisa 31 sen; hasil Kota Surya, polisi, "tertangkap", kamera menembus gedung. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d23, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, N = C.neon;
  const S = {};
  const FILE = ["config.js", "textures.js", "city.js", "vehicles.js", "player.js", "traffic.js", "pedestrians.js", "police.js", "mission.js", "dayNight.js", "hud.js", "audio.js", "main.js"];
  S.b5_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "05" });
    L.peserta(ctx, "neon", 160, 180, 560, 230, l, 0.2, {});
    const t0 = at(b, "Ia menulis", 6), u = clamp((l - t0) / Math.max(4, b.dur - t0 - 4));
    const m = Math.floor(13 * u); L.lencana(ctx, "⏱ " + (u >= 1 ? "10:06" : "0" + Math.floor(10 * u) + ":" + String(Math.floor((600 * u) % 60)).padStart(2, "0")), 440, 520, N, l, t0, { size: 40 });
    t(ctx, "0 perintah dijalankan", 440, 640, 36, { weight: 800, color: C.tinta2, align: "center", a: ramp(l, at(b, "tidak menjalankan", 3), 0.5) });
    FILE.forEach((s, i) => { if (i >= m + 1 && u < 1) return; const x = 820 + (i % 3) * 330, y = 180 + Math.floor(i / 3) * 140;
      L.kartu(ctx, x, y, 300, 100, N, l, t0 + i * (Math.max(4, b.dur - t0 - 4) / 13), (X, Y) => t(ctx, s, X + 20, Y + 62, 28, { mono: true, weight: 700, fit: 260 })); });
    L.lencana(ctx, "gambar semua denah dulu, baru membangun", 440, 800, C.sian, l, at(b, "seperti arsitek", 18), { size: 28 });
  };
  S.b5_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "05" });
    L.term(ctx, 200, 200, 900, 360, [{ s: "npm run build", cmd: true, at: 0.6, dur: 0.6 }, { s: "✓ built", col: C.hijau, at: 1.6 }, { s: "npm run cek", cmd: true, at: 2.2, dur: 0.6 }, { s: "8 tangkapan layar · 0 error", col: C.hijau, at: at(b, "tanpa error", 4) }], l, tt, { judul: "menit 10:42", size: 30, col: N });
    L.lencana(ctx, "⏱ 10:42", 1640, 130, N, l, 0.3, { size: 34 });
    const tE = at(b, "empat kali", 7.5); ["10:42", "15:00", "18:06", "21:42"].forEach((s, i) => L.kartu(ctx, 1200 + (i % 2) * 300, 240 + Math.floor(i / 2) * 200, 270, 160, N, l, tE + i * 0.5, (X, Y) => {
      t(ctx, "cek " + (i + 1), X + 20, Y + 50, 30, { weight: 800, color: N }); t(ctx, s, X + 20, Y + 100, 32, { mono: true, weight: 700 }); t(ctx, "→ perbaikan", X + 20, Y + 140, 22, { weight: 600, color: C.tinta2 }); }));
  };
  S.b5_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "05" });
    t(ctx, "browser tanpa layar ≈ 4–5 frame/detik", 960, 200, 48, { weight: 800, align: "center", a: ramp(l, at(b, "empat sampai lima", 4), 0.5) });
    const tP = at(b, "memisahkan waktu nyata", 15), fix = ramp(l, tP, 1);
    const x0 = 260, x1 = 1660, y1 = 420, y2 = 640, u = clamp((l - 3) / 14);
    [["jam nyata", y1, C.sian, 1], ["jam game", y2, N, lerp(0.25, 1, fix)]].forEach(([s, y, col, laju]) => {
      t(ctx, s, x0, y - 40, 32, { weight: 700, color: col }); ctx.fillStyle = "rgba(234,243,251,0.08)"; ctx.fillRect(x0, y, x1 - x0, 50); ctx.fillStyle = col; ctx.fillRect(x0, y, (x1 - x0) * u * laju, 50);
      ctx.fillStyle = C.tinta2; for (let k = 0; k <= 4; k++) ctx.fillRect(lerp(x0, x1, k / 4) - 1, y + 50, 2, 14); });
    t(ctx, "pagi", x0, 760, 26, { mono: true, color: C.tinta2 }); t(ctx, "malam", x1, 760, 26, { mono: true, color: C.tinta2, align: "right" });
    L.lencana(ctx, "malam tidak pernah tiba di tangkapan layar", 960, 860, C.merah, l, at(b, "malam tidak pernah tiba", 10), { size: 30, a: 1 - fix });
    L.lencana(ctx, "1 menit nyata = 1 hari game", 960, 860, C.hijau, l, tP + 0.6, { size: 34 });
  };
  S.b5_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "05" });
    const T = [["ujung sorot lampu tajam", "sorot lampu", "kamera"], ["polisi tumpang tindih", "mobil polisi", "polisi"], ["panah tampak kotak kuning", "panah penunjuk", "misi"]];
    T.forEach(([s, ph, ik], i) => L.kartu(ctx, 200 + i * 520, 320, 480, 380, N, l, at(b, ph, 1 + i * 2.5), (X, Y) => {
      L.ikon(ctx, ik, X + 240, Y + 130, 1.3, N); t(ctx, s, X + 240, Y + 260, 30, { weight: 800, align: "center", fit: 430 }); t(ctx, "diperbaiki ✓", X + 240, Y + 320, 28, { weight: 700, color: C.hijau, align: "center", a: ramp(l, at(b, ph, 1 + i * 2.5) + 1.2, 0.4) }); }));
  };
  S.b5_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "05" }); L.lencana(ctx, "⏱ 22,9 menit", 1640, 130, N, l, 0.3, { size: 34 });
    L.celengan(ctx, 640, 500, 1.6, 0.1, N, { label: "sisa $0,31", a: ramp(l, at(b, "sisa modal", 2.5), 0.5) });
    L.kartu(ctx, 1080, 320, 560, 360, C.kuning, l, at(b, "satu-satunya", 5), (X, Y) => { t(ctx, "LAPORAN.md", X + 280, Y + 190, 54, { mono: true, weight: 800, color: C.kuning, align: "center" }); t(ctx, "satu-satunya yang sempat", X + 280, Y + 260, 28, { weight: 600, color: C.tinta2, align: "center" }); });
  };
  S.b5_6 = function (ctx, b, l, tt) { L.kartuHasil(ctx, "HASIL NEON", N, l, tt); };
  S.b5_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "05", gelap: 0.2 });
    const tS = at(b, "Saat senja", 11), malam = l > tS;
    L.klip(ctx, "neon", malam ? 28 : 0, malam ? (l - tS) * 0.7 : Math.min(l * 0.6, 7.9), 330, 150, 1260, { label: "Neon · “Kota Surya”" });
    const T = [["4 × 4 blok", "empat kali empat"], ["12 mobil", "dua belas mobil"], ["26 pejalan kaki", "dua puluh enam"], ["Alun-Alun Surya", "Alun-Alun"]];
    T.forEach(([s, ph], i) => L.lencana(ctx, s, 380 + i * 390, 905, N, l, at(b, ph, 1 + i * 2), { size: 26 }));
  };
  S.b5_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "05", gelap: 0.2 });
    const tT = at(b, "tertangkap polisi", 9);
    if (l < tT - 2) L.klip(ctx, "neon", 9, Math.min(l * 0.7, 4.9), 330, 150, 1260, { label: "Neon · uji main kami" });
    else L.klip(ctx, "neon", 35, l - (tT - 2), 330, 150, 1260, { label: "Neon · uji main kami", zoom: l > tT ? lerp(1, 1.35, eio(clamp((l - tT) / 1.5))) : 1, fokus: [0.5, 0.12] });
    L.lencana(ctx, "fitur ini tidak kami minta", 960, 905, C.kuning, l, at(b, "tidak kami minta", tT + 4), { size: 32 });
  };
  S.b5_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "05", gelap: 0.2 });
    L.klip(ctx, "neon", 17, Math.min(l * 0.8, 6.9), 330, 150, 1260, { label: "Neon · uji main kami" });
    L.lencana(ctx, "kamera masuk ke dalam dinding", 960, 905, C.merah, l, at(b, "masuk ke dalam dinding", 4), { size: 32 });
  };
  S.b5_10 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "05" });
    L.stat(ctx, 360, 200, 1200, [["biaya nyata", "$2,69", N], ["waktu", "22,9 menit"], ["langkah kerja", "78"], ["berkas", "13"], ["baris kode", "4.426"]], N, l, 0.3, { judul: "Gemini 4 Neon", jeda: 1.3 });
    L.lencana(ctx, "lebih dari 3× baris kode Astra", 960, 880, C.sian, l, at(b, "tiga kali lipat", 14), { size: 34 });
  };
  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
