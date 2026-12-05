/* D10B Short — "Benarkah Rockstar sudah mengumumkan GTA 6 versi PC?" (5 Des 2026). Adegan sendiri, digambar di kanvas 1920×1080
   dengan isi di kotak potong [360,120,1200,860] supaya terbaca di Short tegak. Tanpa logo, huruf, cuplikan, atau tokoh game.
   Hanya dimuat oleh dok/D10B. */
(function (g) {
  const K = g.Kiko, D = K.dok, U = K.d08, N = U.N, X = K.d10;
  const { clamp, lerp, eout } = D;
  const { ramp, txt, RR } = U;
  const S = {}, CX = 960, L = 380, R = 1540;   // batas isi (kotak potong 360..1560)

  const pop = (ctx, l, t0, x, y, fn, k0 = 0.7) => { const p = U.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); const s = lerp(k0, 1, p.sp); ctx.scale(s, s); fn(); ctx.restore(); };
  const sumber = (ctx, l, t0, s) => { const k = ramp(l, t0, 0.4); if (k <= 0.01) return; ctx.save(); ctx.globalAlpha *= k; ctx.font = `700 44px ${K.FONT}`;
    const w = ctx.measureText("Sumber: " + s).width + 48; ctx.fillStyle = "rgba(10,4,26,0.86)"; RR(ctx, CX - w / 2, 900, w, 70, 18); ctx.fill();
    txt(ctx, "Sumber: " + s, CX, 950, 44, { align: "center", weight: 700, color: N.ink2 }); ctx.restore(); };

  // kartu unggahan media sosial generik (akun fiktif, tanpa merek)
  function unggahan(ctx, x, y, w, s, a, t) {
    if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "rgba(246,242,255,0.96)"; RR(ctx, x, y, w, 230, 26); ctx.fill();
    ctx.fillStyle = "#8E7FB8"; ctx.beginPath(); ctx.arc(x + 62, y + 62, 34, 0, U.TAU); ctx.fill();
    ctx.fillStyle = "#C9BEE6"; RR(ctx, x + 116, y + 38, 220, 22, 11); ctx.fill(); RR(ctx, x + 116, y + 70, 140, 18, 9); ctx.fill();
    txt(ctx, s, x + 40, y + 168, 52, { weight: 900, color: "#1A0E36", fit: w - 80 });
    ctx.restore();
  }

  S.p1 = function (ctx, b, l, t) {
    const tBen = D.at(b, "Benarkah");
    U.senja(ctx, t, { sunX: 960, dim: 0.35, palms: true });
    const posts = ["GTA 6 PC RESMI DIUMUMKAN!", "Akhirnya GTA 6 datang ke PC", "GTA 6 PC rilis, ini tanggalnya!"];
    posts.forEach((s, i) => { const k = ramp(l, 0.2 + i * 0.7, 0.5); unggahan(ctx, 420 + i * 40 + (1 - eout(k)) * 60, 230 + i * 210, 1040, s, k * (i === 2 || l < tBen ? 1 : 0.85), t); });
    if (l > tBen - 0.3) { ctx.save(); ctx.globalAlpha *= ramp(l, tBen - 0.3, 0.3) * 0.82; ctx.fillStyle = "#0B0620"; ctx.fillRect(360, 120, 1200, 860); ctx.restore(); }
    pop(ctx, l, tBen - 0.2, CX, 560, () => { U.tanya(ctx, 0, 120, 300, N.gold, 1); U.neon(ctx, "BENARKAH?", 0, 300, 120, N.gold, { align: "center" }); });
  };

  // kaca pembesar sederhana
  function lup(ctx, x, y, r, col) { ctx.save(); ctx.lineWidth = r * 0.16; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 20; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(x, y, r, 0, U.TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + r * 0.72, y + r * 0.72); ctx.lineTo(x + r * 1.55, y + r * 1.55); ctx.stroke();
    ctx.fillStyle = D.hexA(col, 0.12); ctx.beginPath(); ctx.arc(x, y, r * 0.9, 0, U.TAU); ctx.fill(); ctx.restore(); }

  S.p2 = function (ctx, b, l, t) {
    const tSum = D.at(b, "sumber resminya"), tSatu = D.at(b, "satu per satu");
    U.ruang(ctx, t, { col: N.cyan, gx: 960, gy: 400 });
    const sw = Math.sin(t * 2) * 30; lup(ctx, CX - 40 + sw, 470, 170, N.cyan);
    pop(ctx, l, tSum - 0.2, CX, 260, () => U.neon(ctx, "CEK SUMBER RESMI", 0, 0, 92, N.gold, { align: "center", fit: 1140 }));
    ["1", "2", "3"].forEach((s, i) => pop(ctx, l, tSatu - 0.1 + i * 0.25, 640 + i * 320, 840, () => { ctx.fillStyle = "rgba(16,8,38,0.92)"; ctx.beginPath(); ctx.arc(0, 0, 62, 0, U.TAU); ctx.fill();
      ctx.lineWidth = 6; ctx.strokeStyle = N.cyan; ctx.stroke(); txt(ctx, s, 0, 24, 66, { align: "center", weight: 900, color: N.ink }); }));
  };

  // halaman berita generik di dalam browser: baris artikel bertanggal
  S.p3 = function (ctx, b, l, t) {
    const tNews = D.at(b, "Newswire"), tSamp = D.at(b, "sampai"), tTid = D.at(b, "belum memuat"), tPC = D.at(b, "tentang versi PC");
    U.ruang(ctx, t, { col: N.cyan, gx: 960, gy: 400, debu: false });
    const r = U.browser(ctx, 380, 140, 1160, 740, { url: "rockstargames.com/newswire", urlCol: "#E8E2F8" });
    ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip();
    txt(ctx, "Newswire", r.x + 30, r.y + 70, 56, { weight: 900, color: "#1A0E36" });
    const rows = ["4 Des 2026", "3 Des 2026", "3 Des 2026", "1 Des 2026", "23 Nov 2026"];
    const scan = ramp(l, tSamp, Math.max(0.8, tTid - tSamp));
    rows.forEach((d, i) => { const y = r.y + 110 + i * 100, k = ramp(l, tNews + i * 0.15, 0.3); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k;
      const lit = scan * rows.length > i; ctx.fillStyle = lit ? "#E9E3F7" : "#F4F1FA"; RR(ctx, r.x + 24, y, r.w - 48, 84, 14); ctx.fill();
      ctx.fillStyle = "#B9AEDA"; RR(ctx, r.x + 330, y + 22, 420 - (i % 3) * 60, 18, 9); ctx.fill(); RR(ctx, r.x + 330, y + 50, 280 + (i % 2) * 90, 14, 7); ctx.fill();
      txt(ctx, d, r.x + 50, y + 56, 40, { weight: 800, color: "#4A3B74" });
      if (lit && l > tTid) U.silang(ctx, r.x + r.w - 80, y + 42, 26, ramp(l, tTid + i * 0.08, 0.25), N.red);
      ctx.restore(); });
    ctx.restore();
    pop(ctx, l, tPC - 0.3, CX, 940, () => U.judul(ctx, "Artikel tentang versi PC: 0", 0, 0, 56, 1, { col: N.gold }));
    if (l < tPC - 0.3) pop(ctx, l, tSamp, CX, 940, () => U.judul(ctx, "Dicek 5 Desember 2026", 0, 0, 48, 1, { col: N.cyan }));
  };

  // kartu platform
  function platform(ctx, x, y, w, s, col, mode, k) {
    ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = "rgba(16,8,38,0.92)"; RR(ctx, x, y, w, 120, 22); ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = col; if (mode === "tanya") ctx.setLineDash([18, 12]); ctx.stroke(); ctx.setLineDash([]);
    txt(ctx, s, x + 40, y + 78, 56, { weight: 900, color: mode === "tanya" ? N.dim : N.ink, fit: w - 170 });
    if (mode === "cek") U.centang(ctx, x + w - 70, y + 60, 32, 1, N.green); else U.tanya(ctx, x + w - 70, y + 96, 96, N.gold, 1);
    ctx.restore();
  }
  S.p4 = function (ctx, b, l, t) {
    const tHal = D.at(b, "Halaman resmi"), tDua = D.at(b, "hanya mencantumkan"), tPS = D.at(b, "PlayStation"), tXb = D.at(b, "Xbox");
    U.ruang(ctx, t, { col: N.violet, gx: 960, gy: 400, debu: false });
    const r = U.browser(ctx, 380, 140, 1160, 740, { url: "rockstargames.com/VI", urlCol: "#E8E2F8" });
    ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip(); ctx.fillStyle = "#1E1240"; ctx.fillRect(r.x, r.y, r.w, r.h);
    txt(ctx, "Platform", r.x + 50, r.y + 90, 56, { weight: 900, color: N.ink2 });
    platform(ctx, r.x + 50, r.y + 140, r.w - 100, "PlayStation 5", N.cyan, "cek", ramp(l, tPS - 0.2, 0.4));
    platform(ctx, r.x + 50, r.y + 290, r.w - 100, "Xbox Series X|S", N.green, "cek", ramp(l, tXb - 0.2, 0.4));
    platform(ctx, r.x + 50, r.y + 440, r.w - 100, "PC", N.dim, "tanya", ramp(l, tXb + 0.9, 0.5));
    ctx.restore();
    if (l < tDua) pop(ctx, l, tHal, CX, 940, () => U.judul(ctx, "Halaman resmi GTA 6", 0, 0, 50, 1, { col: N.violet }));
    else pop(ctx, l, tDua - 0.2, CX, 940, () => U.judul(ctx, "Hanya dua platform", 0, 0, 56, 1, { col: N.gold }));
  };

  // ikon repository generik: buku bersampul dengan cabang
  function repo(ctx, x, y, s, col, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.lineWidth = s * 0.06; ctx.strokeStyle = col; ctx.fillStyle = "#1A0E36"; ctx.shadowColor = col; ctx.shadowBlur = 16;
    RR(ctx, -s * 0.38, -s * 0.5, s * 0.76, s, s * 0.08); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-s * 0.24, -s * 0.5); ctx.lineTo(-s * 0.24, s * 0.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(0.05 * s, -0.18 * s, s * 0.08, 0, U.TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(0.05 * s, 0.22 * s, s * 0.08, 0, U.TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(0.22 * s, 0.02 * s, s * 0.08, 0, U.TAU); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0.05 * s, -0.1 * s); ctx.lineTo(0.05 * s, 0.14 * s); ctx.moveTo(0.05 * s, 0.02 * s); ctx.quadraticCurveTo(0.2 * s, 0.02 * s, 0.2 * s, 0.02 * s); ctx.stroke(); ctx.restore(); }

  // dokumen surat
  function surat(ctx, x, y, w, h, k, t) { ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - eout(k)) * 60);
    ctx.fillStyle = "#F7F3FF"; ctx.shadowColor = "rgba(0,0,0,0.5)"; ctx.shadowBlur = 30; RR(ctx, x, y, w, h, 16); ctx.fill(); ctx.shadowBlur = 0;
    txt(ctx, "SURAT DMCA", x + w / 2, y + 86, 62, { align: "center", weight: 900, color: "#1A0E36" });
    txt(ctx, "dari Take-Two,", x + w / 2, y + 150, 46, { align: "center", weight: 800, color: "#4A3B74" });
    txt(ctx, "induk Rockstar", x + w / 2, y + 206, 46, { align: "center", weight: 800, color: "#4A3B74" });
    txt(ctx, "1 Desember 2026", x + w / 2, y + 276, 50, { align: "center", weight: 900, color: "#B0224A" });
    ctx.fillStyle = "#CFC6EA"; for (let i = 0; i < 5; i++) RR(ctx, x + 50, y + 330 + i * 44, w - 100 - (i % 3) * 70, 18, 9), ctx.fill();
    ctx.restore(); }
  S.p5 = function (ctx, b, l, t) {
    const tSur = D.at(b, "surat DMCA"), tInd = D.at(b, "induk perusahaan"), tPor = D.at(b, "menurunkan port"), tGit = D.at(b, "GitHub"), tSeb = tPor, tTuj = tGit - 0.2, tPCG = tPor;
    U.ruang(ctx, t, { col: N.red, gx: 960, gy: 400 });
    const qa = 1 - ramp(l, tSur - 0.5, 0.4); if (qa > 0) U.tanya(ctx, CX, 720, 520, N.gold, qa);
    surat(ctx, 400, 150, 520, 560, ramp(l, tSur - 0.4, 0.6), t);
    // penghitung repository dan fork
    pop(ctx, l, tSeb - 0.2, 1240, 290, () => { txt(ctx, "11", 0, 40, 150, { align: "center", weight: 900, color: N.gold }); txt(ctx, "repository", 0, 110, 52, { align: "center", weight: 800, color: N.ink }); });
    const k = ramp(l, tTuj - 0.6, 0.9); if (k > 0) { const v = Math.round(eout(k) * 7000).toLocaleString("id-ID");
      ctx.save(); ctx.globalAlpha *= clamp(k * 3); txt(ctx, v + (k >= 1 ? "+" : ""), 1240, 590, 130, { align: "center", weight: 900, color: N.red }); txt(ctx, "fork ikut terkena", 1240, 660, 52, { align: "center", weight: 800, color: N.ink }); ctx.restore(); }
    // tanda "diturunkan"
    if (l > tSeb + 0.6) for (let i = 0; i < 11; i++) { const a = ramp(l, tSeb + 0.6 + i * 0.06, 0.2); repo(ctx, 1030 + (i % 6) * 84, 735 + Math.floor(i / 6) * 84, 58, N.dim, a * 0.9); U.silang(ctx, 1030 + (i % 6) * 84, 735 + Math.floor(i / 6) * 84, 20, a, N.red); }
    sumber(ctx, l, tPCG - 0.2, "PC Gamer");
  };

  S.p7 = function (ctx, b, l, t) {
    const tTul = D.at(b, "menyebut"), tCom = D.at(b, "rilis komersial"), tArt = tCom + 0.6;
    U.ruang(ctx, t, { col: N.gold, gx: 960, gy: 400, debu: false });
    U.panel(ctx, 390, 150, 1140, 560, { col: N.gold, fill: "rgba(10,6,26,0.95)" });
    txt(ctx, "Kutipan surat (bahasa asli):", 430, 220, 42, { weight: 800, color: N.ink2 });
    const lines = ["“...into an unauthorized,", "functioning PC build of", "GRAND THEFT AUTO VI", "prior to Take-Two's", "commercial release.”"];
    lines.forEach((s, i) => { const a = ramp(l, Math.min(tTul, 1.2) + i * 0.25, 0.3); if (a <= 0) return; const hl = i >= 3 ? ramp(l, tCom - 0.3, 0.4) : 0;
      if (hl > 0) { ctx.fillStyle = D.hexA(N.gold, 0.28 * hl); RR(ctx, 420, 250 + i * 88, 1080, 76, 12); ctx.fill(); }
      X.mono(ctx, s, 450, 308 + i * 88, 54, { color: hl > 0.5 ? N.gold : N.ink, a, fit: 1040 }); });
    pop(ctx, l, tArt - 0.2, CX, 830, () => U.judul(ctx, "= sebelum rilis komersial milik Take-Two", 0, 0, 54, 1, { col: N.gold, fit: 1100 }));
    sumber(ctx, l, 0.5, "PC Gamer");
  };

  S.p8 = function (ctx, b, l, t) {
    const tPet = D.at(b, "petunjuk"), tBuk = D.at(b, "pengumuman resmi"), it = ["tanggal", "toko", "harga", "spesifikasinya"].map(s => D.at(b, s));
    U.ruang(ctx, t, { col: N.violet, gx: 960, gy: 400 });
    pop(ctx, l, tPet - 0.2, 660, 260, () => { U.panel(ctx, -250, -110, 500, 220, { col: N.green }); U.centang(ctx, -150, 0, 40, 1, N.green); txt(ctx, "petunjuk", 50, 20, 60, { align: "center", weight: 900, color: N.green }); });
    pop(ctx, l, tBuk - 0.2, 1260, 260, () => { U.panel(ctx, -270, -110, 540, 220, { col: N.red }); U.silang(ctx, -180, 0, 36, 1, N.red); txt(ctx, "pengumuman", 50, -4, 54, { align: "center", weight: 900, color: N.ink }); txt(ctx, "resmi", 50, 56, 54, { align: "center", weight: 900, color: N.ink }); });
    ["Tanggal", "Toko", "Harga", "Spesifikasi"].forEach((s, i) => pop(ctx, l, it[i] - 0.15, 660 + (i % 2) * 600, 520 + Math.floor(i / 2) * 200, () => {
      ctx.fillStyle = "rgba(16,8,38,0.92)"; RR(ctx, -270, -70, 540, 140, 22); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = N.gold; ctx.setLineDash([16, 10]); ctx.stroke(); ctx.setLineDash([]);
      txt(ctx, s, -230, 20, 56, { weight: 900, color: N.ink }); U.tanya(ctx, 200, 44, 110, N.gold, 1); }));
  };

  S.p9 = function (ctx, b, l, t) {
    const tAwal = D.at(b, "awal 2027"), tAno = D.at(b, "sumber anonim"), tBuk = D.at(b, "bukan dari Rockstar");
    U.senja(ctx, t, { sunX: 960, dim: 0.45, palms: false });
    pop(ctx, l, Math.min(tAwal - 0.2, 0.6), CX, 360, () => U.neon(ctx, "AWAL 2027?", 0, 0, 150, N.gold, { align: "center" }));
    pop(ctx, l, tAno - 0.2, CX, 560, () => {
      ctx.fillStyle = "#1A0E36"; ctx.strokeStyle = N.ink2; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(-260, 0, 70, 0, U.TAU); ctx.fill(); ctx.stroke();
      U.tanya(ctx, -260, 40, 110, N.ink2, 1); txt(ctx, "sumber anonim", -150, 0, 64, { weight: 900, color: N.ink }); txt(ctx, "dikutip media (GamesBeat)", -150, 66, 50, { weight: 700, color: N.ink2 }); });
    pop(ctx, l, tBuk - 0.2, CX, 800, () => U.judul(ctx, "Bukan pernyataan Rockstar", 0, 0, 60, 1, { col: N.red }));
  };

  S.p10 = function (ctx, b, l, t) {
    const tJan = D.at(b, "jangan percaya"), tMen = D.at(b, "menjual");
    U.ruang(ctx, t, { col: N.red, gx: 960, gy: 450 });
    const r = U.laptop(ctx, CX, 830, 900); ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip(); ctx.fillStyle = "#2A0F45"; ctx.fillRect(r.x, r.y, r.w, r.h);
    U.neon(ctx, "GTA 6 PC FULL", CX, r.y + 120, 70, N.gold, { align: "center" }); U.tombol(ctx, "DOWNLOAD", CX, r.y + 270, 440, 110, N.red, { pulse: true, t, size: 54 });
    txt(ctx, "Rp 99.000 / GRATIS", CX, r.y + 410, 46, { align: "center", weight: 800, color: N.ink2 }); ctx.restore();
    U.bahaya(ctx, CX + 370, r.y + 50, 120 * (1 + 0.05 * Math.sin(t * 6)), N.red, ramp(l, tMen - 0.2, 0.3));
    pop(ctx, l, tJan - 0.2, CX, 230, () => U.neon(ctx, "JANGAN PERCAYA", 0, 0, 104, N.red, { align: "center", fit: 1140 }));
  };

  // seni kartu penutup: tombol putar neon kecil (judul video lengkap panjang, jadi maskot diganti supaya tidak menimpa judul)
  D.ctaArt = function (ctx, x, y, t) { const s = 1 + 0.04 * Math.sin(t * 4); ctx.save(); ctx.translate(x, y - 20); ctx.scale(s, s); ctx.shadowColor = N.pink; ctx.shadowBlur = 24;
    ctx.fillStyle = "rgba(16,8,38,0.92)"; RR(ctx, -110, -62, 220, 124, 30); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = N.pink; ctx.stroke();
    ctx.fillStyle = N.ink; ctx.beginPath(); ctx.moveTo(-26, -34); ctx.lineTo(40, 0); ctx.lineTo(-26, 34); ctx.closePath(); ctx.fill(); ctx.restore(); };
  K.SCENES.d10b_pc = function (ctx, b, l, t, TL) { const f = S[b.id]; if (f) f(ctx, b, l, t, TL); else U.ruang(ctx, t); };
})(typeof window !== "undefined" ? window : globalThis);
