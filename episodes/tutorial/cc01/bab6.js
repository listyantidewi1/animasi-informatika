/* CC01 bab 6 — menyetujui rencana (manual), dialog izin membuat file (1 = ya sekali, 2 = ya untuk semua edit, 3 = tidak),
   tiga file jadi, prompt 3 membuka index.html (izin perintah), website pertama, tampilan HP lewat F12 lalu Ctrl+Shift+M. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.cc, C = L.C, L19 = K.d19;
  const { clamp, lerp } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  S.b6_1 = L.adegan({ m0: "b6_setuju", dari: /manually approve/i, g0: -0.6, lama: 3, sorot: [[/manually approve/i, "secara manual", null]],
    catatan: [["Pilih: setujui setiap perubahan secara manual", "Kami memilih", null]], belum: "menyetujui rencana (rekaman laptop)" });
  S.b6_2 = L.adegan({ m0: "b6_setuju", dari: /Do you want to create/i, g0: 0.3, lama: 1,
    sorot: [[/Do you want to create/i, "Do you want", null], [/1\. Yes\s*$/, "nomor satu", "rgba(120,220,150,0.6)"], [/2\. Yes, allow all/i, "nomor dua", "rgba(120,190,255,0.6)"], [/3\. No/i, "nomor tiga", "rgba(255,150,130,0.6)"]],
    catatan: [["1 = ya, sekali ini saja", "nomor satu", "#D8F0DF"], ["2 = ya, dan izinkan semua edit selama sesi ini", "nomor dua", "#DCE8F7"], ["3 = tidak, lalu beri tahu Claude", "nomor tiga", "#FFD9CF"]], belum: "dialog izin (rekaman laptop)" });
  S.b6_3 = L.adegan({ m0: "b6_setuju", dari: /Do you want to create/i, g0: 0.3, lama: 4, mulai: "Untuk file pertama",
    tuts: [[["1"], "nomor satu."], [["2"], "nomor dua,"]], catatan: [["Sudah membaca rencana → boleh lebih cepat", "sudah membaca", null]], belum: "memilih izin (rekaman laptop)" });
  S.b6_4 = L.adegan({ m0: "b6_setuju", m1: "b6_buka", dari: /Do you want to create/i, g0: 2, catatan: [["index.html · style.css · script.js", "tiga file", "#D8F0DF"]], belum: "Claude membuat tiga file (rekaman laptop)" });
  S.b6_5 = L.adegan({ m0: "b6_buka", m1: "b7_p4", sampai: /Do you want to proceed|Do you want to run/i, g1: 0.5, mulai: "Ketik prompt ketiga",
    prompt: ["Prompt 3", L.PR[3], "prompt ketiga,", 1180, 620, 700, 34],
    sorot: [[/Do you want to proceed|Do you want to run/i, "meminta izin lagi.", null]], catatan: [["Perintah terminal = minta izin lagi", "perintah terminal", "#FFE1C7"]], belum: "prompt 3 (rekaman laptop)" });
  S.b6_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    L.web(ctx, "web_t1", 230, 110, 1300, 860, { a: ramp(l, 0.1, 0.6), gulir: lerp(0, 900, ramp(l, 1.2, Math.max(2, b.dur - 2))) });
    L.catatan(ctx, "Website pertama kita!", 1560, 200, { a: ramp(l, 0.8, 0.5), w: 300, size: 32, warna: "#D8F0DF" });
  };
  S.b6_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tF = at(b, "tekan F12", 4), tM = at(b, "Ctrl, Shift, dan M.", 7.5), tH = at(b, "selebar layar HP", 11);
    const u = ramp(l, tM + 0.6, 0.8);
    L.web(ctx, "web_t1", lerp(230, 160, u), 110, lerp(1300, 760, u), 860, { a: 1 - u * 0.15, gulir: 0 });
    L.webHp(ctx, "web_t1_hp", 1280, 560, 860, { a: ramp(l, tH - 0.5, 0.6), gulir: lerp(0, 700, ramp(l, tH + 0.5, 6)) });
    L.tuts(ctx, ["F12"], 1720, 250, { a: ramp(l, tF - 0.4, 0.4), tekan: l > tF && l < tF + 0.4 ? 1 : 0, align: "center" });
    L.tuts(ctx, ["Ctrl", "Shift", "M"], 1700, 400, { a: ramp(l, tM - 0.6, 0.4), tekan: l > tM && l < tM + 0.4 ? 1 : 0, align: "center", size: 26 });
  };
  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
