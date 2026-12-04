/* D17 bab 7 — Ukur sendiri: build release, ukuran, RAM, request per detik (angka dari uji/09_ukur.md dan 10_php_roadrunner.log, satu laptop). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d17, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  S.b7_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tS = D.at(b, "Sekarang kita"), u = ramp(l, tS - 0.3, 0.9);
    const w = lerp(1000, 460, eio(u)), x = lerp(460, 1340, eio(u)), y = lerp(170, 150, eio(u)), p = L.pop(l, 0.1);
    L.foto(ctx, "d14", x, y, w, { src: [0, 0, 1920, 1080], a: p.a, sp: p.sp });
    L.lencana(ctx, "klaim: 18x lebih cepat", x + w * 0.5, y + w * 0.5625 + 60, C.kuning, l, D.at(b, "delapan belas"), { size: lerp(40, 28, u) });
    L.t(ctx, "SEBELUMNYA", x, y - 20, 26, { mono: true, weight: 700, color: C.merah, ls: 3, a: p.a });
    if (u > 0.5) { L.judul(ctx, "Kita ukur sendiri", l, tS + 0.4, { y: 420, size: 80 }); L.t(ctx, "satu laptop, kode yang sama, 20 catatan di SQLite", 130, 500, 36, { weight: 600, color: C.ink2G, a: ramp(l, tS + 0.9, 0.5) }); }
  };
  S.b7_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tP = D.at(b, "versi PHP"), tF = D.at(b, "FrankenPHP"), tRG = D.at(b, "Versi Rust"), tI = D.at(b, "Ingat");
    const T3 = [[[{ cmd: "rr.exe -c rr-min.yaml serve", at: tP, cps: 14, tunggu: 0.6 }, { out: ["[INFO] RoadRunner server started; version: 3.3.2", "# 16 worker Octane (vendor/bin/roadrunner-worker)"], per: 0.4 }], "catatan-php-deploy"],
      [[{ cmd: "cargo build --release", at: tRG, cps: 14, tunggu: 0.8 }, { out: ["Finished `release` profile [optimized] target(s) in 4m 08s"] }], "catatan-rust"],
      [[{ cmd: "go build -o app.exe .", at: tRG + 1.2, cps: 14, tunggu: 0.8 }, { out: ["# selesai tanpa keluaran (96,9 detik, cache kosong)"], col: "#8A8A8A" }], "catatan-go"]];
    T3.forEach(([items, f], i) => { const k = L.KOL[i]; L.term(ctx, k.x + 4, 160, L.KOLW - 20, 330, L.jadwal(items), l, t, { size: 19, cwd: "...\\" + f, label: k.n, labelCol: k.c, promptAkhir: false, a: ramp(l, 0.2 + i * 0.2, 0.4) }); });
    L.catatan(ctx, "Windows: FrankenPHP belum tersedia", ["php artisan octane:start gagal (butuh pcntl/SIGINT), jadi rr.exe dijalankan langsung"], 130, 520, 1000, l, tF, { size: 26 });
    L.perintah(ctx, 130, 720, 1000, "oha -z 10s http://127.0.0.1:8000/api/notes", ramp(l, tRG + 3, 1.2), t, { size: 30, h: 76, a: ramp(l, tRG + 2.8, 0.4) });
    L.lencana(ctx, "satu laptop, bukan benchmark resmi", 1480, 640, C.kuning, l, tI, { size: 32, rot: -0.04 });
    L.salin("main", "PERINTAH.md", ramp(l, tP - 0.3, 0.4));
  };
  // tabel hasil; baris aktif disorot
  const BARIS = [["Build release", "tidak perlu", "4 m 09 d", "1 m 37 d"], ["Dikirim ke server", "45 MB (kode + vendor)", "41,9 MiB binary", "50,9 MiB binary"],
    ["RAM saat diam", "500,7 MB (16 worker)", "34,0 MB", "23,2 MB"], ["Request/detik", "1.792", "12.965", "16.609"]];
  const RPS = [1792, 12965, 16609];
  function tabel(ctx, l, t, aktif, tMulai, o = {}) {
    const x0 = 130, w0 = 400, cw = 420, y0 = 190, rh = 120;
    L.KOL.forEach((k, i) => { L.t(ctx, k.n, x0 + w0 + cw * i + 24, y0 + 50, 34, { weight: 800, color: k.c === C.balokP3 ? C.balokP : k.c }); });
    BARIS.forEach((r, j) => { if (j > aktif) return; const y = y0 + 80 + j * rh, a = j < aktif ? 1 : ramp(l, tMulai[0] - 0.3, 0.4), on = j === aktif && !o.ringkas;
      ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = on ? "rgba(231,180,60,0.10)" : C.hitam2; ctx.fillRect(x0, y, w0 + cw * 3, rh - 10);
      if (on) { ctx.fillStyle = C.kuning; ctx.fillRect(x0, y, 8, rh - 10); }
      L.t(ctx, r[0], x0 + 28, y + 68, 32, { weight: 700, color: on ? C.kuning : C.inkG });
      [1, 2, 3].forEach(c => { const tc = j < aktif ? -1 : tMulai[c] != null ? tMulai[c] : tMulai[0]; const ac = ramp(l, tc, 0.4);
        if (j === 3) { const bw = (cw - 60) * RPS[c - 1] / 16609 * ac; ctx.fillStyle = [C.balokP, C.merah, C.zaitun][c - 1]; ctx.fillRect(x0 + w0 + cw * (c - 1) + 24, y + 80, bw, 16); }
        L.t(ctx, r[c], x0 + w0 + cw * (c - 1) + 24, y + 66, 32, { mono: true, weight: 700, color: C.inkG, a: ac, fit: cw - 40 }); });
      ctx.restore(); });
  }
  S.b7_3 = (ctx, b, l, t) => { L.latar(ctx, "gelap", t); tabel(ctx, l, t, 0, [0.3, D.at(b, "sedangkan PHP"), D.at(b, "Rust membutuhkan"), D.at(b, "Go membutuhkan")]); };
  S.b7_4 = (ctx, b, l, t) => { L.latar(ctx, "gelap", t); tabel(ctx, l, t, 1, [0.3, D.at(b, "sedangkan PHP"), D.at(b, "Binary Rust"), D.at(b, "binary Go")]); };
  S.b7_5 = (ctx, b, l, t) => { L.latar(ctx, "gelap", t); tabel(ctx, l, t, 2, [0.3, D.at(b, "PHP dengan"), D.at(b, "Rust memakai"), D.at(b, "Go hanya")]); };
  S.b7_6 = (ctx, b, l, t) => { L.latar(ctx, "gelap", t); tabel(ctx, l, t, 3, [0.3, D.at(b, "PHP dengan"), D.at(b, "Rust sekitar"), D.at(b, "Go melayani")]);
    L.t(ctx, "oha -z 10s, 50 koneksi, GET /api/notes (20 catatan)", 130, 810, 26, { mono: true, weight: 500, color: C.ink2G, a: ramp(l, 0.5, 0.4) }); };
  S.b7_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tG = D.at(b, "Go justru"), tR = D.at(b, "waktu tunggu terlama"), tP = D.at(b, "PHP tertinggal"), tI = D.at(b, "Ingat");
    L.judul(ctx, "Yang kita temukan", l, 0.1, { y: 250, size: 64 });
    const isi = [["Go > Rust", "16.609 vs 12.965 request/detik", C.zaitun, tG], ["Rust lebih stabil", "p99 4,7 ms vs 9,6 ms (Go)", C.merah, tR], ["PHP 7-9x lebih lambat", "bukan 18x, tetapi selisihnya nyata", C.balokP, tP]];
    isi.forEach(([h, s, col, t0], i) => { const a = ramp(l, t0 - 0.2, 0.5); if (a <= 0) return; const y = 320 + i * 150; ctx.save(); ctx.globalAlpha *= a; ctx.translate((1 - a) * 30, 0);
      ctx.fillStyle = C.hitam2; ctx.fillRect(130, y, 1300, 124); ctx.fillStyle = col; ctx.fillRect(130, y, 10, 124);
      L.t(ctx, h, 175, y + 56, 40, { weight: 800, color: C.inkG }); L.t(ctx, s, 175, y + 102, 28, { mono: true, weight: 500, color: C.ink2G }); ctx.restore(); });
    L.lencana(ctx, "satu laptop Windows, tanpa FrankenPHP", 1500, 820, C.kuning, l, tI, { size: 28, rot: -0.03 });
  };
  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
