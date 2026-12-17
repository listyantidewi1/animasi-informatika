/* CC01 bab 9 — CLAUDE.md lewat /init: Claude tidak ingat sesi sebelumnya, /init menulis ringkasan proyek, isi file (rekaman),
   boleh disunting sendiri, dibaca otomatis tiap Claude Code dibuka di folder ini. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.cc, C = L.C, L19 = K.d19;
  const { clamp, lerp } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  S.b9_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tN = at(b, "memulai dari nol", 3), tF = at(b, "CLAUDE.md.", 13);
    t(ctx, "Sesi baru = mulai dari nol", 300, 240, 58, { weight: 800, a: ramp(l, tN - 0.5, 0.4) });
    [0, 1, 2].forEach(i => { const a = ramp(l, tN + i * 0.5, 0.4); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.term; ctx.beginPath(); ctx.roundRect(300 + i * 330, 340, 290, 200, 10); ctx.fill();
      t(ctx, ["Senin", "Selasa", "Rabu"][i], 445 + i * 330, 400, 28, { weight: 700, color: "#CCCCCC", align: "center" }); t(ctx, "?", 445 + i * 330, 500, 70, { weight: 900, color: C.jingga, align: "center" }); ctx.restore(); });
    L.kartuPrompt(ctx, "CLAUDE.md", "Catatan proyek yang dibaca Claude setiap kali dibuka di folder ini", 300, 640, 960, { a: ramp(l, tF - 0.6, 0.5), size: 34 });
  };
  S.b9_2 = L.adegan({ m0: "b9_init", m1: "b10_git", sampai: /esc to interrupt/i, g1: 1, mulai: "Ketik /init,", tuts: [[["/init"], "Ketik /init,"], [["Enter"], "tekan Enter."]],
    catatan: [["Claude membaca semua file, lalu menulis CLAUDE.md", "membaca semua", null]], belum: "/init (rekaman laptop)" });
  S.b9_3 = L.adegan({ m0: "b9_init", m1: "b10_git", g0: 0, belum: "isi CLAUDE.md (rekaman laptop)" });
  S.b9_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tU = at(b, "mengubah file ini sendiri", 2), tA = at(b, "Bahasa Indonesia.", 8), tO = at(b, "dibaca otomatis", 11);
    ctx.save(); ctx.globalAlpha *= ramp(l, 0.2, 0.5); ctx.fillStyle = "#1E1E1E"; ctx.beginPath(); ctx.roundRect(260, 170, 1160, 660, 12); ctx.fill();
    t(ctx, "CLAUDE.md", 290, 215, 24, { mono: true, weight: 700, color: "#8A8A8A" });
    ["# CLAUDE.md", "", "(isi dari /init, lihat rekaman)", "", "## Aturan"].forEach((s, i) => t(ctx, s, 300, 280 + i * 50, 30, { mono: true, weight: 500, color: "#D4D4D4" }));
    const ket = "- Semua teks website memakai Bahasa Indonesia.", n = Math.floor(clamp((l - tU - 1) * 18, 0, ket.length));
    t(ctx, ket.slice(0, n), 300, 530, 30, { mono: true, weight: 600, color: "#9CDCFE" }); ctx.restore();
    L.catatan(ctx, "Boleh kamu sunting sendiri", 1480, 240, { a: ramp(l, tU, 0.5), w: 330, size: 28 });
    L.catatan(ctx, "Dibaca otomatis setiap Claude Code dibuka di folder ini", 1480, 460, { a: ramp(l, tO, 0.5), w: 330, size: 26, warna: "#D8F0DF" });
  };
  L.reg(9, S);
})(typeof window !== "undefined" ? window : globalThis);
