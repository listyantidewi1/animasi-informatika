/* D25 bab 7 — Yang bisa kita lakukan mulai hari ini: papan daftar periksa untuk pengguna biasa, lalu untuk developer/admin,
   PDF + skrip GitHub, kembali ke kalimat pembuka dengan pertanyaan baru, dan penutup keterbukaan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d25, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  const REPO = "github.com/listyantidewi1/animasi-informatika";
  const PATH = "bahan-tutorial/backup-append-only";
  function papan(ctx, judul, col, items, l, t0) {
    L.kartu(ctx, 130, 150, 1660, 720, col, l, t0, (x, y) => {
      t(ctx, judul, x + 50, y + 80, 40, { mono: true, weight: 700, color: col, ls: 2 });
      items.forEach((it, i) => { const p = L19.pop(l, it.at); if (p.a <= 0) return; const yy = y + 190 + i * (it.lh || 140); ctx.save(); ctx.globalAlpha *= p.a;
        ctx.strokeStyle = C.krem2; ctx.lineWidth = 4; ctx.strokeRect(x + 50, yy - 48, 60, 60);
        const c = ramp(l, it.at + 0.6, 0.3); if (c > 0) { ctx.strokeStyle = C.hijau; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + 60, yy - 20); ctx.lineTo(x + 76, yy - 2); ctx.lineTo(x + 76 + 26 * c, yy - 2 - 40 * c); ctx.stroke(); }
        t(ctx, it.s, x + 140, yy, it.size || 50, { weight: 800, color: C.krem, fit: 1440 });
        if (it.ket) t(ctx, it.ket, x + 140, yy + 50, 32, { weight: 600, color: C.krem2, fit: 1440 }); ctx.restore(); }); });
  }
  S.b7_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.15 });
    papan(ctx, "PENGGUNA BIASA", C.toska, [{ s: "Aktifkan verifikasi dua langkah", ket: "email, akun bank, media sosial", at: at(b, "Pertama", 8) }], l, at(b, "pengguna biasa", 5));
  };
  S.b7_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.15 });
    papan(ctx, "PENGGUNA BIASA", C.toska, [{ s: "Aktifkan verifikasi dua langkah", ket: "email, akun bank, media sosial", at: -1 },
      { s: "Ganti password yang dipakai di banyak tempat", ket: "apalagi bila layanannya baru mengumumkan insiden", at: at(b, "Kedua", 0.4) },
      { s: "Waspadai pesan atas nama perusahaan korban", ket: "jangan pernah memberikan kode OTP", at: at(b, "Ketiga", 9) }], l, -1);
  };
  S.b7_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.15 });
    papan(ctx, "DEVELOPER & ADMIN SERVER", C.kuning, [{ s: "Perbarui PHP dan software lain", ket: "pakai versi yang masih menerima tambalan keamanan", at: at(b, "perbarui", 3) }], l, 0.3);
    L.kalender(ctx, 1180, 420, 520, 430, l, tt, { tanda: { 31: { col: C.merah, at: at(b, "tiga puluh satu", 10), label: "PHP 8.2" } }, a: ramp(l, at(b, "Sebagai pengingat", 8), 0.5) });
    L.lencana(ctx, "PHP 8.2: tambalan keamanan berakhir", 620, 600, C.merah, l, at(b, "PHP 8.2", 9), { size: 34 });
  };
  S.b7_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.15 });
    papan(ctx, "DEVELOPER & ADMIN SERVER", C.kuning, [{ s: "Perbarui PHP dan software lain", at: -1, size: 40, lh: 110 },
      { s: "Verifikasi dua langkah untuk semua akun admin", at: at(b, "Pasang", 0.4), size: 40, lh: 110 },
      { s: "Pisahkan akun backup dari akun server", at: at(b, "pisahkan", 4), size: 40, lh: 110 },
      { s: "Satu salinan tidak bisa dihapus, di tempat lain", at: at(b, "buat satu salinan", 6.5), size: 40, lh: 110 },
      { s: "Jadwalkan uji pemulihan, misalnya sebulan sekali", at: at(b, "jadwalkan", 9.5), size: 40, lh: 110 }], l, -1);
  };
  S.b7_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.25 });
    const tP = at(b, "PDF", 2), tG = at(b, "GitHub", 5);
    L.kartu(ctx, 130, 220, 760, 560, C.toska, l, tP, (x, y) => {
      ctx.fillStyle = "#F4EDE1"; ctx.fillRect(x + 260, y + 60, 240, 320); ctx.fillStyle = C.merah; ctx.fillRect(x + 260, y + 60, 240, 56);
      t(ctx, "PDF", x + 380, y + 100, 34, { weight: 900, color: "#FFF6EA", align: "center" });
      for (let i = 0; i < 6; i++) { ctx.strokeStyle = "#6B6157"; ctx.lineWidth = 3; ctx.strokeRect(x + 285, y + 145 + i * 38, 20, 20); ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(x + 320, y + 150 + i * 38, 150 - (i % 3) * 30, 12); }
      t(ctx, "Daftar periksa backup", x + 380, y + 450, 40, { weight: 800, color: C.krem, align: "center" });
      t(ctx, "gratis", x + 380, y + 500, 32, { weight: 600, color: C.toska, align: "center" }); });
    L.kartu(ctx, 950, 220, 840, 560, C.kuning, l, tG, (x, y) => {
      t(ctx, "Skrip percobaan", x + 40, y + 80, 40, { weight: 800, color: C.krem });
      t(ctx, REPO, x + 40, y + 170, 30, { mono: true, weight: 700, color: C.kuning, fit: 760 });
      t(ctx, "→ " + PATH, x + 40, y + 220, 30, { mono: true, weight: 700, color: C.kuning, fit: 760 });
      ["siapkan.sh   (toko + gudang)", "uji.sh       (backup, forget, ransom, restore)", "ransomware_tiruan.sh (aman)", "README.md"].forEach((s, i) => t(ctx, s, x + 40, y + 320 + i * 50, 26, { mono: true, weight: 500, color: C.krem2, fit: 760 })); });
    t(ctx, "Alamat lengkap ada di deskripsi.", 960, 860, 38, { weight: 700, color: C.krem2, align: "center", a: ramp(l, at(b, "deskripsi", 8), 0.5) });
  };
  S.b7_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.1 });
    const tQ = at(b, "Pertanyaan berikutnya", 5), tH = at(b, "dihapus oleh orang", 9), tJ = at(b, "Kalau jawabannya bisa", 13);
    const a1 = 1 - ramp(l, tQ, 0.5);
    ctx.save(); ctx.globalAlpha *= a1;
    L.kardus(ctx, 960, 760, 1.8, tt, { label: "BACKUP", centang: 1, glow: C.hijau });
    t(ctx, "“Tenang saja, datanya sudah di-backup.”", 960, 330, 62, { weight: 800, color: C.krem, align: "center", fit: 1640 });
    ctx.restore();
    const a2 = ramp(l, tQ, 0.5); if (a2 > 0) { ctx.save(); ctx.globalAlpha *= a2;
      t(ctx, "Pertanyaan berikutnya:", 960, 260, 44, { weight: 700, color: C.krem2, align: "center" });
      t(ctx, "Bisakah backup itu dihapus oleh orang", 960, 380, 62, { weight: 900, color: C.kuning, align: "center", fit: 1700 });
      t(ctx, "yang berhasil masuk ke server kita?", 960, 460, 62, { weight: 900, color: C.kuning, align: "center", fit: 1700 });
      L.kardus(ctx, 960, 880, 1.5, tt, { label: "BACKUP", kunci: ramp(l, tH, 0.5) * 0.6 });
      ctx.restore(); }
    L.lencana(ctx, "Kalau bisa: pekerjaan backup belum selesai", 960, 585, C.merah, l, tJ, { size: 40, rot: 0 });
  };
  S.b7_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.35 });
    const tK = at(b, "Kalau tempat kerjamu", 9), tT = at(b, "Tonton juga", 17);
    L.kartu(ctx, 260, 170, 1400, 230, C.krem2, l, 0.4, (x, y) => {
      t(ctx, "Keterbukaan", x + 40, y + 66, 30, { mono: true, weight: 700, color: C.krem2 });
      t(ctx, "Riset, pengujian, dan animasi dibantu Claude.", x + 40, y + 130, 40, { weight: 700, color: C.krem, fit: 1320 });
      t(ctx, "Narasi memakai suara sintetis ElevenLabs.", x + 40, y + 190, 40, { weight: 700, color: C.krem, fit: 1320 }); });
    L.kartu(ctx, 260, 440, 1400, 170, C.toska, l, tK, (x, y) => {
      t(ctx, "Pernah kena ransomware, atau punya cara backup sendiri?", x + 40, y + 70, 40, { weight: 800, color: C.krem, fit: 1320 });
      t(ctx, "Ceritakan di kolom komentar.", x + 40, y + 130, 36, { weight: 600, color: C.toska }); });
    L.kartu(ctx, 260, 650, 1400, 170, C.kuning, l, tT, (x, y) => {
      t(ctx, "Tonton juga:", x + 40, y + 70, 32, { weight: 600, color: C.krem2 });
      t(ctx, "Celah keamanan PHP bocor lagi, dan kini AI ikut memburunya", x + 40, y + 130, 40, { weight: 800, color: C.kuning, fit: 1320 }); });
  };
  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
