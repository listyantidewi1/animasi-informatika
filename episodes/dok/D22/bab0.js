/* D22 bab 0 — Kait: programmer membuka repo ramai dengan agen, layar tenang, di balik layar program 7 MB berjalan dan mencari kunci,
   peta gurun 345 bukit menyala dalam 44 menit, pertanyaan "tanpa tombol run", lalu janji dua keterampilan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d22, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  S.b0_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.35 });
    const tC = at(b, "meng-clone", 0.8), tB = at(b, "membukanya", 4.5);
    L.terminal(ctx, 260, 210, 1400, 560, [
      { at: tC, cmd: "git clone https://github.com/kontributor-x/proyek-ramai", dur: 1.6 },
      { at: tC + 1.8, out: "Cloning into 'proyek-ramai'... done." },
      { at: tC + 2.4, cmd: "cd proyek-ramai", dur: 0.6 },
      { at: tB, cmd: "claude", dur: 0.4, cwd: "~/proyek-ramai" }], l, tt, { size: 32, judul: "Terminal" });
    L.lencana(ctx, "★ SEDANG RAMAI", 1500, 230, C.kuning, l, at(b, "sedang ramai", 2.5), { size: 34 });
  };
  S.b0_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.35 });
    L.jendelaAgen(ctx, 260, 190, 1400, 600, l, tt, { judul: "Terminal · claude · ~/proyek-ramai",
      baris: [{ s: "Agen AI coding siap.", col: C.toska, tebal: true }, { s: "cwd: ~/proyek-ramai" }, { s: "" }, { s: "(belum ada pesan)", col: D.hexA(C.krem2, 0.6) }] });
    L.lencana(ctx, "0 PESAN DIKETIK", 620, 860, C.krem2, l, at(b, "belum mengetik", 0.8), { size: 34, isi: false });
    L.lencana(ctx, "0 JAWABAN", 1300, 860, C.krem2, l, at(b, "Claude juga", 2.8), { size: 34, isi: false });
  };
  S.b0_3 = function (ctx, b, l, tt) {
    // atas: layar yang tenang; bawah: penampang gurun dengan worm dan program yang berjalan
    const tB = at(b, "di balik layar", 0.6), u = eio(clamp((l - tB) / 1.2));
    L.latar(ctx, tt, { turun: lerp(0, -260, u), gelap: 0.2 });
    ctx.save(); ctx.globalAlpha *= lerp(1, 0.55, u);
    L.jendelaAgen(ctx, 360, lerp(190, 140, u), 1200, lerp(600, 260, u), l, tt, { judul: "Terminal · claude · ~/proyek-ramai", baris: u < 0.5 ? [{ s: "(belum ada pesan)", col: D.hexA(C.krem2, 0.6) }] : [] });
    ctx.restore();
    if (u > 0) { L.t(ctx, "DI BALIK LAYAR", 960, 470, 34, { mono: true, weight: 700, color: C.merah, align: "center", ls: 4, a: u });
      ctx.fillStyle = D.hexA(C.merah, 0.5 * u); ctx.fillRect(300, 486, 1320, 3); }
    const tP = at(b, "tujuh megabyte", 2.6), tJ = at(b, "sudah berjalan", 4);
    L.kartu(ctx, 300, 520, 820, 120, C.merah, l, tP - 0.6, (x, y) => {
      t(ctx, "node .github/setup.js", x + 34, y + 54, 36, { mono: true, weight: 700, color: C.krem });
      t(ctx, l > tJ ? "● berjalan" : "○ menunggu", x + 34, y + 96, 26, { mono: true, weight: 600, color: l > tJ ? C.merah : C.krem2 }); });
    // batang ukuran 7 MB
    const ub = eout(clamp((l - tP) / 1.0)); if (ub > 0) { ctx.fillStyle = "rgba(244,237,225,0.1)"; ctx.fillRect(1160, 560, 460, 44); ctx.fillStyle = C.merah; ctx.fillRect(1160, 560, 460 * ub, 44);
      t(ctx, "7 MB", 1160 + 460 * ub - 14, 594, 32, { mono: true, weight: 800, color: "#120E17", align: "right", a: ub }); t(ctx, "ukuran file", 1160, 640, 26, { weight: 600, color: C.krem2, a: ub }); }
    // worm di bawah pasir
    const pth = v => [lerp(160, 1760, v), 760 + Math.sin(v * 9) * 20];
    L.worm(ctx, pth, clamp((l - tJ) / 7) * 1.05, 0.32, tt, { r: 18 });
    // barang yang dicari
    const BR = [["kunci", "token GitHub", at(b, "token GitHub", 6.5), 420], ["paket", "kunci cloud", at(b, "kunci cloud", 8), 960], ["gembok", "password browser", at(b, "password yang", 9), 1500]];
    BR.forEach(([ik, s, t0, x]) => { const p = L19.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 20);
      ctx.fillStyle = C.panel; ctx.fillRect(x - 170, 820, 340, 70); ctx.strokeStyle = C.kuning; ctx.lineWidth = 3; ctx.strokeRect(x - 170, 820, 340, 70);
      L.ikon(ctx, ik, x - 120, 856, 0.6, C.kuning); t(ctx, s, x - 70, 866, 30, { weight: 700, color: C.krem, fit: 230 }); ctx.restore(); });
  };
  S.b0_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { turun: 200, redup: true, gelap: 0.2 });
    const tT = at(b, "tujuh Desember", 0.8), tR = at(b, "tiga ratus", 3), tM = at(b, "empat puluh empat menit", 6), tQ = at(b, "Pertanyaannya", 8.5);
    const u = eio(clamp((l - tR) / Math.max(1, tM + 1.5 - tR))), k = Math.round(345 * u), a1 = 1 - ramp(l, tQ, 0.6);
    L.judul(ctx, "7 Desember 2026", l, tT, { y: 210, size: 60, kecil: "LAPORAN AIR SECURITY" });
    ctx.save(); ctx.globalAlpha *= a1;
    L.peta(ctx, 130, 270, 1100, 560, 345, k, tt, { a: ramp(l, tT + 0.3, 0.5) });
    L.jam(ctx, 1520, 440, 150, 8, 41 + 44 * u, { a: ramp(l, tR, 0.5), sapu0: 41, sapu: 41 + 44 * u });
    L.t(ctx, L19.fmt(k) + " repo", 1520, 680, 70, { weight: 900, color: C.merah, align: "center", a: ramp(l, tR, 0.5) });
    L.t(ctx, Math.round(44 * u) + " menit", 1520, 750, 44, { mono: true, weight: 700, color: C.krem, align: "center", a: ramp(l, tR, 0.5) });
    ctx.restore();
    // pertanyaan: folder + tombol run yang tidak ditekan
    const q = ramp(l, tQ + 0.2, 0.6); if (q > 0) { ctx.save(); ctx.globalAlpha *= q;
      L.ikon(ctx, "folder", 620, 520, 3.2, C.pasir); t(ctx, "repo", 620, 660, 40, { mono: true, weight: 700, color: C.krem, align: "center" });
      const tRun = at(b, "tombol run", tQ + 4);
      ctx.fillStyle = C.panel; ctx.fillRect(1160, 440, 380, 130); ctx.strokeStyle = C.krem2; ctx.lineWidth = 4; ctx.strokeRect(1160, 440, 380, 130);
      ctx.fillStyle = C.hijau; ctx.beginPath(); ctx.moveTo(1210, 470); ctx.lineTo(1270, 505); ctx.lineTo(1210, 540); ctx.closePath(); ctx.fill();
      t(ctx, "Run", 1300, 525, 60, { weight: 800, color: C.krem });
      const x2 = ramp(l, tRun, 0.5); if (x2 > 0) { ctx.strokeStyle = C.merah; ctx.lineWidth = 10; ctx.globalAlpha *= x2; ctx.beginPath(); ctx.moveTo(1140, 420); ctx.lineTo(1560, 590); ctx.stroke(); }
      ctx.restore();
      L.panah(ctx, 760, 520, 1130, 505, C.merah, ramp(l, tQ + 1.6, 0.8), { putus: true, lw: 6 });
      L.t(ctx, "?", 945, 470, 120, { weight: 900, color: C.kuning, align: "center", a: ramp(l, tQ + 2.2, 0.4) });
      L.t(ctx, "Tidak ada yang menekan Run. Lalu siapa yang menjalankan programnya?", 960, 820, 44, { weight: 800, color: C.krem, align: "center", fit: 1640, a: ramp(l, tRun + 0.4, 0.5) }); }
  };
  S.b0_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.15 });
    L.judul(ctx, "Setelah menonton, kamu bisa:", l, 0.3, { y: 240, size: 64 });
    const t1 = at(b, "cara mengecek", 2), t2 = at(b, "memasang alarm", 8);
    L.kartu(ctx, 130, 320, 1660, 150, C.toska, l, t1, (x, y) => { L.ikon(ctx, "file", x + 90, y + 75, 1, C.toska);
      t(ctx, "mengecek apakah laptop dan repo milikmu ikut terkena", x + 170, y + 92, 46, { weight: 800, color: C.krem, fit: 1440 }); });
    L.kartu(ctx, 130, 500, 1660, 150, C.kuning, l, t2, (x, y) => { L.ikon(ctx, "gembok", x + 90, y + 82, 1, C.kuning);
      t(ctx, "memasang alarm gratis sebelum hal ini terjadi", x + 170, y + 92, 46, { weight: 800, color: C.krem, fit: 1440 }); });
    L.agen(ctx, 960, 780, 0.8, tt, { a: ramp(l, t2 + 1.5, 0.6) });
  };
  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
