/* CC01 bab 2 — memasang Claude Code di Windows: buka PowerShell (tanpa Administrator), cek tanda "PS", perintah irm … | iex,
   tunggu sampai "Installation complete!", buka jendela baru, claude --version, galat "not recognized" (rekaman asli di laptop,
   PATH sesi dipersempit sebentar), dan catatan macOS/Linux. Layar pemasangan = rekaman susunan dari keluaran asli (rekam/sintetis.py). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.cc, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  const P = () => L.layar("pasang"), U = () => L.layar("utama");
  const KX = 1565;   // kolom catatan kanan
  S.b2_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tW = at(b, "Tekan tombol Windows", 1.5), tK = at(b, "ketik PowerShell", 3.5), tB = at(b, "lalu buka", 5.5), tA = at(b, "sebagai Administrator.", 9);
    L.tuts(ctx, ["⊞ Windows"], 420, 300, { a: ramp(l, tW - 0.3, 0.4), tekan: l > tW && l < tW + 0.4 ? 1 : 0, align: "center" });
    const ket = "PowerShell".slice(0, clamp(Math.floor((l - tK) * 8), 0, 10));
    L.cariStart(ctx, 700, 200, ket, ramp(l, tK + 1.2, 0.4), { a: ramp(l, tW, 0.5), coretAdmin: l > tA });
    if (l > tB) L.lingkar(ctx, 950, 435, 300, 70, ramp(l, tB, 0.5), { warna: C.hijau });
    L.catatan(ctx, "Tidak perlu “Run as Administrator”", 1500, 640, { a: ramp(l, tA - 0.3, 0.5), w: 330, size: 28, warna: "#FFD9CF" });
  };
  S.b2_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = P(), c = L.tanda(Ld, "siap", 0.3), tPS = at(b, "huruf P S", 4), tCP = at(b, "Command Prompt", 11), tG = at(b, "juga ada di GitHub", 16);
    const T = L.term(ctx, Ld, c + 0.2, { w: 1360, tt });
    const r = L.barisDi(Ld, c + 0.2, /^PS C:/); if (r >= 0) { const p = L.sel(T, r); L.lingkar(ctx, p.x + 18, p.y + 13, 40, 26, ramp(l, tPS, 0.5)); L.panahTangan(ctx, KX + 40, 320, p.x + 70, p.y + 10, ramp(l, tPS + 0.3, 0.6), { lengkung: 60 }); }
    L.catatan(ctx, "PS = PowerShell ✓", KX, 200, { a: ramp(l, tPS, 0.5), w: 280, size: 30, warna: "#D8F0DF" });
    L.catatan(ctx, "Tanpa PS? Itu Command Prompt. Perintahnya lain, ada di GitHub.", KX, 470, { a: ramp(l, tCP, 0.5), w: 280, size: 26, warna: "#FFE1C7" });
    L.salin(ctx, "Perintah CMD", ramp(l, tG - 0.5, 0.5));
  };
  S.b2_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = P(), cK = L.tanda(Ld, "ketik", 1.2), cE = L.tanda(Ld, "enter", 5.6), tI = at(b, "Perintahnya adalah", 5), tE = at(b, "tekan Enter.", 21);
    // ketikan direkam 9 huruf/detik; di video dipanjangkan mengikuti narasi supaya penonton bisa ikut mengetik
    const T = L.cuplik(ctx, Ld, cK, cE - 0.01, l, tI, Math.max(4, tE - tI - 0.6), { w: 1360, tt, zoom: { r0: 5, r1: 6, z: 1.6, u: ramp(l, tI - 1, 0.8) * (1 - ramp(l, tE + 1.2, 0.8)), c: 30 } });
    if (l > tE) L.term(ctx, Ld, L.peta(l - tE, cE - 0.01, cE + 0.5, 0.5), { w: 1360, tt, zoom: { r0: 5, r1: 6, z: 1.6, u: 1 - ramp(l, tE + 1.2, 0.8), c: 30 } });
    L.kartuPrompt(ctx, "Perintah pasang", "irm https://claude.ai/install.ps1 | iex", 300, 770, 1100, { a: ramp(l, 0.8, 0.5), size: 40, ket: "PowerShell" });
    L.salin(ctx, "Perintah pasang", ramp(l, 0.6, 0.5), { x: 300, y: 1040 });
    const bag = [["irm", "ambil (unduh) skrip"], ["|", "teruskan ke"], ["iex", "jalankan skrip"]];
    bag.forEach(([k, s], i) => L.catatan(ctx, `${k}  →  ${s}`, KX, 200 + i * 150, { a: ramp(l, tI + 2 + i * 2.2, 0.5), w: 290, size: 26 }));
    L.tuts(ctx, ["Enter"], KX + 160, 700, { a: ramp(l, tE - 0.8, 0.4), tekan: l > tE && l < tE + 0.4 ? 1 : 0, align: "center" });
  };
  S.b2_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = P(), cE = L.tanda(Ld, "enter", 5.6), cP = L.tanda(Ld, "pasang", 15), cS = L.tanda(Ld, "selesai", 25), tD = at(b, "layar akan terlihat diam", 6), tC = at(b, "Installation complete.", 14);
    const T = L.cuplik(ctx, Ld, cE, cS + 0.5, l, 0.4, Math.max(4, tC - 0.6), { w: 1360, tt });
    L.catatan(ctx, "Layar diam = sedang mengunduh. Tunggu saja.", KX, 220, { a: ramp(l, tD, 0.5), w: 280, size: 28, warna: "#FFE1C7" });
    if (l > tC - 0.3) { const ct = cS + 0.5, r = L.barisDi(Ld, ct, /Installation complete/); if (r >= 0) { const p = L.sel(T, r); L.garisBawah(ctx, p.x, p.x + 25 * T.cw, p.y + T.ch + 4, ramp(l, tC - 0.3, 0.6), { warna: C.hijau }); } }
    L.lencana(ctx, "✓ terpasang", KX + 140, 640, { a: ramp(l, tC, 0.4), warna: C.hijau, align: "center", size: 30 });
  };
  S.b2_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = P(), cS = L.tanda(Ld, "selesai", 25), tL = at(b, "folder .local,", 5), tT = at(b, "Tutup jendela", 10.5), tB = at(b, "buka jendela PowerShell yang baru", 13);
    const keluar = ramp(l, tT, 0.6);
    ctx.save(); ctx.globalAlpha *= 1 - keluar * 0.85; ctx.translate(lerp(0, -60, keluar), lerp(0, 40, keluar));
    const T = L.term(ctx, Ld, cS + 0.5, { w: 1360, tt });
    const r = L.barisDi(Ld, cS + 0.5, /Location:/); if (r >= 0) { const p = L.sel(T, r); ctx.fillStyle = C.stabilo; ctx.globalAlpha *= ramp(l, tL - 0.6, 0.5) * 0.6; ctx.fillRect(p.x - 6, p.y - 2, 50 * T.cw, T.ch + 4); }
    ctx.restore();
    // tombol tutup disorot lalu jendela baru muncul
    if (l > tT - 0.6 && l < tT + 0.8) L.lingkar(ctx, L.TX + 1360 - 44, L.TY + 25, 36, 30, ramp(l, tT - 0.6, 0.4));
    const Lv = L.layar("versi_sintetis"); if (l > tB) L.term(ctx, Lv, 0.3, { w: 1360, tt, a: ramp(l, tB, 0.5), x: L.TX + 40, y: L.TY + 30 });
    L.catatan(ctx, "C:\\Users\\(nama kamu)\\.local\\bin", KX - 60, 260, { a: ramp(l, tL, 0.5), w: 340, size: 24 });
    L.catatan(ctx, "Langkah yang sering terlupa: tutup, lalu buka jendela baru!", KX - 60, 520, { a: ramp(l, tT - 1.2, 0.5), w: 340, size: 28, warna: "#FFD9CF" });
  };
  S.b2_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ldu = U(), asli = Ldu && Ldu.tanda && Ldu.tanda.b2_versi != null, Ld = asli ? Ldu : L.layar("versi_sintetis");
    const c0 = asli ? Ldu.tanda.b2_versi : L.tanda(Ld, "ketik", 1.2), c1 = asli ? c0 + 3 : L.tanda(Ld, "selesai", 4.4);
    const tK = at(b, "ketik claude --version,", 1.5), tV = at(b, "nomor versi", 7);
    const T = L.cuplik(ctx, Ld, c0, c1 + 0.3, l, tK, Math.max(3, tV - tK), { w: 1360, tt, x: L.TX + 40, y: L.TY + 30 });
    L.kartuPrompt(ctx, "Ketik", "claude --version", KX - 40, 220, 330, { a: ramp(l, tK - 0.4, 0.5), size: 34 });
    if (l > tV) { const r = L.barisDi(Ld, c1 + 0.3, /\(Claude Code\)/); if (r >= 0) { const p = L.sel(T, r); L.lingkar(ctx, p.x + 11 * T.cw, p.y + 13, 12 * T.cw, 28, ramp(l, tV, 0.6), { warna: C.hijau }); } }
    L.lencana(ctx, "berhasil terpasang", KX + 120, 560, { a: ramp(l, tV + 2, 0.4), warna: C.hijau, align: "center", size: 28 });
  };
  S.b2_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = U(), ada = Ld && Ld.tanda && Ld.tanda.b2_galat != null, tP = at(b, "belum masuk ke PATH.", 5), tM = at(b, "menutup semua jendela", 9), tF = at(b, "Fix your PATH", 16);
    if (ada) { const c0 = Ld.tanda.b2_galat; const T = L.cuplik(ctx, Ld, c0, c0 + 3.5, l, 0.3, 3.5, { w: 1360, tt });
      const r = L.barisDi(Ld, c0 + 3.5, /not recognized/); if (r >= 0) { const p = L.sel(T, r); L.garisBawah(ctx, p.x, p.x + 60 * T.cw, p.y + T.ch + 4, ramp(l, 1.5, 0.6)); } }
    else L.belum(ctx, "contoh galat asli (rekaman laptop)", { w: 1360 });
    t(ctx, "Kalau muncul “not recognized”:", KX - 40, 200, 30, { weight: 800, color: C.merah, a: ramp(l, 0.5, 0.4) });
    L.catatan(ctx, "1. Tutup SEMUA jendela terminal, lalu buka lagi.", KX - 40, 260, { a: ramp(l, tM, 0.5), w: 320, size: 26 });
    L.catatan(ctx, "2. Masih gagal? Ikuti “Fix your PATH” di dokumentasi resmi (link di deskripsi).", KX - 40, 470, { a: ramp(l, tF - 0.5, 0.5), w: 320, size: 26, warna: "#FFE1C7" });
  };
  S.b2_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tC = at(b, "satu perintah curl,", 3), tS = at(b, "sama persis.", 12);
    t(ctx, "Pakai macOS atau Linux?", 300, 230, 56, { weight: 800, a: ramp(l, 0.2, 0.5) });
    L.kartuPrompt(ctx, "Terminal macOS / Linux", "curl -fsSL https://claude.ai/install.sh | bash", 300, 330, 1300, { a: ramp(l, tC - 0.4, 0.5), size: 40 });
    L.salin(ctx, "Perintah macOS/Linux", ramp(l, tC, 0.5), { x: 300, y: 640 });
    L.catatan(ctx, "Setelah terpasang, langkah selanjutnya sama persis.", 900, 720, { a: ramp(l, tS - 2, 0.5), w: 600, size: 32, warna: "#D8F0DF" });
  };
  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
