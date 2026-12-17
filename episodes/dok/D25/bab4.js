/* D25 bab 4 — Mengapa backup ikut terkunci: satu kalimat dari pernyataan resmi, tiga sebab umum (jaringan, akun, hak hapus yang sama),
   perumpamaan kunci cadangan di laci kasir, tanggung jawab bersama di cloud, "rumah yang sama", dan penutup yang tidak menyalahkan korban. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d25, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  S.b4_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 });
    const tK = at(b, "satu kalimat", 5), tI = at(b, "infrastruktur backup", 9);
    L.judul(ctx, "Dari pernyataan resmi Biznet Gio", l, 0.4, { y: 230, size: 56 });
    L.kartu(ctx, 200, 330, 1520, 330, C.kuning, l, tK, (x, y, w) => {
      t(ctx, "yang ikut diserang, menurut perusahaan:", x + 60, y + 110, 44, { weight: 700, color: C.krem2 });
      const u = ramp(l, tI, 0.6); if (u > 0) { ctx.fillStyle = D.hexA(C.kuning, 0.3 * u); ctx.fillRect(x + 50, y + 150, (w - 100) * u, 100); }
      t(ctx, "infrastruktur backup internal", x + 60, y + 225, 72, { weight: 900, color: C.krem, fit: w - 120 });
       });
    L.sumber(ctx, "pernyataan resmi Biznet Gio, 15 Des 2026 (ringkasan)", ramp(l, tK, 0.5));
  };
  S.b4_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.2 });
    const tU = at(b, "secara umum", 6.5), t1 = at(b, "dijangkau", 10), t2 = at(b, "akun admin yang sama", 13), t3 = at(b, "bisa dihapus", 16);
    L.lencana(ctx, "detail teknis Biznet Gio: belum diumumkan", 960, 200, C.krem2, l, 0.5, { size: 34, isi: false, rot: 0 });
    // kotak jaringan berisi server dan kardus backup
    const a = ramp(l, tU - 0.5, 0.5); ctx.save(); ctx.globalAlpha *= a;
    ctx.strokeStyle = D.hexA(C.merah, l > t1 ? 0.9 : 0.3); ctx.setLineDash([16, 10]); ctx.lineWidth = 5; ctx.strokeRect(120, 290, 760, 560); ctx.setLineDash([]);
    t(ctx, "jaringan yang sama", 140, 330, 30, { mono: true, weight: 700, color: l > t1 ? C.merah : C.krem2 });
    L.server(ctx, 320, 800, 0.95, tt, { label: "SERVER" }); L.kardus(ctx, 660, 800, 1.3, tt, { label: "BACKUP" });
    if (l > t2) { const p = L19.pop(l, t2); ctx.save(); ctx.globalAlpha *= p.a; L.ikon(ctx, "kunci", 300, 400, 1.3, C.kuning); L.ikon(ctx, "kunci", 640, 400, 1.3, C.kuning); t(ctx, "admin", 300, 450, 26, { mono: true, weight: 700, color: C.kuning, align: "center" }); t(ctx, "admin", 640, 450, 26, { mono: true, weight: 700, color: C.kuning, align: "center" }); ctx.restore(); }
    if (l > t3) { const p = ramp(l, t3, 0.5); ctx.strokeStyle = D.hexA(C.merah, p); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(560, 600); ctx.lineTo(760, 800); ctx.moveTo(760, 600); ctx.lineTo(560, 800); ctx.stroke(); }
    ctx.restore();
    L.daftar(ctx, [{ s: "bisa dijangkau dari jaringan yang sama", n: "1", at: t1, col: C.merah }, { s: "memakai akun admin yang sama", n: "2", at: t2, col: C.merah }, { s: "bisa dihapus pemegang akun itu", n: "3", at: t3, col: C.merah }], 960, 420, 840, l, { size: 38, lh: 140 });
  };
  S.b4_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.1 });
    const tL = at(b, "laci kasir", 3), tP = at(b, "pencuri", 6), tS = at(b, "Backup yang", 10);
    const a1 = 1 - ramp(l, tS, 0.6);
    ctx.save(); ctx.globalAlpha *= a1;
    // meja kasir
    ctx.fillStyle = "#5A4632"; ctx.fillRect(560, 560, 800, 300); ctx.fillStyle = "#6E573F"; ctx.fillRect(540, 540, 840, 30);
    ctx.fillStyle = "#1E242B"; ctx.fillRect(820, 400, 280, 150); ctx.fillStyle = C.toska; ctx.globalAlpha *= 0.6; ctx.fillRect(840, 420, 240, 90); ctx.globalAlpha /= 0.6;
    t(ctx, "KASIR", 960, 480, 36, { mono: true, weight: 800, color: "#0E1A1A", align: "center" });
    const tar = eout(ramp(l, tL - 0.5, 0.8)); ctx.fillStyle = "#3E2F22"; ctx.fillRect(720, 640 + tar * 0, 480, 90 + 0); ctx.fillStyle = "#7B6347"; ctx.fillRect(720, 640, 480, 90);
    ctx.fillStyle = "#3A2C20"; ctx.fillRect(700, 700 + tar * 40, 520, 90); ctx.fillStyle = "#8D7352"; ctx.fillRect(700, 700 + tar * 40, 520, 18);
    if (tar > 0.2 && l < tP + 1) { L.ikon(ctx, "kunci", 960, 740 + tar * 40, 1.5, C.kuning); t(ctx, "kunci cadangan", 960, 900, 36, { weight: 800, color: C.kuning, align: "center" }); }
    if (l > tP) { const u = eio(clamp((l - tP) / 2)); ctx.save(); ctx.translate(lerp(1700, 1280, Math.min(1, u * 2)) , 0);
      ctx.fillStyle = "#0A0C10"; ctx.beginPath(); ctx.arc(0, 420, 40, 0, 6.283); ctx.fill(); ctx.fillRect(-46, 460, 92, 200);
      if (u > 0.5) { L.ikon(ctx, "kunci", -80, 560, 1.3, C.kuning); } ctx.restore();
      t(ctx, "pintu depan + kunci cadangan = ikut terbawa", 960, 260, 44, { weight: 800, color: C.merah, align: "center", a: ramp(l, tP + 1.5, 0.5) }); }
    ctx.restore();
    const a2 = ramp(l, tS, 0.6); if (a2 > 0) { ctx.save(); ctx.globalAlpha *= a2;
      L.server(ctx, 640, 760, 1, tt, { label: "SERVER UTAMA" }); L.kardus(ctx, 1240, 760, 1.4, tt, { label: "BACKUP" });
      L.panah(ctx, 760, 600, 1120, 640, C.merah, ramp(l, tS + 0.5, 0.6), { lw: 6 }); t(ctx, "bisa dijangkau & dihapus", 940, 560, 36, { weight: 700, color: C.merah, align: "center" });
      t(ctx, "= kunci cadangan di laci kasir", 960, 260, 56, { weight: 900, color: C.kuning, align: "center" }); ctx.restore(); }
  };
  S.b4_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.2 });
    const tB = at(b, "tanggung jawab bersama", 4), tP = at(b, "Penyedia menjaga", 7), tD = at(b, "data di dalam", 11);
    L.judul(ctx, "Prinsip tanggung jawab bersama", l, tB, { y: 220, size: 62, kecil: "DI DUNIA CLOUD" });
    L.kartu(ctx, 130, 300, 800, 520, C.krem2, l, tP, (x, y) => {
      t(ctx, "PENYEDIA CLOUD", x + 40, y + 70, 34, { mono: true, weight: 700, color: C.krem2, ls: 2 });
      ["gedung", "mesin", "jaringan"].forEach((s, i) => t(ctx, "• " + s, x + 40, y + 170 + i * 90, 52, { weight: 800, color: C.krem, a: ramp(l, tP + 0.6 + i * 0.5, 0.4) })); });
    L.kartu(ctx, 990, 300, 800, 520, C.toska, l, tD, (x, y) => {
      t(ctx, "PEMILIK SERVER", x + 40, y + 70, 34, { mono: true, weight: 700, color: C.toska, ls: 2 });
      t(ctx, "• data di dalam server", x + 40, y + 170, 52, { weight: 800, color: C.krem, fit: 720 });
      L.kardus(ctx, x + 400, y + 460, 1.2, tt, { label: "DATA KITA", glow: C.toska }); });
  };
  function rumah(ctx, x, y, w, h, col, label, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.lineTo(x + w / 2, y - h - 140); ctx.lineTo(x + w, y - h); ctx.lineTo(x + w, y); ctx.closePath(); ctx.stroke();
    t(ctx, label, x + w / 2, y + 50, 32, { mono: true, weight: 700, color: col, align: "center" }); ctx.restore(); }
  S.b4_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.2 });
    const tI = at(b, "mengimbau", 3), tR = at(b, "rumah yang sama", 12), tM = at(b, "secara mandiri", 7);
    rumah(ctx, 140, 850, 860, 470, C.krem2, "penyedia yang sama", ramp(l, 0.3, 0.5));
    L.server(ctx, 380, 790, 0.85, tt, { label: "server kita" }); L.kardus(ctx, 760, 790, 1.15, tt, { label: "otomatis" });
    if (l > tR) { ctx.strokeStyle = D.hexA(C.merah, ramp(l, tR, 0.4)); ctx.lineWidth = 8; ctx.strokeRect(150, 230, 840, 630); }
    rumah(ctx, 1260, 850, 520, 410, C.toska, "tempat lain", ramp(l, tM, 0.5));
    L.kardus(ctx, 1520, 790, 1.15, tt, { label: "mandiri", a: ramp(l, tM + 0.4, 0.5), glow: C.toska });
    L.panah(ctx, 900, 620, 1340, 620, C.toska, ramp(l, tM + 0.2, 0.7), { lw: 6 });
    L.lencana(ctx, "Imbauan: cadangkan data secara mandiri", 960, 170, C.kuning, l, tI, { size: 36, rot: 0 });
  };
  S.b4_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 });
    const tK = at(b, "kompensasi", 1.5), tP = at(b, "sudah pulih", 4.5), tN = at(b, "bukan menyalahkan", 8), tT = at(b, "Tujuan kita adalah", 14);
    L.daftar(ctx, [{ s: "kompensasi & restitusi dijanjikan", n: "✓", at: tK, col: C.hijau }, { s: "sebagian layanan sudah pulih", n: "✓", at: tP, col: C.hijau }], 160, 300, 1600, l, { size: 46, lh: 100 });
    L.kartu(ctx, 160, 480, 1600, 140, C.krem2, l, tN, (x, y) => t(ctx, "Bukan menyalahkan korban: serangan ini bisa menimpa penyedia mana pun.", x + 40, y + 88, 42, { weight: 700, color: C.krem, fit: 1520 }));
    L.kartu(ctx, 160, 660, 1600, 160, C.toska, l, tT, (x, y) => { L.kardus(ctx, x + 100, y + 140, 0.7, tt, { centang: 1 });
      t(ctx, "Tujuan kita: data kita sendiri tetap selamat bila terjadi lagi.", x + 200, y + 98, 46, { weight: 800, color: C.krem, fit: 1360 }); });
    L.sumber(ctx, "pernyataan resmi Biznet Gio, 15–16 Des 2026", ramp(l, tK, 0.5));
  };
  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
