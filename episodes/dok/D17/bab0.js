/* D17 bab 0 — Kait: tiga terminal menjalankan laravel new --php/--rust/--go, tanda tanya, peta 8 bab. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d17, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  const TIGA = [["catatan-php", "--php", "PHP 8.5"], ["catatan-rust", "--rust", "RUST 1.100"], ["catatan-go", "--go", "GO 1.27"]];
  function tigaTerm(ctx, l, t, o = {}) {
    TIGA.forEach(([nama, f, lab], i) => { const k = L.KOL[i], x = k.x + 6, y = 230;
      const items = L.jadwal([{ cmd: `laravel new ${nama} ${f}`, at: 0.3 + i * 0.35, cps: 14, tunggu: 0.4 },
        { out: i === 1 ? ["Starter app downloaded", "npm dependencies installed", "Compiling tokio v1", "Compiling axum v0.8", "Compiling laravel-rust v0.2.0", "Compiling catatan-rust v0.1.0"] : i === 2 ? ["Starter app downloaded", "npm dependencies installed", "go: downloading go.laravel.com v0.2.0", "go: downloading modernc.org/sqlite", "go build ./..."] : ["Starter app downloaded", "composer install", "npm dependencies installed", "Laravel Boost installed", "Database migrated"], per: 0.9 }]);
      L.term(ctx, x, y, L.KOLW - 12, 520, items, Math.min(l, o.henti != null ? o.henti : 1e9), t, { size: 24, cwd: "C:\\", judul: "PowerShell", promptAkhir: false, label: lab, labelCol: k.c });
      L.balok(ctx, x + (L.KOLW - 12) / 2, 860, 60, 60, 26, k.w, { a: 0.9 }); });
  }
  // rekaman layar asli laravel new (OBS laptop uji): PHP, Rust, Go berdampingan
  const OBS = [["php", 1.8, 0.0], ["rust", 1.25, 0.0], ["go", 1.0, 0.0]];
  function tigaObs(ctx, l, t, o = {}) {
    OBS.forEach(([k, sp, d0], i) => { const kk = L.KOL[i], x = kk.x + 4, ll = Math.min(l, o.henti != null ? o.henti : 1e9);
      const r = L.obs(ctx, k, x, 250, L.KOLW - 20, d0 + Math.max(0, ll - 0.2 - i * 0.15) * sp, { col: kk.c, label: kk.n, judul: "laravel new", a: ramp(l, i * 0.15, 0.4) });
      L.balok(ctx, x + (L.KOLW - 20) / 2, 880, 60, 60, 26, kk.w, { a: 0.9 }); });
  }
  S.b0_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    tigaObs(ctx, l, t);
    const tSatu = D.at(b, "hanya satu");
    if (l > tSatu) { const u = ramp(l, tSatu, 0.4); ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = C.balokP; ctx.lineWidth = 6; ctx.strokeRect(L.KOL[0].x - 8, 236, L.KOLW - 4, 446); ctx.restore();
      L.lencana(ctx, "PHP?", L.KOL[0].x + L.KOLW / 2, 170, C.balokP, l, tSatu, { size: 40 }); }
  };
  S.b0_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    tigaObs(ctx, l + 8, t, { henti: 8 });
    ctx.fillStyle = "rgba(10,10,9," + (0.55 * ramp(l, 0.2, 0.6)) + ")"; ctx.fillRect(0, 0, 1920, 1080);
    const tApa = D.at(b, "apa saja");
    L.angkaBesar(ctx, "?", 960, 600, 360, C.merah, l, tApa - 0.2, { mono: false });
    const u = ramp(l, 0.6, 0.5); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; L.t(ctx, "API dengan Laravel Rust atau Laravel Go", 960, 220, 56, { weight: 800, color: C.inkG, align: "center" }); ctx.restore(); }
  };
  const BAB = ["Tiga mesin", "Instalasi", "Struktur & config", "Migration & model", "Route & validasi", "Coba dengan curl", "Ukur sendiri", "Deploy & memilih"];
  S.b0_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t, { gy: 700 });
    const tIns = D.at(b, "instalasi"), tSet = D.at(b, "Setelah menonton");
    L.judul(ctx, "Satu API catatan, tiga versi Laravel", l, 0.1, { y: 200, size: 64, kecil: "// peta video" });
    BAB.forEach((s, i) => { const col = i % 4, row = Math.floor(i / 4), x = 200 + col * 410, y = 330 + row * 250, u = ramp(l, 0.6 + i * 0.35, 0.5); if (u <= 0) return;
      ctx.save(); ctx.globalAlpha *= u; L.balok(ctx, x + 40, y + 140, 50, 50, 20 + 40 * eout(u), i % 2 ? "zaitun" : "merah", { glow: 14 });
      L.t(ctx, "BAB " + (i + 1), x + 110, y + 60, 30, { mono: true, weight: 700, color: C.merah, ls: 2 });
      L.t(ctx, s, x + 110, y + 110, 40, { weight: 700, color: C.inkG, fit: 280 }); ctx.restore(); });
    const u = ramp(l, tSet - 0.2, 0.6); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = C.hitam2; ctx.fillRect(200, 760, 1520, 90); ctx.strokeStyle = C.merah; ctx.lineWidth = 3; ctx.strokeRect(200, 760, 1520, 90);
      L.t(ctx, "Setelah menonton: kamu bisa membuat API kecil di ketiga versi Laravel", 960, 818, 38, { weight: 700, color: C.inkG, align: "center", fit: 1460 }); ctx.restore(); }
  };
  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
