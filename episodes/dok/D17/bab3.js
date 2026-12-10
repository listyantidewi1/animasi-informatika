/* D17 bab 3 — Struktur folder, .env, pindah ke SQLite, percobaan salah ketik (isi berkas dari cabang bab-2/bab-3, keluaran dari uji/04_*.log dan 05_*.log). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d17, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {}, F = () => K.d17data;
  // ---------- pohon folder (disederhanakan dari git ls-tree cabang bab-3) ----------
  const POHON = [
    ["catatan-php/", [["app/", 0, "app"], ["Http/", 1, "http"], ["Models/", 1, "models"], ["bootstrap/", 0], ["config/", 0, "config"], ["database/", 0, "database"], ["migrations/", 1, "migrations"],
      ["public/", 0, "public"], ["index.php", 1, "index"], ["resources/", 0, "resources"], ["routes/", 0, "routes"], ["storage/", 0, "storage"], ["tests/", 0], [".env", 0, "env"], ["composer.json", 0, "deps"]]],
    ["catatan-rust/", [["database/", 0, "database"], ["migrations/", 1, "migrations"], ["public/", 0, "public"], ["resources/", 0, "resources"], ["src/", 0, "src"], ["config/", 1, "config"],
      ["http/handlers/", 1, "handlers"], ["models/", 1, "models"], ["routes/", 1, "routes"], ["main.rs", 1, "main"], ["storage/", 0, "storage"], ["tests/", 0], [".env", 0, "env"], ["Cargo.toml", 0, "deps"]]],
    ["catatan-go/", [["bootstrap/", 0], ["database/", 0, "database"], ["migrations/", 1, "migrations"], ["handlers/", 0, "handlers"], ["models/", 0, "models"], ["public/", 0, "public"],
      ["resources/", 0, "resources"], ["routes/", 0, "routes"], ["storage/", 0, "storage"], ["tests/", 0], [".env", 0, "env"], ["go.mod", 0, "deps"], ["main.go", 0, "main"]]]];
  const SAMA = { database: 1, migrations: 1, public: 1, resources: 1, storage: 1 };
  // fokus: indeks kolom yang terang (-1 = semua); sorot(i, key) -> {col, a}
  function tigaPohon(ctx, l, fokus, sorot, o = {}) {
    POHON.forEach(([akar, items], i) => { const k = L.KOL[i];
      L.pohon(ctx, k.x + 6, o.y || 170, L.KOLW - 24, items, { judul: akar, col: k.c, size: o.size || 26, a: ramp(l, (o.t0 || 0.2) + i * 0.25, 0.5), redup: fokus >= 0 && fokus !== i ? 1 : 0,
        sorot: (key) => sorot && sorot(i, key) }); });
  }
  S.b3_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tS = D.at(b, "database migrations");
    tigaPohon(ctx, l, -1, (i, key) => SAMA[key] ? { col: C.balokP, a: ramp(l, tS - 0.2 + i * 0.15, 0.5) } : null);
    L.lencana(ctx, "familiar", 1700, 140, C.balokP, l, D.at(b, "familiar"), { size: 36, rot: -0.04 });
  };
  const sorotUrut = (l, daftar) => (i, key) => { for (const [ii, kk, t0, col] of daftar) if (ii === i && kk === key) return { col, a: ramp(l, t0, 0.4) }; return null; };
  S.b3_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    tigaPohon(ctx, 99, 0, sorotUrut(l, [[0, "app", D.at(b, "folder app"), C.balokP], [0, "routes", D.at(b, "route ada"), C.balokP], [0, "config", D.at(b, "pengaturan"), C.balokP]]));
  };
  S.b3_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tSrc = D.at(b, "folder src");
    tigaPohon(ctx, 99, 1, sorotUrut(l, [[1, "src", tSrc, C.merah], [1, "routes", D.at(b, "src routes"), C.merah], [1, "models", D.at(b, "src models"), C.merah],
      [1, "handlers", D.at(b, "http handlers"), C.merah], [1, "config", D.at(b, "src config"), C.merah], [1, "deps", D.at(b, "Cargo toml"), C.kuning]]));
  };
  S.b3_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    tigaPohon(ctx, 99, 2, sorotUrut(l, [[2, "routes", D.at(b, "misalnya routes"), C.zaitun], [2, "models", D.at(b, "models, dan"), C.zaitun], [2, "handlers", D.at(b, "handlers."), C.zaitun],
      [2, "deps", D.at(b, "go mod"), C.kuning]]));
    const tMod = D.at(b, "nama modulnya"); const d = F().go_mod.lines;
    L.panelKode(ctx, 1150, 690, 640, [d[0]], { size: 30, a: ramp(l, tMod - 0.3, 0.4), hl: { 0: ramp(l, tMod, 0.4) }, hlCol: C.zaitun });
  };
  // titik awal: index.php menyala tiap request; main.rs / main.go menyala sekali
  S.b3_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Titik awal aplikasi", l, 0.1, { y: 190, size: 60 });
    const tPHP = D.at(b, "PHP punya"), tR = D.at(b, "Rust punya"), tNyala = D.at(b, "menyalakan aplikasi"), tLayan = D.at(b, "terus melayani");
    const kartu = [["public/index.php", tPHP, C.balokP], ["src/main.rs", tR, C.merah], ["main.go", tR + 1.2, C.zaitun]];
    kartu.forEach(([nama, t0, col], i) => { const k = L.KOL[i], x = k.x + 40, y = 400, w = L.KOLW - 80, a = ramp(l, t0 - 0.3, 0.4); if (a <= 0) return;
      // kubus request datang tiap 1,1 detik
      const per = 1.1, fase = ((l - t0) / per) % 1, n = Math.max(0, Math.floor((l - t0) / per));
      let terang;
      if (i === 0) terang = l > t0 ? Math.max(0, 1 - fase * 2.2) : 0; else terang = ramp(l, tNyala, 0.5);
      ctx.save(); ctx.globalAlpha *= a;
      ctx.fillStyle = C.hitam2; ctx.fillRect(x, y, w, 150); ctx.strokeStyle = col; ctx.lineWidth = 3 + 5 * terang; ctx.strokeRect(x, y, w, 150);
      ctx.fillStyle = D.hexA(col, 0.12 + 0.4 * terang); ctx.fillRect(x, y, w, 150);
      L.t(ctx, nama, x + w / 2, y + 88, 34, { mono: true, weight: 800, color: C.inkG, align: "center", fit: w - 30 });
      // lajur request
      for (let j = 0; j < 4; j++) { const p = ((l - t0) / per - j * 0.25) % 1; if (l < t0 + j * 0.25 * per) continue; const yy = 830 - p * 260;
        ctx.fillStyle = col; ctx.globalAlpha = a * (1 - Math.abs(p - 0.5) * 1.2); ctx.fillRect(x + w / 2 - 14, yy - 14, 28, 28); ctx.globalAlpha = a; }
      if (i === 0) L.t(ctx, "dijalankan ulang tiap request (" + n + "x)", x + w / 2, y - 40, 26, { mono: true, weight: 600, color: C.balokP, align: "center", a: ramp(l, t0 + 1, 0.4) });
      else L.t(ctx, "menyala sekali, terus melayani", x + w / 2, y - 40, 26, { mono: true, weight: 600, color: col, align: "center", a: ramp(l, tLayan - 0.3, 0.4) });
      ctx.restore(); });
  };
  // .env berdampingan (isi asli; Rust/Go masih bawaan PostgreSQL)
  function envMini(i) { const d = F(); const awal = ["APP_NAME=Laravel", "APP_ENV=local", "APP_KEY=", "APP_DEBUG=true", "..."];
    return i === 0 ? awal.concat([d.php_env.lines[22]]) : i === 1 ? awal.concat(d.rust_env0.lines.slice(12, 14)) : awal.concat([d.go_env0.lines[12]]); }
  S.b3_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tKey = D.at(b, "APP KEY"), tDb = D.at(b, "database bawaannya");
    L.KOL.forEach((k, i) => { const ls = envMini(i), hl = { 2: ramp(l, tKey, 0.4) * (1 - ramp(l, tDb, 0.4)), 3: ramp(l, tKey + 0.6, 0.4) * (1 - ramp(l, tDb, 0.4)) };
      for (let j = 5; j < ls.length; j++) hl[j] = ramp(l, tDb, 0.4);
      L.editor(ctx, k.x + 4, 220, L.KOLW - 20, 380, `catatan-${k.n.toLowerCase()}/.env`, ls, l, t, { size: 22, hl, aksen: k.c, a: ramp(l, 0.2 + i * 0.2, 0.4) }); });
    ["SQLite", "PostgreSQL", "PostgreSQL"].forEach((s, i) => L.lencana(ctx, s, L.KOL[i].x + L.KOLW / 2, 690, L.KOL[i].c, l, tDb + 0.4 + i * 0.2, { size: 38 }));
  };
  S.b3_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tKita = D.at(b, "kita pakai SQLite");
    L.judul(ctx, "Database bawaan", l, 0.1, { y: 190, size: 60 });
    L.KOL.forEach((k, i) => { const cx = k.x + L.KOLW / 2, a = ramp(l, 0.3 + i * 0.3, 0.5); if (a <= 0) return;
      L.balok(ctx, cx, 520, 120, 120, 90, k.w, { a });
      L.t(ctx, k.n, cx, 280, 44, { weight: 800, color: C.inkG, align: "center", a });
      const asli = i === 0 ? "SQLite" : "PostgreSQL"; L.t(ctx, asli, cx, 700, 44, { mono: true, weight: 700, color: i === 0 ? C.balokP : C.inkG, align: "center", a });
      if (i > 0) { const u = ramp(l, tKita, 0.4); if (u > 0) { ctx.save(); ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx - 150, 686); ctx.lineTo(cx - 150 + 300 * u, 686); ctx.stroke(); ctx.restore();
        L.t(ctx, "SQLite", cx, 780, 44, { mono: true, weight: 800, color: C.kuning, align: "center", a: ramp(l, tKita + 0.4, 0.4) }); } } });
    L.t(ctx, "tanpa server database: satu berkas saja", 960, 860, 34, { weight: 600, color: C.kuning, align: "center", a: ramp(l, tKita + 1.2, 0.5) });
  };
  // ---------- ganti driver: Rust lewat fitur Cargo ----------
  S.b3_8 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const d = F(), tBuka = D.at(b, "Buka Cargo"), tGanti = D.at(b, "ganti database"), tEnv = D.at(b, "lalu ubah");
    const g1 = L.ganti(d.rust_cargo0.lines, 12, "postgres", "sqlite", (l - tGanti - 1.2) / 0.9);
    L.editor(ctx, 130, 160, 1660, 330, "catatan-rust/Cargo.toml", g1.lines, l, t, { size: 24, lihat: 12, hl: { 12: ramp(l, tGanti - 0.3, 0.4) },
      mark: [{ i: 12, s: "database-postgres", a: ramp(l, tGanti, 0.3) * (1 - ramp(l, tGanti + 1.1, 0.2)) }], kursor: g1.kursor, a: ramp(l, tBuka - 0.4, 0.4) });
    const e0 = d.rust_env0.lines.slice(10, 16), e1 = d.rust_env.lines.slice(10, 16);
    const g2 = L.ganti(e0, 2, "postgres", "sqlite", (l - tEnv - 0.6) / 0.8);
    let g3 = L.ganti(g2.lines, 3, e0[3].slice(13), e1[3].slice(13), (l - tEnv - 1.6) / (e1[3].length / 17));
    L.editor(ctx, 130, 530, 1660, 290, "catatan-rust/.env", g3.lines, l, t, { size: 24, atas: 0, nomor: 10, hl: { 2: ramp(l, tEnv, 0.3), 3: ramp(l, tEnv, 0.3) }, kursor: g3.kursor || g2.kursor, a: ramp(l, tEnv - 0.4, 0.4) });
    if (l < tEnv) L.salin("bab-3", "catatan-rust/Cargo.toml", ramp(l, tBuka, 0.4)); else L.salin("bab-3", "catatan-rust/.env.example", 1);
  };
  S.b3_9 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tHanya = D.at(b, "hanya mengompilasi"), tTidak = D.at(b, "tidak dipakai"), tWaktu = D.at(b, "waktu kompilasi");
    L.judul(ctx, "Fitur Cargo = driver yang ikut dikompilasi", l, 0.1, { y: 190, size: 56 });
    L.balok(ctx, 960, 720, 330, 230, 110, "merah", { a: 1, glow: 20 }); L.t(ctx, "BINARY", 960, 880, 44, { mono: true, weight: 800, color: C.inkG, align: "center" });
    [["postgres", 560], ["mysql", 960], ["sqlite", 1360]].forEach(([n, x], i) => { const masuk = i === 2, u = masuk ? ramp(l, tHanya, 1.0) : 0, buang = masuk ? 0 : ramp(l, tTidak, 0.5);
      const cx = lerp(x, 960, eio(u)), cy = lerp(380, 640, eio(u)); ctx.save(); ctx.globalAlpha *= (1 - 0.75 * buang) * (masuk ? 1 - ramp(l, tHanya + 1.0, 0.3) : 1);
      L.balok(ctx, cx, cy, 90, 90, 60, masuk ? "pasir" : "gelap", { a: 1 }); L.t(ctx, n, cx, cy - 90, 32, { mono: true, weight: 700, color: masuk ? C.kuning : C.inkG, align: "center" });
      if (buang > 0) { ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx - 40, cy - 40); ctx.lineTo(cx + 40, cy + 30); ctx.moveTo(cx + 40, cy - 40); ctx.lineTo(cx - 40, cy + 30); ctx.stroke(); }
      ctx.restore(); });
    L.lencana(ctx, "waktu kompilasi ↓   ukuran ↓", 1540, 760, C.kuning, l, tWaktu, { size: 32 });
  };
  // ---------- ganti driver: Go di kode ----------
  S.b3_10 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const d = F(), tBuka = D.at(b, "Buka bootstrap"), tGanti = D.at(b, "ganti postgres"), tImp = D.at(b, "import-nya"), tEnv = D.at(b, "lalu ubah");
    const g1 = L.ganti(d.go_boot0.lines, 41, "postgres.Driver", "sqlite.Driver", (l - tGanti - 0.6) / 1.0);
    const g2 = L.ganti(g1.lines, 7, "db/postgres", "db/sqlite", (l - tImp - 0.3) / 0.7);
    const keImp = l > tImp - 0.2;
    L.editor(ctx, 130, 160, 1660, 400, "catatan-go/bootstrap/app.go", g2.lines, l, t, { size: 24, lihat: keImp ? 7 : 41, hl: { 41: ramp(l, tGanti - 0.3, 0.4), 7: ramp(l, tImp - 0.3, 0.4) },
      kursor: g2.kursor || g1.kursor, a: ramp(l, tBuka - 0.4, 0.4), aksen: C.zaitun });
    const e0 = d.go_env0.lines.slice(10, 16), e1 = d.go_env.lines.slice(10, 16);
    const g3 = L.ganti(e0, 2, e0[2].slice(13), e1[2].slice(13), (l - tEnv - 0.8) / (e1[2].length / 14));
    L.editor(ctx, 130, 600, 1660, 220, "catatan-go/.env", g3.lines, l, t, { size: 24, atas: 0, nomor: 10, hl: { 2: ramp(l, tEnv, 0.3) }, kursor: g3.kursor, a: ramp(l, tEnv - 0.4, 0.4), aksen: C.zaitun });
    if (l < tEnv) L.salin("bab-3", "catatan-go/bootstrap/app.go", ramp(l, tBuka, 0.4)); else L.salin("bab-3", "catatan-go/.env.example", 1);
  };
  S.b3_11 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tTidy = D.at(b, "go mod tidy"), tMig = D.at(b, "jalankan laravel migrate"), tPHP = D.at(b, "Untuk PHP");
    const MIG = ["Migrating `0001_01_01_000000_create_users_table`...", "Migrating `0001_01_01_000001_create_cache_table`...", "Migrating `0001_01_01_000002_create_jobs_table`...", "3 migrations ran."];
    const items = L.jadwal([{ cmd: "go mod tidy", at: tTidy - 0.2, cps: 10, cwd: "C:\\laravel-tiga-bahasa\\catatan-go", tunggu: 0.5 },
      { out: ["go: downloading modernc.org/sqlite v1.62.0", "go: downloading modernc.org/libc v1.80.1", "go: downloading modernc.org/memory v1.12.1", "go: downloading github.com/dustin/go-humanize v1.1.0"], per: 0.25 },
      { cmd: "cd ..\\catatan-rust; laravel migrate", at: tMig, cps: 14, cwd: "C:\\laravel-tiga-bahasa\\catatan-go", tunggu: 0.6 }, { out: MIG, per: 0.3 }, { out: ["# di laptop uji: 80 detik, karena aplikasi Rust ikut dikompilasi"], col: "#8A8A8A" },
      { cmd: "cd ..\\catatan-go; laravel migrate", cps: 14, cwd: "C:\\laravel-tiga-bahasa\\catatan-rust", tunggu: 0.6 }, { out: MIG, per: 0.3 }]);
    L.term(ctx, 130, 150, 1660, 670, items, l, t, { size: 24, cwd: "C:\\laravel-tiga-bahasa\\catatan-go", promptAkhir: false });
    L.lencana(ctx, "PHP: migrate sudah jalan saat laravel new", 1380, 790, C.balokP, l, tPHP, { size: 30 });
    L.salin("main", "PERINTAH.md", ramp(l, tTidy - 0.3, 0.4));
  };
  // ---------- percobaan: salah ketik nama setelan ----------
  S.b3_12 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Percobaan: salah ketik", l, 0.1, { y: 300, size: 84, kecil: "// sengaja", aksen: C.kuning });
    const u = ramp(l, D.at(b, "salah ketik") + 0.3, 0.5); if (u <= 0) return;
    L.t(ctx, "app.name", 560, 560, 96, { mono: true, weight: 800, color: C.inkG, align: "center", a: u });
    L.t(ctx, "→", 960, 560, 96, { weight: 800, color: C.kuning, align: "center", a: u });
    const v = ramp(l, D.at(b, "salah ketik") + 1.0, 0.5); ctx.save(); ctx.globalAlpha *= v; ctx.font = `800 96px ${L.MONO}`; const w = ctx.measureText("app.nam").width;
    L.t(ctx, "app.nam", 1360, 560, 96, { mono: true, weight: 800, color: C.merah, align: "center" }); ctx.fillStyle = C.merah; ctx.fillRect(1360 + w / 2 + 10, 480, 64, 96); L.t(ctx, "e", 1360 + w / 2 + 42, 560, 96, { mono: true, weight: 800, color: C.hitam, align: "center" }); ctx.restore();
    L.t(ctx, "lalu kita lihat apa yang terjadi di ketiga versi", 960, 720, 40, { weight: 600, color: C.ink2G, align: "center", a: ramp(l, D.at(b, "lalu kita"), 0.5) });
  };
  const sisip = (lines, i, baru) => lines.slice(0, i).concat(baru, lines.slice(i));
  const tagPercobaan = (ctx, l) => L.lencana(ctx, "percobaan, dihapus lagi", 1640, 120, C.kuning, l, 0.2, { size: 26, rot: 0.03 });
  S.b3_13 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const d = F(), baris = "Route::get('/halo', fn () => 'Selamat datang di ' . config('app.nam'));", ls = sisip(d.php_web.lines, 7, ["", baris]);
    const tE = D.at(b, "huruf e"), tNull = D.at(b, "Hasilnya hanya null"), k = { dari: 7, sampai: 9, mulai: 0.6, cps: 18 };
    L.editor(ctx, 130, 150, 1660, 410, "catatan-php/routes/web.php", ls, l, t, { size: 26, ketik: k, lihat: 8, mark: [{ i: 8, s: "app.nam", a: ramp(l, tE - 0.3, 0.3) }], aksen: C.balokP });
    const tB = Math.max(L.ketikSelesai(ls, k) + 0.4, D.at(b, "Tidak ada error") - 0.3);
    L.browser(ctx, 130, 580, 1040, 250, "127.0.0.1:8000/halo", { a: ramp(l, tB, 0.4), isi: (c, x, y) => { L.t(c, "Selamat datang di ", x + 40, y + 80, 40, { weight: 600, color: C.inkT }); const w = L.t(c, "Selamat datang di ", x + 40, y + 80, 40, { weight: 600, color: "rgba(0,0,0,0)" });
      if (l > tNull) { c.strokeStyle = C.merah; c.setLineDash([8, 6]); c.lineWidth = 3; c.strokeRect(x + 40 + w + 6, y + 40, 150, 56); c.setLineDash([]); L.t(c, "null", x + 40 + w + 80, y + 80, 32, { mono: true, weight: 700, color: C.merah, align: "center" }); } } });
    L.lencana(ctx, "HTTP/1.1 200 OK", 1460, 640, L.T.ok, l, tB + 0.4, { size: 34 });
    L.lencana(ctx, "tidak ada error", 1460, 760, C.balokP, l, D.at(b, "Tidak ada error"), { size: 34, rot: -0.03 });
    tagPercobaan(ctx, l);
  };
  const ERR_RUST = ["   Compiling catatan-rust v0.1.0 (C:\\Users\\ASUS\\laravel-tiga-bahasa\\catatan-rust)", "error[E0609]: no field `nam` on type `laravel::config::app::App`", " --> src\\routes\\web.rs:8:87", "  |",
    "8 |     route.get(\"/halo\", async || format!(\"Selamat datang di {}\", laravel::config().app.nam));", "  |                                                                                       ^^^ unknown field", "  |",
    "help: a field with a similar name exists", "8 |     route.get(\"/halo\", async || format!(\"Selamat datang di {}\", laravel::config().app.name));",
    "error: could not compile `catatan-rust` (lib) due to 1 previous error"];
  S.b3_14 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const d = F(), baris = "    route.get(\"/halo\", async || format!(\"Selamat datang di {}\", laravel::config().app.nam));", ls = sisip(d.rust_web.lines, 7, [baris]);
    const k = { dari: 7, sampai: 8, mulai: 0.5, cps: 24 }, tBuild = Math.max(L.ketikSelesai(ls, k) + 0.5, D.at(b, "Salah ketik") - 0.5);
    L.editor(ctx, 130, 150, 1660, 280, "catatan-rust/src/routes/web.rs", ls, l, t, { size: 22, ketik: k, lihat: 7, mark: [{ i: 7, s: "app.nam", a: ramp(l, tBuild + 1.2, 0.3) }] });
    const items = L.jadwal([{ cmd: "cargo build", at: tBuild, cps: 12, tunggu: 0.5, cwd: "C:\\laravel-tiga-bahasa\\catatan-rust" }, { out: ERR_RUST, per: 0.08 }]);
    L.term(ctx, 130, 455, 1660, 385, items, l, t, { size: 19, cwd: "C:\\laravel-tiga-bahasa\\catatan-rust", label: "RUST", labelCol: C.merah, promptAkhir: false,
      sorot: s => /^error\[|\^\^\^/.test(s) ? { col: C.merah } : /^help:/.test(s) ? { col: C.kuning } : null });
    tagPercobaan(ctx, l);
  };
  S.b3_15 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const d = F(), baru = ["    route.Get(\"/halo\", func(r *web.Request) *web.Response {", "        return web.Text(\"Selamat datang di \" + config.From(r).App.Nam)", "    })"], ls = sisip(d.go_web.lines, 14, baru);
    const k = { dari: 14, sampai: 17, mulai: 0.4, cps: 26 }, tBuild = L.ketikSelesai(ls, k) + 0.4;
    L.editor(ctx, 130, 150, 1660, 330, "catatan-go/routes/web.go", ls, l, t, { size: 22, ketik: k, lihat: 15, aksen: C.zaitun, mark: [{ i: 15, s: "App.Nam", a: ramp(l, tBuild + 1.0, 0.3), col: C.merah }] });
    const items = L.jadwal([{ cmd: "go build ./...", at: tBuild, cps: 12, tunggu: 0.5, cwd: "C:\\laravel-tiga-bahasa\\catatan-go" },
      { out: ["# app/routes", "routes\\web.go:16:61: config.From(r).App.Nam undefined (type config.App has no field or method Nam)"], per: 0.15 }]);
    L.term(ctx, 130, 510, 1660, 300, items, l, t, { size: 21, cwd: "C:\\laravel-tiga-bahasa\\catatan-go", label: "GO", labelCol: C.zaitun, promptAkhir: false, sorot: s => /undefined/.test(s) ? { col: C.merah } : null });
    tagPercobaan(ctx, l);
  };
  S.b3_16 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Pikirkan dulu", l, 0.1, { y: 220, size: 72, kecil: "// jeda", aksen: C.kuning });
    [["A", "error saat kompilasi", "aplikasi belum bisa jalan", C.merah], ["B", "aplikasi tetap jalan", "tetapi diam-diam salah", C.balokP]].forEach(([h, s1, s2, col], i) => {
      const x = 260 + i * 720, a = ramp(l, 0.6 + i * 0.5, 0.5); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.hitam2; ctx.fillRect(x, 360, 680, 360); ctx.fillStyle = col; ctx.fillRect(x, 360, 680, 10);
      L.t(ctx, h, x + 50, 480, 80, { weight: 800, color: col }); L.t(ctx, s1, x + 50, 590, 46, { weight: 700, color: C.inkG, fit: 600 }); L.t(ctx, s2, x + 50, 660, 36, { weight: 500, color: C.ink2G, fit: 600 }); ctx.restore(); });
  };
  S.b3_17 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tMahal = D.at(b, "paling mahal"), tCer = D.at(b, "cerewet");
    const isi = [["PHP", "Selamat datang di ", "200 OK, nilai null", C.balokP], ["RUST", "error[E0609]", "no field `nam`", C.merah], ["GO", "App.Nam undefined", "build gagal", C.zaitun]];
    isi.forEach(([n, s1, s2, col], i) => { const k = L.KOL[i], x = k.x + 10, w = L.KOLW - 30, a = ramp(l, 0.3 + i * 0.3, 0.5); ctx.save(); ctx.globalAlpha *= a;
      ctx.fillStyle = L.T.bg; ctx.fillRect(x, 300, w, 300); ctx.strokeStyle = i ? L.T.err : C.balokP; ctx.lineWidth = 3; ctx.strokeRect(x, 300, w, 300);
      L.t(ctx, n, x + 30, 360, 36, { weight: 800, color: col }); L.t(ctx, s1, x + 30, 460, 32, { mono: true, weight: 700, color: i ? L.T.err : C.inkG, fit: w - 60 }); L.t(ctx, s2, x + 30, 520, 26, { mono: true, weight: 500, color: C.ink2G, fit: w - 60 });
      ctx.restore(); });
    L.lencana(ctx, "diam-diam = paling mahal dicari", L.KOL[0].x + L.KOLW / 2 + 70, 700, C.balokP, l, tMahal - 0.3, { size: 30 });
    L.lencana(ctx, "sengaja cerewet", (L.KOL[1].x + L.KOL[2].x + L.KOLW) / 2, 700, C.merah, l, tCer - 0.3, { size: 40, rot: -0.03 });
  };
  // nyalakan aplikasi: perintah dev, lalu sketsa halaman selamat datang di browser
  S.b3_18 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tRG = D.at(b, "Di Rust dan Go"), tPHP = D.at(b, "Di PHP"), tBuka = D.at(b, "Buka alamat");
    const T3 = [["PHP", "catatan-php", "composer run dev", tPHP], ["RUST", "catatan-rust", "laravel dev", tRG], ["GO", "catatan-go", "laravel dev", tRG + 0.8]];
    T3.forEach(([n, f, cmd, t0], i) => { const k = L.KOL[i];
      L.term(ctx, k.x + 4, 160, L.KOLW - 20, 230, L.jadwal([{ cmd, at: t0, cps: 12 }]), l, t, { size: 22, cwd: "...\\" + f, label: n, labelCol: k.c, promptAkhir: false, a: ramp(l, 0.2 + i * 0.2, 0.4) });
      // browser: muncul bergantian setelah "Buka alamat"
      const tb = tBuka + i * 1.6; L.browser(ctx, k.x + 4, 430, L.KOLW - 20, 380, "localhost:8000", { a: ramp(l, tb, 0.5), isi: (c, x, y, w, h) => {
        c.fillStyle = D.hexA(k.c, 0.18); c.fillRect(x + 30, y + 30, w - 60, 60); c.fillStyle = "#E6E4DE"; [0, 1, 2].forEach(j => c.fillRect(x + 30, y + 120 + j * 36, (w - 60) * (0.9 - j * 0.2), 18));
        L.t(c, "halaman selamat datang", x + w / 2, y + h - 40, 22, { mono: true, weight: 600, color: C.ink2T, align: "center" }); } }); });
    L.salin("main", "PERINTAH.md", ramp(l, tRG - 0.3, 0.4));
  };
  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
