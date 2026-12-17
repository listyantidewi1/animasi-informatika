/* CC01 bab 0 — kait: website Warung Bu Tini yang sudah jadi (pembuka "versi jadi dulu"), lalu potongan sesi Claude Code yang
   meminta izin, daftar keterampilan yang didapat penonton, dan label ketik-ikut di GitHub. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.cc, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  const U = () => L.layar("utama");
  S.b0_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "Pembeli bisa", 3.2), tM = at(b, "menambah porsi", 5.2), tT = at(b, "total harganya", 6.6), tW = at(b, "lewat WhatsApp.", 9);
    // browser desktop masuk lalu bergeser ke kiri, HP muncul di kanan
    const u = ramp(l, 0.1, 0.8), geser = ramp(l, tP - 0.4, 0.9);
    L.web(ctx, "web_akhir", lerp(260, 200, geser), lerp(150, 120, u), lerp(1400, 1060, geser), lerp(840, 820, geser), { a: u, gulir: lerp(0, 520, ramp(l, tP, 6)) });
    L.webHp(ctx, "web_hp_keranjang", 1520, 560, 840, { a: ramp(l, tM - 0.6, 0.6), rot: 0.03, gulir: lerp(0, 300, ramp(l, tM, 4)) });
    L.catatan(ctx, "+ porsi, total langsung berubah", 1330, 860, { a: ramp(l, tT - 0.3, 0.5), w: 380, size: 26, rot: -0.03 });
    L.gelembungChat(ctx, ["Halo Bu Tini, saya mau pesan:", "- 2x Nasi Ayam Goreng = Rp30.000", "- 1x Nasi Sayur Lodeh + Tempe = Rp9.000", "Total: 3 porsi, Rp39.000"], 1290, 120, 470, { a: ramp(l, tW - 0.2, 0.5) });
    L.lencana(ctx, "pesan terkirim lewat WhatsApp", 1525, 90, { a: ramp(l, tW, 0.5), warna: C.hijau, align: "center", size: 22 });
  };
  S.b0_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "Kami hanya menulis", 2.2), tC = at(b, "Claude Code membuat", 6.5), tI = at(b, "meminta izin", 12.5);
    t(ctx, "Tidak diketik sendiri", 1720, 160, 34, { weight: 800, color: C.merah, align: "center", a: ramp(l, 0.3, 0.5) });
    L.garisBawah(ctx, 1560, 1880, 182, ramp(l, 0.8, 0.6));
    L.kartuPrompt(ctx, "Permintaan", "Buat website satu halaman untuk Warung Bu Tini, warung makan rumahan di dekat sekolah …", 1560, 240, 330, { a: ramp(l, tK, 0.5), size: 24, ketik: (l - tK) * 40 });
    const Ld = U(), c0 = L.tanda(Ld, "b6_setuju", 0), c1 = L.cari(Ld, /Do you want to create/, c0, c0 + 30);
    const T = L.cuplik(ctx, Ld, c0, c1 + 2, l, tC - 1, tI - tC + 1, { w: 1360, belum: "sesi Claude Code membuat file (rekaman laptop)" });
    if (Ld && l > tI) { const r = L.barisDi(Ld, c1 + 2, /Do you want to create/); if (r >= 0) { const p = L.sel(T, r); L.lingkar(ctx, p.x + 230, p.y + 14, 280, 34, ramp(l, tI, 0.6)); } }
    L.catatan(ctx, "Claude selalu bertanya dulu sebelum mengubah file", 1560, 620, { a: ramp(l, tI + 0.2, 0.5), w: 290, size: 26, warna: "#FFD9CF" });
  };
  S.b0_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    t(ctx, "Setelah menonton video ini, kamu bisa:", 260, 220, 54, { weight: 800, color: C.tinta, a: ramp(l, 0.2, 0.5) });
    const item = [["memasang Claude Code di Windows", "memasang Claude"], ["login dengan akun Claude", "login,"], ["memahami setiap tulisan di layarnya", "memahami setiap"],
      ["membuat website pertamamu dari folder kosong", "membuat website"], ["walaupun belum pernah memakai terminal", "walaupun kamu"]];
    item.forEach(([s, k], i) => { const t0 = at(b, k, 2 + i * 2.5), y = 360 + i * 110, a = ramp(l, t0 - 0.2, 0.4);
      ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.tinta2; ctx.lineWidth = 4; ctx.strokeRect(270, y - 44, 52, 52);
      if (l > t0 + 0.2) t(ctx, "✓", 278, y, 56, { weight: 900, color: i === 4 ? C.jingga : C.hijau, a: ramp(l, t0 + 0.2, 0.3) });
      t(ctx, s, 360, y, 46, { weight: i === 4 ? 700 : 600, color: i === 4 ? C.jingga : C.tinta }); ctx.restore(); });
    L.webHp(ctx, "web_akhir_hp", 1620, 600, 760, { a: ramp(l, 1, 0.8), rot: -0.04 });
  };
  S.b0_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tG = at(b, "tersedia di GitHub", 2.5), tP = at(b, "pojok layar.", 6.5), tL = at(b, "siapkan laptopmu", 10.5), tB = at(b, "bersama-sama.", 14);
    // kartu berkas PROMPT.md seperti halaman GitHub sederhana
    const a = ramp(l, tG - 0.6, 0.6);
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(330, 170); ctx.rotate(-0.01);
    ctx.fillStyle = "#FFFFFF"; ctx.shadowColor = "rgba(60,40,10,0.25)"; ctx.shadowBlur = 26; ctx.shadowOffsetY = 8; ctx.fillRect(0, 0, 1260, 600); ctx.shadowColor = "transparent";
    ctx.fillStyle = "#F6F8FA"; ctx.fillRect(0, 0, 1260, 70); t(ctx, L.REPO + "/" + L.PROMPT, 30, 46, 24, { mono: true, weight: 600, color: C.biru, fit: 1200 });
    t(ctx, "Perintah dan prompt — Claude Code untuk pemula", 40, 140, 40, { weight: 800 });
    ["Memasang: irm https://claude.ai/install.ps1 | iex", "Prompt 1 · Kenalan", "Prompt 2 · Website Warung Bu Tini (plan mode)", "Prompt 3 · Buka di browser",
     "Prompt 4 · Keranjang dan WhatsApp", "Prompt 5 · Periksa script.js", "Prompt 6 · Simpan dengan git", "Prompt 7 · Ungu neon (lalu /rewind)"].forEach((s, i) =>
      t(ctx, "•  " + s, 50, 210 + i * 48, 28, { weight: 600, color: C.tinta2, mono: i === 0, a: ramp(l, tG + i * 0.25, 0.3) }));
    L.selotip(ctx, 630, -4, 200, -0.02); ctx.restore();
    // label "Salin dari" turun ke pojok
    const u = ramp(l, tP - 0.8, 0.8); L.salin(ctx, "Prompt 2", ramp(l, tP - 1.2, 0.4), { x: lerp(560, 160, u), y: lerp(840, 1036, u) });
    L.panahTangan(ctx, 1300, 860, 1000, 1010, ramp(l, tP, 0.6), { lengkung: -60 });
    L.catatan(ctx, "Jeda video kapan saja, lalu ketik bersama", 1520, 600, { a: ramp(l, tL, 0.5), w: 330, size: 28 });
    L.tuts(ctx, ["Space"], 1700, 860, { a: ramp(l, tB - 1, 0.5), tekan: (l > tB && l < tB + 0.4) ? 1 : 0, align: "center" });
    t(ctx, "= jeda", 1700, 940, 28, { weight: 700, color: C.tinta2, align: "center", a: ramp(l, tB - 1, 0.5) });
  };
  L.reg(0, S);
})(typeof window !== "undefined" ? window : globalThis);
