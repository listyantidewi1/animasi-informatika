/* D21 bab 0 — pembuka: HP menyala sendiri dengan notifikasi Duet, 153 negara (Indonesia termasuk), Duet membaca email/kalender/
   obrolan, amplop jahat bergembok (pertanyaan dijaga sampai bab 4), empat hal yang dibedah. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C, M = K.d21;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  S.b0_1 = function (ctx, b, l, t) {
    const tMul = L.at(b, "mengirim pesan"), tDul = L.at(b, "lebih dulu"), tBel = L.at(b, "sebelum kamu bertanya");
    L.latar(ctx, t);
    const nyala = l > tMul - 0.3;
    // meja
    ctx.fillStyle = C.p1; ctx.fillRect(110, 820, 1700, 60); ctx.fillStyle = C.p2; ctx.fillRect(110, 820, 1700, 6);
    M.hp(ctx, 740, 150, 440, 680, t, { mati: !nyala, getar: nyala && l < tMul + 0.9 ? l - tMul + 0.3 : 0, layar: M.layarNotif(ramp(l, tMul, 0.6)) });
    if (nyala) { ctx.save(); ctx.globalAlpha *= clamp((l - tMul + 0.3) * 2) * (0.5 + 0.5 * Math.sin(t * 5)); ctx.strokeStyle = C.or; ctx.lineWidth = 3;
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(960, 490, 250 + i * 22 + ((t * 40) % 22), -0.45, 0.45); ctx.stroke(); ctx.beginPath(); ctx.arc(960, 490, 250 + i * 22 + ((t * 40) % 22), Math.PI - 0.45, Math.PI + 0.45); ctx.stroke(); } ctx.restore(); }
    const pd = L.pop(l, tDul - 0.1); if (pd.a > 0) L.panel(ctx, 1260, 300, 520, 300, { num: "01", title: "AI chat duluan", col: C.or, a: pd.a, sp: pd.sp, act: true });
    if (pd.a > 0) { ctx.save(); ctx.globalAlpha *= pd.a; L.para(ctx, "Kamu belum mengetik apa pun.", 1290, 450, 44, 460, { weight: 800, color: C.ink, sans: true }); ctx.restore(); }
    const pb = L.pop(l, tBel); if (pb.a > 0) { L.panel(ctx, 140, 300, 520, 300, { num: "?", title: "pertanyaanmu", col: C.ink3, a: pb.a, sp: pb.sp });
      ctx.save(); ctx.globalAlpha *= pb.a; L.t(ctx, "(kosong)", 400, 480, 56, { weight: 800, color: C.ink3, align: "center" }); ctx.restore(); }
  };

  S.b0_2 = function (ctx, b, l, t) {
    const tApl = L.at(b, "Claude Duet"), tSep = L.at(b, "sepuluh Desember"), tInd = L.at(b, "Indonesia"), tNeg = L.at(b, "negara"), tTan = L.at(b, "tanpa daftar tunggu");
    L.latar(ctx, t);
    // fase 1: halaman pengumuman resmi Anthropic (tangkapan layar asli)
    const tOut = tInd - 0.45, a1 = ramp(l, 0.05, 0.35) * (1 - ramp(l, tOut, 0.35));
    if (a1 > 0) { M.bukti(ctx, "web_artikel", 380, 180, 1160, { a: a1, sp: L.pop(l, 0.05).sp, url: "claude.com/resources/articles/claude-duet-waitlist-lifted",
      sorot: [{ x: 1872, y: 876, w: 290, h: 64, u: ramp(l, tSep - 0.2, 0.5) }, { x: 88, y: 892, w: 404, h: 68, u: ramp(l, tSep + 0.5, 0.5), col: C.gr }] }); }
    L.sumber(ctx, "Pengumuman resmi Anthropic, claude.com, 10 Des 2026", a1);
    if (l < tOut) return;
    const p = L.pop(l, tOut);
    L.panel(ctx, 110, 150, 820, 700, { num: "153", title: "NEGARA", right: "Duet", col: C.gr, a: p.a, sp: p.sp });
    ctx.save(); ctx.globalAlpha *= p.a;
    // kisi 153 titik negara
    const u = ramp(l, tInd - 0.1, 2.4); let k = 0;
    for (let r = 0; r < 9; r++) for (let c = 0; c < 17; c++) { if (k >= 153) break; const x = 160 + c * 44, y = 300 + r * 44; const on = k / 153 < u;
      ctx.fillStyle = on ? D.hexA(C.gr, 0.85) : C.p3; ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.fill(); k++; }
    L.t(ctx, L.fmt(Math.round(153 * clamp(u))) + " negara", 520, 770, 56, { weight: 800, color: C.gr, align: "center" });
    ctx.restore();
    const rows = [[tInd, "Indonesia", true], [tNeg + 0.4, "Eropa (EEA)", false], [tNeg + 0.7, "Inggris", false], [tNeg + 1.0, "Swiss", false]];
    rows.forEach(([t0, s, ok], i) => { const q = L.pop(l, t0 - 0.1); if (q.a <= 0) return; const y = 190 + i * 130;
      L.panel(ctx, 990, y, 820, 104, { col: ok ? C.gr : C.ln2, a: q.a, sp: q.sp, act: ok, siku: ok });
      ctx.save(); ctx.globalAlpha *= q.a; L.t(ctx, s, 1030, y + 70, 50, { weight: 800, color: ok ? C.ink : C.ink3, sans: true });
      L.t(ctx, ok ? "bisa dipakai" : "belum", 1700, y + 66, 34, { weight: 700, color: ok ? C.gr : C.ink3, align: "right" });
      if (ok) M.centang(ctx, 1760, y + 52, 50, C.gr, clamp((l - t0) / 0.4)); else M.silang(ctx, 1760, y + 52, 36, C.re, clamp((l - t0) / 0.4)); ctx.restore(); });
    if (l > tTan) L.stempel(ctx, "TANPA\nDAFTAR TUNGGU", 1500, 770, C.gr, clamp((l - tTan) / 0.4), { size: 40, rot: 0.06 });
  };

  S.b0_3 = function (ctx, b, l, t) {
    const tEm = L.at(b, "email"), tKal = L.at(b, "kalender"), tObr = L.at(b, "obrolan kerjamu"), tJam = L.at(b, "setiap beberapa jam");
    L.latar(ctx, t);
    M.cloud(ctx, 760, 150, 400, 340, t, { a: L.pop(l, 0.1).a, label: "Duet" });
    const src = [[tEm, 300, 700, "email", C.or], [tKal, 960, 760, "kalender", C.ye], [tObr, 1620, 700, "obrolan", C.cy]];
    src.forEach(([t0, x, y, s, col], i) => { const q = L.pop(l, t0 - 0.15); if (q.a <= 0) return;
      L.panel(ctx, x - 170, y - 110, 340, 200, { title: s, col, a: q.a, sp: q.sp });
      ctx.save(); ctx.globalAlpha *= q.a;
      if (i === 0) M.amplop(ctx, x, y + 30, 120);
      if (i === 1) { ctx.fillStyle = C.paper2; L.rr(ctx, x - 60, y - 20, 120, 100, 8); ctx.fill(); ctx.fillStyle = C.re; ctx.fillRect(x - 60, y - 20, 120, 24); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { ctx.fillStyle = "#9F9D96"; ctx.fillRect(x - 48 + c * 27, y + 14 + r * 20, 16, 12); } }
      if (i === 2) { [[-40, 0, C.p3], [30, 46, D.hexA(C.cy, 0.5)]].forEach(([dx, dy, cc]) => { ctx.fillStyle = cc; L.rr(ctx, x - 70 + dx, y - 16 + dy, 120, 40, 14); ctx.fill(); }); }
      const k = ramp(l, t0 + 0.2, 0.7); L.panah(ctx, x, y - 120, lerp(x, 960, 0.8), lerp(y - 120, 500, 0.8), col, k, { putus: true, lw: 4 });
      ctx.restore(); });
    const qj = L.pop(l, tJam - 0.1); if (qj.a > 0) { ctx.save(); ctx.globalAlpha *= qj.a;
      ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(1480, 290, 70, 0, Math.PI * 2); ctx.stroke(); const an = t * 4;
      ctx.beginPath(); ctx.moveTo(1480, 290); ctx.lineTo(1480 + Math.cos(an) * 52, 290 + Math.sin(an) * 52); ctx.stroke(); ctx.beginPath(); ctx.moveTo(1480, 290); ctx.lineTo(1480 + Math.cos(an / 12) * 34, 290 + Math.sin(an / 12) * 34); ctx.stroke();
      L.t(ctx, "tiap beberapa jam", 1480, 420, 40, { weight: 800, color: C.ink, align: "center" }); ctx.restore(); }
  };

  S.b0_4 = function (ctx, b, l, t) {
    const tSal = L.at(b, "salah satu email"), tPen = L.at(b, "penipu"), tBuk = L.at(b, "bukan pesan"), tPer = L.at(b, "perintah untuk AI");
    L.latar(ctx, t);
    // arus amplop
    const pos = (i) => { const sp = 150; const x = ((t * sp + i * 260) % 2200) - 200; return [x, 260 + (i % 3) * 120 + Math.sin(t + i) * 10]; };
    for (let i = 0; i < 9; i++) { const [x, y] = pos(i); M.amplop(ctx, x, y, 130, { a: 0.65 }); }
    const pj = L.pop(l, tSal - 0.1);
    if (pj.a > 0) { const x = lerp(1800, 960, eio(ramp(l, tSal, 1.2))), y = 470;
      M.amplop(ctx, x, y, 260, { jahat: l > tPen, glow: l > tPen, a: pj.a, sc: lerp(0.8, 1, pj.sp) });
      if (l > tBuk) { const u = ramp(l, tBuk, 0.6); L.panel(ctx, 560, 640, 800, 210, { num: "?", title: "isi tersembunyi", col: C.re, a: u, act: l > tPer });
        ctx.save(); ctx.globalAlpha *= u; for (let r = 0; r < 2; r++) { ctx.fillStyle = "#6F6E69"; ctx.fillRect(600, 740 + r * 40, r ? 420 : 640, 20); }
        L.gembok(ctx, 1280, 750, 70, 0, C.or, { goyang: l > tPer && l < tPer + 0.6 ? l : 0 }); ctx.restore(); }
      if (l > tPer) { const q = L.pop(l, tPer); ctx.save(); ctx.globalAlpha *= q.a; L.t(ctx, "?", 1250, 400, 180, { weight: 800, color: C.re, align: "center" }); L.t(ctx, "untuk AI, bukan untukmu", 960, 230, 52, { weight: 800, color: C.re, align: "center" }); ctx.restore(); }
    }
  };

  S.b0_5 = function (ctx, b, l, t) {
    const t1 = L.at(b, "cara kerja"), t2 = L.at(b, "berapa biaya"), t3 = L.at(b, "siapa saja"), t4 = L.at(b, "email jahat itu");
    L.latar(ctx, t);
    L.judul(ctx, "Kita bedah empat hal", l, 0.1, { y: 220, size: 64 });
    const it = [[t1, "01", "Di balik layar", C.bl], [t2, "02", "Biaya", C.ye], [t3, "03", "Pesaing", C.cy], [t4, "04", "Email jahat", C.re]];
    it.forEach(([t0, n, s, col], i) => { const p = L.pop(l, t0 - 0.15); if (p.a <= 0) return; const x = 110 + i * 435, y = 320;
      L.panel(ctx, x, y, 395, 480, { num: n, title: i === 3 ? "terkunci" : "bagian " + (i + 1), col, a: p.a, sp: p.sp, act: i === 3 && l > t4 + 0.4 });
      ctx.save(); ctx.globalAlpha *= p.a; L.para(ctx, s, x + 30, y + 170, 50, 340, { weight: 800, color: C.ink, sans: true });
      if (i === 3) { M.amplop(ctx, x + 130, y + 360, 120, { jahat: true }); L.gembok(ctx, x + 290, y + 340, 90, 0, C.or, { goyang: l > t4 + 0.5 && l < t4 + 1.1 ? l : 0 }); }
      if (i === 0) M.cloud(ctx, x + 70, y + 250, 250, 200, t, { label: false });
      if (i === 1) L.t(ctx, "Rp", x + 197, y + 400, 110, { weight: 800, color: C.ye, align: "center" });
      if (i === 2) [0, 1, 2].forEach(k => M.tokoh(ctx, x + 110 + k * 90, y + 440, 150, [C.cy, C.pu, C.ma][k]));
      ctx.restore(); });
  };

  M.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
