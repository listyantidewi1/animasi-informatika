/* D25 bab 6 — Uji: backup yang tidak bisa dihapus. Terminal di kiri memutar ulang keluaran asli percobaan (restic 0.18.1 +
   rest-server 0.14.0 --append-only, dijalankan 17 Des 2026); panel kanan menunjukkan gudang dan kardus snapshot yang sama.
   Teks keluaran disalin dari percobaan, hanya path dipendekkan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d25, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  const TX = 110, TY = 150, TW = 1080, TH = 720, PX = 1500;
  const term = (ctx, items, l, tt, o = {}) => L.terminal(ctx, TX, TY, TW, TH, items, l, tt, Object.assign({ size: 27, judul: "Terminal · komputer toko", cwd: "~", label: o.label || "" }, o));
  // panel kanan: gudang append-only + kardus snapshot
  function panel(ctx, l, tt, o = {}) {
    L.gudang(ctx, PX, 520, 0.95, tt, { label: "gudang · append-only", glow: o.glow || null, a: o.aG == null ? 1 : o.aG });
    if (o.snap) L.kardus(ctx, PX, 820, 1.05, tt, { label: "80d395e8", a: o.snap, glow: o.snapGlow || null, centang: o.centang || 0 });
    if (o.jml != null) t(ctx, "snapshot: " + o.jml, PX, 900, 34, { mono: true, weight: 800, color: C.toska, align: "center", a: o.aJ == null ? 1 : o.aJ });
  }
  S.b6_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 });
    L.judul(ctx, "Kami coba sendiri", l, 0.4, { y: 230, size: 64, kecil: "DUA PROGRAM GRATIS & OPEN SOURCE" });
    L.kartu(ctx, 130, 330, 800, 420, C.kardus, l, at(b, "restic", 9), (x, y) => {
      t(ctx, "restic 0.18.1", x + 40, y + 90, 56, { mono: true, weight: 800, color: C.krem });
      t(ctx, "membuat backup", x + 40, y + 160, 38, { weight: 700, color: C.krem2 });
      L.kardus(ctx, x + 400, y + 380, 1.1, tt, { label: "snapshot" }); });
    L.kartu(ctx, 990, 330, 800, 420, C.toska, l, at(b, "rest-server", 12), (x, y) => {
      t(ctx, "rest-server 0.14.0", x + 40, y + 90, 56, { mono: true, weight: 800, color: C.krem, fit: 720 });
      t(ctx, "gudang backup", x + 40, y + 160, 38, { weight: 700, color: C.krem2 });
      L.gudang(ctx, x + 400, y + 390, 0.6, tt, { panah: false }); });
    t(ctx, "Uji ini memakai data mainan di satu mesin; di dunia nyata gudang ada di mesin lain.", 960, 830, 30, { weight: 600, color: C.krem2, align: "center", fit: 1640, a: ramp(l, at(b, "gudang backup", 13), 0.5) });
  };
  S.b6_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.35 });
    const tF = at(b, "folder kecil", 1.5), tR = at(b, "rest-server dijalankan", 6), tA = at(b, "Artinya", 9);
    term(ctx, [{ at: tF, cmd: "ls toko", dur: 0.5 }, { at: tF + 0.8, out: "pesanan_1.txt  pesanan_2.txt  pesanan_3.txt" },
      { at: tF + 1.6, cmd: "cat toko/pesanan_1.txt", dur: 0.7 }, { at: tF + 2.5, out: "pesanan 1: kopi susu" },
      { at: tR, cmd: "rest-server --path /srv/gudang --append-only --no-auth", dur: 1.6, cwd: "gudang" },
      { at: tR + 1.8, out: "Data directory: /srv/gudang" }, { at: tR + 2.1, out: "Append only mode enabled", col: C.toska, tebal: true, hl: C.toska },
      { at: tR + 2.4, out: "start server on 127.0.0.1:8000" }], l, tt);
    panel(ctx, l, tt, { aG: ramp(l, tR + 1.5, 0.5), glow: l > tA ? C.toska : null });
    L.daftar(ctx, [{ s: "tambah data: boleh", n: "✓", at: tA + 1, col: C.hijau }, { s: "hapus / timpa: ditolak", n: "✗", at: tA + 3, col: C.merah }], 1260, 660, 560, l, { size: 34, lh: 70 });
  };
  const ITEMS_BACKUP = (t0) => [{ at: t0, cmd: "restic backup toko", dur: 1.0 }, { at: t0 + 1.4, out: "Files:  3 new,  0 changed,  0 unmodified" },
    { at: t0 + 1.7, out: "processed 3 files, 63 B in 0:00" }, { at: t0 + 2.0, out: "snapshot 80d395e8 saved", col: C.hijau, tebal: true, hl: C.hijau }];
  S.b6_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.35 });
    const t0 = at(b, "restic backup", 3), tS = at(b, "Snapshot pertama", 5), tU = at(b, "enam puluh tiga", 7);
    term(ctx, ITEMS_BACKUP(t0), l, tt);
    panel(ctx, l, tt, { snap: ramp(l, tS, 0.5), jml: 1, aJ: ramp(l, tS, 0.5) });
    L.lencana(ctx, "63 byte", PX, 640, C.kuning, l, tU, { size: 40 });
  };
  S.b6_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.35, merah: ramp(l, at(b, "penyerang", 2), 0.6) * 0.5 });
    const tP = at(b, "password backup-nya", 5), tF = at(b, "restic forget", 9);
    term(ctx, [...ITEMS_BACKUP(-10), { at: tP, out: "# penyerang memegang komputer + RESTIC_PASSWORD", col: C.merah },
      { at: tF, cmd: "restic forget 80d395e8", dur: 1.2, cwd: "penyerang@toko" }], l, tt, { label: "MODE PENYERANG", labelCol: C.merah });
    panel(ctx, l, tt, { snap: 1, jml: 1 });
    penyerangIkon(ctx, 1250, 400, l, at(b, "berpura-pura", 1));
  };
  function penyerangIkon(ctx, x, y, l, t0) { const p = L19.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y);
    ctx.fillStyle = C.merah; ctx.beginPath(); ctx.arc(0, 0, 34, 0, 6.283); ctx.fill(); ctx.fillStyle = "#120E17"; ctx.fillRect(-22, -6, 44, 12);
    t(ctx, "penyerang", 0, 70, 28, { weight: 800, color: C.merah, align: "center" }); ctx.restore(); }
  S.b6_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.35 });
    const t4 = at(b, "empat nol tiga", 2), tM = at(b, "masih ada", 5), tJ = at(b, "tetap satu", 8);
    term(ctx, [...ITEMS_BACKUP(-10), { at: -1, cmd: "restic forget 80d395e8", cwd: "penyerang@toko" },
      { at: t4 - 0.4, out: "Remove(<snapshot/80d395e842>) failed:" }, { at: t4 - 0.2, out: "unexpected HTTP response (403): 403 Forbidden", col: C.toska, tebal: true, hl: C.toska },
      { at: tM - 0.6, cmd: "restic snapshots", dur: 0.6, cwd: "penyerang@toko" }, { at: tM + 0.2, out: "80d395e8  2026-12-17 13:40  /toko  63 B" }, { at: tJ - 0.4, out: "1 snapshots", tebal: true, col: C.krem }], l, tt);
    panel(ctx, l, tt, { snap: 1, jml: 1, glow: l > t4 ? C.toska : null, snapGlow: l > tM ? C.toska : null });
    L.lencana(ctx, "403 Forbidden", PX, 200, C.toska, l, t4, { size: 46 });
  };
  S.b6_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.35, merah: 0.4 });
    const tR = at(b, "ransomware tiruan", 2), tA = at(b, "teks acak", 6), tK = at(b, ".terkunci", 9);
    term(ctx, [{ at: tR, cmd: "bash ransomware_tiruan.sh toko", dur: 1.0, cwd: "penyerang@toko" },
      { at: tK - 0.6, cmd: "ls toko", dur: 0.4, cwd: "penyerang@toko" }, { at: tK, out: "pesanan_1.txt.terkunci  pesanan_2.txt.terkunci", col: C.merah },
      { at: tK + 0.2, out: "pesanan_3.txt.terkunci", col: C.merah },
      { at: tK + 1.4, cmd: "cat toko/pesanan_1.txt.terkunci", dur: 0.9, cwd: "penyerang@toko" }, { at: tK + 2.6, out: "cGVzYW5hbiAxOiBrb3BpIHN1c3UK", col: C.merah }], l, tt, { label: "AMAN: hanya base64", labelCol: C.kuning });
    [0, 1, 2].forEach(i => L.kardus(ctx, 1340 + i * 170, 560, 0.8, tt, { label: "pesanan_" + (i + 1), kunci: ramp(l, tA + i * 0.3, 0.4) }));
    t(ctx, "snapshot di gudang: tetap 1", 1510, 820, 34, { mono: true, weight: 800, color: C.toska, align: "center", a: ramp(l, tA + 2, 0.5) });
    t(ctx, "isi toko terkunci", 1510, 640, 32, { weight: 800, color: C.merah, align: "center", a: ramp(l, tA + 1, 0.4) });
  };
  S.b6_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.35 });
    const tR = at(b, "restic restore", 2), tU = at(b, "kembali utuh", 5), tC = at(b, "restic check", 8), tE = at(b, "tidak ada error", 11);
    term(ctx, [{ at: tR, cmd: "restic restore latest --target pulih", dur: 1.4 }, { at: tR + 1.8, out: "restoring snapshot 80d395e8 ... to pulih" },
      { at: tR + 2.1, out: "Summary: Restored 4 files/dirs (63 B) in 0:00", col: C.hijau },
      { at: tU, cmd: "cat pulih/toko/pesanan_1.txt", dur: 0.8 }, { at: tU + 1.0, out: "pesanan 1: kopi susu", col: C.hijau, tebal: true },
      { at: tC, cmd: "restic check", dur: 0.6 }, { at: tC + 0.8, out: "check snapshots, trees and blobs" }, { at: tE - 0.2, out: "no errors were found", col: C.hijau, tebal: true, hl: C.hijau }], l, tt);
    [0, 1, 2].forEach(i => L.kardus(ctx, 1340 + i * 170, 560, 0.8, tt, { label: "pesanan_" + (i + 1), centang: ramp(l, tU + i * 0.25, 0.4), glow: l > tU ? C.hijau : null }));
    t(ctx, "pulih dari gudang", 1510, 640, 32, { weight: 800, color: C.hijau, align: "center", a: ramp(l, tU, 0.4) });
    const p = L19.pop(l, tE + 1.2); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(1510, 760); ctx.scale(lerp(1.4, 1, p.sp), lerp(1.4, 1, p.sp));
      t(ctx, "0", 0, 40, 170, { weight: 900, color: C.hijau, align: "center" }); t(ctx, "error", 0, 100, 36, { weight: 800, color: C.hijau, align: "center" }); ctx.restore(); }
  };
  S.b6_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { rak: false, gelap: 0.2 });
    const tS = at(b, "syarat penting", 1), tM = at(b, "mesin lain", 3.5), tAk = at(b, "akun yang berbeda", 5), tH = at(b, "backup lama dihapus", 7.5), tP = at(b, "Kalau penyerang", 12), tO = at(b, "object lock", 22);
    L.judul(ctx, "Satu syarat penting", l, tS, { y: 210, size: 60 });
    // dua mesin
    L.kartu(ctx, 130, 280, 700, 400, C.krem2, l, tM - 0.5, (x, y) => { t(ctx, "MESIN TOKO", x + 40, y + 60, 30, { mono: true, weight: 700, color: C.krem2 });
      L.server(ctx, x + 350, y + 350, 0.72, tt, { label: "akun: toko" }); });
    L.kartu(ctx, 1090, 280, 700, 400, C.toska, l, tM, (x, y) => { t(ctx, "MESIN GUDANG", x + 40, y + 60, 30, { mono: true, weight: 700, color: C.toska });
      L.gudang(ctx, x + 350, y + 320, 0.68, tt, { panah: false, label: l > tAk ? "akun: admin-gudang" : "", labelCol: C.toska }); });
    L.panah(ctx, 850, 490, 1070, 490, C.toska, ramp(l, tM + 0.5, 0.6), { lw: 6 }); t(ctx, "hanya tambah", 960, 460, 26, { weight: 700, color: C.toska, align: "center", a: ramp(l, tM + 0.8, 0.4) });
    t(ctx, "hapus backup lama: hanya dari mesin gudang", 1440, 730, 30, { weight: 700, color: C.krem, align: "center", fit: 680, a: ramp(l, tH, 0.4) });
    const pk = ramp(l, tP, 0.5); if (pk > 0 && l < tO - 1) { ctx.save(); ctx.globalAlpha *= pk; ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.strokeRect(1080, 270, 720, 420);
      t(ctx, "mesin gudang ditembus = folder data bisa dihapus", 1440, 810, 32, { weight: 800, color: C.merah, align: "center", fit: 700 }); ctx.restore(); }
    L.kartu(ctx, 130, 760, 1660, 120, C.kuning, l, tO - 1, (x, y) => t(ctx, "Di cloud: cari fitur object lock / penyimpanan immutable", x + 40, y + 78, 44, { weight: 800, color: C.krem, fit: 1580 }));
  };
  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
