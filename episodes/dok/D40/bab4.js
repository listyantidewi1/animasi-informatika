/* D40 bab 4 — Pola yang sama: dua gedung berdampingan, tiga sifat server terlupakan, isi server uji, Cloudflare 3.000%,
   agentic offensive framework, empat pintu staging/dev/test/QA, kutipan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d40, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const TAU = Math.PI * 2;
  const S = {};
  S.b4_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const u = eio(ramp(l, 0.3, 1.6));
    L.gedung(ctx, lerp(-300, 560, u), 560, 0.95, "DUKCAPIL", tt, { samping: ["SERVER", "LAMA"] });
    L.gedung(ctx, lerp(2200, 1360, u), 560, 0.95, "GOOGLE", tt, { samping: ["LINGK.", "UJI"] });
  };
  S.b4_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "server lama milik daerah", 3), tG = at(b, "lingkungan uji", 7), tM = at(b, "miliaran orang", 11);
    L.gedung(ctx, 560, 560, 0.95, "DUKCAPIL", tt, { samping: ["SERVER", "LAMA"], sorot: ramp(l, tD, 0.5), kunci: ramp(l, tD + 0.5, 0.5) });
    L.gedung(ctx, 1360, 560, 0.95, "GOOGLE", tt, { samping: ["LINGK.", "UJI"], sorot: ramp(l, tG, 0.5), utama: ["UTAMA", "miliaran pengguna"] });
    L.stempel(ctx, "RANSOMWARE", 700, 800, l, tD + 0.3, { size: 34 }); L.stempel(ctx, "KODE DISALIN", 1500, 800, l, tG + 0.3, { size: 34 });
  };
  S.b4_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t0 = at(b, "tidak penting", 3), t1 = at(b, "dipantau", 7), t2 = at(b, "terlambat", 10), t3 = at(b, "longgar", 12.5);
    L.kepala(ctx, "Server yang dianggap tidak penting", l, t0 - 0.5);
    L.ruang(ctx, 180, 300, 520, 460, ["SERVER", "TERLUPAKAN"], { debu: 1, lampu: 0.15, size: 40, labelY: 70, a: ramp(l, t0, 0.5) });
    L.server(ctx, 440, 590, 1.0, tt, { debu: 1, a: ramp(l, t0, 0.5) });
    L.butir(ctx, "jarang dipantau", 820, 380, l, t1, { size: 48 });
    L.butir(ctx, "tambalan sering terlambat", 820, 520, l, t2, { size: 48 });
    L.butir(ctx, "aksesnya lebih longgar", 820, 660, l, t3, { size: 48 });
  };
  S.b4_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "salinan kode asli", 3), tKr = at(b, "kredensial", 5), tD = at(b, "data sungguhan", 7), tJ = at(b, "jaringan yang sama", 12);
    L.kepala(ctx, "Isinya tidak remeh", l, 0.1);
    L.ruang(ctx, 180, 290, 820, 470, ["SERVER UJI", ""], { lampu: 0.3, size: 36, labelY: 44 });
    [["salinan kode asli", tK, C.lampu], ["kredensial", tKr, C.jingga], ["salinan data sungguhan", tD, C.merah]].forEach(([s, t0, col], i) =>
      L.anot(ctx, 240, 360 + i * 125, 700, 100, l, t0 - 0.2, (w, h) => t(ctx, s, 36, 64, 40, { weight: 800, color: col }), { aksen: col }));
    // jaringan sama
    const u = ramp(l, tJ - 0.5, 0.6); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; L.ruang(ctx, 1240, 290, 500, 470, ["SERVER UTAMA", ""], { lampu: 1, size: 36, labelY: 44 });
      ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.setLineDash([14, 10]); ctx.lineDashOffset = -tt * 30; ctx.beginPath(); ctx.moveTo(1000, 525); ctx.lineTo(1240, 525); ctx.stroke(); ctx.setLineDash([]);
      t(ctx, "jaringan", 1120, 470, 26, { weight: 800, align: "center", color: C.merah }); t(ctx, "yang sama", 1120, 500, 26, { weight: 800, align: "center", color: C.merah }); L.server(ctx, 1490, 560, 0.9, tt, {}); ctx.restore(); }
  };
  S.b4_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t22 = at(b, "dua puluh dua", 4), tC = at(b, "Cloudflare", 6), tN = at(b, "tiga ribu persen", 11);
    L.kepala(ctx, "Bukan hanya dugaan", l, 0.1);
    L.tanggal(ctx, 190, 320, "22", "DES", l, t22 - 0.2, { ket: "laporan Cloudflare" });
    const v = Math.round(3000 * eout(clamp((l - tN + 0.3) / 1.5)));
    L.anot(ctx, 540, 290, 1240, 470, l, tC - 0.3, (w, h) => { t(ctx, "Permintaan bantuan ke tim respons insiden", 44, 70, 34, { weight: 800, color: C.garis2 });
      // grafik naik
      ctx.strokeStyle = C.garis2; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(60, 110); ctx.lineTo(60, 420); ctx.lineTo(w - 60, 420); ctx.stroke();
      const u = ramp(l, tN - 0.5, 1.5); ctx.strokeStyle = C.merah; ctx.lineWidth = 7; ctx.beginPath(); for (let i = 0; i <= 40 * u; i++) { const x = 60 + i / 40 * (w - 480), y = 410 - Math.pow(i / 40, 3.2) * 290; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      t(ctx, "1 Des", 60, 456, 24, { mono: true, color: C.garis2 }); t(ctx, "22 Des", w - 470, 456, 24, { mono: true, color: C.garis2, a: u });
      t(ctx, "+" + v.toLocaleString("id-ID") + "%", w - 60, 290, 96, { weight: 900, align: "right", color: C.merah, a: ramp(l, tN - 0.3, 0.3) }); });
    L.sumber(ctx, "Cloudflare, 22 Des 2026", ramp(l, tC, 0.5));
  };
  S.b4_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "tidak menyebut angka awalnya", 1.5), tF = at(b, "agentic offensive framework", 6), tK = at(b, "kumpulan agen AI", 9), tM = at(b, "sedikit sekali arahan", 12);
    L.anot(ctx, 170, 240, 760, 110, l, tA - 0.2, (w, h) => t(ctx, "angka awal tidak disebut", 36, 70, 36, { weight: 700, color: C.garis2 }));
    L.anot(ctx, 170, 390, 760, 150, l, tF - 0.3, (w, h) => { t(ctx, "agentic offensive", 36, 66, 44, { weight: 900, color: C.merah, mono: true }); t(ctx, "framework", 36, 118, 44, { weight: 900, color: C.merah, mono: true }); }, { aksen: C.merah });
    // manusia kecil + kawanan agen
    const um = ramp(l, tM - 0.3, 0.5); ctx.save(); ctx.globalAlpha *= 0.5 + 0.5 * um; ctx.strokeStyle = C.garis; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(1120, 380, 22, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(1120, 450, 38, Math.PI, 0); ctx.stroke(); ctx.restore();
    t(ctx, "sedikit arahan", 1120, 510, 26, { weight: 700, align: "center", color: C.garis2, a: um });
    for (let i = 0; i < 12; i++) { const u = ramp(l, tK - 0.3 + i * 0.08, 0.4); if (u <= 0) continue; const x = 1300 + (i % 4) * 130 + 10 * Math.sin(tt * 2 + i), y = 340 + Math.floor(i / 4) * 140 + 8 * Math.cos(tt * 1.7 + i);
      L.agen(ctx, x, y, 0.55, tt, { a: u, fase: i }); }
    L.jejak(ctx, [[1160, 420], [1290, 420]], um, { col: C.garis2, tt });
  };
  S.b4_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tL = at(b, "paling lemah", 4), tS = at(b, "staging", 7);
    L.kepala(ctx, "Yang diincar lebih dulu", l, 0.1, { kecil: "menurut Cloudflare" });
    const P = ["staging", "development", "test", "QA"];
    P.forEach((s, i) => { const x = 200 + i * 400, u = ramp(l, tS - 0.2 + i * 0.45, 0.4);
      L.ruang(ctx, x, 360, 340, 340, [s, ""], { debu: 1, lampu: 0.15, size: 40, labelY: 60, merah: u, col: u > 0.5 ? C.merah : C.garis, a: ramp(l, tL - 0.5, 0.5) });
      L.pintu(ctx, x + 170, 700, 70, Math.PI, 0.3 + 0.5 * u, { col: u > 0.5 ? C.merah : C.redup });
      L.agen(ctx, x + 170, 800 - 10, 0.5, tt, { a: u }); });
  };
  S.b4_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "yaitu bahwa", 3);
    L.anot(ctx, 260, 300, 1400, 420, l, tK - 0.4, (w, h) => { t(ctx, "“", 60, 170, 200, { weight: 900, color: D.hexA(C.lampu, 0.5) });
      L.para(ctx, "Sistem yang bukan produksi tetap membutuhkan keamanan setingkat produksi.", 180, 160, 64, w - 260, { weight: 900, color: C.kertas });
      t(ctx, "Cloudflare, 22 Des 2026", w - 60, h - 50, 30, { weight: 700, align: "right", color: C.garis2, mono: true }); }, { aksen: C.lampu });
  };
  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
