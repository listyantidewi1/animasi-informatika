/* D16 bab 2 — Vault itu hanya folder: penjelajah berkas, Markdown (# judul, [[tautan]]), file over app, agen membaca folder
   teks seperti membaca kode, VAULT = REPOSITORI (diingat untuk bab 5). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  const MD = ["2026-11-02 Basis Data.md", "2026-12-01 Rapat PKL.md", "Proyek SiAntre.md", "Daftar error.md", "Ide skripsi.md"];

  S.b2_1 = function (ctx, b, l, t) {
    const tVau = L.at(b, "apa itu vault"), tFol = L.at(b, "folder biasa"), tTek = L.at(b, "berkas teks");
    L.latar(ctx, t);
    const f = 1 - ramp(l, tFol - 0.3, 0.4);
    if (f > 0) { const p = L.pop(l, tVau - 0.3); ctx.save(); ctx.globalAlpha *= f * p.a; L.panel(ctx, 660, 300, 600, 420, { num: "?", title: "vault", col: C.or, act: true });
      L.gembok(ctx, 960, 520, 140, 0, C.or); L.t(ctx, "brankas?", 960, 680, 44, { weight: 800, color: C.ink2, align: "center" }); ctx.restore(); }
    const p2 = L.pop(l, tFol - 0.3);
    L.panel(ctx, 360, 160, 1200, 680, { num: "01", title: "catatan-kuliah/", right: "hanya folder", col: C.ye, a: p2.a, sp: p2.sp });
    if (p2.a > 0) { ctx.save(); ctx.globalAlpha *= p2.a;
      MD.forEach((s, i) => L.berkas(ctx, 420, 320 + i * 96, s, C.bl, { size: 40, a: ramp(l, tFol + i * 0.15, 0.3) }));
      if (l > tTek - 0.2) MD.forEach((s, i) => L.pil(ctx, ".md = teks", 1510, 322 + i * 96, 28, C.cy, { align: "right", a: ramp(l, tTek - 0.2 + i * 0.1, 0.3) }));
      ctx.restore(); }
  };

  S.b2_2 = function (ctx, b, l, t) {
    const tMd = L.at(b, "berkas Markdown"), tTan = L.at(b, "Tanda pagar"), tKur = L.at(b, "dua kurung siku"), tTau = L.at(b, "menautkan");
    L.latar(ctx, t);
    const p = L.pop(l, 0.05);
    L.panel(ctx, 110, 150, 980, 700, { num: "MD", title: "2026-12-01 Rapat PKL.md", col: C.cy, a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      const y0 = 290;
      L.ketik(ctx, "# Rapat PKL", 150, y0, 52, ramp(l, tTan, 0.8), t, { weight: 800, color: C.or });
      if (l > tTan + 0.2) { L.t(ctx, "#", 150, y0, 52, { weight: 800, color: C.paper }); }
      L.t(ctx, "Pembimbing minta login dibenahi.", 150, y0 + 100, 40, { weight: 500, color: C.ink2, a: ramp(l, tTan + 0.8, 0.4) });
      const s = "Lihat [[Proyek SiAntre]]"; L.ketik(ctx, s, 150, y0 + 190, 44, ramp(l, tKur - 0.3, 1.0), t, { weight: 700, color: C.ink });
      if (l > tKur + 0.6) { ctx.font = `700 44px ${L.MONO}`; const x0 = 150 + ctx.measureText("Lihat ").width, w = ctx.measureText("[[Proyek SiAntre]]").width;
        ctx.fillStyle = D.hexA(C.pu, 0.25); ctx.fillRect(x0 - 6, y0 + 150, w + 12, 56); L.t(ctx, "[[Proyek SiAntre]]", x0, y0 + 190, 44, { weight: 700, color: C.pu }); }
      L.pil(ctx, "#  = judul", 150, y0 + 330, 34, C.or, { a: ramp(l, tTan + 0.4, 0.4) }); L.pil(ctx, "[[ ]] = tautan", 520, y0 + 330, 34, C.pu, { a: ramp(l, tKur + 0.6, 0.4) });
      L.t(ctx, "teks biasa dengan tanda sederhana", 150, 800, 34, { weight: 600, color: C.ink3, a: ramp(l, tMd, 0.5) });
      ctx.restore(); }
    // dua kartu dan benang
    const pk = L.pop(l, tKur);
    if (pk.a > 0) { const u = ramp(l, tTau - 0.2, 0.8);
      L.kartu(ctx, 1320, 330, 380, 200, { judul: "Rapat PKL", a: pk.a, tepi: C.cy });
      L.kartu(ctx, 1560, 700, 380, 200, { judul: "Proyek SiAntre", a: pk.a * ramp(l, tKur + 0.4, 0.4), tepi: C.pu });
      if (u > 0) { ctx.save(); ctx.strokeStyle = C.pu; ctx.lineWidth = 5; ctx.shadowColor = C.pu; ctx.shadowBlur = 14; ctx.beginPath(); ctx.moveTo(1380, 430); ctx.lineTo(lerp(1380, 1500, u), lerp(430, 600, u)); ctx.stroke(); ctx.restore(); } }
  };

  S.b2_3 = function (ctx, b, l, t) {
    const tFil = L.at(b, "file over app"), tArt = L.at(b, "lebih penting"), tHil = L.at(b, "Obsidian hilang"), tNot = L.at(b, "Notepad");
    L.latar(ctx, t);
    const pf = L.pop(l, tFil - 0.2); if (pf.a > 0) { ctx.save(); ctx.globalAlpha *= pf.a; L.t(ctx, "FILE", 640, 300, 110, { weight: 800, color: C.cy, align: "center" }); L.t(ctx, ">", 960, 300, 110, { weight: 800, color: C.ink3, align: "center" });
      L.t(ctx, "APP", 1280, 300, 110, { weight: 800, color: C.ink3, align: "center" }); L.t(ctx, "file over app", 960, 370, 38, { weight: 600, color: C.ink2, align: "center" }); ctx.restore(); }
    const ua = L.pop(l, tArt - 0.4), hil = ramp(l, tHil, 0.9);
    if (ua.a > 0) { ctx.save(); ctx.globalAlpha *= ua.a * (1 - hil * 0.85); ctx.translate(0, hil * 30); L.jendela(ctx, 200, 440, 640, 380, "Aplikasi Catatan", {}); L.graf(ctx, [210, 490, 620, 320], t, { n: 10, label: false, seed: 8 });
      ctx.restore(); if (hil > 0.3) L.t(ctx, "aplikasinya hilang", 520, 860, 36, { weight: 700, color: C.re, align: "center", a: hil }); }
    const pn = L.pop(l, tNot - 0.6);
    if (pn.a > 0 || ua.a > 0) { const a = Math.max(ua.a, pn.a); L.jendela(ctx, 1000, 440, 720, 380, l > tNot - 0.6 ? "Notepad · Rapat PKL.md" : "Rapat PKL.md", { a, isi: l > tNot - 0.6 ? C.paper2 : C.p1 });
      ctx.save(); ctx.globalAlpha *= a; const ink = l > tNot - 0.6 ? C.bg : C.ink;
      ["# Rapat PKL", "Pembimbing minta login", "dibenahi.", "Lihat [[Proyek SiAntre]]"].forEach((s, i) => L.t(ctx, s, 1040, 550 + i * 60, 38, { weight: i ? 500 : 800, color: ink }));
      ctx.restore(); if (l > tNot) L.stempel(ctx, "TETAP TERBUKA", 1360, 400, C.gr, clamp((l - tNot) / 0.4), { size: 40 }); }
  };

  S.b2_4 = function (ctx, b, l, t) {
    const tSam = L.at(b, "Prinsip yang sama"), tAge = L.at(b, "Agen seperti"), tBac = L.at(b, "membaca dan menulis"), tKod = L.at(b, "dengan kode");
    L.latar(ctx, t);
    const pv = L.pop(l, 0.1), pk = L.pop(l, tKod - 0.8);
    L.panel(ctx, 110, 180, 600, 560, { num: "01", title: "vault/", col: C.ye, a: pv.a, sp: pv.sp });
    if (pv.a > 0) MD.slice(0, 4).forEach((s, i) => L.berkas(ctx, 150, 330 + i * 92, s.replace("2026-", ""), C.bl, { size: 34, a: pv.a, fit: 500 }));
    L.panel(ctx, 1210, 180, 600, 560, { num: "02", title: "proyek-kode/", col: C.cy, a: Math.max(pk.a, 0.25 * pv.a), sp: pk.sp });
    if (pk.a > 0) ["app.py", "routes.js", "models.py", "README.md"].forEach((s, i) => L.berkas(ctx, 1250, 330 + i * 92, s, C.cy, { size: 34, a: pk.a }));
    const pa = L.pop(l, tAge - 0.2);
    if (pa.a > 0) { L.agen(ctx, 960, 560, 220, t, { a: pa.a }); ctx.save(); ctx.globalAlpha *= pa.a;
      L.pil(ctx, "Claude Code", 960, 680, 34, C.pu, { align: "center" }); L.pil(ctx, "Codex", 960, 760, 34, C.pu, { align: "center" }); ctx.restore();
      const u = ramp(l, tBac - 0.2, 0.8); L.panah(ctx, 850, 420, 730, 420, C.pu, u, { putus: true }); L.panah(ctx, 1070, 420, 1190, 420, C.pu, ramp(l, tKod - 0.6, 0.8), { putus: true });
      L.t(ctx, "baca + tulis", 960, 300, 40, { weight: 800, color: C.pu, align: "center", a: u }); }
  };

  S.b2_5 = function (ctx, b, l, t) {
    const tTid = L.at(b, "tidak berbeda"), tRep = L.at(b, "repositori kode"), tIng = L.at(b, "Ingat kalimat");
    L.latar(ctx, t);
    const p = L.pop(l, 0.1);
    L.panel(ctx, 260, 220, 1400, 520, { num: "=", title: "dilihat dari mata agen", col: C.or, a: p.a, sp: p.sp, act: l > tRep });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      L.t(ctx, "VAULT", 620, 530, 120, { weight: 800, color: C.ye, align: "center" });
      L.t(ctx, "=", 960, 530, 120, { weight: 800, color: C.ink3, align: "center", a: ramp(l, tTid - 0.2, 0.4) });
      L.t(ctx, "REPOSITORI", 1330, 530, 110, { weight: 800, color: C.cy, align: "center", a: ramp(l, tRep - 0.3, 0.4), fit: 600 });
      L.t(ctx, "catatanmu", 620, 620, 38, { weight: 600, color: C.ink2, align: "center" }); L.t(ctx, "kode program", 1330, 620, 38, { weight: 600, color: C.ink2, align: "center", a: ramp(l, tRep, 0.4) });
      ctx.restore(); }
    L.pil(ctx, "INGAT INI", 960, 840, 44, C.ye, { align: "center", isi: true, a: ramp(l, tIng - 0.1, 0.4) });
  };

  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
