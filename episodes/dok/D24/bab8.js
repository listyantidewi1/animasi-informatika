/* D24 bab 8 — Catatan Bu Dewi (kotak dialog RPG dengan kata-kata Bu Dewi sendiri), kode di GitHub, keterbukaan, layar akhir 20 detik
   (separuh bawah dikosongkan untuk elemen layar akhir YouTube). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d24, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, SX = L.SISI.x;
  const S = {};
  const pop = (l, t0) => L19.pop(l, t0, 0.4);
  const ikonDewi = (ctx, x, y, s, a = 1) => { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = "#5B3C86"; ctx.fillRect(-46, -60, 92, 30); ctx.fillRect(-52, -40, 104, 70); // kerudung
    ctx.fillStyle = "#F2C9A0"; ctx.fillRect(-30, -34, 60, 52); ctx.fillStyle = C.gelap; ctx.fillRect(-18, -16, 10, 10); ctx.fillRect(8, -16, 10, 10); ctx.fillRect(-10, 6, 20, 5);
    ctx.fillStyle = C.toska; ctx.fillRect(-56, 30, 112, 70); ctx.fillStyle = C.krem; ctx.fillRect(-8, 30, 16, 30); ctx.restore(); };
  const kutipan = (ctx, s, l, t0, y, o = {}) => L.dialog(ctx, "BU DEWI", s, l, t0, Object.assign({ x: 380, y, w: 1400, h: 200, size: 42, cps: 40, col: C.emas }, o));

  S.b8_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.55 });
    const p = pop(l, 0.3); ctx.save(); ctx.globalAlpha *= p.a; L.px(ctx, "CATATAN", 960, 250, 18, C.emas, { align: "center" }); L.px(ctx, "BU DEWI", 960, 420, 18, C.krem, { align: "center" }); ctx.restore();
    ikonDewi(ctx, 960, 660, 2, ramp(l, 1, 0.4));
    t(ctx, "yang mengarahkan game ini sejak awal", 960, 960, 40, { weight: 700, align: "center", color: C.krem2, a: ramp(l, at(b, "mengarahkan", 4), 0.4) });
  };
  S.b8_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.6 }); ikonDewi(ctx, 220, 420, 2, 1);
    L.chip(ctx, "PILIHAN KONSEP: KURIR SENJA", 380, 160, C.emas, l, 0.3, { cell: 5 });
    kutipan(ctx, "\u201CSaya lebih suka Kurir Senja karena visualnya 3D. Orang akan lebih tertarik dengan visual yang bagus.\u201D", l, 0.6, 300);
    kutipan(ctx, "\u201CSebaiknya kita buat jauh lebih realistis, gameplay yang jauh lebih menantang, dan physics game yang presisi.\u201D", l, at(b, "Ia juga meminta", 8.5), 620);
  };
  S.b8_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.6 }); ikonDewi(ctx, 220, 420, 2, 1);
    const Q = [["\u201CMotornya tidak bisa mundur ya?\u201D", at(b, "Motornya tidak", 4.5), "MUNDUR DENGAN KAKI"], ["\u201CPertokoan di game ini tutup semua.\u201D", at(b, "Pertokoannya", 10.5), "SEMUA RUKO BUKA"], ["\u201CMisalnya orderan nasi goreng, harus di toko/resto nasi goreng juga. Bukan titik random.\u201D", at(b, "pesanan nasi goreng", 13.5), "7 TOKO PESANAN"]];
    L.chip(ctx, "PERTANYAAN YANG MENGUBAH GAME", 380, 150, C.emas, l, 0.3, { cell: 5 });
    Q.forEach(([s, ti, hasil], i) => { const y = 270 + i * 230; kutipan(ctx, s, l, ti, y, { h: 170, size: 36, w: 800 });
      if (l > ti + 2.2) L.capaian(ctx, hasil, "", l, ti + 2.2, { dur: 30, x: 1230, y: y + 10, w: 560, kepala: "FITUR BARU!" }); });
  };
  S.b8_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.6 }); ikonDewi(ctx, 960, 330, 2.4, 1);
    kutipan(ctx, "\u201CTidak masalah jika tidak semuanya kode. Kita dukung human-to-AI collaborations.\u201D", l, at(b, "tidak masalah", 4), 560, { x: 260, w: 1400, h: 220, size: 46 });
    L.chip(ctx, "MANUSIA + AI", 960, 860, C.emas, l, at(b, "kolaborasi", 8), { align: "center", cell: 6, isi: true });
  };
  S.b8_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: "KOTA SENJA" });
    const tT = at(b, "Tutorial", 7.5);
    L.panelPop(ctx, SX - 10, 190, 560, 360, l, 0.6, { col: C.hijau, judul: "KODE LENGKAP" }, (x, y) => { t(ctx, "github.com/listyantidewi1/", x + 30, y + 90, 28, { weight: 700, mono: true, color: C.hijau });
      t(ctx, "animasi-informatika", x + 30, y + 140, 28, { weight: 700, mono: true, color: C.hijau }); t(ctx, "/tree/main/bahan-tutorial/", x + 30, y + 190, 28, { weight: 700, mono: true, color: C.krem2 });
      t(ctx, "kurir-senja", x + 30, y + 250, 44, { weight: 800, mono: true, color: C.emas }); t(ctx, "alamat juga ada di deskripsi", x + 30, y + 320, 28, { weight: 700, color: C.krem2 }); });
    L.panelPop(ctx, SX - 10, 610, 560, 210, l, tT, { col: C.emas, judul: "SEGERA" }, (x, y) => { t(ctx, "Tutorial dari folder kosong,", x + 30, y + 90, 34, { weight: 800 }); t(ctx, "langkah demi langkah", x + 30, y + 145, 34, { weight: 800, color: C.emas }); });
  };
  S.b8_6 = function (ctx, b, l, tt) {
    const sEnd = b.audio ? (b.speech - b.start) + b.audio : b.dur - 20, akhir = l > sEnd + 0.5;
    L.latar(ctx, tt, { gelap: akhir ? 0.35 : 0.55 });
    if (!akhir) {
      L.panelPop(ctx, 260, 180, 1400, 360, l, 0.3, { col: C.krem2, judul: "KETERBUKAAN" }, (x, y) => {
        [["kode game", "robot"], ["audit", "kertas"], ["animasi video", "bintang"]].forEach(([s, ik], i) => { const ti = at(b, ["mulai dari kode", "audit", "animasinya"][i], 3 + i); L.ikon(ctx, ik, x + 110 + i * 440, y + 120, 8, C.toska, C.gelap, { a: ramp(l, ti, 0.3) });
          t(ctx, s, x + 170 + i * 440, y + 136, 38, { weight: 800, a: ramp(l, ti, 0.3) }); });
        t(ctx, "dibuat dengan bantuan Claude", x + 700, y + 240, 44, { weight: 800, align: "center", color: C.toska }); t(ctx, "narasi memakai suara sintetis", x + 700, y + 300, 36, { weight: 700, align: "center", color: C.krem2, a: ramp(l, at(b, "suara sintetis", 8), 0.3) }); });
      L.dialog(ctx, "MAS ADIT", "Punya ide fitur untuk Kota Senja? Tulis di kolom komentar!", l, at(b, "Kalau kamu punya", 10), { x: 260, y: 640, w: 1400, h: 200, size: 44, col: C.jingga });
      return;
    }
    // layar akhir: separuh bawah dikosongkan untuk elemen layar akhir YouTube
    const u = l - sEnd - 0.5; L.px(ctx, "TERIMA KASIH", 960, 120, 14, C.emas, { align: "center", a: ramp(u, 0, 0.5) }); L.px(ctx, "SUDAH BERMAIN", 960, 250, 9, C.krem, { align: "center", a: ramp(u, 0.3, 0.5) });
    const x = ((u * 160) % 2400) - 240; L.motorSamping(ctx, x, 520, 0.9, tt);
    t(ctx, "Kurir Senja · I Teach Software Engineering", 960, 420, 34, { weight: 700, align: "center", color: C.krem2, a: ramp(u, 0.8, 0.5) });
  };
  L.reg(8, S);
})(typeof window !== "undefined" ? window : globalThis);
