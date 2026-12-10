/* D19 bab 4 — Tugas Laravel: prompt, hasil per peserta, kode Nemotron gratis yang lulus test tetapi tidak layak di-merge, Opus/Haiku/GLM.
   Kode dari uji-gratis/hasil-laravel/<peserta>/ dan log/07_*.md. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {}, BR = "uji-claude-code-gratis";
  const PROMPT = ["Di proyek Laravel ini ada API catatan (model Note).", "Tambahkan fitur kategori:", "(1) migrasi tabel categories (id, name unik, timestamps)", "    dan kolom category_id nullable pada notes dengan foreign key;",
    "(2) model Category hasMany notes, Note belongsTo category;", "(3) GET dan POST /api/categories, name wajib, string, maks. 50, unik;", "(4) GET /api/notes menerima ?category=<id>;", "(5) POST /api/notes menerima category_id opsional;",
    "(6) test Pest untuk semua perilaku di atas.", "Jalankan php artisan test sampai semua test lulus.", "Jangan ubah test yang sudah ada."];
  S.b4_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tK = D.at(b, "fitur kategori");
    L.editor(ctx, 130, 160, 1660, 640, "uji-gratis/PROMPT.md", PROMPT, l, t, { size: 30, a: ramp(l, 0.2, 0.4), hl: { 1: ramp(l, tK, 0.4) }, aksen: C.merah });
    L.salin(BR, "uji-gratis/PROMPT.md", ramp(l, 0.3, 0.4));
  };
  S.b4_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.butir(ctx, [{ s: "tabel categories", at: D.at(b, "tabel categories") }, { s: "relasi kategori ↔ catatan", at: D.at(b, "relasi") }, { s: "endpoint GET dan POST /api/categories", at: D.at(b, "endpoint") },
      { s: "filter ?category=<id>", at: D.at(b, "filter") }, { s: "test Pest untuk semuanya", at: D.at(b, "test Pest") }, { s: "JANGAN ubah test yang sudah ada", at: D.at(b, "Ada satu larangan"), tanda: "✗", tebal: true }], 170, 220, 1560, l, { size: 44, lh: 104 });
  };
  const LULUS = { haiku: "20 test lulus · 2 mnt", glm: "13 test lulus · 2,4 mnt", opus: "24 test lulus · 6 mnt", nf: "15 test lulus · 21 mnt" };
  S.b4_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); L.papan(ctx, l, t, { st: id => ({ s: "?", col: C.ink2G, at: 0.3 + L.PESERTA.findIndex(p => p.id === id) * 0.12 }) });
    const tC = D.at(b, "Coba tebak"), sisa = Math.max(0, Math.ceil(D.speechEnd(b) + 4 - l)); L.lencana(ctx, "PIKIRKAN DULU", 1500, 140, C.kuning, l, tC, { size: 34, isi: true, txt: "#0A0A09" });

  };
  S.b4_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tH = D.at(b, "Haiku"), tG = D.at(b, "GLM"), tO = D.at(b, "Opus");
    L.angkaBesar(ctx, "4", 1740, 160, 110, C.ok, l, 0.2);
    L.papan(ctx, l, t, { redup: id => (["haiku", "glm", "opus", "nf"].includes(id) ? 0 : 0.4), st: id => ({ haiku: { s: LULUS.haiku, at: tH }, glm: { s: LULUS.glm, at: tG }, opus: { s: LULUS.opus, at: tO } })[id] || null });
  };
  S.b4_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tM = D.at(b, "Model yang sama");
    L.papan(ctx, l, t, { redup: id => (id === "nf" || id === "n30") ? 0 : 0.6, hl: id => id === "nf" ? ramp(l, 0.2, 0.4) : 0,
      st: id => ({ haiku: { s: LULUS.haiku }, glm: { s: LULUS.glm }, opus: { s: LULUS.opus }, nf: { s: LULUS.nf + " · 0 USD", at: 0.4 }, n30: { s: "kehabisan memori", col: C.gagal, at: tM } })[id] || null });
    L.lencana(ctx, "model sama: laptop ✗, cloud ✓", 960, 860, C.kuning, l, tM + 0.3, { size: 34 });
  };
  S.b4_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tK = D.at(b, "Kode yang");
    L.papan(ctx, l, t, { redup: id => id === "q9" ? 0 : 0.6, hl: id => id === "q9" ? ramp(l, 0.2, 0.4) : 0,
      st: id => ({ haiku: { s: LULUS.haiku }, glm: { s: LULUS.glm }, opus: { s: LULUS.opus }, nf: { s: LULUS.nf }, n30: { s: "kehabisan memori", col: C.gagal }, q9: { s: "waktu habis · 0 test baru", col: C.gagal, at: 0.6 } })[id] || null });
    L.lencana(ctx, "kodenya masuk akal", 380, 880, C.kuning, l, tK, { size: 30 });
  };
  const TESTQ = ["<?php", "", "namespace Tests\\Feature;", "", "use App\\Models\\Category;", "use Tests\\TestCase;", "use function Pest::migrate;", "use function Pest::assert;", "", "class CategoryTest extends TestCase", "{"];
  S.b4_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tB = D.at(b, "Baris ini bukan"), tA = D.at(b, "Akibatnya"), tT = D.at(b, "Ia juga");
    L.editor(ctx, 130, 160, 980, 560, "tests/Feature/CategoryTest.php", TESTQ, l, t, { size: 30, a: ramp(l, 0, 0.4), hl: { 6: ramp(l, 0.4, 0.4) }, hlCol: C.merah, mark: [{ i: 6, s: "Pest::migrate", a: ramp(l, tB, 0.4) }] });
    const it = L.jadwal([{ cmd: "php artisan test", at: tA, cps: 14 }, { out: ["ParseError", 'syntax error, unexpected token "::"', "at tests\\Feature\\CategoryTest.php:7", "", "0 test berjalan (termasuk 2 test lama)"], per: 0.3, col: L.T.err }]);
    L.term(ctx, 1150, 160, 640, 560, it, l, t, { size: 24, cwd: "...\\run-qwen35-4b", promptAkhir: false });
    L.lencana(ctx, "tests/TestCase.php ikut diubah", 1100, 800, C.merah, l, tT, { size: 32 });
    L.salin(BR, "uji-gratis/log/07_qwen35-4b.md", ramp(l, 0.3, 0.4));
  };
  S.b4_8 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tL = D.at(b, "Test yang lulus"), tB = D.at(b, "Mari kita");
    const it = L.jadwal([{ cmd: "php artisan test", at: 0.2, cps: 14 }, { out: ["Tests:    15 passed (36 assertions)"], col: L.T.ok }]);
    L.term(ctx, 130, 170, 1000, 260, it, l, t, { size: 32, cwd: "...\\run-openrouter-gratis", promptAkhir: false, judul: "nemotron :free" });
    const u = ramp(l, tL, 0.5); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; L.t(ctx, "test lulus", 130, 600, 96, { weight: 800, color: C.ok }); L.t(ctx, "≠", 730, 600, 110, { weight: 800, color: C.inkG });
      L.t(ctx, "layak di-merge", 870, 600, 96, { weight: 800, color: C.kuning }); ctx.restore(); }
    L.t(ctx, "mari kita baca kodenya", 130, 740, 40, { weight: 600, color: C.ink2G, a: ramp(l, tB, 0.4) });
  };
  const MIG = ["Schema::create('notes', function (Blueprint $table) {", "    $table->id();", "    $table->string('title');", "    $table->text('body');",
    "    $table->foreignId('category_id')->nullable()", "          ->constrained()->cascadeOnDelete();", "    $table->timestamps();", "});"];
  S.b4_9 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tK = D.at(b, "Kedua"), tT = D.at(b, "Test kita");
    L.editor(ctx, 130, 160, 1100, 470, "migrations/2026_12_04_152032_create_notes_table.php", MIG, l, t, { size: 28, a: ramp(l, 0, 0.4), hl: { 4: ramp(l, 0.5, 0.4), 5: ramp(l, 0.5, 0.4) }, hlCol: C.merah });
    L.lencana(ctx, "migration LAMA diubah", 1500, 420, C.merah, l, 0.6, { size: 32 });
    const u = ramp(l, tK, 0.5); if (u > 0) { ctx.save(); ctx.globalAlpha *= u;
      [["2026_12_04 … create_notes_table", "butuh tabel categories", C.merah], ["2026_12_09 … create_categories_table", "baru dibuat sesudahnya", C.ink2G]].forEach(([s, k, col], i) => { const y = 680 + i * 80;
        L.t(ctx, (i + 1) + ".", 130, y, 32, { mono: true, weight: 800, color: col }); L.t(ctx, s, 180, y, 30, { mono: true, weight: 700, color: C.inkG }); L.t(ctx, k, 900, y, 30, { weight: 600, color: col }); });
      ctx.restore(); }
    L.catatan(ctx, "migrate:fresh di MySQL gagal", ["test memakai SQLite, jadi tidak tertangkap"], 1280, 660, 520, l, tT, { size: 28, col: C.merah });
  };
  S.b4_10 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tA = D.at(b, "Artinya"), tB = D.at(b, "Bayangkan");
    L.t(ctx, "->cascadeOnDelete()", 130, 230, 56, { mono: true, weight: 700, color: C.merah, a: ramp(l, 0.1, 0.4) });
    L.kotak(ctx, 160, 380, 420, 160, "Kategori: Sekolah", null, C.kuning, ramp(l, tA - 0.4, 0.4), { size: 36 });
    const hapus = ramp(l, tA + 0.8, 0.5); if (hapus > 0) { ctx.save(); ctx.strokeStyle = C.merah; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(160, 380); ctx.lineTo(160 + 420 * hapus, 380 + 160 * hapus); ctx.stroke(); ctx.restore(); }
    for (let i = 0; i < 12; i++) { const x = 760 + (i % 4) * 260, y = 330 + Math.floor(i / 4) * 150, gone = ramp(l, tA + 1.3 + i * 0.12, 0.4), a = ramp(l, tA - 0.2 + i * 0.03, 0.3) * (1 - gone);
      L.kotak(ctx, x, y + gone * 60, 230, 120, "catatan " + (i + 1), null, C.ink2G, a, { size: 28 }); }
    L.lencana(ctx, "ratusan catatan hilang", 1300, 860, C.merah, l, tB, { size: 38, isi: true });
  };
  S.b4_11 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tA = D.at(b, "Di akhir sesi");
    L.pohon(ctx, 130, 170, 760, [["app/", 0], ["Models/", 1], ["Category.php", 2], ["Models/", 2, "x1"], ["Category.php", 3, "x2"], ["Http/Controllers/", 1], ["CategoryController.php", 2], ["Http/Controllers/", 2, "x3"], ["CategoryController.php", 3, "x4"]],
      { judul: "run-openrouter-gratis", a: ramp(l, 0.1, 0.4), sorot: k => /^x/.test(k) ? { a: ramp(l, 0.7, 0.4), col: C.merah } : null });
    const it = L.jadwal([{ out: ["The autonomous loop has been stopped.", "", "The loop is now stopped. You can restart it", "with `/loop` at any time."], per: 0.35, at: tA + 0.3 }]);
    L.term(ctx, 960, 170, 830, 400, it, l, t, { size: 26, promptAkhir: false, judul: "pesan akhir nemotron :free" });
    L.lencana(ctx, "tidak ada loop yang dijalankan", 1370, 680, C.kuning, l, tA + 2.2, { size: 30 });
  };
  const MIGO = ["Schema::table('notes', function (Blueprint $table) {", "    $table->foreignId('category_id')->nullable()", "          ->constrained()->nullOnDelete();", "});"];
  S.b4_12 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tN = D.at(b, "null on delete"), tJ = D.at(b, "Opus juga");
    L.pohon(ctx, 130, 160, 760, [["database/migrations/", 0], ["…_create_categories_table.php", 1, "a"], ["…_add_category_id_to_notes_table.php", 1, "b"]], { judul: "run-claude (Opus)", col: C.claude, a: ramp(l, 0.1, 0.4), size: 26,
      sorot: k => (k === "a" || k === "b") ? { a: ramp(l, 0.8, 0.4), col: C.ok } : null });
    L.editor(ctx, 930, 160, 860, 300, "add_category_id_to_notes_table.php", MIGO, l, t, { size: 21, a: ramp(l, 0.8, 0.4), mark: [{ i: 2, s: "nullOnDelete()", a: ramp(l, tN, 0.4), col: C.ok }] });
    const it = L.jadwal([{ cmd: "curl /api/notes?category=abc", at: tJ + 1.0, cps: 20 }, { out: ["HTTP/1.1 422 Unprocessable Content"], col: L.T.warn }]);
    L.term(ctx, 130, 520, 1660, 260, it, l, t, { size: 30, cwd: "...\\run-claude", promptAkhir: false, judul: "keputusan yang dijelaskan Opus" });
  };
  S.b4_13 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tG = D.at(b, "GLM");
    L.stat(ctx, 130, 220, 800, 300, "Haiku", "4 gagal → diperbaiki", C.claude, l, 0.2, { vs: 50, ket: "20 test lulus pada akhirnya" });
    L.stat(ctx, 990, 220, 800, 300, "GLM-5.3-flash", "pakai MCP laravel-boost", C.cloud, l, tG, { vs: 46, ket: "membaca dokumentasi Laravel lewat server MCP di proyek" });
  };
  L.reg(4, S);
})(typeof window !== "undefined" ? window : globalThis);
