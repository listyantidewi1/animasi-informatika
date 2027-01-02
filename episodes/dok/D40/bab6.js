/* D40 bab 6 — Praktik: peringatan hukum, certificate transparency (buku catatan publik), crt.sh di browser generik,
   kata curiga + skrip, lab 4 server tiruan, hasil asli terminal, putuskan tambal/matikan, taruh di balik login, unduhan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d40, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const TAU = Math.PI * 2;
  const S = {};
  // browser generik (tanpa merek)
  function browser(ctx, x, y, w, h, url, l, t0, isi) { L.anot(ctx, x, y, w, h, l, t0, (ww, hh) => { ctx.fillStyle = "#E8EEF6"; ctx.fillRect(0, 0, ww, 60); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.roundRect(110, 12, ww - 140, 36, 18); ctx.fill();
      [0, 1, 2].forEach(i => { ctx.fillStyle = ["#E26D5A", "#E9B949", "#5BB974"][i]; ctx.beginPath(); ctx.arc(28 + i * 26, 30, 8, 0, TAU); ctx.fill(); });
      t(ctx, url, 130, 38, 22, { mono: true, weight: 600, color: "#3B5578", fit: ww - 180 }); ctx.fillStyle = "#F7FAFD"; ctx.fillRect(0, 60, ww, hh - 60); if (isi) isi(ww, hh); }, { col: "#9AB0CC" }); }
  const LAB = [
    { out: "4 host diperiksa" }, { out: "" },
    { out: "[ ] www.sekolah.example" }, { out: "      status 200 | Server: nginx", col: "#9AB0CC" },
    { out: "[ ] ppdb.sekolah.example" }, { out: "      status 401 | Server: nginx", col: "#9AB0CC" }, { out: "      catatan: minta login (baik)", col: "#5BD18B" },
    { out: "[!] staging.sekolah.example   <- nama: staging", hl: "#FF5A5F", col: "#FF8A8D", tebal: true },
    { out: "      status 200 | Server: Microsoft-IIS/10.0 | X-Powered-By: ASP.NET | X-AspNet-Version: 4.0.30319", col: "#FFC857" },
    { out: "      catatan: IIS/ASP.NET: pastikan pembaruan .NET Framework terbaru terpasang; terbuka tanpa login", col: "#FFC857" },
    { out: "[!] lama.sekolah.example   <- nama: lama", hl: "#FF5A5F", col: "#FF8A8D", tebal: true },
    { out: "      status 200 | Server: Apache/2.4.29 (Ubuntu) | X-Powered-By: PHP/5.6.40", col: "#FFC857" },
    { out: "      catatan: terbuka tanpa login", col: "#FFC857" }, { out: "" },
    { out: "Selesai. 2 server perlu dicek lebih lanjut.", tebal: true }];
  const CMD = "python3 cek_server_lupa.py contoh_subdomain.txt --periksa --peta peta_lab.json";
  S.b6_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.kepala(ctx, "Praktik: mencari server yang terlupakan milik sendiri", l, 0.2);
    // kaca pembesar menyapu denah
    L.gedung(ctx, 820, 580, 1.0, "", tt, { samping: ["?", ""] });
    const an = tt * 0.8, mx = 900 + Math.cos(an) * 160, my = 520 + Math.sin(an) * 80; ctx.save(); ctx.globalAlpha *= ramp(l, 0.6, 0.5); ctx.strokeStyle = C.lampu; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.arc(mx, my, 90, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(mx + 64, my + 64); ctx.lineTo(mx + 150, my + 150); ctx.stroke(); ctx.restore();
  };
  S.b6_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { merah: 0.08 });
    const tK = at(b, "kamu kelola", 5), tI = at(b, "izin tertulis", 8), tH = at(b, "melanggar hukum", 12);
    L.anot(ctx, 200, 260, 1520, 520, l, 0.2, (w, h) => { ctx.fillStyle = C.lampu; ctx.beginPath(); ctx.moveTo(110, 60); ctx.lineTo(180, 180); ctx.lineTo(40, 180); ctx.closePath(); ctx.fill(); t(ctx, "!", 110, 168, 90, { weight: 900, align: "center", color: C.tinta });
      t(ctx, "Wajib diingat", 230, 130, 56, { weight: 900, color: C.lampu });
      L.butir(ctx, "Hanya domain dan server yang kamu kelola", 60, 270, l, tK - 0.5, { size: 42, w: w - 120 });
      L.butir(ctx, "atau yang sudah memberi izin tertulis", 60, 350, l, tI - 0.5, { size: 42, w: w - 120 });
      L.butir(ctx, "Memindai sistem orang lain tanpa izin bisa melanggar hukum, termasuk UU ITE", 60, 430, l, tH - 0.8, { size: 38, w: w - 120, color: C.merah, col: C.merah }); }, { aksen: C.merah, col: C.merah });
  };
  S.b6_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "daftar semua subdomain", 3), tC = at(b, "certificate transparency", 7), tP = at(b, "catatan publik", 9.5);
    L.kepala(ctx, "Langkah 1: daftar semua subdomain", l, 0.1);
    L.anot(ctx, 170, 300, 700, 440, l, tC - 0.3, (w, h) => { t(ctx, "Certificate Transparency", 40, 70, 36, { weight: 900, color: C.lampu, fit: w - 80 }); t(ctx, "catatan publik sertifikat HTTPS", 40, 112, 28, { weight: 700, color: C.garis2 });
      const rows = ["sekolah.example", "www.sekolah.example", "ppdb.sekolah.example", "staging.sekolah.example", "lama.sekolah.example"];
      rows.forEach((s, i) => { const u = ramp(l, tP + i * 0.3, 0.4); ctx.fillStyle = D.hexA(C.garis2, 0.12 * u); ctx.fillRect(36, 150 + i * 54, w - 72, 44); t(ctx, "🔒 " + s, 52, 182 + i * 54, 28, { mono: true, weight: 600, color: C.garis, a: u }); }); });
    // gembok HTTPS → buku
    for (let i = 0; i < 4; i++) { const u = ramp(l, tD + i * 0.4, 0.5); L.server(ctx, 1150 + (i % 2) * 280, 390 + Math.floor(i / 2) * 250, 0.6, tt, { a: u, label: ["www", "ppdb", "staging", "lama"][i] }); L.gembok(ctx, 1230 + (i % 2) * 280, 330 + Math.floor(i / 2) * 250, 0.6, C.hijau); }
    L.jejak(ctx, [[1080, 520], [890, 520]], ramp(l, tP, 0.8), { col: C.hijau, tt });
  };
  S.b6_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tU = at(b, "subdomain uji", 5), tC = at(b, "crt.sh", 10);
    L.kepala(ctx, "Cari di crt.sh", l, 0.1, { kecil: "ketik domain milikmu sendiri" });
    browser(ctx, 240, 300, 1440, 470, "https://crt.sh/?q=sekolah.example", l, tC - 1.5, (w, h) => { t(ctx, "Hasil pencarian sertifikat", 40, 120, 30, { weight: 800, color: C.tinta });
      ["www.sekolah.example", "ppdb.sekolah.example", "staging.sekolah.example", "lama.sekolah.example", "mail.sekolah.example"].forEach((s, i) => { const hl = i === 2 || i === 3, u = ramp(l, tC - 1 + i * 0.2, 0.3);
        if (hl && l > tU) { ctx.fillStyle = D.hexA(C.merah, 0.15); ctx.fillRect(30, 146 + i * 56, w - 60, 48); }
        t(ctx, "2026-0" + (i + 3) + "-1" + i, 50, 180 + i * 56, 26, { mono: true, color: "#5C7396", a: u }); t(ctx, s, 330, 180 + i * 56, 28, { mono: true, weight: 700, color: hl && l > tU ? C.merah2 : C.tinta, a: u }); }); });
  };
  S.b6_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "menandai nama", 2), tS = at(b, "cek_server_lupa", 10);
    L.kepala(ctx, "Langkah 2: tandai nama yang mencurigakan", l, 0.1);
    ["staging", "dev", "test", "uji", "lama", "old"].forEach((s, i) => L.anot(ctx, 170 + (i % 3) * 300, 300 + Math.floor(i / 3) * 150, 260, 110, l, tK + 0.5 + i * 0.35, (w, h) => t(ctx, s, w / 2, 72, 44, { mono: true, weight: 800, align: "center", color: C.merah }), { aksen: C.merah }));
    L.anot(ctx, 1110, 300, 660, 260, l, tS - 0.4, (w, h) => { t(ctx, "cek_server_lupa.py", 40, 80, 42, { mono: true, weight: 800, color: C.lampu, fit: w - 80 }); L.para(ctx, "skrip kecil buatan kami, gratis", 40, 150, 32, w - 80, { weight: 700, color: C.garis2 }); });
  };
  S.b6_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tE = at(b, "empat server tiruan", 5), tB = at(b, "membaca daftar", 9), tH = at(b, "header Server", 12);
    L.kepala(ctx, "Lab: domain contoh, empat server tiruan", l, 0.1, { kecil: "semua berjalan di komputer kami sendiri (127.0.0.1)" });
    const N = [["www", "8001"], ["ppdb", "8002"], ["staging", "8003"], ["lama", "8004"]];
    N.forEach(([n, p], i) => { const x = 280 + i * 260; L.server(ctx, x, 470, 0.75, tt, { a: ramp(l, tE - 0.3 + i * 0.2, 0.4), label: n }); t(ctx, ":" + p, x, 640, 26, { mono: true, weight: 700, align: "center", color: C.garis2, a: ramp(l, tE + i * 0.2, 0.4) }); });
    L.anot(ctx, 1260, 330, 520, 330, l, tH - 0.4, (w, h) => { t(ctx, "HTTP/1.1 200 OK", 30, 70, 28, { mono: true, weight: 700, color: C.hijau }); t(ctx, "Server: Microsoft-IIS/10.0", 30, 130, 26, { mono: true, weight: 700, color: C.lampu, fit: w - 60 });
      t(ctx, "X-Powered-By: ASP.NET", 30, 180, 26, { mono: true, weight: 600, color: C.garis }); t(ctx, "header = label di jawaban server", 30, 270, 24, { weight: 700, color: C.garis2 }); });
    const u = ramp(l, tB, 2); if (u > 0) { const i = Math.min(3, Math.floor(u * 4)); ctx.strokeStyle = C.lampu; ctx.lineWidth = 4; ctx.strokeRect(280 + i * 260 - 80, 340, 160, 290); }
  };
  S.b6_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "dua server", 2), tS = at(b, "Server staging", 4), tL = at(b, "server lama", 9), tT = at(b, "tanpa login", 13);
    const t0 = Math.max(0.1, tD - 2.2);
    const items = [{ at: t0, cmd: CMD, dur: 1.2 }].concat(LAB.map((r, i) => Object.assign({ at: t0 + 1.4 + i * 0.07 }, r)));
    L.terminal(ctx, 130, 150, 1660, 660, items, l, tt, { cwd: "~/cek-server-lupa", size: 25, judul: "Terminal · hasil asli lab", promptAkhir: false });
    // sorot tambahan
    const hl = (y, t1, col) => { const u = ramp(l, t1, 0.4); if (u <= 0) return; ctx.save(); ctx.strokeStyle = D.hexA(col, u); ctx.lineWidth = 5; ctx.strokeRect(136, y, 1648, 104); ctx.restore(); };
    hl(500, tS, C.merah); hl(607, tL, C.merah);
    if (l > tT) L.stempel(ctx, "TANPA LOGIN", 1560, 330, l, tT, { size: 40, rot: -0.06 });
  };
  S.b6_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "memutuskan nasib", 3), tT = at(b, "ditambal", 7), tN = at(b, ".NET Framework", 10), tM = at(b, "dimatikan", 15);
    L.kepala(ctx, "Langkah 3: putuskan nasib setiap server", l, 0.1);
    L.anot(ctx, 200, 300, 700, 450, l, tT - 0.5, (w, h) => { t(ctx, "MASIH DIPAKAI", w / 2, 80, 42, { weight: 900, align: "center", color: C.hijau }); L.server(ctx, w / 2, 240, 0.9, tt, {});
      t(ctx, "tambal", w / 2, 380, 44, { weight: 900, align: "center", color: C.hijau }); t(ctx, "pembaruan .NET Framework Desember", w / 2, 424, 26, { weight: 700, align: "center", color: C.garis2, a: ramp(l, tN - 0.3, 0.4), fit: w - 40 }); }, { aksen: C.hijau });
    L.anot(ctx, 1020, 300, 700, 450, l, tM - 1.5, (w, h) => { t(ctx, "SUDAH TIDAK DIPAKAI", w / 2, 80, 42, { weight: 900, align: "center", color: C.merah, fit: w - 40 }); L.server(ctx, w / 2, 240, 0.9, tt, { debu: 1, mati: ramp(l, tM, 0.6) });
      t(ctx, "matikan", w / 2, 380, 44, { weight: 900, align: "center", color: C.merah, a: ramp(l, tM - 0.2, 0.4) }); }, { aksen: C.merah });
  };
  S.b6_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tL = at(b, "balik login", 4), tV = at(b, "VPN", 6.5), tI = at(b, "siapa saja", 11);
    L.kepala(ctx, "Langkah 4: taruh server uji di balik login", l, 0.1);
    L.ruang(ctx, 1150, 300, 600, 440, ["SERVER UJI", ""], { lampu: 0.3, size: 36, labelY: 50 }); L.server(ctx, 1450, 560, 0.9, tt, {});
    // gerbang
    const u = ramp(l, tL, 0.6); ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = C.malam2; ctx.strokeStyle = C.lampu; ctx.lineWidth = 6; ctx.fillRect(900, 330, 120, 380); ctx.strokeRect(900, 330, 120, 380);
    L.gembok(ctx, 960, 480, 1.0, C.lampu); t(ctx, "VPN / identity-aware proxy", 960, 300, 28, { weight: 800, align: "center", color: C.lampu, a: ramp(l, tV - 0.3, 0.4) }); ctx.restore();
    // orang internet tertahan
    for (let i = 0; i < 4; i++) { const ph = ((tt * 0.35 + i / 4) % 1), x = lerp(220, 860, Math.min(ph * 1.4, 1)), y = 380 + i * 90; L.agen(ctx, x, y, 0.5, tt, { a: ramp(l, tI - 1, 0.5) * (ph > 0.9 ? (1 - ph) * 10 : 1) }); }
    t(ctx, "tidak bisa dibuka langsung dari internet", 540, 780, 30, { weight: 800, align: "center", color: C.garis2, a: ramp(l, tI, 0.5) });
  };
  S.b6_10 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.kepala(ctx, "Unduh gratis (link di deskripsi)", l, 0.1);
    [["cek_server_lupa.py", "skrip pemeriksa"], ["server_tiruan.py", "4 server tiruan untuk latihan"], ["daftar-periksa.pdf", "satu halaman"]].forEach(([f, k], i) =>
      L.anot(ctx, 200 + i * 540, 340, 480, 300, l, 0.6 + i * 0.4, (w, h) => { ctx.strokeStyle = C.lampu; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(w / 2, 60); ctx.lineTo(w / 2, 140); ctx.moveTo(w / 2 - 36, 106); ctx.lineTo(w / 2, 142); ctx.lineTo(w / 2 + 36, 106); ctx.stroke(); ctx.beginPath(); ctx.moveTo(w / 2 - 60, 170); ctx.lineTo(w / 2 + 60, 170); ctx.stroke();
        t(ctx, f, w / 2, 230, 32, { mono: true, weight: 800, align: "center", color: C.garis, fit: w - 40 }); t(ctx, k, w / 2, 270, 26, { weight: 700, align: "center", color: C.garis2, fit: w - 40 }); }));
  };
  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
