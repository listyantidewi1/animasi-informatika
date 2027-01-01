const L = Kiko.d40, C = L.C, t = L.t;
L.latar(ctx, 3, { gelap: 0.15 });
// ruang lama berdebu dengan satu server menyala, agen AI mengintip dari pintu
L.ruang(ctx, 1000, 180, 800, 720, ["", ""], { debu: 1, lampu: 0.3, merah: 0.5, col: C.merah });
L.server(ctx, 1400, 560, 2.2, 1.7, { debu: 1 });
const gl = ctx.createRadialGradient(1400, 560, 40, 1400, 560, 420); gl.addColorStop(0, "rgba(255,200,87,0.25)"); gl.addColorStop(1, "rgba(255,200,87,0)"); ctx.fillStyle = gl; ctx.fillRect(1000, 180, 800, 720);
L.agen(ctx, 1110, 800, 1.5, 0.7, {});
ctx.fillStyle = C.malam2; ctx.fillRect(110, 150, 560, 74); ctx.strokeStyle = C.garis2; ctx.lineWidth = 3; ctx.strokeRect(110, 150, 560, 74); t(ctx, "SERVER LAMA", 140, 206, 52, { weight: 900, color: C.kertas, ls: 3 });
t(ctx, "MASIH", 110, 450, 190, { weight: 900, color: C.kertas });
t(ctx, "NYALA?", 110, 660, 190, { weight: 900, color: C.merah });
t(ctx, "padahal sudah lama dilupakan", 115, 780, 52, { weight: 800, color: C.lampu });
