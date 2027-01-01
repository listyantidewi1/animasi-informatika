/* D40 bab 7 — Untuk kita yang bukan pengelola server: belum ada indikasi bocor, penipu memanfaatkan; pesan palsu "perbarui data" + APK;
   PP 33/2026 16 Jan 2027; hak gugat + ganti rugi; pelajaran pintu yang dilupakan; video D25 + D33; keterbukaan (kanan kosong untuk layar akhir). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d40, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const TAU = Math.PI * 2;
  const S = {};
  function hp(ctx, x, y, w, h, l, t0, isi) { L.anot(ctx, x, y, w, h, l, t0, (ww, hh) => { ctx.fillStyle = "#0B1622"; ctx.beginPath(); ctx.roundRect(14, 14, ww - 28, hh - 28, 30); ctx.fill();
      ctx.fillStyle = "#EAF1F8"; ctx.fillRect(30, 60, ww - 60, hh - 100); ctx.fillStyle = "#2E6F8E"; ctx.fillRect(30, 60, ww - 60, 64); if (isi) isi(ww, hh); }, { col: C.garis2 }); }
  function video(ctx, x, y, w, judul, sub, l, t0) { L.anot(ctx, x, y, w, w * 0.62, l, t0, (ww, hh) => { ctx.fillStyle = "#0A1626"; ctx.fillRect(16, 16, ww - 32, hh - 100);
      ctx.fillStyle = C.merah; ctx.beginPath(); ctx.roundRect(ww / 2 - 46, (hh - 84) / 2 - 30, 92, 64, 14); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(ww / 2 - 12, (hh - 84) / 2 - 14); ctx.lineTo(ww / 2 + 18, (hh - 84) / 2 + 2); ctx.lineTo(ww / 2 - 12, (hh - 84) / 2 + 18); ctx.fill();
      t(ctx, judul, 24, hh - 50, 30, { weight: 800, fit: ww - 48 }); t(ctx, sub, 24, hh - 18, 22, { weight: 600, color: C.garis2, fit: ww - 48 }); }); }
  S.b7_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.kepala(ctx, "Untuk kita yang bukan pengelola server", l, 0.2);
    for (let i = 0; i < 5; i++) { const x = 480 + i * 240, u = ramp(l, 0.6 + i * 0.15, 0.4); ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = C.garis; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(x, 440, 46, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(x, 590, 80, Math.PI, 0); ctx.stroke(); ctx.strokeRect(x + 30, 520, 40, 70); ctx.restore(); }
    t(ctx, "?", 1500, 420, 120, { weight: 900, color: C.lampu, a: ramp(l, 1.5, 0.5) });
  };
  S.b7_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "belum ada indikasi", 3), tP = at(b, "penipu", 7.5);
    L.anot(ctx, 170, 300, 760, 330, l, tB - 0.3, (w, h) => { L.centang(ctx, 80, 150, 40, ramp(l, tB, 0.5)); L.para(ctx, "Sejauh ini belum ada indikasi data bocor", 150, 120, 44, w - 190, { weight: 900 }); }, { aksen: C.hijau });
    L.anot(ctx, 1000, 300, 760, 330, l, tP - 0.3, (w, h) => { L.para(ctx, "Tetapi kabar seperti ini sering dimanfaatkan penipu", 50, 120, 44, w - 100, { weight: 900, color: C.merah }); }, { aksen: C.merah });
  };
  S.b7_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tM = at(b, "memperbarui data kependudukan", 3), tA = at(b, "APK", 7), tJ = at(b, "Jangan pernah", 10);
    hp(ctx, 190, 180, 520, 630, l, tM - 1, (w, h) => { t(ctx, "Info Dukcapil Resmi", 60, 102, 28, { weight: 800, color: "#fff", fit: w - 120 });
      const m = (y, s, u) => { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.roundRect(50, y, w - 140, 118, 14); ctx.fill(); L19p(s, 70, y + 38); ctx.restore(); };
      const L19p = (s, x, y) => L.para(ctx, s, x, y, 24, w - 180, { weight: 600, color: C.tinta });
      m(150, "Data kependudukan Anda harus diperbarui setelah gangguan server.", ramp(l, tM - 0.5, 0.4));
      if (l > tA - 0.6) { ctx.save(); ctx.globalAlpha *= ramp(l, tA - 0.6, 0.4); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.roundRect(50, 300, w - 140, 120, 14); ctx.fill(); ctx.fillStyle = "#3DDC84"; ctx.fillRect(70, 320, 60, 80);
        t(ctx, "APK", 100, 368, 20, { weight: 900, align: "center", color: "#fff" }); t(ctx, "Update_Data_KTP.apk", 146, 352, 22, { mono: true, weight: 700, color: C.tinta, fit: w - 240 }); t(ctx, "4,8 MB", 146, 386, 20, { color: "#5C7396" }); ctx.restore(); } });
    L.stempel(ctx, "JANGAN DIPASANG", 450, 720, l, tJ, { size: 40, rot: -0.12 });
    L.anot(ctx, 860, 300, 900, 380, l, tJ - 0.2, (w, h) => { t(ctx, "Aturan sederhana:", 40, 70, 36, { weight: 800, color: C.garis2 });
      L.para(ctx, "Jangan pernah memasang aplikasi dari link yang dikirim lewat chat.", 40, 150, 46, w - 80, { weight: 900, color: C.lampu }); }, { aksen: C.merah });
  };
  S.b7_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t16 = at(b, "enam belas Januari", 2), tP = at(b, "PP nomor", 8);
    L.tanggal(ctx, 250, 300, "16", "JAN 2027", l, t16 - 0.3, { w: 300, h: 330, col: C.hijau2 || "#2E8B57", ket: "dijadwalkan mulai berlaku" });
    L.anot(ctx, 800, 300, 960, 360, l, tP - 1.5, (w, h) => { t(ctx, "Aturan pelaksana", 40, 70, 34, { weight: 700, color: C.garis2 }); t(ctx, "UU Pelindungan Data Pribadi", 40, 130, 44, { weight: 900, fit: w - 80 });
      t(ctx, "PP Nomor 33 Tahun 2026", 40, 250, 56, { weight: 900, color: C.lampu, a: ramp(l, tP - 0.3, 0.4), fit: w - 80 }); });
  };
  S.b7_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tG = at(b, "menggugat", 3), tR = at(b, "ganti rugi", 5), tM = at(b, "melanggar aturan", 9);
    L.kepala(ctx, "Hak kita bila data diproses secara melanggar aturan", l, 0.1, { fit: 1640 });
    [["hak menggugat", tG], ["hak menuntut ganti rugi", tR]].forEach(([s, t0], i) => L.anot(ctx, 200 + i * 780, 320, 740, 260, l, t0 - 0.3, (w, h) => { L.centang(ctx, 80, 130, 40, ramp(l, t0, 0.5)); t(ctx, s, 150, 146, 46, { weight: 900, fit: w - 180 }); }, { aksen: C.hijau }));
    t(ctx, "berlaku bila data pribadi diproses dengan cara yang melanggar aturan", 960, 680, 34, { weight: 700, align: "center", color: C.garis2, a: ramp(l, tM - 0.5, 0.5) });
  };
  S.b7_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "pintu depan", 7), tL = at(b, "sudah lupa", 11);
    L.gedung(ctx, 700, 580, 1.2, "", tt, { samping: ["", ""], sorot: ramp(l, tL - 1, 0.8) });
    L.silang(ctx, 520, 770, 30, ramp(l, tD, 0.5), C.garis2);
    L.anot(ctx, 1200, 300, 580, 420, l, tD - 1.5, (w, h) => { L.para(ctx, "Penyerang tidak selalu mendobrak pintu depan.", 40, 90, 40, w - 80, { weight: 800 });
      L.para(ctx, "Mereka mencari pintu yang pemiliknya sendiri sudah lupa.", 40, 250, 40, w - 80, { weight: 900, color: C.lampu, a: ramp(l, tL - 1.5, 0.5) }); }, { aksen: C.lampu });
  };
  S.b7_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "Biznet Gio", 7), tT = at(b, "tutorial backup", 10);
    L.kepala(ctx, "Tonton juga", l, 0.1, { kecil: "backup yang tidak bisa dihapus ransomware" });
    video(ctx, 200, 320, 700, "Ransomware Biznet Gio", "mengapa backup ikut terkunci", l, tB - 0.5);
    video(ctx, 1020, 320, 700, "Tutorial backup anti ransomware", "langkah demi langkah", l, tT - 0.5);
  };
  S.b7_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "keterbukaan", 0.3), tT = at(b, "kolom komentar", 7);
    L.anot(ctx, 140, 240, 800, 280, l, tK, (w, h) => { t(ctx, "Keterbukaan", 40, 70, 36, { weight: 900, color: C.lampu });
      L.para(ctx, "Video ini dibuat dengan bantuan Claude. Narasinya memakai suara sintetis.", 40, 140, 36, w - 80, { weight: 700 }); });
    L.anot(ctx, 140, 560, 800, 230, l, tT - 0.4, (w, h) => { t(ctx, "Tulis di kolom komentar:", 40, 70, 32, { weight: 800, color: C.garis2 });
      L.para(ctx, "berapa subdomain yang kamu temukan di daftar milikmu?", 40, 130, 36, w - 80, { weight: 900, color: C.kertas }); }, { aksen: C.hijau });
  };
  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
