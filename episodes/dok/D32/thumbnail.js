// Thumbnail D32 versi A: kucing film boneka membeku dengan tempe di mulut (film-mainan/sampul.py). Hanya bertanya, tidak membocorkan hasil uji.
// Versi B (tiga cuplikan A/B/C) ada di thumbnail_b.js.
let selesai = false; Object.defineProperty(window, "__ok", { configurable: true, get: () => selesai, set: () => {} });
const K = Kiko, L = K.d32, C = L.C, t = L.t;
const im = new Image(); im.onload = () => {
  ctx.drawImage(im, 0, 0, 1920, 1080);
  const g = ctx.createLinearGradient(0, 0, 1050, 0); g.addColorStop(0, "rgba(6,20,22,0.82)"); g.addColorStop(0.55, "rgba(6,20,22,0.55)"); g.addColorStop(1, "rgba(6,20,22,0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1050, 1080);
  const tebal = (s, x, y, sz, col) => { ctx.save(); ctx.font = `900 ${sz}px ${L.SANS}`; ctx.lineJoin = "round"; ctx.lineWidth = sz * 0.16; ctx.strokeStyle = "rgba(8,14,18,0.95)"; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); };
  tebal("SEMUA INI", 70, 290, 168, "#FFFFFF");
  tebal("CUMA", 70, 480, 200, "#FFD23F");
  tebal("KODE?", 70, 680, 200, "#FFD23F");
  ctx.fillStyle = C.o56; ctx.beginPath(); ctx.roundRect(70, 760, 640, 124, 20); ctx.fill();
  t(ctx, "Claude Opus 5.6", 390, 845, 74, { weight: 900, color: "#1A1008", align: "center", fit: 590 });
  selesai = true; };
im.src = "aset/boneka_sampul.jpg";
