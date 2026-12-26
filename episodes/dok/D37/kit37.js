/* D37 — "Meja Inspeksi X-Ray Web": perangkat gambar video keamanan aplikasi vibe coding (WarungBuku).
   Identitas visual unik: meja inspeksi cetak biru X-Ray gelap dengan jendela browser terang gading hangat
   ("WarungBuku") yang dikupas oleh sinar pemindai cyan untuk memperlihatkan paket HTTP, tabel database,
   dan rahasia di balik layar; ditambah terminal ~/vibe-coding-aman-lab dari log uji asli (Kiko.d37data).
   Semua digambar dengan kode, tanpa logo merek. Zona aman teks: x 110..1810, y 96..830; label Salin y 842..894. */
(function (g) {
  const K = g.Kiko, D = K.dok;
  const { clamp, lerp, eio, eout } = D, W = 1920, HH = 1080, TAU = Math.PI * 2;
  const SANS = "Inter, 'Segoe UI', sans-serif", MONO = "'JetBrains Mono', 'DejaVu Sans Mono', monospace";
  const C = {
    bg0: "#0E1B2A", bg1: "#15283D", bg2: "#1C3550",
    ink: "#F1F5F9", ink2: "#A5B8CE", dim: "#647B96",
    panel: "rgba(12,24,38,0.94)", garis: "rgba(56,189,248,0.16)",
    // Lapis depan (toko terang)
    kertas: "#FBF7EE", kertas2: "#F1EADB", tintaGelap: "#1E293B", tintaRedup: "#475569", biruToko: "#2563EB",
    // Lapis X-Ray & status
    cyan: "#38BDF8", cyan2: "#0284C7", merah: "#F87171", merah2: "#DC2626",
    amber: "#FBBF24", hijau: "#34D399", hijau2: "#059669", ungu: "#A78BFA",
    // Terminal
    term: "#0A131E", termBar: "#162638", promptG: "#34D399", promptB: "#38BDF8", out: "#D8E4F0", cmd: "#FFFFFF"
  };
  const L = K.d37 = { C, SANS, MONO };
  const REPO = "github.com/listyantidewi1/animasi-informatika/blob/main/bahan-tutorial/vibe-coding-aman-lab/";
  L.REPO = REPO;

  L.reg = (seg, S) => {
    K.SCENES["d37_b" + seg] = function (ctx, b, l, tt, TL) {
      D.vig = 0.24;
      const f = S[b.id];
      if (f) f(ctx, b, l, tt, TL);
      else L.beatLayar(ctx, b, l, tt);
    };
  };
  L.at = (b, s, d = 0) => {
    let v;
    try { v = D.at(b, s); } catch (e) { v = null; }
    return v == null || isNaN(v) ? d : v;
  };
  L.ramp = (l, t0, d = 0.55) => eio((l - t0) / d);
  L.pop = (l, t0, d = 0.45) => {
    const u = (l - t0) / d;
    return { a: clamp(u * 1.6), sp: u <= 0 ? 0 : D.spring(u * d, 10, 0.52) };
  };
  const ramp = L.ramp;

  // ---------- teks ----------
  L.t = function (ctx, s, x, y, size, o = {}) {
    s = String(s);
    const fam = o.mono ? MONO : SANS;
    let sz = size;
    ctx.font = `${o.weight || 600} ${sz}px ${fam}`;
    while (o.fit && sz > 16 && ctx.measureText(s).width > o.fit) {
      sz -= 2;
      ctx.font = `${o.weight || 600} ${sz}px ${fam}`;
    }
    if (o.ls != null) ctx.letterSpacing = o.ls + "px";
    const a = o.a == null ? 1 : o.a;
    ctx.textAlign = o.align || "left";
    ctx.textBaseline = o.base || "alphabetic";
    if (a > 0.01) {
      ctx.save();
      ctx.globalAlpha *= Math.min(1, a);
      ctx.fillStyle = o.color || C.ink;
      ctx.fillText(s, x, y);
      ctx.restore();
    }
    const w = ctx.measureText(s).width;
    if (o.ls != null) ctx.letterSpacing = "0px";
    return w;
  };
  L.wrap = function (ctx, s, size, maxW, o = {}) {
    ctx.font = `${o.weight || 600} ${size}px ${o.mono ? MONO : SANS}`;
    const out = [];
    let cur = "";
    String(s).split(" ").forEach(w => {
      const tt = cur ? cur + " " + w : w;
      if (ctx.measureText(tt).width > maxW && cur) { out.push(cur); cur = w; }
      else cur = tt;
    });
    if (cur) out.push(cur);
    return out;
  };
  L.para = function (ctx, s, x, y, size, maxW, o = {}) {
    const ls = L.wrap(ctx, s, size, maxW, o), lh = size * (o.lh || 1.32);
    ls.forEach((ln, i) => L.t(ctx, ln, x, y + i * lh, size, o));
    return ls.length * lh;
  };
  L.judul = function (ctx, s, l, t0, o = {}) {
    const u = ramp(l, t0, 0.5);
    if (u <= 0) return;
    ctx.save();
    ctx.globalAlpha *= u;
    ctx.translate(0, (1 - u) * 14);
    const y0 = o.kecil ? Math.max(o.y || 195, 224) : (o.y || 195);
    if (o.kecil) L.t(ctx, o.kecil, o.x || 130, y0 - 62, 32, { mono: true, weight: 700, color: o.aksen || C.cyan, ls: 2, align: o.align });
    L.t(ctx, s, o.x || 130, y0, o.size || 62, { weight: 800, color: o.col || C.ink, fit: o.fit || 1660, align: o.align || "left" });
    ctx.restore();
  };

  // ---------- latar: Meja Inspeksi X-Ray Web (kisi cetak biru + garis pindai halus bergerak) ----------
  const TITIK = (() => {
    let a = 37;
    const r = () => (a = (a * 16807) % 2147483647) / 2147483647;
    return Array.from({ length: 24 }, () => ({ x: r() * W, y: r() * HH, sp: 16 + r() * 26, r: 2 + r() * 2.5, ph: r() * TAU }));
  })();
  L.latar = function (ctx, tt, o = {}) {
    const gr = ctx.createLinearGradient(0, 0, 0, HH);
    gr.addColorStop(0, C.bg0);
    gr.addColorStop(0.55, C.bg1);
    gr.addColorStop(1, "#0B1624");
    ctx.fillStyle = gr;
    ctx.fillRect(-60, -60, W + 120, HH + 120);

    // Kisi cetak biru bergerak sangat pelan agar adegan tetap hidup
    const dx = (tt * 9) % 64;
    ctx.save();
    ctx.strokeStyle = "rgba(56,189,248,0.065)";
    ctx.lineWidth = 1;
    for (let x = -64 + dx; x < W + 64; x += 64) {
      ctx.beginPath(); ctx.moveTo(x, -40); ctx.lineTo(x, HH + 40); ctx.stroke();
    }
    for (let y = 0; y < HH + 64; y += 64) {
      ctx.beginPath(); ctx.moveTo(-40, y); ctx.lineTo(W + 40, y); ctx.stroke();
    }
    // Tanda penggaris kalibrasi halus di sisi atas & kiri
    ctx.fillStyle = "rgba(56,189,248,0.18)";
    for (let x = 120; x <= 1800; x += 120) ctx.fillRect(x, 12, 2, x % 240 === 0 ? 18 : 10);
    for (let y = 120; y <= 960; y += 120) ctx.fillRect(14, y, y % 240 === 0 ? 18 : 10, 2);

    // Sinar pindai X-Ray menyapu lembut secara periodik
    const scanY = ((tt * 55) % (HH + 260)) - 130;
    const sg = ctx.createLinearGradient(0, scanY - 70, 0, scanY + 70);
    const scCol = o.merah ? "248,113,113" : o.hijau ? "52,211,153" : "56,189,248";
    sg.addColorStop(0, `rgba(${scCol},0)`);
    sg.addColorStop(0.5, `rgba(${scCol},0.09)`);
    sg.addColorStop(1, `rgba(${scCol},0)`);
    ctx.fillStyle = sg;
    ctx.fillRect(-60, scanY - 70, W + 120, 140);

    // Titik paket data melayang pelan
    TITIK.forEach(p => {
      const xx = (p.x + tt * p.sp) % (W + 80) - 40;
      const yy = p.y + Math.sin(tt * 0.9 + p.ph) * 14;
      ctx.fillStyle = `rgba(${scCol},${0.16 + 0.1 * Math.sin(tt * 2 + p.ph)})`;
      ctx.beginPath(); ctx.arc(xx, yy, p.r, 0, TAU); ctx.fill();
    });
    ctx.restore();

    D.glow(ctx, 960, 460, 920, o.merah ? "#5A1A26" : o.hijau ? "#0F4A3A" : "#154A70", 0.34);
    if (o.merah) {
      ctx.fillStyle = `rgba(248,113,113,${0.09 * o.merah * (0.75 + 0.25 * Math.sin(tt * 3.5))})`;
      ctx.fillRect(-60, -60, W + 120, HH + 120);
    }
    if (o.hijau) {
      ctx.fillStyle = `rgba(52,211,153,${0.07 * o.hijau})`;
      ctx.fillRect(-60, -60, W + 120, HH + 120);
    }
    if (o.gelap) {
      ctx.fillStyle = `rgba(6,12,20,${o.gelap})`;
      ctx.fillRect(-60, -60, W + 120, HH + 120);
    }
  };

  L.sumber = (s, a = 1) => D.post(c => {
    if (a <= 0.01) return;
    c.save();
    c.globalAlpha *= a;
    c.font = `600 24px ${MONO}`;
    const w = c.measureText(s).width + 32;
    c.fillStyle = "rgba(10,20,32,0.88)";
    c.beginPath(); c.roundRect(1810 - w, 988, w, 42, 8); c.fill();
    c.strokeStyle = "rgba(56,189,248,0.35)"; c.lineWidth = 1.5; c.stroke();
    L.t(c, s, 1810 - 16, 1017, 24, { mono: true, weight: 600, color: C.ink2, align: "right" });
    c.restore();
  });

  // ---------- jendela browser terang "WarungBuku" ----------
  L.browser = function (ctx, x, y, w, h, url, isi, o = {}) {
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.48)";
    ctx.beginPath(); ctx.roundRect(x + 12, y + 14, w, h, 18); ctx.fill();
    ctx.fillStyle = C.kertas;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill();
    ctx.fillStyle = C.kertas2;
    ctx.beginPath(); ctx.roundRect(x, y, w, 58, [18, 18, 0, 0]); ctx.fill();
    ["#EF4444", "#F59E0B", "#22C55E"].forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(x + 30 + i * 26, y + 29, 8, 0, TAU); ctx.fill();
    });
    // Bilah alamat
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.roundRect(x + 120, y + 12, w - 150, 34, 17); ctx.fill();
    ctx.strokeStyle = "#CBD5E1"; ctx.lineWidth = 1.5; ctx.stroke();
    L.t(ctx, url || "http://127.0.0.1:4010", x + 144, y + 36, 22, { mono: true, weight: 600, color: C.tintaRedup, fit: w - 190 });
    ctx.strokeStyle = o.border || "rgba(56,189,248,0.45)";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.stroke();
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y + 58, w, h - 58); ctx.clip();
    if (isi) isi(x, y + 58, w, h - 58);
    ctx.restore();
    ctx.restore();
  };

  // Isi standar toko WarungBuku di dalam browser terang
  L.isiToko = function (ctx, x, y, w, h, o = {}) {
    L.t(ctx, "WarungBuku", x + 36, y + 66, 44, { weight: 900, color: C.tintaGelap });
    L.chip(ctx, o.user || "Masuk: Budi", x + w - 36, y + 52, o.aman ? C.hijau2 : C.biruToko, 1, { sans: true, size: 24, align: "right", isi: true });
    // Kartu buku 1
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.roundRect(x + 36, y + 96, w - 72, 162, 14); ctx.fill();
    ctx.strokeStyle = "#E2E8F0"; ctx.lineWidth = 2; ctx.stroke();
    L.t(ctx, "Algoritma Dasar", x + 64, y + 150, 34, { weight: 800, color: C.tintaGelap });
    L.t(ctx, "Rp85.000", x + 64, y + 196, 30, { weight: 700, color: C.biruToko });
    L.t(ctx, "Jumlah: [ 1 ] (min=1)", x + 64, y + 236, 22, { mono: true, weight: 600, color: C.tintaRedup });
    ctx.fillStyle = o.aman ? C.hijau2 : C.biruToko;
    ctx.beginPath(); ctx.roundRect(x + w - 270, y + 150, 206, 56, 10); ctx.fill();
    L.t(ctx, "Pesan Sekarang", x + w - 167, y + 187, 24, { weight: 800, color: "#FFFFFF", align: "center" });
    // Kartu Pesanan Saya (hanya terlihat milik Budi)
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.roundRect(x + 36, y + 280, w - 72, Math.max(120, h - 310), 14); ctx.fill();
    ctx.strokeStyle = "#E2E8F0"; ctx.lineWidth = 2; ctx.stroke();
    L.t(ctx, "Pesanan Saya (Budi)", x + 64, y + 330, 30, { weight: 800, color: C.tintaGelap });
    L.t(ctx, "#102 · Struktur Data Praktis · Rp65.000", x + 64, y + 378, 25, { mono: true, weight: 600, color: C.tintaRedup, fit: w - 128 });
    L.t(ctx, "✓ Tidak ada error di browser", x + 64, y + 426, 26, { weight: 700, color: C.hijau2 });
  };

  // ---------- efek belah X-Ray: u (0..1) menggeser sinar cyan dari kiri ke kanan ----------
  L.xraySplit = function (ctx, x, y, w, h, u, depanFn, belakangFn) {
    u = clamp(u);
    const sx = x + w * u;
    ctx.save();
    ctx.beginPath(); ctx.rect(sx, y - 4, w - (sx - x) + 20, h + 28); ctx.clip();
    depanFn();
    ctx.restore();
    if (u > 0.005) {
      ctx.save();
      ctx.beginPath(); ctx.rect(x - 10, y - 4, sx - x + 10, h + 28); ctx.clip();
      belakangFn();
      ctx.restore();
      if (u < 0.995) {
        ctx.save();
        const lg = ctx.createLinearGradient(sx - 34, 0, sx + 34, 0);
        lg.addColorStop(0, "rgba(56,189,248,0)");
        lg.addColorStop(0.5, "rgba(56,189,248,0.55)");
        lg.addColorStop(1, "rgba(56,189,248,0)");
        ctx.fillStyle = lg;
        ctx.fillRect(sx - 34, y, 68, h);
        ctx.strokeStyle = C.cyan;
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(sx, y - 8); ctx.lineTo(sx, y + h + 8); ctx.stroke();
        ctx.restore();
      }
    }
  };

  // ---------- panel/kartu, lencana, chip, daftar, berkas, panah, gembok, kunci ----------
  L.kartu = function (ctx, x, y, w, h, col, l, t0, isi, o = {}) {
    const p = L.pop(l, t0);
    if (p.a <= 0) return;
    ctx.save();
    ctx.globalAlpha *= p.a * (o.a == null ? 1 : o.a);
    ctx.translate(0, (1 - p.sp) * 22);
    ctx.fillStyle = "rgba(0,0,0,0.42)";
    ctx.beginPath(); ctx.roundRect(x + 10, y + 12, w, h, 18); ctx.fill();
    ctx.fillStyle = o.bg || C.panel;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill();
    ctx.strokeStyle = D.hexA(col, 0.85);
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.roundRect(x, y, 11, h, [18, 0, 0, 18]); ctx.fill();
    if (isi) isi(x, y, w, h);
    ctx.restore();
  };

  L.lencana = function (ctx, s, x, y, col, l, t0, o = {}) {
    const p = L.pop(l, t0);
    if (p.a <= 0) return;
    ctx.save();
    ctx.globalAlpha *= p.a;
    ctx.translate(x, y);
    ctx.rotate(o.rot || 0);
    const sc = lerp(1.3, 1, p.sp);
    ctx.scale(sc, sc);
    const sz = o.size || 46;
    ctx.font = `800 ${sz}px ${o.mono ? MONO : SANS}`;
    const w = ctx.measureText(s).width + sz * 1.1, h = sz * 1.7;
    ctx.fillStyle = o.isi ? col : "rgba(10,20,34,0.94)";
    ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 12); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 4.5; ctx.stroke();
    L.t(ctx, s, 0, sz * 0.35, sz, { mono: o.mono, weight: 800, color: o.isi ? (o.txt || "#09121C") : col, align: "center" });
    ctx.restore();
  };

  L.chip = function (ctx, s, x, y, col, a = 1, o = {}) {
    if (a <= 0.01) return 0;
    const sz = o.size || 30;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.font = `700 ${sz}px ${o.sans ? SANS : MONO}`;
    const w = ctx.measureText(s).width + sz * 1.0, h = sz * 1.6;
    const x0 = o.align === "center" ? x - w / 2 : o.align === "right" ? x - w : x;
    ctx.fillStyle = o.isi ? col : "rgba(10,20,34,0.92)";
    ctx.beginPath(); ctx.roundRect(x0, y - h / 2, w, h, h / 2); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.stroke();
    L.t(ctx, s, x0 + sz * 0.5, y + sz * 0.35, sz, { mono: !o.sans, weight: 700, color: o.isi ? "#FFFFFF" : (o.txt || col) });
    ctx.restore();
    return w;
  };

  L.daftar = function (ctx, items, x, y, w, l, o = {}) {
    const sz = o.size || 42, lh = o.lh || sz * 1.85;
    items.forEach((it, i) => {
      const p = L.pop(l, it.at);
      if (p.a <= 0) return;
      const yy = y + i * lh;
      ctx.save();
      ctx.globalAlpha *= p.a;
      ctx.translate((1 - p.sp) * 22, 0);
      const col = it.col || C.cyan;
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.roundRect(x, yy - sz * 0.85, sz * 1.15, sz * 1.15, 10); ctx.fill();
      L.t(ctx, it.n || "✓", x + sz * 0.575, yy - sz * 0.04, sz * 0.68, { weight: 900, color: "#09121C", align: "center" });
      L.t(ctx, it.s, x + sz * 1.55, yy, sz, { weight: 700, color: C.ink, fit: w - sz * 1.65 });
      if (it.ket) L.t(ctx, it.ket, x + sz * 1.55, yy + sz * 0.88, Math.max(28, sz * 0.65), { weight: 500, color: C.ink2, fit: w - sz * 1.65, mono: it.mono });
      ctx.restore();
    });
  };

  L.berkas = function (ctx, x, y, w, judul, lines, l, t0, o = {}) {
    const sz = o.size || 28, lh = sz * 1.48, h = 78 + lines.length * lh + 26;
    L.kartu(ctx, x, y, w, h, o.aksen || C.cyan, l, t0, () => {
      L.t(ctx, judul, x + 36, y + 52, 26, { mono: true, weight: 800, color: o.aksen || C.cyan });
      lines.forEach((s, i) => {
        const by = y + 78 + (i + 0.78) * lh;
        const hl = (o.sorot || []).includes(i);
        if (hl) {
          const a = clamp((l - (o.hlAt != null ? o.hlAt : t0 + 0.45)) / 0.4);
          if (a > 0) {
            ctx.save(); ctx.globalAlpha *= a;
            ctx.fillStyle = D.hexA(o.hlCol || C.amber, 0.2);
            ctx.fillRect(x + 20, by - sz * 0.95, w - 40, lh);
            ctx.fillStyle = o.hlCol || C.amber;
            ctx.fillRect(x + 20, by - sz * 0.95, 6, lh);
            ctx.restore();
          }
        }
        L.t(ctx, s, x + 40, by, sz, { mono: true, weight: 500, color: /^\s*(\/\/|--|#)/.test(s) ? "#8CA3BD" : C.out, fit: w - 80 });
      });
    }, o);
    return h;
  };

  L.panah = function (ctx, x1, y1, x2, y2, col, u, o = {}) {
    if (u <= 0) return;
    const stop = o.putus != null ? Math.min(u, o.putus) : u;
    const x = lerp(x1, x2, stop), y = lerp(y1, y2, stop);
    ctx.save();
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = o.lw || 9; ctx.lineCap = "round";
    if (o.dash) ctx.setLineDash(o.dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x, y); ctx.stroke();
    ctx.setLineDash([]);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    if (o.putus == null || u < o.putus) {
      if (u >= 0.96 || o.putus == null) {
        ctx.translate(x, y); ctx.rotate(ang);
        ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-24, -18); ctx.lineTo(-24, 18); ctx.closePath(); ctx.fill();
      }
    } else {
      const s = 24;
      ctx.translate(x, y); ctx.strokeStyle = C.merah; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(-s, -s); ctx.lineTo(s, s); ctx.moveTo(s, -s); ctx.lineTo(-s, s); ctx.stroke();
    }
    ctx.restore();
    if (o.label && u > 0.25) {
      L.chip(ctx, o.label, (x1 + x2) / 2, (y1 + y2) / 2 - (o.ly || 48), o.labelCol || col, clamp((u - 0.25) / 0.3), { align: "center", size: o.lsz || 30, sans: true });
    }
  };

  L.gembok = function (ctx, x, y, s, col, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = "#CBD5E1"; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(0, o.buka ? -44 : -26, 22, Math.PI, 0);
    if (!o.buka) { ctx.lineTo(22, -10); ctx.moveTo(-22, -26); ctx.lineTo(-22, -10); }
    ctx.stroke();
    ctx.fillStyle = col || C.merah;
    ctx.beginPath(); ctx.roundRect(-34, -14, 68, 56, 8); ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.beginPath(); ctx.arc(0, 8, 7, 0, TAU); ctx.fill();
    ctx.fillRect(-3, 8, 6, 16);
    ctx.restore();
  };

  L.kunci = function (ctx, x, y, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(-30, 0, 22, 0, TAU); ctx.stroke();
    ctx.fillRect(-8, -5, 70, 10); ctx.fillRect(40, 0, 9, 22); ctx.fillRect(56, 0, 9, 16);
    ctx.restore();
  };

  // ---------- tabel database (untuk X-Ray & RLS) ----------
  L.tabelDb = function (ctx, x, y, w, judul, rows, l, t0, o = {}) {
    const rh = o.rh || 72, h = 88 + rows.length * rh + 24;
    L.kartu(ctx, x, y, w, h, o.aksen || C.cyan, l, t0, () => {
      L.t(ctx, judul, x + 34, y + 54, 28, { mono: true, weight: 800, color: o.aksen || C.cyan });
      if (o.status) L.chip(ctx, o.status, x + w - 28, y + 46, o.statusCol || C.merah, 1, { size: 22, align: "right", isi: true, sans: true });
      rows.forEach((r, i) => {
        const yy = y + 88 + i * rh;
        ctx.fillStyle = r.hl ? D.hexA(o.hlCol || C.merah, 0.18) : (i % 2 === 0 ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.015)");
        ctx.fillRect(x + 22, yy, w - 44, rh - 8);
        if (r.hl) { ctx.fillStyle = o.hlCol || C.merah; ctx.fillRect(x + 22, yy, 6, rh - 8); }
        L.t(ctx, r.s, x + 40, yy + rh * 0.62, o.size || 26, { mono: true, weight: r.hl ? 700 : 500, color: r.col || C.out, fit: w - 80 });
      });
    }, o);
    return h;
  };

  // ---------- grafik batang horizontal untuk data riset ----------
  L.barisGrafik = function (ctx, x, y, w, items, l, o = {}) {
    const rh = o.rh || 116;
    items.forEach((it, i) => {
      const yy = y + i * rh;
      const u = ramp(l, it.at, 0.75);
      if (u <= 0) return;
      ctx.save(); ctx.globalAlpha *= clamp(u * 2);
      L.t(ctx, it.label, x, yy, 36, { weight: 700, color: C.ink, fit: w - 220 });
      L.t(ctx, it.teksNilai || `${it.val}%`, x + w, yy, 42, { mono: true, weight: 800, color: it.col || C.cyan, align: "right" });
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.beginPath(); ctx.roundRect(x, yy + 18, w, 34, 10); ctx.fill();
      const bw = Math.max(12, w * clamp((it.val / (it.max || 100)) * u));
      ctx.fillStyle = it.col || C.cyan;
      ctx.beginPath(); ctx.roundRect(x, yy + 18, bw, 34, 10); ctx.fill();
      ctx.restore();
    });
  };

  // ---------- terminal mini (untuk kait) ----------
  L.miniTerm = function (ctx, R, judul, lines, l, o = {}) {
    const sz = o.size || 28, lh = sz * 1.48;
    L.jendela(ctx, R, judul, { merah: o.merah });
    lines.forEach((ln, i) => {
      if (ln.at != null && l < ln.at) return;
      const by = R.y + 50 + 28 + (i + 0.8) * lh;
      let x = R.x + 26;
      if (ln.cmd != null) {
        const n = ln.dur ? Math.floor(ln.cmd.length * clamp((l - ln.at) / ln.dur)) : ln.cmd.length;
        x += L.t(ctx, "~/vibe-coding-aman-lab", x, by, sz, { mono: true, weight: 700, color: C.promptB });
        x += L.t(ctx, "$ ", x, by, sz, { mono: true, color: C.out });
        L.t(ctx, ln.cmd.slice(0, n), x, by, sz, { mono: true, weight: 600, color: C.cmd, fit: R.x + R.w - x - 24 });
      } else {
        L.t(ctx, ln.s, x, by, sz, { mono: true, weight: ln.wt || 500, color: ln.col || C.out, fit: R.w - 52 });
      }
    });
  };

  // ---------- terminal penuh dari log asli (Kiko.d37data) ----------
  L.RECT = { x: 110, y: 104, w: 1700, h: 716 };
  const BAR = 50;
  L.data = id => (K.d37data || {})[id];

  function warna(s) {
    if (/^\[GAGAL\]|^\[TEMUAN\]|bocor|lolos|tanpa batas|KUNCI_ADMIN|wb_rahasia_contoh_9941|-425000|"total": 1\b/.test(s)) return "#FF8A8A";
    if (/^\[AMAN\]|0 temuan|7\/7 AMAN|bersih:|HTTP 403|HTTP 400|401 Unauthorized|Akses ditolak|Khusus admin|ENABLE ROW LEVEL|X-Content-Type-Options|X-Frame-Options|Content-Security-Policy/.test(s)) return "#5EEAD4";
    if (/^===|^--/.test(s)) return C.cyan;
    if (/^\s*\/\/|^\s*#/.test(s)) return "#8CA3BD";
    return C.out;
  }
  L.warna = warna;

  function promptSegs(m, lanjut) {
    if (lanjut) return [["> ", C.out, 500]];
    return [[m || "~/vibe-coding-aman-lab", C.promptB, 700], ["$ ", C.promptG, 700]];
  }
  function pecah(segs, cols) {
    const out = [[]];
    let n = 0;
    segs.forEach(([s, col, wt]) => {
      let i = 0;
      while (i < s.length) {
        const room = cols - n;
        if (room <= 0) { out.push([]); n = 0; continue; }
        const part = s.slice(i, i + room);
        out[out.length - 1].push([part, col, wt]);
        n += part.length;
        i += part.length;
      }
    });
    return out;
  }
  function lebar(segs) { return segs.reduce((a, s) => a + s[0].length, 0); }
  function cocok(s, pola) { return pola.some(p => p.startsWith("=") ? s === p.slice(1) : s.includes(p)); }

  L.baris = function (d, b, l, o = {}) {
    const rows = [], items = d.items || [], riw = o.riw || d.riw || [], ld = D.lead(b);
    const sorot = o.sorot || d.sorot || [], adaItem = items.some(it => it.cmd != null || it.out != null);
    const hlStart = (t0, s) => {
      let t = Math.max(t0, o.hlAt != null ? o.hlAt : -1);
      if (o.hlMap) Object.keys(o.hlMap).forEach(k => { if (s.includes(k)) t = Math.max(t, o.hlMap[k]); });
      return t;
    };
    riw.forEach(r => {
      if (r.o != null) {
        const on = !adaItem && sorot.length > 0 && cocok(r.o, sorot);
        rows.push({ kind: "out", s: r.o, on, t0: on ? hlStart(ld + 0.3, r.o) : 0 });
      } else {
        rows.push({ kind: "cmd", m: r.p, s: r.s, n: r.s.length, lanjut: r.lanjut, on: false, t0: 0 });
      }
    });
    let last = null, next = null;
    items.forEach(it => {
      if (l < it.at) { if (!next) next = it; return; }
      if (it.cmd != null) {
        const n = Math.floor(it.cmd.length * clamp((l - it.at) / Math.max(0.01, it.dur)));
        rows.push(last = { kind: "cmd", m: it.m || d.mesin, s: it.cmd, n, lanjut: it.lanjut, ketik: n < it.cmd.length, at: it.at, end: it.at + it.dur });
      } else {
        const on = sorot.length > 0 && cocok(it.out, sorot);
        rows.push(last = { kind: "out", s: it.out, at: it.at, on, t0: on ? hlStart(it.at + 0.15, it.out) : 0 });
      }
    });
    const mAkhir = (next && next.m) || (last && last.m) || d.mesin;
    if (!last && !riw.length) rows.push({ kind: "cmd", m: mAkhir, s: "", n: 0, kursor: true });
    else if (last && last.kind === "cmd" && !last.ketik) {
      if (l < last.end + 0.35) last.kursor = true;
      else if ((next && next.out != null) || o.jalan) rows.push({ kind: "blank", kursor: true });
      else if (!next || next.cmd != null) rows.push({ kind: "cmd", m: mAkhir, s: "", n: 0, kursor: true });
    } else if (last && last.kind === "cmd" && last.ketik) last.kursor = true;
    else if (last && last.kind === "out") {
      if (l > last.at + 0.25 && (!next || next.cmd != null) && !o.jalan) rows.push({ kind: "cmd", m: mAkhir, s: "", n: 0, kursor: true });
    } else if (!last) rows.push({ kind: "cmd", m: mAkhir, s: "", n: 0, kursor: !o.jalan });
    return rows;
  };

  L.jendela = function (ctx, R, judul, o = {}) {
    const { x, y, w, h } = R, col = o.hijau ? C.hijau : o.merah ? C.merah : C.cyan;
    ctx.fillStyle = "rgba(0,0,0,0.52)";
    ctx.beginPath(); ctx.roundRect(x + 14, y + 16, w, h, 14); ctx.fill();
    ctx.fillStyle = o.bg || C.term;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
    ctx.fillStyle = C.termBar;
    ctx.beginPath(); ctx.roundRect(x, y, w, BAR, [14, 14, 0, 0]); ctx.fill();
    ctx.strokeStyle = D.hexA(col, 0.72); ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.stroke();
    const nama = o.tag || "LAB LOKAL 127.0.0.1";
    ctx.font = `800 22px ${SANS}`;
    const bw = ctx.measureText(nama).width + 32;
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.roundRect(x + 12, y + 10, bw, 30, 15); ctx.fill();
    L.t(ctx, nama, x + 28, y + 33, 22, { weight: 800, color: "#08121D" });
    L.t(ctx, judul, x + w / 2, y + 33, 22, { mono: true, weight: 600, color: "#C8D8E8", align: "center", fit: w - 2 * bw - 220 });
    [0, 1, 2].forEach(i => {
      const cx = x + w - 30 - i * 40, cy = y + 25;
      ctx.fillStyle = i === 0 ? "#EF4444" : "#334E6B";
      ctx.beginPath(); ctx.arc(cx, cy, 10, 0, TAU); ctx.fill();
    });
  };

  L.terminal = function (ctx, R, mesin, rows, l, tt, o = {}) {
    const sz = o.size || 27, lh = Math.round(sz * 1.42), pad = 24;
    const { x, y, w, h } = R;
    L.jendela(ctx, R, o.judul || `terminal: ${mesin || "~/vibe-coding-aman-lab"}`, { merah: o.merah, hijau: o.hijau, tag: o.tag });
    ctx.font = `500 ${sz}px ${MONO}`;
    const cw = ctx.measureText("M").width, cols = Math.max(20, Math.floor((w - pad * 2) / cw));
    const disp = [];
    let kur = null;
    rows.forEach((r, ri) => {
      let segs;
      if (r.kind === "cmd") segs = promptSegs(r.m, r.lanjut).concat([[r.s.slice(0, r.n), C.cmd, 600]]);
      else if (r.kind === "out") segs = [[r.s, warna(r.s), 500]];
      else segs = [["", C.out, 500]];
      const ps = pecah(segs, cols);
      ps.forEach((p, k) => disp.push({ segs: p, ri, k }));
      if (r.kursor) { const lw = lebar(ps[ps.length - 1]); kur = { di: disp.length - 1, c: lw, ketik: r.ketik }; }
    });
    const maxRows = Math.floor((h - BAR - pad - 14) / lh), total = disp.length, maxTop = Math.max(0, total - maxRows);
    const hlIdx = [];
    disp.forEach((dl, i) => { if (rows[dl.ri].on) hlIdx.push(i); });
    let top = maxTop;
    if (o.atas != null) top = typeof o.atas === "function" ? o.atas(l, total, maxRows, hlIdx) : o.atas;
    else if (o.fokus !== false && hlIdx.length && hlIdx[0] < maxTop && o.selesai != null) {
      const tf = clamp(hlIdx[0] - 1, 0, maxTop), t0 = o.fokusDari != null ? o.fokusDari : o.selesai + 0.5, se = o.se || t0 + 6;
      top = lerp(maxTop, tf, eio((l - t0) / 0.9));
      const lastI = hlIdx[hlIdx.length - 1];
      if (lastI > tf + maxRows - 1) top = lerp(top, clamp(lastI - maxRows + 2, 0, maxTop), eio((l - t0 - 2.4) / Math.max(1.2, se - t0 - 3.4)));
    }
    top = clamp(top, 0, maxTop);
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y + BAR, w, h - BAR - 14); ctx.clip();
    const t0i = Math.floor(top);
    for (let i = t0i; i < Math.min(total, t0i + maxRows + 1); i++) {
      const dl = disp[i], by = y + BAR + pad * 0.6 + (i - top + 1) * lh - lh * 0.3, r = rows[dl.ri];
      if (r.on) {
        const a = clamp((l - r.t0) / 0.4);
        if (a > 0) {
          ctx.save(); ctx.globalAlpha *= a;
          ctx.fillStyle = D.hexA(o.hlCol || C.amber, 0.2);
          ctx.fillRect(x + 8, by - sz * 0.95, w - 16, lh);
          ctx.fillStyle = o.hlCol || C.amber;
          ctx.fillRect(x + 8, by - sz * 0.95, 6, lh);
          ctx.restore();
        }
      }
      let cx = x + pad;
      dl.segs.forEach(([s, col, wt]) => { cx += L.t(ctx, s, cx, by, sz, { mono: true, weight: wt || 500, color: col }); });
      if (kur && kur.di === i && (kur.ketik || Math.sin(tt * 6.5) > -0.25)) {
        ctx.fillStyle = "#E6F1FA";
        ctx.fillRect(x + pad + kur.c * cw + 1, by - sz * 0.82, cw * 0.92, sz * 1.02);
      }
    }
    ctx.restore();
    return { total, maxRows, top, lh, cols };
  };

  // ---------- label "Salin dari" (lapisan atas, y 842..894) ----------
  L.salin = (path, a = 1) => D.post(c => {
    if (!path || path === "-" || a <= 0.01) return;
    c.save();
    c.globalAlpha *= a;
    const s1 = "Salin dari  ", s2 = REPO + path;
    let sz = 26;
    c.font = `500 ${sz}px ${MONO}`;
    while (sz > 17 && c.measureText(s1 + s2).width > 1660) { sz -= 1; c.font = `500 ${sz}px ${MONO}`; }
    const w = c.measureText(s1 + s2).width + 40;
    c.fillStyle = "rgba(8,18,30,0.94)";
    c.beginPath(); c.roundRect(110, 842, w, 52, 10); c.fill();
    c.strokeStyle = C.cyan; c.lineWidth = 2.5; c.stroke();
    const w1 = L.t(c, s1, 130, 877, sz, { mono: true, weight: 700, color: C.cyan });
    L.t(c, s2, 130 + w1, 877, sz, { mono: true, weight: 500, color: C.ink });
    c.restore();
  });

  L.SALIN_BAB = {
    3: "PERINTAH.md#1-menyiapkan-dan-mencoba-versi-rentan",
    4: "PERINTAH.md#2-meretas-empat-celah-dalam-60-detik",
    5: "PERINTAH.md#3-audit-dua-lapis-sebelum-menambal",
    6: "PERINTAH.md#4-melihat-empat-tambalan-di-versi-aman",
    7: "PERINTAH.md#5-menyerang-ulang-versi-yang-sudah-ditambal",
  };

  L.beatLayar = function (ctx, b, l, tt, o = {}) {
    const d = L.data(b.id);
    const merah = o.merah != null ? o.merah : (b.seg === 4 ? 0.5 : 0);
    const hijau = o.hijau != null ? o.hijau : (b.seg === 7 ? 0.6 : 0);
    L.latar(ctx, tt, { merah, hijau, gelap: 0.25 });
    if (!d) return null;
    const R = o.rect || L.RECT, se = D.speechEnd(b);
    const res = L.terminal(ctx, R, d.mesin, L.baris(d, b, l, o), l, tt, Object.assign({ selesai: d.selesai, se, merah: merah > 0, hijau: hijau > 0 }, o));
    let sal = d.salin;
    if (sal == null) {
      const bs = g.__beats || [], i = bs.findIndex(x => x.id === b.id);
      for (let j = i - 1; j >= 0 && bs[j].seg === b.seg; j--) {
        const dj = L.data(bs[j].id);
        if (dj && dj.salin != null) { sal = dj.salin; break; }
      }
    }
    if (sal == null) sal = L.SALIN_BAB[b.seg];
    L.salin(sal, o.salinA == null ? 1 : o.salinA);
    return res;
  };
})(typeof window !== "undefined" ? window : globalThis);
