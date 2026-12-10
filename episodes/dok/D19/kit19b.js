/* D19 — perangkat tambahan: papan tujuh peserta (tiga kelompok biaya), pemutar video hasil Remotion, laptop, meter, kartu statistik.
   Warna kelompok: lokal = kuning, cloud OpenRouter = biru, Claude asli = terakota. Lulus = hijau, gagal = merah. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, TAU = Math.PI * 2;
  C.lokal = "#E7B43C"; C.cloud = "#4C93D9"; C.claude = "#D97757"; C.ok = "#5DB36B"; C.gagal = "#FF4B3E";
  const GR = L.GRUP = {
    lokal: { n: "LOKAL", sub: "di laptop · Rp0 (listrik)", col: C.lokal, x: 130 },
    cloud: { n: "CLOUD · OPENROUTER", sub: "gratis atau sangat murah", col: C.cloud, x: 700 },
    claude: { n: "CLAUDE ASLI", sub: "dari langganan · patokan", col: C.claude, x: 1270 } };
  const PS = L.PESERTA = [
    { id: "q4", g: "lokal", nama: "qwen3.5:4b", ket: "4 miliar parameter · 3,3 GB" },
    { id: "q9", g: "lokal", nama: "qwen3.5:9b", ket: "9 miliar parameter · 6,6 GB" },
    { id: "n30", g: "lokal", nama: "nemotron-3.5-lightning:30b", ket: "30 miliar parameter · 25 GB" },
    { id: "nf", g: "cloud", nama: "nemotron-3.5-lightning:free", ket: "model yang sama, gratis" },
    { id: "glm", g: "cloud", nama: "z-ai/glm-5.3-flash", ket: "sangat murah" },
    { id: "opus", g: "claude", nama: "claude-opus-5-5", ket: "Claude Opus" },
    { id: "haiku", g: "claude", nama: "claude-haiku-5-5", ket: "Claude Haiku" } ];
  L.kartuPos = id => { const p = PS.find(x => x.id === id), j = PS.filter(x => x.g === p.g).indexOf(p); return { x: GR[p.g].x, y: 300 + j * 172, w: 520, h: 150 }; };
  // papan: o.grup(g) -> alpha kelompok; o.st(id) -> {s, col, at} status; o.hl(id) -> 0..1 sorot; o.redup(id) -> 0..1
  L.papan = function (ctx, l, t, o = {}) {
    Object.keys(GR).forEach(k => { const G = GR[k], a = o.grup ? o.grup(k) : 1; if (a <= 0.01) return;
      ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, (1 - a) * 20);
      ctx.fillStyle = G.col; ctx.fillRect(G.x, 200, 520, 8);
      L.t(ctx, G.n, G.x, 252, 34, { mono: true, weight: 800, color: G.col, ls: 1, fit: 520 });
      L.t(ctx, G.sub, G.x, 286, 24, { weight: 600, color: C.ink2G, fit: 520 });
      PS.filter(p => p.g === k).forEach(p => { const q = L.kartuPos(p.id), r = o.redup ? o.redup(p.id) : 0, hl = o.hl ? o.hl(p.id) : 0;
        ctx.save(); ctx.globalAlpha *= 1 - 0.6 * r; const y = q.y + 18;
        ctx.fillStyle = C.hitam2; ctx.fillRect(q.x, y, q.w, q.h); ctx.fillStyle = G.col; ctx.fillRect(q.x, y, 8, q.h);
        if (hl > 0.01) { ctx.save(); ctx.globalAlpha *= hl; ctx.strokeStyle = C.inkG; ctx.lineWidth = 5; ctx.strokeRect(q.x - 4, y - 4, q.w + 8, q.h + 8); ctx.restore(); }
        L.t(ctx, p.nama, q.x + 30, y + 52, 29, { mono: true, weight: 700, color: C.inkG, fit: q.w - 60 });
        L.t(ctx, p.ket, q.x + 30, y + 90, 24, { weight: 500, color: C.ink2G, fit: q.w - 60 });
        const st = o.st && o.st(p.id);
        if (st) { const u = st.at == null ? 1 : L.pop(l, st.at); const pa = st.at == null ? 1 : u.a, sp = st.at == null ? 1 : u.sp; if (pa > 0.01) {
          ctx.save(); ctx.globalAlpha *= pa; ctx.font = `800 26px ${L.SANS}`; const tw = ctx.measureText(st.s).width + 34, px = q.x + 30, py = y + 106;
          ctx.translate(px, py + 17); ctx.scale(lerp(1.25, 1, sp), lerp(1.25, 1, sp)); ctx.translate(-px, -py - 17);
          ctx.fillStyle = st.col || C.ok; ctx.fillRect(px, py, Math.min(tw, q.w - 60), 34); L.t(ctx, st.s, px + 17, py + 26, 26, { weight: 800, color: "#0A0A09", fit: q.w - 94 }); ctx.restore(); } }
        ctx.restore(); });
      ctx.restore(); });
  };
  // pemutar video hasil Remotion: k = claude|haiku|openrouter-murah|openrouter-gratis; detik 0..10
  L.rem = function (ctx, k, x, y, w, detik, o = {}) {
    const R = K.d19rem, a = o.a == null ? 1 : o.a; if (!R || a <= 0.01) return; const h = w * 9 / 16, n = R[k] || 100, dur = o.dur || 10, fps = (R.fpsK && R.fpsK[k]) || R.fps;
    const i = clamp(Math.floor(clamp(detik, 0, dur - 0.01) * fps) + 1, 1, n), im = L.img(`rem_${k}_${String(i).padStart(3, "0")}`);
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.fillRect(x + 14, y + 14, w, h + 54);
    ctx.fillStyle = "#000"; ctx.fillRect(x, y, w, h); if (im) ctx.drawImage(im, x, y, w, h);
    ctx.fillStyle = "#171714"; ctx.fillRect(x, y + h, w, 54); const pr = clamp(detik / dur);
    ctx.fillStyle = "rgba(238,238,236,0.2)"; ctx.fillRect(x + 150, y + h + 24, w - 300, 6); ctx.fillStyle = o.col || C.merah; ctx.fillRect(x + 150, y + h + 24, (w - 300) * pr, 6);
    ctx.fillStyle = C.inkG; ctx.beginPath(); ctx.moveTo(x + 40, y + h + 14); ctx.lineTo(x + 40, y + h + 40); ctx.lineTo(x + 62, y + h + 27); ctx.fill();
    L.t(ctx, `0:${String(Math.floor(clamp(detik, 0, dur))).padStart(2, "0")} / 0:${dur}`, x + w - 24, y + h + 36, 22, { mono: true, weight: 600, color: C.ink2G, align: "right" });
    L.t(ctx, o.file || "out/intro.mp4", x + 76, y + h + 36, 20, { mono: true, weight: 600, color: C.ink2G, fit: 70 });
    ctx.strokeStyle = o.col || "rgba(238,238,236,0.5)"; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h + 54);
    if (o.label) { ctx.font = `700 24px ${L.MONO}`; const lw = ctx.measureText(o.label).width + 30; ctx.fillStyle = o.col || C.merah; ctx.fillRect(x, y - 42, lw, 42); L.t(ctx, o.label, x + 15, y - 12, 24, { mono: true, weight: 700, color: "#0A0A09" }); }
    ctx.restore(); return { x, y, w, h };
  };
  // laptop digambar dengan kode (tanpa merek)
  L.laptop = function (ctx, cx, cy, s, l, t, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy); ctx.scale(s, s);
    ctx.fillStyle = "#2A2925"; ctx.fillRect(-300, -380, 600, 380); ctx.strokeStyle = "#55534C"; ctx.lineWidth = 4; ctx.strokeRect(-300, -380, 600, 380);
    ctx.fillStyle = "#0C0C0C"; ctx.fillRect(-278, -360, 556, 336);
    if (o.layar) o.layar(ctx, -278, -360, 556, 336);
    ctx.fillStyle = "#3A3833"; ctx.beginPath(); ctx.moveTo(-360, 0); ctx.lineTo(360, 0); ctx.lineTo(400, 40); ctx.lineTo(-400, 40); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#24231F"; ctx.fillRect(-70, 8, 140, 12); ctx.restore(); };
  // meter horizontal bertingkat (mis. RAM terpakai)
  L.meter = function (ctx, x, y, w, frac, col, nama, nilai, u, o = {}) { const h = o.h || 64;
    ctx.fillStyle = "rgba(238,238,236,0.08)"; ctx.fillRect(x, y, w, h); ctx.fillStyle = col; ctx.fillRect(x, y, w * frac * eout(u), h);
    ctx.strokeStyle = "rgba(238,238,236,0.35)"; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
    if (nama) L.t(ctx, nama, x, y - 18, o.ns || 34, { weight: 700, color: C.inkG });
    if (nilai) L.t(ctx, nilai, x + w, y - 18, o.vs || 32, { mono: true, weight: 700, color: col, align: "right", a: clamp(u * 2) }); };
  // kartu statistik
  L.stat = function (ctx, x, y, w, h, label, nilai, col, l, t0, o = {}) { const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(0, (1 - p.sp) * 18);
    ctx.fillStyle = C.hitam2; ctx.fillRect(x, y, w, h); ctx.fillStyle = col; ctx.fillRect(x, y, w, 8);
    L.t(ctx, label, x + 28, y + 56, o.ls || 28, { weight: 700, color: C.ink2G, fit: w - 56 });
    L.t(ctx, nilai, x + 28, y + h - 36, o.vs || 64, { mono: o.mono !== false, weight: 800, color: o.vc || C.inkG, fit: w - 56 });
    if (o.ket) L.t(ctx, o.ket, x + 28, y + h + 40, 24, { weight: 500, color: C.ink2G, fit: w - 20 }); ctx.restore(); };
  // daftar butir bertanda (✓ / ✗ / •)
  L.butir = function (ctx, items, x, y, w, l, o = {}) { const sz = o.size || 38, lh = o.lh || sz * 1.9;
    items.forEach((it, i) => { const t0 = it.at != null ? it.at : (o.t0 || 0.2) + i * (o.per || 0.35), p = L.pop(l, t0); if (p.a <= 0) return;
      const yy = y + i * lh; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate((1 - p.sp) * 24, 0);
      const tanda = it.tanda || "•", col = it.col || (tanda === "✓" ? C.ok : tanda === "✗" ? C.gagal : C.merah);
      ctx.fillStyle = col; ctx.fillRect(x, yy - sz * 0.82, sz * 1.05, sz * 1.05); L.t(ctx, tanda, x + sz * 0.52, yy - sz * 0.02, sz * 0.8, { weight: 900, color: "#0A0A09", align: "center" });
      L.t(ctx, it.s, x + sz * 1.6, yy, sz, { weight: it.tebal ? 800 : 600, color: it.redup ? C.ink2G : C.inkG, fit: w - sz * 1.6, mono: it.mono });
      if (it.ket) L.t(ctx, it.ket, x + sz * 1.6, yy + sz * 0.95, sz * 0.62, { weight: 500, color: C.ink2G, fit: w - sz * 1.6, mono: it.monoKet }); ctx.restore(); });
  };
  // panah sederhana
  L.panah = function (ctx, x0, y0, x1, y1, col, u = 1, o = {}) { if (u <= 0.01) return; const x = lerp(x0, x1, eout(u)), y = lerp(y0, y1, eout(u));
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = o.lw || 5; if (o.putus) ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke(); ctx.setLineDash([]);
    const an = Math.atan2(y1 - y0, x1 - x0), s = o.kepala || 20; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - s * Math.cos(an - 0.45), y - s * Math.sin(an - 0.45)); ctx.lineTo(x - s * Math.cos(an + 0.45), y - s * Math.sin(an + 0.45)); ctx.closePath(); ctx.fill(); ctx.restore(); };
  // kotak berlabel (diagram)
  L.kotak = function (ctx, x, y, w, h, judul, sub, col, a = 1, o = {}) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = o.isi || C.hitam2; ctx.fillRect(x, y, w, h); ctx.strokeStyle = col; ctx.lineWidth = o.lw || 4; ctx.strokeRect(x, y, w, h);
    L.t(ctx, judul, x + w / 2, y + h / 2 + (sub ? -6 : 14), o.size || 38, { weight: 800, color: o.jc || C.inkG, align: "center", fit: w - 30, mono: o.mono });
    if (sub) L.t(ctx, sub, x + w / 2, y + h / 2 + 40, o.ss || 26, { weight: 500, color: C.ink2G, align: "center", fit: w - 30, mono: o.monoSub }); ctx.restore(); };
})(typeof window !== "undefined" ? window : globalThis);
