/* CC01 bab 11 — /usage, tips hemat kuota, /exit dan claude -c, ringkasan langkah, langkah berikutnya, penutup (keterbukaan). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.cc, C = L.C, L19 = K.d19;
  const { clamp, lerp } = D, ramp = L19.ramp, at = L.at, t = L.t;
  const S = {}, KX = 1565;
  // rekaman: 640.8 /usage; 641.6 layar Usage (atasnya saja yang ditampilkan: sesi dan mingguan)
  S.b11_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const Ld = L.layar("utama"), tU = at(b, "ketik /usage", 1), tS = at(b, "Batas sesi", 6), tM = at(b, "batas mingguan", 9), tB = at(b, "Bilahnya", 13);
    const T = L.term(ctx, Ld, 641.7, { w: 1360, tt, zoom: { r0: 3, r1: 11, z: 1.6, u: 1, c: 30 } });
    L.tuts(ctx, ["/usage"], KX + 150, 260, { a: ramp(l, tU - 0.3, 0.4), align: "center" });
    L.catatan(ctx, "Sesi: reset tiap 5 jam", KX - 40, 400, { a: ramp(l, tS, 0.5), w: 320, size: 28 });
    L.catatan(ctx, "Mingguan: reset tiap 7 hari", KX - 40, 600, { a: ramp(l, tM, 0.5), w: 320, size: 28, warna: "#DCE8F7" });
    L.catatan(ctx, "Bilah = persen kuota terpakai", KX - 40, 800, { a: ramp(l, tB, 0.5), w: 320, size: 26, warna: "#D8F0DF" });
  };
  S.b11_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    t(ctx, "Tips hemat kuota", 300, 220, 58, { weight: 800 });
    [["Tulis prompt yang jelas sejak awal", "prompt yang jelas"], ["/clear saat berganti pekerjaan", "ketik /clear"], ["Minta rencana dulu untuk pekerjaan besar", "minta rencana"]].forEach(([s, fr], i) => {
      const p = L19.pop(l, at(b, fr, 3 + i * 5) - 0.2); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(300, 360 + i * 170);
      t(ctx, String(i + 1), 0, 60, 100, { weight: 900, color: C.jingga }); t(ctx, s, 110, 50, 48, { weight: 700, mono: false }); ctx.restore(); });
  };
  S.b11_3 = L.adegan({ m0: 650.3, m1: 651.2, lama: 2, mulai: "ketik /exit.", tuts: [[["/exit"], "ketik /exit."]],
    sorot: [[/claude --resume/, "perintah untuk melanjutkan", "rgba(120,190,255,0.6)"]],
    prompt: ["Besok, lanjutkan", "claude -c", "claude -c", 1180, 620, 700, 44], catatan: [["claude -c = teruskan percakapan terakhir", "claude -c", "#D8F0DF"]], belum: "/exit (rekaman laptop)" });
  S.b11_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    t(ctx, "Ringkasan", 300, 200, 58, { weight: 800 });
    const L8 = [["Pasang", "Pasang dengan"], ["Buat folder", "buat folder"], ["Login", "login,"], ["Rencana di plan mode", "minta rencana"], ["Setujui dengan teliti", "setujui perubahan"], ["Uji sendiri", "uji hasilnya"], ["Simpan dengan git", "simpan dengan git"], ["Rewind bila perlu", "pakai rewind"]];
    L8.forEach(([s, fr], i) => { const t0 = at(b, fr, 2 + i * 1.6), x = 300 + (i % 2) * 720, y = 320 + Math.floor(i / 2) * 150, a = ramp(l, t0 - 0.2, 0.4);
      t(ctx, `${i + 1}.`, x, y, 46, { weight: 900, color: C.jingga, a }); t(ctx, s, x + 70, y, 46, { weight: 700, a }); if (l > t0 + 0.5) t(ctx, "✓", x + 600, y, 46, { weight: 900, color: C.hijau, a: ramp(l, t0 + 0.5, 0.3) }); });
  };
  S.b11_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tH = at(b, "di-hosting,", 4), tB = at(b, "Di video berikutnya,", 9);
    t(ctx, "Berikutnya", 300, 220, 58, { weight: 800 });
    L.catatan(ctx, "Hosting: website bisa dibuka orang lain lewat internet (video lain)", 300, 320, { a: ramp(l, tH - 0.5, 0.5), w: 600, size: 34 });
    ["skills", "hooks", "MCP"].forEach((s, i) => { const p = L19.pop(l, tB + 1 + i * 0.6); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(1100 + i * 230, 420); ctx.rotate((i - 1) * 0.04);
      ctx.fillStyle = ["#DCE8F7", "#FFE1C7", "#D8F0DF"][i]; ctx.fillRect(-100, -80, 200, 160); t(ctx, s, 0, 14, 40, { weight: 800, align: "center" }); ctx.restore(); });
    t(ctx, "supaya Claude Code bekerja lebih otomatis", 1330, 600, 30, { weight: 600, color: C.tinta2, align: "center", a: ramp(l, tB + 3, 0.5) });
  };
  S.b11_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "kolom komentar.", 4), tS = at(b, "Sebagai keterbukaan,", 6);
    L.webHp(ctx, "web_akhir_hp", 1500, 560, 860, { a: ramp(l, 0.2, 0.6), rot: 0.03 });
    t(ctx, "Website pertamamu sudah jadi?", 300, 300, 60, { weight: 800, a: ramp(l, 0.3, 0.5) });
    L.catatan(ctx, "Tulis namanya di kolom komentar 💬", 300, 380, { a: ramp(l, tK - 1.5, 0.5), w: 700, size: 40 });
    L19.para(ctx, "Narasi memakai suara sintetis. Sesi pembuatan website adalah sesi Claude Code sungguhan yang direkam di laptop.", 300, 640, 30, 900, { weight: 600, color: C.tinta2, a: ramp(l, tS, 0.5) });
  };
  L.reg(11, S);
})(typeof window !== "undefined" ? window : globalThis);
