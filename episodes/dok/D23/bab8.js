/* D23 bab 8 — Babak lanjutan Fable (langganan, setara $8,09, Kota Kisi, misi gagal karena terjepit), laporan Fable vs Neon,
   tiga pelajaran, Catatan Bu Dewi, keterbukaan, ajakan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d23, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, F = C.fable;
  const S = {};
  const MOD = ["kota.js", "mobil.js", "orang.js", "suara.js", "hud.js"];
  S.b8_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "08" });
    L.kartu(ctx, 460, 250, 1000, 300, F, l, 0.3, (X, Y) => { t(ctx, "BABAK LANJUTAN", X + 500, Y + 140, 84, { weight: 900, color: F, align: "center", ls: 4 });
      t(ctx, "sesi Fable yang sama · tanpa petunjuk tambahan · maks 60 menit", X + 500, Y + 220, 30, { weight: 600, color: C.tinta2, align: "center", fit: 920 }); });
    L.lencana(ctx, "di luar perbandingan modal $3", 960, 700, C.kuning, l, at(b, "bukan lagi lomba", 10), { size: 38 });
  };
  S.b8_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "08" }); L.lencana(ctx, "⏱ +09:48", 1640, 130, F, l, at(b, "sembilan koma delapan", 2), { size: 34 });
    const tS = at(b, "menyambungkan", 6);
    L.kartu(ctx, 220, 420, 380, 130, C.hijau, l, -1, (X, Y) => t(ctx, "main.js", X + 190, Y + 82, 46, { mono: true, weight: 800, align: "center" }));
    MOD.forEach((s, i) => { const y = 200 + i * 150; L.kartu(ctx, 1200, y, 420, 110, F, l, -1, (X, Y) => t(ctx, s, X + 30, Y + 70, 40, { mono: true, weight: 800 }));
      const u = clamp((l - tS - i * 0.3) / 0.7); if (u <= 0) return; ctx.strokeStyle = C.hijau; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(600, 485); ctx.lineTo(lerp(600, 1190, u), lerp(485, y + 55, u)); ctx.stroke(); });
    L.lencana(ctx, "49 langkah", 410, 300, F, l, at(b, "empat puluh sembilan", 3), { size: 30 });
    L.lencana(ctx, "build bersih · 0 error", 410, 700, C.hijau, l, at(b, "tanpa error", 15), { size: 30 });
  };
  S.b8_2a = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "08" });
    L.lencana(ctx, "langganan Claude · tagihan API $0", 960, 190, F, l, at(b, "langganan Claude", 1.5), { size: 36 });
    const tH = at(b, "delapan koma nol sembilan", 6), tT = at(b, "sebelas koma enam", 10);
    L.celengan(ctx, 420, 560, 1.15, 1, C.astra, { label: "Astra $3,01", a: ramp(l, tT + 1.5, 0.5) });
    L.celengan(ctx, 860, 560, 1.15, 0.9, C.neon, { label: "Neon $2,69", a: ramp(l, tT + 1.8, 0.5) });
    L.kartu(ctx, 1160, 330, 560, 440, F, l, tH - 0.4, (X, Y) => {
      t(ctx, "Fable", X + 40, Y + 70, 40, { weight: 800, color: F });
      t(ctx, "$3,48", X + 520, Y + 150, 48, { mono: true, weight: 800, align: "right" }); t(ctx, "babak 1", X + 40, Y + 150, 30, { weight: 600, color: C.tinta2 });
      t(ctx, "+ $8,09", X + 520, Y + 230, 48, { mono: true, weight: 800, align: "right", color: C.kuning }); t(ctx, "lanjutan (setara)", X + 40, Y + 230, 30, { weight: 600, color: C.tinta2 });
      ctx.fillStyle = C.garis; ctx.fillRect(X + 40, Y + 270, 480, 3);
      t(ctx, "± $11,57", X + 520, Y + 350, 64, { mono: true, weight: 900, align: "right", color: F, a: ramp(l, tT, 0.4) }); t(ctx, "total", X + 40, Y + 350, 34, { weight: 700, a: ramp(l, tT, 0.4) }); });
    L.lencana(ctx, "hampir 4× modal", 960, 880, C.kuning, l, at(b, "hampir empat kali", tT + 2), { size: 40 });
  };
  S.b8_2b = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "08", gelap: 0.2 });
    const tM = at(b, "saat malam tiba", 11);
    if (l < tM) L.klip(ctx, "fable2", 0, Math.min(l * 0.8, 10.5), 330, 150, 1260, { label: "Fable lanjutan · “Kota Kisi”" });
    else L.klip(ctx, "fable2", 0, 0, 330, 150, 1260, { label: "Fable lanjutan · “Kota Kisi”", foto: "foto_fable2_malam", zoom: lerp(1, 1.08, eio(clamp((l - tM) / 5))) });
    const T = [["4 × 4 blok, 2 taman", "empat kali empat"], ["zebra cross", "zebra cross"], ["misi antar paket", "misi mengantar"], ["panah hijau", "panah hijau"]];
    T.forEach(([s, ph], i) => L.lencana(ctx, s, 380 + i * 390, 905, F, l, at(b, ph, 1 + i * 2.5), { size: 26 }));
  };
  S.b8_2c = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "08", gelap: 0.2 });
    const tK = at(b, "kameranya mendekat", 4), tW = at(b, "waktu misinya habis", 8);
    if (l < tK) L.klip(ctx, "fable2", 11, l, 330, 150, 1260, { label: "Fable lanjutan · uji main kami" });
    else if (l < tW) L.klip(ctx, "fable2", 0, 0, 330, 150, 1260, { label: "Fable lanjutan · uji main kami", foto: "foto_fable2_07" });
    else L.klip(ctx, "fable2", 46, l - tW, 330, 150, 1260, { label: "Fable lanjutan · uji main kami" });
    L.lencana(ctx, "Waktu habis! Misi gagal", 960, 905, C.merah, l, at(b, "waktu habis, misi gagal", tW + 2), { size: 32 });
  };
  S.b8_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "08" });
    L.judul(ctx, "Perkiraan Fable sendiri", l, 0.2, { y: 190, size: 52, kecil: "LAPORAN.md · FABLE" });
    L.kartu(ctx, 260, 300, 1400, 240, C.hijau, l, at(b, "lima ratus", 4) - 0.5, (X, Y) => {
      t(ctx, "AAA dengan bantuan AI", X + 40, Y + 70, 36, { weight: 800, color: C.hijau }); t(ctx, "500–1.500 orang", X + 40, Y + 180, 64, { weight: 900 }); t(ctx, "4–6 tahun", X + 1360, Y + 180, 64, { weight: 900, align: "right" }); });
    L.kartu(ctx, 260, 600, 1400, 200, C.merah, l, at(b, "satu orang", 12), (X, Y) => {
      t(ctx, "1 orang + AI, setingkat AAA", X + 40, Y + 80, 40, { weight: 800 }); t(ctx, "tidak realistis", X + 40, Y + 150, 52, { weight: 900, color: C.merah }); });
  };
  S.b8_3a = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "08" });
    const tQ = at(b, "Fable menutup", 9);
    [["Neon", "250–600 orang · 4–6 tahun", C.neon], ["Fable", "500–1.500 orang · 4–6 tahun", F]].forEach(([s, v, col], i) => L.kartu(ctx, 200 + i * 780, 200, 740, 200, col, l, 0.4 + i * 0.6, (X, Y) => {
      t(ctx, "LAPORAN " + s, X + 30, Y + 60, 28, { mono: true, weight: 700, color: col, ls: 2 }); t(ctx, v, X + 30, Y + 140, 44, { weight: 900, fit: 680 }); }));
    L.kutip(ctx, 260, 470, 1400, "Claude Fable 5.2", "kesimpulan LAPORAN.md", "AI mungkin memangkas sebagian tenaga dan waktu, terutama di awal, tetapi tidak mengubah proyek AAA menjadi pekerjaan beberapa orang dalam beberapa bulan.", l, tQ, { col: F, size: 38 });
  };
  function pelajaran(ctx, b, l, tt, no, judul, isi, col, gb) {
    L.latar(ctx, tt, { lembar: "08" });
    t(ctx, "PELAJARAN " + no, 200, 220, 34, { mono: true, weight: 700, color: col, ls: 4, a: ramp(l, 0.2, 0.4) });
    L.para(ctx, judul, 200, 320, 62, 1000, { weight: 900, a: ramp(l, 0.5, 0.5) });
    if (isi) L.para(ctx, isi, 200, 620, 34, 900, { weight: 600, color: C.tinta2, a: ramp(l, 2, 0.5) });
    if (gb) gb();
  }
  S.b8_4 = function (ctx, b, l, tt) { pelajaran(ctx, b, l, tt, 1, "Periksa hasil sendiri sesering mungkin.", "Astra sudah bisa dimainkan di menit keempat.", C.astra, () => {
    L.klip(ctx, "astra", 3, l * 0.6, 1240, 300, 560, { a: ramp(l, at(b, "menit keempat", 9), 0.5), rek: false, label: "Astra · menit 4" }); }); };
  S.b8_5 = function (ctx, b, l, tt) { pelajaran(ctx, b, l, tt, 2, "Modal agen juga habis untuk berpikir.", "Seluruh percakapan dikirim ulang di setiap langkah. Yang berpikir paling lama belum tentu paling jadi.", C.kuning, () => {
    for (let i = 0; i < 6; i++) { const h = 60 + i * 50, a = ramp(l, 2 + i * 0.4, 0.3); ctx.fillStyle = D.hexA(C.sian, 0.7 * a); ctx.fillRect(1250 + i * 90, 860 - h, 66, h); ctx.fillStyle = D.hexA(C.kuning, 0.85 * a); ctx.fillRect(1250 + i * 90, 860 - h - 40, 66, 40); } }); };
  S.b8_6 = function (ctx, b, l, tt) { pelajaran(ctx, b, l, tt, 3, "Bagian sulitnya: menyambung, menguji, dan menilai keseruan.", "Di situlah manusia masih sangat dibutuhkan, dan di situ pula kemampuan programmer diuji.", C.hijau, () => {
    ctx.save(); ctx.translate(970, 270); ctx.scale(0.5, 0.5); L.pohon(ctx, l, { cx: 960, by: 880, u: 1, label: false, warna: () => C.hijau, sambung: () => ramp(l, 3, 0.6) }); ctx.restore(); }); };
  function catatan(ctx, b, l, tt, poin) {
    L.latar(ctx, tt, { lembar: "08" });
    L.kartu(ctx, 200, 250, 1520, 560, C.kuning, l, -1, (X, Y) => {
      t(ctx, "CATATAN BU DEWI", X + 60, Y + 90, 40, { mono: true, weight: 800, color: C.kuning, ls: 4 });
      poin.forEach(([s, t0], i) => { const a = ramp(l, t0, 0.5); if (a <= 0) return; t(ctx, "→", X + 60, Y + 210 + i * 170, 44, { weight: 900, color: C.kuning, a });
        L.para(ctx, s, X + 130, Y + 210 + i * 170, 42, 1300, { weight: 700, a }); }); }, { tab: "UNTUK KAMU YANG SEDANG BELAJAR" });
  }
  S.b8_7 = function (ctx, b, l, tt) { catatan(ctx, b, l, tt, [["Belajar coding = melatih berpikir.", at(b, "melatih berpikir", 8)], ["Dengan AI, kamu harus semakin pintar: mengelola dan mengaudit hasil kerja AI.", at(b, "mengelola dan mengaudit", 13)]]); };
  S.b8_7a = function (ctx, b, l, tt) { catatan(ctx, b, l, tt, [["Pecahkan masalah dan cari ide; AI membantu mewujudkannya.", at(b, "memecahkan masalah", 2)], ["Fable ternyata boros: cari cara memakainya dengan hemat.", at(b, "Fable ternyata boros", 8)]]); };
  S.b8_7b = function (ctx, b, l, tt) { catatan(ctx, b, l, tt, [["Banyak membaca, berinteraksi dengan manusia dan alam.", at(b, "banyak-banyaklah membaca", 2)], ["Game yang bagus dimulai dari cerita yang bagus.", at(b, "Game yang bagus", 8)]]); };
  S.b8_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "08" });
    L.kartu(ctx, 260, 220, 1400, 300, C.sian, l, 0.3, (X, Y) => { t(ctx, "KETERBUKAAN", X + 50, Y + 80, 32, { mono: true, weight: 700, color: C.sian, ls: 4 });
      L.para(ctx, "Video ini dibuat dengan bantuan Claude. Fable adalah model buatan Anthropic, perusahaan yang sama. Hasilnya dilaporkan apa adanya, termasuk saat Fable gagal.", X + 50, Y + 150, 36, 1300, { weight: 700 }); });
    L.kartu(ctx, 260, 600, 1400, 220, C.kuning, l, at(b, "GitHub", 14), (X, Y) => { t(ctx, "log · kode ketiga peserta · prompt uji", X + 50, Y + 80, 34, { weight: 700, color: C.tinta2 });
      t(ctx, "github.com/listyantidewi1/laravel-tiga-bahasa", X + 50, Y + 160, 44, { mono: true, weight: 800, color: C.kuning, fit: 1300 }); });
  };
  S.b8_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "08" });
    L.kartu(ctx, 160, 220, 900, 560, C.tinta2, l, 0.3, (X, Y) => { t(ctx, "UJI SEBELUMNYA", X + 40, Y + 70, 28, { mono: true, weight: 700, color: C.tinta2, ls: 3 });
      L.para(ctx, "Tiga AI, modal $3, membuat animasi 3D", X + 40, Y + 170, 52, 820, { weight: 900 }); t(ctx, "tonton di layar akhir", X + 40, Y + 480, 30, { weight: 600, color: C.sian }); }, { putus: true });
    L.kartu(ctx, 1120, 220, 640, 560, C.kuning, l, at(b, "menurutmu", 9), (X, Y) => { L.para(ctx, "Kapan AI benar-benar bisa membuat game sebesar GTA?", X + 40, Y + 120, 48, 560, { weight: 900 });
      t(ctx, "tulis di komentar ↓", X + 40, Y + 480, 34, { weight: 700, color: C.kuning }); });
  };
  L.reg(8, S);
})(typeof window !== "undefined" ? window : globalThis);
