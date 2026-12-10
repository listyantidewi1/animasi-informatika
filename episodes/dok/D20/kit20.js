/* D20 — lanjutan D19: tiga model frontier (Fable 5.2, Gemini 4 Carbon, GPT-6.2 Astra) membuat animasi robot 3D lucu dengan modal sama, 3 USD.
   Memakai perangkat gambar D19 (kit19.js, kit19b.js, tokoh19.js, lucu19.js; namespace Kiko.d19) + tambahan di sini:
   registrasi adegan d20_b<seg>, robot peserta, dompet modal (koin yang terkuras), dan pita harga per juta token. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, TAU = Math.PI * 2;
  C.fable = "#D97757"; C.carbon = "#4C93D9"; C.astra = "#3FBF9A"; C.koin = "#E7B43C";
  L.reg20 = (seg, S) => { K.SCENES["d20_b" + seg] = function (ctx, b, l, t, TL) { D.vig = 0.32; const f = S[b.id]; if (f) f(ctx, b, l, t, TL); else L.latar(ctx, "gelap", t); }; };
  // peserta: urutan giliran uji (Carbon dulu, lalu Astra, lalu Fable)
  const P20 = L.P20 = {
    carbon: { nama: "Gemini 4 Carbon", id: "gemini-4-carbon", pembuat: "Google", col: C.carbon, lab: "CARBON", masuk: 4, keluar: 20, s: 1.0 },
    astra: { nama: "GPT-6.2 Astra", id: "gpt-6.2-astra", pembuat: "OpenAI", col: C.astra, lab: "ASTRA", masuk: 8, keluar: 40, s: 1.05 },
    fable: { nama: "Fable 5.2", id: "claude-fable-5-2", pembuat: "Anthropic", col: C.fable, lab: "FABLE", masuk: 8, keluar: 40, s: 1.05 } };
  L.URUT20 = ["carbon", "astra", "fable"];
  // robot peserta berdiri dengan kaki di garis lantai
  L.rob20 = (ctx, id, x, lantai, t, o = {}) => { const r = P20[id], s = (o.s || r.s) * (o.k || 1); L.robot(ctx, x, lantai - 128 * s, s, t, Object.assign({ col: r.col, label: r.lab }, o)); };
  // dompet modal: toples koin; sisa dalam USD (0..3). Koin berkurang dari atas; angka sisa di bawah.
  L.dompet = function (ctx, x, y, s, sisa, col, t, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const frac = clamp(sisa / (o.modal || 3));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    // toples
    ctx.fillStyle = "rgba(238,238,236,0.08)"; ctx.strokeStyle = "rgba(238,238,236,0.55)"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.roundRect(-90, -200, 180, 220, 30); ctx.fill(); ctx.stroke();
    ctx.fillStyle = col; ctx.fillRect(-70, -222, 140, 26);
    // koin bertumpuk (30 koin = 3 USD, satu koin = 10 sen)
    const n = Math.round(frac * 30);
    for (let i = 0; i < n; i++) { const r = Math.floor(i / 5), c = i % 5, cx = -64 + c * 32 + (r % 2) * 6, cy = 0 - r * 30;
      ctx.fillStyle = C.koin; ctx.beginPath(); ctx.ellipse(cx, cy, 15, 13, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = "#9C7414"; ctx.lineWidth = 3; ctx.stroke(); }
    if (frac <= 0.001) L.t(ctx, "HABIS", 0, -80, 40, { weight: 900, color: C.gagal, align: "center" });
    L.t(ctx, "$" + (Math.max(0, sisa)).toFixed(2).replace(".", ","), 0, 76, 46, { mono: true, weight: 800, color: frac < 0.15 ? C.gagal : C.inkG, align: "center" });
    if (o.label) L.t(ctx, o.label, 0, 118, 26, { mono: true, weight: 700, color: col, align: "center" });
    ctx.restore();
  };
  // pita harga per sejuta token
  L.harga = function (ctx, id, x, y, w, l, t0) { const r = P20[id], p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 20);
    ctx.fillStyle = "#171714"; ctx.fillRect(x, y, w, 150); ctx.fillStyle = r.col; ctx.fillRect(x, y, 8, 150);
    L.t(ctx, r.nama, x + 34, y + 52, 38, { weight: 800, color: C.inkG, fit: w - 60 });
    L.t(ctx, `input $${r.masuk}  ·  output $${r.keluar}`, x + 34, y + 104, 30, { mono: true, weight: 600, color: C.ink2G, fit: w - 60 });
    L.t(ctx, "per 1 juta token", x + 34, y + 138, 20, { weight: 600, color: C.ink2G });
    ctx.restore(); };

  // linimasa kerja agen: x,y,w; total menit; ev = [{m, s, col}] ; sampai = menit yang sudah berjalan (kepala bergerak)
  L.linimasa = function (ctx, x, y, w, total, ev, sampai, col, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    const px = m => x + w * clamp(m / total);
    ctx.fillStyle = "rgba(238,238,236,0.10)"; ctx.fillRect(x, y - 6, w, 12); ctx.fillStyle = col; ctx.fillRect(x, y - 6, px(sampai) - x, 12);
    for (let m = 0; m <= total + 0.01; m += (o.langkah || 5)) { L.t(ctx, m + " mnt", px(m), y + 50, 22, { mono: true, weight: 600, color: C.ink2G, align: "center" }); ctx.fillStyle = "rgba(238,238,236,0.3)"; ctx.fillRect(px(m) - 1, y + 8, 2, 14); }
    ev.forEach((e, i) => { if (e.m > sampai + 0.001) return; const ex = px(e.m), up = e.up != null ? e.up : i % 2 === 0;
      ctx.fillStyle = e.col || col; ctx.beginPath(); ctx.arc(ex, y, 13, 0, TAU); ctx.fill(); ctx.strokeStyle = "#0A0A09"; ctx.lineWidth = 3; ctx.stroke();
      ctx.strokeStyle = e.col || col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ex, y + (up ? -16 : 16)); ctx.lineTo(ex, y + (up ? -54 : 84)); ctx.stroke();
      L.t(ctx, e.s, ex, y + (up ? -66 : 116), o.size || 28, { weight: 700, color: e.col || C.inkG, align: e.al || "center", fit: o.fit || 380 }); });
    // kepala + jam
    const hx = px(sampai); ctx.fillStyle = "#FFF"; ctx.beginPath(); ctx.arc(hx, y, 8, 0, TAU); ctx.fill();
    if (o.jam !== false) { const mm = Math.floor(sampai), ss = Math.floor((sampai - mm) * 60); L.t(ctx, `${mm}:${String(ss).padStart(2, "0")}`, x + w, y - 120, 40, { mono: true, weight: 800, color: col, align: "right" }); }
    ctx.restore();
  };
  // kartu kutipan pesan agen
  L.kutip = function (ctx, judul, baris, x, y, w, col, l, t0, o = {}) { const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 18);
    const sz = o.size || 36, ls = []; baris.forEach(b => L.wrap(ctx, b.s, b.sz || sz, w - 80, { weight: b.w || 600 }).forEach(x => ls.push({ s: x, sz: b.sz || sz, w: b.w || 600, col: b.col })));
    const h = 96 + ls.reduce((s, r) => s + r.sz * 1.35, 0) + 30; ctx.fillStyle = C.hitam2; ctx.fillRect(x, y, w, h); ctx.fillStyle = col; ctx.fillRect(x, y, 10, h);
    L.t(ctx, judul, x + 44, y + 62, 28, { mono: true, weight: 700, color: col }); let yy = y + 96;
    ls.forEach(r => { yy += r.sz * 1.1; L.t(ctx, r.s, x + 44, yy, r.sz, { weight: r.w, color: r.col || C.inkG }); yy += r.sz * 0.25; }); ctx.restore(); return h; };
  // kubus isometrik berputar (untuk menjelaskan objek 3D yang digerakkan nomor frame)
  L.kubus = function (ctx, cx, cy, r, sudut, col) {
    const v = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map(([X, Y, Z]) => {
      const x1 = X * Math.cos(sudut) - Z * Math.sin(sudut), z1 = X * Math.sin(sudut) + Z * Math.cos(sudut), y1 = Y * Math.cos(0.5) - z1 * Math.sin(0.5), z2 = Y * Math.sin(0.5) + z1 * Math.cos(0.5);
      return [cx + x1 * r, cy + y1 * r, z2]; });
    const F = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 5], [0, 3, 7, 4]];
    F.map(f => ({ f, z: f.reduce((s, i) => s + v[i][2], 0) })).sort((a, b) => b.z - a.z).forEach(({ f }, k) => {
      ctx.fillStyle = D.hexA(col, 0.35 + 0.12 * k); ctx.strokeStyle = "#0A0A09"; ctx.lineWidth = 4; ctx.beginPath(); f.forEach((i, j) => j ? ctx.lineTo(v[i][0], v[i][1]) : ctx.moveTo(v[i][0], v[i][1])); ctx.closePath(); ctx.fill(); ctx.stroke(); });
  };

  // bingkai klip polos (tanpa bilah pemutar) untuk ukuran kecil; detik 0..8
  L.klip = function (ctx, k, x, y, w, detik, o = {}) { const R = K.d19rem, a = o.a == null ? 1 : o.a; if (!R || a <= 0.01) return; const h = w * 9 / 16, n = R[k] || 120;
    const i = clamp(Math.floor(clamp(detik, 0, 7.99) * R.fps) + 1, 1, n), im = L.img(`rem_${k}_${String(i).padStart(3, "0")}`);
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.fillRect(x + 10, y + 10, w, h); ctx.fillStyle = "#000"; ctx.fillRect(x, y, w, h);
    if (im) { if (o.crop) { const [cx, cy, cw, ch] = o.crop; ctx.drawImage(im, cx / 2, cy / 2, cw / 2, ch / 2, x, y, w, h); } else ctx.drawImage(im, x, y, w, h); }
    ctx.strokeStyle = o.col || "rgba(238,238,236,0.5)"; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h);
    if (o.cap) L.t(ctx, o.cap, x + w / 2, y + h + 38, o.capSz || 26, { weight: 700, color: o.capCol || C.ink2G, align: "center", fit: w });
    ctx.restore(); return { x, y, w, h }; };
  // tiga klip berdampingan
  L.tigaKlip = function (ctx, l, detik, o = {}) { const w = o.w || 540, gap = (1700 - 3 * w) / 2;
    L.URUT20.forEach((id, i) => { const p = o.at ? L.pop(l, o.at[i]) : { a: 1, sp: 1 }; if (p.a <= 0) return; const r = P20[id];
      L.rem(ctx, "t_" + id, 110 + i * (w + gap), o.y || 300, w, detik, { dur: 8, a: p.a, label: o.sembunyi ? "PESERTA " + (i + 1) : r.lab, col: o.sembunyi ? C.ink2G : r.col, file: "out/lucu3d.mp4" }); }); };
  // kartu skor akhir per peserta
  L.skor = function (ctx, id, nilai, data, l, t0) { const r = P20[id];
    L.angkaBesar(ctx, nilai, 420, 470, 190, r.col, l, t0); L.t(ctx, "dari 5", 420, 560, 40, { weight: 700, color: C.ink2G, align: "center", a: ramp(l, t0, 0.5) });
    data.forEach(([lab, v], i) => L.stat(ctx, 800 + (i % 2) * 520, 220 + Math.floor(i / 2) * 260, 480, 200, lab, v, r.col, l, t0 + 0.4 + i * 0.35)); };
})(typeof window !== "undefined" ? window : globalThis);
