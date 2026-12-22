/* D31 bab 3 — Apa yang bocor: dua tumpukan map BOCOR / TIDAK BOCOR, daftar data yang bocor, brankas vault tetap terkunci,
   diagram enkripsi di perangkat (kunci tidak pernah ke server), email palsu + kode pemulihan baru, hal yang belum diumumkan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d31, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  function duaMap(ctx, l, o = {}) {
    L.map(ctx, 170, 400, 680, 440, { judul: "BOCOR", label: "Data", rot: -0.03, a: o.a1 == null ? 1 : o.a1, buka: o.b1 || 0, isi: o.isi1 });
    L.map(ctx, 1070, 400, 680, 440, { judul: "TIDAK BOCOR", label: "Data", rot: 0.03, a: o.a2 == null ? 1 : o.a2, buka: o.b2 || 0, isi: o.isi2 });
  }
  S.b3_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.judul(ctx, "Data apa saja yang berhasil diambil?", l, 0.2, { y: 220, size: 60 });
    duaMap(ctx, l, { a1: ramp(l, 0.4, 0.4), a2: ramp(l, 0.8, 0.4) });
  };
  const BOCOR = ["nama dan alamat email", "ID akun", "data verifikasi login", "kunci publik", "sebagian token pemulihan akun", "metadata file", "kode sumber repository privat"];
  S.b3_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "Amerika Serikat.", 6), tI = at(b, "Isinya antara lain", 8);
    const ts = [at(b, "nama,", 10), at(b, "ID akun,", 12), at(b, "data verifikasi", 13), at(b, "kunci publik,", 15), at(b, "sebagian token", 16), at(b, "metadata file,", 19), at(b, "kode sumber", 20)];
    L.map(ctx, 130, 220, 1000, 640, { label: "BOCOR", rot: -0.015, buka: eio(clamp((l - tI + 0.6) / 0.6)), isi: (x, y, w) => {
      t(ctx, "sebagian pengguna di Amerika Serikat", 40, 80, 36, { weight: 800, color: C.merah, a: ramp(l, tA - 0.6, 0.4) });
      BOCOR.forEach((s, i) => { const a = ramp(l, ts[i], 0.3); t(ctx, "• " + s, 40, 150 + i * 62, 36, { weight: 700, a }); }); } });
    L.kartu(ctx, 1220, 260, 560, 300, C.biru, l, tI + 1, (x, y, w) => { t(ctx, "data verifikasi login", 40, 70, 30, { weight: 800 });
      t(ctx, "(SRP verifier)", 40, 116, 28, { mono: true, weight: 600, color: C.tinta2 }); L.para(ctx, "dipakai untuk memeriksa login, bukan kata sandi itu sendiri", 40, 180, 28, w - 80, { weight: 600, color: C.tinta2 }); }, { rot: 0.02 });
    L.sumber(ctx, "1Password, laporan akar masalah (17 Des 2026)", ramp(l, 0.5, 0.5));
  };
  S.b3_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tV = at(b, "vault terenkripsi,", 4), tK = at(b, "Kanada dan Eropa", 13), tA = at(b, "aplikasi 1Password", 18);
    L.map(ctx, 790, 220, 1000, 640, { label: "TIDAK BOCOR", rot: 0.015, buka: 1, isi: (x, y, w) => {
      L.butir(ctx, [{ s: "vault terenkripsi (tempat kata sandi)", tanda: "✓", at: tV, col: C.hijau }, { s: "pengguna di Kanada dan Eropa", tanda: "✓", at: tK, col: C.hijau }, { s: "aplikasi 1Password tidak diubah", tanda: "✓", at: tA, col: C.hijau }], 40, 110, w - 80, l, { size: 38, lh: 120 }); } });
    const u = ramp(l, tV - 0.6, 0.6); ctx.save(); ctx.globalAlpha *= u; L.ikon(ctx, "brankas", 420, 470, 2.6, "#4A5560"); L.ikon(ctx, "gembok", 420, 690, 1.6, C.hijau2); ctx.restore();
    t(ctx, "vault", 420, 820, 44, { weight: 900, color: C.krem, align: "center", a: u });
    L.cap(ctx, "TERKUNCI", 420, 260, C.hijau, l, tV + 0.6, { size: 50 });
  };
  S.b3_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "perangkat pengguna,", 6), tK = at(b, "tidak pernah dikirim", 11), tS = at(b, "isi vault di server", 16), tA = at(b, "data acak", 20);
    L.laptop(ctx, 400, 440, 0.8, { label: "perangkat pengguna", a: ramp(l, tP - 0.8, 0.4), layar: (x, y, w, h) => { ctx.fillStyle = "#1E2A30"; ctx.fillRect(x, y, w, h); L.ikon(ctx, "kunci", x + w / 2 - 10, y + h / 2, 2.2, C.kuning); } });
    L.panah(ctx, 680, 400, 1180, 400, C.krem, ramp(l, tP + 0.5, 0.6), { lw: 8, kepala: 28 });
    t(ctx, "isi vault dienkripsi di sini", 930, 360, 30, { weight: 700, color: C.krem, align: "center", a: ramp(l, tP + 0.5, 0.5) });
    // server dengan data acak
    ctx.save(); ctx.globalAlpha *= ramp(l, tP + 0.8, 0.4); ctx.translate(1500, 420);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = "#3B3F45"; ctx.fillRect(-120, -160 + i * 80, 240, 70); }
    ctx.restore();
    const acak = "x9#Q&Lr2!p@Z7m$K"; L.kertas(ctx, 1290, 740 - 40, 420, 110, l, tS, () => { t(ctx, acak.slice(0, 8 + Math.floor(tt * 6) % 8), 30, 70, 40, { mono: true, weight: 800, color: C.tinta2 }); }, { rot: 0.02 });
    t(ctx, "server", 1500, 690 - 30, 32, { weight: 800, color: C.krem, align: "center", a: ramp(l, tP + 0.8, 0.4) });
    // kunci tidak pernah dikirim: panah putus dicoret
    const k = ramp(l, tK - 0.3, 0.5); if (k > 0) { ctx.save(); ctx.globalAlpha *= k; L.panah(ctx, 680, 560, 1180, 560, C.kuning, 1, { lw: 6, putus: true }); L.ikon(ctx, "kunci", 930, 560, 1.2, C.kuning);
      ctx.strokeStyle = C.merah2; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(880, 510); ctx.lineTo(980, 610); ctx.moveTo(980, 510); ctx.lineTo(880, 610); ctx.stroke(); ctx.restore(); }
    t(ctx, "kunci tidak pernah dikirim ke server", 930, 670, 30, { weight: 800, color: C.kuning, align: "center", a: k });
    L.lencana(ctx, "TIDAK BISA DIBACA", 1500, 160, C.hijau, l, tA, { size: 36 });
  };
  S.b3_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tE = at(b, "email palsu", 10), tP = at(b, "memperpanjang kode", 18), tE6 = at(b, "enam angka", 22), tS = at(b, "sepuluh karakter", 24);
    L.kertas(ctx, 140, 190, 820, 560, l, tE - 1, (x, y, w) => { t(ctx, "Dari: 1Password (?)", 40, 70, 30, { mono: true, weight: 700, color: C.tinta2 }); t(ctx, "Subjek: Segera verifikasi akun Anda", 40, 116, 30, { mono: true, weight: 700, color: C.tinta2, fit: w - 80 });
      ctx.fillStyle = C.garis; ctx.fillRect(40, 140, w - 80, 2);
      L.para(ctx, "Akun Anda terdampak insiden. Klik tautan di bawah dan masukkan kode pemulihan Anda.", 40, 210, 34, w - 80, { weight: 600 });
      ctx.fillStyle = C.biru; ctx.fillRect(40, 380, 320, 70); t(ctx, "Verifikasi", 200, 428, 32, { weight: 800, color: "#fff", align: "center" }); }, { rot: -0.02, garis: false });
    L.cap(ctx, "WASPADA", 760, 680, C.merah, l, tE + 0.5, { size: 50 });
    L.kertas(ctx, 1060, 230, 720, 480, l, tP - 0.3, (x, y, w) => { t(ctx, "KODE PEMULIHAN AKUN", 40, 70, 28, { mono: true, weight: 800, color: C.tinta2, ls: 2 });
      t(ctx, "dulu", 40, 150, 30, { weight: 700, color: C.tinta2 }); t(ctx, "4 8 2 9 1 7", 40, 220, 56, { mono: true, weight: 900, color: C.tinta2, a: ramp(l, tE6 - 0.5, 0.4) });
      t(ctx, "sekarang", 40, 320, 30, { weight: 700, color: C.hijau, a: ramp(l, tS - 0.5, 0.4) }); t(ctx, "K7Q2M9XA4P", 40, 400, 64, { mono: true, weight: 900, color: C.hijau, a: ramp(l, tS - 0.2, 0.4) });
      t(ctx, "(contoh)", w - 40, 400, 24, { weight: 600, color: C.tinta2, align: "right", a: ramp(l, tS, 0.4) }); }, { rot: 0.015, klip: true });
  };
  S.b3_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tJ = at(b, "jumlah pengguna", 5), tP = at(b, "siapa pelakunya.", 10), tC = at(b, "CrowdStrike.", 15);
    L.kertas(ctx, 300, 180, 1320, 640, l, 0.2, (x, y, w) => { t(ctx, "SAMPAI VIDEO INI DIBUAT", 50, 80, 30, { mono: true, weight: 800, color: C.tinta2, ls: 2 });
      const R = [["Jumlah pengguna terdampak", "belum diumumkan", tJ], ["Pelaku", "belum disebut", tP], ["Hasil penyelidikan", "diperiksa ulang CrowdStrike", tC]];
      R.forEach(([k, v, t0], i) => { const a = ramp(l, t0, 0.4), yy = 200 + i * 150; t(ctx, k, 50, yy, 44, { weight: 800, a }); t(ctx, v, 50, yy + 56, 34, { weight: 600, color: C.merah, a });
        L.cap(ctx, "?", 1180, yy + 10, C.merah, l, t0 + 0.3, { size: 50, rot: 0.1 }); }); }, { rot: -0.01, klip: true });
  };
  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
