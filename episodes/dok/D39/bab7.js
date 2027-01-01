/* D39 bab 7 — Catatan penutup: burung kecil, dua kolom diperiksa vs tidak dibaca, teropong di atas laptop,
   video terkait, keterbukaan + ajakan komentar, area layar akhir di kanan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d39, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  S.b7_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.kepala(ctx, "Catatan akhir pengamatan", l, 0.2);
    L.finch(ctx, 960, 520, 1.5, tt, { a: ramp(l, 0.3, 0.6), miring: Math.sin(tt * 1.5) * 0.05 });
    L.label(ctx, 1380, 400, 0.95, ["SPESIMEN NO. 1", "Umber Finch"], { a: ramp(l, 1.2, 0.5), w: 340, h: 120, size: 38 });
  };
  S.b7_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "memeriksa perangkat", 4), tC = at(b, "bukan isi chat", 6.5), tD = at(b, "diam-diam", 9.5);
    L.catatan(ctx, 220, 230, 680, 400, l, tP - 0.3, (x, y, w) => { t(ctx, "DIPERIKSA", 34, 64, 28, { mono: true, weight: 800, color: C.umber2, ls: 2 });
      ["perangkat keras", "tanda pengenal perangkat", "keamanan dan jaringan", "jumlah klik dan ketukan"].forEach((s, i) => t(ctx, "· " + s, 34, 140 + i * 64, 38, { weight: 800, color: C.pensil, fit: w - 70 })); }, { rot: -0.015 });
    L.catatan(ctx, 1000, 230, 680, 400, l, tC - 0.2, (x, y, w) => { t(ctx, "TIDAK DIBACA", 34, 64, 28, { mono: true, weight: 800, color: "#2F6E45", ls: 2 });
      ["isi chat", "huruf yang diketik", "posisi mouse"].forEach((s, i) => t(ctx, "· " + s, 34, 140 + i * 64, 38, { weight: 800, color: C.pensil })); t(ctx, "menurut Anthropic dan analisis independen", 34, 360, 24, { weight: 600, color: C.pensil2, fit: w - 70 }); }, { rot: 0.015 });
    L.stempel(ctx, "TETAPI DIJALANKAN DIAM-DIAM", 960, 740, l, tD, { size: 50 });
  };
  S.b7_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tH = at(b, "hak akses yang sama", 5), tP = at(b, "rasa percaya", 9), tK = at(b, "kebiasaan memeriksa", 11);
    L.laptop(ctx, 760, 520, 1.0, { layar: (x, y, w, h) => { ctx.fillStyle = "#EFEAE0"; ctx.fillRect(x, y, w, h); [0, 1, 2].forEach(i => { ctx.fillStyle = ["#8A5A36", "#4B4E8C", "#5E8C4A"][i]; ctx.beginPath(); ctx.roundRect(x + 60 + i * 120, y + 90, 80, 80, 16); ctx.fill(); }); } });
    // teropong di atas laptop
    ctx.save(); ctx.globalAlpha *= ramp(l, 0.3, 0.5); ctx.translate(760, 270 + Math.sin(tt * 1.4) * 4); ctx.fillStyle = "#2B2F36"; ctx.beginPath(); ctx.roundRect(-110, -40, 90, 80, 16); ctx.roundRect(20, -40, 90, 80, 16); ctx.fill(); ctx.fillStyle = "#4A505A"; ctx.fillRect(-20, -16, 40, 32);
    ctx.fillStyle = "#8FB8DE"; ctx.beginPath(); ctx.arc(-65, 30, 30, 0, Math.PI * 2); ctx.arc(65, 30, 30, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    L.label(ctx, 760, 820 - 20, 0.85, ["HAK AKSES SAMA DENGAN APLIKASI LAIN"], { a: ramp(l, tH, 0.4), w: 640, h: 70, size: 32, tali: false });
    L.catatan(ctx, 1240, 300, 500, 300, l, tP, (x, y, w) => { t(ctx, "rasa percaya", 34, 90, 44, { weight: 900, color: C.pensil }); t(ctx, "+", w / 2, 160, 56, { weight: 900, align: "center", color: C.umber2, a: ramp(l, tK - 0.3, 0.3) });
      t(ctx, "kebiasaan memeriksa", 34, 240, 44, { weight: 900, color: C.ungu, a: ramp(l, tK, 0.4), fit: w - 60 }); }, { rot: 0.02 });
  };
  S.b7_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "aturan riset AI Anthropic", 5.5), tS = at(b, "skill palsu", 9);
    L.kepala(ctx, "Tonton juga", l, 0.2);
    [[tA, "Cek fakta aturan riset AI Anthropic", "#4B4E8C"], [tS, "10.000 skill palsu untuk agen coding", "#8A5A36"]].forEach(([t0, s, col], i) => {
      L.catatan(ctx, 260 + i * 720, 300, 640, 420, l, t0 - 0.3, (x, y, w) => { ctx.fillStyle = col; ctx.fillRect(30, 30, w - 60, 230); ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.beginPath(); ctx.moveTo(w / 2 - 30, 110); ctx.lineTo(w / 2 + 40, 145); ctx.lineTo(w / 2 - 30, 180); ctx.closePath(); ctx.fill();
        L.para(ctx, s, 30, 320, 36, w - 60, { weight: 800 }); }, { rot: (i ? 1 : -1) * 0.015 }); });
  };
  S.b7_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { properti: false });
    const u = ramp(l, 0.2, 0.6), tK = at(b, "kolom komentar", 9), tP = at(b, "memperbarui aplikasimu", 13);
    L.catatan(ctx, 130, 190, 760, 330, l, 0.2, (x, y, w) => { t(ctx, "KETERBUKAAN", 40, 66, 26, { mono: true, weight: 800, color: C.pensil2, ls: 2 });
      L.para(ctx, "Dibuat dengan bantuan Claude. Narasi memakai suara sintetis.", 40, 140, 34, w - 80, { weight: 700 }); }, { rot: -0.01 });
    L.catatan(ctx, 130, 570, 760, 230, l, tK - 0.3, (x, y, w) => { t(ctx, "Status apa yang muncul", 40, 84, 40, { weight: 800 }); t(ctx, "di laptopmu? Tulis di komentar.", 40, 146, 40, { weight: 800, color: C.ungu, fit: w - 80 });
      t(ctx, "dan perbarui aplikasimu hari ini", 40, 200, 28, { weight: 700, color: C.umber2, a: ramp(l, tP, 0.4) }); }, { rot: 0.01 });
    // burung terbang ke kanan atas lalu pergi
    const f = clamp((l - (tP + 2)) / 3); if (f < 1) L.finch(ctx, lerp(980, 2100, eio(f)), lerp(820, 120, eio(f)), 0.8, tt, { sayap: true, a: 1 });
    ctx.save(); ctx.globalAlpha *= 0.35 * u; ctx.strokeStyle = C.pensil2; ctx.lineWidth = 3; ctx.setLineDash([16, 12]); ctx.strokeRect(1010, 200, 780, 300); ctx.strokeRect(1010, 540, 780, 300); ctx.restore();
  };
  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
