/* D24 bab 1 — Satu file HTML, satu kota: cerita Mas Adit, toko pesanan, Three.js, scene/camera/renderer, peta kisi, fasad canvas, aset CC0 + glTF, kolaborasi. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d24, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, SX = L.SISI.x;
  const S = {};
  const pop = (l, t0) => L19.pop(l, t0, 0.4);
  S.b1_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: "GANG MELATI" });
    const rows = [["KURIR", "Mas Adit", C.emas, at(b, "Mas Adit", 1.2)], ["KOTA", "Kota Senja", C.jingga, at(b, "Kota Senja", 3)], ["SHIFT", "17.40 - 22.00", C.toska, at(b, "lima lewat", 5.5)], ["KENDARAAN", "motor bebek biru", C.biru, at(b, "motor bebek", 12)]];
    L.panelPop(ctx, SX - 10, 180, 560, 660, l, 0.6, { col: C.emas, judul: "PROFIL" }, (x, y) => rows.forEach(([k, v, c, ti], i) => { const a = ramp(l, ti, 0.35), yy = y + 50 + i * 150;
      L.px(ctx, k, x + 34, yy, 4, C.krem2, { a }); t(ctx, v, x + 34, yy + 70, 46, { weight: 800, color: c, a, fit: 500 }); }));
  };
  S.b1_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: "AMBIL LALU ANTAR" });
    const tA = at(b, "Alamat tujuannya", 9.5);
    const toko = [["nasi", "NASGOR MAS YANTO", at(b, "Nasi Goreng Mas", 1.5)], ["telur", "TOKO TELUR MAKMUR", at(b, "Toko Telur", 4)], ["gelas", "KEDAI KOPI SENJA", at(b, "Kedai Kopi", 6.5)]];
    toko.forEach(([ik, s, ti], i) => { const p = pop(l, ti); if (p.a <= 0) return; const y = 190 + i * 160; ctx.save(); ctx.globalAlpha *= p.a;
      L.panel(ctx, SX, y, 540, 120, { col: C.jingga }); L.ikon(ctx, ik, SX + 60, y + 60, 7, C.emas, C.krem); L.px(ctx, s, SX + 110, y + 48, 3.4, C.krem, {}); ctx.restore(); });
    const p = pop(l, tA); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; L.panahPx(ctx, SX + 270, 680, SX + 270, 730, C.emas, 1, {});
      L.panel(ctx, SX, 750, 540, 120, { col: C.hijau, judul: "TUJUAN" }); t(ctx, "Rumah Mbak Rina", SX + 30, 808, 40, { weight: 800, color: C.hijau }); t(ctx, "Jl. Teratai No. 7", SX + 30, 852, 32, { weight: 600, color: C.krem2 }); ctx.restore(); }
  };
  S.b1_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.55 });
    L.judul(ctx, "Three.js hanya mengurus gambar", l, 0.3, { x: 960, y: 210, align: "center" });
    const tG = at(b, "lewat WebGL", 5), tS = at(b, "Fisika", 10.5);
    L.panelPop(ctx, 180, 290, 700, 540, l, 0.8, { col: C.toska, judul: "THREE.JS" }, (x, y) => {
      ["mesh & bahan", "cahaya & bayangan", "kamera", "WebGL ke kartu grafis"].forEach((s, i) => { L.px(ctx, "✓", x + 40, y + 70 + i * 110, 5, C.toska, { a: ramp(l, 1.2 + i * 0.5, 0.3) });
        t(ctx, s, x + 110, y + 104 + i * 110, 44, { weight: 800, a: ramp(l, 1.2 + i * 0.5, 0.3), color: i === 3 && l > tG ? C.emas : C.krem }); }); });
    L.panelPop(ctx, 1040, 290, 700, 540, l, tS, { col: C.jingga, judul: "KAMI TULIS SENDIRI" }, (x, y) => {
      [["fisika", at(b, "Fisika", 10.5)], ["tabrakan", at(b, "tabrakan", 11.2)], ["lalu lintas", at(b, "lalu lintas", 12)], ["aturan permainan", at(b, "aturan permainannya", 13)]].forEach(([s, ti], i) => {
        L.ikon(ctx, "bintang", x + 62, y + 90 + i * 110, 5, C.jingga, C.emas, { a: ramp(l, ti, 0.3) }); t(ctx, s, x + 110, y + 104 + i * 110, 44, { weight: 800, a: ramp(l, ti, 0.3) }); }); });
  };
  S.b1_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.55 });
    const tS = at(b, "scene", 3), tC = at(b, "camera", 5.2), tR = at(b, "renderer", 7.5), tF = at(b, "enam puluh", 11);
    L.judul(ctx, "Tiga bagian setiap program Three.js", l, 0.3, { x: 960, y: 200, align: "center" });
    const kol = [["SCENE", "panggung", C.toska, tS], ["CAMERA", "mata penonton", C.emas, tC], ["RENDERER", "menggambar ke layar", C.jingga, tR]];
    kol.forEach(([n, s, c, ti], i) => { const x = 190 + i * 540; L.panelPop(ctx, x, 290, 460, 420, l, ti, { col: c, judul: n }, (px, py) => {
      ctx.save(); ctx.translate(px + 230, py + 190);
      if (i === 0) { ctx.fillStyle = "#3A2458"; ctx.fillRect(-170, 40, 340, 40); ctx.fillStyle = C.jingga; ctx.fillRect(-90, -40, 70, 80); ctx.fillStyle = C.biru; ctx.fillRect(10, -10, 110, 50); ctx.fillStyle = C.emas; ctx.fillRect(110, -90, 30, 30); }
      if (i === 1) { ctx.fillStyle = C.emas; ctx.fillRect(-90, -50, 120, 90); ctx.beginPath(); ctx.moveTo(30, -10); ctx.lineTo(120, -60); ctx.lineTo(120, 50); ctx.closePath(); ctx.fill(); ctx.fillStyle = C.gelap; ctx.fillRect(-60, -24, 40, 40); }
      if (i === 2) { ctx.fillStyle = "#07040E"; ctx.fillRect(-160, -90, 320, 190); for (let r = 0; r < 6; r++) for (let q = 0; q < 10; q++) { const on = ((r * 10 + q) * 7 + Math.floor(tt * 12)) % 11 < 6; ctx.fillStyle = on ? C.jingga : C.magenta; ctx.fillRect(-150 + q * 30, -80 + r * 30, 26, 26); } }
      ctx.restore(); t(ctx, s, px + 230, py + 380, 38, { weight: 800, align: "center", color: c }); }); });
    L.chip(ctx, "±60 KALI PER DETIK", 960, 780, C.emas, l, tF, { align: "center", cell: 6 });
  };
  S.b1_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.6 });
    const t5 = at(b, "lima kali lima", 3.5), t70 = at(b, "tujuh puluh meter", 6), tL = at(b, "tiga ratus lima puluh", 9), tN = at(b, "nama bunga", 13.5);
    const ox = 200, oy = 150, cs = 150, gap = 14, N = 5;
    for (let r = 0; r < N; r++) for (let q = 0; q < N; q++) { const k = r * N + q, p = pop(l, t5 - 0.5 + k * 0.04); if (p.a <= 0) continue; const x = ox + q * (cs + gap), y = oy + r * (cs + gap);
      ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = (q + r) % 2 ? "#3A2458" : "#4A2C66"; ctx.fillRect(x, y, cs, cs);
      for (let i = 0; i < 4; i++) { ctx.fillStyle = D.hexA(i % 2 ? C.jingga : C.emas, 0.55); ctx.fillRect(x + 12 + i * 34, y + 12, 26, 22); ctx.fillRect(x + 12 + i * 34, y + cs - 34, 26, 22); } ctx.restore(); }
    const ex = ox + N * (cs + gap) - gap;
    if (l > t70) { const a = ramp(l, t70, 0.3); ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.toska; ctx.lineWidth = 4; ctx.strokeRect(ox - 3, oy - 3, cs + 6, cs + 6); L.px(ctx, "70 M", ox + cs / 2, oy + cs / 2 - 10, 5, C.toska, { align: "center" }); ctx.restore(); }
    if (l > tL) { const a = ramp(l, tL, 0.4); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.emas; ctx.fillRect(ox, oy + 830, ex - ox, 6); L.px(ctx, "350 M", (ox + ex) / 2, oy + 846, 4, C.emas, { align: "center" });
      ctx.fillRect(ex + 20, oy, 6, ex - ox); L.px(ctx, "350 M", ex + 40, oy + 400, 4, C.emas, {}); ctx.restore(); }
    const nama = ["Melati", "Kenanga", "Anggrek", "Cempaka", "Mawar", "Teratai", "Dahlia", "Seruni"];
    L.panelPop(ctx, 1240, 200, 560, 620, l, tN, { col: C.hijau, judul: "NAMA JALAN" }, (x, y) => {
      nama.forEach((s, i) => { const ti = tN + 0.3 + i * 0.25; L.ikon(ctx, "bintang", x + 50, y + 70 + i * 68, 3, i % 2 ? C.senja : C.emas, C.krem, { a: ramp(l, ti, 0.3) }); t(ctx, "Jl. " + s, x + 90, y + 84 + i * 68, 38, { weight: 800, a: ramp(l, ti, 0.3) }); }); });
  };
  S.b1_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.3 }); L.klip(ctx, b, l, tt, { label: "RUKO MALAM" });
    const tC = at(b, "di atas canvas", 5), tT = at(b, "sebagai tekstur", 12), tE = at(b, "emissive map", 16.5);
    const steps = [["CANVAS 2D", "papan nama, kanopi, isi toko, penjaga", C.toska, tC], ["TEKSTUR", "ditempel di dinding ruko 3D", C.emas, tT], ["EMISSIVE MAP", "jendela menyala saat malam", C.jingga, tE]];
    steps.forEach(([n, s, c, ti], i) => { const y = 190 + i * 230; const p = pop(l, ti); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a;
      L.panel(ctx, SX, y, 540, 160, { col: c, judul: n }); L19.para(ctx, s, SX + 30, y + 70, 36, 480, { weight: 700, color: C.krem }); if (i < 2) L.panahPx(ctx, SX + 270, y + 172, SX + 270, y + 218, c, ramp(l, steps[i + 1][3] - 0.3, 0.3)); ctx.restore(); });
  };
  S.b1_7 = function (ctx, b, l, tt) {
    const tM = at(b, "Motor bebek", 9.5); L.latar(ctx, tt, { gelap: 0.5 });
    if (l < tM) {
      L.judul(ctx, "Tekstur CC0 dari Poly Haven", l, 0.3, { x: 960, y: 200, align: "center" });
      const tex = [["ASPAL", ["#2A2A30", "#3A3A42", "#1E1E24"], at(b, "aspal", 1.5)], ["PAVING", ["#8A7A6A", "#6E6052", "#A08E7A"], at(b, "paving", 2.3)], ["PLESTER", ["#D8CFC0", "#C4B9A8", "#E6DDD0"], at(b, "plester", 3.3)]];
      tex.forEach(([n, cols, ti], i) => { const x = 210 + i * 520; L.panelPop(ctx, x, 290, 460, 420, l, ti, { col: C.toska, judul: n }, (px, py) => {
        let a = 13 + i * 7; const r = () => (a = (a * 16807) % 2147483647) / 2147483647;
        for (let yy = 0; yy < 330; yy += 15) for (let xx = 0; xx < 400; xx += 15) { ctx.fillStyle = cols[Math.floor(r() * 3)]; ctx.fillRect(px + 30 + xx, py + 40 + yy, 15, 15); }
        if (i === 1) { ctx.fillStyle = "rgba(0,0,0,0.35)"; for (let yy = 0; yy < 330; yy += 60) ctx.fillRect(px + 30, py + 40 + yy, 400, 4); } }); });
      L.chip(ctx, "BOLEH DIPAKAI SIAPA SAJA", 960, 780, C.hijau, l, at(b, "tanpa izin", 7), { align: "center", cell: 5 });
      return;
    }
    L.klip(ctx, b, l, tt, { label: "MODEL DARI FILM" });
    const tG = at(b, "glTF", 18);
    L.panelPop(ctx, SX, 200, 540, 260, l, tM + 0.2, { col: C.biru, judul: "DARI FILM" }, (x, y) => { t(ctx, "Paket Terakhir", x + 30, y + 90, 44, { weight: 800 }); t(ctx, "Malam Ini", x + 30, y + 146, 44, { weight: 800 }); t(ctx, "dibuat di Blender", x + 30, y + 210, 34, { weight: 600, color: C.krem2 }); });
    L.panelPop(ctx, SX, 520, 540, 300, l, tG, { col: C.emas, judul: "FORMAT" }, (x, y) => { L.px(ctx, ".GLB", x + 270, y + 70, 14, C.emas, { align: "center" }); t(ctx, "motor_bebek.glb  ·  helm.glb", x + 270, y + 250, 30, { weight: 700, align: "center", mono: true, color: C.krem2 }); });
  };
  S.b1_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.55 });
    L.judul(ctx, "Bukan seratus persen kode", l, 0.3, { x: 960, y: 200, align: "center" });
    const tA = at(b, "aset berlisensi", 5), tF = at(b, "model dari film", 9), tK = at(b, "ditulis bersama AI", 11.5), tX = at(b, "Kolaborasi", 14);
    const p3 = [["ASET CC0", "tekstur dari orang lain", C.toska, "kertas", tA], ["MODEL FILM", "Blender, buatan sendiri", C.biru, "bintang", tF], ["KODE + AI", "ditulis bersama Claude", C.jingga, "robot", tK]];
    p3.forEach(([n, s, c, ik, ti], i) => { const x = 210 + i * 520; L.panelPop(ctx, x, 290, 460, 400, l, ti, { col: c, judul: n }, (px, py) => {
      L.ikon(ctx, ik, px + 230, py + 160, 18, c, C.gelap); t(ctx, s, px + 230, py + 330, 36, { weight: 800, align: "center", fit: 420 }); }); });
    if (l > tX) { const u = eout(clamp((l - tX) / 0.6)); ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = C.emas; [440, 960, 1480].forEach(x => ctx.fillRect(x - 4, 700, 8, 50 * u)); ctx.fillRect(440, 746, 1040 * u, 8); ctx.restore();
      L.chip(ctx, "KOLABORASI MANUSIA + AI", 960, 780, C.emas, l, tX + 0.4, { align: "center", cell: 6, isi: true }); }
  };
  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
