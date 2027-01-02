const L = Kiko.d40, C = L.C, t = L.t;
L.latar(ctx, 3, { gelap: 0.15 });
// gedung besar di kanan: pintu depan dijaga, pintu samping menyala merah, agen mendekat
L.gedung(ctx, 1330, 620, 1.45, "", 2.2, { samping: ["", ""], sorot: 0 });
L.agen(ctx, 1560, 960, 1.3, 1.3, {});
t(ctx, "?", 1120, 940, 120, { weight: 900, align: "center", color: C.merah }); t(ctx, "?", 1860, 560, 120, { weight: 900, align: "center", color: C.merah });
// judul
ctx.fillStyle = C.merah; ctx.fillRect(110, 150, 760, 74); t(ctx, "DUKCAPIL + GOOGLE", 140, 206, 52, { weight: 900, color: "#fff", ls: 3 });
t(ctx, "LEWAT", 110, 420, 180, { weight: 900, color: C.kertas });
t(ctx, "PINTU", 110, 600, 180, { weight: 900, color: C.kertas });
t(ctx, "MANA?", 110, 790, 190, { weight: 900, color: C.lampu });
ctx.strokeStyle = C.lampu; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(115, 830); ctx.lineTo(720, 830); ctx.stroke();
