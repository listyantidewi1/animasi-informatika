/* D25 bab 2 — Klaim, pengakuan, atau bukti: grup chat yang ricuh, tiga anak tangga dibangun satu per satu, kasus Desember
   diletakkan di anak tangga masing-masing, angka klaim yang menggelembung, dan tiga pertanyaan sebelum menyebarkan tangkapan layar. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d25, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  const TX = 260, TY = 860, TW = 1400, SH = 150;
  // jendela chat generik
  function chat(ctx, x, y, w, h, pesan, l, tt) {
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(x + 12, y + 12, w, h); ctx.fillStyle = "#11161C"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#1E2730"; ctx.fillRect(x, y, w, 80); t(ctx, "Grup Keluarga Besar", x + 34, y + 52, 32, { weight: 800, color: C.krem });
    t(ctx, "48 anggota", x + w - 34, y + 52, 24, { weight: 600, color: C.krem2, align: "right" });
    let yy = y + 110; pesan.forEach(p => { const q = L19.pop(l, p.at); if (q.a <= 0) return; ctx.font = `600 32px ${L19.SANS}`; const bw = Math.min(w - 120, ctx.measureText(p.s).width + 50);
      ctx.save(); ctx.globalAlpha *= q.a; ctx.translate(0, (1 - q.sp) * 14); const bx = p.kanan ? x + w - 30 - bw : x + 30;
      ctx.fillStyle = p.kanan ? "#2D4B3A" : "#262F39"; ctx.beginPath(); ctx.roundRect(bx, yy, bw, 92, 18); ctx.fill();
      t(ctx, p.nama, bx + 24, yy + 32, 22, { weight: 800, color: p.col || C.kuning }); t(ctx, p.s, bx + 24, yy + 72, 32, { weight: 600, color: C.krem, fit: bw - 40 }); ctx.restore(); yy += 108; }); }
  S.b2_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 });
    const tT = at(b, "cara yang lebih tenang", 11);
    ctx.save(); ctx.globalAlpha *= 1 - 0.6 * ramp(l, tT, 0.6);
    chat(ctx, 460, 150, 1000, 720, [
      { nama: "Om Rudi", s: "Data kita sudah dijual hacker!!!", at: at(b, "data kita", 4), col: C.merah },
      { nama: "Tante Sari", s: "[tangkapan layar] 620.000 data bocor 😱", at: at(b, "data kita", 4) + 0.9 },
      { nama: "Dika", s: "Itu hoaks, jangan disebar", at: at(b, "hoaks", 7), kanan: true, col: C.hijau },
      { nama: "Om Rudi", s: "Ganti semua password sekarang!", at: at(b, "hoaks", 7) + 1.2, col: C.merah },
      { nama: "Bu Ani", s: "Jadi yang benar yang mana?", at: at(b, "Sebenarnya", 10) }], l, tt);
    ctx.restore();
    L.lencana(ctx, "Ada cara yang lebih tenang", 960, 520, C.toska, l, tT, { size: 52, rot: 0 });
  };
  function tangga(ctx, l, tt, o) { return L.tangga(ctx, TX, TY, TW, l, tt, Object.assign({ sh: SH }, o)); }
  S.b2_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false });
    tangga(ctx, l, tt, { muncul: [at(b, "pertama adalah klaim", 3), 1e9, 1e9], aktif: 0 });
    L.kartu(ctx, 1000, 220, 800, 300, C.merah, l, at(b, "pengumuman pelaku", 5), (x, y) => {
      t(ctx, "KLAIM", x + 40, y + 70, 34, { mono: true, weight: 700, color: C.merah, ls: 3 });
      L.para(ctx, "Pengumuman pelaku di situs bocoran atau media sosial.", x + 40, y + 130, 40, 720, { weight: 700 });
      t(ctx, "Belum tentu benar.", x + 40, y + 260, 36, { weight: 800, color: C.kuning, a: ramp(l, at(b, "belum tentu", 8), 0.4) }); });
  };
  S.b2_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false });
    tangga(ctx, l, tt, { muncul: [-1, at(b, "kedua adalah pengakuan", 1), 1e9], aktif: 1 });
    L.kartu(ctx, 1000, 160, 800, 330, C.kuning, l, at(b, "korban mengonfirmasi", 3), (x, y) => {
      t(ctx, "PENGAKUAN", x + 40, y + 70, 34, { mono: true, weight: 700, color: C.kuning, ls: 3 });
      L.para(ctx, "Korban mengonfirmasi bahwa memang ada insiden.", x + 40, y + 130, 40, 720, { weight: 700 });
      t(ctx, "Belum tentu ada data bocor.", x + 40, y + 285, 36, { weight: 800, color: C.krem2, a: ramp(l, at(b, "belum tentu", 7), 0.4) }); });
  };
  S.b2_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false });
    tangga(ctx, l, tt, { muncul: [-1, -1, at(b, "ketiga adalah bukti", 1)], aktif: 2 });
    L.kartu(ctx, 130, 160, 900, 330, C.hijau, l, at(b, "misalnya", 3), (x, y) => {
      t(ctx, "BUKTI", x + 40, y + 70, 34, { mono: true, weight: 700, color: C.hijau, ls: 3 });
      t(ctx, "• data diperiksa peneliti independen", x + 40, y + 160, 40, { weight: 700, color: C.krem, fit: 820, a: ramp(l, at(b, "peneliti", 4), 0.4) });
      t(ctx, "• hasil forensik diumumkan resmi", x + 40, y + 240, 40, { weight: 700, color: C.krem, fit: 820, a: ramp(l, at(b, "forensik", 6.5), 0.4) }); });
  };
  // posisi kasus di dalam balok anak tangga i (k = urutan dari atas)
  const POS = (i, k = 0) => [TX + TW / 6 + i * TW / 3, TY - (i + 1) * SH + 110 + k * 80];
  function catatan(ctx, baris, col, l, t0) { L.kartu(ctx, 130, 130, 1660, 70 + baris.length * 58, col, l, t0, (x, y) =>
    baris.forEach((r, i) => t(ctx, r.s, x + 40, y + 60 + i * 58, 36, { weight: r.tebal ? 800 : 600, color: r.col || C.krem, fit: 1580, a: r.at == null ? 1 : ramp(l, r.at, 0.4) }))); }
  S.b2_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false });
    tangga(ctx, l, tt, {});
    const tP = at(b, "PINTU", 4), tT = at(b, "Toyota", 9), tS = at(b, "Sushi Tei", 10.5), tD = at(b, "dibantah", 14);
    catatan(ctx, [{ s: "PINTU: masih klaim, perusahaan membantah", at: tP + 0.5, col: C.merah, tebal: true },
      { s: "Toyota Indonesia & Sushi Tei: insiden diakui, kebocoran data penting dibantah", at: tT + 1, col: C.kuning, tebal: true }], C.krem2, l, tP);
    const [x0, y0] = POS(0), [x1, y1] = POS(1, 0), [, y2] = POS(1, 1);
    L.kasus(ctx, "PINTU", x0, y0, C.merah, l, tP);
    L.kasus(ctx, "Toyota Indonesia", x1, y1 + 80, C.kuning, l, tT);
    L.kasus(ctx, "Sushi Tei", x1, y2 + 80, C.kuning, l, tS);
  };
  S.b2_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false });
    tangga(ctx, l, tt, {});
    const tB = at(b, "Biznet", 0.5), tL = at(b, "layanannya terhenti", 4), tK = at(b, "kehilangan data", 7), tF = at(b, "Hasil forensiknya", 9);
    catatan(ctx, [{ s: "Biznet Gio: insiden diakui, layanan terhenti", at: tL, col: C.merah, tebal: true },
      { s: "perusahaan sendiri menyebut kemungkinan kehilangan data pelanggan", at: tK }], C.merah, l, tB);
    const [x0, y0] = POS(0), [x1, y1] = POS(1, 0), [, y2] = POS(1, 1), [, y3] = POS(1, 2), [x2, y4] = POS(2, 2);
    ctx.save(); ctx.globalAlpha *= 0.5; L.kasus(ctx, "PINTU", x0, y0, C.merah, 99, 0); L.kasus(ctx, "Toyota Indonesia", x1, y2, C.kuning, 99, 0); L.kasus(ctx, "Sushi Tei", x1, y3, C.kuning, 99, 0); ctx.restore();
    L.kasus(ctx, "Biznet Gio", x1, y1, C.merah, l, tB, { size: 34 });
    L.kasus(ctx, "forensik: menunggu", x2, y4, C.hijau, l, tF, { size: 30 });
    if (l > tF) L.panah(ctx, x1 + 120, y1 - 40, x2 - 150, y4 - 40, C.hijau, ramp(l, tF + 0.3, 0.8), { putus: true, lw: 5 });
  };
  S.b2_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 });
    const tA = at(b, "Semakin besar angka", 6), tL = at(b, "data lama", 12);
    L.judul(ctx, "Pemerasan bekerja lewat rasa takut", l, at(b, "Karena", 2.5), { y: 230, size: 62 });
    const u = eio(clamp((l - tA) / 3)), n = Math.round(lerp(10000, 620000, u)), sz = lerp(70, 170, u);
    t(ctx, L19.fmt(n) + " data", 760, 560, sz, { weight: 900, color: C.merah, align: "center", a: ramp(l, tA, 0.4) });
    // meter tekanan
    const mx = 1460, my = 330, mh = 420; ctx.fillStyle = C.panel; ctx.fillRect(mx, my, 90, mh); ctx.strokeStyle = C.garis; ctx.lineWidth = 2; ctx.strokeRect(mx, my, 90, mh);
    ctx.fillStyle = C.merah; ctx.fillRect(mx + 10, my + mh - 10 - (mh - 20) * u, 70, (mh - 20) * u);
    t(ctx, "tekanan", mx + 45, my + mh + 50, 32, { weight: 700, color: C.krem2, align: "center" }); t(ctx, "untuk membayar", mx + 45, my + mh + 90, 28, { weight: 600, color: C.krem2, align: "center" });
    const st = L19.pop(l, tL); if (st.a > 0) { ctx.save(); ctx.globalAlpha *= st.a; ctx.translate(760, 740); ctx.rotate(-0.06); ctx.scale(lerp(1.5, 1, st.sp), lerp(1.5, 1, st.sp));
      ctx.strokeStyle = C.kuning; ctx.lineWidth = 6; ctx.strokeRect(-330, -60, 660, 110); t(ctx, "bisa saja data lama didaur ulang", 0, 12, 40, { weight: 900, color: C.kuning, align: "center", fit: 620 }); ctx.restore(); }
  };
  S.b2_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 });
    const tS = at(b, "tangkapan layar", 2);
    // ikon tangkapan layar
    const p = L19.pop(l, 0.3); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(380, 520); ctx.rotate(-0.05);
      ctx.fillStyle = "#F4EDE1"; ctx.fillRect(-170, -240, 340, 460); ctx.fillStyle = "#1A1714"; ctx.fillRect(-150, -210, 300, 60);
      t(ctx, "DATA LEAK!!", 0, -168, 34, { weight: 900, color: C.merah, align: "center" });
      for (let i = 0; i < 7; i++) { ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(-150, -120 + i * 42, 300 - (i % 3) * 60, 18); }
      ctx.restore(); }
    t(ctx, "Sebelum ikut menyebarkan, tanyakan:", 700, 270, 48, { weight: 800, color: C.krem, a: ramp(l, at(b, "tanyakan dulu", 3.5), 0.4) });
    [["Baru klaim?", C.merah, "baru klaim"], ["Sudah diakui?", C.kuning, "sudah diakui"], ["Sudah terbukti?", C.hijau, "sudah terbukti"]].forEach(([s, col, ph], i) => {
      L.kartu(ctx, 700, 340 + i * 170, 1000, 140, col, l, at(b, ph, 5 + i * 1.2), (x, y) => { t(ctx, String(i + 1), x + 60, y + 95, 64, { weight: 900, color: col, align: "center" });
        t(ctx, s, x + 130, y + 92, 56, { weight: 800, color: C.krem }); }); });
  };
  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
