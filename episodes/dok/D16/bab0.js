/* D16 bab 0 — pembuka: vault CEO gratis + saran "serahkan ke AI", paragraf terkunci di halaman /vault, catatan murid yang
   berserakan, tiga hal yang dibedah (nomor 3 bergembok). Tidak membocorkan isi paragraf. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  // kiriman media sosial generik (diketik ulang, tanpa logo)
  L.kiriman = function (ctx, x, y, w, l, t0, o = {}) {
    const p = L.pop(l, t0); if (p.a <= 0) return; const h = o.h || 330;
    L.panel(ctx, x, y, w, h, { num: "X", title: o.title || "kiriman di media sosial", col: C.bl, a: p.a, sp: p.sp, act: o.act });
    ctx.save(); ctx.globalAlpha *= p.a;
    ctx.fillStyle = D.hexA(C.bl, 0.25); ctx.beginPath(); ctx.arc(x + 58, y + 130, 30, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = C.ink3; ctx.fillRect(x + 104, y + 112, 200, 14); ctx.fillRect(x + 104, y + 136, 130, 10);
    (o.baris || []).forEach((s, i) => L.t(ctx, s[0], x + 34, y + 205 + i * 50, 36, { weight: s[1] ? 800 : 600, color: s[1] || C.ink, fit: w - 68 }));
    ctx.restore();
  };

  S.b0_1 = function (ctx, b, l, t) {
    const tGr = L.at(b, "gratis"), tMed = L.at(b, "media sosial"), tSer = L.at(b, "serahkan"), tSb = L.at(b, "second brain");
    L.latar(ctx, t);
    const pa = L.pop(l, 0.1);
    L.panel(ctx, 110, 150, 1040, 700, { num: "01", title: "VAULT SANG CEO", right: "template", col: C.or, a: pa.a, sp: pa.sp });
    L.graf(ctx, [120, 230, 1020, 610], t, { u: eio(clamp(l / Math.max(1, tGr + 0.4))), a: pa.a });
    if (l > tGr) L.stempel(ctx, "GRATIS", 940, 300, C.gr, clamp((l - tGr) / 0.4), { size: 50 });
    L.kiriman(ctx, 1210, 150, 600, l, tMed - 0.2, { baris: [["7 repo gratis dari CEO", 0], ["mulai dari vault-nya,", 0], ["lalu serahkan ke agen AI", C.or]], act: l > tSer });
    const pr = L.pop(l, tSer - 0.1);
    if (pr.a > 0) { L.panel(ctx, 1210, 530, 600, 320, { num: "AG", title: "agen AI", col: C.pu, a: pr.a, sp: pr.sp, act: true });
      L.agen(ctx, 1360, 800, 170, t, { a: pr.a }); ctx.save(); ctx.globalAlpha *= pr.a;
      L.panah(ctx, 1250, 700, 1120, 600, C.pu, ramp(l, tSer, 0.6), { putus: true });
      ctx.restore();
      const ps = L.pop(l, tSb - 0.1); if (ps.a > 0) { ctx.save(); ctx.globalAlpha *= ps.a; L.t(ctx, "second brain", 1660, 700, 40, { weight: 800, color: C.pu, align: "center" });
        L.t(ctx, "= otak kedua", 1660, 750, 34, { weight: 600, color: C.ink2, align: "center" }); ctx.restore(); } }
  };

  S.b0_2 = function (ctx, b, l, t) {
    const tHal = L.at(b, "di halaman"), tPar = L.at(b, "satu paragraf"), tTid = L.at(b, "tidak ikut");
    L.latar(ctx, t);
    const p = L.pop(l, 0.05);
    L.halaman(ctx, 360, 150, 1200, 700, t, { a: p.a, sp: p.sp, gulir: 0, goyang: l > tPar && l < tPar + 0.5 ? l - tPar : 0 });
    if (l > tTid - 0.1) L.stempel(ctx, "TIDAK IKUT\nDIKUTIP", 1560, 520, C.re, clamp((l - tTid + 0.1) / 0.4), { size: 40, rot: 0.06 });
  };

  S.b0_3 = function (ctx, b, l, t) {
    const tCat = L.at(b, "Catatan kuliah"), tPkl = L.at(b, "materi"), tKod = L.at(b, "berbagai potongan"), tLup = L.at(b, "sudah kamu lupa"), tMas = L.at(b, "masalah ini");
    L.latar(ctx, t);
    const pq = L.pop(l, tMas - 0.4); if (pq.a > 0 && l < tCat + 0.2) L.t(ctx, "catatanmu ada di mana saja?", 960, 520, 64, { weight: 800, color: C.ink, align: "center", a: pq.a * (1 - ramp(l, tCat - 0.3, 0.4)) });
    const lup = ramp(l, tLup - 0.2, 0.8); const jit = (i) => lup * Math.sin(t * 7 + i * 2) * 10;
    const panels = [[tCat, "BUKU", "catatan kuliah", C.ye, 110], [tPkl, "GRUP", "grup kelas", C.gr, 680], [tKod, "FOLDER", "kode program", C.bl, 1250]];
    panels.forEach(([t0, num, ttl, col, x], i) => { const p = L.pop(l, t0 - 0.2); if (p.a <= 0) return; const y = 200 + lup * [40, -30, 20][i];
      ctx.save(); ctx.translate(jit(i), jit(i + 3)); ctx.rotate(lup * [-0.04, 0.03, -0.025][i] * 0.6);
      L.panel(ctx, x, y, 560, 560, { num, title: ttl, col, a: p.a, sp: p.sp });
      ctx.globalAlpha *= p.a;
      if (i === 0) { for (let k = 0; k < 8; k++) { ctx.strokeStyle = D.hexA(C.bl, 0.35); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + 40, y + 140 + k * 50); ctx.lineTo(x + 520, y + 140 + k * 50); ctx.stroke(); }
        ["Basis Data — 2 Des", "normalisasi: 1NF, 2NF ...", "tugas: ERD kantin", "ingat: kunci primer"].forEach((s, k) => L.t(ctx, s, x + 48, y + 130 + k * 100, 34, { weight: 600, color: C.ink2, sans: true })); }
      if (i === 1) { [["Pak Budi", "modul PKL minggu 3", 0], ["kamu", "link-nya mana ya?", 1], ["Rina", "sudah di atas, scroll", 0], ["kamu", "yang mana? 😅", 1]].forEach(([n, s, me], k) => {
          const bw = 400, bx = me ? x + 130 : x + 30, by = y + 110 + k * 108; ctx.fillStyle = me ? D.hexA(C.gr, 0.3) : C.p2; L.rr(ctx, bx, by, bw, 86, 12); ctx.fill();
          L.t(ctx, n, bx + 18, by + 32, 24, { weight: 700, color: me ? C.gr : C.ye }); L.t(ctx, s, bx + 18, by + 70, 32, { weight: 600, color: C.ink, sans: true, fit: bw - 36 }); }); }
      if (i === 2) { [["baru (2) final FIX/", 1], ["tugas_rev3.py", 0], ["coba.js", 0], ["coba2.js", 0], ["untitled-1.html", 0]].forEach(([s, f], k) => L.berkas(ctx, x + 40, y + 150 + k * 82, s, f ? C.ye : C.bl, { folder: !!f, size: 34 })); }
      ctx.restore(); });
    if (lup > 0) { ctx.save(); ctx.globalAlpha *= lup; [[600, 230], [1190, 260], [1760, 230]].forEach(([x, y], i) => L.t(ctx, "?", x, y + Math.sin(t * 4 + i) * 8, 90, { weight: 800, color: C.re, align: "center" })); ctx.restore(); }
  };

  S.b0_4 = function (ctx, b, l, t) {
    const tTig = L.at(b, "tiga hal"), t1 = L.at(b, "apa yang sebenarnya"), t2 = L.at(b, "bagaimana AI"), t3 = L.at(b, "dan apa isi");
    L.latar(ctx, t);
    L.judul(ctx, "Kita bedah tiga hal", l, tTig - 0.3, { y: 230, size: 64 });
    const it = [[t1, "01", "Apa yang sebenarnya dibagikan?", C.or], [t2, "02", "Bagaimana AI membaca dan menulis catatanmu?", C.pu], [t3, "03", "Apa isi paragraf yang dilewatkan?", C.ye]];
    it.forEach(([t0, n, s, col], i) => { const p = L.pop(l, t0 - 0.15); if (p.a <= 0) return; const x = 110 + i * 580, y = 330;
      L.panel(ctx, x, y, 540, 480, { num: n, title: i === 2 ? "terkunci" : "bagian " + (i + 1), col, a: p.a, sp: p.sp, act: i === 2 && l > t3 + 0.4 });
      ctx.save(); ctx.globalAlpha *= p.a; L.para(ctx, s, x + 34, y + 160, 44, 470, { weight: 800, color: C.ink, sans: true });
      if (i === 2) L.gembok(ctx, x + 270, y + 380, 96, 0, C.or, { goyang: l > t3 + 0.5 && l < t3 + 1.1 ? l : 0 }); ctx.restore(); });
  };

  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
