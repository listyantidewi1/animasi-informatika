/* D20 bab 2 — Animasi 3D yang ditulis dengan kode: Remotion 2D -> 3D, rantai paket @remotion/three, cerita tiga adegan,
   aturan bentuk dasar, kalimat modal di prompt (isi PROMPT_3D.md asli), opsi --gl=angle, dan cara menilai. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, TAU = Math.PI * 2;
  const at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  const S = {};
  S.b2_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Remotion: video dibuat dengan React", l, 0.2, { y: 200, size: 62 });
    const t2 = at(b, "kartun dua dimensi", 6), t3 = at(b, "tiga dimensi", 9);
    const p2 = L.pop(l, t2); if (p2.a > 0) { ctx.save(); ctx.globalAlpha *= p2.a; ctx.fillStyle = C.carbon; ctx.fillRect(420 - 150, 480 - 150 + Math.sin(t * 2) * 20, 300, 300); ctx.restore();
      L.t(ctx, "2D · video sebelumnya", 420, 760, 40, { weight: 700, color: C.ink2G, align: "center", a: p2.a }); }
    const p3 = L.pop(l, t3); if (p3.a > 0) { ctx.save(); ctx.globalAlpha *= p3.a; L.kubus(ctx, 1380, 480, 170 * lerp(0.6, 1, p3.sp), t * 0.8, C.fable); ctx.restore();
      L.t(ctx, "3D · kali ini", 1380, 760, 44, { weight: 800, color: C.kuning, align: "center", a: p3.a }); }
    L.panah(ctx, 640, 480, 1120, 480, C.kuning, ramp(l, t3 - 0.3, 0.5));
    // sebelum perbandingan: kode React -> deretan frame video
    const tR = at(b, "library untuk membuat", 5), ak = ramp(l, tR, 0.5) * (1 - ramp(l, t2 - 0.6, 0.5)); if (ak > 0.01) { ctx.save(); ctx.globalAlpha *= ak;
      ctx.fillStyle = "#FFFFFF"; ctx.fillRect(130, 300, 820, 300); ctx.strokeStyle = "#21201C"; ctx.lineWidth = 3; ctx.strokeRect(130, 300, 820, 300);
      ["const frame = useCurrentFrame();", "return (", "  <h1 style={{ opacity: frame / 30 }}>", "    Halo!", "  </h1>", ");"].forEach((s, i) => L.kodeBaris(ctx, s, 160, 350 + i * 44, 30));
      for (let k = 0; k < 4; k++) { const x = 1060 + k * 185, u = clamp((k * 10) / 30); ctx.fillStyle = "#171714"; ctx.fillRect(x, 360, 165, 180); ctx.strokeStyle = C.ink2G; ctx.lineWidth = 2; ctx.strokeRect(x, 360, 165, 180);
        L.t(ctx, "Halo!", x + 82, 470, 40, { weight: 800, color: C.inkG, align: "center", a: u + 0.05 }); L.t(ctx, "frame " + k * 10, x + 82, 580, 24, { mono: true, weight: 600, color: C.ink2G, align: "center" }); }
      L.panah(ctx, 955, 450, 1045, 450, C.kuning, 1); ctx.restore(); }
  };
  S.b2_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const R = [["Remotion", "video dari React", C.merah, 0.4], ["@remotion/three", "paket resmi", C.kuning, at(b, "remotion three", 1.5)], ["React Three Fiber", "3D sebagai komponen React", C.carbon, at(b, "React Three Fiber", 5)], ["three.js", "grafis 3D di browser", C.astra, at(b, "three.js", 3.5)]];
    R.forEach(([n, s, col, t0], i) => { const x = 130 + i * 430; L.kotak(ctx, x, 230, 380, 170, n, s, col, ramp(l, t0, 0.5), { size: 40, mono: true }); if (i) L.panah(ctx, x - 46, 315, x - 6, 315, C.ink2G, ramp(l, t0, 0.4)); });
    const tF = at(b, "nomor frame", 9), frame = Math.floor(clamp(l - tF, 0, 99) * 30) % 240;
    const a = ramp(l, tF - 0.5, 0.5); ctx.save(); ctx.globalAlpha *= a;
    L.kubus(ctx, 620, 650, 130, frame / 240 * TAU, C.fable);
    L.t(ctx, "useCurrentFrame()", 1000, 600, 44, { mono: true, weight: 700, color: C.kuning });
    L.t(ctx, `frame = ${frame}`, 1000, 680, 52, { mono: true, weight: 800, color: C.inkG });
    L.t(ctx, `rotasi = frame / 240 × 360° = ${Math.round(frame / 240 * 360)}°`, 1000, 750, 34, { mono: true, weight: 600, color: C.ink2G });
    ctx.restore();
  };
  // papan cerita: tiga panel
  function panel(ctx, i, x, y, w, h, l, t, a) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = ["#2A2550", "#4A1A1A", "#163A2A"][i]; ctx.fillRect(x, y, w, h); ctx.strokeStyle = "#F4EEDF"; ctx.lineWidth = 5; ctx.strokeRect(x, y, w, h);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    const lx = x + w * 0.66, ly = y + h * 0.72;
    ctx.fillStyle = "#2A2925"; ctx.fillRect(lx - 90, ly - 110, 180, 110); ctx.fillStyle = i === 1 ? "#B3261E" : i === 2 ? "#2E9E5B" : "#0C0C0C"; ctx.fillRect(lx - 80, ly - 100, 160, 90);
    if (i === 0) for (let k = 0; k < 4; k++) { ctx.fillStyle = [C.carbon, C.kuning, C.astra][k % 3]; ctx.fillRect(lx - 66, ly - 88 + k * 20, 40 + ((k * 37 + Math.floor(t * 4) * 13) % 70), 9); }
    if (i === 1) { L.asap(ctx, lx, ly - 110, t, 5, 0.4); L.t(ctx, "Error!", x + 30, y + 80, 56, { weight: 900, color: "#FF5A4E" }); }
    if (i === 2) { ctx.fillStyle = C.kuning; ctx.beginPath(); ctx.arc(lx, ly - 70, 14, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(lx, ly - 36, 14, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(lx + 8, ly - 30); ctx.quadraticCurveTo(lx + 4, ly - 6, lx - 14, ly); ctx.lineWidth = 9; ctx.strokeStyle = C.kuning; ctx.stroke();
      for (let k = 0; k < 12; k++) { ctx.fillStyle = [C.kuning, C.carbon, C.fable, C.astra][k % 4]; ctx.fillRect(x + ((k * 97 + t * 60) % w), y + ((k * 53 + t * 120) % h), 10, 14); } }
    L.robot(ctx, x + w * 0.28, y + h * 0.55 - (i === 1 ? Math.abs(Math.sin(t * 6)) * 30 : i === 2 ? Math.abs(Math.sin(t * 8)) * 16 : 0), 0.85, t, { col: C.astra, eks: ["fokus", "pusing", "bangga"][i], lengan: i === 0 ? "pegang" : "angkat", fase: i });
    ctx.restore(); ctx.restore(); }
  S.b2_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Robot Kecil dan Titik Koma yang Hilang", l, 0.2, { y: 200, size: 60, kecil: "CERITA · 8 DETIK" });
    const T = [at(b, "adegan pertama", 3), at(b, "adegan kedua", 6), at(b, "adegan ketiga", 12)], J = ["0–3 dtk: mengetik dengan gembira", "3–5,5 dtk: Error!, asap, kepala berputar", "5,5–8 dtk: titik koma raksasa, joget"];
    T.forEach((t0, i) => { const a = ramp(l, t0, 0.5); if (a <= 0) return; const x = 130 + i * 565; panel(ctx, i, x, 290, 530, 420, l, t, a);
      L.t(ctx, J[i], x, 770, 30, { weight: 700, color: C.inkG, fit: 530, a }); });
  };
  function bentuk(ctx, k, x, y, col, a) { ctx.save(); ctx.globalAlpha *= a; const gr = ctx.createRadialGradient(x - 30, y - 40, 10, x, y, 110); gr.addColorStop(0, "#FFFFFF"); gr.addColorStop(0.25, col); gr.addColorStop(1, D.hexA("#000000", 0.9)); ctx.fillStyle = gr;
    if (k === 0) { L.kubus(ctx, x, y, 70, 0.6, col); }
    else if (k === 1) { ctx.beginPath(); ctx.arc(x, y, 85, 0, TAU); ctx.fill(); }
    else if (k === 2) { ctx.beginPath(); ctx.roundRect(x - 55, y - 110, 110, 220, 55); ctx.fill(); }
    else { ctx.beginPath(); ctx.ellipse(x, y + 80, 70, 22, 0, 0, TAU); ctx.fill(); ctx.fillRect(x - 70, y - 80, 140, 160); ctx.fillStyle = D.hexA("#FFFFFF", 0.5); ctx.beginPath(); ctx.ellipse(x, y - 80, 70, 22, 0, 0, TAU); ctx.fill(); }
    ctx.restore(); }
  S.b2_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.butir(ctx, [{ s: "model 3D unduhan", tanda: "✗", at: 0.4 }, { s: "tekstur", tanda: "✗", at: at(b, "tidak ada tekstur", 1.8) }, { s: "gambar", tanda: "✗", at: at(b, "tidak ada gambar", 3) }], 130, 230, 600, l, { size: 40, lh: 82 });
    const tB = at(b, "bentuk dasar", 5.5);
    ["kotak", "bola", "kapsul", "tabung"].forEach((n, i) => { const a = ramp(l, tB + i * 0.35, 0.4); bentuk(ctx, i, 860 + i * 250, 330, [C.carbon, C.fable, C.astra, C.kuning][i], a); L.t(ctx, n, 860 + i * 250, 500, 32, { weight: 700, color: C.inkG, align: "center", a }); });
    const tK = at(b, "gerakan kamera", 11), a2 = ramp(l, tK, 0.5);
    ctx.save(); ctx.globalAlpha *= a2; ctx.fillStyle = "#5A5952"; ctx.fillRect(820, 640, 150, 100); ctx.beginPath(); ctx.moveTo(970, 670); ctx.lineTo(1040, 640); ctx.lineTo(1040, 740); ctx.lineTo(970, 710); ctx.fill();
    ctx.strokeStyle = C.kuning; ctx.lineWidth = 5; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.arc(895, 690, 150, Math.PI * 1.1, Math.PI * 1.1 + (t % 3) / 3 * 1.2); ctx.stroke(); ctx.setLineDash([]);
    L.t(ctx, "gerak kamera", 1080, 680, 38, { weight: 800, color: C.inkG }); ctx.restore();
    const a3 = ramp(l, at(b, "pencahayaan", 12.5), 0.5); ctx.save(); ctx.globalAlpha *= a3; const rg = ctx.createRadialGradient(1560, 690, 10, 1560, 690, 120); rg.addColorStop(0, "#FFF4C2"); rg.addColorStop(1, "rgba(255,244,194,0)"); ctx.fillStyle = rg; ctx.fillRect(1420, 560, 280, 280);
    L.t(ctx, "cahaya + bayangan", 1560, 840, 34, { weight: 800, color: C.inkG, align: "center" }); ctx.restore();
  };
  const PR = ["Buat komposisi Remotion baru bernama `Lucu3D`:", "animasi 3D lucu, 1920x1080, 30 fps, 8 detik.", "Tema: \"Robot kecil dan titik koma yang hilang\".", "...", "Aturan:", "- Gunakan `ThreeCanvas` dari @remotion/three.", "- Semua objek dibuat dengan kode.", "- Render ke out/lucu3d.mp4 dengan --gl=angle.", "- Waktu dan biaya kerjamu terbatas dan bisa", "  dihentikan sewaktu-waktu. Usahakan render", "  pertama berhasil sedini mungkin, baru setelah", "  itu perbaiki dan percantik."];
  S.b2_5 = function (ctx, b, l, t) {
    L.latar(ctx, "terang", t);
    const tH = at(b, "waktu dan biaya", 3), u = ramp(l, tH, 0.5);
    L.editor(ctx, 130, 170, 1660, 680, "uji-gratis/PROMPT_3D.md", PR, l, t, { size: 34, hl: { 8: u, 9: u, 10: u, 11: u }, hlCol: C.kuning, aksen: C.kuning });
    L.salin("uji-claude-code-gratis", "uji-gratis/PROMPT_3D.md", ramp(l, 0.5, 0.5));
  };
  S.b2_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    const it = L.jadwal([{ cmd: "npx remotion render Lucu3D out/lucu3d.mp4 --gl=angle", cwd: "D:\\uji\\remotion", at: 0.5, cps: 22 }]);
    const tO = at(b, "Opsi ini penting", 5);
    L.term(ctx, 130, 220, 1660, 220, it, l, t, { judul: "PowerShell", size: 34, sorot: () => null });
    // sorot --gl=angle
    const a = ramp(l, at(b, "angle", 3.5), 0.4); ctx.save(); ctx.globalAlpha *= a; ctx.font = `500 34px ${L.MONO}`; const pre = "PS D:\\uji\\remotion> npx remotion render Lucu3D out/lucu3d.mp4 ", cw = ctx.measureText("M").width;
    const hx = 130 + 26 + pre.length * cw, hw = "--gl=angle".length * cw, by = 220 + 52 + 22 + 34 * 1.42 * 0.72; ctx.strokeStyle = C.kuning; ctx.lineWidth = 5; ctx.strokeRect(hx - 8, by - 34, hw + 16, 46); ctx.restore();
    L.kotak(ctx, 160, 560, 700, 200, "renderer OpenGL bawaan", "three.js tidak berjalan", C.gagal, ramp(l, tO, 0.5), { size: 40 });
    L.kotak(ctx, 1060, 560, 700, 200, "--gl=angle", "three.js berjalan", C.ok, ramp(l, tO + 1.5, 0.5), { size: 44, mono: true });
    L.panah(ctx, 870, 660, 1050, 660, C.kuning, ramp(l, tO + 1.2, 0.5));
    L.lencana(ctx, "JANGAN LUPA", 1420, 860 - 20, C.kuning, l, at(b, "jangan lupa", 9), { size: 36, rot: -0.03 });
  };
  S.b2_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t);
    L.judul(ctx, "Lima poin penilaian", l, 0.2, { y: 190, size: 60 });
    const it = [["robot lucu & ekspresif", "robot"], ["adegan 1", "adegan pertama"], ["adegan 2", "adegan kedua"], ["adegan 3", "adegan ketiga,"], ["kesan 3D: cahaya, bayangan, kamera", "kesan tiga dimensi"]];
    L.butir(ctx, it.map(([s, p], i) => ({ s, tanda: String(i + 1), at: at(b, p, 1 + i) })), 130, 290, 760, l, { size: 36, lh: 76 });
    const tF = at(b, "enam frame", 11), DET = [1, 2.5, 4, 5, 6.5, 7.7];
    DET.forEach((d, i) => { const p = L.pop(l, tF + i * 0.2); if (p.a <= 0) return; const x = 930 + (i % 3) * 300, y = 300 + Math.floor(i / 3) * 270;
      L.klip(ctx, "t_carbon", x, y, 280, d, { a: p.a, cap: `detik ${String(d).replace(".", ",")}` }); });
  };
  L.reg20(2, S);
})(typeof window !== "undefined" ? window : globalThis);
