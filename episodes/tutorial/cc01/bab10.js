/* CC01 bab 10 — git (prompt 6, tiap perintah minta izin), perubahan yang tidak disukai (prompt 7 ungu neon), /rewind
   (pilih pesan, kembalikan kode dan percakapan), Esc dua kali, batas rewind: file yang diubah lewat perintah terminal tidak ikut. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.cc, C = L.C, L19 = K.d19;
  const { clamp, lerp } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {}, KX = 1565;
  S.b10_1 = L.adegan({ m0: "b10_git", lama: 6, mulai: "Ketik prompt keenam.", prompt: ["Prompt 6", L.PR[6], "prompt keenam.", 1180, 560, 700, 26],
    catatan: [["git mencatat setiap versi file", "Git mencatat", null]], belum: "prompt 6 (rekaman laptop)" });
  // rekaman: 506.1 prompt 6 terkirim; 510.6 cek git; 517.1 git init + add; 525.4 commit; 536.0 pesan commit + catatan
  S.b10_2 = L.adegan({ m0: 506, m1: 536.3, sorot: [[/Do you want to proceed/i, "meminta izin", null], [/Pesan commit-nya:/, "Pesan commit-nya", "rgba(120,220,150,0.6)"]],
    catatan: [["cek git · git init · git add · git commit", "memeriksa dulu", null], ["Tiap perintah git minta izin", "meminta izin", "#FFE1C7"]], belum: "Claude menjalankan git (rekaman laptop)" });
  S.b10_3 = L.adegan({ m0: "b10_ungu", lama: 6, mulai: "Ketik prompt ketujuh,", prompt: ["Prompt 7", L.PR[7], "prompt ketujuh,", 1180, 560, 700, 30],
    catatan: [["Percobaan: perubahan yang nanti dibatalkan", "tidak kita sukai.", "#FFE1C7"]], belum: "prompt 7 (rekaman laptop)" });
  // rekaman: 551.2 prompt 7 terkirim; 554.4 cari kode warna; 585.2 Write(style.css); 588.3 cek kontras; 597.1 buka browser; 608.9 ringkasan
  S.b10_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = L.layar("utama"), tH = at(b, "Hasilnya seperti ini.", 10), g = ramp(l, tH - 0.5, 0.7);
    if (g < 1) { ctx.save(); ctx.globalAlpha *= 1 - g; const ct = L.peta(l - 0.3, 551, 598, Math.max(2, tH - 1)), T = L.cuplik(ctx, Ld, 551, 598, l, 0.3, Math.max(2, tH - 1), { w: 1360, tt });
      if (Ld) L.stabiloBaris(ctx, T, Ld, ct, /contrast/i, ramp(l, at(b, "menghitung kontras", 5), 0.4), { n: 80 }); ctx.restore(); }
    L.web(ctx, "web_ungu", 160, 110, 1060, 860, { a: g, gulir: lerp(0, 200, ramp(l, tH + 1, 4)) });
    L.webHp(ctx, "web_ungu_hp", 1500, 560, 860, { a: ramp(l, tH + 0.5, 0.6), rot: 0.02, gulir: lerp(0, 1800, ramp(l, at(b, "tombol WhatsApp", tH + 3) - 1, 2)) });
    L.catatan(ctx, "Tombol WhatsApp ikut ungu", 1290, 920, { a: ramp(l, at(b, "tombol WhatsApp", tH + 3), 0.5), w: 360, size: 26, warna: "#F3D9F2" });
  };
  // rekaman: 620.5 /rewind; 621.2 daftar pesan (current); 625.2 pesan ganti warna terpilih; 627.7 pilihan Restore
  S.b10_5 = L.adegan({ m0: 620.3, m1: 628.3, mulai: "ketik /rewind.", tuts: [[["/rewind"], "ketik /rewind."], [["↑"], "Tekan panah atas"], [["Enter"], "lalu tekan Enter."]],
    sorot: [[/[>❯] Ganti semua warna/, "Tekan panah atas", "rgba(220,150,255,0.55)"], [/style\.css/, "yaitu style.css.", "rgba(120,190,255,0.6)"], [/1\. Restore code and conversation/i, "Pilih nomor satu,", null]],
    catatan: [["Pilih pesan yang ingin dibatalkan", "Tekan panah atas", null], ["1 = Restore code and conversation", "Pilih nomor satu,", "#D8F0DF"]], belum: "/rewind (rekaman laptop)" });
  S.b10_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tT = at(b, "Teks permintaan tadi", 6), tC = at(b, "Ctrl dan C.", 13), u = ramp(l, 1, 0.8), g = ramp(l, tT - 0.5, 0.6);
    if (g < 1) { ctx.save(); ctx.globalAlpha *= 1 - g;
      L.web(ctx, "web_ungu", 160, 160, 760, 620, { a: 1 - u * 0.5 }); L.web(ctx, "web_kembali", 1000, 160, 760, 620, { a: ramp(l, 0.6, 0.5) });
      L.panahTangan(ctx, 880, 860, 1100, 860, ramp(l, 0.8, 0.6), { lengkung: 30, warna: C.hijau }); t(ctx, "/rewind", 990, 950, 34, { mono: true, weight: 800, color: C.hijau, align: "center", a: ramp(l, 1, 0.4) }); ctx.restore(); }
    if (g > 0) { ctx.save(); ctx.globalAlpha *= g; const Ld = L.layar("utama"), ct = l < tC + 0.2 ? 632 : 639.4, T = L.term(ctx, Ld, ct, { w: 1360, tt });
      if (Ld && l < tC + 0.2) L.stabiloBaris(ctx, T, Ld, ct, /^> Ganti semua warna/, 1, { n: 70, warna: "rgba(220,150,255,0.55)" });
      L.tuts(ctx, ["Ctrl", "C"], KX + 150, 300, { a: ramp(l, tC - 0.6, 0.4), tekan: l > tC && l < tC + 0.35 ? 1 : 0, align: "center" });
      L.catatan(ctx, "Teks permintaan muncul lagi di kotak ketik", KX - 40, 440, { a: ramp(l, tT, 0.5), w: 320, size: 26 }); ctx.restore(); }
  };
  S.b10_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tE = at(b, "Escape dua kali.", 3), tH = at(b, "hanya mengembalikan", 6), tT = at(b, "perintah terminal", 11), tG = at(b, "jaring pengaman", 18);
    L.tuts(ctx, ["Esc", "Esc"], 600, 260, { a: ramp(l, tE - 0.5, 0.4), tekan: (l > tE && l < tE + 0.25) || (l > tE + 0.4 && l < tE + 0.65) ? 1 : 0, align: "center" });
    t(ctx, "= buka menu rewind", 980, 275, 36, { weight: 700, color: C.tinta2, a: ramp(l, tE, 0.4) });
    const kol = (x, j, s, ok, t0) => { const p = L19.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, 400); ctx.fillStyle = "#FFFFFF"; ctx.shadowColor = "rgba(60,40,10,0.2)"; ctx.shadowBlur = 16; ctx.fillRect(0, 0, 640, 300); ctx.shadowColor = "transparent";
      t(ctx, ok ? "✓" : "✗", 40, 100, 80, { weight: 900, color: ok ? C.hijau : C.merah }); t(ctx, j, 140, 90, 38, { weight: 800 }); L19.para(ctx, s, 140, 160, 30, 460, { weight: 600, color: C.tinta2 }); ctx.restore(); };
    kol(260, "Ikut dikembalikan", "file yang diubah lewat alat edit Claude", true, tH);
    kol(1000, "Tidak ikut", "file yang hanya diubah oleh perintah terminal", false, tT);
    L.catatan(ctx, "Jaring pengaman utama tetap git.", 700, 780, { a: ramp(l, tG - 0.5, 0.5), w: 560, size: 40, warna: "#D8F0DF" });
  };
  L.reg(10, S);
})(typeof window !== "undefined" ? window : globalThis);
