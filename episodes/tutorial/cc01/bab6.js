/* CC01 bab 6 — menyetujui rencana (manual), dialog izin membuat file (1 = ya sekali, 2 = ya untuk semua edit, 3 = tidak),
   tiga file jadi, prompt 3 membuka index.html (izin perintah), website pertama, tampilan HP lewat F12 lalu Ctrl+Shift+M. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.cc, C = L.C, L19 = K.d19;
  const { clamp, lerp } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {};
  // waktu rekaman (detik): 190 dialog rencana; 201.05 pilih 2; 210.75 "Do you want to create index.html?"; 213.3 index.html ditulis;
  // 226.27 dialog style.css (pilih 2 -> accept edits); 229.1 style.css; 237.55 script.js tanpa dialog; 243.96 izin perintah node;
  // 255.8 ringkasan ("Yang sudah/belum saya cek"); 267.06 prompt 3; 271.9 izin Start-Process; 281.2 "saya tidak bisa melihat layar"
  S.b6_1 = L.adegan({ m0: 190.2, m1: 190.3, belum: "menyetujui rencana (rekaman laptop)", tuts: [[["2"], "nomor dua,"]],
    sorot: [[/1\. Yes, and use auto mode/, "nomor satu", "rgba(255,200,120,0.5)"], [/2\. Yes, manually approve edits/, "nomor dua,", null]],
    catatan: [["1 = setujui + nyalakan auto mode", "nomor satu", "#FFE1C7"], ["2 = setujui, tiap perubahan file tetap minta izin", "nomor dua,", "#D8F0DF"]] });
  S.b6_2 = L.adegan({ m0: 210.8, m1: 210.9, belum: "dialog izin (rekaman laptop)",
    sorot: [[/Do you want to create/i, "Do you want", null], [/^\s*[>❯]?\s*1\. Yes\s*$/, "nomor satu", "rgba(120,220,150,0.6)"], [/2\. Yes, and switch to accept edits/, "nomor dua", "rgba(120,190,255,0.6)"], [/^\s*3\. No/, "nomor tiga", "rgba(255,150,130,0.6)"]],
    catatan: [["1 = ya, hanya untuk file ini", "nomor satu", "#D8F0DF"], ["2 = ya, lalu pindah ke accept edits (edit berikutnya langsung disetujui)", "nomor dua", "#DCE8F7"], ["3 = tidak", "nomor tiga", "#FFD9CF"]] });
  S.b6_3 = L.adegan({ m0: 210.8, m1: 238.5, mulai: "Untuk file pertama", belum: "memilih izin (rekaman laptop)",
    tuts: [[["1"], "nomor satu."], [["2"], "nomor dua,"]], sorot: [[/accept edits on/, "Lihat tulisan", null], [/Write\(script\.js\)/, "script.js langsung", "rgba(120,220,150,0.6)"]],
    catatan: [["Mode berubah: accept edits", "Lihat tulisan", "#DCE8F7"]] });
  S.b6_4 = L.adegan({ m0: 242, m1: 256.5, belum: "pemeriksaan dan ringkasan (rekaman laptop)",
    sorot: [[/Do you want to proceed/, "meminta izin.", null], [/Yang sudah saya cek/, "apa yang sudah", "rgba(120,220,150,0.6)"], [/Yang belum saya cek/, "belum ia cek,", "rgba(255,150,130,0.6)"]],
    catatan: [["Perintah terminal tetap minta izin, walau mode accept edits", "meminta izin.", "#FFE1C7"], ["Claude jujur: apa yang sudah dan belum dicek", "paling penting.", "#D8F0DF"]] });
  S.b6_5 = L.adegan({ m0: 267, m1: 272.5, mulai: "Ketik prompt ketiga",
    prompt: ["Prompt 3", L.PR[3], "prompt ketiga,", 1180, 620, 700, 34],
    sorot: [[/Do you want to proceed/i, "meminta izin lagi.", null]], catatan: [["Perintah terminal = minta izin lagi", "perintah terminal", "#FFE1C7"]], belum: "prompt 3 (rekaman laptop)" });
  S.b6_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = L.layar("utama"), tW = at(b, "Inilah website", 7), g = ramp(l, tW - 0.5, 0.7);
    if (g < 1) { ctx.save(); ctx.globalAlpha *= 1 - g; const T = L.term(ctx, Ld, 281.4, { w: 1360, tt }); if (Ld) L.stabiloBaris(ctx, T, Ld, 281.4, /tidak bisa melihat layar/, ramp(l, at(b, "tidak bisa melihat", 3), 0.4), { n: 96 }); ctx.restore(); }
    L.web(ctx, "web_t1", 230, 110, 1300, 860, { a: g, gulir: lerp(0, 200, ramp(l, tW + 2, Math.max(2, b.dur - tW - 3))) });
    L.catatan(ctx, "Claude tidak bisa melihat layar → kita yang memeriksa", 1560, 200, { a: ramp(l, at(b, "tidak bisa melihat", 3), 0.5), w: 320, size: 26, warna: "#FFE1C7" });
    L.catatan(ctx, "Website pertama kita!", 1560, 480, { a: ramp(l, tW, 0.5), w: 300, size: 32, warna: "#D8F0DF" });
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
