/* ON15 Apel dan Jeruk (OSN-K 2026 SMA no. 23–25): kumpulan keranjang serasi bila sebagian keranjang punya apel = jeruk.
   Trik: setiap keranjang = satu angka (apel − jeruk), serasi = ada himpunan bagian tak kosong berjumlah 0 (subset sum).
   Jawaban: D; 7; 58. */
(function () {
  const { C } = Kiko; const H = Kiko.helpers; const U = Kiko.U;
  const { rr, text, panel, label, chip, arrow, check, cross, clamp, lerp, ap, at } = H;
  const { fadeIn, heading } = U;
  const APL = "#D2382B", JRK = "#E9892B";
  const EXQ = [[1, 4], [0, 1], [5, 3], [6, 2]];
  const OPT = { A: [[1, 0], [0, 2], [3, 0], [0, 4]], B: [[4, 1], [2, 2], [0, 2], [1, 3]], C: [[3, 2], [4, 1], [1, 3], [0, 3]], D: [[1, 2], [5, 0], [0, 3], [3, 1]], E: [[2, 0], [3, 2], [1, 5], [2, 1]] };
  const Q24 = [[1, 4], [2, 3], [5, 0]];
  const d = ([a, j]) => a - j;
  const sg = v => v > 0 ? "+" + v : v < 0 ? "−" + (-v) : "0";

  function apel(ctx, x, y, r) {
    ctx.beginPath(); ctx.arc(x - r * 0.28, y, r * 0.72, 0, Math.PI * 2); ctx.arc(x + r * 0.28, y, r * 0.72, 0, Math.PI * 2); ctx.fillStyle = APL; ctx.fill();
    ctx.lineWidth = r * 0.16; ctx.strokeStyle = "#5B3A1A"; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x, y - r * 0.55); ctx.lineTo(x + r * 0.12, y - r * 1.0); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x + r * 0.42, y - r * 0.9, r * 0.32, r * 0.16, -0.5, 0, Math.PI * 2); ctx.fillStyle = "#3E8E41"; ctx.fill();
    ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.25, r * 0.16, 0, Math.PI * 2); ctx.fillStyle = "rgba(255,255,255,0.45)"; ctx.fill();
  }
  function jeruk(ctx, x, y, r) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = JRK; ctx.fill(); ctx.lineWidth = r * 0.1; ctx.strokeStyle = "#B8601A"; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, r * 0.66, 0, Math.PI * 2); ctx.fillStyle = "#F7B866"; ctx.fill();
    ctx.strokeStyle = "#E9892B"; ctx.lineWidth = r * 0.07; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r * 0.66, y + Math.sin(a) * r * 0.66); ctx.stroke(); }
  }
  /* keranjang: x,y = kiri atas, w×h; isi [apel, jeruk]; o.badge: tampilkan angka; o.sel: diangkat + bingkai hijau */
  function basket(ctx, x, y, w, h, isi, o = {}) {
    const lift = (o.sel || 0) * 18, yy = y - lift;
    ctx.save(); ctx.globalAlpha *= o.alpha === undefined ? 1 : o.alpha;
    rr(ctx, x + 6, yy + 10, w, h, 18); ctx.fillStyle = "rgba(60,45,10,0.14)"; ctx.fill();
    rr(ctx, x, yy, w, h, 18); ctx.fillStyle = "#F3E3C3"; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = o.sel > 0.5 ? C.green : (o.stroke || "#A98250"); ctx.stroke();
    ctx.strokeStyle = "rgba(169,130,80,0.35)"; ctx.lineWidth = 2; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x + 10, yy + k * h / 4); ctx.lineTo(x + w - 10, yy + k * h / 4); ctx.stroke(); }
    const [a, j] = isi, n = a + (typeof j === "number" ? j : 0);
    if (o.x) {   // keranjang soal 24: x apel + 4 jeruk
      text(ctx, "x", x + w * 0.28, yy + h * 0.62, h * 0.42, { mono: true, weight: 800, align: "center", color: APL }); apel(ctx, x + w * 0.28, yy + h * 0.82, h * 0.09);
      for (let k = 0; k < 4; k++) jeruk(ctx, x + w * 0.55 + (k % 2) * h * 0.3, yy + h * 0.32 + Math.floor(k / 2) * h * 0.36, h * 0.13);
    } else if (o.q) {
      text(ctx, "?", x + w / 2, yy + h * 0.7, h * 0.55, { disp: true, weight: 800, align: "center", color: C.mut });
    } else {
      const cols = Math.max(3, Math.ceil(Math.sqrt(n * 2.2))), rows = Math.max(1, Math.ceil(n / cols)), r = Math.min(h / (rows * 2.7), w / (cols * 2.6));
      for (let k = 0; k < n; k++) {
        const c = k % cols, rr_ = Math.floor(k / cols), cx = x + w / 2 + (c - (Math.min(cols, n - rr_ * cols) - 1) / 2) * r * 2.5, cy = yy + h / 2 + (rr_ - (rows - 1) / 2) * r * 2.6;
        if (k < a) apel(ctx, cx, cy, r); else jeruk(ctx, cx, cy, r);
      }
    }
    if (o.badge !== undefined && o.badge > 0) fadeIn(ctx, o.badge, () => {
      const v = o.x ? "x − 4" : sg(d(isi)), col = o.x ? C.ink : d(isi) > 0 ? C.green : d(isi) < 0 ? C.red : C.ink;
      const bw = Math.max(64, v.length * 22 + 24); rr(ctx, x + w / 2 - bw / 2, yy + h + 10, bw, 50, 10); ctx.fillStyle = C.panel; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = col; ctx.stroke();
      text(ctx, v, x + w / 2, yy + h + 47, 34, { mono: true, weight: 800, align: "center", color: col });
    });
    if (o.mark === "ok") check(ctx, x + w - 10, yy - 6, 34, C.green, 1);
    ctx.restore();
  }
  function row(ctx, isi, x, y, w, h, gap, o = {}) { isi.forEach((s, i) => basket(ctx, x + i * (w + gap), y, w, h, s, { badge: o.badge, sel: o.sel ? o.sel(i) : 0, alpha: o.alpha ? o.alpha(i) : 1, x: o.x && i === 3, q: o.q && o.q(i) })); }
  function tile(ctx, n, x, y, col, o = {}) {
    ctx.save(); ctx.globalAlpha *= o.alpha === undefined ? 1 : o.alpha;
    rr(ctx, x - 44, y - 44, 88, 88, 14); ctx.fillStyle = col === APL ? "#F8DAD5" : col === JRK ? "#FBE3C6" : C.panel; ctx.fill(); ctx.lineWidth = o.hl ? 7 : 4; ctx.strokeStyle = o.hl ? C.green : col; ctx.stroke();
    text(ctx, String(n), x, y + 18, 52, { mono: true, weight: 800, align: "center", color: C.ink }); ctx.restore();
  }
  function groups(ctx, A, J, o = {}) {   // dua kelompok angka 1..6: APEL (kiri), JERUK (kanan)
    const y = o.y || 260;
    panel(ctx, 160, y, 760, 300, { stroke: APL, lw: 3 }); panel(ctx, 1000, y, 760, 300, { stroke: JRK, lw: 3 });
    apel(ctx, 215, y + 48, 20); text(ctx, "APEL (+)", 250, y + 60, 32, { mono: true, weight: 800, color: APL });
    jeruk(ctx, 1055, y + 48, 20); text(ctx, "JERUK (−)", 1090, y + 60, 32, { mono: true, weight: 800, color: "#B8601A" });
    A.forEach((n, i) => tile(ctx, n, 240 + i * 110, y + 180, APL, { hl: o.hl && o.hl.includes(n) }));
    J.forEach((n, i) => tile(ctx, n, 1080 + i * 110, y + 180, JRK, { hl: o.hl && o.hl.includes(n) }));
  }
  function eqBox(ctx, s, y, col, u, w = 1000) { fadeIn(ctx, u, () => { panel(ctx, 960 - w / 2, y, w, 100, { stroke: col, lw: 4 }); text(ctx, s, 960, y + 68, 48, { mono: true, weight: 800, align: "center", color: col, fit: w - 40 }); }); }
  function bigAns(ctx, s, u, x, y) { fadeIn(ctx, u, () => { panel(ctx, x - 170, y - 230, 340, 290, { stroke: C.red, lw: 5, fill: "rgba(255,252,244,0.97)" }); label(ctx, "// JAWABAN", x, y - 170, { align: "center" }); text(ctx, s, x, y, 160, { mono: true, weight: 800, align: "center", color: C.red }); }); }
  const BW = 300, BH = 150, BX = 200, BG = 80;   // baris 4 keranjang besar

  Kiko.ON15 = { basket, apel, jeruk };

  Object.assign(Kiko.SCENES, {
    keranjang(ctx, b, l) {
      const m = b.mode;
      if (m === "kait") {
        const tE = at(b, "empat"), tM = at(b, "memilih"), tJ = at(b, "jumlah"), tL = at(b, "lima");
        const small = l > tL - 0.3;
        if (!small) {
          row(ctx, EXQ, BX, 240, BW, BH, BG, { alpha: i => ap(l, tE - 0.3 + i * 0.15), sel: i => l > tM && [0, 1, 3].includes(i) ? 0.5 + 0.5 * Math.sin((l - tM) * 4 + i) : 0 });
          fadeIn(ctx, ap(l, tJ - 0.3), () => { apel(ctx, 760, 560, 34); text(ctx, "= ?", 860, 580, 64, { mono: true, weight: 800, align: "center" }); jeruk(ctx, 960, 560, 34); });
        } else {
          "ABCDE".split("").forEach((k, r) => fadeIn(ctx, ap(l, tL - 0.3 + r * 0.12), () => { text(ctx, k, 250, 190 + r * 120, 50, { mono: true, weight: 800, align: "center", color: C.green }); row(ctx, OPT[k], 310, 120 + r * 120, 200, 90, 40); }));
          fadeIn(ctx, ap(l, tL + 0.8), () => { panel(ctx, 1340, 330, 440, 170, { stroke: C.red, lw: 4 }); text(ctx, "mana yang", 1560, 400, 44, { weight: 800, align: "center", color: C.red }); text(ctx, "tidak seimbang?", 1560, 460, 44, { weight: 800, align: "center", color: C.red }); });
        }
        return;
      }
      if (m === "isi") {
        const tA = at(b, "apel"), tJ = at(b, "jeruk"), tK = at(b, "kosong"), tH = at(b, "hanya");
        fadeIn(ctx, ap(l, 0.2), () => basket(ctx, 260, 200, 420, 200, [3, 2]));
        fadeIn(ctx, ap(l, tA - 0.2), () => { apel(ctx, 780, 260, 30); text(ctx, "apel", 830, 272, 40, { weight: 800, color: APL }); });
        fadeIn(ctx, ap(l, tJ - 0.2), () => { jeruk(ctx, 780, 340, 30); text(ctx, "jeruk", 830, 352, 40, { weight: 800, color: "#B8601A" }); });
        fadeIn(ctx, ap(l, tK - 0.3), () => { basket(ctx, 1200, 200, 380, 200, [0, 0]); cross(ctx, 1390, 300, 90, C.red, ap(l, tK)); text(ctx, "tidak ada yang kosong", 1390, 460, 36, { weight: 800, align: "center", color: C.red }); });
        fadeIn(ctx, ap(l, tH - 0.3), () => { basket(ctx, 260, 520, 360, 170, [4, 0]); basket(ctx, 700, 520, 360, 170, [0, 3]); text(ctx, "boleh hanya apel, atau hanya jeruk", 1440, 620, 36, { weight: 800, align: "center", color: C.green, fit: 680 }); });
        return;
      }
      if (m === "serasi" || m === "contoh") {
        const c = m === "contoh";
        const sel = c ? [at(b, "pertama"), at(b, "kedua"), -1, at(b, "keempat")] : [at(b, "mengambil"), at(b, "mengambil") + 0.3, -1, at(b, "mengambil") + 0.6];
        row(ctx, EXQ, BX, 220, BW, BH, BG, { sel: i => sel[i] < 0 ? 0 : ap(l, sel[i] - 0.2) });
        if (!c) {
          const tS = at(b, "sama");
          fadeIn(ctx, ap(l, at(b, "serasi") - 0.3), () => chip(ctx, "SERASI", 960, 118, { size: 40, color: C.white, fill: C.green, stroke: C.green, center: true }));
          fadeIn(ctx, ap(l, tS - 0.3), () => { panel(ctx, 360, 470, 1200, 200, { stroke: C.green, lw: 3 }); text(ctx, "ambil ≥ 1 keranjang sehingga", 960, 540, 40, { weight: 800, align: "center" }); apel(ctx, 665, 610, 26); text(ctx, "jumlah apel = jumlah jeruk", 980, 622, 40, { weight: 800, align: "center", color: C.green }); jeruk(ctx, 1295, 610, 26); });
        } else {
          const t1 = at(b, "tujuh"), t2 = at(b, "tujuh", 2), tS = at(b, "serasi");
          fadeIn(ctx, ap(l, t1 - 0.3), () => { apel(ctx, 520, 520, 28); text(ctx, "1 + 0 + 6 = 7", 580, 535, 48, { mono: true, weight: 800, color: APL }); });
          fadeIn(ctx, ap(l, t2 - 0.3), () => { jeruk(ctx, 520, 610, 28); text(ctx, "4 + 1 + 2 = 7", 580, 625, 48, { mono: true, weight: 800, color: "#B8601A" }); });
          fadeIn(ctx, ap(l, tS - 0.3), () => { chip(ctx, "SERASI", 1420, 540, { size: 48, color: C.white, fill: C.green, stroke: C.green, center: true }); });
        }
        return;
      }
      if (m === "soal23") {
        const tL = at(b, "lima"), tT = at(b, "tidak");
        "ABCDE".split("").forEach((k, r) => fadeIn(ctx, ap(l, tL - 0.4 + r * 0.15), () => { text(ctx, k, 220, 190 + r * 122, 52, { mono: true, weight: 800, align: "center", color: C.green }); row(ctx, OPT[k], 290, 118 + r * 122, 210, 96, 40); }));
        fadeIn(ctx, ap(l, tT - 0.3), () => { panel(ctx, 1340, 330, 440, 170, { stroke: C.red, lw: 4 }); text(ctx, "Mana yang", 1560, 400, 46, { weight: 800, align: "center", color: C.red }); text(ctx, "TIDAK serasi?", 1560, 462, 46, { weight: 800, align: "center", color: C.red }); });
        return;
      }
      if (m === "selisih") {
        const tA = at(b, "apel"), tN = at(b, "negatif"), tS = at(b, "satu");
        fadeIn(ctx, ap(l, tA - 0.3), () => { panel(ctx, 460, 110, 1000, 110, { stroke: C.ink, lw: 3 }); text(ctx, "angka = banyak apel − banyak jeruk", 960, 182, 44, { mono: true, weight: 800, align: "center", fit: 940 }); });
        fadeIn(ctx, ap(l, tS - 0.5), () => basket(ctx, 330, 290, 420, 200, [1, 4]));
        fadeIn(ctx, ap(l, tS + 0.2), () => text(ctx, "1 − 4", 1080, 420, 80, { mono: true, weight: 800, align: "center" }));
        fadeIn(ctx, ap(l, tN - 0.2), () => { arrow(ctx, 1220, 400, 1330, 400, { color: C.red }); text(ctx, "−3", 1450, 430, 110, { mono: true, weight: 800, align: "center", color: C.red }); });
        fadeIn(ctx, ap(l, tN + 0.8), () => row(ctx, EXQ, 320, 560, 240, 110, 80, { badge: ap(l, tN + 1.0) }));
        return;
      }
      if (m === "nol") {
        const tJ = at(b, "nol"), tC = at(b, "cukup");
        row(ctx, EXQ, BX, 220, BW, BH, BG, { badge: 1, sel: i => [0, 1, 3].includes(i) ? ap(l, tJ - 1.2) : 0 });
        eqBox(ctx, "(−3) + (−1) + 4 = 0", 500, C.green, ap(l, tJ - 0.3), 900);
        fadeIn(ctx, ap(l, tC - 0.3), () => chip(ctx, "cari beberapa angka yang jumlahnya 0", 960, 650, { size: 36, color: C.white, fill: C.green, stroke: C.green, center: true }));
        return;
      }
      if (m === "ab" || m === "ce") {
        const ks = m === "ab" ? ["A", "B"] : ["C", "E"];
        const T = m === "ab" ? [at(b, "Pilihan"), at(b, "Pilihan", 2)] : [at(b, "Pilihan"), at(b, "Pilihan", 2)];
        const W = { A: [[0, 2, 3], "1 + 3 − 4 = 0", at(b, "Satu")], B: [[1], "keranjang 0", at(b, "nol", 2)], C: [[1, 3], "3 − 3 = 0", at(b, "tiga", 2)], E: [[0, 1, 2, 3], "2 + 1 − 4 + 1 = 0", at(b, "jumlahnya")] };
        ks.forEach((k, r) => fadeIn(ctx, ap(l, T[r] - 0.3), () => {
          const y = 150 + r * 300, [ids, eq, tw] = W[k];
          text(ctx, k, 190, y + 90, 64, { mono: true, weight: 800, align: "center", color: C.green });
          row(ctx, OPT[k], 270, y, 250, 115, 50, { badge: 1, sel: i => ids.includes(i) ? ap(l, tw - 0.3) : 0 });
          fadeIn(ctx, ap(l, tw - 0.2), () => { text(ctx, eq, 1640, y + 80, 38, { mono: true, weight: 800, align: "center", color: C.green, fit: 380 }); check(ctx, 1640, y + 150, 50, C.green, ap(l, tw + 0.2)); });
        }));
        return;
      }
      if (m === "jawab23") {
        const tJ = at(b, "jeruknya"), tA = at(b, "apelnya"), tT = at(b, "Tidak"), tAn = at(b, "Jawaban");
        text(ctx, "D", 190, 240, 64, { mono: true, weight: 800, align: "center", color: C.red });
        row(ctx, OPT.D, 270, 150, 250, 115, 50, { badge: 1 });
        fadeIn(ctx, ap(l, tJ - 0.3), () => { panel(ctx, 200, 370, 640, 220, { stroke: JRK, lw: 3 }); jeruk(ctx, 250, 420, 22); text(ctx, "kekurangan dari −1, −3:", 290, 432, 30, { weight: 800, color: "#B8601A" }); text(ctx, "1, 3, 4", 520, 540, 60, { mono: true, weight: 800, align: "center", color: "#B8601A" }); });
        fadeIn(ctx, ap(l, tA - 0.3), () => { panel(ctx, 900, 370, 640, 220, { stroke: APL, lw: 3 }); apel(ctx, 950, 420, 22); text(ctx, "kelebihan dari +5, +2:", 990, 432, 30, { weight: 800, color: APL }); text(ctx, "2, 5, 7", 1220, 540, 60, { mono: true, weight: 800, align: "center", color: APL }); });
        fadeIn(ctx, ap(l, tT - 0.3), () => { text(ctx, "≠", 870, 510, 70, { mono: true, weight: 800, align: "center", color: C.red }); chip(ctx, "tidak ada yang sama → D tidak serasi", 870, 608, { size: 32, color: C.white, fill: C.red, stroke: C.red, center: true }); });
        bigAns(ctx, "D", ap(l, tAn - 0.2), 1720, 600);
        return;
      }
      // ---------- soal 24 ----------
      if (m === "soal24" || m === "angka24") {
        const s = m === "soal24";
        row(ctx, Q24.concat([[0, 4]]), BX, 200, BW, BH, BG, { x: true, badge: s ? 0 : ap(l, at(b, "angka") - 0.2), alpha: i => s ? ap(l, 0.2 + i * 0.15) : 1 });
        if (s) {
          const tX = at(b, "x"), tB = at(b, "berapa");
          fadeIn(ctx, ap(l, tX - 0.3), () => chip(ctx, "keranjang 4: x apel + 4 jeruk", BX + 3 * (BW + BG) + BW / 2, 450, { size: 30, color: C.ink, stroke: C.ink, center: true }));
          fadeIn(ctx, ap(l, tB - 0.3), () => { panel(ctx, 460, 560, 1000, 130, { stroke: C.red, lw: 4 }); text(ctx, "Ada berapa kemungkinan nilai x?", 960, 645, 48, { weight: 800, align: "center", color: C.red }); });
        } else {
          const tT = at(b, "Ketiga"), tH = at(b, "harus");
          fadeIn(ctx, ap(l, tT - 0.3), () => { panel(ctx, 200, 480, 1000, 200, { stroke: C.line }); text(ctx, "dari −3, −1, +5 saja:", 240, 540, 34, { weight: 800, color: C.mut }); text(ctx, "−3  −1  5  −4  2  4  1", 240, 620, 50, { mono: true, weight: 800 }); cross(ctx, 1140, 590, 50, C.red, ap(l, tT + 0.6)); text(ctx, "tidak ada 0", 1040, 540, 30, { weight: 800, color: C.red }); });
          fadeIn(ctx, ap(l, tH - 0.3), () => chip(ctx, "keranjang 4 harus diambil", 1500, 560, { size: 32, color: C.white, fill: C.green, stroke: C.green, center: true }));
        }
        return;
      }
      if (m === "jumlah24" || m === "x24" || m === "jawab24") {
        const SUM = [0, -3, -1, 5, -4, 2, 4, 1], SUB = ["(tidak ada)", "−3", "−1", "+5", "−3 −1", "−3 +5", "−1 +5", "−3 −1 +5"];
        row(ctx, Q24.concat([[0, 4]]), BX, 130, 260, 120, 120, { x: true, badge: 1 });
        const keys = ["nol", "negatif", "negatif", "lima", "negatif", "dua", "empat", "satu"], nth = [1, 1, 2, 1, 3, 1, 2, 1];
        const tS = m === "jumlah24" ? SUM.map((_, i) => at(b, keys[i], nth[i])) : SUM.map(() => -9);
        const tX = m === "x24" ? at(b, "x") : -9, tN = m === "x24" ? at(b, "buang") : -9;
        const xs = SUM.map(s => 4 - s);
        text(ctx, "ambil juga", 250, 380, 28, { weight: 800, color: C.mut }); text(ctx, "jumlahnya", 650, 380, 28, { weight: 800, color: C.mut });
        fadeIn(ctx, m === "jumlah24" ? 0 : 1, () => text(ctx, "x = 4 − jumlah", 1050, 380, 28, { mono: true, weight: 800, color: C.mut }));
        SUM.forEach((s, i) => fadeIn(ctx, m === "jumlah24" ? ap(l, tS[i] - 0.3) : 1, () => {
          const y = 430 + i * 44;
          text(ctx, SUB[i], 250, y, 30, { mono: true, weight: 700, color: C.mut }); text(ctx, sg(s), 650, y, 32, { mono: true, weight: 800 });
          if (m !== "jumlah24") fadeIn(ctx, m === "x24" ? ap(l, tX + 0.3 + i * 0.35) : 1, () => {
            const bad = xs[i] < 0; text(ctx, String(xs[i]).replace("-", "−"), 1100, y, 34, { mono: true, weight: 800, color: bad ? C.red : C.green });
            if (bad && (m === "jawab24" || l > tN - 0.3)) { ctx.strokeStyle = C.red; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(1080, y - 12); ctx.lineTo(1170, y - 12); ctx.stroke(); }
          });
        }));
        if (m === "x24") fadeIn(ctx, ap(l, tN - 0.3), () => chip(ctx, "banyak apel tidak boleh negatif", 1520, 560, { size: 28, color: C.white, fill: C.red, stroke: C.red, center: true }));
        if (m === "jawab24") {
          const tN0 = at(b, "nol"), tY = at(b, "tersisa"), tJ = at(b, "Jawaban");
          fadeIn(ctx, ap(l, tN0 - 0.3), () => chip(ctx, "x = 0 boleh: masih ada 4 jeruk", 1520, 396, { size: 28, color: C.white, fill: C.green, stroke: C.green, center: true }));
          fadeIn(ctx, ap(l, tY - 0.3), () => text(ctx, "0, 2, 3, 4, 5, 7, 8", 1520, 515, 44, { mono: true, weight: 800, align: "center", color: C.green }));
          bigAns(ctx, "7", ap(l, tJ - 0.2), 1520, 860 - 80);
        }
        return;
      }
      // ---------- soal 25 ----------
      if (m === "soal25") {
        const tE = at(b, "enam"), tS = at(b, "sejenis"), tR = at(b, "rencana");
        for (let i = 0; i < 6; i++) fadeIn(ctx, ap(l, tE - 0.2 + i * 0.25), () => {
          const x = 180 + i * 270; basket(ctx, x, 200, 220, 120, [0, 0], { q: true });
          text(ctx, (i + 1) + " buah", x + 110, 370, 34, { mono: true, weight: 800, align: "center" });
        });
        fadeIn(ctx, ap(l, tS - 0.3), () => { panel(ctx, 360, 420, 1200, 100, { stroke: C.line }); apel(ctx, 520, 470, 24); text(ctx, "semua apel  atau  semua jeruk", 960, 485, 40, { weight: 800, align: "center" }); jeruk(ctx, 1400, 470, 24); });
        fadeIn(ctx, ap(l, tR - 0.3), () => { text(ctx, "2⁶ = 64 rencana", 960, 600, 50, { mono: true, weight: 800, align: "center" }); });
        fadeIn(ctx, ap(l, at(b, "berapa") - 0.3), () => chip(ctx, "Ada berapa rencana yang serasi?", 960, 640, { size: 40, color: C.white, fill: C.red, stroke: C.red, center: true }));
        return;
      }
      if (m === "kelompok") {
        const tP = at(b, "positif"), tS = at(b, "serasi");
        fadeIn(ctx, ap(l, 0.2), () => groups(ctx, [1, 4, 6], [2, 3, 5], { hl: l > tS - 0.3 ? [1, 4, 5] : [] }));
        fadeIn(ctx, ap(l, tP - 0.3), () => text(ctx, "apel = positif · jeruk = negatif", 960, 210, 36, { weight: 800, align: "center", color: C.mut }));
        eqBox(ctx, "1 + 4 = 5 → serasi", 600, C.green, ap(l, tS - 0.2), 800);
        return;
      }
      if (m === "semua") {
        const tSe = at(b, "semua"), tD = at(b, "dua");
        const all = l < tD - 0.6;
        fadeIn(ctx, ap(l, tSe - 0.3), () => groups(ctx, all ? [1, 2, 3, 4, 5, 6] : [], all ? [] : [1, 2, 3, 4, 5, 6]));
        eqBox(ctx, "semua sejenis → tidak serasi", 600, C.red, ap(l, tSe + 0.4), 900);
        fadeIn(ctx, ap(l, tD - 0.3), () => chip(ctx, "tidak serasi: 2", 960, 150, { size: 40, color: C.white, fill: C.red, stroke: C.red, center: true }));
        return;
      }
      if (m === "sama12") {
        const tM = at(b, "m"), tK = at(b, "kurang"), tSe = at(b, "selalu");
        groups(ctx, [1, 2, 3, 4], [5, 6], { hl: l > tK - 0.3 ? [1, 4, 5] : l > tM - 0.3 ? [5] : [] });
        if (l < tSe - 0.3) fadeIn(ctx, ap(l, 0.3), () => text(ctx, "1 dan 2 sekelompok", 960, 210, 36, { weight: 800, align: "center", color: C.mut }));
        fadeIn(ctx, ap(l, tM - 0.2), () => text(ctx, "m = 5 (terkecil di kelompok lain)", 1380, 620, 30, { mono: true, weight: 800, align: "center", color: "#B8601A" }));
        eqBox(ctx, "1 + (m − 1) = m  →  1 + 4 = 5", 660, C.green, ap(l, tK - 0.2), 1000);
        fadeIn(ctx, ap(l, tSe - 0.3), () => chip(ctx, "selalu serasi", 960, 168, { size: 36, color: C.white, fill: C.green, stroke: C.green, center: true }));
        return;
      }
      if (m === "beda12") {
        const tK = at(b, "k"), tSa = at(b, "satu", 3);
        groups(ctx, [1, 3, 4], [2, 5, 6], { hl: l > tK - 0.3 ? [1, 4, 5] : [] });
        fadeIn(ctx, ap(l, 0.3), () => text(ctx, "1 dan 2 berbeda kelompok", 960, 210, 36, { weight: 800, align: "center", color: C.mut }));
        eqBox(ctx, "1 + k = k + 1  →  1 + 4 = 5", 640, C.green, ap(l, tSa - 0.3), 1000);
        return;
      }
      if (m === "sisa") {
        const tL = at(b, "lima"), tT = at(b, "Tiga"), tH = at(b, "Hanya");
        const R = [[[2], [1, 3, 4, 5, 6], "", false], [[2, 3], [1, 4, 5, 6], "2 + 3 = 5", true], [[2, 3, 4], [1, 5, 6], "2 + 3 = 5", true], [[2, 3, 4, 5], [1, 6], "2 + 4 = 6", true], [[2, 3, 4, 5, 6], [1], "", false]];
        text(ctx, "JERUK", 500, 150, 30, { mono: true, weight: 800, align: "center", color: "#B8601A" }); text(ctx, "APEL", 1000, 150, 30, { mono: true, weight: 800, align: "center", color: APL });
        R.forEach(([J, A, eq, ok], i) => fadeIn(ctx, ap(l, tL - 0.3 + i * 0.25), () => {
          const y = 230 + i * 112;
          J.forEach((n, k) => tile(ctx, n, 300 + k * 96, y, JRK)); A.forEach((n, k) => tile(ctx, n, 800 + k * 96, y, APL));
          const show = ok ? l > tT - 0.3 : l > tH - 0.3;
          if (show) { if (ok) { text(ctx, eq, 1530, y + 14, 40, { mono: true, weight: 800, align: "center", color: C.green }); check(ctx, 1730, y, 46, C.green, 1); } else { text(ctx, "tidak serasi", 1530, y + 14, 38, { weight: 800, align: "center", color: C.red }); cross(ctx, 1730, y, 40, C.red, 1); } }
        }));
        return;
      }
      if (m === "jawab25") {
        const tB = at(b, "dibalik"), tE = at(b, "enam"), tS = at(b, "serasi", 2), tJ = at(b, "Jawaban");
        const items = [["semua sejenis", "2"], ["1 apel sendiri / 2 jeruk sendiri", "2"], ["dibalik: 1 jeruk / 2 apel", "2"]];
        items.forEach(([s, n], i) => fadeIn(ctx, ap(l, (i < 2 ? 0.2 + i * 0.3 : tB - 0.3)), () => { const y = 200 + i * 100; panel(ctx, 200, y, 1000, 80, { stroke: C.red, lw: 3 }); text(ctx, s, 240, y + 54, 36, { weight: 800, fit: 820 }); text(ctx, n, 1160, y + 56, 44, { mono: true, weight: 800, align: "right", color: C.red }); }));
        eqBox(ctx, "tidak serasi = 2 + 2 + 2 = 6", 530, C.red, ap(l, tE - 0.3), 900);
        eqBox(ctx, "serasi = 64 − 6 = 58", 660, C.green, ap(l, tS - 0.3), 900);
        bigAns(ctx, "58", ap(l, tJ - 0.2), 1590, 560);
        return;
      }
    },
    konsep_subset(ctx, b, l) {
      const tS = at(b, "subset"), tT = at(b, "targetnya"), tD = at(b, "dynamic");
      heading(ctx, "// KONSEP", "Subset sum", ap(l, tS - 0.3), 120);
      const N = [-3, 7, -1, 4, 2, -6], pick = [0, 2, 3];
      N.forEach((v, i) => fadeIn(ctx, ap(l, 0.3 + i * 0.1), () => { const x = 330 + i * 250, h = pick.includes(i) && l > tT - 0.3; rr(ctx, x - 90, 300, 180, 130, 16); ctx.fillStyle = h ? C.greenBg : C.panel; ctx.fill(); ctx.lineWidth = h ? 6 : 3; ctx.strokeStyle = h ? C.green : C.line; ctx.stroke(); text(ctx, sg(v), x, 390, 64, { mono: true, weight: 800, align: "center", color: h ? C.green : C.ink }); }));
      eqBox(ctx, "target 0:  (−3) + (−1) + 4 = 0", 480, C.green, ap(l, tT - 0.2), 1000);
      fadeIn(ctx, ap(l, tD - 0.3), () => chip(ctx, "data besar → dynamic programming", 960, 640, { size: 36, color: C.white, fill: C.ink, stroke: C.ink, center: true }));
    },
    konsep_selisih(ctx, b, l) {
      const tD = at(b, "dua"), tS = at(b, "satu"), tP = at(b, "penjumlahan");
      heading(ctx, "// KONSEP", "Dua besaran menjadi satu selisih", 1, 120);
      fadeIn(ctx, ap(l, tD - 0.3), () => { basket(ctx, 300, 320, 400, 190, [5, 3]); text(ctx, "apel 5, jeruk 3", 500, 590, 36, { weight: 800, align: "center", color: C.mut }); });
      fadeIn(ctx, ap(l, tS - 0.3), () => { arrow(ctx, 760, 420, 1000, 420, { color: C.ink }); text(ctx, "+2", 1250, 460, 150, { mono: true, weight: 800, align: "center", color: C.green }); text(ctx, "satu angka", 1250, 560, 36, { weight: 800, align: "center", color: C.mut }); });
      fadeIn(ctx, ap(l, tP - 0.3), () => chip(ctx, "soal rumit → soal penjumlahan biasa", 960, 640, { size: 36, color: C.white, fill: C.green, stroke: C.green, center: true }));
    }
  });
})();
