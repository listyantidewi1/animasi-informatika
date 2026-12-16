/* D22 bab 5 — Cara worm menyebar dan mencuri: kisi kredensial yang dicari, enkripsi lalu kirim ke server penyerang (belum ada bukti
   data sampai), token dipakai menulis ke 14 repo 4 pemilik dalam 2,5 menit, commit menyamar, pemantau token penghapus folder home. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d22, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, TAU = Math.PI * 2;
  const S = {};
  const LOOT = [["kunci", "token GitHub", "token GitHub,"], ["kunci", "AWS", "AWS,"], ["kunci", "Azure", "Azure,"], ["kunci", "Google Cloud", "Google Cloud,"],
    ["gembok", "Vault", "Vault"], ["gembok", "Kubernetes", "Kubernetes,"], ["paket", "npm", "npm"], ["paket", "Docker", "Docker,"],
    ["kunci", "kunci SSH", "kunci SSH,"], ["gembok", "password browser", "password yang"], ["gembok", "dompet kripto", "dompet kripto,"], ["file", "file Claude Code", "file milik"]];
  const xy = i => [130 + (i % 4) * 425, 280 + Math.floor(i / 4) * 190];
  function tile(ctx, i, l, t0, o = {}) { const [ik, s] = LOOT[i], [x, y] = xy(i); L.kartu(ctx, x, y, 395, 160, o.col || C.kuning, l, t0, (xx, yy) => {
    L.ikon(ctx, ik, xx + 70, yy + 80, 0.9, o.col || C.kuning); t(ctx, s, xx + 140, yy + 92, 36, { weight: 800, color: C.krem, fit: 235 }); }); }
  S.b5_1 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    L.judul(ctx, "Yang dicari setelah program berjalan", l, 0.2, { y: 200, size: 58, kecil: "MENURUT LAPORAN AIR" });
    LOOT.forEach((_, i) => tile(ctx, i, l, at(b, LOOT[i][2], 3 + i * 1.4) - 0.2));
  };
  S.b5_2 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    const tE = at(b, "dienkripsi,", 1.5), tK = at(b, "dikirim", 3), tB = at(b, "belum ada bukti", 6.5);
    const u = eio(clamp((l - 0.3) / 1.4));
    // ubin-ubin mengecil menuju kotak terenkripsi
    LOOT.forEach(([ik], i) => { const [x, y] = xy(i), tx = 520, ty = 520; ctx.save(); ctx.globalAlpha *= 1 - ramp(l, tE, 0.4);
      L.ikon(ctx, ik, lerp(x + 70, tx, u), lerp(y + 80, ty, u), 0.9, C.kuning); ctx.restore(); });
    const p = L19.pop(l, tE); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(520, 520); ctx.scale(0.6 + 0.4 * p.sp, 0.6 + 0.4 * p.sp);
      ctx.fillStyle = C.panel; ctx.fillRect(-170, -150, 340, 300); ctx.strokeStyle = C.merah; ctx.lineWidth = 5; ctx.strokeRect(-170, -150, 340, 300);
      L.ikon(ctx, "gembok", 0, -20, 2, C.merah); t(ctx, "terenkripsi", 0, 110, 34, { weight: 800, color: C.merah, align: "center" }); ctx.restore(); }
    L.panah(ctx, 720, 520, 1180, 520, C.merah, ramp(l, tK, 0.8), { lw: 7, putus: true });
    L.kartu(ctx, 1200, 400, 560, 240, C.merah, l, tK + 0.4, (x, y) => { // rak server
      for (let k = 0; k < 3; k++) { ctx.fillStyle = "#2A2230"; ctx.fillRect(x + 40, y + 30 + k * 60, 160, 46); ctx.fillStyle = C.merah; ctx.fillRect(x + 56, y + 48 + k * 60, 10, 10); }
      t(ctx, "server", x + 230, y + 100, 40, { weight: 800, color: C.krem }); t(ctx, "penyerang", x + 230, y + 150, 40, { weight: 800, color: C.krem }); });
    L.lencana(ctx, "BELUM ADA BUKTI DATA APA YANG SAMPAI", 960, 800, C.kuning, l, tB, { size: 38 });
  };
  S.b5_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { turun: 180, redup: true, gelap: 0.2 });
    const tR = at(b, "repo publik baru", 4), tA = at(b, "GitHub Actions", 8), tK = at(b, "Di satu kasus,", 12), tE = at(b, "empat belas repo", 14), tT = at(b, "rekan satu tim", 20);
    // akun korban
    L.kartu(ctx, 130, 200, 520, 160, C.merah, l, 0.3, (x, y) => { L.ikon(ctx, "kunci", x + 80, y + 80, 1, C.merah); t(ctx, "token curian", x + 160, y + 70, 40, { weight: 800, color: C.krem }); t(ctx, "akun korban", x + 160, y + 120, 30, { weight: 600, color: C.krem2 }); });
    L.kartu(ctx, 130, 400, 520, 130, C.kuning, l, tR, (x, y) => { t(ctx, "+ repo publik baru", x + 36, y + 80, 38, { weight: 800, color: C.kuning }); });
    L.kartu(ctx, 130, 570, 520, 180, C.merah, l, tA, (x, y) => { t(ctx, ".github/workflows/*.yml", x + 36, y + 62, 30, { mono: true, weight: 700, color: C.krem2 });
      t(ctx, "+ uses: .../deploy-pipeline-action", x + 36, y + 120, 26, { mono: true, weight: 700, color: C.merah, fit: 460 }); });
    // 4 pemilik x repo, total 14
    const N = [4, 3, 4, 3], OX = [900, 1260, 900, 1260], OY = [240, 240, 560, 560]; let idx = 0;
    const tot = Math.round(14 * eio(clamp((l - tE) / 2.5)));
    N.forEach((n, o) => { const p = L19.pop(l, tK + o * 0.3); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
        ctx.fillStyle = C.panel; ctx.fillRect(OX[o] - 20, OY[o] - 30, 340, 280); ctx.strokeStyle = C.garis; ctx.lineWidth = 2; ctx.strokeRect(OX[o] - 20, OY[o] - 30, 340, 280);
        t(ctx, "pemilik " + (o + 1), OX[o], OY[o] + 10, 30, { weight: 800, color: C.krem }); ctx.restore(); }
      for (let k = 0; k < n; k++, idx++) { const x = OX[o] + 60 + (k % 2) * 160, y = OY[o] + 110 + Math.floor(k / 2) * 100, kena = idx < tot;
        L.bukit(ctx, x, y + 20, 0.3, tt, { sakit: kena ? 1 : 0, a: p.a }); if (kena) { ctx.fillStyle = C.merah; ctx.beginPath(); ctx.arc(x + 40, y - 34, 13, 0, Math.PI * 2); ctx.fill(); t(ctx, "!", x + 40, y - 25, 22, { weight: 900, color: "#120E17", align: "center" }); } } });
    L.t(ctx, tot + " repo", 1700, 330, 58, { weight: 900, color: C.merah, align: "center", a: ramp(l, tE, 0.4) });
    L.t(ctx, "4 pemilik", 1700, 390, 34, { weight: 700, color: C.krem, align: "center", a: ramp(l, tE, 0.4) });
    L.t(ctx, "± 2,5 menit", 1700, 450, 34, { mono: true, weight: 700, color: C.kuning, align: "center", a: ramp(l, tE + 1.5, 0.4) });
    L.lencana(ctx, "REKAN SATU TIM IKUT TERTULAR", 640, 840, C.merah, l, tT, { size: 38 });
  };
  S.b5_4 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    const tP = at(b, "Commit yang baru", 2.5), tR = at(b, "riwayat Git", 7);
    L.judul(ctx, "Jejak yang disamarkan", l, 0.2, { y: 200, size: 60 });
    L.terminal(ctx, 130, 260, 1660, 440, [{ at: 0.6, cmd: "git log --oneline --format=\"%h  %ad  %s\" --date=short", dur: 1.0, cwd: "~/repo-tim" },
      { at: tP, out: "9b7e4d2  2026-11-28  perbarui dokumentasi", col: C.krem, hl: l > tP + 1.2 ? C.merah : null },
      { at: 1.8, out: "3f2a1c0  2026-11-28  perbarui dokumentasi" }, { at: 1.9, out: "a81d0e5  2026-11-21  tambah tes login" }, { at: 2.0, out: "c02b9f1  2026-11-15  rapikan struktur folder" }], l, tt, { size: 32, promptAkhir: false });
    L.t(ctx, "pesan dan tanggal sama persis, padahal isinya baru", 960, 780, 40, { weight: 800, color: C.merah, align: "center", a: ramp(l, tP + 1.4, 0.5) });
    L.t(ctx, "sekilas riwayatnya tampak tidak berubah", 960, 845, 32, { weight: 600, color: C.krem2, align: "center", a: ramp(l, tR, 0.5) });
  };
  S.b5_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { turun: 160, redup: true, gelap: 0.2 });
    const tJ = at(b, "jebakan lagi", 1.5), tM = at(b, "pemantau token.", 8), tB = at(b, "Bila token", 10), tH = at(b, "menghapus isi folder home.", 15);
    L.judul(ctx, "Jebakan: pemantau token", l, tJ, { y: 200, size: 60, kecil: "MENURUT LAPORAN AIR" });
    // laptop terinfeksi dengan mata pemantau
    L.kartu(ctx, 130, 280, 760, 520, C.merah, l, tJ + 0.5, (x, y) => { t(ctx, "laptop yang masih terinfeksi", x + 36, y + 64, 36, { weight: 800, color: C.krem });
      const u = ramp(l, tM, 0.5); ctx.save(); ctx.globalAlpha *= u; ctx.translate(x + 380, y + 230); ctx.fillStyle = C.krem; ctx.beginPath(); ctx.ellipse(0, 0, 110, 56, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = C.merah; ctx.beginPath(); ctx.arc(Math.sin(tt * 1.5) * 30, 0, 36, 0, TAU); ctx.fill(); ctx.fillStyle = "#120E17"; ctx.beginPath(); ctx.arc(Math.sin(tt * 1.5) * 30, 0, 16, 0, TAU); ctx.fill(); ctx.restore();
      t(ctx, "pemantau token", x + 380, y + 340, 32, { weight: 700, color: C.merah, align: "center", a: u });
      // isi folder home yang lenyap
      const h = ramp(l, tH, 1.2); ["Dokumen", "Foto", "proyek", ".ssh"].forEach((s, k) => { ctx.save(); ctx.globalAlpha *= 1 - h; L.ikon(ctx, "folder", x + 120 + k * 170, y + 440, 0.8, C.pasir);
        t(ctx, s, x + 120 + k * 170, y + 495, 22, { mono: true, weight: 600, color: C.krem2, align: "center" }); ctx.restore(); });
      if (h > 0.5) t(ctx, "~/  (kosong)", x + 380, y + 470, 40, { mono: true, weight: 800, color: C.merah, align: "center", a: (h - 0.5) * 2 }); });
    L.kartu(ctx, 1030, 360, 760, 200, C.kuning, l, tB, (x, y) => { t(ctx, "token dicabut", x + 36, y + 80, 44, { weight: 800, color: C.krem }); t(ctx, "dari laptop yang masih terinfeksi", x + 36, y + 140, 32, { weight: 600, color: C.krem2 }); });
    L.panah(ctx, 1020, 470, 900, 520, C.merah, ramp(l, tB + 1.5, 0.5), { lw: 7 });
    L.lencana(ctx, "FOLDER HOME BISA DIHAPUS", 1410, 700, C.merah, l, tH, { size: 44 });
  };
  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
