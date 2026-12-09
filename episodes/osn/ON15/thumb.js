/* Thumbnail ON15 (keranjang apel dan jeruk dari scenes.js): 1920x1080 -> 1280x720. Tidak membocorkan jawaban. */
Kiko.SCENES.thumb = function (ctx, b0, l0, t0, TL) {
  const { C } = Kiko, H = Kiko.helpers, K = Kiko.ON15;
  H.chip(ctx, "SOAL OSN-K INFORMATIKA · SMA", 90, 70, { size: 40, color: "#FFFFFF", fill: C.green, stroke: C.green, px: 26, py: 14 });
  H.text(ctx, "Bedah Soal OSN-K Informatika", 1830, 112, 36, { mono: true, weight: 700, color: C.green, align: "right" });
  K.apel(ctx, 140, 290, 60); H.text(ctx, "=", 250, 320, 130, { disp: true, weight: 800 }); K.jeruk(ctx, 390, 290, 60);
  H.text(ctx, "?", 480, 330, 140, { disp: true, weight: 800 });
  H.text(ctx, "Satu kumpulan", 90, 490, 105, { disp: true, weight: 800, color: C.red });
  H.text(ctx, "tidak bisa seimbang.", 90, 625, 105, { disp: true, weight: 800, color: C.red });
  H.text(ctx, "Yang mana?", 90, 770, 110, { disp: true, weight: 800 });
  const OPT = [[[1, 2], [5, 0], [0, 3], [3, 1]], [[2, 0], [3, 2], [1, 5], [2, 1]]];
  OPT.forEach((r, k) => r.forEach((s, i) => K.basket(ctx, 1265 + (i % 2) * 320, 220 + k * 420 + Math.floor(i / 2) * 190, 290, 150, s)));
};
