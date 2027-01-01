/* D39 bab 5 — Memeriksa laptop sendiri: README pemeriksa, baca kode dulu, tiga folder OS, satu perintah, empat status,
   log bergiliran, perbarui aplikasi. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d39, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  const STATUS = [["Tidak ada tanda", "tidak ada file atau log"], ["Dimulai", "umber-finch.json"], ["Aktif", "log: worker forked · umber-finch-2.json"], ["Berjalan", "umber-finch-3.json"]];
  function status(ctx, l, aktif, t0s) {
    STATUS.forEach(([j, k], i) => { const x = 200 + (i % 2) * 780, y = 250 + Math.floor(i / 2) * 270, on = aktif.includes(i), t0 = t0s[i];
      L.catatan(ctx, x, y, 720, 220, l, t0, (xx, yy, w) => { t(ctx, "STATUS " + (i + 1), 30, 56, 24, { mono: true, weight: 800, color: on ? C.ungu : C.pensil2, ls: 2 });
        t(ctx, j, 30, 122, 52, { weight: 900, color: on ? C.pensil : C.pensil2 }); t(ctx, k, 30, 180, 28, { mono: true, weight: 600, color: on ? C.umber2 : C.pensil2, fit: w - 60 }); },
        { a: on || !aktif.length ? 1 : 0.5, aksen: on ? C.ungu : null, selotip: on, rot: ((i * 31) % 5 - 2) * 0.006 }); });
  }
  S.b5_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "praktik", 2);
    L.kepala(ctx, "Praktik: memeriksa laptop sendiri", l, tP - 0.3);
    L.laptop(ctx, 820, 560, 0.9, { a: ramp(l, tP, 0.5), layar: (x, y, w, h) => { ctx.fillStyle = "#EFEAE0"; ctx.fillRect(x, y, w, h); } });
    L.finch(ctx, 1080, 520, 0.8, tt, { arah: -1, kaca: true, a: ramp(l, tP + 0.5, 0.5) });
  };
  S.b5_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tS = at(b, "sumber terbuka", 3), tB = at(b, "hanya membaca file", 7), tJ = at(b, "tidak memakai jaringan", 9);
    L.jendela(ctx, 260, 220, 1000, 560, "README.md · Umber-Finch-check");
    t(ctx, "umber_finch_check.py", 310, 340, 48, { mono: true, weight: 800, color: C.tinta || C.pensil });
    t(ctx, "Skrip Python sumber terbuka", 310, 400, 32, { weight: 600, color: C.pensil2, a: ramp(l, tS, 0.4) });
    [[tB, "✓ hanya membaca file (read-only)"], [tJ, "✓ tidak memakai jaringan"]].forEach(([t0, s], i) => { const u = ramp(l, t0, 0.4); if (u <= 0) return;
      ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = D.hexA("#3F8F5A", 0.14); ctx.fillRect(300, 470 + i * 100, 900, 74); ctx.restore();
      t(ctx, s, 330, 520 + i * 100, 36, { weight: 800, color: "#2F6E45", a: u }); });
    L.label(ctx, 1480, 420, 1.0, ["MENURUT", "README-nya"], { a: ramp(l, tB, 0.4), w: 300, h: 120, size: 38 });
  };
  S.b5_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "membaca kodenya", 4), tF = at(b, "membuka file", 7), tD = at(b, "mengirim data", 9.5);
    const cari = l > tD + 1.2 ? { s: "socket", hasil: "0 hasil" } : l > tD ? { s: "http", hasil: "0 hasil" } : null;
    L.editor(ctx, 220, 220, 1180, 580, "skrip_dari_internet.py", [
      { s: "import os, json" }, { s: "from pathlib import Path" }, { s: "" },
      { s: "def baca_folder(folder):", hl: l > tF ? "#E3B341" : null }, { s: "    for f in Path(folder).glob('*.json'):", hl: l > tF ? "#E3B341" : null },
      { s: "        with open(f) as isi:", hl: l > tF ? "#E3B341" : null }, { s: "            print(f.name)" }, { s: "" },
      { s: "# kirim? cari: http, socket, requests", col: "#8B949E" } ], l, { size: 30, a: ramp(l, 0.3, 0.4), cari });
    L.label(ctx, 1600, 330, 0.9, ["CONTOH", "cara membaca kode"], { w: 330, h: 120, size: 34, tali: false, rot: 0.04, a: ramp(l, tK, 0.4) });
    if (l > tD) L.catatan(ctx, 1440, 520, 380, 200, l, tD, (x, y, w) => { t(ctx, "Cari kata:", 26, 60, 28, { weight: 700, color: C.pensil2 }); t(ctx, "http, socket,", 26, 110, 32, { mono: true, weight: 800, color: C.pensil }); t(ctx, "requests", 26, 156, 32, { mono: true, weight: 800, color: C.pensil }); }, { selotip: false });
  };
  S.b5_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const ts = [at(b, "macOS", 3), at(b, "Windows", 5.5), at(b, "Linux", 8)];
    L.kepala(ctx, "Folder data Claude Desktop", l, 0.1);
    [["macOS", "~/Library/Application Support/Claude"], ["Windows", "%APPDATA%\\Claude"], ["Linux", "~/.config/Claude"]].forEach(([os, p], i) => {
      L.catatan(ctx, 230, 290 + i * 170, 1300, 140, l, ts[i], (x, y, w) => { ctx.fillStyle = "#E3B341"; ctx.fillRect(34, 50, 64, 46); ctx.fillRect(34, 40, 30, 12);
        t(ctx, os, 130, 70, 32, { weight: 900, color: C.ungu }); t(ctx, p, 130, 116, 34, { mono: true, weight: 700, color: C.pensil, fit: w - 170 }); }, { selotip: false, rot: (i - 1) * 0.008 }); });
  };
  S.b5_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tC = at(b, "python3", 3), tW = at(b, "Windows", 6);
    L.terminal(ctx, 200, 230, 1240, 380, [{ at: tC - 0.3, cmd: "python3 umber_finch_check.py", dur: 1.4 }], l, tt, { cwd: "~", size: 40, promptAkhir: false });
    L.catatan(ctx, 300, 650, 900, 130, l, tW, (x, y, w) => { t(ctx, "Windows:", 30, 82, 36, { weight: 900, color: C.ungu }); t(ctx, "py umber_finch_check.py", 220, 82, 36, { mono: true, weight: 800, color: C.pensil, fit: w - 250 }); }, { rot: -0.01 });
    L.finch(ctx, 1640, 640, 0.8, tt, { arah: -1, a: ramp(l, tC, 0.5) });
  };
  S.b5_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tE = at(b, "empat status", 3), tD = at(b, "Dimulai", 4.5), tI = at(b, "meminta izin", 9), tS = at(b, "sebelum data", 12.7);
    status(ctx, l, l > tD ? [1] : [], [tE, tE + 0.2, tE + 0.4, tE + 0.6]);
    if (l > tI) L.label(ctx, 560, 820 - 30, 0.85, ["DIBUAT SAAT", "aplikasi meminta izin"], { a: ramp(l, tI, 0.4), w: 400, h: 120, size: 34, tali: false, rot: 0.03 });
    if (l > tS) L.label(ctx, 1260, 820 - 30, 0.85, ["SEBELUM", "data dikumpulkan"], { a: ramp(l, tS, 0.4), w: 360, h: 120, size: 34, tali: false, rot: -0.03 });
  };
  S.b5_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "Aktif", 1), tB = at(b, "Berjalan", 6), tL = at(b, "log mencatat", 2.1), tS = at(b, "setelah server", 8.3);
    status(ctx, l, l > tB ? [3] : [2], [null, null, null, null]);
    if (l > tL) L.label(ctx, 560, 820 - 30, 0.85, ["LOG", "[umber-finch] worker forked"], { a: ramp(l, tL, 0.4), w: 470, h: 120, size: 30, tali: false, rot: 0.03 });
    if (l > tS) L.label(ctx, 1260, 820 - 30, 0.85, ["SETELAH", "server menerima laporan"], { a: ramp(l, tS, 0.4), w: 420, h: 120, size: 34, tali: false, rot: -0.03 });
  };
  S.b5_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tT = at(b, "tidak adanya file", 1.5), tG = at(b, "secara bergiliran", 4.5);
    // tumpukan log yang bergiliran: yang lama keluar dari kanan
    for (let i = 0; i < 5; i++) { const k = l > tG ? ((l - tG) * 0.6 + i * 0.2) % 1 : i * 0.2, x = 400 + k * 900, a = k > 0.8 ? (1 - k) * 5 : 1;
      L.catatan(ctx, x, 360 + (i % 2) * 30, 220, 280, l, null, (xx, yy, w) => { t(ctx, "main" + (i ? "." + i : "") + ".log", 20, 50, 24, { mono: true, weight: 800, color: C.pensil }); for (let j = 0; j < 6; j++) { ctx.fillStyle = "rgba(60,48,38,0.25)"; ctx.fillRect(20, 80 + j * 30, 160 - (j * 23) % 70, 8); } }, { selotip: false, a: a * ramp(l, 0.2, 0.4), rot: (i - 2) * 0.03 }); }
    const u = ramp(l, tT, 0.5); if (u > 0) { L.catatan(ctx, 420, 720, 1080, 110, l, tT, (x, y, w) => t(ctx, "tidak ada file  ≠  bukti aman", w / 2, 74, 48, { weight: 900, align: "center", color: C.ungu }), { rot: -0.01 }); }
  };
  S.b5_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "memperbarui aplikasi", 4), tV = at(b, "20.3155.2", 8), tL = at(b, "Linux", 11.5);
    L.kepala(ctx, "Langkah terpenting: perbarui aplikasi", l, tP - 0.4);
    const u = ramp(l, tP, 0.5); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; ctx.translate(460, 520); ctx.rotate(tt * 1.4); ctx.strokeStyle = C.umber2; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, 0, 110, 0.3, Math.PI * 1.7); ctx.stroke(); ctx.fillStyle = C.umber2; ctx.beginPath(); ctx.moveTo(110, -66); ctx.lineTo(144, 12); ctx.lineTo(66, 0); ctx.closePath(); ctx.fill(); ctx.restore(); }
    L.label(ctx, 960, 430, 1.1, ["VERSI AMAN", "20.3155.2 ke atas"], { a: ramp(l, tV, 0.4), w: 420, h: 130, size: 40 });
    L.terminal(ctx, 760, 560, 900, 240, [{ at: tL, cmd: "sudo apt update", dur: 0.8 }, { at: tL + 1.2, cmd: "sudo apt upgrade", dur: 0.8 }], l, tt, { cwd: "~", size: 34, judul: "Terminal (Linux)", a: ramp(l, tL - 0.3, 0.4), promptAkhir: false });
  };
  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
