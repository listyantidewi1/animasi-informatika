/* D40 bab 2 — Pintu tanpa kata sandi: IIS, NemesIIS (CVE, 9.8), satu permintaan tanpa sandi, tambalan 8 Des / CISA 9 Des,
   Kutai Timur 1.791 percobaan dari 73 IP, pintu diketuk ribuan kali, server lama yang terlewat. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d40, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const TAU = Math.PI * 2;
  const S = {};
  // panah sederhana
  function panah(ctx, x1, y1, x2, y2, u, col, lw) { if (u <= 0) return; const x = lerp(x1, x2, u), y = lerp(y1, y2, u); ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw || 6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x, y); ctx.stroke(); const an = Math.atan2(y2 - y1, x2 - x1); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 22 * Math.cos(an - 0.45), y - 22 * Math.sin(an - 0.45)); ctx.lineTo(x - 22 * Math.cos(an + 0.45), y - 22 * Math.sin(an + 0.45)); ctx.closePath(); ctx.fill(); ctx.restore(); }
  // laptop penyerang (generik)
  function laptop(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col || C.merah; ctx.lineWidth = 6; ctx.fillStyle = "#1A1020";
    ctx.beginPath(); ctx.roundRect(-80, -100, 160, 110, 8); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-105, 18); ctx.lineTo(105, 18); ctx.lineTo(90, 34); ctx.lineTo(-90, 34); ctx.closePath(); ctx.stroke();
    t(ctx, ">_", 0, -34, 44, { mono: true, weight: 800, align: "center", color: col || C.merah }); ctx.restore(); }
  S.b2_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "Katadata", 2.5), tC = at(b, "celah keamanan", 5), tI = at(b, "IIS", 6.5);
    L.kepala(ctx, "Jalur masuknya", l, 0.1, { kecil: "CSIRT Kabupaten Kutai Timur, dikutip Katadata" });
    L.server(ctx, 1300, 500, 1.5, tt, { a: ramp(l, tK, 0.5), label: "Windows" });
    L.anot(ctx, 1480, 360, 300, 120, l, tI - 0.2, (w, h) => t(ctx, "IIS", w / 2, 82, 60, { weight: 900, align: "center", color: C.lampu }), {});
    laptop(ctx, 360, 520, 1.3); panah(ctx, 520, 500, 1180, 500, ramp(l, tC - 0.3, 1.2), C.merah, 7);
    t(ctx, "celah keamanan", 850, 470, 34, { weight: 800, align: "center", color: C.merah, a: ramp(l, tC + 0.5, 0.5) });
    L.sumber(ctx, "Katadata, 31 Des 2026", ramp(l, tK, 0.5));
  };
  S.b2_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tM = at(b, "Microsoft", 1), tA = at(b, "ASP.NET", 6);
    L.kepala(ctx, "Apa itu IIS?", l, 0.1);
    // tumpukan lapisan
    const lap = [["Windows Server", C.garis2, tM], ["IIS: pelayan situs web", C.lampu, tM + 0.8], ["Aplikasi ASP.NET (lebih tua)", C.jingga, tA]];
    lap.forEach(([s, col, t0], i) => L.anot(ctx, 300, 640 - i * 150, 900, 120, l, t0, (w, h) => t(ctx, s, 40, 76, 44, { weight: 800, color: col }), { aksen: col }));
    // pengunjung
    for (let i = 0; i < 3; i++) { const u = ramp(l, tM + 1.5 + i * 0.3, 0.5); ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = C.garis; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(1480 + i * 110, 420, 26, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(1480 + i * 110, 500, 44, Math.PI, 0); ctx.stroke(); ctx.restore(); }
    t(ctx, "pengunjung situs", 1590, 580, 32, { weight: 700, align: "center", color: C.garis2, a: ramp(l, tM + 2, 0.5) });
    panah(ctx, 1440, 470, 1220, 490, ramp(l, tM + 2.2, 0.8), C.garis2, 5);
  };
  S.b2_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tN = at(b, "NemesIIS", 1.5), tC = at(b, "CVE", 3), tS = at(b, "sembilan koma delapan", 6);
    L.angka(ctx, "NemesIIS", 560, 400, 120, C.merah, l, tN - 0.2, { sub: "nama celahnya" });
    L.anot(ctx, 200, 560, 720, 120, l, tC - 0.2, (w, h) => t(ctx, "CVE-2026-142748", w / 2, 80, 52, { mono: true, weight: 800, align: "center", color: C.garis, fit: w - 40 }));
    // meteran keparahan
    const u = clamp((l - tS + 0.3) / 1.4), v = eout(u) * 9.8, cx = 1400, cy = 560, R = 250;
    ctx.save(); ctx.globalAlpha *= ramp(l, tS - 0.8, 0.5); ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(143,178,218,0.25)"; ctx.lineWidth = 40; ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, TAU); ctx.stroke();
    ctx.strokeStyle = v > 7 ? C.merah : C.lampu; ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, Math.PI + Math.PI * v / 10); ctx.stroke();
    t(ctx, v.toFixed(1), cx, cy - 40, 130, { weight: 900, align: "center", color: v > 7 ? C.merah : C.lampu }); t(ctx, "dari 10 (kritis)", cx, cy + 30, 36, { weight: 700, align: "center", color: C.garis2 });
    ctx.restore();
  };
  S.b2_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "tidak memerlukan kata sandi", 2), tP = at(b, "satu permintaan", 6), tJ = at(b, "menjalankan perintah", 10);
    L.kepala(ctx, "Tanpa kata sandi", l, 0.1);
    // form login dicoret
    L.anot(ctx, 170, 290, 520, 330, l, tK - 0.3, (w, h) => { t(ctx, "Login", 40, 70, 40, { weight: 800 });
      ["nama pengguna", "kata sandi"].forEach((s, i) => { ctx.strokeStyle = C.garis2; ctx.lineWidth = 3; ctx.strokeRect(40, 110 + i * 90, w - 80, 64); t(ctx, s, 60, 152 + i * 90, 28, { weight: 600, color: C.redup }); }); });
    L.silang(ctx, 430, 455, 120, ramp(l, tK + 0.4, 0.6));
    laptop(ctx, 830, 520, 1.0);
    const u = ramp(l, tP, 1.2); ctx.save(); ctx.globalAlpha *= ramp(l, tP - 0.2, 0.3); const px = lerp(930, 1290, eio(u));
    ctx.fillStyle = C.merah; ctx.beginPath(); ctx.roundRect(px - 60, 470, 120, 60, 10); ctx.fill(); t(ctx, "1x", px, 512, 34, { weight: 900, align: "center", color: "#fff" }); ctx.restore();
    L.server(ctx, 1450, 500, 1.2, tt, { a: 1, kunci: 0 });
    L.terminal(ctx, 1160, 650, 620, 150, [{ at: tJ - 0.3, cmd: "whoami", dur: 0.5 }, { at: tJ + 0.5, out: "iis apppool\\defaultapppool", col: C.merah }], l, tt, { cwd: "server", size: 26, a: ramp(l, tJ - 0.5, 0.4), judul: "perintah penyerang", promptAkhir: false });
    t(ctx, "permintaan khusus ke situs ASP.NET", 1100, 600, 30, { weight: 700, align: "center", color: C.garis2, a: ramp(l, tP, 0.5) });
  };
  S.b2_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t8 = at(b, "delapan Desember", 4), t9 = at(b, "Sehari kemudian", 6), tD = at(b, "dunia nyata", 11);
    L.kepala(ctx, "Tambalan sudah ada", l, 0.1);
    L.tanggal(ctx, 300, 330, "8", "DES", l, t8 - 0.3, { col: "#2E8B57", ket: "tambalan terbit" });
    L.tanggal(ctx, 800, 330, "9", "DES", l, t9, { col: C.merah2, ket: "masuk daftar CISA" });
    panah(ctx, 490, 425, 780, 425, ramp(l, t9 - 0.2, 0.6), C.garis2, 5);
    L.anot(ctx, 1230, 300, 540, 380, l, tD - 0.4, (w, h) => { t(ctx, "Daftar celah yang", 40, 70, 34, { weight: 800 }); t(ctx, "sudah dieksploitasi", 40, 112, 34, { weight: 800 });
      ["CVE-2026-1…", "CVE-2026-142748", "CVE-2026-9…"].forEach((s, i) => { const hl = i === 1; if (hl) { ctx.fillStyle = D.hexA(C.merah, 0.25); ctx.fillRect(30, 150 + i * 62, w - 60, 52); }
        t(ctx, s, 50, 186 + i * 62, 30, { mono: true, weight: hl ? 800 : 500, color: hl ? C.merah : C.redup }); }); }, { aksen: C.merah });
  };
  S.b2_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "seribu", 4), tI = at(b, "tujuh puluh tiga", 8), tT = at(b, "lima belas", 10);
    L.kepala(ctx, "Catatan keamanan Kutai Timur", l, 0.1, { kecil: "15 - 24 Desember 2026" });
    const n = Math.round(1791 * eout(clamp((l - tS + 0.3) / 2.5)));
    L.anot(ctx, 170, 330, 640, 330, l, tS - 0.4, (w, h) => { t(ctx, n.toLocaleString("id-ID"), w / 2, 170, 130, { weight: 900, align: "center", color: C.merah }); t(ctx, "percobaan diblokir", w / 2, 250, 40, { weight: 800, align: "center" }); }, { aksen: C.merah });
    // 73 titik IP mengarah ke server
    const cx = 1440, cy = 500; L.server(ctx, cx, cy, 0.9, tt, {});
    for (let i = 0; i < 73; i++) { const an = (i / 73) * TAU + 0.3, r = 290 + (i % 3) * 18, u = ramp(l, tI - 0.5 + (i % 20) * 0.04, 0.4); if (u <= 0) continue;
      const x = cx + Math.cos(an) * r, y = cy + Math.sin(an) * r * 0.82; ctx.fillStyle = D.hexA(C.merah, 0.9 * u); ctx.beginPath(); ctx.arc(x, y, 7, 0, TAU); ctx.fill();
      const ph = ((tt * 0.9 + i * 0.137) % 1); ctx.fillStyle = D.hexA(C.merah, 0.6 * u * (1 - ph)); ctx.beginPath(); ctx.arc(lerp(x, cx, ph * 0.75), lerp(y, cy, ph * 0.75), 4, 0, TAU); ctx.fill(); }
    t(ctx, "73 alamat IP", cx, 820 - 20, 36, { weight: 800, align: "center", color: C.merah, a: ramp(l, tI, 0.5) });
  };
  S.b2_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "diketuk", 2), tA = at(b, "ditambal", 6), tL = at(b, "terlewat", 9);
    L.kepala(ctx, "Ditambal atau terlewat", l, 0.1);
    const kt = Math.sin(tt * 14) * 4 * ramp(l, tK, 0.3);
    L.ruang(ctx, 260, 320, 560, 380, ["SUDAH DITAMBAL", ""], { lampu: 0.8, size: 34, labelY: 50, a: ramp(l, tA - 0.5, 0.5) });
    L.server(ctx, 540, 560, 1.0, tt, { a: ramp(l, tA - 0.4, 0.5) }); L.centang(ctx, 720, 420, 40, ramp(l, tA, 0.6));
    ctx.save(); ctx.translate(kt, 0); L.ruang(ctx, 1100, 320, 560, 380, ["TERLEWAT", ""], { debu: 1, lampu: 0.2, size: 34, labelY: 50, merah: ramp(l, tL, 0.5), col: l > tL ? C.merah : C.garis, a: ramp(l, tA, 0.5) });
    L.server(ctx, 1380, 560, 1.0, tt, { a: ramp(l, tA, 0.5), debu: 1, kunci: ramp(l, tL + 0.5, 0.5) }); ctx.restore();
    t(ctx, "TOK TOK TOK", 900, 280, 40, { weight: 900, align: "center", color: C.merah, a: ramp(l, tK, 0.3) * (0.6 + 0.4 * Math.sin(tt * 10)) });
  };
  S.b2_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tU = at(b, "server utama", 4), tL = at(b, "server lama", 7), tI = at(b, "internet", 12);
    L.gedung(ctx, 760, 560, 1.15, "", tt, { samping: ["LAMA", "masih menyala"], sorot: ramp(l, tL, 0.6), jaga: ramp(l, tU - 0.5, 0.5) });
    L.anot(ctx, 1260, 300, 520, 170, l, tU - 0.2, (w, h) => L.para(ctx, "Server utama: dijaga ketat", 36, 70, 38, w - 72, { weight: 800 }));
    L.anot(ctx, 1260, 520, 520, 220, l, tL - 0.2, (w, h) => L.para(ctx, "Server lama: jarang dibuka, tetapi masih terhubung ke internet", 36, 66, 36, w - 72, { weight: 800, color: C.merah }), { aksen: C.merah });
    // garis internet ke pintu samping
    L.jejak(ctx, [[1230, 800], [1150, 700], [1045, 612]], ramp(l, tI - 1, 1), { col: C.merah, tt }); t(ctx, "internet", 1240, 790, 28, { weight: 800, color: C.merah, a: ramp(l, tI - 1, 0.5) });
  };
  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
