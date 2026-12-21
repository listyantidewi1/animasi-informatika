/* D30 bab 4 — Pihak yang mendukung (cuitan peneliti independen, catatan tempel isi argumennya, dua usulan: izin resmi dan melebarkan
   minat ke ilmu alam) lalu tiga kritik yang tetap sah: standar ganda (timbangan pintu publik vs internal, map hasil pemeriksaan
   kosong), salah blokir (lingkaran jangkauan yang terlalu lebar lalu menyempit), dan kepercayaan (jembatan papan yang retak di Juni
   lalu disusun kembali). Disajikan berimbang, tanpa memihak. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d30, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t, pop = L.pop;
  const S = {};
  S.b4_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "ikut kesal", 4.5), tP = at(b, "perlambatan perlu", 8), tC = at(b, "sudah cukup", 14);
    L.judul(ctx, "Pihak yang mendukung", l, 0.3, { y: 175, size: 54, aksen: C.benar });
    L.cuit(ctx, 130, 230, 820, Object.assign({}, L.CUIT_B, { size: 38, rot: -0.015 }));
    L.tempel(ctx, "ia juga ikut kesal", 1060, 230, 700, l, tK, { size: 40, rot: 0.02 });
    L.tempel(ctx, "perlambatan perlu selama aturan yang jelas belum ada", 1060, 400, 700, l, tP, { size: 40, rot: -0.015, warna: "#A8E6C7" });
    L.tempel(ctx, "model sekarang sudah cukup untuk sebagian besar kebutuhan", 1060, 620, 700, l, tC, { size: 40, rot: 0.01, warna: "#C9E4FF" });
  };
  S.b4_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tI = at(b, "izin resmi", 1.5), tB = at(b, "melebarkan minat", 5), tA = at(b, "ilmu alam", 7.5);
    L.judul(ctx, "Dua usulannya", l, 0.2, { y: 175, size: 54, aksen: C.benar });
    const m1 = L.kertasMasuk(l, tI);
    L.kertas(ctx, 170, 260, 720, 520, { a: m1.a, dy: m1.dy, rot: -0.02, warna: "#EAF2FA" }, (x0, y0, w) => {
      ctx.strokeStyle = C.biru; ctx.lineWidth = 6; ctx.strokeRect(x0 + 24, y0 + 24, w - 48, 472);
      t(ctx, "IZIN RESMI", x0 + w / 2, y0 + 110, 54, { weight: 900, color: C.biru, align: "center", ls: 4 });
      t(ctx, "untuk memakai model", x0 + w / 2, y0 + 190, 40, { weight: 700, color: C.tinta, align: "center" });
      t(ctx, "yang sangat kuat", x0 + w / 2, y0 + 240, 40, { weight: 700, color: C.tinta, align: "center" });
      ctx.fillStyle = C.biru; ctx.beginPath(); ctx.arc(x0 + w / 2, y0 + 370, 70, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0 + w / 2 - 30, y0 + 370); ctx.lineTo(x0 + w / 2 - 6, y0 + 394); ctx.lineTo(x0 + w / 2 + 34, y0 + 344); ctx.stroke(); });
    const m2 = L.kertasMasuk(l, tB);
    L.kertas(ctx, 1030, 260, 720, 520, { a: m2.a, dy: m2.dy, rot: 0.02 }, (x0, y0, w) => {
      t(ctx, "lebarkan minat", x0 + w / 2, y0 + 100, 50, { weight: 900, color: C.tinta, align: "center" });
      t(ctx, "ke bidang lain", x0 + w / 2, y0 + 160, 40, { weight: 700, color: C.tinta2, align: "center" }); });
    if (l > tA) { const p = pop(l, tA); ctx.save(); ctx.globalAlpha *= p.a;
      L.orang(ctx, 1260, 690, 0.9, "#2E7A5B", { alat: "tabung" });
      ctx.fillStyle = "#3C9A5F"; ctx.beginPath(); ctx.ellipse(1530, 600, 40, 80, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#215E39"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(1490, 670); ctx.lineTo(1560, 540); ctx.stroke();
      t(ctx, "misalnya ilmu alam", 1390, 760, 38, { weight: 800, color: C.benar, align: "center" }); ctx.restore(); }
  };
  function timbangan(ctx, x, y, mir, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
    ctx.fillStyle = "#8A6A3E"; ctx.fillRect(-10, -300, 20, 300); ctx.fillRect(-110, -10, 220, 20);
    ctx.save(); ctx.translate(0, -290); ctx.rotate(mir); ctx.fillStyle = "#B08A4E"; ctx.fillRect(-300, -8, 600, 16);
    [[-280, "model publik", "dibatasi", C.pelintir], [280, "model internal", "tanpa batas ini", C.biru]].forEach(([px, s1, s2, col]) => {
      ctx.save(); ctx.translate(px, 0); ctx.rotate(-mir); ctx.strokeStyle = "#B08A4E"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-110, 120); ctx.moveTo(0, 0); ctx.lineTo(110, 120); ctx.stroke();
      ctx.fillStyle = "#B08A4E"; ctx.beginPath(); ctx.ellipse(0, 126, 140, 22, 0, 0, Math.PI * 2); ctx.fill();
      L.model(ctx, -135, 0, 270, 110, s1, col, { size: 34 });
      t(ctx, s2, 0, 200, 36, { weight: 900, color: col === C.biru ? C.biru2 : "#F08AB4", align: "center" }); ctx.restore(); });
    ctx.restore(); ctx.restore(); }
  S.b4_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "Kritik pertama", 4), tI = at(b, "model riset internal", 8.5), tJ = at(b, "Anthropic menjawab", 12), tE = at(b, "evaluator luar", 16.5), tP = at(b, "publik belum bisa", 20.5);
    L.judul(ctx, "Kritik 1: standar ganda", l, tK, { y: 175, size: 54, aksen: C.pelintir, kecil: "KRITIK YANG TETAP SAH" });
    const sh = ramp(l, tJ, 0.8);
    timbangan(ctx, lerp(960, 560, sh), 680, lerp(0, 0.12, ramp(l, tI, 1)), ramp(l, tK + 0.5, 0.5));
    L.tempel(ctx, "jawaban Anthropic: temuan di dalam perusahaan bisa dijaga dan diuji", 1150, 230, 650, l, tJ + 0.3, { size: 34, rot: 0.02, warna: "#C9E4FF" });
    L.tempel(ctx, "evaluator luar diberi akses seperti karyawan", 1150, 430, 650, l, tE, { size: 34, rot: -0.015, warna: "#C9E4FF" });
    const m = L.kertasMasuk(l, tP); L.kertas(ctx, 1200, 600, 560, 230, { a: m.a, dy: m.dy, rot: 0.02, warna: "#E8D7A8" }, (x0, y0, w) => {
      t(ctx, "HASIL PEMERIKSAAN", x0 + w / 2, y0 + 70, 34, { weight: 900, color: "#6B5122", align: "center", ls: 3 });
      t(ctx, "belum bisa dilihat publik", x0 + w / 2, y0 + 150, 38, { weight: 800, color: C.pelintir, align: "center" }); });
  };
  S.b4_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "Kritik kedua", 0.3), tM = at(b, "Elon Musk", 3.5), tL = at(b, "terlalu luas", 8), tJ = at(b, "berjanji", 12);
    L.judul(ctx, "Kritik 2: salah blokir", l, tK, { y: 175, size: 54, aksen: C.pelintir });
    const items = [["riset pretraining", 960, 520, true], ["tokenizer", 820, 640, true], ["matematika", 1320, 400, false], ["grafis game", 600, 420, false], ["riset kampus", 1380, 690, false], ["arsitektur", 1110, 650, true]];
    const r = lerp(140, 520, ramp(l, tL - 2, 1.2)) - 330 * ramp(l, tJ, 1.4);
    items.forEach(([s, x, y, sasaran], i) => { const a = ramp(l, tK + 0.3 + i * 0.2, 0.4); if (a <= 0) return; const kena = Math.hypot(x - 960, y - 540) < r;
      L.pil(ctx, s, x, y, kena ? (sasaran ? C.pelintir : C.lebih) : "#4B505B", l, tK + 0.3 + i * 0.2, { size: 30 }); });
    ctx.save(); ctx.strokeStyle = C.lampu; ctx.lineWidth = 6; ctx.setLineDash([20, 14]); ctx.globalAlpha *= ramp(l, tK + 1, 0.5); ctx.beginPath(); ctx.arc(960, 540, Math.max(60, r), 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    L.tempel(ctx, "Elon Musk (dilaporkan media): jangkauan pengamannya terlalu luas", 120, 560, 560, l, tM, { size: 32, rot: -0.02, warna: "#FFD3C2" });
    L.tempel(ctx, "Anthropic: blokir akan dibuat makin akurat", 1290, 765, 520, l, tJ, { size: 32, rot: 0.02, warna: "#C9E4FF" });
    L.sumber(ctx, "Clash Report & QUE.com, 19 Des 2026", ramp(l, tM, 0.5));
  };
  S.b4_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "Kritik ketiga", 0.3), tJ = at(b, "bulan Juni", 3.5), tQ = at(b, "apakah masih ada", 6.5), tB = at(b, "dibangun kembali", 13), tT = at(b, "keterbukaan yang konsisten", 16);
    L.judul(ctx, "Kritik 3: kepercayaan", l, tK, { y: 175, size: 54, aksen: C.pelintir });
    // jembatan papan
    const N = 10, x0 = 260, w = 1400 / N;
    ctx.fillStyle = "#1A120D"; ctx.fillRect(x0 - 40, 640, 1480, 200);
    for (let i = 0; i < N; i++) { const x = x0 + i * w, retak = i === 4 || i === 5, ada = !retak || l > tB + (i - 4) * 1.0 + 1.4, u = retak ? ramp(l, tB + (i - 4) * 1.0 + 1.4, 0.6) : 1;
      if (retak && l > tJ && !ada) { ctx.save(); ctx.globalAlpha *= 1 - ramp(l, tJ, 0.6) * 0.8; ctx.translate(x + w / 2, 600 + ramp(l, tJ, 0.8) * 80); ctx.rotate((i === 4 ? -1 : 1) * 0.4 * ramp(l, tJ, 0.8)); ctx.fillStyle = "#7A5A3C"; ctx.fillRect(-w / 2 + 6, -20, w - 12, 40); ctx.restore(); continue; }
      if (retak && l <= tJ) { ctx.fillStyle = "#8A6A48"; ctx.fillRect(x + 6, 580, w - 12, 40); continue; }
      ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = retak ? "#C49A62" : "#8A6A48"; ctx.fillRect(x + 6, 580 - (1 - u) * 40, w - 12, 40); ctx.restore(); }
    ctx.fillStyle = "#5B4430"; ctx.fillRect(x0 - 40, 560, 1480, 10); ctx.fillRect(x0 - 40, 630, 1480, 10);
    t(ctx, "Juni", x0 + 5 * w, 530, 40, { weight: 900, color: C.pelintir, align: "center", a: ramp(l, tJ, 0.5) * (1 - ramp(l, tB + 1.4, 0.6)) });
    t(ctx, "“Apakah masih ada perubahan yang tidak diumumkan?”", 960, 380, 46, { weight: 800, color: C.krem, align: "center", a: ramp(l, tQ, 0.5), fit: 1700 });
    t(ctx, "dibangun kembali lewat keterbukaan yang konsisten", 960, 860, 44, { weight: 900, color: C.benar, align: "center", a: ramp(l, tT, 0.5) });
  };
  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
