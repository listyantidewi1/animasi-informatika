/* D24 bab 7 — Supaya lancar di HP: draw call, shadow map, bayangan malam, gabung geometri, cahaya palsu, hasil 476 -> 240, z-fighting, tombol HP. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d24, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, SX = L.SISI.x;
  const S = {}, TAU = Math.PI * 2;
  const pop = (l, t0) => L19.pop(l, t0, 0.4);

  S.b7_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    const tD = at(b, "draw call", 8);
    L.judul(ctx, "Draw call: perintah menggambar", l, tD - 1, { x: 960, y: 190, align: "center" });
    L.panelPop(ctx, 160, 340, 420, 340, l, 0.4, { col: C.toska, judul: "BROWSER (CPU)" }, (x, y) => { L.ikon(ctx, "kertas", x + 210, y + 170, 16, C.toska, C.gelap); });
    L.panelPop(ctx, 1340, 340, 420, 340, l, 0.8, { col: C.jingga, judul: "KARTU GRAFIS (GPU)" }, (x, y) => { for (let r = 0; r < 5; r++) for (let q = 0; q < 6; q++) { ctx.fillStyle = (r + q + Math.floor(tt * 8)) % 3 ? C.jingga : C.emas; ctx.fillRect(x + 60 + q * 52, y + 60 + r * 46, 44, 38); } });
    if (l > tD - 0.5) for (let i = 0; i < 6; i++) { const u = ((tt * 0.9 + i / 6) % 1), x = lerp(620, 1290, u), y = 470 + Math.sin(i * 2) * 60; ctx.save(); ctx.globalAlpha *= Math.min(1, u * 5, (1 - u) * 5);
      L.panel(ctx, x - 90, y - 30, 180, 60, { col: C.emas }); L.px(ctx, "GAMBAR!", x, y - 12, 3, C.emas, { align: "center" }); ctx.restore(); }
    L.chip(ctx, "BERAPA KALI DALAM SATU FRAME?", 960, 780, C.emas, l, at(b, "dalam satu frame", 12), { align: "center", cell: 5 });
  };
  S.b7_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    const t5 = at(b, "lima ratus", 2), t4 = at(b, "empat ratus ribu", 4.5), tS = at(b, "shadow map", 10);
    L.judul(ctx, "Versi awal, setiap frame", l, 0.3, { x: 960, y: 190, align: "center" });
    L.panelPop(ctx, 200, 280, 700, 300, l, t5, { col: C.merah, judul: "DRAW CALL" }, (x, y) => { L.px(ctx, "±" + Math.round(500 * eout(clamp((l - t5) / 1.2))), x + 350, y + 90, 16, C.merah, { align: "center" }); });
    L.panelPop(ctx, 1020, 280, 700, 300, l, t4, { col: C.emas, judul: "SEGITIGA" }, (x, y) => { L.px(ctx, Math.round(400 * eout(clamp((l - t4) / 1.2))) + " RB", x + 350, y + 90, 16, C.emas, { align: "center" }); });
    const a = ramp(l, tS - 1, 0.4); if (a > 0.01) { ctx.save(); ctx.globalAlpha *= a; const x = 200, y = 680, w = 1520; t(ctx, "pembagian ±500 draw call", x, y - 20, 34, { weight: 700, color: C.krem2 });
      const u = eout(clamp((l - tS) / 1)); ctx.fillStyle = C.toska; ctx.fillRect(x, y, w * (1 - 0.47 * u), 80); ctx.fillStyle = C.merah; ctx.fillRect(x + w * (1 - 0.47 * u), y, w * 0.47 * u, 80);
      L.px(ctx, "KOTA", x + 30, y + 26, 5, C.gelap, { bayang: false }); if (u > 0.5) L.px(ctx, "SHADOW MAP ±HAMPIR SEPARUH", x + w - 30, y + 26, 5, C.krem, { align: "right", bayang: false });
      t(ctx, "menggambar ulang seluruh kota dari arah matahari", 960, y + 150, 36, { weight: 700, align: "center", a: ramp(l, tS + 1.5, 0.3) }); ctx.restore(); }
  };
  S.b7_3 = function (ctx, b, l, tt) {
    const tT = at(b, "matahari terbenam", 4); const sun = eio(clamp((l - tT + 1) / 2.5));
    L.latar(ctx, tt, { gelap: 0.35 + 0.35 * sun, matahari: false });
    const cx = 960, cy = 300 + sun * 400; if (sun < 1) { D.glow(ctx, cx, cy, 300, C.jingga, 0.4 * (1 - sun)); for (let y = -96; y < 96; y += 8) { const hw = Math.floor(Math.sqrt(96 * 96 - (y + 4) * (y + 4)) / 8) * 8; ctx.fillStyle = C.emas; ctx.fillRect(cx - hw, cy + y, hw * 2, 8); } }
    L.judul(ctx, "Perbaikan 1: bayangan berhenti setelah matahari terbenam", l, 0.3, { x: 960, y: 150, align: "center", size: 50 });
    L.panelPop(ctx, 260, 760, 640, 150, l, at(b, "versi lama", 9), { col: C.merah, judul: "VERSI LAMA" }, (x, y) => t(ctx, "tetap dihitung setiap frame", x + 320, y + 92, 38, { weight: 800, align: "center", color: C.merah }));
    L.panelPop(ctx, 1020, 760, 640, 150, l, tT + 1.5, { col: C.hijau, judul: "SEKARANG" }, (x, y) => t(ctx, "shadow map: MATI saat malam", x + 320, y + 92, 38, { weight: 800, align: "center", color: C.hijau, fit: 600 }));
  };
  S.b7_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    const t15 = at(b, "lima belas mesh", 5), tG = at(b, "digabung", 9.5), t5 = at(b, "lima mesh", 12);
    L.judul(ctx, "Perbaikan 2: menggabungkan geometri", l, 0.3, { x: 960, y: 190, align: "center" });
    const parts = []; for (let i = 0; i < 15; i++) parts.push([i % 5, Math.floor(i / 5)]);
    const cols = [C.biru, "#1A2A44", "#111", C.emas, C.krem2]; const m = eio(clamp((l - tG) / 1.2)), sp = ramp(l, t15, 0.4);
    parts.forEach(([q, r], i) => { const ex = (q - 2) * 120, ey = (r - 1) * 110, gx = (q - 2) * 70, gy = (r - 1) * 50; const x = 960 + lerp(ex, gx, m) - 30, y = 520 + lerp(ey, gy, m) - 22;
      ctx.save(); ctx.globalAlpha *= sp; ctx.fillStyle = cols[m > 0.5 ? r % 5 : i % 5]; ctx.fillRect(x, y, 64 + m * 6, 44 + m * 6); ctx.restore(); });
    L.px(ctx, m < 0.5 ? "15 MESH" : "5 MESH", 960, 760, 9, m < 0.5 ? C.merah : C.hijau, { align: "center", a: sp });
    L.chip(ctx, "BAHAN SAMA = SATU MESH", 960, 860, C.toska, l, t5, { align: "center", cell: 5 });
  };
  const genangan = (ctx, x, y, r, a) => { const gr = ctx.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, D.hexA("#FFD98A", 0.7 * a)); gr.addColorStop(1, D.hexA("#FFD98A", 0)); ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.4, 0, 0, TAU); ctx.fill(); };
  S.b7_5 = function (ctx, b, l, tt) {
    const tJ = at(b, "Jadi, hanya", 8.5), tG = at(b, "genangan cahaya", 13);
    L.latar(ctx, tt, { gelap: l < tJ ? 0.65 : 0.3 });
    if (l < tJ) { L.judul(ctx, "Perbaikan 3: memalsukan cahaya", l, 0.3, { x: 960, y: 190, align: "center" });
      const tP = at(b, "setiap piksel", 5); for (let i = 0; i < 5; i++) { const x = 300 + i * 330; ctx.fillStyle = "#555"; ctx.fillRect(x - 6, 400, 12, 380); ctx.fillStyle = C.emas; ctx.fillRect(x - 30, 390, 60, 20); genangan(ctx, x, 800, 150, 1); }
      if (l > tP) { const n = Math.floor((l - tP) * 400); ctx.fillStyle = D.hexA(C.merah, 0.8); let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < Math.min(n, 900); i++) ctx.fillRect(Math.floor(r() * 220) * 8, 430 + Math.floor(r() * 50) * 8, 6, 6);
        L.chip(ctx, "SETIAP LAMPU × SETIAP PIKSEL", 960, 260, C.merah, l, tP, { align: "center", cell: 5 }); }
      return; }
    L.klip(ctx, b, l, tt, { label: "RUKO MALAM" });
    L.panelPop(ctx, SX, 190, 540, 260, l, tJ + 0.2, { col: C.emas, judul: "LAMPU SUNGGUHAN" }, (x, y) => { t(ctx, "hanya beberapa", x + 30, y + 100, 44, { weight: 800 }); t(ctx, "lampu terdekat", x + 30, y + 160, 44, { weight: 800, color: C.emas }); });
    L.panelPop(ctx, SX, 510, 540, 320, l, tG, { col: C.toska, judul: "SISANYA" }, (x, y) => { genangan(ctx, x + 270, y + 120, 200, 1); t(ctx, "tekstur bulat bergradasi", x + 270, y + 230, 34, { weight: 800, align: "center" }); t(ctx, "di permukaan jalan", x + 270, y + 280, 32, { weight: 700, align: "center", color: C.krem2 }); });
  };
  S.b7_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.62 });
    const tT = at(b, "draw call turun", 2.5), tR = at(b, "ratusan orang", 8.5), tQ = at(b, "pengatur kualitas", 12.5);
    L.judul(ctx, "Hasilnya di malam hari", l, 0.3, { x: 960, y: 190, align: "center" });
    L.batang(ctx, 240, 300, 1100, [{ label: "draw call, versi lama", v: 476, max: 500, col: C.merah, teks: "±470" }, { label: "draw call, sekarang", v: 240, max: 500, col: C.hijau, teks: "±240" }], l, tT, { rh: 140, stagger: 1.5, bh: 56 });
    L.chip(ctx, "PADAHAL KOTA KINI RAMAI", 960, 545, C.emas, l, tR, { align: "center", cell: 5 });
    L.panelPop(ctx, 300, 680, 1320, 200, l, tQ, { col: C.toska, judul: "PENGATUR KUALITAS OTOMATIS" }, (x, y) => { t(ctx, "frame mulai melambat → resolusi diturunkan, bayangan dimatikan", x + 660, y + 115, 38, { weight: 800, align: "center", fit: 1240 }); });
  };
  S.b7_7 = function (ctx, b, l, tt) {
    const tZ = at(b, "Ternyata", 10.5), tB = at(b, "dua sentimeter", 16), tH = at(b, "warna hijau", 21);
    L.latar(ctx, tt, { gelap: l < tZ ? 0.62 : 0.3 });
    if (l < tZ) { L.judul(ctx, "Kenapa jalan senja tampak hijau gelap?", l, 0.3, { x: 960, y: 230, align: "center" });
      ctx.fillStyle = "#2A3A2A"; ctx.fillRect(260, 380, 1400, 380); ctx.fillStyle = D.hexA(C.emas, 0.5); for (let x = 300; x < 1640; x += 140) ctx.fillRect(x, 566, 70, 10);
      L.chip(ctx, "MASALAH PENCAHAYAAN?", 960, 820, C.krem2, l, at(b, "awalnya kami kira", 5.5), { align: "center", cell: 5 }); return; }
    L.klip(ctx, b, l, tt, { label: "TANGKAPAN AUDIT", rec: false });
    L.chip(ctx, "Z-FIGHTING", SX + 270, 190, C.merah, l, tZ, { align: "center", cell: 7, isi: true });
    L.panelPop(ctx, SX, 320, 540, 440, l, tB, { col: C.emas, judul: "TAMPAK SAMPING" }, (x, y) => { const yA = y + 180; ctx.fillStyle = "#3A3A44"; ctx.fillRect(x + 40, yA, 460, 20); t(ctx, "aspal", x + 40, yA - 16, 30, { weight: 800 });
      ctx.fillStyle = "#2E6B3A"; ctx.fillRect(x + 20, yA + 28, 500, 20); t(ctx, "tanah luar kota", x + 40, yA + 90, 30, { weight: 800, color: C.hijau }); L.px(ctx, "2 CM", x + 480, yA + 60, 3, C.emas, { align: "right" });
      if (l > tH) for (let i = 0; i < 12; i++) { ctx.fillStyle = (i + Math.floor(tt * 6)) % 2 ? "#2E6B3A" : "#3A3A44"; ctx.fillRect(x + 40 + i * 38, y + 290, 38, 40); }
      t(ctx, "GPU bingung mana yang lebih dekat", x + 270, y + 400, 30, { weight: 800, align: "center", color: C.krem2, a: ramp(l, tH, 0.3) }); });
  };
  S.b7_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.4 }); L.klip(ctx, b, l, tt);
    const L1 = [["LAYAR PENUH", at(b, "layar penuh", 2.5)], ["JEDA", at(b, "tombol jeda", 4)], ["SEMBUNYIKAN HUD", at(b, "menyembunyikan HUD", 5.5)]];
    L1.forEach(([s, ti], i) => { const p = pop(l, ti); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; L.panel(ctx, 90, 260 + i * 160, 400, 110, { col: C.toska }); L.px(ctx, s, 290, 300 + i * 160, 4, C.krem, { align: "center" }); ctx.restore(); });
    L.panelPop(ctx, 1440, 300, 400, 420, l, at(b, "tombol sentuh", 8), { col: C.emas, judul: "SENTUH" }, (x, y) => { ctx.fillStyle = C.hijau; ctx.fillRect(x + 40, y + 60, 140, 140); ctx.fillStyle = C.merah; ctx.fillRect(x + 220, y + 60, 140, 140);
      L.px(ctx, "GAS", x + 110, y + 112, 5, C.gelap, { align: "center", bayang: false }); L.px(ctx, "REM", x + 290, y + 112, 5, C.gelap, { align: "center", bayang: false });
      const u = 0.5 + 0.5 * Math.sin(tt * 2); ctx.fillStyle = C.krem; ctx.fillRect(x + 90 + u * 180, y + 220, 40, 60); t(ctx, "geser tanpa", x + 200, y + 340, 32, { weight: 800, align: "center" }); t(ctx, "mengangkat jari", x + 200, y + 385, 32, { weight: 800, align: "center" }); });
    L.chip(ctx, "HAL KECIL MENENTUKAN KENYAMANAN", 960, 990, C.emas, l, at(b, "Hal-hal kecil", 14), { align: "center", cell: 4 });
  };
  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
