/* D31 bab 7 — Pelajaran untuk tim: token izin kecil, gerbang persetujuan untuk branch dan tag, semua perangkat dilindungi sama,
   rantai "satu tawaran, satu tes, satu komputer", ajakan unduh daftar periksa + alat, keterbukaan + layar akhir (20 dtk). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d31, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  S.b7_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "Pertama,", 6), tK = at(b, "sekecil mungkin", 9), tM = at(b, "masa berlaku", 12);
    L.judul(ctx, "Pelajaran untuk tim", l, 0.2, { y: 270, size: 56, kecil: "UNTUK YANG MENGELOLA KODE" });
    const s = lerp(1.4, 1.05, ramp(l, tK, 0.8));
    L.idcard(ctx, 560, 700, s, "TOKEN", ramp(l, tK, 0.5) > 0.5 ? ["izin:", "secukupnya"] : ["izin luas:", "repo,", "workflow"], C.biru, { a: ramp(l, tP - 0.5, 0.4) });
    L.kertas(ctx, 1000, 330, 780, 400, l, tK - 0.3, (x, y, w) => { L.butir(ctx, [{ s: "izin sekecil mungkin", tanda: "✓", at: tK, col: C.hijau }, { s: "masa berlaku pendek", tanda: "✓", at: tM, col: C.hijau }], 40, 120, w - 80, l, { size: 42, lh: 120 }); }, { rot: 0.015 });
  };
  S.b7_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tC = at(b, "semua celah,", 5), tB = at(b, "branch baru", 7), tT = at(b, "tag rilis.", 9), tO = at(b, "otomatisasi rilis yang disetujui", 14), tM = at(b, "persetujuan maintainer", 22);
    L.kertas(ctx, 130, 180, 760, 620, l, 0.3, (x, y, w) => { t(ctx, "ATURAN PERLINDUNGAN", 40, 70, 28, { mono: true, weight: 800, color: C.tinta2, ls: 2 });
      L.butir(ctx, [{ s: "branch baru", tanda: "✓", at: tB, col: C.hijau }, { s: "tag rilis", tanda: "✓", at: tT, col: C.hijau }, { s: "hanya otomatisasi yang disetujui", tanda: "✓", at: tO, col: C.hijau, ket: "yang boleh membuat tag rilis" }, { s: "persetujuan maintainer", tanda: "✓", at: tM, col: C.hijau, ket: "lewat pull request" }], 40, 170, w - 80, l, { size: 38, lh: 110 }); }, { rot: -0.01 });
    L.tag(ctx, 1000, 480, 0.85, "release/…", C.manila, { a: ramp(l, tT, 0.4) });
    const gx = 1700; ctx.fillStyle = "#3A2A1E"; ctx.fillRect(gx - 20, 300, 40, 420); ctx.save(); ctx.translate(gx, 480); ctx.fillStyle = C.hijau; ctx.fillRect(-300, -14, 300, 28); ctx.fillStyle = "#fff"; for (let i = 0; i < 4; i++) ctx.fillRect(-280 + i * 75, -14, 36, 28); ctx.restore();
    L.cap(ctx, "PERLU PERSETUJUAN", 1560, 800, C.hijau, l, tM, { size: 36 });
  };
  S.b7_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "diperlakukan sama.", 4), tA = at(b, "menutup akses", 7), tL = at(b, "berhenti memakai laptop Linux", 13), tT = at(b, "titik terlemah.", 22);
    [["Windows", "#3B4A5E"], ["macOS", "#5A6068"], ["Linux", "#2E3B4A"]].forEach(([s, col], i) => { const lin = i === 2;
      L.laptop(ctx, 360 + i * 600, 440, 0.7, { label: "laptop kantor " + s, col, a: lin ? lerp(1, 0.35, ramp(l, tL + 1, 0.6)) : 1, layar: (x, y, w, h) => { ctx.fillStyle = "#101820"; ctx.fillRect(x, y, w, h);
        L.ikon(ctx, "gembok", x + w / 2, y + h / 2, 1.5, lin ? C.kuning : C.hijau2); } }); });
    L.lencana(ctx, "PERLINDUNGAN SAMA", 660, 170, C.hijau, l, tS, { size: 40 });
    L.cap(ctx, "DIHENTIKAN", 1560, 450, C.merah, l, tL + 0.6, { size: 44 });
    t(ctx, "perangkat setengah terlindungi = titik terlemah", 960, 830, 38, { weight: 800, color: C.krem, align: "center", a: ramp(l, tT - 1, 0.5) });
  };
  S.b7_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const ts = [at(b, "satu tawaran kerja,", 9), at(b, "satu tes coding,", 12), at(b, "satu komputer", 15)];
    const R = [["satu tawaran kerja", "Pesan Masuk"], ["satu tes coding", "TES CODING"], ["satu komputer terhubung", "SSH"]];
    R.forEach(([s, j], i) => { L.map(ctx, 150 + i * 580, 380, 480, 360, { label: "0" + (i + 1), tabW: 120, judul: j, judulSize: 52, rot: (i - 1) * 0.03, a: ramp(l, ts[i] - 0.4, 0.4) });
      t(ctx, s, 390 + i * 580, 830, 36, { weight: 800, color: C.krem, align: "center", a: ramp(l, ts[i], 0.4) });
      if (i < 2) L.panah(ctx, 640 + i * 580, 560, 720 + i * 580, 560, C.krem, ramp(l, ts[i + 1] - 0.5, 0.4), { lw: 7 }); });
    L.judul(ctx, "Tidak dimulai dari server yang canggih", l, 0.3, { y: 220, size: 52 });
  };
  S.b7_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "kerjakan dengan sungguh-sungguh,", 6), tA = at(b, "tempat yang aman.", 11), tD = at(b, "Daftar periksa", 13);
    L.map(ctx, 160, 340, 720, 480, { judul: "TES CODING", label: "Kandidat #031", rot: -0.03 });
    L.cap(ctx, "DIKERJAKAN DENGAN AMAN", 520, 730, C.hijau, l, tA, { size: 38 });
    L.kertas(ctx, 1000, 200, 780, 300, l, tD - 0.4, (x, y, w) => { t(ctx, "PDF GRATIS", 40, 60, 26, { mono: true, weight: 800, color: C.merah, ls: 2 }); t(ctx, "10 tanda tes coding palsu", 40, 150, 50, { weight: 900, fit: w - 80 });
      t(ctx, "satu halaman, untuk kelas dan grup alumni", 40, 220, 28, { weight: 600, color: C.tinta2 }); }, { rot: 0.015, klip: true });
    L.kertas(ctx, 1000, 550, 780, 240, l, tD + 0.6, (x, y, w) => { t(ctx, "ALAT GRATIS", 40, 60, 26, { mono: true, weight: 800, color: C.hijau, ls: 2 }); t(ctx, "cek-tes-coding", 40, 140, 54, { mono: true, weight: 900 });
      t(ctx, "tautan di deskripsi", 40, 200, 28, { weight: 600, color: C.tinta2 }); }, { rot: -0.01 });
  };
  S.b7_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { properti: false });
    const u = ramp(l, 0.2, 0.6);
    L.kertas(ctx, 130, 170, 760, 380, l, 0.2, (x, y, w) => { t(ctx, "KETERBUKAAN", 40, 66, 26, { mono: true, weight: 800, color: C.tinta2, ls: 2 });
      L.para(ctx, "Dibuat dengan bantuan Claude. Narasi memakai suara sintetis. Uji dilakukan di mesin uji tanpa data pribadi.", 40, 140, 32, w - 80, { weight: 700 }); }, { rot: -0.01 });
    L.kertas(ctx, 130, 600, 760, 220, l, at(b, "ceritakan di kolom komentar,", 8) - 0.3, (x, y, w) => { t(ctx, "Pernah menerima tes coding", 40, 80, 38, { weight: 800 }); t(ctx, "yang mencurigakan? Ceritakan.", 40, 140, 38, { weight: 800, color: C.merah }); }, { rot: 0.01 });
    // area layar akhir (kanan) dibiarkan tenang untuk elemen YouTube
    ctx.save(); ctx.globalAlpha *= 0.35 * u; ctx.strokeStyle = C.krem; ctx.lineWidth = 3; ctx.setLineDash([16, 12]); ctx.strokeRect(1010, 200, 780, 300); ctx.strokeRect(1010, 540, 780, 300); ctx.restore();
  };
  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
