/* D38 — "Meja audit tagihan": perangkat gambar video uji Claude Code membuat aplikasi tagihan les di Laravel lalu diaudit lima pemeriksaan.
   Identitas visual: meja kayu malam dengan lampu baca, kertas tagihan les (INV-0001..), papan klip berisi lima kotak pemeriksaan yang diberi
   stempel satu per satu (LOLOS / GAGAL / DIPERBAIKI / TIDAK DINILAI), amplop email, ban berjalan queue, dan terminal komputer cloud.
   Terminal dibaca dari Kiko.d38data (data38.js, dari log uji asli). Semua digambar dengan kode, tanpa logo merek.
   Zona isi: x 110..1810, y 108..830; label "Salin dari" y 842..894. */
(function (g) {
  const K = g.Kiko, D = K.dok;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const SANS = "Inter, 'Segoe UI', sans-serif", MONO = "'DejaVu Sans Mono', 'JetBrains Mono', monospace";
  const C = {
    kayu0: "#120C08", kayu1: "#21160E", kayu2: "#2E2015", ink: "#FBF4E8", ink2: "#C9B9A3", dim: "#7E6C58", garis: "rgba(251,244,232,0.13)", panel: "rgba(24,17,12,0.95)",
    kertas: "#F6EFE1", kertas2: "#E9DEC9", tinta: "#22324F", tinta2: "#5A6B8C", merahL: "#F0533F", ungu: "#E9B872",
    magenta: "#E8455F", merah: "#E8455F", hijau: "#4FC77E", kuning: "#F5B841", biru: "#6FB4F2", lampu: "#FFD48A",
    term: "#0E0B09", termBar: "#231A13", promptG: "#9AD66B", promptB: "#7FB3E6", out: "#E3DCD1", cmd: "#FFFFFF"
  };
  const L = K.d38 = { C, SANS, MONO };
  const REPO = "github.com/listyantidewi1/laravel-tiga-bahasa/blob/main/uji-claude-code-tagihan/";
  L.REPO = REPO;
  L.reg = (seg, S) => { K.SCENES["d38_b" + seg] = function (ctx, b, l, tt, TL) { D.vig = 0.3; const f = S[b.id]; if (f) f(ctx, b, l, tt, TL); else L.beatLayar(ctx, b, l, tt); }; };
  L.at = (b, s, d = 0) => { let v; try { v = D.at(b, s); } catch (e) { v = null; } return v == null || isNaN(v) ? d : v; };
  L.ramp = (l, t0, d = 0.6) => eio((l - t0) / d);
  L.pop = (l, t0, d = 0.45) => { const u = (l - t0) / d; return { a: clamp(u * 1.6), sp: u <= 0 ? 0 : D.spring(u * d, 10, 0.5) }; };
  const ramp = L.ramp;
  // ---------- teks ----------
  L.t = function (ctx, s, x, y, size, o = {}) {
    s = String(s); const fam = o.mono ? MONO : SANS; let sz = size; ctx.font = `${o.weight || 600} ${sz}px ${fam}`;
    while (o.fit && sz > 16 && ctx.measureText(s).width > o.fit) { sz -= 2; ctx.font = `${o.weight || 600} ${sz}px ${fam}`; }
    if (o.ls != null) ctx.letterSpacing = o.ls + "px";
    const a = o.a == null ? 1 : o.a; ctx.textAlign = o.align || "left"; ctx.textBaseline = o.base || "alphabetic";
    if (a > 0.01) { ctx.save(); ctx.globalAlpha *= Math.min(1, a); ctx.fillStyle = o.color || C.ink; ctx.fillText(s, x, y); ctx.restore(); }
    const w = ctx.measureText(s).width; if (o.ls != null) ctx.letterSpacing = "0px"; return w;
  };
  L.wrap = function (ctx, s, size, maxW, o = {}) {
    ctx.font = `${o.weight || 600} ${size}px ${o.mono ? MONO : SANS}`; const out = []; let cur = "";
    String(s).split(" ").forEach(w => { const tt = cur ? cur + " " + w : w; if (ctx.measureText(tt).width > maxW && cur) { out.push(cur); cur = w; } else cur = tt; }); if (cur) out.push(cur); return out;
  };
  L.para = function (ctx, s, x, y, size, maxW, o = {}) { const ls = L.wrap(ctx, s, size, maxW, o), lh = size * (o.lh || 1.3); ls.forEach((ln, i) => L.t(ctx, ln, x, y + i * lh, size, o)); return ls.length * lh; };
  L.judul = function (ctx, s, l, t0, o = {}) {
    const u = ramp(l, t0, 0.5); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.translate(0, (1 - u) * 16);
    if (o.kecil) o = Object.assign({}, o, { y: Math.max(o.y || 200, 232) });
    if (o.kecil) L.t(ctx, o.kecil, o.x || 130, (o.y || 200) - 66, 32, { mono: true, weight: 700, color: o.aksen || C.ungu, ls: 2, align: o.align });
    L.t(ctx, s, o.x || 130, o.y || 200, o.size || 66, { weight: 800, color: o.col || C.ink, fit: o.fit || 1660, align: o.align || "left" }); ctx.restore();
  };


  // ---------- latar: meja kayu malam, lampu baca hangat, kertas-kertas tagihan samar ----------
  const SERAT = (() => { let a = 38; const r = () => (a = (a * 16807) % 2147483647) / 2147483647; return Array.from({ length: 46 }, () => ({ y: r() * HH, w: 1 + r() * 3, a: 0.03 + r() * 0.05, k: r() * 6 })); })();
  const KERTAS = [[-60, 120, -0.12], [1560, 640, 0.09], [1500, -40, 0.18], [-80, 760, 0.07]];
  L.latar = function (ctx, tt, o = {}) {
    const gr = ctx.createLinearGradient(0, 0, 0, HH); gr.addColorStop(0, C.kayu0); gr.addColorStop(0.55, C.kayu1); gr.addColorStop(1, "#0B0705");
    ctx.fillStyle = gr; ctx.fillRect(-60, -60, W + 120, HH + 120);
    SERAT.forEach(s => { ctx.strokeStyle = `rgba(255,214,160,${s.a})`; ctx.lineWidth = s.w; ctx.beginPath(); for (let x = -60; x <= W + 60; x += 60) { const y = s.y + Math.sin(x / 260 + s.k) * 10; x === -60 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); });
    KERTAS.forEach(([x, y, r]) => { ctx.save(); ctx.translate(x + 210, y + 150); ctx.rotate(r); ctx.fillStyle = "rgba(246,239,225,0.06)"; ctx.fillRect(-210, -150, 420, 300);
      ctx.fillStyle = "rgba(34,50,79,0.10)"; for (let k = 0; k < 6; k++) ctx.fillRect(-170, -100 + k * 40, 260 + (k % 3) * 30, 8); ctx.restore(); });
    D.glow(ctx, 1500, 120, 900, "#6A4A22", 0.42 + 0.03 * Math.sin(tt * 1.3));
    if (o.merah) { ctx.fillStyle = `rgba(232,69,95,${0.10 * o.merah * (0.75 + 0.25 * Math.sin(tt * 4))})`; ctx.fillRect(-60, -60, W + 120, HH + 120); }
    if (o.gelap) { ctx.fillStyle = `rgba(6,4,3,${o.gelap})`; ctx.fillRect(-60, -60, W + 120, HH + 120); }
  };
  L.sumber = (s, a = 1) => D.post(c => { if (a <= 0.01) return; c.save(); c.globalAlpha *= a; c.font = `600 24px ${MONO}`; const w = c.measureText(s).width + 32;
    c.fillStyle = "rgba(14,10,7,0.88)"; c.beginPath(); c.roundRect(1810 - w, 990, w, 42, 8); c.fill(); L.t(c, s, 1810 - 16, 1019, 24, { mono: true, weight: 600, color: C.ink2, align: "right" }); c.restore(); });
  L.fmt = n => Math.round(n).toLocaleString("id-ID");

  // ---------- kartu berkas: judul + baris mono; o.sorot = [indeks]; o.hlAt; o.aksen ----------
  L.berkas = function (ctx, x, y, w, judul, lines, l, t0, o = {}) { const sz = o.size || 28, lh = sz * 1.45, h = 78 + lines.length * lh + 26;
    L.kartu(ctx, x, y, w, h, o.aksen || C.ungu, l, t0, () => {
      L.t(ctx, judul, x + 36, y + 52, 26, { mono: true, weight: 800, color: o.aksen || C.ungu });
      lines.forEach((s, i) => { const by = y + 78 + (i + 0.78) * lh; const hl = (o.sorot || []).includes(i);
        if (hl) { const a = clamp((l - (o.hlAt != null ? o.hlAt : t0 + 0.5)) / 0.4); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = D.hexA(o.hlCol || C.kuning, 0.2); ctx.fillRect(x + 20, by - sz * 0.95, w - 40, lh); ctx.fillStyle = o.hlCol || C.kuning; ctx.fillRect(x + 20, by - sz * 0.95, 6, lh); ctx.restore(); } }
        L.t(ctx, s, x + 40, by, sz, { mono: true, weight: 500, color: /^\s*(\/\/|#|<!--)/.test(s) ? "#8E9AB0" : /^---$/.test(s) ? C.dim : C.out, fit: w - 80 }); });
    }, o); return h; };

  // ---------- terminal mini dengan baris tetap (untuk kait/konsep); lines = [{s, col, cmd}] ----------
  L.miniTerm = function (ctx, R, judul, lines, l, o = {}) { const sz = o.size || 30, lh = sz * 1.45; L.jendela(ctx, R, "", judul, {});
    lines.forEach((ln, i) => { if (ln.at != null && l < ln.at) return; const by = R.y + 50 + 30 + (i + 0.8) * lh; let x = R.x + 26;
      if (ln.cmd != null) { const n = ln.dur ? Math.floor(ln.cmd.length * clamp((l - ln.at) / ln.dur)) : ln.cmd.length; x += L.t(ctx, "penguji@cloud", x, by, sz, { mono: true, weight: 700, color: C.promptG }); x += L.t(ctx, ":", x, by, sz, { mono: true, color: C.out });
        x += L.t(ctx, ln.cwd || "~/tagihan-les", x, by, sz, { mono: true, weight: 700, color: C.promptB }); x += L.t(ctx, "$ ", x, by, sz, { mono: true, color: C.out }); L.t(ctx, ln.cmd.slice(0, n), x, by, sz, { mono: true, weight: 600, color: C.cmd }); }
      else L.t(ctx, ln.s, x, by, sz, { mono: true, weight: ln.wt || 500, color: ln.col || C.out }); }); };
  // ---------- panel/kartu ----------
  L.kartu = function (ctx, x, y, w, h, col, l, t0, isi, o = {}) {
    const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a * (o.a == null ? 1 : o.a); ctx.translate(0, (1 - p.sp) * 26);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.roundRect(x + 10, y + 12, w, h, 20); ctx.fill();
    ctx.fillStyle = o.bg || C.panel; ctx.beginPath(); ctx.roundRect(x, y, w, h, 20); ctx.fill();
    ctx.strokeStyle = D.hexA(col, 0.85); ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, 12, h, [20, 0, 0, 20]); ctx.fill();
    if (isi) isi(x, y, w, h); ctx.restore();
  };
  L.lencana = function (ctx, s, x, y, col, l, t0, o = {}) { const p = L.pop(l, t0); if (p.a <= 0) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); ctx.rotate(o.rot || 0); const sc = lerp(1.35, 1, p.sp); ctx.scale(sc, sc);
    const sz = o.size || 50; ctx.font = `800 ${sz}px ${o.mono ? MONO : SANS}`; const w = ctx.measureText(s).width + sz * 1.1, h = sz * 1.75;
    ctx.fillStyle = o.isi ? col : "rgba(22,15,10,0.94)"; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 12); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.stroke();
    L.t(ctx, s, 0, sz * 0.36, sz, { mono: o.mono, weight: 800, color: o.isi ? (o.txt || "#0A0E16") : col, align: "center" }); ctx.restore(); };
  L.chip = function (ctx, s, x, y, col, a = 1, o = {}) { if (a <= 0.01) return 0; const sz = o.size || 30; ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${sz}px ${o.sans ? SANS : MONO}`;
    const w = ctx.measureText(s).width + sz * 1.0, h = sz * 1.6, x0 = o.align === "center" ? x - w / 2 : o.align === "right" ? x - w : x;
    ctx.fillStyle = o.isi ? col : "rgba(22,15,10,0.94)"; ctx.beginPath(); ctx.roundRect(x0, y - h / 2, w, h, h / 2); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.stroke();
    L.t(ctx, s, x0 + sz * 0.5, y + sz * 0.36, sz, { mono: !o.sans, weight: 700, color: o.isi ? "#0A0E16" : (o.txt || col) }); ctx.restore(); return w; };
  L.daftar = function (ctx, items, x, y, w, l, o = {}) { const sz = o.size || 42, lh = o.lh || sz * 1.8;
    items.forEach((it, i) => { const p = L.pop(l, it.at); if (p.a <= 0) return; const yy = y + i * lh; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate((1 - p.sp) * 24, 0);
      const col = it.col || C.ungu; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, yy - sz * 0.88, sz * 1.15, sz * 1.15, 10); ctx.fill();
      L.t(ctx, it.n || "✓", x + sz * 0.575, yy - sz * 0.05, sz * 0.7, { weight: 900, color: "#0A0E16", align: "center" });
      L.t(ctx, it.s, x + sz * 1.6, yy, sz, { weight: 700, color: C.ink, fit: w - sz * 1.7 });
      if (it.ket) L.t(ctx, it.ket, x + sz * 1.6, yy + sz * 0.95, sz * 0.62, { weight: 500, color: C.ink2, fit: w - sz * 1.7, mono: it.mono }); ctx.restore(); }); };
  // panah bertahap dari (x1,y1) ke (x2,y2); u 0..1; o.putus = titik henti (0..1) dengan tanda silang
  L.panah = function (ctx, x1, y1, x2, y2, col, u, o = {}) { if (u <= 0) return; const stop = o.putus != null ? Math.min(u, o.putus) : u, x = lerp(x1, x2, stop), y = lerp(y1, y2, stop);
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = o.lw || 9; ctx.lineCap = "round"; if (o.dash) ctx.setLineDash(o.dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x, y); ctx.stroke(); ctx.setLineDash([]);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    if (o.putus == null || u < o.putus) { if (u >= 0.98 || o.putus == null) { ctx.translate(x, y); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-26, -20); ctx.lineTo(-26, 20); ctx.closePath(); ctx.fill(); } }
    else { const s = 26; ctx.translate(x, y); ctx.strokeStyle = C.merah; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-s, -s); ctx.lineTo(s, s); ctx.moveTo(s, -s); ctx.lineTo(-s, s); ctx.stroke(); }
    ctx.restore(); if (o.label && u > 0.3) L.chip(ctx, o.label, (x1 + x2) / 2, (y1 + y2) / 2 - (o.ly || 50), o.labelCol || col, clamp((u - 0.3) / 0.3), { align: "center", size: o.lsz || 30, sans: true }); };
  L.gembok = function (ctx, x, y, s, col, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = "#C9D2E0"; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, o.buka ? -44 : -26, 22, Math.PI, 0); if (!o.buka) { ctx.lineTo(22, -10); ctx.moveTo(-22, -26); ctx.lineTo(-22, -10); } ctx.stroke();
    ctx.fillStyle = col || C.merah; ctx.beginPath(); ctx.roundRect(-34, -14, 68, 56, 8); ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.arc(0, 8, 7, 0, TAU); ctx.fill(); ctx.fillRect(-3, 8, 6, 16); ctx.restore(); };
  L.kunci = function (ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(-30, 0, 22, 0, TAU); ctx.stroke(); ctx.fillRect(-8, -5, 70, 10); ctx.fillRect(40, 0, 9, 22); ctx.fillRect(56, 0, 9, 16); ctx.restore(); };

  L.RECT = { x: 110, y: 108, w: 1700, h: 722 };
  const BAR = 50;
  L.data = id => (K.d38data || {})[id];
  L.usai = (b, t0) => { const d = L.data(b.id); return d && d.selesai != null ? Math.max(t0, d.selesai + 0.2) : t0; };   // tunggu keluaran terminal tampil
  function warna(s) {
    if (/FAIL|⨯|Failed asserting|BOCOR|failed|Attempted to lazy load|email ke wali murid: 2|^2$|APP_DEBUG=true|ENABLED/.test(s) && !/0 failed/.test(s)) return "#FF8A8A";
    if (/^\s*(PASS|✓)|passed|\(aman\)|tidak ditemukan|email ke wali murid: 1|^1$|DONE|^siap$/.test(s)) return "#A6E37F";
    if (/^cek\d|^\s*(GET|POST|PUT|DELETE|ANY)|^[0-9a-f]{7} /.test(s)) return "#F5D28A";
    if (/^\s*(\/\/|#|\*|\/\*\*)/.test(s) || /^\(/.test(s)) return "#9C8F80";
    return C.out;
  }
  L.warna = warna;
  function promptSegs(m, lanjut) { if (lanjut) return [["> ", C.out, 500]]; return [["penguji@cloud", C.promptG, 700], [":", C.out, 500], [m || "~", C.promptB, 700], ["$ ", C.out, 500]]; }
  // pecah baris berwarna menjadi baris tampil sepanjang cols
  function pecah(segs, cols) { const out = [[]]; let n = 0;
    segs.forEach(([s, col, wt]) => { let i = 0; while (i < s.length) { const room = cols - n; if (room <= 0) { out.push([]); n = 0; continue; } const part = s.slice(i, i + room); out[out.length - 1].push([part, col, wt]); n += part.length; i += part.length; } });
    return out; }
  function lebar(segs) { return segs.reduce((a, s) => a + s[0].length, 0); }
  function cocok(s, pola) { return pola.some(p => p.startsWith("=") ? s === p.slice(1) : s.includes(p)); }

  // susun baris logis dari riwayat + item yang sudah muncul. filterM = hanya mesin ini (layar dibelah)
  L.baris = function (d, b, l, o = {}) {
    const rows = [], items = (d.items || []).filter(it => !o.filterM || (it.m || d.mesin) === o.filterM && it.berkas == null);
    const riw = o.riw || d.riw || [], ld = D.lead(b);
    const sorot = o.sorot || d.sorot || [], adaItem = items.some(it => it.cmd != null || it.out != null);
    const hlStart = (t0, s) => { let t = Math.max(t0, o.hlAt != null ? o.hlAt : -1); if (o.hlMap) Object.keys(o.hlMap).forEach(k => { if (s.includes(k)) t = Math.max(t, o.hlMap[k]); }); return t; };
    riw.forEach(r => { if (r.o != null) { let on = false; if (!adaItem && sorot.length && cocok(r.o, sorot)) on = true; if (d.sorotTeks && d.sorotTeks.includes(r.o)) on = true;
        rows.push({ kind: "out", s: r.o, on, t0: on ? hlStart(ld + 0.3, r.o) : 0 }); }
      else { const on = !!(d.sorotCmdTeks && d.sorotCmdTeks.includes(r.s)); rows.push({ kind: "cmd", m: r.p, s: r.s, n: r.s.length, lanjut: r.lanjut, on, t0: on ? hlStart(ld + 0.3, r.s) : 0 }); } });
    let last = null, next = null;
    items.forEach(it => { if (it.berkas != null) return; if (l < it.at) { if (!next) next = it; return; }
      if (it.cmd != null) { const n = Math.floor(it.cmd.length * clamp((l - it.at) / Math.max(0.01, it.dur))); rows.push(last = { kind: "cmd", m: it.m || d.mesin, s: it.cmd, n, lanjut: it.lanjut, ketik: n < it.cmd.length, at: it.at, end: it.at + it.dur }); }
      else { const on = sorot.length > 0 && cocok(it.out, sorot); rows.push(last = { kind: "out", s: it.out, at: it.at, on, t0: on ? hlStart(it.at + 0.15, it.out) : 0 }); } });
    if (d.sorotAkhir) { const outs = rows.filter(r => r.kind === "out" && r.at != null); outs.slice(-d.sorotAkhir).forEach(r => { r.on = true; r.t0 = hlStart(r.at + 0.15, r.s); }); }
    // kursor/prompt akhir
    const mAkhir = (next && next.m) || (last && last.m) || d.mesin;
    if (!last && !riw.length) rows.push({ kind: "cmd", m: mAkhir, s: "", n: 0, kursor: true });
    else if (last && last.kind === "cmd" && !last.ketik) {
      if (l < last.end + 0.35) last.kursor = true;
      else if (next && next.out != null || o.jalan) rows.push({ kind: "blank", kursor: true });
      else if (!next || next.cmd != null) rows.push({ kind: "cmd", m: mAkhir, s: "", n: 0, kursor: true });
    } else if (last && last.kind === "cmd" && last.ketik) last.kursor = true;
    else if (last && last.kind === "out") { if (l > last.at + 0.25 && (!next || next.cmd != null) && !o.jalan) rows.push({ kind: "cmd", m: mAkhir, s: "", n: 0, kursor: true }); }
    else if (!last) rows.push({ kind: "cmd", m: mAkhir, s: "", n: 0, kursor: !o.jalan });
    return rows;
  };

  // jendela terminal dengan lencana "KOMPUTER CLOUD" di kiri
  L.jendela = function (ctx, R, mesin, judul, o = {}) {
    const { x, y, w, h } = R, col = C.ungu;
    ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.beginPath(); ctx.roundRect(x + 14, y + 16, w, h, 14); ctx.fill();
    ctx.fillStyle = o.bg || C.term; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
    ctx.fillStyle = C.termBar; ctx.beginPath(); ctx.roundRect(x, y, w, BAR, [14, 14, 0, 0]); ctx.fill();
    ctx.strokeStyle = o.merah ? D.hexA(C.merah, 0.8) : D.hexA(col, 0.55); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.stroke();
    const nama = "KOMPUTER CLOUD"; ctx.font = `800 22px ${SANS}`; const bw = ctx.measureText(nama).width + 34;
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x + 12, y + 10, bw, 30, 15); ctx.fill();
    L.t(ctx, nama, x + 29, y + 33, 22, { weight: 800, color: "#0A0E16" });
    L.t(ctx, judul, x + w / 2, y + 33, 22, { mono: true, weight: 600, color: "#C8D0DE", align: "center", fit: w - 2 * bw - 260 });
    [0, 1, 2].forEach(i => { const cx = x + w - 30 - i * 40, cy = y + 25; ctx.fillStyle = i === 0 ? "#E5534B" : "#3A4560"; ctx.beginPath(); ctx.arc(cx, cy, 11, 0, TAU); ctx.fill(); });
  };

  // gambar terminal; rows dari L.baris
  L.terminal = function (ctx, R, mesin, rows, l, tt, o = {}) {
    const sz = o.size || 28, lh = Math.round(sz * 1.4), pad = 24; const { x, y, w, h } = R;
    L.jendela(ctx, R, mesin, o.judul || `penguji@cloud: ${mesin || "~"}`, { merah: o.merah });
    ctx.font = `500 ${sz}px ${MONO}`; const cw = ctx.measureText("M").width, cols = Math.max(20, Math.floor((w - pad * 2) / cw));
    const disp = []; let kur = null;
    rows.forEach((r, ri) => { let segs;
      if (r.kind === "cmd") segs = promptSegs(r.m, r.lanjut).concat([[r.s.slice(0, r.n), C.cmd, 600]]);
      else if (r.kind === "out") segs = [[r.s, warna(r.s), 500]]; else segs = [["", C.out, 500]];
      const ps = pecah(segs, cols); ps.forEach((p, k) => disp.push({ segs: p, ri, k }));
      if (r.kursor) { const lw = lebar(ps[ps.length - 1]); kur = { di: disp.length - 1, c: lw, ketik: r.ketik }; } });
    const maxRows = Math.floor((h - BAR - pad) / lh), total = disp.length, maxTop = Math.max(0, total - maxRows);
    const hlIdx = []; disp.forEach((dl, i) => { if (rows[dl.ri].on) hlIdx.push(i); });
    let top = maxTop;
    if (o.atas != null) top = typeof o.atas === "function" ? o.atas(l, total, maxRows, hlIdx) : o.atas;
    else if (o.fokus !== false && hlIdx.length && hlIdx[0] < maxTop && o.selesai != null) {
      const tf = clamp(hlIdx[0] - 1, 0, maxTop), t0 = o.fokusDari != null ? o.fokusDari : o.selesai + 0.5, se = o.se || t0 + 6;
      top = lerp(maxTop, tf, eio((l - t0) / 0.9));
      const lastI = hlIdx[hlIdx.length - 1]; if (lastI > tf + maxRows - 1) top = lerp(top, clamp(lastI - maxRows + 2, 0, maxTop), eio((l - t0 - 2.6) / Math.max(1.2, se - t0 - 3.6)));
    }
    top = clamp(top, 0, maxTop);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y + BAR, w, h - BAR); ctx.clip();
    const t0i = Math.floor(top), fr = top - t0i;
    for (let i = t0i; i < Math.min(total, t0i + maxRows + 1); i++) { const dl = disp[i], by = y + BAR + pad * 0.6 + (i - top + 1) * lh - lh * 0.3, r = rows[dl.ri];
      if (r.on) { const a = clamp((l - r.t0) / 0.4); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = D.hexA(o.hlCol || C.kuning, 0.2); ctx.fillRect(x + 8, by - sz * 0.95, w - 16, lh); ctx.fillStyle = o.hlCol || C.kuning; ctx.fillRect(x + 8, by - sz * 0.95, 6, lh); ctx.restore(); } }
      let cx = x + pad; dl.segs.forEach(([s, col, wt]) => { cx += L.t(ctx, s, cx, by, sz, { mono: true, weight: wt || 500, color: col }); });
      if (kur && kur.di === i && (kur.ketik || Math.sin(tt * 6.5) > -0.25)) { ctx.fillStyle = "#E6EBF5"; ctx.fillRect(x + pad + kur.c * cw + 1, by - sz * 0.82, cw * 0.92, sz * 1.02); } }
    ctx.restore();
    void fr; return { total, maxRows, top, lh, cols, by: i => y + BAR + pad * 0.6 + (i - top + 1) * lh - lh * 0.3 };
  };


  // ---------- label "Salin dari" (lapisan atas) ----------
  L.salin = (path, a = 1) => D.post(c => { if (!path || path === "-" || a <= 0.01) return; c.save(); c.globalAlpha *= a;
    const s1 = "Salin dari  ", s2 = REPO + path; let sz = 27; c.font = `500 ${sz}px ${MONO}`; while (sz > 17 && c.measureText(s1 + s2).width > 1660) { sz -= 1; c.font = `500 ${sz}px ${MONO}`; }
    const w = c.measureText(s1 + s2).width + 40; c.fillStyle = "rgba(14,10,7,0.95)"; c.beginPath(); c.roundRect(110, 842, w, 52, 10); c.fill(); c.strokeStyle = C.ungu; c.lineWidth = 2.5; c.stroke();
    const w1 = L.t(c, s1, 130, 878, sz, { mono: true, weight: 700, color: C.ungu }); L.t(c, s2, 130 + w1, 878, sz, { mono: true, weight: 500, color: C.ink }); c.restore(); });
  L.SALIN_BAB = {};
  L.salinAkhir = {};   // path "Salin dari" terakhir per bab (beat tanpa salin mewarisi beat sebelumnya)

  // ---------- satu beat layar lengkap (latar + terminal + label salin) ----------
  L.beatLayar = function (ctx, b, l, tt, o = {}) {
    const d = L.data(b.id); L.latar(ctx, tt, { merah: o.merah, gelap: 0.35 });
    if (!d) return null; const R = o.rect || L.RECT, se = D.speechEnd(b);
    const res = L.terminal(ctx, R, d.mesin, L.baris(d, b, l, o), l, tt, Object.assign({ selesai: d.selesai, se }, o));
    let sal = d.salin; if (sal == null) { const bs = g.__beats || [], i = bs.findIndex(x => x.id === b.id); for (let j = i - 1; j >= 0 && bs[j].seg === b.seg; j--) { const dj = L.data(bs[j].id); if (dj && dj.salin != null) { sal = dj.salin; break; } } }
    if (sal == null) sal = L.SALIN_BAB[b.seg]; L.salin(sal, o.salinA == null ? 1 : o.salinA);
    return res;
  };
})(typeof window !== "undefined" ? window : globalThis);
