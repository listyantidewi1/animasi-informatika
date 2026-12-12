/* D21 bab 2 — di balik layar: HP mati tetapi komputer cloud menyala, konektor (teks tanpa logo), browser cloud + ambil alih,
   putaran kerja empat langkah, morning brief, tab Tasks, Claude Code dari halte angkot, langkah "Nilai" berkedip merah. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C, M = K.d21;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  S.b2_1 = function (ctx, b, l, t) {
    const tTid = L.at(b, "tidak bekerja"), tKom = L.at(b, "komputer sendiri"), tBro = L.at(b, "lengkap dengan browser"), tMat = L.at(b, "dimatikan");
    L.latar(ctx, t);
    const mati = l > tMat - 0.2;
    M.hp(ctx, 200, 260, 340, 580, t, { mati, layar: (c, x, y, w, h) => { L.t(c, "Duet", x + w / 2, y + h * 0.55, 52, { weight: 800, color: C.or, align: "center" }); } });
    if (l > tTid) { const u = ramp(l, tTid, 0.4); M.silang(ctx, 370, 230, 70, C.re, u); L.t(ctx, "bukan di HP", 370, 900 - 20, 40, { weight: 800, color: C.re, align: "center", a: u }); }
    const pc = L.pop(l, tKom - 0.2); if (pc.a > 0) { M.cloud(ctx, 880, 160, 760, 560, t, { a: pc.a, label: "komputer milik Duet" });
      if (l > tBro) { const u = ramp(l, tBro, 0.5); L.jendela(ctx, 1180, 640, 460, 200, "browser", { a: u }); ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = C.p3; L.rr(ctx, 1200, 700, 420, 34, 17); ctx.fill(); ctx.restore(); }
      if (mati) { ctx.save(); ctx.globalAlpha *= ramp(l, tMat, 0.5); L.pil(ctx, "tetap bekerja", 1000, 790, 36, C.gr, { isi: true, align: "center" }); ctx.restore(); } }
  };

  S.b2_2 = function (ctx, b, l, t) {
    const tTer = L.at(b, "tersambung"), names = ["Gmail", "Google Calendar", "Google Drive", "Slack"], tLim = L.at(b, "lima belas ribu");
    L.latar(ctx, t);
    M.cloud(ctx, 140, 260, 560, 440, t, { label: "Duet" });
    names.forEach((s, i) => { const t0 = L.at(b, s); const p = L.pop(l, t0 - 0.15); if (p.a <= 0) return; const y = 190 + i * 140;
      L.panah(ctx, 640, 520, 1000, y + 50, [C.re, C.bl, C.ye, C.pu][i], ramp(l, t0 - 0.1, 0.4), { lw: 4 });
      L.panel(ctx, 1010, y, 500, 104, { col: [C.re, C.bl, C.ye, C.pu][i], a: p.a, sp: p.sp });
      ctx.save(); ctx.globalAlpha *= p.a; L.t(ctx, s, 1040, y + 68, 44, { weight: 800, color: C.ink, sans: true }); ctx.restore(); });
    const pl = L.pop(l, tLim - 0.6); if (pl.a > 0) { ctx.save(); ctx.globalAlpha *= pl.a; const u = ramp(l, tLim - 0.6, 1.4);
      L.t(ctx, L.fmt(Math.round(15000 * u)) + "+", 1690, 520, 64, { weight: 800, color: C.cy, align: "center" }); L.t(ctx, "konektor", 1690, 580, 36, { weight: 700, color: C.ink2, align: "center" });
      L.t(ctx, "& plugin", 1690, 625, 36, { weight: 700, color: C.ink2, align: "center" }); ctx.restore(); }
    L.sumber(ctx, "claude.com, 10 Des 2026", ramp(l, tLim, 0.4));
  };

  S.b2_3 = function (ctx, b, l, t) {
    const tSit = L.at(b, "tidak punya konektor"), tBuk = L.at(b, "membuka situs"), tTon = L.at(b, "menonton"), tAmb = L.at(b, "mengambil alih");
    L.latar(ctx, t);
    const p = L.pop(l, 0.1); L.jendela(ctx, 260, 160, 1400, 690, "browser cloud milik Duet", { a: p.a, sp: p.sp });
    ctx.save(); ctx.globalAlpha *= p.a;
    ctx.fillStyle = C.p3; L.rr(ctx, 300, 230, 1320, 52, 26); ctx.fill(); L.ketik(ctx, "toko-kantor.example/pesanan", 330, 268, 32, ramp(l, tBuk - 0.4, 1.2), t, { color: C.ink2 });
    const login = l > tAmb - 0.6;
    if (!login) { for (let r = 0; r < 5; r++) { ctx.fillStyle = C.ln2; ctx.fillRect(320, 340 + r * 70, [1100, 800, 1000, 600, 900][r], 26); }
      const cx = lerp(500, 1300, (Math.sin(t * 0.9) + 1) / 2), cy = lerp(360, 640, (Math.cos(t * 1.3) + 1) / 2); ctx.fillStyle = C.paper; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 26, cy + 30); ctx.lineTo(cx + 8, cy + 30); ctx.lineTo(cx, cy + 46); ctx.closePath(); ctx.fill(); }
    else { const u = ramp(l, tAmb - 0.6, 0.5); ctx.globalAlpha *= u; L.t(ctx, "Login", 960, 380, 56, { weight: 800, color: C.ink, align: "center", sans: true });
      [430, 520].forEach((y, i) => { ctx.fillStyle = C.p3; L.rr(ctx, 700, y, 520, 60, 8); ctx.fill(); L.t(ctx, i ? "••••••••" : "email", 730, y + 42, 32, { color: C.ink3 }); });
      const pt = L.pop(l, tAmb); ctx.globalAlpha = p.a * pt.a; ctx.fillStyle = C.or; L.rr(ctx, 760, 640, 400, 80, 40); ctx.fill(); L.t(ctx, "Ambil alih", 960, 693, 40, { weight: 800, color: C.bg, align: "center" }); }
    ctx.restore();
    const pv = L.pop(l, tTon - 0.1); if (pv.a > 0) L.pil(ctx, "● LIVE · kamu bisa menonton", 1620, 810, 32, C.re, { a: pv.a, align: "right" });
  };

  S.b2_4 = function (ctx, b, l, t) {
    const tPut = L.at(b, "putaran kerja"), t1 = L.at(b, "Pertama"), t2 = L.at(b, "Kedua"), t3 = L.at(b, "Ketiga"), t4 = L.at(b, "Keempat");
    L.latar(ctx, t);
    const ts = [t1, t2, t3, t4]; let n = 0, act = null; ts.forEach((x, i) => { if (l > x - 0.2) { n = i + 1; act = i; } });
    M.siklus(ctx, 960, 510, 330, t, { n, act, a: L.pop(l, tPut - 0.4).a, size: 38, tengah: (c, cx, cy) => { L.t(c, "tiap", cx, cy - 10, 40, { weight: 700, color: C.ink2, align: "center" }); L.t(c, "beberapa jam", cx, cy + 40, 40, { weight: 800, color: C.ink, align: "center" }); } });
    const ket = ["apa yang baru masuk?", "mana yang penting?", "draf, belum dikirim", "sebelum hal berisiko"];
    if (act != null) { const u = ramp(l, ts[act], 0.4); L.t(ctx, ket[act], 960, 880, 44, { weight: 800, color: M.LANGKAH[act][1], align: "center", a: u }); }
  };

  S.b2_5 = function (ctx, b, l, t) {
    const tPag = L.at(b, "Setiap pagi"), tMB = L.at(b, "morning brief"), tPri = L.at(b, "prioritas"), tKab = L.at(b, "kabar yang masuk"), tRap = L.at(b, "persiapan");
    L.latar(ctx, t);
    // matahari terbit
    const sun = ramp(l, tPag - 0.3, 1.5); ctx.save(); ctx.globalAlpha *= sun; const gr = ctx.createRadialGradient(1500, 820, 10, 1500, 820, 420); gr.addColorStop(0, "rgba(218,112,44,0.55)"); gr.addColorStop(1, "rgba(218,112,44,0)"); ctx.fillStyle = gr; ctx.fillRect(1000, 300, 900, 600);
    ctx.fillStyle = C.or; ctx.beginPath(); ctx.arc(1500, 880 - sun * 160, 90, Math.PI, 0); ctx.fill(); ctx.restore();
    M.hp(ctx, 640, 150, 440, 720, t, { jam: "06.30", layar: (c, x, y, w, h) => {
      const u = ramp(l, tMB - 0.2, 0.5); if (u <= 0) return; c.save(); c.globalAlpha *= u; c.fillStyle = "rgba(255,252,240,0.96)"; L.rr(c, x + 16, y + h * 0.27, w - 32, h * 0.68, 20); c.fill();
      L.t(c, "Morning brief", x + 36, y + h * 0.27 + 56, 36, { weight: 800, color: C.bg, sans: true });
      [[tPri, "Prioritas", C.re], [tKab, "Kabar semalam", C.bl], [tRap, "Persiapan rapat", C.gr]].forEach(([t0, s, col], i) => { const q = ramp(l, t0 - 0.1, 0.4); if (q <= 0) return; c.globalAlpha = u * q;
        const yy = y + h * 0.27 + 100 + i * 120; c.fillStyle = col; c.fillRect(x + 36, yy, 8, 90); L.t(c, s, x + 60, yy + 36, 30, { weight: 800, color: C.bg, sans: true });
        c.fillStyle = "rgba(16,15,15,0.25)"; c.fillRect(x + 60, yy + 56, w - 130, 12); c.fillRect(x + 60, yy + 76, (w - 130) * 0.6, 12); }); c.restore(); } });
    const pl = L.pop(l, tMB); if (pl.a > 0) { L.pil(ctx, "morning brief", 340, 440, 40, C.or, { a: pl.a, align: "center" }); L.t(ctx, "= ringkasan pagi", 340, 530, 40, { weight: 800, color: C.ink, align: "center", a: pl.a }); }
    // bukti: notifikasi morning brief di halaman produk resmi
    M.sisip(ctx, l, tMB - 0.1, tKab - 0.3, (a, sp) => {
      M.bukti(ctx, "web_produk", 280, 200, 500, { a, sp, url: "claude.com/product/claude-duet", src: [1880, 150, 750, 900], sorot: [{ x: 1900, y: 540, w: 712, h: 232, u: ramp(l, tMB + 0.4, 0.5) }] });
      M.terjemah(ctx, "Selamat pagi. Ringkasanmu yang berisi prioritas utama sudah siap, termasuk persiapan rapat pukul 10 dan tiga email yang mendesak.", 900, 330, 860, a);
      L.sumber(ctx, "Contoh notifikasi di halaman produk Claude Duet, claude.com", a); });
  };

  S.b2_6 = function (ctx, b, l, t) {
    const tTab = L.at(b, "tab Tasks"), tBer = L.at(b, "sedang berjalan"), tSim = L.at(b, "disimpan"), tSel = L.at(b, "sudah selesai");
    L.latar(ctx, t);
    const p = L.pop(l, tTab - 0.3); L.panel(ctx, 160, 160, 1600, 700, { num: "T", title: "Tasks", col: C.cy, a: p.a, sp: p.sp });
    const kol = [[tBer, "Berjalan", C.or], [tSim, "Disimpan", C.ye], [tSel, "Selesai", C.gr]];
    ctx.save(); ctx.globalAlpha *= p.a;
    kol.forEach(([t0, s, col], i) => { const x = 200 + i * 520; const on = l > t0 - 0.2; ctx.fillStyle = on ? D.hexA(col, 0.14) : C.p2; L.rr(ctx, x, 260, 490, 570, 8); ctx.fill();
      L.t(ctx, s, x + 24, 316, 40, { weight: 800, color: on ? col : C.ink3 }); });
    const kartu = [["Balas email klien", 0, 1, 2], ["Siapkan bahan rapat", 0, 1, 1], ["Rangkum grup kerja", 0, 0, 2]];
    kartu.forEach(([s, a0, a1, a2], i) => { const pos = l < tSim ? a0 : l < tSel ? a1 : a2; const prev = l < tSim ? a0 : l < tSel ? a0 : a1; const tt = l < tSim ? 0 : l < tSel ? tSim : tSel;
      const k = eio(ramp(l, tt + i * 0.15, 0.6)); const col = lerp(prev, pos, k); const x = 220 + col * 520, y = 360 + i * 150;
      ctx.fillStyle = C.p3; L.rr(ctx, x, y, 450, 120, 8); ctx.fill(); ctx.strokeStyle = C.ln2; ctx.lineWidth = 2; ctx.stroke(); L.t(ctx, s, x + 24, y + 72, 36, { weight: 700, color: C.ink, sans: true, fit: 400 }); });
    ctx.restore();
  };

  S.b2_7 = function (ctx, b, l, t) {
    const tPro = L.at(b, "Bagi programmer"), tSes = L.at(b, "sesi Claude Code"), tRem = L.at(b, "Remote Control"), tBug = L.at(b, "memperbaiki bug"), tAng = L.at(b, "menunggu angkot");
    L.latar(ctx, t);
    // halte angkot
    const ph = L.pop(l, 0.1); L.panel(ctx, 110, 170, 760, 680, { title: "halte", col: C.ye, a: ph.a, sp: ph.sp });
    ctx.save(); ctx.globalAlpha *= ph.a; ctx.fillStyle = C.p3; ctx.fillRect(150, 300, 680, 24); ctx.fillRect(180, 300, 16, 460); ctx.fillRect(784, 300, 16, 460);
    M.tokoh(ctx, 360, 790, 360, C.ye); M.hp(ctx, 420, 520, 120, 200, t, { jam: false, layar: (c, x, y, w, h) => { c.fillStyle = C.or; c.fillRect(x + 10, y + h * 0.5, (w - 20) * ramp(l, tBug - 0.6, 1.0), 10); } });
    if (l > tBug - 0.6) { const u = ramp(l, tBug - 0.6, 0.4); ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = C.paper; L.rr(ctx, 450, 380, 390, 100, 18); ctx.fill();
      L.ketik(ctx, "perbaiki bug login", 474, 445, 36, ramp(l, tBug - 0.4, 1.0), t, { color: C.bg, kursor: false, sans: true }); ctx.restore(); }
    if (l > tAng - 0.5) { const ax = lerp(1000, -400, ramp(l, tAng - 0.5, 2.5)); ctx.fillStyle = C.cy; L.rr(ctx, ax, 640, 380, 130, 20); ctx.fill(); ctx.fillStyle = C.p1; ctx.beginPath(); ctx.arc(ax + 80, 780, 30, 0, Math.PI * 2); ctx.arc(ax + 300, 780, 30, 0, Math.PI * 2); ctx.fill(); L.t(ctx, "ANGKOT", ax + 190, 725, 40, { weight: 800, color: C.bg, align: "center" }); }
    ctx.restore();
    // laptop di rumah
    const pl = L.pop(l, tSes - 0.3); if (pl.a > 0) { L.terminal(ctx, 1000, 170, 810, 520, { num: ">_", title: "Claude Code di laptop", col: C.pu, a: pl.a, sp: pl.sp, act: l > tBug });
      ctx.save(); ctx.globalAlpha *= pl.a; const lines = [["$ claude", C.ink2], ["> perbaiki bug login", C.or], ["membaca auth.php ...", C.ink2], ["tes: 12 lulus", C.gr]];
      lines.forEach(([s, col], i) => { const t0 = i === 0 ? tSes : i === 1 ? tBug : tBug + 0.6 + (i - 2) * 0.8; L.ketik(ctx, s, 1040, 330 + i * 70, 38, ramp(l, t0, 0.8), t, { color: col, kursor: false }); });
      ctx.restore(); }
    const pr = L.pop(l, tRem - 0.2); if (pr.a > 0) { ctx.save(); ctx.globalAlpha *= pr.a; L.panah(ctx, 560, 560, 990, 420, C.pu, ramp(l, tRem, 0.6), { putus: true, lw: 5 }); L.pil(ctx, "Remote Control", 1405, 770, 40, C.pu, { align: "center" }); ctx.restore(); }
    // bukti: paragraf resmi tentang Claude Code
    M.sisip(ctx, l, tSes + 0.6, tRem - 0.2, (a, sp) => {
      M.bukti(ctx, "web_cc", 360, 180, 1200, { a, sp, url: "claude.com/resources/articles/claude-duet-waitlist-lifted",
        sorot: [{ x: 540, y: 222, w: 806, h: 56, u: ramp(l, tSes + 0.9, 0.5) }, { x: 56, y: 350, w: 756, h: 56, u: ramp(l, tSes + 1.9, 0.5) }] });
      M.terjemah(ctx, "Kamu bisa memulai sesi Claude Code dari aplikasi Duet, dan Duet bisa mengirim pesan ke sesi Claude Code-mu.", 360, 650, 1200, a);
      L.sumber(ctx, "Pengumuman resmi Anthropic, claude.com, 10 Des 2026", a); });
  };

  S.b2_8 = function (ctx, b, l, t) {
    const tSem = L.at(b, "sempurna"), tTer = L.at(b, "bagian tersulit"), tBuk = L.at(b, "bukan mengerjakan");
    L.latar(ctx, t);
    M.siklus(ctx, 960, 520, 280, t, { n: 4, act: null, merah: l > tTer - 0.2 ? 1 : null, size: 36 });
    if (l > tSem - 0.2 && l < tTer) L.t(ctx, "sempurna?", 960, 535, 56, { weight: 800, color: C.ink, align: "center", a: ramp(l, tSem - 0.2, 0.4) });
    if (l > tBuk) L.stempel(ctx, "BUKAN\nMENGERJAKAN", 960, 520, C.re, clamp((l - tBuk) / 0.4), { size: 40 });
  };

  M.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
