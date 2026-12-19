/* D28 bab 2 — Aturan main: tiga aturan yang sama untuk semua, jalur Claude Code (Opus, Fable lewat kunci API; Astra lewat
   OpenRouter) dengan modal $3 per tugas, jalur Antigravity CLI (Helium, Neon) dengan kuota langganan, satu laptop, izin perintah terbatas. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d28, C = L.C, M = L.M;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  function jam(ctx, x, y, r, frac) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = C.tinta; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = "rgba(240,117,96,0.5)"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.9, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac); ctx.fill();
    ctx.strokeStyle = C.tinta; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(-Math.PI / 2 + Math.PI * 2 * frac) * r * 0.8, Math.sin(-Math.PI / 2 + Math.PI * 2 * frac) * r * 0.8); ctx.stroke(); ctx.restore(); }
  S.b2_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.judul(ctx, "Aturan yang sama untuk kelima model", l, 0.2, { y: 190, size: 60 });
    const t1 = at(b, "proyek awal", 3), t2 = at(b, "perintah yang sama", 5), t3 = at(b, "empat puluh lima menit", 7);
    L.kertas(ctx, 150, 330, 500, 440, l, t1, (X, Y, w) => { ctx.fillStyle = "#E8DCC0"; ctx.fillRect(140, 70, 220, 160); ctx.fillStyle = "#D2B47C"; ctx.fillRect(140, 50, 100, 30);
      t(ctx, "proyek awal", w / 2, 320, 44, { weight: 900, color: C.tinta, align: "center" }); t(ctx, "disalin bersih", w / 2, 375, 32, { weight: 600, color: C.tinta2, align: "center" }); }, { rot: -0.02 });
    L.kertas(ctx, 710, 330, 500, 440, l, t2, (X, Y, w) => { for (let i = 0; i < 6; i++) { ctx.fillStyle = "rgba(42,38,34,0.25)"; ctx.fillRect(110, 70 + i * 32, i === 5 ? 160 : 280, 14); }
      t(ctx, "perintah sama", w / 2, 320, 44, { weight: 900, color: C.tinta, align: "center" }); t(ctx, "kata demi kata", w / 2, 375, 32, { weight: 600, color: C.tinta2, align: "center" }); }, { rot: 0.01 });
    L.kertas(ctx, 1270, 330, 500, 440, l, t3, (X, Y, w) => { jam(ctx, w / 2, 150, 95, clamp((l - t3) / 3) * 0.75);
      t(ctx, "45 menit", w / 2, 320, 44, { weight: 900, color: C.tinta, align: "center" }); t(ctx, "per tugas", w / 2, 375, 32, { weight: 600, color: C.tinta2, align: "center" }); }, { rot: -0.01 });
  };
  S.b2_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tC = at(b, "Claude Code", 1), tK = at(b, "kunci API Anthropic", 4), tA = at(b, "OpenRouter", 6), tM = at(b, "modal tiga dolar", 9), tH = at(b, "langsung berhenti", 12);
    L.terminal(ctx, 140, 160, 1000, 330, [{ s: "$ claude -p \"$(cat PROMPT_BUG.md)\" \\", col: C.kuning }, { s: "    --model <peserta> --max-budget-usd 3", col: C.kuning }, "", { s: "Opus · Fable  → kunci API Anthropic", col: C.kapur }, { s: "Astra         → lewat OpenRouter", col: C.kapur }],
      { a: ramp(l, tC, 0.5), judul: "Claude Code", size: 30 });
    [["opus", tK], ["fable", tK + 0.3], ["astra", tA]].forEach(([k, t0], i) => L.gelas(ctx, k, 260 + i * 300, 830, 1.0, { nama: M[k].nama, a: ramp(l, t0, 0.5) }));
    // celengan modal $3
    const p = L.pop(l, tM); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(1480, 420); ctx.scale(0.85 + 0.15 * p.sp, 0.85 + 0.15 * p.sp);
      ctx.fillStyle = C.kertas; ctx.beginPath(); ctx.roundRect(-180, -150, 360, 300, 30); ctx.fill(); t(ctx, "MODAL", 0, -80, 40, { weight: 900, color: C.tinta2, align: "center" });
      t(ctx, "$3", 0, 40, 130, { weight: 900, color: "#2F6B57", align: "center" }); t(ctx, "per tugas", 0, 110, 34, { weight: 700, color: C.tinta2, align: "center" }); ctx.restore(); }
    if (l > tH) { L.lencana(ctx, "habis = berhenti di tempat", 1480, 700, C.merah, l, tH, { size: 40, ink: "#FFF", rot: -0.04 }); }
  };
  S.b2_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "Antigravity CLI", 1), tP = at(b, "persen kuota", 4), tS = at(b, "setara harga API", 7);
    L.terminal(ctx, 140, 160, 1000, 300, [{ s: "$ agy -p \"$(cat PROMPT_BUG.md)\" \\", col: C.kuning }, { s: "    --model <peserta> --output-format stream-json", col: C.kuning }, "", { s: "Helium · Neon → langganan Gemini", col: C.kapur }],
      { a: ramp(l, tA, 0.5), judul: "Antigravity CLI", size: 30 });
    [["helium", tA + 0.5], ["neon", tA + 0.8]].forEach(([k, t0], i) => L.gelas(ctx, k, 380 + i * 360, 830, 1.0, { nama: M[k].nama, a: ramp(l, t0, 0.5) }));
    L.kertas(ctx, 1250, 170, 540, 250, l, tP, (X, Y, w) => { t(ctx, "biaya = % kuota", w / 2, 90, 46, { weight: 900, color: C.tinta, align: "center" });
      t(ctx, "sebelum & sesudah tugas", w / 2, 160, 32, { weight: 600, color: C.tinta2, align: "center" }); }, { rot: 0.02 });
    L.kertas(ctx, 1250, 500, 540, 330, l, tS, (X, Y, w) => { t(ctx, "+ setara harga API", w / 2, 80, 42, { weight: 900, color: C.tinta, align: "center" });
      t(ctx, "token di log × harga", w / 2, 150, 34, { mono: true, weight: 700, color: "#2F6B57", align: "center" }); t(ctx, "OpenRouter", w / 2, 200, 34, { mono: true, weight: 700, color: "#2F6B57", align: "center" });
      t(ctx, "supaya bisa dibandingkan", w / 2, 270, 30, { weight: 600, color: C.tinta2, align: "center" }); }, { rot: -0.015 });
  };
  S.b2_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tL = at(b, "satu laptop", 1), tS = at(b, "satu per satu", 3), tP = at(b, "perintah tertentu", 7), tI = at(b, "menginstal paket baru", 11);
    // laptop dengan antrean gelas
    const p = ramp(l, tL, 0.5); if (p > 0) { ctx.save(); ctx.globalAlpha *= p; ctx.fillStyle = "#2A2C33"; ctx.beginPath(); ctx.roundRect(170, 230, 760, 440, 18); ctx.fill(); ctx.fillStyle = "#0E1513"; ctx.fillRect(196, 256, 708, 388);
      ctx.fillStyle = "#3A3D45"; ctx.beginPath(); ctx.moveTo(110, 690); ctx.lineTo(990, 690); ctx.lineTo(940, 670); ctx.lineTo(160, 670); ctx.fill(); ctx.fillRect(110, 690, 880, 22); ctx.restore();
      const aktif = Math.floor(clamp((l - tS) / 4) * 5 * 0.999); L.URUT.forEach((k, i) => { const x = 280 + i * 135; L.gelas(ctx, k, x, 560, 0.7, { nama: false, a: p * (i === aktif ? 1 : 0.35) }); });
      t(ctx, "satu laptop · satu per satu", 550, 790, 40, { weight: 800, color: C.kapur, align: "center", kapur: true, a: ramp(l, tS, 0.4) });
      t(ctx, "tanpa campur tangan di tengah jalan", 550, 850, 32, { weight: 600, color: C.kapur2, align: "center", a: ramp(l, tS + 1, 0.4) }); }
    const ok = [["php artisan test", true], ["npm run cek", true], ["npm run build", true], ["composer require …", false], ["npm install …", false]];
    t(ctx, "boleh dijalankan model:", 1120, 260, 40, { weight: 800, color: C.kuning, kapur: true, a: ramp(l, tP, 0.4) });
    ok.forEach(([s, v], i) => { const t0 = v ? tP + 0.3 + i * 0.3 : tI + (i - 3) * 0.4; if (l < t0) return; const y = 350 + i * 100;
      L.centang(ctx, 1150, y - 14, 1, v, l, t0); t(ctx, s, 1210, y, 40, { mono: true, weight: 700, color: v ? C.kapur : C.merah, a: ramp(l, t0, 0.3) }); });
  };
  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
