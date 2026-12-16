/* D23 bab 3 — Aturan uji: tiga peserta, loop agen, proyek awal sama, npm run cek, modal $3/60 menit, laporan perkiraan, laptop. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d23, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  S.b3_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "03" }); L.judul(ctx, "Peserta", l, 0.2, { y: 190, size: 56 });
    const T = [at(b, "GPT enam", 3), at(b, "Gemini empat", 6.5), at(b, "Claude Fable", 11)];
    ["astra", "neon", "fable"].forEach((k, i) => L.peserta(ctx, k, 170 + i * 540, 300, 500, 420, l, T[i], { size: 44, isi: (X, Y, w, h) => {
      t(ctx, i < 2 ? "disebut Sweeney" : "pembanding", X + 40, Y + h - 50, 30, { weight: 700, color: i < 2 ? C.kuning : C.tinta2 }); } }));
  };
  S.b3_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "03" }); L.judul(ctx, "Agen di dalam Claude Code", l, 0.2, { y: 190, size: 56 });
    const N = [["tulis kode", "membuat berkas", C.sian], ["jalankan", "menjalankan perintah", C.kuning], ["baca error", "membaca error", C.merah], ["perbaiki", "memperbaikinya", C.hijau]];
    const cx = 960, cy = 590, R = 270;
    N.forEach(([s, ph, col], i) => { const an = -Math.PI / 2 + i * Math.PI / 2, x = cx + Math.cos(an) * R * 1.4, y = cy + Math.sin(an) * R, t0 = at(b, ph, 3 + i * 2);
      L.kartu(ctx, x - 190, y - 60, 380, 120, col, l, t0, (X, Y) => t(ctx, s, X + 190, Y + 76, 44, { weight: 800, color: col, align: "center" })); });
    const u = clamp((l - at(b, "memperbaikinya", 9)) / 1); if (u > 0) { const an = l * 1.6; ctx.strokeStyle = D.hexA(C.tinta, 0.5 * u); ctx.lineWidth = 3; ctx.setLineDash([12, 10]); ctx.lineDashOffset = -l * 40;
      ctx.beginPath(); ctx.ellipse(cx, cy, R * 1.4, R, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = C.kuning; ctx.beginPath(); ctx.arc(cx + Math.cos(an) * R * 1.4, cy + Math.sin(an) * R, 14, 0, Math.PI * 2); ctx.fill(); }
  };
  S.b3_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "03" });
    L.term(ctx, 180, 200, 760, 560, [{ s: "gta-dasar/", tebal: true, col: C.sian }, { s: "├─ index.html" }, { s: "├─ package.json   three 0.187" }, { s: "├─ cek.mjs" }, { s: "└─ src/main.js    lantai abu-abu" },
      { s: "" }, { s: "PROMPT_GTA.md  (sama untuk semua)", col: C.kuning, at: at(b, "prompt yang sama", 1) }], l, tt, { judul: "proyek awal", size: 28 });
    L.klip(ctx, "fable", 3.5, 0, 1010, 230, 730, { label: "src/main.js awal", rek: false, a: ramp(l, at(b, "salinan proyek", 2), 0.5), col: C.tinta2 });
    const X = ["gambar", "model 3D", "suara"]; X.forEach((s, i) => L.lencana(ctx, "✕ unduh " + s, 330 + i * 330, 860, C.merah, l, at(b, "tidak boleh mengunduh", 7) + i * 0.4, { size: 28, isi: false }));
    L.lencana(ctx, "✓ semuanya dengan kode", 1460, 860, C.hijau, l, at(b, "dibangun dengan kode", 12), { size: 28 });
  };
  S.b3_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "03" });
    const tP = at(b, "Perintah npm run cek", 4);
    L.term(ctx, 160, 130, 900, 300, [{ s: "npm run cek", cmd: true, at: tP, dur: 0.8 }, { s: "vite build ✓", at: tP + 1.2 }, { s: "browser tanpa layar: W, E, W, W+D, S", at: tP + 2.2 }, { s: "8 tangkapan layar di cek/  ·  0 error", col: C.hijau, at: tP + 3.4 }], l, tt, { judul: "Terminal", size: 28 });
    const N = ["01 awal", "02 jalan kaki", "03 masuk mobil", "04 ngebut", "05 belok", "06 rem", "07 +5 detik", "08 +20 detik"], ts = at(b, "menyimpan delapan", tP + 4);
    N.forEach((s, i) => { const x = 160 + (i % 4) * 405, y = 500 + Math.floor(i / 4) * 222, u = ramp(l, ts + i * 0.25, 0.3); if (u <= 0) return;
      L.klip(ctx, "astra", [0, 0.8, 1.6, 3, 5, 9, 10, 11][i], 0, x, y, 340, { a: u, rek: false, col: C.sian });
      ctx.save(); ctx.globalAlpha *= u; ctx.font = `700 24px ${L19.MONO}`; const lw = ctx.measureText(s).width + 20; ctx.fillStyle = "rgba(8,32,63,0.85)"; ctx.fillRect(x, y + 191 - 36, lw, 36); ctx.restore();
      t(ctx, s, x + 10, y + 191 - 10, 24, { mono: true, weight: 700, color: C.tinta, a: u }); });
    L.lencana(ctx, "setiap AI bisa melihat gamenya sendiri", 1440, 280, C.kuning, l, at(b, "Dengan alat ini", 12), { size: 32 });
  };
  S.b3_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "03" });
    const tM = at(b, "tiga dolar", 1.5), tR = at(b, "lima puluh ribu", 3.5), tW = at(b, "enam puluh menit", 6), tH = at(b, "Begitu modalnya habis", 9);
    const kuras = clamp((l - tH) / 3);
    L.celengan(ctx, 600, 520, 1.6, 1 - kuras, C.kuning, { a: ramp(l, tM - 0.4, 0.5), label: "$3" });
    t(ctx, "± Rp50.000", 600, 860, 40, { weight: 800, color: C.tinta2, align: "center", a: ramp(l, tR, 0.5) });
    L.jamPasir(ctx, 1320, 520, 1.6, clamp((l - tW) / 8), C.sian, { a: ramp(l, tW - 0.4, 0.5), label: "60 menit" });
    L.lencana(ctx, "modal habis = berhenti", 960, 200, C.merah, l, tH, { size: 40 });
  };
  S.b3_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "03" });
    L.kartu(ctx, 460, 220, 1000, 520, C.kuning, l, at(b, "menulis laporan", 2), (X, Y) => {
      t(ctx, "LAPORAN.md", X + 50, Y + 90, 56, { mono: true, weight: 800, color: C.kuning });
      t(ctx, "Perkiraan jujur:", X + 50, Y + 180, 36, { weight: 700, a: ramp(l, at(b, "perkiraan jujurnya", 4), 0.4) });
      t(ctx, "berapa lama?", X + 90, Y + 260, 40, { weight: 800, color: C.sian, a: ramp(l, at(b, "berapa lama", 6), 0.4) });
      t(ctx, "berapa orang?", X + 90, Y + 330, 40, { weight: 800, color: C.sian, a: ramp(l, at(b, "berapa orang", 7), 0.4) });
      t(ctx, "untuk game dunia terbuka sekelas AAA, dengan AI", X + 90, Y + 400, 30, { weight: 600, color: C.tinta2, a: ramp(l, at(b, "game AAA", 9), 0.4) });
      t(ctx, "?", X + 860, Y + 420, 220, { weight: 900, color: D.hexA(C.kuning, 0.5), align: "center", a: ramp(l, at(b, "Ingat pertanyaan ini", 13), 0.5) }); });
  };
  S.b3_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { lembar: "03" });
    L.kartu(ctx, 300, 260, 640, 460, C.sian, l, 0.3, (X, Y) => {
      t(ctx, "LAPTOP UJI", X + 40, Y + 70, 30, { mono: true, weight: 700, color: C.sian, ls: 3 });
      [["prosesor", "Ryzen 7"], ["RAM", "16 GB"], ["browser cek", "Edge tanpa layar"], ["agen", "Claude Code"]].forEach(([k, v], i) => {
        t(ctx, k, X + 40, Y + 150 + i * 80, 30, { weight: 600, color: C.tinta2 }); t(ctx, v, X + 600, Y + 150 + i * 80, 36, { weight: 800, align: "right", a: ramp(l, 0.6 + i * 0.4, 0.4) }); }); });
    const tJ = at(b, "pukul", 4); t(ctx, "23:57", 1340, 520, 190, { mono: true, weight: 800, color: C.kuning, align: "center", a: ramp(l, tJ, 0.5) });
    t(ctx, "16 Desember 2026 · WIB", 1340, 610, 40, { weight: 700, color: C.tinta2, align: "center", a: ramp(l, at(b, "enam belas Desember", tJ + 3), 0.5) });
  };
  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
