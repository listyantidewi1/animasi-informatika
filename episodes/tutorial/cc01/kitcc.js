/* CC01 — "Buku tulis belajar": perangkat gambar tutorial Claude Code untuk pemula. Latar halaman buku tulis bergaris (krem, garis biru
   muda, garis margin merah), jendela terminal Windows (PowerShell) ditempel dengan selotip, isi terminal digambar ulang dari rekaman
   sesi SUNGGUHAN (keadaan layar hasil layar_cast.mjs, Kiko.ccLayar[nama]), label "Salin dari" untuk ketik-ikut, bingkai browser dan HP
   untuk hasil website (tangkapan Playwright dari file hasil rekaman, Kiko.aset). Memakai helper teks ../../dok/D19/kit19.js (Kiko.d19). */
(function (g) {
  const K = g.Kiko, D = K.dok, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const MONO = "'JetBrains Mono', 'DejaVu Sans Mono', monospace";
  const C = {
    kertas: "#F7F1E3", kertas2: "#EFE6D2", garisBiru: "rgba(86,140,196,0.28)", margin: "rgba(214,72,72,0.55)",
    tinta: "#22303F", tinta2: "#5B6878", biru: "#2F6FB5", merah: "#D64848", hijau: "#2E9E5B", kuning: "#F2C14E", jingga: "#D97757",
    selotip: "rgba(240,228,180,0.78)", term: "#0C0C0C", termBar: "#202020", termTab: "#2B2B2B", stabilo: "rgba(255,226,92,0.55)"
  };
  const L = K.cc = Object.assign(Object.create(L19), { C, MONO });
  const t = (ctx, s, x, y, size, o = {}) => L19.t(ctx, s, x, y, size, Object.assign({ color: C.tinta }, o));
  L.t = t;
  L.reg = (seg, S) => { K.SCENES["cc_b" + seg] = function (ctx, b, l, tt, TL) { D.vig = 0.05; const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.latar(ctx, tt); }; };
  L.at = (b, s, d) => { let v = null; try { v = D.at(b, s); } catch (e) { v = null; } return v == null || isNaN(v) ? d : v; };

  // ---------- latar: halaman buku tulis ----------
  L.latar = function (ctx, tt, o = {}) {
    ctx.fillStyle = C.kertas; ctx.fillRect(-40, -40, W + 80, HH + 80);
    const gr = ctx.createRadialGradient(W / 2, HH / 2, 300, W / 2, HH / 2, 1300); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(120,90,40,0.16)");
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, HH);
    ctx.strokeStyle = C.garisBiru; ctx.lineWidth = 2; ctx.beginPath();
    for (let y = 132; y < HH; y += 48) { ctx.moveTo(0, y); ctx.lineTo(W, y); } ctx.stroke();
    ctx.strokeStyle = C.margin; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(150, 0); ctx.lineTo(150, HH); ctx.moveTo(158, 0); ctx.lineTo(158, HH); ctx.stroke();
    // lubang jilid di kiri
    ctx.fillStyle = "rgba(60,50,30,0.12)"; for (let y = 140; y < HH; y += 200) { ctx.beginPath(); ctx.arc(64, y, 16, 0, TAU); ctx.fill(); }
    if (o.gelap) { ctx.fillStyle = `rgba(20,24,30,${o.gelap})`; ctx.fillRect(0, 0, W, HH); }
  };
  L.selotip = function (ctx, x, y, w, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.fillStyle = C.selotip; ctx.fillRect(-w / 2, -18, w, 36);
    ctx.strokeStyle = "rgba(160,140,80,0.25)"; ctx.lineWidth = 1; ctx.strokeRect(-w / 2, -18, w, 36); ctx.restore(); };

  // ---------- warna terminal (Campbell, seperti Windows Terminal) ----------
  const PAL = ["#0C0C0C", "#C50F1F", "#13A10E", "#C19C00", "#0037DA", "#881798", "#3A96DD", "#CCCCCC", "#767676", "#E74856", "#16C60C", "#F9F1A5", "#3B78FF", "#B4009E", "#61D6D6", "#F2F2F2"];
  const LV = [0, 95, 135, 175, 215, 255], hx = v => v.toString(16).padStart(2, "0");
  for (let i = 16; i < 256; i++) {
    if (i < 232) { const k = i - 16; PAL.push("#" + hx(LV[(k / 36) | 0]) + hx(LV[((k / 6) | 0) % 6]) + hx(LV[k % 6])); }
    else { const v = 8 + 10 * (i - 232); PAL.push("#" + hx(v) + hx(v) + hx(v)); }
  }
  const FG0 = "#CCCCCC", BG0 = C.term;
  const warna = (v, isBg) => v === -1 ? (isBg ? null : FG0) : v === -2 ? BG0 : v === -3 ? FG0 : typeof v === "number" ? PAL[v] : v;

  L.layar = n => (K.ccLayar || {})[n];
  // indeks keadaan layar pada waktu rekaman ct (detik)
  L.snapAt = function (Ld, ct) { const s = Ld.snap; let lo = 0, hi = s.length - 1; if (ct <= s[0][0]) return s[0];
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (s[m][0] <= ct) lo = m; else hi = m - 1; } return s[lo]; };
  L.tanda = (Ld, nama, d) => (Ld && Ld.tanda && Ld.tanda[nama] != null ? Ld.tanda[nama] : d);

  // ---------- jendela terminal ----------
  // o: x, y, w (lebar jendela), rows/cols dari data; font = ukuran huruf; zoom: {r0, r1, z} memperbesar baris r0..r1;
  //    sorot: [[r0, r1, warna]] pita penanda baris; judul tab; a = alfa; cepat = teks lencana percepatan (mis. "×8")
  L.terminal = function (ctx, Ld, ct, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01 || !Ld) return;
    const cols = Ld.cols, rows = Ld.rows, fs = o.font || 26;
    ctx.save(); ctx.font = `500 ${fs}px ${MONO}`; const cw = ctx.measureText("M").width; ctx.restore();
    const ch = Math.round(fs * 1.16), pad = 18, bar = 48;
    const w = o.w || cols * cw + pad * 2, h = rows * ch + pad * 2 + bar;
    const x = o.x == null ? (W - w) / 2 : o.x, y = o.y == null ? (HH - h) / 2 + 10 : o.y;
    ctx.save(); ctx.globalAlpha *= a;
    if (o.s && o.s !== 1) { ctx.translate(x + w / 2, y + h / 2); ctx.scale(o.s, o.s); ctx.translate(-(x + w / 2), -(y + h / 2)); }
    // bayangan + badan
    ctx.save(); ctx.shadowColor = "rgba(40,30,10,0.35)"; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14; ctx.fillStyle = C.term;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill(); ctx.restore();
    // bilah judul ala Windows Terminal: tab aktif + tombol jendela
    ctx.fillStyle = C.termBar; ctx.beginPath(); ctx.roundRect(x, y, w, bar, [12, 12, 0, 0]); ctx.fill();
    ctx.fillStyle = C.term; ctx.beginPath(); ctx.roundRect(x + 10, y + 8, 330, bar - 8, [8, 8, 0, 0]); ctx.fill();
    // ikon PowerShell sederhana (persegi biru, >_)
    ctx.fillStyle = "#2A5DB0"; ctx.beginPath(); ctx.roundRect(x + 24, y + 17, 24, 22, 4); ctx.fill();
    t(ctx, ">_", x + 28, y + 34, 14, { mono: true, weight: 800, color: "#FFFFFF" });
    t(ctx, o.judul || "Windows PowerShell", x + 58, y + 35, 19, { weight: 600, color: "#E6E6E6", fit: 260 });
    t(ctx, "×", x + 318, y + 35, 20, { weight: 500, color: "#9A9A9A", align: "center" });
    t(ctx, "+", x + 362, y + 35, 24, { weight: 400, color: "#9A9A9A", align: "center" });
    const bx = x + w; ctx.strokeStyle = "#BDBDBD"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(bx - 150, y + 25); ctx.lineTo(bx - 136, y + 25); ctx.stroke(); ctx.strokeRect(bx - 100, y + 18, 13, 13);
    ctx.beginPath(); ctx.moveTo(bx - 50, y + 18); ctx.lineTo(bx - 37, y + 31); ctx.moveTo(bx - 37, y + 18); ctx.lineTo(bx - 50, y + 31); ctx.stroke();
    // isi
    const cx0 = x + pad, cy0 = y + bar + pad, cwd = cols * cw, chh = rows * ch;
    ctx.save(); ctx.beginPath(); ctx.rect(x + 2, y + bar, w - 4, h - bar - 2); ctx.clip();
    let z = 1, oy = 0, ox = 0;
    if (o.zoom && o.zoom.z > 1) { const zm = o.zoom, u = zm.u == null ? 1 : zm.u; z = lerp(1, zm.z, u);
      const fy = ((zm.r0 + zm.r1 + 1) / 2) * ch, fx = zm.c == null ? cwd / 2 : zm.c * cw;
      oy = clamp(fy - chh / (2 * z), 0, chh - chh / z) * u * 1; ox = clamp(fx - cwd / (2 * z), 0, cwd - cwd / z) * u; }
    ctx.translate(cx0, cy0); ctx.scale(z, z); ctx.translate(-ox, -oy);
    const sn = L.snapAt(Ld, ct);
    (o.sorot || []).forEach(([r0, r1, col, aa]) => { ctx.fillStyle = col || "rgba(255,214,90,0.16)"; ctx.globalAlpha = (aa == null ? 1 : aa); ctx.fillRect(-8, r0 * ch - 3, cwd + 16, (r1 - r0 + 1) * ch + 6); ctx.globalAlpha = 1; });
    ctx.textBaseline = "alphabetic"; ctx.textAlign = "left";
    for (let r = 0; r < rows; r++) {
      const runs = Ld.baris[sn[4][r]]; if (!runs || !runs.length) continue; const yy = r * ch;
      for (const [c0, s, fg, bg, fl] of runs) {
        const n = (fl & 16) ? 2 : s.length, bgc = warna(bg, true);
        if (bgc) { ctx.fillStyle = bgc; ctx.fillRect(c0 * cw, yy, n * cw + 0.6, ch); }
        if (!s.trim()) continue;
        ctx.fillStyle = warna(fg, false); ctx.globalAlpha = (fl & 2) ? 0.6 : 1;
        ctx.font = `${(fl & 4) ? "italic " : ""}${(fl & 1) ? 700 : 500} ${fs}px ${MONO}`;
        if (/^[\x20-\x7E]*$/.test(s)) ctx.fillText(L19.NL ? L19.NL(s) : s, c0 * cw, yy + ch * 0.78);
        else { let k = 0; for (const chr of s) { const bx = (c0 + k) * cw;
            // elemen blok digambar sebagai persegi agar tidak bercelah (logo maskot Claude Code)
            if (chr === "\u2588") { ctx.fillRect(bx, yy, cw + 0.6, ch + 0.6); k += 1; continue; }
            if (chr === "\u2580") { ctx.fillRect(bx, yy, cw + 0.6, ch / 2 + 0.6); k += 1; continue; }
            if (chr === "\u2584") { ctx.fillRect(bx, yy + ch / 2, cw + 0.6, ch / 2 + 0.6); k += 1; continue; }
            if (chr === "\u258C") { ctx.fillRect(bx, yy, cw / 2 + 0.6, ch + 0.6); k += 1; continue; }
            if (chr === "\u2590") { ctx.fillRect(bx + cw / 2, yy, cw / 2 + 0.6, ch + 0.6); k += 1; continue; }
            ctx.fillText(chr, (c0 + k) * cw + ((fl & 16) ? 0 : 0), yy + ch * 0.78); k += 1; } }
        if (fl & 8) { ctx.fillRect(c0 * cw, yy + ch - 3, n * cw, 2); }
        ctx.globalAlpha = 1;
      }
    }
    // kursor terminal (PowerShell); Claude Code menyembunyikan kursor dan menggambar sendiri
    if (sn[3] && o.kursor !== false && Math.floor((o.tt || 0) * 1.8) % 2 === 0) { ctx.fillStyle = "rgba(204,204,204,0.85)"; ctx.fillRect(sn[1] * cw, sn[2] * ch + ch * 0.1, cw, ch * 0.85); }
    ctx.restore();
    ctx.restore();
    // lencana percepatan
    if (o.cepat) L.lencana(ctx, o.cepat, x + w - 20, y + bar + 28, { align: "right", warna: C.jingga, ikon: "⏩" });
    return { x, y, w, h, cw, ch, cx0, cy0, bar };
  };

  // ---------- lencana kecil (pil) ----------
  L.lencana = function (ctx, s, x, y, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const sz = o.size || 24;
    ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${sz}px ${L19.SANS}`; const tw = ctx.measureText((o.ikon ? o.ikon + " " : "") + s).width, w = tw + sz * 1.4, h = sz * 1.7;
    const x0 = o.align === "right" ? x - w : o.align === "center" ? x - w / 2 : x;
    ctx.fillStyle = o.warna || C.biru; ctx.beginPath(); ctx.roundRect(x0, y - h / 2, w, h, h / 2); ctx.fill();
    t(ctx, (o.ikon ? o.ikon + " " : "") + s, x0 + w / 2, y + sz * 0.36, sz, { weight: 700, color: o.teks || "#FFFFFF", align: "center" });
    ctx.restore(); return w;
  };

  // ---------- label ketik-ikut: "Salin dari: github.com/... · Prompt 2" ----------
  L.REPO = "github.com/listyantidewi1/animasi-informatika";
  L.PROMPT = "bahan-tutorial/claude-code-pemula/PROMPT.md";
  L.salin = function (ctx, bagian, a, o = {}) {
    if (a <= 0.01) return; const y = o.y || 1036, x = o.x || 160;
    ctx.save(); ctx.globalAlpha *= a; const s1 = "Salin dari", s2 = `${L.REPO}/…/PROMPT.md`, s3 = bagian;
    ctx.font = `700 24px ${L19.SANS}`; const w1 = ctx.measureText(s1).width; ctx.font = `600 24px ${MONO}`; const w2 = ctx.measureText(s2).width; ctx.font = `800 24px ${L19.SANS}`; const w3 = ctx.measureText(s3).width;
    const w = w1 + w2 + w3 + 110, h = 52;
    ctx.fillStyle = "rgba(34,48,63,0.94)"; ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, 12); ctx.fill();
    t(ctx, s1, x + 22, y + 8, 24, { weight: 700, color: C.kuning });
    t(ctx, s2, x + 40 + w1, y + 8, 24, { mono: true, weight: 600, color: "#F4F1EA" });
    ctx.fillStyle = C.kuning; ctx.beginPath(); ctx.roundRect(x + 62 + w1 + w2, y - 18, w3 + 28, 36, 8); ctx.fill();
    t(ctx, s3, x + 76 + w1 + w2, y + 8, 24, { weight: 800, color: C.tinta });
    ctx.restore();
  };

  // ---------- catatan tulisan tangan di kertas (kartu stabilo) ----------
  L.catatan = function (ctx, s, x, y, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const sz = o.size || 30;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot == null ? -0.015 : o.rot);
    const ls = L19.wrap(ctx, s, sz, o.w || 420, { weight: 700 }), lh = sz * 1.3, hgt = ls.length * lh + 40, wd = (o.w || 420) + 40;
    ctx.fillStyle = o.warna || "#FFF3B0"; ctx.shadowColor = "rgba(60,40,10,0.22)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; ctx.fillRect(0, 0, wd, hgt); ctx.shadowColor = "transparent";
    ls.forEach((ln, i) => t(ctx, ln, 20, 20 + sz + i * lh - 6, sz, { weight: 700, color: C.tinta }));
    ctx.restore(); return hgt;
  };

  // ---------- bingkai browser generik + gambar halaman ----------
  L.browser = function (ctx, img, x, y, w, h, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = "rgba(40,30,10,0.3)"; ctx.shadowBlur = 36; ctx.shadowOffsetY = 12;
    ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill(); ctx.shadowColor = "transparent";
    ctx.fillStyle = "#E9ECEF"; ctx.beginPath(); ctx.roundRect(x, y, w, 64, [12, 12, 0, 0]); ctx.fill();
    ["#FF5F57", "#FEBC2E", "#28C840"].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 28 + i * 26, y + 32, 8, 0, TAU); ctx.fill(); });
    ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.roundRect(x + 120, y + 14, w - 150, 36, 18); ctx.fill();
    t(ctx, o.alamat || "file:///C:/belajar/warung-bu-tini/index.html", x + 142, y + 39, 21, { mono: true, weight: 500, color: "#495057", fit: w - 200 });
    if (img && img.complete && img.naturalWidth) {
      ctx.save(); ctx.beginPath(); ctx.rect(x, y + 64, w, h - 64); ctx.clip();
      const sc = w / img.naturalWidth, sy = o.gulir || 0; ctx.drawImage(img, x, y + 64 - sy * sc, w, img.naturalHeight * sc); ctx.restore();
    }
    ctx.restore();
  };
  L.hp = function (ctx, img, cx, cy, hgt, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const w = hgt * 0.49, x = cx - w / 2, y = cy - hgt / 2;
    ctx.save(); ctx.globalAlpha *= a; if (o.rot) { ctx.translate(cx, cy); ctx.rotate(o.rot); ctx.translate(-cx, -cy); }
    ctx.shadowColor = "rgba(40,30,10,0.35)"; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16; ctx.fillStyle = "#1B1E22"; ctx.beginPath(); ctx.roundRect(x, y, w, hgt, 46); ctx.fill(); ctx.shadowColor = "transparent";
    const ix = x + 14, iy = y + 14, iw = w - 28, ih = hgt - 28;
    ctx.save(); ctx.beginPath(); ctx.roundRect(ix, iy, iw, ih, 34); ctx.clip(); ctx.fillStyle = "#FFFFFF"; ctx.fillRect(ix, iy, iw, ih);
    if (img && img.complete && img.naturalWidth) { const sc = iw / img.naturalWidth; ctx.drawImage(img, ix, iy - (o.gulir || 0) * sc, iw, img.naturalHeight * sc); }
    ctx.restore(); ctx.fillStyle = "#1B1E22"; ctx.beginPath(); ctx.roundRect(cx - 50, y + 22, 100, 24, 12); ctx.fill();
    ctx.restore();
  };
  L.img = n => (K.aset && K.aset.img[n]) || null;

  // ---------- pemetaan waktu: waktu adegan l (detik) -> waktu rekaman ----------
  // seg = [c0, c1] waktu rekaman; durasi tampil d detik; mode "nyata" (1x lalu tahan) atau "pas" (dipadatkan agar pas d)
  L.peta = function (l, c0, c1, d, mode) { const n = c1 - c0; if (n <= 0) return c0;
    if (mode === "nyata" || n <= d) return c0 + clamp(l, 0, n); return c0 + n * clamp(l / d); };
  L.kali = (c0, c1, d) => { const k = (c1 - c0) / Math.max(0.1, d); return k > 1.3 ? "dipercepat " + (k >= 10 ? Math.round(k) : k.toFixed(1).replace(".", ",")) + "×" : null; };
})(typeof window !== "undefined" ? window : globalThis);
