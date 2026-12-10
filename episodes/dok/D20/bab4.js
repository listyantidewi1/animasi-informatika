/* D20 bab 4 — Giliran kedua: GPT-6.2 Astra (log T06_astra.jsonl, T07_astra.md, batal-astra402-*).
   Run 1 (21:10 WIB) ditolak OpenRouter 402 setelah 1,5 menit (0,38 USD); run ulang 21:27:27: rencana di awal, render pertama menit 3,1,
   ffmpeg select gagal (kutip), ambil frame satu per satu, rapikan tangan + tulis maju() di layar, render ulang menit 9, selesai 9,8 menit, 2,21 USD. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  const S = {}, col = C.astra;
  const EV = [{ m: 0, s: "rencana" }, { m: 3.1, s: "render pertama", al: "right" }, { m: 3.7, s: "ffmpeg error" }, { m: 4.1, s: "frame satu per satu", al: "left" }, { m: 6.1, s: "rapikan + maju()" }, { m: 9, s: "render ulang" }, { m: 9.8, s: "selesai" }];
  const lini = (ctx, sampai, a = 1) => L.linimasa(ctx, 160, 260, 1600, 10, EV, sampai, col, { a, size: 26, fit: 240, langkah: 2 });
  S.b4_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tG = at(b, "gagal", 4);
    L.rob20(ctx, "astra", 380, 820, t, { eks: l > tG ? "bingung" : "senang", k: 1.3 });
    const it = L.jadwal([{ cmd: "claude --model openai/gpt-6.2-astra", cwd: "D:\\uji\\astra", at: 0.5, cps: 26 }, { out: ["... membaca proyek (1,5 menit)", "API Error: 402 This request would exceed your", "available credits given your current in-flight requests"], per: 0.5, warna: [null, L.T.err, L.T.err] }]);
    L.term(ctx, 700, 260, 1100, 400, it, l, t, { judul: "Astra · percobaan pertama", size: 28, promptAkhir: false });
    L.lencana(ctx, "BUKAN SALAH ASTRA", 1250, 760, C.kuning, l, at(b, "bukan karena Astra", 7), { size: 40, rot: -0.03 });
  };
  S.b4_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tP = at(b, "lebih dulu memesan", 6), tT = at(b, "ditolak", 16);
    L.t(ctx, "saldo OpenRouter", 160, 300, 36, { weight: 700, color: C.inkG, a: ramp(l, 0.3, 0.4) });
    ctx.fillStyle = C.ok; ctx.fillRect(160, 330, 620 * ramp(l, 0.5, 0.6), 80); L.t(ctx, "± $3,9", 180, 385, 40, { mono: true, weight: 800, color: "#0A0A09", a: ramp(l, 0.8, 0.4) });
    L.t(ctx, "modal Astra", 160, 490, 36, { weight: 700, color: C.inkG, a: ramp(l, at(b, "lebih besar dari modal", 3), 0.4) });
    ctx.fillStyle = col; ctx.fillRect(160, 520, 480 * ramp(l, at(b, "lebih besar dari modal", 3), 0.6), 80); L.t(ctx, "$3", 180, 575, 40, { mono: true, weight: 800, color: "#0A0A09", a: ramp(l, at(b, "lebih besar dari modal", 3) + 0.3, 0.4) });
    const u = ramp(l, tP, 1.5);
    L.t(ctx, "pesanan biaya per permintaan (jawaban terpanjang)", 160, 680, 36, { weight: 700, color: C.kuning, a: ramp(l, tP, 0.4) });
    ctx.save(); ctx.setLineDash([16, 10]); ctx.strokeStyle = C.kuning; ctx.lineWidth = 5; ctx.strokeRect(160, 710, 900 * u, 80); ctx.restore();
    ctx.strokeStyle = "rgba(238,238,236,0.6)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(780, 300); ctx.lineTo(780, 820); ctx.stroke();
    L.lencana(ctx, "402 · DITOLAK", 1450, 560, C.gagal, l, tT, { size: 56, isi: true, rot: -0.05 });
  };
  S.b4_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.kutip(ctx, "PELAJARAN", [{ s: "Model yang mahal butuh saldo cadangan lebih besar daripada biaya yang benar-benar terpakai.", sz: 48, w: 800 }], 160, 230, 1600, C.kuning, l, 0.3);
    const tU = at(b, "Setelah saldonya", 5);
    L.rob20(ctx, "astra", 600, 850, t, { eks: "senang", k: 1.0, a: ramp(l, tU, 0.5) });
    L.butir(ctx, [{ s: "saldo ditambah", tanda: "✓", at: tU + 0.3 }, { s: "proyek bersih", tanda: "✓", at: at(b, "proyek yang bersih", tU + 2) }, { s: "modal penuh $3", tanda: "✓", at: at(b, "modal yang penuh", tU + 3) }], 900, 560, 800, l, { size: 38, lh: 84 });
  };
  S.b4_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tR = at(b, "Hanya tiga menit", 7.5);
    lini(ctx, 3.1 * ramp(l, tR - 1.5, 1.5));
    L.kutip(ctx, "ASTRA · PESAN PERTAMA", [{ s: "Saya akan buat komposisinya, lalu langsung jalankan render MP4. Setelah itu saya cek beberapa frame...", sz: 34 }], 160, 470, 1050, col, l, at(b, "menuliskan rencananya", 2));
    L.lencana(ctx, "RENDER PERTAMA: MENIT 3", 1500, 620, col, l, tR, { size: 36, isi: true, txt: "#0A0A09", rot: -0.03 });
  };
  S.b4_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    lini(ctx, lerp(3.1, 4.1, ramp(l, 0.5, 6)), 0.7);
    const it = L.jadwal([{ cmd: "npx remotion ffmpeg -i out/lucu3d.mp4 -vf \"select='eq(n,48)+eq(n,101)...'\"", cwd: "astra", at: 0.5, cps: 34 }, { out: ["No option name near 'eq(n,48)+eq(n,101)+...'", "Error parsing a filter description"], warna: [L.T.err, L.T.err] },
      { cmd: "npx remotion ffmpeg -ss 1.6 -i out/lucu3d.mp4 -frames:v 1 start.jpg", cwd: "astra", at: at(b, "mencoba cara lain", 6), cps: 34 }, { out: ["(frame tersimpan)"], warna: [L.T.ok] }]);
    L.term(ctx, 130, 440, 1660, 330, it, l, t, { judul: "Astra · memeriksa hasil", size: 26, promptAkhir: false, sorot: s => /No option|Error parsing/.test(s) ? { col: C.gagal } : null });
    L.lencana(ctx, "INGAT ERROR INI", 1500, 840, C.kuning, l, at(b, "Ingat error ini", 10), { size: 40, rot: -0.04 });
  };
  S.b4_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    lini(ctx, lerp(4.1, 9.8, ramp(l, 0.4, 10)), 0.7);
    const tM = at(b, "kode maju", 4);
    L.klip(ctx, "t_astra", 160, 440, 760, lerp(1.6, 2.6, ramp(l, 0.5, 3)), { col, cap: "tangan Piko di keyboard", crop: [880, 150, 1040, 585] });
    L.klip(ctx, "t_astra", 1000, 440, 760, l < tM + 3 ? 2.6 : 7.3, { col, cap: l < tM + 3 ? "layar: maju()" : "maju() + ; = layar hijau", crop: [880, 150, 1040, 585], a: ramp(l, tM, 0.5) });
  };
  S.b4_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.rem(ctx, "t_astra", 330, 150, 1260, clamp(l - 0.6, 0, 7.99), { dur: 8, label: "GPT-6.2 ASTRA · hasil akhir", col, file: "out/lucu3d.mp4" });
  };
  S.b4_8 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const T = [[0.3, 1.0, "Piko: mainan vinil krem-toska"], [at(b, "sampul majalah", 4), 1.6, "tata letak sampul majalah"], [at(b, "bilah alur", 8), 4.5, "bilah alur: Ketik kode, Cari galat, Pasang solusi"], [at(b, "kalimat jenaka", 11), 4.6, "\"Lho, kok laptopnya berasap?\""]];
    let d = 1.0; T.forEach(([t0, s]) => { if (l >= t0) d = s + Math.min(0.6, (l - t0) * 0.15); });
    L.klip(ctx, "t_astra", 130, 190, 1120, d, { col });
    L.butir(ctx, T.map(([t0, s, c]) => ({ s: c, tanda: "✓", at: t0 })), 1290, 260, 520, l, { size: 30, lh: 120 });
  };
  S.b4_9 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tN = at(b, "Astra mendapat nilai", 6);
    if (l < tN) { L.klip(ctx, "t_astra", 330, 180, 1260, 4.2 + (l % 1.2) * 0.3, { col }); L.lencana(ctx, "ELEGAN > LUCU?", 960, 820, C.kuning, l, at(b, "lebih elegan", 1.5), { size: 44, isi: true, txt: "#0A0A09" }); return; }
    L.t(ctx, "GPT-6.2 ASTRA", 420, 260, 44, { mono: true, weight: 800, color: col, align: "center" });
    L.skor(ctx, "astra", "4,5", [["biaya nyata", "$2,21"], ["sisa modal", "$0,79"], ["waktu kerja", "9,8 mnt"], ["pemanggilan tool", "72"]], l, tN);
  };
  L.reg20(4, S);
})(typeof window !== "undefined" ? window : globalThis);
