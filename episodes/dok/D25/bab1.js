/* D25 bab 1 — Kalender Desember yang padat: kalender di kiri terisi satu per satu (4, 11, 14, 15, 22 Des), kartu kasus di kanan
   memisahkan klaim pelaku dan pernyataan korban; lalu grafik bulanan ransomware.live 2026 dan kasus sebelumnya. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d25, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  const KX = 120, KY = 190, KW = 760, KH = 650, PX = 950, PW = 850;
  // tanda kalender kumulatif: hari -> [warna, label, id beat munculnya]
  const TANDA = [[4, C.merah, "Everest", "b1_2"], [11, C.kuning, "Sushi Tei", "b1_4"], [14, C.merah, "Biznet", "b1_5"], [15, C.merah, "Sanguis", "b1_6"], [22, C.kuning, "tenggat", "b1_6"]];
  const URUT = ["b1_1", "b1_2", "b1_3", "b1_4", "b1_5", "b1_6"];
  function kal(ctx, b, l, tt, o = {}) {
    const ib = URUT.indexOf(b.id), tanda = {};
    TANDA.forEach(([d, col, s, id]) => { const k = URUT.indexOf(id); if (k > ib) return;
      tanda[d] = { col, label: s, at: k < ib ? -1 : (o.at && o.at[d] != null ? o.at[d] : 0.5) }; });
    L.kalender(ctx, KX, KY, KW, KH, l, tt, { tanda, a: o.a == null ? 1 : o.a });
  }
  // kartu kasus kanan: jenis (KLAIM/PENGAKUAN) + judul + baris
  function kasus(ctx, jenis, col, judul, baris, l, t0, o = {}) {
    const y = o.y || 190, h = o.h || 140 + baris.length * 66;
    L.kartu(ctx, PX, y, PW, h, col, l, t0, (x, y) => {
      L.lencana(ctx, jenis, x + 40 + jenis.length * 13, y + 52, col, 99, 0, { size: 28, rot: 0 });
      t(ctx, judul, x + 40, y + 130, 46, { weight: 800, color: C.krem, fit: PW - 70 });
      baris.forEach((r, i) => { const ra = r.at == null ? 1 : ramp(l, r.at, 0.4); t(ctx, r.s, x + 40, y + 200 + i * 66, r.size || 34, { weight: r.tebal ? 800 : 600, color: r.col || C.krem2, fit: PW - 70, a: ra }); }); });
  }
  S.b1_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false });
    kal(ctx, b, l, tt, { a: ramp(l, at(b, "kalender", 5), 0.6) });
    L.judul(ctx, "Biznet Gio Cloud", l, at(b, "Biznet", 0.8), { x: PX, y: 330, size: 74, kecil: "KEJADIAN 14 DESEMBER MENIMPA" });
    L.kartu(ctx, PX, 470, PW, 250, C.toska, l, at(b, "hanya dari", 8), (x, y) => {
      t(ctx, "Aturan kalender ini:", x + 40, y + 70, 34, { mono: true, weight: 700, color: C.toska });
      t(ctx, "✓ pernyataan resmi", x + 40, y + 140, 42, { weight: 800, color: C.krem });
      t(ctx, "✓ media arus utama", x + 40, y + 205, 42, { weight: 800, color: C.krem }); });
  };
  S.b1_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false });
    kal(ctx, b, l, tt, { at: { 4: at(b, "empat Desember", 1) } });
    kasus(ctx, "KLAIM PELAKU", C.merah, "Kelompok ransomware Everest", [
      { s: "mengaku mencuri ±1,8 TB data internal", at: at(b, "satu koma delapan", 7), tebal: true, col: C.krem },
      { s: "Toyota Motor Manufacturing Indonesia", at: at(b, "Toyota", 9) },
      { s: "disiarkan akun pemantau FalconFeeds", at: at(b, "FalconFeeds", 3), size: 28 }], l, at(b, "klaim kelompok", 4));
    L.sumber(ctx, "FalconFeeds, 4 Des 2026", ramp(l, at(b, "FalconFeeds", 3), 0.5));
  };
  S.b1_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false });
    kal(ctx, b, l, tt);
    kasus(ctx, "PENGAKUAN KORBAN", C.kuning, "Toyota Indonesia (TMMIN)", [
      { s: "✓ mengakui ada akses ilegal", at: at(b, "mengakui", 1.5), col: C.krem, tebal: true },
      { s: "serangan “dilokalisasi dan dicegah”", at: at(b, "dilokalisasi", 4.5) },
      { s: "data penting & data konsumen: tidak bocor", at: at(b, "tidak ada data", 6.5) },
      { s: "(menurut perusahaan)", at: at(b, "terutama", 8), size: 28 }], l, 0.3);
    L.sumber(ctx, "Jawa Pos, 7 Des 2026", ramp(l, 1, 0.5));
  };
  S.b1_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false });
    kal(ctx, b, l, tt, { at: { 11: at(b, "sebelas Desember", 1) } });
    kasus(ctx, "PENGAKUAN KORBAN", C.kuning, "Grup Sushi Tei", [
      { s: "upaya akses tidak sah ke sistem keanggotaan", at: at(b, "upaya akses", 3.5), col: C.krem, tebal: true },
      { s: "penukaran poin dihentikan sementara", at: at(b, "Penukaran poin", 7) },
      { s: "pelanggan diminta waspada pesan mencurigakan", at: at(b, "waspada", 9.5) }], l, at(b, "grup Sushi Tei", 2));
    L.sumber(ctx, "pengumuman resmi Sushi Tei, Desember 2026", ramp(l, at(b, "grup Sushi Tei", 2), 0.5));
  };
  S.b1_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false });
    kal(ctx, b, l, tt, { at: { 14: at(b, "empat belas", 1) } });
    const RANTAI = [["Object Storage", "Object Storage"], ["GIO Enterprise Cloud", "GIO Enterprise"], ["2 klaster NEO Lite", "NEO Lite"], ["manajemen server", "manajemen server"], ["backup internal", "infrastruktur backup"]];
    L.judul(ctx, "Biznet Gio · 14 Desember", l, at(b, "giliran", 2), { x: PX, y: 250, size: 52 });
    RANTAI.forEach(([s, ph], i) => { const t0 = at(b, ph, 4 + i * 1.6), p = L19.pop(l, t0); if (p.a <= 0) return; const y = 310 + i * 106, last = i === RANTAI.length - 1;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.translate((1 - p.sp) * 30, 0);
      ctx.fillStyle = last ? D.hexA(C.merah, 0.25) : C.panel; ctx.fillRect(PX, y, PW, 84); ctx.strokeStyle = last ? C.merah : C.garis; ctx.lineWidth = last ? 4 : 2; ctx.strokeRect(PX, y, PW, 84);
      L.gembok(ctx, PX + 54, y + 44, 0.5, C.merah);
      t(ctx, s, PX + 110, y + 56, 40, { weight: 800, color: last ? C.merah : C.krem, fit: PW - 140 });
      if (i) { ctx.fillStyle = C.merah; ctx.beginPath(); ctx.moveTo(PX + PW - 60, y - 20); ctx.lineTo(PX + PW - 44, y - 2); ctx.lineTo(PX + PW - 28, y - 20); ctx.closePath(); ctx.fill(); }
      ctx.restore(); });
    L.sumber(ctx, "pernyataan resmi Biznet Gio; Katadata, 15 Des 2026", ramp(l, 2, 0.5));
  };
  S.b1_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false });
    const tB = at(b, "Keesokan harinya", 14);
    kal(ctx, b, l, tt, { at: { 15: at(b, "lima belas", 1.5), 22: at(b, "dua puluh dua", 11) } });
    kasus(ctx, "KLAIM PELAKU", C.merah, "Kelompok baru: Sanguis", [
      { s: "±620 ribu data operasional exchange kripto PINTU", at: at(b, "enam ratus", 5), col: C.krem, tebal: true },
      { s: "tenggat publikasi: 22 Desember", at: at(b, "tenggat", 10), col: C.kuning }], l, at(b, "Sanguis", 3), { h: 330 });
    kasus(ctx, "BANTAHAN · 16 DES", C.hijau, "PINTU membantah", [
      { s: "data yang beredar bukan data pengguna", at: tB + 2.5 }], l, tB, { y: 560, h: 270 });
    L.sumber(ctx, "klaim di situs bocoran 15 Des; pernyataan PINTU 16 Des 2026", ramp(l, at(b, "Sanguis", 3), 0.5));
  };
  S.b1_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.15 });
    const t68 = at(b, "enam puluh delapan", 5), tN = at(b, "November", 11);
    L.judul(ctx, L19.fmt(Math.round(68 * eout(clamp((l - t68) / 1.5)))) + " organisasi Indonesia", l, at(b, "ransomware.live", 3), { y: 250, size: 70, kecil: "DI SITUS BOCORAN RANSOMWARE SEPANJANG 2026" });
    const V = [4, 4, 2, 10, 3, 5, 6, 8, 5, 7, 10, 4], LB = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des*"];
    L.batang(ctx, 160, 360, 1600, 400, V, LB, l, t68 - 0.5, { hl: l > tN ? [10] : [], max: 11 });
    t(ctx, "*Desember: sampai 17 Des", 1760, 880, 26, { weight: 600, color: C.krem2, align: "right", a: ramp(l, t68 + 1, 0.5) });
    L.sumber(ctx, "ransomware.live, data per 17 Des 2026", ramp(l, at(b, "ransomware.live", 3), 0.5));
  };
  S.b1_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.15 });
    L.judul(ctx, "Sebelum Desember", l, 0.3, { y: 230, size: 64 });
    const K3 = [["FEBRUARI", "Bank Jambi", "±Rp144,8 miliar dana nasabah", "6.609 nasabah", at(b, "Bank Jambi", 1.5), C.merah],
      ["OKTOBER", "Fore Coffee", "±5,7 juta akun pelanggan", "", at(b, "Fore", 10), C.kuning],
      ["NOVEMBER", "Mekari", "insiden keamanan siber", "", at(b, "Mekari", 17), C.kuning]];
    K3.forEach(([bl, nm, s1, s2, t0, col], i) => L.kartu(ctx, 130 + i * 565, 330, 525, 420, col, l, t0, (x, y) => {
      t(ctx, bl, x + 40, y + 70, 30, { mono: true, weight: 700, color: col, ls: 2 });
      t(ctx, nm, x + 40, y + 160, 58, { weight: 900, color: C.krem, fit: 450 });
      t(ctx, s1, x + 40, y + 260, 34, { weight: 700, color: C.krem, fit: 450 });
      t(ctx, s2, x + 40, y + 320, 30, { weight: 600, color: C.krem2, fit: 450 }); }));
    L.sumber(ctx, "pernyataan resmi & media nasional, Feb–Nov 2026", ramp(l, 1, 0.5));
  };
  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
