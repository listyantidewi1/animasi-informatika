/* CC01 bab 4 — mengenal layar: prompt 1 (kenalan), "esc to interrupt", daftar perintah garis miring, dan mode izin (Shift+Tab).
   Semua layar dari rekaman laptop "utama" (tanda b4_p1, b4_garis_miring, b4_mode). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.cc, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {}, KX = 1565, U = () => L.layar("utama");
  const P1 = "Halo! Saya baru pertama kali memakai Claude Code. Folder ini masih kosong. Jelaskan dengan singkat apa saja yang bisa kamu lakukan di folder ini, dalam Bahasa Indonesia.";
  S.b4_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = U(), [c0] = L.rentang(Ld, "b4_p1"), cE = L.cari(Ld, /esc to interrupt/i, c0, c0 + 8), tK = at(b, "Ketik prompt pertama", 3), tH = at(b, "hanya bertanya,", 8);
    L.cuplik(ctx, Ld, c0, cE - 0.3, l, tK, Math.max(4, b.dur - tK - 1), { w: 1360, tt, belum: "prompt 1 (rekaman laptop)" });
    L.kartuPrompt(ctx, "Prompt 1", P1, 1180, 560, 700, { a: ramp(l, tK - 0.5, 0.5), size: 26 });
    L.salin(ctx, "Prompt 1", ramp(l, tK, 0.5));
    L.catatan(ctx, "Hanya bertanya → tidak ada file yang berubah", 1260, 250, { a: ramp(l, tH, 0.5), w: 420, size: 28, warna: "#D8F0DF" });
  };
  S.b4_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = U(), [c0] = L.rentang(Ld, "b4_p1"), cE = L.cari(Ld, /esc to interrupt/i, c0, c0 + 8), tE = at(b, "esc to interrupt.", 2.5), tS = at(b, "tombol Escape", 6);
    const ct = L.peta(l, cE, cE + 8, b.dur), T = L.term(ctx, Ld, ct, { w: 1360, tt });
    if (Ld) { const r = L.barisDi(Ld, ct, /esc to interrupt/i); if (r >= 0) { const p = L.sel(T, r), col = L.teksBaris(Ld, L.snapAt(Ld, ct)[4][r]).search(/esc to interrupt/i);
      L.lingkar(ctx, p.x + (col + 8) * T.cw, p.y + 13, 11 * T.cw, 28, ramp(l, tE, 0.5)); } }
    L.tuts(ctx, ["Esc"], KX + 150, 300, { a: ramp(l, tS - 0.3, 0.4), align: "center" });
    L.catatan(ctx, "Esc = hentikan Claude kapan saja", KX - 40, 420, { a: ramp(l, tS, 0.5), w: 320, size: 28 });
  };
  S.b4_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = U(), [c0, c1] = L.rentang(Ld, "b4_p1", "b4_garis_miring"), cE = L.cari(Ld, /esc to interrupt/i, c0, c0 + 8);
    const T = L.cuplik(ctx, Ld, cE + 8, c1 - 0.5, l, 0, Math.max(3, b.dur - 1.5), { w: 1360, tt, belum: "jawaban Claude (rekaman laptop)" });
    L.catatan(ctx, "Jawaban dalam Bahasa Indonesia", KX - 40, 220, { a: ramp(l, 0.5, 0.5), w: 320, size: 28, warna: "#DCE8F7" });
  };
  S.b4_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = U(), [c0] = L.rentang(Ld, "b4_garis_miring"), tG = at(b, "satu garis miring.", 2.5), tH = at(b, "/help", 6), tM = at(b, "/model", 9), tC = at(b, "/clear", 12);
    const ct = l < tG ? c0 : c0 + Math.min(2.5, l - tG), T = L.term(ctx, Ld, ct, { w: 1360, tt });
    L.tuts(ctx, ["/"], KX + 150, 260, { a: ramp(l, tG - 0.5, 0.4), tekan: l > tG && l < tG + 0.4 ? 1 : 0, align: "center" });
    [["/help", "bantuan", tH], ["/model", "ganti model", tM], ["/clear", "percakapan baru", tC]].forEach(([k, s, t0], i) => {
      L.catatan(ctx, `${k} → ${s}`, KX - 40, 380 + i * 150, { a: ramp(l, t0, 0.4), w: 320, size: 28 });
      if (Ld && l > t0) { const re = new RegExp("^\\s*\\" + k + "\\b"), ctt = ct; const r = L.barisDi(Ld, ctt, re); if (r >= 0) L.stabiloBaris(ctx, T, Ld, ctt, re, ramp(l, t0, 0.4), { n: 90 }); } });
  };
  S.b4_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = U(), [c0] = L.rentang(Ld, "b4_mode"), tK = at(b, "tulisan kecil", 2.5), tA = at(b, "auto mode.", 10), tP = at(b, "pemeriksa otomatis", 13);
    const T = L.term(ctx, Ld, c0 - 0.2, { w: 1360, tt });
    if (Ld) { const r = L.barisDi(Ld, c0 - 0.2, /mode on|for shortcuts/i); if (r >= 0) { const p = L.sel(T, r); L.lingkar(ctx, p.x + 18 * T.cw, p.y + 13, 22 * T.cw, 30, ramp(l, tK, 0.6)); } }
    L.catatan(ctx, "Sejak v2.1.283: dimulai dalam auto mode", KX - 40, 220, { a: ramp(l, tA - 1, 0.5), w: 320, size: 28 });
    L.catatan(ctx, "Pemeriksa otomatis menilai setiap tindakan; yang aman jalan tanpa bertanya.", KX - 40, 470, { a: ramp(l, tP, 0.5), w: 320, size: 24, warna: "#FFE1C7" });
  };
  const MODE = [["manual mode", "selalu bertanya dulu", "Manual mode"], ["accept edits", "boleh langsung mengubah file", "Accept edits"], ["plan mode", "hanya membaca dan menyusun rencana", "Plan mode"], ["auto mode", "pemeriksa otomatis", null]];
  S.b4_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = U(), [c0, c1] = L.rentang(Ld, "b4_mode", "b5_plan"), tS = at(b, "Shift dan Tab", 1.5);
    const tm = MODE.map(m => m[2] ? at(b, m[2], 6) : b.dur);
    // tiap Shift+Tab: cari waktu rekaman ketika label mode itu tampil
    let idx = -1; tm.forEach((x, i) => { if (l > x - 0.6) idx = i; });
    const cMode = MODE.map(m => L.cari(Ld, new RegExp(m[0], "i"), c0, c0 + 1));
    const ct = idx < 0 ? c0 - 0.2 : (cMode[idx] || c0) + 0.3, T = L.term(ctx, Ld, ct, { w: 1360, tt });
    L.tuts(ctx, ["Shift", "Tab"], KX + 150, 230, { a: ramp(l, tS - 0.3, 0.4), tekan: tm.some(x => l > x - 0.6 && l < x - 0.25) ? 1 : 0, align: "center", size: 30 });
    MODE.slice(0, 3).forEach((m, i) => L.catatan(ctx, `${m[2]}: ${m[1]}`, KX - 40, 340 + i * 190, { a: ramp(l, tm[i], 0.4), w: 320, size: 26, warna: i === 2 ? "#DCE8F7" : "#FFF3B0" }));
    if (Ld && idx >= 0) L.stabiloBaris(ctx, T, Ld, ct, new RegExp(MODE[idx][0], "i"), 1, { n: 40 });
  };
  S.b4_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "plan mode", 2), tM = at(b, "manual mode,", 4), tL = at(b, "mode yang lebih cepat.", 14);
    t(ctx, "Saran untuk belajar", 300, 220, 54, { weight: 800 });
    [["1", "Plan mode", "Claude menyusun rencana dulu, tanpa mengubah apa pun", tP, C.biru], ["2", "Manual mode", "kamu melihat dan menyetujui setiap langkah", tM, C.hijau], ["3", "Nanti, setelah terbiasa", "accept edits atau auto mode: lebih cepat", tL - 2, C.tinta2]].forEach(([n, j, s, t0, col], i) => {
      const p = L19.pop(l, t0 - 0.2); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(300, 320 + i * 200);
      t(ctx, n, 0, 80, 110, { weight: 900, color: col }); t(ctx, j, 120, 50, 48, { weight: 800, color: col }); t(ctx, s, 120, 110, 36, { weight: 600, color: C.tinta2 }); ctx.restore(); });
  };
  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
