/* CC01 bab 7 — prompt 4: keranjang + pesan WhatsApp (nomor contoh berisi nol, ganti dengan nomor warungmu), Claude membaca lalu
   mengubah tiga file tanpa bertanya (izin semua edit), hasil di browser, alamat wa.me. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.cc, C = L.C, L19 = K.d19;
  const { clamp, lerp } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  S.b7_1 = L.adegan({ m0: "b7_p4", lama: 6, mulai: "Ketik prompt keempat.", prompt: ["Prompt 4", L.PR[4], "prompt keempat.", 170, 560, 1360, 28],
    catatan: [["Pembeli ingin memesan lebih dari satu menu", "belum bisa memesan", null]], belum: "prompt 4 (rekaman laptop)" });
  S.b7_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tV = at(b, "satu variabel,", 4), tN = at(b, "angka nol.", 7), tG = at(b, "ganti nomor ini", 9), tJ = at(b, "jangan memakai", 13);
    L.kartuPrompt(ctx, "Prompt 4", L.PR[4], 200, 170, 1180, { size: 29 });
    ctx.save(); ctx.globalAlpha *= ramp(l, tV, 0.5); ctx.fillStyle = "#1E1E1E"; ctx.beginPath(); ctx.roundRect(200, 640, 1180, 120, 12); ctx.fill();
    t(ctx, "script.js", 230, 680, 22, { mono: true, weight: 600, color: "#8A8A8A" });
    t(ctx, "const NOMOR_WA = \"6280000000000\";", 230, 734, 36, { mono: true, weight: 600, color: "#D4D4D4" }); ctx.restore();
    L.garisBawah(ctx, 760, 1080, 750, ramp(l, tN, 0.6), { warna: C.kuning });
    L.catatan(ctx, "Nomor contoh. Ganti dengan nomor warungmu sendiri.", 1460, 600, { a: ramp(l, tG, 0.5), w: 320, size: 27 });
    L.catatan(ctx, "Jangan pakai nomor orang lain untuk percobaan!", 1460, 820, { a: ramp(l, tJ, 0.5), w: 320, size: 27, warna: "#FFD9CF" });
    t(ctx, "(nama variabel mengikuti kode buatan Claude)", 790, 800, 22, { weight: 600, color: C.tinta2, align: "center", a: ramp(l, tV + 1, 0.5) });
  };
  // rekaman: 313.8 prompt 4 terkirim; 340.6 Write(script.js); 342.6/350.2 Update index.html, style.css (tanpa dialog: accept edits);
  // 359.7 uji keranjang dengan halaman tiruan di Node; 368.8 izin perintah; 382.5 laporan + contoh pesan WA
  S.b7_3 = L.adegan({ m0: 313.6, m1: 369.2, belum: "Claude mengubah tiga file (rekaman laptop)",
    sorot: [[/accept edits on/, "mode accept edits,", "rgba(120,190,255,0.6)"], [/Do you want to proceed/, "tetap meminta izin.", null]],
    catatan: [["accept edits: file langsung diubah tanpa bertanya", "mode accept edits,", "#DCE8F7"], ["Menjalankan uji di Node = perintah terminal → tetap minta izin", "tetap meminta izin.", "#FFE1C7"]] });
  S.b7_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = L.layar("utama"), tW = at(b, "Di browser,", 12), g = ramp(l, tW - 0.5, 0.7);
    if (g < 1) { ctx.save(); ctx.globalAlpha *= 1 - g; const T = L.term(ctx, Ld, 382.7, { w: 1360, tt });
      if (Ld) { L.stabiloBaris(ctx, T, Ld, 382.7, /Halo Bu Tini, saya mau pesan:/, ramp(l, at(b, "contoh pesan WhatsApp", 2), 0.4), { n: 40, baris: 5 }); L.stabiloBaris(ctx, T, Ld, 382.7, /Total: 4 porsi/, ramp(l, at(b, "empat puluh tiga ribu", 8), 0.4), { n: 40, warna: "rgba(120,220,150,0.7)" }); } ctx.restore(); }
    L.web(ctx, "web_t2", 160, 110, 1060, 860, { a: g, gulir: lerp(0, 300, ramp(l, tW + 1, 5)) });
    L.webHp(ctx, "web_t2_hp_keranjang", 1500, 560, 860, { a: ramp(l, tW + 0.5, 0.6), rot: 0.02, gulir: lerp(0, 900, ramp(l, tW + 2, 5)) });
    L.catatan(ctx, "Tambah / Kurang → porsi dan total berubah", 1290, 900, { a: ramp(l, at(b, "tombol tambah dan kurang", tW + 3), 0.5), w: 400, size: 26 });
  };
  S.b7_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tA = at(b, "alamat wa.me,", 2.5), tI = at(b, "isi pesan.", 5), tH = at(b, "Di HP,", 7);
    L.kartuPrompt(ctx, "Alamat yang dibuka tombol Pesan", "https://wa.me/6280000000000?text=Halo%20Bu%20Tini%2C%20saya%20pesan%3A%20…", 200, 220, 1560, { a: ramp(l, tA - 0.5, 0.5), size: 30 });
    L.garisBawah(ctx, 240, 640, 380, ramp(l, tA, 0.5), { warna: C.biru }); L.garisBawah(ctx, 660, 900, 380, ramp(l, tA + 1, 0.5), { warna: C.kuning }); L.garisBawah(ctx, 920, 1660, 380, ramp(l, tI, 0.5), { warna: C.hijau });
    t(ctx, "alamat", 440, 430, 28, { weight: 700, color: C.biru, align: "center", a: ramp(l, tA, 0.5) }); t(ctx, "nomor", 780, 430, 28, { weight: 700, color: C.jingga, align: "center", a: ramp(l, tA + 1, 0.5) });
    t(ctx, "isi pesan (huruf khusus disandikan)", 1290, 430, 28, { weight: 700, color: C.hijau, align: "center", a: ramp(l, tI, 0.5) });
    L.gelembungChat(ctx, ["Halo Bu Tini, saya pesan:", "…daftar pesanan…", "Total: Rp…"], 700, 560, 520, { a: ramp(l, tH, 0.5), size: 30 });
    t(ctx, "Di HP: aplikasi chat terbuka dengan pesan sudah terisi", 960, 860, 32, { weight: 700, color: C.tinta2, align: "center", a: ramp(l, tH + 0.5, 0.5) });
  };
  L.reg(7, S);
})(typeof window !== "undefined" ? window : globalThis);
