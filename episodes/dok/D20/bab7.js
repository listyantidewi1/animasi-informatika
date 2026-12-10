/* D20 bab 7 — Pelajaran memakai agen AI dengan modal terbatas (lima butir menumpuk), keterbukaan + alamat GitHub, penutup + layar akhir 20 detik. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, P = L.P20;
  const at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  const S = {};
  const PEL = [["Pasang batas biaya", "--max-budget-usd · batas per API key"], ["Render hasil pertama sedini mungkin", "Astra: menit 3 · Fable: menit 9"], ["Sisakan modal untuk memeriksa hasil", "Carbon & Astra melihat frame sendiri"], ["Jangan pilih model dari harga per token saja", "lihat hasil untuk uang yang sama"], ["Siapkan saldo cadangan untuk model mahal", "penyedia memesan biaya lebih dulu"]];
  function daftar(ctx, l, t, k, t0) {
    L.latar(ctx, "gelap", t);
    L.t(ctx, "PELAJARAN", 130, 190, 34, { mono: true, weight: 700, color: C.merah, ls: 2 });
    PEL.forEach(([s, ket], i) => { if (i > k) return; const y = 270 + i * 120, aktif = i === k, p = aktif ? L.pop(l, t0) : { a: 1, sp: 1 }; if (p.a <= 0) return;
      ctx.save(); ctx.globalAlpha *= p.a * (aktif ? 1 : 0.45); ctx.translate((1 - p.sp) * 30, 0);
      ctx.fillStyle = aktif ? C.kuning : C.hitam3; ctx.fillRect(130, y, 84, 84); L.t(ctx, String(i + 1), 172, y + 60, 50, { mono: true, weight: 800, color: aktif ? "#0A0A09" : C.inkG, align: "center" });
      L.t(ctx, s, 250, y + 44, aktif ? 46 : 38, { weight: 800, color: C.inkG, fit: 1500 }); L.t(ctx, ket, 250, y + 84, 26, { mono: true, weight: 600, color: aktif ? C.kuning : C.ink2G, fit: 1500 }); ctx.restore(); });
  }
  S.b7_1 = (ctx, b, l, t) => daftar(ctx, l, t, 0, at(b, "Pertama", 1.5));
  S.b7_2 = (ctx, b, l, t) => daftar(ctx, l, t, 1, 0.3);
  S.b7_3 = (ctx, b, l, t) => daftar(ctx, l, t, 2, 0.3);
  S.b7_4 = (ctx, b, l, t) => daftar(ctx, l, t, 3, 0.3);
  S.b7_5 = (ctx, b, l, t) => daftar(ctx, l, t, 4, 0.3);
  S.b7_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Keterbukaan", l, 0.2, { y: 200, size: 64, kecil: "DIBUAT DENGAN BANTUAN CLAUDE" });
    L.butir(ctx, [{ s: "uji, naskah, dan animasi video ini dibantu Claude", at: 0.8 }, { s: "Fable dibuat oleh Anthropic, pembuat Claude", at: at(b, "Fable, salah satu", 5), col: C.fable }, { s: "log mentah, prompt, kode, dan video peserta ada di GitHub", at: at(b, "Karena itu", 11), col: C.ok }], 130, 320, 1660, l, { size: 38, lh: 90 });
    const a = ramp(l, at(b, "GitHub", 14), 0.5); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.hitam2; ctx.fillRect(130, 640, 1660, 150); ctx.strokeStyle = C.ok; ctx.lineWidth = 3; ctx.strokeRect(130, 640, 1660, 150);
    L.t(ctx, "github.com/listyantidewi1/laravel-tiga-bahasa", 960, 706, 46, { mono: true, weight: 800, color: C.inkG, align: "center", fit: 1600 });
    L.t(ctx, "cabang uji-claude-code-gratis · folder uji-gratis", 960, 760, 30, { mono: true, weight: 600, color: C.ok, align: "center" }); ctx.restore();
  };
  S.b7_7 = function (ctx, b, l, t) {
    L.panggung(ctx, t, { lantai: 560, sorot: [[560, C.carbon], [960, C.astra], [1360, C.fable]] });
    [560, 960, 1360].forEach((x, i) => { const id = L.URUT20[i]; L.rob20(ctx, id, x, 560, t, { eks: "senang", fase: i, k: 0.9, lengan: Math.sin(t * 3 + i) > 0.6 ? "angkat" : "diam" }); L.dompet(ctx, x + 120, 470, 0.32, 3, P[id].col, t, {}); });
    L.ucap(ctx, "Modal $3: pilih model mana? Animasi apa?", 560, 120, 800, 960, 300, l, 0.6, { size: 38 });
    L.t(ctx, "Tulis di kolom komentar", 960, 640, 40, { weight: 800, color: C.kuning, align: "center", a: ramp(l, at(b, "Tulis di kolom", 5), 0.5) });
  };
  L.reg20(7, S);
})(typeof window !== "undefined" ? window : globalThis);
