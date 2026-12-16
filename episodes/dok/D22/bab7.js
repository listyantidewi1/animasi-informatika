/* D22 bab 7 — Kalau hasilnya bahaya: urutan pembersihan (jangan cabut token dari laptop terinfeksi dulu), lalu kebiasaan pencegahan
   (konfigurasi agen = kode, baca peringatan trust, disableAllHooks di -p, review workflow, kunci action ke commit, token sempit),
   penutup lentera + git pull, keterbukaan dan layar akhir 20 detik (separuh bawah dikosongkan untuk elemen layar akhir YouTube). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d22, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, TAU = Math.PI * 2;
  const S = {};
  const LANGKAH = [["JANGAN cabut token dari laptop yang masih terinfeksi", "pemantau token bisa menghapus folder home", C.merah],
    ["Bersihkan laptop dulu", "folder ~/.cheopis dan program otomatisnya", C.kuning],
    ["Cabut dan ganti semua token, kunci SSH, rahasia repo", "dari perangkat lain yang bersih", C.kuning],
    ["Hapus file dan workflow sisipan", "setup.js, workflow deploy-*-action, repo yang tidak kamu buat", C.kuning],
    ["Jangan buka repo tercemar dengan agen AI apa pun", "sampai repo itu benar-benar bersih", C.merah]];
  function urutan(ctx, l, tt, T) {
    L.latarPolos(ctx, tt);
    L.t(ctx, "KALAU HASILNYA BAHAYA: URUTANNYA PENTING", 130, 180, 32, { mono: true, weight: 700, color: C.merah, ls: 2 });
    LANGKAH.forEach(([s, ket, col], i) => { const t0 = T[i]; if (t0 == null) return; const p = L19.pop(l, t0); if (p.a <= 0) return; const y = 230 + i * 128;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.translate((1 - p.sp) * 30, 0);
      ctx.fillStyle = col; ctx.fillRect(130, y, 92, 104); t(ctx, String(i + 1), 176, y + 72, 56, { mono: true, weight: 900, color: "#120E17", align: "center" });
      ctx.fillStyle = C.panel; ctx.fillRect(232, y, 1558, 104);
      t(ctx, s, 262, y + 50, 40, { weight: 800, color: C.krem, fit: 1500 }); t(ctx, ket, 262, y + 88, 26, { mono: true, weight: 600, color: C.krem2, fit: 1500 }); ctx.restore(); });
  }
  S.b7_1 = (ctx, b, l, tt) => urutan(ctx, l, tt, [at(b, "Pertama,", 2.5), at(b, "Bersihkan laptop", 8), at(b, "lalu cabut", 10)]);
  S.b7_2 = (ctx, b, l, tt) => urutan(ctx, l, tt, [-9, -9, -9, at(b, "Hapus file", 0.3), at(b, "jangan membuka", 4)]);
  const CEGAH = [["File konfigurasi agen = kode program", "review perubahan .claude, .gemini, .cursor, .vscode"], ["Baca peringatan saat membuka folder baru", "pilihan bawaan: No, exit"],
    ["Di mode -p, matikan semua hook", "claude -p --settings '{\"disableAllHooks\": true}' \"...\""], ["Wajibkan review perubahan workflow", ".github/workflows/"],
    ["Kunci action pihak ketiga ke commit tertentu", "uses: pemilik/action@<SHA 40 karakter>"], ["Jangan simpan token berakses luas di rahasia repo", "pakai token sempit dan berumur pendek"]];
  function cegah(ctx, l, tt, T) {
    L.latarPolos(ctx, tt);
    L.t(ctx, "UNTUK KE DEPANNYA", 130, 180, 32, { mono: true, weight: 700, color: C.toska, ls: 2 });
    CEGAH.forEach(([s, ket], i) => { const t0 = T[i]; if (t0 == null) return; const p = L19.pop(l, t0); if (p.a <= 0) return; const y = 220 + i * 110;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.translate((1 - p.sp) * 30, 0); ctx.fillStyle = C.panel; ctx.fillRect(130, y, 1660, 96); ctx.fillStyle = C.toska; ctx.fillRect(130, y, 8, 96);
      t(ctx, "✓", 170, y + 62, 40, { weight: 900, color: C.toska }); t(ctx, s, 230, y + 46, 38, { weight: 800, color: C.krem, fit: 1520 });
      t(ctx, ket, 230, y + 82, 26, { mono: true, weight: 600, color: C.kuning, fit: 1520 }); ctx.restore(); });
  }
  S.b7_3 = (ctx, b, l, tt) => cegah(ctx, l, tt, [at(b, "perlakukan file", 1.5), at(b, "Baca peringatan", 6), at(b, "Di mode minus p,", 10)]);
  S.b7_4 = (ctx, b, l, tt) => cegah(ctx, l, tt, [-9, -9, -9, at(b, "Wajibkan review", 0.3), at(b, "kunci action", 3.5), at(b, "jangan menyimpan", 6.5)]);
  S.b7_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, {});
    const tT = at(b, "Tetapi,", 5), tF = at(b, "berbicara kepada komputer", 11), tJ = at(b, "Jadi,", 13.5);
    L.agen(ctx, 560, 560, 1.3, tt, { label: "agen AI" });
    L.bukit(ctx, 1200, 840, 1.3, tt, { nama: "folder repo" });
    L.t(ctx, "lebih cepat", 560, 330, 40, { weight: 800, color: C.toska, align: "center", a: ramp(l, 1.5, 0.6) * (1 - ramp(l, tT, 0.5)) });
    L.panah(ctx, 700, 560, 1050, 680, C.toska, ramp(l, tT, 0.6), { lw: 6 });
    L.t(ctx, "akses", 880, 590, 32, { weight: 700, color: C.toska, align: "center", a: ramp(l, tT, 0.6) });
    // folder "berbicara" ke komputer: gelombang suara dari pintu bukit
    const u = ramp(l, tF - 1, 0.6); if (u > 0) for (let k = 0; k < 3; k++) { const r = 40 + ((tt * 60 + k * 40) % 120); ctx.strokeStyle = D.hexA(C.kuning, u * (1 - (r - 40) / 120)); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(1160, 760, r, -Math.PI * 0.9, -Math.PI * 0.1); ctx.stroke(); }
    L.kartu(ctx, 1010, 230, 780, 190, C.kuning, l, tJ, (x, y) => { t(ctx, "sebelum bertanya kepada AI:", x + 36, y + 62, 32, { weight: 700, color: C.krem2 });
      t(ctx, "git diff --stat ORIG_HEAD HEAD", x + 36, y + 130, 40, { mono: true, weight: 800, color: C.kuning, fit: 710 }); });
  };
  S.b7_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { turun: 230 });
    const se = D.speechEnd(b), tK = at(b, "Kalau kamu menemukan", 8), tV = at(b, "tonton juga", 15), u = ramp(l, se + 0.5, 0.8);
    ctx.save(); ctx.globalAlpha *= 1 - u;
    L.judul(ctx, "Keterbukaan", l, 0.2, { y: 200, size: 60, kecil: "DIBUAT DENGAN BANTUAN CLAUDE" });
    L.butir(ctx, [{ s: "riset, pengujian, dan animasi dibantu Claude", at: 0.8, col: C.toska }, { s: "narasi memakai suara sintetis", at: at(b, "narasinya memakai", 4), col: C.toska },
      { s: "temukan tanda AI Hulud? tulis di kolom komentar", at: tK, col: C.kuning }], 130, 310, 1660, l, { size: 40, lh: 86 });
    L.t(ctx, "Tonton juga: Claude Code gratis dengan model lokal di laptop", 960, 620, 40, { weight: 800, color: C.kuning, align: "center", fit: 1640, a: ramp(l, tV, 0.5) });
    ctx.restore();
    // layar akhir: bagian atas saja, separuh bawah untuk elemen YouTube
    if (u > 0) { ctx.save(); ctx.globalAlpha *= u;
      L.agen(ctx, 960, 200, 0.7, tt, {});
      t(ctx, "Periksa dulu apa yang ikut masuk lewat git pull terakhir.", 960, 360, 46, { weight: 800, color: C.krem, align: "center", fit: 1640 });
      t(ctx, "I Teach Software Engineering", 960, 430, 32, { weight: 700, color: C.krem2, align: "center" }); ctx.restore(); }
  };
  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
