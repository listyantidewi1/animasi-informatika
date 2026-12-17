/* CC01 bab 3 — folder proyek (mkdir, cd), menjalankan claude, layar pertama (tema, login: rekaman asli Claude Code v2.1.351,
   URL login disamarkan), login di browser (skema), pertanyaan trust, dan layar utama. Rekaman laptop "utama" dipakai bila ada. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.cc, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  const KX = 1565;
  const U = () => L.layar("utama");
  // sumber folder: rekaman laptop bila ada, kalau tidak rekaman susunan (pratinjau)
  const F = () => { const u = U(); return u && u.tanda && u.tanda.b3_folder != null ? u : L.layar("folder_sintetis"); };
  S.b3_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = F(), c0 = L.tanda(Ld, "b3_folder", 1.2), c1 = L.cari(Ld, /warung-bu-tini\s*$/, c0 + 1, c0 + 5), tM = at(b, "perintah mkdir,", 8), tA = at(b, "diikuti alamat", 10);
    const T = L.cuplik(ctx, Ld, c0, c1 + 0.2, l, tM, Math.max(4, b.dur - tM - 3), { w: 1360, tt });
    L.kartuPrompt(ctx, "Ketik", "mkdir C:\\belajar\\warung-bu-tini", 300, 800, 1000, { a: ramp(l, tM - 0.6, 0.5), size: 38 });
    L.salin(ctx, "Perintah folder", ramp(l, tM, 0.5), { x: 300, y: 1040 });
    L.catatan(ctx, "Claude Code selalu bekerja di dalam satu folder.", KX - 40, 200, { a: ramp(l, 0.6, 0.5), w: 320, size: 28 });
    L.catatan(ctx, "mkdir = make directory (buat folder)", KX - 40, 460, { a: ramp(l, tM + 0.5, 0.5), w: 320, size: 26, warna: "#D8F0DF" });
  };
  S.b3_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = F(), c0 = L.tanda(Ld, "b3_cd", L.cari(Ld, /^PS .*> cd/, 0, 8) - 0.2), tC = at(b, "perintah cd,", 2.5), tP = at(b, "berubah menjadi", 9);
    const c1 = L.cari(Ld, /^PS C:\\belajar\\warung-bu-tini>/, c0, c0 + 4);
    const T = L.cuplik(ctx, Ld, c0, c1 + 0.2, l, tC, Math.max(3, tP - tC - 0.5), { w: 1360, tt });
    L.kartuPrompt(ctx, "Ketik", "cd C:\\belajar\\warung-bu-tini", 300, 800, 1000, { a: ramp(l, tC - 0.6, 0.5), size: 38 });
    if (l > tP) { const r = L.barisDi(Ld, c1 + 0.2, /^PS C:\\belajar\\warung-bu-tini>/); if (r >= 0) { const p = L.sel(T, r); L.garisBawah(ctx, p.x, p.x + 29 * T.cw, p.y + T.ch + 4, ramp(l, tP, 0.6)); } }
    L.catatan(ctx, "cd = change directory (pindah folder)", KX - 40, 200, { a: ramp(l, tC + 0.5, 0.5), w: 320, size: 26, warna: "#D8F0DF" });
    L.catatan(ctx, "Lihat: alamat di depan kursor ikut berubah.", KX - 40, 440, { a: ramp(l, tP, 0.5), w: 320, size: 28 });
  };
  // layar tema: rekaman laptop (penangan "tema") atau rekaman cloud
  S.b3_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const u = U(), asli = u && u.tanda && u.tanda.b3_claude != null, Ld = asli ? u : L.layar("pertama_cloud");
    const cT = L.cari(Ld, /Choose the text style/, asli ? u.tanda.b3_claude : 0, 5), tK = at(b, "ketik claude,", 1.2), tT = at(b, "tema warna.", 6), tP = at(b, "tombol panah", 8.5), tD = at(b, "Dark mode.", 15);
    const cC = asli ? u.tanda.b3_claude : Math.max(0, cT - 3);
    // urutan: ketik claude -> layar tema -> panah bawah ke Dark mode
    const cD = L.cari(Ld, /❯.*Dark mode/, cT, cT + 2);
    let ct = l < tT ? L.peta(l - tK, cC, cT + 0.3, Math.max(1, tT - tK)) : l < tD - 1 ? cT + 0.3 : L.peta(l - (tD - 1), cT + 0.3, cD + 0.2, 1);
    const T = L.term(ctx, Ld, ct, { w: 1360, tt });
    L.kartuPrompt(ctx, "Ketik", "claude", KX - 40, 200, 320, { a: ramp(l, tK - 0.4, 0.4) * (1 - ramp(l, tT + 1, 0.4)), size: 40 });
    L.tuts(ctx, ["↑", "↓"], KX + 150, 330, { a: ramp(l, tP - 0.3, 0.4), tekan: l > tD - 1 && l < tD - 0.6 ? 1 : 0, align: "center" });
    L.tuts(ctx, ["Enter"], KX + 150, 460, { a: ramp(l, tP + 1.2, 0.4), align: "center" });
    L.catatan(ctx, "Kami memilih Dark mode", KX - 40, 560, { a: ramp(l, tD - 0.3, 0.5), w: 320, size: 28 });
  };
  S.b3_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = L.layar("login"), cS = L.cari(Ld, /Select login method/, 0, 6), t1 = at(b, "Pilih nomor satu,", 3);
    const T = L.term(ctx, Ld, cS + 0.4, { w: 1360, tt });
    const r = L.barisDi(Ld, cS + 0.4, /1\. Claude account with subscription/); if (r >= 0) { const p = L.sel(T, r); ctx.save(); ctx.globalAlpha = ramp(l, t1, 0.5) * 0.55; ctx.fillStyle = C.stabilo; ctx.fillRect(p.x, p.y - 2, 72 * T.cw, T.ch + 4); ctx.restore(); }
    L.catatan(ctx, "1 = akun Claude dengan langganan (Pro)", KX - 40, 200, { a: ramp(l, t1, 0.5), w: 320, size: 28, warna: "#D8F0DF" });
    L.catatan(ctx, "2 dan 3 untuk tagihan API dan cloud perusahaan", KX - 40, 460, { a: ramp(l, t1 + 3, 0.5), w: 320, size: 24 });
  };
  S.b3_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = L.layar("login"), cB = L.cari(Ld, /Browser didn't open/, 0, 10), tB = at(b, "Browser akan terbuka", 0.5), tL = at(b, "Login dengan akun", 5), tS = at(b, "salin alamat", 11);
    const geser = ramp(l, tB, 0.6);
    const T = L.term(ctx, Ld, cB + 0.4, { w: 1360, tt, a: 1 - geser * 0.6 });
    // skema halaman login di browser (bukan tampilan asli; tanpa data akun)
    const a = ramp(l, tB + 0.2, 0.6); ctx.save(); ctx.globalAlpha *= a; ctx.translate(lerp(1000, 760, a), 200);
    ctx.fillStyle = "#FFFFFF"; ctx.shadowColor = "rgba(40,30,10,0.3)"; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(0, 0, 920, 600, 14); ctx.fill(); ctx.shadowColor = "transparent";
    ctx.fillStyle = "#E9ECEF"; ctx.beginPath(); ctx.roundRect(0, 0, 920, 60, [14, 14, 0, 0]); ctx.fill();
    t(ctx, "claude.ai — login", 30, 40, 24, { mono: true, weight: 600, color: "#495057" });
    t(ctx, "Login ke Claude", 460, 170, 44, { weight: 800, align: "center" });
    ctx.strokeStyle = "#CCC"; ctx.lineWidth = 2; ctx.strokeRect(210, 220, 500, 64); t(ctx, "akun kamu", 230, 262, 26, { weight: 500, color: "#999" });
    ctx.fillStyle = l > tL + 2.5 ? C.hijau : C.jingga; ctx.beginPath(); ctx.roundRect(210, 330, 500, 70, 12); ctx.fill();
    t(ctx, l > tL + 2.5 ? "✓ Izin diberikan" : "Izinkan (Authorize)", 460, 375, 30, { weight: 800, color: "#FFFFFF", align: "center" });
    t(ctx, "(skema, bukan halaman asli)", 460, 560, 22, { weight: 600, color: "#999", align: "center" }); ctx.restore();
    if (l > tS) { const r = L.barisDi(Ld, cB + 0.4, /oauth\/authorize/); if (r >= 0) { const p = L.sel(T, r); L.lingkar(ctx, p.x + 35 * T.cw, p.y + 13, 38 * T.cw, 30, ramp(l, tS, 0.6)); } }
    L.catatan(ctx, "Browser tidak terbuka? Salin alamatnya (tekan c), tempel di browser.", 200, 760, { a: ramp(l, tS - 0.3, 0.5), w: 460, size: 26, warna: "#FFE1C7" });
  };
  // catatan keamanan (rekaman laptop): "Claude can make mistakes" -> Enter
  S.b3_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const u = U(), cS = u ? L.cari(u, /Security notes:/, 40, 60) : null, tK = at(b, "Claude bisa keliru,", 4), tE = at(b, "lalu tekan Enter.", 14);
    if (cS != null) { const T = L.term(ctx, u, cS + 0.3, { w: 1360, tt });
      const r1 = L.barisDi(u, cS + 0.3, /Claude can make mistakes/), r2 = L.barisDi(u, cS + 0.3, /Press Enter/);
      if (r1 >= 0) { const p = L.sel(T, r1); L.garisBawah(ctx, p.x + 4 * T.cw, p.x + 30 * T.cw, p.y + T.ch + 4, ramp(l, tK, 0.6)); }
      if (r2 >= 0 && l > tE - 0.5) { const p = L.sel(T, r2); L.lingkar(ctx, p.x + 13 * T.cw, p.y + 13, 15 * T.cw, 28, ramp(l, tE - 0.5, 0.5), { warna: C.hijau }); } }
    else L.belum(ctx, "catatan keamanan (rekaman laptop)", { w: 1360 });
    L.catatan(ctx, "Claude bisa keliru. Kamu tetap yang memeriksa, terutama saat ia menjalankan kode.", KX - 40, 200, { a: ramp(l, tK, 0.5), w: 320, size: 25, warna: "#FFD9CF" });
    L.tuts(ctx, ["Enter"], KX + 150, 560, { a: ramp(l, tE - 0.6, 0.4), tekan: l > tE && l < tE + 0.35 ? 1 : 0, align: "center" });
  };
  // pertanyaan trust (rekaman laptop): pilihan awal "No, exit" -> panah bawah -> "Yes, I trust this folder"
  S.b3_6b = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const u = U(), cP = u ? L.cari(u, /[>❯] No, exit/, 45, 65) : null, tB = at(b, "bisa berisi pengaturan", 6), tN = at(b, "pilihan awalnya", 11), tP = at(b, "tekan panah bawah", 17), tE = at(b, "lalu tekan Enter.", 22);
    if (cP != null) { const cY = L.cari(u, /[>❯] Yes, I trust/, cP, cP + 10), ct = l < tP + 0.4 ? cP + 0.3 : cY + 0.1, T = L.term(ctx, u, ct, { w: 1360, tt });
      const rN = L.barisDi(u, ct, /No, exit/), rY = L.barisDi(u, ct, /Yes, I trust this folder/);
      if (rN >= 0 && l < tP + 0.4) { const p = L.sel(T, rN); L.lingkar(ctx, p.x + 6 * T.cw, p.y + 13, 9 * T.cw, 28, ramp(l, tN, 0.5), { warna: C.merah }); }
      if (rY >= 0 && l > tP + 0.4) { const p = L.sel(T, rY); L.lingkar(ctx, p.x + 14 * T.cw, p.y + 13, 17 * T.cw, 28, ramp(l, tP + 0.4, 0.5), { warna: C.hijau }); } }
    else L.belum(ctx, "pertanyaan trust (rekaman laptop)", { w: 1360 });
    L.catatan(ctx, "Folder dari internet bisa berisi pengaturan yang menjalankan perintah.", KX - 40, 200, { a: ramp(l, tB, 0.5), w: 320, size: 25, warna: "#FFD9CF" });
    L.catatan(ctx, "Pilihan awal: No, exit", KX - 40, 450, { a: ramp(l, tN, 0.5), w: 320, size: 27 });
    L.tuts(ctx, ["↓"], KX + 70, 620, { a: ramp(l, tP - 0.5, 0.4), tekan: l > tP && l < tP + 0.35 ? 1 : 0, align: "center" });
    L.tuts(ctx, ["Enter"], KX + 220, 620, { a: ramp(l, tE - 0.6, 0.4), tekan: l > tE && l < tE + 0.35 ? 1 : 0, align: "center" });
    L.catatan(ctx, "Folder buatan sendiri dan masih kosong → Yes, I trust this folder", KX - 40, 740, { a: ramp(l, tP + 0.4, 0.5), w: 320, size: 25, warna: "#D8F0DF" });
  };
  S.b3_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const u = U(), c0 = u ? L.tanda(u, "b4_p1", null) : null, tA = at(b, "Di bagian atas,", 2), tN = at(b, "pemberitahuan bahwa", 9), tB = at(b, "Paling bawah,", 16);
    if (c0 != null) { const ct = c0 - 0.5, T = L.term(ctx, u, ct, { w: 1360, tt });
      const rV = L.barisDi(u, ct, /Claude Code v/), rK = L.barisDi(u, ct, /^\s*[>❯]\s/);
      if (rV >= 0) { const p = L.sel(T, rV); L.lingkar(ctx, p.x + 40 * T.cw, p.y + 40, 44 * T.cw, 70, ramp(l, tA, 0.6)); }
      if (rK >= 0) { const p = L.sel(T, rK); L.lingkar(ctx, p.x + 48 * T.cw, p.y + 13, 52 * T.cw, 34, ramp(l, tB, 0.6), { warna: C.biru }); } }
    else L.belum(ctx, "layar utama Claude Code (rekaman laptop)", { w: 1360 });
    L.catatan(ctx, "atas: versi, model + paket, folder kerja", KX - 40, 200, { a: ramp(l, tA, 0.5), w: 320, size: 28 });
    L.catatan(ctx, "pemberitahuan: auto mode kini mode bawaan", KX - 40, 400, { a: ramp(l, tN, 0.5), w: 320, size: 26, warna: "#FFE1C7" });
    L.catatan(ctx, "bawah: kotak untuk mengetik permintaan", KX - 40, 620, { a: ramp(l, tB, 0.5), w: 320, size: 28, warna: "#DCE8F7" });
  };
  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
