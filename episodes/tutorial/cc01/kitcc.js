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
  const ramp = L19.ramp, at = (b, ph, d) => L.at(b, ph, d);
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
      const sc = w / img.naturalWidth, sy = clamp(o.gulir || 0, 0, Math.max(0, img.naturalHeight - (h - 64) / sc)); ctx.drawImage(img, x, y + 64 - sy * sc, w, img.naturalHeight * sc); ctx.restore();
    }
    ctx.restore();
  };
  L.hp = function (ctx, img, cx, cy, hgt, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const w = hgt * 0.49, x = cx - w / 2, y = cy - hgt / 2;
    ctx.save(); ctx.globalAlpha *= a; if (o.rot) { ctx.translate(cx, cy); ctx.rotate(o.rot); ctx.translate(-cx, -cy); }
    ctx.shadowColor = "rgba(40,30,10,0.35)"; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16; ctx.fillStyle = "#1B1E22"; ctx.beginPath(); ctx.roundRect(x, y, w, hgt, 46); ctx.fill(); ctx.shadowColor = "transparent";
    const ix = x + 14, iy = y + 14, iw = w - 28, ih = hgt - 28;
    ctx.save(); ctx.beginPath(); ctx.roundRect(ix, iy, iw, ih, 34); ctx.clip(); ctx.fillStyle = "#FFFFFF"; ctx.fillRect(ix, iy, iw, ih);
    if (img && img.complete && img.naturalWidth) { const sc = iw / img.naturalWidth, sy = clamp(o.gulir || 0, 0, Math.max(0, img.naturalHeight - ih / sc)); ctx.drawImage(img, ix, iy - sy * sc, iw, img.naturalHeight * sc); }
    ctx.restore(); ctx.fillStyle = "#1B1E22"; ctx.beginPath(); ctx.roundRect(cx - 50, y + 22, 100, 24, 12); ctx.fill();
    ctx.restore();
  };
  L.img = n => (K.aset && K.aset.img[n]) || null;


  // ---------- pencarian teks di rekaman ----------
  const teksBaris = (Ld, id) => { Ld._tb = Ld._tb || {}; if (Ld._tb[id] != null) return Ld._tb[id]; const runs = Ld.baris[id] || []; let s = "";
    for (const [c0, x] of runs) { if (s.length < c0) s += " ".repeat(c0 - s.length); s += x; } return (Ld._tb[id] = s); };
  L.teksBaris = teksBaris;
  // waktu pertama (>= t0) ketika ada baris yang cocok dengan pola; d bila tidak ketemu
  L.cari = function (Ld, pola, t0 = 0, d = null) { if (!Ld) return d; const re = pola instanceof RegExp ? pola : new RegExp(pola);
    for (const sn of Ld.snap) { if (sn[0] < t0) continue; if (sn[4].some(id => re.test(teksBaris(Ld, id)))) return sn[0]; } return d; };
  // baris (0..rows-1) pertama yang cocok pada waktu ct
  L.barisDi = function (Ld, ct, pola) { if (!Ld) return -1; const re = pola instanceof RegExp ? pola : new RegExp(pola), sn = L.snapAt(Ld, ct);
    return sn[4].findIndex(id => re.test(teksBaris(Ld, id))); };

  // ---------- jendela terminal pada tata letak baku (terminal kiri, kolom catatan kanan 1560-1880) ----------
  L.TX = 170; L.TY = 78; L.TF = 22;
  L.term = (ctx, Ld, ct, o = {}) => !Ld ? L.belum(ctx, o.belum || "rekaman laptop menyusul", o) : L.terminal(ctx, Ld, ct, Object.assign({ x: L.TX, y: L.TY, font: L.TF }, o));

  // ---------- tombol keyboard ----------
  // keys: ["Shift", "Tab"]; tekan: 0..1 (1 = sedang ditekan)
  L.tuts = function (ctx, keys, x, y, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return 0; const sz = o.size || 34, h = sz * 1.9, tekan = o.tekan || 0;
    ctx.save(); ctx.globalAlpha *= a; let cx = x; const ws = keys.map(k => { ctx.font = `700 ${sz}px ${L19.SANS}`; return Math.max(h, ctx.measureText(k).width + sz * 1.3); });
    const total = ws.reduce((p, w) => p + w, 0) + (keys.length - 1) * sz * 1.2; if (o.align === "center") cx = x - total / 2; else if (o.align === "right") cx = x - total;
    keys.forEach((k, i) => { const w = ws[i], dy = tekan * 6;
      ctx.fillStyle = "#B9B2A0"; ctx.beginPath(); ctx.roundRect(cx, y - h / 2 + 8, w, h, 12); ctx.fill();
      ctx.fillStyle = tekan > 0.5 ? "#FFE58A" : "#FFFFFF"; ctx.beginPath(); ctx.roundRect(cx, y - h / 2 + dy, w, h - 2, 12); ctx.fill();
      ctx.strokeStyle = "#8C8574"; ctx.lineWidth = 2; ctx.stroke();
      t(ctx, k, cx + w / 2, y + sz * 0.36 + dy, sz, { weight: 700, color: C.tinta, align: "center" });
      cx += w; if (i < keys.length - 1) { t(ctx, "+", cx + sz * 0.6, y + sz * 0.36, sz, { weight: 700, color: C.tinta2, align: "center" }); cx += sz * 1.2; } });
    ctx.restore(); return total;
  };

  // ---------- coretan tangan: garis bawah, lingkaran, panah ----------
  const goyang = (i, s) => Math.sin(i * 1.7 + s) * 2.2 + Math.sin(i * 0.53 + s * 2) * 1.6;
  L.garisBawah = function (ctx, x0, x1, y, u, o = {}) { if (u <= 0.01) return; ctx.save(); ctx.strokeStyle = o.warna || C.merah; ctx.lineWidth = o.lw || 5; ctx.lineCap = "round";
    ctx.beginPath(); const n = 24, xe = lerp(x0, x1, eout(clamp(u))); for (let i = 0; i <= n; i++) { const x = lerp(x0, xe, i / n); const yy = y + goyang(i, o.s || 1) * 0.6 + (i / n) * (o.miring || 0);
      i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke(); ctx.restore(); };
  L.lingkar = function (ctx, cx, cy, rx, ry, u, o = {}) { if (u <= 0.01) return; ctx.save(); ctx.strokeStyle = o.warna || C.merah; ctx.lineWidth = o.lw || 5; ctx.lineCap = "round";
    ctx.beginPath(); const n = 60, end = clamp(u) * 1.08; for (let i = 0; i <= n * end; i++) { const a = -2.3 + (i / n) * TAU, r = 1 + goyang(i, o.s || 2) * 0.006;
      const x = cx + Math.cos(a) * rx * r, y = cy + Math.sin(a) * ry * r; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); };
  L.panahTangan = function (ctx, x0, y0, x1, y1, u, o = {}) { if (u <= 0.01) return; const k = eout(clamp(u)), mx = (x0 + x1) / 2 + (o.lengkung || 40), my = (y0 + y1) / 2 - (o.lengkung || 40);
    ctx.save(); ctx.strokeStyle = o.warna || C.merah; ctx.fillStyle = ctx.strokeStyle; ctx.lineWidth = o.lw || 5; ctx.lineCap = "round"; ctx.beginPath();
    const P = s => [(1 - s) * (1 - s) * x0 + 2 * (1 - s) * s * mx + s * s * x1, (1 - s) * (1 - s) * y0 + 2 * (1 - s) * s * my + s * s * y1];
    for (let i = 0; i <= 30; i++) { const [x, y] = P((i / 30) * k); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    if (k > 0.95) { const [xa, ya] = P(0.9), [xb, yb] = P(1), ang = Math.atan2(yb - ya, xb - xa); ctx.beginPath(); ctx.moveTo(xb, yb);
      ctx.lineTo(xb - 22 * Math.cos(ang - 0.45), yb - 22 * Math.sin(ang - 0.45)); ctx.lineTo(xb - 22 * Math.cos(ang + 0.45), yb - 22 * Math.sin(ang + 0.45)); ctx.closePath(); ctx.fill(); }
    ctx.restore(); };

  // ---------- kartu prompt besar (untuk ketik-ikut: teks prompt bisa dibaca utuh) ----------
  L.kartuPrompt = function (ctx, label, teks, x, y, w, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return 0; const sz = o.size || 30, lh = sz * 1.36;
    const ls = [].concat(...String(teks).split("\n").map(p => p ? L19.wrap(ctx, p, sz, w - 64, { weight: 600 }) : [""]));
    const hgt = 86 + ls.length * lh + 26;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot == null ? -0.008 : o.rot);
    ctx.shadowColor = "rgba(60,40,10,0.22)"; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8; ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, w, hgt); ctx.shadowColor = "transparent";
    ctx.fillStyle = C.biru; ctx.fillRect(0, 0, 10, hgt);
    L.lencana(ctx, label, 32, 44, { size: 24, warna: C.biru });
    if (o.ket) t(ctx, o.ket, w - 28, 52, 22, { weight: 600, color: C.tinta2, align: "right" });
    const nTampil = o.ketik == null ? Infinity : o.ketik; let sisa = nTampil;
    ls.forEach((ln, i) => { if (sisa <= 0) return; const s = sisa >= ln.length ? ln : ln.slice(0, Math.floor(sisa)); sisa -= ln.length + 1;
      t(ctx, s, 34, 86 + sz + i * lh - 4, sz, { weight: 600, color: C.tinta }); });
    L.selotip(ctx, w / 2, -4, 150, 0.02);
    ctx.restore(); return hgt;
  };

  // ---------- panel pencarian Start (digambar generik) ----------
  L.cariStart = function (ctx, x, y, ketik, u, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const w = 760, h = 560;
    ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = "rgba(30,20,10,0.35)"; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14;
    ctx.fillStyle = "#F3F3F3"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill(); ctx.shadowColor = "transparent";
    ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.roundRect(x + 30, y + 30, w - 60, 64, 32); ctx.fill(); ctx.strokeStyle = "#2F6FB5"; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = "#555"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + 70, y + 60, 11, 0, TAU); ctx.moveTo(x + 78, y + 68); ctx.lineTo(x + 88, y + 78); ctx.stroke();
    t(ctx, ketik || "Ketik di sini untuk mencari", x + 104, y + 72, 28, { weight: 500, color: ketik ? C.tinta : "#888" });
    if (u > 0) { ctx.globalAlpha *= clamp(u * 2);
      t(ctx, "Hasil terbaik", x + 40, y + 150, 22, { weight: 700, color: "#444" });
      ctx.fillStyle = "rgba(47,111,181,0.12)"; ctx.beginPath(); ctx.roundRect(x + 30, y + 170, w - 60, 130, 10); ctx.fill();
      ctx.fillStyle = "#2A5DB0"; ctx.beginPath(); ctx.roundRect(x + 56, y + 196, 78, 78, 10); ctx.fill();
      t(ctx, ">_", x + 70, y + 250, 34, { mono: true, weight: 800, color: "#FFFFFF" });
      t(ctx, "Windows PowerShell", x + 160, y + 228, 32, { weight: 700, color: C.tinta });
      t(ctx, "Aplikasi", x + 160, y + 268, 24, { weight: 500, color: "#666" });
      [["Buka", 0], ["Jalankan sebagai administrator", 1]].forEach(([s, i]) => { t(ctx, s, x + 70, y + 360 + i * 56, 26, { weight: i ? 500 : 700, color: i ? "#777" : C.biru }); });
      if (o.coretAdmin) { ctx.strokeStyle = C.merah; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 62, y + 408); ctx.lineTo(x + 470, y + 408); ctx.stroke(); }
    }
    ctx.restore();
  };


  // ---------- cuplikan rekaman: waktu adegan -> waktu rekaman + lencana percepatan ----------
  // c0, c1 = rentang waktu rekaman; t0 = mulai di adegan; d = lama tampil di adegan
  L.cuplik = function (ctx, Ld, c0, c1, l, t0, d, o = {}) {
    if (!Ld) return L.belum(ctx, o.belum || "rekaman laptop menyusul", o);
    const ct = L.peta(l - t0, c0, c1, d, o.mode), k = L.kali(c0, c1, d), lagi = l > t0 && l < t0 + d;
    return L.term(ctx, Ld, ct, Object.assign({ cepat: (lagi && k) ? k : null }, o));
  };
  L.belum = function (ctx, s, o = {}) { const x = o.x == null ? L.TX : o.x, y = o.y == null ? L.TY : o.y, w = o.w || 1360, h = o.h || 850;
    ctx.save(); ctx.fillStyle = C.term; ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
    t(ctx, "⟳ " + s, x + w / 2, y + h / 2, 34, { weight: 700, color: "#888", align: "center" }); ctx.restore(); return { x, y, w, h, cw: 13, ch: 26, cx0: x + 18, cy0: y + 66, bar: 48 }; };
  // koordinat layar untuk baris r / kolom c dari hasil L.terminal (tanpa zoom)
  L.sel = (T, r, c = 0) => ({ x: T.cx0 + c * T.cw, y: T.cy0 + r * T.ch });


  // ---------- sketsa website (cadangan sampai tangkapan layar rekaman tersedia) ----------
  L.sketsaWeb = function (ctx, x, y, w, h, o = {}) {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = "#FFFDF7"; ctx.fillRect(x, y, w, h);
    const g0 = y - (o.gulir || 0) * 0.5; ctx.fillStyle = "#C8553D"; ctx.fillRect(x, g0, w, h * 0.34);
    t(ctx, "Warung Bu Tini", x + w / 2, g0 + h * 0.15, Math.min(64, w / 9), { weight: 900, color: "#FFFFFF", align: "center" });
    t(ctx, "Masakan rumahan · Senin–Sabtu 07.00–15.00", x + w / 2, g0 + h * 0.23, Math.min(28, w / 22), { weight: 600, color: "#FFE9DF", align: "center" });
    const cols = w > 700 ? 3 : 1, cw = (w - 60 - (cols - 1) * 20) / cols;
    for (let i = 0; i < 6; i++) { const cx = x + 30 + (i % cols) * (cw + 20), cy = g0 + h * 0.4 + Math.floor(i / cols) * 150;
      ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#E4D9C6"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(cx, cy, cw, 130, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#EAD9C0"; ctx.fillRect(cx + 16, cy + 22, cw * 0.5, 18); ctx.fillStyle = "#C8553D"; ctx.fillRect(cx + 16, cy + 56, cw * 0.3, 16);
      ctx.fillStyle = "#2E9E5B"; ctx.beginPath(); ctx.roundRect(cx + cw - 110, cy + 80, 90, 34, 17); ctx.fill(); }
    ctx.restore();
  };
  L.web = function (ctx, nama, x, y, w, h, o = {}) { const im = L.img(nama);
    L.browser(ctx, im && im.complete && im.naturalWidth ? im : null, x, y, w, h, o);
    if (!(im && im.complete && im.naturalWidth)) L.sketsaWeb(ctx, x, y + 64, w, h - 64, o); };
  L.webHp = function (ctx, nama, cx, cy, hgt, o = {}) { const im = L.img(nama), ada = im && im.complete && im.naturalWidth;
    L.hp(ctx, ada ? im : null, cx, cy, hgt, o); if (!ada) { const w = hgt * 0.49; L.sketsaWeb(ctx, cx - w / 2 + 14, cy - hgt / 2 + 60, w - 28, hgt - 88, o); } };
  // gelembung pesan chat (generik, bukan tampilan aplikasi tertentu)
  L.gelembungChat = function (ctx, baris, x, y, w, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; const sz = o.size || 26, lh = sz * 1.35, h = baris.length * lh + 40;
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#DCF8C6"; ctx.shadowColor = "rgba(0,0,0,0.15)"; ctx.shadowBlur = 10; ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill(); ctx.shadowColor = "transparent";
    baris.forEach((s, i) => t(ctx, s, x + 22, y + 20 + sz + i * lh - 4, sz, { weight: i === 0 ? 700 : 500, color: "#1F2D1F", fit: w - 40 })); ctx.restore(); return h; };


  // ---------- rentang rekaman "utama" antara dua tanda (nama tanda atau detik); m1 null = sampai tanda berikutnya ----------
  L.rentang = function (Ld, m0, m1) { if (!Ld) return [0, 1]; const T = Ld.tanda || {}, v = m => typeof m === "number" ? m : T[m];
    const c0 = v(m0) != null ? v(m0) : 0; let c1 = m1 != null ? v(m1) : null;
    if (c1 == null) { const nx = Object.values(T).filter(x => x > c0 + 0.01).sort((a, b) => a - b)[0]; c1 = nx != null ? nx : Ld.durasi; }
    return [c0, c1]; };
  // sorot baris yang cocok pola pada waktu ct dengan stabilo
  L.stabiloBaris = function (ctx, T, Ld, ct, pola, u, o = {}) { if (!Ld || u <= 0.01) return -1; const r = L.barisDi(Ld, ct, pola); if (r < 0) return r; const p = L.sel(T, r + (o.dr || 0));
    ctx.save(); ctx.globalAlpha *= u * 0.5; ctx.fillStyle = o.warna || C.stabilo; ctx.fillRect(p.x - 6, p.y - 2, (o.n || 96) * T.cw, (o.baris || 1) * T.ch + 4); ctx.restore(); return r; };


  // ---------- teks prompt (sama persis dengan bahan-tutorial/claude-code-pemula/PROMPT.md) ----------
  L.PR = {"1": "Halo! Saya baru pertama kali memakai Claude Code. Folder ini masih kosong. Jelaskan dengan singkat apa saja yang bisa kamu lakukan di folder ini, dalam Bahasa Indonesia.", "2": "Saya ingin membuat website satu halaman untuk Warung Bu Tini, warung nasi rumahan di dekat sekolah. Isinya: bagian pembuka berisi nama warung, slogan singkat, dan jam buka (Senin sampai Sabtu, pukul 07.00 sampai 15.00); daftar 6 menu beserta harganya dalam rupiah; alamat warung; dan tombol untuk memesan lewat WhatsApp. Pakai HTML, CSS, dan JavaScript biasa tanpa framework, dalam tiga file: index.html, style.css, dan script.js, supaya bisa dibuka langsung di browser tanpa instalasi apa pun. Tampilannya harus rapi di layar HP. Buat rencananya dulu dan jelaskan dengan bahasa sederhana.", "3": "Buka index.html di browser.", "4": "Tambahkan fitur keranjang pesanan. Setiap menu punya tombol Tambah dan Kurang. Di bagian bawah layar tampil jumlah porsi dan total harga. Tombol Pesan lewat WhatsApp membuka WhatsApp dengan pesan berisi daftar pesanan dan totalnya. Simpan nomor WhatsApp di satu variabel di bagian atas script.js dengan nilai contoh 6280000000000, supaya mudah diganti.", "5": "Sebelum saya pakai, periksa script.js. Apakah total harga tetap benar kalau menu yang sama ditambah lalu dikurangi sampai nol? Apakah tombol Kurang bisa membuat jumlah menjadi minus? Jelaskan temuanmu dengan bahasa sederhana, lalu perbaiki kalau ada yang salah.", "6": "Simpan pekerjaan ini dengan git. Buat repository git baru di folder ini, lalu buat commit pertama dengan pesan dalam Bahasa Indonesia.", "7": "Ganti semua warna website menjadi ungu neon dengan latar hitam."};
  // ---------- adegan baku dari rekaman "utama" ----------
  // o: m0/m1 (tanda atau detik), dari (regex: mulai dari tampilan pertama pola sesudah m0), sampai (regex), mulai (frasa narasi),
  //    lama (detik tampil; bawaan sampai akhir ucapan), catatan [[teks, frasa, warna]], prompt [label, teks, frasa], web [nama, frasa, "hp"],
  //    sorot [[regex, frasa, warna]], tuts [[keys, frasa]], belum (teks cadangan)
  L.adegan = function (o) { return function (ctx, b, l, tt) {
    L.latar(ctx, tt); const Ld = L.layar("utama"); let [c0, c1] = L.rentang(Ld, o.m0, o.m1);
    if (o.dari && Ld) c0 = L.cari(Ld, o.dari, c0, c0); if (o.sampai && Ld) c1 = L.cari(Ld, o.sampai, c0, c1); c0 += o.g0 || 0; c1 += o.g1 || 0;
    const t0 = o.mulai ? at(b, o.mulai, 0.5) : 0.3, d = o.lama || Math.max(2, D.speechEnd(b) - t0 - 0.3);
    const web = o.web, tw = web ? at(b, web[1], d * 0.6) : Infinity, geser = web ? ramp(l, tw - 0.4, 0.7) : 0;
    ctx.save(); if (geser > 0) { ctx.globalAlpha *= 1 - 0.75 * geser; }
    const T = L.cuplik(ctx, Ld, c0, c1, l, t0, d, { w: 1360, tt, belum: o.belum || "rekaman laptop menyusul" });
    const ct = Ld ? L.peta(l - t0, c0, c1, d, o.mode) : 0;
    (o.sorot || []).forEach(([re, fr, w]) => { const u = ramp(l, at(b, fr, 1), 0.5); if (Ld) L.stabiloBaris(ctx, T, Ld, ct, re, u, { warna: w }); });
    ctx.restore();
    if (web) { if (web[2] === "hp") L.webHp(ctx, web[0], 900, 560, 900, { a: geser, gulir: lerp(0, 600, ramp(l, tw + 0.6, 6)) });
      else L.web(ctx, web[0], 230, 110, 1300, 860, { a: geser, gulir: lerp(0, web[3] || 700, ramp(l, tw + 0.8, Math.max(2, b.dur - tw - 2))) }); }
    if (o.prompt) { const tp = at(b, o.prompt[2] || "prompt", 1); L.kartuPrompt(ctx, o.prompt[0], o.prompt[1], o.prompt[3] || 1180, o.prompt[4] || 520, o.prompt[5] || 700, { a: ramp(l, tp - 0.5, 0.5) * (1 - geser), size: o.prompt[6] || 24 });
      L.salin(ctx, o.prompt[0], ramp(l, tp, 0.5)); }
    (o.tuts || []).forEach(([k, fr], i) => { const tk = at(b, fr, 1); L.tuts(ctx, k, KX + 150, 260 + i * 120, { a: ramp(l, tk - 0.3, 0.4), tekan: l > tk && l < tk + 0.4 ? 1 : 0, align: "center", size: 30 }); });
    let y = (o.tuts || []).length ? 260 + o.tuts.length * 120 : 200;
    (o.catatan || []).forEach(([s, fr, w]) => { const h = L.catatan(ctx, s, KX - 40, y, { a: ramp(l, at(b, fr, 1), 0.5), w: 320, size: s.length > 60 ? 24 : 27, warna: w }); y += (h || 160) + 40; });
  }; };
  const KX = 1565;

  // ---------- pemetaan waktu: waktu adegan l (detik) -> waktu rekaman ----------
  // seg = [c0, c1] waktu rekaman; durasi tampil d detik; mode "nyata" (1x lalu tahan) atau "pas" (dipadatkan agar pas d)
  L.peta = function (l, c0, c1, d, mode) { const n = c1 - c0; if (n <= 0) return c0;
    if (mode === "nyata" || n <= d) return c0 + clamp(l, 0, n); return c0 + n * clamp(l / d); };
  L.kali = (c0, c1, d) => { const k = (c1 - c0) / Math.max(0.1, d); return k > 1.3 ? "dipercepat " + (k >= 10 ? Math.round(k) : k.toFixed(1).replace(".", ",")) + "×" : null; };
})(typeof window !== "undefined" ? window : globalThis);
