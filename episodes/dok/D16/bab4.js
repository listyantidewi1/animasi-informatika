/* D16 bab 4 — Pintu resmi untuk agen: skill = buku panduan agen, tujuh skill di obsidian-skills, konektor resmi 25 Nov 2026,
   AI mati secara bawaan, isi catatan yang dibaca agen masuk ke model AI, izin menjalankan perintah lewat CLI. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  S.b4_1 = function (ctx, b, l, t) {
    const tApa = L.at(b, "apa sebenarnya skill"), tBer = L.at(b, "berkas instruksi"), tAja = L.at(b, "mengajari agen"), tBuk = L.at(b, "buku panduan"), tSeb = L.at(b, "sebelum mulai");
    L.latar(ctx, t);
    L.judul(ctx, "skill = ?", l, tApa - 0.2, { y: 200, size: 60, col: C.pu });
    const p = L.pop(l, tBer - 0.3);
    L.panel(ctx, 110, 250, 900, 600, { num: "MD", title: "SKILL.md", right: "contoh, disederhanakan", col: C.pu, a: p.a, sp: p.sp, act: l > tAja });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      const rows = [["---", C.ink3], ["name: tulis-catatan", C.cy], ["description: cara menulis", C.cy], ["  catatan Markdown khas Obsidian", C.cy], ["---", C.ink3], ["# Langkah", C.or], ["1. Pakai [[tautan]] antarcatatan", C.ink], ["2. Judul pakai tanda #", C.ink], ["3. Tanggal YYYY-MM-DD", C.ink]];
      const u = clamp((l - tBer) / Math.max(1, tBuk - tBer));
      rows.forEach(([s, col], i) => { const ui = clamp(u * rows.length - i); if (ui <= 0) return; L.t(ctx, s.slice(0, Math.ceil(s.length * ui)), 150, 380 + i * 52, 36, { weight: i === 5 ? 800 : 600, color: col }); });
      ctx.restore(); }
    const pa = L.pop(l, tAja - 0.2);
    if (pa.a > 0) { L.panel(ctx, 1080, 250, 730, 600, { num: "AG", title: "agen AI", col: C.pu, a: pa.a, sp: pa.sp });
      L.agen(ctx, 1260, 640, 220, t, { a: pa.a });
      ctx.save(); ctx.globalAlpha *= pa.a;
      L.panah(ctx, 1150, 520, 1030, 520, C.pu, ramp(l, tAja, 0.6), { putus: true });
      const st = [["1", "baca panduan", tBuk], ["2", "baru bekerja", tSeb]];
      st.forEach(([n, s, t0], i) => { const a = ramp(l, t0 - 0.2, 0.4); L.pil(ctx, n, 1440, 460 + i * 130, 40, C.pu, { isi: true, a }); L.t(ctx, s, 1530, 460 + i * 130, 40, { weight: 800, color: C.ink, a }); });
      L.t(ctx, "mirip buku panduan", 1440, 760, 34, { weight: 600, color: C.ink2, a: ramp(l, tBuk, 0.5) });
      ctx.restore(); }
  };

  const SKILL7 = [["Markdown", "menulis Markdown khas Obsidian", C.or], ["Bases", "membuat tabel Bases", C.ye], ["Canvas", "menggambar Canvas", C.gr], ["CLI", "perintah lewat Obsidian CLI", C.cy],
    ["Headless", "sinkron vault tanpa aplikasi", C.bl], ["Defuddle", "halaman web jadi Markdown", C.pu], ["Template", "isi template dari data", C.ma]];
  S.b4_2 = function (ctx, b, l, t) {
    const tTuj = L.at(b, "tujuh skill"), ph = [L.at(b, "menulis Markdown"), L.at(b, "tabel Bases"), L.at(b, "menggambar Canvas"), L.at(b, "Obsidian CLI"), L.at(b, "menyinkronkan vault"), L.at(b, "halaman web"), L.at(b, "mengisi template")];
    L.latar(ctx, t);
    L.judul(ctx, "obsidian-skills: tujuh skill", l, tTuj - 0.4, { y: 205, size: 56 });
    SKILL7.forEach(([n, s, col], i) => { const p = L.pop(l, ph[i] - 0.25); if (p.a <= 0) return;
      const row = i < 4 ? 0 : 1, x = row ? 330 + (i - 4) * 430 : 110 + i * 430, y = 270 + row * 280;
      const on = l >= ph[i] - 0.25 && (i === 6 || l < ph[i + 1] - 0.25);
      L.panel(ctx, x, y, 400, 240, { num: "0" + (i + 1), title: n, col, a: p.a, sp: p.sp, act: on });
      ctx.save(); ctx.globalAlpha *= p.a; L.para(ctx, s, x + 30, y + 150, 34, 340, { weight: 600, color: on ? C.ink : C.ink2, sans: true }); ctx.restore(); });
    L.sumber(ctx, "github.com/obsidianmd/obsidian-skills", ramp(l, tTuj, 0.5));
  };

  S.b4_3 = function (ctx, b, l, t) {
    const tTgl = L.at(b, "dua puluh lima"), tKon = L.at(b, "konektor resmi"), tDir = L.at(b, "direktori plugin"), tCla = L.at(b, "Claude,"), tGpt = L.at(b, "ChatGPT,"), tCur = L.at(b, "Cursor,"), tBan = L.at(b, "banyak agen");
    L.latar(ctx, t);
    const pc = L.pop(l, tTgl - 0.3);
    L.panel(ctx, 110, 180, 480, 520, { num: "!", title: "pengumuman", col: C.or, a: pc.a, sp: pc.sp, act: l < tKon + 0.5 });
    if (pc.a > 0) { ctx.save(); ctx.globalAlpha *= pc.a;
      ctx.fillStyle = C.or; ctx.fillRect(170, 290, 360, 70); L.t(ctx, "NOVEMBER 2026", 350, 340, 36, { weight: 800, color: C.bg, align: "center" });
      ctx.fillStyle = C.p2; ctx.fillRect(170, 360, 360, 270); L.t(ctx, "25", 350, 560, 190, { weight: 800, color: C.ink, align: "center" }); ctx.restore(); }
    const pk = L.pop(l, tKon - 0.2);
    L.panel(ctx, 650, 180, 1160, 520, { num: "AG", title: "KONEKTOR RESMI UNTUK AGEN AI", col: C.pu, a: pk.a, sp: pk.sp, act: l >= tKon + 0.5 });
    if (pk.a > 0) { ctx.save(); ctx.globalAlpha *= pk.a;
      // vault <-> colokan <-> direktori agen
      L.berkas(ctx, 700, 360, "vault/", C.ye, { folder: true, size: 44 });
      ctx.strokeStyle = C.pu; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(935, 345); ctx.lineTo(lerp(935, 1040, ramp(l, tKon, 0.6)), 345); ctx.stroke();
      ctx.fillStyle = C.pu; ctx.fillRect(1040, 320, 40, 50); ctx.fillRect(1080, 330, 22, 8); ctx.fillRect(1080, 352, 22, 8);
      L.t(ctx, "direktori plugin agen", 1140, 290, 30, { weight: 600, color: C.ink2, a: ramp(l, tDir - 0.2, 0.4) });
      [["Claude", tCla], ["ChatGPT", tGpt], ["Cursor", tCur], ["+ agen lain", tBan]].forEach(([s, t0], i) =>
        L.pil(ctx, s, 1140 + (i % 2) * 290, 370 + Math.floor(i / 2) * 90, 36, i === 3 ? C.ink3 : C.pu, { a: ramp(l, t0 - 0.2, 0.35) }));
      L.para(ctx, "Agen yang sudah ada sekarang bisa memasang Obsidian dari daftar plugin-nya.", 700, 590, 34, 1050, { weight: 600, color: C.ink2, sans: true, a: ramp(l, tDir + 0.6, 0.5) });
      ctx.restore(); }
    L.sumber(ctx, "pengumuman akun resmi Obsidian, 25 Nov 2026", ramp(l, tKon, 0.5));
  };

  S.b4_4 = function (ctx, b, l, t) {
    const tTid = L.at(b, "tidak memiliki AI"), tTan = L.at(b, "tanpa AI"), tDef = L.at(b, "default"), tPem = L.at(b, "pemilik vault"), tPas = L.at(b, "memasang konektornya");
    L.latar(ctx, t);
    const p = L.pop(l, 0.1);
    L.jendela(ctx, 260, 160, 1000, 640, "Pengaturan", { a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      const rows = [["AI bawaan di aplikasi", "tidak ada", tTid], ["Konektor agen AI", null, tTan]];
      rows.forEach(([s, v, t0], i) => { const y = 300 + i * 150, a = ramp(l, t0 - 0.3, 0.4); ctx.fillStyle = C.p2; L.rr(ctx, 300, y - 60, 920, 110, 6); ctx.globalAlpha *= 1; ctx.fill();
        L.t(ctx, s, 340, y + 10, 40, { weight: 700, color: C.ink, a });
        if (v) L.pil(ctx, v, 1180, y + 10, 34, C.re, { align: "right", a });
        else { const k = ramp(l, tPas - 0.1, 0.5); L.sakelar(ctx, 1070, y - 18, k > 0.5, C.gr, { k, a }); L.t(ctx, k > 0.5 ? "NYALA" : "MATI", 1050, y + 10, 32, { weight: 800, color: k > 0.5 ? C.gr : C.ink3, align: "right", a }); } });
      L.pil(ctx, "bawaan: tanpa AI", 340, 610, 36, C.ye, { a: ramp(l, tDef - 0.3, 0.4) });
      ctx.restore(); }
    const po = L.pop(l, tPem - 0.3);
    if (po.a > 0) { L.panel(ctx, 1320, 160, 490, 640, { num: "01", title: "yang menyalakan", col: C.gr, a: po.a, sp: po.sp, act: l > tPas });
      L.orang(ctx, 1565, 620, 260, C.ink2, { a: po.a });
      L.pil(ctx, "pemilik vault", 1565, 700, 36, C.gr, { align: "center", a: po.a });
      if (l > tPas) L.panah(ctx, 1420, 470, 1260, 450, C.gr, ramp(l, tPas, 0.5)); }
    if (l > tPas + 0.4) L.stempel(ctx, "PILIHAN PEMILIK VAULT", 760, 720, C.gr, clamp((l - tPas - 0.4) / 0.4), { size: 40 });
  };

  S.b4_5 = function (ctx, b, l, t) {
    const tSat = L.at(b, "satu kalimat penting"), tTid = L.at(b, "tidak mengirim apa pun"), tBeg = L.at(b, "begitu agen membaca"), tMas = L.at(b, "masuk ke percakapan"), tMod = L.at(b, "model AI");
    L.latar(ctx, t);
    const p = L.pop(l, tSat - 0.3);
    L.panel(ctx, 110, 160, 760, 640, { num: "?", title: "halaman bantuan konektor", right: "diterjemahkan", col: C.ye, a: p.a, sp: p.sp, act: true });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a;
      L.para(ctx, "Konektor tidak mengirim apa pun dengan sendirinya.", 150, 320, 42, 680, { weight: 800, color: C.ink, sans: true, a: ramp(l, tTid - 0.2, 0.5) });
      L.para(ctx, "Tetapi begitu agen membaca sebuah catatan, isinya masuk ke percakapan dan diproses oleh model AI yang kamu pakai.", 150, 500, 38, 680, { weight: 700, color: C.ye, sans: true, a: ramp(l, tBeg - 0.2, 0.5) });
      ctx.restore(); }
    // alur: catatan -> agen -> percakapan -> model AI
    const pf = L.pop(l, tBeg - 0.2);
    if (pf.a > 0) { ctx.save(); ctx.globalAlpha *= pf.a;
      if (l > tMas) for (let k = 0; k < 3; k++) { const u = ((t * 0.5 + k / 3) % 1); const x = lerp(1060, 1680, u), y = lerp(300, 700, u * u);
        L.kartu(ctx, x, y, 90, 64, { a: Math.sin(u * Math.PI) * ramp(l, tMas, 0.4), baris: 2, rot: 0.1 }); }
      L.berkas(ctx, 960, 260, "Rapat PKL.md", C.bl, { size: 36 });
      L.agen(ctx, 1080, 520, 150, t);
      ctx.fillStyle = C.p2; L.rr(ctx, 1240, 400, 300, 120, 10); ctx.fill(); ctx.strokeStyle = C.ln2; ctx.lineWidth = 2; ctx.stroke(); L.t(ctx, "percakapan", 1390, 472, 34, { weight: 700, color: C.ink, align: "center" });
      const pm = ramp(l, tMod - 0.3, 0.4); L.panel(ctx, 1560, 620, 250, 180, { col: C.re, act: true, a: pm, siku: false }); L.t(ctx, "MODEL AI", 1685, 728, 40, { weight: 800, color: C.re, align: "center", a: pm });
      L.panah(ctx, 1080, 290, 1080, 360, C.pu, ramp(l, tBeg, 0.4));
      L.panah(ctx, 1160, 460, 1230, 460, C.pu, ramp(l, tMas - 0.2, 0.4));
      L.panah(ctx, 1460, 530, 1600, 610, C.re, ramp(l, tMod - 0.2, 0.4));
      ctx.restore(); }
    L.sumber(ctx, "obsidian.md/help (konektor)", ramp(l, tSat, 0.5));
  };

  S.b4_6 = function (ctx, b, l, t) {
    const tCli = L.at(b, "Skill untuk CLI"), tNya = L.at(b, "menyala,"), tIzi = L.at(b, "diberi izin"), tBes = L.at(b, "izin yang besar"), tTom = L.at(b, "tombol izinkan");
    L.latar(ctx, t);
    const p = L.pop(l, tCli - 0.3);
    L.jendela(ctx, 110, 170, 640, 360, "Aplikasi catatan", { a: p.a, sp: p.sp });
    if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; const on = l > tNya - 0.2;
      ctx.fillStyle = on ? C.gr : C.ln; ctx.beginPath(); ctx.arc(190, 330, 18, 0, Math.PI * 2); ctx.fill();
      L.t(ctx, on ? "menyala" : "mati", 230, 344, 44, { weight: 800, color: on ? C.gr : C.ink3 });
      L.t(ctx, "di komputermu", 170, 440, 34, { weight: 600, color: C.ink2 }); ctx.restore(); }
    const pt = L.pop(l, tCli - 0.1);
    L.terminal(ctx, 110, 580, 640, 270, { title: "skill: CLI", a: pt.a, sp: pt.sp });
    if (pt.a > 0) L.ketik(ctx, "$ obsidian search \"rapat\"", 140, 720, 34, ramp(l, tCli, 1.2), t, { weight: 600, color: C.cy, a: pt.a });
    const pd = L.pop(l, tIzi - 0.2);
    if (pd.a > 0) { L.panel(ctx, 830, 230, 980, 520, { num: "!", title: "permintaan izin", col: C.ye, a: pd.a, sp: pd.sp, act: true });
      ctx.save(); ctx.globalAlpha *= pd.a;
      L.para(ctx, "Izinkan agen menjalankan perintah di komputer ini?", 880, 390, 46, 880, { weight: 800, color: C.ink, sans: true });
      ctx.fillStyle = C.p2; L.rr(ctx, 880, 560, 300, 96, 8); ctx.fill(); L.t(ctx, "Tolak", 1030, 622, 40, { weight: 700, color: C.ink2, align: "center" });
      const bl = l > tTom - 0.3 && Math.floor(t * 2.5) % 2 === 0; ctx.fillStyle = bl ? C.ye : D.hexA(C.ye, 0.35); L.rr(ctx, 1220, 560, 340, 96, 8); ctx.fill();
      L.t(ctx, "Izinkan", 1390, 622, 40, { weight: 800, color: bl ? C.bg : C.ye, align: "center" }); ctx.restore(); }
    if (l > tBes) L.stempel(ctx, "IZIN BESAR,\nPAHAMI DULU", 1600, 270, C.re, clamp((l - tBes) / 0.4), { size: 38, rot: 0.05 });
  };

  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
