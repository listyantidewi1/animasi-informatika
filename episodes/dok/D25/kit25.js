/* D25 — "Gudang kardus": perangkat gambar video "Desember kelabu siber Indonesia". Data = kardus di rak gudang malam, ransomware =
   gembok merah dan rantai, backup = kardus cadangan, gudang append-only = gudang kedua berpintu satu arah, kalender Desember sebagai
   penanda waktu, tiga anak tangga untuk klaim/pengakuan/bukti. Terminal, kartu, lencana, judul memakai ../D22/kit22.js (Kiko.d22);
   helper teks dari ../D19/kit19.js. Semua digambar dengan kode, tanpa logo merek. Zona isi: x 110..1810, y 150..880. */
(function (g) {
  const K = g.Kiko, D = K.dok, L22 = K.d22, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const C = Object.assign({}, L22.C, {
    dinding0: "#151A21", dinding1: "#222A33", lantai: "#2B2620", lantai2: "#1A1714", rak: "#56616E", rak2: "#38414B",
    kardus: "#C8955A", kardus2: "#A9763F", kardus3: "#7D552B", lakban: "#E8D3A8", lampu: "#FFD58A",
    merah: "#E5484D", toska: "#4FD1C5", kuning: "#F5A524", hijau: "#46A758", krem: "#F4EDE1", krem2: "#B9AE9C",
    panel: "rgba(14,17,22,0.93)", garis: "rgba(244,237,225,0.18)"
  });
  const L = K.d25 = Object.assign(Object.create(L22), { C });
  const t = (ctx, s, x, y, size, o = {}) => L19.t(ctx, s, x, y, size, Object.assign({ color: C.krem }, o));
  L.t = t;
  L.reg = (seg, S) => { K.SCENES["d25_b" + seg] = function (ctx, b, l, tt, TL) { D.vig = 0.36; const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.latar(ctx, tt); }; };
  L.at = (b, s, d) => { let v; try { v = D.at(b, s); } catch (e) { v = null; } return v == null || isNaN(v) ? d : v; };
  L.ramp = L19.ramp; L.pop = L19.pop;

  // ---------- latar: dinding gudang beton, dua lampu gantung, lantai; opsi rak belakang ----------
  const NODA = (() => { let a = 41; const r = () => (a = (a * 16807) % 2147483647) / 2147483647; return Array.from({ length: 90 }, () => [r() * W, r() * 820, r() * 60 + 20, r()]); })();
  L.latar = function (ctx, tt, o = {}) {
    const gr = ctx.createLinearGradient(0, 0, 0, HH); gr.addColorStop(0, C.dinding0); gr.addColorStop(0.78, C.dinding1); gr.addColorStop(0.781, C.lantai); gr.addColorStop(1, C.lantai2);
    ctx.fillStyle = gr; ctx.fillRect(-40, -40, W + 80, HH + 80);
    ctx.strokeStyle = "rgba(255,255,255,0.035)"; ctx.lineWidth = 2; for (let y = 120; y < 840; y += 120) { ctx.beginPath(); ctx.moveTo(-40, y); ctx.lineTo(W + 40, y); ctx.stroke(); }
    NODA.forEach(([x, y, r, k]) => { ctx.fillStyle = `rgba(0,0,0,${0.05 + k * 0.05})`; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.5, 0, 0, TAU); ctx.fill(); });
    if (o.rak !== false) { ctx.save(); ctx.globalAlpha *= 0.35; for (let i = 0; i < 4; i++) L.rak(ctx, 40 + i * 480, 300, 420, 3, tt, { redup: true, seed: i + 3 }); ctx.restore(); }
    if (o.lampu !== false) [560, 1360].forEach((x, i) => { const kedip = o.kedip ? (Math.sin(tt * 23 + i) > 0.6 ? 0.35 : 1) : 1;
      ctx.strokeStyle = "#0B0E12"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, -10); ctx.lineTo(x, 70); ctx.stroke();
      ctx.fillStyle = "#2E353D"; ctx.beginPath(); ctx.moveTo(x - 40, 100); ctx.lineTo(x - 14, 68); ctx.lineTo(x + 14, 68); ctx.lineTo(x + 40, 100); ctx.closePath(); ctx.fill();
      const cone = ctx.createLinearGradient(0, 100, 0, 880); cone.addColorStop(0, `rgba(255,213,138,${0.16 * kedip})`); cone.addColorStop(1, "rgba(255,213,138,0)");
      ctx.fillStyle = cone; ctx.beginPath(); ctx.moveTo(x - 40, 100); ctx.lineTo(x + 40, 100); ctx.lineTo(x + 380, 880); ctx.lineTo(x - 380, 880); ctx.closePath(); ctx.fill();
      D.glow(ctx, x, 104, 60, C.lampu, 0.6 * kedip);
      ctx.fillStyle = `rgba(255,228,170,${0.35 * kedip})`; for (let k = 0; k < 26; k++) { const ph = k * 2.399 + i * 7, v = ((tt * 0.035 + k / 26) % 1), yy = 130 + v * 720, sp = (yy - 100) / 780 * 340;
        const xx = x + Math.sin(ph) * sp * 0.9 + Math.sin(tt * 0.4 + ph) * 18; ctx.globalAlpha *= 0.4 + 0.6 * Math.sin(v * Math.PI); ctx.beginPath(); ctx.arc(xx, yy, 1.6 + (k % 3) * 0.7, 0, TAU); ctx.fill(); ctx.globalAlpha /= 0.4 + 0.6 * Math.sin(v * Math.PI); } });
    if (o.merah) { ctx.fillStyle = `rgba(229,72,77,${0.10 * o.merah * (0.7 + 0.3 * Math.sin(tt * 4))})`; ctx.fillRect(-40, -40, W + 80, HH + 80); }
    if (o.gelap) { ctx.fillStyle = `rgba(8,10,14,${o.gelap})`; ctx.fillRect(-40, -40, W + 80, HH + 80); }
  };

  // ---------- kardus: (x,y) = tengah bawah; s skala (lebar dasar 160); o.label, o.kunci 0..1 (gembok+rantai), o.col, o.tutup ----------
  L.kardus = function (ctx, x, y, s, tt, o = {}) {
    const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    const w = 160, h = o.h || 120, col = o.col || C.kardus;
    if (o.glow) D.glow(ctx, 0, -h / 2, 170, o.glow, 0.45);
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.beginPath(); ctx.ellipse(0, 4, w * 0.6, 10, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = col; ctx.fillRect(-w / 2, -h, w, h);
    ctx.fillStyle = "rgba(0,0,0,0.16)"; ctx.fillRect(w / 2 - 26, -h, 26, h);
    ctx.fillStyle = o.col2 || C.kardus2; ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(-w / 2 + 18, -h - 20); ctx.lineTo(w / 2 + 18, -h - 20); ctx.lineTo(w / 2, -h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.lakban; ctx.globalAlpha *= 0.85; ctx.fillRect(-12, -h, 24, h * 0.45); ctx.globalAlpha /= 0.85;
    if (o.label) { ctx.fillStyle = "#F7F1E4"; ctx.fillRect(-w / 2 + 16, -h * 0.36, w - 32, 38); t(ctx, o.label, 0, -h * 0.36 + 29, 30, { mono: true, weight: 700, color: "#2A2118", align: "center", fit: w - 40 }); }
    const k = clamp(o.kunci || 0);
    if (k > 0) { ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = "#9AA3AD"; ctx.lineWidth = 7; ctx.setLineDash([12, 6]);
      ctx.beginPath(); ctx.moveTo(-w / 2 - 6, -h * 0.85); ctx.lineTo(w / 2 + 6, -h * 0.25); ctx.moveTo(w / 2 + 6, -h * 0.85); ctx.lineTo(-w / 2 - 6, -h * 0.25); ctx.stroke(); ctx.setLineDash([]);
      L.gembok(ctx, 0, -h * 0.74, 0.72 * lerp(1.4, 1, eout(k)), C.merah); ctx.restore(); }
    if (o.centang) { ctx.save(); ctx.globalAlpha *= clamp(o.centang); D.glow(ctx, 0, -h / 2, 110, C.hijau, 0.4); ctx.strokeStyle = C.hijau; ctx.lineWidth = 12; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-30, -h * 0.68); ctx.lineTo(-8, -h * 0.5); ctx.lineTo(34, -h * 0.92); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  };
  L.gembok = function (ctx, x, y, s, col, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = o.buka ? C.krem2 : "#C9CED4"; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, o.buka ? -44 : -26, 22, Math.PI, 0); if (!o.buka) { ctx.lineTo(22, -10); ctx.moveTo(-22, -26); ctx.lineTo(-22, -10); } ctx.stroke();
    ctx.fillStyle = col || C.merah; ctx.beginPath(); ctx.roundRect(-34, -14, 68, 56, 8); ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.arc(0, 8, 7, 0, TAU); ctx.fill(); ctx.fillRect(-3, 8, 6, 16); ctx.restore(); };

  // ---------- rak: x kiri, y = alas tingkat teratas, w lebar, n tingkat; o.isi(tingkat, slot) -> opsi kardus | null ----------
  L.rak = function (ctx, x, y, w, n, tt, o = {}) { const gap = o.gap || 190, slot = Math.max(1, Math.floor(w / 190));
    ctx.fillStyle = C.rak2; ctx.fillRect(x, y - 170, 14, gap * (n - 1) + 190); ctx.fillRect(x + w - 14, y - 170, 14, gap * (n - 1) + 190);
    for (let i = 0; i < n; i++) { const yy = y + i * gap;
      for (let j = 0; j < slot; j++) { const sx = x + (j + 0.5) * (w / slot), opt = o.isi ? o.isi(i, j) : (((i * 7 + j * 3 + (o.seed || 0)) % 4) ? {} : null);
        if (opt) L.kardus(ctx, sx, yy, opt.s || 0.72, tt, Object.assign({ h: 110 + ((i + j + (o.seed || 0)) % 3) * 12 }, opt)); }
      ctx.fillStyle = C.rak; ctx.fillRect(x, yy, w, 14); ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(x, yy + 14, w, 6); }
  };

  // ---------- server rak (lemari server) dengan lampu ----------
  L.server = function (ctx, x, y, s, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    if (o.glow) D.glow(ctx, 0, -180, 260, o.glow, 0.4);
    ctx.fillStyle = "#1E242B"; ctx.fillRect(-110, -380, 220, 380); ctx.strokeStyle = "#47515C"; ctx.lineWidth = 4; ctx.strokeRect(-110, -380, 220, 380);
    for (let i = 0; i < 7; i++) { const yy = -360 + i * 50; ctx.fillStyle = "#2A323B"; ctx.fillRect(-92, yy, 184, 38);
      const on = o.mati ? false : Math.sin(tt * (3 + i) + i * 1.7) > -0.3; ctx.fillStyle = o.kunci ? C.merah : on ? C.hijau : "#20402A"; ctx.beginPath(); ctx.arc(70, yy + 19, 6, 0, TAU); ctx.fill();
      ctx.fillStyle = "#3A444F"; ctx.fillRect(-78, yy + 14, 90, 10); }
    if (o.label) t(ctx, o.label, 0, 50, 34, { mono: true, weight: 700, color: o.labelCol || C.krem2, align: "center" });
    if (o.kunci) L.gembok(ctx, 0, -190, 1.3 * clamp(o.kunci), C.merah);
    ctx.restore(); };

  // ---------- kalender Desember 2026 (1 Des = Selasa). tanda: {hari: {col, at, label}} ----------
  L.kalender = function (ctx, x, y, w, h, l, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(x + 12, y + 12, w, h); ctx.fillStyle = "#F3EEE4"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = C.merah; ctx.fillRect(x, y, w, 86); t(ctx, "DESEMBER 2026", x + w / 2, y + 58, 42, { weight: 900, color: "#FFF6EA", align: "center", ls: 4 });
    [x + w * 0.25, x + w * 0.75].forEach(cx => { ctx.fillStyle = "#2B2620"; ctx.fillRect(cx - 7, y - 22, 14, 44); });
    const HR = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"], cw = w / 7, top = y + 130, rh = (h - 150) / 5;
    HR.forEach((s, i) => t(ctx, s, x + cw * (i + 0.5), y + 118, 24, { weight: 700, color: "#6B6157", align: "center" }));
    for (let d = 1; d <= 31; d++) { const idx = d, col = idx % 7, row = Math.floor(idx / 7), cx = x + cw * (col + 0.5), cy = top + rh * (row + 0.62);
      const tk = o.tanda && o.tanda[d]; let on = 0; if (tk) on = L19.ramp(l, tk.at == null ? -1 : tk.at, 0.4);
      if (on > 0) { ctx.save(); ctx.globalAlpha *= on; ctx.fillStyle = D.hexA(tk.col || C.merah, 0.22); ctx.fillRect(cx - cw * 0.46, cy - rh * 0.6, cw * 0.92, rh * 0.86);
        ctx.strokeStyle = tk.col || C.merah; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(cx, cy - rh * 0.17, cw * 0.36, rh * 0.36, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
      t(ctx, String(d), cx, cy, 34, { weight: on > 0.5 ? 900 : 600, color: on > 0.5 ? (tk.col || C.merah) : "#2B2620", align: "center" });
      if (tk && tk.label && on > 0) t(ctx, tk.label, cx, cy + 31, 24, { weight: 800, color: tk.col || C.merah, align: "center", a: on, fit: cw - 6 }); }
    ctx.restore(); };

  // ---------- tiga anak tangga: klaim, pengakuan, bukti ----------
  L.TANGGA = [["KLAIM", C.merah], ["PENGAKUAN", C.kuning], ["BUKTI", C.hijau]];
  L.tangga = function (ctx, x, y, w, l, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const sw = w / 3, sh = o.sh || 120;
    L.TANGGA.forEach(([s, col], i) => { const u = o.muncul ? L19.ramp(l, o.muncul[i], 0.5) : 1; if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u;
      const x0 = x + i * sw, y0 = y - (i + 1) * sh;
      ctx.fillStyle = D.hexA(col, o.aktif == null || o.aktif === i ? 0.9 : 0.35); ctx.fillRect(x0, y0, sw, (i + 1) * sh);
      ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(x0, y0, sw, 12);
      if (o.polos) { ctx.restore(); return; }
      t(ctx, String(i + 1), x0 + 30, y0 + 70, 54, { weight: 900, color: "#120E17" });
      t(ctx, s, x0 + sw / 2, y0 - 22, 40, { weight: 900, color: col, align: "center", fit: sw - 10 }); ctx.restore(); });
    ctx.restore(); return { sw, sh }; };
  // kartu kasus kecil yang bisa diletakkan di atas anak tangga
  L.kasus = function (ctx, s, x, y, col, l, t0, o = {}) { const p = L19.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y + (1 - p.sp) * -40);
    ctx.font = `800 ${o.size || 30}px ${L19.SANS}`; const w = Math.max(160, ctx.measureText(s).width + 40), h = (o.size || 30) * 1.8;
    ctx.fillStyle = C.panel; ctx.fillRect(-w / 2, -h, w, h); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.strokeRect(-w / 2, -h, w, h);
    t(ctx, s, 0, -h * 0.33, o.size || 30, { weight: 800, color: C.krem, align: "center" });
    if (o.ket) t(ctx, o.ket, 0, 28, 22, { weight: 600, color: col, align: "center" }); ctx.restore(); };

  // ---------- grafik batang bulanan (12 nilai) ----------
  L.batang = function (ctx, x, y, w, h, vals, labels, l, t0, o = {}) { const mx = o.max || Math.max(...vals), bw = w / vals.length;
    ctx.strokeStyle = C.garis; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.stroke();
    vals.forEach((v, i) => { const u = eout(clamp((l - t0 - i * 0.08) / 0.6)); if (u <= 0) return; const bh = h * v / mx * u, bx = x + i * bw + bw * 0.16, hl = o.hl && o.hl.includes(i);
      ctx.fillStyle = hl ? C.merah : D.hexA(C.kardus, 0.85); ctx.fillRect(bx, y + h - bh, bw * 0.68, bh);
      t(ctx, String(v), bx + bw * 0.34, y + h - bh - 12, 26, { weight: 800, color: hl ? C.merah : C.krem2, align: "center", a: u });
      t(ctx, labels[i], bx + bw * 0.34, y + h + 36, 24, { weight: 600, color: C.krem2, align: "center" }); }); };

  // ---------- daftar bertanda (pengganti butir, warna sendiri) ----------
  L.daftar = function (ctx, items, x, y, w, l, o = {}) { const sz = o.size || 40, lh = o.lh || sz * 1.75;
    items.forEach((it, i) => { const p = L19.pop(l, it.at); if (p.a <= 0) return; const yy = y + i * lh; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate((1 - p.sp) * 24, 0);
      const col = it.col || C.kuning; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, yy - sz * 0.85, sz * 1.1, sz * 1.1, 8); ctx.fill();
      t(ctx, it.n || "•", x + sz * 0.55, yy - sz * 0.05, sz * 0.72, { weight: 900, color: "#120E17", align: "center" });
      t(ctx, it.s, x + sz * 1.55, yy, sz, { weight: 700, color: C.krem, fit: w - sz * 1.6 });
      if (it.ket) t(ctx, it.ket, x + sz * 1.55, yy + sz * 0.9, sz * 0.6, { weight: 500, color: C.krem2, fit: w - sz * 1.6 }); ctx.restore(); }); };

  // ---------- gudang kedua (append-only): bangunan kecil berpintu satu arah ----------
  L.gudang = function (ctx, x, y, s, tt, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    if (o.glow) D.glow(ctx, 0, -150, 280, o.glow, 0.4);
    ctx.fillStyle = "#3A4450"; ctx.beginPath(); ctx.moveTo(-200, -230); ctx.lineTo(0, -330); ctx.lineTo(200, -230); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#2A323B"; ctx.fillRect(-180, -230, 360, 230); ctx.strokeStyle = "#56616E"; ctx.lineWidth = 4; ctx.strokeRect(-180, -230, 360, 230);
    ctx.fillStyle = "#151A21"; ctx.fillRect(-70, -150, 140, 150);
    for (let i = 0; i < 6; i++) { ctx.fillStyle = "#56616E"; ctx.fillRect(-70, -150 + i * 25, 140, 4); }
    if (o.panah !== false) { ctx.fillStyle = C.toska; ctx.beginPath(); ctx.moveTo(-150, -100); ctx.lineTo(-95, -100); ctx.lineTo(-95, -120); ctx.lineTo(-70, -85); ctx.lineTo(-95, -50); ctx.lineTo(-95, -70); ctx.lineTo(-150, -70); ctx.closePath(); ctx.fill(); }
    if (o.label) t(ctx, o.label, 0, 50, 30, { mono: true, weight: 800, color: o.labelCol || C.toska, align: "center" });
    ctx.restore(); };
})(typeof window !== "undefined" ? window : globalThis);
