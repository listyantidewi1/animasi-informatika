/* D16 bab 3 — Membedah tujuh repo: tebakan (berapa yang berhubungan dengan AI?), template bukan isi catatan, aturan Ango,
   40 pertanyaan, empat repo tampilan, obsidian-skills (56,1 rb bintang, pindah ke akun resmi), ringkasan 1 dari 7. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, TAU = Math.PI * 2;
  const S = {};
  const POHON = [["Attachments/", 1], ["Categories/", 1, "x"], ["Clippings/", 1], ["Daily/", 1], ["Notes/", 1, "x"], ["References/", 1], ["Templates/", 1]];

  S.b3_1 = function (ctx, b, l, t) {
    const tBuk = L.at(b, "kita buka"), tTeb = L.at(b, "coba tebak"), tBer = L.at(b, "berapa yang");
    L.latar(ctx, t);
    L.REPO.forEach((r, i) => { const p = L.pop(l, tBuk - 0.2 + i * 0.1); if (p.a <= 0) return; const row = i < 4 ? 0 : 1, col = row ? i - 4 : i;
      const x = row ? 330 + col * 430 : 115 + col * 430, y = row ? 560 : 290;
      L.panel(ctx, x, y, 390, 230, { num: "0" + (i + 1), title: "repo", col: r[2], a: p.a, sp: p.sp });
      ctx.save(); ctx.globalAlpha *= p.a; L.t(ctx, "?", x + 195, y + 190, 96, { weight: 800, color: C.ln2, align: "center" }); ctx.restore(); });
    L.pikir(ctx, l, tTeb - 0.1, { y: 210, detik: 3, mulai: Math.max(0.5, D.speechEnd(b) - tTeb) });
    if (l > tBer) L.t(ctx, "berapa yang berhubungan dengan AI?", 960, 880, 44, { weight: 800, color: C.ye, align: "center", a: ramp(l, tBer, 0.4) });
  };

  function pohon(ctx, x, y, l, t, o = {}) {
    POHON.forEach(([s, f, x2], i) => { const a = (o.u == null ? 1 : clamp(o.u * 8 - i)) * (x2 && o.pudar ? 1 - o.pudar * 0.85 : 1); if (a <= 0.01) return;
      const blink = x2 && o.kedip ? 0.5 + 0.5 * Math.sin(t * 10) : 1;
      L.berkas(ctx, x, y + i * 70, s, x2 && o.kedip ? C.re : C.ye, { folder: true, size: 38, a: a * blink }); });
  }

  S.b3_2 = function (ctx, b, l, t) {
    const tRep = L.at(b, "Repo pertama"), tVau = L.at(b, "vault miliknya"), tTem = L.at(b, "menyebutnya template"), tIsi = L.at(b, "Isinya struktur"), tBuk = L.at(b, "bukan catatan");
    L.latar(ctx, t);
    const p = L.pop(l, 0.05);
    L.panel(ctx, 110, 150, 820, 700, { num: "01", title: "kepano-obsidian", right: "MIT · 6,8 rb", col: C.or, a: p.a, sp: p.sp, act: true });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; pohon(ctx, 160, 290, l, t, { u: ramp(l, tIsi - 0.3, 1.4) });
      L.berkas(ctx, 160, 800, "Readme.md", C.cy, { size: 34, a: ramp(l, tIsi + 0.6, 0.4) }); ctx.restore(); }
    const pc = L.pop(l, tVau - 0.2);
    L.panel(ctx, 990, 150, 820, 330, { num: "X", title: "cuitan menyebutnya", col: C.bl, a: pc.a, sp: pc.sp });
    if (pc.a > 0) L.t(ctx, "“vault miliknya”", 1040, 380, 56, { weight: 800, color: C.bl, a: pc.a });
    const pa = L.pop(l, tTem - 0.2);
    L.panel(ctx, 990, 520, 820, 330, { num: "SA", title: "halaman repo menyebutnya", col: C.gr, a: pa.a, sp: pa.sp, act: true });
    if (pa.a > 0) { L.t(ctx, "“vault template”", 1040, 690, 56, { weight: 800, color: C.gr, a: pa.a }); L.t(ctx, "struktur · template · contoh", 1040, 770, 34, { weight: 600, color: C.ink2, a: ramp(l, tIsi, 0.5) }); }
    if (l > tBuk - 0.2) L.stempel(ctx, "TEMPLATE,\nBUKAN ISI CATATAN", 1500, 500, C.ye, clamp((l - tBuk + 0.2) / 0.4), { size: 40 });
    L.sumber(ctx, "github.com/kepano/kepano-obsidian", ramp(l, tTem, 0.5));
  };

  S.b3_3 = function (ctx, b, l, t) {
    const tFol = L.at(b, "folder kategori"), tUnd = L.at(b, "versi unduhan"), tAsl = L.at(b, "Di vault aslinya");
    L.latar(ctx, t);
    L.panel(ctx, 110, 150, 820, 700, { num: "01", title: "versi unduhan", col: C.or });
    pohon(ctx, 160, 290, l, t, { kedip: l > tFol - 0.2 && l < tAsl, pudar: ramp(l, tAsl, 0.8) });
    const pv = L.pop(l, tAsl - 0.2);
    L.panel(ctx, 990, 150, 820, 700, { num: "★", title: "vault aslinya (ilustrasi)", col: C.gr, a: pv.a, sp: pv.sp, act: true });
    if (pv.a > 0) { ctx.save(); ctx.globalAlpha *= pv.a; const u = ramp(l, tAsl + 0.2, 1.2);
      ["2026-12-03 1415 ide.md", "Perfect Days.md", "Essay ide kecil.md", "Buku yang dibaca.md", "Kopi pagi.md"].forEach((s, i) => {
        const x = lerp(560, 1040, u), y = lerp(570 + (i % 2) * 70, 300 + i * 80, u); L.berkas(ctx, x, y, s, C.bl, { size: 34, a: clamp(u * 3 - i * 0.3), fit: 700 }); });
      L.t(ctx, "di akar vault, tanpa folder", 1040, 800, 36, { weight: 700, color: C.gr, a: ramp(l, tAsl + 1.2, 0.5) }); ctx.restore(); }
    if (l > tUnd) L.pil(ctx, "hanya supaya mudah dipahami", 520, 830, 32, C.re, { align: "center", a: ramp(l, tUnd, 0.4) * (1 - ramp(l, tAsl, 0.5)) });
    L.sumber(ctx, "stephango.com/vault", ramp(l, tFol, 0.5));
  };

  S.b3_4 = function (ctx, b, l, t) {
    const R = [["Hindari folder", "Hindari folder"], ["satu vault", "Satu vault saja"], ["tahun bulan tanggal", "Tanggal YYYY-MM-DD"], ["link sebanyak", "Link sebanyak mungkin"]];
    const tStr = L.at(b, "Strukturnya tumbuh");
    L.latar(ctx, t);
    const p = L.pop(l, 0.05);
    L.panel(ctx, 110, 150, 800, 700, { num: "≡", title: "aturan pribadi Ango", col: C.ye, a: p.a, sp: p.sp });
    R.forEach(([ph, s], i) => { const t0 = L.at(b, ph); const pp = L.pop(l, t0 - 0.15); if (pp.a <= 0) return; ctx.save(); ctx.globalAlpha *= pp.a;
      ctx.fillStyle = C.p2; L.rr(ctx, 150, 260 + i * 140, 720, 110, 6); ctx.fill(); L.t(ctx, String(i + 1), 190, 332 + i * 140, 44, { weight: 800, color: C.ye });
      L.t(ctx, s, 250, 332 + i * 140, 42, { weight: 700, color: C.ink, fit: 600 }); ctx.restore(); });
    const pg = L.pop(l, L.at(b, "link sebanyak") - 0.2);
    L.panel(ctx, 970, 150, 840, 700, { num: "01", title: "struktur tumbuh dari link", col: C.or, a: pg.a, sp: pg.sp, act: l > tStr });
    if (pg.a > 0) L.graf(ctx, [980, 230, 820, 610], t, { u: eio(clamp((l - L.at(b, "link sebanyak") + 0.2) / 3)), a: pg.a, ls: 24 });
    L.sumber(ctx, "stephango.com/vault", ramp(l, 0.5, 0.5));
  };

  S.b3_5 = function (ctx, b, l, t) {
    const tEmp = L.at(b, "empat puluh"), tTah = L.at(b, "setiap tahun"), tDek = L.at(b, "setiap dekade");
    L.latar(ctx, t);
    const p = L.pop(l, 0.05);
    L.panel(ctx, 260, 150, 1400, 700, { num: "02", title: "40-questions", right: "tahunan · dekade", col: C.re, a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; const n = Math.floor(40 * eio(clamp((l - tEmp + 0.6) / 2.2)));
      for (let i = 0; i < 40; i++) { const x = 320 + (i % 10) * 128, y = 270 + Math.floor(i / 10) * 108; const on = i < n;
        ctx.fillStyle = on ? (i < 20 ? C.re : C.or) : C.p2; L.rr(ctx, x, y, 110, 90, 6); ctx.fill(); L.t(ctx, String(i + 1), x + 55, y + 60, 36, { weight: 800, color: on ? C.bg : C.ln2, align: "center" }); }
      L.pil(ctx, "akhir tahun", 700, 790, 36, C.re, { align: "center", a: ramp(l, tTah - 0.1, 0.4), isi: l > tTah && l < tDek });
      L.pil(ctx, "akhir dekade", 1220, 790, 36, C.or, { align: "center", a: ramp(l, tDek - 0.1, 0.4), isi: l > tDek });
      ctx.restore(); }
  };

  S.b3_6 = function (ctx, b, l, t) {
    const P = [["tema Minimal", "03", "obsidian-minimal", C.bl], ["Flexoki", "04", "flexoki-obsidian", C.ye], ["Web Clipper", "05", "clipper-templates", C.cy], ["plugin untuk", "06", "obsidian-hider", C.ma]];
    L.latar(ctx, t);
    P.forEach(([ph, n, nm, col], i) => { const t0 = L.at(b, ph); const p = L.pop(l, t0 - 0.2); if (p.a <= 0) return; const x = 110 + (i % 2) * 860, y = 150 + Math.floor(i / 2) * 360;
      L.panel(ctx, x, y, 840, 330, { num: n, title: nm, col, a: p.a, sp: p.sp, act: l > t0 && l < t0 + 1.8 });
      ctx.save(); ctx.globalAlpha *= p.a; const u = ramp(l, t0, 1.2);
      if (i === 0) { ["lebar baris", "ukuran huruf", "kontras"].forEach((s, k) => { L.t(ctx, s, x + 30, y + 140 + k * 62, 30, { weight: 600, color: C.ink2 }); ctx.fillStyle = C.ln; ctx.fillRect(x + 300, y + 128 + k * 62, 480, 6);
          const v = [0.3, 0.75, 0.45][k] * u + 0.1; ctx.fillStyle = col; ctx.fillRect(x + 300, y + 128 + k * 62, 480 * v, 6); ctx.fillStyle = C.paper; ctx.beginPath(); ctx.arc(x + 300 + 480 * v, y + 131 + k * 62, 13, 0, TAU); ctx.fill(); }); }
      if (i === 1) { [C.re, C.or, C.ye, C.gr, C.cy, C.bl, C.pu, C.ma].forEach((c, k) => { const s = clamp(u * 8 - k); ctx.fillStyle = c; L.rr(ctx, x + 30 + k * 98, y + 110 + (1 - eout(s)) * 30, 86, 150, 6); ctx.globalAlpha *= 1; ctx.fill(); });
        L.t(ctx, "warna bernuansa tinta", x + 30, y + 305, 30, { weight: 600, color: C.ink2 }); }
      if (i === 2) { ["artikel", "resep", "video"].forEach((s, k) => { ctx.fillStyle = C.p2; L.rr(ctx, x + 30, y + 100 + k * 70, 300, 56, 6); ctx.fill(); L.t(ctx, s, x + 50, y + 138 + k * 70, 30, { weight: 700, color: col }); });
        L.panah(ctx, x + 350, y + 200, x + 450, y + 200, col, u); ctx.fillStyle = C.p2; L.rr(ctx, x + 470, y + 100, 340, 200, 6); ctx.fill();
        ["judul:", "sumber:", "tanggal:"].forEach((s, k) => L.t(ctx, s, x + 495, y + 150 + k * 52, 30, { weight: 700, color: C.ink2, a: clamp(u * 3 - k) })); }
      if (i === 3) { ["sembunyikan tooltip", "sembunyikan status bar", "sembunyikan judul"].forEach((s, k) => { L.sakelar(ctx, x + 30, y + 100 + k * 72, false, col, { k: clamp(u * 3 - k) }); L.t(ctx, s, x + 170, y + 140 + k * 72, 32, { weight: 600, color: C.ink2 }); }); }
      ctx.restore(); });
  };

  S.b3_7 = function (ctx, b, l, t) {
    const tBar = L.at(b, "repo ketujuh"), tNam = L.at(b, "Namanya"), tAwa = L.at(b, "awalnya dibuat"), tPin = L.at(b, "dipindah"), tLim = L.at(b, "lima puluh enam");
    L.latar(ctx, t);
    const p = L.pop(l, 0.05);
    L.panel(ctx, 110, 150, 820, 700, { num: "07", title: "TUJUH REPO", col: C.or, a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; L.daftarRepo(ctx, 140, 250, 760, 84, t, { act: 6, redup: l > tBar, size: 32 }); ctx.restore(); }
    const pn = L.pop(l, tNam - 0.2);
    L.panel(ctx, 990, 150, 820, 700, { num: "07", title: "obsidian-skills", right: "MIT", col: C.pu, a: pn.a, sp: pn.sp, act: true });
    if (pn.a > 0) { ctx.save(); ctx.globalAlpha *= pn.a;
      const u = ramp(l, tPin - 0.1, 0.9); const akun = u < 0.5 ? "github.com/kepano/" : "github.com/obsidianmd/";
      L.t(ctx, "akun:", 1040, 290, 30, { weight: 600, color: C.ink3 }); L.t(ctx, akun, 1040, 350, 44, { weight: 800, color: u < 0.5 ? C.or : C.pu, a: ramp(l, tAwa - 0.2, 0.4) * (1 - Math.sin(u * Math.PI) * 0.8) });
      L.pil(ctx, l > tPin ? "akun resmi Obsidian" : "akun pribadi", 1040, 430, 32, l > tPin ? C.pu : C.or, { a: ramp(l, tAwa, 0.4) });
      const v = 56.1 * eout(clamp((l - tLim + 0.3) / 1.6));
      L.t(ctx, "BINTANG", 1040, 560, 30, { weight: 600, color: C.ink3, a: ramp(l, tLim - 0.4, 0.4) });
      L.t(ctx, L.fmt(v, 1) + " rb", 1040, 680, 110, { weight: 800, color: C.cy, a: ramp(l, tLim - 0.4, 0.4) });
      L.t(ctx, "per 4 Desember 2026", 1040, 740, 30, { weight: 500, color: C.ink3, a: ramp(l, tLim + 1, 0.4) }); ctx.restore(); }
    L.sumber(ctx, "github.com/obsidianmd/obsidian-skills", ramp(l, tPin, 0.5));
  };

  S.b3_8 = function (ctx, b, l, t) {
    const tEna = L.at(b, "enam dari tujuh"), tGra = L.at(b, "memang gratis"), tCat = L.at(b, "diberi catatan"), tSal = L.at(b, "Yang kamu salin");
    L.latar(ctx, t);
    L.panel(ctx, 110, 150, 900, 700, { num: "07", title: "TUJUH REPO", right: "1 dari 7", col: C.or });
    L.daftarRepo(ctx, 140, 250, 840, 84, t, { tanda: l > tEna - 0.2, redup: l > tEna, act: 6, size: 32 });
    const pj = L.pop(l, tGra - 0.2);
    L.panel(ctx, 1070, 150, 740, 700, { num: "✓", title: "hasil periksa", col: C.ye, a: pj.a, sp: pj.sp });
    if (pj.a > 0) { ctx.save(); ctx.globalAlpha *= pj.a; L.t(ctx, "gratis", 1110, 300, 44, { weight: 800, color: C.gr }); L.t(ctx, "benar", 1760, 300, 40, { weight: 700, color: C.gr, align: "right" });
      L.t(ctx, "“vault-nya”", 1110, 390, 44, { weight: 800, color: C.ye, a: ramp(l, tCat - 0.3, 0.4) }); L.t(ctx, "perlu catatan", 1760, 390, 40, { weight: 700, color: C.ye, align: "right", a: ramp(l, tCat - 0.3, 0.4) });
      const us = ramp(l, tSal - 0.1, 0.5); ctx.strokeStyle = C.ln; ctx.beginPath(); ctx.moveTo(1110, 450); ctx.lineTo(1770, 450); ctx.stroke();
      L.t(ctx, "yang kamu salin:", 1110, 530, 34, { weight: 600, color: C.ink3, a: us });
      L.t(ctx, "✓ kerangkanya", 1110, 620, 48, { weight: 800, color: C.gr, a: us }); L.t(ctx, "✗ isi kepalanya", 1110, 700, 48, { weight: 800, color: C.re, a: ramp(l, tSal + 1.2, 0.4) }); ctx.restore(); }
    if (l > tCat + 0.2) L.stempel(ctx, "BENAR,\nPERLU CATATAN", 1440, 820, C.ye, clamp((l - tCat - 0.2) / 0.4), { size: 36, rot: 0.05 });
  };

  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
