/* D18 bab 4 — alur satu catatan (contoh rekaan Raka, RPL XI, aplikasi kasir): tangkap di daily note, tulis ulang dengan
   kata sendiri (tiga pertanyaan), sambungkan dengan [[link]], pertanyaan uji tersembunyi; kaitan dengan CODE Tiago Forte. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d18, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  // empat langkah (dipakai di bab 4-5): o.on = indeks aktif, o.n = jumlah tampil
  L.LANGKAH = [["1", "tangkap", C.ye], ["2", "tulis ulang", C.cy], ["3", "sambungkan", C.pu], ["4", "uji", C.gr]];
  L.langkah = function (ctx, y, o = {}) { const n = o.n == null ? 4 : o.n; L.LANGKAH.forEach(([k, s, col], i) => { const u = clamp(n - i); if (u <= 0) return; const x = 110 + i * 432, on = o.on === i;
      ctx.save(); ctx.globalAlpha *= u * (o.on != null && !on ? 0.45 : 1); ctx.fillStyle = on ? D.hexA(col, 0.22) : C.p1; L.rr(ctx, x, y, 396, 74, 6); ctx.fill(); ctx.strokeStyle = on ? col : C.ln; ctx.lineWidth = on ? 3 : 1.5; ctx.stroke();
      ctx.fillStyle = col; L.rr(ctx, x + 14, y + 14, 46, 46, 4); ctx.fill(); L.t(ctx, k, x + 37, y + 50, 30, { weight: 800, color: C.bg, align: "center" });
      L.t(ctx, s, x + 78, y + 50, 32, { weight: 800, color: on ? col : C.ink }); ctx.restore(); }); };
  // jendela catatan: baris = [teks, warna, t0, dur, opsi]
  L.catatan = function (ctx, x, y, w, h, judul, baris, l, t, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return;
    L.jendela(ctx, x, y, w, h, judul, { a, sp: o.sp, isi: "#181716" }); ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(x, y + 48, w, h - 48); ctx.clip();
    let yy = y + 110; baris.forEach(([s, col, t0, dur, op]) => { op = op || {}; const sz = op.size || 34; if (op.gap) { yy += op.gap; return; }
      const u = dur ? ramp(l, t0, dur) : (l > t0 ? 1 : 0); if (u > 0) {
        if (op.blok) { const bw = op.bw || w - 100; ctx.fillStyle = D.hexA(C.ink3, 0.35); L.rr(ctx, x + 40, yy - sz * 0.85, bw * eio(u), sz * 1.15, 4); ctx.fill(); if (op.gembok && u >= 1) L.gembok(ctx, x + 40 + bw - 30, yy - sz * 0.6, sz * 1.1, 0, C.ye); }
        else if (dur) L.ketik(ctx, s, x + 40 + (op.ind || 0), yy, sz, u, t, { weight: op.w || 600, color: col, kursor: u < 1, sans: op.sans });
        else L.t(ctx, s, x + 40 + (op.ind || 0), yy, sz, { weight: op.w || 600, color: col, sans: op.sans }); }
      yy += sz * 1.45; });
    ctx.restore(); };

  S.b4_1 = function (ctx, b, l, t) {
    const tPra = L.at(b, "dalam praktik"), tRak = L.at(b, "Raka"), tSis = L.at(b, "siswa RPL"), tDat = L.at(b, "belajar database"), tKas = L.at(b, "aplikasi kasirnya");
    L.latar(ctx, t);
    const pp = L.pop(l, tRak - 0.3);
    if (pp.a > 0) { L.panel(ctx, 110, 160, 760, 560, { num: "R", title: "contoh rekaan", right: "bukan orang nyata", col: C.cy, a: pp.a, sp: pp.sp });
      L.orang(ctx, 490, 520, 300, C.cy, { a: pp.a }); ctx.save(); ctx.globalAlpha *= pp.a; L.t(ctx, "Raka", 490, 610, 64, { weight: 800, color: C.ink, align: "center" }); ctx.restore();
      L.pil(ctx, "RPL kelas XI", 330, 680, 30, C.cy, { align: "center", a: ramp(l, tSis - 0.2, 0.3) }); L.pil(ctx, "belajar database", 650, 680, 30, C.ye, { align: "center", a: ramp(l, tDat - 0.2, 0.3) }); }
    const pk = L.pop(l, tKas - 0.3);
    if (pk.a > 0) { L.panel(ctx, 940, 160, 870, 560, { num: "P", title: "proyek: aplikasi kasir", col: C.or, a: pk.a, sp: pk.sp });
      ctx.save(); ctx.globalAlpha *= pk.a; [["pelanggan", 1000, 320], ["transaksi", 1400, 320], ["produk", 1400, 540]].forEach(([s, x, y]) => { ctx.fillStyle = C.p2; L.rr(ctx, x, y, 320, 130, 6); ctx.fill(); ctx.strokeStyle = C.or; ctx.lineWidth = 2; ctx.stroke();
        L.t(ctx, s, x + 20, y + 46, 32, { weight: 800, color: C.or }); ctx.fillStyle = C.ink3; ctx.fillRect(x + 20, y + 70, 200, 10); ctx.fillRect(x + 20, y + 96, 150, 10); });
      L.panah(ctx, 1320, 385, 1395, 385, C.ink3, 1, { lw: 3 }); L.panah(ctx, 1560, 455, 1560, 535, C.ink3, 1, { lw: 3 }); ctx.restore(); }
    L.langkah(ctx, 780, { n: ramp(l, tPra - 0.2, 1.2) * 4 });
  };

  S.b4_2 = function (ctx, b, l, t) {
    const tTan = L.at(b, "menangkap"), tFor = L.at(b, "menjelaskan foreign key"), tCep = L.at(b, "catatan cepat"), tDai = L.at(b, "daily note"), tBer = L.at(b, "berantakan"), tHil = L.at(b, "tidak hilang");
    L.latar(ctx, t);
    L.langkah(ctx, 150, { on: 0 });
    const pw = L.pop(l, tCep - 0.4);
    L.catatan(ctx, 160, 270, 1100, 600, "2026-12-09.md  (daily note)", [
      ["# Rabu, 9 Desember", C.ye, tCep - 0.2, 0, { w: 800 }], ["", 0, 0, 0, { gap: 14 }],
      ["- jam 2: basis data, bu guru", C.ink2, tCep, 0.8], ["- FK = kolom yg nunjuk ke PK tabel lain??", C.ink, tFor + 0.6, 1.4], ["- tanya lagi soal hapus data", C.ink, tBer - 0.2, 0.9],
      ["- beli kabel LAN", C.ink3, tHil - 0.4, 0.5]], l, t, { a: pw.a, sp: pw.sp });
    if (l > tBer) L.stempel(ctx, "boleh\nberantakan", 1530, 470, C.ye, clamp((l - tBer) / 0.4), { size: 46 });
    if (l > tHil - 0.2) L.pil(ctx, "tujuannya: tidak hilang", 1530, 700, 34, C.gr, { align: "center", isi: true, a: ramp(l, tHil - 0.2, 0.3) });
  };

  S.b4_3 = function (ctx, b, l, t) {
    const tTul = L.at(b, "menulis ulang"), tMal = L.at(b, "Malam harinya"), tBar = L.at(b, "satu catatan baru"), tAdi = L.at(b, "mengajari adiknya");
    L.latar(ctx, t);
    L.langkah(ctx, 150, { on: 1 });
    const pw = L.pop(l, tBar - 0.3);
    L.catatan(ctx, 160, 270, 1100, 600, "Foreign key.md", [["# Foreign key", C.cy, tBar, 0.6, { w: 800, size: 44 }], ["", 0, 0, 0, { gap: 10 }],
      ["Bayangkan buku nota warung.", C.ink, tAdi - 1.2, 1.0, { sans: true }], ["Tiap nota menulis nomor pelanggan,", C.ink, tAdi - 0.3, 1.0, { sans: true }], ["bukan menyalin seluruh datanya.", C.ink, tAdi + 0.6, 1.0, { sans: true }]], l, t, { a: pw.a, sp: pw.sp });
    if (l > tMal - 0.2) L.pil(ctx, "🌙 malam hari", 1540, 340, 36, C.pu, { align: "center", a: ramp(l, tMal - 0.2, 0.3) });
    if (l > tAdi - 0.3) { const u = ramp(l, tAdi - 0.3, 0.4); L.orang(ctx, 1460, 720, 260, C.cy, { a: u }); L.orang(ctx, 1640, 740, 180, C.ye, { a: u });
      L.pil(ctx, "seperti mengajari adik", 1540, 820, 32, C.cy, { align: "center", a: u }); }
  };

  S.b4_4 = function (ctx, b, l, t) {
    const q1 = L.at(b, "Apa artinya"), q2 = L.at(b, "Apa contohnya"), q3 = L.at(b, "apa bedanya"), tPK = L.at(b, "primary key?");
    L.latar(ctx, t);
    L.langkah(ctx, 150, { on: 1 });
    L.catatan(ctx, 160, 270, 1600, 600, "Foreign key.md", [["# Foreign key", C.cy, -1, 0, { w: 800, size: 44 }],
      ["## Dalam satu kalimat", C.ye, q1 - 0.2, 0, { w: 800, size: 32 }], ["Kolom yang menunjuk ke primary key di tabel lain, supaya data tidak disalin berulang.", C.ink, q1 + 0.4, 1.6, { sans: true, size: 32 }],
      ["## Contoh di proyekku", C.ye, q2 - 0.2, 0, { w: 800, size: 32 }], ["transaksi.id_pelanggan -> pelanggan.id", C.ink, q2 + 0.4, 1.2, { size: 32 }],
      ["## Bedanya dengan primary key", C.ye, q3 - 0.2, 0, { w: 800, size: 32 }], ["PK = identitas baris sendiri; FK = rujukan ke baris tabel lain.", C.ink, tPK - 0.1, 1.4, { sans: true, size: 32 }]], l, t, {});
  };

  S.b4_5 = function (ctx, b, l, t) {
    const tSam = L.at(b, "menyambungkan"), tPK = L.at(b, "catatan primary key"), tRel = L.at(b, "catatan relasi tabel"), tPro = L.at(b, "halaman proyek"), tKur = L.at(b, "dua kurung siku");
    L.latar(ctx, t);
    L.langkah(ctx, 150, { on: 2 });
    const pw = L.pop(l, 0.05);
    L.catatan(ctx, 110, 270, 980, 600, "Foreign key.md", [["# Foreign key", C.cy, -1, 0, { w: 800, size: 44 }], ["(isi dalam satu kalimat, contoh, beda)", C.ink3, -1, 0, { size: 28 }], ["", 0, 0, 0, { gap: 20 }],
      ["## Terhubung dengan", C.pu, tSam, 0, { w: 800, size: 32 }], ["- [[Primary key]]", C.pu, tPK, 0.7], ["- [[Relasi tabel]]", C.pu, tRel, 0.7], ["- [[Proyek aplikasi kasir]]", C.pu, tPro, 0.9]], l, t, { a: pw.a, sp: pw.sp });
    const pg = L.pop(l, tPK - 0.2);
    if (pg.a > 0) { L.panel(ctx, 1150, 270, 660, 600, { num: "G", title: "graf", col: C.pu, a: pg.a, sp: pg.sp });
      ctx.save(); ctx.globalAlpha *= pg.a; const cx = 1480, cy = 560, n = [["Foreign key", cx, cy, C.cy, -1], ["Primary key", cx - 170, cy - 170, C.pu, tPK], ["Relasi tabel", cx + 170, cy - 150, C.pu, tRel], ["Proyek kasir", cx, cy + 200, C.or, tPro]];
      n.slice(1).forEach(([s, x, y, col, t0]) => { const u = ramp(l, t0, 0.5); if (u <= 0) return; ctx.strokeStyle = D.hexA(col, 0.8); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(lerp(cx, x, u), lerp(cy, y, u)); ctx.stroke(); });
      n.forEach(([s, x, y, col, t0]) => { const u = t0 < 0 ? 1 : ramp(l, t0 + 0.3, 0.3); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 18, 0, Math.PI * 2); ctx.fill();
        L.t(ctx, s, x, y - 32, 26, { weight: 700, color: C.ink, align: "center" }); ctx.restore(); }); ctx.restore(); }
    if (l > tKur - 0.2) L.pil(ctx, "[[ nama catatan ]]", 600, 940, 40, C.pu, { align: "center", isi: true, a: ramp(l, tKur - 0.2, 0.3) });
  };

  S.b4_6 = function (ctx, b, l, t) {
    const tHia = L.at(b, "bukan hiasan"), tBer = L.at(b, "berhubungan dengan apa"), tMen = L.at(b, "menempel ke pengetahuan lama");
    L.latar(ctx, t);
    const p = L.pop(l, 0.05);
    L.panel(ctx, 110, 160, 1700, 700, { num: "G", title: "pengetahuan Raka", col: C.pu, a: p.a, sp: p.sp });
    const KL = [["Basis data", C.bl], ["Pemrograman web", C.or], ["Proyek kasir", C.ye], ["Jaringan", C.gr]];
    L.graf(ctx, [130, 240, 1660, 600], t, { a: p.a, n: 18, seed: 81, pos: [[0.25, 0.35], [0.7, 0.3], [0.55, 0.72], [0.18, 0.75]], labels: KL, kluster: KL.map(k => k[1]), ls: 26 });
    // simpul baru menempel
    const u = ramp(l, tBer - 0.3, 1.2), x = lerp(1500, 860, eio(u)), y = lerp(760, 560, eio(u));
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; if (u > 0.95) { ctx.strokeStyle = C.cy; ctx.lineWidth = 4; [[545, 450], [1043, 672], [1292, 420]].forEach(([qx, qy]) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(qx, qy); ctx.stroke(); }); }
      D.glow(ctx, x, y, 60, C.cy, 0.6 + 0.3 * Math.sin(t * 4)); ctx.fillStyle = C.cy; ctx.beginPath(); ctx.arc(x, y, 18, 0, Math.PI * 2); ctx.fill(); L.t(ctx, "Foreign key (baru)", x, y - 34, 30, { weight: 800, color: C.cy, align: "center" }); ctx.restore(); }
    if (l > tHia - 0.2 && l < tBer) L.pil(ctx, "link ≠ hiasan", 960, 820, 40, C.pu, { align: "center", isi: true, a: ramp(l, tHia - 0.2, 0.3) });
    if (l > tBer) L.pil(ctx, "“berhubungan dengan apa yang sudah aku tahu?”", 960, 820, 34, C.cy, { align: "center", a: ramp(l, tBer, 0.3) });
    if (l > tMen) L.stempel(ctx, "MENEMPEL", 1520, 760, C.gr, clamp((l - tMen) / 0.4), { size: 44 });
  };

  S.b4_7 = function (ctx, b, l, t) {
    const tUji = L.at(b, "pertanyaan uji"), tBaw = L.at(b, "bagian bawah"), tMis = L.at(b, "apa yang terjadi"), tSem = L.at(b, "sembunyikan dulu");
    L.latar(ctx, t);
    L.langkah(ctx, 150, { on: 3 });
    L.catatan(ctx, 160, 270, 1600, 600, "Foreign key.md", [["# Foreign key", C.cy, -1, 0, { w: 800, size: 44 }], ["(isi, contoh, beda, link)", C.ink3, -1, 0, { size: 28 }], ["", 0, 0, 0, { gap: 30 }],
      ["## Pertanyaan uji", C.gr, tBaw, 0, { w: 800, size: 34 }], ["Apa yang terjadi kalau aku menghapus data pelanggan", C.ink, tMis - 0.2, 1.4, { sans: true, size: 34 }],
      ["yang masih punya transaksi?", C.ink, tMis + 1.2, 1.0, { sans: true, size: 34 }], ["", 0, 0, 0, { gap: 6 }], ["jawaban", C.ink, tSem - 0.4, 0.6, { blok: true, bw: 900, gembok: true, size: 34 }]], l, t, {});
    if (l > tSem) L.pil(ctx, "jawaban disembunyikan", 1500, 820, 32, C.ye, { align: "center", isi: true, a: ramp(l, tSem, 0.3) });
  };

  S.b4_8 = function (ctx, b, l, t) {
    const tCOD = L.at(b, "metode CODE"), tFor = L.at(b, "Tiago Forte"), tCap = L.at(b, "capture"), tBed = L.at(b, "Bedanya"), tUji = L.at(b, "langkah uji"), tPel = L.at(b, "dibutuhkan oleh pelajar");
    L.latar(ctx, t);
    const pc = L.pop(l, tCOD - 0.3);
    if (pc.a > 0) { L.panel(ctx, 110, 170, 1700, 300, { num: "CODE", title: "Building a Second Brain", right: "Tiago Forte", col: C.ma, a: pc.a, sp: pc.sp });
      ctx.save(); ctx.globalAlpha *= pc.a; ["Capture", "Organize", "Distill", "Express"].forEach((s, i) => { const u = ramp(l, tCap - 0.2 + i * 0.35, 0.3); const x = 160 + i * 410;
        ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = C.p2; L.rr(ctx, x, 280, 380, 130, 6); ctx.fill(); L.t(ctx, s[0], x + 30, 380, 84, { weight: 800, color: C.ma }); L.t(ctx, s.slice(1), x + 92, 380, 46, { weight: 700, color: C.ink }); ctx.restore(); }); ctx.restore(); }
    const pb = L.pop(l, tBed - 0.2);
    if (pb.a > 0) { ctx.save(); ctx.globalAlpha *= pb.a; L.t(ctx, "versi kita untuk belajar", 960, 560, 40, { weight: 700, color: C.ink2, align: "center" }); ctx.restore();
      L.langkah(ctx, 600, { on: l > tUji - 0.2 ? 3 : null, n: 4 * pb.a }); }
    if (l > tPel - 0.2) L.pil(ctx, "paling dibutuhkan pelajar", 1460, 760, 34, C.gr, { align: "center", isi: true, a: ramp(l, tPel - 0.2, 0.3) });
  };

  S.b4_9 = function (ctx, b, l, t) {
    const tLim = L.at(b, "lima sampai sepuluh menit"), tJan = L.at(b, "jangan proses semuanya"), tPil = L.at(b, "Pilih saja"), tSis = L.at(b, "biarkan sisanya");
    L.latar(ctx, t);
    if (l > tLim - 0.2) L.pil(ctx, "⏱ 5–10 menit per catatan", 960, 220, 40, C.ye, { align: "center", isi: true, a: ramp(l, tLim - 0.2, 0.3) });
    const pk = ramp(l, tPil - 0.2, 0.8), rd = ramp(l, tSis - 0.2, 0.5);
    for (let i = 0; i < 15; i++) { const pick = i === 2 || i === 7 || i === 11; const x0 = 220 + (i % 5) * 250, y0 = 330 + Math.floor(i / 5) * 160;
      const x = pick ? lerp(x0, 1620, eio(pk)) : x0, y = pick ? lerp(y0, 340 + [2, 7, 11].indexOf(i) * 190, eio(pk)) : y0;
      L.kartu(ctx, x, y, 220, 120, { a: pick ? 1 : 1 - rd * 0.65, judul: "catatan cepat", js: 22, baris: 2, tepi: pick && pk > 0.5 ? C.ye : null });
      if (pick && pk > 0.6) L.t(ctx, "★", x + 96, y - 40, 40, { weight: 800, color: C.ye, align: "center" }); }
    if (l > tJan - 0.2 && l < tPil) L.stempel(ctx, "JANGAN\nSEMUA", 960, 560, C.re, clamp((l - tJan + 0.2) / 0.4), { size: 50 });
  };

  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
