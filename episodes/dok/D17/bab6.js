/* D17 bab 6 — Uji dengan curl dan siklus ubah-simpan (keluaran asli dari uji/07_curl_*.log dan 08_siklus_*; median 3 percobaan dari RINGKASAN). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d17, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};
  const U = "http://127.0.0.1:8000/api/notes", H = ' -H "Accept: application/json"', HJ = H + ' -H "Content-Type: application/json"';
  const CMD = {
    C1: `curl -s -i -X POST ${U}${HJ} -d '{"title":"Jadwal piket","body":"Senin: Dito dan Sinta"}'`,
    C2: `curl -s -i ${U}${H}`,
    C3: `curl -s -i -X POST ${U}${HJ} -d '{"body":"Tanpa judul"}'`,
    C4: `curl -s -i ${U}/999${H}`,
    C5: `curl -s -i ${U}/abc${H}` };
  const E422 = '{"message":"The title field is required.","errors":{"title":["The title field is required."]}}';
  const PHP404 = id => ["{", `    "message": "No query results for model [App\\\\Models\\\\Note] ${id}",`, '    "exception": "Symfony\\\\Component\\\\HttpKernel\\\\Exception\\\\NotFoundHttpException",', '    "file": "...\\\\Handler.php", "line": 773, "trace": [ ... ]'];
  // [status, body baris...] per aplikasi
  const RES = {
    C1: [["HTTP/1.1 201 Created", '{"title":"Jadwal piket","body":"Senin: Dito dan Sinta","updated_at":"2026-12-04T15:21:23.000000Z","created_at":"2026-12-04T15:21:23.000000Z","id":1}'],
      ["HTTP/1.1 200 OK", '{"id":1,"title":"Jadwal piket","body":"Senin: Dito dan Sinta","created_at":"2026-12-04T16:03:00.803955Z","updated_at":"2026-12-04T16:03:00.803955Z"}'],
      ["HTTP/1.1 200 OK", '{"id":1,"title":"Jadwal piket","body":"Senin: Dito dan Sinta","created_at":"2026-12-04T15:23:38.389537Z","updated_at":"2026-12-04T15:23:38.389537Z"}']],
    C2: [["HTTP/1.1 200 OK", '[{"id":1,"title":"Jadwal piket","body":"Senin: Dito dan Sinta","created_at":"2026-12-04T15:21:23.000000Z","updated_at":"2026-12-04T15:21:23.000000Z"}]'],
      ["HTTP/1.1 200 OK", '[{"id":1,"title":"Jadwal piket","body":"Senin: Dito dan Sinta","created_at":"2026-12-04T16:03:00.803955Z","updated_at":"2026-12-04T16:03:00.803955Z"}]'],
      ["HTTP/1.1 200 OK", '[{"id":1,"title":"Jadwal piket","body":"Senin: Dito dan Sinta","created_at":"2026-12-04T15:23:38.389537Z","updated_at":"2026-12-04T15:23:38.389537Z"}]']],
    C3: [["HTTP/1.1 422 Unprocessable Content", E422], ["HTTP/1.1 422 Unprocessable Entity", E422], ["HTTP/1.1 422 Unprocessable Entity", E422]],
    C4: [["HTTP/1.1 404 Not Found"].concat(PHP404("999")), ["HTTP/1.1 404 Not Found", '{"message":"Not Found"}'], ["HTTP/1.1 404 Not Found", '{"message":"db: no row in notes matched the query"}']],
    C5: [["HTTP/1.1 404 Not Found"].concat(PHP404("abc")), ["HTTP/1.1 404 Not Found", '{"message":"Not Found"}'], ["HTTP/1.1 404 Not Found", '{"message":"db: no row in notes matched the query"}']] };
  const NAMA = ["php artisan serve", "laravel dev", "laravel dev"];
  // perintah curl diketik di terminal atas (dijalankan ke tiap aplikasi bergantian), respons asli di tiga panel bawah
  function uji(ctx, b, l, t, c, t0, o = {}) {
    const cps = o.cps || 26, tRun = t0 + CMD[c].length / cps + 0.5;
    L.term(ctx, 130, 150, 1660, 200, L.jadwal([{ cmd: CMD[c], at: t0, cps }]), l, t, { size: 22, cwd: "C:\\laravel-tiga-bahasa", promptAkhir: false, judul: "PowerShell · curl" });
    L.KOL.forEach((k, i) => { const ta = tRun + i * 0.5, r = RES[c][i];
      const items = L.jadwal([{ out: [r[0]], at: ta, col: /^HTTP\/1.1 2/.test(r[0]) ? L.T.ok : L.T.warn }, { out: r.slice(1), per: 0.06 }]);
      L.term(ctx, k.x + 4, 390, L.KOLW - 20, 440, items, l, t, { size: 20, judul: "respons · " + NAMA[i], label: k.n, labelCol: k.c, promptAkhir: false, sorot: o.sorot ? s => o.sorot(s, i) : null }); });
    L.salin("main", "PERINTAH.md", ramp(l, t0 - 0.3, 0.4));
    return tRun;
  }
  S.b6_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Saatnya mencoba", l, 0.1, { y: 250, size: 64, kecil: "// request yang sama, satu per satu" });
    [["composer run dev", "catatan-php"], ["laravel dev", "catatan-rust"], ["laravel dev", "catatan-go"]].forEach(([cmd, f], i) => { const k = L.KOL[i];
      L.term(ctx, k.x + 4, 330, L.KOLW - 20, 230, L.jadwal([{ cmd, at: 0.5 + i * 0.6, cps: 12 }]), l, t, { size: 22, cwd: "...\\" + f, label: k.n, labelCol: k.c, promptAkhir: false, a: ramp(l, 0.2 + i * 0.3, 0.4) }); });
    L.perintah(ctx, 460, 650, 1000, "curl  127.0.0.1:8000/api/notes", ramp(l, D.at(b, "dengan curl"), 1.0), t, { size: 38, h: 88, a: ramp(l, D.at(b, "dengan curl") - 0.2, 0.4) });
  };
  S.b6_2 = function (ctx, b, l, t) { L.latar(ctx, "gelap", t); uji(ctx, b, l, t, "C1", 0.5, { cps: 28 }); };
  S.b6_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tS = D.at(b, "kode status-nya"), tP = D.at(b, "PHP otomatis"), tRG = D.at(b, "sedangkan Rust");
    uji(ctx, b, l + 30, t, "C1", 0.5, { cps: 28, sorot: (s, i) => /^HTTP/.test(s) ? { col: i ? C.zaitun : C.kuning, a: ramp(l, i ? tRG : tP, 0.3) } : null });
    L.lencana(ctx, "201 Created", L.KOL[0].x + L.KOLW / 2, 780, C.kuning, l, tP + 0.6, { size: 34 });
    L.lencana(ctx, "200 OK", L.KOL[1].x + L.KOLW / 2, 780, C.zaitun, l, tRG + 0.4, { size: 34 });
    L.lencana(ctx, "200 OK", L.KOL[2].x + L.KOLW / 2, 780, C.zaitun, l, tRG + 0.7, { size: 34 });
  };
  S.b6_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tC = D.at(b, "format tanggal");
    uji(ctx, b, l, t, "C2", 0.4, { cps: 20, sorot: s => /created_at/.test(s) ? { col: C.kuning, a: ramp(l, tC, 0.3) } : null });
    L.lencana(ctx, "\"created_at\":\"2026-12-04T15:21:23.000000Z\"", 960, 360, C.kuning, l, tC + 0.3, { size: 26 });
  };
  S.b6_5 = function (ctx, b, l, t) { L.latar(ctx, "gelap", t); uji(ctx, b, l, t, "C3", 0.4, { cps: 28, sorot: s => /title field is required/.test(s) ? { col: C.kuning, a: ramp(l, D.at(b, "menjelaskan field"), 0.3) } : null }); };
  S.b6_6 = function (ctx, b, l, t) { L.latar(ctx, "gelap", t); uji(ctx, b, l, t, "C4", 0.4, { cps: 22 }); };
  S.b6_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const tB = D.at(b, "Bedanya ada"), tP = D.at(b, "PHP menyebut"), tG = D.at(b, "Go menyebut"), tR = D.at(b, "Rust hanya");
    uji(ctx, b, l, t, "C5", 0.4, { cps: 22, sorot: (s, i) => /message/.test(s) ? { col: L.KOL[i].c === C.balokP3 ? C.kuning : L.KOL[i].c, a: ramp(l, [tP, tR, tG][i], 0.3) } : null });
    L.lencana(ctx, "id bukan angka → tetap 404", 1500, 120, C.kuning, l, D.at(b, "tetap menjawab"), { size: 28, rot: 0.02 });
  };
  S.b6_8 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Pikirkan dulu", l, 0.1, { y: 250, size: 72, kecil: "// ubah satu baris, simpan, berapa detik siap lagi?", aksen: C.kuning });
    L.KOL.forEach((k, i) => { const x = k.x + L.KOLW / 2, a = ramp(l, D.at(b, "Coba tebak") - 0.3 + i * 0.3, 0.5); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
      ctx.fillStyle = C.hitam2; ctx.fillRect(x - 210, 400, 420, 260); ctx.strokeStyle = k.c; ctx.lineWidth = 4; ctx.strokeRect(x - 210, 400, 420, 260);
      L.t(ctx, k.n, x, 460, 36, { weight: 800, color: k.c === C.balokP3 ? C.balokP : k.c, align: "center" }); L.t(ctx, "? detik", x, 590, 64, { mono: true, weight: 800, color: C.inkG, align: "center" }); ctx.restore(); });
    const tU = D.at(b, "Kita ubah"); const d = K.d17data.go_api.lines; L.panelKode(ctx, 560, 720, 800, ['return web.JSON(map[string]string{"laravel1": laravel.Version})'], { size: 22, a: ramp(l, tU, 0.4) * (1 - ramp(l, D.at(b, "Coba tebak") - 0.5, 0.4)), hl: { 0: 1 }, hlCol: C.kuning });
  };
  // penghitung waktu nyata: berhenti di median hasil uji
  S.b6_9 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const t0 = 0.6, M = [0.18, 14.2, 6.0], tt = [D.at(b, "PHP langsung"), D.at(b, "Rust siap"), D.at(b, "Go siap")];
    L.judul(ctx, "Siklus ubah, simpan, siap lagi", l, 0.1, { y: 250, size: 56, kecil: "// median 3 percobaan di laptop uji" });
    L.KOL.forEach((k, i) => { const x = k.x + L.KOLW / 2, el = clamp(l - t0, 0, M[i]), selesai = l - t0 >= M[i];
      ctx.fillStyle = C.hitam2; ctx.fillRect(x - 230, 360, 460, 300); ctx.strokeStyle = selesai ? (k.c === C.balokP3 ? C.balokP : k.c) : "rgba(238,238,236,0.3)"; ctx.lineWidth = selesai ? 6 : 3; ctx.strokeRect(x - 230, 360, 460, 300);
      L.t(ctx, k.n, x, 420, 36, { weight: 800, color: k.c === C.balokP3 ? C.balokP : k.c, align: "center" });
      L.t(ctx, el.toFixed(i ? 1 : 2).replace(".", ",") + " s", x, 560, 88, { mono: true, weight: 800, color: selesai ? C.inkG : C.ink2G, align: "center" });
      // bilah kemajuan
      ctx.fillStyle = "rgba(238,238,236,0.12)"; ctx.fillRect(x - 200, 610, 400, 14); ctx.fillStyle = k.c === C.balokP3 ? C.balokP : k.c; ctx.fillRect(x - 200, 610, 400 * el / 14.2, 14);
      L.t(ctx, ["php artisan serve", "kompilasi ulang (cargo)", "kompilasi ulang (go build)"][i], x, 720, 26, { mono: true, weight: 600, color: C.ink2G, align: "center", a: ramp(l, tt[i], 0.4) }); });
    L.lencana(ctx, "harga pemeriksaan ketat", 1500, 800, C.merah, l, D.at(b, "Inilah harga"), { size: 32, rot: -0.03 });
  };
  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
