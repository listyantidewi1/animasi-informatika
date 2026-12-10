/* Thumbnail ON14 (tumpukan kardus dari scenes.js): 1920x1080 -> 1280x720. Tidak membocorkan jawaban. */
Kiko.SCENES.thumb = function (ctx, b0, l0, t0, TL) {
  const { C } = Kiko, H = Kiko.helpers, K = Kiko.ON14;
  H.chip(ctx, "SOAL OSN-K INFORMATIKA · SMA", 90, 70, { size: 40, color: "#FFFFFF", fill: C.green, stroke: C.green, px: 26, py: 14 });
  H.text(ctx, "Bedah Soal OSN-K Informatika", 1830, 112, 36, { mono: true, weight: 700, color: C.green, align: "right" });
  H.text(ctx, "70 kotak kardus.", 90, 320, 130, { disp: true, weight: 800 });
  H.text(ctx, "Berapa yang", 90, 470, 130, { disp: true, weight: 800, color: C.red });
  H.text(ctx, "tetap terlihat?", 90, 620, 130, { disp: true, weight: 800, color: C.red });
  // tumpukan kardus berbagai ukuran di bawah
  const S = [2, 5, 3, 8, 13, 5, 21, 3, 34, 2, 13, 5, 8, 3, 21, 5, 2, 13];
  let x = 60;
  S.forEach((s, i) => { const w = 34 + Math.sqrt(s) * 18; K.cube(ctx, x, 1020, w, String(s)); x += w * 1.32 + 4; if (x > 1850) x = 1850; });
  K.stack(ctx, [34, 21, 13, 8], 1560, 760, s => 90 + s * 9);
  H.text(ctx, "?", 1820, 420, 170, { disp: true, weight: 800, color: C.red, align: "center" });
};
