/* D25 bab 5 — Aturan 3-2-1-1-0: lima angka besar di papan gudang; tiap beat menyalakan satu angka dan menggambar peraganya di bawah
   (tiga kardus, dua media, gudang di kota lain, kardus bergembok toska, uji pulih), lalu rapor kasus: angka mana yang sering terlewat. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d25, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  const ANGKA = ["3", "2", "1", "1", "0"], AKSEN = [C.kardus, C.kardus, C.kuning, C.toska, C.hijau];
  // papan angka di atas; aktif = indeks angka yang disorot, mulai[i] = waktu muncul
  function papan(ctx, l, aktif, mulai, o = {}) {
    const y = o.y || 250, sz = o.size || 150, gap = o.gap || 230, x0 = 960 - gap * 2;
    ANGKA.forEach((s, i) => { const p = L19.pop(l, mulai ? mulai[i] : -1); if (p.a <= 0) return; const x = x0 + i * gap, on = aktif == null || aktif === i;
      ctx.save(); ctx.globalAlpha *= p.a * (on ? 1 : 0.3); ctx.translate(x, y); const sc = lerp(1.4, 1, p.sp) * (aktif === i ? 1.12 : 1); ctx.scale(sc, sc);
      if (aktif === i) D.glow(ctx, 0, -sz * 0.35, sz * 1.1, AKSEN[i], 0.35);
      t(ctx, s, 0, 0, sz, { weight: 900, color: aktif === i ? AKSEN[i] : C.krem, align: "center" }); ctx.restore();
      if (i < 4) t(ctx, "·", x + gap / 2, y - sz * 0.3, sz * 0.5, { weight: 900, color: C.krem2, align: "center", a: p.a * 0.5 }); });
  }
  function ket(ctx, s, l, t0) { t(ctx, s, 960, 470, 46, { weight: 800, color: C.krem, align: "center", fit: 1640, a: ramp(l, t0, 0.5) }); }
  S.b5_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.1 });
    const t0 = at(b, "tiga, dua", 3.5);
    papan(ctx, l, null, [t0, t0 + 0.35, t0 + 0.7, t0 + 1.05, t0 + 1.4], { y: 560, size: 230, gap: 300 });
    t(ctx, "aturan para ahli backup", 960, 260, 50, { weight: 700, color: C.krem2, align: "center", a: ramp(l, 0.4, 0.5) });
  };
  S.b5_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.1 }); papan(ctx, l, 0);
    ket(ctx, "3 salinan data", l, 0.3);
    [["ASLI", C.kardus, at(b, "data asli", 2)], ["BACKUP 1", "#B98D5C", at(b, "dua backup", 4)], ["BACKUP 2", "#B98D5C", at(b, "dua backup", 4) + 0.3]].forEach(([s, col, t0], i) =>
      L.kardus(ctx, 560 + i * 400, 860, 1.5, tt, { label: s, col, a: ramp(l, t0, 0.4) }));
  };
  S.b5_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.1 }); papan(ctx, l, 1);
    ket(ctx, "2 jenis media atau tempat berbeda", l, 0.3);
    L.server(ctx, 620, 820, 0.95, tt, { label: "disk server", a: ramp(l, at(b, "disk server", 4), 0.4) });
    const a = ramp(l, at(b, "layanan penyimpanan", 6), 0.4); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#2A323B";
      ctx.beginPath(); ctx.arc(1240, 700, 80, Math.PI, 0); ctx.arc(1360, 690, 100, Math.PI * 1.1, 0); ctx.arc(1460, 730, 70, Math.PI * 1.3, Math.PI * 0.5); ctx.lineTo(1170, 800); ctx.arc(1170, 750, 50, Math.PI * 0.5, Math.PI * 1.5); ctx.fill();
      ctx.strokeStyle = C.kuning; ctx.lineWidth = 5; ctx.stroke(); t(ctx, "penyimpanan lain", 1320, 860, 30, { mono: true, weight: 700, color: C.krem2, align: "center" }); ctx.restore(); }
  };
  S.b5_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.1 }); papan(ctx, l, 2);
    ket(ctx, "1 salinan di luar lokasi", l, 0.3);
    const tK = at(b, "kota lain", 6);
    L.gudang(ctx, 520, 820, 0.9, tt, { label: "Kota A", labelCol: C.krem2, panah: false, a: ramp(l, 0.5, 0.5) });
    L.gudang(ctx, 1420, 820, 0.9, tt, { label: "Kota B · penyedia kedua", panah: false, a: ramp(l, at(b, "penyedia kedua", 4), 0.5), glow: C.kuning });
    const u = clamp((l - at(b, "di luar lokasi", 2)) / 2); if (u > 0) { L.kardus(ctx, lerp(640, 1300, eio(u)), 760 - Math.sin(u * Math.PI) * 150, 0.6, tt, {});
      ctx.strokeStyle = D.hexA(C.kuning, 0.5); ctx.setLineDash([10, 10]); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(640, 760); ctx.quadraticCurveTo(970, 460, 1300, 760); ctx.stroke(); ctx.setLineDash([]); }
    t(ctx, "kota lain", 970, 575, 30, { weight: 700, color: C.kuning, align: "center", a: ramp(l, tK, 0.4) });
  };
  S.b5_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.15 }); papan(ctx, l, 3);
    const tO = at(b, "offline", 5), tH = at(b, "tidak bisa dihapus", 9), tA = at(b, "admin kita sendiri", 12);
    ket(ctx, "1 salinan offline atau tidak bisa diubah", l, tO);
    t(ctx, "tambahan zaman ransomware", 960, 540, 34, { weight: 700, color: C.toska, align: "center", a: ramp(l, 1.5, 0.5) * (1 - ramp(l, tA - 0.3, 0.3)) });
    L.kardus(ctx, 960, 900, 1.8, tt, { label: "SALINAN", glow: C.toska, a: ramp(l, tO, 0.5) });
    const g1 = L19.pop(l, tH); if (g1.a > 0) { ctx.save(); ctx.globalAlpha *= g1.a; L.gembok(ctx, 960, 760, 1.2 * lerp(1.4, 1, g1.sp), C.toska); ctx.restore(); }
    L.kasus(ctx, "hapus? ✗", 600, 760, C.merah, l, tH + 0.6, { size: 34 }); L.kasus(ctx, "timpa? ✗", 1320, 760, C.merah, l, tH + 1.0, { size: 34 });
    L.lencana(ctx, "bahkan oleh admin sendiri", 960, 560, C.toska, l, tA, { size: 34 });
  };
  S.b5_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.15 }); papan(ctx, l, 4);
    ket(ctx, "0 error saat backup diuji", l, 0.3);
    const tH = at(b, "harapan", 7), u = clamp((l - at(b, "diuji", 2)) / 3);
    // bilah uji pulih
    ctx.fillStyle = C.panel; ctx.fillRect(460, 600, 1000, 70); ctx.strokeStyle = C.garis; ctx.lineWidth = 2; ctx.strokeRect(460, 600, 1000, 70);
    ctx.fillStyle = C.hijau; ctx.fillRect(470, 610, 980 * eio(u), 50);
    t(ctx, u < 1 ? "uji pulih… " + Math.round(u * 100) + "%" : "uji pulih: 0 error ✓", 960, 740, 40, { mono: true, weight: 700, color: u < 1 ? C.krem2 : C.hijau, align: "center" });
    L.kartu(ctx, 360, 790, 1200, 110, C.kuning, l, tH - 1.5, (x, y) => t(ctx, "Backup yang tidak pernah diuji = harapan", x + 600, y + 72, 44, { weight: 800, color: C.kuning, align: "center", fit: 1120 }));
  };
  S.b5_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.15 }); papan(ctx, l, null, null, { y: 300 });
    const tA = at(b, "angka tiga dan dua", 4), tT = at(b, "Yang paling sering terlewat", 8);
    const R = [["✓", C.hijau, tA], ["✓", C.hijau, tA + 0.5], ["–", C.krem2, tT - 0.5], ["✗", C.merah, at(b, "angka satu yang kedua", tT + 2)], ["✗", C.merah, at(b, "angka nol", tT + 4)]];
    R.forEach(([s, col, t0], i) => { const p = L19.pop(l, t0); if (p.a <= 0) return; const x = 960 - 460 + i * 230; ctx.save(); ctx.globalAlpha *= p.a;
      ctx.fillStyle = D.hexA(col, 0.2); ctx.fillRect(x - 85, 380, 170, 170); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.strokeRect(x - 85, 380, 170, 170);
      t(ctx, s, x, 500, 110 * lerp(1.4, 1, p.sp), { weight: 900, color: col, align: "center" }); ctx.restore(); });
    t(ctx, "sudah sering dipenuhi", 730, 640, 34, { weight: 700, color: C.hijau, align: "center", a: ramp(l, tA + 0.6, 0.4) });
    t(ctx, "paling sering terlewat", 1420, 640, 34, { weight: 800, color: C.merah, align: "center", a: ramp(l, tT, 0.4) });
  };
  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
