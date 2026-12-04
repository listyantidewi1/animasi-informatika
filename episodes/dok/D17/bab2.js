/* D17 bab 2 — Instalasi di Windows 11 asli (keluaran dari log uji laptop, 4 Des 2026). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d17, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  const TX = 130, TY = 250, TW = 1660, TH = 560;   // terminal besar
  const PHPNEW = "Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://php.new/install/windows/8.5'))";
  const perintahLabel = a => L.salin("main", "PERINTAH.md", a);
  S.b2_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tCli = D.at(b, "Laravel CLI"), tPer = D.at(b, "perlengkapannya");
    L.judul(ctx, "Perlengkapan sebelum Laravel CLI", l, 0.1, { y: 200, size: 60 });
    const isi = [["PHP 8.3+", "Composer"], ["Rust 1.99+", "VS Build Tools"], ["Go 1.27+", ""]];
    L.KOL.forEach((k, i) => { const a = ramp(l, tPer - 0.4 + i * 0.3, 0.5); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
      ctx.fillStyle = C.hitam2; ctx.fillRect(k.x + 20, 290, L.KOLW - 40, 360); ctx.fillStyle = k.c; ctx.fillRect(k.x + 20, 290, L.KOLW - 40, 8);
      L.t(ctx, k.n, k.x + 60, 370, 48, { weight: 800, color: C.inkG });
      isi[i].concat(["Node.js + Git"]).filter(Boolean).forEach((s, j) => { ctx.strokeStyle = C.ink2G; ctx.lineWidth = 3; ctx.strokeRect(k.x + 60, 420 + j * 70, 34, 34); L.t(ctx, s, k.x + 115, 448 + j * 70, 36, { weight: 600, color: C.inkG }); });
      ctx.restore(); });
    L.perintah(ctx, 560, 720, 800, "laravel new ...", ramp(l, tCli, 0.8), t, { size: 40, h: 86, a: ramp(l, tCli - 0.2, 0.4) });
  };
  S.b2_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tNew = D.at(b, "php dot new");
    const items = L.jadwal([{ cmd: PHPNEW, at: tNew - 0.5, cps: 60, tunggu: 0.8 }, { out: ["Downloading PHP 8.5 ...", "Downloading Composer ...", "Done."], per: 0.5 },
      { cmd: "php -v", cps: 10 }, { out: ["PHP 8.5.13 (cli) (built: Nov 20 2026 03:20:27) (NTS Visual C++ 2022 x64)", "Built by Beyond Code for php.new"] },
      { cmd: "composer -V", cps: 10 }, { out: ["Composer version 2.8.12 2025-09-19 13:41:59"] }]);
    L.term(ctx, TX, TY - 80, TW, TH + 80, items, l, t, { size: 28, cwd: "C:\\Users\\ASUS", label: "PHP", labelCol: C.balokP });
    perintahLabel(ramp(l, tNew - 0.5, 0.4));
  };
  S.b2_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tUp = D.at(b, "rustup update");
    const items = L.jadwal([{ out: ["# rustup-init.exe dari https://rustup.rs  (toolchain: stable-x86_64-pc-windows-msvc)"], at: 0.4, col: T().dim }, { cmd: "rustup update", at: tUp - 0.3, cps: 10, tunggu: 0.6 },
      { out: ["info: syncing channel updates for stable-x86_64-pc-windows-msvc", "info: latest update on 2026-11-27 for version 1.100.1 (20ddd0171 2026-11-25)", "info: downloading 3 components", "  stable-x86_64-pc-windows-msvc updated - rustc 1.100.1"], per: 0.35 },
      { cmd: "rustc --version", cps: 10 }, { out: ["rustc 1.100.1 (20ddd0171 2026-11-25)"] }]);
    L.term(ctx, TX, TY - 80, TW, TH + 80, items, l, t, { size: 28, cwd: "C:\\Users\\ASUS", label: "RUST", labelCol: C.merah });
    perintahLabel(ramp(l, 0.4, 0.4));
  };
  const T = () => L.T;
  S.b2_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tVS = D.at(b, "Visual Studio"), tBesar = D.at(b, "cukup besar");
    L.judul(ctx, "Catatan Windows tanpa WSL", l, 0.1, { y: 200, size: 60, kecil: "// dari uji di laptop" });
    L.catatan(ctx, "rustup meminta Visual Studio Build Tools", ["Beban kerja: Desktop development with C++ + Windows SDK", "Di laptop uji: ±6,4 GB, ±35 menit, perlu izin admin, lalu minta restart", "Tanpa ini, laravel new --rust gagal (toolchain GNU: dlltool not found)"], 230, 290, 1460, l, tVS - 0.3, { size: 36 });
    // balok ukuran
    const u = ramp(l, tBesar, 0.9); if (u > 0) { [["Build Tools", 3.52], ["Windows SDK", 1.68], ["cache", 1.22]].forEach(([n, gb], i) => { const x = 560 + i * 400;
      L.menara(ctx, x, 860, 50, gb * 34, i ? "gelap" : "merah", u, gb.toLocaleString("id-ID") + " GB", n, { size: 34, namaSize: 28 }); }); }
  };
  S.b2_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tVer = D.at(b, "go version");
    const items = L.jadwal([{ out: ["# go1.27.4.windows-amd64.zip dari go.dev/dl, diekstrak ke C:\\Users\\ASUS\\sdk\\go", "# (pemasang .msi juga bisa, tetapi butuh izin admin)"], at: 0.5, col: "#8A8A8A", per: 0.6 },
      { cmd: "go version", at: tVer - 0.2, cps: 9 }, { out: ["go version go1.27.4 windows/amd64"] }]);
    L.term(ctx, TX, TY - 80, TW, TH + 80, items, l, t, { size: 30, cwd: "C:\\Users\\ASUS", label: "GO", labelCol: C.zaitun });
    perintahLabel(ramp(l, 0.4, 0.4));
  };
  S.b2_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const items = L.jadwal([{ cmd: "node -v", at: 0.4, cps: 9 }, { out: ["v26.14.0"] }, { cmd: "npm -v", cps: 9 }, { out: ["11.21.3"] }, { cmd: "git --version", cps: 10 }, { out: ["git version 2.56.1.windows.1"] }]);
    L.term(ctx, TX, TY - 80, 1000, TH + 80, items, l, t, { size: 32, cwd: "C:\\Users\\ASUS" });
    const tRe = D.at(b, "React");
    ["React", "Vite", "Inertia"].forEach((s, i) => L.lencana(ctx, s, 1480, 330 + i * 150, i === 1 ? C.kuning : C.biru, l, tRe + i * 0.3, { size: 44 }));
  };
  S.b2_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tTutup = D.at(b, "Tutup terminal"), tVer = D.at(b, "periksa versinya");
    const items = L.jadwal([{ cmd: 'powershell -ExecutionPolicy Bypass -c "irm https://laravel.com/install.ps1 | iex"', at: 0.5, cps: 30, tunggu: 0.7 },
      { out: ["Installing Laravel CLI to C:\\Users\\ASUS\\.laravel\\bin ...", "Added C:\\Users\\ASUS\\.laravel\\bin to PATH"], per: 0.6 }]);
    const baru = l > tTutup + 0.5;
    if (!baru) L.term(ctx, TX, TY - 80, TW, 400, items, l, t, { size: 28, cwd: "C:\\Users\\ASUS" });
    else L.term(ctx, TX, TY - 80, TW, 400, L.jadwal([{ cmd: "laravel --version", at: tVer - 0.3, cps: 10 }, { out: ["Laravel CLI 0.5.0"], col: L.T.ok }]), l, t, { size: 32, cwd: "C:\\Users\\ASUS", judul: "PowerShell (jendela baru)" });
    L.catatan(ctx, "Kalau gagal di laptopmu", ["install.ps1 0.5.0 tidak bisa dibaca Windows PowerShell 5.1; pakai PowerShell 7,", "atau unduh zip laravel-cli-x86_64-pc-windows-msvc dari github.com/laravel/cli-releases"], TX, 600, TW, l, tTutup - 2.5, { size: 30, mono: false });
    perintahLabel(ramp(l, 0.4, 0.4));
  };
  S.b2_8 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tHerd = D.at(b, "Laravel Herd"), tPast = D.at(b, "Pastikan");
    const items = L.jadwal([{ cmd: "laravel --version", at: 0.4, cps: 10 }, { out: ["Laravel Installer 5.10.0"], col: L.T.err },
      { cmd: "Get-Command laravel -All", at: tHerd + 0.6, cps: 14 }, { out: ["CommandType  Name          Source", "-----------  ----          ------", "Application  laravel.bat   C:\\Users\\ASUS\\.config\\herd-lite\\bin\\laravel.bat", "Application  laravel.exe   C:\\Users\\ASUS\\.laravel\\bin\\laravel.exe"], per: 0.15 },
      { cmd: "laravel --version", at: tPast + 0.4, cps: 10 }, { out: ["Laravel CLI 0.5.0"], col: L.T.ok }]);
    L.term(ctx, TX, TY - 80, TW, TH + 80, items, l, t, { size: 28, cwd: "C:\\Users\\ASUS", sorot: s => /herd-lite/.test(s) ? { col: C.kuning } : /^Laravel CLI/.test(s) ? { col: L.T.ok } : /^Laravel Installer/.test(s) ? { col: C.merah } : null });
    L.lencana(ctx, "PATH bentrok", 1560, 210, C.merah, l, tHerd, { size: 36, rot: 0.05 });
  };
  // rekaman layar asli tanpa flag (OBS laptop uji): muncul di kanan, diputar sp kali lebih cepat, lalu hilang di tAkhir
  function obsSisip(ctx, k, l, t0, sp, tAkhir, ket, col) {
    const a = ramp(l, t0 - 0.3, 0.4) * (tAkhir ? 1 - ramp(l, tAkhir, 0.4) : 1); if (a <= 0.01) return;
    ctx.save(); ctx.fillStyle = "rgba(10,10,9," + (0.5 * a) + ")"; ctx.fillRect(0, 0, 1920, 1080); ctx.restore();
    L.obs(ctx, k, 1070, 170, 730, (l - t0) * sp, { a, col, ket, judul: "Command Prompt" });
  }
  // laravel new dengan penghitung waktu (dipercepat)
  function newScene(ctx, b, l, t, nama, flag, durNyata, langkah, o = {}) {
    L.latar(ctx, "gelap", t);
    const t0 = o.t0 || 0.4, cmd = `laravel new ${nama} ${flag}`, tCmd = t0 + cmd.length / 12 + 0.5, tEnd = o.tEnd || (b.dur - 2.5);
    const items = L.jadwal([{ cmd, at: t0, cps: 12, tunggu: 0.6 }, { out: langkah, per: Math.max(0.6, (tEnd - tCmd) / (langkah.length + 1)) }, ...(o.akhir ? [{ out: o.akhir, at: tEnd, col: L.T.ok }] : [])]);
    L.term(ctx, TX, TY - 80, 1220, TH + 80, items, l, t, { size: 28, cwd: "C:\\laravel-tiga-bahasa", label: o.label, labelCol: o.col, promptAkhir: false });
    const u = clamp((l - tCmd) / Math.max(0.1, tEnd - tCmd)), henti = l >= tEnd;
    if (l > tCmd - 0.3) L.jam(ctx, 1790, 300, durNyata * u, { col: o.col, henti, ket: henti ? "waktu asli" : "dipercepat" });
    perintahLabel(ramp(l, t0, 0.4));
  }
  S.b2_9 = function (ctx, b, l, t) { newScene(ctx, b, l, t, "catatan-php", "--php", 444.3, ["Starter app downloaded", "composer install", "npm dependencies installed", "Laravel Boost installed"], { label: "PHP", col: C.balokP, tEnd: b.dur + 4 });
    obsSisip(ctx, "php", l, D.at(b, "tanda minus"), 2.4, 0, "Tanpa --php, CLI bertanya bahasa, starter kit, dan frontend", C.balokP); };
  S.b2_10 = function (ctx, b, l, t) { newScene(ctx, b, l + 12, t, "catatan-php", "--php", 444.3, ["Starter app downloaded", "composer install", "npm dependencies installed", "Laravel Boost installed"], { label: "PHP", col: C.balokP, tEnd: 12, akhir: ["Database: SQLite (database/database.sqlite)", "Migrations: 3 ran", "Application ready in [catatan-php]."] });
  };
  const RUSTL = ["Starter app downloaded", "npm dependencies installed", "Compiling proc-macro2 v1", "Compiling tokio v1", "Compiling sqlx-core v0.8", "Compiling axum v0.8", "Compiling laravel-rust v0.2.0", "Compiling catatan-rust v0.1.0"];
  S.b2_11 = function (ctx, b, l, t) { newScene(ctx, b, l, t, "catatan-rust", "--rust", 175.7, RUSTL, { label: "RUST", col: C.merah, tEnd: b.dur + 6 });
    obsSisip(ctx, "rust", l, 0.4, 2, D.at(b, "Perhatikan"), "Tanpa --rust, pilih Rust di menu bahasa", C.merah); };
  S.b2_12 = function (ctx, b, l, t) {
    newScene(ctx, b, l + 30, t, "catatan-rust", "--rust", 175.7, RUSTL, { label: "RUST", col: C.merah, tEnd: 30, akhir: ["Finished `dev` profile [unoptimized + debuginfo]", "Application ready in [catatan-rust]."] });
    const tCache = D.at(b, "cache build bersama"); const d = K.d17data.rust_cfg;
    if (l > tCache - 0.5) L.editor(ctx, 860, 300, 940, 230, ".cargo/config.toml", d.lines, l, t, { size: 22, hl: { 3: ramp(l, tCache, 0.5) }, a: ramp(l, tCache - 0.5, 0.4) });
  };
  S.b2_13 = (ctx, b, l, t) => { obsGo(ctx, b, l, t); };
  const obsGo0 = (ctx, b, l, t) => newScene(ctx, b, l, t, "catatan-go", "--go", 194.2, ["Starter app downloaded", "npm dependencies installed", "go: downloading go.laravel.com v0.2.0", "go build ./...", "Application ready in [catatan-go]."], { label: "GO", col: C.zaitun, tEnd: b.dur - 0.8 });
  function obsGo(ctx, b, l, t) { obsGo0(ctx, b, l, t); obsSisip(ctx, "go", l, 0.3, 2, b.dur - 1.0, "Tanpa --go, pilih Go di menu bahasa", C.zaitun); }
  S.b2_14 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Pikirkan dulu", l, 0.1, { y: 220, size: 72, kecil: "// jeda", aksen: C.kuning });
    L.KOL.forEach((k, i) => { const x = k.x + L.KOLW / 2, a = ramp(l, 0.5 + i * 0.3, 0.5); ctx.save(); ctx.globalAlpha *= a;
      ctx.fillStyle = k.c; ctx.fillRect(x - 130, 470, 100, 40); ctx.fillRect(x - 130, 500, 260, 190); L.t(ctx, "catatan-" + k.n.toLowerCase(), x, 760, 36, { mono: true, weight: 700, color: C.inkG, align: "center" });
      L.t(ctx, "? GB", x, 615, 56, { mono: true, weight: 800, color: C.hitam, align: "center" }); ctx.restore(); });
    L.t(ctx, "Mana yang paling besar?", 960, 870, 44, { weight: 700, color: C.kuning, align: "center", a: ramp(l, 1, 0.5) });
  };
  S.b2_15 = function (ctx, b, l, t) {
    L.latar(ctx, "terang", t);
    L.judul(ctx, "Ruang penyimpanan (MB, hasil uji)", l, 0.1, { y: 200, size: 56, col: C.inkT });
    const data = [["PHP", 110.9, 0, 34.8, "pasir"], ["Rust", 438.8, 1659.7, 382.6, "merah"], ["Go", 519.1, 767.5, 614.6, "zaitun"]];
    const tR = D.at(b, "Rust."), tCache = D.at(b, "Sebagian besar");
    data.forEach(([n, p, c, u0, w], i) => { const y = 300 + i * 160, s = 0.5, u = ramp(l, 0.3 + i * 0.4, 0.9);
      L.t(ctx, n, 220, y + 60, 48, { weight: 800, color: C.inkT });
      let x = 380; [[p, w === "pasir" ? C.balokP2 : w === "merah" ? C.merah : C.zaitun, "proyek"], [c, "#6F6D66", "cache build"], [u0, "#B7AF9C", "unduhan"]].forEach(([v, col, nm]) => { if (!v) return; const ww = v * s * eout(u);
        ctx.fillStyle = col; ctx.fillRect(x, y, ww, 80); if (nm === "cache build" && i === 1 && l > tCache) { ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.strokeRect(x, y, ww, 80); }
        if (u > 0.9 && ww > 120) L.t(ctx, Math.round(v).toLocaleString("id-ID"), x + ww / 2, y + 54, 32, { mono: true, weight: 700, color: "#fff", align: "center" }); x += ww; });
      const tot = p + c + u0; if (u > 0.9) L.t(ctx, (tot >= 1000 ? (tot / 1000).toFixed(1).replace(".", ",") + " GB" : Math.round(tot) + " MB"), x + 24, y + 56, 40, { mono: true, weight: 800, color: C.inkT }); });
    [["proyek", C.merah], ["cache build", "#6F6D66"], ["unduhan", "#B7AF9C"]].forEach(([s, c], i) => { ctx.fillStyle = c; ctx.fillRect(380 + i * 330, 800, 30, 30); L.t(ctx, s, 424 + i * 330, 826, 30, { weight: 600, color: C.inkT }); });
    L.lencana(ctx, "RUST", 1650, 230, C.merah, l, tR - 0.3, { size: 52, rot: -0.05 });
  };
  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
