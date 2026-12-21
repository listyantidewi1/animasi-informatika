// Thumbnail D28: papan kapur kantin, gelas Helium besar ($1,50) melawan empat gelas model frontier. Tanpa membocorkan hasil uji.
const K = Kiko, L = K.d28, C = L.C, M = L.M, t = L.t;
L.latar(ctx, 0, { vig: 0.2 });
// empat gelas frontier di belakang kanan
[["neon", 1280, 700], ["opus", 1450, 720], ["fable", 1620, 700], ["astra", 1790, 720]].forEach(([k, x, y]) => L.gelas(ctx, k, x, y, 0.95, { nama: false }));
[["$3", 1280], ["$4", 1450], ["$8", 1620], ["$8", 1790]].forEach(([s, x]) => t(ctx, s, x, 800, 46, { weight: 900, color: C.kapur, align: "center", kapur: true }));
// gelas Helium besar bercahaya di depan
D.glow(ctx, 1080, 620, 520, "#F2C94C", 0.32);
L.gelas(ctx, "helium", 1080, 930, 2.3, { nama: false });
ctx.save(); ctx.translate(1080, 990); ctx.rotate(-0.05); ctx.fillStyle = "#F2C94C"; H.rr(ctx, -150, -62, 300, 104, 22); ctx.fill();
t(ctx, "$1,50", 0, 18, 70, { weight: 900, color: "#1E1A12", align: "center" }); ctx.restore();
// judul kiri
t(ctx, "AI $1,50", 80, 300, 150, { weight: 900, color: C.kuning, kapur: true });
t(ctx, "vs AI MAHAL", 80, 470, 128, { weight: 900, color: C.kapur, kapur: true });
L.lingkari(ctx, 680, 425, 260, 88, 9, 0, { col: "#F07560", lw: 8 });
t(ctx, "mana yang pantas", 84, 640, 70, { weight: 800, color: C.kapur, kapur: true });
t(ctx, "dibayar programmer?", 84, 730, 70, { weight: 800, color: C.kapur, kapur: true });
// pita kecil
ctx.fillStyle = "#F4EFE2"; H.rr(ctx, 80, 830, 520, 74, 14); ctx.fill();
t(ctx, "5 model · 2 tugas · test tersembunyi", 100, 880, 34, { weight: 800, color: "#2B2B2B", fit: 480 });
