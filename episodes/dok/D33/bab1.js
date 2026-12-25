/* D33 bab 1 — Rencana: dua server. Ringkasan D25 (backup terjangkau akun yang sama), susunan toko + gudang, aturan
   "boleh kirim, tidak boleh hapus", restic vs rest-server append-only (celengan), rapikan dari dalam gudang, dua kontainer
   Docker sebagai VPS tiruan, dan label GitHub di pojok layar. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d33, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  S.b1_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 });
    L.judul(ctx, "Video sebelumnya: ransomware Biznet Gio", l, 0.3, { y: 210, size: 58, kecil: "LANJUTAN PRAKTIK", aksen: C.kuning });
    const tK = at(b, "ikut terkunci"), tA = at(b, "akun yang sama");
    L.mesin(ctx, 600, 740, 0.95, "toko", tt, { label: "SERVER", kunci: ramp(l, tK, 0.5), a: ramp(l, 1.0, 0.5) });
    L.mesin(ctx, 1320, 740, 0.95, "gudang", tt, { label: "BACKUP", kunci: ramp(l, tK + 0.4, 0.5), a: ramp(l, 1.3, 0.5) });
    const aA = ramp(l, tA, 0.5); if (aA > 0) { ctx.save(); ctx.globalAlpha *= aA; L.kunci(ctx, 960, 340, 1.2, C.merah);
      ctx.strokeStyle = D.hexA(C.merah, 0.7); ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(930, 370); ctx.lineTo(660, 450); ctx.moveTo(990, 370); ctx.lineTo(1260, 450); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
      D.post(c => L.chip(c, "satu akun bisa menjangkau keduanya", 960, 290, C.merah, aA, { align: "center", sans: true, size: 34 })); }
  };
  S.b1_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t1 = at(b, "Server pertama"), t2 = at(b, "Server kedua");
    L.judul(ctx, "Susunan dua server", l, 0.3, { y: 200, size: 62 });
    L.mesin(ctx, 520, 690, 1.05, "toko", tt, { a: ramp(l, t1, 0.5), glow: l > t1 && l < t2 + 1 ? true : null });
    L.mesin(ctx, 1400, 690, 1.05, "gudang", tt, { a: ramp(l, t2, 0.5), glow: l > t2 ? true : null });
    D.post(c => { L.chip(c, "situs + database", 520, 810, C.toko, ramp(l, at(b, "situs dan database"), 0.4), { align: "center", sans: true, size: 32 });
      L.chip(c, "hanya menyimpan backup", 1400, 810, C.gudang, ramp(l, at(b, "hanya menyimpan"), 0.4), { align: "center", sans: true, size: 32 });
      L.chip(c, "VPS", 520, 255, C.ink2, ramp(l, at(b, "yaitu VPS"), 0.4), { align: "center", size: 30 });
      L.chip(c, "VPS lain", 1400, 255, C.ink2, ramp(l, at(b, "VPS lain"), 0.4), { align: "center", size: 30 }); });
  };
  S.b1_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.judul(ctx, "Aturannya sederhana", l, 0.2, { y: 200, size: 62 });
    L.mesin(ctx, 420, 760, 0.95, "toko", tt); L.mesin(ctx, 1500, 760, 0.95, "gudang", tt);
    const t1 = at(b, "boleh mengirim"), t2 = at(b, "tidak boleh menghapus");
    L.panah(ctx, 610, 430, 1300, 430, C.hijau, ramp(l, t1, 0.9), { label: "kirim backup baru  ✓", lsz: 34, ly: 56 });
    L.panah(ctx, 610, 600, 1300, 600, C.merah, ramp(l, t2, 0.9), { putus: 0.82, label: "hapus atau timpa  ✕", lsz: 34, ly: 56, dash: [22, 14] });
  };
  S.b1_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tR = at(b, "restic berjalan"), tS = at(b, "rest-server berjalan"), tA = at(b, "artinya gudang");
    L.judul(ctx, "Dua program gratis dan open source", l, 0.2, { y: 190, size: 58 });
    L.mesin(ctx, 430, 760, 0.9, "toko", tt, { a: ramp(l, tR - 0.3, 0.4) });
    D.post(c => L.chip(c, "restic  ·  backup terenkripsi", 430, 330, C.toko, ramp(l, tR, 0.4), { align: "center", size: 32 }));
    const aG = ramp(l, tS, 0.5), aC = ramp(l, tA, 0.7);
    L.mesin(ctx, 1420, 760, 0.9, "gudang", tt, { a: aG * (1 - aC) });
    const koin = [tA + 0.6, tA + 1.6, tA + 2.6]; L.celengan(ctx, 1420, 780, 1.0, l, tt, { a: aC, koin, label: "gudang", glow: true });
    L.panah(ctx, 620, 560, 1150, 560, C.kuning, ramp(l, tA + 0.3, 0.8), { label: "data tambahan", lsz: 30 });
    D.post(c => L.chip(c, "rest-server  --append-only", 1420, 330, C.gudang, ramp(l, tS, 0.4), { align: "center", size: 32 }));
  };
  S.b1_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tD = at(b, "disk gudang"), tG = at(b, "dari dalam mesin gudang"), tB = at(b, "bukan dari server toko");
    L.judul(ctx, "Backup lama tetap perlu dihapus", l, 0.2, { y: 190, size: 58 });
    // disk gudang
    const fill = 0.25 + 0.6 * eio(clamp((l - tD + 1) / 2.5)) - 0.45 * ramp(l, tG + 0.6, 1.2);
    L.mesin(ctx, 1300, 760, 0.95, "gudang", tt);
    ctx.fillStyle = "#10182A"; ctx.fillRect(1520, 390, 70, 360); ctx.strokeStyle = C.garis; ctx.lineWidth = 3; ctx.strokeRect(1520, 390, 70, 360);
    ctx.fillStyle = fill > 0.75 ? C.merah : C.gudang; ctx.fillRect(1526, 750 - 354 * fill, 58, 354 * fill - 6);
    t(ctx, "disk", 1555, 790, 28, { mono: true, weight: 700, color: C.ink2, align: "center" });
    // sapu dari dalam gudang
    const aS = ramp(l, tG, 0.5); if (aS > 0) { ctx.save(); ctx.globalAlpha *= aS; ctx.translate(1300, 440); ctx.rotate(Math.sin(tt * 5) * 0.25);
      ctx.strokeStyle = C.kuning; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(0, 40); ctx.stroke(); ctx.fillStyle = C.kuning; ctx.beginPath(); ctx.moveTo(-34, 40); ctx.lineTo(34, 40); ctx.lineTo(46, 90); ctx.lineTo(-46, 90); ctx.closePath(); ctx.fill(); ctx.restore();
      D.post(c => L.chip(c, "dihapus dari dalam gudang", 1300, 320, C.kuning, aS, { align: "center", sans: true, size: 32 })); }
    L.mesin(ctx, 420, 760, 0.95, "toko", tt, { a: ramp(l, tB - 0.4, 0.4) });
    L.panah(ctx, 600, 560, 1080, 560, C.merah, ramp(l, tB, 0.8), { putus: 0.8, dash: [22, 14], label: "toko tidak menghapus", lsz: 30 });
  };
  S.b1_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.2 });
    const tD = at(b, "kontainer Docker"), tU = at(b, "Ubuntu"), tI = at(b, "alamat IP-nya"), tP = at(b, "Perintahnya sama");
    L.judul(ctx, "Dua VPS tiruan di satu komputer", l, 0.2, { y: 190, size: 58 });
    // satu komputer besar
    const aK = ramp(l, 0.8, 0.6); ctx.save(); ctx.globalAlpha *= aK;
    ctx.fillStyle = "#0E1628"; ctx.beginPath(); ctx.roundRect(260, 260, 1400, 520, 24); ctx.fill(); ctx.strokeStyle = "rgba(160,180,220,0.35)"; ctx.lineWidth = 4; ctx.stroke();
    t(ctx, "satu komputer", 300, 312, 30, { mono: true, weight: 700, color: C.ink2 }); ctx.restore();
    [["toko", 560], ["gudang", 1360]].forEach(([m, x], i) => { const a = ramp(l, tD + i * 0.4, 0.5); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
      ctx.strokeStyle = m === "toko" ? C.toko : C.gudang; ctx.lineWidth = 3; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.roundRect(x - 230, 340, 460, 400, 18); ctx.stroke(); ctx.setLineDash([]);
      t(ctx, "kontainer", x - 210, 378, 26, { mono: true, weight: 600, color: C.ink2 }); ctx.restore();
      L.mesin(ctx, x, 660, 0.72, m, tt, { a, label: m.toUpperCase(), ket: false });
      D.post(c => { L.chip(c, "Ubuntu 24.04", x + 120, 378, C.ink2, ramp(l, tU, 0.4), { align: "center", size: 26 });
        L.chip(c, L.IP[m], x, 740, m === "toko" ? C.toko : C.gudang, ramp(l, tI, 0.4), { align: "center", size: 30 }); }); });
    D.post(c => L.chip(c, "perintahnya sama persis dengan di VPS sungguhan", 960, 822, C.hijau, ramp(l, tP, 0.4), { align: "center", sans: true, size: 32 }));
  };
  S.b1_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { gelap: 0.25 });
    L.judul(ctx, "Semua perintah dan file ada di GitHub", l, 0.2, { y: 190, size: 58 });
    const pohon = [["backup-offsite/", 0], ["README.md", 1], ["PERINTAH.md", 1], ["gudang/", 1], ["rest-server.service", 2], ["rapikan-gudang.sh", 2], ["toko/", 1], ["toko.env", 2], ["backup-toko.sh", 2], ["latihan/", 1], ["ransomware_tiruan.sh", 2]];
    const t0 = at(b, "ada di GitHub");
    pohon.forEach(([s, d], i) => { const a = ramp(l, t0 + i * 0.12, 0.3); if (a <= 0) return; const y = 280 + i * 46, x = 180 + d * 44, dir = /\/$/.test(s);
      t(ctx, (d ? "└ " : "") + s, x, y, 32, { mono: true, weight: dir ? 800 : 500, color: dir ? C.gudang : C.ink, a }); });
    const tL = at(b, "pojok layar"), aL = ramp(l, tL, 0.5);
    L.salin("gudang/rest-server.service", aL);
    if (aL > 0) D.post(c => { c.save(); c.globalAlpha *= aL; L.panah(c, 1100, 620, 760, 830, C.kuning, ramp(l, tL + 0.3, 0.7), { lw: 7 });
      L.t(c, "alamat file yang sedang diketik", 1110, 600, 38, { weight: 800, color: C.kuning }); c.restore(); });
    D.post(c => L.chip(c, "salin atau ketik sambil menonton", 1180, 470, C.hijau, ramp(l, at(b, "menyalinnya"), 0.4), { sans: true, size: 34 }));
  };
  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
