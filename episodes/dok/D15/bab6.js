/* D15 bab 6 — Jadi, apa artinya untukmu? Pelukis potret dan kamera (potret murah mati, seni lukis tidak), akhir cerita aluminium
   (bagian komponen pesawat lebih untung), barang yang tidak boleh salah, kolom MAKIN MURAH vs MAKIN MAHAL, PIKIRKAN DULU. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d15, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, TAU = Math.PI * 2;
  const S = {};

  function kamera(ctx, x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    ctx.fillStyle = "#5A4632"; ctx.fillRect(-90, -70, 180, 130); ctx.fillStyle = "#3D2F22"; ctx.fillRect(-90, -70, 180, 20);
    ctx.fillStyle = C.g0; ctx.beginPath(); ctx.arc(0, -5, 44, 0, TAU); ctx.fill(); ctx.strokeStyle = C.p2; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = "rgba(111,163,210,0.5)"; ctx.beginPath(); ctx.arc(-10, -15, 14, 0, TAU); ctx.fill();
    ctx.strokeStyle = "#3D2F22"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-50, 60); ctx.lineTo(-80, 200); ctx.moveTo(50, 60); ctx.lineTo(80, 200); ctx.moveTo(0, 60); ctx.lineTo(0, 200); ctx.stroke();
    if (o.kilat) { D.glow(ctx, 60, -90, 120 * o.kilat, C.p4, o.kilat); } ctx.restore(); }
  function kanvas(ctx, x, y, w, h, t, o = {}) { ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    ctx.strokeStyle = "#7B5E3F"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x + w * 0.2, y + h + 140); ctx.lineTo(x + w / 2, y - 40); ctx.lineTo(x + w * 0.8, y + h + 140); ctx.stroke();
    ctx.fillStyle = "#EFE6D6"; ctx.fillRect(x, y, w, h); ctx.strokeStyle = "#B49A6E"; ctx.lineWidth = 8; ctx.strokeRect(x, y, w, h);
    if (o.impresi) { const r = D.rng(21); for (let i = 0; i < 260 * o.impresi; i++) { ctx.fillStyle = `hsla(${[200, 45, 120, 20, 260][i % 5] + r() * 20},${50 + r() * 30}%,${55 + r() * 20}%,0.85)`; ctx.beginPath(); ctx.ellipse(x + 14 + r() * (w - 28), y + 14 + r() * (h - 28), 8 + r() * 6, 4 + r() * 3, r() * 3, 0, TAU); ctx.fill(); } }
    else { ctx.fillStyle = "#C9A27A"; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h * 0.42, w * 0.16, h * 0.2, 0, 0, TAU); ctx.fill(); ctx.fillStyle = "#4A3A2C"; ctx.fillRect(x + w * 0.25, y + h * 0.68, w * 0.5, h * 0.32); }
    ctx.restore(); }
  // kartu foto potret kecil (siluet, tanpa wajah)
  function kartuFoto(ctx, x, y, s, a) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.fillStyle = "#E8DCC4"; ctx.fillRect(-36 * s, -56 * s, 72 * s, 112 * s);
    ctx.fillStyle = "#8C7356"; ctx.fillRect(-30 * s, -50 * s, 60 * s, 86 * s); L.orang(ctx, 0, 36 * s, 70 * s, "#4A3A2C"); ctx.restore(); }

  S.b6_1 = function (ctx, b, l, t) {
    const tPel = L.at(b, "pelukis potret"), tKam = L.at(b, "kamera pertama"), tSeb = L.at(b, "apa yang sebenarnya");
    L.latar(ctx, t);
    L.foto(ctx, "esai_awal", 160, 170, 1600, { src: L.ES.cam, a: ramp(l, 0.1, 0.5), sumber: L.ESAI, sumberA: ramp(l, 0.1, 0.5) });
    const pk = L.pop(l, tPel - 0.2); if (pk.a > 0) kanvas(ctx, 440, 400, 340, 300, t, { a: pk.a });
    const pc = L.pop(l, tKam - 0.2); if (pc.a > 0) kamera(ctx, 1380, 560, lerp(0.8, 1.5, pc.sp), t, { a: pc.a, kilat: clamp(1 - (l - tKam - 0.4) / 0.5) * (l > tKam + 0.4 ? 1 : 0) });
    const ps = L.pop(l, tSeb - 0.2); if (ps.a > 0) L.label(ctx, "apa yang sebenarnya terjadi?", 960, 320, 34, C.kuning, { a: ps.a });
  };

  S.b6_2 = function (ctx, b, l, t) {
    const tMur = L.at(b, "lukisan potret yang murah"), tFot = L.at(b, "fotografer di Paris"), tKec = L.at(b, "potret kecil"), tTir = L.at(b, "menirunya"), tMis = L.at(b, "miskin");
    L.latar(ctx, t);
    const pm = L.pop(l, tMur - 0.3); if (pm.a > 0) { ctx.save(); ctx.globalAlpha *= pm.a * (1 - ramp(l, tFot - 0.3, 0.5)); kanvas(ctx, 760, 320, 400, 340, t); L.stempel(ctx, "POTRET MURAH\nTERGANTIKAN", 960, 470, "merah", clamp((l - tMur - 0.4) / 0.5), { size: 40 }); ctx.restore(); }
    const pf = L.pop(l, tFot - 0.2); if (pf.a > 0) { ctx.save(); ctx.globalAlpha *= pf.a * (1 - 0.6 * ramp(l, tMis - 0.2, 0.8));
      L.t(ctx, "PARIS, 1850-an", 400, 260, 34, { mono: true, weight: 700, color: C.p2, align: "center", ls: 3 }); L.orang(ctx, 400, 720, 300, C.p2); kamera(ctx, 400, 470, 0.7, t);
      L.t(ctx, "fotografer", 400, 790, 32, { weight: 700, color: C.ink, align: "center" }); ctx.restore(); }
    // kartu foto kecil berlipat ganda
    const uk = ramp(l, tKec - 0.2, 0.4); if (uk > 0) { const n = Math.floor(4 + 50 * eio(ramp(l, tTir - 0.4, 1.6))), r = D.rng(5);
      for (let i = 0; i < n; i++) { const x = 760 + r() * 1000, y = 350 + r() * 420; kartuFoto(ctx, x, y, 1 + (i < 4 ? 0.4 : 0), uk * clamp((n - i) / 3)); }
      L.t(ctx, "foto potret kecil, harga murah", 1260, 250, 38, { weight: 800, color: C.ink, align: "center", a: uk }); }
    const pi = L.pop(l, tMis - 0.1); if (pi.a > 0) L.label(ctx, "ia sendiri meninggal miskin", 400, 860, 30, C.merah, { a: pi.a });
  };

  S.b6_3 = function (ctx, b, l, t) {
    const tSen = L.at(b, "seni lukis"), tTer = L.at(b, "fotografer terbaik"), tCah = L.at(b, "cahaya dan wajah"), tPam = L.at(b, "Pameran pertama"), tStu = L.at(b, "bekas studio");
    L.latar(ctx, t);
    const ps = L.pop(l, tSen - 0.3); if (ps.a > 0) L.t(ctx, "Kamera tidak mematikan seni lukis", 960, 230, 56, { weight: 800, color: C.hijau, align: "center", a: ps.a });
    const pt = L.pop(l, tTer - 0.3); if (pt.a > 0) { ctx.save(); ctx.globalAlpha *= pt.a * (1 - 0.5 * ramp(l, tPam - 0.3, 0.5)); L.orang(ctx, 420, 760, 300, C.p2); kamera(ctx, 560, 560, 0.6, t);
      L.t(ctx, "pelukis → fotografer", 460, 820, 34, { weight: 800, color: C.ink, align: "center" });
      const pc = L.pop(l, tCah - 0.2); if (pc.a > 0) { D.glow(ctx, 300, 380, 120, C.kuning, 0.7 * pc.a); L.label(ctx, "paham cahaya dan wajah", 460, 330, 30, C.kuning, { a: pc.a }); } ctx.restore(); }
    const pp = L.pop(l, tPam - 0.3); if (pp.a > 0) { ctx.save(); ctx.globalAlpha *= pp.a;
      kanvas(ctx, 1080, 330, 520, 360, t, { impresi: eout(ramp(l, tPam, 1.6)) });
      L.t(ctx, "1874 · pameran pertama pelukis impresionis", 1340, 790, 32, { weight: 800, color: C.ink, align: "center" });
      if (l > tStu - 0.2) L.label(ctx, "di bekas studio seorang fotografer", 1340, 850, 28, C.p3, { a: ramp(l, tStu - 0.2, 0.4) }); ctx.restore(); }
  };

  S.b6_4 = function (ctx, b, l, t) {
    const tAkh = L.at(b, "akhir cerita"), tTer = L.at(b, "terbesar di Amerika"), tDip = L.at(b, "dipecah"), tKom = L.at(b, "komponen mesin pesawat"), tUnt = L.at(b, "untung lebih besar"), tLog = L.at(b, "membuat logamnya");
    L.latar(ctx, t);
    L.judul(ctx, "Akhir cerita aluminium", l, Math.max(0.1, tAkh - 0.3), { kecil: "YANG TIDAK DISEBUT DI ESAI", y: 230, size: 60 });
    const pg = L.pop(l, tTer - 0.3); const us = eio(ramp(l, tDip - 0.1, 1));
    if (pg.a > 0) { ctx.save(); ctx.globalAlpha *= pg.a;
      L.gedung(ctx, 700 - 200 * us, 750, 400 * (1 - us * 0.35), 340, C.p1); L.gedung(ctx, 700 + 200 * us, 750, 400 * (1 - us * 0.35), 340 * (us > 0 ? 1 : 0), us > 0 ? C.p2 : C.p1, { a: us });
      if (us < 0.3) L.t(ctx, "perusahaan aluminium terbesar di Amerika", 700, 400, 34, { weight: 800, color: C.ink, align: "center", a: 1 - us * 3 });
      if (us > 0.5) { L.t(ctx, "bagian logam", 500, 800, 32, { weight: 800, color: C.ink2, align: "center" }); L.t(ctx, "bagian komponen", 900, 800, 32, { weight: 800, color: C.kuning, align: "center", a: ramp(l, tKom - 0.2, 0.4) }); }
      // komponen pesawat (bilah turbin) di atas gedung kanan
      const pk = L.pop(l, tKom - 0.2); if (pk.a > 0) { ctx.save(); ctx.globalAlpha *= pk.a; ctx.translate(900, 380); ctx.rotate(t * 0.8); for (let i = 0; i < 10; i++) { ctx.rotate(TAU / 10); ctx.fillStyle = L.isiPerak(ctx, 0, 0, 80, 20, t); ctx.beginPath(); ctx.moveTo(14, -6); ctx.quadraticCurveTo(50, -24, 76, -8); ctx.lineTo(76, 8); ctx.quadraticCurveTo(50, 0, 14, 6); ctx.closePath(); ctx.fill(); }
        ctx.fillStyle = C.p1; ctx.beginPath(); ctx.arc(0, 0, 18, 0, TAU); ctx.fill(); ctx.restore(); }
      ctx.restore(); }
    // untung per dolar penjualan
    const uu = ramp(l, tUnt - 0.3, 0.5); if (uu > 0) { ctx.save(); ctx.globalAlpha *= uu; L.panel(ctx, 1160, 330, 640, 480, { isi: C.g1 });
      L.t(ctx, "untung dari setiap dolar penjualan", 1480, 390, 30, { weight: 800, color: C.ink, align: "center" });
      const h1 = 300 * eout(ramp(l, tUnt, 0.9)), h2 = 300 * 0.4 * eout(ramp(l, tLog - 0.3, 0.9));
      ctx.fillStyle = C.kuning; ctx.fillRect(1260, 760 - h1, 160, h1); L.t(ctx, "komponen", 1340, 795, 28, { weight: 700, color: C.kuning, align: "center" });
      ctx.fillStyle = C.p1; ctx.fillRect(1540, 760 - h2, 160, h2); L.t(ctx, "logam", 1620, 795, 28, { weight: 700, color: C.ink2, align: "center" });
      ctx.restore(); L.sumber(ctx, "laporan keuangan kedua perusahaan hasil pemecahan (ilustrasi perbandingan)", uu); }
  };

  S.b6_5 = function (ctx, b, l, t) {
    const tKen = L.at(b, "Kenapa"), tSal = L.at(b, "tidak boleh salah"), tBen = L.at(b, "harus benar"), tAma = L.at(b, "aman"), tPer = L.at(b, "dipercaya");
    L.latar(ctx, t);
    // mesin jet besar
    const pk = L.pop(l, tKen - 0.1); if (pk.a > 0) { ctx.save(); ctx.globalAlpha *= pk.a; const cx = 560, cy = 530; ctx.fillStyle = C.g3; ctx.beginPath(); ctx.arc(cx, cy, 280, 0, TAU); ctx.fill();
      ctx.strokeStyle = C.p2; ctx.lineWidth = 14; ctx.stroke(); ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 2.4); for (let i = 0; i < 18; i++) { ctx.rotate(TAU / 18); ctx.fillStyle = L.isiPerak(ctx, 0, 0, 260, 40, t); ctx.beginPath(); ctx.moveTo(40, -10); ctx.quadraticCurveTo(150, -50, 255, -18); ctx.lineTo(255, 14); ctx.quadraticCurveTo(150, -4, 40, 10); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle = C.p1; ctx.beginPath(); ctx.arc(0, 0, 50, 0, TAU); ctx.fill(); ctx.restore(); ctx.restore(); }
    L.stempel(ctx, "TIDAK BOLEH\nSALAH", 560, 530, "merah", clamp((l - tSal) / 0.5), { size: 52, rot: -0.1 });
    [["benar", tBen], ["aman", tAma], ["bisa dipercaya", tPer]].forEach(([s, ti], i) => { const p = L.pop(l, ti - 0.15); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; const y = 360 + i * 150;
      L.panel(ctx, 1080, y - 70, 640, 110, { isi: C.g1, aksen: C.hijau }); ctx.strokeStyle = C.hijau; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(1120, y - 10); ctx.lineTo(1145, y + 14); ctx.lineTo(1190, y - 36); ctx.stroke();
      L.t(ctx, s, 1220, y + 6, 46, { weight: 800, color: C.ink }); ctx.restore(); });
    const pm = L.pop(l, tBen - 1.6); if (pm.a > 0) L.t(ctx, "orang mau membayar mahal untuk:", 1400, 240, 34, { weight: 700, color: C.ink2, align: "center", a: pm.a });
  };

  S.b6_6 = function (ctx, b, l, t) {
    const tBal = L.at(b, "coba balik"), tKet = L.at(b, "Keterampilan apa");
    L.latar(ctx, t);
    const pb = L.pop(l, tBal - 0.2); if (pb.a > 0) { ctx.save(); ctx.globalAlpha *= pb.a * (1 - ramp(l, tKet - 0.3, 0.5)); const r = eio(ramp(l, tBal + 0.3, 1)) * Math.PI;
      ctx.translate(960, 480); ctx.scale(1, Math.cos(r)); L.t(ctx, "Apa yang makin murah?", 0, 20, 70, { weight: 900, color: C.ink2, align: "center" }); ctx.restore(); }
    const pk = L.pop(l, tKet - 0.3); if (pk.a > 0) { ctx.save(); ctx.globalAlpha *= pk.a; L.para(ctx, "Keterampilan apa yang nilainya naik ketika AI semakin pintar?", 960, 440, 72, 1500, { weight: 900, color: C.kuning, align: "center" }); ctx.restore(); }
  };

  const MAHAL = ["Memahami masalah nyata pengguna", "Menguji dan memeriksa hasil AI", "Menjaga keamanan", "Membuat kode yang mudah dirawat"];
  L.kolom = function (ctx, l, ts, t, o = {}) {
    const a = o.a == null ? 1 : o.a; ctx.save(); ctx.globalAlpha *= a;
    L.panel(ctx, 140, 200, 640, 620, { isi: C.g1, aksen: C.p1 }); L.t(ctx, "MAKIN MURAH", 460, 270, 40, { mono: true, weight: 800, color: C.ink2, align: "center", ls: 3 });
    const p0 = L.pop(l, ts[0]); if (p0.a > 0) L.para(ctx, "Menulis kode yang sekadar jalan", 460, 400, 48, 560, { weight: 800, color: C.ink2, align: "center", a: p0.a });
    L.panel(ctx, 860, 200, 920, 620, { isi: C.g1, aksen: C.kuning }); L.t(ctx, "MAKIN MAHAL", 1320, 270, 40, { mono: true, weight: 800, color: C.kuning, align: "center", ls: 3 });
    MAHAL.forEach((s, i) => { const p = L.pop(l, ts[i + 1]); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate((1 - p.sp) * 40, 0); const y = 370 + i * 112, sor = o.sorot != null && o.sorot(i);
      if (sor) { ctx.fillStyle = D.hexA(C.kuning, 0.18 * sor); ctx.fillRect(890, y - 50, 860, 90); }
      ctx.fillStyle = C.kuning; ctx.beginPath(); ctx.arc(920, y - 12, 12, 0, TAU); ctx.fill(); L.t(ctx, s, 950, y, 40, { weight: 800, color: C.ink, fit: 800 }); ctx.restore(); });
    ctx.restore(); };

  S.b6_7 = function (ctx, b, l, t) {
    const ts = [L.at(b, "Menulis kode"), L.at(b, "memahami masalah"), L.at(b, "menguji"), L.at(b, "menjaga keamanan"), L.at(b, "membuat kode yang mudah")];
    L.latar(ctx, t); L.kolom(ctx, l, ts.map(x => x - 0.2), t, { a: ramp(l, 0, 0.4) });
  };

  S.b6_8 = function (ctx, b, l, t) {
    const tTir = L.at(b, "tiruan Photoshop"), tSep = L.at(b, "sepuluh hari"), tBer = L.at(b, "bertahun-tahun"), tLan = L.at(b, "Yang langka bukan"), tMem = L.at(b, "memastikan program");
    L.latar(ctx, t);
    const f1 = 1 - ramp(l, tLan - 0.3, 0.5); if (f1 > 0) { ctx.save(); ctx.globalAlpha *= f1;
      L.jendela(ctx, 160, 200, 560, 340, "Tiruan · Foto", "foto", t, { a: ramp(l, tTir - 0.3, 0.4) });
      // garis waktu: 10 hari membuat vs bertahun-tahun merawat
      const u1 = ramp(l, tSep - 0.2, 0.5), u2 = ramp(l, tBer - 0.3, 2.2);
      ctx.fillStyle = C.hijau; ctx.fillRect(160, 640, 60 * u1, 70); if (u1 > 0) L.t(ctx, "membuat: 10 hari", 160, 620, 32, { weight: 800, color: C.hijau, a: u1 });
      ctx.fillStyle = C.merah2; ctx.fillRect(226, 640, 1540 * u2, 70); if (u2 > 0) { L.t(ctx, "merawat: bertahun-tahun", 300, 760, 32, { weight: 800, color: C.merah, a: ramp(l, tBer, 0.4) });
        for (let y = 0; y < 6; y++) { const x = 226 + 1540 * (y + 1) / 6; if (x < 226 + 1540 * u2) L.t(ctx, "+" + (y + 1) + " thn", x - 10, 700 - 0, 22, { mono: true, weight: 700, color: C.ink, align: "right" }); } }
      L.meter(ctx, 1300, 470, 200, 1.6, ramp(l, tTir, 1), { rata: true });
      ctx.restore(); }
    const u3 = ramp(l, tLan - 0.2, 0.6); if (u3 > 0) { ctx.save(); ctx.globalAlpha *= u3;
      L.t(ctx, "Yang langka bukan lagi orang yang bisa membuat program.", 960, 400, 52, { weight: 800, color: C.ink2, align: "center", fit: 1640 });
      const pm = L.pop(l, tMem - 1.2); if (pm.a > 0) { ctx.globalAlpha *= pm.a; L.t(ctx, "Yang langka: orang yang bisa", 960, 540, 64, { weight: 900, color: C.ink, align: "center" });
        L.t(ctx, "memastikan program itu benar.", 960, 630, 72, { weight: 900, color: C.kuning, align: "center" }); }
      ctx.restore(); }
  };

  S.b6_9 = function (ctx, b, l, t) {
    const tKol = L.at(b, "kolom kanan");
    L.latar(ctx, t);
    L.kolom(ctx, 99, [0, 0, 0, 0, 0], t, { a: 0.92, sorot: i => clamp(Math.sin(t * 2 - i * 0.9) * 0.5 + 0.5) * ramp(l, tKol - 0.2, 0.5) });
    L.pikir(ctx, l, 0.1, { y: 140, detik: b.dur - 1.2, mulai: 0.3 });
  };

  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
