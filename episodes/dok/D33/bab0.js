/* D33 bab 0 — Kait: penyerang yang sudah root di server toko membaca toko.env, mengetik forget --prune untuk semua snapshot,
   menekan Enter, layar membeku. Dua pilihan pemilik toko bila perintah itu berhasil. Jawaban sengaja ditunda sampai b7_15. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d33, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  const beat = (TL, id) => TL.beats.find(x => x.id === id);
  // tombol Enter yang ditekan
  function enter(ctx, x, y, l, t0) { const p = L.pop(l, t0); if (p.a <= 0) return; const tekan = clamp((l - t0 - 0.35) / 0.12) - clamp((l - t0 - 0.6) / 0.15);
    ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y + tekan * 10); const s = lerp(0.7, 1, p.sp); ctx.scale(s, s);
    ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.beginPath(); ctx.roundRect(-150, -70 + 16 - tekan * 10, 300, 140, 22); ctx.fill();
    ctx.fillStyle = "#E9EEF6"; ctx.beginPath(); ctx.roundRect(-150, -70, 300, 140, 22); ctx.fill(); ctx.strokeStyle = "#9AA6BA"; ctx.lineWidth = 4; ctx.stroke();
    t(ctx, "Enter ⏎", 0, 18, 58, { weight: 800, color: "#141A26", align: "center" }); ctx.restore(); }
  S.b0_1 = function (ctx, b, l, tt) {
    L.beatLayar(ctx, b, l, tt, { merah: 0.7, penyerang: ramp(l, at(b, "penyerang"), 0.4), sorot: ["RESTIC_REST_PASSWORD", "RESTIC_PASSWORD_FILE"],
      hlMap: { RESTIC_REST_PASSWORD: at(b, "password gudang"), RESTIC_PASSWORD_FILE: at(b, "kunci enkripsinya") } });
    D.post(c => L.lencana(c, "root @ server toko", 1500, 760, C.merah, l, at(b, "menjadi root"), { size: 40 }));
  };
  S.b0_2 = function (ctx, b, l, tt) {
    const d = L.data(b.id), it = d.items[0], tE = it.at + it.dur;
    L.beatLayar(ctx, b, l, tt, { merah: 0.7, penyerang: 1, jalan: true });
    D.post(c => { enter(c, 1560, 760, l, Math.max(tE - 0.3, at(b, "menekan Enter", -0.3)));
      L.chip(c, "menghapus SEMUA snapshot backup", 150, 770, C.merah, ramp(l, at(b, "menghapus semua"), 0.4), { sans: true, size: 34 }); });
  };
  S.b0_3 = function (ctx, b, l, tt, TL) {
    const pb = beat(TL, "b0_2"); L.beatLayar(ctx, pb, 99, tt, { merah: 0.5, penyerang: 1, jalan: true, salinA: 0 });
    ctx.fillStyle = `rgba(3,5,10,${0.72 * ramp(l, 0.1, 0.6)})`; ctx.fillRect(-60, -60, 2040, 1200);
    L.judul(ctx, "Kalau perintah ini berhasil…", l, 0.2, { y: 230, size: 60, kecil: "DUA PILIHAN PEMILIK TOKO", aksen: C.merah });
    const t1 = at(b, "membayar tebusan"), t2 = at(b, "kehilangan semua");
    L.kartu(ctx, 150, 330, 760, 420, C.kuning, l, t1, (x, y, w) => {
      t(ctx, "1", x + 60, y + 100, 80, { weight: 900, color: C.kuning });
      t(ctx, "Membayar tebusan", x + 140, y + 92, 54, { weight: 800, color: C.ink, fit: w - 170 });
      for (let i = 0; i < 6; i++) L.koin(ctx, x + 170 + i * 80, y + 290 - (i % 2) * 30, 0.95);
    });
    t(ctx, "atau", 960, 560, 44, { weight: 700, color: C.ink2, align: "center", a: ramp(l, t2 - 0.3, 0.4) });
    L.kartu(ctx, 1010, 330, 760, 420, C.merah, l, t2, (x, y, w) => {
      t(ctx, "2", x + 60, y + 100, 80, { weight: 900, color: C.merah });
      L.para(ctx, "Kehilangan semua data pesanan", x + 140, y + 80, 46, w - 170, { weight: 800, color: C.ink });
      ctx.strokeStyle = "rgba(234,242,255,0.3)"; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { ctx.strokeRect(x + 120, y + 190 + i * 50, 520, 50); }
      ["pesanan", "—", "—", "—"].forEach((s, i) => t(ctx, s, x + 150, y + 226 + i * 50, 30, { mono: true, weight: 600, color: i ? C.dim : C.ink2 }));
      t(ctx, "0 baris", x + 610, y + 376, 30, { mono: true, weight: 700, color: C.merah, align: "right" });
    });
  };
  S.b0_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 });
    const tP = at(b, "tunda dulu", -0.2), tB = at(b, "membangun gudang"), tS = at(b, "kita menyerangnya"), tR = at(b, "ransomware tiruan");
    const aPause = ramp(l, tP, 0.4) * (1 - ramp(l, tB - 0.6, 0.5));
    if (aPause > 0) { ctx.save(); ctx.globalAlpha *= aPause; ctx.fillStyle = C.ink; ctx.fillRect(900, 300, 44, 160); ctx.fillRect(976, 300, 44, 160);
      t(ctx, "jawabannya nanti, di bagian akhir", 960, 560, 50, { weight: 700, color: C.ink2, align: "center" }); ctx.restore(); }
    const aB = ramp(l, tB, 0.6);
    if (aB > 0) { L.judul(ctx, "Kita bangun dari nol, di dua server Linux", l, tB, { y: 200, size: 56, kecil: "VIDEO INI" });
      L.mesin(ctx, 520, 700, 1.0, "toko", tt, { a: aB, ket: L.IP.toko });
      L.mesin(ctx, 1400, 700, 1.0, "gudang", tt, { a: ramp(l, tB + 0.5, 0.6), ket: L.IP.gudang });
      L.panah(ctx, 700, 560, 1210, 560, C.gudang, ramp(l, tB + 1.0, 0.8), { label: "backup", lsz: 30 }); }
    const aS = ramp(l, tS, 0.5); if (aS > 0) { L.penyerang(ctx, 960, 840, 0.75, tt, { a: aS });
      D.post(c => { L.chip(c, "perintah yang sama", 960, 330, C.merah, ramp(l, tS + 0.6, 0.4), { align: "center", sans: true, size: 34 });
        L.chip(c, "+ ransomware tiruan", 960, 400, C.kuning, ramp(l, tR, 0.4), { align: "center", sans: true, size: 34 }); }); }
  };
  S.b0_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.25 });
    L.judul(ctx, "Setelah menonton, kamu bisa:", l, 0.2, { y: 230, size: 66 });
    const t1 = at(b, "memasang backup"), t2 = at(b, "menguji sendiri");
    L.kartu(ctx, 140, 320, 1640, 190, C.gudang, l, t1, (x, y, w) => {
      L.mesin(ctx, x + 120, y + 165, 0.42, "gudang", tt, { label: false });
      t(ctx, "memasang backup otomatis untuk VPS-mu dengan restic", x + 250, y + 112, 52, { weight: 800, color: C.ink, fit: w - 290 }); });
    L.kartu(ctx, 140, 560, 1640, 190, C.merah, l, t2, (x, y, w) => {
      L.penyerang(ctx, x + 120, y + 180, 0.36, tt);
      t(ctx, "menguji sendiri apakah backup itu tahan terhadap penyerang", x + 250, y + 112, 52, { weight: 800, color: C.ink, fit: w - 290 }); });
  };
  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
