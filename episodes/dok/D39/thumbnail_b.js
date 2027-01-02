const L = Kiko.d39, C = L.C, t = L.t;
L.latar(ctx, 3, { properti: false });
L.explorer(ctx, 860, 200, 960, 640, "AppData > Claude", [
  { nama: "Cache", ket: "folder", ikon: "folder" }, { nama: "logs", ket: "folder", ikon: "folder" },
  { nama: "config.json", ket: "2 KB", ikon: "file" }, { nama: "umber-finch.json", ket: "1 KB", ikon: "file", hl: "#E3B341" } ], 99, { size: 46, judul: "Folder data aplikasi" });
ctx.save(); ctx.strokeStyle = "#C0392B"; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(1300, 594, 470, 58, -0.02, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
t(ctx, "FILE", 110, 420, 200, { weight: 900, color: C.pensil });
t(ctx, "APA INI?", 110, 620, 180, { weight: 900, color: "#C0392B" });
L.finch(ctx, 380, 860, 1.3, 0, { kaca: true });
