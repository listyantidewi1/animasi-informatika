/* D19 — adegan tokoh (gaya kartun): Raka + robot peserta mengisi kait, transisi, dan momen lucu.
   Menimpa adegan informatif untuk beat yang ada di P; beat lain tetap memakai adegan bab*.js (bukti uji: log, kode, video). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C, { clamp, lerp, eio, eout } = D, ramp = L.ramp, TAU = Math.PI * 2;
  const P = {};
  const RB = L.RB = { q4: { col: C.lokal, s: 0.7, lab: "4B" }, q9: { col: C.lokal, s: 0.9, lab: "9B" }, n30: { col: C.lokal, s: 1.3, lab: "30B" },
    nf: { col: C.cloud, s: 1, lab: "FREE" }, glm: { col: C.cloud, s: 1, lab: "GLM" }, opus: { col: C.claude, s: 1.05, lab: "OPUS" }, haiku: { col: C.claude, s: 0.88, lab: "HAIKU" } };
  const at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  // robot berdiri dengan kaki di garis lantai
  const rob = (ctx, id, x, lantai, t, o = {}) => { const r = RB[id], s = (o.s || r.s) * (o.k || 1); L.robot(ctx, x, lantai - 128 * s, s, t, Object.assign({ col: r.col, label: r.lab }, o)); };
  // panggung gelap dengan lantai dan sorot lampu
  L.panggung = function (ctx, t, o = {}) {
    L.latar(ctx, "gelap", t); const lt = o.lantai || 800;
    const fg = ctx.createLinearGradient(0, lt, 0, 1080); fg.addColorStop(0, "#1B1A17"); fg.addColorStop(1, "#0E0E0C"); ctx.fillStyle = fg; ctx.fillRect(0, lt, 1920, 1080 - lt);
    ctx.fillStyle = "rgba(238,238,236,0.10)"; ctx.fillRect(0, lt, 1920, 3);
    (o.sorot || []).forEach(([x, col]) => { const rg = ctx.createRadialGradient(x, lt, 10, x, lt, 330); rg.addColorStop(0, D.hexA(col || "#FFE7B0", 0.22)); rg.addColorStop(1, D.hexA(col || "#FFE7B0", 0)); ctx.fillStyle = rg; ctx.fillRect(x - 340, lt - 340, 680, 680); });
  };

  // ---------- bab 0 ----------
  P.b0_1 = function (ctx, b, l, t) {
    L.kamar(ctx, t, {});
    const tK = at(b, "Kami penasaran", 8.2);
    L.laptop(ctx, 1010, 690, 0.62, l, t, { layar: (c, x, y, w, h) => { c.fillStyle = "#FFF"; c.fillRect(x + 40, y + 120, w - 80, 70);
      const q = "claude code gratis", n = Math.floor(q.length * ramp(l, 0.3, 1.4)); L.t(c, q.slice(0, n), x + 64, y + 168, 34, { weight: 600, color: C.inkT }); } });
    L.raka(ctx, 640, 700, 1.15, t, { duduk: true, pose: l < tK ? "ketik" : L.poseDari("ketik", "tanya", (l - tK) / 0.5), eks: l < tK ? "kagum" : "bingung" });
    ctx.save(); ctx.globalAlpha *= 1 - ramp(l, tK - 0.3, 0.3); L.ucap(ctx, "GRATIS?! Serius?", 180, 250, 420, 560, 420, l, 1.6, { size: 44 }); ctx.restore();
    L.ucap(ctx, "...tapi laptopku cuma RAM 16 GB.", 120, 230, 600, 600, 420, l, tK, { size: 36, bg: "#E8F1FF" });
  };

  // ---------- bab 1: peserta ----------
  const GRUP3 = [["lokal", ["q4", "q9", "n30"], 330, "LOKAL", "di laptop · Rp0"], ["cloud", ["nf", "glm"], 960, "CLOUD", "OpenRouter · gratis / murah"], ["claude", ["opus", "haiku"], 1590, "CLAUDE ASLI", "langganan · patokan"]];
  function papanRobot(ctx, b, l, t, o = {}) {
    L.panggung(ctx, t, { lantai: 780 });
    GRUP3.forEach(([k, ids, cx, n, sub], gi) => { const a = o.muncul ? ramp(l, o.muncul[gi], 0.5) : 1; if (a <= 0) return; const G = L.GRUP[k], fk = o.fokus ? (o.fokus === k ? 1 : 0.3) : 1;
      ctx.save(); ctx.globalAlpha *= a * fk; ctx.fillStyle = D.hexA(G.col, 0.13); ctx.beginPath(); ctx.roundRect(cx - 290, 160, 580, 700, 30); ctx.fill();
      ctx.fillStyle = G.col; ctx.fillRect(cx - 290, 160, 580, 8);
      L.t(ctx, n, cx, 236, 44, { mono: true, weight: 800, color: G.col, align: "center" }); L.t(ctx, sub, cx, 280, 26, { weight: 600, color: C.ink2G, align: "center" });
      ids.forEach((id, i) => { const p = o.muncul ? L.pop(l, o.muncul[gi] + 0.15 + i * 0.18) : { a: 1, sp: 1 }; if (p.a <= 0) return;
        const x = cx + (i - (ids.length - 1) / 2) * (ids.length === 3 ? 170 : 250), ek = o.eks ? o.eks(id) : "senang";
        rob(ctx, id, x, 790, t, { eks: ek, a: p.a, fase: i + gi * 2, lompat: (1 - p.sp) * 50, k: 1.25 * lerp(0.6, 1, p.sp) }); });
      ctx.restore(); });
  }
  P.b1_3 = function (ctx, b, l, t) { const t1 = at(b, "Kelompok pertama", 4); papanRobot(ctx, b, l, t, { muncul: [0.3, 1.0, 1.6], fokus: l > t1 ? "lokal" : null }); };
  P.b1_4 = function (ctx, b, l, t) {
    papanRobot(ctx, b, l, t, { fokus: "cloud" });
    L.ucap(ctx, "Aku gratis!", 610, 330, 250, 845, 520, l, at(b, "Nemotron versi", 8), { size: 34 });
    L.ucap(ctx, "Aku murah!", 1010, 330, 250, 1075, 520, l, at(b, "GLM lima", 10.5), { size: 34 });
  };
  P.b1_5 = function (ctx, b, l, t) { papanRobot(ctx, b, l, t, { fokus: "claude" }); L.ucap(ctx, "Kami dari langganan.", 1380, 320, 420, 1530, 520, l, at(b, "dari langganan", 4.5), { size: 34 }); };
  P.b1_6 = function (ctx, b, l, t) {
    const tT = at(b, "Tentu tidak", 3), tP = at(b, "Karena itu", 7.5), tK = at(b, "Yang benar-benar", 11.5);
    L.panggung(ctx, t, { lantai: 800, sorot: [[700], [1220]] });
    const f1 = 1 - ramp(l, tP - 0.2, 0.4);
    if (f1 > 0.01) { ctx.save(); ctx.globalAlpha *= f1;
      // ring tinju: Opus besar vs 4B kecil
      ctx.strokeStyle = C.merah; ctx.lineWidth = 6; [520, 580, 640].forEach(y => { ctx.beginPath(); ctx.moveTo(420, y); ctx.lineTo(1500, y); ctx.stroke(); });
      rob(ctx, "opus", 700, 800, t, { k: 1.5, eks: "fokus", lengan: "angkat" }); rob(ctx, "q4", 1220, 800, t, { k: 1, eks: l > tT ? "keringat" : "bingung" });
      L.t(ctx, "VS", 960, 560, 90, { weight: 900, color: C.kuning, align: "center" });
      // piala dicoret
      const pa = L.pop(l, tT); if (pa.a > 0) { ctx.save(); ctx.globalAlpha *= pa.a; ctx.translate(960, 300); ctx.scale(lerp(1.4, 1, pa.sp), lerp(1.4, 1, pa.sp));
        ctx.fillStyle = C.kuning; ctx.beginPath(); ctx.moveTo(-60, -70); ctx.lineTo(60, -70); ctx.quadraticCurveTo(60, 20, 0, 30); ctx.quadraticCurveTo(-60, 20, -60, -70); ctx.fill(); ctx.fillRect(-12, 30, 24, 40); ctx.fillRect(-50, 66, 100, 18);
        ctx.strokeStyle = C.gagal; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-90, -100); ctx.lineTo(90, 100); ctx.moveTo(90, -100); ctx.lineTo(-90, 100); ctx.stroke(); ctx.restore(); }
      ctx.restore(); }
    const f2 = ramp(l, tP, 0.5); if (f2 > 0.01) { ctx.save(); ctx.globalAlpha *= f2;
      // garis patokan dipegang Opus dan Haiku
      ctx.setLineDash([24, 16]); ctx.strokeStyle = C.claude; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(380, 330); ctx.lineTo(1800, 330); ctx.stroke(); ctx.setLineDash([]);
      rob(ctx, "opus", 200, 500, t, { k: 0.9, eks: "senang", lengan: "angkat" }); rob(ctx, "haiku", 320, 500, t, { k: 0.9, eks: "senang", lengan: "angkat" });
      L.t(ctx, "PATOKAN", 1800, 300, 40, { mono: true, weight: 800, color: C.claude, align: "right" });
      const k2 = ramp(l, tK, 0.5); if (k2 > 0.01) { ctx.save(); ctx.globalAlpha *= k2;
        [[["q4", "q9", "n30"], 760, "KELAS Rp0 · LOKAL", C.lokal], [["nf", "glm"], 1430, "KELAS CLOUD MURAH", C.cloud]].forEach(([ids, cx, n, col]) => {
          ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx - 300, 420, 600, 400, 24); ctx.stroke(); L.t(ctx, n, cx, 470, 32, { mono: true, weight: 800, color: col, align: "center" });
          ids.forEach((id, i) => { const x = cx + (i - (ids.length - 1) / 2) * 170; rob(ctx, id, x, 790, t, { k: 0.7, eks: "fokus", fase: i }); if (i < ids.length - 1) L.t(ctx, "vs", x + 85, 700, 34, { weight: 900, color: C.kuning, align: "center" }); }); });
        ctx.restore(); }
      ctx.restore(); }
  };
  P.b1_7 = function (ctx, b, l, t) {
    const tK = at(b, "kandang lawan", 7), tN = at(b, "Perbandingan yang", 10);
    L.panggung(ctx, t, { lantai: 800 });
    const f1 = 1 - ramp(l, tN - 0.2, 0.4);
    if (f1 > 0.01) { ctx.save(); ctx.globalAlpha *= f1;
      // tribun penuh bendera oranye (pendukung tuan rumah)
      for (let r = 0; r < 3; r++) for (let i = 0; i < 22; i++) { const x = 60 + i * 86 + (r % 2) * 40, y = 250 + r * 90, w = Math.sin(t * 5 + i + r) * 10;
        ctx.fillStyle = r % 2 ? "#3A2E2A" : "#2E2622"; ctx.beginPath(); ctx.arc(x, y + 40, 22, 0, TAU); ctx.fill();
        ctx.strokeStyle = "#776"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 18, y + 30); ctx.lineTo(x + 18, y - 20); ctx.stroke(); ctx.fillStyle = C.claude; ctx.beginPath(); ctx.moveTo(x + 18, y - 20); ctx.lineTo(x + 52 + w, y - 10); ctx.lineTo(x + 18, y); ctx.fill(); }
      ctx.fillStyle = C.claude; ctx.fillRect(560, 150, 800, 70); L.t(ctx, "KANDANG CLAUDE CODE", 960, 200, 44, { mono: true, weight: 800, color: "#1A1512", align: "center" });
      // tim tamu masuk lapangan
      const m = ramp(l, tK - 0.8, 2.2);
      ["glm", "nf", "q9"].forEach((id, i) => { const x = lerp(-200 - i * 200, 700 + i * 260, m); rob(ctx, id, x, 790, t, { k: 0.85, eks: l > tK ? "keringat" : "bingung", fase: i, label: "TAMU" }); });
      L.lencana(ctx, "TIM TAMU", 1560, 520, C.cloud, l, tK, { size: 48, rot: 0.05 });
      ctx.restore(); }
    const f2 = ramp(l, tN, 0.5); if (f2 > 0.01) { ctx.save(); ctx.globalAlpha *= f2;
      L.laptop(ctx, 560, 640, 0.6, l, t, {}); rob(ctx, "nf", 560, 790, t, { col: C.lokal, label: "30B", eks: "keringat", k: 0.9 });
      // awan
      ctx.fillStyle = "#1E3550"; [[1300, 430, 110], [1420, 400, 140], [1550, 440, 110], [1420, 480, 120]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); });
      rob(ctx, "nf", 1420, 790, t, { eks: "senang", k: 0.9 });
      L.t(ctx, "DI LAPTOP", 560, 260, 40, { mono: true, weight: 800, color: C.lokal, align: "center" }); L.t(ctx, "DI CLOUD", 1420, 260, 40, { mono: true, weight: 800, color: C.cloud, align: "center" });
      L.t(ctx, "=", 990, 600, 120, { weight: 900, color: C.inkG, align: "center" }); L.t(ctx, "model yang sama: nemotron-3.5-lightning", 990, 850, 34, { mono: true, weight: 700, color: C.ink2G, align: "center" });
      ctx.restore(); }
  };

  // ---------- bab 2: context window ----------
  P.b2_5 = function (ctx, b, l, t) {
    const t64 = at(b, "enam puluh empat", 10), tK = at(b, "Kalau terlalu kecil", 14.5);
    L.panggung(ctx, t, { lantai: 820 });
    // gulungan prompt sistem yang sangat panjang
    const pj = ramp(l, 0.6, 3.5), lebar = lerp(0, 1500, pj);
    ctx.save(); ctx.fillStyle = "#EFE6CF"; ctx.fillRect(330, 300, lebar, 230); ctx.fillStyle = "#C9B994"; ctx.beginPath(); ctx.arc(330 + lebar, 415, 40, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.rect(330, 300, lebar, 230); ctx.clip();
    for (let i = 0; i < 40; i++) for (let j = 0; j < 6; j++) { ctx.fillStyle = "rgba(60,50,40,0.35)"; ctx.fillRect(360 + i * 40, 330 + j * 32, 28 - ((i * 7 + j * 3) % 14), 10); }
    L.t(ctx, "PROMPT SISTEM CLAUDE CODE + ISI BERKAS + HASIL PERINTAH ...", 360, 520, 22, { mono: true, weight: 800, color: "#6B5B3E" }); ctx.restore();
    rob(ctx, "q9", 210, 820, t, { lengan: "pegang", eks: l > tK + 0.6 ? "bingung" : "fokus" });
    // kotak context window
    const kecil = ramp(l, tK, 0.6), w = lerp(lerp(300, 1540, ramp(l, t64, 0.8)), 420, kecil), col = kecil > 0.5 ? C.gagal : C.ok;
    if (l > t64 - 1.5) { ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.setLineDash([20, 12]); ctx.strokeRect(310, 280, w, 270); ctx.setLineDash([]);
      L.t(ctx, kecil > 0.5 ? "context window 4K" : `context window ${Math.round(lerp(4, 64, ramp(l, t64, 0.8)))}K`, 310, 260, 38, { mono: true, weight: 800, color: col }); }
    if (kecil > 0.01) { ctx.save(); ctx.globalAlpha *= kecil; ctx.fillStyle = "rgba(10,10,9,0.78)"; ctx.fillRect(310 + w + 6, 290, 1600 - w, 250);
      L.t(ctx, "✂ terpotong, tidak terbaca model", 310 + w + 60, 430, 38, { weight: 800, color: C.gagal }); ctx.restore(); }
    L.ucap(ctx, "Tadi aku disuruh apa, ya?", 480, 600, 520, 300, 640, l, tK + 0.8, { size: 38 });
  };

  // ---------- bab 3: lokal ----------
  P.b3_4 = function (ctx, b, l, t) {
    const tA = at(b, "Namun, agen", 7), tM = at(b, "satu menit", 16);
    L.kamar(ctx, t, { senja: 2, lampu: true, poster: false });
    L.laptop(ctx, 1010, 690, 0.62, l, t, { layar: (c, x, y, w, h) => { const s = "Saya akan membaca berkas routes/api.php lalu menambah", n = Math.floor((l * 8.5 * 0.6) % s.length);
      L.para(c, s.slice(0, n) + "▌", x + 24, y + 50, 24, w - 48, { mono: true, weight: 500, color: "#CCCCCC" }); } });
    rob(ctx, "q4", 1330, 700, t, { eks: "fokus", k: 0.8, lengan: "pegang" });
    L.raka(ctx, 620, 700, 1.15, t, { duduk: true, pose: "tanya", eks: l > tA ? "ngantuk" : "datar" });
    L.lencana(ctx, "± 9 token/detik", 760, 200, C.lokal, l, 0.5, { size: 46 });
    // jam dinding berputar
    const jx = 1000, jy = 220; ctx.fillStyle = "#EDE6D6"; ctx.beginPath(); ctx.arc(jx, jy, 60, 0, TAU); ctx.fill(); ctx.strokeStyle = "#1A1512"; ctx.lineWidth = 5; ctx.stroke();
    const an = (l / Math.max(1, tM)) * TAU * 0.9; ctx.beginPath(); ctx.moveTo(jx, jy); ctx.lineTo(jx + Math.sin(an) * 46, jy - Math.cos(an) * 46); ctx.stroke(); ctx.beginPath(); ctx.moveTo(jx, jy); ctx.lineTo(jx, jy - 30); ctx.stroke();
    L.ucap(ctx, "1 langkah kecil ≈ 1 menit", 120, 230, 500, 560, 430, l, tM - 0.5, { size: 36, bg: "#E8F1FF" });
  };
  P.b3_6 = function (ctx, b, l, t) {
    const tR = at(b, "enam belas ribu tujuh", 4), tL = at(b, "Laptop menjadi", 10);
    L.kamar(ctx, t, { senja: 2 });
    const u = ramp(l, tR - 1, 3), fr = lerp(0.3, 16071 / 16200, u);
    L.laptop(ctx, 1010, 690, 0.62, l, t, { layar: (c, x, y, w, h) => { L.t(c, "RAM", x + 30, y + 70, 30, { weight: 800, color: "#EEE" });
      c.fillStyle = "#333"; c.fillRect(x + 30, y + 100, w - 60, 60); c.fillStyle = fr > 0.95 ? C.gagal : C.lokal; c.fillRect(x + 30, y + 100, (w - 60) * fr, 60);
      L.t(c, `${L.fmt(16200 * fr)} / 16.200 MB`, x + 30, y + 220, 30, { mono: true, weight: 700, color: "#EEE" }); } });
    if (fr > 0.95) L.asap(ctx, 1010, 470, t, 5, 0.7);
    L.raka(ctx, 620, 700, 1.15, t, { duduk: true, pose: l > tL ? "kipas" : "ketik", eks: l > tL ? "panik" : "kaget" });
    L.ucap(ctx, "Buka browser saja sampai macet...", 100, 230, 560, 560, 430, l, tL, { size: 34, bg: "#E8F1FF" });
  };
  P.b3_7 = function (ctx, b, l, t) {
    L.kamar(ctx, t, { senja: 2, lampu: false });
    const tC = at(b, "Kami mencobanya", 10.5);
    L.laptop(ctx, 1010, 690, 0.62, l, t, { layar: (c, x, y, w, h) => { L.t(c, "ollama run nemotron…", x + 30, y + 60, 26, { mono: true, weight: 600, color: L.T.prompt }); } });
    const dorong = ramp(l, 0.8, 2.5), x = lerp(1750, 1400, dorong), sq = l > tC ? 0.06 * Math.sin(t * 9) : 0;
    ctx.save(); ctx.translate(x, 820); ctx.scale(1 + sq, 1 - sq); ctx.translate(-x, -820);
    L.robot(ctx, x, 600, 1.7, t, { col: C.lokal, eks: l > tC ? "keringat" : "senang", label: "30B · 25 GB", lengan: "pegang" }); ctx.restore();
    if (l > tC) L.asap(ctx, 1010, 470, t, 6, 0.8);
    L.raka(ctx, 520, 700, 1.15, t, { duduk: true, pose: l > tC ? L.poseDari("ketik", "kipas", (l - tC) / 0.4) : "ketik", eks: l > tC ? "panik" : "kaget" });
    L.ucap(ctx, "Kamu... masuk ke laptop INI?", 140, 150, 520, 520, 420, l, 1.0, { size: 38 });
    L.lencana(ctx, "RAM 16 GB + VRAM 4 GB = 20 GB", 1010, 845, C.kuning, l, 4.5, { size: 36 });
  };

  // ---------- bab 4 ----------
  P.b4_3 = function (ctx, b, l, t) {
    L.panggung(ctx, t, { lantai: 800 });
    ["q4", "q9", "n30", "nf", "glm", "opus", "haiku"].forEach((id, i) => { const p = L.pop(l, 0.3 + i * 0.12); if (p.a <= 0) return; const x = 330 + i * 210;
      rob(ctx, id, x, 800, t, { k: 0.95 * lerp(0.6, 1, p.sp), eks: "bingung", a: p.a, fase: i, s: 1 });
      L.t(ctx, "?", x, 450 + Math.sin(t * 3 + i) * 8, 64, { weight: 900, color: C.kuning, align: "center", a: p.a }); });
    L.judul(ctx, "Berapa yang semua test-nya lulus?", l, 1.2, { y: 250, size: 60 });
    L.lencana(ctx, "PIKIRKAN DULU", 960, 360, C.kuning, l, at(b, "berapa yang", 3), { size: 40 });
  };
  P.b4_11 = function (ctx, b, l, t) {
    const tA = at(b, "Di akhir sesi", 7.5);
    L.panggung(ctx, t, { lantai: 800 });
    // tumpukan folder sampah
    const fs = ["Models/", "Models/Models/", "Category.php", "Category (1).php", "tmp_test/", "Models/Models/Models/"];
    fs.forEach((s, i) => { const p = L.pop(l, 0.4 + i * 0.35); if (p.a <= 0) return; const x = 260 + (i % 3) * 230, y = 760 - Math.floor(i / 3) * 120 - (1 - p.sp) * 120;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); ctx.rotate((i % 2 ? -1 : 1) * 0.06); ctx.fillStyle = "#C9A646"; ctx.fillRect(0, -90, 200, 100); ctx.fillRect(0, -104, 80, 20);
      L.t(ctx, s, 100, -32, 20, { mono: true, weight: 700, color: "#2A2010", align: "center", fit: 190 }); ctx.restore(); });
    rob(ctx, "nf", 1150, 800, t, { eks: l > tA + 1.2 ? "tidur" : "bangga" });
    const pa = L.pop(l, tA); if (pa.a > 0) { ctx.save(); ctx.globalAlpha *= pa.a; ctx.translate(1150, 330); ctx.rotate(Math.sin(t * 2) * 0.04);
      ctx.strokeStyle = "#999"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-180, -120); ctx.lineTo(0, -60); ctx.lineTo(180, -120); ctx.stroke();
      ctx.fillStyle = "#F4E9D0"; ctx.fillRect(-260, -60, 520, 110); L.t(ctx, "The autonomous loop", 0, -15, 32, { mono: true, weight: 800, color: "#2A2010", align: "center" }); L.t(ctx, "has been stopped.", 0, 28, 32, { mono: true, weight: 800, color: "#2A2010", align: "center" }); ctx.restore(); }
    L.raka(ctx, 1640, 640, 1.0, t, { pose: "tanya", eks: "bingung", arah: -1, a: ramp(l, tA + 1.2, 0.4) });
    L.ucap(ctx, "Loop yang mana?", 1420, 230, 330, 1600, 330, l, tA + 1.6, { size: 34, bg: "#E8F1FF" });
  };

  // ---------- bab 5: biaya ----------
  function struk(ctx, x, y, w, judul, baris, u, o = {}) { if (u <= 0.01) return; const h = 110 + baris.length * 62;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); const hh = h * eout(u); ctx.beginPath(); ctx.rect(-60, 0, w + 120, hh + (u >= 1 ? 260 : 20)); ctx.clip();
    ctx.fillStyle = "#FBF8F0"; ctx.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 20) { ctx.beginPath(); ctx.moveTo(i, h); ctx.lineTo(i + 10, h + 12); ctx.lineTo(i + 20, h); ctx.fill(); }
    L.t(ctx, judul, w / 2, 56, 30, { mono: true, weight: 800, color: "#2A2010", align: "center" }); ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(24, 80, w - 48, 2);
    baris.forEach(([k, v, col], i) => { L.t(ctx, k, 30, 140 + i * 62, 30, { mono: true, weight: 600, color: "#2A2010" }); L.t(ctx, v, w - 30, 140 + i * 62, 36, { mono: true, weight: 800, color: col || "#2A2010", align: "right" }); });
    if (o.cap) { const p = o.cap; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(w / 2, h + 90); ctx.rotate(-0.08); ctx.scale(lerp(1.6, 1, p.sp), lerp(1.6, 1, p.sp));
      ctx.strokeStyle = o.capCol || C.gagal; ctx.lineWidth = 8; ctx.strokeRect(-200, -50, 400, 100); L.t(ctx, o.capS, 0, 18, 46, { weight: 900, color: o.capCol || C.gagal, align: "center" }); ctx.restore(); }
    ctx.restore(); }
  P.b5_1 = function (ctx, b, l, t) {
    const tG = at(b, "Untuk GLM", 9), tN = at(b, "Untuk Nemotron", 13);
    L.kamar(ctx, t, { senja: 2, poster: false }); L.laptop(ctx, 1010, 690, 0.62, l, t, {});
    struk(ctx, 820, 330, 380, "PERKIRAAN BIAYA", [["GLM", "$0,86", l > tG ? C.gagal : "#2A2010"], ["Nemotron", "$2,24", C.gagal]].slice(0, l > tN ? 2 : 1), ramp(l, tG - 1, 1.2), { rot: 0.02 });
    L.raka(ctx, 560, 700, 1.15, t, { duduk: true, pose: l > tN ? "angkat" : "ketik", eks: l > tN ? "panik" : (l > tG ? "kaget" : "datar") });
    L.kejut(ctx, 560, 400, 120, l, tN, C.kuning);
    L.ucap(ctx, "KATANYA GRATIS?!", 1250, 180, 460, 700, 330, l, tN + 0.4, { size: 40 });
  };
  P.b5_2 = function (ctx, b, l, t) {
    const tN = at(b, "Nemotron gratis", 9);
    L.kamar(ctx, t, { senja: 2, poster: false }); L.laptop(ctx, 1010, 690, 0.62, l, t, {});
    struk(ctx, 1180, 200, 420, "TAGIHAN OPENROUTER", [["GLM", "$0,037", C.ok], ["Nemotron", "$0", C.ok]].slice(0, l > tN ? 2 : 1), ramp(l, 0.4, 1.2), { rot: -0.02, cap: L.pop(l, tN + 0.8), capS: "TAGIHAN ASLI", capCol: C.ok });
    L.raka(ctx, 560, 700, 1.15, t, { duduk: true, pose: l > tN ? "angkat" : "diam", eks: l > tN ? "senang" : "kaget" });
    L.ucap(ctx, "≈ Rp600. Fiuh...", 120, 230, 420, 560, 430, l, at(b, "enam ratus", 6), { size: 40, bg: "#E8F1FF" });
  };

  // ---------- bab 6: Remotion ----------
  P.b6_8 = function (ctx, b, l, t) {
    const tL = at(b, "ia melaporkan", 5.5);
    L.panggung(ctx, t, { lantai: 800, sorot: [[760, "#9FD0FF"]] });
    const kerja = l < tL; rob(ctx, "nf", 760, 800, t, { k: 1.4, eks: kerja ? "fokus" : "bangga", lengan: kerja ? "pegang" : "angkat" });
    const dt = Math.round(Math.min(l / Math.max(1, tL), 1) * 39 * 60); L.t(ctx, `${Math.floor(dt / 60)}:${String(dt % 60).padStart(2, "0")}`, 1300, 420, 110, { mono: true, weight: 800, color: C.cloud, align: "center" });
    L.t(ctx, "menit kerja", 1300, 480, 32, { weight: 600, color: C.ink2G, align: "center" });
    L.ucap(ctx, "Render berhasil! Kelima animasi sudah digambar dengan kode. ✅", 1080, 580, 640, 900, 560, l, tL + 0.3, { size: 36 });
  };
  P.b6_9 = function (ctx, b, l, t) {
    L.panggung(ctx, t, { lantai: 800 });
    rob(ctx, "nf", 640, 800, t, { k: 1.4, eks: "bangga" });
    ctx.save(); ctx.translate(990, 170); ctx.rotate(0.03); ctx.fillStyle = "#000"; ctx.fillRect(0, 0, 560, 315); ctx.strokeStyle = C.inkG; ctx.lineWidth = 6; ctx.strokeRect(0, 0, 560, 315);
    L.t(ctx, "intro.mp4 · 27 kB", 280, 360, 28, { mono: true, weight: 700, color: C.ink2G, align: "center" }); ctx.restore();
    L.ucap(ctx, "BERHASIL! Semua animasi sudah dirender!", 280, 130, 640, 620, 330, l, 0.1, { size: 40 });
    L.raka(ctx, 1730, 720, 1.05, t, { pose: L.poseDari("diam", "tepok", (l - 0.4) / 0.4), eks: "kesal", arah: -1 });
    L.ucap(ctx, "...hitam semua.", 1200, 600, 330, 1650, 480, l, 0.9, { size: 34, bg: "#E8F1FF" });
  };
  P.b6_12 = function (ctx, b, l, t) {
    const tF = at(b, "ffprobe", 9), tD = at(b, "delapan frame", 11), tS = at(b, "satu per satu", 13.5);
    L.panggung(ctx, t, { lantai: 800, sorot: [[420, "#FFD2B8"]] });
    rob(ctx, "opus", 420, 800, t, { k: 1.25, eks: "fokus", lengan: "angkat" });
    // kaca pembesar di tangan Opus
    ctx.save(); ctx.translate(560, 390); ctx.strokeStyle = "#BFC4CC"; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 54, 0, TAU); ctx.stroke(); ctx.fillStyle = "rgba(160,210,255,0.25)"; ctx.fill(); ctx.beginPath(); ctx.moveTo(-38, 38); ctx.lineTo(-90, 92); ctx.lineWidth = 16; ctx.stroke(); ctx.restore();
    L.lencana(ctx, "ffprobe ✓ 1920×1080 · 10,0 dtk", 1200, 250, C.ok, l, tF, { size: 34 });
    for (let i = 0; i < 8; i++) { const p = L.pop(l, tD + i * 0.2); if (p.a <= 0) continue; const x = 720 + (i % 4) * 240, y = 340 + Math.floor(i / 4) * 190;
      L.rem(ctx, "claude", x, y, 215, 0.6 + i * 1.2, { a: p.a, file: "" });
      const c = L.pop(l, tS + i * 0.25); if (c.a > 0) L.t(ctx, "✓", x + 195, y + 40, 56, { weight: 900, color: C.ok, a: c.a, align: "center" }); }
    L.raka(ctx, 1810, 700, 0.8, t, { pose: "diam", eks: "kagum", arah: -1, a: ramp(l, tS, 0.4) });
  };

  // ---------- bab 7-8 ----------
  P.b9_1 = function (ctx, b, l, t) {
    const tP = at(b, "perangkat yang", 6.5), tK = at(b, "pekerjaan yang", 8.5);
    L.kamar(ctx, t, { senja: 1, meja: false, lampu: false, poster: false });
    // tiang penunjuk jalan
    ctx.fillStyle = "#5A3E2E"; ctx.fillRect(1160, 300, 22, 520);
    [[tP, "PERANGKATMU?", -1, 340, C.lokal], [tK, "PEKERJAANMU?", 1, 470, C.cloud]].forEach(([t0, s, arah, y, col]) => { const p = L.pop(l, t0); if (p.a <= 0) return;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(1171, y); ctx.rotate(arah * 0.05 * (1 - p.sp)); ctx.fillStyle = col; const w = 440;
      ctx.beginPath(); if (arah > 0) { ctx.moveTo(0, -46); ctx.lineTo(w, -46); ctx.lineTo(w + 50, 0); ctx.lineTo(w, 46); ctx.lineTo(0, 46); } else { ctx.moveTo(0, -46); ctx.lineTo(-w, -46); ctx.lineTo(-w - 50, 0); ctx.lineTo(-w, 46); ctx.lineTo(0, 46); } ctx.fill();
      L.t(ctx, s, arah * (w / 2 + 10), 14, 40, { weight: 900, color: "#1A1512", align: "center" }); ctx.restore(); });
    L.raka(ctx, 420, 700, 1.1, t, { pose: "garuk", eks: "bingung" });
    L.ucap(ctx, "Model mana yang cocok untukku?", 120, 170, 560, 420, 400, l, 0.3, { size: 38 });
  };
  P.b10_1 = function (ctx, b, l, t) {
    const tB = at(b, "Bisa, tetapi", 4.5);
    L.panggung(ctx, t, { lantai: 800, sorot: [[960]] });
    L.raka(ctx, 960, 650, 1.1, t, { pose: l > tB ? "tunjuk" : "tanya", eks: l > tB ? "senang" : "bingung" });
    ["q4", "q9", "n30"].forEach((id, i) => rob(ctx, id, 220 + i * 150, 800, t, { k: 0.55, eks: "tidur", fase: i, a: ramp(l, tB, 0.5) }));
    ["nf", "glm", "haiku", "opus"].forEach((id, i) => rob(ctx, id, 1320 + i * 150, 800, t, { k: 0.55, eks: "senang", fase: i, a: ramp(l, tB + 0.4, 0.5) }));
    L.judul(ctx, "Claude Code gratis?", l, 0.2, { y: 170, size: 72 });
    L.lencana(ctx, "BISA, TAPI…", 1300, 300, C.kuning, l, tB, { size: 60, isi: true, rot: -0.03 });
  };

  L.P19 = P;
  for (let s = 0; s < 11; s++) { const k = "d19_b" + s, f = K.SCENES[k]; K.SCENES[k] = function (ctx, b, l, t, TL) { if (P[b.id]) { D.vig = 0.32; return P[b.id](ctx, b, l, t, TL); } return f(ctx, b, l, t, TL); }; }
})(typeof window !== "undefined" ? window : globalThis);
