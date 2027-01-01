/* D39 bab 6 — Cara memeriksa aplikasi desktop apa pun: empat langkah (folder data, log, port + proses, izin),
   laptop sekolah/kantor, daftar periksa PDF. Aplikasi contoh generik "Aplikasi Contoh". */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d39, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  const LANGKAH = ["Folder data", "Log", "Port & proses", "Izin aplikasi"];
  function jejak(ctx, l, aktif, t0) { LANGKAH.forEach((s, i) => { const x = 240 + i * 380, on = i === aktif; L.label(ctx, x, 830 - 20, 0.9, [(i + 1) + ". " + s], { w: 330, h: 70, size: 32, tali: false, a: (on ? 1 : 0.45) * ramp(l, t0 == null ? 0 : t0, 0.4), warna: on ? C.label : "#EFE6D2", rot: (i % 2 ? 1 : -1) * 0.02 }); }); }
  S.b6_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "aplikasi apa pun", 5);
    L.kepala(ctx, "Memeriksa aplikasi desktop apa pun", l, 0.2);
    L.finch(ctx, 960, 470, 1.2, tt, { kaca: true, a: ramp(l, 0.4, 0.5) });
    LANGKAH.forEach((s, i) => L.label(ctx, 240 + i * 380, 810, 0.9, [(i + 1) + ". " + s], { w: 330, h: 70, size: 32, tali: false, a: ramp(l, tA + i * 0.3, 0.3), rot: (i % 2 ? 1 : -1) * 0.02 }));
  };
  S.b6_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tF = at(b, "folder data aplikasi", 2.5), tP = at(b, "pengaturan", 6);
    L.explorer(ctx, 260, 210, 1100, 520, "AppData > Aplikasi Contoh", [
      { nama: "config.json", ket: "pengaturan", ikon: "file", at: tP }, { nama: "Cache", ket: "cache", ikon: "folder", at: tP + 0.4 },
      { nama: "logs", ket: "log", ikon: "folder", at: tP + 0.8, hl: "#8A5A36" }, { nama: "Local Storage", ket: "", ikon: "folder", at: tP + 1.2 } ], l, { size: 32, a: ramp(l, tF - 0.4, 0.4), judul: "Folder data aplikasi" });
    jejak(ctx, l, 0);
  };
  S.b6_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tW = at(b, "worker", 4), tR = at(b, "report", 5), tN = at(b, "terdengar asing", 7.5);
    L.editor(ctx, 200, 200, 1300, 560, "logs/main.log · Aplikasi Contoh", [
      { s: "[info] app ready, version 3.4.1" }, { s: "[info] window created" },
      { s: "[info] worker forked: modul-asing", hl: l > tW ? "#E3B341" : null }, { s: "[info] sync settings ok" },
      { s: "[info] report sent (2.1 KB)", hl: l > tR ? "#E3B341" : null }, { s: "[warn] update check delayed" },
      { s: "[info] plugin loaded: ???", hl: l > tN ? "#C97B63" : null } ], l, { size: 32 });
    L.label(ctx, 1600, 360, 0.85, ["CONTOH LOG", "(ilustrasi)"], { w: 300, h: 120, size: 34, tali: false, rot: 0.04 });
    jejak(ctx, l, 1);
  };
  S.b6_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tWn = at(b, "netstat", 4), tLx = at(b, "ss", 6.5), tMc = at(b, "lsof", 8.5);
    [[tWn, "Windows", "netstat -ano", ["TCP 127.0.0.1:7890  LISTENING  4120"]], [tLx, "Linux", "ss -tlnp", ["LISTEN 127.0.0.1:7890  users:((\"app\"))"]], [tMc, "macOS", "lsof -i -P", ["app 4120  TCP localhost:7890 (LISTEN)"]]].forEach(([t0, os, cmd, out], i) => {
      L.terminal(ctx, 140 + i * 560, 250, 520, 400, [{ at: t0, cmd, dur: 0.8 }, { at: t0 + 1, out: out[0], col: "#E3B341" }], l, tt, { cwd: os === "Windows" ? "C:\\" : "~", size: 22, judul: "Terminal · " + os, a: ramp(l, 0.3 + i * 0.3, 0.4), promptAkhir: false }); });
    jejak(ctx, l, 2);
  };
  S.b6_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tC = at(b, "cocokkan", 6.5);
    L.kepala(ctx, "Cocokkan port dengan nama prosesnya", l, 0.1);
    L.catatan(ctx, 240, 320, 420, 220, l, 0.4, (x, y, w) => { t(ctx, "PORT", 30, 60, 26, { mono: true, weight: 800, color: C.ungu, ls: 2 }); t(ctx, "7890", 30, 160, 96, { mono: true, weight: 900, color: C.pensil }); }, { rot: -0.02 });
    L.panah(ctx, 690, 430, 1040, 430, C.umber2, ramp(l, tC, 0.5), { lw: 8 });
    if (l > tC) L.catatan(ctx, 1080, 300, 640, 260, l, tC + 0.4, (x, y, w) => { t(ctx, "PID 4120", 30, 60, 26, { mono: true, weight: 800, color: C.ungu, ls: 2 }); t(ctx, "aplikasi-lain.exe", 30, 140, 50, { mono: true, weight: 900, color: C.pensil, fit: w - 60 }); t(ctx, "bukan yang kita sangka", 30, 210, 32, { weight: 700, color: C.umber2 }); }, { rot: 0.015 });
    t(ctx, "Windows: kolom PID di netstat, lalu cari PID itu di Task Manager", 960, 680, 30, { weight: 700, align: "center", color: C.pensil2, a: ramp(l, tC + 1.2, 0.5), fit: 1500 });
    jejak(ctx, l, 2);
  };
  S.b6_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tZ = at(b, "izin aplikasi", 3), ts = [at(b, "layar", 7), at(b, "mikrofon", 8), at(b, "aksesibilitas", 9), at(b, "pemantauan input", 10.5)];
    L.jendela(ctx, 420, 200, 1080, 560, "Pengaturan > Privasi & Keamanan");
    ["Rekam layar", "Mikrofon", "Aksesibilitas", "Pemantauan input"].forEach((s, i) => { const y = 310 + i * 110, u = ramp(l, ts[i], 0.3), on = (i === 2 || i === 3);
      t(ctx, s, 480, y + 12, 38, { weight: 800, color: C.pensil, a: ramp(l, tZ, 0.4) });
      t(ctx, "Aplikasi Contoh", 900, y + 12, 28, { weight: 600, color: C.pensil2, a: ramp(l, tZ, 0.4) });
      ctx.save(); ctx.globalAlpha *= ramp(l, tZ, 0.4); ctx.fillStyle = on ? "#3F8F5A" : "#B8BCC2"; ctx.beginPath(); ctx.roundRect(1330, y - 22, 110, 54, 27); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(on ? 1413 : 1357, y + 5, 22, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      if (u > 0) { ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = C.ungu; ctx.lineWidth = 5; ctx.strokeRect(460, y - 40, 1010, 84); ctx.restore(); } });
    t(ctx, "Perlukah aplikasi ini izin tersebut?", 960, 830 - 40, 34, { weight: 800, align: "center", color: C.ungu, a: ramp(l, ts[3] + 0.8, 0.4) });
  };
  S.b6_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "milik sekolah", 2.5), tT = at(b, "pengelola TI", 5), tR = at(b, "resmi", 9);
    L.laptop(ctx, 760, 520, 0.95, { a: 1, layar: (x, y, w, h) => { ctx.fillStyle = "#EFEAE0"; ctx.fillRect(x, y, w, h); } });
    // stiker inventaris di bezel bawah
    const u = ramp(l, tS, 0.4); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; ctx.translate(760, 600); ctx.rotate(-0.04); ctx.fillStyle = "#FFFFFF"; ctx.fillRect(-150, -36, 300, 72); ctx.strokeStyle = C.ungu; ctx.lineWidth = 3; ctx.strokeRect(-150, -36, 300, 72);
      t(ctx, "INVENTARIS SEKOLAH", 0, -4, 24, { mono: true, weight: 800, align: "center", color: C.ungu }); t(ctx, "No. 07/LAB/2026", 0, 24, 20, { mono: true, weight: 600, align: "center", color: C.pensil2 }); ctx.restore(); }
    L.catatan(ctx, 1260, 300, 480, 220, l, tT, (x, y, w) => { t(ctx, "Ikuti aturan", 30, 80, 40, { weight: 900, color: C.pensil }); t(ctx, "pengelola TI", 30, 136, 40, { weight: 900, color: C.ungu }); }, { rot: 0.02 });
    L.label(ctx, 1500, 650, 0.85, ["ALAT PEMANTAU", "bisa resmi"], { a: ramp(l, tR, 0.4), w: 330, h: 120, size: 34, tali: false, rot: -0.04 });
  };
  S.b6_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "daftar periksa", 3), tU = at(b, "diunduh gratis", 6);
    ctx.save(); ctx.globalAlpha *= ramp(l, tP - 0.3, 0.4); ctx.translate(820, 500); ctx.rotate(-0.03); L.bayang(ctx, -300, -330, 600, 660, 0.35); ctx.fillStyle = "#FFFFFF"; ctx.fillRect(-300, -330, 600, 660);
    t(ctx, "Cara memeriksa aplikasi AI", -260, -260, 34, { weight: 900, color: C.pensil, fit: 520 }); t(ctx, "di laptopmu", -260, -218, 34, { weight: 900, color: C.pensil });
    ["Kenali folder data", "Baca log", "Periksa port + proses", "Cek izin aplikasi", "Perbarui aplikasi", "Laptop sekolah: tanya TI"].forEach((s, i) => { ctx.strokeStyle = C.pensil; ctx.lineWidth = 3; ctx.strokeRect(-260, -150 + i * 70, 34, 34);
      if (l > tP + 0.4 + i * 0.25) { ctx.strokeStyle = "#3F8F5A"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-254, -132 + i * 70); ctx.lineTo(-242, -120 + i * 70); ctx.lineTo(-220, -148 + i * 70); ctx.stroke(); }
      t(ctx, s, -206, -122 + i * 70, 30, { weight: 700, color: C.pensil, fit: 440 }); });
    t(ctx, "PDF · 1 halaman", -260, 300, 24, { mono: true, weight: 700, color: C.pensil2 }); ctx.restore();
    L.stempel(ctx, "GRATIS", 1380, 380, l, tU, { size: 70 });
    L.label(ctx, 1380, 620, 0.95, ["LINK DI", "DESKRIPSI"], { a: ramp(l, tU + 0.4, 0.4), w: 300, h: 120, size: 40 });
  };
  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
