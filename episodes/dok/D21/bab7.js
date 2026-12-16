/* D21 bab 7 — untuk siapa Duet layak dicoba: pekerja dengan inbox penuh, pelajar dengan dompet tertutup, daftar periksa tiga baris,
   HP pembuka kembali dengan jari berhenti di atas tombol, kotak komentar; catatan pembuatan + sumber + ruang layar akhir. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C, M = K.d21;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  S.b7_1 = function (ctx, b, l, t) {
    const tPer = L.at(b, "perlu mencoba Duet"), tEm = L.at(b, "berurusan dengan email"), tHem = L.at(b, "menghemat waktumu");
    L.latar(ctx, t);
    L.judul(ctx, "Perlukah kamu mencoba Duet?", l, tPer - 0.4, { y: 230, size: 60 });
    const pw = L.pop(l, tEm - 0.3); if (pw.a > 0) { L.panel(ctx, 160, 300, 700, 520, { title: "pekerja kantor", col: C.or, a: pw.a, sp: pw.sp });
      ctx.save(); ctx.globalAlpha *= pw.a; M.tokoh(ctx, 330, 780, 260, C.or); const rap = ramp(l, tHem - 0.6, 1.2);
      for (let i = 0; i < 12; i++) { const x0 = 560 + (i % 3) * 40 + Math.sin(i * 2.3) * 20, y0 = 720 - Math.floor(i / 3) * 40, x1 = 1150, y1 = 380 + (i % 3) * 150;
        M.amplop(ctx, lerp(x0, x1, eio(rap)), lerp(y0, y1, eio(rap)), 80, { a: 1 - rap * 0.9, rot: Math.sin(i * 1.7) * 0.2 * (1 - rap) }); }
      ctx.restore(); }
    ["prioritas 1", "prioritas 2", "prioritas 3"].forEach((s, i) => { const q = L.pop(l, tHem - 0.1 + i * 0.25); if (q.a <= 0) return; L.panel(ctx, 960, 330 + i * 160, 800, 130, { num: String(i + 1), title: "morning brief", col: C.cy, a: q.a, sp: q.sp });
      ctx.save(); ctx.globalAlpha *= q.a; L.t(ctx, s, 1000, 430 + i * 160, 38, { weight: 800, color: C.ink, sans: true }); ctx.restore(); });
  };

  S.b7_2 = function (ctx, b, l, t) {
    const tPel = L.at(b, "pelajar"), tAla = L.at(b, "belum ada alasan"), tPah = L.at(b, "Pahami dulu");
    L.latar(ctx, t);
    const pp = L.pop(l, tPel - 0.3); if (pp.a > 0) { L.panel(ctx, 160, 200, 600, 640, { title: "pelajar", col: C.ye, a: pp.a, sp: pp.sp });
      ctx.save(); ctx.globalAlpha *= pp.a; M.tokoh(ctx, 400, 760, 300, C.ye); ctx.fillStyle = C.bl; L.rr(ctx, 470, 560, 90, 130, 14); ctx.fill();
      // dompet tertutup
      const u = ramp(l, tAla - 0.2, 0.5); ctx.globalAlpha = pp.a * u; ctx.fillStyle = "#6B4A2B"; L.rr(ctx, 480, 330, 160, 110, 14); ctx.fill(); ctx.fillStyle = "#8A6239"; L.rr(ctx, 480, 330, 160, 50, 14); ctx.fill();
      L.gembok(ctx, 560, 400, 34, false, C.ye); L.t(ctx, "dompet tetap tertutup", 560, 480, 26, { weight: 800, color: C.ye, align: "center" }); ctx.restore(); }
    const kar = [["2", "di balik layar", C.bl], ["3", "kapan mengganggu", C.ye], ["4", "email jahat", C.re], ["5", "biaya", C.cy]];
    kar.forEach(([n, s, col], i) => { const q = L.pop(l, tPah - 0.1 + i * 0.25); if (q.a <= 0) return; const x = 840 + (i % 2) * 490, y = 240 + Math.floor(i / 2) * 300;
      L.panel(ctx, x, y, 450, 250, { num: n, title: "bab " + n, col, a: q.a, sp: q.sp }); ctx.save(); ctx.globalAlpha *= q.a; L.para(ctx, s, x + 30, y + 140, 44, 400, { weight: 800, color: C.ink, sans: true }); ctx.restore(); });
    const pa = L.pop(l, tAla - 0.1); if (pa.a > 0 && l < tPah - 0.2) L.pil(ctx, "belum perlu membayar demi Duet", 1300, 500, 36, C.ye, { a: pa.a * (1 - ramp(l, tPah - 0.4, 0.3)), align: "center" });
  };

  S.b7_3 = function (ctx, b, l, t) {
    const tKon = L.at(b, "sedikit konektor"), tAtu = L.at(b, "aturan tetap yang sempit"), tBac = L.at(b, "baca drafnya");
    L.latar(ctx, t);
    const p = L.pop(l, 0.1); L.panel(ctx, 360, 200, 1200, 640, { num: "✓", title: "kalau kamu mencobanya", col: C.gr, a: p.a, sp: p.sp, act: true });
    [[tKon, "Mulai dengan sedikit konektor, misalnya kalender saja."], [tAtu, "Buat aturan tetap yang sempit."], [tBac, "Baca draf sebelum menekan Izinkan."]].forEach(([t0, s], i) => {
      const y = 360 + i * 160, a = ramp(l, t0 - 0.3, 0.4); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a * p.a;
      ctx.strokeStyle = C.ln2; ctx.lineWidth = 4; ctx.strokeRect(420, y - 40, 70, 70); M.centang(ctx, 455, y - 5, 60, C.gr, ramp(l, t0 + 0.4, 0.4));
      L.para(ctx, s, 530, y + 12, 44, 980, { weight: 800, color: C.ink, sans: true }); ctx.restore(); });
  };

  S.b7_4 = function (ctx, b, l, t) {
    const tSem = L.at(b, "semakin sering"), tTid = L.at(b, "tidak lagi"), tSer = L.at(b, "seberapa banyak");
    L.latar(ctx, t);
    ctx.fillStyle = C.p1; ctx.fillRect(110, 820, 1700, 60); ctx.fillStyle = C.p2; ctx.fillRect(110, 820, 1700, 6);
    M.hp(ctx, 740, 150, 440, 680, t, { layar: M.layarNotif(1) });
    // jari berhenti di atas tombol
    const u = eio(ramp(l, tTid - 0.5, 1.6)), fx = lerp(1300, 880, u), fy = lerp(980, 742, u) + Math.sin(t * 2) * 4 * u;
    ctx.save(); ctx.fillStyle = "#C99A74"; L.rr(ctx, fx - 34, fy, 68, 320, 34); ctx.fill(); ctx.fillStyle = "#E3BFA0"; L.rr(ctx, fx - 22, fy + 10, 44, 50, 18); ctx.fill(); ctx.restore();
    const pq = L.pop(l, tSer - 0.2); if (pq.a > 0) { L.panel(ctx, 1240, 300, 570, 330, { num: "?", title: "pertanyaannya", col: C.or, a: pq.a, sp: pq.sp });
      ctx.save(); ctx.globalAlpha *= pq.a; L.para(ctx, "Seberapa banyak yang mau kamu serahkan kepada AI?", 1270, 420, 40, 510, { weight: 800, color: C.ink, sans: true }); ctx.restore(); }
    const ps = L.pop(l, tSem - 0.2); if (ps.a > 0) L.pil(ctx, "agen proaktif akan makin sering kita temui", 140, 240, 30, C.cy, { a: ps.a * (1 - ramp(l, tSer - 0.4, 0.3)) });
  };

  S.b7_5 = function (ctx, b, l, t) {
    const tUji = L.at(b, "diuji langsung"), tKom = L.at(b, "kolom komentar"), tTit = L.at(b, "ingin kamu titipkan");
    L.latar(ctx, t);
    const p = L.pop(l, 0.1); L.panel(ctx, 260, 240, 1400, 420, { num: "#", title: "kolom komentar", col: C.or, a: p.a, sp: p.sp, act: l > tKom });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; M.tokoh(ctx, 360, 470, 120, C.ink3); ctx.fillStyle = C.p3; L.rr(ctx, 440, 360, 1160, 120, 14); ctx.fill();
      L.ketik(ctx, "Tugas yang ingin kutitipkan ke Duet: ...", 470, 434, 40, ramp(l, tKom - 0.2, 1.8), t, { color: C.ink, sans: true });
      ctx.fillStyle = C.or; L.rr(ctx, 1380, 540, 220, 70, 12); ctx.fill(); L.t(ctx, "Kirim", 1490, 586, 34, { weight: 800, color: C.bg, align: "center" }); ctx.restore(); }
    const pu = L.pop(l, tUji - 0.2); if (pu.a > 0) L.pil(ctx, "uji langsung untuk pekerjaan nyata?", 960, 760, 36, C.cy, { a: pu.a, align: "center" });
    const pt = L.pop(l, tTit); if (pt.a > 0) L.pil(ctx, "tulis di komentar", 960, 830, 32, C.or, { a: pt.a, align: "center", isi: true });
  };

  S.b7_99 = function (ctx, b, l, t) {
    L.latar(ctx, t);
    const p = L.pop(l, 0.1);
    L.panel(ctx, 110, 130, 1700, 220, { num: "AI", title: "CATATAN PEMBUATAN", col: C.pu, a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      L.para(ctx, "Naskah disusun dengan bantuan AI, termasuk Claude buatan Anthropic, lalu diperiksa faktanya dan disunting oleh manusia. Suara narasi dibuat dengan AI. Animasi digambar dengan kode; tangkapan layar dan gambar diam berasal dari halaman resmi Anthropic dan kanal YouTube Claude.", 150, 240, 30, 1620, { weight: 700, color: C.ink, sans: true });
      ctx.restore(); }
    const ps = L.pop(l, 0.5); L.panel(ctx, 110, 390, 860, 470, { num: "S", title: "SUMBER", col: C.cy, a: ps.a, sp: ps.sp });
    if (ps.a > 0) { ctx.save(); ctx.globalAlpha *= ps.a;
      ["claude.com: pengumuman 10 Des dan 21 Okt 2026", "support.claude.com: Get started with Claude Duet", "youtube.com/watch?v=EGV79NQS7O0", "youtube.com/watch?v=Fb-68zqcSVs", "CNBC, 21 Okt 2026", "TechCrunch, 29 Sep 2026", "podcast How I AI, 28 Okt 2026", "palet Flexoki (MIT), huruf JetBrains Mono (OFL)"].forEach((s, i) =>
        L.t(ctx, "· " + s, 140, 490 + i * 46, 26, { weight: 600, color: i < 7 ? C.ink : C.ink2, fit: 800, a: ramp(l, 0.6 + i * 0.12, 0.3) }));
      ctx.restore(); }
    // ruang layar akhir YouTube (diisi saat unggah)
    const pe = L.pop(l, 1.2); if (pe.a > 0) { ctx.save(); ctx.globalAlpha *= pe.a * 0.6; ctx.strokeStyle = C.ln2; ctx.lineWidth = 3; ctx.setLineDash([14, 10]);
      ctx.strokeRect(1030, 400, 780, 200); ctx.strokeRect(1030, 650, 780, 200); ctx.setLineDash([]); L.t(ctx, "tonton juga", 1420, 515, 34, { weight: 800, color: C.ink3, align: "center" }); ctx.restore(); }
  };

  M.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
