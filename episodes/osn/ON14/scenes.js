/* ON14 Kotak di Dalam Kotak (OSN-K 2025 SMA no. 17–19 "Menyimpan Kotak Penyimpanan"): kotak kubus boleh masuk ke kotak
   yang sisinya lebih besar, setiap kotak berisi paling banyak satu kotak → tumpukan berantai. Banyak yang terlihat
   paling sedikit = banyak kotak dari ukuran yang paling sering muncul (3; BENAR; 19). */
(function () {
  const { C } = Kiko; const H = Kiko.helpers; const U = Kiko.U;
  const { rr, text, panel, label, chip, arrow, check, cross, clamp, lerp, ap, at } = H;
  const { fadeIn, heading } = U;
  const KF = "#D8B27A", KT = "#E8CB98", KS = "#B98D52", KR = "#8A6332";   // kardus: depan, atas, samping, garis
  const S17 = [1, 1, 2, 2, 2, 3, 3, 4, 6, 8];
  const T19 = [[2, 5], [3, 12], [5, 19], [8, 4], [13, 15], [21, 7], [34, 8]];

  /* kubus kardus 3D: x,y = kiri bawah sisi depan, s = sisi (px) */
  function cube(ctx, x, y, s, lab, o = {}) {
    const d = s * 0.32; ctx.save(); ctx.globalAlpha *= o.alpha === undefined ? 1 : o.alpha;
    ctx.lineWidth = Math.max(2, s * 0.03); ctx.strokeStyle = o.rim || KR; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + d, y - s - d); ctx.lineTo(x + s + d, y - s - d); ctx.lineTo(x + s, y - s); ctx.closePath(); ctx.fillStyle = o.top || KT; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + s, y); ctx.lineTo(x + s + d, y - d); ctx.lineTo(x + s + d, y - s - d); ctx.lineTo(x + s, y - s); ctx.closePath(); ctx.fillStyle = o.side || KS; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.rect(x, y - s, s, s); ctx.fillStyle = o.front || KF; ctx.fill(); ctx.stroke();
    // lakban
    ctx.fillStyle = "rgba(140,100,50,0.35)"; ctx.beginPath(); ctx.moveTo(x + s * 0.42, y - s); ctx.lineTo(x + s * 0.42 + d, y - s - d); ctx.lineTo(x + s * 0.58 + d, y - s - d); ctx.lineTo(x + s * 0.58, y - s); ctx.closePath(); ctx.fill();
    if (lab !== undefined && lab !== null && s >= 26) text(ctx, String(lab), x + s / 2, y - s / 2 + s * 0.17, Math.min(64, s * 0.46), { mono: true, weight: 800, align: "center", color: o.ink || "#4A3418" });
    if (o.ring) { ctx.lineWidth = 6; ctx.strokeStyle = o.ring; rr(ctx, x - 10, y - s - d - 10, s + d + 20, s + d + 20, 12); ctx.stroke(); }
    ctx.restore();
  }
  /* tumpukan bersarang (tampak depan, dibuka): sizes menurun; x = tengah, y = dasar; px(s) = sisi; u[i] = kemunculan kotak ke-i */
  function stack(ctx, sizes, x, y, px, o = {}) {
    sizes.forEach((s, i) => {
      const u = o.u ? o.u[i] : 1; if (u <= 0) return;
      const w = px(s), yy = y - i * 8 - (1 - Math.min(1, u)) * 160;
      ctx.save(); ctx.globalAlpha *= Math.min(1, u);
      ctx.fillStyle = i % 2 ? "#E8CB98" : KF; ctx.fillRect(x - w / 2, yy - w, w, w);
      ctx.lineWidth = o.hl && o.hl(s, i) ? 7 : 4; ctx.strokeStyle = o.hl && o.hl(s, i) ? o.hlc || C.red : KR; ctx.strokeRect(x - w / 2, yy - w, w, w);
      // tutup terbuka (hanya kotak terluar)
      if (i === 0 && !o.closed) { ctx.beginPath(); ctx.moveTo(x - w / 2, yy - w); ctx.lineTo(x - w / 2 - w * 0.18, yy - w - w * 0.22); ctx.moveTo(x + w / 2, yy - w); ctx.lineTo(x + w / 2 + w * 0.18, yy - w - w * 0.22); ctx.lineWidth = 4; ctx.strokeStyle = KR; ctx.stroke(); }
      const inner = sizes[i + 1] !== undefined ? px(sizes[i + 1]) : 0, room = w - inner;
      if (room > 24 || i === sizes.length - 1) text(ctx, String(s), x, yy - w + Math.min(46, Math.max(28, room * 0.45)), Math.min(42, Math.max(22, room * 0.38 + (i === sizes.length - 1 ? w * 0.3 : 0))), { mono: true, weight: 800, align: "center", color: o.hl && o.hl(s, i) ? o.hlc || C.red : "#4A3418" });
      ctx.restore();
    });
  }
  const P17 = s => 44 + s * 26;

  Kiko.ON14 = { cube, stack };

  Object.assign(Kiko.SCENES, {
    kardus(ctx, b, l) {
      const m = b.mode;
      if (m === "kait") {
        const tT = at(b, "tujuh"), tM = at(b, "memasukkan"), tS = at(b, "satu"), tB = at(b, "Berapa");
        // 70 kotak di gudang
        const all = []; T19.forEach(([s, n]) => { for (let i = 0; i < n; i++) all.push(s); });
        let k = 0; const seed = i => ((i * 7919) % 70);
        for (let r = 0; r < 7; r++) for (let c = 0; c < 10; c++) {
          const s = all[seed(k++)], w = 18 + Math.sqrt(s) * 7.5, u = ap(l, tT - 0.5 + (r * 10 + c) * 0.015, 0.3);
          if (u > 0) cube(ctx, 140 + c * 80 + (r % 2) * 20 + (64 - w) / 2, 240 + r * 82 + 60, w, null, { alpha: u });
        }
        fadeIn(ctx, ap(l, tT), () => text(ctx, "70 kotak", 540, 190, 56, { disp: true, weight: 800, align: "center" }));
        // demo bersarang
        fadeIn(ctx, ap(l, tM - 0.3), () => {
          const u = ap(l, tM + 0.2, 1.2); stack(ctx, [6, 3], 1380, 680, s => 70 + s * 34, { u: [1, u] });
          text(ctx, "kecil masuk ke yang lebih besar", 1380, 745, 34, { weight: 800, align: "center", color: C.green });
        });
        fadeIn(ctx, ap(l, tS - 0.2), () => chip(ctx, "isi paling banyak 1 kotak", 1380, 96, { size: 34, color: C.white, fill: C.green, stroke: C.green, center: true }));
        fadeIn(ctx, ap(l, tB - 0.3), () => { panel(ctx, 1080, 180, 600, 120, { stroke: C.red, lw: 4 }); text(ctx, "terlihat paling sedikit = ?", 1380, 256, 42, { weight: 800, align: "center", color: C.red }); });
        return;
      }
      if (m === "gudang") {
        const tG = at(b, "gudang"), tK = at(b, "kubus");
        const pos = [[200, 640, 150, 5], [390, 660, 90, 3], [520, 640, 200, 8], [760, 650, 110, 4], [910, 660, 70, 2], [1010, 640, 170, 6], [1220, 660, 60, 1], [1320, 650, 130, 5], [1500, 660, 90, 3], [1630, 640, 150, 6]];
        pos.forEach(([x, y, s, n], i) => cube(ctx, x, y, s, n, { alpha: ap(l, tG - 0.3 + i * 0.1) }));
        fadeIn(ctx, ap(l, tK - 0.3), () => {
          cube(ctx, 520, 640, 200, 8, { ring: C.green });
          ctx.strokeStyle = C.green; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(520, 670); ctx.lineTo(720, 670); ctx.stroke();
          text(ctx, "panjang sisi = 8", 620, 712, 34, { mono: true, weight: 800, align: "center", color: C.green });
          chip(ctx, "kubus: semua sisinya sama panjang", 960, 160, { size: 34, color: C.white, fill: C.green, stroke: C.green, center: true });
        });
        return;
      }
      if (m === "aturan") {
        const tL = at(b, "lebih"), tS = at(b, "sama");
        fadeIn(ctx, ap(l, 0.2), () => { panel(ctx, 160, 150, 760, 600, { stroke: C.green, lw: 3 }); label(ctx, "// BOLEH", 200, 205); });
        const u = ap(l, tL - 0.2, 1.4);
        fadeIn(ctx, ap(l, 0.4), () => {
          stack(ctx, [5], 540, 640, s => 60 + s * 40);
          if (u < 1) cube(ctx, 690 - u * 280, 380 + u * 250, 140, 3, {}); else stack(ctx, [5, 3], 540, 640, s => 60 + s * 40);
          text(ctx, "3 < 5", 540, 710, 40, { mono: true, weight: 800, align: "center", color: C.green });
        });
        check(ctx, 820, 230, 60, C.green, ap(l, tL + 1.2));
        fadeIn(ctx, ap(l, tS - 0.3), () => {
          panel(ctx, 1000, 150, 760, 600, { stroke: C.red, lw: 3 }); label(ctx, "// TIDAK BISA", 1040, 205, { color: C.red });
          cube(ctx, 1160, 560, 180, 3); cube(ctx, 1440, 560, 180, 3);
          text(ctx, "3 = 3", 1380, 710, 40, { mono: true, weight: 800, align: "center", color: C.red });
          cross(ctx, 1660, 230, 54, C.red, ap(l, tS + 0.3));
        });
        return;
      }
      if (m === "susun") {
        const tS = at(b, "satu"), tSe = at(b, "seterusnya"), tM = at(b, "matryoshka");
        fadeIn(ctx, ap(l, tS - 0.3), () => {
          panel(ctx, 160, 150, 680, 600, { stroke: C.red, lw: 3 }); label(ctx, "// ISI 2 KOTAK: TIDAK BOLEH", 200, 205, { color: C.red });
          const x = 500, y = 640, w = 300; ctx.fillStyle = KF; ctx.fillRect(x - w / 2, y - w, w, w); ctx.lineWidth = 4; ctx.strokeStyle = KR; ctx.strokeRect(x - w / 2, y - w, w, w);
          [[x - 70, 110, 3], [x + 70, 110, 3]].forEach(([cx, s, n]) => { ctx.fillStyle = "#E8CB98"; ctx.fillRect(cx - s / 2, y - 8 - s, s, s); ctx.strokeRect(cx - s / 2, y - 8 - s, s, s); text(ctx, String(n), cx, y - 8 - s / 2 + 14, 40, { mono: true, weight: 800, align: "center", color: "#4A3418" }); });
          text(ctx, "8", x, y - w + 50, 42, { mono: true, weight: 800, align: "center", color: "#4A3418" });
          cross(ctx, 760, 240, 54, C.red, ap(l, tS + 0.3));
        });
        fadeIn(ctx, ap(l, tSe - 1.2), () => {
          panel(ctx, 920, 150, 840, 600, { stroke: C.green, lw: 3 }); if (l < tM - 0.3) label(ctx, "// SATU DI DALAM SATU", 960, 205);
          const t0 = tSe - 1.0; stack(ctx, [8, 6, 4, 3, 1], 1340, 700, s => 40 + s * 44, { u: [1, ap(l, t0), ap(l, t0 + 0.4), ap(l, t0 + 0.8), ap(l, t0 + 1.2)] });
          check(ctx, 1680, 240, 60, C.green, ap(l, tSe + 0.4));
        });
        fadeIn(ctx, ap(l, tM - 0.3), () => chip(ctx, "seperti boneka matryoshka", 1340, 172, { size: 32, color: C.white, fill: C.green, stroke: C.green, center: true }));
        return;
      }
      if (m === "tujuan") {
        const tS = at(b, "sesedikit"), tSa = at(b, "Satu"), tL = at(b, "luarnya");
        const ST = [[8, 6, 4, 3, 2, 1], [3, 2, 1], [2]];
        ST.forEach((s, i) => fadeIn(ctx, ap(l, 0.2 + i * 0.2), () => {
          const x = 380 + i * 560, w = P17(s[0]);
          if (l < tSa) stack(ctx, s, x, 640, P17);
          else { stack(ctx, [s[0]], x, 640, P17, { closed: true }); ctx.save(); ctx.globalAlpha *= 0.35; ctx.setLineDash([8, 6]); s.slice(1).forEach((z, k) => { const ww = P17(z); ctx.strokeStyle = KR; ctx.lineWidth = 3; ctx.strokeRect(x - ww / 2, 640 - (k + 1) * 8 - ww, ww, ww); }); ctx.restore(); }
          fadeIn(ctx, ap(l, tL - 0.2), () => { ctx.beginPath(); ctx.arc(x, 640 - w - 40, 26, 0, Math.PI * 2); ctx.fillStyle = C.green; ctx.fill(); text(ctx, "1", x, 640 - w - 30, 28, { mono: true, weight: 800, align: "center", color: C.white }); });
        }));
        fadeIn(ctx, ap(l, tSa - 0.2), () => chip(ctx, "1 tumpukan = 1 kotak terlihat", 960, 110, { size: 34, color: C.white, fill: C.green, stroke: C.green, center: true }));
        fadeIn(ctx, ap(l, tS - 0.3), () => text(ctx, "terlihat dari luar: sesedikit mungkin", 960, 740, 38, { weight: 800, align: "center", color: C.red }));
        return;
      }
      // ---------- soal 17 ----------
      const row17 = (used, hl, y = 230, sc = 0.8) => S17.forEach((s, i) => {
        const w = P17(s) * sc, x = 180 + i * 158 + (130 - w) / 2;
        cube(ctx, x, y, w, s, { alpha: used && used[i] ? 0.18 : 1, ring: hl && hl(s, i) ? C.red : null });
      });
      if (m === "soal17") {
        const tP = at(b, "panjang"), tB = at(b, "Berapa");
        S17.forEach((s, i) => { const u = ap(l, tP + 0.3 + i * 0.38, 0.3); if (u > 0) { const w = P17(s) * 0.8; cube(ctx, 180 + i * 158 + (130 - w) / 2, 420, w, s, { alpha: u }); } });
        fadeIn(ctx, ap(l, tP - 0.3), () => text(ctx, "10 kotak", 960, 160, 56, { disp: true, weight: 800, align: "center" }));
        fadeIn(ctx, ap(l, tB - 0.3), () => { panel(ctx, 460, 540, 1000, 140, { stroke: C.red, lw: 4 }); text(ctx, "Paling sedikit berapa yang terlihat?", 960, 630, 48, { weight: 800, align: "center", color: C.red, fit: 940 }); });
        return;
      }
      if (["tumpuk1", "tumpuk2", "sama", "jawab17"].includes(m)) {
        const A = [9, 8, 7, 6, 3, 0], Bq = [5, 2, 1], Cq = [4];
        let u1 = [1, 1, 1, 1, 1, 1], u2 = [0, 0, 0], u3 = [0];
        if (m === "tumpuk1") { const ts = [at(b, "delapan"), at(b, "enam"), at(b, "empat"), at(b, "tiga"), at(b, "dua"), at(b, "satu")]; u1 = ts.map((t, i) => ap(l, t - 0.2 - (i ? 0 : 0.3))); }
        if (m === "tumpuk2") { const tK = at(b, "kedua"), tKe = at(b, "ketiga"); u2 = [ap(l, tK), ap(l, tK + 0.8), ap(l, tK + 1.6)]; u3 = [ap(l, tKe - 0.5)]; }
        if (m === "sama" || m === "jawab17") { u2 = [1, 1, 1]; u3 = [1]; }
        const used = S17.map((_, i) => (A.includes(i) && u1[A.indexOf(i)] > 0.5) || (Bq.includes(i) && u2[Bq.indexOf(i)] > 0.5) || (Cq.includes(i) && u3[0] > 0.5));
        const tSisa = m === "tumpuk2" ? at(b, "Sisa") : -9;
        row17(used, m === "tumpuk2" ? (s, i) => !used[i] && l > tSisa - 0.2 && l < at(b, "kedua") : m === "sama" ? (s, i) => s === 2 && l > at(b, "ketiga") - 0.3 : null, 300, 0.45);
        const hl = m === "sama" ? (s => s === 2 && l > at(b, "ketiga") - 0.3) : null;
        stack(ctx, A.map(i => S17[i]), 430, 740, P17, { u: u1, hl });
        stack(ctx, Bq.map(i => S17[i]), 960, 740, P17, { u: u2, hl });
        stack(ctx, Cq.map(i => S17[i]), 1400, 740, P17, { u: u3, hl });
        const nVis = (u1[0] > 0 ? 1 : 0) + (u2[0] > 0 ? 1 : 0) + (u3[0] > 0 ? 1 : 0);
        ["tumpukan 1", "tumpukan 2", "tumpukan 3"].forEach((s, i) => fadeIn(ctx, [u1[0], u2[0], u3[0]][i], () => text(ctx, s, [430, 960, 1400][i], 790, 30, { mono: true, weight: 800, align: "center", color: C.mut })));
        chip(ctx, "terlihat: " + nVis, 1700, 330, { size: 36, color: C.white, fill: C.green, stroke: C.green, center: true });
        if (m === "sama") {
          const tT = at(b, "tumpukan"), tK = at(b, "ketiga");
          fadeIn(ctx, ap(l, tK - 0.2), () => chip(ctx, "2 = 2 = 2 → tidak bisa saling masuk", 1180, 400, { size: 30, color: C.white, fill: C.red, stroke: C.red, center: true }));
          fadeIn(ctx, ap(l, at(b, "berbeda") - 0.3), () => text(ctx, "→ paling sedikit 3 tumpukan", 1180, 500, 40, { weight: 800, align: "center", color: C.red }));
        }
        if (m === "jawab17") { fadeIn(ctx, ap(l, at(b, "Jawaban") - 0.2), () => { panel(ctx, 1560, 420, 300, 260, { stroke: C.red, lw: 5 }); label(ctx, "// JAWABAN", 1710, 470, { align: "center" }); text(ctx, "3", 1710, 640, 170, { mono: true, weight: 800, align: "center", color: C.red }); }); }
        return;
      }
      // ---------- soal 18 ----------
      if (m === "soal18") {
        const tB = at(b, "berbeda"), tS = at(b, "satu"), tBe = at(b, "Benar", 2);
        fadeIn(ctx, ap(l, 0.2), () => chip(ctx, "BENAR atau SALAH?", 960, 128, { size: 40, color: C.white, fill: C.ink, stroke: C.ink, center: true }));
        [2, 5, 1, 7, 4, 9, 3].forEach((s, i) => { const w = 40 + s * 18; cube(ctx, 220 + i * 210 + (180 - w) / 2, 460, w, s, { alpha: ap(l, tB - 0.4 + i * 0.1) }); });
        fadeIn(ctx, ap(l, tB - 0.2), () => text(ctx, "semua panjang sisi berbeda-beda", 960, 540, 44, { weight: 800, align: "center" }));
        fadeIn(ctx, ap(l, tS - 0.3), () => { panel(ctx, 360, 580, 1200, 120, { stroke: C.red, lw: 4 }); text(ctx, "yang terlihat paling sedikit hanya 1 kotak?", 960, 658, 44, { weight: 800, align: "center", color: C.red, fit: 1140 }); });
        return;
      }
      if (m === "urut" || m === "jawab18") {
        const Sz = [2, 5, 1, 7, 4, 9, 3], sorted = [...Sz].sort((a, c) => a - c);
        if (m === "urut") {
          const tM = at(b, "mengurutkan"), tSe = at(b, "sesudahnya"); const u = ap(l, tM, 1.4);
          Sz.forEach((s, i) => { const j = sorted.indexOf(s), w = 40 + s * 18; const x = lerp(220 + i * 210, 220 + j * 210, u) + (180 - w) / 2; cube(ctx, x, 500, w, s); });
          fadeIn(ctx, ap(l, tSe - 0.5), () => { for (let j = 0; j < 6; j++) text(ctx, "<", 220 + j * 210 + 195, 560, 50, { mono: true, weight: 800, align: "center", color: C.green }); });
          fadeIn(ctx, ap(l, tM + 1.2), () => chip(ctx, "dari yang terkecil sampai yang terbesar", 960, 130, { size: 34, color: C.white, fill: C.green, stroke: C.green, center: true }));
        } else {
          const tK = at(b, "kotak"), tSa = at(b, "satu"), tJ = at(b, "Jawaban");
          const desc = [...sorted].reverse(); const u = desc.map((_, i) => i === 0 ? 1 : ap(l, tK + (6 - i) * 0.45));
          stack(ctx, desc, 700, 760, s => 50 + s * 52, { u });
          fadeIn(ctx, ap(l, tSa - 0.3), () => chip(ctx, "1 tumpukan → 1 kotak terlihat", 1380, 260, { size: 36, color: C.white, fill: C.green, stroke: C.green, center: true }));
          fadeIn(ctx, ap(l, tJ - 0.2), () => { label(ctx, "// JAWABAN", 1380, 420, { align: "center" }); text(ctx, "BENAR", 1380, 560, 130, { mono: true, weight: 800, align: "center", color: C.red }); });
        }
        return;
      }
      // ---------- soal 19 ----------
      const table = (x, y, hlRow, a = 1, o = {}) => fadeIn(ctx, a, () => {
        panel(ctx, x, y, 470, 90 + T19.length * 62, { stroke: C.green, lw: 3 });
        text(ctx, "Sisi", x + 120, y + 58, 32, { weight: 800, align: "center", color: C.green }); text(ctx, "Banyak", x + 340, y + 58, 32, { weight: 800, align: "center", color: C.green });
        T19.forEach(([s, n], i) => fadeIn(ctx, o.rowA ? o.rowA(i) : 1, () => {
          const yy = y + 120 + i * 62, h = hlRow === i;
          if (h) { rr(ctx, x + 16, yy - 44, 438, 58, 8); ctx.fillStyle = "rgba(210,56,43,0.14)"; ctx.fill(); }
          text(ctx, String(s), x + 120, yy, 40, { mono: true, weight: 800, align: "center", color: h ? C.red : C.ink }); text(ctx, String(n), x + 340, yy, 40, { mono: true, weight: 800, align: "center", color: h ? C.red : C.ink });
        }));
      });
      if (m === "soal19") {
        const tT = at(b, "tabel"), tTu = at(b, "tujuh"), tB = at(b, "Berapa");
        table(160, 120, -1, ap(l, tT - 0.4), { rowA: i => ap(l, tT - 0.3 + i * 0.15) });
        fadeIn(ctx, ap(l, tTu - 0.3), () => { panel(ctx, 760, 160, 1000, 150, { stroke: C.ink, lw: 3 }); text(ctx, "70 kotak", 1260, 262, 72, { disp: true, weight: 800, align: "center" }); });
        fadeIn(ctx, ap(l, tT), () => text(ctx, "5 + 12 + 19 + 4 + 15 + 7 + 8 = 70", 1260, 380, 36, { mono: true, weight: 800, align: "center", color: C.mut }));
        fadeIn(ctx, ap(l, tB - 0.3), () => { panel(ctx, 760, 470, 1000, 140, { stroke: C.red, lw: 4 }); text(ctx, "Paling sedikit berapa yang terlihat?", 1260, 560, 46, { weight: 800, align: "center", color: C.red, fit: 940 }); });
        return;
      }
      if (m === "batas19") {
        const tS = at(b, "sama"), tP = at(b, "paling"), tJ = at(b, "Jadi");
        table(160, 120, l > tP - 0.3 ? 2 : -1);
        fadeIn(ctx, ap(l, tS - 0.3), () => chip(ctx, "ukuran sama → tumpukan berbeda", 1260, 130, { size: 34, color: C.white, fill: C.green, stroke: C.green, center: true }));
        for (let i = 0; i < 19; i++) { const u = ap(l, tP + 0.3 + i * 0.07, 0.3); if (u > 0) cube(ctx, 720 + (i % 10) * 108, 360 + Math.floor(i / 10) * 160, 78, 5, { alpha: u }); }
        fadeIn(ctx, ap(l, tJ - 0.3), () => { panel(ctx, 760, 590, 1000, 120, { stroke: C.red, lw: 4 }); text(ctx, "paling sedikit 19 tumpukan", 1260, 670, 52, { weight: 800, align: "center", color: C.red }); });
        return;
      }
      if (m === "bagi" || m === "isi" || m === "jawab19") {
        // matriks: baris = ukuran (34 di atas), kolom = tumpukan 1..19
        const rows = [...T19].reverse(), x0 = 260, y0 = 170, cw = 76, ch = 70;
        const tB = m === "bagi" ? at(b, "bagikan") : -99;
        fadeIn(ctx, 1, () => { for (let c = 0; c < 19; c++) text(ctx, String(c + 1), x0 + c * cw + cw / 2, y0 - 16, 24, { mono: true, weight: 800, align: "center", color: C.mut }); text(ctx, "tumpukan →", x0 - 20, y0 - 16, 24, { mono: true, weight: 800, align: "right", color: C.mut }); });
        rows.forEach(([s, n], r) => {
          text(ctx, "sisi " + s, x0 - 20, y0 + r * ch + ch * 0.62, 28, { mono: true, weight: 800, align: "right" });
          for (let c = 0; c < n; c++) {
            const u = m === "bagi" ? ap(l, tB + 0.3 + r * 0.45 + c * 0.02, 0.25) : 1; if (u <= 0) continue;
            ctx.save(); ctx.globalAlpha *= u; rr(ctx, x0 + c * cw + 6, y0 + r * ch + 6, cw - 12, ch - 12, 8); ctx.fillStyle = s === 5 ? "#E8CB98" : KF; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = KR; ctx.stroke();
            text(ctx, String(s), x0 + c * cw + cw / 2, y0 + r * ch + ch * 0.62, 24, { mono: true, weight: 800, align: "center", color: "#4A3418" }); ctx.restore();
          }
        });
        if (m === "isi") {
          const tT = at(b, "Tidak"), tK = at(b, "Kotak", 2), tD = at(b, "disusun");
          if (l < tD - 0.3) fadeIn(ctx, ap(l, tT - 0.3), () => chip(ctx, "setiap ukuran ≤ 19 → paling banyak 1 per tumpukan", 960, 70 + 610, { size: 30, color: C.white, fill: C.green, stroke: C.green, center: true }));
          const col = l > tD - 0.3 ? 0 : -1;
          [0, 18].forEach((c, k) => fadeIn(ctx, ap(l, tK - 0.3 + k * 0.6), () => { ctx.lineWidth = 6; ctx.strokeStyle = C.red; rr(ctx, x0 + c * cw + 2, y0 + 2, cw - 4, rows.length * ch - 4, 10); ctx.stroke(); }));
          fadeIn(ctx, ap(l, tD - 0.3), () => text(ctx, "tumpukan 1: 34 ⊃ 21 ⊃ 13 ⊃ 8 ⊃ 5 ⊃ 3 ⊃ 2", 960, 712, 34, { mono: true, weight: 800, align: "center", color: C.red }));
          void col;
        }
        if (m === "jawab19") {
          fadeIn(ctx, ap(l, at(b, "cukup") - 0.3), () => chip(ctx, "19 tumpukan cukup · kurang dari 19 tidak cukup", 960, 690, { size: 30, color: C.white, fill: C.green, stroke: C.green, center: true }));
          fadeIn(ctx, ap(l, at(b, "Jawaban") - 0.2), () => { panel(ctx, 1500, 300, 340, 300, { stroke: C.red, lw: 5, fill: "rgba(255,252,244,0.97)" }); label(ctx, "// JAWABAN", 1670, 360, { align: "center" }); text(ctx, "19", 1670, 540, 160, { mono: true, weight: 800, align: "center", color: C.red }); });
        }
        return;
      }
    },
    konsep_merpati(ctx, b, l) {
      const tS = at(b, "sembilan"), tD = at(b, "delapan"), tP = at(b, "pasti"), tN = at(b, "prinsip");
      heading(ctx, "// KONSEP", "Prinsip sarang merpati", ap(l, tN - 0.3), 140);
      for (let c = 0; c < 18; c++) fadeIn(ctx, ap(l, tD - 0.3), () => { ctx.strokeStyle = C.line; ctx.lineWidth = 3; ctx.strokeRect(150 + c * 90, 330, 80, 260); text(ctx, String(c + 1), 190 + c * 90, 620, 22, { mono: true, weight: 800, align: "center", color: C.mut }); });
      for (let i = 0; i < 19; i++) {
        const u = ap(l, tS + i * 0.08, 0.3); if (u <= 0) continue;
        const c = i < 18 ? i : 6, two = i === 18;
        cube(ctx, 160 + c * 90, two ? 470 : 580, 58, 5, { alpha: u, ring: two && l > tP - 0.3 ? C.red : null });
      }
      fadeIn(ctx, ap(l, tP - 0.3), () => text(ctx, "satu tumpukan mendapat dua kotak 5 → tidak boleh", 960, 300, 38, { weight: 800, align: "center", color: C.red }));
      fadeIn(ctx, ap(l, tN - 0.2), () => chip(ctx, "pigeonhole principle", 960, 650, { size: 34, color: C.white, fill: C.green, stroke: C.green, center: true }));
    },
    konsep_pola(ctx, b, l) {
      const tP = at(b, "Pertama"), tK = at(b, "Kedua"), tB = at(b, "bertemu");
      heading(ctx, "// KONSEP", "Batas bawah bertemu susunan", 1, 130);
      fadeIn(ctx, ap(l, tP - 0.3), () => { panel(ctx, 200, 320, 680, 260, { stroke: C.red, lw: 4 }); text(ctx, "1. Batas bawah", 540, 400, 48, { weight: 800, align: "center", color: C.red }); text(ctx, "tidak mungkin kurang dari 19", 540, 470, 34, { weight: 700, align: "center", color: C.mut }); text(ctx, "≥ 19", 540, 545, 50, { mono: true, weight: 800, align: "center", color: C.red }); });
      fadeIn(ctx, ap(l, tK - 0.3), () => { panel(ctx, 1040, 320, 680, 260, { stroke: C.green, lw: 4 }); text(ctx, "2. Susunan nyata", 1380, 400, 48, { weight: 800, align: "center", color: C.green }); text(ctx, "ada cara dengan 19 tumpukan", 1380, 470, 34, { weight: 700, align: "center", color: C.mut }); text(ctx, "= 19", 1380, 545, 50, { mono: true, weight: 800, align: "center", color: C.green }); });
      fadeIn(ctx, ap(l, tB - 0.3), () => { arrow(ctx, 890, 450, 1030, 450, { color: C.ink }); chip(ctx, "keduanya bertemu → jawaban pasti benar", 960, 640, { size: 34, color: C.white, fill: C.ink, stroke: C.ink, center: true }); });
    }
  });
})();
