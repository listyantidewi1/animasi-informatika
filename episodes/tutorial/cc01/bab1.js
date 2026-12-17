/* CC01 bab 1 — apa itu Claude Code (chat di browser vs agen di folder proyek), izin, dan yang perlu disiapkan
   (laptop, paket berbayar: harga dicek Desember 2026, Git for Windows, versi lain). Semua digambar sebagai catatan di buku tulis. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.cc, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  // jendela chat generik di browser
  function chat(ctx, x, y, w, h, a, l, t0) {
    if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    L.browser(ctx, null, x, y, w, h, { alamat: "claude.ai" });
    ctx.fillStyle = "#F7F5F0"; ctx.fillRect(x, y + 64, w, h - 64);
    ctx.fillStyle = "#E8E2D6"; ctx.beginPath(); ctx.roundRect(x + w - 420, y + 100, 380, 70, 16); ctx.fill();
    t(ctx, "Buatkan website warung…", x + w - 400, y + 145, 26, { weight: 600 });
    ctx.fillStyle = "#1E1E1E"; ctx.beginPath(); ctx.roundRect(x + 40, y + 200, w - 80, 250, 12); ctx.fill();
    ["<!DOCTYPE html>", "<html lang=\"id\">", "<head>", "  <title>Warung Bu Tini</title>", "…"].forEach((s, i) => t(ctx, s, x + 64, y + 244 + i * 44, 24, { mono: true, weight: 500, color: "#D4D4D4" }));
    ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.roundRect(x + w - 170, y + 214, 110, 40, 8); ctx.fill(); t(ctx, "Salin", x + w - 115, y + 242, 22, { weight: 700, align: "center" });
    ctx.restore();
  }
  function ikonFile(ctx, nama, x, y, a, warna) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = warna || C.tinta2; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 70, y); ctx.lineTo(x + 96, y + 26); ctx.lineTo(x + 96, y + 120); ctx.lineTo(x, y + 120); ctx.closePath(); ctx.fill(); ctx.stroke();
    t(ctx, nama, x + 48, y + 160, 24, { mono: true, weight: 700, align: "center" }); ctx.restore(); }
  S.b1_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "Di sana,", 4), tK = at(b, "menyalin kodenya", 8);
    t(ctx, "Claude di browser", 300, 190, 50, { weight: 800, a: ramp(l, 0.2, 0.5) });
    chat(ctx, 260, 230, 980, 560, ramp(l, 0.4, 0.6), l, 0);
    L.panahTangan(ctx, 1240, 450, 1500, 520, ramp(l, tK, 0.7), { lengkung: -50 });
    ikonFile(ctx, "index.html", 1530, 470, ramp(l, tK + 0.4, 0.4));
    L.catatan(ctx, "salin-tempel sendiri, satu per satu", 1430, 720, { a: ramp(l, tK + 0.6, 0.5), w: 360, size: 28 });
  };
  S.b1_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tT = at(b, "di terminal", 3.5), tF = at(b, "folder proyek.", 6), tB = at(b, "membaca file", 8.5), tN = at(b, "membuat file baru", 9.8), tU = at(b, "mengubah kode", 11), tJ = at(b, "menjalankan perintah", 12.3), tP = at(b, "seperti seorang programmer", 14.5);
    t(ctx, "Claude Code", 300, 190, 50, { weight: 800, color: C.jingga, a: ramp(l, 0.2, 0.5) });
    // folder besar berisi terminal
    const a = ramp(l, tF - 0.8, 0.6);
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#F2C14E"; ctx.beginPath(); ctx.moveTo(260, 300); ctx.lineTo(520, 300); ctx.lineTo(560, 340); ctx.lineTo(1240, 340); ctx.lineTo(1240, 900); ctx.lineTo(260, 900); ctx.closePath(); ctx.fill();
    t(ctx, "C:\\belajar\\warung-bu-tini", 290, 330, 26, { mono: true, weight: 700, color: "#5A4510" }); ctx.restore();
    ctx.save(); ctx.globalAlpha *= ramp(l, tT - 0.5, 0.5); ctx.fillStyle = C.term; ctx.beginPath(); ctx.roundRect(320, 390, 860, 440, 12); ctx.fill();
    t(ctx, "PS C:\\belajar\\warung-bu-tini> claude", 350, 440, 26, { mono: true, weight: 500, color: "#CCCCCC" });
    t(ctx, "✻ Claude Code", 350, 500, 30, { mono: true, weight: 700, color: C.jingga });
    t(ctx, "> buat website untuk Warung Bu Tini…", 350, 790, 26, { mono: true, weight: 500, color: "#CCCCCC" }); ctx.restore();
    [["membaca file", tB, "📖"], ["membuat file baru", tN, "📄"], ["mengubah kode", tU, "✏️"], ["menjalankan perintah", tJ, ">_"]].forEach(([s, t0, ik], i) => {
      const p = L19.pop(l, t0 - 0.1); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(1330, 330 + i * 130); ctx.scale(0.8 + 0.2 * p.sp, 0.8 + 0.2 * p.sp);
      ctx.fillStyle = "#FFFFFF"; ctx.shadowColor = "rgba(60,40,10,0.2)"; ctx.shadowBlur = 12; ctx.beginPath(); ctx.roundRect(0, -46, 470, 92, 14); ctx.fill(); ctx.shadowColor = "transparent";
      t(ctx, ik, 34, 14, 36, { weight: 800, mono: ik === ">_" }); t(ctx, s, 100, 14, 36, { weight: 700 }); ctx.restore(); });
    L.catatan(ctx, "seperti programmer di sebelahmu", 1330, 870, { a: ramp(l, tP, 0.5), w: 400, size: 28, warna: "#D8F0DF" });
  };
  S.b1_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tI = at(b, "melewati izin.", 4), tL = at(b, "bertanya dulu", 9);
    // kotak dialog izin (tulisan sama dengan Claude Code, digambar ulang sederhana)
    const a = ramp(l, 0.4, 0.6); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.term; ctx.beginPath(); ctx.roundRect(300, 240, 1100, 520, 14); ctx.fill();
    ctx.strokeStyle = "#5B6BC0"; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(330, 270, 1040, 460, 10); ctx.stroke();
    t(ctx, "Create file", 370, 330, 30, { mono: true, weight: 700, color: "#E6E6E6" });
    t(ctx, "index.html", 370, 380, 28, { mono: true, weight: 500, color: "#9A9A9A" });
    t(ctx, "Do you want to create index.html?", 370, 470, 32, { mono: true, weight: 700, color: "#E6E6E6" });
    ["❯ 1. Yes", "  2. Yes, allow all edits during this session", "  3. No, and tell Claude what to do differently"].forEach((s, i) =>
      t(ctx, s, 370, 540 + i * 52, 28, { mono: true, weight: i ? 500 : 700, color: i ? "#BDBDBD" : "#8AB4F8" }));
    ctx.restore();
    L.lingkar(ctx, 680, 460, 340, 42, ramp(l, tI, 0.6));
    L.catatan(ctx, "Kamu yang memutuskan: boleh atau tidak.", 1450, 320, { a: ramp(l, tL - 0.5, 0.5), w: 330, size: 30 });
    t(ctx, "(contoh tampilan; nanti kita lihat yang asli)", 850, 820, 26, { weight: 600, color: C.tinta2, align: "center", a: ramp(l, 1, 0.5) });
  };
  function daftar(ctx, judul, items, l, x, y, o = {}) { t(ctx, judul, x, y, 46, { weight: 800, color: o.warna || C.tinta, a: ramp(l, 0.2, 0.5) });
    items.forEach(([s, t0, tanda, col], i) => { const yy = y + 100 + i * 92, a = ramp(l, t0 - 0.2, 0.4); t(ctx, tanda || "✓", x + 10, yy, 46, { weight: 900, color: col || C.hijau, a });
      t(ctx, s, x + 80, yy, 40, { weight: 600, a, fit: o.w || 1100 }); }); }
  S.b1_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    t(ctx, "1", 230, 260, 160, { weight: 900, color: C.jingga, a: ramp(l, 0.2, 0.4) });
    daftar(ctx, "Laptop", [["Windows 10 versi 1809 ke atas, atau Windows 11", at(b, "Windows 10", 3)], ["RAM minimal 4 GB", at(b, "RAM minimal", 10)], ["Koneksi internet", at(b, "koneksi internet.", 13)]], l, 400, 220);
    ctx.save(); ctx.globalAlpha *= ramp(l, 1, 0.6); L19.laptop ? L19.laptop(ctx, 1520, 720, 1.1, l, tt, {}) : 0; ctx.restore();
  };
  S.b1_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    t(ctx, "2", 230, 260, 160, { weight: 900, color: C.jingga });
    t(ctx, "Akun Claude berbayar", 400, 220, 46, { weight: 800 });
    const tF = at(b, "paket Free", 3), tP = at(b, "adalah Pro", 7.5), tY = at(b, "bila dibayar tahunan", 12), tC = at(b, "Harga ini kami cek", 15);
    const kartu = (x, nama, harga, sub, ok, t0, sorot) => { const p = L19.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, 330); ctx.rotate(ok ? 0.01 : -0.015);
      ctx.fillStyle = "#FFFFFF"; ctx.shadowColor = "rgba(60,40,10,0.22)"; ctx.shadowBlur = 20; ctx.fillRect(0, 0, 560, 420); ctx.shadowColor = "transparent";
      if (sorot) { ctx.strokeStyle = C.hijau; ctx.lineWidth = 6; ctx.strokeRect(0, 0, 560, 420); }
      t(ctx, nama, 40, 80, 54, { weight: 900 }); t(ctx, harga, 40, 190, 64, { weight: 900, color: ok ? C.hijau : C.tinta2 });
      L19.para(ctx, sub, 40, 270, 32, 480, { weight: 600, color: C.tinta2 });
      t(ctx, ok ? "✓" : "✗", 480, 90, 70, { weight: 900, color: ok ? C.hijau : C.merah }); ctx.restore(); };
    kartu(400, "Free", "Rp0", "tidak termasuk Claude Code", false, tF - 0.3);
    kartu(1060, "Pro", "$20 / bulan", l > tY - 0.3 ? "atau $17 / bulan bila dibayar tahunan" : "paket termurah untuk Claude Code", true, tP - 0.3, true);
    L.catatan(ctx, "Dicek Desember 2026 — periksa lagi di halaman harga resmi.", 1060, 800, { a: ramp(l, tC, 0.5), w: 520, size: 26, warna: "#FFE1C7" });
  };
  S.b1_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    t(ctx, "3", 230, 260, 160, { weight: 900, color: C.jingga });
    const tT = at(b, "tidak wajib", 4), tA = at(b, "sangat dianjurkan", 6), tP = at(b, "perintah terminal", 10), tB = at(b, "bab sepuluh.", 14);
    daftar(ctx, "Git for Windows", [["tidak wajib", tT, "○", C.tinta2], ["tetapi sangat dianjurkan", tA, "★", C.jingga], ["dipakai Claude untuk perintah terminal", tP], ["kita pakai di bab 10", tB]], l, 400, 220);
    L.catatan(ctx, "Tanpa Git, Claude Code memakai PowerShell.", 1300, 780, { a: ramp(l, tP + 0.6, 0.5), w: 440, size: 26 });
  };
  S.b1_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "aplikasi desktop", 3), tV = at(b, "VS Code.", 6), tT = at(b, "versi terminal", 9), tM = at(b, "terasa mudah.", 16);
    t(ctx, "Satu Claude Code, tiga tempat", 300, 200, 50, { weight: 800 });
    [["Terminal", "dipakai di video ini", tT, true], ["Aplikasi desktop", "", tD, false], ["Extension VS Code", "", tV, false]].forEach(([n, s, t0, pilih], i) => {
      const p = L19.pop(l, t0 - 0.2); if (p.a <= 0) return; const x = 300 + i * 500; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, 320);
      ctx.fillStyle = "#FFFFFF"; ctx.shadowColor = "rgba(60,40,10,0.2)"; ctx.shadowBlur = 16; ctx.fillRect(0, 0, 440, 340); ctx.shadowColor = "transparent";
      ctx.fillStyle = i === 0 ? C.term : i === 1 ? "#EDE7DA" : "#1F2733"; ctx.fillRect(30, 30, 380, 200);
      t(ctx, i === 0 ? ">_" : i === 1 ? "▣" : "{ }", 220, 160, 70, { mono: true, weight: 800, color: i === 1 ? C.tinta2 : "#DDDDDD", align: "center" });
      t(ctx, n, 220, 290, 36, { weight: 800, align: "center" }); ctx.restore();
      if (pilih) { L.lingkar(ctx, x + 220, 490, 270, 210, ramp(l, t0 + 0.4, 0.7), { warna: C.jingga }); t(ctx, s, x + 220, 730, 30, { weight: 700, color: C.jingga, align: "center", a: ramp(l, t0 + 0.6, 0.4) }); } });
    L.catatan(ctx, "Paham versi terminal → versi lain terasa mudah", 1180, 800, { a: ramp(l, tM - 2, 0.5), w: 520, size: 28, warna: "#D8F0DF" });
  };
  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
