/* D17 bab 4 — Migration dan model (isi berkas dari cabang bab-4, keluaran dari uji/06_*.log). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d17, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {}, F = () => K.d17data;
  const KOLOM = [["id", "integer"], ["title", "string"], ["body", "text"], ["created_at", "timestamp"], ["updated_at", "timestamp"]];
  // kartu tabel notes; sorot(i) -> 0..1
  function tabel(ctx, x, y, w, l, t0, sorot, o = {}) {
    const a = ramp(l, t0, 0.5); if (a <= 0) return; const rh = o.rh || 74; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(x + 12, y + 12, w, rh * 6); ctx.fillStyle = C.merah; ctx.fillRect(x, y, w, rh);
    L.t(ctx, "notes", x + 30, y + rh * 0.66, rh * 0.48, { mono: true, weight: 800, color: "#fff" });
    KOLOM.forEach(([n, tp], i) => { const yy = y + rh * (i + 1), u = ramp(l, t0 + 0.3 + i * 0.15, 0.4), s = sorot ? sorot(i) : 0;
      ctx.fillStyle = s > 0 ? D.hexA(C.kuning, 0.12 + 0.3 * s) : C.hitam2; ctx.fillRect(x, yy, w, rh); ctx.strokeStyle = "rgba(238,238,236,0.18)"; ctx.lineWidth = 2; ctx.strokeRect(x, yy, w, rh);
      L.t(ctx, n, x + 30, yy + rh * 0.64, rh * 0.42, { mono: true, weight: 700, color: s > 0.5 ? C.kuning : C.inkG, a: u });
      L.t(ctx, tp, x + w - 30, yy + rh * 0.64, rh * 0.36, { mono: true, weight: 500, color: C.ink2G, align: "right", a: u }); });
    ctx.restore();
  }
  S.b4_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Tabel notes", l, 0.1, { y: 250, size: 64, kecil: "// satu catatan = judul + isi" });
    const tJ = D.at(b, "judul dan isi");
    tabel(ctx, 560, 310, 800, l, D.at(b, "Setiap catatan") - 0.3, i => (i === 1 || i === 2) ? ramp(l, tJ, 0.4) : 0);
    L.lencana(ctx, "migration", 1560, 330, C.merah, l, D.at(b, "dengan migration"), { size: 40, rot: -0.04 });
  };
  const CWD = n => "...\\catatan-" + n;
  S.b4_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tP = D.at(b, "Di PHP"), tRG = D.at(b, "di Rust dan Go");
    const isi = [[[{ cmd: "php artisan make:migration create_notes_table", at: tP, cps: 16, tunggu: 0.6 }, { out: ["INFO Migration [...\\database\\migrations\\2026_12_04_152032_create_notes_table.php] created successfully."], col: L.T.ok }], "php"],
      [[{ cmd: "laravel make:migration create_notes_table", at: tRG, cps: 22, tunggu: 0.6 }, { out: ["# berkas baru:", "database/migrations/2026_12_04_160206_create_notes_table.rs"], col: "#8A8A8A", per: 0.2 }], "rust"],
      [[{ cmd: "laravel make:migration create_notes_table", at: tRG + 0.5, cps: 22, tunggu: 0.6 }, { out: ["# berkas baru:", "database/migrations/2026_12_04_152208_create_notes_table.go", "# dan migrations.go ikut diperbarui"], col: "#8A8A8A", per: 0.2 }], "go"]];
    isi.forEach(([items, n], i) => { const k = L.KOL[i];
      L.term(ctx, k.x + 4, 200, L.KOLW - 20, 420, L.jadwal(items), l, t, { size: 21, cwd: CWD(n), label: k.n, labelCol: k.c, promptAkhir: false, a: ramp(l, 0.2 + i * 0.2, 0.4) }); });
    L.lencana(ctx, "php artisan", L.KOL[0].x + L.KOLW / 2, 700, C.balokP, l, D.at(b, "php artisan"), { size: 32 });
    L.lencana(ctx, "laravel", (L.KOL[1].x + L.KOL[2].x + L.KOLW) / 2, 700, C.merah, l, D.at(b, "menulis laravel"), { size: 32 });
    L.salin("main", "PERINTAH.md", ramp(l, tP - 0.3, 0.4));
  };
  // editor berkas dengan beberapa baris diketik (typing along); o.tKetik = mulai mengetik
  function kode(ctx, b, l, t, key, dari, sampai, tKetik, o = {}) {
    const d = F()[key], k = { dari, sampai, mulai: tKetik, cps: o.cps || 16 };
    const r = L.editor(ctx, o.x || 130, o.y || 150, o.w || 1660, o.h || 680, d.path, d.lines, l, t, { size: o.size || 24, ketik: k, semua: true, aksen: o.aksen, hl: o.hl, mark: o.mark, lihat: o.lihat, a: o.a });
    if (o.salin !== false) L.salin(d.cabang, d.path, o.salinA == null ? 1 : o.salinA);
    return { selesai: L.ketikSelesai(d.lines, k), r };
  }
  S.b4_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tUp = D.at(b, "Method up"), tDown = D.at(b, "method down"), tK = D.at(b, "Kita tambahkan");
    const hl = {}; for (let i = 8; i <= 16; i++) hl[i] = ramp(l, tUp, 0.4) * (1 - ramp(l, tDown, 0.3)); for (let i = 18; i <= 21; i++) hl[i] = ramp(l, tDown, 0.4) * (1 - ramp(l, tK, 0.3));
    kode(ctx, b, l, t, "php_mig", 12, 14, tK + 0.3, { aksen: C.balokP, hl, lihat: l < tK && l > tDown ? 20 : l < tK ? 10 : undefined, mark: [{ i: 8, s: "up()", a: ramp(l, tUp, 0.3) * (1 - ramp(l, tK, 0.3)) }, { i: 18, s: "down()", a: ramp(l, tDown, 0.3) * (1 - ramp(l, tK, 0.3)) }] });
  };
  S.b4_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tF = D.at(b, "satu fungsi"), tM = D.at(b, "Isinya sangat"), tS = D.at(b, "table titik string"), tA = D.at(b, "ditutup dengan");
    kode(ctx, b, l, t, "rust_mig", 6, 8, tM, { mark: [{ i: 2, s: "fn migrate", a: ramp(l, tF, 0.3) }, { i: 6, s: "table.string", a: ramp(l, tS, 0.3) }, { i: 7, s: "table.text", a: ramp(l, tS + 0.8, 0.3) }, { i: 10, s: ".await", a: ramp(l, tA, 0.3) }], h: 520 });
  };
  S.b4_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tF = D.at(b, "createNotesTable"), tP = D.at(b, "Perintah make");
    const r = kode(ctx, b, l, t, "go_mig", 11, 13, 0.6, { aksen: C.zaitun, h: 430, size: 23, cps: 18, mark: [{ i: 8, s: "func createNotesTable", a: ramp(l, tF, 0.3), col: C.zaitun }], salinA: 1 - ramp(l, tP, 0.3) });
    const dm = F().go_migs; L.editor(ctx, 130, 610, 1660, 230, dm.path, dm.lines, l, t, { size: 21, lihat: 8, aksen: C.zaitun, hl: { 8: ramp(l, D.at(b, "daftar All"), 0.4) }, hlCol: C.zaitun, a: ramp(l, tP, 0.4) });
    if (l > tP) L.salin(dm.cabang, dm.path, ramp(l, tP, 0.3));
  };
  // migration hanya maju
  S.b4_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tTidak = D.at(b, "tidak ada"), tMaju = D.at(b, "hanya berjalan maju"), tBaru = D.at(b, "migration baru");
    L.judul(ctx, "Di mana method down?", l, 0.1, { y: 200, size: 60 });
    L.KOL.forEach((k, i) => { const x = k.x + 30, a = ramp(l, 0.3 + i * 0.2, 0.4); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
      L.t(ctx, k.n, x, 320, 40, { weight: 800, color: k.c });
      ctx.fillStyle = C.hitam2; ctx.fillRect(x, 360, 220, 110); ctx.strokeStyle = k.c; ctx.lineWidth = 3; ctx.strokeRect(x, 360, 220, 110); L.t(ctx, "up", x + 110, 432, 40, { mono: true, weight: 800, color: C.inkG, align: "center" });
      ctx.fillStyle = C.hitam2; ctx.fillRect(x + 260, 360, 220, 110); ctx.strokeRect(x + 260, 360, 220, 110); L.t(ctx, "down", x + 370, 432, 40, { mono: true, weight: 800, color: i ? C.ink2G : C.inkG, align: "center" });
      if (i > 0) { const u = ramp(l, tTidak, 0.4); ctx.strokeStyle = C.merah; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x + 270, 370); ctx.lineTo(x + 270 + 200 * u, 370 + 90 * u); ctx.stroke();
        // panah maju + migration baru
        const m = ramp(l, tMaju, 0.6); ctx.strokeStyle = k.c; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, 560); ctx.lineTo(x + 470 * m, 560); ctx.stroke();
        if (m > 0.95) { ctx.fillStyle = k.c; ctx.beginPath(); ctx.moveTo(x + 480, 560); ctx.lineTo(x + 456, 546); ctx.lineTo(x + 456, 574); ctx.fill(); }
        const nb = ramp(l, tBaru, 0.5); if (nb > 0) { ctx.globalAlpha *= nb; ctx.fillStyle = "#FFFFFF"; ctx.fillRect(x, 610, 480, 120); ctx.strokeStyle = k.c; ctx.lineWidth = 3; ctx.strokeRect(x, 610, 480, 120);
          L.t(ctx, "migration baru:", x + 24, 658, 28, { weight: 700, color: C.inkT }); L.t(ctx, "drop_column(\"body\")", x + 24, 704, 28, { mono: true, weight: 600, color: C.merah2 }); } }
      else L.t(ctx, "up + down (rollback)", x, 560, 30, { mono: true, weight: 600, color: C.balokP, a: ramp(l, tTidak, 0.4) });
      ctx.restore(); });
  };
  S.b4_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tB = D.at(b, "berbahaya"), tK = D.at(b, "ikut dikompilasi"), tS = D.at(b, "tidak butuh");
    // kiri: server produksi + data
    const a1 = ramp(l, 0.3, 0.5); L.balok(ctx, 520, 600, 220, 220, 160, "gelap", { a: a1 }); L.t(ctx, "server produksi", 520, 800, 34, { weight: 700, color: C.inkG, align: "center", a: a1 });
    L.lencana(ctx, "rollback = data bisa hilang", 520, 300, C.kuning, l, tB - 0.3, { size: 32, rot: -0.03 });
    // kanan: lembar migration masuk ke BINARY
    const a2 = ramp(l, tK - 1.2, 0.5); if (a2 > 0) { L.balok(ctx, 1380, 650, 280, 200, 100, "merah", { a: a2, glow: 18 }); L.t(ctx, "BINARY", 1380, 820, 40, { mono: true, weight: 800, color: C.inkG, align: "center", a: a2 });
      [0, 1, 2, 3].forEach(j => { const u = ramp(l, tK + j * 0.25, 0.7); const x = lerp(1180 + j * 130, 1380, eio(u)), y = lerp(330, 560, eio(u));
        ctx.save(); ctx.globalAlpha *= a2 * (1 - ramp(l, tK + j * 0.25 + 0.6, 0.2)); ctx.fillStyle = "#FFFFFF"; ctx.fillRect(x - 45, y - 55, 90, 110); ctx.strokeStyle = C.merah; ctx.lineWidth = 3; ctx.strokeRect(x - 45, y - 55, 90, 110);
        [0, 1, 2].forEach(r => { ctx.fillStyle = "#C9C6BE"; ctx.fillRect(x - 30, y - 30 + r * 22, 60, 8); }); ctx.restore(); }); }
    L.lencana(ctx, "tanpa kode sumber di server", 1380, 300, C.merah, l, tS - 0.3, { size: 32, rot: 0.03 });
  };
  S.b4_8 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const isi = [[[{ cmd: "php artisan migrate", at: 0.3, cps: 14, tunggu: 0.4 }, { out: ["INFO Running migrations.", "2026_12_04_152032_create_notes_table .. 6.32ms DONE"], per: 0.3 }], "php"],
      [[{ cmd: "laravel migrate", at: 0.6, cps: 14, tunggu: 0.6 }, { out: ["Migrating `2026_12_04_160206_create_notes_table`...", "1 migration ran."], per: 0.4 }], "rust"],
      [[{ cmd: "laravel migrate", at: 0.9, cps: 14, tunggu: 0.6 }, { out: ["Migrating `2026_12_04_152208_create_notes_table`...", "1 migration ran."], per: 0.4 }], "go"]];
    isi.forEach(([items, n], i) => { const k = L.KOL[i]; L.term(ctx, k.x + 4, 200, L.KOLW - 20, 520, L.jadwal(items), l, t, { size: 21, cwd: CWD(n), label: k.n, labelCol: k.c, promptAkhir: false, a: ramp(l, i * 0.2, 0.3) }); });
    L.salin("main", "PERINTAH.md", 1);
  };
  S.b4_9 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tBaca = D.at(b, "Eloquent membaca"), tF = D.at(b, "Kita hanya menulis");
    kode(ctx, b, l, t, "php_model", 8, 9, tF + 0.3, { aksen: C.balokP, w: 1100, h: 480, size: 26, mark: [{ i: 6, s: "extends Model", a: ramp(l, D.at(b, "hampir kosong"), 0.3) * (1 - ramp(l, tF, 0.3)), col: C.balokP }] });
    // database -> model saat aplikasi berjalan
    const a = ramp(l, tBaca - 0.3, 0.5); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; const x = 1560, y = 330;
      ctx.fillStyle = C.balokP; ctx.beginPath(); ctx.ellipse(x, y, 110, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(x - 110, y, 220, 170); ctx.beginPath(); ctx.ellipse(x, y + 170, 110, 30, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = C.hitam; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, 110, 30, 0, 0, Math.PI * 2); ctx.stroke(); L.t(ctx, "notes", x, y + 110, 34, { mono: true, weight: 800, color: C.hitam, align: "center" });
      ctx.restore(); L.t(ctx, "kolom dibaca saat aplikasi berjalan", 1560, 620, 26, { weight: 600, color: C.balokP, align: "center", fit: 520, a });
      const p = ((l - tBaca) / 1.4) % 1; if (l > tBaca) { ctx.fillStyle = C.kuning; ctx.fillRect(lerp(1440, 1250, p) - 10, 420, 20, 20); } }
  };
  S.b4_10 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tId = D.at(b, "id bertipe"), tTB = D.at(b, "title dan body"), tC = D.at(b, "created at"), tAt = D.at(b, "Atribut model");
    kode(ctx, b, l, t, "rust_model", 0, 11, 0.4, { w: 1040, h: 560, size: 24, cps: 19, mark: [{ i: 3, s: "#[model]", a: ramp(l, tAt, 0.3) }] });
    const s = [ramp(l, tId, 0.3), ramp(l, tTB, 0.3), ramp(l, tTB + 0.5, 0.3), ramp(l, tC, 0.3), ramp(l, tC + 0.6, 0.3)];
    tabel(ctx, 1240, 200, 560, l, 0.6, i => s[i], { rh: 70 });
  };
  S.b4_11 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const r = kode(ctx, b, l, t, "rust_mmod", 3, 6, 0.6, { h: 420, size: 28, cps: 14 });
    L.lencana(ctx, "lupa? compiler tidak menemukan Note", 1360, 690, C.merah, l, D.at(b, "Kalau lupa"), { size: 32, rot: -0.03 });
  };
  S.b4_12 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tTag = D.at(b, "tag json"), tInduk = D.at(b, "Tidak ada kelas");
    kode(ctx, b, l, t, "go_model", 0, 11, 0.4, { aksen: C.zaitun, h: 560, size: 25, cps: 23, mark: [5, 6, 7, 8, 9].map((i, j) => ({ i, s: ["`json:\"id\"`", "`json:\"title\"`", "`json:\"body\"`", "`json:\"created_at\"`", "`json:\"updated_at\"`"][j], a: ramp(l, tTag + j * 0.15, 0.3), col: C.zaitun })) });
    L.lencana(ctx, "tanpa kelas induk", 1550, 760, C.zaitun, l, tInduk, { size: 32 });
  };
  S.b4_13 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tP = D.at(b, "bentuk data baru"), tRG = D.at(b, "sudah tertulis"), tQ = D.at(b, "memeriksa nama kolom");
    const isi = [["PHP", ["$fillable = ['title', 'body']", "kolom lain: ?", "(dibaca saat berjalan)"]], ["RUST", ["id: i64", "title: String", "body: String", "created_at: Timestamp", "updated_at: Timestamp"]],
      ["GO", ["ID int64", "Title string", "Body string", "CreatedAt time.Time", "UpdatedAt time.Time"]]];
    isi.forEach(([n, ls], i) => { const k = L.KOL[i], a = ramp(l, i === 0 ? tP - 0.4 : tRG - 0.4 + (i - 1) * 0.3, 0.5); if (a <= 0) return;
      L.panelKode(ctx, k.x + 10, 230, L.KOLW - 40, ls, { size: 22, judul: n === "PHP" ? "Note (PHP)" : n === "RUST" ? "Note (Rust)" : "Note (Go)", aksen: k.c, a }); });
    L.angkaBesar && L.lencana(ctx, "?", L.KOL[0].x + L.KOLW / 2, 640, C.balokP, l, tP + 0.4, { size: 80 });
    L.lencana(ctx, "nama kolom di query dicek saat kompilasi", L.KOL[1].x + L.KOLW / 2 + 140, 720, C.merah, l, tQ, { size: 30, rot: -0.02 });
  };
  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
