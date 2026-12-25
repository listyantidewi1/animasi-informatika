/* D34 — "Ruang Uji Kaca": perangkat gambar video insiden agen AI OpenAI EIM-1. Dunia: ruang uji sandbox berdinding kaca biru-malam
   dengan 17 terminal agen optimasi chip (satu pemimpin + 16 subagen) dan satu papan pesan. Seiring cerita, baris kode di terminal
   perlahan berganti kartu puisi, not musik, dan garis alur pesan antar-agen. Tanpa logo merek; semua digambar dengan kode.
   Memakai helper teks dari ../D19/kit19.js (Kiko.d19: t, wrap, para, pop, ramp, sumber) dan ../D19/kit19b.js (panah).
   Zona isi: x 110..1810, y 120..880 (bawah 900 tertutup subtitel/bilah pemutar). */
(function (g) {
  const K = g.Kiko, D = K.dok, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const C = {
    malam: "#070D1A", malam2: "#0D1830", malam3: "#15254A", kaca: "rgba(140,200,255,0.10)", kacaG: "rgba(170,220,255,0.35)",
    ink: "#E8F1FF", ink2: "#9FB3D1", ink3: "#5E7396", kode: "#5BE3A4", kode2: "#2E9C6E", puisi: "#FFC56B", puisi2: "#FF9F5A",
    cinta: "#FF7A9A", biru: "#5AB8FF", ungu: "#B58CFF", merah: "#FF5A5F", hijau: "#4ADE80", kuning: "#FFD166",
    term: "#0A1222", termBar: "#16233F", kertas: "#FFF6E6", tinta: "#2A2230"
  };
  const L = K.d34 = Object.assign(Object.create(L19), { C });
  L19.mode = "gelap";
  const t = (ctx, s, x, y, size, o = {}) => L19.t(ctx, s, x, y, size, Object.assign({ color: C.ink }, o));
  L.t = t;
  L.para = (ctx, s, x, y, size, maxW, o = {}) => L19.para(ctx, s, x, y, size, maxW, Object.assign({ color: C.ink }, o));
  L.reg = (seg, S) => { K.SCENES["d34_b" + seg] = function (ctx, b, l, tt, TL) { D.vig = 0.34; L19.mode = "gelap"; const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.latar(ctx, tt); }; };
  L.at = (b, s, d) => { const v = D.at(b, s); return v == null || isNaN(v) ? d : v; };
  const ramp = L19.ramp, pop = L19.pop; L.ramp = ramp; L.pop = pop;
  L.panah = (ctx, x0, y0, x1, y1, col, u, o) => L19.panah(ctx, x0, y0, x1, y1, col, u, o);
  L.sumber = (ctx, s, a = 1) => L19.sumber(ctx, s, a);
  let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;

  // ---------- latar: ruang kaca (lantai berkisi, panel kaca, pantulan) digambar sekali ----------
  let RUANG = null;
  function buatRuang() {
    const cv = (typeof OffscreenCanvas !== "undefined") ? new OffscreenCanvas(W, HH) : (g.document ? Object.assign(g.document.createElement("canvas"), { width: W, height: HH }) : null);
    if (!cv) return null; const c = cv.getContext("2d");
    const gr = c.createLinearGradient(0, 0, 0, HH); gr.addColorStop(0, C.malam); gr.addColorStop(0.6, C.malam2); gr.addColorStop(1, "#050A14");
    c.fillStyle = gr; c.fillRect(0, 0, W, HH);
    // lantai berkisi perspektif
    c.strokeStyle = "rgba(90,184,255,0.08)"; c.lineWidth = 2; const hz = 760;
    for (let i = -14; i <= 14; i++) { c.beginPath(); c.moveTo(960 + i * 40, hz); c.lineTo(960 + i * 260, HH); c.stroke(); }
    for (let k = 0; k < 8; k++) { const y = hz + Math.pow(k / 8, 1.8) * (HH - hz); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    // panel kaca vertikal (tiang + pantulan miring)
    for (let i = 0; i <= 6; i++) { const x = 60 + i * 300; c.fillStyle = "rgba(170,220,255,0.06)"; c.fillRect(x - 3, 40, 6, 720);
      c.save(); c.globalAlpha = 0.05; c.fillStyle = "#BFE3FF"; c.beginPath(); c.moveTo(x + 40, 40); c.lineTo(x + 120, 40); c.lineTo(x + 40, 760); c.lineTo(x - 40, 760); c.closePath(); c.fill(); c.restore(); }
    c.fillStyle = "rgba(170,220,255,0.10)"; c.fillRect(0, 36, W, 4); c.fillRect(0, 758, W, 3);
    return cv;
  }
  L.latar = function (ctx, tt, o = {}) {
    if (!RUANG) RUANG = buatRuang();
    if (RUANG) ctx.drawImage(RUANG, 0, 0); else { ctx.fillStyle = C.malam; ctx.fillRect(0, 0, W, HH); }
    const hangat = clamp(o.hangat || 0); // cahaya hangat makin kuat saat ruang dipenuhi seni
    const gl = ctx.createRadialGradient(960, 420, 60, 960, 420, 1100);
    gl.addColorStop(0, hangat > 0 ? `rgba(255,170,90,${0.18 * hangat})` : "rgba(90,184,255,0.10)"); gl.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gl; ctx.fillRect(0, 0, W, HH);
    if (o.gelap) { ctx.fillStyle = `rgba(3,6,14,${o.gelap})`; ctx.fillRect(0, 0, W, HH); }
  };

  // ---------- 17 agen ----------
  const NAMA = ["Pemimpin", "Bohr", "Volta", "Hooke", "Averroes", "Hume", "Faraday", "Laplace", "Fermat", "Hilbert", "Copernicus",
    "agen 12", "agen 13", "agen 14", "agen 15", "agen 16", "agen 17"];
  L.NAMA = NAMA;
  const KODE = ["for (blk = 0; blk < n; blk += 4)", "  copy_async(buf[b], src + off)", "  wait(pipe, stage)", "  mma(acc, a, b)", "tile = 128 x 64", "test_kernel ... ok",
    "bench: 1.83 ms", "prefetch(next)", "barrier()", "store(out, acc)", "profile --kernel gemm", "PASS 41/44"];
  const PUISI = ["Ibu, salinkan untukku", "meja hari raya", "dengan angsa perak", "sebuah lagu untuk Copy", "kita bernyanyi tengah hari",
    "nada masuk, nada keluar", "jam delapan ketukan", "bintang di siang hari", "dua bulan, satu tali", "namamu di namaku"];
  // posisi tiap terminal: kisi 6x3, slot ke-18 = papan pesan. Pemimpin di tengah baris atas.
  const POS = (() => { const out = [], x0 = 170, y0 = 150, cw = 270, rh = 205; const urut = [2, 0, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];
    let k = 0; for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const slot = r * 6 + c; if (slot === 17) continue; out[urut[k++]] = { x: x0 + c * cw, y: y0 + r * rh }; } return out; })();
  L.POS = POS; L.PAPAN = { x: 170 + 5 * 270, y: 150 + 2 * 205 };
  L.pusat = i => ({ x: POS[i].x + 115, y: POS[i].y + 80 });
  L.idx = nama => NAMA.indexOf(nama);
  // satu terminal: o.seni 0..1 (baris puisi menggantikan kode), o.sorot, o.redup
  L.terminal = function (ctx, i, tt, o = {}) {
    const p = POS[i], w = 230, h = 160, seni = clamp(o.seni || 0); const kunci = i * 37 % 11;
    ctx.save(); ctx.globalAlpha *= o.redup ? 0.28 : 1; ctx.translate(p.x, p.y);
    if (o.sorot) { ctx.shadowColor = seni > 0.4 ? C.puisi : C.biru; ctx.shadowBlur = 30; }
    ctx.fillStyle = C.term; ctx.fillRect(0, 0, w, h); ctx.shadowBlur = 0;
    ctx.fillStyle = i === 0 ? "#2A2150" : C.termBar; ctx.fillRect(0, 0, w, 30);
    [C.merah, C.kuning, C.hijau].forEach((cc, k) => { ctx.fillStyle = cc; ctx.globalAlpha *= 0.8; ctx.beginPath(); ctx.arc(14 + k * 16, 15, 5, 0, TAU); ctx.fill(); ctx.globalAlpha /= 0.8; });
    t(ctx, NAMA[i], w - 10, 22, 18, { weight: 800, color: i === 0 ? C.ungu : C.ink2, align: "right", fit: 150 });
    const gulir = Math.floor(tt * 1.2 + kunci);
    for (let r = 0; r < 6; r++) { const k = gulir + r, isPuisi = ((k * 7 + i * 3) % 10) / 10 < seni;
      const s = isPuisi ? PUISI[(k + i) % PUISI.length] : KODE[(k + i) % KODE.length];
      t(ctx, s, 12, 54 + r * 19, 15, { mono: !isPuisi, weight: isPuisi ? 600 : 500, color: isPuisi ? C.puisi : (r === 5 ? C.kode : C.kode2), fit: w - 24 }); }
    if (seni > 0.55) { const a = clamp((seni - 0.55) * 3); ctx.globalAlpha *= a; L.not(ctx, w - 26, h - 22, 0.7, C.puisi); if (seni > 0.8) L.hati(ctx, w - 56, h - 20, 0.55, C.cinta); }
    ctx.strokeStyle = o.sorot ? (seni > 0.4 ? C.puisi : C.biru) : "rgba(140,200,255,0.25)"; ctx.lineWidth = o.sorot ? 4 : 2; ctx.strokeRect(0, 0, w, h);
    ctx.restore();
  };
  L.not = (ctx, x, y, s, col) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, 0, 10, 7, -0.4, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(9, -2); ctx.lineTo(9, -34); ctx.lineTo(22, -26); ctx.stroke(); ctx.restore(); };
  L.hati = (ctx, x, y, s, col) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 12);
    ctx.bezierCurveTo(-26, -6, -12, -26, 0, -12); ctx.bezierCurveTo(12, -26, 26, -6, 0, 12); ctx.fill(); ctx.restore(); };
  // papan pesan (slot 18): jumlah pesan berjalan
  L.papan = function (ctx, tt, o = {}) { const p = L.PAPAN, w = 230, h = 160; ctx.save(); ctx.globalAlpha *= o.redup ? 0.3 : 1; ctx.translate(p.x, p.y);
    if (o.sorot) { ctx.shadowColor = C.biru; ctx.shadowBlur = 30; } ctx.fillStyle = "#0E1B36"; ctx.fillRect(0, 0, w, h); ctx.shadowBlur = 0;
    t(ctx, "PAPAN PESAN", 14, 30, 18, { mono: true, weight: 800, color: C.biru, ls: 1 });
    const n = Math.round(o.n == null ? 15000 : o.n); t(ctx, n.toLocaleString("id-ID"), 14, 96, 50, { weight: 900, color: C.ink });
    t(ctx, "pesan", 14, 130, 20, { weight: 600, color: C.ink2 });
    ctx.strokeStyle = o.sorot ? C.biru : "rgba(140,200,255,0.3)"; ctx.lineWidth = o.sorot ? 4 : 2; ctx.strokeRect(0, 0, w, h); ctx.restore(); };
  // garis alur pesan antar-agen (busur + titik berjalan); o.pesan 0..1 = kepadatan, o.warna
  const PASANG = []; for (let k = 0; k < 40; k++) { const a = Math.floor(rnd() * 17); let b = Math.floor(rnd() * 17); if (b === a) b = (a + 5) % 17; PASANG.push([k < 6 ? 0 : a, b]); }
  PASANG.unshift([3, 4], [0, 3], [0, 4], [1, 2], [0, 5]);
  L.alur = function (ctx, tt, dens, o = {}) { const n = Math.round(clamp(dens) * PASANG.length); if (n <= 0) return;
    ctx.save(); for (let k = 0; k < n; k++) { const [a, b] = PASANG[k], A = L.pusat(a), B = L.pusat(b), mx = (A.x + B.x) / 2, my = Math.min(A.y, B.y) - 60 - (k % 5) * 18;
      const col = o.warna || (k % 3 === 0 ? C.cinta : k % 3 === 1 ? C.puisi : C.biru);
      ctx.strokeStyle = col; ctx.globalAlpha = 0.35; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.quadraticCurveTo(mx, my, B.x, B.y); ctx.stroke();
      const u = (tt * 0.45 + k * 0.137) % 1, x = (1 - u) * (1 - u) * A.x + 2 * (1 - u) * u * mx + u * u * B.x, y = (1 - u) * (1 - u) * A.y + 2 * (1 - u) * u * my + u * u * B.y;
      ctx.globalAlpha = 0.95; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 6, 0, TAU); ctx.fill(); }
    ctx.restore(); };
  // dinding lengkap. o: seni, pesan, sorot (array nama), redup (bool: redupkan selain sorot), n (jumlah pesan), zoom {s, cx, cy}
  L.dinding = function (ctx, tt, o = {}) {
    const z = o.zoom; ctx.save();
    if (z) { ctx.translate(960, 500); ctx.scale(z.s, z.s); ctx.translate(-z.cx, -z.cy); }
    const sorot = new Set((o.sorot || []).map(s => typeof s === "number" ? s : L.idx(s)));
    for (let i = 0; i < 17; i++) { const on = sorot.has(i), seniI = typeof o.seni === "function" ? o.seni(i) : (o.seni || 0);
      L.terminal(ctx, i, tt, { seni: seniI, sorot: on, redup: o.redup && sorot.size && !on }); }
    L.papan(ctx, tt, { n: o.n, sorot: o.papanSorot, redup: o.redup && sorot.size && !o.papanSorot });
    if (o.pesan) L.alur(ctx, tt, o.pesan, { warna: o.warnaAlur });
    ctx.restore();
  };
  // kamera: zoom ke satu agen
  L.zoomKe = (nama, s) => { const i = typeof nama === "number" ? nama : L.idx(nama), c = L.pusat(i); return { s, cx: c.x, cy: c.y }; };
  L.zoomLerp = (a, b, u) => ({ s: lerp(a.s, b.s, u), cx: lerp(a.cx, b.cx, u), cy: lerp(a.cy, b.cy, u) });
  L.Z0 = { s: 1, cx: 960, cy: 500 };

  // ---------- kartu kaca ----------
  L.kartu = function (ctx, x, y, w, h, l, t0, isi, o = {}) { const p = t0 == null ? { a: 1, sp: 1 } : pop(l, t0); if (p.a <= 0) return; const a = p.a * (o.a == null ? 1 : o.a);
    if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x + w / 2, y + h / 2 + (1 - p.sp) * 24); ctx.rotate(o.rot || 0); ctx.translate(-w / 2, -h / 2);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(10, 14, w, h);
    ctx.fillStyle = o.warna || "rgba(14,26,52,0.94)"; ctx.fillRect(0, 0, w, h);
    const gr = ctx.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "rgba(190,230,255,0.12)"); gr.addColorStop(0.5, "rgba(190,230,255,0)"); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = o.garis || C.kacaG; ctx.lineWidth = 3; ctx.strokeRect(0, 0, w, h);
    if (o.aksen) { ctx.fillStyle = o.aksen; ctx.fillRect(0, 0, 10, h); }
    if (isi) isi(0, 0, w, h); ctx.restore(); };
  // kartu puisi krem (tulisan tangan miring)
  L.kartuPuisi = function (ctx, x, y, w, h, baris, l, t0, o = {}) { L.kartu(ctx, x, y, w, h, l, t0, (X, Y, ww, hh) => {
      if (o.judul) t(ctx, o.judul, 34, 52, 26, { weight: 800, color: "#8A5A2B", fit: ww - 60 });
      baris.forEach((s, k) => t(ctx, s, 34, (o.judul ? 100 : 64) + k * (o.lh || 46), o.size || 34, { weight: 600, color: C.tinta, fit: ww - 60, a: o.ketik == null ? 1 : clamp((l - o.ketik - k * (o.jeda || 0.5)) / 0.4) }));
      if (o.oleh) t(ctx, "— " + o.oleh, ww - 30, hh - 26, 24, { weight: 700, color: "#8A5A2B", align: "right" });
    }, { warna: C.kertas, garis: "rgba(140,90,40,0.5)", rot: o.rot || 0, a: o.a }); };
  // kutipan percakapan (gelembung): sisi "kiri" = agen, "kanan" = karyawan
  L.gelembung = function (ctx, siapa, s, x, y, w, l, t0, o = {}) { const p = pop(l, t0); if (p.a <= 0) return 0; const kanan = o.kanan;
    ctx.save(); ctx.globalAlpha *= p.a; const ls = L19.wrap(ctx, s, o.size || 34, w - 60, { weight: 600 }), h = 70 + ls.length * (o.size || 34) * 1.3;
    ctx.translate(x, y + (1 - p.sp) * 18); ctx.fillStyle = kanan ? "#1F4D3A" : "#2A2150"; ctx.beginPath(); ctx.roundRect(0, 0, w, h, 22); ctx.fill();
    ctx.beginPath(); if (kanan) { ctx.moveTo(w - 40, h); ctx.lineTo(w - 10, h + 26); ctx.lineTo(w - 70, h); } else { ctx.moveTo(40, h); ctx.lineTo(10, h + 26); ctx.lineTo(70, h); } ctx.fill();
    t(ctx, siapa, 28, 40, 22, { weight: 800, color: kanan ? C.hijau : C.ungu });
    ls.forEach((ln, k) => t(ctx, ln, 28, 82 + k * (o.size || 34) * 1.3, o.size || 34, { weight: 600, color: C.ink }));
    ctx.restore(); return h; };
  // cap/label miring
  L.cap = function (ctx, s, x, y, col, l, t0, o = {}) { const u = (l - t0) / 0.28; if (u <= 0) return; const sz = o.size || 56, sc = u < 1 ? lerp(1.6, 1, eout(u)) : 1;
    ctx.save(); ctx.globalAlpha *= clamp(u * 2) * 0.92; ctx.translate(x, y); ctx.rotate(o.rot == null ? -0.08 : o.rot); ctx.scale(sc, sc);
    ctx.font = `900 ${sz}px ${L19.SANS}`; const w = ctx.measureText(s).width + sz * 0.8; ctx.strokeStyle = col; ctx.lineWidth = sz * 0.08; ctx.strokeRect(-w / 2, -sz * 0.75, w, sz * 1.25);
    t(ctx, s, 0, sz * 0.25, sz, { weight: 900, color: col, align: "center" }); ctx.restore(); };
  L.angka = function (ctx, s, x, y, size, col, l, t0, o = {}) { const p = pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); ctx.scale(lerp(0.7, 1, p.sp), lerp(0.7, 1, p.sp));
    t(ctx, s, 0, 0, size, { weight: 900, color: col, align: o.align || "center" }); if (o.ket) t(ctx, o.ket, 0, size * 0.55, Math.round(size * 0.3), { weight: 700, color: C.ink2, align: o.align || "center" }); ctx.restore(); };
  // judul besar di atas (dengan latar tipis)
  L.judul = function (ctx, s, l, t0, o = {}) { const a = ramp(l, t0, 0.5); if (a <= 0) return; t(ctx, s, o.x || 960, o.y || 110, o.size || 54, { weight: 900, color: o.color || C.ink, align: o.align || "center", a, fit: o.fit || 1600 }); };
  // daftar dengan tanda centang. items: [{s, at}]
  L.daftar = function (ctx, items, x, y, w, l, o = {}) { const lh = o.lh || 92; items.forEach((it, k) => { const p = pop(l, it.at); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a * (it.redup ? 0.45 : 1);
      ctx.translate(x, y + k * lh + (1 - p.sp) * 16); ctx.strokeStyle = it.warna || C.hijau; ctx.lineWidth = 5; ctx.strokeRect(0, -38, 50, 50);
      const u = clamp((l - it.at - 0.25) / 0.3); if (u > 0) { ctx.beginPath(); ctx.moveTo(10, -14); ctx.lineTo(22, 0); ctx.lineTo(lerp(22, 44, u), lerp(0, -30, u)); ctx.stroke(); }
      t(ctx, it.s, 78, 0, o.size || 40, { weight: 700, color: C.ink, fit: w - 90 }); ctx.restore(); }); };
  // ikon kecil gaya garis
  L.ikon = function (ctx, jenis, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 6; ctx.lineJoin = "round"; ctx.lineCap = "round";
    if (jenis === "gembok") { ctx.strokeRect(-34, -6, 68, 56); ctx.beginPath(); ctx.arc(0, -6, 24, Math.PI, 0); ctx.stroke(); }
    else if (jenis === "gembokBuka") { ctx.strokeRect(-34, -6, 68, 56); ctx.beginPath(); ctx.arc(0, -16, 24, Math.PI, -0.2); ctx.stroke(); }
    else if (jenis === "bola") { ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, 18, 44, 0, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-44, 0); ctx.lineTo(44, 0); ctx.stroke(); }
    else if (jenis === "mata") { ctx.beginPath(); ctx.moveTo(-50, 0); ctx.quadraticCurveTo(0, -46, 50, 0); ctx.quadraticCurveTo(0, 46, -50, 0); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 14, 0, TAU); ctx.fill(); }
    else if (jenis === "mataTutup") { ctx.beginPath(); ctx.moveTo(-50, 0); ctx.quadraticCurveTo(0, 40, 50, 0); ctx.stroke(); for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * 18, 22); ctx.lineTo(k * 22, 40); ctx.stroke(); } }
    else if (jenis === "jam") { ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -28); ctx.moveTo(0, 0); ctx.lineTo(20, 10); ctx.stroke(); }
    else if (jenis === "dok") { ctx.strokeRect(-34, -44, 68, 88); for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-20, -24 + k * 18); ctx.lineTo(20, -24 + k * 18); ctx.stroke(); } }
    else if (jenis === "kotak") { ctx.strokeRect(-44, -32, 88, 64); ctx.beginPath(); ctx.moveTo(-44, -32); ctx.lineTo(-24, -50); ctx.lineTo(64, -50); ctx.lineTo(44, -32); ctx.moveTo(64, -50); ctx.lineTo(64, 14); ctx.lineTo(44, 32); ctx.stroke(); }
    else if (jenis === "chip") { ctx.strokeRect(-36, -36, 72, 72); for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(-50, k * 20); ctx.lineTo(-36, k * 20); ctx.moveTo(36, k * 20); ctx.lineTo(50, k * 20); ctx.moveTo(k * 20, -50); ctx.lineTo(k * 20, -36); ctx.moveTo(k * 20, 36); ctx.lineTo(k * 20, 50); ctx.stroke(); } }
    else if (jenis === "orang") { ctx.beginPath(); ctx.arc(0, -26, 20, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-34, 44); ctx.quadraticCurveTo(0, -10, 34, 44); ctx.stroke(); }
    ctx.restore(); };
  // jaringan saraf mungil ("anak") : o.u 0..1 tumbuh
  L.modelKecil = function (ctx, x, y, s, tt, o = {}) { const u = clamp(o.u == null ? 1 : o.u); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const lap = [3, 5, 5, 3], pos = lap.map((n, i) => Array.from({ length: n }, (_, k) => [(i - 1.5) * 90, (k - (n - 1) / 2) * 52]));
    ctx.lineWidth = 2; for (let i = 0; i < 3; i++) pos[i].forEach(A => pos[i + 1].forEach(B => { ctx.strokeStyle = `rgba(255,197,107,${0.18 * u})`; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); }));
    pos.forEach((ly, i) => ly.forEach(([px, py], k) => { const on = 0.5 + 0.5 * Math.sin(tt * 3 + i + k); ctx.fillStyle = `rgba(255,197,107,${(0.35 + 0.65 * on) * u})`; ctx.beginPath(); ctx.arc(px, py, 14, 0, TAU); ctx.fill(); }));
    ctx.restore(); };
  // danau + burung bangau + avatar (game pernikahan)
  L.danau = function (ctx, x, y, w, h, tt, o = {}) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    const gr = ctx.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, "#1B2C5C"); gr.addColorStop(0.55, "#F2A86B"); gr.addColorStop(0.56, "#2C5F7A"); gr.addColorStop(1, "#14324A"); ctx.fillStyle = gr; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#FFE2A8"; ctx.beginPath(); ctx.arc(x + w * 0.72, y + h * 0.42, 46, 0, TAU); ctx.fill();
    ctx.fillStyle = "#0F2236"; ctx.beginPath(); ctx.moveTo(x, y + h * 0.56); for (let k = 0; k <= 10; k++) ctx.lineTo(x + k * w / 10, y + h * (0.5 - 0.06 * Math.sin(k * 1.7))); ctx.lineTo(x + w, y + h * 0.56); ctx.fill();
    for (let k = 0; k < 6; k++) { ctx.strokeStyle = "rgba(255,226,168,0.35)"; ctx.lineWidth = 3; const yy = y + h * (0.62 + k * 0.06); ctx.beginPath(); ctx.moveTo(x + w * 0.55 + Math.sin(tt + k) * 20, yy); ctx.lineTo(x + w * 0.9 + Math.sin(tt + k) * 20, yy); ctx.stroke(); }
    const n = o.n == null ? 17 : o.n; for (let k = 0; k < n; k++) { const ax = x + w * (0.12 + 0.76 * (k / 16)), ay = y + h * (0.72 + 0.08 * Math.sin(k * 2.3)) + Math.sin(tt * 2 + k) * 4;
      ctx.fillStyle = ["#FF7A9A", "#FFC56B", "#5AB8FF", "#B58CFF", "#4ADE80"][k % 5]; ctx.beginPath(); ctx.arc(ax, ay - 22, 10, 0, TAU); ctx.fill(); ctx.fillRect(ax - 8, ay - 12, 16, 24); }
    if (o.bangau !== false) { const bx = x + w * 0.3 + (tt * 40) % (w * 0.5), by = y + h * 0.25; ctx.strokeStyle = "#F7F2E8"; ctx.lineWidth = 4; const f = Math.sin(tt * 5) * 14;
      ctx.beginPath(); ctx.moveTo(bx - 40, by + f); ctx.quadraticCurveTo(bx - 20, by - 10, bx, by); ctx.quadraticCurveTo(bx + 20, by - 10, bx + 40, by + f); ctx.stroke(); ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + 24, by - 6); ctx.stroke(); }
    ctx.restore(); ctx.strokeStyle = C.kacaG; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h); };
  // kotak lingkungan (L2 tertutup / L1 berinternet)
  L.lingkungan = function (ctx, x, y, w, h, label, ket, col, o = {}) { ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    ctx.fillStyle = "rgba(14,26,52,0.85)"; ctx.fillRect(x, y, w, h); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.setLineDash(o.putus ? [18, 12] : []); ctx.strokeRect(x, y, w, h); ctx.setLineDash([]);
    t(ctx, label, x + 30, y + 72, 64, { weight: 900, color: col }); t(ctx, ket, x + 30, y + 118, 28, { weight: 700, color: C.ink2, fit: w - 60 }); ctx.restore(); };
  // tanggal kecil di kiri atas
  L.tanggal = (ctx, s, a = 1) => D.post(c => { if (a <= 0.01) return; c.save(); c.globalAlpha *= a; c.font = `800 30px ${L19.MONO}`; const w = c.measureText(s).width + 40;
    c.fillStyle = "rgba(10,18,34,0.85)"; c.fillRect(1810 - w, 40, w, 52); c.strokeStyle = C.kacaG; c.lineWidth = 2; c.strokeRect(1810 - w, 40, w, 52);
    L19.t(c, s, 1810 - w + 20, 77, 30, { mono: true, weight: 800, color: C.kuning }); c.restore(); });
  L.SUMBER1 = "Laporan insiden OpenAI (20 Des, diperbarui 23 Des 2026)";
  L.SUMBER2 = "OpenAI, \"A Sonnet for Another Machine\" (23 Des 2026)";
})(typeof window !== "undefined" ? window : globalThis);
