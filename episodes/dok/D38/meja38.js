/* D38 — benda-benda di "meja audit tagihan": stempel karet, papan klip lima pemeriksaan, kertas tagihan les, jendela browser
   aplikasi Tagihan Les (data dari seeder aplikasi buatan Claude Code), kartu kode PHP berwarna, amplop email, ban berjalan queue,
   panel permintaan Claude Code (tanpa logo), tabung database, tokoh guru, dan halaman error generik. Semua digambar dengan kode. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d38, C = L.C;
  const { clamp, lerp, eio, eout } = D, t = L.t, TAU = Math.PI * 2;
  const SANS = L.SANS, MONO = L.MONO;

  // ---------- warna tinta stempel (di atas kertas) ----------
  const TINTA = { LOLOS: "#23874B", GAGAL: "#C8323A", DIPERBAIKI: "#2B63C0", "TIDAK DINILAI": "#6B6458", DIAUDIT: "#8E3B2E" };
  L.TINTA = TINTA;
  // stempel karet: jatuh dari besar ke ukuran asli, sedikit memantul; tinta agak tidak rata
  L.stempel = function (ctx, s, x, y, l, t0, o = {}) {
    const u = (l - t0) / 0.32; if (u <= 0) return; const col = o.col || TINTA[s] || C.merah, sz = o.size || 54;
    const sc = u < 1 ? lerp(2.3, 1, eout(u)) : 1 + 0.05 * Math.exp(-(u - 1) * 6) * Math.sin((u - 1) * 18);
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot == null ? -0.12 : o.rot); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(u * 2) * (o.a == null ? 0.92 : o.a);
    ctx.font = `900 ${sz}px ${SANS}`; ctx.letterSpacing = sz * 0.08 + "px"; const w = ctx.measureText(s).width + sz * 0.9, h = sz * 1.55; ctx.letterSpacing = "0px";
    ctx.strokeStyle = col; ctx.lineWidth = sz * 0.09; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, sz * 0.18); ctx.stroke();
    ctx.lineWidth = sz * 0.035; ctx.beginPath(); ctx.roundRect(-w / 2 + sz * 0.14, -h / 2 + sz * 0.14, w - sz * 0.28, h - sz * 0.28, sz * 0.1); ctx.stroke();
    t(ctx, s, 0, sz * 0.36, sz, { weight: 900, color: col, align: "center", ls: sz * 0.08 });
    // bintik tinta kosong (tekstur karet)
    ctx.globalCompositeOperation = "destination-out"; let a = (s.length * 97 + 13) % 2147483647; const r = () => (a = (a * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 16; i++) { ctx.fillStyle = `rgba(0,0,0,${0.2 + r() * 0.35})`; ctx.beginPath(); ctx.arc((r() - 0.5) * w, (r() - 0.5) * h, 1 + r() * sz * 0.025, 0, TAU); ctx.fill(); }
    ctx.restore();
  };

  // ---------- papan klip lima pemeriksaan ----------
  L.CEK = ["Data milik guru lain", "Query yang berulang", "Field tersembunyi", "Job berjalan dua kali", "Mode debug di server"];
  L.CEK_KET = ["IDOR · policy", "N+1 · preventLazyLoading", "mass assignment", "queue · idempotent", "APP_DEBUG · .env"];
  // o.hasil[i] = {st, at, st2, at2} (st2 = stempel kedua, mis. DIPERBAIKI di atas GAGAL); o.sorot = indeks baris yang menyala; o.muncul[i] = waktu baris muncul
  L.papan = function (ctx, x, y, s, l, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const W0 = 780, H0 = 980;
    ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.beginPath(); ctx.roundRect(16, 22, W0, H0, 26); ctx.fill();
    const kb = ctx.createLinearGradient(0, 0, W0, H0); kb.addColorStop(0, "#8B5D38"); kb.addColorStop(1, "#6A4326"); ctx.fillStyle = kb; ctx.beginPath(); ctx.roundRect(0, 0, W0, H0, 26); ctx.fill();
    ctx.fillStyle = C.kertas; ctx.fillRect(40, 70, W0 - 80, H0 - 110);
    ctx.fillStyle = "rgba(34,50,79,0.06)"; for (let i = 0; i < 18; i++) ctx.fillRect(40, 190 + i * 44, W0 - 80, 2);
    // penjepit logam
    const jp = ctx.createLinearGradient(0, 10, 0, 100); jp.addColorStop(0, "#E4E1DA"); jp.addColorStop(1, "#8F8B84"); ctx.fillStyle = jp;
    ctx.beginPath(); ctx.roundRect(W0 / 2 - 150, 18, 300, 84, 14); ctx.fill(); ctx.fillStyle = "#5E5A54"; ctx.beginPath(); ctx.roundRect(W0 / 2 - 60, 2, 120, 34, 10); ctx.fill();
    t(ctx, o.judul || "AUDIT · tagihan-les", 80, 165, 34, { weight: 900, color: C.tinta, ls: 1 });
    t(ctx, o.sub || "5 pemeriksaan sebelum dipakai orang lain", 80, 205, 24, { weight: 600, color: C.tinta2 });
    const hasil = o.hasil || [], muncul = o.muncul || [];
    for (let i = 0; i < 5; i++) { const m = muncul[i] == null ? -9 : muncul[i]; const a = clamp((l - m) / 0.4); if (a <= 0) continue;
      const ry = 270 + i * 140; ctx.save(); ctx.globalAlpha *= a;
      if (o.sorot === i) { ctx.fillStyle = "rgba(245,184,65,0.30)"; ctx.fillRect(48, ry - 52, W0 - 96, 120); ctx.fillStyle = "#E0A030"; ctx.fillRect(48, ry - 52, 8, 120); }
      ctx.strokeStyle = C.tinta; ctx.lineWidth = 4; ctx.strokeRect(80, ry - 34, 50, 50);
      t(ctx, String(i + 1), 105, ry + 6, 30, { weight: 900, color: C.tinta2, align: "center", a: 0.5 });
      t(ctx, L.CEK[i], 160, ry, 38, { weight: 800, color: C.tinta, fit: 350 });
      t(ctx, L.CEK_KET[i], 160, ry + 42, 24, { mono: true, weight: 600, color: C.tinta2, fit: 350 });
      const h = hasil[i]; ctx.restore();
      if (h && h.st) { const tick = clamp((l - h.at) / 0.25);
        if (tick > 0 && h.st !== "TIDAK DINILAI") { ctx.save(); ctx.strokeStyle = TINTA[h.st2 && l > h.at2 ? h.st2 : h.st]; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.beginPath();
          if (h.st === "GAGAL" && !(h.st2 && l > h.at2)) { ctx.moveTo(86, ry - 28); ctx.lineTo(86 + 38 * tick, ry - 28 + 38 * tick); ctx.moveTo(124, ry - 28); ctx.lineTo(124 - 38 * tick, ry - 28 + 38 * tick); }
          else { ctx.moveTo(88, ry - 8); ctx.lineTo(102, ry + 8); ctx.lineTo(102 + 30 * tick, ry + 8 - 44 * tick); } ctx.stroke(); ctx.restore(); }
        const redup = h.st2 && l > h.at2 ? 0.35 : 0.92;
        L.stempel(ctx, h.st, 628, h.st2 ? ry - 22 : ry - 4, l, h.at, { size: h.st.length > 8 ? 18 : 30, rot: -0.1 + i * 0.03, a: redup });
        if (h.st2) L.stempel(ctx, h.st2, 632, ry + 26, l, h.at2, { size: 22, rot: 0.05 }); }
    }
    if (o.skor) { const a = clamp((l - o.skor.at) / 0.5); if (a > 0) t(ctx, o.skor.s, W0 - 80, 165, 34, { weight: 900, color: o.skor.col || C.tinta, align: "right", a }); }
    ctx.restore();
  };

  // ---------- kertas tagihan les ----------
  L.INV = [
    { no: "INV-0004", klien: "Ibu Wati (wali Raka & Raisa)", item: [["Les Calistung Raka (4 pertemuan)", 4, 60000], ["Les Calistung Raisa (4 pertemuan)", 4, 60000], ["Buku latihan menulis", 2, 25000]], st: "Draf" },
    { no: "INV-0003", klien: "Bapak Hendra (wali Salsa)", item: [["Les Bahasa Inggris (8 pertemuan)", 8, 75000], ["Try out persiapan ujian", 1, 50000]], st: "Terkirim", telat: true },
    { no: "INV-0002", klien: "Ibu Rina (wali Dimas)", item: [["Les Matematika kelas 7 (4 pertemuan)", 4, 100000]], st: "Terkirim" },
    { no: "INV-0001", klien: "Ibu Rina (wali Dimas)", item: [["Les Matematika kelas 7 (4 pertemuan)", 4, 100000], ["Modul latihan soal", 1, 35000]], st: "Lunas" }];
  L.total = inv => inv.item.reduce((a, [, q, p]) => a + q * p, 0);
  L.rp = n => "Rp" + L.fmt(n);
  const ST_COL = { Draf: "#7C7466", Terkirim: "#2B63C0", Lunas: "#23874B" };
  L.kertasTagihan = function (ctx, x, y, s, inv, l, t0, o = {}) {
    const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y + (1 - p.sp) * 30); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    const W0 = 620, H0 = 300 + inv.item.length * 56;
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(12, 16, W0, H0); ctx.fillStyle = C.kertas; ctx.fillRect(0, 0, W0, H0);
    ctx.fillStyle = o.aksen || C.tinta; ctx.fillRect(0, 0, W0, 14);
    t(ctx, "TAGIHAN LES", 40, 74, 34, { weight: 900, color: C.tinta, ls: 2 }); t(ctx, inv.no, W0 - 40, 74, 30, { mono: true, weight: 800, color: C.tinta2, align: "right" });
    t(ctx, "Kepada", 40, 124, 20, { weight: 700, color: C.tinta2 }); t(ctx, inv.klien, 40, 156, 28, { weight: 800, color: C.tinta, fit: W0 - 80 });
    ctx.fillStyle = "rgba(34,50,79,0.25)"; ctx.fillRect(40, 182, W0 - 80, 2);
    inv.item.forEach(([n, q, pr], i) => { const yy = 222 + i * 56; t(ctx, n, 40, yy, 22, { weight: 600, color: C.tinta, fit: 370 }); t(ctx, `${q} × ${L.fmt(pr)}`, W0 - 40, yy, 22, { mono: true, weight: 600, color: C.tinta2, align: "right" }); });
    const ty = 222 + inv.item.length * 56 + 20; ctx.fillStyle = "rgba(34,50,79,0.25)"; ctx.fillRect(40, ty - 36, W0 - 80, 2);
    t(ctx, "Total", 40, ty, 28, { weight: 800, color: C.tinta }); t(ctx, L.rp(L.total(inv)), W0 - 40, ty, 30, { mono: true, weight: 800, color: C.tinta, align: "right" });
    ctx.restore();
  };

  // ---------- jendela browser aplikasi Tagihan Les ----------
  L.browser = function (ctx, R, url, isi, o = {}) { const { x, y, w, h } = R;
    ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.beginPath(); ctx.roundRect(x + 14, y + 18, w, h, 16); ctx.fill();
    ctx.fillStyle = "#2A221C"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill();
    [0, 1, 2].forEach(i => { ctx.fillStyle = ["#E5534B", "#E8B53E", "#5BBE62"][i]; ctx.beginPath(); ctx.arc(x + 30 + i * 30, y + 30, 9, 0, TAU); ctx.fill(); });
    ctx.fillStyle = "#3B3129"; ctx.beginPath(); ctx.roundRect(x + 130, y + 12, w - 160, 38, 19); ctx.fill();
    const uw = L.t(ctx, "localhost:8000", x + 156, y + 40, 22, { mono: true, weight: 500, color: "#A89C8D" });
    L.t(ctx, url || "/", x + 156 + uw, y + 40, 22, { mono: true, weight: 700, color: o.urlCol || "#F1E9DC" });
    const ax = x + 8, ay = y + 62, aw = w - 16, ah = h - 70; ctx.fillStyle = "#FAF6EF"; ctx.beginPath(); ctx.roundRect(ax, ay, aw, ah, [0, 0, 10, 10]); ctx.fill();
    ctx.fillStyle = "#22324F"; ctx.fillRect(ax, ay, aw, 64);
    t(ctx, "Tagihan Les", ax + 30, ay + 42, 28, { weight: 900, color: "#FFFFFF" });
    t(ctx, "Tagihan", ax + 250, ay + 41, 22, { weight: 700, color: "#FFFFFF" }); t(ctx, "Klien", ax + 360, ay + 41, 22, { weight: 600, color: "#B9C4DA" });
    t(ctx, o.user || "Bu Ani", ax + aw - 30, ay + 41, 22, { weight: 700, color: "#FFFFFF", align: "right" });
    ctx.save(); ctx.beginPath(); ctx.rect(ax, ay + 64, aw, ah - 64); ctx.clip(); if (isi) isi(ax, ay + 64, aw, ah - 64); ctx.restore(); };
  // tabel daftar tagihan (o.sorotKirim = denyut tombol Kirim)
  L.appDaftar = function (ctx, x, y, w, l, o = {}) {
    t(ctx, "Daftar tagihan", x + 30, y + 58, 34, { weight: 900, color: C.tinta });
    ctx.fillStyle = "#22324F"; ctx.beginPath(); ctx.roundRect(x + w - 230, y + 22, 200, 48, 10); ctx.fill(); t(ctx, "+ Tagihan baru", x + w - 130, y + 54, 22, { weight: 800, color: "#FFF", align: "center" });
    const cols = [30, 190, 640, 760, 960], hd = ["Nomor", "Klien", "Item", "Total", "Status"], sx = (w - 60) / 1180;
    hd.forEach((s, i) => t(ctx, s, x + 30 + cols[i] * sx, y + 118, 20, { weight: 800, color: C.tinta2 }));
    L.INV.forEach((inv, r) => { const a = o.muncul ? clamp((l - o.muncul - r * 0.15) / 0.35) : 1; if (a <= 0) return; const ry = y + 170 + r * 70;
      ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = r % 2 ? "#F2EBDF" : "#FFFFFF"; ctx.fillRect(x + 20, ry - 42, w - 40, 66);
      t(ctx, inv.no, x + 30 + cols[0] * sx, ry, 22, { mono: true, weight: 700, color: C.tinta });
      t(ctx, inv.klien, x + 30 + cols[1] * sx, ry, 22, { weight: 600, color: C.tinta, fit: 430 * sx });
      t(ctx, inv.item.length + " item", x + 30 + cols[2] * sx, ry, 22, { weight: 600, color: C.tinta2 });
      t(ctx, L.rp(L.total(inv)), x + 30 + cols[3] * sx, ry, 22, { mono: true, weight: 700, color: C.tinta });
      const sc = ST_COL[inv.st]; ctx.font = `800 19px ${SANS}`; const sw = ctx.measureText(inv.st).width + 26; ctx.fillStyle = D.hexA(sc, 0.15); ctx.beginPath(); ctx.roundRect(x + 30 + cols[4] * sx, ry - 24, sw, 34, 17); ctx.fill();
      t(ctx, inv.st, x + 30 + cols[4] * sx + 13, ry - 1, 19, { weight: 800, color: sc });
      if (inv.telat) t(ctx, "lewat jatuh tempo", x + 30 + cols[4] * sx + sw + 10, ry - 1, 16, { weight: 700, color: "#C8323A" });
      ctx.restore(); });
  };
  // halaman detail tagihan dengan tombol Kirim
  L.appDetail = function (ctx, x, y, w, inv, l, o = {}) {
    t(ctx, "Tagihan " + inv.no, x + 30, y + 58, 34, { weight: 900, color: C.tinta }); t(ctx, inv.klien, x + 30, y + 100, 24, { weight: 600, color: C.tinta2 });
    inv.item.forEach(([n, q, p], i) => { const yy = y + 170 + i * 52; t(ctx, n, x + 30, yy, 22, { weight: 600, color: C.tinta, fit: w - 360 }); t(ctx, `${q} × ${L.fmt(p)}`, x + w - 30, yy, 22, { mono: true, weight: 600, color: C.tinta2, align: "right" }); });
    const ty = y + 190 + inv.item.length * 52; t(ctx, "Total " + L.rp(L.total(inv)), x + w - 30, ty, 28, { weight: 900, color: C.tinta, align: "right" });
    const bx = x + 30, by = ty + 30, pul = o.denyut != null ? 0.5 + 0.5 * Math.sin((l - o.denyut) * 7) : 0;
    ctx.fillStyle = "#C8573A"; ctx.beginPath(); ctx.roundRect(bx, by, 190, 58, 12); ctx.fill(); if (pul > 0 && l > o.denyut) { ctx.strokeStyle = D.hexA("#F5B841", 0.4 + 0.6 * pul); ctx.lineWidth = 5; ctx.stroke(); }
    t(ctx, "Kirim ✉", bx + 95, by + 38, 26, { weight: 900, color: "#FFF", align: "center" });
    return { bx: bx + 95, by: by + 29 };
  };

  // ---------- kartu kode PHP berwarna ----------
  const KW = /\b(public|private|function|return|if|new|class|null|fn|use|static|const|true|false|void|bool|int)\b/g;
  function warnaPHP(s) {
    if (/^\s*(\/\/|\*|\/\*\*|#)/.test(s)) return [[s, "#9C8F80"]];
    const out = []; let i = 0; const re = /('[^']*'|"[^"]*"|\$[A-Za-z_]+|\b(?:public|private|function|return|if|new|class|null|fn|use|static|const|true|false|void|bool|int)\b|->[A-Za-z_]+|::[A-Za-z_]+|#\[[A-Za-z]+)/g; let m;
    while ((m = re.exec(s))) { if (m.index > i) out.push([s.slice(i, m.index), C.out]); const k = m[0];
      out.push([k, k[0] === "'" || k[0] === '"' ? "#A6E37F" : k[0] === "$" ? "#8CC8FF" : k.startsWith("->") || k.startsWith("::") ? "#F5D28A" : k.startsWith("#[") ? "#F0A07A" : "#E79BD0"]); i = m.index + k.length; }
    if (i < s.length) out.push([s.slice(i), C.out]); return out; }
  void KW;
  // o.sorot = {idx: waktu} atau [idx]; o.label = chip kanan atas; o.coret = {idx: waktu} garis merah; o.size
  L.kode = function (ctx, x, y, w, judul, lines, l, t0, o = {}) { const sz = o.size || 28, lh = sz * 1.5, h = 84 + lines.length * lh + 24, aks = o.aksen || C.lampu;
    L.kartu(ctx, x, y, w, h, aks, l, t0, () => {
      t(ctx, judul, x + 36, y + 54, 26, { mono: true, weight: 800, color: aks, fit: w - 120 - (o.label ? 380 : 0) });
      if (o.label) L.chip(ctx, o.label, x + w - 30, y + 46, o.labelCol || C.kuning, 1, { size: 21, sans: true, align: "right" });
      const sor = Array.isArray(o.sorot) ? Object.fromEntries(o.sorot.map(i => [i, o.hlAt != null ? o.hlAt : t0 + 0.5])) : (o.sorot || {});
      lines.forEach((s, i) => { const by = y + 84 + (i + 0.78) * lh;
        if (sor[i] != null) { const a = clamp((l - sor[i]) / 0.4); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; const hc = (o.hlCol && o.hlCol[i]) || C.kuning; ctx.fillStyle = D.hexA(hc, 0.2); ctx.fillRect(x + 20, by - sz * 0.98, w - 40, lh); ctx.fillStyle = hc; ctx.fillRect(x + 20, by - sz * 0.98, 6, lh); ctx.restore(); } }
        let cx = x + 44; warnaPHP(s).forEach(([p, c]) => { cx += L.t(ctx, p, cx, by, sz, { mono: true, weight: 500, color: c }); });
        if (o.coret && o.coret[i] != null) { const u = clamp((l - o.coret[i]) / 0.4); if (u > 0) { ctx.strokeStyle = C.merah; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 40, by - sz * 0.3); ctx.lineTo(x + 40 + (w - 80) * u, by - sz * 0.3); ctx.stroke(); } } });
    }, o); return h; };

  // ---------- amplop email ----------
  L.amplop = function (ctx, x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(-56, -32, 120, 80); ctx.fillStyle = o.col || C.kertas; ctx.fillRect(-60, -38, 120, 80);
    ctx.strokeStyle = "rgba(34,50,79,0.45)"; ctx.lineWidth = 3; ctx.strokeRect(-60, -38, 120, 80); ctx.beginPath(); ctx.moveTo(-60, -38); ctx.lineTo(0, 8); ctx.lineTo(60, -38); ctx.stroke();
    if (o.n) { ctx.fillStyle = C.merah; ctx.beginPath(); ctx.arc(54, -36, 20, 0, TAU); ctx.fill(); t(ctx, String(o.n), 54, -28, 24, { weight: 900, color: "#FFF", align: "center" }); }
    ctx.restore(); };
  // ---------- kotak surat wali murid ----------
  L.kotakSurat = function (ctx, x, y, s, nama, n, l, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = "#3E5A7A"; ctx.beginPath(); ctx.roundRect(-110, -120, 220, 190, [80, 80, 10, 10]); ctx.fill(); ctx.fillStyle = "#1C2838"; ctx.fillRect(-70, -40, 140, 18);
    ctx.fillStyle = "#6B4A2E"; ctx.fillRect(-14, 70, 28, 110); t(ctx, nama, 0, 230, 28, { weight: 800, color: C.ink, align: "center" });
    for (let i = 0; i < n; i++) L.amplop(ctx, -40 + i * 46, -150 - i * 10, 0.6, { rot: -0.2 + i * 0.25 });
    if (o.hitung) t(ctx, o.hitung, 0, 276, 34, { weight: 900, color: o.hitungCol || C.kuning, align: "center" }); ctx.restore(); };

  // ---------- ban berjalan queue: jobs = [{label, at (masuk), done (selesai)}]; worker di kanan ----------
  L.ban = function (ctx, x, y, w, l, tt, jobs, o = {}) {
    ctx.fillStyle = "#1A140F"; ctx.beginPath(); ctx.roundRect(x, y, w, 60, 30); ctx.fill(); ctx.strokeStyle = "#4A3A2C"; ctx.lineWidth = 4; ctx.stroke();
    const off = (o.diam ? 0 : tt * 60) % 60; ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, 60, 30); ctx.clip(); ctx.strokeStyle = "#3A2E24"; ctx.lineWidth = 6;
    for (let k = -1; k < w / 60 + 1; k++) { const xx = x + k * 60 + off; ctx.beginPath(); ctx.moveTo(xx, y + 6); ctx.lineTo(xx - 20, y + 54); ctx.stroke(); } ctx.restore();
    t(ctx, o.judul || "queue: jobs", x + 20, y - 18, 24, { mono: true, weight: 700, color: C.ink2 });
    const wx = x + w + 30; ctx.fillStyle = "#2E241B"; ctx.beginPath(); ctx.roundRect(wx, y - 80, 230, 200, 18); ctx.fill(); ctx.strokeStyle = C.lampu; ctx.lineWidth = 3; ctx.stroke();
    t(ctx, "worker", wx + 115, y - 36, 26, { mono: true, weight: 800, color: C.lampu, align: "center" });
    const gi = (o.gear == null ? tt : o.gear) * 2; ctx.save(); ctx.translate(wx + 115, y + 40); ctx.rotate(gi); ctx.fillStyle = C.lampu; for (let k = 0; k < 8; k++) { ctx.rotate(TAU / 8); ctx.fillRect(-7, -48, 14, 18); } ctx.beginPath(); ctx.arc(0, 0, 34, 0, TAU); ctx.fill(); ctx.fillStyle = "#2E241B"; ctx.beginPath(); ctx.arc(0, 0, 14, 0, TAU); ctx.fill(); ctx.restore();
    jobs.forEach((j, i) => { if (l < j.at) return; const tEnd = j.done != null ? j.done : 1e9, u = clamp((l - j.at) / Math.max(0.3, tEnd - j.at - 0.2)), slot = x + 40 + i * 0;
      const jx = lerp(slot + (o.antre ? (jobs.length - 1 - i) * 250 : 0), x + w - 220, eio(u)); if (l > tEnd) return; ctx.save(); ctx.translate(jx, y - 64);
      ctx.fillStyle = "#C79A62"; ctx.beginPath(); ctx.roundRect(0, 0, 210, 66, 8); ctx.fill(); ctx.strokeStyle = "#7A5A35"; ctx.lineWidth = 3; ctx.stroke();
      t(ctx, j.label || "SendInvoiceToClient", 105, 28, 17, { mono: true, weight: 800, color: "#2A1E10", align: "center", fit: 196 }); t(ctx, j.sub || "INV-0001", 105, 54, 19, { mono: true, weight: 700, color: "#5A3E20", align: "center" }); ctx.restore(); });
    return { wx: wx + 115, wy: y + 40 };
  };

  // ---------- panel permintaan ke Claude Code (gaya terminal, tanpa logo) ----------
  // baris = teks permintaan (dipecah otomatis); o.ketik = [t0, durasi]; o.sorot = [{s, at, col}] potongan teks yang digarisbawahi
  L.panelClaude = function (ctx, R, baris, l, o = {}) { const { x, y, w, h } = R, sz = o.size || 30, lh = sz * 1.42;
    ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.beginPath(); ctx.roundRect(x + 14, y + 16, w, h, 16); ctx.fill();
    ctx.fillStyle = "#15110E"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = D.hexA(C.lampu, 0.6); ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = "#231A13"; ctx.beginPath(); ctx.roundRect(x, y, w, 52, [16, 16, 0, 0]); ctx.fill();
    ctx.font = `800 22px ${SANS}`; const bw = ctx.measureText("CLAUDE CODE").width + 34; ctx.fillStyle = C.lampu; ctx.beginPath(); ctx.roundRect(x + 12, y + 11, bw, 30, 15); ctx.fill();
    t(ctx, "CLAUDE CODE", x + 29, y + 34, 22, { weight: 800, color: "#1A120A" }); t(ctx, o.judul || "~/tagihan-les · Opus 5.5", x + w / 2, y + 34, 22, { mono: true, weight: 600, color: C.ink2, align: "center" });
    const lines = []; baris.forEach(p => { if (p === "") { lines.push(""); return; } L.wrap(ctx, p, sz, w - 110, {}).forEach(s => lines.push(s)); });
    const total = lines.join("").length, k = o.ketik ? Math.floor(total * clamp((l - o.ketik[0]) / o.ketik[1])) : total;
    let used = 0; const by0 = y + 52 + 36 + sz;
    t(ctx, ">", x + 30, by0, sz, { mono: true, weight: 800, color: C.lampu });
    lines.forEach((s, i) => { const n = clamp(k - used, 0, s.length); used += s.length; if (n <= 0 && s !== "") return; const by = by0 + i * lh - (o.gulir || 0); if (by < y + 70 || by > y + h - 10) return;
      L.t(ctx, s.slice(0, n), x + 70, by, sz, { weight: 500, color: C.ink });
      (o.sorot || []).forEach(sr => { const j = s.indexOf(sr.s); if (j < 0 || l < sr.at) return; ctx.font = `500 ${sz}px ${SANS}`; const x0 = x + 70 + ctx.measureText(s.slice(0, j)).width, ww = ctx.measureText(sr.s).width * clamp((l - sr.at) / 0.4);
        ctx.fillStyle = D.hexA(sr.col || C.kuning, 0.25); ctx.fillRect(x0 - 4, by - sz * 0.9, ww + 8, sz * 1.2); ctx.fillStyle = sr.col || C.kuning; ctx.fillRect(x0, by + 8, ww, 4); }); });
    return lines.length;
  };

  // ---------- tabung database ----------
  L.db = function (ctx, x, y, s, label, col, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); col = col || C.biru;
    ctx.fillStyle = D.hexA(col, 0.22); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, -70, 90, 26, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-90, -70); ctx.lineTo(-90, 70); ctx.ellipse(0, 70, 90, 26, 0, Math.PI, 0, true); ctx.lineTo(90, -70); ctx.fill(); ctx.stroke();
    [-20, 30].forEach(yy => { ctx.beginPath(); ctx.ellipse(0, yy, 90, 26, 0, 0, Math.PI); ctx.stroke(); });
    if (label) t(ctx, label, 0, 150, 30, { weight: 800, color: o.labelCol || C.ink, align: "center" }); ctx.restore(); };

  // ---------- tokoh guru (orisinal, sederhana): o.jilbab ----------
  L.guru = function (ctx, x, y, s, nama, col, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-80, 40, 160, 120, [70, 70, 14, 14]); ctx.fill();
    ctx.fillStyle = "#E2B48C"; ctx.beginPath(); ctx.arc(0, -20, 54, 0, TAU); ctx.fill();
    if (o.jilbab) { ctx.fillStyle = o.jilbab; ctx.beginPath(); ctx.arc(0, -26, 62, Math.PI * 0.95, Math.PI * 2.05); ctx.lineTo(56, 40); ctx.lineTo(-56, 40); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#E2B48C"; ctx.beginPath(); ctx.ellipse(0, -12, 40, 44, 0, 0, TAU); ctx.fill(); }
    else { ctx.fillStyle = "#2B1E16"; ctx.beginPath(); ctx.arc(0, -36, 56, Math.PI * 1.05, Math.PI * 1.95); ctx.fill(); }
    ctx.fillStyle = "#2B1E16"; [-18, 18].forEach(ex => { ctx.beginPath(); ctx.arc(ex, -16, 6, 0, TAU); ctx.fill(); });
    ctx.strokeStyle = "#8A4A30"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 18, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
    if (o.kacamata) { ctx.strokeStyle = "#2B1E16"; ctx.lineWidth = 4; [-18, 18].forEach(ex => { ctx.beginPath(); ctx.arc(ex, -16, 15, 0, TAU); ctx.stroke(); }); }
    if (nama) { ctx.font = `800 30px ${SANS}`; const w = ctx.measureText(nama).width + 36; ctx.fillStyle = "rgba(20,14,10,0.92)"; ctx.beginPath(); ctx.roundRect(-w / 2, 176, w, 48, 24); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke(); t(ctx, nama, 0, 211, 30, { weight: 800, color: C.ink, align: "center" }); }
    ctx.restore(); };

  // ---------- halaman error generik (mode debug menyala) ----------
  L.halError = function (ctx, R, l, t0) { const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a;
    L.browser(ctx, R, "/invoices/abc", (x, y, w, h) => { ctx.fillStyle = "#FFF4F2"; ctx.fillRect(x, y, w, h);
      t(ctx, "ErrorException", x + 40, y + 70, 40, { weight: 900, color: "#B3261E" }); t(ctx, "Undefined array key \"total\"", x + 40, y + 120, 28, { mono: true, weight: 600, color: C.tinta });
      t(ctx, "app/Http/Controllers/InvoiceController.php : 41", x + 40, y + 170, 22, { mono: true, weight: 600, color: C.tinta2 });
      ctx.fillStyle = "#2A221C"; ctx.fillRect(x + 40, y + 196, w - 80, 190);
      ["39      $invoice->load('items');", "40      $data = $request->validated();", "41  ➜   $sum = $data['total'];", "42      // ..."].forEach((s, i) => t(ctx, s, x + 64, y + 240 + i * 40, 22, { mono: true, weight: 500, color: i === 2 ? "#FF8A8A" : "#E3DCD1" }));
      t(ctx, "Environment", x + 40, y + 430, 22, { weight: 800, color: C.tinta2 });
      ["APP_ENV  local", "DB_CONNECTION  mysql", "DB_DATABASE  tagihan_les", "MAIL_HOST  smtp.…"].forEach((s, i) => t(ctx, s, x + 40 + (i % 2) * 460, y + 470 + Math.floor(i / 2) * 36, 22, { mono: true, weight: 600, color: C.tinta }));
    }, { urlCol: "#FFB3A8" }); ctx.restore(); };
})(typeof window !== "undefined" ? window : globalThis);
