/* D16 bab 6 — Contoh catatan PKL: vault Dina (siswi RPL, PKL di software house), folder sumber/ hanya diisi Dina,
   CLAUDE.md berisi tiga aturan, satu permintaan memperbarui wiki + log, Git untuk melihat dan membatalkan, tiga risiko. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  // pohon vault Dina (dipakai di beberapa beat)
  L.pohonDina = function (ctx, x, y, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const sz = o.size || 34, lh = sz * 1.55;
    const rows = [["vault-dina/", 0, C.ye, 1], ["sumber/", 1, C.bl, 1], ["wiki/", 1, C.pu, 1], ["CLAUDE.md", 1, C.or, 0], ["log.md", 1, C.gr, 0]];
    rows.forEach(([s, d, col, f], i) => L.berkas(ctx, x + d * sz * 1.3, y + i * lh, s, col, { folder: !!f, size: sz, a: a * (o.sorot != null && o.sorot !== i && i ? 0.35 : 1), weight: o.sorot === i ? 800 : 600 })); };

  S.b6_1 = function (ctx, b, l, t) {
    const tVau = L.at(b, "vault milik Dina"), tSis = L.at(b, "siswi"), tSof = L.at(b, "software house");
    L.latar(ctx, t);
    const pp = L.pop(l, tVau - 0.3);
    if (pp.a > 0) { L.panel(ctx, 110, 160, 760, 680, { num: "06", title: "contoh rekaan", right: "bukan orang nyata", col: C.gr, a: pp.a, sp: pp.sp });
      L.orang(ctx, 490, 640, 330, C.gr, { a: pp.a });
      ctx.save(); ctx.globalAlpha *= pp.a; L.t(ctx, "Dina", 490, 740, 70, { weight: 800, color: C.ink, align: "center" }); ctx.restore();
      L.pil(ctx, "siswi RPL", 230, 810, 32, C.cy, { align: "center", a: ramp(l, tSis - 0.2, 0.4) });
      L.pil(ctx, "PKL di software house", 585, 810, 32, C.or, { align: "center", a: ramp(l, tSof - 0.4, 0.4) }); }
    const pv = L.pop(l, tVau);
    L.panel(ctx, 940, 160, 870, 680, { num: "01", title: "vault-dina/", col: C.ye, a: pv.a, sp: pv.sp });
    L.pohonDina(ctx, 990, 330, { a: pv.a, size: 42 });
  };

  S.b6_2 = function (ctx, b, l, t) {
    const tFol = L.at(b, "folder sumber"), tMod = L.at(b, "modul"), tRap = L.at(b, "catatan rapat"), tErr = L.at(b, "pesan error"), tHan = L.at(b, "hanya ia");
    L.latar(ctx, t);
    const pt = L.pop(l, 0.05);
    L.panel(ctx, 110, 160, 600, 680, { num: "01", title: "vault-dina/", col: C.ye, a: pt.a, sp: pt.sp });
    L.pohonDina(ctx, 150, 320, { a: pt.a, sorot: l > tFol - 0.2 ? 1 : null });
    const ps = L.pop(l, tFol - 0.1);
    L.panel(ctx, 780, 160, 1030, 680, { num: "S", title: "sumber/", right: "sumber mentah", col: C.bl, a: ps.a, sp: ps.sp, act: true });
    if (ps.a > 0) { ctx.save(); ctx.globalAlpha *= ps.a;
      [["modul-PKL-sekolah.pdf", C.re, tMod], ["2026-12-01 rapat pembimbing.md", C.bl, tRap], ["error-login.txt", C.ye, tErr]].forEach(([s, col, t0], i) => {
        const a = ramp(l, t0 - 0.2, 0.4); L.berkas(ctx, 830 + (1 - a) * 40, 330 + i * 100, s, col, { size: 40, a }); });
      const ah = ramp(l, tHan - 0.3, 0.4);
      if (ah > 0) { ctx.fillStyle = D.hexA(C.bl, 0.14 * ah); ctx.fillRect(820, 640, 950, 160); L.gembok(ctx, 900, 690, 70, 0, C.bl, { a: ah });
        L.t(ctx, "diisi Dina sendiri", 980, 705, 40, { weight: 800, color: C.ink, a: ah }); L.t(ctx, "agen hanya membaca", 980, 760, 36, { weight: 700, color: C.bl, a: ah }); }
      ctx.restore(); }
  };

  S.b6_3 = function (ctx, b, l, t) {
    const tAka = L.at(b, "akar vault"), tCla = L.at(b, "CLAUDE.md."), tRin = L.at(b, "diringkas,"), tIst = L.at(b, "istilah baru"), tSum = L.at(b, "menyebut sumbernya");
    L.latar(ctx, t);
    const pt = L.pop(l, 0.05);
    L.panel(ctx, 110, 160, 600, 680, { num: "01", title: "vault-dina/", col: C.ye, a: pt.a, sp: pt.sp });
    L.pohonDina(ctx, 150, 320, { a: pt.a, sorot: l > tAka ? 3 : null });
    const pc = L.pop(l, tCla - 0.3);
    L.panel(ctx, 780, 160, 1030, 680, { num: "MD", title: "CLAUDE.md", right: "aturan untuk agen", col: C.or, a: pc.a, sp: pc.sp, act: true });
    if (pc.a > 0) { ctx.save(); ctx.globalAlpha *= pc.a;
      L.t(ctx, "# Aturan vault", 830, 320, 44, { weight: 800, color: C.or });
      [["1. Ringkas setiap catatan rapat.", tRin], ["2. Istilah baru dapat halaman sendiri.", tIst], ["3. Setiap ringkasan wajib", tSum], ["   menyebut sumbernya.", tSum + 0.5]].forEach(([s, t0], i) =>
        L.ketik(ctx, s, 830, 430 + i * 80, 38, ramp(l, t0 - 0.4, 0.9), t, { weight: 600, color: C.ink, kursor: i === 3 || l < t0 + 0.6 }));
      ctx.restore(); }
  };

  S.b6_4 = function (ctx, b, l, t) {
    const tSat = L.at(b, "satu permintaan"), tTol = L.at(b, "tolong masukkan"), tBac = L.at(b, "Agen membacanya"), tPro = L.at(b, "halaman proyek"), tPem = L.at(b, "halaman pembimbing"), tErr = L.at(b, "daftar error"), tCat = L.at(b, "mencatat apa saja");
    L.latar(ctx, t);
    const pt = L.pop(l, tSat - 0.4);
    L.terminal(ctx, 110, 160, 980, 680, { title: "terminal agen", right: "vault-dina/", a: pt.a, sp: pt.sp, act: true });
    if (pt.a > 0) { ctx.save(); ctx.globalAlpha *= pt.a;
      L.t(ctx, ">", 150, 300, 38, { weight: 800, color: C.pu });
      L.ketik(ctx, "tolong masukkan catatan rapat", 190, 300, 36, ramp(l, tTol - 0.3, 0.9), t, { weight: 700, color: C.ink, kursor: l < tBac });
      L.ketik(ctx, "hari ini", 190, 350, 36, ramp(l, tTol + 0.6, 0.5), t, { weight: 700, color: C.ink, kursor: l < tBac });
      const log = [["membaca  sumber/2026-12-01 rapat...", C.bl, tBac], ["ubah     wiki/Proyek SiAntre.md", C.pu, tPro], ["ubah     wiki/Pembimbing.md", C.pu, tPem], ["ubah     wiki/Daftar error.md", C.pu, tErr], ["tambah   log.md (3 perubahan)", C.gr, tCat]];
      log.forEach(([s, col, t0], i) => { const a = ramp(l, t0 - 0.2, 0.3); L.t(ctx, (i ? "✓ " : "• ") + s, 150, 450 + i * 68, 32, { weight: 600, color: col, a, fit: 900 }); });
      ctx.restore(); }
    const pw = L.pop(l, tBac - 0.3);
    L.panel(ctx, 1150, 160, 660, 680, { num: "W", title: "wiki/", col: C.pu, a: pw.a, sp: pw.sp });
    if (pw.a > 0) { ctx.save(); ctx.globalAlpha *= pw.a;
      [["Proyek SiAntre", tPro], ["Pembimbing", tPem], ["Daftar error", tErr]].forEach(([s, t0], i) => { const on = l > t0 - 0.2, fl = on ? Math.max(0, 1 - (l - t0) * 0.8) : 0;
        L.kartu(ctx, 1480, 330 + i * 150, 520, 120, { judul: s, tepi: on ? C.pu : null, baris: 2, js: 30 });
        if (fl > 0) { ctx.strokeStyle = D.hexA(C.pu, fl); ctx.lineWidth = 6; ctx.strokeRect(1214, 265 + i * 150, 532, 130); }
        if (on) L.pil(ctx, "diperbarui", 1730, 360 + i * 150, 24, C.pu, { align: "right", isi: true }); });
      L.berkas(ctx, 1200, 790, "log.md  +3 baris", C.gr, { size: 32, a: ramp(l, tCat - 0.2, 0.4) });
      ctx.restore(); }
  };

  S.b6_5 = function (ctx, b, l, t) {
    const tHan = L.at(b, "hanya folder"), tGit = L.at(b, "Git."), tBar = L.at(b, "barisnya satu per satu"), tBat = L.at(b, "dibatalkan");
    L.latar(ctx, t);
    const pg = L.pop(l, tGit - 0.4);
    L.panel(ctx, 110, 160, 1700, 680, { num: "±", title: "git diff wiki/Proyek SiAntre.md", right: "Git", col: C.gr, a: pg.a, sp: pg.sp, act: true });
    if (pg.a > 0) { ctx.save(); ctx.globalAlpha *= pg.a;
      const bat = ramp(l, tBat - 0.1, 0.6);
      const rows = [[" ", "## Tugas minggu ini", C.ink2], ["-", "- Perbaiki halaman daftar", C.re], ["+", "- Perbaiki login (kata pembimbing)", C.gr], ["+", "- Sumber: rapat 2026-12-01", C.gr], [" ", "## Catatan", C.ink2]];
      rows.forEach(([m, s, col], i) => { const a = ramp(l, tBar - 0.4 + i * 0.2, 0.3); const y = 300 + i * 86; const gone = m === "+" ? bat : 0, back = m === "-" ? bat : 0;
        if (m !== " ") { ctx.fillStyle = D.hexA(col, 0.13 * a * (1 - gone) * (1 - back)); ctx.fillRect(150, y - 50, 1620, 70); }
        ctx.save(); ctx.globalAlpha *= a * (1 - gone * 0.8);
        L.t(ctx, back > 0.5 ? " " : m, 170, y, 40, { weight: 800, color: col }); L.t(ctx, s, 220, y, 40, { weight: 600, color: back > 0.5 ? C.ink2 : col });
        if (gone > 0) { ctx.strokeStyle = C.re; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(210, y - 14); ctx.lineTo(210 + 700 * gone, y - 14); ctx.stroke(); }
        ctx.restore(); });
      L.pil(ctx, "terlihat per baris", 170, 770, 34, C.cy, { a: ramp(l, tBar, 0.4) });
      if (bat > 0) { const w = L.pil(ctx, "git revert = batalkan", 1770, 770, 34, C.ye, { align: "right", isi: true, a: bat }); }
      ctx.restore(); }
    if (l < tGit - 0.4) { const p = L.pop(l, tHan - 0.3); ctx.save(); ctx.globalAlpha *= p.a * (1 - ramp(l, tGit - 0.8, 0.4)); L.pohonDina(ctx, 760, 380, { size: 44 }); ctx.restore(); }
  };

  // tiga lencana risiko di atas
  function risiko(ctx, l, aktif, a) { [["1", "data terkirim"], ["2", "salah rangkum"], ["3", "izin perintah"]].forEach(([n, s], i) => {
      const on = i === aktif, x = 170 + i * 560; ctx.save(); ctx.globalAlpha *= a * (i <= aktif ? 1 : 0.3);
      ctx.fillStyle = on ? D.hexA(C.re, 0.2) : C.p1; L.rr(ctx, x, 150, 500, 80, 8); ctx.fill(); ctx.strokeStyle = on ? C.re : C.ln; ctx.lineWidth = on ? 3 : 1.5; ctx.stroke();
      L.pil(ctx, n, x + 50, 205, 30, on ? C.re : C.ink3, { align: "center", isi: on }); L.t(ctx, s, x + 100, 205, 34, { weight: 800, color: on ? C.ink : C.ink3 }); ctx.restore(); }); }

  S.b6_6 = function (ctx, b, l, t) {
    const tTig = L.at(b, "tiga risiko"), tPer = L.at(b, "Pertama,"), tKir = L.at(b, "dikirim ke model AI"), tSan = L.at(b, "kata sandi"), tPel = L.at(b, "data pelanggan"), tRah = L.at(b, "rahasia perusahaan");
    L.latar(ctx, t);
    risiko(ctx, l, 0, ramp(l, tTig - 0.3, 0.5));
    const p = L.pop(l, tPer - 0.2);
    if (p.a <= 0) return;
    ctx.save(); ctx.globalAlpha *= p.a;
    L.panel(ctx, 110, 290, 700, 550, { num: "01", title: "vault yang dibuka untuk agen", col: C.ye });
    L.agen(ctx, 1050, 640, 180, t);
    const pm = ramp(l, tKir - 0.3, 0.4); L.panel(ctx, 1350, 470, 440, 240, { col: C.re, act: true, a: pm, siku: false }); L.t(ctx, "MODEL AI", 1570, 610, 52, { weight: 800, color: C.re, align: "center", a: pm });
    L.panah(ctx, 1170, 560, 1330, 580, C.re, ramp(l, tKir, 0.4));
    // catatan biasa mengalir
    [["Rapat PKL.md", C.bl], ["Normalisasi.md", C.bl]].forEach(([s, col], i) => L.berkas(ctx, 160, 440 + i * 66, s, col, { size: 34 }));
    if (l > tKir) for (let k = 0; k < 2; k++) { const u = (t * 0.45 + k / 2) % 1; L.kartu(ctx, lerp(760, 1500, u), lerp(440, 560, u), 90, 64, { baris: 2, a: Math.sin(u * Math.PI), rot: 0.1 }); }
    // rahasia: diblokir
    [["kata sandi", tSan], ["data pelanggan", tPel], ["rahasia perusahaan", tRah]].forEach(([s, t0], i) => { const a = ramp(l, t0 - 0.2, 0.4); if (a <= 0) return; const y = 600 + i * 66;
      L.pil(ctx, s, 160, y, 32, C.re, { a });
      ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.re; ctx.lineWidth = 6; const x = 640, yy = y - 12; ctx.beginPath(); ctx.moveTo(x - 18, yy - 18); ctx.lineTo(x + 18, yy + 18); ctx.moveTo(x + 18, yy - 18); ctx.lineTo(x - 18, yy + 18); ctx.stroke(); ctx.restore(); });
    L.t(ctx, "jangan disimpan di sini", 160, 815, 34, { weight: 800, color: C.re, a: ramp(l, tRah + 0.4, 0.4) });
    ctx.restore();
  };

  // graf kecil untuk risiko 2: satu simpul salah menjalar
  const NET = (() => { const r = D.rng(62), N = []; for (let i = 0; i < 22; i++) N.push([0.08 + r() * 0.84, 0.1 + r() * 0.8]); N[0] = [0.5, 0.5];
    const E = []; N.forEach((a, i) => { const d = N.map((b2, j) => [Math.hypot(a[0] - b2[0], a[1] - b2[1]), j]).sort((p, q) => p[0] - q[0]); for (let k = 1; k <= 3; k++) E.push([i, d[k][1]]); });
    const dist = N.map(() => 99); dist[0] = 0; for (let it = 0; it < 30; it++) E.forEach(([i, j]) => { dist[j] = Math.min(dist[j], dist[i] + 1); dist[i] = Math.min(dist[i], dist[j] + 1); });
    return { N, E, dist }; })();
  S.b6_7 = function (ctx, b, l, t) {
    const tKed = L.at(b, "Kedua,"), tSal = L.at(b, "salah merangkum"), tRap = L.at(b, "tersusun rapi"), tMey = L.at(b, "meyakinkan"), tKut = L.at(b, "dikutip lagi");
    L.latar(ctx, t);
    risiko(ctx, l, 1, 1);
    const p = L.pop(l, tKed - 0.2);
    L.panel(ctx, 110, 290, 1000, 550, { num: "W", title: "wiki/ (tautan antarhalaman)", col: C.pu, a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; const bx = 140, by = 380, bw = 940, bh = 430;
      const sp = (l - tKut + 0.2) * 1.6; const P = NET.N.map(([x, y]) => [bx + x * bw, by + y * bh]);
      NET.E.forEach(([i, j]) => { const bad = NET.dist[i] <= sp && NET.dist[j] <= sp && l > tSal; ctx.strokeStyle = bad ? D.hexA(C.re, 0.7) : D.hexA(C.pu, 0.3); ctx.lineWidth = bad ? 3 : 1.5; ctx.beginPath(); ctx.moveTo(...P[i]); ctx.lineTo(...P[j]); ctx.stroke(); });
      NET.N.forEach((n, i) => { const bad = (i === 0 && l > tSal - 0.1) || (NET.dist[i] <= sp && l > tKut - 0.2); ctx.fillStyle = bad ? C.re : C.pu; ctx.beginPath(); ctx.arc(...P[i], i === 0 ? 16 : 9, 0, Math.PI * 2); ctx.fill(); });
      if (l > tSal - 0.1) { const pu = 1 + Math.sin(t * 5) * 0.2; ctx.strokeStyle = C.re; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(...P[0], 30 * pu, 0, Math.PI * 2); ctx.stroke(); }
      ctx.restore(); }
    const pk = L.pop(l, tSal - 0.3);
    if (pk.a > 0) { L.panel(ctx, 1170, 290, 640, 550, { num: "!", title: "ringkasan keliru", col: C.re, a: pk.a, sp: pk.sp, act: true });
      ctx.save(); ctx.globalAlpha *= pk.a;
      L.kartu(ctx, 1490, 520, 520, 240, { judul: "Kunci primer", baris: 5, tepi: C.re, js: 34 });
      L.pil(ctx, "tersusun rapi", 1230, 700, 32, C.gr, { a: ramp(l, tRap - 0.2, 0.4) });
      L.pil(ctx, "meyakinkan", 1230, 775, 32, C.ye, { a: ramp(l, tMey - 0.2, 0.4) });
      L.pil(ctx, "isinya salah", 1770, 775, 32, C.re, { align: "right", a: ramp(l, tRap + 0.5, 0.4) });
      ctx.restore(); }
  };

  S.b6_8 = function (ctx, b, l, t) {
    const tKet = L.at(b, "Ketiga,"), tKep = L.at(b, "keputusan yang besar"), tPer = L.at(b, "kamu percaya"), tBac = L.at(b, "baca dulu");
    L.latar(ctx, t);
    risiko(ctx, l, 2, 1);
    const pk = L.pop(l, tKet - 0.2);
    if (pk.a > 0) { L.panel(ctx, 110, 290, 620, 550, { num: "03", title: "izin menjalankan perintah", col: C.re, a: pk.a, sp: pk.sp, act: l > tKep });
      // kunci besar
      ctx.save(); ctx.globalAlpha *= pk.a; const kx = 420, ky = 560, s = lerp(0.8, 1.15, ramp(l, tKep - 0.2, 0.6)); ctx.translate(kx, ky); ctx.scale(s, s); ctx.rotate(-0.4);
      ctx.strokeStyle = C.ye; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(-110, 0, 60, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = C.ye; ctx.fillRect(-50, -14, 230, 28); ctx.fillRect(130, 14, 22, 46); ctx.fillRect(90, 14, 22, 34); ctx.restore();
      L.t(ctx, "keputusan besar", 420, 800, 40, { weight: 800, color: C.ye, align: "center", a: ramp(l, tKep, 0.4) }); }
    const pd = L.pop(l, tPer - 0.3);
    if (pd.a > 0) { L.panel(ctx, 790, 290, 1020, 550, { num: "!", title: "agen ingin menjalankan", col: C.ye, a: pd.a, sp: pd.sp, act: true });
      ctx.save(); ctx.globalAlpha *= pd.a;
      const hb = ramp(l, tBac - 0.2, 0.4); ctx.fillStyle = "#141313"; ctx.fillRect(840, 400, 920, 110); if (hb > 0) { ctx.strokeStyle = D.hexA(C.ye, hb); ctx.lineWidth = 4; ctx.strokeRect(840, 400, 920, 110); }
      L.t(ctx, "$ python rapikan.py --hapus-duplikat", 870, 470, 36, { weight: 700, color: C.cy, fit: 860 });
      L.pil(ctx, "baca dulu baris ini", 840, 590, 34, C.ye, { a: hb });
      ctx.fillStyle = C.p2; L.rr(ctx, 840, 680, 300, 96, 8); ctx.fill(); L.t(ctx, "Tolak", 990, 742, 40, { weight: 700, color: C.ink2, align: "center" });
      ctx.fillStyle = D.hexA(C.ye, 0.3); L.rr(ctx, 1180, 680, 340, 96, 8); ctx.fill(); L.t(ctx, "Izinkan", 1350, 742, 40, { weight: 800, color: C.ye, align: "center" });
      L.t(ctx, "hanya untuk agen yang kamu percaya", 840, 640, 30, { weight: 600, color: C.ink2, a: ramp(l, tPer, 0.4) });
      ctx.restore(); }
  };

  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
