/* D39 bab 3 — Jawaban Anthropic: unggahan Osmani 27 & 28 Des, kutipan + terjemahan, "hanya jumlah", profil dari serpihan,
   artikel bantuan resmi (rentang tanggal, <10%, paket), pengecualian, penghapusan, pertanyaan terbuka. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d39, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  // kartu unggahan media sosial generik (tanpa logo)
  function post(ctx, x, y, w, h, l, t0, tgl, isi, o = {}) {
    L.catatan(ctx, x, y, w, h, l, t0, (x0, y0, ww) => {
      ctx.fillStyle = C.umber; ctx.beginPath(); ctx.arc(60, 64, 30, 0, Math.PI * 2); ctx.fill();
      t(ctx, "AO", 60, 75, 26, { weight: 900, color: C.putih, align: "center" });
      t(ctx, "Addy Osmani", 110, 58, 32, { weight: 900, color: C.pensil });
      t(ctx, "tim Claude Code · " + tgl, 110, 94, 24, { weight: 600, color: C.pensil2 });
      isi(ww);
    }, { rot: o.rot || -0.01, selotip: true, aksen: o.aksen });
  }
  S.b3_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tX = at(b, "di X", 6);
    L.label(ctx, 260, 250, 1.0, ["27 DESEMBER"], { w: 330, h: 90, size: 40, tali: false, rot: -0.05 });
    post(ctx, 560, 300, 820, 300, l, 0.6, "27 Des", ww => { t(ctx, "Menanggapi temuan modul", 40, 170, 34, { weight: 700, color: C.pensil });
      t(ctx, "di Claude Desktop …", 40, 216, 34, { weight: 700, color: C.pensil2 }); });
    L.stempel(ctx, "DI X", 1500, 320, l, tX, { size: 60 });
    L.finch(ctx, 1440, 700, 0.9, tt, { arah: -1, a: ramp(l, 1.2, 0.5) });
  };
  S.b3_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tU = at(b, "uji coba", 1.5), tF = at(b, "account farm", 4), tR = at(b, "menjual ulang", 8);
    L.kepala(ctx, "Alasannya, menurut Osmani", l, 0.1);
    L.catatan(ctx, 200, 280, 500, 200, l, tU, (x, y, w) => { t(ctx, "UJI COBA", 30, 64, 26, { mono: true, weight: 800, color: C.ungu, ls: 2 }); t(ctx, "pada sebagian akun", 30, 120, 34, { weight: 800, color: C.pensil }); t(ctx, "Claude Desktop", 30, 164, 34, { weight: 800, color: C.pensil2 }); }, { rot: -0.02 });
    // account farm: deretan akun kembar
    if (l > tF) { L.catatan(ctx, 760, 280, 520, 420, l, tF, (x, y, w) => { t(ctx, "ACCOUNT FARM", 30, 64, 26, { mono: true, weight: 800, color: C.ungu, ls: 2 }); t(ctx, "akun dibuat massal", 30, 112, 32, { weight: 700, color: C.pensil });
      for (let i = 0; i < 12; i++) { const cx = 70 + (i % 4) * 120, cy = 190 + Math.floor(i / 4) * 80, u = ramp(l, tF + 0.2 + i * 0.06, 0.3); if (u <= 0) continue; ctx.save(); ctx.globalAlpha *= u;
        ctx.fillStyle = C.umber2; ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(cx, cy + 40, 30, 18, 0, Math.PI, 0); ctx.fill(); ctx.restore(); } }, { rot: 0.015 }); }
    if (l > tR) L.catatan(ctx, 1340, 280, 400, 300, l, tR, (x, y, w) => { t(ctx, "JUAL ULANG", 30, 64, 26, { mono: true, weight: 800, color: C.ungu, ls: 2 }); t(ctx, "akses Claude", 30, 120, 34, { weight: 800, color: C.pensil });
      t(ctx, "Rp ???", 30, 210, 60, { weight: 900, color: C.umber2, mono: true }); }, { rot: -0.02 });
  };
  S.b3_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tC = at(b, "tidak membaca chat", 2), tM = at(b, "sudah dimatikan", 4.5);
    post(ctx, 220, 230, 1100, 420, l, 0.1, "27 Des", ww => {
      ["\"It didn't read your chats", "and we've turned off the test.\""].forEach((s, i) => t(ctx, s, 40, 190 + i * 56, 42, { weight: 800, color: C.pensil, italic: true }));
      t(ctx, "Pemeriksaan itu tidak membaca chat,", 40, 320, 32, { weight: 700, color: C.umber2 }); t(ctx, "dan uji cobanya sudah dimatikan.", 40, 364, 32, { weight: 700, color: C.umber2 }); });
    if (l > tC) { ctx.save(); ctx.globalAlpha *= ramp(l, tC, 0.4); ctx.strokeStyle = C.ungu; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(262, 438); ctx.lineTo(262 + 640 * clamp((l - tC) / 0.6), 438); ctx.stroke(); ctx.restore(); }
    L.stempel(ctx, "DIMATIKAN", 1560, 420, l, tM, { size: 56 });
    L.sumber(ctx, "Addy Osmani di X, 27 Desember 2026", ramp(l, 0.4, 0.5));
  };
  S.b3_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tH = at(b, "hanya menghitung", 3), tT = at(b, "tanpa membaca huruf", 6.5);
    // keyboard + penghitung angka
    ctx.save(); ctx.translate(560, 420); ctx.fillStyle = "#4A4F57"; ctx.beginPath(); ctx.roundRect(-300, -100, 600, 200, 18); ctx.fill();
    for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) { const on = l > tH && Math.floor(tt * 7 + r * 5 + c * 3) % 17 === 0; ctx.fillStyle = on ? "#E3B341" : "#C9CED4"; ctx.fillRect(-280 + c * 47, -84 + r * 42, 38, 32); } ctx.restore();
    if (l > tH) { const n = Math.floor((l - tH) * 9); L.catatan(ctx, 330, 590, 460, 170, l, tH, (x, y, w) => { t(ctx, "ketukan: " + n, 30, 76, 44, { mono: true, weight: 900, color: C.umber2 }); t(ctx, "klik mouse: " + Math.floor(n / 3), 30, 132, 32, { mono: true, weight: 700, color: C.pensil2 }); }, { selotip: false }); }
    // jendela chat terkunci
    L.jendela(ctx, 1060, 260, 640, 420, "Chat");
    [[0, 360], [1, 280], [0, 400]].forEach(([k, w], i) => { ctx.fillStyle = k ? "#DCEBFF" : "#EDE8DF"; ctx.beginPath(); ctx.roundRect(k ? 1660 - w : 1100, 340 + i * 100, w, 70, 16); ctx.fill(); });
    if (l > tT) { ctx.save(); ctx.globalAlpha *= ramp(l, tT, 0.4); ctx.fillStyle = "rgba(243,235,216,0.65)"; ctx.fillRect(1060, 300, 640, 380); ctx.restore(); L.gembok(ctx, 1380, 480, 1.3, false, { a: ramp(l, tT, 0.4) });
      L.label(ctx, 1380, 760, 0.9, ["HANYA JUMLAH,", "bukan isi"], { a: ramp(l, tT + 0.4, 0.4), w: 360, h: 120, size: 36, tali: false }); }
  };
  S.b3_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tN = at(b, "nama pengguna", 4), tF = at(b, "folder", 5), tJ = at(b, "pengaturan jaringan", 6), tG = at(b, "menggambarkan", 8);
    const kartu = [[tN, "nama pengguna", "dewi-lab"], [tF, "folder", "C:\\Users\\…"], [tJ, "jaringan", "Wi-Fi Sekolah"]];
    L.kepala(ctx, "Tanpa membaca chat pun …", l, 0.3);
    kartu.forEach(([t0, j, v], i) => { const x0 = 220 + i * 120, y0 = 310 + i * 160, u = clamp((l - tG) / 1.0), x = lerp(x0, 1180, eio(u)), y = lerp(y0, 330 + i * 120, eio(u));
      L.catatan(ctx, x, y, 420, 130, l, t0, (xx, yy, w) => { t(ctx, j.toUpperCase(), 26, 48, 22, { mono: true, weight: 800, color: C.ungu, ls: 2 }); t(ctx, v, 26, 100, 34, { weight: 800, color: C.pensil, mono: true }); }, { rot: (i - 1) * 0.03, selotip: false }); });
    if (l > tG) { const u = ramp(l, tG + 0.8, 0.5); ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = C.umber; ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.roundRect(1140, 290, 500, 430, 20); ctx.stroke(); ctx.setLineDash([]);
      // siluet orang
      ctx.fillStyle = C.pensil2; ctx.globalAlpha *= 0.85; ctx.beginPath(); ctx.arc(760, 400, 80, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(760, 600, 150, 110, 0, Math.PI, 0); ctx.fill(); ctx.restore();
      L.panah(ctx, 1130, 500, 950, 500, C.umber2, ramp(l, tG + 1, 0.4), { lw: 7 });
      t(ctx, "profil pemakai", 760, 680, 38, { weight: 800, align: "center", color: C.pensil, a: u }); }
  };
  S.b3_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "dimatikan", 6), tS = at(b, "standar yang lebih tinggi", 10);
    post(ctx, 240, 230, 1000, 440, l, 0.1, "28 Des", ww => {
      t(ctx, "\"was not involved\"", 40, 180, 40, { weight: 800, color: C.pensil, italic: true });
      t(ctx, "\"did push for them to be turned off\"", 40, 240, 40, { weight: 800, color: C.pensil, italic: true, fit: ww - 80 });
      t(ctx, "\"hold a higher bar in the future\"", 40, 300, 40, { weight: 800, color: C.pensil, italic: true, a: ramp(l, tS - 0.3, 0.4) });
      t(ctx, "tidak terlibat · mendorong dimatikan · standar lebih tinggi", 40, 380, 28, { weight: 700, color: C.umber2, fit: ww - 80, a: ramp(l, tD, 0.5) }); }, { rot: 0.01 });
    L.sumber(ctx, "Addy Osmani di X, 28 Desember 2026 (dikutip Digital Trends)", ramp(l, 0.4, 0.5));
    L.finch(ctx, 1500, 620, 0.9, tt, { arah: -1, a: ramp(l, 0.8, 0.5) });
  };
  S.b3_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "artikel bantuan", 1.5), tR = at(b, "lima belas", 5), tP = at(b, "kurang dari sepuluh persen", 9), tK = at(b, "Free", 11);
    L.catatan(ctx, 200, 210, 620, 150, l, tA, (x, y, w) => { t(ctx, "ARTIKEL BANTUAN RESMI", 30, 56, 24, { mono: true, weight: 800, color: C.ungu, ls: 2 }); t(ctx, "Removing a fraud prevention test", 30, 112, 32, { weight: 800, color: C.pensil, fit: w - 60 }); }, { rot: -0.015 });
    // garis waktu 15–27 Des
    if (l > tR) { const u = clamp((l - tR) / 1.2), x0 = 260, x1 = 1660, y = 520; ctx.save(); ctx.strokeStyle = C.pensil; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
      for (let d = 13; d <= 29; d++) { const x = lerp(x0, x1, (d - 13) / 16); ctx.beginPath(); ctx.moveTo(x, y - 12); ctx.lineTo(x, y + 12); ctx.stroke(); if (d % 2 === 1) t(ctx, String(d), x, y + 52, 26, { mono: true, weight: 700, align: "center", color: C.pensil2 }); }
      const a = lerp(x0, x1, 2 / 16), bb = lerp(x0, x1, 14 / 16); ctx.fillStyle = D.hexA(C.umber, 0.35); ctx.fillRect(a, y - 30, (bb - a) * eout(u), 60); ctx.restore();
      t(ctx, "15–27 DESEMBER", (a + bb) / 2, y - 56, 36, { weight: 900, align: "center", color: C.umber2, a: u }); }
    if (l > tP) L.hitung(ctx, 10, 560, 760, 110, l, tP, 0.8, { ket: "", col: C.ungu });
    if (l > tP) t(ctx, "< ", 430, 760, 110, { weight: 900, color: C.ungu, mono: true, a: ramp(l, tP, 0.4) }), t(ctx, "% akun", 640, 760, 60, { weight: 800, color: C.ungu, a: ramp(l, tP, 0.4) });
    ["Free", "Pro", "Max", "Ultra"].forEach((p, i) => L.label(ctx, 1080 + i * 170, 730, 0.8, [p], { a: ramp(l, tK + i * 0.25, 0.3), w: 150, h: 76, size: 36, tali: false, rot: (i % 2 ? 1 : -1) * 0.04 }));
  };
  S.b3_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tT = at(b, "tidak berjalan", 2.5);
    L.kepala(ctx, "Tidak berjalan pada:", l, 0.1);
    ["Team", "Enterprise", "API", "Claude for Government", "Claude Code di terminal"].forEach((p, i) => { const t0 = tT + i * 0.5, x = 260 + (i % 2) * 720, y = 300 + Math.floor(i / 2) * 160;
      L.catatan(ctx, x, y, 640, 120, l, t0, (xx, yy, w) => { t(ctx, p, 34, 78, 40, { weight: 800, color: C.pensil, fit: w - 140 }); }, { selotip: false, rot: (i % 2 ? 1 : -1) * 0.01 });
      const u = ramp(l, t0 + 0.3, 0.3); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = "#3F8F5A"; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + 560, y + 62); ctx.lineTo(x + 585, y + 88); ctx.lineTo(x + 620, y + 36); ctx.stroke(); ctx.restore(); } });
  };
  S.b3_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tH = at(b, "sedang dihapus", 3), tP = at(b, "pembaruan aplikasi", 6), tM = at(b, "aplikasi HP", 9);
    // tempat sampah
    const u1 = ramp(l, tH - 0.2, 0.4); if (u1 > 0) { ctx.save(); ctx.globalAlpha *= u1; ctx.translate(460, 520); ctx.fillStyle = "#8B8F95"; ctx.beginPath(); ctx.moveTo(-110, -120); ctx.lineTo(110, -120); ctx.lineTo(90, 150); ctx.lineTo(-90, 150); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#6E7278"; ctx.fillRect(-130, -150, 260, 30);
      for (let i = 0; i < 4; i++) { const k = (tt * 0.7 + i * 0.25) % 1; ctx.fillStyle = C.kertas; ctx.globalAlpha = u1 * (1 - k); ctx.fillRect(-40 + i * 12, -330 + k * 200, 70, 50); } ctx.restore(); t(ctx, "data dihapus", 460, 740, 36, { weight: 800, align: "center", color: C.pensil, a: u1 }); }
    // panah pembaruan
    const u2 = ramp(l, tP - 0.3, 0.4); if (u2 > 0) { ctx.save(); ctx.globalAlpha *= u2; ctx.translate(960, 500); ctx.rotate(tt * 1.5); ctx.strokeStyle = C.umber2; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, 0, 100, 0.3, Math.PI * 1.7); ctx.stroke(); ctx.fillStyle = C.umber2; ctx.beginPath(); ctx.moveTo(100, -60); ctx.lineTo(130, 10); ctx.lineTo(60, 0); ctx.closePath(); ctx.fill(); ctx.restore();
      t(ctx, "kode dikeluarkan", 960, 740, 36, { weight: 800, align: "center", color: C.pensil, a: u2 }); }
    // HP
    const u3 = ramp(l, tM - 0.3, 0.4); if (u3 > 0) { ctx.save(); ctx.globalAlpha *= u3; ctx.fillStyle = "#2B2F36"; ctx.beginPath(); ctx.roundRect(1380, 330, 220, 400, 30); ctx.fill(); ctx.fillStyle = "#EFEAE0"; ctx.fillRect(1398, 370, 184, 320);
      ctx.fillStyle = "#9AA0A6"; ctx.beginPath(); ctx.roundRect(1430, 500, 120, 56, 28); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(1460, 528, 22, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      t(ctx, "di HP: dimatikan", 1490, 790, 34, { weight: 800, align: "center", color: C.pensil, a: u3 }); }
  };
  S.b3_10 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tJ = at(b, "jumlah pasti", 3.5), tL = at(b, "berapa lama", 6), tB = at(b, "memblokir akun", 9);
    L.kepala(ctx, "Belum terjawab", l, 0.1);
    [[tJ, "Berapa pengguna yang terkena?"], [tL, "Berapa lama data disimpan?"], [tB, "Data mana yang dipakai untuk memblokir akun?"]].forEach(([t0, s], i) => {
      L.catatan(ctx, 260 + i * 40, 280 + i * 165, 1100, 130, l, t0, (x, y, w) => { t(ctx, (i + 1) + ".", 30, 82, 48, { weight: 900, color: C.ungu }); t(ctx, s, 100, 82, 40, { weight: 800, color: C.pensil, fit: w - 140 }); }, { rot: (i - 1) * 0.012 });
      L.stempel(ctx, "?", 1500 + i * 30, 340 + i * 165, l, t0 + 0.4, { size: 64, rot: (i - 1) * 0.15 }); });
  };
  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
