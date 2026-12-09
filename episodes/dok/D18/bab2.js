/* D18 bab 2 — penyakit para kolektor: collector's fallacy (Tietze 2014), tanda-tandanya, AI mempercepat menimbun,
   preprint MIT Media Lab 2025 (dengan peringatan "masih diperdebatkan"). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d18, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  S.b2_1 = function (ctx, b, l, t) {
    const tKen = L.at(b, "kita kenali"), tKeb = L.at(b, "satu kebiasaan"), tKam = L.at(b, "termasuk mungkin kamu");
    L.latar(ctx, t);
    const p = L.pop(l, 0.1);
    L.panel(ctx, 360, 240, 1200, 540, { num: "DX", title: "DIAGNOSIS", right: "kebiasaan", col: C.ma, a: p.a, sp: p.sp, act: l > tKam });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      L.ketik(ctx, "> nama kebiasaan: ________", 420, 440, 46, ramp(l, tKeb - 0.3, 1.2), t, { weight: 700, color: C.ink });
      L.ketik(ctx, "> siapa yang punya: hampir semua orang", 420, 540, 40, ramp(l, tKeb + 0.8, 1.4), t, { weight: 600, color: C.ink2, kursor: l < tKam });
      if (l > tKam) L.ketik(ctx, "> termasuk kamu?", 420, 640, 40, ramp(l, tKam, 0.8), t, { weight: 800, color: C.ma }); ctx.restore(); }
  };

  S.b2_2 = function (ctx, b, l, t) {
    const tTie = L.at(b, "Christian Tietze"), tSit = L.at(b, "zettelkasten dot de"), tCol = L.at(b, "collector's fallacy"), tArt = L.at(b, "Artinya"), tKum = L.at(b, "mengumpulkan");
    L.latar(ctx, t);
    const pp = L.pop(l, tTie - 0.2);
    L.profil(ctx, 110, 160, 900, "Christian Tietze", "salah satu pendiri zettelkasten.de", "CT", C.ma, { a: pp.a, sp: pp.sp, h: 200 });
    if (l > tSit - 0.2) L.pil(ctx, "20 Januari 2014", 1100, 270, 36, C.ma, { a: ramp(l, tSit - 0.2, 0.3) });
    const pc = L.pop(l, tCol - 0.1);
    if (pc.a > 0) { L.panel(ctx, 110, 420, 1700, 400, { num: "!", title: "nama kebiasaan", col: C.ma, a: pc.a, sp: pc.sp, act: true });
      ctx.save(); ctx.globalAlpha *= pc.a; L.t(ctx, "collector's fallacy", 960, 610, 104, { weight: 800, color: C.ma, align: "center" });
      if (l > tArt) L.t(ctx, "merasa sudah belajar karena sudah mengumpulkan", 960, 720, 44, { weight: 700, color: C.ink, align: "center", sans: true, a: ramp(l, tArt, 0.5) }); ctx.restore(); }
    L.sumber(ctx, "zettelkasten.de/posts/collectors-fallacy", ramp(l, tTie, 0.4));
  };

  S.b2_3 = function (ctx, b, l, t) {
    const tTah = L.at(b, "tahu tentang sesuatu"), tMen = L.at(b, "Menyimpan sebuah artikel"), tAda = L.at(b, "artikel itu ada"), tBel = L.at(b, "belum membuat");
    L.latar(ctx, t);
    const p = L.pop(l, tTah - 0.3);
    const h = L.kutip(ctx, 210, 170, 1500, "To know about something isn't the same as knowing something.", "Tahu tentang sesuatu tidak sama dengan mengetahui sesuatu.", "Christian Tietze, 2014", { a: p.a, sp: p.sp, col: C.ma, size: 52 });
    const pa = L.pop(l, tMen - 0.1);
    if (pa.a > 0) { const y = 230 + h; ctx.save(); ctx.globalAlpha *= pa.a;
      L.berkas(ctx, 300, y + 60, "artikel-keren.pdf", C.re, { size: 40 });
      L.pil(ctx, "✓ tersimpan", 1000, y + 60, 34, C.gr, { isi: true, a: ramp(l, tAda - 0.4, 0.3) });
      L.pil(ctx, "✗ dipahami", 1330, y + 60, 34, C.re, { isi: true, a: ramp(l, tBel, 0.3) }); ctx.restore(); }
  };

  S.b2_4 = function (ctx, b, l, t) {
    const items = [["Bookmark", 312, C.bl], ["highlight", 1740, C.ye], ["folder download", 96, C.re], ["web clipper", 208, C.cy]];
    const ts = items.map(it => L.at(b, it[0]));
    const lbl = ["bookmark", "highlight", "PDF diunduh", "halaman diklip"], tTid = L.at(b, "tidak pernah dibaca lagi");
    L.latar(ctx, t);
    L.judul(ctx, "Tanda-tanda kolektor", l, 0.05, { y: 210, size: 56 });
    items.forEach(([s, n, col], i) => { const p = L.pop(l, ts[i] - 0.2); if (p.a <= 0) return; const x = 110 + i * 432;
      L.panel(ctx, x, 290, 396, 460, { num: "0" + (i + 1), title: lbl[i], col, a: p.a, sp: p.sp });
      ctx.save(); ctx.globalAlpha *= p.a; L.t(ctx, L.fmt(Math.round(n * eio(ramp(l, ts[i], 1.0)))), x + 198, 520, 96, { weight: 800, color: col, align: "center" });
      const d = ramp(l, tTid - 0.2 + i * 0.15, 0.3); if (d > 0) { L.t(ctx, "dibaca ulang", x + 198, 640, 30, { weight: 600, color: C.ink3, align: "center", a: d }); L.t(ctx, "0", x + 198, 715, 60, { weight: 800, color: C.re, align: "center", a: d }); }
      ctx.restore(); });
  };

  S.b2_5 = function (ctx, b, l, t) {
    const tAI = L.at(b, "AI membuat"), tSat = L.at(b, "Dalam satu menit"), tSep = L.at(b, "sepuluh video"), tSal = L.at(b, "menyalin hasilnya"), tRap = L.at(b, "terlihat rapi"), tTid = L.at(b, "tidak ada satu kalimat");
    L.latar(ctx, t);
    const pv = L.pop(l, tSep - 0.3);
    // sepuluh kartu video -> corong AI -> sepuluh catatan
    const flow = ramp(l, tSep + 0.3, Math.max(1, tSal - tSep));
    for (let i = 0; i < 10; i++) { const u = clamp(flow * 1.6 - i * 0.08); const x0 = 180 + (i % 2) * 150, y0 = 230 + Math.floor(i / 2) * 120;
      if (pv.a > 0 && u < 1) { ctx.save(); ctx.globalAlpha *= pv.a * (1 - u); const x = lerp(x0, 900, eio(u)), y = lerp(y0, 520, eio(u));
        ctx.fillStyle = C.p2; L.rr(ctx, x, y, 130, 90, 6); ctx.fill(); ctx.strokeStyle = C.re; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = C.re; ctx.beginPath(); ctx.moveTo(x + 55, y + 28); ctx.lineTo(x + 55, y + 62); ctx.lineTo(x + 84, y + 45); ctx.closePath(); ctx.fill(); ctx.restore(); } }
    const pa = L.pop(l, tAI - 0.2);
    if (pa.a > 0) { L.panel(ctx, 820, 400, 280, 260, { num: "AI", title: "rangkum", col: C.pu, a: pa.a, sp: pa.sp, act: flow > 0 && flow < 1 }); L.agen(ctx, 960, 630, 140, t, { a: pa.a }); }
    if (l > tSat - 0.2) L.pil(ctx, "⏱ 1 menit", 960, 340, 34, C.ye, { align: "center", a: ramp(l, tSat - 0.2, 0.3) });
    const pn = L.pop(l, tSal - 0.2);
    if (pn.a > 0) { L.panel(ctx, 1200, 180, 610, 640, { num: "V", title: "vault/", right: "+10 catatan", col: C.or, a: pn.a, sp: pn.sp });
      for (let i = 0; i < 10; i++) { const u = ramp(l, tSal + i * 0.12, 0.3); L.kartu(ctx, 1360 + (i % 2) * 290, 300 + Math.floor(i / 2) * 104, 260, 86, { a: u * pn.a, judul: "Ringkasan " + (i + 1), js: 22, baris: 1, tepi: l > tRap ? C.gr : null }); } }
    if (l > tTid - 0.1) L.stempel(ctx, "ditulis sendiri:\n0 kalimat", 1505, 880, C.re, clamp((l - tTid + 0.1) / 0.4), { size: 40 });
  };

  S.b2_6 = function (ctx, b, l, t) {
    const tMIT = L.at(b, "MIT Media Lab"), tTah = L.at(b, "dua ribu dua puluh lima"), tPes = L.at(b, "Peserta yang menulis"), tKes = L.at(b, "kesulitan mengutip");
    L.latar(ctx, t);
    const pp = L.pop(l, tMIT - 0.3);
    L.panel(ctx, 110, 160, 1700, 660, { num: "PRE", title: "penelitian awal (preprint)", right: "MIT Media Lab, 2025", col: C.bl, a: pp.a, sp: pp.sp });
    const grp = [["dengan ChatGPT", C.pu], ["dengan mesin pencari", C.cy], ["tanpa alat", C.gr]];
    grp.forEach(([s, col], i) => { const u = ramp(l, tPes - 0.3 + i * 0.25, 0.4); if (u <= 0) return; const x = 190 + i * 540;
      ctx.save(); ctx.globalAlpha *= u * pp.a; ctx.fillStyle = C.p2; L.rr(ctx, x, 300, 480, 420, 8); ctx.fill(); ctx.strokeStyle = (i === 0 && l > tKes) ? C.re : C.ln; ctx.lineWidth = (i === 0 && l > tKes) ? 4 : 2; ctx.stroke();
      L.orang(ctx, x + 240, 560, 180, col); L.t(ctx, s, x + 240, 620, 32, { weight: 700, color: C.ink, align: "center" });
      L.t(ctx, "menulis esai", x + 240, 670, 26, { weight: 500, color: C.ink3, align: "center" });
      if (i === 0 && l > tKes) { L.t(ctx, "“Tadi aku menulis apa, ya?”", x + 240, 360, 28, { weight: 700, color: C.re, align: "center", sans: true }); L.t(ctx, "?", x + 380, 470, 80, { weight: 800, color: C.re, align: "center" }); }
      ctx.restore(); });
    L.sumber(ctx, "arxiv.org/abs/2506.08872 (Kosmyna dkk., 2025)", ramp(l, tMIT, 0.4));
  };

  S.b2_7 = function (ctx, b, l, t) {
    const tKec = L.at(b, "masih kecil"), tDip = L.at(b, "diperdebatkan"), tPes = L.at(b, "pesannya cocok"), tOla = L.at(b, "tidak kita olah sendiri"), tMen = L.at(b, "menempel di kepala");
    L.latar(ctx, t);
    ctx.save(); ctx.globalAlpha *= 0.35; L.panel(ctx, 110, 160, 1700, 660, { num: "PRE", title: "penelitian awal (preprint)", right: "MIT Media Lab, 2025", col: C.bl }); ctx.restore();
    if (l > tKec - 0.2) L.pil(ctx, "54 peserta", 560, 330, 44, C.ye, { align: "center", a: ramp(l, tKec - 0.2, 0.3) });
    if (l > tDip - 0.2) L.stempel(ctx, "MASIH\nDIPERDEBATKAN", 1360, 340, C.ye, clamp((l - tDip + 0.2) / 0.4), { size: 46 });
    const pq = L.pop(l, tOla - 0.4);
    if (pq.a > 0) { ctx.save(); ctx.globalAlpha *= pq.a; ctx.fillStyle = "rgba(16,15,15,0.95)"; L.rr(ctx, 210, 520, 1500, 230, 8); ctx.fill(); ctx.strokeStyle = C.or; ctx.lineWidth = 3; ctx.stroke();
      L.t(ctx, "Yang tidak kita olah sendiri,", 960, 615, 58, { weight: 800, color: C.ink, align: "center", sans: true });
      L.t(ctx, "biasanya tidak menempel di kepala.", 960, 695, 58, { weight: 800, color: C.or, align: "center", sans: true, a: ramp(l, tMen - 0.6, 0.4) }); ctx.restore(); }
  };

  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
