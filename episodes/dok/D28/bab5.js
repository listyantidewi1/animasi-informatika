/* D28 bab 5 — Game Es Teh Ngebut: perintah tugas, delapan fitur, pemain otomatis, lalu satu adegan per peserta (rekaman
   gameplay asli di monitor + kartu catatan), dan papan hasil pemain otomatis untuk kelima game. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d28, C = L.C, M = L.M;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  const FITUR = ["layar judul + warung", "antrean pembeli", "pesanan 1 · 2 · 3 + Spasi", "kesabaran + 3 nyawa", "skor + level tiap 5 pembeli", "game over + skor tertinggi", "animasi & efek", "suara Web Audio"];
  S.b5_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tE = at(b, "Es Teh Ngebut", 3), tP = at(b, "Pemain menjaga", 6);
    L.monitor(ctx, 160, 230, 960, (x, y, w, h) => L.layarRek(ctx, "fable", 0.2, l * 0.4, x, y, w, h), { a: ramp(l, tE, 0.5) });
    L.tulis(ctx, "Es Teh Ngebut", 1460, 300, 80, l, tE, { align: "center", color: C.kuning, weight: 900 });
    t(ctx, "game 2D di browser", 1460, 380, 40, { weight: 700, color: C.kapur2, align: "center", kapur: true, a: ramp(l, tE + 0.5, 0.4) });
    L.kertas(ctx, 1220, 470, 480, 330, l, tP, (X, Y, w) => { L.para(ctx, "Jaga gerobak es teh, layani antrean pembeli sebelum kesabaran mereka habis.", 30, 70, 36, w - 60, { weight: 800, color: C.tinta, lh: 1.25 }); }, { rot: 0.02, fill: "#FFF3B0" });
  };
  S.b5_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.judul(ctx, "8 fitur yang diminta", l, 0.2, { y: 180, size: 60 });
    const frasa = ["layar judul", "antrean pembeli", "tiga pilihan minuman", "kesabaran pembeli", "skor dan level", "layar game over", "animasi seperti koin", "suara yang dibuat"];
    FITUR.forEach((s, i) => { const t0 = at(b, frasa[i], 1 + i * 2); const x = 170 + (i % 2) * 820, y = 300 + Math.floor(i / 2) * 140; const p = L.pop(l, t0); if (p.a <= 0) return;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = "rgba(10,22,19,0.7)"; ctx.beginPath(); ctx.roundRect(x, y - 70, 760, 110, 16); ctx.fill(); ctx.restore();
      t(ctx, String(i + 1), x + 50, y + 4, 56, { weight: 900, color: C.kuning, align: "center", kapur: true, a: p.a }); t(ctx, s, x + 110, y, 44, { weight: 800, color: C.kapur, kapur: true, a: p.a, fit: 630 }); });
  };
  S.b5_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tG = at(b, "Semua gambar", 0.5), tB = at(b, "pemain otomatis", 6), t1 = at(b, "membaca pesanan", 9), t2 = at(b, "melayani dengan benar", 10.5), t3 = at(b, "sengaja salah", 12), t4 = at(b, "lalu diam", 13.5);
    L.kertas(ctx, 150, 170, 760, 230, l, tG, (X, Y, w) => { t(ctx, "gambar + suara = kode", 40, 90, 48, { weight: 900, color: C.tinta }); t(ctx, "tanpa unduhan · tanpa paket baru", 40, 160, 34, { weight: 700, color: C.tinta2 }); }, { rot: -0.015 });
    L.monitor(ctx, 1040, 200, 720, (x, y, w, h) => L.layarRek(ctx, "opus", 6, l - tB, x, y, w, h), { a: ramp(l, tB, 0.5) });
    const lang = [["1", "baca pesanan pembeli terdepan", t1, C.kapur], ["2", "tekan 1/2/3, lalu Spasi", t2, C.hijau], ["3", "sengaja salah satu kali", t3, C.merah], ["4", "diam sampai warung tutup", t4, C.kuning]];
    lang.forEach(([n, s, t0, col], i) => { if (l < t0) return; const y = 510 + i * 95, a = ramp(l, t0, 0.4); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(200, y - 16, 32, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      t(ctx, n, 200, y, 36, { weight: 900, color: C.tinta, align: "center", a }); t(ctx, s, 260, y, 42, { weight: 800, color: col, kapur: true, a }); });
    t(ctx, "pemain otomatis", 1400, 690, 36, { weight: 800, color: C.kapur2, align: "center", kapur: true, a: ramp(l, tB + 0.6, 0.4) });
  };
  // adegan per peserta: rekaman + catatan. info: [{s, frasa, col}]
  function adegan(k, info, o = {}) {
    return function (ctx, b, l, tt) {
      L.latar(ctx, tt);
      L.monitor(ctx, 150, 200, 1000, (x, y, w, h) => L.layarRek(ctx, k, o.mulai || 4, l, x, y, w, h, { loop: true }), { a: ramp(l, 0.1, 0.5), k });
      info.forEach((r, i) => { const t0 = at(b, r.frasa, 1 + i * 2.5); if (l < t0) return; const y = 250 + i * 130, a = ramp(l, t0, 0.4);
        L.kertas(ctx, 1260, y - 70, 520, 108, l, t0, (X, Y, w) => { t(ctx, r.s, 26, 70, r.size || 38, { weight: 800, color: r.col || C.tinta, fit: w - 52 }); }, { rot: [-0.015, 0.01, -0.008, 0.015, -0.01][i % 5], aksen: r.col || M[k].col, selotip: false }); });
    };
  }
  K.d28info = K.d28info || {};
  const I = K.d28info;
  I.helium = I.helium || [{ s: "8 menit", frasa: "delapan menit" }, { s: "< 1% kuota mingguan", frasa: "kurang dari satu persen" }, { s: "rapi: gerobak + rumah + papan skor", frasa: "Hasilnya rapi", size: 32 },
    { s: "+ tombol klik (tidak diminta)", frasa: "tombol yang bisa diklik", col: "#B07A00", size: 34 }, { s: "suara belum didengar sendiri", frasa: "belum mendengarkan", col: C.merah, size: 34 }];
  I.opus = I.opus || [{ s: "12,5 menit", frasa: "dua belas setengah menit" }, { s: "$1,72", frasa: "satu koma tujuh dua dolar" }, { s: "tenda merah putih", frasa: "gerobak bertenda" },
    { s: "Enter ditahan 0,8 detik", frasa: "tombol Enter ditahan", col: "#2F8F5B" }, { s: "lupa hapus uji_tmp.mjs", frasa: "file uji sementara", col: C.merah, size: 34 }];
  I.astra = I.astra || [{ s: "25 menit", frasa: "dua puluh lima menit" }, { s: "modal $3 habis", frasa: "modal tiga dolarnya habis", col: C.merah }, { s: "tanpa LAPORAN.md", frasa: "sebelum ia sempat menulis laporan", col: C.merah },
    { s: "paling memukau", frasa: "paling memukau", col: "#2F8F5B" }, { s: "9 file, semua digambar kode", frasa: "sembilan file", size: 34 }];
  I.fable = I.fable || [{ s: "9,3 menit", frasa: "sembilan koma tiga menit" }, { s: "modal habis · $3,31", frasa: "tiga koma tiga satu dolar", col: C.merah }, { s: "tanpa cek & tanpa LAPORAN.md", frasa: "menjalankan pemeriksaan", col: C.merah, size: 32 },
    { s: "game sudah utuh", frasa: "gamenya sudah utuh", col: "#2F8F5B" }, { s: "+ tombol M bisu (tidak diminta)", frasa: "tombol M", col: "#B07A00", size: 32 }];
  I.neon = I.neon || [{ s: "16 menit", frasa: "enam belas menit" }, { s: "±1,6% kuota mingguan", frasa: "satu koma enam persen" }, { s: "cek tangkapan layar sendiri", frasa: "memeriksa tangkapan layar", col: "#2F8F5B", size: 34 },
    { s: "jalan raya + pembeli beragam", frasa: "jalan raya", size: 34 }, { s: "≈ $1,87 harga API", frasa: "harga API", col: "#B07A00" }];
  ["helium", "opus", "astra", "fable", "neon"].forEach((k, i) => { S["b5_" + [4, 5, 6, 7, 8][i]] = function (ctx, b, l, tt) { adegan(k, I[k] || [], { mulai: 4 })(ctx, b, l, tt); }; });
  S.b5_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.judul(ctx, "hasil pemain otomatis", l, 0.2, { y: 170, size: 56 });
    const cek = ["level naik tiap 5", "nyawa berkurang", "rekor tersimpan", "Enter = main lagi"];
    L.URUT.forEach((k, i) => { const x = 440 + i * 280, y = 250; const a = ramp(l, 0.4 + i * 0.25, 0.4); if (a <= 0) return;
      ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#000"; ctx.fillRect(x, y, 256, 144); L.layarRek(ctx, k, 8, l, x, y, 256, 144, { loop: true }); ctx.strokeStyle = M[k].col; ctx.lineWidth = 4; ctx.strokeRect(x, y, 256, 144); ctx.restore();
      t(ctx, M[k].pendek, x + 128, y + 200, 38, { weight: 900, color: M[k].col, align: "center", kapur: true, a });
      cek.forEach((s, j) => { const ok = !(K.d28botGagal && K.d28botGagal[k] && K.d28botGagal[k][j]); L.centang(ctx, x + 128, y + 300 + j * 120, 1.1, ok, l, 1.5 + j * 0.8 + i * 0.1); }); });
    cek.forEach((s, j) => t(ctx, s, 130, 550 + j * 120 + 12, 32, { weight: 800, color: C.kapur, kapur: true, fit: 290, a: ramp(l, 1.5 + j * 0.8, 0.4) }));
  };
  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
