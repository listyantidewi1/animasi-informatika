/* D15 bab 1 — "Esai yang disimpan delapan belas ribu kali": siapa penulisnya, model bisnis "binatu internet",
   inti klaim (software makin banyak, yang sekarat keuntungan/pelindung/kekayaan), toko kaset, warnet, lalu lima bukti. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d15, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, TAU = Math.PI * 2;
  const S = {};
  // lima bukti (dipakai bab 1 dan 2)
  L.B5 = ["Stack Overflow makin sepi", "Saham software anjlok", "Character.ai bangkrut", "Tiruan Adobe dalam 10 hari", "Excel dalam 50 jam"];
  L.B5S = [["BENAR,\nPERLU KONTEKS", "benar"], ["BENAR,\nDETAIL KELIRU", "sebagian"], ["SEBAGIAN", "sebagian"], ["DIBESAR-\nBESARKAN", "merah"], ["EKSTRAPOLASI", "merah"]];
  L.ESAI = "x.com/awilkinson, 30 November 2026";

  // ikon gedung kecil (perusahaan) yang bisa "tumbuh"
  L.gedung = function (ctx, x, y, w, h, col, o = {}) { ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - h, w, h); ctx.fillStyle = "rgba(18,20,23,0.55)";
    for (let r = 0; r < Math.floor(h / 22); r++) for (let c = 0; c < 2; c++) ctx.fillRect(x - w / 2 + 8 + c * (w / 2 - 4), y - h + 10 + r * 22, w / 2 - 16, 10);
    ctx.restore(); };

  S.b1_1 = function (ctx, b, l, t) {
    const tDua = L.at(b, "dua puluh tahun"), tBel = L.at(b, "membeli"), tBos = L.at(b, "membosankan"), tUnt = L.at(b, "untung,"), tTum = L.at(b, "tumbuh");
    L.latar(ctx, t);
    // nama + label (tanpa wajah)
    const p = L.pop(l, 0.1); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      L.t(ctx, "PENULIS ESAI", 160, 200, 30, { mono: true, weight: 700, color: C.p2, ls: 3 });
      L.t(ctx, "Andrew Wilkinson", 160, 280, 76, { weight: 800, color: C.ink });
      L.t(ctx, "investor, pemilik puluhan perusahaan software", 160, 336, 34, { weight: 600, color: C.ink2 }); ctx.restore(); }
    L.foto(ctx, "esai_ahli", 1000, 190, 800, { a: ramp(l, 0.6, 0.5), sumber: L.ESAI, sumberA: ramp(l, 0.6, 0.5) });
    // garis waktu 20 tahun dengan perusahaan yang dibeli lalu tumbuh
    const ug = ramp(l, tDua - 0.2, 0.8); if (ug > 0) { ctx.save(); ctx.globalAlpha *= ug;
      ctx.strokeStyle = C.p1; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(180, 760); ctx.lineTo(180 + 1560 * ug, 760); ctx.stroke();
      L.t(ctx, "2006", 180, 810, 30, { mono: true, weight: 700, color: C.ink2 }); L.t(ctx, "2026", 1740, 810, 30, { mono: true, weight: 700, color: C.ink2, align: "right" });
      const r = D.rng(3), uT = ramp(l, tTum - 0.2, 1.6);
      for (let i = 0; i < 14; i++) { const x = 240 + i * 108, ti = tBel - 0.1 + i * 0.16, a = clamp((l - ti) / 0.3); if (a <= 0) continue;
        const h0 = 40 + r() * 30, h1 = h0 + 60 + r() * 120; L.gedung(ctx, x, 752, 60, lerp(h0, h1, uT), [C.p2, C.p1, C.p3][i % 3], { a }); }
      ctx.restore(); }
    // tiga sifat
    [["kecil", 0], ["membosankan", tBos], ["tetapi untung", tUnt]].forEach(([s, ti], i) => { if (!ti && i) return; const q = L.pop(l, i === 0 ? tBos - 0.6 : ti - 0.1); if (q.a <= 0) return;
      L.label(ctx, s, 300 + i * 300, 450, 34, i === 2 ? C.hijau : C.p3, { a: q.a, rot: -0.04 + i * 0.03 }); });
  };

  S.b1_2 = function (ctx, b, l, t) {
    const tBin = L.at(b, "binatu"), tCuc = L.at(b, "cuci mobil"), tInt = L.at(b, "di internet"), tBul = L.at(b, "setiap bulan"), tJar = L.at(b, "jarang pindah"), tTer = L.at(b, "teratur");
    L.latar(ctx, t);
    L.foto(ctx, "esai_awal", 160, 160, 1600, { src: L.ES.p2, a: ramp(l, 0.1, 0.5) * (1 - ramp(l, tBul - 0.6, 0.5)), sumber: L.ESAI, sumberA: ramp(l, 0.1, 0.5) * (1 - ramp(l, tBul - 0.6, 0.5)) });
    // binatu dan cuci mobil -> jendela aplikasi
    const ui = ramp(l, tInt - 0.1, 0.8), y0 = lerp(560, 450, ramp(l, tBul - 0.6, 0.6));
    [[tBin, "BINATU", 620], [tCuc, "CUCI MOBIL", 1300]].forEach(([ti, s, x], k) => { const p = L.pop(l, ti - 0.1); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a;
      ctx.translate(x, y0); const sc = lerp(0.8, 1, p.sp); ctx.scale(sc, sc);
      // toko (memudar) -> jendela aplikasi (muncul)
      ctx.save(); ctx.globalAlpha *= 1 - ui; ctx.fillStyle = C.g3; ctx.fillRect(-170, -110, 340, 220); ctx.fillStyle = C.p2; ctx.fillRect(-170, -140, 340, 46);
      L.t(ctx, s, 0, -106, 30, { weight: 800, color: C.g0, align: "center" });
      if (k === 0) { for (let i = 0; i < 3; i++) { ctx.strokeStyle = C.p2; ctx.lineWidth = 6; ctx.strokeRect(-140 + i * 96, -40, 80, 100); ctx.beginPath(); ctx.arc(-100 + i * 96, 14, 26, 0, TAU); ctx.stroke(); } }
      else { ctx.fillStyle = C.biru; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(-120 + i * 30, -50 + Math.sin(t * 4 + i) * 8, 6, 0, TAU); ctx.fill(); } ctx.fillStyle = C.p1; ctx.fillRect(-110, 10, 220, 60); ctx.fillStyle = C.g1; ctx.beginPath(); ctx.arc(-70, 76, 18, 0, TAU); ctx.arc(70, 76, 18, 0, TAU); ctx.fill(); }
      ctx.restore();
      if (ui > 0) L.jendela(ctx, -190, -130, 380, 260, s.toLowerCase() + ".app", k ? "tata" : "pdf", t, { a: ui });
      ctx.restore(); });
    // tagihan bulanan: koin jatuh teratur
    const ub = ramp(l, tBul - 0.2, 0.6); if (ub > 0) { ctx.save(); ctx.globalAlpha *= ub;
      L.panel(ctx, 260, 640, 1400, 170, { isi: C.g1 });
      for (let m = 0; m < 12; m++) { const x = 320 + m * 112, ti = tBul + m * ((tTer + 0.8 - tBul) / 12), a = clamp((l - ti) / 0.25);
        L.t(ctx, ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"][m], x + 30, 790, 22, { mono: true, weight: 600, color: C.ink3, align: "center" });
        if (a > 0) { ctx.fillStyle = C.kuning; ctx.beginPath(); ctx.arc(x + 30, lerp(660, 720, eout(a)), 26, 0, TAU); ctx.fill(); L.t(ctx, "$", x + 30, lerp(660, 720, eout(a)) + 10, 28, { weight: 800, color: C.g0, align: "center" }); } }
      ctx.restore(); }
    const pj = L.pop(l, tJar - 0.1); if (pj.a > 0) L.label(ctx, "jarang pindah", 1560, 600, 32, C.p3, { a: pj.a, rot: 0.05 });
  };

  S.b1_3 = function (ctx, b, l, t) {
    const tOr = L.at(b, "orang dalam"), tHil = L.at(b, "tidak akan hilang"), tLeb = L.at(b, "lebih banyak");
    L.latar(ctx, t);
    const p = L.pop(l, 0.1); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; L.t(ctx, "Pengakuan dari orang dalam", 160, 220, 56, { weight: 800, color: C.ink }); ctx.restore(); }
    const ua = ramp(l, tOr - 0.3, 0.4) * 0 + ramp(l, 0.5, 0.5);
    L.foto(ctx, "esai_inti", 160, 290, 1000, { a: ua, sorot: [{ x: 110, y: 100, w: 2050, h: 170, col: C.kuning, a: ramp(l, tHil - 0.2, 0.5) }], sumber: L.ESAI, sumberA: ua });
    // grafik jumlah aplikasi naik
    const ug = ramp(l, tLeb - 0.4, 0.5); if (ug > 0) { ctx.save(); ctx.globalAlpha *= ug;
      L.panel(ctx, 1240, 290, 540, 500, { isi: C.g1 });
      L.t(ctx, "JUMLAH SOFTWARE", 1510, 350, 28, { mono: true, weight: 700, color: C.ink2, align: "center", ls: 2 });
      const u = ramp(l, tLeb - 0.1, 2.2);
      for (let i = 0; i < 8; i++) { const h = 30 + Math.pow(i / 7, 2.2) * 330 * u; ctx.fillStyle = i === 7 ? C.p4 : C.p2; ctx.fillRect(1290 + i * 60, 760 - h, 42, h); }
      L.t(ctx, "makin banyak", 1510, 420, 40, { weight: 800, color: C.hijau, align: "center" }); ctx.restore(); }
  };

  S.b1_4 = function (ctx, b, l, t) {
    const tKeu = L.at(b, "keuntungannya"), tPel = L.at(b, "pelindungnya"), tKek = L.at(b, "kekayaan");
    L.latar(ctx, t);
    L.t(ctx, "Yang sekarat menurut Wilkinson:", 960, 230, 54, { weight: 800, color: C.ink, align: "center" });
    [["KEUNTUNGAN", "margins", tKeu], ["PELINDUNG", "moats", tPel], ["KEKAYAAN", "fortunes", tKek]].forEach(([s, en, ti], i) => {
      const x = 340 + i * 620, y = 330, w = 480, h = 320, p = L.pop(l, ti - 0.5); if (p.a <= 0) return;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(x - w / 2 + 12, y + 14, w, h);
      ctx.fillStyle = L.isiPerak(ctx, x - w / 2, y, x + w / 2, y + h, t + i); ctx.fillRect(x - w / 2, y, w, h);
      L.t(ctx, s, x, y + 150, 54, { weight: 900, color: C.g0, align: "center" }); L.t(ctx, "(" + en + ")", x, y + 210, 30, { weight: 600, color: C.g3, align: "center" });
      // retak
      const uc = clamp((l - ti - 0.2) / 0.5); if (uc > 0) { const r = D.rng(30 + i); ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.lineJoin = "round"; ctx.beginPath(); let px = x - 40 + r() * 80, py = y;
        ctx.moveTo(px, py); const n = Math.floor(8 * uc); for (let k = 0; k < n; k++) { px += (r() - 0.5) * 90; py += h / 8; ctx.lineTo(px, py); } ctx.stroke(); }
      ctx.restore(); });
    const uf = ramp(l, tKek + 0.8, 0.6); if (uf > 0) L.t(ctx, "Software-nya sendiri tidak hilang.", 960, 780, 44, { weight: 700, color: C.ink2, align: "center" });
  };

  // piringan hitam berputar
  function vinyl(ctx, x, y, r, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2);
    ctx.fillStyle = "#0B0C0E"; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,0.08)"; ctx.lineWidth = 2;
    for (let i = 1; i < 9; i++) { ctx.beginPath(); ctx.arc(0, 0, r * (0.35 + i * 0.07), 0, TAU); ctx.stroke(); }
    ctx.fillStyle = C.merah; ctx.beginPath(); ctx.arc(0, 0, r * 0.3, 0, TAU); ctx.fill(); ctx.fillStyle = C.g0; ctx.beginPath(); ctx.arc(0, 0, r * 0.04, 0, TAU); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, -0.3, 0.1); ctx.fill(); ctx.restore(); }
  function jet(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = C.p3;
    ctx.beginPath(); ctx.moveTo(-160, 0); ctx.quadraticCurveTo(-150, -26, -100, -26); ctx.lineTo(130, -20); ctx.quadraticCurveTo(170, -10, 175, 0); ctx.quadraticCurveTo(170, 10, 130, 14); ctx.lineTo(-120, 14); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-10, -4); ctx.lineTo(50, -4); ctx.lineTo(-40, 70); ctx.lineTo(-70, 70); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-130, -20); ctx.lineTo(-160, -80); ctx.lineTo(-135, -80); ctx.lineTo(-95, -24); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.g2; for (let i = 0; i < 6; i++) ctx.fillRect(-70 + i * 30, -16, 14, 10); ctx.restore(); }
  function mobilTua(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y + Math.sin(t * 9) * 2); ctx.scale(s, s); ctx.fillStyle = "#7B6A55";
    ctx.fillRect(-150, -60, 300, 60); ctx.beginPath(); ctx.moveTo(-90, -60); ctx.lineTo(-60, -110); ctx.lineTo(70, -110); ctx.lineTo(100, -60); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.g2; ctx.fillRect(-50, -100, 50, 36); ctx.fillRect(12, -100, 50, 36); ctx.fillStyle = "#5C4F40"; ctx.fillRect(-150, -34, 300, 6);
    ctx.fillStyle = C.g0; [-90, 90].forEach(wx => { ctx.beginPath(); ctx.arc(wx, 2, 32, 0, TAU); ctx.fill(); ctx.fillStyle = C.p1; ctx.beginPath(); ctx.arc(wx, 2, 12, 0, TAU); ctx.fill(); ctx.fillStyle = C.g0; });
    ctx.fillStyle = "rgba(166,171,177,0.35)"; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-175 - i * 26 - ((t * 40) % 26), -20 - i * 6, 10 + i * 4, 0, TAU); ctx.fill(); } ctx.restore(); }

  S.b1_5 = function (ctx, b, l, t) {
    const tKas = L.at(b, "toko kaset"), tPir = L.at(b, "piringan hitam"), tJet = L.at(b, "jet pribadi"), tSek = L.at(b, "sekarang"), tMob = L.at(b, "mobil tua");
    L.latar(ctx, t);
    // toko kaset
    const pk = L.pop(l, tKas - 0.2); if (pk.a > 0) { ctx.save(); ctx.globalAlpha *= pk.a;
      L.panel(ctx, 160, 210, 700, 560, { isi: C.g1 }); ctx.fillStyle = C.merah; ctx.fillRect(160, 210, 700, 70); L.t(ctx, "TOKO KASET", 510, 260, 44, { weight: 900, color: C.ink, align: "center", ls: 4 });
      for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) { ctx.fillStyle = [C.biru, C.kuning, C.hijau, C.p2, C.merah][(r * 9 + c) % 5]; ctx.fillRect(200 + c * 70, 320 + r * 90, 50, 70); }
      if (l > tPir - 0.2) vinyl(ctx, 510, 650, 100 * eout(clamp((l - tPir + 0.2) / 0.5)), t);
      ctx.restore(); }
    // dulu vs sekarang
    const pd = L.pop(l, tJet - 0.6); if (pd.a > 0) { ctx.save(); ctx.globalAlpha *= pd.a;
      L.t(ctx, "PEMILIK JARINGAN TOKO KASET", 1380, 250, 30, { mono: true, weight: 700, color: C.ink2, align: "center", ls: 2 });
      L.t(ctx, "1990-an", 1380, 330, 44, { weight: 800, color: C.kuning, align: "center" });
      jet(ctx, 1380 + (1 - eout(clamp((l - tJet + 0.6) / 1))) * 300, 440, 1.3); ctx.restore(); }
    const ps = L.pop(l, tSek - 0.2); if (ps.a > 0) { ctx.save(); ctx.globalAlpha *= ps.a;
      L.t(ctx, "sekarang", 1380, 600, 44, { weight: 800, color: C.ink2, align: "center" });
      if (l > tMob - 0.4) mobilTua(ctx, 1380, 770, 1.1 * eout(clamp((l - tMob + 0.4) / 0.4)), t); ctx.restore(); }
  };

  S.b1_6 = function (ctx, b, l, t) {
    const tWar = L.at(b, "warnet"), tGan = L.at(b, "setiap gang"), tMat = L.at(b, "Internet tidak mati"), tSak = L.at(b, "saku"), tHil = L.at(b, "Yang hilang");
    L.latar(ctx, t);
    L.t(ctx, "Di Indonesia, ceritanya mirip", 160, 200, 52, { weight: 800, color: C.ink, a: 1 });
    // gang: deretan ruko dengan papan nama
    const ug = ramp(l, tWar - 0.4, 0.6); if (ug > 0) { ctx.save(); ctx.globalAlpha *= ug;
      ctx.fillStyle = C.g1; ctx.fillRect(110, 780, 1700, 20);
      const papan = [["WARNET", "Rp3.000/jam", C.biru], ["RENTAL KOMPUTER", "ketik · print", C.hijau], ["WARNET", "game online", C.kuning]];
      papan.forEach(([s, s2, col], i) => { const x = 180 + i * 560, ti = (i === 1 ? tGan - 0.6 : tWar) + i * 0.15, a = clamp((l - ti) / 0.3); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
        ctx.fillStyle = C.g3; ctx.fillRect(x, 400, 460, 380); ctx.fillStyle = col; ctx.fillRect(x + 20, 320, 420, 100);
        L.t(ctx, s, x + 230, 380, 40, { weight: 900, color: C.g0, align: "center", fit: 400 }); L.t(ctx, s2, x + 230, 412, 24, { weight: 700, color: C.g0, align: "center" });
        // bilik komputer
        for (let k = 0; k < 3; k++) { ctx.fillStyle = C.g4; ctx.fillRect(x + 30 + k * 140, 500, 120, 90); ctx.fillStyle = D.hexA(C.biru, 0.6 + 0.3 * Math.sin(t * 3 + k + i)); ctx.fillRect(x + 40 + k * 140, 510, 100, 70); ctx.fillStyle = C.g4; ctx.fillRect(x + 80 + k * 140, 590, 20, 40); }
        // tutup (rolling door) setelah "Yang hilang"
        const ut = ramp(l, tHil + 0.3 + i * 0.2, 0.8); if (ut > 0) { ctx.fillStyle = C.p1; ctx.fillRect(x, 430, 460, 350 * ut); ctx.strokeStyle = C.g4; ctx.lineWidth = 3; for (let y = 450; y < 430 + 350 * ut; y += 26) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 460, y); ctx.stroke(); } }
        ctx.restore(); });
      ctx.restore(); }
    // internet di saku: orang-orang dengan HP menyala di depan gang
    const uo = ramp(l, tMat - 0.1, 0.8); if (uo > 0) { ctx.save(); ctx.globalAlpha *= uo;
      for (let i = 0; i < 7; i++) { const x = 230 + i * 240, y = 860; L.orang(ctx, x, y, 150, C.p1);
        const ah = ramp(l, tSak - 0.3 + i * 0.08, 0.4); if (ah > 0) { ctx.fillStyle = C.g0; ctx.fillRect(x + 22, y - 98, 34, 56); ctx.fillStyle = D.hexA(C.biru, ah); ctx.fillRect(x + 26, y - 94, 26, 46); D.glow(ctx, x + 39, y - 70, 50, C.biru, 0.5 * ah); } }
      ctx.restore(); }
    const pm = L.pop(l, tMat); if (pm.a > 0) L.label(ctx, "internet tidak mati", 1500, 250, 34, C.hijau, { a: pm.a * (1 - ramp(l, tHil - 0.3, 0.4)) });
    if (l > tHil - 0.1) L.stempel(ctx, "BISNIS SEWANYA\nYANG HILANG", 1240, 225, "merah", clamp((l - tHil - 0.6) / 0.5), { size: 30, rot: -0.06 });
  };

  S.b1_7 = function (ctx, b, l, t) {
    const tBuk = L.at(b, "apa buktinya"), tDaf = L.at(b, "daftar panjang"), tLim = L.at(b, "lima yang");
    L.latar(ctx, t);
    L.judul(ctx, "Apa buktinya?", l, Math.max(0.1, tBuk - 0.3), { x: 960, align: "center", y: 230, size: 76 });
    // daftar panjang bergulir
    const ud = ramp(l, tDaf - 0.3, 0.5) * (1 - ramp(l, tLim - 0.2, 0.6)); if (ud > 0) { ctx.save(); ctx.globalAlpha *= ud;
      L.panel(ctx, 560, 290, 800, 520, { isi: C.g1 }); ctx.save(); ctx.beginPath(); ctx.rect(560, 290, 800, 520); ctx.clip();
      const sc = (l - tDaf) * 70, r = D.rng(11);
      for (let i = 0; i < 40; i++) { const y = 330 + i * 46 - sc; ctx.fillStyle = C.p1; ctx.beginPath(); ctx.arc(610, y - 8, 6, 0, TAU); ctx.fill(); ctx.fillStyle = C.g4; ctx.fillRect(640, y - 16, 300 + r() * 360, 14); }
      ctx.restore(); ctx.restore(); }
    for (let i = 0; i < 5; i++) { const p = L.pop(l, tLim + i * 0.15); L.kartuBukti(ctx, 210 + i * 310, 360, 260, 360, i + 1, null, { a: p.a, sp: p.sp }); }
  };

  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
