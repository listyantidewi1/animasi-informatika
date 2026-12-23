/* D32 bab 6 — Kalau Opus 5.6 diberi alat yang lebih kuat: film Maling Tempe versi boneka (film-mainan/, Python + Blender, tanpa
   kartu grafis). Pertanyaan, alat baru, film utuh satu layar penuh dengan efek suara, putaran perbaikan (gambar uji pertama dan
   hasil akhir), 288 gambar yang dirender satu per satu, lalu catatan jujur bahwa film ini tidak ikut dinilai. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d32, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, pop = L.pop;
  const S = {}, ACAK = L.ACAK;
  const gambar = (ctx, n, x, y, w, h) => { const im = K.aset && K.aset.img[n]; if (im && im.naturalWidth) ctx.drawImage(im, x, y, w, h); };
  function tanda(ctx, s, x, y, col) { ctx.save(); ctx.font = `800 32px ${L.SANS}`; const w = ctx.measureText(s).width + 44;
    ctx.fillStyle = "rgba(5,8,18,0.85)"; ctx.beginPath(); ctx.roundRect(x, y, w, 58, 10); ctx.fill(); ctx.fillStyle = col; ctx.fillRect(x, y, 8, 58);
    t(ctx, s, x + 24, y + 40, 32, { weight: 800, color: C.krem }); ctx.restore(); }
  // detik film boneka: diputar utuh di b6_3 mulai sesaat setelah kalimat selesai
  const mulaiFilm = b => D.speechEnd(b) + 0.7;

  S.b6_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tW = at(b, "empat puluh lima", 4), tB = at(b, "di browser", 8), tQ = at(b, "Bagaimana hasilnya", 9), tA = at(b, "alat yang lebih kuat", 11.5), tR = at(b, "berkali-kali", 14);
    const lw = 480, lh = 270, gap = 60, x0 = 960 - (lw * 3 + gap * 2) / 2, y = 260, red = 1 - 0.55 * ramp(l, tQ, 0.6);
    ctx.save(); ctx.globalAlpha *= red;
    ACAK.forEach((k, i) => { const x = x0 + i * (lw + gap);
      L.layar(ctx, x, y, lw, lh, tt, (cx, cy, cw, ch) => L.film(ctx, k, (6 + tt * 0.8 + i * 4) % 22, cx, cy, cw, ch));
      t(ctx, L.MODEL[k][0], x + lw / 2, y + lh + 70, 40, { weight: 900, color: L.MODEL[k][1], align: "center" }); });
    L.pil(ctx, "45 menit per film", 660, 690, C.krem, l, tW, { size: 34 }); L.pil(ctx, "harus jalan di browser", 1260, 690, C.krem, l, tB, { size: 34 });
    ctx.restore();
    L.spanduk(ctx, "Bagaimana kalau batasnya dilonggarkan?", l, tQ, { y: 160, size: 50 });
    L.pil(ctx, "alat yang lebih kuat", 640, 850, C.bohlam, l, tA, { size: 40 });
    L.pil(ctx, "boleh memperbaiki berkali-kali", 1270, 850, C.bohlam, l, tR, { size: 40 });
  };
  S.b6_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 });
    const tP = at(b, "kode Python", 5.5), tB = at(b, "Blender", 7), tG = at(b, "gaya film boneka", 11), tS = at(b, "Setiap gambar", 13), tH = at(b, "jauh lebih halus", 18);
    L.spanduk(ctx, "Cerita sama, alat baru", l, 0.2, { y: 150, size: 50 });
    L.panel(ctx, 120, 250, 780, 520, { a: ramp(l, tP - 0.4, 0.5), col: C.o56, isi: (x, y, w) => {
      t(ctx, "film.py", x + 36, y + 58, 30, { mono: true, weight: 800, color: C.bohlam });
      ["def gerak_kucing(k, t):", "    if t < 19.6:", "        # membeku seperti patung", "        # keberuntungan", "        lepas = t >= 15.6", "        ayun = 0.28 * math.sin(", "            (t - 14.0) * 5.0)"].forEach((s, i) =>
        t(ctx, s.slice(0, Math.floor(s.length * clamp((l - tP - i * 0.45) / 0.6))), x + 36, y + 124 + i * 54, 33, { mono: true, weight: 600, color: s.includes("#") ? "#8FB89A" : C.krem })); } });
    const u = ramp(l, 0.5, 0.6);
    L.layar(ctx, 960, 250, 840, 472, tt, (cx, cy, cw, ch) => {
      // gambar terisi kotak demi kotak, seperti proses render
      const n = Math.floor(96 * clamp((l - tB - 0.2) / 2.2)); ctx.fillStyle = "#1A1F2E"; ctx.fillRect(cx, cy, cw, ch);
      if (n < 96) { L.film(ctx, "o56", 9 + l * 0.8, cx, cy, cw, ch); if (n < 30) tanda(ctx, "film uji Opus 5.6", cx + 20, cy + 20, C.o56); }
      ctx.save(); ctx.beginPath(); for (let i = 0; i < 96; i++) { const j = (i * 37) % 96; if (i < n) ctx.rect(cx + (j % 12) * cw / 12, cy + Math.floor(j / 12) * ch / 8, cw / 12 + 0.6, ch / 8 + 0.6); } ctx.clip();
      L.film(ctx, "mnk", l < tS ? 7.6 : 7.6 + (l - tS) * 0.6, cx, cy, cw, ch); ctx.restore(); }, { a: u });
    L.pil(ctx, "Python + Blender (gratis)", 510, 850, C.bohlam, l, tB + 0.3, { size: 36 });
    L.pil(ctx, "gaya film boneka", 1130, 850, C.krem, l, tG, { size: 36 });
    L.pil(ctx, "bulu dan cahaya lebih halus", 1560, 850, C.benar, l, tH, { size: 36, ink: C.krem });
  };
  S.b6_3 = function (ctx, b, l, tt) {
    const m = mulaiFilm(b), u = eio(clamp((l - m + 0.9) / 0.9)), s = clamp(l - m, 0, 23.99);
    L.latar(ctx, tt, { gelap: 0.35 });
    const lw = lerp(1180, 1920, u), lh = lw * 9 / 16, x = 960 - lw / 2, y = lerp(170, 0, u);
    const isi = (cx, cy, cw, ch) => { L.film(ctx, "mnk", s, cx, cy, cw, ch); };
    if (u < 1) L.layar(ctx, x, y, lw, lh, tt, isi); else isi(0, 0, 1920, 1080);
    if (l < m - 0.4) L.spanduk(ctx, "Maling Tempe, versi boneka", l, 0.4, { y: 930, size: 58 });
  };
  S.b6_3.noCam = true;
  K.d32tanpaHud = (b, l) => b.id === "b6_3" && l > mulaiFilm(b) - 0.9;
  S.b6_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.25 });
    const tU = at(b, "gambar uji pertama", 3), tJ = at(b, "terlalu jingga", 5), tM = at(b, "setengah tertutup", 7.5), tE = at(b, "gundul", 9), tL = at(b, "melihat hasil", 11), tP = at(b, "enam putaran", 16);
    const w = 1180, h = 664, x = 370, y = 150, buka = eio(clamp((l - tL - 0.6) / 2.6));
    L.layar(ctx, x, y, w, h, tt, (cx, cy, cw, ch) => {
      const mata = l > tM - 0.4 && l < tL; gambar(ctx, mata ? "boneka_uji_68" : "boneka_uji_186", cx, cy, cw, ch);
      if (l < tU - 0.2) L.film(ctx, "mnk", 15.5, cx, cy, cw, ch);
      if (buka > 0) { ctx.save(); ctx.beginPath(); ctx.rect(cx, cy, cw * buka, ch); ctx.clip(); L.film(ctx, "mnk", 15.5, cx, cy, cw, ch); ctx.restore();
        if (buka < 1) { ctx.fillStyle = C.bohlam; ctx.fillRect(cx + cw * buka - 4, cy, 8, ch); } }
      if (l >= tU - 0.2 && buka < 0.75) tanda(ctx, "gambar uji pertama", cx + cw - 370, cy + 20, C.salah);
      if (l < tU - 0.2 || buka > 0.35) tanda(ctx, "hasil akhir", cx + 20, cy + 20, C.benar); });
    const ak = 1 - ramp(l, tL, 0.4);
    ctx.save(); ctx.globalAlpha *= ak;
    [["warna terlalu jingga", 500, tJ], ["mata setengah tertutup", 960, tM], ["ekor gundul", 1380, tE]].forEach(([s, px, t0]) => L.pil(ctx, s, px, 940, C.salah, l, t0, { size: 34, ink: C.krem })); ctx.restore();
    if (l > tP - 1.6) for (let i = 0; i < 6; i++) { const p = pop(l, tP - 1.4 + i * 0.22); if (p.a <= 0) continue; const px = 960 + (i - 2.5) * 110; ctx.save(); ctx.globalAlpha *= p.a;
      ctx.fillStyle = C.benar; ctx.beginPath(); ctx.arc(px, 935, 40 * p.sp, 0, Math.PI * 2); ctx.fill(); t(ctx, String(i + 1), px, 950, 42, { weight: 900, color: C.krem, align: "center" }); ctx.restore(); }
  };
  S.b6_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 });
    const tK = at(b, "tanpa kartu grafis", 2.5), tS = at(b, "setengah menit", 6), tN = at(b, "dua ratus delapan", 9), tJ = at(b, "dua setengah jam", 14);
    L.spanduk(ctx, "288 gambar, dirender satu per satu", l, 0.3, { y: 140, size: 48 });
    const w = 1500, h = w * 480 / 1728, x = 960 - w / 2, y = 240, n = Math.floor(288 * eio(clamp((l - tK) / (tJ - tK)))), im = K.aset && K.aset.img.boneka_lembar;
    ctx.fillStyle = "rgba(5,8,18,0.85)"; ctx.fillRect(x - 16, y - 16, w + 32, h + 32);
    if (im && im.naturalWidth) { const sw = 72, sh = 40, dw = w / 24, dh = h / 12, br = Math.floor(n / 24), ss = n % 24;
      if (br) ctx.drawImage(im, 0, 0, 1728, br * sh, x, y, w, br * dh); if (ss) ctx.drawImage(im, 0, br * sh, ss * sw, sh, x, y + br * dh, ss * dw, dh); }
    t(ctx, `gambar ${n} dari 288`, 960, 730, 40, { mono: true, weight: 800, color: C.krem, align: "center" });
    L.pil(ctx, "tanpa kartu grafis", 470, 860, C.krem, l, tK, { size: 38 });
    L.pil(ctx, "±30 detik per gambar", 960, 860, C.krem, l, tS, { size: 38 });
    L.pil(ctx, "±2,5 jam", 1400, 860, C.bohlam, l, tJ, { size: 44 });
  };
  S.b6_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 });
    const tN = at(b, "tidak ikut dinilai", 1.5), tK = at(b, "kesempatan yang sama", 7), tP = at(b, "Pelajarannya", 8.5), T = [at(b, "modelnya", 11.5), at(b, "oleh alat", 13), at(b, "waktu", 14), at(b, "memeriksa pekerjaannya", 16)];
    const f = 1 - ramp(l, tP - 0.3, 0.5);
    if (f > 0) { ctx.save(); ctx.globalAlpha *= f;
      L.layar(ctx, 460, 180, 1000, 563, tt, (cx, cy, cw, ch) => L.film(ctx, "mnk", 21.2 + Math.min(l * 0.35, 2.6), cx, cy, cw, ch));
      const p = pop(l, tN); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(960, 640); ctx.rotate(-0.08); ctx.scale(lerp(1.6, 1, p.sp), lerp(1.6, 1, p.sp));
        ctx.fillStyle = "rgba(5,8,18,0.88)"; ctx.beginPath(); ctx.roundRect(-330, -62, 660, 124, 14); ctx.fill(); ctx.strokeStyle = C.merah; ctx.lineWidth = 8; ctx.stroke();
        t(ctx, "TIDAK IKUT DINILAI", 0, 20, 56, { weight: 900, color: C.salah, align: "center", fit: 600 }); ctx.restore(); }
      L.pil(ctx, "Opus 5.5 dan Helium belum mendapat kesempatan yang sama", 960, 900, C.krem, l, tK - 2.2, { size: 34 }); ctx.restore(); }
    if (l > tP - 0.3) { ctx.save(); ctx.globalAlpha *= ramp(l, tP - 0.3, 0.5);
      L.spanduk(ctx, "Yang menentukan hasil akhir AI", l, tP - 0.3, { y: 180, size: 52 });
      [["modelnya", C.o56], ["alatnya", C.hel], ["waktunya", C.bohlam], ["kesempatan memeriksa sendiri", C.benar]].forEach(([s, col], i) => { const u = ramp(l, T[i] - 0.2, 0.4);
        L.panel(ctx, 420, 290 + i * 145, 1080, 120, { a: u, dy: (1 - u) * 20, col, isi: (x, y) => { t(ctx, String(i + 1), x + 64, y + 82, 60, { weight: 900, color: col, align: "center" }); t(ctx, s, x + 130, y + 78, 48, { weight: 800, color: C.krem }); } }); });
      ctx.restore(); }
  };
  L.reg(6, S);
  // efek suara film boneka, menurut detik film
  const F = [[5.2, "pop", 0.35], [6.2, "whoosh", 0.45], [6.62, "clack", 0.45], [7.6, "clack", 0.16], [8.1, "clack", 0.16], [8.65, "clack", 0.16], [9.2, "clack", 0.16], [9.7, "clack", 0.16],
    [10.75, "pop", 0.4], [11.2, "pop", 0.35], [13.15, "whoosh", 0.55], [13.5, "boom", 0.35], [15.6, "pop", 0.3], [16.1, "clack", 0.5], [16.4, "clack", 0.3], [18.9, "whoosh", 0.3], [19.8, "whoosh", 0.4], [21.0, "shimmer", 0.4], [22.75, "boom", 0.4], [23.0, "levelup", 0.35]];
  K.sfxParts = K.sfxParts || {};
  K.sfxParts.boneka = TL => { const b = TL.beats.find(x => x.id === "b6_3"); return b ? F.map(([s, k, a]) => [+(b.start + mulaiFilm(b) + s).toFixed(3), k, a]) : []; };
})(typeof window !== "undefined" ? window : globalThis);
