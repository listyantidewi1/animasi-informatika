window.__varian = "B";
// Thumbnail D15 (varian A): laptop berisi kode setengah terbungkus kertas aluminium, judul bertanya "BELAJAR CODING PERCUMA?".
// Varian B ("EXCEL DALAM 8 DETIK?", lembar kerja setengah jadi + jam pasir) lewat window.__varian = "B" (lihat thumbnail_b.js).
// Tidak membocorkan kesimpulan video.
let selesai = false;
Object.defineProperty(window, "__ok", { configurable: true, get() { return selesai; }, set() {} });
(function gambar() {
  const K = Kiko, L = K.d15; if (!L || !document.fonts || document.fonts.status !== "loaded" || (K.aset && K.aset.ok < K.aset.n)) return setTimeout(gambar, 100);
  const C = L.C, B = window.__varian === "B", t = 2.2;
  L.latar(ctx, t, { kilap: false });
  const gl = ctx.createRadialGradient(1380, 560, 40, 1380, 560, 720); gl.addColorStop(0, "rgba(230,232,234,0.22)"); gl.addColorStop(1, "rgba(230,232,234,0)"); ctx.fillStyle = gl; ctx.fillRect(0, 0, 1920, 1080);
  if (!B) {
    // laptop besar, layar kode menyala
    const x = 1360, y = 860, w = 900, h = w * 0.62;
    ctx.fillStyle = C.g4; ctx.fillRect(x - w / 2, y - h, w, h); ctx.fillStyle = "#0E1012"; ctx.fillRect(x - w / 2 + 22, y - h + 22, w - 44, h - 44);
    const kode = [["function", C.biru], ["  hitungTotal(data)", C.ink], ["  for (item of data)", C.kuning], ["    total += item", C.hijau], ["  return total", C.biru], ["}", C.ink]];
    kode.forEach(([s, col], i) => L.t(ctx, s, x - w / 2 + 70, y - h + 110 + i * 62, 44, { mono: true, weight: 700, color: col }));
    ctx.fillStyle = C.p1; ctx.beginPath(); ctx.moveTo(x - w * 0.6, y + 40); ctx.lineTo(x + w * 0.6, y + 40); ctx.lineTo(x + w / 2, y); ctx.lineTo(x - w / 2, y); ctx.closePath(); ctx.fill();
    // foil menutup separuh kanan
    L.foil(ctx, x + 250, y - h / 2 + 30, 620, h + 160, t, { seed: 5, rot: 0.06, kerut: 26 });
    L.gulungan(ctx, x + 250, y - h - 70, 700, t, { r: 46, julur: 0 });
    L.t(ctx, "BELAJAR", 100, 330, 168, { weight: 900, color: C.ink });
    L.t(ctx, "CODING", 100, 520, 168, { weight: 900, color: C.kuning });
    L.t(ctx, "PERCUMA?", 100, 710, 168, { weight: 900, color: C.ink, fit: 860 });
    L.label(ctx, "esai viral pemilik puluhan perusahaan software", 520, 830, 34, C.p3, { rot: -0.03 });
  } else {
    // lembar kerja setengah jadi + jam pasir
    L.lembar(ctx, 1000, 220, 820, 620, 0.55, t, { pivot: false });
    const hx = 1720, hy = 760; ctx.save(); ctx.translate(hx, hy); ctx.rotate(0.12);
    ctx.fillStyle = C.p2; ctx.fillRect(-110, -200, 220, 24); ctx.fillRect(-110, 176, 220, 24);
    ctx.fillStyle = "rgba(230,232,234,0.25)"; ctx.beginPath(); ctx.moveTo(-90, -176); ctx.lineTo(90, -176); ctx.lineTo(10, 0); ctx.lineTo(90, 176); ctx.lineTo(-90, 176); ctx.lineTo(-10, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = C.p3; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = C.kuning; ctx.beginPath(); ctx.moveTo(-40, -90); ctx.lineTo(40, -90); ctx.lineTo(4, -4); ctx.lineTo(-4, -4); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-80, 170); ctx.lineTo(80, 170); ctx.lineTo(30, 110); ctx.lineTo(-30, 110); ctx.closePath(); ctx.fill(); ctx.fillRect(-3, -4, 6, 116);
    ctx.restore();
    L.t(ctx, "EXCEL", 100, 330, 176, { weight: 900, color: C.ink });
    L.t(ctx, "DALAM", 100, 510, 150, { weight: 900, color: C.ink2 });
    L.t(ctx, "8 DETIK?", 100, 720, 190, { weight: 900, color: C.kuning, fit: 880 });
    L.label(ctx, "ramalan esai viral untuk tahun 2031", 470, 830, 36, C.p3, { rot: -0.03 });
  }
  selesai = true;
})();
