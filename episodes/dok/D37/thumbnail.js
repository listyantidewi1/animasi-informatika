// Thumbnail D37 varian A: WarungBuku terang di atas dibelah sinar X-Ray mendatar ke terminal curl di bawah.
// Teks: "15 MENIT / JADI WEB. / AMAN DIRILIS?" — tidak membocorkan keluaran curl maupun daftar celah.
(function () {
  const K = Kiko, L = K.d37, C = L.C, tt = 4.2, B = (typeof window !== "undefined" && window.__varian === "B");
  L.latar(ctx, tt);

  // Kanan: jendela WarungBuku (atas) dibelah sinar pemindai X-Ray mendatar ke terminal HTTP/API (bawah)
  const bx = 975, by = 92, bw = 865, bh = 896, splitY = by + 448;

  // Bayangan bingkai utama
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.52)";
  ctx.beginPath(); ctx.roundRect(bx + 14, by + 16, bw, bh, 20); ctx.fill();
  ctx.restore();

  // Paruh atas: browser WarungBuku terang, rapi, tanpa error
  ctx.save();
  ctx.beginPath(); ctx.rect(bx - 6, by - 6, bw + 12, splitY - by + 6); ctx.clip();
  L.browser(ctx, bx, by, bw, bh, "http://127.0.0.1:4010", (x, y, w) => {
    L.t(ctx, "WarungBuku", x + 36, y + 68, 46, { weight: 900, color: C.tintaGelap });
    L.chip(ctx, "Masuk: Budi", x + w - 36, y + 52, C.biruToko, 1, { sans: true, size: 25, align: "right", isi: true });
    // Kartu buku rapi
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.roundRect(x + 36, y + 98, w - 72, 174, 14); ctx.fill();
    ctx.strokeStyle = "#E2E8F0"; ctx.lineWidth = 2; ctx.stroke();
    L.t(ctx, "Algoritma Dasar", x + 62, y + 154, 34, { weight: 800, color: C.tintaGelap });
    L.t(ctx, "Rp85.000", x + 62, y + 202, 32, { weight: 800, color: C.biruToko });
    L.t(ctx, "Jumlah: [ 1 ]", x + 62, y + 244, 23, { mono: true, weight: 600, color: C.tintaRedup });
    ctx.fillStyle = C.biruToko;
    ctx.beginPath(); ctx.roundRect(x + w - 282, y + 152, 218, 60, 12); ctx.fill();
    L.t(ctx, "Pesan Sekarang", x + w - 173, y + 190, 25, { weight: 800, color: "#FFFFFF", align: "center" });
    // Baris status hijau
    ctx.fillStyle = "rgba(5,150,105,0.11)";
    ctx.beginPath(); ctx.roundRect(x + 36, y + 294, w - 72, 64, 12); ctx.fill();
    L.t(ctx, "✓ Login lancar · 0 error di browser", x + 62, y + 336, 28, { weight: 800, color: C.hijau2 });
  }, { border: "rgba(56,189,248,0.6)" });
  ctx.restore();

  // Paruh bawah: lapis X-Ray gelap (terminal penyerang memanggil API tanpa login, tanpa bocoran hasil)
  ctx.save();
  ctx.beginPath(); ctx.rect(bx - 6, splitY, bw + 12, by + bh - splitY + 12); ctx.clip();
  ctx.fillStyle = C.term;
  ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 18); ctx.fill();
  // Kisi cetak biru X-Ray di dalam terminal
  ctx.strokeStyle = "rgba(56,189,248,0.12)"; ctx.lineWidth = 1;
  for (let gx = bx + 48; gx < bx + bw; gx += 48) {
    ctx.beginPath(); ctx.moveTo(gx, splitY); ctx.lineTo(gx, by + bh); ctx.stroke();
  }
  for (let gy = splitY + 48; gy < by + bh; gy += 48) {
    ctx.beginPath(); ctx.moveTo(bx, gy); ctx.lineTo(bx + bw, gy); ctx.stroke();
  }
  ctx.strokeStyle = C.cyan; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 18); ctx.stroke();

  L.t(ctx, "TERMINAL · TANPA LOGIN", bx + 38, splitY + 56, 24, { mono: true, weight: 800, color: C.cyan, ls: 1.5 });
  L.t(ctx, "$ curl -s http://127.0.0.1:4010", bx + 38, splitY + 124, 34, { mono: true, weight: 800, color: C.promptG, fit: bw - 76 });
  L.t(ctx, "          /api/pesanan", bx + 38, splitY + 178, 38, { mono: true, weight: 900, color: C.amber });
  L.t(ctx, "# tanpa cookie  ·  tanpa token", bx + 38, splitY + 236, 28, { mono: true, weight: 700, color: C.merah });

  // Kotak tanda tanya (tanpa bocoran isi JSON)
  const boxCol = B ? C.merah : C.amber;
  ctx.fillStyle = B ? "rgba(248,113,113,0.16)" : "rgba(251,191,36,0.15)";
  ctx.beginPath(); ctx.roundRect(bx + 38, splitY + 278, bw - 76, 122, 16); ctx.fill();
  ctx.strokeStyle = boxCol; ctx.lineWidth = 3.5; ctx.stroke();
  L.t(ctx, B ? "TANPA LOGIN → HTTP 200 ?" : "KELUARAN SERVER → ???", bx + bw / 2, splitY + 354, 42, { mono: true, weight: 900, color: boxCol, align: "center", fit: bw - 120 });
  ctx.restore();

  // Sinar pemindai X-Ray mendatar + lencana di tepi kanan
  ctx.save();
  const sg = ctx.createLinearGradient(0, splitY - 36, 0, splitY + 36);
  sg.addColorStop(0, "rgba(56,189,248,0)");
  sg.addColorStop(0.5, "rgba(56,189,248,0.62)");
  sg.addColorStop(1, "rgba(56,189,248,0)");
  ctx.fillStyle = sg;
  ctx.fillRect(bx - 18, splitY - 36, bw + 36, 72);
  ctx.strokeStyle = C.cyan; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(bx - 16, splitY); ctx.lineTo(bx + bw + 16, splitY); ctx.stroke();
  ctx.fillStyle = C.cyan;
  ctx.beginPath(); ctx.roundRect(bx + bw - 224, splitY - 26, 204, 52, 26); ctx.fill();
  L.t(ctx, "X-RAY API", bx + bw - 122, splitY + 10, 28, { mono: true, weight: 900, color: "#09121C", align: "center" });
  ctx.restore();

  // Gradasi gelap kiri agar tipografi dominan dan terbaca tajam di ponsel
  const g = ctx.createLinearGradient(0, 0, 1920, 0);
  g.addColorStop(0, "rgba(8,16,28,0.98)");
  g.addColorStop(0.47, "rgba(8,16,28,0.94)");
  g.addColorStop(0.55, "rgba(8,16,28,0.0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1920, 1080);

  const T = B
    ? [["KODE JALAN,", C.ink, 132], ["TAPI MUDAH", C.amber, 138], ["DIBOBOL?", C.merah, 158]]
    : [["15 MENIT", C.amber, 166], ["JADI WEB.", C.ink, 144], ["AMAN DIRILIS?", C.merah, 114]];
  let y = 296;
  T.forEach(([s, col, sz]) => {
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.88)";
    ctx.shadowBlur = 28;
    L.t(ctx, s, 74, y, sz, { weight: 900, color: col, fit: 845 });
    ctx.restore();
    y += sz * 1.18;
  });

  // Pita kategori bawah
  ctx.fillStyle = C.cyan;
  ctx.beginPath(); ctx.roundRect(74, 845, 760, 92, 14); ctx.fill();
  L.t(ctx, B ? "UJI VIBE CODING" : "VIBE CODING", 454, 910, 54, { weight: 900, color: "#09121C", align: "center" });
})();
