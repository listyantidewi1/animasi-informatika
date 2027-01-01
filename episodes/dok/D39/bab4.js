/* D39 bab 4 — Mengapa ada pemeriksaan seperti ini: timbangan kosong, account farm, iklan "akun AI patungan" generik,
   satu akun banyak kepala, piring "alasan", empat batu "cara", timbangan seimbang dengan keterbukaan & persetujuan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d39, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  function laptopKecil(ctx, x, y, s, a, warna) { L.laptop(ctx, x, y, s, { a, layar: (x0, y0, w, h) => { ctx.fillStyle = warna || "#EFEAE0"; ctx.fillRect(x0, y0, w, h); } }); }
  function orang(ctx, x, y, s, col, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 22 * s, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y + 52 * s, 38 * s, 24 * s, 0, Math.PI, 0); ctx.fill(); ctx.restore(); }
  function batu(ctx, x, y, s, label) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = "#8B8579"; ctx.beginPath(); ctx.ellipse(0, 0, 70 * s, 34 * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  S.b4_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.kepala(ctx, "Menimbang dengan adil", l, 0.2);
    ctx.save(); ctx.globalAlpha *= ramp(l, 0.4, 0.6); L.timbangan(ctx, 960, 560, 1.0, Math.sin(tt * 1.2) * 0.03, null, null); ctx.restore();
    L.finch(ctx, 1560, 720, 0.8, tt, { arah: -1, a: ramp(l, 1, 0.5) });
  };
  S.b4_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "banyak akun", 2.5), tK = at(b, "kartu pembayaran curian", 5), tU = at(b, "uji coba gratis", 7), tJ = at(b, "menjual aksesnya", 10);
    L.kepala(ctx, "Account farm", l, 0.1);
    for (let i = 0; i < 10; i++) { const x = 280 + (i % 5) * 250, y = 360 + Math.floor(i / 5) * 240; laptopKecil(ctx, x, y, 0.4, ramp(l, tB + i * 0.1, 0.3)); t(ctx, "akun #" + (101 + i), x, y + 120, 24, { mono: true, weight: 700, align: "center", color: C.pensil2, a: ramp(l, tB + i * 0.1, 0.3) }); }
    L.label(ctx, 1520, 330, 0.85, ["KARTU", "CURIAN"], { a: ramp(l, tK, 0.4), w: 260, h: 120, size: 36, tali: false, rot: -0.05 });
    L.label(ctx, 1520, 500, 0.85, ["UJI GRATIS", "DIULANG"], { a: ramp(l, tU, 0.4), w: 260, h: 120, size: 36, tali: false, rot: 0.04 });
    L.stempel(ctx, "DIJUAL", 1520, 700, l, tJ, { size: 60 });
  };
  S.b4_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "patungan", 3), tH = at(b, "jauh di bawah", 6);
    // HP dengan unggahan iklan generik
    ctx.save(); ctx.fillStyle = "#2B2F36"; ctx.beginPath(); ctx.roundRect(640, 170, 460, 660, 44); ctx.fill(); ctx.fillStyle = "#FBF8F2"; ctx.fillRect(664, 220, 412, 570); ctx.restore();
    L.catatan(ctx, 690, 250, 360, 500, l, tP - 0.4, (x, y, w) => {
      t(ctx, "DIJUAL", 30, 60, 26, { mono: true, weight: 800, color: C.ungu, ls: 2 }); t(ctx, "Akun AI", 30, 120, 44, { weight: 900, color: C.pensil }); t(ctx, "patungan / sharing", 30, 170, 30, { weight: 700, color: C.pensil2 });
      t(ctx, "Rp 25 rb", 30, 280, 56, { weight: 900, color: "#B5452F", mono: true }); t(ctx, "/ bulan", 30, 322, 28, { weight: 700, color: C.pensil2 });
      t(ctx, "★★★★★", 30, 400, 34, { color: "#E3B341" }); t(ctx, "\"aman, garansi\"", 30, 450, 28, { weight: 600, color: C.pensil2 }); }, { selotip: false });
    if (l > tH) { L.catatan(ctx, 1200, 360, 460, 220, l, tH, (x, y, w) => { t(ctx, "HARGA RESMI", 30, 60, 24, { mono: true, weight: 800, color: C.ungu, ls: 2 }); t(ctx, "jauh lebih mahal", 30, 128, 40, { weight: 900, color: C.pensil }); t(ctx, "(ilustrasi, bukan toko nyata)", 30, 182, 24, { weight: 600, color: C.pensil2 }); }, { rot: 0.02 }); }
  };
  S.b4_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "diblokir", 3), tR = at(b, "riwayat chat", 6.5);
    // satu akun, lima orang
    L.catatan(ctx, 760, 220, 400, 130, l, 0.2, (x, y, w) => { t(ctx, "1 AKUN", w / 2, 84, 52, { weight: 900, align: "center", color: C.pensil }); }, { selotip: true });
    const cols = ["#8A5A36", "#4B4E8C", "#5E8C4A", "#B5452F", "#6F6356"];
    cols.forEach((c, i) => { const x = 560 + i * 200, y = 560; orang(ctx, x, y, 1.6, c, ramp(l, 0.6 + i * 0.15, 0.3)); ctx.save(); ctx.globalAlpha *= ramp(l, 0.6 + i * 0.15, 0.3) * 0.6; ctx.strokeStyle = C.pensil2; ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(x, y - 40); ctx.lineTo(960, 350); ctx.stroke(); ctx.restore(); });
    L.stempel(ctx, "BISA DIBLOKIR", 480, 760, l, tB, { size: 50, rot: -0.08 });
    if (l > tR) [0, 1, 2].forEach(i => { const x = 1250 + i * 150, y = 760; ctx.save(); ctx.globalAlpha *= ramp(l, tR + i * 0.2, 0.3); ctx.fillStyle = "#DCEBFF"; ctx.beginPath(); ctx.roundRect(x - 60, y - 36, 120, 60, 16); ctx.fill(); ctx.fillStyle = "rgba(60,60,60,0.4)"; ctx.fillRect(x - 40, y - 16, 80, 8); ctx.fillRect(x - 40, y, 56, 8); ctx.restore(); });
    if (l > tR) t(ctx, "riwayat chat saling terlihat", 1400, 840 - 20, 30, { weight: 800, align: "center", color: C.umber2, a: ramp(l, tR + 0.5, 0.4) });
  };
  S.b4_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "alasan", 2.5), u = ramp(l, tA, 0.8);
    L.timbangan(ctx, 960, 560, 1.0, lerp(0, -0.12, eout(u)) + Math.sin(tt * 1.2) * 0.01, (x, y) => { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; L.label(ctx, x, y - 60, 0.8, ["ALASAN", "cegah penipuan"], { w: 300, h: 120, size: 34, tali: false }); ctx.restore(); }, null);
    t(ctx, "membedakan perangkat asli dari perangkat yang dipakai bergantian", 960, 830 - 20, 32, { weight: 700, align: "center", color: C.pensil2, a: ramp(l, tA + 1, 0.5), fit: 1500 });
  };
  S.b4_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tE = at(b, "dienkripsi", 4), tS = at(b, "dinyalakan dari server", 5.5), tU = at(b, "tidak diumumkan", 7), tK = at(b, "kebijakan privasi", 10);
    const ts = [tE, tS, tU, tK], nama = ["dienkripsi", "dinyalakan dari server", "tidak diumumkan", "tak ada di kebijakan privasi"];
    const n = ts.filter(x => l > x).length, u = ramp(l, tE, 0.5);
    const miring = lerp(-0.12, -0.12 + 0.07 * n, 1) + Math.sin(tt * 1.2) * 0.01;
    L.timbangan(ctx, 960, 520, 0.9, Math.min(0.16, miring), (x, y) => L.label(ctx, x, y - 60, 0.8, ["ALASAN", "cegah penipuan"], { w: 300, h: 120, size: 34, tali: false }),
      (x, y) => { ts.forEach((t0, i) => { if (l < t0) return; ctx.save(); ctx.globalAlpha *= ramp(l, t0, 0.3); const yy = y - 20 - i * 40; batu(ctx, x + (i % 2 ? 30 : -30), yy, 1.2); ctx.restore(); }); });
    nama.forEach((s, i) => { if (l < ts[i]) return; t(ctx, (i + 1) + ". " + s, 1220, 640 + i * 46, 32, { weight: 800, color: C.pensil, a: ramp(l, ts[i], 0.3) }); });
    const tH = at(b, "penghitungan", 13.5);
    if (l > tH) L.catatan(ctx, 1220, 250, 560, 200, l, tH, (x, y, w) => { t(ctx, "TIDAK DISEBUT", 30, 56, 24, { mono: true, weight: 800, color: C.ungu, ls: 2 }); t(ctx, "· menghitung ketukan", 30, 112, 32, { weight: 800, color: C.pensil }); t(ctx, "· memeriksa antivirus", 30, 158, 32, { weight: 800, color: C.pensil, a: ramp(l, tH + 1.6, 0.3) }); }, { rot: 0.02 });
    L.sumber(ctx, "Digital Trends, 28 Desember 2026", ramp(l, tK, 0.5));
  };
  S.b4_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "bukan soal", 3), tKb = at(b, "keterbukaan", 7), tP = at(b, "persetujuan", 8);
    L.timbangan(ctx, 960, 520, 0.9, Math.sin(tt * 1.2) * 0.01, (x, y) => L.label(ctx, x, y - 60, 0.8, ["MENCEGAH", "penipuan"], { w: 300, h: 120, size: 34, tali: false }),
      (x, y) => L.label(ctx, x, y - 60, 0.8, ["HAK PENGGUNA", "atas laptopnya"], { w: 330, h: 120, size: 34, tali: false }));
    [[tKb, "keterbukaan", 700], [tP, "persetujuan", 1220]].forEach(([t0, s, x]) => { const u = ramp(l, t0, 0.4); if (u <= 0) return; t(ctx, s, x, 830 - 30, 52, { weight: 900, align: "center", color: C.ungu, a: u });
      ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = C.ungu; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(x, 785, 200, 54, -0.03, 0, Math.PI * 2 * clamp((l - t0) / 0.6)); ctx.stroke(); ctx.restore(); });
  };
  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
