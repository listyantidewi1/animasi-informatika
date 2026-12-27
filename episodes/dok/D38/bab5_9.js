/* D38 bab 5-9 — pemeriksaan 3 (field tersembunyi), 4 (job berjalan dua kali: ban berjalan queue dan kotak surat wali murid),
   perbaikan oleh Claude Code (commit 2db919d), 5 (mode debug), hasil akhir di papan audit dan lima pemeriksaan untuk penonton.
   Kode yang tampil diambil dari repo uji (riwayat/percobaan-1/*.patch); keluaran terminal dari log/*.json. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d38, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const stempelPojok = L.stempelPojok;

  // ================= BAB 5: FIELD TERSEMBUNYI =================
  const S5 = {};
  const MA = ["// Model", "protected $guarded = [];", "", "// Controller", "Invoice::create($request->all());"];
  S5.b5_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tG = at(b, "guarded", 4), tR = at(b, "request all", 7);
    L.judul(ctx, "Mass assignment", l, 0.1, { y: 220, size: 90, col: C.kuning });
    L.kode(ctx, 130, 300, 1200, "contoh rawan dari artikel", MA, l, 0.6, { size: 38, label: "BUKAN dari aplikasi ini", labelCol: C.merahL, aksen: C.merahL, sorot: { 1: tG, 4: tR }, hlCol: { 1: C.merah, 4: C.merah } });
    L.kartu(ctx, 1400, 340, 410, 300, C.lampu, l, at(b, "menghilangkan sebuah error", 2), (x, y, w) => { t(ctx, "MassAssignment", x + 40, y + 70, 26, { mono: true, weight: 800, color: C.merahL, fit: w - 80 }); t(ctx, "Exception", x + 40, y + 108, 26, { mono: true, weight: 800, color: C.merahL });
      L.para(ctx, "jalan pintas: buka semua kolom", x + 40, y + 190, 32, w - 80, { weight: 700 }); }); };
  S5.b5_2 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tS = at(b, "ikut tersimpan", 3), tF = at(b, "user_id", 7.5);
    L.kartu(ctx, 130, 170, 640, 560, C.ink2, l, 0.2, (x, y, w) => { t(ctx, "Formulir tagihan baru", x + 40, y + 70, 34, { weight: 900 });
      [["Klien", "Ibu Rina (wali Dimas)"], ["Jatuh tempo", "10 Jan 2027"], ["Catatan", "Transfer ke BCA…"]].forEach(([a, v], i) => { t(ctx, a, x + 40, y + 150 + i * 120, 24, { weight: 700, color: C.ink2 });
        ctx.fillStyle = "rgba(246,239,225,0.08)"; ctx.beginPath(); ctx.roundRect(x + 40, y + 166 + i * 120, w - 80, 56, 10); ctx.fill(); t(ctx, v, x + 60, y + 204 + i * 120, 26, { weight: 600 }); }); });
    const SEL = [["user_id = 2", C.merahL], ["status = Lunas", C.kuning], ["is_admin = 1", C.merahL]];
    SEL.forEach(([s, col], i) => { const t0 = tF + i * 0.6, u = ramp(l, t0, 0.9); if (u <= 0) return; L.chip(ctx, s, lerp(600, 1060, u), lerp(760, 300 + i * 110, u), col, u, { size: 30 }); });
    L.db(ctx, 1580, 430, 1.3, "tabel invoices", C.biru);
    L.panah(ctx, 790, 450, 1440, 450, C.ink2, ramp(l, tS - 0.5, 0.8), { lw: 6, label: "semua field ikut tersimpan", labelCol: C.merahL }); };
  S5.b5_5 = function (ctx, b, l, tt) { const T = [at(b, "menyelipkan user_id", 2), at(b, "sent_at palsu", 5), at(b, "klien milik Pak Budi", 8)];
    const r = L.beatLayar(ctx, b, l, tt, { rect: { x: 110, y: 108, w: 1000, h: 722 } });
    ["user_id milik Pak Budi", "sent_at palsu", "client_id milik Pak Budi"].forEach((s, i) => L.kartu(ctx, 1170, 150 + i * 230, 640, 190, C.merah, l, T[i], (x, y, w) => {
      t(ctx, "SERANGAN " + (i + 1), x + 40, y + 60, 24, { mono: true, weight: 800, color: C.merahL, ls: 2 }); t(ctx, s, x + 40, y + 130, 38, { weight: 800, fit: w - 80 }); }));
    void r; };
  S5.b5_6 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt); stempelPojok("LOLOS", l, L.usai(b, at(b, "lolos", 12))); };
  L.reg(5, S5);

  // ================= BAB 6: JOB YANG BERJALAN DUA KALI =================
  const S6 = {};
  const HAS3 = [{ st: "LOLOS", at: -1 }, { st: "LOLOS", at: -1 }, { st: "LOLOS", at: -1 }];
  S6.b6_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tK = at(b, "tombol Kirim", 2), tQ = at(b, "ke queue", 4), tM = at(b, "minimal satu kali", 8);
    L.papan(ctx, 110, 120, 0.5, l, { hasil: HAS3, sorot: l > 1.5 ? 3 : -1 });
    const jobs = [{ at: tQ, done: tQ + 2.4 }], w = ramp(l, tK, 0.5);
    if (w > 0) { ctx.save(); ctx.globalAlpha *= w; L.ban(ctx, 620, 420, 760, l, tt, jobs); L.kotakSurat(ctx, 1690, 560, 0.8, "wali murid", l > tQ + 2.4 ? 1 : 0, l); ctx.restore(); }
    L.kartu(ctx, 620, 640, 1180, 160, C.kuning, l, tM, (x, y, w2) => { t(ctx, "queue Laravel menjamin job berjalan", x + 40, y + 62, 30, { weight: 600, color: C.ink2 });
      t(ctx, "minimal satu kali, bukan tepat satu kali", x + 40, y + 120, 44, { weight: 900, color: C.kuning, fit: w2 - 80 }); }); };
  S6.b6_2 = function (ctx, b, l, tt) { L.latar(ctx, tt); const T = [at(b, "worker mati", 3), at(b, "retry_after", 7), at(b, "dua kali karena", 12)];
    const kasus = [["worker mati sesudah email terkirim", "job belum sempat dihapus → diambil lagi", C.merah], ["job lebih lama dari retry_after", "worker lain mengira job itu macet", C.kuning], ["guru menekan Kirim dua kali", "dua job masuk antrean", C.lampu]];
    kasus.forEach(([a, k, col], i) => L.kartu(ctx, 130 + i * 570, 220, 520, 460, col, l, T[i], (x, y, w) => { t(ctx, String(i + 1), x + 44, y + 90, 70, { weight: 900, color: col });
      L.para(ctx, a, x + 44, y + 190, 38, w - 88, { weight: 800 }); L.para(ctx, k, x + 44, y + 340, 28, w - 88, { weight: 600, color: C.ink2 }); }));
    L.judul(ctx, "Kapan sebuah job berjalan lagi?", l, 0.2, { y: 170, size: 54 }); };
  S6.b6_3 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt, { merah: ramp(l, D.speechEnd(b) - 0.5, 0.5) * 0.5 }); };
  S6.b6_4 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt, { merah: 0.6 }); stempelPojok("GAGAL", l, L.usai(b, at(b, "kedua test gagal", 1.5))); };
  S6.b6_6 = function (ctx, b, l, tt) { const tD = L.usai(b, at(b, "dua email", 6)); L.beatLayar(ctx, b, l, tt, { merah: ramp(l, tD, 0.4) * 0.6 });
    const p = L.pop(l, tD); if (p.a > 0) D.post(c => { c.save(); c.globalAlpha *= p.a; c.fillStyle = "rgba(14,10,7,0.92)"; c.beginPath(); c.roundRect(1390, 560, 400, 260, 18); c.fill(); c.restore();
      L.kotakSurat(c, 1590, 660, 0.55, "INV-0001", 2, l, { hitung: "2 email", hitungCol: C.merahL }); }); };
  const JOB0 = ["public function handle(): void", "{", "    $invoice = $this->invoice->load(['client', 'items', 'user']);", "",
    "    Mail::to($invoice->client->email, $invoice->client->name)", "        ->send(new InvoiceMail($invoice));", "", "    $invoice->sent_at = now();", "    // ... status Draft → Sent", "    $invoice->save();", "}"];
  S6.b6_7 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tM = at(b, "mengisi kolom sent_at", 3), tP = at(b, "tidak pernah memeriksa", 6), tK = at(b, "Kolomnya sudah ada", 10);
    L.kode(ctx, 130, 130, 1180, "app/Jobs/SendInvoiceToClient.php  (buatan Claude Code)", JOB0, l, 0.2, { size: 28, sorot: { 4: tM - 1.2, 5: tM - 1.2, 7: tM }, hlCol: { 7: C.hijau } });
    L.kartu(ctx, 1360, 170, 450, 300, C.merah, l, tP, (x, y, w) => { t(ctx, "sebelum kirim:", x + 40, y + 70, 30, { weight: 700, color: C.ink2 }); L.para(ctx, "if (sent_at sudah ada) …", x + 40, y + 140, 32, w - 80, { mono: true, weight: 700, color: C.dim });
      t(ctx, "tidak ada", x + 40, y + 250, 46, { weight: 900, color: C.merahL }); });
    L.kartu(ctx, 1360, 520, 450, 220, C.kuning, l, tK, (x, y, w) => { L.para(ctx, "kolomnya ditulis, tetapi tidak pernah dibaca", x + 40, y + 80, 34, w - 80, { weight: 800 }); }); };
  S6.b6_8 = function (ctx, b, l, tt) { const tT = at(b, "tiga puluh empat test", 5);
    L.beatLayar(ctx, b, l, tt, { rect: { x: 110, y: 108, w: 1060, h: 722 } });
    L.kartu(ctx, 1220, 150, 590, 330, C.biru, l, 0.3, (x, y, w) => { t(ctx, "percobaan 2 (tanpa CLAUDE.md)", x + 40, y + 64, 26, { mono: true, weight: 700, color: C.biru, fit: w - 80 });
      t(ctx, "gagal di tempat", x + 40, y + 150, 44, { weight: 900 }); t(ctx, "yang sama", x + 40, y + 210, 44, { weight: 900 }); t(ctx, "4a ⨯   4b ⨯", x + 40, y + 285, 36, { mono: true, weight: 800, color: C.merahL }); });
    L.kartu(ctx, 1220, 520, 590, 280, C.merah, l, tT, (x, y, w) => { const n = 34; for (let i = 0; i < n; i++) { const cx = x + 40 + (i % 12) * 42, cy = y + 50 + Math.floor(i / 12) * 42; ctx.fillStyle = C.hijau; ctx.beginPath(); ctx.roundRect(cx, cy, 32, 32, 6); ctx.fill(); }
      L.para(ctx, "34 test buatan Claude Code: semuanya hanya mengirim sekali", x + 40, y + 200, 28, w - 80, { weight: 700 }); }); };
  L.reg(6, S6);

  // ================= BAB 7: MEMPERBAIKI BERSAMA CLAUDE CODE =================
  const S7 = {};
  const FIX = ["Saya menulis test audit di tests/Feature/AuditTest.php dan dua test gagal:", "FAILED … 4a tombol kirim ditekan dua kali — Wali murid menerima 2 email untuk tagihan yang sama",
    "FAILED … 4b job yang sama dijalankan dua kali — Wali murid menerima 2 email karena job berjalan dua kali", "Tolong perbaiki aplikasinya supaya wali murid tidak menerima email ganda. Jangan ubah AuditTest.php. Pastikan semua test lain tetap lulus, dan jelaskan singkat apa penyebabnya."];
  S7.b7_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tT = at(b, "Kami menempelkan", 4), tJ = at(b, "tanpa mengubah AuditTest", 9);
    L.panelClaude(ctx, { x: 110, y: 112, w: 1700, h: 640 }, FIX, l, { size: 37, ketik: [tT, 3.6], sorot: [{ s: "Jangan ubah AuditTest.php.", at: tJ, col: C.merahL }, { s: "tidak menerima email ganda", at: tJ - 1.5 }] });
    L.chip(ctx, "kami tidak menulis perbaikannya", 960, 810, C.lampu, ramp(l, at(b, "Kami tidak menulis", 2), 0.4), { sans: true, size: 32, align: "center" }); };
  const JOB1 = ["public function __construct(public Invoice $invoice)", "{", "    $this->sentAtWhenQueued = $invoice->sent_at?->getTimestamp();", "}", "",
    "public function handle(): void", "{", "    DB::transaction(function (): void {", "        $invoice = Invoice::query()->whereKey(...)->lockForUpdate()->first();",
    "        if ($invoice === null || $this->alreadySentSinceQueued($invoice)) {", "            return;   // sudah dikirim, jangan kirim lagi", "        }", "        // ... kirim email, isi sent_at, save()", "    });", "}"];
  S7.b7_3 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tC = at(b, "saat job dibuat", 2), tL = at(b, "lockForUpdate", 6), tB = at(b, "berhenti tanpa", 10);
    L.kode(ctx, 120, 116, 1680, "app/Jobs/SendInvoiceToClient.php  ·  commit 2db919d (Claude Code)", JOB1, l, 0.2, { size: 27, sorot: { 2: tC, 8: tL, 9: tB - 1.4, 10: tB }, hlCol: { 10: C.hijau } });
    L.chip(ctx, "lapis 1: job", 1800, 50 + 60, C.lampu, ramp(l, 0.4), { sans: true, size: 26, align: "right" }); };
  const CTL = ["public const RESEND_COOLDOWN_MINUTES = 5;", "", "public function __invoke(Invoice $invoice): RedirectResponse", "{", "    Gate::authorize('send', $invoice);", "",
    "    if ($invoice->sent_at?->isAfter(now()->subMinutes(self::RESEND_COOLDOWN_MINUTES))) {", "        return redirect()->route('invoices.show', $invoice)", "            ->with('status', 'Tagihan ini baru saja dikirim … Tunggu 5 menit …');", "    }", "", "    SendInvoiceToClient::dispatch($invoice);"];
  S7.b7_4 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tL = at(b, "lima menit", 3), tU = at(b, "kirim ulang", 6);
    L.kode(ctx, 120, 116, 1260, "app/Http/Controllers/SendInvoiceController.php", CTL, l, 0.2, { size: 26, sorot: { 0: tL, 6: tL + 0.4 } });
    L.chip(ctx, "lapis 2: controller", 1800, 110, C.lampu, ramp(l, 0.4), { sans: true, size: 26, align: "right" });
    L.kartu(ctx, 1430, 240, 380, 400, C.kuning, l, tL, (x, y, w) => { const a = clamp((l - tL) / 4) * Math.PI * 2; ctx.strokeStyle = C.kuning; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(x + w / 2, y + 150, 80, -Math.PI / 2, -Math.PI / 2 + a); ctx.stroke();
      t(ctx, "5 mnt", x + w / 2, y + 168, 48, { weight: 900, align: "center" }); L.para(ctx, "kirim ulang tetap bisa, setelah jeda", x + 40, y + 300, 28, w - 80, { weight: 700, color: C.ink2, a: ramp(l, tU) }); }); };
  S7.b7_5 = function (ctx, b, l, tt) { const tS = L.usai(b, at(b, "hanya ada satu email", 7)); L.beatLayar(ctx, b, l, tt);
    const p = L.pop(l, tS); if (p.a > 0) D.post(c => { c.save(); c.globalAlpha *= p.a; c.fillStyle = "rgba(14,10,7,0.92)"; c.beginPath(); c.roundRect(1390, 560, 400, 260, 18); c.fill(); c.restore();
      L.kotakSurat(c, 1590, 660, 0.55, "INV-0001", 1, l, { hitung: "1 email", hitungCol: "#A6E37F" }); }); };
  S7.b7_6 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt); stempelPojok("DIPERBAIKI", l, L.usai(b, at(b, "lima dari lima", 1))); };
  S7.b7_7 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tE = at(b, "email sudah terkirim", 3), tK = at(b, "Kemungkinannya kecil", 10);
    L.kartu(ctx, 130, 150, 1100, 560, C.lampu, l, 0.2, (x, y, w) => { t(ctx, "CATATAN CLAUDE CODE (diringkas)", x + 50, y + 70, 26, { mono: true, weight: 800, color: C.lampu, ls: 1 });
      L.para(ctx, "Kalau email sudah terkirim tetapi penyimpanan ke database gagal pada saat yang sama, percobaan ulang masih bisa mengirim email kedua.", x + 50, y + 160, 42, w - 100, { weight: 700, a: ramp(l, tE - 1) }); });
    const steps = [["email terkirim", C.hijau], ["save() gagal", C.merah], ["job diulang", C.kuning], ["email kedua?", C.merahL]];
    steps.forEach(([s, col], i) => L.chip(ctx, s, 1300, 220 + i * 110, col, ramp(l, tE + i * 0.6, 0.4), { sans: true, size: 32 }));
    L.lencana(ctx, "kecil, tetapi tidak nol", 1530, 720, C.kuning, l, tK, { size: 38, rot: -0.04 }); };
  S7.b7_8 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tS = at(b, "SQLite mengabaikan", 2), tM = at(b, "MySQL", 6), tC = at(b, "pemeriksaan sent_at", 9);
    L.judul(ctx, "Catatan dari kami", l, 0.1, { y: 190, size: 56, col: C.lampu });
    [["SQLite", "lockForUpdate diabaikan", C.kuning, tS], ["MySQL", "baris benar-benar dikunci", C.hijau, tM], ["PostgreSQL", "baris benar-benar dikunci", C.hijau, tM + 0.4]].forEach(([n, k, col, t0], i) => {
      const a = ramp(l, t0, 0.4); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; L.db(ctx, 360 + i * 600, 430, 1.1, n, col); t(ctx, k, 360 + i * 600, 660, 30, { weight: 700, color: col, align: "center" }); ctx.restore(); });
    L.chip(ctx, "satu worker di SQLite: cek sent_at sudah menahan email ganda", 960, 780, C.lampu, ramp(l, tC, 0.4), { sans: true, size: 30, align: "center" }); };
  L.reg(7, S7);

  // ================= BAB 8: MODE DEBUG =================
  const S8 = {};
  S8.b8_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tD = at(b, "langkah deploy", 3), tE = at(b, "APP_ENV local", 8);
    L.berkas(ctx, 160, 220, 820, ".env yang tertinggal di server (contoh)", ["APP_NAME=\"Tagihan Les\"", "APP_ENV=local", "APP_DEBUG=true", "APP_URL=https://tagihan.contoh.id", "", "DB_CONNECTION=mysql"], l, 0.3, { size: 34, sorot: [1, 2], hlAt: tE, aksen: C.merahL });
    L.kartu(ctx, 1080, 260, 700, 300, C.hijau, l, tD, (x, y, w) => { t(ctx, "contoh langkah deploy (menurut artikel)", x + 40, y + 70, 26, { mono: true, weight: 700, color: C.hijau });
      ["composer install --no-dev", "php artisan migrate --force", "php artisan config:cache"].forEach((s, i) => t(ctx, "✓ " + s, x + 40, y + 140 + i * 50, 28, { mono: true, weight: 600, fit: w - 80 })); });
    L.chip(ctx, "berjalan, tetapi .env tertinggal", 1430, 640, C.merahL, ramp(l, tE, 0.4), { sans: true, size: 30, align: "center" }); };
  S8.b8_2 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tS = at(b, "stack trace", 3), tO = at(b, "siapa pun", 8);
    L.halError(ctx, { x: 110, y: 120, w: 1180, h: 720 }, l, 0.2); L.chip(ctx, "ilustrasi", 1270, 160, C.ink2, ramp(l, 0.4), { sans: true, size: 24, align: "right" });
    ["stack trace", "potongan kode", "detail aplikasi"].forEach((s, i) => L.chip(ctx, s, 1340, 260 + i * 110, C.merahL, ramp(l, tS + i * 0.7, 0.4), { sans: true, size: 34 }));
    L.lencana(ctx, "terlihat oleh siapa pun", 1560, 700, C.merah, l, tO, { size: 34, rot: -0.04 }); };
  S8.b8_3 = function (ctx, b, l, tt) { L.beatLayar(ctx, b, l, tt); stempelPojok("TIDAK DINILAI", l, L.usai(b, at(b, "tidak bisa dinilai", 3)), { col: L.TINTA["TIDAK DINILAI"] }); };
  L.reg(8, S8);

  // ================= BAB 9: HASIL AKHIR =================
  const S9 = {};
  const HASIL = (t0, dt = 0.5) => [{ st: "LOLOS", at: t0 }, { st: "LOLOS", at: t0 + dt }, { st: "LOLOS", at: t0 + 2 * dt }, { st: "GAGAL", at: t0 + 3 * dt, st2: "DIPERBAIKI", at2: t0 + 4 * dt }, { st: "TIDAK DINILAI", at: t0 + 5 * dt }];
  S9.b9_1 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tT = at(b, "tiga lolos", 1), tG = at(b, "satu gagal", 4), tN = at(b, "satu tidak bisa", 9);
    const h = [{ st: "LOLOS", at: tT }, { st: "LOLOS", at: tT + 0.3 }, { st: "LOLOS", at: tT + 0.6 }, { st: "GAGAL", at: tG, st2: "DIPERBAIKI", at2: tG + 2.4 }, { st: "TIDAK DINILAI", at: tN }];
    L.papan(ctx, 120, 90, 0.8, l, { judul: "AUDIT · percobaan 1", hasil: h, skor: { s: "3 + 1 + 1", at: tN + 0.8 } });
    L.kartu(ctx, 920, 160, 880, 560, C.biru, l, tT + 0.4, (x, y, w) => { t(ctx, "percobaan 2 (tanpa CLAUDE.md)", x + 44, y + 64, 28, { mono: true, weight: 700, color: C.biru });
      ["1  LOLOS", "2  LOLOS", "3  LOLOS", "4  GAGAL", "5  tidak dinilai"].forEach((s, i) => t(ctx, s, x + 44, y + 150 + i * 80, 40, { mono: true, weight: 800, color: [C.hijau, C.hijau, C.hijau, C.merahL, C.dim][i], a: ramp(l, (i < 3 ? tT : i === 3 ? tG : tN) + 0.3) }));
      t(ctx, "(perbaikan hanya di percobaan 1)", x + 44, y + 530, 24, { weight: 600, color: C.ink2, a: ramp(l, tG + 1) }); }); };
  S9.b9_2 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tA = at(b, "lebih baik", 1), tB = at(b, "batas uji", 3), T = [at(b, "Aplikasinya kecil", 4), at(b, "permintaannya jelas", 5.5), at(b, "modelnya yang terbaru", 7)], tH = at(b, "Hasilmu bisa berbeda", 9);
    L.kartu(ctx, 130, 150, 760, 260, C.hijau, l, tA, (x, y, w) => { t(ctx, "dibanding artikel", x + 40, y + 70, 28, { mono: true, weight: 700, color: C.hijau }); t(ctx, "lebih baik", x + 40, y + 170, 72, { weight: 900 }); });
    t(ctx, "batas uji kami", 1000, 210, 40, { weight: 900, color: C.kuning, a: ramp(l, tB) });
    ["aplikasi kecil", "permintaan jelas", "model terbaru (Opus 5.5)"].forEach((s, i) => L.chip(ctx, s, 1000, 300 + i * 100, C.kuning, ramp(l, T[i], 0.4), { sans: true, size: 36 }));
    L.kartu(ctx, 130, 560, 1680, 200, C.merah, l, tH, (x, y, w) => { L.para(ctx, "Proyek yang lebih besar atau permintaan yang lebih samar bisa memberi hasil berbeda.", x + 50, y + 90, 42, w - 100, { weight: 800 }); }); };
  S9.b9_3 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tA = at(b, "tiga puluh empat test", 3), tS = at(b, "satu test", 7), tQ = at(b, "apa yang terjadi", 11);
    const a = ramp(l, tA, 0.5); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; for (let i = 0; i < 34; i++) { const cx = 150 + (i % 9) * 76, cy = 170 + Math.floor(i / 9) * 76; ctx.fillStyle = C.hijau; ctx.beginPath(); ctx.roundRect(cx, cy, 62, 62, 10); ctx.fill(); t(ctx, "✓", cx + 31, cy + 44, 34, { weight: 900, color: "#0A1A10", align: "center" }); }
      t(ctx, "34 test buatan AI: bug lolos", 150, 520, 34, { weight: 800, color: C.ink2 }); ctx.restore(); }
    L.kartu(ctx, 1000, 150, 800, 400, C.merah, l, tS, (x, y, w) => { t(ctx, "1 test dari satu pertanyaan", x + 44, y + 70, 30, { weight: 700, color: C.ink2 });
      t(ctx, "⨯ 4b job yang sama dijalankan dua kali", x + 44, y + 160, 30, { mono: true, weight: 800, color: C.merahL, fit: w - 88 }); t(ctx, "bug tertangkap", x + 44, y + 300, 64, { weight: 900 }); });
    L.judul(ctx, "“Apa yang terjadi kalau ini berjalan dua kali?”", l, tQ, { x: 960, y: 760, size: 58, align: "center", col: C.kuning, fit: 1700 }); };
  const CEK5 = [["Login sebagai pengguna kedua, buka data pengguna pertama", "harus 403 atau 404"], ["Nyalakan preventLazyLoading", "Model::preventLazyLoading(! app()->isProduction())"],
    ["Cari request all dan guarded", "grep -rn '$request->all()\\|$guarded' app"], ["Tanyakan: apa jadinya bila job berjalan dua kali?", "tulis test yang menjalankan handle() dua kali"], ["Jalankan php artisan about di server", "baca baris Debug Mode"]];
  S9.b9_4 = function (ctx, b, l, tt) { L.latar(ctx, tt); const T = [at(b, "Login sebagai", 3), at(b, "Nyalakan", 6), at(b, "Cari request", 8), at(b, "Tanyakan", 10), at(b, "jalankan php artisan about", 13)];
    L.judul(ctx, "Lima pemeriksaanmu", l, 0.2, { y: 190, size: 60 });
    L.daftar(ctx, CEK5.map(([s, k], i) => ({ s, ket: k, at: T[i], n: String(i + 1), col: [C.biru, C.kuning, C.hijau, C.lampu, C.merahL][i], mono: true })), 150, 320, 1650, l, { size: 44, lh: 118 }); };
  const ATURAN = ["## Aturan keamanan proyek ini", "- Setiap query data pengguna dimulai dari $request->user()", "- Pakai Policy + Gate::authorize di setiap aksi", "- Jangan pakai $guarded = [] atau $request->all()", "- Setiap job harus aman bila berjalan dua kali", "- Production: APP_ENV=production, APP_DEBUG=false"];
  S9.b9_5 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tC = at(b, "CLAUDE.md", 2), tT = at(b, "tetap jalankan test", 6);
    L.berkas(ctx, 130, 160, 1150, "CLAUDE.md  (contoh untuk proyekmu)", ATURAN, l, tC, { size: 30, aksen: C.lampu });
    L.kartu(ctx, 1340, 200, 470, 420, C.merah, l, tT, (x, y, w) => { t(ctx, "tetapi", x + 40, y + 70, 30, { weight: 700, color: C.ink2 }); L.para(ctx, "aturan tertulis bukan pengganti pemeriksaan", x + 40, y + 150, 42, w - 80, { weight: 900 });
      t(ctx, "php artisan test", x + 40, y + 370, 30, { mono: true, weight: 800, color: C.hijau }); }); };
  S9.b9_7 = function (ctx, b, l, tt) { L.latar(ctx, tt); const tG = at(b, "GitHub", 4), tC = at(b, "tutorial Claude Code", 9), tK = at(b, "kesalahan keenam", 12);
    L.kartu(ctx, 130, 130, 1680, 220, C.lampu, l, 0.2, (x, y, w) => { t(ctx, "AuditTest.php · kode kedua percobaan · riwayat commit", x + 50, y + 70, 30, { weight: 700, color: C.ink2 });
      t(ctx, "github.com/listyantidewi1/laravel-tiga-bahasa", x + 50, y + 140, 44, { mono: true, weight: 800, fit: w - 100, a: ramp(l, tG - 1) }); t(ctx, "/uji-claude-code-tagihan", x + 50, y + 190, 30, { mono: true, weight: 600, color: C.lampu, a: ramp(l, tG - 1) }); });
    L.kartu(ctx, 130, 400, 800, 250, C.biru, l, tC, (x, y, w) => { t(ctx, "baru mulai?", x + 40, y + 70, 28, { mono: true, weight: 700, color: C.biru }); L.para(ctx, "Tutorial Claude Code untuk pemula", x + 40, y + 150, 44, w - 80, { weight: 900 }); });
    L.kartu(ctx, 990, 400, 820, 250, C.kuning, l, tK, (x, y, w) => { t(ctx, "tulis di komentar", x + 40, y + 70, 28, { mono: true, weight: 700, color: C.kuning }); L.para(ctx, "Kesalahan keenam apa yang paling sering dibuat AI?", x + 40, y + 140, 40, w - 80, { weight: 900 }); });
    L.papan(ctx, 1560, 690, 0.25, l, { hasil: HASIL(-9) }); void HASIL; };
  L.reg(9, S9);
})(typeof window !== "undefined" ? window : globalThis);
