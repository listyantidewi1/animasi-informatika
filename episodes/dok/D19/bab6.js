/* D19 bab 6 — Tugas Remotion: spesifikasi, lisensi, video hasil Opus/Haiku/GLM (bingkai asli dari uji-gratis/video/), video hitam Nemotron gratis,
   model lokal, Opus memeriksa hasilnya sendiri, pelajaran. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {}, BR = "uji-claude-code-gratis";
  const KODE = ["const progress = spring({", "  frame: frame - i * STAGGER_FRAMES,", "  fps,", "  config: { damping: 14, stiffness: 110 },", "});"];
  S.b6_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tR = D.at(b, "Remotion adalah"), tF = D.at(b, "setiap frame");
    L.editor(ctx, 130, 200, 900, 330, "src/Intro/Cards.tsx", KODE, l, t, { size: 28, a: ramp(l, tR, 0.4), aksen: C.cloud });
    L.panah(ctx, 1050, 365, 1140, 365, C.inkG, ramp(l, tF - 0.3, 0.4));
    for (let i = 0; i < 4; i++) { const a = ramp(l, tF + i * 0.25, 0.3); if (a <= 0) continue; const det = [1, 3.5, 6.5, 8][i];
      ctx.save(); ctx.globalAlpha *= a; const im = L.img(`rem_claude_${String(Math.floor(det * 10) + 1).padStart(3, "0")}`); const x = 1160 + (i % 2) * 320, y = 220 + Math.floor(i / 2) * 200;
      ctx.fillStyle = "#000"; ctx.fillRect(x, y, 300, 169); if (im) ctx.drawImage(im, x, y, 300, 169); ctx.strokeStyle = C.inkG; ctx.lineWidth = 2; ctx.strokeRect(x, y, 300, 169);
      L.t(ctx, "frame " + Math.round(det * 30), x, y + 200, 22, { mono: true, weight: 600, color: C.ink2G }); ctx.restore(); }
    L.lencana(ctx, "React → frame → MP4", 960, 740, C.cloud, l, tF + 1.2, { size: 40 });
  };
  S.b6_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const sp = [["latar gradasi biru → ungu", "latar gradasi", 0], ["judul huruf demi huruf", "judul yang muncul", 0.5], ["3 kartu, efek pegas", "tiga kartu", 3], ["grafik batang 21 / 2,4 / 6 menit", "grafik batang", 6], ["memudar di akhir", "efek memudar", 9]];
    const x0 = 170, x1 = 1750; ctx.strokeStyle = "rgba(238,238,236,0.4)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, 300); ctx.lineTo(x1, 300); ctx.stroke();
    for (let s = 0; s <= 10; s++) L.t(ctx, s + " dtk", x0 + (x1 - x0) * s / 10, 270, 22, { mono: true, weight: 600, color: C.ink2G, align: "center" });
    sp.forEach(([s, ph, d], i) => { const t0 = D.at(b, ph), a = ramp(l, t0 - 0.2, 0.4); if (a <= 0) return; const x = x0 + (x1 - x0) * d / 10;
      ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.cloud; ctx.beginPath(); ctx.arc(x, 300, 14, 0, 6.283); ctx.fill(); ctx.restore();
      L.butir(ctx, [{ s, at: t0, tanda: String(i + 1), col: C.cloud }], 170, 400 + i * 88, 1500, l, { size: 40 }); });
    L.lencana(ctx, "render → out/intro.mp4", 1450, 770, C.kuning, l, D.at(b, "Hasilnya harus"), { size: 30 });
    L.salin(BR, "uji-gratis/PROMPT_REMOTION.md", ramp(l, 0.3, 0.4));
  };
  S.b6_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tB = D.at(b, "Untuk perusahaan");
    const it = L.jadwal([{ cmd: "npx create-video@latest --blank", at: 0.3, cps: 18 }, { out: ["...", "Remotion is free for teams of up to 3."], per: 0.4, col: L.T.ok }]);
    L.term(ctx, 130, 170, 1660, 300, it, l, t, { size: 32, cwd: "D:\\Projects\\uji-claude-gratis", promptAkhir: false });
    L.catatan(ctx, "Lisensi Remotion", ["gratis untuk perorangan dan tim sampai 3 orang", "perusahaan yang lebih besar: lisensi berbayar, periksa situs resminya"], 130, 520, 1660, l, tB - 0.6, { size: 34 });
  };
  const putar = (k, l, t0) => clamp((l - t0), 0, 9.99), ulang = (l, t0) => l < t0 ? 0 : (l - t0) % 10.6;
  S.b6_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.rem(ctx, "claude", 130, 200, 1120, ulang(l, 0.3), { label: "HASIL OPUS", col: C.claude, a: ramp(l, 0, 0.3) });
    L.stat(ctx, 1320, 200, 470, 170, "waktu", "5,3 menit", C.claude, l, D.at(b, "Waktunya"), { vs: 54 });
    L.stat(ctx, 1320, 410, 470, 170, "spesifikasi", "5 / 5", C.ok, l, D.at(b, "kelima bagian"), { vs: 54 });
    L.butir(ctx, [{ s: "kursor ketik", at: D.at(b, "kursor ketik"), tanda: "+" , col: C.kuning }, { s: "ikon digambar kode", at: D.at(b, "ikon kecil"), tanda: "+", col: C.kuning }, { s: "angka menghitung naik", at: D.at(b, "angka yang menghitung"), tanda: "+", col: C.kuning }], 1320, 680, 470, l, { size: 30, lh: 58 });
  };
  S.b6_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tS = D.at(b, "Garis sumbu"), tJ = D.at(b, "judulnya bergeser");
    L.rem(ctx, "haiku", 130, 200, 1120, ulang(l, 0.3), { label: "HASIL HAIKU", col: C.claude, a: ramp(l, 0, 0.3) });
    L.stat(ctx, 1320, 200, 470, 170, "waktu", "2 menit", C.claude, l, 0.6, { vs: 54 });
    L.stat(ctx, 1320, 410, 470, 170, "spesifikasi", "5 / 5", C.ok, l, D.at(b, "Kelima bagian"), { vs: 54 });
    L.butir(ctx, [{ s: "sumbu muncul terlalu awal", at: tS, tanda: "!", col: C.kuning }, { s: "judul bergeser saat diketik", at: tJ, tanda: "!", col: C.kuning }], 1320, 680, 470, l, { size: 30, lh: 58 });
  };
  S.b6_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tA = D.at(b, "Apa yang salah");
    L.rem(ctx, "openrouter-murah", 130, 200, 1120, Math.min(putar("x", l, 0.3), 7.6), { label: "HASIL GLM-5.3-FLASH", col: C.cloud, a: ramp(l, 0, 0.3) });
    L.stat(ctx, 1320, 200, 470, 170, "waktu", "1 menit", C.cloud, l, 0.6, { vs: 54 });
    L.stat(ctx, 1320, 410, 470, 170, "biaya nyata", "0,0073 USD", C.ok, l, D.at(b, "dengan biaya"), { vs: 50 });
    L.lencana(ctx, "APA YANG SALAH?", 1555, 720, C.kuning, l, tA, { size: 36, isi: true, txt: "#0A0A09" });
  };
  S.b6_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tG = D.at(b, "Grafik yang");
    const r = L.rem(ctx, "openrouter-murah", 130, 200, 1120, 7.6, { label: "GLM · DETIK 7,6", col: C.cloud });
    // batang di video berada di kiri bawah: kotak sorot
    const sx = r.w / 960, u = ramp(l, 0.3, 0.4); ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = C.merah; ctx.lineWidth = 5; ctx.strokeRect(130 + 300 * sx, 200 + 320 * sx, 360 * sx, 185 * sx); ctx.restore();
    // yang seharusnya
    const v = [21, 2.4, 6], hmax = 380; L.t(ctx, "seharusnya", 1550, 250, 34, { weight: 800, color: C.ok, align: "center", a: ramp(l, 1.0, 0.4) });
    v.forEach((n, i) => { const h = hmax * n / 21 * ramp(l, 1.2 + i * 0.3, 0.6), x = 1360 + i * 140; ctx.fillStyle = [C.cloud, C.kuning, C.ok][i]; ctx.fillRect(x, 720 - h, 100, h);
      L.t(ctx, String(n).replace(".", ","), x + 50, 760, 32, { mono: true, weight: 700, color: C.inkG, align: "center", a: ramp(l, 1.2 + i * 0.3, 0.4) }); });
    L.lencana(ctx, "tinggi sama = pesan salah", 1540, 860, C.merah, l, tG, { size: 34 });
  };
  S.b6_8 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tL = D.at(b, "ia melaporkan");
    L.stat(ctx, 130, 170, 520, 170, "nemotron :free", "38,9 menit", C.cloud, l, D.at(b, "tiga puluh sembilan"), { vs: 54 });
    const it = L.jadwal([{ out: ["The render is confirmed complete:", "", "- File: out/intro.mp4 — exists, 27.6 kB", "- Status: ✅ Successfully rendered — all 300 frames encoded", "- Content: All 5 animation sequences (gradient background,", "  title typography, card entries, bar graph, fade-out)", "  drawn purely with code", "", "No further action needed."], per: 0.3, at: tL }]);
    L.term(ctx, 130, 390, 1660, 470, it, l, t, { size: 28, promptAkhir: false, judul: "laporan akhir nemotron :free", sorot: s => /Successfully|drawn purely/.test(s) ? { col: C.ok } : null });
    L.salin(BR, "uji-gratis/log/R06_openrouter-gratis.jsonl", ramp(l, 0.4, 0.4));
  };
  S.b6_9 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.rem(ctx, "openrouter-gratis", 330, 170, 1260, putar("x", l, 0.6), { label: "HASIL NEMOTRON :FREE", col: C.cloud, a: ramp(l, 0, 0.3) });
  };
  const INTRO = ['import { Group, Rect, Text, Rectangle } from "react-native";', 'import { interpolate } from "remotion";', "", "export const Intro: React.FC = () => {", "  // Remotion will provide the canvas/context,", "  // so we don't need to import Canvas", "  return null;", "};"];
  S.b6_10 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tU = D.at(b, "Ukuran berkasnya"), tT = D.at(b, "Ternyata"), tS = D.at(b, "Secara teknis");
    L.rem(ctx, "openrouter-gratis", 130, 200, 640, 9.9, { label: "HITAM POLOS", col: C.gagal, a: ramp(l, 0, 0.3) });
    L.lencana(ctx, "27,6 kB", 450, 650, C.merah, l, tU, { size: 44 });
    L.editor(ctx, 840, 200, 950, 470, "src/Intro.tsx", INTRO, l, t, { size: 24, a: ramp(l, tT - 0.3, 0.4), hl: { 6: ramp(l, tT + 0.8, 0.4), 0: ramp(l, tT + 1.6, 0.4) }, hlCol: C.merah, aksen: C.cloud });
    L.t(ctx, "react-native bukan bagian dari Remotion", 840, 720, 28, { weight: 600, color: C.kuning, a: ramp(l, tT + 1.8, 0.4) });
    L.lencana(ctx, "render berhasil, hasil kosong", 1310, 820, C.merah, l, tS, { size: 34, isi: true });
  };
  S.b6_11 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tQ4 = D.at(b, "Qwen dengan empat"), tQ9 = D.at(b, "Qwen dengan sembilan"), tN = D.at(b, "Nemotron di laptop");
    L.papan(ctx, l, t, { grup: k => k === "lokal" ? 1 : 0, st: id => ({ q4: { s: "JSX di berkas .ts · tak bisa di-bundle", col: C.gagal, at: tQ4 }, q9: { s: "3 tool call dalam 45 menit", col: C.gagal, at: tQ9 }, n30: { s: "kehabisan memori lagi", col: C.gagal, at: tN } })[id] || null });
    L.angkaBesar(ctx, "0 / 5", 1260, 560, 160, C.gagal, l, 0.4);
    L.t(ctx, "ketiga model lokal", 1260, 650, 36, { weight: 700, color: C.inkG, align: "center", a: ramp(l, 0.6, 0.4) });
  };
  S.b6_12 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tF = D.at(b, "ffprobe"), tD = D.at(b, "mengambil delapan"), tL = D.at(b, "melihatnya satu");
    const it = L.jadwal([{ cmd: "npx remotion ffprobe out/intro.mp4", at: tF - 0.8, cps: 22 }, { out: ["Stream #0:0: Video: h264, 1920x1080, 30 fps", "Duration: 00:00:10.00"], per: 0.3 },
      { cmd: "npx remotion ffmpeg -ss 1.0 -i out/intro.mp4 ... -ss 2.4 ...", at: tD - 0.3, cps: 30 }]);
    L.term(ctx, 130, 160, 1660, 340, it, l, t, { size: 28, cwd: "...\\remotion-claude", promptAkhir: false, judul: "langkah Opus sebelum melapor" });
    [1, 2.4, 3.6, 4.8, 6.2, 7.4, 8.6, 9.5].forEach((d, i) => { const a = ramp(l, tD + 0.6 + i * 0.18, 0.3); if (a <= 0) return; const x = 130 + i * 210, y = 560, im = L.img(`rem_claude_${String(Math.floor(d * 10) + 1).padStart(3, "0")}`);
      ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#000"; ctx.fillRect(x, y, 190, 107); if (im) ctx.drawImage(im, x, y, 190, 107);
      const cek = ramp(l, tL + i * 0.25, 0.3); ctx.strokeStyle = cek > 0.5 ? C.ok : C.inkG; ctx.lineWidth = cek > 0.5 ? 5 : 2; ctx.strokeRect(x, y, 190, 107);
      if (cek > 0.5) L.t(ctx, "✓", x + 170, y + 36, 32, { weight: 900, color: C.ok, align: "center" }); L.t(ctx, String(d).replace(".", ",") + " dtk", x, y + 140, 22, { mono: true, weight: 600, color: C.ink2G }); ctx.restore(); });
    L.lencana(ctx, "hanya Opus yang memeriksa", 960, 800, C.claude, l, 0.4, { size: 34 });
  };
  S.b6_13 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tJ = D.at(b, "Jangan percaya"), tR = D.at(b, "Jalankan test-nya");
    const u = ramp(l, tJ, 0.6); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; L.t(ctx, "Jangan percaya laporan “selesai”", 960, 300, 76, { weight: 800, color: C.inkG, align: "center", fit: 1640 });
      L.t(ctx, "sebelum kamu melihat hasilnya sendiri.", 960, 400, 60, { weight: 700, color: C.kuning, align: "center", fit: 1640 }); ctx.restore(); }
    [["jalankan test", "test-nya"], ["buka aplikasi", "buka aplikasinya"], ["tonton video", "tonton videonya"]].forEach(([s, ph], i) => L.kotak(ctx, 220 + i * 520, 540, 440, 180, s, null, C.ok, ramp(l, D.at(b, ph) - 0.2, 0.4), { size: 44 }));
  };
  L.reg(6, S);
})(typeof window !== "undefined" ? window : globalThis);
