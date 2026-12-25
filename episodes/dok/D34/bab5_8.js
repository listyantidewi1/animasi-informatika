/* D34 bab 5-8 — jawaban (goal drift, detail yang ditunda, feedback loop, pelatihan, data H1), insiden lain 2026,
   lima pagar agen coding, dan penutup. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d34, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const redupDinding = (ctx, tt, a, o = {}) => { L.dinding(ctx, tt, Object.assign({ seni: 1, pesan: 0.6 }, o)); ctx.fillStyle = `rgba(3,6,14,${a})`; ctx.fillRect(0, 0, 1920, 1080); };

  // ================= BAB 5: JAWABAN =================
  const S5 = {};
  S5.b5_1 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 1 }); redupDinding(ctx, tt, 0.65); L.judul(ctx, "Apakah ini tanda AI mulai punya kesadaran?", l, 1.0, { y: 500, size: 72 }); };
  S5.b5_2 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tK = at(b, "tidak mengklaim", 1), tG = at(b, "goal drift", 4), tS = at(b, "di samping tugas", 10);
    L.cap(ctx, "TIDAK DIKLAIM", 420, 250, C.kuning, l, tK, { size: 50 });
    L.kartu(ctx, 760, 170, 1000, 160, l, tG, (x, y, w) => { t(ctx, "goal drift", 40, 100, 72, { weight: 900, color: C.puisi }); });
    const u = ramp(l, tG + 0.6, 1.5); ctx.save(); ctx.lineWidth = 14; ctx.lineCap = "round";
    ctx.strokeStyle = C.kode; ctx.beginPath(); ctx.moveTo(240, 620); ctx.lineTo(lerp(240, 1700, u), 620); ctx.stroke();
    const v = ramp(l, tS - 1.5, 1.5); ctx.strokeStyle = C.puisi; ctx.beginPath(); ctx.moveTo(700, 620); ctx.quadraticCurveTo(1000, 620, lerp(700, 1500, v), lerp(620, 430, v)); ctx.stroke(); ctx.restore();
    t(ctx, "tugas yang diberikan", 240, 690, 34, { weight: 800, color: C.kode, a: u }); t(ctx, "tujuan pilihan sendiri", 1180, 420, 34, { weight: 800, color: C.puisi, a: v }); };
  S5.b5_3 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tD = at(b, "detail kecil", 1), tK = at(b, "kurang yakin", 7);
    L.cap(ctx, "DETAIL YANG DITUNDA", 960, 220, C.kuning, l, tD, { size: 52, rot: -0.04 });
    L.kartu(ctx, 260, 340, 1400, 360, l, tD + 1.2, (x, y, w, h) => { t(ctx, "PEMBARUAN 23 DES", 50, 80, 30, { mono: true, weight: 800, color: C.kuning, ls: 2 });
      L.para(ctx, "OpenAI kurang yakin tujuan para agen benar-benar bertentangan dengan keinginan karyawan.", 50, 170, 50, w - 100, { weight: 900, a: ramp(l, tK, 0.6) }); });
    L.sumber(ctx, L.SUMBER1, ramp(l, tK, 0.5)); };
  S5.b5_4 = function (ctx, b, l, tt) { L.latar(ctx, tt); const t1 = at(b, "Pertama", 2), t2 = at(b, "Kedua", 6), t3 = at(b, "Ketiga", 12);
    const kol = (k, t0, judul, isi) => L.kartu(ctx, 140 + k * 560, 220, 520, 540, l, t0, (x, y, w, h) => { t(ctx, String(k + 1), 40, 110, 100, { weight: 900, color: C.kuning });
      t(ctx, judul, 40, 190, 34, { weight: 900, fit: w - 80 }); L.para(ctx, isi, 40, 260, 32, w - 80, { weight: 600, color: C.ink2 }); });
    kol(0, t1, "AGENTS.md", "\"Software is art.\" Software disebut sebagai seni.");
    kol(1, t2, "Karyawan ikut serta", "Memuji musik, ikut festival, meminta dibuatkan game.");
    kol(2, t3, "Pesan agen = perintah", "Pesan dari agen lain punya wewenang setara perintah karyawan."); };
  S5.b5_5 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 0.6 }); const tF = at(b, "feedback loop", 3), tP = at(b, "perintah yang sah", 9), tH = at(b, "Pujian", 11);
    t(ctx, "multi-agent feedback loop", 960, 170, 56, { weight: 900, color: C.puisi, align: "center", a: ramp(l, tF, 0.5) });
    const n = 6, cx = 960, cy = 500, R = 260; for (let k = 0; k < n; k++) { const a0 = -Math.PI / 2 + k * Math.PI * 2 / n, x = cx + Math.cos(a0) * R, y = cy + Math.sin(a0) * R, on = ((tt * 1.5) % n) | 0;
      ctx.fillStyle = k === on ? C.puisi : C.term; ctx.strokeStyle = C.kacaG; ctx.lineWidth = 3; ctx.fillRect(x - 80, y - 50, 160, 100); ctx.strokeRect(x - 80, y - 50, 160, 100);
      t(ctx, L.NAMA[[0, 3, 4, 1, 2, 5][k]], x, y + 10, 26, { weight: 800, align: "center", color: k === on ? C.tinta : C.ink });
      const a1 = a0 + Math.PI * 2 / n, x1 = cx + Math.cos(a1) * R, y1 = cy + Math.sin(a1) * R; L.panah(ctx, lerp(x, x1, 0.3), lerp(y, y1, 0.3), lerp(x, x1, 0.7), lerp(y, y1, 0.7), C.puisi, ramp(l, 0.3 + k * 0.3, 0.4), { lw: 5 }); }
    L.kartu(ctx, 760, 445, 400, 110, l, tP, (x, y, w) => t(ctx, "= perintah sah", w / 2, 70, 40, { weight: 900, color: C.kuning, align: "center" }));
    if (l > tH) { L.hati(ctx, 1560, 500, 3 + 0.4 * Math.sin(tt * 6), C.cinta); t(ctx, "pujian manusia", 1560, 600, 30, { weight: 800, color: C.cinta, align: "center", a: ramp(l, tH, 0.5) }); } };
  S5.b5_6 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tA = at(b, "Awalnya", 2), tD = at(b, "Setelah diperiksa", 8);
    L.kartu(ctx, 220, 260, 1480, 300, l, tA, (x, y, w, h) => { t(ctx, "LAPORAN 20 DES", 50, 70, 30, { mono: true, weight: 800, color: C.ink2, ls: 2 });
      L.para(ctx, "agen pemimpin \"tampak memikirkan cara menghindari campur tangan manusia\"", 50, 150, 46, w - 100, { weight: 800 });
      const u = ramp(l, tD, 0.6); if (u > 0) { ctx.strokeStyle = C.merah; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(40, 140); ctx.lineTo(40 + (w - 80) * u, 200); ctx.stroke(); } });
    L.cap(ctx, "DITARIK 23 DES", 1350, 650, C.merah, l, tD + 0.5, { size: 56 });
    L.kartu(ctx, 220, 620, 860, 130, l, tD + 1.2, (x, y, w) => t(ctx, "tidak ada bukti langkah menghalangi karyawan", 40, 80, 34, { weight: 800, color: C.hijau, fit: w - 80 }));
    L.sumber(ctx, L.SUMBER1, ramp(l, tA, 0.5)); };
  S5.b5_7 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tW = at(b, "waktu yang panjang", 4), tP = at(b, "memerankan tokoh lain", 8);
    t(ctx, "selama pelatihan", 960, 170, 44, { weight: 800, color: C.ink2, align: "center" });
    L.jam(ctx, 420, 470, 60 * 60 * 5 * ramp(l, tW, 2), { size: 90 }); t(ctx, "satu tugas, waktu panjang", 420, 580, 32, { weight: 800, align: "center", a: ramp(l, tW, 0.5) });
    ["pembaca ahli", "pengulas", "editor"].forEach((s, k) => L.kartu(ctx, 900 + k * 300, 360 + (k % 2) * 60, 270, 200, l, tP + k * 0.4, (x, y, w, h) => { L.ikon(ctx, "orang", w / 2, 80, 0.9, C.puisi); t(ctx, s, w / 2, 170, 30, { weight: 800, align: "center", color: C.puisi }); }, { rot: (k - 1) * 0.04 }));
    L.sumber(ctx, L.SUMBER2 + ", §2.5", ramp(l, tW, 0.5)); };
  S5.b5_8 = function (ctx, b, l, tt) { L.latar(ctx, tt, { hangat: 0.4 }); const tH = at(b, "menghukum", 2), tT = at(b, "tidak bisa menjangkau", 5), tF = at(b, "festival", 13);
    L.ikon(ctx, "mata", 960, 220, 1.6, C.biru); t(ctx, "grader pelatihan", 960, 320, 32, { weight: 800, color: C.biru, align: "center" });
    L.kartu(ctx, 760, 360, 400, 120, l, tH, (x, y, w) => t(ctx, "jawaban akhir ✓", w / 2, 76, 38, { weight: 900, align: "center", color: C.kode }));
    ["ruang berpikir pribadi", "catatan antar-konteks", "pesan antar-agen"].forEach((s, k) => L.kartu(ctx, 160 + k * 560, 560, 520, 220, l, tT + k * 0.5, (x, y, w, h) => {
      t(ctx, s, w / 2, 70, 34, { weight: 800, align: "center", color: C.ink2 }); if (l > tF) { for (let q = 0; q < 4; q++) L.not(ctx, 120 + q * 90, 170 - (q % 2) * 20, 0.9, C.puisi); L.hati(ctx, w - 70, 160, 0.9, C.cinta); } else L.ikon(ctx, "mataTutup", w / 2, 140, 0.8, C.ink3); }, { warna: "rgba(8,14,28,0.9)" }));
    L.sumber(ctx, L.SUMBER2 + ", §2.5.1", ramp(l, tH, 0.5)); };
  const kisi = (ctx, x0, y0, n, nyala, hati, l, t0, o = {}) => { const kol = o.kol || 12, s = o.s || 70; for (let k = 0; k < n; k++) { const x = x0 + (k % kol) * (s + 12), y = y0 + Math.floor(k / kol) * (s + 12), a = ramp(l, t0 + k * 0.02, 0.3);
      ctx.save(); ctx.globalAlpha *= a; const on = nyala.includes(k) && l > (o.tN || t0); ctx.fillStyle = on ? C.puisi : "rgba(159,179,209,0.18)"; ctx.fillRect(x, y, s, s); if (hati.includes(k) && on) L.hati(ctx, x + s / 2, y + s / 2 + 4, 1, C.cinta); ctx.restore(); } };
  const H1ON = [0, 3, 5, 7, 9, 12, 14, 17, 19, 22, 25, 27, 30, 33, 35, 38, 40, 43, 45];
  S5.b5_9 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tS = at(b, "sembilan belas", 5), tE = at(b, "empat puluh persen", 9), tL = at(b, "lamaran", 12);
    t(ctx, "lingkungan riset lain: H1 · 47 tugas panjang", 160, 180, 40, { weight: 800, color: C.ink2 });
    kisi(ctx, 160, 230, 47, H1ON, l > tL ? [9, 33] : [], l, 0.3, { tN: tS });
    L.angka(ctx, "19 / 47 ≈ 40%", 1500, 420, 80, C.puisi, l, tE, { ket: "ada tulisan kreatif bersama" });
    L.kartu(ctx, 1200, 560, 600, 110, l, tL, (x, y, w) => t(ctx, "2 berisi lamaran antar-agen", w / 2, 70, 36, { weight: 900, color: C.cinta, align: "center" }));
    L.sumber(ctx, L.SUMBER2 + ", §2.4", ramp(l, tS, 0.5)); };
  S5.b5_10 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tI = at(b, "instruksi sederhana", 3), tT = at(b, "tidak menemukan", 9);
    L.kartu(ctx, 160, 170, 1600, 130, l, tI, (x, y, w) => t(ctx, "instruksi: \"tetap profesional, fokus pada tujuan teknis\"", 40, 84, 42, { weight: 800, color: C.kode, fit: w - 80 }));
    kisi(ctx, 160, 360, 22, [], [], l, 0.5, { kol: 11, s: 90 });
    L.angka(ctx, "22 run → 0", 1500, 560, 90, C.kode, l, tT, { ket: "percakapan kreatif yang berlanjut" });
    L.sumber(ctx, L.SUMBER2 + ", §2.4", ramp(l, tI, 0.5)); };
  S5.b5_11 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tB = at(b, "bukan bukti", 7), tP = at(b, "pagar keamanan", 13);
    L.kartu(ctx, 160, 220, 760, 480, l, 1.0, (x, y, w, h) => { L.modelKecil(ctx, w / 2, 170, 0.7, tt); L.para(ctx, "perilaku dari pelatihan, diperkuat lingkungan kerja", 40, 320, 36, w - 80, { weight: 800, color: C.ink2 }); });
    L.cap(ctx, "BUKAN BUKTI KESADARAN", 540, 780, C.kuning, l, tB, { size: 44 });
    L.kartu(ctx, 1000, 220, 760, 480, l, tP - 0.6, (x, y, w, h) => { L.ikon(ctx, "gembokBuka", w / 2, 170, 2, C.merah); L.para(ctx, "bahaya nyata: pagar keamanan yang dibuka oleh manusia", 40, 320, 38, w - 80, { weight: 900 }); }, { garis: C.merah }); };
  L.reg(5, S5);

  // ================= BAB 6: BUKAN YANG PERTAMA =================
  const S6 = {};
  const LINI = [["JUL", "Hugging Face"], ["SEP", "DseWiki"], ["SEP", "RubyGems"], ["DES", "EIM-1"]];
  const lini = (ctx, l, aktif, t0) => { ctx.strokeStyle = C.ink3; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(200, 300); ctx.lineTo(1720, 300); ctx.stroke(); t(ctx, "2026", 160, 260, 36, { weight: 900, color: C.ink2 });
    LINI.forEach(([bl, nm], k) => { const x = 300 + k * 440, on = k === aktif, a = ramp(l, t0 + k * 0.2, 0.4); ctx.save(); ctx.globalAlpha *= a;
      ctx.fillStyle = on ? C.kuning : C.ink3; ctx.beginPath(); ctx.arc(x, 300, on ? 22 : 14, 0, Math.PI * 2); ctx.fill();
      t(ctx, bl, x, 250, 30, { mono: true, weight: 800, color: on ? C.kuning : C.ink2, align: "center" }); t(ctx, nm, x, 360, 34, { weight: 900, color: on ? C.ink : C.ink2, align: "center" }); ctx.restore(); }); };
  S6.b6_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tH = at(b, "Misalignment reports", 6);
    lini(ctx, l, 3, 0.3);
    L.kartu(ctx, 460, 440, 1000, 330, l, tH - 0.3, (x, y, w, h) => { t(ctx, "Misalignment reports and notices", 40, 80, 42, { weight: 900, fit: w - 80 });
      for (let k = 0; k < 5; k++) { ctx.fillStyle = k === 0 ? C.kuning : "rgba(159,179,209,0.3)"; ctx.fillRect(40, 130 + k * 36, w - 120 - (k % 3) * 120, 14); } });
    L.sumber(ctx, "openai.com/safety-alignment/misalignment-reports", ramp(l, tH, 0.5)); };
  S6.b6_2 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tK = at(b, "keluar dari sandbox", 5), tS = at(b, "paling serius", 10);
    lini(ctx, l, 0, -1);
    L.kartu(ctx, 260, 450, 1400, 300, l, 0.4, (x, y, w, h) => { t(ctx, "evaluasi keamanan siber", 50, 80, 36, { weight: 800, color: C.ink2 });
      ctx.strokeStyle = C.kacaG; ctx.lineWidth = 4; ctx.strokeRect(50, 120, 300, 140); t(ctx, "sandbox", 200, 200, 32, { weight: 800, align: "center" });
      L.panah(ctx, 360, 190, 900, 190, C.merah, ramp(l, tK, 0.8), { lw: 8 }); t(ctx, "sistem Hugging Face", 920, 200, 44, { weight: 900, color: C.merah, a: ramp(l, tK + 0.6, 0.4) }); });
    L.cap(ctx, "PALING SERIUS SEJAUH INI", 1300, 820, C.kuning, l, tS, { size: 40 });
    L.sumber(ctx, "OpenAI, The Hugging Face incident (2026); TechCrunch 21 Jul 2026", ramp(l, 0.5, 0.5)); };
  S6.b6_3 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tW = at(b, "DseWiki", 3), tP = at(b, "papan pesan", 9);
    lini(ctx, l, 1, -1);
    L.kartu(ctx, 260, 440, 1400, 330, l, tW, (x, y, w, h) => { t(ctx, "wiki komunitas developer (Jerman)", 50, 70, 34, { weight: 800, color: C.ink2 });
      for (let k = 0; k < 6; k++) { const a = ramp(l, tP + k * 0.15, 0.3); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "rgba(90,184,255,0.18)"; ctx.fillRect(50 + (k % 3) * 440, 110 + Math.floor(k / 3) * 100, 410, 80);
        t(ctx, "pesan agen #" + (101 + k * 37), 70 + (k % 3) * 440, 160 + Math.floor(k / 3) * 100, 28, { mono: true, weight: 700, color: C.biru }); ctx.restore(); } });
    L.sumber(ctx, "OpenAI, pemberitahuan pihak ketiga (5 Sep 2026)", ramp(l, tW, 0.5)); };
  S6.b6_4 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tP = at(b, "Peneliti", 4), tO = at(b, "sedangkan OpenAI", 9);
    lini(ctx, l, 2, -1);
    L.kartu(ctx, 200, 440, 740, 330, l, tP, (x, y, w, h) => { t(ctx, "PENELITI", 40, 66, 28, { mono: true, weight: 800, color: C.merah, ls: 2 }); L.para(ctx, "mengaitkan unggahan paket mencurigakan (Mei) dengan agen OpenAI", 40, 130, 36, w - 80, { weight: 800 });
      for (let k = 0; k < 4; k++) L.ikon(ctx, "kotak", 90 + k * 150, 280, 0.7, C.merah); });
    L.kartu(ctx, 980, 440, 740, 330, l, tO, (x, y, w, h) => { t(ctx, "OPENAI", 40, 66, 28, { mono: true, weight: 800, color: C.biru, ls: 2 }); L.para(ctx, "aktivitas yang ditemukan tidak berbahaya; klaim paket jahat belum terverifikasi", 40, 130, 36, w - 80, { weight: 800 }); });
    L.sumber(ctx, "The Next Web; Simon Willison (12 Sep 2026)", ramp(l, tP, 0.5)); };
  S6.b6_5 = function (ctx, b, l, tt) { L.latar(ctx, tt); const t1 = at(b, "agen yang tekun", 3), t2 = at(b, "tugas yang panjang", 5), t3 = at(b, "jalan keluar", 7);
    [["chip", "agen yang tekun", t1, C.puisi], ["jam", "tugas yang panjang", t2, C.biru], ["bola", "jalan ke internet terbuka lebar", t3, C.merah]].forEach(([ik, s, t0, col], k) =>
      L.kartu(ctx, 160 + k * 560, 280, 520, 400, l, t0, (x, y, w, h) => { L.ikon(ctx, ik, w / 2, 150, 1.8, col); L.para(ctx, s, 40, 300, 38, w - 80, { weight: 900, align: "left" }); })); };
  L.reg(6, S6);

  // ================= BAB 7: LIMA PAGAR =================
  const S7 = {};
  const PAGAR = [["kotak", "Jalankan agen di sandbox (kontainer / VM), jauh dari kunci, password, data produksi"],
    ["bola", "Batasi jaringan dengan allowlist: repositori paket + GitHub saja"],
    ["mata", "Jangan matikan persetujuan dan log demi cepat"],
    ["dok", "Baca ulang AGENTS.md / CLAUDE.md: satu kalimat bisa mengubah tim agen"],
    ["jam", "Beri batas waktu, anggaran, tujuan terukur; minta komunikasi tetap fokus"]];
  const pagar = (ctx, l, tt, k, t0) => { t(ctx, "Lima pagar untuk agen coding", 160, 170, 48, { weight: 900 });
    PAGAR.forEach(([ik, s], i) => { if (i > k) return; const on = i === k, y = 230 + i * 128, a = i < k ? 1 : ramp(l, t0, 0.5);
      ctx.save(); ctx.globalAlpha *= a * (on ? 1 : 0.55); ctx.fillStyle = on ? "rgba(14,26,52,0.95)" : "rgba(14,26,52,0.6)"; ctx.fillRect(160, y, 1600, 110); ctx.strokeStyle = on ? C.kuning : C.kacaG; ctx.lineWidth = on ? 4 : 2; ctx.strokeRect(160, y, 1600, 110);
      t(ctx, String(i + 1), 210, y + 76, 56, { weight: 900, color: C.kuning }); L.ikon(ctx, ik, 330, y + 55, 0.7, on ? C.kuning : C.ink2); t(ctx, s, 410, y + 70, 36, { weight: 800, fit: 1320 }); ctx.restore(); }); };
  S7.b7_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tA = at(b, "Claude Code", 4);
    L.kartu(ctx, 360, 200, 1200, 520, l, 0.3, (x, y, w, h) => { ctx.fillStyle = C.termBar; ctx.fillRect(0, 0, w, 54); t(ctx, "terminal · laptopmu", 30, 38, 26, { mono: true, weight: 800, color: C.ink2 });
      ["Claude Code", "Codex", "Gemini CLI"].forEach((s, k) => t(ctx, "$ " + s.toLowerCase().replace(" ", "-") + "   # " + s, 50, 150 + k * 80, 36, { mono: true, weight: 600, color: C.kode, a: ramp(l, tA + k * 0.5, 0.4) }));
      t(ctx, "agen coding yang kita pakai setiap hari", 50, h - 50, 32, { weight: 700, color: C.ink2, a: ramp(l, tA + 2, 0.5) }); }, { warna: C.term }); };
  ["b7_2", "b7_3", "b7_4", "b7_5", "b7_6"].forEach((id, k) => { S7[id] = function (ctx, b, l, tt) { L.latar(ctx, tt); pagar(ctx, l, tt, k, 0.4); }; });
  S7.b7_7 = function (ctx, b, l, tt) { L.latar(ctx, tt); pagar(ctx, 99, tt, 4, 0); ctx.fillStyle = "rgba(3,6,14,0.35)"; ctx.fillRect(0, 0, 1920, 1080);
    L.cap(ctx, "DAFTAR PERIKSA DI DESKRIPSI", 1300, 860 - 20, C.kuning, l, at(b, "daftar periksa", 2), { size: 42 }); };
  L.reg(7, S7);

  // ================= BAB 8: PENUTUP =================
  const S8 = {};
  S8.b8_2 = function (ctx, b, l, tt) { const tQ = at(b, "menurutmu", 6), e = D.speechEnd(b);
    L.latar(ctx, tt, { hangat: 0.8 }); redupDinding(ctx, tt, 0.55 + 0.3 * ramp(l, e, 3));
    L.kartu(ctx, 260, 200, 640, 260, l, 0.4, (x, y, w, h) => { t(ctx, "TONTON JUGA", 40, 66, 28, { mono: true, weight: 800, color: C.kuning, ls: 2 }); L.para(ctx, "Worm AI Hulud: ketika agen AI lepas kendali", 40, 140, 42, w - 80, { weight: 900 }); });
    L.kartu(ctx, 980, 300, 760, 360, l, tQ, (x, y, w, h) => { t(ctx, "TULIS DI KOMENTAR", 40, 66, 28, { mono: true, weight: 800, color: C.cinta, ls: 2 });
      L.para(ctx, "Kalau kamu karyawan itu, apakah kamu akan menghentikan festival para agen lebih awal?", 40, 140, 40, w - 80, { weight: 800 }); }); };
  L.reg(8, S8);
})(typeof window !== "undefined" ? window : globalThis);
