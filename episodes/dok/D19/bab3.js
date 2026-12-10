/* D19 bab 3 — Model lokal di laptop biasa: spesifikasi, VRAM, ollama ps, kecepatan, RAM penuh, nemotron 30B kehabisan memori.
   Angka dari uji-gratis/log/01_spek.txt, 04_kecepatan_*.txt, 06_*_sumber.csv, 07_*.md. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {}, CWD = "D:\\uji-gratis";
  S.b3_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.laptop(ctx, 520, 700, 0.95, l, t, { a: ramp(l, 0, 0.4), layar: (c, x, y, w, h) => { L.t(c, "Windows 11", x + w / 2, y + h / 2 + 12, 36, { weight: 700, color: "#8A8A8A", align: "center" }); } });
    [["Prosesor", "Ryzen 7 7435HS · 8 inti", D.at(b, "prosesor")], ["RAM", "16 GB (15,8 GB terbaca)", D.at(b, "RAM enam")], ["Kartu grafis", "RTX 3050 Laptop", D.at(b, "kartu grafis")], ["VRAM", "4 GB", D.at(b, "VRAM empat")]].forEach(([k, v, t0], i) =>
      L.stat(ctx, 1040, 170 + i * 160, 760, 140, k, v, i === 3 ? C.merah : C.kuning, l, t0, { vs: 46 }));
  };
  S.b3_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tM = D.at(b, "Kalau tidak muat"), tC = D.at(b, "dikerjakan oleh CPU");
    L.kotak(ctx, 160, 300, 640, 360, "", null, C.ok, ramp(l, 0.1, 0.4)); L.t(ctx, "VRAM · 4 GB", 190, 290, 34, { mono: true, weight: 800, color: C.ok, a: ramp(l, 0.1, 0.4) });
    L.t(ctx, "cepat", 480, 700, 34, { weight: 700, color: C.ok, align: "center", a: ramp(l, 0.3, 0.4) });
    L.kotak(ctx, 1080, 300, 680, 360, "", null, C.ink2G, ramp(l, tM, 0.4)); L.t(ctx, "RAM + CPU", 1110, 290, 34, { mono: true, weight: 800, color: C.ink2G, a: ramp(l, tM, 0.4) });
    L.t(ctx, "jauh lebih lambat", 1420, 700, 34, { weight: 700, color: C.merah, align: "center", a: ramp(l, tC, 0.4) });
    const n = 24; for (let i = 0; i < n; i++) { const fit = i < 6, dl = fit ? 0.6 + i * 0.08 : tM + 0.2 + (i - 6) * 0.06, u = ramp(l, dl, 0.5); if (u <= 0) continue;
      const col = i % 6, row = Math.floor((fit ? i : i - 6) / 6), tx = fit ? 200 + col * 98 : 1120 + col * 104, ty = fit ? 340 + row * 76 : 340 + row * 76;
      ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = fit ? C.ok : C.kuning; ctx.fillRect(lerp(960, tx, eout(u)), lerp(860, ty, eout(u)), 84, 60); ctx.restore(); }
    L.t(ctx, "bobot model", 960, 920, 28, { weight: 600, color: C.ink2G, align: "center", a: ramp(l, 0.4, 0.4) });
  };
  const ps = (nama, id, size, proc) => [`NAME          ID              SIZE      PROCESSOR          CONTEXT`, `${nama.padEnd(14)}${id.padEnd(16)}${size.padEnd(10)}${proc.padEnd(19)}65536`];
  S.b3_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tN = D.at(b, "Namun, setelah"), tA = D.at(b, "Akibatnya");
    L.stat(ctx, 130, 170, 520, 170, "saat diunduh", "3,3 GB", C.kuning, l, 0.3);
    L.stat(ctx, 700, 170, 520, 170, "dimuat, konteks 64K", "6,2 GB", C.merah, l, tN);
    L.panah(ctx, 655, 255, 695, 255, C.inkG, ramp(l, tN, 0.3));
    const it = L.jadwal([{ cmd: "ollama ps", at: tN + 0.6, cps: 12 }, { out: ps("qwen3.5:4b", "d8b0f5e9760c", "6.2 GB", "71%/29% CPU/GPU"), per: 0.2 }]);
    L.term(ctx, 130, 390, 1660, 230, it, l, t, { size: 28, cwd: CWD, promptAkhir: false, sorot: s => /qwen/.test(s) ? { a: ramp(l, tA, 0.4), col: C.kuning } : null });
    const u = ramp(l, tA + 0.3, 0.8); if (u > 0) { ctx.fillStyle = C.kuning; ctx.fillRect(130, 680, 1660 * 0.71 * u, 90); ctx.fillStyle = C.ok; ctx.fillRect(130 + 1660 * 0.71, 680, 1660 * 0.29 * clamp(u * 2 - 1), 90);
      L.t(ctx, "CPU 71%", 160, 740, 40, { mono: true, weight: 800, color: "#0A0A09" }); if (u > 0.6) L.t(ctx, "GPU 29%", 130 + 1660 * 0.71 + 30, 740, 40, { mono: true, weight: 800, color: "#0A0A09" }); }
  };
  S.b3_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tU = D.at(b, "Untuk chat"), tA = D.at(b, "Namun, agen"), tM = D.at(b, "sekitar satu menit");
    L.angkaBesar(ctx, "8–9", 420, 360, 200, C.kuning, l, 0.2); L.t(ctx, "token per detik", 420, 450, 44, { weight: 700, color: C.inkG, align: "center", a: ramp(l, 0.5, 0.4) });
    const kata = "Fungsi ini membalik string dengan strrev lalu mengembalikan hasilnya kepada pemanggil".split(" "), n = Math.floor(clamp(l - 0.6, 0, 99) * 5.5);
    L.para(ctx, kata.slice(0, Math.min(n, kata.length)).join(" "), 820, 300, 40, 960, { weight: 500, mono: true, color: C.inkG, a: ramp(l, 0.6, 0.3) });
    L.t(ctx, "chat: masih wajar", 820, 520, 36, { weight: 700, color: C.ok, a: ramp(l, tU, 0.4) });
    L.butir(ctx, [{ s: "prompt sistem yang panjang", at: tA + 0.4 }, { s: "isi berkas", at: tA + 0.9 }, { s: "hasil perintah, berulang kali", at: tA + 1.4 }], 820, 640, 960, l, { size: 34, lh: 62 });
    L.lencana(ctx, "±1 menit per langkah", 420, 680, C.merah, l, tM, { size: 40, rot: -0.03 });
    L.t(ctx, "42 tool call dalam 45 menit", 420, 790, 28, { mono: true, weight: 600, color: C.ink2G, align: "center", a: ramp(l, tM + 0.4, 0.4) });
  };
  S.b3_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tU = D.at(b, "Ukurannya"), tK = D.at(b, "Kecepatannya");
    const it = L.jadwal([{ cmd: "ollama ps", at: 0.3, cps: 12 }, { out: ps("qwen3.5:9b", "56671c2ab938", "8.7 GB", "81%/19% CPU/GPU"), per: 0.2 }]);
    L.term(ctx, 130, 170, 1660, 230, it, l, t, { size: 28, cwd: CWD, promptAkhir: false, sorot: s => /qwen/.test(s) ? { a: ramp(l, tU, 0.4), col: C.kuning } : null });
    const u = ramp(l, tU + 0.5, 0.8); if (u > 0) { ctx.fillStyle = C.kuning; ctx.fillRect(130, 460, 1660 * 0.81 * u, 90); ctx.fillStyle = C.ok; ctx.fillRect(130 + 1660 * 0.81, 460, 1660 * 0.19 * clamp(u * 2 - 1), 90);
      L.t(ctx, "CPU 81%", 160, 520, 40, { mono: true, weight: 800, color: "#0A0A09" }); if (u > 0.6) L.t(ctx, "GPU 19%", 130 + 1660 * 0.81 + 20, 520, 34, { mono: true, weight: 800, color: "#0A0A09" }); }
    L.stat(ctx, 130, 620, 700, 200, "qwen3.5:4b", "8–9 tok/dtk", C.kuning, l, tK, { vs: 56 });
    L.stat(ctx, 900, 620, 700, 200, "qwen3.5:9b", "±5,4 tok/dtk", C.merah, l, tK + 0.5, { vs: 56 });
  };
  S.b3_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tR = D.at(b, "enam belas ribu tujuh"), tL = D.at(b, "Laptop menjadi");
    L.judul(ctx, "Selama qwen3.5:4b bekerja", l, 0.1, { y: 210, size: 58 });
    L.meter(ctx, 130, 360, 1660, 16071 / 16200, C.merah, "RAM terpakai", "16.071 / 16.200 MB", ramp(l, tR - 0.6, 1.4), { h: 90 });
    L.meter(ctx, 130, 580, 1660, 0.209, C.ok, "rata-rata pemakaian GPU", "20,9%", ramp(l, tR + 1.2, 1.0), { h: 90 });
    L.lencana(ctx, "laptop terasa sangat lambat", 1400, 790, C.kuning, l, tL, { size: 34, rot: -0.03 });
    L.sumber(ctx, "uji-gratis/log/06_qwen35-4b_sumber.csv", ramp(l, 0.4, 0.4));
  };
  S.b3_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tU = D.at(b, "Ukurannya"), tK = D.at(b, "Kami mencobanya");
    const base = 820, s = 26; // 1 GB = 26 px
    const u1 = ramp(l, tU + 0.6, 0.6); ctx.save(); ctx.globalAlpha *= u1; ctx.fillStyle = C.ink2G; ctx.fillRect(300, base - 16 * s, 300, 16 * s); ctx.fillStyle = C.ok; ctx.fillRect(300, base - 20 * s, 300, 4 * s);
    L.t(ctx, "RAM 16 GB", 450, base - 8 * s, 36, { weight: 800, color: "#0A0A09", align: "center" }); L.t(ctx, "VRAM 4", 450, base - 18 * s + 10, 30, { weight: 800, color: "#0A0A09", align: "center" });
    L.t(ctx, "laptop: 20 GB", 450, base + 50, 32, { mono: true, weight: 700, color: C.inkG, align: "center" }); ctx.restore();
    const u2 = ramp(l, tU, 0.9); ctx.fillStyle = C.merah; ctx.fillRect(760, base - 25 * s * eout(u2), 300, 25 * s * eout(u2));
    L.t(ctx, "nemotron 30B", 910, base + 50, 32, { mono: true, weight: 700, color: C.inkG, align: "center", a: u2 }); L.t(ctx, "25 GB", 910, base - 12 * s, 52, { mono: true, weight: 800, color: "#0A0A09", align: "center", a: u2 });
    ctx.strokeStyle = C.kuning; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.globalAlpha = u1; ctx.beginPath(); ctx.moveTo(280, base - 20 * s); ctx.lineTo(1100, base - 20 * s); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
    ["64K", "32K", "4K"].forEach((k, i) => L.lencana(ctx, "konteks " + k, 1480, 330 + i * 150, C.kuning, l, tK + 1.0 + i * 0.8, { size: 40 }));
  };
  S.b3_8 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tT = D.at(b, "Model ini tidak");
    const it = L.jadwal([{ cmd: "claude --model nemotron-3.5-lightning:30b-a3b -p ...", at: 0.2, cps: 30 }, { jeda: 0.6 },
      { out: ["API Error: 500 llama-server reported out-of-memory during startup", "... failed to allocate CUDA_Host buffer of size 1117519872"], per: 0.5, col: L.T.err }]);
    L.term(ctx, 130, 170, 1660, 380, it, l, t, { size: 30, cwd: CWD, promptAkhir: false });
    L.t(ctx, "1.117.519.872 byte ≈ 1,1 GB yang tidak tersedia", 130, 620, 36, { weight: 700, color: C.kuning, a: ramp(l, 2.6, 0.4) });
    L.lencana(ctx, "0 TOOL CALL", 1450, 740, C.merah, l, tT, { size: 56, isi: true, rot: -0.04 });
    L.sumber(ctx, "uji-gratis/log/06_nemotron35-30b-32k.jsonl", ramp(l, 0.4, 0.4));
  };
  S.b3_9 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tC = D.at(b, "di cloud");
    L.papan(ctx, l, t, { redup: id => (id === "n30" || id === "nf") ? 0 : 0.85, hl: id => id === "nf" ? ramp(l, tC, 0.4) : 0,
      st: id => id === "n30" ? { s: "kehabisan memori", col: C.gagal, at: 0.2 } : id === "nf" ? { s: "? ? ?", col: C.kuning, at: tC + 0.3 } : null });
  };
  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
