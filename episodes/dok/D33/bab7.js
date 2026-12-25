/* D33 bab 7 — Kita serang sendiri: penyerang root di toko membaca toko.env, forget --prune (403 + Fatal), DELETE (403),
   repositori lain (401), ransomware tiruan, jebakan backup malam, pemulihan per ID, jawaban "tidak". */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d33, C = L.C, ramp = L.ramp, at = L.at, t = L.t;
  const { clamp, lerp, eio, eout } = D;
  const S = {};
  const serang = (ctx, b, l, tt, o = {}) => L.beatLayar(ctx, b, l, tt, Object.assign({ merah: 0.6, penyerang: 1 }, o));
  S.b7_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { merah: ramp(l, at(b, "berpura-pura"), 0.8) * 0.8 });
    L.judul(ctx, "Saatnya menjawab pertanyaan di awal", l, 0.2, { y: 200, size: 58 });
    L.mesin(ctx, 700, 760, 1.0, "toko", tt);
    L.penyerang(ctx, 1150, 840, 0.9, tt, { a: ramp(l, at(b, "berpura-pura"), 0.6) });
    D.post(c => L.chip(c, "root@toko", 700, 300, C.merah, ramp(l, at(b, "sebagai root"), 0.4), { align: "center", size: 36 }));
  };
  S.b7_2 = (ctx, b, l, tt) => serang(ctx, b, l, tt, { hlAt: at(b, "semua rahasianya") });
  S.b7_3 = (ctx, b, l, tt) => serang(ctx, b, l, tt, { jalan: true });
  S.b7_4 = function (ctx, b, l, tt) { serang(ctx, b, l, tt, { hlMap: { "403": at(b, "empat nol tiga", -0.3), "Fatal": at(b, "berhenti dengan") } });
    D.post(c => L.lencana(c, "403  DITOLAK GUDANG", 1480, 205, C.merah, l, at(b, "empat nol tiga"), { size: 48, rot: -0.06, isi: true, txt: "#fff" })); };
  S.b7_5 = function (ctx, b, l, tt) { serang(ctx, b, l, tt);
    D.post(c => L.lencana(c, "4 snapshot masih ada", 1440, 720, C.hijau, l, at(b, "keempat snapshot"), { size: 44, rot: -0.03 })); };
  S.b7_6 = function (ctx, b, l, tt) { serang(ctx, b, l, tt);
    D.post(c => L.lencana(c, "403", 1500, 420, C.merah, l, at(b, "tetap menjawab"), { size: 80, rot: -0.06, isi: true, txt: "#fff" })); };
  S.b7_7 = function (ctx, b, l, tt) { serang(ctx, b, l, tt, { hlMap: { "401": at(b, "empat nol satu", -0.3) } });
    D.post(c => L.lencana(c, "401  berkat private-repos", 1400, 760, C.kuning, l, at(b, "empat nol satu"), { size: 40, rot: -0.03 })); };
  S.b7_8 = function (ctx, b, l, tt) { serang(ctx, b, l, tt);
    D.post(c => L.lencana(c, "ransomware TIRUAN, aman untuk latihan", 1400, 240, C.kuning, l, at(b, "tiruan yang aman"), { size: 36 })); };
  S.b7_9 = (ctx, b, l, tt) => serang(ctx, b, l, tt, { merah: 1 });
  S.b7_10 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt);
    D.post(c => L.lencana(c, "02.00  timer tetap berjalan", 1420, 300, C.kuning, l, at(b, "Pukul dua"), { size: 40, rot: -0.03, mono: true })); };
  S.b7_11 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt);
    D.post(c => L.lencana(c, "pilih snapshot SEBELUM serangan", 1360, 760, C.hijau, l, at(b, "sebelum serangan"), { size: 38 })); };
  S.b7_15 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.1 });
    const tT = at(b, "adalah tidak"), tP = at(b, "Walaupun penyerang"), tG = at(b, "yang memutuskan");
    L.judul(ctx, "Bisakah penyerang menghapus backup-nya?", l, 0.2, { y: 190, size: 56, kecil: "PERTANYAAN DI AWAL VIDEO" });
    const p = L.pop(l, tT, 0.5); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(560, 520); const s = lerp(1.4, 1, p.sp); ctx.scale(s, s);
      D.glow(ctx, 0, 0, 380, C.hijau, 0.35); t(ctx, "TIDAK", 0, 70, 220, { weight: 900, color: C.hijau, align: "center" }); ctx.restore(); }
    L.celengan(ctx, 1380, 800, 0.9, l, tt, { a: ramp(l, tP, 0.5), label: "gudang", glow: true, tolak: ramp(l, tP + 0.8, 0.8) });
    for (let i = 0; i < 4; i++) L.snap(ctx, 300 + i * 175, 720, 0.85, "snap " + (i + 1), C.gudang, { a: ramp(l, tP + 0.3 + i * 0.15, 0.3) });
    D.post(c => L.chip(c, "yang memutuskan: gudang, bukan server toko", 960, 820, C.gudang, ramp(l, tG, 0.4), { align: "center", sans: true, size: 36 }));
  };
  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
