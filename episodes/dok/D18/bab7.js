/* D18 bab 7 — peran AI dari sisi belajar (pertanyaan uji, cari, link, catatan cepat; JANGAN tulis ulang) dan Notion vs
   Obsidian per Desember 2026 (obsidian.md/pricing, notion.com/pricing, bantuan offline Notion). Tanpa logo. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d18, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  // dua kolom AI: membantu / jangan
  L.aiKolom = function (ctx, l, items, o = {}) {
    L.panel(ctx, 110, 170, 840, 680, { num: "✓", title: "AI membantu", col: C.gr, a: o.a });
    L.panel(ctx, 1010, 170, 800, 680, { num: "✗", title: "jangan diserahkan", col: C.re, a: o.a });
    items.forEach(([s, kol, t0], i) => { const u = ramp(l, t0, 0.35); if (u <= 0) return; const k = items.slice(0, i).filter(x => x[1] === kol).length;
      const x = kol ? 1050 : 150, y = 300 + k * 110; L.pil(ctx, s, x + (1 - u) * 40, y, 36, kol ? C.re : C.gr, { a: u, isi: kol === 1 }); }); };

  S.b7_1 = function (ctx, b, l, t) {
    const tPer = L.at(b, "peran AI"), tSeb = L.at(b, "video sebelumnya"), tBel = L.at(b, "sisi belajar");
    L.latar(ctx, t);
    L.agen(ctx, 960, 560, 260, t, { a: ramp(l, tPer - 0.3, 0.4) });
    L.judul(ctx, "Di mana peran AI?", l, tPer - 0.4, { y: 260, size: 72, col: C.pu });
    if (l > tSeb) L.pil(ctx, "D16: pembagian tugas manusia dan AI", 960, 730, 34, C.ink3, { align: "center", a: ramp(l, tSeb, 0.3) });
    if (l > tBel - 0.2) L.pil(ctx, "kali ini: dari sisi belajar", 960, 830, 40, C.ye, { align: "center", isi: true, a: ramp(l, tBel - 0.2, 0.3) });
  };

  S.b7_2 = function (ctx, b, l, t) {
    const tBer = L.at(b, "paling berguna"), tMin = L.at(b, "buat lima pertanyaan"), tJan = L.at(b, "jangan tampilkan"), tBan = L.at(b, "membantu latihan");
    L.latar(ctx, t);
    const p = L.pop(l, tBer - 0.3);
    L.terminal(ctx, 110, 170, 1700, 680, { title: "obrolan dengan AI", right: "Foreign key.md", a: p.a, sp: p.sp, act: true });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      L.t(ctx, ">", 150, 300, 36, { weight: 800, color: C.pu });
      L.ketik(ctx, "Buat lima pertanyaan dari catatanku tentang foreign key,", 190, 300, 32, ramp(l, tMin - 0.2, 1.4), t, { weight: 700, color: C.ink, kursor: l < tJan });
      L.ketik(ctx, "dan jangan tampilkan jawabannya.", 190, 348, 32, ramp(l, tJan - 0.1, 0.8), t, { weight: 700, color: C.ye, kursor: l < tBan - 0.6 });
      ["Apa yang terjadi bila baris induk dihapus?", "Mengapa FK mencegah data yatim?", "Tunjukkan FK di tabel transaksi.", "Kapan FK boleh bernilai kosong?", "Apa bedanya FK dan index?"].forEach((s, i) => {
        const a = ramp(l, tJan + 1.0 + i * 0.3, 0.3); L.t(ctx, (i + 1) + ". " + s, 190, 440 + i * 62, 32, { weight: 600, color: C.ink, sans: true, a }); });
      ctx.restore(); }
    if (l > tBan - 0.2) L.pil(ctx, "AI membantu latihan mengingat", 1500, 800, 32, C.gr, { align: "center", isi: true, a: ramp(l, tBan - 0.2, 0.3) });
  };

  const ITEMS = b => [["buat pertanyaan uji", 0, -5], ["cari catatan lama", 0, L.at(b, "mencari catatan lama") - 0.2], ["sarankan link", 0, L.at(b, "menyarankan link") - 0.2], ["rekaman/web -> catatan cepat", 0, L.at(b, "mengubah rekaman") - 0.2]];
  S.b7_3 = function (ctx, b, l, t) { L.latar(ctx, t); L.aiKolom(ctx, l, ITEMS(b)); };

  S.b7_4 = function (ctx, b, l, t) {
    const tSat = L.at(b, "satu bagian"), tTul = L.at(b, "menulis ulang"), tKol = L.at(b, "kembali menjadi kolektor"), tMes = L.at(b, "mesin yang lebih cepat");
    L.latar(ctx, t);
    const it = [["buat pertanyaan uji", 0, -5], ["cari catatan lama", 0, -5], ["sarankan link", 0, -5], ["rekaman/web -> catatan cepat", 0, -5], ["tulis ulang dengan kata sendiri", 1, tTul - 0.2]];
    L.aiKolom(ctx, l, it);
    if (l > tKol - 0.2) L.stempel(ctx, "KEMBALI JADI\nKOLEKTOR", 1410, 640, C.re, clamp((l - tKol + 0.2) / 0.4), { size: 44 });
    if (l > tMes - 0.2) L.pil(ctx, "hanya saja lebih cepat", 1410, 790, 30, C.re, { align: "center", a: ramp(l, tMes - 0.2, 0.3) });
  };

  // tabel perbandingan Notion vs Obsidian (nama saja, tanpa logo). baris: [label, obsidian, notion, t0]
  L.banding = function (ctx, l, rows, o = {}) { const x = 110, y = 200, w = 1700, c1 = 420, c2 = 1100;
    L.panel(ctx, x, y - 30, w, 590, { num: "VS", title: "Obsidian dan Notion", right: "per Desember 2026", col: C.ye, a: o.a, sp: o.sp });
    ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    L.t(ctx, "Obsidian", c1 + 20, y + 85, 40, { weight: 800, color: C.pu, a: o.kolO == null ? 1 : o.kolO }); L.t(ctx, "Notion", c2 + 20, y + 85, 40, { weight: 800, color: C.ink, a: o.kolN == null ? 1 : o.kolN });
    rows.forEach(([lab, ob, no, tO, tN], i) => { const yy = y + 150 + i * 74; ctx.strokeStyle = C.ln; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 20, yy - 46); ctx.lineTo(x + w - 20, yy - 46); ctx.stroke();
      L.t(ctx, lab, x + 40, yy, 30, { weight: 700, color: C.ink3 });
      L.t(ctx, ob, c1 + 20, yy, 29, { weight: 600, color: C.ink, sans: true, fit: 650, a: ramp(l, tO, 0.35) });
      L.t(ctx, no, c2 + 20, yy, 29, { weight: 600, color: C.ink, sans: true, fit: 680, a: ramp(l, tN, 0.35) }); });
    ctx.restore(); };
  const ROWS = (tO, tN) => [["penyimpanan", "file Markdown di komputermu", "di cloud", tO[0], tN[0]], ["tanpa internet", "bisa", "aktifkan “Available offline”", tO[1], tN[1]],
    ["harga", "gratis tanpa batas, juga untuk kerja", "Plus gratis untuk pelajar (email sekolah)", tO[2], tN[2]], ["sinkron", "Sync berbayar, potongan pelajar 40%", "otomatis lewat cloud", tO[3], tN[3]],
    ["AI", "tidak bawaan; kamu sambungkan sendiri", "ada bawaan; penuh di paket Business", tO[4], tN[4]], ["kuat untuk", "file milik sendiri, kerja tanpa internet", "database dan kerja kelompok", tO[5], tN[5]]];
  const BIG = 999;

  S.b7_5 = function (ctx, b, l, t) {
    const tApl = L.at(b, "soal aplikasi"), tNot = L.at(b, "Notion atau Obsidian");
    L.latar(ctx, t);
    const p1 = L.pop(l, tNot - 0.1), p2 = L.pop(l, tNot + 0.5);
    L.judul(ctx, "Lebih baik yang mana?", l, tApl - 0.2, { y: 250, size: 64 });
    L.panel(ctx, 260, 360, 620, 380, { num: "N", title: "Notion", col: C.ink2, a: p1.a, sp: p1.sp });
    L.panel(ctx, 1040, 360, 620, 380, { num: "O", title: "Obsidian", col: C.pu, a: p2.a, sp: p2.sp });
    if (p1.a > 0) L.t(ctx, "?", 570, 640, 150, { weight: 800, color: C.ink3, align: "center", a: p1.a });
    if (p2.a > 0) L.t(ctx, "?", 1350, 640, 150, { weight: 800, color: C.ink3, align: "center", a: p2.a });
    L.t(ctx, "nama aplikasi saja, tanpa logo", 960, 830, 26, { weight: 500, color: C.ink3, align: "center", a: p2.a });
  };

  S.b7_6 = function (ctx, b, l, t) {
    const tO = [L.at(b, "file Markdown"), L.at(b, "tanpa internet"), L.at(b, "gratis tanpa batas"), L.at(b, "menyinkronkan"), BIG, BIG];
    L.latar(ctx, t); const p = L.pop(l, 0.05);
    L.banding(ctx, l, ROWS(tO, Array(6).fill(BIG)), { a: p.a, sp: p.sp, kolN: 0.35 });
    L.sumber(ctx, "obsidian.md/pricing (dicek 9 Des 2026)", 1);
  };
  S.b7_7 = function (ctx, b, l, t) {
    const tN = [L.at(b, "di cloud"), L.at(b, "tanpa internet"), L.at(b, "gratis untuk pelajar"), L.at(b, "kerja kelompok"), BIG, L.at(b, "kuat untuk database")];
    L.latar(ctx, t);
    L.banding(ctx, l, ROWS([-5, -5, -5, -5, BIG, BIG], tN), {});
    L.sumber(ctx, "notion.com/pricing, bantuan Notion: working offline", 1);
  };
  S.b7_8 = function (ctx, b, l, t) {
    const tNA = L.at(b, "Notion punya AI"), tOA = L.at(b, "Obsidian tidak punya");
    L.latar(ctx, t);
    L.banding(ctx, l, ROWS([-5, -5, -5, -5, tOA - 0.1, tOA + 0.8], [-5, -5, -5, -5, tNA - 0.1, -5]), {});
    if (l > tNA) { ctx.save(); ctx.globalAlpha *= 0.25 + 0.15 * Math.sin(t * 4); ctx.fillStyle = C.ye; ctx.fillRect(130, 200 + 150 + 4 * 74 - 46, 1660, 62); ctx.restore(); }
  };

  S.b7_9 = function (ctx, b, l, t) {
    const tObs = L.at(b, "pilihlah Obsidian"), tNot = L.at(b, "Pilihlah Notion"), tPen = L.at(b, "Yang lebih penting"), tBul = L.at(b, "satu bulan");
    L.latar(ctx, t);
    const p1 = L.pop(l, tObs - 0.2), p2 = L.pop(l, tNot - 0.2);
    L.panel(ctx, 110, 170, 820, 400, { num: "O", title: "pilih Obsidian kalau ...", col: C.pu, a: p1.a, sp: p1.sp });
    if (p1.a > 0) { ctx.save(); ctx.globalAlpha *= p1.a; L.para(ctx, "ingin file milikmu sendiri dan sering bekerja tanpa internet", 160, 340, 44, 720, { weight: 800, color: C.ink, sans: true }); ctx.restore(); }
    L.panel(ctx, 990, 170, 820, 400, { num: "N", title: "pilih Notion kalau ...", col: C.ink2, a: p2.a, sp: p2.sp });
    if (p2.a > 0) { ctx.save(); ctx.globalAlpha *= p2.a; L.para(ctx, "sering tugas kelompok dan suka memakai database", 1040, 340, 44, 720, { weight: 800, color: C.ink, sans: true }); ctx.restore(); }
    const pt = L.pop(l, tPen - 0.2);
    if (pt.a > 0) { L.panel(ctx, 110, 630, 1700, 230, { num: "!", title: "lebih penting dari aplikasinya", col: C.ye, a: pt.a, sp: pt.sp, act: true });
      ctx.save(); ctx.globalAlpha *= pt.a; const u = ramp(l, tBul - 0.6, 1.5);
      for (let i = 0; i < 30; i++) { ctx.fillStyle = i / 30 < u ? C.ye : C.ln; ctx.fillRect(160 + i * 54, 760, 44, 50); }
      L.t(ctx, "satu aplikasi, alur yang sama, 30 hari", 1780, 735, 30, { weight: 700, color: C.ye, align: "right", a: ramp(l, tBul - 0.3, 0.3) }); ctx.restore(); }
  };

  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
