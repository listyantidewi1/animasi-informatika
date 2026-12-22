// Thumbnail D32: layar tancap malam, tiga cuplikan film Maling Tempe berlabel A/B/C tanpa nama pembuat. Tidak membocorkan hasil.
let selesai = false; Object.defineProperty(window, "__ok", { configurable: true, get: () => selesai, set: () => {} });
const K = Kiko, L = K.d32, C = L.C, t = L.t;
const pilih = [["hel", 15.0], ["o56", 13.8], ["o55", 19.4]];
const muat = ([k, s]) => new Promise(ok => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = `aset/film_${k}_${String(Math.round(s * 30)).padStart(4, "0")}.jpg`; });
Promise.all(pilih.map(muat)).then(ims => {
  L.latar(ctx, 3, { gelap: 0.1, bulan: false });
  const lw = 590, lh = 332, gap = 40, x0 = 960 - (lw * 3 + gap * 2) / 2, y = 470;
  ims.forEach((im, i) => { const x = x0 + i * (lw + gap);
    L.layar(ctx, x, y, lw, lh, 3, (cx, cy, cw, ch) => { if (im) ctx.drawImage(im, cx, cy, cw, ch); });
    ctx.fillStyle = "rgba(5,8,18,0.85)"; ctx.beginPath(); ctx.arc(x + lw / 2, y + lh + 30, 62, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = C.bohlam; ctx.lineWidth = 6; ctx.stroke();
    t(ctx, "ABC"[i] + "?", x + lw / 2, y + lh + 56, 70, { weight: 900, color: C.bohlam, align: "center" }); });
  t(ctx, "OPUS 5.6", 110, 190, 150, { weight: 900, color: C.o56 });
  t(ctx, "vs 5.5", 830, 190, 110, { weight: 900, color: C.o55 });
  t(ctx, "vs GEMINI", 1255, 190, 110, { weight: 900, color: C.hel });
  ctx.fillStyle = "#F4EFE2"; ctx.beginPath(); ctx.roundRect(110, 250, 1700, 120, 18); ctx.fill();
  t(ctx, "Film kucing mana buatan AI terbaru?", 960, 335, 76, { weight: 900, color: "#1E2230", align: "center", fit: 1640 });
  selesai = true;
});
