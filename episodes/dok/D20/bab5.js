/* D20 bab 5 — Giliran ketiga: Fable 5.2 (log T06_fable.jsonl, T07_fable.md). Mulai 21:13:24 WIB; dua perintah baca proyek;
   diam ±8 menit (berpikir lalu menulis); Write Lucu3D.tsx 958 baris di menit 8,5; render pertama berhasil (240/240) <1 menit kemudian;
   cek ffmpeg gagal (kutip, sama dengan Astra); modal habis; pesan akhir jujur. 9,5 menit, 7 tool, 2,99 USD. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, TAU = Math.PI * 2;
  const at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  const S = {}, col = C.fable;
  const EV = [{ m: 0.2, s: "baca proyek" }, { m: 8.5, s: "tulis 958 baris", al: "right" }, { m: 9.0, s: "render berhasil", al: "right" }, { m: 9.2, s: "ffmpeg error", al: "left" }];
  const lini = (ctx, sampai, a = 1) => L.linimasa(ctx, 160, 260, 1600, 10, EV, sampai, col, { a, size: 26, fit: 260, langkah: 2 });
  S.b5_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tD = at(b, "terminalnya diam", 5), u = clamp((l - tD) / 5);
    lini(ctx, l < tD ? 0.2 : lerp(0.2, 8.3, u));
    const it = L.jadwal([{ cmd: "ls && cat package.json && cat src/Root.tsx ...", cwd: "fable", at: at(b, "dua perintah", 2.5), cps: 40 }, { out: ["README.md  node_modules  package.json  src ..."], per: 0.1 }, { cmd: "cat src/Composition.tsx; ls node_modules/@remotion", cwd: "fable", cps: 40 }, { out: ["@remotion/three  @remotion/cli  ..."] }]);
    L.term(ctx, 130, 470, 1120, 400, it, l, t, { judul: "Fable 5.2 · Claude Code", size: 26 });
    L.rob20(ctx, "fable", 1530, 860, t, { eks: l > tD ? "fokus" : "senang", k: 1.1 });
    if (l > tD) { for (let i = 0; i < 3; i++) { const a = (Math.sin(t * 4 - i * 0.8) + 1) / 2; ctx.fillStyle = D.hexA(C.inkG, 0.3 + 0.7 * a); ctx.beginPath(); ctx.arc(1600 + i * 40, 500, 12, 0, TAU); ctx.fill(); } }
    L.t(ctx, "0 berkas ditulis", 1530, 440, 34, { mono: true, weight: 800, color: C.kuning, align: "center", a: ramp(l, tD + 0.5, 0.5) });
  };
  S.b5_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tW = at(b, "menulis seluruh", 2.5), tR = at(b, "render pertamanya", 9);
    lini(ctx, l < tR ? lerp(8.3, 8.6, ramp(l, tW, 1)) : lerp(8.6, 9.0, ramp(l, tR, 1)));
    // dinding kode yang bergulir cepat
    const a = ramp(l, tW, 0.4); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#FFFFFF"; ctx.fillRect(130, 440, 980, 420); ctx.beginPath(); ctx.rect(130, 440, 980, 420); ctx.clip();
      const n = Math.floor(958 * ramp(l, tW, 4)); for (let i = 0; i < 20; i++) { const ln = Math.max(1, n - 19 + i); L.t(ctx, String(ln), 190, 466 + i * 21, 15, { mono: true, weight: 500, color: "#B5B2AA", align: "right" });
        ctx.fillStyle = [C.carbon, C.fable, C.astra, "#8A8A8A"][(ln * 7) % 4]; ctx.fillRect(210 + ((ln * 13) % 5) * 24, 456 + i * 21, 80 + ((ln * 37) % 520), 10); }
      ctx.restore(); L.t(ctx, `src/Lucu3D.tsx · ${Math.floor(958 * ramp(l, tW, 4))} baris`, 130, 420, 30, { mono: true, weight: 700, color: col, a }); }
    L.lencana(ctx, "RENDER 240/240 ✓", 1450, 560, C.ok, l, tR, { size: 40, isi: true, txt: "#0A0A09" });
    L.t(ctx, "percobaan pertama, tanpa error", 1450, 660, 32, { weight: 700, color: C.inkG, align: "center", a: ramp(l, tR + 0.6, 0.5) });
  };
  S.b5_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    lini(ctx, lerp(9.0, 9.4, ramp(l, 0.5, 6)), 0.7);
    const it = L.jadwal([{ cmd: "npx remotion ffmpeg -i out/lucu3d.mp4 -vf \"select='eq(n,60)+eq(n,100)...'\"", cwd: "fable", at: 0.5, cps: 34 }, { out: ["No option name near 'eq(n,60)+eq(n,100)+...'", "Error parsing a filter description"], warna: [L.T.err, L.T.err] }]);
    L.term(ctx, 130, 440, 1100, 330, it, l, t, { judul: "Fable · memeriksa hasil", size: 26, promptAkhir: false, sorot: s => /No option|Error parsing/.test(s) ? { col: C.gagal } : null });
    L.lencana(ctx, "SAMA DENGAN ASTRA", 680, 840, C.kuning, l, at(b, "sama dengan Astra", 4), { size: 36, rot: -0.03 });
    const sisa = 3 - 3 * ramp(l, at(b, "modal Fable", 5), 3); L.dompet(ctx, 1550, 700, 1.0, Math.max(0.01, sisa), col, t, { label: "modal Fable" });
  };
  S.b5_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.kutip(ctx, "FABLE · PESAN TERAKHIR", [{ s: "Anggaran saya hampir habis, jadi saya berhenti di sini.", sz: 36 }, { s: "Video sudah jadi, tetapi belum saya periksa secara visual.", sz: 46, w: 800, col: C.kuning }], 160, 200, 1600, col, l, at(b, "pesan terakhirnya", 1.5));
    L.butir(ctx, [{ s: "tangan robot ke keyboard", tanda: "?", at: at(b, "tiga bagian", 7), col: C.kuning }, { s: "titik koma saat ditempel", tanda: "?", at: at(b, "tiga bagian", 7) + 0.4, col: C.kuning }, { s: "teks Error! menutupi kepala", tanda: "?", at: at(b, "tiga bagian", 7) + 0.8, col: C.kuning }], 200, 600, 1400, l, { size: 36, lh: 78 });
  };
  S.b5_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tA = at(b, "Agen yang jujur", 8);
    ctx.fillStyle = "#000"; ctx.fillRect(160, 300, 720, 405); ctx.strokeStyle = C.cloud; ctx.lineWidth = 3; ctx.strokeRect(160, 300, 720, 405);
    L.t(ctx, "Nemotron gratis (video sebelumnya)", 160, 270, 30, { weight: 700, color: C.cloud });
    L.kutip(ctx, "LAPORAN", [{ s: "✓ Successfully rendered — all 300 frames", sz: 32 }], 200, 470, 640, C.cloud, l, 0.6);
    L.lencana(ctx, "VIDEO HITAM", 520, 780, C.gagal, l, at(b, "hitam dari awal", 5), { size: 40, isi: true });
    L.klip(ctx, "t_fable", 1040, 300, 720, 6.9, { col, a: ramp(l, tA - 0.5, 0.5) });
    L.t(ctx, "Fable", 1040, 270, 30, { weight: 700, color: col, a: ramp(l, tA - 0.5, 0.5) });
    L.lencana(ctx, "JUJUR: BELUM DIPERIKSA", 1400, 780, C.ok, l, tA, { size: 34, isi: true, txt: "#0A0A09" });
  };
  S.b5_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.rem(ctx, "t_fable", 330, 150, 1260, clamp(l - 0.6, 0, 7.99), { dur: 8, label: "FABLE 5.2 · hasil akhir", col, file: "out/lucu3d.mp4" });
  };
  S.b5_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const T = [[0.3, 1.0, "Bito: badan toska, kepala putih"], [at(b, "senyum saat mengetik", 4.5), 2.2, "senyum saat mengetik"], [at(b, "alis marah", 6), 6.5, "alis marah saat error"], [at(b, "tertawa lebar", 7.5), 7.7, "tertawa lebar saat berjoget"], [at(b, "ungu, merah", 11), 4.0, "latar: ungu → merah → hijau"]];
    let d = 1.0; T.forEach(([t0, s]) => { if (l >= t0) d = s + Math.min(0.4, (l - t0) * 0.1); });
    L.klip(ctx, "t_fable", 130, 190, 1120, d, { col });
    L.butir(ctx, T.map(([t0, s, c]) => ({ s: c, tanda: "✓", at: t0 })), 1290, 260, 520, l, { size: 30, lh: 100 });
  };
  S.b5_8 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tN = at(b, "Fable mendapat nilai", 9);
    if (l < tN) { L.klip(ctx, "t_fable", 330, 180, 1260, l < at(b, "beberapa bentuk", 5) ? 6.6 : 1.4, { col });
      L.lencana(ctx, "DUA BALON KUNING?", 1350, 260, C.kuning, l, at(b, "dua balon kuning", 2.5), { size: 40, isi: true, txt: "#0A0A09", rot: 0.03 });
      L.lencana(ctx, "TEBAKAN FABLE TEPAT", 700, 820, C.ok, l, 0.5, { size: 36 }); return; }
    L.t(ctx, "FABLE 5.2", 420, 260, 44, { mono: true, weight: 800, color: col, align: "center" });
    L.skor(ctx, "fable", "4,5", [["biaya (kredit API)", "$2,99"], ["sisa modal", "$0,01"], ["waktu kerja", "9,5 mnt"], ["pemanggilan tool", "7"]], l, tN);
  };
  L.reg20(5, S);
})(typeof window !== "undefined" ? window : globalThis);
