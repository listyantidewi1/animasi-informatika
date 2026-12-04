/* D17 bab 5 — Route, handler, dan validasi (isi berkas dari cabang bab-5, keluaran dari uji/06_*.log). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d17, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {}, F = () => K.d17data;
  const rentang = (a, b) => Array.from({ length: b - a }, (_, j) => a + j);
  // editor dengan bagian berkas yang sudah ada (sudah) + bagian yang diketik sekarang (baru), dalam urutan berkas
  // o.mark/hl memakai indeks baris ASLI; o.salin default true
  function bertahap(ctx, l, t, key, sudah, baru, tK, o = {}) {
    const d = F()[key], p = L.pilih(d.lines, sudah.concat(baru)), baris = [];
    baru.forEach(([a, b]) => rentang(a, b).forEach(i => { if (d.lines[i].trim() !== "" || true) baris.push(p.idx[i]); }));
    baris.sort((x, y) => x - y);
    const k = { baris, mulai: tK, cps: o.cps || 18 };
    const mark = (o.mark || []).filter(m => p.idx[m.i] != null).map(m => ({ ...m, i: p.idx[m.i] }));
    const hl = {}; Object.keys(o.hl || {}).forEach(i => { if (p.idx[i] != null) hl[p.idx[i]] = o.hl[i]; });
    const coret = o.hapus != null ? p.idx[o.hapus] : null; let lines = p.lines;
    if (coret != null && o.hapusU > 0) { lines = lines.slice(); if (o.hapusU >= 1) lines.splice(coret, 1); }
    L.editor(ctx, o.x || 130, o.y || 150, o.w || 1660, o.h || 680, d.path, lines, l, t, { size: o.size || 23, ketik: baris.length ? k : null, aksen: o.aksen, hl, mark,
      lihat: o.lihat != null ? p.idx[o.lihat] : undefined, hlCol: o.hlCol, a: o.a });
    if (o.salin !== false) L.salin(d.cabang, d.path, o.salinA == null ? 1 : o.salinA);
    return { selesai: baris.length ? L.ketikSelesai(lines, k) : 0, idx: p.idx };
  }
  const SEMUA = key => [[0, F()[key].lines.length]];
  // ---------- 5.1 tiga route ----------
  const ROUTE = [["GET", "/api/notes", "semua catatan"], ["GET", "/api/notes/{note}", "satu catatan"], ["POST", "/api/notes", "catatan baru"]];
  S.b5_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Tiga route API", l, 0.1, { y: 250, size: 64, kecil: "// inti aplikasi" });
    const tt = [D.at(b, "melihat semua"), D.at(b, "melihat satu"), D.at(b, "menambah catatan")];
    ROUTE.forEach(([m, u, ket], i) => { const a = ramp(l, tt[i] - 0.3, 0.4); if (a <= 0) return; const y = 340 + i * 160; ctx.save(); ctx.globalAlpha *= a; ctx.translate((1 - a) * 40, 0);
      ctx.fillStyle = C.hitam2; ctx.fillRect(300, y, 1320, 120); ctx.fillStyle = m === "GET" ? C.zaitun : C.merah; ctx.fillRect(300, y, 170, 120);
      L.t(ctx, m, 385, y + 78, 44, { mono: true, weight: 800, color: "#fff", align: "center" }); L.t(ctx, u, 510, y + 78, 46, { mono: true, weight: 700, color: C.inkG });
      L.t(ctx, ket, 1580, y + 76, 34, { weight: 600, color: C.ink2G, align: "right" }); ctx.restore(); });
  };
  // ---------- 5.2 berkas route API ----------
  S.b5_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tI = D.at(b, "Kita membuatnya"), tS = D.at(b, "memasang Sanctum"), tRG = D.at(b, "Di Rust dan Go");
    const items = L.jadwal([{ cmd: "php artisan install:api", at: tI, cps: 12, tunggu: 0.6 }, { out: ["./composer.json has been updated", "Running composer update laravel/sanctum --with-all-dependencies", " - Installing laravel/sanctum (v4.5.0): Extracting archive"], per: 0.3 },
      { out: ["INFO Published API routes file.", "INFO Running migrations.", "2026_12_04_152029_create_personal_access_tokens_table .. 26.69ms DONE", "INFO API scaffolding installed."], per: 0.3 }]);
    L.term(ctx, 130, 150, 1080, 560, items, l, t, { size: 21, cwd: "...\\catatan-php", label: "PHP", labelCol: C.balokP, promptAkhir: false, sorot: s => /sanctum \(v4|Published API/.test(s) ? { col: C.kuning, a: ramp(l, tS, 0.3) } : null });
    const a = ramp(l, tRG - 0.3, 0.5);
    L.pohon(ctx, 1260, 150, 540, [["src/", 0], ["routes/", 1], ["api.rs", 2, "api"], ["web.rs", 2]], { judul: "catatan-rust/", col: C.merah, size: 26, a, sorot: k => k === "api" ? { col: C.merah, a: ramp(l, tRG + 0.4, 0.4) } : null });
    L.pohon(ctx, 1260, 450, 540, [["routes/", 0], ["api.go", 1, "api"], ["web.go", 1]], { judul: "catatan-go/", col: C.zaitun, size: 26, a: ramp(l, tRG, 0.5), sorot: k => k === "api" ? { col: C.zaitun, a: ramp(l, tRG + 0.7, 0.4) } : null });
    L.salin("main", "PERINTAH.md", ramp(l, tI - 0.3, 0.4));
  };
  // ---------- PHP ----------
  S.b5_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    bertahap(ctx, l, t, "php_api", [[0, 2], [3, 10]], [[2, 3], [10, 13]], 0.5, { aksen: C.balokP, cps: 24, size: 25 });
    L.lencana(ctx, "lalu: php artisan make:controller NoteController", 1220, 790, C.balokP, l, D.at(b, "lalu membuat"), { size: 28 });
  };
  S.b5_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const d = F().php_ctrl, ls = d.lines.slice(0, 11).concat(["}"]);
    const tAll = D.at(b, "Note all"), tShow = D.at(b, "Method show"), t404 = D.at(b, "error 404");
    L.editor(ctx, 130, 150, 1660, 640, d.path, ls, l, t, { size: 25, ketik: { dari: 9, sampai: 11, mulai: 0.5, cps: 18 }, semua: true, aksen: C.balokP,
      mark: [{ i: 9, s: "Note::all()", a: ramp(l, tAll, 0.3) }, { i: 10, s: "Note $note", a: ramp(l, tShow + 0.6, 0.3) }] });
    L.lencana(ctx, "otomatis jadi JSON", 1500, 560, C.kuning, l, D.at(b, "menjadi JSON"), { size: 30 });
    L.lencana(ctx, "id tidak ada → 404", 1500, 680, C.merah, l, t404 - 0.3, { size: 30 });
    L.salin(d.cabang, d.path, 1);
  };
  S.b5_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const d = F().php_ctrl, tT = D.at(b, "Title wajib"), tB = D.at(b, "body wajib"), tC = D.at(b, "Note create");
    L.editor(ctx, 130, 150, 1660, 680, d.path, d.lines, l, t, { size: 24, ketik: { dari: 11, sampai: 19, mulai: 0.4, cps: 21 }, semua: true, aksen: C.balokP, lihat: 15,
      mark: [{ i: 14, s: "'required|max:255'", a: ramp(l, tT, 0.3) }, { i: 15, s: "'required'", a: ramp(l, tB, 0.3) }, { i: 17, s: "Note::create($data)", a: ramp(l, tC, 0.3) }] });
    L.salin(d.cabang, d.path, 1);
  };
  // ---------- Rust ----------
  S.b5_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tG = D.at(b, "route titik get"), tH = D.at(b, "modul notes");
    bertahap(ctx, l, t, "rust_api", [[0, 3], [4, 8], [11, 14]], [[3, 4], [8, 11]], 0.6, { cps: 20, size: 25,
      mark: [{ i: 8, s: "route.get", a: ramp(l, tG, 0.3) }, { i: 10, s: "route.post", a: ramp(l, tG + 0.6, 0.3) }, { i: 3, s: "handlers::notes", a: ramp(l, tH, 0.3) }] });
  };
  const RH = [[0, 5]], RS = [[5, 14]], RI = [[14, 18]], RW = [[18, 22]], RT = [[22, 27]];   // bagian notes.rs: header, StoreNote, index, show, store
  S.b5_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tR = D.at(b, "mengembalikan Result"), tQ = D.at(b, "Tanda tanya");
    bertahap(ctx, l, t, "rust_notes", [], RH.concat(RI), 0.4, { cps: 22, mark: [{ i: 14, s: "laravel::Result<Json<Vec<Note>>>", a: ramp(l, tR, 0.3) * (1 - ramp(l, tQ, 0.3)) }, { i: 15, s: "?", a: ramp(l, tQ, 0.3) }] });
  };
  S.b5_8 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    bertahap(ctx, l, t, "rust_notes", RH.concat(RI), RW, 0.5, { cps: 16, mark: [{ i: 19, s: "note: Note", a: ramp(l, D.at(b, "argumen bertipe"), 0.3) }] });
    L.lencana(ctx, "tidak ada → 404, handler tidak dipanggil", 1300, 760, C.merah, l, D.at(b, "Kalau catatannya"), { size: 30 });
  };
  S.b5_9 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    bertahap(ctx, l, t, "rust_notes", RH.concat(RI, RW), RS, 0.4, { cps: 21, lihat: 8, mark: [{ i: 8, s: "required, max_length(255)", a: ramp(l, D.at(b, "misalnya required"), 0.3) }] });
  };
  const ERR_ANY = ["error[E0277]: `StoreNote` doesn't say who may submit it", "    --> src\\http\\handlers\\notes.rs:23:33", "     |",
    "  23 | pub async fn store(Valid(form): Valid<StoreNote>) -> laravel::Result<Json<Note>> {", "     |                                 ^^^^^^^^^^^^^^^^ `StoreNote` doesn't implement `ValidatesRequest`", "     |",
    "help: the trait `ValidatesRequest` is not implemented for `StoreNote`"];
  S.b5_10 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tP = D.at(b, "Perhatikan"), tH = D.at(b, "Kita coba hapus"), tErr = tH + 2.4, tBalik = b.dur - 2.2;
    const hapusU = l > tH + 0.8 && l < tBalik ? 1 : 0;
    // RT (store) belum diketik di sini, jadi tampilkan versi akhir bagian lain + store supaya error-nya cocok dengan baris 23
    const r = bertahap(ctx, l, t, "rust_notes", RH.concat(RS, RI, RW, RT), [], 0, { h: 360, size: 22, lihat: 6, hl: { 6: ramp(l, tP, 0.3) * (1 - hapusU) }, hlCol: C.merah, hapus: 6, hapusU,
      mark: [{ i: 6, s: "#[validate(anyone)]", a: ramp(l, tP, 0.3) * (hapusU ? 0 : 1) }] });
    const items = L.jadwal([{ cmd: "cargo build", at: tH + 1.2, cps: 12, tunggu: 0.4 }, { out: ERR_ANY, per: 0.12 }]);
    L.term(ctx, 130, 540, 1660, 290, items, l, t, { size: 19, cwd: "...\\catatan-rust", label: "RUST", labelCol: C.merah, promptAkhir: false, a: ramp(l, tH + 1.0, 0.3) * (1 - ramp(l, tBalik, 0.3)),
      sorot: s => /^error\[|\^\^\^/.test(s) ? { col: C.merah } : null });
    L.lencana(ctx, "baris dikembalikan", 1500, 560, C.zaitun, l, tBalik + 0.2, { size: 32 });
  };
  S.b5_11 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    bertahap(ctx, l, t, "rust_notes", RH.concat(RS, RI, RW), RT, 0.4, { cps: 18, mark: [{ i: 23, s: "Valid(form): Valid<StoreNote>", a: ramp(l, D.at(b, "menerima Valid"), 0.3) }, { i: 24, s: "create!", a: ramp(l, D.at(b, "makro create"), 0.3) }] });
    L.lencana(ctx, "tidak lolos → 422", 1560, 470, C.merah, l, D.at(b, "error 422") - 0.3, { size: 32 });
  };
  S.b5_12 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    bertahap(ctx, l, t, "rust_hmod", [[0, 1]], [[1, 2]], 0.4, { h: 300, size: 30, cps: 12 });
  };
  // ---------- Go ----------
  S.b5_13 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tB = D.at(b, "Huruf besarnya");
    bertahap(ctx, l, t, "go_api", [[0, 8], [9, 14], [17, 22]], [[8, 9], [14, 17]], 0.5, { aksen: C.zaitun, cps: 20, size: 24,
      mark: [{ i: 14, s: "Get", a: ramp(l, tB, 0.3), col: C.zaitun }, { i: 16, s: "Post", a: ramp(l, tB + 0.3, 0.3), col: C.zaitun }, { i: 14, s: "Index", a: ramp(l, tB + 1.5, 0.3), col: C.zaitun }] });
    L.lencana(ctx, "huruf besar = boleh dipakai package lain", 1340, 790, C.zaitun, l, D.at(b, "menandakan"), { size: 28 });
  };
  const GH = [[0, 11]], GS = [[11, 23]], GI = [[23, 29]], GW = [[29, 35]], GT = [[35, 42]];
  S.b5_14 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tE = D.at(b, "tidak sama dengan nil");
    bertahap(ctx, l, t, "go_notes", [], GH.concat(GI), 0.4, { aksen: C.zaitun, cps: 24, size: 23, mark: [{ i: 24, s: "notes, err", a: ramp(l, D.at(b, "Hasilnya ada dua"), 0.3), col: C.zaitun }, { i: 25, s: "if err != nil", a: ramp(l, tE - 0.5, 0.3) }] });
  };
  S.b5_15 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    bertahap(ctx, l, t, "go_notes", GH.concat(GI), GW, 0.4, { aksen: C.zaitun, cps: 19, size: 23, mark: [{ i: 30, s: "model.FromRoute[models.Note](r, \"note\")", a: ramp(l, D.at(b, "untuk mencari"), 0.3), col: C.zaitun }] });
    L.lencana(ctx, "tidak ketemu → 404", 1500, 790, C.merah, l, D.at(b, "Kalau catatannya"), { size: 30 });
  };
  S.b5_16 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tA = D.at(b, "tanda ampersand");
    bertahap(ctx, l, t, "go_notes", GH.concat(GI, GW), GS, 0.4, { aksen: C.zaitun, cps: 25, size: 23, lihat: 17,
      mark: [{ i: 16, s: "Rules()", a: ramp(l, D.at(b, "method Rules"), 0.3), col: C.zaitun }, { i: 18, s: "&f.Title", a: ramp(l, tA, 0.3) }, { i: 19, s: "&f.Body", a: ramp(l, tA + 0.3, 0.3) }] });
  };
  S.b5_17 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    bertahap(ctx, l, t, "go_notes", GH.concat(GS, GI, GW), GT, 0.4, { aksen: C.zaitun, cps: 23, size: 23,
      mark: [{ i: 36, s: "r.Validate[StoreNote]()", a: ramp(l, D.at(b, "memanggil r"), 0.3), col: C.zaitun }, { i: 37, s: "web.Fail(err)", a: ramp(l, D.at(b, "Kalau gagal"), 0.3) }, { i: 39, s: "model.Create(r, &note)", a: ramp(l, D.at(b, "model Create"), 0.3), col: C.zaitun }] });
  };
  // ---------- perbandingan ----------
  S.b5_18 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tP = D.at(b, "PHP memakai"), tR = D.at(b, "Rust memakai"), tG = D.at(b, "Go memakai"), tS = D.at(b, "berakhir sama");
    L.judul(ctx, "Tiga gaya menangani error", l, 0.1, { y: 200, size: 60 });
    const isi = [["PHP", ["return Note::all();", "", "// exception: tidak terlihat"], tP], ["RUST", ["let notes =", "    Note::all().await?;", "// Result + ?"], tR], ["GO", ["notes, err := ...Get(r)", "if err != nil {", "    return web.Fail(err) }"], tG]];
    isi.forEach(([n, ls, t0], i) => { const k = L.KOL[i]; L.panelKode(ctx, k.x + 10, 260, L.KOLW - 40, ls, { size: 22, judul: n, aksen: k.c, a: ramp(l, t0 - 0.3, 0.4) });
      const u = ramp(l, tS + i * 0.15, 0.5); if (u > 0) { const x = k.x + L.KOLW / 2; ctx.strokeStyle = k.c; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, 560); ctx.lineTo(lerp(x, 960, u), lerp(560, 680, u)); ctx.stroke(); } });
    const a = ramp(l, tS + 0.5, 0.4); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.hitam2; ctx.fillRect(660, 690, 600, 110); ctx.strokeStyle = C.kuning; ctx.lineWidth = 3; ctx.strokeRect(660, 690, 600, 110);
      L.t(ctx, "response error yang rapi", 960, 760, 38, { weight: 700, color: C.kuning, align: "center" }); ctx.restore(); }
  };
  S.b5_19 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Baris yang kita ketik di bab ini", l, 0.1, { y: 250, size: 56, kecil: "// baris tidak kosong, dihitung dari berkas asli" });
    const n = [21, 27, 39], tt = [D.at(b, "dua puluh satu"), D.at(b, "dua puluh tujuh"), D.at(b, "tiga puluh sembilan")];
    L.KOL.forEach((k, i) => { const u = ramp(l, tt[i] - 0.2, 0.8); if (u <= 0) return; L.menara(ctx, k.x + L.KOLW / 2, 800, 70, n[i] * 9, k.w, u, String(n[i]), k.n, { size: 48, namaSize: 34 }); });
    L.lencana(ctx, "if err != nil", L.KOL[2].x - 60, 520, C.zaitun, l, D.at(b, "if err"), { size: 36 });
  };
  L.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
