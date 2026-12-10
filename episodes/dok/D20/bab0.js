/* D20 bab 0 — Kait: tiga robot peserta dengan toples modal 3 USD, klip hasil (nama disembunyikan), aturan modal habis, tiga teka-teki gaya kerja. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, P = L.P20;
  const at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  const S = {};
  const XS = [460, 960, 1460];
  S.b0_1 = function (ctx, b, l, t) {
    L.panggung(ctx, t, { lantai: 800, sorot: XS.map((x, i) => [x, P[L.URUT20[i]].col]) });
    const tM = at(b, "modal yang sama", 3), tQ = at(b, "model mana", 8);
    L.URUT20.forEach((id, i) => { const p = L.pop(l, 0.3 + i * 0.3); if (p.a <= 0) return;
      L.rob20(ctx, id, XS[i], 800, t, { eks: l > tQ ? "fokus" : "senang", fase: i, a: p.a, lompat: (1 - p.sp) * 60, k: 1.25 });
      L.dompet(ctx, XS[i] + 170, 640, 0.55, 3, P[id].col, t, { a: ramp(l, tM + i * 0.2, 0.4) }); });
    L.judul(ctx, "Modal sama: 3 dolar", l, tM, { y: 220, size: 80, align: "center", x: 960 });
    L.lencana(ctx, "SIAPA PALING BAGUS?", 960, 330, C.kuning, l, tQ, { size: 44, rot: -0.02 });
  };
  S.b0_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Animasi 3D lucu · 8 detik · 100% kode", l, 0.2, { y: 200, size: 60, kecil: "TUGAS" });
    L.tigaKlip(ctx, l, (l * 0.9) % 8, { y: 380, sembunyi: true, at: [0.4, 0.7, 1.0] });
    L.lencana(ctx, "DITULIS DENGAN KODE PROGRAM", 960, 820, C.merah, l, at(b, "ditulis dengan kode", 6), { size: 38 });
  };
  S.b0_3 = function (ctx, b, l, t) {
    L.panggung(ctx, t, { lantai: 800, sorot: [[760, C.fable]] });
    const tH = at(b, "Begitu modalnya habis", 1.2), tS = at(b, "langsung dihentikan", 3);
    const sisa = 3 * (1 - clamp((l - tH) / Math.max(0.5, tS - tH)));
    L.rob20(ctx, "fable", 760, 800, t, { eks: l > tS ? "tidur" : "keringat", k: 1.6, lengan: "pegang" });
    L.dompet(ctx, 1260, 640, 1.0, sisa, C.fable, t, {});
    L.lencana(ctx, "DIHENTIKAN", 760, 200, C.gagal, l, tS, { size: 64, isi: true, rot: -0.06 });
    L.ucap(ctx, "...padahal belum jadi!", 1060, 190, 560, 1180, 420, l, at(b, "sudah jadi atau belum", 5.5), { size: 38, bg: "#FFE9E7" });
  };
  S.b0_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const T = [at(b, "diam selama", 1.5), at(b, "tiga menit setelah", 6), at(b, "kehabisan modal", 10.5)];
    const K3 = [["8 menit diam", "tanpa menulis satu berkas pun", "0:00 → 8:00"], ["render dalam 3 menit", "video pertama langsung jadi", "▶ 3:00"], ["modal habis", "sebelum melihat hasilnya sendiri", "$0,00"]];
    K3.forEach(([j, s, big], i) => { const p = L.pop(l, T[i]); if (p.a <= 0) return; const x = 130 + i * 565, y = 250;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 30);
      ctx.fillStyle = C.hitam2; ctx.fillRect(x, y, 530, 520); ctx.fillStyle = C.kuning; ctx.fillRect(x, y, 530, 8);
      L.robot(ctx, x + 265, y + 230, 0.9, t, { col: "#5A5952", eks: i === 0 ? "fokus" : i === 1 ? "senang" : "keringat", label: "?", fase: i });
      L.t(ctx, big, x + 265, y + 410, 48, { mono: true, weight: 800, color: C.kuning, align: "center", fit: 480 });
      L.t(ctx, j, x + 30, y + 470, 34, { weight: 800, color: C.inkG, fit: 470 }); ctx.restore();
      L.t(ctx, s, x + 30, y + 570, 28, { weight: 600, color: C.ink2G, fit: 490, a: p.a }); });
    L.t(ctx, "Siapa mereka?", 960, 200, 52, { weight: 800, color: C.inkG, align: "center", a: ramp(l, 0.2, 0.5) });
  };
  S.b0_5 = function (ctx, b, l, t) {
    L.kamar(ctx, t, {});
    L.laptop(ctx, 1010, 690, 0.62, l, t, { layar: (c, x, y, w, h) => { L.t(c, "claude --max-budget-usd 3", x + 24, y + 60, 26, { mono: true, weight: 600, color: L.T.prompt }); } });
    L.raka(ctx, 620, 700, 1.15, t, { duduk: true, pose: "ketik", eks: "kagum" });
    L.butir(ctx, [{ s: "membatasi biaya agen AI", tanda: "1", at: at(b, "cara membatasi", 1.5) }, { s: "harga per token bisa menipu", tanda: "2", at: at(b, "harga per token", 3.5) },
      { s: "prompt yang hemat modal", tanda: "3", at: at(b, "menulis prompt", 6) }], 1180, 250, 640, l, { size: 36, lh: 86 });
  };
  L.reg20(0, S);
})(typeof window !== "undefined" ? window : globalThis);
