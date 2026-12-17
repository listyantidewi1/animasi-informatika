/* D25 bab 3 — Cara ransomware masuk dan memeras: tiga pintu yang membosankan, angka Vaksincom tentang PHP usang, penyusup
   bersenter berkeliling gudang mencari kardus backup, pemerasan ganda, dan urutan langkah pelaku (backup dicari lebih dulu). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d25, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  // pintu gudang kecil berlabel
  function pintu(ctx, x, y, s, judul, ket, ikon, col, l, t0) { const p = L19.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y + (1 - p.sp) * 30);
    ctx.fillStyle = "#2A323B"; ctx.fillRect(-190, -420, 380, 420); ctx.strokeStyle = "#56616E"; ctx.lineWidth = 5; ctx.strokeRect(-190, -420, 380, 420);
    const bk = 0.25 + 0.15 * Math.sin(t0 * 3); ctx.fillStyle = "#0B0E12"; ctx.beginPath(); ctx.moveTo(-150, -380); ctx.lineTo(150 - 220 * bk, -360); ctx.lineTo(150 - 220 * bk, -20); ctx.lineTo(-150, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#3E4955"; ctx.beginPath(); ctx.moveTo(150 - 220 * bk, -360); ctx.lineTo(150, -380); ctx.lineTo(150, 0); ctx.lineTo(150 - 220 * bk, -20); ctx.closePath(); ctx.fill();
    D.glow(ctx, -40, -190, 120, col, 0.25); L.ikon(ctx, ikon, -40, -200, 1.4, col);
    t(ctx, judul, 0, 60, 38, { weight: 800, color: C.krem, align: "center", fit: 420 }); t(ctx, ket, 0, 104, 28, { weight: 600, color: C.krem2, align: "center", fit: 420 }); ctx.restore(); }
  S.b3_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.1 });
    L.judul(ctx, "Pintu yang paling sering dipakai: membosankan", l, at(b, "Pintu yang", 2), { y: 220, size: 58 });
    pintu(ctx, 420, 740, 1, "password bocor", "dipakai ulang di banyak tempat", "kunci", C.kuning, l, at(b, "password", 6));
    pintu(ctx, 960, 740, 1, "tanpa verifikasi 2 langkah", "cukup password saja", "gembok", C.kuning, l, at(b, "akun tanpa", 8));
    pintu(ctx, 1500, 740, 1, "software tidak diperbarui", "celah lama dibiarkan", "file", C.kuning, l, at(b, "software", 10.5));
  };
  S.b3_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.2 });
    const tV = at(b, "Vaksincom", 3), tP = at(b, "sembilan puluh tujuh", 9), tE = at(b, "PHP 5.6", 20);
    L.judul(ctx, "Pindaian server web Indonesia · Oktober 2026", l, tV, { y: 220, size: 52, kecil: "VAKSINCOM" });
    // 30 server kecil, 29 merah (≈96,7%)
    for (let i = 0; i < 30; i++) { const x = 170 + (i % 10) * 78, y = 300 + Math.floor(i / 10) * 150, on = i < 29, u = ramp(l, tP - 1 + i * 0.05, 0.3);
      ctx.save(); ctx.globalAlpha *= ramp(l, tV + 0.5, 0.5); ctx.fillStyle = "#1E242B"; ctx.fillRect(x, y, 56, 110); ctx.strokeStyle = "#47515C"; ctx.lineWidth = 2; ctx.strokeRect(x, y, 56, 110);
      for (let k = 0; k < 4; k++) { ctx.fillStyle = on && u > 0.5 ? C.merah : C.hijau; ctx.beginPath(); ctx.arc(x + 44, y + 18 + k * 25, 5, 0, 6.283); ctx.fill(); }
      ctx.restore(); }
    L.stat(ctx, 1000, 290, 790, 250, "96,7%", "server PHP .co.id & .go.id (versi terbaca) memakai versi usang", C.merah, l, tP);
    L.kartu(ctx, 1000, 580, 790, 230, C.kuning, l, tE, (x, y) => {
      t(ctx, "Versi terbanyak:", x + 40, y + 64, 32, { weight: 600, color: C.krem2 });
      t(ctx, "PHP 5.6", x + 40, y + 150, 80, { mono: true, weight: 800, color: C.kuning });
      t(ctx, "dukungan berakhir akhir 2018", x + 370, y + 140, 32, { weight: 700, color: C.krem, fit: 380, a: ramp(l, at(b, "sejak akhir", tE + 2), 0.4) }); });
    t(ctx, "1 server = ±3,3% dari server yang versinya terbaca", 170, 790, 26, { weight: 600, color: C.krem2, a: ramp(l, tP, 0.5) });
    L.sumber(ctx, "Vaksincom, 23 Okt 2026", ramp(l, tV, 0.5));
  };
  // penyusup: siluet dengan senter, berjalan sepanjang lintasan
  function penyusup(ctx, x, y, arah, tt, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
    const cone = ctx.createRadialGradient(0, -120, 10, arah * 320, -80, 360); cone.addColorStop(0, "rgba(255,240,200,0.35)"); cone.addColorStop(1, "rgba(255,240,200,0)");
    ctx.fillStyle = cone; ctx.beginPath(); ctx.moveTo(arah * 30, -130); ctx.lineTo(arah * 520, -330); ctx.lineTo(arah * 520, 60); ctx.closePath(); ctx.fill();
    const lg = Math.sin(tt * 8) * 10; ctx.fillStyle = "#0A0C10"; ctx.beginPath(); ctx.arc(0, -200, 26, 0, 6.283); ctx.fill();
    ctx.fillRect(-28, -172, 56, 100); ctx.save(); ctx.translate(-12, -74); ctx.rotate(lg / 60); ctx.fillRect(-10, 0, 20, 74); ctx.restore(); ctx.save(); ctx.translate(12, -74); ctx.rotate(-lg / 60); ctx.fillRect(-10, 0, 20, 74); ctx.restore();
    ctx.fillRect(arah > 0 ? 14 : -50, -150, 36, 14); ctx.fillStyle = "#FFF4D6"; ctx.fillRect(arah > 0 ? 46 : -54, -152, 8, 18); ctx.restore(); }
  S.b3_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.45, lampu: false });
    const tA = at(b, "akun admin", 6), tS = at(b, "server penting", 8), tB = at(b, "tempat backup", 11);
    L.rak(ctx, 120, 540, 1680, 2, tt, { gap: 230, seed: 5, isi: (i, j) => (i === 1 && j === 7) ? { label: "BACKUP", s: 0.85, glow: l > tB ? C.kuning : null } : (i === 0 && j === 2) ? { label: "ADMIN", s: 0.8, glow: l > tA ? C.kuning : null } : (i === 0 && j === 5) ? { label: "DB", s: 0.8, glow: l > tS ? C.kuning : null } : ((i + j) % 3 ? {} : null) });
    const u = clamp((l - 1) / Math.max(1, tB + 0.5 - 1)), px = lerp(180, 1250, eio(u));
    penyusup(ctx, px, 900, 1, tt, ramp(l, 0.5, 0.6));
    L.lencana(ctx, "tidak langsung mengunci", 960, 220, C.kuning, l, at(b, "tidak langsung", 2), { size: 40 });
    L.lencana(ctx, "dicari: BACKUP", 1460, 360, C.merah, l, tB + 0.3, { size: 36 });
  };
  S.b3_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.25 });
    const tS = at(b, "menyalin data", 1), tE = at(b, "mengenkripsi", 4), tG = at(b, "pemerasan ganda", 6.5), t1 = at(b, "harus membayar supaya file", 10), t2 = at(b, "data curian", 13);
    for (let i = 0; i < 4; i++) L.kardus(ctx, 280 + i * 170, 560, 0.9, tt, { label: "DATA", kunci: ramp(l, tE + i * 0.2, 0.4) });
    // salinan keluar
    const u = clamp((l - tS) / 2); if (u > 0) { for (let i = 0; i < 3; i++) { const v = clamp(u * 1.4 - i * 0.2); if (v <= 0) continue; L.kardus(ctx, lerp(700, 1500, eio(v)), 560 - Math.sin(v * Math.PI) * 120, 0.55, tt, { a: 0.9, col: "#D9B07D" }); }
      L.panah(ctx, 900, 420, 1450, 420, C.merah, ramp(l, tS, 0.6), { putus: true, lw: 6 }); t(ctx, "disalin ke luar", 1175, 390, 32, { weight: 700, color: C.merah, align: "center", a: ramp(l, tS, 0.5) }); }
    L.judul(ctx, "Pemerasan ganda", l, tG, { y: 230, size: 64 });
    L.kartu(ctx, 160, 660, 760, 170, C.merah, l, t1, (x, y) => { t(ctx, "Bayar 1", x + 40, y + 60, 30, { mono: true, weight: 700, color: C.merah }); t(ctx, "supaya file bisa dibuka lagi", x + 40, y + 125, 40, { weight: 800, color: C.krem, fit: 680 }); });
    L.kartu(ctx, 1000, 660, 760, 170, C.merah, l, t2, (x, y) => { t(ctx, "Bayar 2", x + 40, y + 60, 30, { mono: true, weight: 700, color: C.merah }); t(ctx, "supaya data curian tidak disebar", x + 40, y + 125, 40, { weight: 800, color: C.krem, fit: 680 }); });
  };
  S.b3_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.2 });
    L.judul(ctx, "Perhatikan urutannya", l, 0.3, { y: 220, size: 62 });
    const tB = at(b, "Backup dicari", 1.5), tA = at(b, "alasan terbesar", 9);
    L.daftar(ctx, [{ s: "masuk lewat pintu yang lemah", n: "1", at: 0.6, col: C.krem2 }, { s: "mencari dan merusak backup", n: "2", at: tB, col: C.merah },
      { s: "menyalin data ke luar", n: "3", at: tB + 1.2, col: C.krem2 }, { s: "baru mengunci semua file", n: "4", at: tB + 2.2, col: C.krem2 }], 160, 360, 1000, l, { size: 50, lh: 110 });
    const p = ramp(l, tB + 0.4, 0.5); if (p > 0) { ctx.strokeStyle = D.hexA(C.merah, p); ctx.lineWidth = 5; ctx.strokeRect(140, 405, 1040, 100); }
    L.kartu(ctx, 1250, 330, 540, 400, C.toska, l, tA, (x, y) => { L.kardus(ctx, x + 270, y + 220, 1.1, tt, { label: "BACKUP", centang: 1 });
      L.para(ctx, "Backup yang selamat = alasan terbesar menolak membayar", x + 40, y + 290, 32, 470, { weight: 700 }); });
  };
  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
