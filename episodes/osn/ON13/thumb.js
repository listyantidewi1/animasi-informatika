/* Thumbnail ON13 (pekarangan + kandang berliku dari scenes.js): 1920x1080 -> 1280x720. Tidak membocorkan jawaban. */
Kiko.SCENES.thumb = function (ctx, b0, l0, t0, TL) {
  const { C } = Kiko, H = Kiko.helpers, K = Kiko.ON13;
  H.chip(ctx, "SOAL OSN-K INFORMATIKA · SMA", 90, 70, { size: 40, color: "#FFFFFF", fill: C.green, stroke: C.green, px: 26, py: 14 });
  H.text(ctx, "Bedah Soal OSN-K Informatika", 1830, 112, 36, { mono: true, weight: 700, color: C.green, align: "right" });
  H.text(ctx, "10 bebek.", 90, 330, 140, { disp: true, weight: 800 });
  H.text(ctx, "Pagar paling", 90, 490, 130, { disp: true, weight: 800, color: C.red });
  H.text(ctx, "pendek?", 90, 640, 130, { disp: true, weight: 800, color: C.red });
  H.text(ctx, "keliling = ? satuan", 90, 790, 60, { mono: true, weight: 800, color: C.ink });
  const g = K.Grid(1130, 260, 62); g.draw(ctx); g.ducks(ctx, K.D10);
  g.poly(ctx, K.EX42, { color: C.red, lw: 9 });
  H.text(ctx, "?", 1820, 300, 170, { disp: true, weight: 800, color: C.red, align: "center" });
};
