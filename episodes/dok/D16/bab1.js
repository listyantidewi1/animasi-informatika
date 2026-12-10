/* D16 bab 1 — Tujuh repo gratis: isi cuitan (diterjemahkan, kata asli yang penting disorot), daftar tujuh repo dan kalimat
   penutupnya, siapa Steph Ango (tanpa wajah, monogram), pola cuitan "7 repo gratis" yang sedang laris. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  S.b1_1 = function (ctx, b, l, t) {
    const tCeo = L.at(b, "CEO Obsidian"), tTem = L.at(b, "template vault"), tTet = L.at(b, "tetapi orang"), tFol = L.at(b, "folder kosong");
    L.latar(ctx, t);
    const p = L.pop(l, 0.1);
    L.panel(ctx, 110, 150, 1080, 700, { num: "X", title: "isi cuitan (diterjemahkan)", right: "3 Des 2026", col: C.bl, a: p.a, sp: p.sp });
    ctx.save(); ctx.globalAlpha *= p.a;
    const s1 = "CEO Obsidian membagikan template vault pribadinya di GitHub secara gratis,", s2 = "tetapi orang masih saja membangun otak kedua mereka dari folder kosong.";
    const u1 = clamp((l - tCeo + 0.2) / Math.max(0.8, tTet - tCeo)), u2 = clamp((l - tTet + 0.1) / Math.max(0.6, tFol - tTet + 0.3));
    const ls1 = L.wrap(ctx, s1, 46, 960, { sans: true, weight: 700 }), ls2 = L.wrap(ctx, s2, 46, 960, { sans: true, weight: 700 });
    let n = Math.floor(s1.length * u1), k = 0;
    ls1.forEach((ln, i) => { const m = clamp(n - k, 0, ln.length); k += ln.length + 1; L.t(ctx, ln.slice(0, m), 150, 300 + i * 64, 46, { weight: 700, color: C.ink, sans: true }); });
    n = Math.floor(s2.length * u2); k = 0;
    ls2.forEach((ln, i) => { const m = clamp(n - k, 0, ln.length); k += ln.length + 1; L.t(ctx, ln.slice(0, m), 150, 320 + ls1.length * 64 + i * 64, 46, { weight: 700, color: C.ink2, sans: true }); });
    // folder kosong
    const pf = L.pop(l, tFol); if (pf.a > 0) { ctx.save(); ctx.globalAlpha *= pf.a; L.berkas(ctx, 150, 760, "folder-kosong/", C.ye, { folder: true, size: 44 }); L.t(ctx, "0 catatan", 640, 760, 36, { weight: 700, color: C.ink3 }); ctx.restore(); }
    ctx.restore();
    // kata asli yang disorot
    const ph = L.pop(l, tTem - 0.1);
    L.panel(ctx, 1250, 150, 560, 700, { num: "!", title: "kata aslinya", col: C.ye, a: ph.a, sp: ph.sp, act: true });
    if (ph.a > 0) { ctx.save(); ctx.globalAlpha *= ph.a;
      L.t(ctx, "ditulis:", 1290, 290, 32, { weight: 600, color: C.ink3 });
      L.pil(ctx, "personal vault template", 1290, 370, 30, C.ye);
      L.pil(ctx, "his own vault", 1290, 470, 30, C.or, { a: ramp(l, tTem + 0.8, 0.4) });
      L.para(ctx, "Dua sebutan ini akan kita periksa di bab tiga.", 1290, 590, 34, 480, { weight: 600, color: C.ink2, sans: true, a: ramp(l, tTet, 0.5) });
      ctx.restore(); }
  };

  S.b1_2 = function (ctx, b, l, t) {
    const tTuj = L.at(b, "tujuh repo"), tSki = L.at(b, "sampai skill"), tPen = L.at(b, "Kalimat penutupnya"), tMul = L.at(b, "mulailah"), tBia = L.at(b, "lalu biarkan");
    L.latar(ctx, t);
    const p = L.pop(l, 0.05);
    L.panel(ctx, 110, 150, 900, 700, { num: "07", title: "TUJUH REPO", right: Math.min(7, Math.floor(1 + 6 * clamp((l - tTuj) / Math.max(0.6, tSki - tTuj)))) + "/7", col: C.or, a: p.a, sp: p.sp });
    ctx.save(); ctx.globalAlpha *= p.a; L.daftarRepo(ctx, 140, 250, 840, 84, t, { n: 7 * clamp((l - tTuj + 0.2) / Math.max(0.6, tSki - tTuj + 0.4)), act: l > tSki ? 6 : -1, size: 34 }); ctx.restore();
    const pp = L.pop(l, tPen - 0.1);
    L.panel(ctx, 1070, 150, 740, 700, { num: "→", title: "kalimat penutup", col: C.pu, a: pp.a, sp: pp.sp, act: l > tBia });
    if (pp.a > 0) { ctx.save(); ctx.globalAlpha *= pp.a;
      L.t(ctx, "start with his vault", 1110, 320, 46, { weight: 800, color: C.ink });
      L.t(ctx, "then let an agent", 1110, 390, 46, { weight: 800, color: C.pu, a: ramp(l, tBia - 0.2, 0.4) });
      L.t(ctx, "keep it alive", 1110, 460, 46, { weight: 800, color: C.pu, a: ramp(l, tBia - 0.2, 0.4) });
      ctx.strokeStyle = C.ln; ctx.beginPath(); ctx.moveTo(1110, 530); ctx.lineTo(1770, 530); ctx.stroke();
      L.para(ctx, "Mulailah dari vault-nya, lalu biarkan agen yang merawatnya.", 1110, 610, 40, 660, { weight: 700, color: C.ink2, sans: true, a: ramp(l, tMul, 0.5) });
      L.agen(ctx, 1700, 820, 110, t, { a: ramp(l, tBia, 0.5) }); ctx.restore(); }
  };

  S.b1_3 = function (ctx, b, l, t) {
    const tApl = L.at(b, "aplikasi catatan"), tPro = L.at(b, "programmer"), tCeo = L.at(b, "CEO-nya"), tKep = L.at(b, "kepano");
    L.latar(ctx, t);
    const p = L.pop(l, 0.1);
    L.jendela(ctx, 110, 150, 1040, 700, "Aplikasi Catatan", { a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      ctx.fillStyle = "#171615"; ctx.fillRect(112, 198, 270, 650);
      ["Daily", "Proyek", "Kuliah", "Ide", "Rapat PKL", "Resep"].forEach((s, i) => L.berkas(ctx, 135, 260 + i * 66, s, i < 3 ? C.ye : C.bl, { folder: i < 3, size: 30, color: C.ink2 }));
      L.graf(ctx, [400, 380, 740, 460], t, { n: 22, label: false, seed: 31, u: eio(clamp(l / 3)) });
      L.pil(ctx, "gratis", 1120, 260, 32, C.gr, { align: "right", a: ramp(l, tApl, 0.4) });
      L.pil(ctx, "disukai programmer", 1120, 330, 32, C.cy, { align: "right", a: ramp(l, tPro - 0.4, 0.4) });
      ctx.restore(); }
    const pc = L.pop(l, tCeo - 0.1);
    L.profil(ctx, 1210, 260, 600, "Steph Ango", "CEO Obsidian", "SA", C.or, { a: pc.a, sp: pc.sp, h: 200 });
    const pk = L.pop(l, tKep - 0.1);
    if (pk.a > 0) { L.panel(ctx, 1210, 520, 600, 220, { num: "@", title: "nama di internet", col: C.cy, a: pk.a, sp: pk.sp });
      ctx.save(); ctx.globalAlpha *= pk.a; L.t(ctx, "kepano", 1250, 680, 72, { weight: 800, color: C.cy }); ctx.restore(); }
    L.sumber(ctx, "stephango.com/about", ramp(l, tCeo, 0.5));
  };

  S.b1_4 = function (ctx, b, l, t) {
    const tFor = L.at(b, "Format cuitan"), tGra = L.at(b, "tujuh repo gratis"), tTer = L.at(b, "orang terkenal"), tJan = L.at(b, "janji"), tPer = L.at(b, "kita periksa");
    L.latar(ctx, t);
    const posts = [["7 repo gratis dari CEO ...", C.bl], ["10 prompt rahasia dari ...", C.ma], ["5 aplikasi AI gratis yang ...", C.cy]];
    posts.forEach(([s, col], i) => { const p = L.pop(l, tFor - 0.3 + i * 0.25); if (p.a <= 0) return; const x = 150 + i * 70, y = 170 + i * 220;
      L.panel(ctx, x, y, 900, 250, { num: "X", title: "kiriman", col, a: p.a, sp: p.sp, act: i === 0 });
      ctx.save(); ctx.globalAlpha *= p.a; L.t(ctx, s, x + 36, y + 150, 44, { weight: 800, color: C.ink, fit: 830 }); ctx.fillStyle = C.ln; ctx.fillRect(x + 36, y + 185, 500, 12); ctx.fillRect(x + 36, y + 208, 380, 12); ctx.restore(); });
    const it = [[tGra, "gratis", C.gr], [tTer, "orang terkenal", C.or], [tJan, "AI mengurus sisanya", C.pu]];
    it.forEach(([t0, s, col], i) => L.pil(ctx, s, 1260, 330 + i * 120, 42, col, { a: ramp(l, t0 - 0.1, 0.4) }));
    if (l > tPer - 0.2) L.stempel(ctx, "PERIKSA DULU", 1460, 760, C.ye, clamp((l - tPer + 0.2) / 0.4), { size: 50 });
  };

  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
