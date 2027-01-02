/* D40 bab 0 — Kait "hitung mundur": dua tanggal (8 Des tambalan, 24 Des KTP berhenti) dengan penghitung hari 0→16; denah Dukcapil
   terkunci .sorry; lingkungan uji Google disalin; dua gedung dijaga tetapi kebobolan; pintu samping yang jarang diperhatikan; janji praktik. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d40, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  S.b0_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tM = at(b, "Microsoft", 1.5), tK = at(b, "layanan KTP", 4.5), t5 = at(b, "lima ratus", 5.5);
    L.tanggal(ctx, 250, 300, "8", "DES", l, tM - 0.3, { col: "#2E7D5B", ket: "tambalan terbit" });
    L.tanggal(ctx, 1500, 300, "24", "DES", l, tK - 0.3, { col: C.merah2, ket: "layanan KTP berhenti", ketCol: C.merah });
    const x0 = 440, x1 = 1480, y = 395, u = clamp((l - tM) / Math.max(0.5, tK - tM));
    ctx.strokeStyle = C.garis2; ctx.lineWidth = 3; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, u), y); ctx.stroke(); ctx.setLineDash([]);
    for (let d = 0; d <= 16; d++) { const x = lerp(x0, x1, d / 16); if (d / 16 > u + 0.001) break; ctx.fillStyle = d === 16 ? C.merah : C.garis; ctx.fillRect(x - 2, y - 16, 4, 32); }
    const n = Math.round(16 * u);
    if (l > tM) L.angka(ctx, String(n), 960, 330, 150, n === 16 ? C.merah : C.lampu, l, tM, { sub: "hari" });
    if (l > t5) L.anot(ctx, 700, 560, 520, 150, l, t5, (w, h) => { t(ctx, "514", 40, 100, 80, { weight: 900, color: C.lampu }); L.para(ctx, "kabupaten dan kota", 200, 70, 34, w - 220, { weight: 700 }); });
  };
  S.b0_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { merah: 0.12 * ramp(l, at(b, "Sorry.", 5), 0.8) });
    const tD = at(b, "server Dukcapil", 4), tS = at(b, "Sorry.", 5.5), k = ramp(l, tS - 0.3, 0.5);
    L.kepala(ctx, "24 Desember 2026, sehari sebelum Natal", l, 0.1, { size: 48 });
    L.ruang(ctx, 200, 280, 900, 480, "", { lampu: 1 - 0.7 * k, merah: k, col: k > 0.5 ? C.merah : C.garis });
    t(ctx, "SERVER DUKCAPIL", 650, 340, 40, { weight: 900, align: "center", color: k > 0.5 ? C.merah : C.garis, ls: 2 });
    for (let i = 0; i < 5; i++) L.server(ctx, 300 + i * 175, 540, 0.95, tt, { a: ramp(l, tD - 0.6 + i * 0.12, 0.4), kunci: ramp(l, tS - 0.2 + i * 0.1, 0.35) });
    const FILES = ["data_penduduk.db", "layanan.config", "arsip_2026.zip"];
    FILES.forEach((f, i) => { const u = ramp(l, tS + 0.2 + i * 0.35, 0.4); if (u <= 0) return;
      L.anot(ctx, 1200, 300 + i * 150, 560, 110, null, null, (w, h) => { t(ctx, f, 30, 68, 34, { mono: true, weight: 700, color: C.garis }); const x2 = 30 + 34 * 0.62 * f.length;
        t(ctx, ".sorry", x2, 68, 34, { mono: true, weight: 900, color: C.merah, a: u }); }, { a: u, aksen: C.merah }); });
  };
  S.b0_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "menyalin kode", 3.5), tG = at(b, "milik Google", 6);
    L.kepala(ctx, "Malam Natal yang sama, di belahan dunia yang lain", l, 0.1, { size: 46 });
    // bola dunia garis
    ctx.save(); ctx.translate(360, 530); ctx.strokeStyle = C.garis2; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 170, 0, Math.PI * 2); ctx.stroke();
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(0, 0, 170 * Math.abs(Math.cos((i * 0.35 + tt * 0.2) % Math.PI)), 170, 0, 0, Math.PI * 2); ctx.stroke(); }
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(-170 * Math.cos(i * 0.5), i * 60); ctx.lineTo(170 * Math.cos(i * 0.5), i * 60); ctx.stroke(); } ctx.restore();
    L.ruang(ctx, 720, 290, 700, 470, "", { lampu: 0.55, a: ramp(l, 0.6, 0.5) });
    t(ctx, "SERVER MILIK GOOGLE", 1070, 350, 38, { weight: 900, align: "center", color: C.garis, ls: 2, a: ramp(l, 0.6, 0.5) });
    L.server(ctx, 900, 560, 1.05, tt, { a: ramp(l, 0.8, 0.5) }); L.server(ctx, 1240, 560, 1.05, tt, { a: ramp(l, 1.0, 0.5) });
    L.agen(ctx, lerp(560, 1070, eout(clamp((l - 1.2) / 1.5))), 530, 1.3, tt, { a: ramp(l, 1.2, 0.4) });
    ["Gemini", "Gemini"].forEach((s2, i) => { const u = eio(clamp((l - tK - i * 0.4) / 1.3)); if (u <= 0) return; const x = lerp(i ? 1240 : 900, 1650, u), y = lerp(560, 360 + i * 200, u);
      L.anot(ctx, x - 110, y - 50, 220, 100, null, null, (w, h) => { t(ctx, "kode", w / 2, 44, 30, { weight: 800, align: "center", color: C.lampu }); t(ctx, s2, w / 2, 82, 26, { mono: true, weight: 700, align: "center" }); }, { aksen: C.merah }); });
  };
  S.b0_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tG = at(b, "Google punya", 0.3), tD = at(b, "Dukcapil ditangani", 3), tN = at(b, "kebobolan", 6);
    L.gedung(ctx, 520, 560, 0.95, "DUKCAPIL + BSSN", tt, { a: ramp(l, tD - 0.4, 0.5), samping: ["", ""] });
    L.gedung(ctx, 1380, 560, 0.95, "GOOGLE", tt, { a: ramp(l, tG, 0.5), samping: ["", ""] });
    L.stempel(ctx, "KEBOBOLAN", 520, 420, l, tN, { size: 56 }); L.stempel(ctx, "KEBOBOLAN", 1380, 420, l, tN + 0.3, { size: 56, rot: 0.06 });
    if (l > tN + 0.6) t(ctx, "pada minggu yang sama", 960, 225, 46, { weight: 800, align: "center", color: C.lampu, a: ramp(l, tN + 0.6, 0.5) });
  };
  S.b0_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "Padahal", 3), tJ = at(b, "jenis pintu yang sama", 5), tJr = at(b, "jarang diperhatikan", 7);
    const so = ramp(l, tJ, 0.6);
    L.gedung(ctx, 520, 560, 0.95, "DUKCAPIL + BSSN", tt, { samping: ["?", ""], sorot: so });
    L.gedung(ctx, 1380, 560, 0.95, "GOOGLE", tt, { samping: ["?", ""], sorot: so });
    if (l < tP) { ctx.strokeStyle = C.redup; ctx.lineWidth = 4; ctx.setLineDash([10, 12]); ctx.beginPath(); ctx.moveTo(960, 300); ctx.lineTo(960, 800); ctx.stroke(); ctx.setLineDash([]);
      t(ctx, "tidak berhubungan?", 960, 250, 40, { weight: 800, align: "center", color: C.garis2 }); }
    else { const u = ramp(l, tJ + 0.4, 0.8); ctx.strokeStyle = C.merah; ctx.lineWidth = 5; ctx.setLineDash([14, 10]);
      ctx.beginPath(); ctx.moveTo(520 + 0.95 * 320, 560 + 0.95 * 40); ctx.quadraticCurveTo(960, 880, lerp(520 + 0.95 * 320, 1380 + 0.95 * 320, u), 560 + 0.95 * 40); ctx.stroke(); ctx.setLineDash([]);
      if (l > tJr) t(ctx, "pintu yang jarang diperhatikan", 960, 250, 46, { weight: 900, align: "center", color: C.merah, a: ramp(l, tJr, 0.5) }); }
  };
  S.b0_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "server milik kita sendiri", 3), tA = at(b, "aman dan legal", 6);
    L.kepala(ctx, "Di akhir video: praktik", l, 0.1);
    L.ruang(ctx, 180, 300, 760, 460, ["server milikmu", "sekolah.example"], { lampu: 0.5, size: 40 });
    // kaca pembesar memindai
    const u = (l * 0.35) % 1, mx = 260 + 600 * (0.5 + 0.5 * Math.sin(u * Math.PI * 2)), my = 420 + 160 * Math.sin(u * Math.PI * 4);
    ctx.save(); ctx.strokeStyle = C.lampu; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(mx, my, 70, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(mx + 50, my + 50); ctx.lineTo(mx + 120, my + 120); ctx.stroke(); ctx.restore();
    L.terminal(ctx, 990, 300, 800, 330, [{ at: tS - 0.5, cmd: "python3 cek_server_lupa.py daftar.txt --periksa", dur: 1.6 }], l, tt, { cwd: "~", size: 23, a: ramp(l, tS - 0.8, 0.5) });
    L.stempel(ctx, "AMAN DAN LEGAL", 1410, 720, l, tA, { size: 44, col: C.hijau, rot: -0.04 });
  };
  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
