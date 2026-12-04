/* D16 bab 8 — Penutup: kalimat penutup cuitan diberi tanda bintang, dua tokoh gagasan, pembagian tugas (boleh dibantu AI vs
   tetap tugasmu), pertanyaan reflektif, pustakawan dan pembaca; lalu catatan pembuatan + daftar sumber. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  const BOLEH = ["merapikan format", "membuat link", "halaman web jadi catatan", "draf ringkasan", "mencari catatan lama"];
  const TUGAS = ["memahami materi", "menarik kesimpulan", "meninjau perjalanan belajar"];

  S.b8_1 = function (ctx, b, l, t) {
    const tTid = L.at(b, "tidak salah"), tJau = L.at(b, "terlalu jauh"), tDua = L.at(b, "Dua orang"), tSem = L.at(b, "tidak menyerahkan semuanya");
    L.latar(ctx, t);
    const p = L.pop(l, 0.05);
    L.panel(ctx, 110, 160, 960, 680, { num: "→", title: "kalimat penutup cuitan", col: C.pu, a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      L.t(ctx, "start with his vault", 160, 330, 54, { weight: 800, color: C.ink });
      L.t(ctx, "then let an agent", 160, 420, 54, { weight: 800, color: C.ink });
      const w = L.t(ctx, "keep it alive", 160, 510, 54, { weight: 800, color: l > tJau ? C.re : C.ink });
      if (l > tJau - 0.1) { L.t(ctx, "*", 170 + w, 490, 80, { weight: 800, color: C.re, a: ramp(l, tJau - 0.1, 0.3) });
        L.para(ctx, "* terlalu jauh: dua orang di balik tren ini tidak menyerahkan semuanya kepada AI.", 160, 640, 36, 860, { weight: 700, color: C.re, sans: true, a: ramp(l, tJau + 0.3, 0.5) }); }
      L.pil(ctx, "repo-nya gratis: benar", 160, 590 - 0, 30, C.gr, { a: ramp(l, tTid - 0.2, 0.4) * (1 - ramp(l, tJau + 0.1, 0.3)) });
      ctx.restore(); }
    const pa = L.pop(l, tDua - 0.2), pb = L.pop(l, tDua + 0.2);
    L.profil(ctx, 1130, 200, 680, "Steph Ango", "jangan mendelegasikan pemahaman", "SA", C.or, { a: pa.a, sp: pa.sp, h: 190, act: l > tSem });
    L.profil(ctx, 1130, 450, 680, "Andrej Karpathy", "sumber dipilih satu per satu", "AK", C.cy, { a: pb.a, sp: pb.sp, h: 190, act: l > tSem });
    L.pil(ctx, "manusia tetap memahami", 1470, 760, 36, C.ye, { align: "center", isi: true, a: ramp(l, tSem, 0.5) });
  };

  function kolom(ctx, l, x, judul, col, isi, ts, o = {}) {
    const p = o.p || { a: 1, sp: null }; L.panel(ctx, x, 230, 780, 610, { num: o.num, title: judul, col, a: p.a * (o.redup || 1), sp: p.sp, act: o.act });
    if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a * (o.redup || 1);
    isi.forEach((s, i) => { const a = ts ? ramp(l, ts[i] - 0.2, 0.4) : 1; if (a <= 0) return; const y = 370 + i * 92;
      ctx.fillStyle = D.hexA(col, 0.12 * a); L.rr(ctx, x + 30, y - 52, 720, 74, 6); ctx.fill();
      L.t(ctx, o.tanda || "✓", x + 60, y, 40, { weight: 800, color: col, a, align: "center" }); L.t(ctx, s, x + 100, y, 38, { weight: 700, color: C.ink, a, fit: 630 }); });
    if (o.ikon === "agen") L.agen(ctx, x + 680, 800, 110, o.t, { a: p.a });
    ctx.restore(); }

  S.b8_2 = function (ctx, b, l, t) {
    const tPem = L.at(b, "pembagian yang masuk akal"), ts = [L.at(b, "merapikan format"), L.at(b, "membuat link"), L.at(b, "halaman web"), L.at(b, "draf ringkasan"), L.at(b, "mencari catatan lama")];
    L.latar(ctx, t);
    L.judul(ctx, "pembagian yang masuk akal", l, tPem - 0.4, { y: 190, size: 52 });
    kolom(ctx, l, 110, "BOLEH DIBANTU AI", C.pu, BOLEH, ts, { num: "AI", p: L.pop(l, ts[0] - 0.5), act: true });
    kolom(ctx, l, 1030, "TETAP TUGASMU", C.ye, [], null, { num: "KAMU", p: L.pop(l, tPem), redup: 0.35 });
  };

  S.b8_3 = function (ctx, b, l, t) {
    const ts = [L.at(b, "memahami materi"), L.at(b, "menarik kesimpulan"), L.at(b, "meninjau perjalanan")], tSen = L.at(b, "kamu kerjakan sendiri");
    L.latar(ctx, t);
    L.judul(ctx, "pembagian yang masuk akal", l, -1, { y: 190, size: 52 });
    kolom(ctx, l, 110, "BOLEH DIBANTU AI", C.pu, BOLEH, null, { num: "AI", redup: 0.45 });
    kolom(ctx, l, 1030, "TETAP TUGASMU", C.ye, TUGAS, ts, { num: "KAMU", act: true, tanda: "★" });
    if (l > tSen) { ctx.save(); ctx.globalAlpha *= ramp(l, tSen, 0.4); L.orang(ctx, 1700, 830, 150, C.ye); ctx.restore(); }
  };

  S.b8_4 = function (ctx, b, l, t) {
    const tPik = L.at(b, "Pikirkan dulu"), tSer = L.at(b, "ingin kamu serahkan"), tTid = L.at(b, "tidak?");
    L.latar(ctx, t);
    L.pikir(ctx, l, tPik - 0.2, { y: 190, detik: 3.2, mulai: Math.max(0.5, D.speechEnd(b) - tPik + 0.2) });
    const pa = L.pop(l, tSer - 0.3), pb = L.pop(l, tTid - 0.3);
    L.panel(ctx, 110, 260, 820, 580, { num: "AI", title: "kuserahkan kepada AI", col: C.pu, a: pa.a, sp: pa.sp });
    L.panel(ctx, 990, 260, 820, 580, { num: "KAMU", title: "kukerjakan sendiri", col: C.ye, a: pb.a, sp: pb.sp });
    [[pa, 110, C.pu], [pb, 990, C.ye]].forEach(([p, x, col]) => { if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a;
      for (let i = 0; i < 4; i++) { ctx.strokeStyle = D.hexA(col, 0.35); ctx.setLineDash([10, 10]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 50, 440 + i * 100); ctx.lineTo(x + 770, 440 + i * 100); ctx.stroke(); }
      ctx.setLineDash([]); L.t(ctx, "?", x + 410, 640, 140, { weight: 800, color: D.hexA(col, 0.5), align: "center" }); ctx.restore(); });
  };

  S.b8_5 = function (ctx, b, l, t) {
    const tPus = L.at(b, "pustakawan"), tPem = L.at(b, "pembacanya."), tSam = L.at(b, "Sampai jumpa");
    L.latar(ctx, t);
    const fa = 1 - ramp(l, tSam + 1.2, 1.2) * 0.6;
    ctx.save(); ctx.globalAlpha *= fa;
    L.graf(ctx, [110, 160, 1700, 520], t, { n: 30, label: false, seed: 16, redup: 0.8 });
    const pa = ramp(l, tPus - 0.3, 0.5), pb = ramp(l, tPem - 0.3, 0.5);
    if (pa > 0) { L.agen(ctx, 620, 770, 190, t, { a: pa }); L.pil(ctx, "pustakawan", 620, 830, 34, C.pu, { align: "center", isi: true, a: pa }); }
    if (pb > 0) { L.orang(ctx, 1300, 780, 220, C.ye, { a: pb }); L.pil(ctx, "pembaca", 1300, 830, 34, C.ye, { align: "center", isi: true, a: pb }); }
    ctx.restore();
    const pe = L.pop(l, tSam - 0.1);
    if (pe.a > 0) { L.panel(ctx, 560, 190, 800, 280, { num: "D16", title: "sampai jumpa", col: C.or, a: pe.a, sp: pe.sp, act: true });
      ctx.save(); ctx.globalAlpha *= pe.a; L.t(ctx, "otak kedua boleh dibantu,", 960, 340, 44, { weight: 800, color: C.ink, align: "center", sans: true });
      L.t(ctx, "pemahaman tetap milikmu.", 960, 410, 44, { weight: 800, color: C.ye, align: "center", sans: true }); ctx.restore(); }
  };

  S.b8_99 = function (ctx, b, l, t) {
    L.latar(ctx, t);
    const p = L.pop(l, 0.1);
    L.panel(ctx, 110, 120, 760, 740, { num: "AI", title: "CATATAN PEMBUATAN", col: C.pu, a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      L.para(ctx, "Naskah disusun dengan bantuan AI, termasuk Claude buatan Anthropic, lalu diperiksa faktanya dan disunting oleh manusia.", 150, 270, 38, 680, { weight: 700, color: C.ink, sans: true });
      L.para(ctx, "Suara narasi dibuat dengan AI. Semua gambar digambar dengan kode. Tokoh nyata ditampilkan tanpa wajah.", 150, 560, 34, 680, { weight: 600, color: C.ink2, sans: true });
      ctx.restore(); }
    const ps = L.pop(l, 0.5);
    L.panel(ctx, 930, 120, 880, 740, { num: "S", title: "SUMBER", col: C.cy, a: ps.a, sp: ps.sp });
    if (ps.a > 0) { ctx.save(); ctx.globalAlpha *= ps.a;
      ["cuitan @v1lrok, 3 Des 2026", "stephango.com/vault dan /about", "github.com/kepano/kepano-obsidian", "github.com/obsidianmd/obsidian-skills", "obsidian.md/help (konektor)", "pengumuman Obsidian, 25 Nov 2026", "gist Karpathy: LLM Wiki, Apr 2026", "palet Flexoki (MIT), Steph Ango", "huruf JetBrains Mono (OFL)"].forEach((s, i) =>
        L.t(ctx, "· " + s, 970, 240 + i * 66, 30, { weight: 600, color: i < 7 ? C.ink : C.ink2, fit: 800, a: ramp(l, 0.6 + i * 0.12, 0.3) }));
      ctx.restore(); }
  };

  L.reg(8, S);
})(typeof window !== "undefined" ? window : globalThis);
