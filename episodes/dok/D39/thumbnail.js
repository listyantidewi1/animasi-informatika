const L = Kiko.d39, C = L.C, t = L.t;
L.latar(ctx, 3, { properti: false });
ctx.fillStyle = "rgba(47,58,46,0.08)"; ctx.fillRect(0, 0, 1920, 1080);
// laptop besar di kanan, burung mengintip dari engsel dengan kaca pembesar
L.laptop(ctx, 1460, 640, 1.1, { layar: (x, y, w, h) => { ctx.fillStyle = "#EFEAE0"; ctx.fillRect(x, y, w, h); ctx.fillStyle = "#1F2328"; ctx.fillRect(x + 30, y + 40, w - 60, 44); t(ctx, "umber-finch.json", x + 50, y + 72, 28, { mono: true, weight: 800, color: "#E3B341" }); for (let i = 0; i < 4; i++) { ctx.fillStyle = "rgba(60,48,38,0.25)"; ctx.fillRect(x + 50, y + 120 + i * 34, 300 - i * 50, 12); } } });
L.finch(ctx, 1760, 800, 1.3, 0, { arah: -1, kaca: true });
// judul
t(ctx, "LAPTOPMU", 100, 380, 150, { weight: 900, color: C.pensil });
t(ctx, "DIPERIKSA?", 100, 550, 150, { weight: 900, color: C.ungu });
ctx.strokeStyle = C.umber; ctx.lineWidth = 10; ctx.lineCap = "round"; ctx.beginPath(); for (let x = 0; x <= 780; x += 20) ctx.lineTo(120 + x, 590 + Math.sin(x * 0.04) * 6); ctx.stroke();
L.label(ctx, 380, 760, 1.3, ["NAMA SANDI", "Umber Finch"], { w: 380, h: 130, size: 44, rot: -0.05 });
