/* D20 bab 3 — Giliran pertama: Gemini 4 Carbon (log uji-gratis/log/T06_carbon.jsonl, T07_carbon.md).
   Mulai 20:44:25 WIB; baca proyek + definisi tipe sampai menit 7; tulis 7 berkas (1.838 baris); render pertama menit 15,3;
   cek 4 gambar diam (frame 40/105/178/210); tulis ulang titik koma; cek lagi; render ulang menit 23,5; selesai 25,5 menit, 2,69 USD nyata. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  const S = {}, col = C.carbon;
  const EV = [{ m: 0, s: "baca proyek" }, { m: 7, s: "mulai menulis" }, { m: 15.3, s: "render pertama" }, { m: 16.4, s: "cek 4 gambar" }, { m: 19, s: "tulis ulang ;" }, { m: 21.2, s: "cek lagi" }, { m: 23.5, s: "render ulang" }, { m: 25.5, s: "selesai" }];
  const lini = (ctx, sampai, a = 1) => L.linimasa(ctx, 160, 260, 1600, 26, EV, sampai, col, { a, size: 26, fit: 230 });
  S.b3_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    lini(ctx, 7 * ramp(l, 0.5, Math.max(1, (D.speechEnd(b) || 12) - 2)));
    const it = L.jadwal([{ cmd: "Read package.json, Root.tsx, tsconfig.json ...", cwd: "carbon", at: at(b, "membaca berkas proyek", 4), cps: 40 },
      { cmd: "Read node_modules/@remotion/three/dist/cjs/ThreeCanvas.d.ts", cwd: "carbon", cps: 40 },
      { cmd: "Read node_modules/@react-three/fiber/.../three-types.d.ts", cwd: "carbon", cps: 40 }, { cmd: "Read node_modules/@remotion/three/dist/cjs/ThreeCanvas.js", cwd: "carbon", cps: 40 }]);
    L.term(ctx, 130, 470, 1180, 380, it, l, t, { judul: "Gemini 4 Carbon · Claude Code", size: 26, promptAkhir: false });
    L.rob20(ctx, "carbon", 1560, 850, t, { eks: "fokus", k: 1.1 });
    L.ucap(ctx, "Baca dokumentasi dulu.", 1340, 420, 440, 1540, 600, l, at(b, "seperti programmer", 9), { size: 34 });
  };
  const F = [["CuteRobot.tsx", 618], ["LaptopAndSmoke.tsx", 360], ["OverlayTexts.tsx", 261], ["GiantSemicolon.tsx", 242], ["DeskEnvironment.tsx", 158], ["Lucu3D.tsx", 145], ["sceneLayout.ts", 54]];
  const KET = ["robot", "laptop + asap", "teks di layar", "titik koma raksasa", "meja belajar", "berkas utama", "tata letak adegan"];
  S.b3_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    lini(ctx, 7 + 8.3 * ramp(l, 0.3, 8), 0.6);
    F.forEach(([f, n], i) => { const p = L.pop(l, 0.6 + i * 0.6); if (p.a <= 0) return; const y = 420 + i * 62;
      ctx.save(); ctx.globalAlpha *= p.a; L.t(ctx, "src/Lucu3D/" + f, 160, y, 28, { mono: true, weight: 600, color: C.inkG });
      ctx.fillStyle = D.hexA(col, 0.8); ctx.fillRect(760, y - 30, 620 * (n / 618) * eout(clamp((l - 0.6 - i * 0.6) / 0.6)), 36);
      L.t(ctx, n + " baris", 780 + 620 * (n / 618), y, 26, { mono: true, weight: 700, color: C.ink2G }); L.t(ctx, KET[i], 1620, y, 26, { weight: 600, color: C.ink2G, fit: 200 }); ctx.restore(); });
    L.lencana(ctx, "1.838 BARIS", 1500, 880 - 10, col, l, at(b, "lebih dari seribu", 9), { size: 40, isi: true, txt: "#0A0A09" });
  };
  const STILL = [40, 105, 178, 210];
  S.b3_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tA = at(b, "Setelah render itu", 3.5), tG = at(b, "empat gambar diam", 7.5);
    lini(ctx, lerp(15.3, 16.4, ramp(l, tG, 1)));
    const it = L.jadwal([{ cmd: "npx remotion render Lucu3D out/lucu3d.mp4 --gl=angle", cwd: "carbon", at: 0.4, cps: 30 }, { out: ["Rendered 240/240", "+ out/lucu3d.mp4 7,0 MB"], tunggu: 0.2 },
      { cmd: "npx remotion still Lucu3D out/_check_f40.png --frame=40 ...", cwd: "carbon", at: tG - 0.5, cps: 30 }]);
    L.term(ctx, 130, 440, 820, 420, it, l, t, { judul: "menit 15 · belum melapor selesai", size: 24, promptAkhir: false });
    STILL.forEach((f, i) => { const p = L.pop(l, tG + 1 + i * 0.35); if (p.a <= 0) return; L.klip(ctx, "t_carbon", 1010 + (i % 2) * 400, 450 + Math.floor(i / 2) * 230, 370, f / 30, { a: p.a, cap: "frame " + f, col }); });
  };
  S.b3_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tS = at(b, "berhenti sendiri", 9);
    lini(ctx, lerp(16.4, 25.5, ramp(l, 0.4, Math.max(1, tS - 0.4))));
    L.butir(ctx, [{ s: "tulis ulang GiantSemicolon.tsx", tanda: "1", at: at(b, "menulis ulang", 1) }, { s: "rapikan asap, robot, dan teks", tanda: "2", at: at(b, "merapikan asap", 3) },
      { s: "cek 4 gambar lagi", tanda: "3", at: at(b, "memeriksa empat", 5.5), col: C.kuning }, { s: "render ulang", tanda: "4", at: at(b, "merender ulang", 7), col: C.ok }], 160, 480, 900, l, { size: 36, lh: 80, mono: false });
    const sisa = 3 - 2.69 * ramp(l, 0.4, Math.max(1, tS)); L.dompet(ctx, 1450, 700, 1.0, sisa, col, t, { label: "modal Carbon" });
  };
  S.b3_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const d = clamp(l - 0.6, 0, 7.99);
    L.rem(ctx, "t_carbon", 330, 150, 1260, d, { dur: 8, label: "GEMINI 4 CARBON · hasil akhir", col, file: "out/lucu3d.mp4" });
  };
  S.b3_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const T = [[at(b, "pipi merah", 3), 7.6, "pipi merah muda"], [at(b, "matanya melotot", 6), 3.9, "mata melotot"], [at(b, "kepalanya berputar", 7.5), 4.3, "kepala berputar"], [at(b, "mengepulkan asap", 8.5), 4.9, "asap 3D"], [at(b, "titik koma kuning", 10), 6.4, "titik koma + layar hijau"], [at(b, "konfeti", 13), 6.9, "konfeti"]];
    let d = 1.0, cap = "wajah berupa layar"; T.forEach(([t0, s, c]) => { if (l >= t0) { d = s + Math.min(0.5, (l - t0) * 0.15); cap = c; } });
    L.klip(ctx, "t_carbon", 130, 190, 1120, d, { col });
    L.t(ctx, cap, 1290, 260, 44, { weight: 800, color: col, fit: 500 });
    L.butir(ctx, T.map(([t0, s, c]) => ({ s: c, tanda: "✓", at: t0 })), 1290, 360, 520, l, { size: 32, lh: 70 });
  };
  S.b3_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.t(ctx, "GEMINI 4 CARBON", 420, 260, 44, { mono: true, weight: 800, color: col, align: "center" });
    L.skor(ctx, "carbon", "5", [["biaya nyata", "$2,69"], ["sisa modal", "$0,31"], ["waktu kerja", "25,5 mnt"], ["pemanggilan tool", "49"]], l, 0.3);
    L.lencana(ctx, "PALING TELITI", 420, 760, col, l, at(b, "paling teliti", 10), { size: 40, isi: true, txt: "#0A0A09", rot: -0.03 });
  };
  L.reg20(3, S);
})(typeof window !== "undefined" ? window : globalThis);
