// Adegan tutorial "Kurir Senja dari nol": gaya senja (ungu tua -> jingga), diagram datar, semua deterministik terhadap t.
// a.kal = detik mulai tiap kalimat narasi, relatif terhadap awal adegan (boleh negatif).
const C = K.C;
Object.assign(C, {bg1: '#171331', bg2: '#2c1d3c', jingga: '#ff8a3d', senja: '#ffb36b', ungu: '#7c5cff', krem: '#ffe9c7', aspal: '#2a2d3a'});
K.bg = (c, t = 0) => {
  const g = c.createLinearGradient(0, 0, 0, K.H); g.addColorStop(0, '#120f28'); g.addColorStop(.62, '#2a1c3d'); g.addColorStop(1, '#4a2638');
  c.fillStyle = g; c.fillRect(0, 0, K.W, K.H);
  const r = c.createRadialGradient(1700, 1180, 40, 1700, 1180, 900); r.addColorStop(0, 'rgba(255,150,70,.32)'); r.addColorStop(1, 'rgba(255,150,70,0)');
  c.fillStyle = r; c.fillRect(0, 0, K.W, K.H);
  c.fillStyle = 'rgba(255,255,255,0.03)'; for (let x = 40; x < K.W; x += 48) for (let y = 40; y < K.H; y += 48) c.fillRect(x, y, 2, 2);
};
// waktu mulai kalimat ke-i (cadangan: 3 dtk per kalimat)
K.ks = (a, i) => (a && a.kal && a.kal.length) ? (a.kal[Math.min(i, a.kal.length - 1)] + (i >= a.kal.length ? 3 : 0)) : i * 3;
K.muncul = (t, a, i, d = .7, geser = 0) => K.out(K.seg(t, K.ks(a, i) + geser, K.ks(a, i) + geser + d));
K.chip = (c, s, x, y, warna, o = {}) => { // label membulat; x = kiri (atau tengah bila o.tengah)
  const size = o.size || 28, w = K.lebar(c, s, size, 800, !!o.mono) + 44, h = size * 1.75;
  const x0 = o.tengah ? x - w / 2 : x; c.save(); c.globalAlpha *= (o.alpha ?? 1);
  K.rrect(c, x0, y - h / 2, w, h, h / 2, o.isi === false ? 'rgba(0,0,0,.25)' : warna, o.isi === false ? warna : null, 3);
  K.text(c, s, x0 + w / 2, y + 1, {size, weight: 800, align: 'center', color: o.isi === false ? warna : '#161226', mono: !!o.mono}); c.restore(); return w;
};
K.kotak = (c, x, y, w, h, judul, warna, p = 1, sub) => { // kartu konsep
  if (p <= 0) return; c.save(); c.globalAlpha *= K.out(p); const dy = (1 - K.out(p)) * 26;
  c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 24; c.shadowOffsetY = 8; K.rrect(c, x, y + dy, w, h, 22, '#221a3a', warna, 3); c.shadowColor = 'transparent';
  if (judul) K.text(c, judul, x + w / 2, y + dy + 48, {size: 38, weight: 800, align: 'center', color: warna});
  if (sub) { const nb = K.lebar(c, sub, 26, 500) > w - 40 ? 2 : 1; K.text(c, sub, x + w / 2, y + dy + h - 40 - (nb - 1) * 34, {size: 26, weight: 500, align: 'center', color: C.redup, maxW: w - 40}); }
  c.restore();
};
K.rumus = (c, s, x, y, p = 1, warna = C.krem, size = 44) => { if (p <= 0) return; c.save(); c.globalAlpha *= K.out(p);
  const w = K.lebar(c, s, size, 700, true) + 70; K.rrect(c, x - w / 2, y - size, w, size * 2, 18, 'rgba(10,8,24,.7)', warna, 3);
  K.text(c, s, x, y + 2, {size, weight: 700, align: 'center', mono: true, color: warna}); c.restore(); };
K.siluet = (c, y0, alpha = 1, seed = 7) => { // siluet ruko di cakrawala
  c.save(); c.globalAlpha *= alpha; c.fillStyle = '#0d0a1c'; let x = 0, s = seed;
  const acak = () => (s = (s * 16807) % 2147483647) / 2147483647;
  c.beginPath(); c.moveTo(0, K.H);
  while (x < K.W) { const w = 60 + acak() * 120, h = 50 + acak() * 150; c.lineTo(x, y0 - h); c.lineTo(x + w, y0 - h); x += w; }
  c.lineTo(K.W, K.H); c.closePath(); c.fill();
  s = seed + 3; c.fillStyle = 'rgba(255,190,110,.55)';
  for (let i = 0; i < 70; i++) { const xx = acak() * K.W, yy = y0 - 20 - acak() * 110; if (acak() < .5) c.fillRect(xx, yy, 10, 14); }
  c.restore();
};
K.motorAtas = (c, x, y, ang, s = 1, warna = '#3b82f6') => { // motor dilihat dari atas, panjang ±1,9 m -> 190*s px
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  K.rrect(c, -95, -14, 190, 28, 12, '#1c2233'); K.rrect(c, -60, -24, 110, 48, 20, warna); K.rrect(c, -95, -10, 34, 20, 8, '#111'); K.rrect(c, 62, -10, 34, 20, 8, '#111');
  K.rrect(c, -92, -30, 44, 60, 8, '#ff8a3d'); c.fillStyle = '#f1f5f9'; c.beginPath(); c.arc(8, 0, 17, 0, 7); c.fill();
  c.strokeStyle = '#cbd5e1'; c.lineWidth = 6; c.beginPath(); c.moveTo(60, -34); c.lineTo(60, 34); c.stroke(); c.restore();
};
K.motorSamping = (c, x, y, s = 1, warna = '#3b82f6') => { // tampak samping sederhana, roda di y
  c.save(); c.translate(x, y); c.scale(s, s); c.lineWidth = 10; c.strokeStyle = '#0b0b12';
  c.beginPath(); c.arc(-70, -32, 32, 0, 7); c.stroke(); c.beginPath(); c.arc(78, -32, 32, 0, 7); c.stroke();
  c.fillStyle = warna; c.beginPath(); c.moveTo(-90, -60); c.quadraticCurveTo(-20, -120, 40, -80); c.lineTo(70, -110); c.lineTo(86, -104); c.lineTo(78, -40); c.lineTo(-40, -44); c.closePath(); c.fill();
  K.rrect(c, -122, -118, 58, 50, 6, '#ff8a3d'); c.fillStyle = '#1f2a48'; c.beginPath(); c.ellipse(-10, -138, 26, 40, -.2, 0, 7); c.fill();
  c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(0, -190, 22, 0, 7); c.fill(); c.restore();
};
// ---------------------------------------------------------------- kartu bab
K.kartuBabK = (c, t, D, a) => {
  K.bg(c); const p1 = K.out(K.seg(t, .1, .7)), p2 = K.out(K.seg(t, .35, 1.1)), p3 = K.out(K.seg(t, .9, 1.7));
  // matahari terbenam + siluet kota
  const sy = 860 + 40 * (1 - p1); const r = c.createRadialGradient(1480, sy, 10, 1480, sy, 420); r.addColorStop(0, 'rgba(255,200,120,.95)'); r.addColorStop(.18, 'rgba(255,150,70,.7)'); r.addColorStop(1, 'rgba(255,120,60,0)');
  c.fillStyle = r; c.fillRect(0, 0, K.W, K.H); K.siluet(c, 990, 1, 11 + (a.no || 0));
  c.save(); c.globalAlpha = p1; K.chip(c, a.bab.toUpperCase(), 160, 300 - 10 * (1 - p1), C.senja, {size: 30}); c.restore();
  c.save(); c.globalAlpha = p2; let y = 420 + 20 * (1 - p2);
  for (const b of a.judul.split('\n')) { K.text(c, b, 160, y, {size: 96, weight: 900, color: C.krem}); y += 112; } c.restore();
  if (a.sub) K.text(c, a.sub, 160, y + 4, {size: 38, weight: 500, color: '#e6d6f5', alpha: p3});
  if (a.no) { // jalur 12 bab
    const x0 = 160, w = 64, g = 14; for (let i = 1; i <= 12; i++) { const x = x0 + (i - 1) * (w + g), q = K.out(K.seg(t, 1 + i * .05, 1.4 + i * .05));
      c.save(); c.globalAlpha = q; K.rrect(c, x, 760, w, 14, 7, i < a.no ? C.senja : i === a.no ? C.jingga : 'rgba(255,255,255,.18)');
      if (i === a.no) K.text(c, String(i), x + w / 2, 806, {size: 28, weight: 900, align: 'center', color: C.jingga}); c.restore(); }
  }
};
// ---------------------------------------------------------------- catatan / Cek kerjaan AI
K.catatanK = (c, t, D, a) => {
  if (a.bg) K.latar(c, a.bg, 0.78); else K.bg(c);
  const ai = a.warna === 'coral', warna = ai ? C.coral : (a.warna || C.senja), p = K.seg(t, 0, .6);
  const n = a.baris.length, h = 240 + n * 110 + (a.url ? 150 : 0), y0 = Math.max(90, (K.H - h) / 2);
  K.panel(c, 180, y0, 1560, h, p, warna);
  c.save(); c.globalAlpha = K.out(p);
  let yy = y0 + 90;
  if (ai) { K.rrect(c, 250, yy - 34, 390, 68, 34, warna); c.lineWidth = 6; c.strokeStyle = '#161226'; c.beginPath(); c.arc(298, yy - 4, 16, 0, 7); c.stroke(); c.beginPath(); c.moveTo(310, yy + 8); c.lineTo(324, yy + 22); c.stroke();
    K.text(c, 'Cek kerjaan AI', 470, yy + 1, {size: 34, weight: 900, align: 'center', color: '#161226'}); yy += 70;
    if (a.judul && a.judul !== 'Cek kerjaan AI') { K.text(c, a.judul, 250, yy + 20, {size: 44, weight: 800, color: C.krem}); yy += 40; }
  } else { K.text(c, a.judul, 250, yy, {size: 50, weight: 800, color: C.krem}); }
  c.restore(); yy += 90;
  // baris muncul satu per satu, mengikuti kalimat bila ada, atau setiap 1,2 dtk
  a.baris.forEach((b, i) => {
    const t0 = a.muncul ? K.ks(a, a.muncul[i]) : .7 + i * 1.1, q = K.out(K.seg(t, t0, t0 + .5)); if (q <= 0) { yy += 110; return; }
    c.save(); c.globalAlpha = q; const x = 250 + 30 * (1 - q);
    const tanda = ai ? (i === 0 ? '✗' : i === n - 1 ? '✓' : '•') : '•', wt = ai ? (i === 0 ? C.coral : i === n - 1 ? C.lime : C.amber) : warna;
    K.text(c, tanda, x, yy, {size: 44, weight: 900, color: wt}); K.text(c, b, x + 60, yy, {size: 40, weight: 600, color: '#f3ecff', maxW: 1380});
    c.restore(); yy += 110;
  });
  if (a.url) { const q = K.out(K.seg(t, 1.4, 1.9)); c.save(); c.globalAlpha = q;
    K.rrect(c, 250, yy - 30, 1420, 150, 18, 'rgba(10,8,24,.75)', C.teal, 3);
    a.url.forEach((u, i) => K.text(c, u, 280, yy + 10 + i * 56, {size: 34, weight: 600, mono: true, color: i ? C.krem : C.teal})); c.restore(); }
};
// ---------------------------------------------------------------- diagram
const DG = {};
DG.peta = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Peta perjalanan: 12 bab', t, C.senja);
  const bab = a.bab || [], t0 = K.ks(a, 1), t1 = Math.max(t0 + 4, K.ks(a, 2) - .5);
  const pos = i => { const r = Math.floor(i / 6), k = i % 6; return [220 + (r ? 5 - k : k) * 296, 330 + r * 330]; };
  c.save(); c.strokeStyle = 'rgba(255,179,107,.35)'; c.lineWidth = 10; c.setLineDash([24, 18]); c.beginPath();
  for (let i = 0; i < 12; i++) { const [x, y] = pos(i); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore();
  bab.forEach((b, i) => { const q = K.out(K.seg(t, t0 + (t1 - t0) * i / 12, t0 + (t1 - t0) * i / 12 + .5)); if (q <= 0) return; const [x, y] = pos(i);
    c.save(); c.globalAlpha = q; c.fillStyle = i === 4 ? C.jingga : C.senja; c.beginPath(); c.arc(x, y, 42 * K.back(q), 0, 7); c.fill();
    K.text(c, String(i + 1), x, y + 2, {size: 38, weight: 900, align: 'center', color: '#161226'});
    K.text(c, b, x, y + 82, {size: 27, weight: 700, align: 'center', color: C.krem, maxW: 270}); c.restore(); });
  const q = K.muncul(t, a, 2); if (q > 0) { c.save(); c.globalAlpha = q; K.chip(c, '⏱  Cap waktu tiap bab ada di deskripsi', K.W / 2, 990, C.teal, {tengah: true, size: 32}); c.restore(); }
};
DG.github = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Kode setiap bab ada di GitHub', t, C.senja);
  const p0 = K.out(K.seg(t, .3, 1)); c.save(); c.globalAlpha = p0;
  K.rrect(c, 130, 200, 760, 760, 22, '#1a1430', C.garis, 2);
  K.text(c, 'bahan-tutorial/', 170, 250, {size: 30, weight: 700, mono: true, color: C.redup});
  K.text(c, '  kurir-senja-dari-nol/', 170, 296, {size: 30, weight: 700, mono: true, color: C.krem});
  const isi = ['bab-01', 'bab-02', 'bab-03', 'bab-04', 'bab-05', '…', 'bab-11', 'bab-12', 'aset-kurir-senja.zip'];
  const sorot = K.muncul(t, a, 2);
  isi.forEach((f, i) => { const y = 350 + i * 64, q = K.out(K.seg(t, .6 + i * .12, 1 + i * .12));
    c.save(); c.globalAlpha *= q; if (f === 'bab-05' && sorot > 0) K.rrect(c, 180, y - 26, 660, 52, 10, `rgba(255,138,61,${.25 * sorot})`, C.jingga, 2 * sorot);
    K.text(c, (f.endsWith('.zip') ? '    📦 ' : f === '…' ? '      ' : '    📁 ') + f, 170, y, {size: 30, weight: 600, mono: true, color: f.endsWith('.zip') ? C.teal : C.krem}); c.restore(); });
  c.restore();
  // layar editor kecil dengan label pojok kiri bawah
  const q = K.muncul(t, a, 1); if (q > 0) { c.save(); c.globalAlpha = q;
    K.rrect(c, 980, 220, 820, 500, 18, '#1e1e2a', '#3a3a50', 3); for (let i = 0; i < 9; i++) K.rrect(c, 1030, 270 + i * 40, 200 + ((i * 137) % 400), 16, 8, i % 3 ? 'rgba(200,200,255,.18)' : 'rgba(255,179,107,.35)');
    K.rrect(c, 1000, 620, 560, 80, 14, 'rgba(14,20,36,.95)', C.amber, 3);
    K.text(c, 'main.js   Salin dari:', 1024, 645, {size: 22, weight: 800, color: C.amber}); K.text(c, 'github.com/…/kurir-senja-dari-nol/bab-05/src/main.js', 1024, 678, {size: 18, weight: 600, mono: true, color: '#fff'});
    K.arrow(c, 1300, 820, 1240, 720, C.amber, 6, K.out(K.seg(t, K.ks(a, 1) + .5, K.ks(a, 1) + 1.2)));
    K.text(c, 'selalu di pojok kiri bawah', 1310, 850, {size: 30, weight: 700, color: C.amber}); c.restore(); }
  if (sorot > 0) { c.save(); c.globalAlpha = sorot; K.chip(c, 'Tertinggal? Salin folder bab, lalu lanjutkan', 1390, 960, C.jingga, {tengah: true, size: 30}); c.restore(); }
};
DG.tigaSerangkai = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Tiga hal di setiap game 3D', t, C.senja);
  const X = [170, 760, 1350], W = 420, Y = 260, H = 540, warna = [C.teal, C.senja, C.sky], nama = ['scene', 'camera', 'renderer'], sub = ['panggung tempat semua benda', 'dari mana panggung dilihat', 'menggambar ke layar'];
  for (let i = 0; i < 3; i++) {
    const q = K.muncul(t, a, i + 2, .7, -.3) || (t > K.ks(a, 1) + .3 * i ? K.out(K.seg(t, K.ks(a, 1) + .3 * i, K.ks(a, 1) + .3 * i + .6)) * .5 : 0);
    const qq = Math.max(q, K.muncul(t, a, i + 2)); if (qq <= 0) continue;
    K.kotak(c, X[i], Y, W, H, nama[i], warna[i], qq, sub[i]); c.save(); c.globalAlpha *= K.out(qq); const cx = X[i] + W / 2, cy = Y + 230;
    if (i === 0) { K.rrect(c, cx - 150, cy + 50, 300, 24, 6, '#3a2f5a'); c.fillStyle = C.jingga; c.fillRect(cx - 100, cy - 30, 70, 80); c.fillStyle = C.teal; c.beginPath(); c.arc(cx + 50, cy + 10, 40, 0, 7); c.fill(); c.fillStyle = '#ffd27a'; c.beginPath(); c.arc(cx + 110, cy - 90, 22, 0, 7); c.fill(); }
    if (i === 1) { K.rrect(c, cx - 110, cy - 50, 150, 100, 16, C.senja); c.fillStyle = '#221a3a'; c.beginPath(); c.arc(cx - 35, cy, 32, 0, 7); c.fill(); c.fillStyle = C.senja; c.beginPath(); c.moveTo(cx + 40, cy - 20); c.lineTo(cx + 130, cy - 70); c.lineTo(cx + 130, cy + 70); c.lineTo(cx + 40, cy + 20); c.fill(); }
    if (i === 2) { K.rrect(c, cx - 140, cy - 90, 280, 180, 12, '#0d0a1c', C.sky, 4); for (let k = 0; k < 6; k++) for (let j = 0; j < 4; j++) { c.fillStyle = `hsl(${20 + (k * 9 + j * 13 + Math.floor(t * 4) * 7) % 50},90%,${50 + ((k + j) % 3) * 8}%)`; c.fillRect(cx - 120 + k * 40, cy - 70 + j * 36, 34, 30); } }
    c.restore();
    if (i < 2) K.arrow(c, X[i] + W + 14, Y + H / 2, X[i + 1] - 14, Y + H / 2, C.krem, 6, K.muncul(t, a, i + 3, .6));
  }
  const q = K.muncul(t, a, 4, .6, 1.2); if (q > 0) { const f = Math.floor(t * 60) % 1000; c.save(); c.globalAlpha = q; K.chip(c, `loop: ±60 kali per detik · frame ${f}`, K.W / 2, 880, C.sky, {tengah: true, size: 32}); c.restore(); }
};
DG.pmrem = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Memotret langit untuk pantulan', t, C.senja, 'PMREMGenerator → environment map');
  const cx = 520, cy = 820; const g = c.createLinearGradient(0, cy - 420, 0, cy); g.addColorStop(0, '#5a6fb3'); g.addColorStop(.7, '#f0a070'); g.addColorStop(1, '#ffcf8a');
  c.save(); c.beginPath(); c.arc(cx, cy, 400, Math.PI, 0); c.closePath(); c.fillStyle = g; c.fill(); c.restore();
  const sa = 6 * Math.PI / 180, sx = cx - 380 * Math.cos(sa), sy = cy - 380 * Math.sin(sa); c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(sx, sy, 26, 0, 7); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx - 430, cy); c.lineTo(cx + 430, cy); c.stroke();
  const q2 = K.muncul(t, a, 2); if (q2 > 0) { c.save(); c.globalAlpha = q2; c.strokeStyle = C.amber; c.lineWidth = 4; c.beginPath(); c.arc(cx, cy, 300, Math.PI, Math.PI + sa * 3); c.stroke(); K.chip(c, 'matahari 6°', sx - 20, sy - 470, C.amber, {size: 28}); K.arrow(c, sx + 60, sy - 440, sx + 6, sy - 40, C.amber, 4, 1, 14); c.restore(); }
  // kilatan kamera -> peta lingkungan -> bola logam
  const q1 = K.muncul(t, a, 1); if (q1 > 0) { c.save(); c.globalAlpha = q1;
    const fl = Math.max(0, 1 - Math.abs(t - K.ks(a, 1) - .9) * 3); if (fl > 0) { c.fillStyle = `rgba(255,255,255,${.5 * fl})`; c.fillRect(0, 0, K.W, K.H); }
    K.arrow(c, 960, 620, 1130, 620, C.krem, 6, q1);
    const ex = 1160, ey = 520; const g2 = c.createLinearGradient(0, ey, 0, ey + 200); g2.addColorStop(0, '#5a6fb3'); g2.addColorStop(.6, '#f0a070'); g2.addColorStop(1, '#3a2a30');
    K.rrect(c, ex, ey, 300, 200, 10, g2, C.krem, 3); K.text(c, 'environment map', ex + 150, ey + 240, {size: 26, weight: 700, align: 'center', color: C.krem});
    K.arrow(c, ex + 320, 620, ex + 420, 620, C.krem, 6, K.out(K.seg(t, K.ks(a, 1) + .8, K.ks(a, 1) + 1.4)));
    const bx = 1680, by = 620, rg = c.createRadialGradient(bx - 30, by - 40, 10, bx, by, 100); rg.addColorStop(0, '#ffffff'); rg.addColorStop(.3, '#f0b080'); rg.addColorStop(.7, '#6070a8'); rg.addColorStop(1, '#2a2040');
    c.fillStyle = rg; c.beginPath(); c.arc(bx, by, 100, 0, 7); c.fill(); K.text(c, 'logam memantulkan langit', bx, by + 150, {size: 26, weight: 700, align: 'center', color: C.krem}); c.restore(); }
  if (q2 > 0) { c.save(); c.globalAlpha = q2; K.chip(c, 'berat → cukup sekali di awal', 1420, 930, C.jingga, {tengah: true, size: 32}); c.restore(); }
};
DG.petaKota = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Kota Senja: 4 × 4 blok', t, C.senja);
  const x0 = 640, y0 = 250, L = 720, s = L / 4, rw = 20;
  const JX = ['Melati', 'Kenanga', 'Cempaka', 'Anggrek', 'Dahlia'], JZ = ['Mawar', 'Teratai', 'Kamboja', 'Asoka', 'Seruni'];
  c.fillStyle = C.aspal; c.fillRect(x0 - rw, y0 - rw, L + rw * 2, L + rw * 2);
  const qb = K.muncul(t, a, 3, 2.5);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const bx = x0 + i * s + rw, by = y0 + j * s + rw, bw = s - rw * 2; K.rrect(c, bx, by, bw, bw, 6, '#4b4560');
    let k = 0; for (let e = 0; e < 4; e++) for (let m = 0; m < 5; m++) { const q = K.clamp(qb * 22 - ((i * 4 + j) * .9 + k * .05)); k++; if (q <= 0) continue;
      const hue = ((i * 7 + j * 3 + k * 5) % 5); c.fillStyle = ['#e8a76a', '#d98b5f', '#f2c58a', '#c97b63', '#e0b89a'][hue]; c.globalAlpha = q;
      const d = 22, u = 6 + m * ((bw - 12 - d) / 4); if (e === 0) c.fillRect(bx + u, by + 6, d, d); if (e === 1) c.fillRect(bx + u, by + bw - 6 - d, d, d); if (e === 2) c.fillRect(bx + 6, by + u, d, d); if (e === 3) c.fillRect(bx + bw - 6 - d, by + u, d, d); c.globalAlpha = 1; } }
  const qn = K.muncul(t, a, 1); c.save(); c.globalAlpha = qn;
  JZ.forEach((n, i) => K.text(c, 'Jl. ' + n, x0 + i * s, y0 - 50, {size: 22, weight: 700, align: 'center', color: C.senja}));
  JX.forEach((n, i) => K.text(c, 'Jl. ' + n, x0 - 40, y0 + i * s, {size: 22, weight: 700, align: 'right', color: C.senja})); c.restore();
  const q3 = K.muncul(t, a, 3); if (q3 > 0) { c.save(); c.globalAlpha = q3; K.chip(c, 'aturan + angka acak → kota', 1640, 560, C.jingga, {tengah: true, size: 30}); c.restore(); }
  const q2 = K.muncul(t, a, 2); if (q2 > 0 && q3 <= .5) { c.save(); c.globalAlpha = q2 * (1 - q3 * 2); K.text(c, '✋ satu per satu? tidak', 1640, 560, {size: 32, weight: 800, align: 'center', color: C.coral}); c.restore(); }
};
DG.seed = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Angka acak yang bisa diulang', t, C.senja, 'seed sama → deret angka sama');
  const baris = (y, label, warna, deret, q, coret) => { if (q <= 0) return; c.save(); c.globalAlpha = q;
    K.text(c, label, 170, y, {size: 34, weight: 800, mono: true, color: warna});
    deret.forEach((v, i) => { const qq = K.clamp(q * 8 - i); c.globalAlpha = q * qq; K.rrect(c, 640 + i * 150, y - 36, 130, 72, 14, 'rgba(255,255,255,.06)', warna, 2); K.text(c, v, 705 + i * 150, y + 1, {size: 32, weight: 700, mono: true, align: 'center', color: C.krem}); });
    c.restore(); };
  const qa = K.muncul(t, a, 0, .8, -.2) || K.out(K.seg(t, .2, 1));
  K.text(c, 'Math.random()', 170, 270, {size: 40, weight: 900, mono: true, color: C.coral, alpha: qa});
  baris(360, 'muat ke-1', C.coral, ['0.82', '0.13', '0.57', '0.94', '0.31', '0.66', '0.08'], qa);
  baris(460, 'muat ke-2', C.coral, ['0.27', '0.71', '0.05', '0.48', '0.90', '0.12', '0.63'], K.out(K.seg(t, (K.ks(a, 0) > 0 ? K.ks(a, 0) : 0) + 1.2, (K.ks(a, 0) > 0 ? K.ks(a, 0) : 0) + 2)));
  const qs = K.muncul(t, a, 1);
  K.text(c, 'acak(2026)', 170, 630, {size: 40, weight: 900, mono: true, color: C.teal, alpha: qs});
  baris(720, 'muat ke-1', C.teal, ['0.41', '0.77', '0.19', '0.62', '0.05', '0.88', '0.34'], qs);
  baris(820, 'muat ke-2', C.teal, ['0.41', '0.77', '0.19', '0.62', '0.05', '0.88', '0.34'], K.out(K.seg(t, K.ks(a, 1) + 1.2, K.ks(a, 1) + 2)));
  const q2 = K.muncul(t, a, 2); if (q2 > 0) { c.save(); c.globalAlpha = q2; K.chip(c, '= kota yang sama, di laptopmu dan laptopku', K.W / 2, 950, C.teal, {tengah: true, size: 32}); c.restore(); }
};
DG.blok = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'petakBlok: bangunan di empat tepi', t, C.senja);
  const x0 = 560, y0 = 290, W = 800, H = 600, d = 120;
  c.fillStyle = C.aspal; c.fillRect(x0 - 60, y0 - 60, W + 120, H + 120); K.rrect(c, x0, y0, W, H, 8, '#4b4560');
  const q1 = K.muncul(t, a, 1, 2.5, -.2) || K.out(K.seg(t, K.ks(a, 0) + .5, K.ks(a, 0) + 3));
  const bw = (W - 40) / 6, bh = (H - 2 * d - 40) / 3; let k = 0;
  const kotak = (x, y, w, h, ax, ay) => { const q = K.clamp(q1 * 18 - k++); if (q <= 0) return; c.save(); c.globalAlpha = q; K.rrect(c, x + 3, y + 3, w - 6, h - 6, 6, '#e8a76a', '#ffd7a8', 2);
    if (K.muncul(t, a, 2) > 0) { c.globalAlpha = q * K.muncul(t, a, 2); K.arrow(c, x + w / 2, y + h / 2, x + w / 2 + ax * 46, y + h / 2 + ay * 46, '#161226', 5, 1, 14); } c.restore(); };
  for (let i = 0; i < 6; i++) kotak(x0 + 20 + i * bw, y0 + 10, bw, d, 0, -1);
  for (let i = 0; i < 6; i++) kotak(x0 + 20 + i * bw, y0 + H - d - 10, bw, d, 0, 1);
  for (let i = 0; i < 3; i++) kotak(x0 + 10, y0 + d + 20 + i * bh, d, bh, -1, 0);
  for (let i = 0; i < 3; i++) kotak(x0 + W - d - 10, y0 + d + 20 + i * bh, d, bh, 1, 0);
  if (q1 > .5) { c.save(); c.globalAlpha = K.clamp(q1 * 2 - 1); K.text(c, '6 bangunan × 9 m', x0 + W / 2, y0 + H + 95, {size: 28, weight: 800, align: 'center', color: C.senja}); K.text(c, '3', x0 - 90, y0 + H / 2, {size: 34, weight: 800, align: 'center', color: C.senja}); K.text(c, '3', x0 + W + 90, y0 + H / 2, {size: 34, weight: 800, align: 'center', color: C.senja}); c.restore(); }
  const q2 = K.muncul(t, a, 2); if (q2 > 0) { c.save(); c.globalAlpha = q2; K.chip(c, 'arah hadap + nama jalan', 1640, 330, C.teal, {tengah: true, size: 28}); c.restore(); }
  const q3 = K.muncul(t, a, 3); if (q3 > 0) { c.save(); c.globalAlpha = q3; const ix = x0 + d + 30, iy = y0 + d + 30, iw = W - 2 * d - 60, ih = H - 2 * d - 60;
    K.rrect(c, ix, iy, iw, ih, 8, 'rgba(255,107,107,.18)', C.coral, 4); c.save(); c.beginPath(); c.rect(ix, iy, iw, ih); c.clip(); c.strokeStyle = 'rgba(255,107,107,.45)'; c.lineWidth = 4;
    for (let x = ix - ih; x < ix + iw; x += 30) { c.beginPath(); c.moveTo(x, iy + ih); c.lineTo(x + ih, iy); c.stroke(); } c.restore();
    K.text(c, 'dinding', ix + iw / 2, iy + ih / 2, {size: 40, weight: 900, align: 'center', color: C.coral}); c.restore(); }
};
DG.instanced = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Draw call: 400 lawan 1', t, C.senja, 'InstancedMesh');
  const gpu = (x, y, lbl) => { K.rrect(c, x, y, 200, 140, 18, '#221a3a', C.sky, 4); K.text(c, lbl, x + 100, y + 70, {size: 34, weight: 900, align: 'center', color: C.sky}); };
  const q0 = K.muncul(t, a, 0, .8, -.2) || K.out(K.seg(t, .2, 1));
  c.save(); c.globalAlpha = q0; for (let i = 0; i < 400; i++) { const x = 120 + (i % 20) * 26, y = 280 + Math.floor(i / 20) * 28; c.fillStyle = ['#e8a76a', '#d98b5f', '#f2c58a'][i % 3]; c.fillRect(x, y, 20, 20); } c.restore();
  const q1 = K.muncul(t, a, 1); if (q1 > 0) { gpu(780, 470, 'GPU');
    const n = Math.floor(K.clamp((t - K.ks(a, 1)) / 4) * 400); for (let i = 0; i < 14; i++) { const f = ((t * 1.6 + i / 14) % 1); c.fillStyle = C.coral; c.beginPath(); c.arc(650 + f * 120, 300 + i * 40, 7, 0, 7); c.fill(); }
    K.text(c, `${n} draw call / frame`, 880, 700, {size: 32, weight: 800, align: 'center', color: C.coral}); }
  const q2 = K.muncul(t, a, 2); if (q2 > 0) { c.save(); c.globalAlpha = q2; K.rrect(c, 1120, 260, 300, 600, 18, 'rgba(255,255,255,.04)', C.teal, 3);
    for (let i = 0; i < 60; i++) { c.fillStyle = ['#e8a76a', '#d98b5f', '#f2c58a'][i % 3]; c.fillRect(1150 + (i % 6) * 42, 290 + Math.floor(i / 6) * 42, 30, 30); }
    K.text(c, 'InstancedMesh', 1270, 900, {size: 32, weight: 800, align: 'center', color: C.teal}); K.arrow(c, 1440, 560, 1560, 560, C.teal, 8, q2); gpu(1580, 490, 'GPU');
    K.text(c, '1 draw call', 1680, 680, {size: 34, weight: 900, align: 'center', color: C.teal}); c.restore(); }
  const q3 = K.muncul(t, a, 3); if (q3 > 0) { c.save(); c.globalAlpha = q3; ['posisi', 'ukuran', 'warna'].forEach((s, i) => K.chip(c, s, 1150 + i * 175, 980, C.senja, {size: 28})); c.restore(); }
};
DG.sepeda = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Bicycle model', t, C.senja, 'dua roda, setiap roda menghasilkan gaya');
  const q1 = K.muncul(t, a, 1, .7, -.2) || K.out(K.seg(t, .2, 1));
  c.save(); c.globalAlpha = q1; K.rrect(c, 130, 240, 760, 640, 22, 'rgba(255,255,255,.03)', C.coral, 2);
  K.text(c, 'posisi += kecepatan', 510, 300, {size: 36, weight: 800, mono: true, align: 'center', color: C.coral});
  const es = c.createLinearGradient(0, 600, 0, 820); es.addColorStop(0, '#bfe6ff'); es.addColorStop(1, '#7fb6e0'); K.rrect(c, 170, 640, 680, 180, 14, es);
  const xx = 220 + ((t * 120) % 560); K.rrect(c, xx, 600, 120, 60, 12, C.coral); c.fillStyle = '#111'; c.beginPath(); c.arc(xx + 26, 664, 14, 0, 7); c.arc(xx + 94, 664, 14, 0, 7); c.fill();
  K.text(c, '“meluncur di atas es”', 510, 520, {size: 32, weight: 600, align: 'center', color: C.redup, alpha: K.muncul(t, a, 2)}); c.restore();
  const q3 = K.muncul(t, a, 3); if (q3 > 0) { c.save(); c.globalAlpha = q3; K.rrect(c, 1030, 240, 760, 640, 22, 'rgba(255,255,255,.03)', C.teal, 2);
    const cx = 1410, cy = 600, dl = 0.35 * Math.sin(t * 1.2);
    c.strokeStyle = '#94a3b8'; c.lineWidth = 10; c.beginPath(); c.moveTo(cx - 200, cy); c.lineTo(cx + 200, cy); c.stroke();
    K.rrect(c, cx - 250, cy - 22, 100, 44, 12, '#0b0b12'); c.save(); c.translate(cx + 200, cy); c.rotate(dl); K.rrect(c, -50, -22, 100, 44, 12, '#0b0b12'); c.restore();
    K.arrow(c, cx - 200, cy, cx - 200, cy - 150, C.teal, 7, q3); K.arrow(c, cx + 200, cy, cx + 200 - 150 * Math.sin(dl), cy - 150 * Math.cos(dl), C.teal, 7, q3);
    K.arrow(c, cx - 200, cy + 60, cx - 60, cy + 60, C.amber, 7, q3); K.text(c, 'gaya dorong', cx - 130, cy + 100, {size: 26, weight: 700, align: 'center', color: C.amber});
    K.text(c, 'gaya samping', cx, cy - 190, {size: 28, weight: 700, align: 'center', color: C.teal}); K.text(c, 'δ setir', cx + 280, cy + 10, {size: 30, weight: 800, color: C.senja}); c.restore(); }
};
DG.gesek = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Lingkaran gesek (friction circle)', t, C.senja);
  const cx = 620, cy = 590, R = 300;
  c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx - 380, cy); c.lineTo(cx + 380, cy); c.moveTo(cx, cy - 380); c.lineTo(cx, cy + 380); c.stroke();
  K.text(c, 'gas', cx, cy - 410, {size: 28, weight: 800, align: 'center', color: C.redup}); K.text(c, 'rem', cx, cy + 412, {size: 28, weight: 800, align: 'center', color: C.redup}); K.text(c, 'belok', cx + 420, cy, {size: 28, weight: 800, color: C.redup});
  const q0 = K.muncul(t, a, 0, 1, -.2) || K.out(K.seg(t, .2, 1));
  c.save(); c.globalAlpha = q0; c.strokeStyle = C.teal; c.lineWidth = 7; c.beginPath(); c.arc(cx, cy, R * q0, 0, 7); c.stroke(); c.restore();
  K.rumus(c, 'batas = μ × beban', 1500, 330, q0, C.teal);
  const q3 = K.muncul(t, a, 3), q4 = K.muncul(t, a, 4);
  if (K.muncul(t, a, 1) > 0) { const tt = t - K.ks(a, 1); let fx, fy;
    if (q3 <= 0) { const ang = -Math.PI / 2 + Math.PI * .9 * (.5 + .5 * Math.sin(tt * .9)); fx = Math.cos(ang) * R * .85; fy = Math.sin(ang) * R * .85; }
    else { fx = R * 1.0; fy = R * .9; }
    const L = Math.hypot(fx, fy), ok = L <= R, kx = ok ? fx : fx * R / L, ky = ok ? fy : fy * R / L;
    if (!ok) { c.save(); c.setLineDash([14, 10]); K.arrow(c, cx, cy, cx + fx, cy + fy, C.coral, 6); c.restore(); K.text(c, 'diminta', cx + fx + 20, cy + fy + 30, {size: 26, weight: 700, color: C.coral}); }
    if (!ok && q4 > 0) K.arrow(c, cx, cy, cx + kx, cy + ky, C.amber, 9, 1); else if (ok) K.arrow(c, cx, cy, cx + kx, cy + ky, C.amber, 9, 1);
    if (q3 > 0) { c.save(); c.globalAlpha = q3; K.text(c, 'rem keras + belok', 1500, 520, {size: 36, weight: 800, align: 'center', color: C.coral}); K.text(c, '→ gaya belok ikut berkurang', 1500, 580, {size: 32, weight: 600, align: 'center', color: C.krem}); c.restore(); }
  }
  const q2 = K.muncul(t, a, 2); if (q2 > 0) { c.save(); c.globalAlpha = q2; K.text(c, 'rem dan belok berbagi batas yang sama', 1500, 430, {size: 30, weight: 600, align: 'center', color: C.krem}); c.restore(); }
  if (q4 > 0) { c.save(); c.globalAlpha = q4; K.chip(c, 'lingkaranGesek(): potong ke tepi lingkaran', 1500, 720, C.amber, {tengah: true, size: 28, mono: false}); c.restore(); }
};
DG.slip = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Sudut slip', t, C.senja);
  const cx = 560, cy = 600, al = .22;
  const q0 = K.muncul(t, a, 0, .8, -.2) || K.out(K.seg(t, .2, 1));
  c.save(); c.globalAlpha = q0; c.translate(cx, cy); c.rotate(-al); K.rrect(c, -150, -45, 300, 90, 30, '#0b0b12', '#475569', 4); c.restore();
  K.arrow(c, cx, cy, cx + 300 * q0, cy, C.sky, 7); K.text(c, 'arah gerak', cx + 320, cy + 10, {size: 28, weight: 700, color: C.sky, alpha: q0});
  c.save(); c.globalAlpha = q0; c.setLineDash([12, 10]); c.strokeStyle = C.krem; c.lineWidth = 4; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + 300 * Math.cos(al), cy - 300 * Math.sin(al)); c.stroke(); c.restore();
  K.text(c, 'arah ban', cx + 290, cy - 110, {size: 28, weight: 700, color: C.krem, alpha: q0});
  const q1 = K.muncul(t, a, 1); if (q1 > 0) { c.save(); c.globalAlpha = q1; c.strokeStyle = C.amber; c.lineWidth = 6; c.beginPath(); c.arc(cx, cy, 200, -al, 0); c.stroke(); K.text(c, 'α', cx + 225, cy - 24, {size: 44, weight: 900, color: C.amber}); c.restore(); }
  if (q0 > 0) K.arrow(c, cx, cy, cx - 230 * Math.sin(al) * q0 * 0 + 0, cy - 230 * q0, C.teal, 8, q0 > .99 ? 1 : q0); K.text(c, 'gaya samping', cx + 20, cy - 260, {size: 28, weight: 700, color: C.teal, alpha: q0});
  // grafik gaya vs sudut
  const gx = 1100, gy = 820, gw = 640, gh = 420, q2 = K.muncul(t, a, 2);
  if (q2 > 0) { c.save(); c.globalAlpha = q2; c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(gx, gy - gh); c.lineTo(gx, gy); c.lineTo(gx + gw, gy); c.stroke();
    K.text(c, 'α', gx + gw + 20, gy, {size: 32, weight: 800, color: C.amber}); K.text(c, 'gaya', gx, gy - gh - 30, {size: 28, weight: 800, align: 'center', color: C.teal});
    const cap = gy - 300; c.strokeStyle = C.coral; c.setLineDash([12, 10]); c.beginPath(); c.moveTo(gx, cap); c.lineTo(gx + gw, cap); c.stroke(); c.setLineDash([]); K.text(c, 'batas lingkaran gesek', gx + gw - 10, cap - 30, {size: 24, weight: 700, align: 'right', color: C.coral});
    K.path(c, [[gx, gy], [gx + 240, cap], [gx + gw, cap]], C.teal, 7, K.clamp(q2 * 1.2), false);
    K.text(c, 'sebanding α × beban', gx + 60, gy - 120, {size: 26, weight: 700, color: C.teal}); c.restore(); }
};
DG.langkahTetap = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Langkah fisika tetap: 120 per detik', t, C.senja);
  const x0 = 260, L = 1500, row = (y, n, warna, lbl, q) => { if (q <= 0) return; c.save(); c.globalAlpha = q; K.text(c, lbl, x0 - 30, y, {size: 30, weight: 800, align: 'right', color: warna});
    c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + L, y); c.stroke();
    for (let i = 0; i <= n; i++) { const x = x0 + L * i / n; K.rrect(c, x - 4, y - 26, 8, 52, 4, warna); } c.restore(); };
  const q2 = K.muncul(t, a, 2, .8, -.4) || K.out(K.seg(t, .2, 1)) * .0;
  row(330, 6, C.sky, 'laptop 60 FPS', Math.max(q2, K.muncul(t, a, 1)));
  row(500, 12, C.violet, 'HP 120 FPS', Math.max(q2, K.muncul(t, a, 1, .7, .4)));
  const q3 = K.muncul(t, a, 3); if (q3 > 0) { c.save(); c.globalAlpha = q3; K.text(c, 'fisika per frame → motor di HP 2× lebih cepat ✗', K.W / 2, 610, {size: 34, weight: 800, align: 'center', color: C.coral}); c.restore(); }
  const q4 = K.muncul(t, a, 4); if (q4 > 0) { row(760, 12, C.teal, 'fisika 1/120 s', q4);
    c.save(); c.globalAlpha = q4; const tt = (t - K.ks(a, 4)) % 3 / 3; const xx = x0 + L * tt; c.fillStyle = C.amber; c.beginPath(); c.arc(xx, 760, 16, 0, 7); c.fill();
    K.rrect(c, 760, 860, 400, 140, 18, 'rgba(10,8,24,.7)', C.amber, 3); const isi = (tt * 12) % 1; K.rrect(c, 790, 950 - 70 * isi, 340, 70 * isi, 8, 'rgba(255,176,32,.6)');
    K.text(c, 'tabungan waktu', 960, 890, {size: 26, weight: 800, align: 'center', color: C.amber}); K.text(c, '≥ 1/120 s → satu langkah fisika', 1520, 930, {size: 28, weight: 700, align: 'center', color: C.krem}); c.restore(); }
};
DG.gltf = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Dari Blender ke browser', t, C.senja, 'format glTF');
  const st = [['Blender', 'film Paket Terakhir', C.jingga], ['motor.glb', 'glTF biner', C.senja], ['GLTFLoader', 'Three.js', C.teal], ['scene', 'di browser', C.sky]];
  st.forEach(([j, s, w], i) => { const q = K.out(K.seg(t, K.ks(a, 2) + i * .6, K.ks(a, 2) + i * .6 + .6)) || (i === 0 ? K.muncul(t, a, 1) : 0); const x = 120 + i * 440;
    K.kotak(c, x, 380, 360, 300, j, w, q, s); if (q > 0 && i < 3) K.arrow(c, x + 372, 530, x + 428, 530, C.krem, 6, q); });
  const q = K.muncul(t, a, 1); if (q > 0) { c.save(); c.globalAlpha = q; K.motorSamping(c, 300, 950, .9); K.text(c, 'Mas Adit · motor bebek biru · helm putih', 1100, 860, {size: 32, weight: 700, align: 'center', color: C.krem}); c.restore(); }
};
DG.kamera = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Kamera pengejar', t, C.senja);
  const gy = 820; c.fillStyle = C.aspal; c.fillRect(0, gy, K.W, 60); K.motorSamping(c, 1300, gy, 1.1);
  const v = K.clamp(.5 + .5 * Math.sin((t - K.ks(a, 1)) * .8)); const q1 = K.muncul(t, a, 1);
  const tx = 1300 - 380 - 260 * v, ty = gy - 220 - 120 * v; const lag = K.muncul(t, a, 2) > 0 ? .9 : 0;
  const v2 = K.clamp(.5 + .5 * Math.sin((t - K.ks(a, 1) - lag) * .8)), kx = 1300 - 380 - 260 * v2, ky = gy - 220 - 120 * v2;
  if (q1 > 0) { c.save(); c.globalAlpha = q1; c.setLineDash([10, 10]); c.strokeStyle = 'rgba(255,179,107,.6)'; c.lineWidth = 3; c.beginPath(); c.arc(tx, ty, 26, 0, 7); c.stroke(); c.restore();
    const fov = (30 + 16 * v2) * Math.PI / 180, ang = Math.atan2(gy - 130 - ky, 1300 - kx); c.save(); c.globalAlpha = q1 * .35; c.fillStyle = C.senja; c.beginPath(); c.moveTo(kx, ky); c.lineTo(kx + 620 * Math.cos(ang - fov / 2), ky + 620 * Math.sin(ang - fov / 2)); c.lineTo(kx + 620 * Math.cos(ang + fov / 2), ky + 620 * Math.sin(ang + fov / 2)); c.fill(); c.restore();
    c.save(); c.globalAlpha = q1; K.rrect(c, kx - 44, ky - 30, 70, 60, 10, C.senja); c.fillStyle = C.senja; c.beginPath(); c.moveTo(kx + 26, ky - 14); c.lineTo(kx + 60, ky - 30); c.lineTo(kx + 60, ky + 30); c.lineTo(kx + 26, ky + 14); c.fill();
    K.text(c, `kecepatan ${Math.round(v * 80)} km/j`, 1300, 400, {size: 32, weight: 800, align: 'center', color: C.krem}); c.restore(); }
  K.rumus(c, 'k = 1 − e^(−5·dt)', 520, 300, K.muncul(t, a, 3), C.teal);
  const q4 = K.muncul(t, a, 4); if (q4 > 0) { c.save(); c.globalAlpha = q4; K.chip(c, 'ngebut → sudut pandang melebar', 520, 420, C.senja, {tengah: true, size: 28}); c.restore(); }
};
DG.pegas = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Suspensi: pegas + peredam', t, C.senja);
  const gx = 520, gy = 860, tt = t - K.ks(a, 1); const bump = Math.max(0, Math.sin(K.clamp(((tt % 4) - .5) / .6) * Math.PI)) * 60;
  const body = gx, yb = 520 - bump * .7 * (1 - Math.exp(-Math.max(0, (tt % 4) - .5) * 2)) - 0;
  const roda = gy - 80 - bump; const q0 = K.muncul(t, a, 0, .8, -.2) || K.out(K.seg(t, .2, 1));
  c.save(); c.globalAlpha = q0; c.fillStyle = C.aspal; c.fillRect(160, gy, 720, 30); c.fillStyle = '#facc15'; c.beginPath(); c.ellipse(gx, gy, 110, bump, 0, Math.PI, 0); c.fill();
  c.strokeStyle = '#0b0b12'; c.lineWidth = 16; c.beginPath(); c.arc(gx, roda, 60, 0, 7); c.stroke();
  K.rrect(c, gx - 180, yb - 70, 360, 100, 20, '#3b82f6'); K.text(c, 'badan motor', gx, yb - 20, {size: 28, weight: 800, align: 'center', color: '#fff'});
  c.strokeStyle = C.teal; c.lineWidth = 6; c.beginPath(); const sx = gx - 60, top = yb + 30, bot = roda - 60; c.moveTo(sx, top); for (let i = 1; i <= 10; i++) c.lineTo(sx + (i % 2 ? -22 : 22), top + (bot - top) * i / 10.5); c.lineTo(sx, bot); c.stroke();
  K.rrect(c, gx + 40, top, 40, (bot - top) * .55, 6, null, C.amber, 5); K.rrect(c, gx + 52, top + (bot - top) * .35, 16, (bot - top) * .65, 4, C.amber);
  K.text(c, 'pegas', sx - 50, (top + bot) / 2, {size: 26, weight: 800, align: 'right', color: C.teal}); K.text(c, 'peredam', gx + 110, (top + bot) / 2, {size: 26, weight: 800, color: C.amber}); c.restore();
  const q2 = K.muncul(t, a, 2), q3 = K.muncul(t, a, 3); if (q2 > 0) { c.save(); c.globalAlpha = q2; K.motorSamping(c, 1420, 760, 1.2);
    const f = .5 + .25 * q3; K.rrect(c, 1290, 820, 140, 26, 8, 'rgba(255,255,255,.1)'); K.rrect(c, 1290, 820, 140 * (1 - f), 26, 8, C.teal); K.rrect(c, 1450, 820, 140, 26, 8, 'rgba(255,255,255,.1)'); K.rrect(c, 1450, 820, 140 * f, 26, 8, C.amber);
    K.text(c, 'beban belakang', 1360, 880, {size: 24, weight: 700, align: 'center', color: C.teal}); K.text(c, 'beban depan', 1520, 880, {size: 24, weight: 700, align: 'center', color: C.amber});
    if (q3 > 0) { K.arrow(c, 1700, 480, 1560, 480, C.coral, 8, q3); K.text(c, 'mengerem', 1640, 430, {size: 30, weight: 800, align: 'center', color: C.coral}); } c.restore(); }
};
DG.miring = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Miring saat berbelok', t, C.senja);
  const cx = 640, gy = 880, th = (K.muncul(t, a, 0, 1.5, -.2) || K.out(K.seg(t, .2, 1.5))) * .45;
  c.fillStyle = C.aspal; c.fillRect(200, gy, 900, 30);
  c.save(); c.translate(cx, gy); c.rotate(-th); K.rrect(c, -22, -380, 44, 380, 18, '#3b82f6'); c.fillStyle = '#0b0b12'; c.fillRect(-26, -90, 52, 90); c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(0, -430, 44, 0, 7); c.fill(); c.restore();
  c.save(); c.strokeStyle = C.amber; c.lineWidth = 5; c.beginPath(); c.arc(cx, gy, 220, -Math.PI / 2 - th, -Math.PI / 2); c.stroke(); c.restore();
  K.text(c, 'θ', cx - 60, gy - 250, {size: 44, weight: 900, color: C.amber});
  const ox = cx - 380 * Math.sin(th) * .55, oy = gy - 380 * Math.cos(th) * .55;
  K.arrow(c, ox, oy, ox, oy + 200, C.sky, 7, K.muncul(t, a, 1)); K.text(c, 'g', ox + 20, oy + 210, {size: 34, weight: 800, color: C.sky, alpha: K.muncul(t, a, 1)});
  K.arrow(c, ox, oy, ox - 220, oy, C.teal, 7, K.muncul(t, a, 1)); K.text(c, 'v² / R', ox - 240, oy - 40, {size: 32, weight: 800, color: C.teal, alpha: K.muncul(t, a, 1)});
  K.rumus(c, 'tan θ = v² / (g · R)', 1400, 420, K.muncul(t, a, 1), C.krem, 46);
  const q2 = K.muncul(t, a, 2); if (q2 > 0) { c.save(); c.globalAlpha = q2; K.chip(c, 'roda belakang kehilangan grip → tergelincir, jatuh', 1400, 640, C.coral, {tengah: true, size: 28}); c.restore(); }
};
DG.tigaLingkaran = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Motor = tiga lingkaran', t, C.senja, 'jari-jari 0,34 m');
  const s = 2.6, cx = 960, cy = 560; K.motorAtas(c, cx, cy, 0, s);
  const q1 = K.muncul(t, a, 1); [-1, 0, 1].forEach((k, i) => { const q = K.clamp(q1 * 3 - i); if (q <= 0) return; c.save(); c.globalAlpha = q; c.strokeStyle = C.teal; c.lineWidth = 6; c.fillStyle = 'rgba(45,212,191,.15)'; c.beginPath(); c.arc(cx + k * 64 * s, cy, 34 * s * K.back(q), 0, 7); c.fill(); c.stroke(); c.restore(); });
  if (q1 > .6) K.text(c, 'depan · tengah · belakang', cx, cy + 180, {size: 30, weight: 700, align: 'center', color: C.teal});
  const q2 = K.muncul(t, a, 2); if (q2 > 0) { c.save(); c.globalAlpha = q2 * .9; c.setLineDash([14, 12]); c.strokeStyle = C.coral; c.lineWidth = 5; c.beginPath(); c.arc(cx, cy, 104 * s, 0, 7); c.stroke(); c.restore();
    c.save(); c.globalAlpha = q2; K.text(c, 'satu lingkaran besar: terlalu gemuk', cx, cy - 330, {size: 30, weight: 700, align: 'center', color: C.coral}); c.restore(); }
};
DG.titikTerdekat = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Lingkaran lawan kotak', t, C.senja);
  const bx = 700, by = 360, bw = 520, bh = 360; K.rrect(c, bx, by, bw, bh, 6, '#4b4560', '#8b80a8', 3); K.text(c, 'bangunan', bx + bw / 2, by + bh / 2, {size: 30, weight: 800, align: 'center', color: C.krem});
  const q2 = K.muncul(t, a, 2); const r = 70; let px, py;
  if (q2 <= 0) { const tt = t - K.ks(a, 0); px = 1320 + 140 * Math.cos(tt * .7); py = 300 + 200 * Math.sin(tt * .5); }
  else { px = bx + bw - 50; py = by + 140 - 0; }
  const qx = Math.max(bx, Math.min(bx + bw, px)), qy = Math.max(by, Math.min(by + bh, py)), d = Math.hypot(px - qx, py - qy), tabrak = d < r && q2 <= 0;
  c.save(); c.strokeStyle = tabrak ? C.coral : C.teal; c.lineWidth = 6; c.fillStyle = tabrak ? 'rgba(255,107,107,.2)' : 'rgba(45,212,191,.15)'; c.beginPath(); c.arc(px, py, r, 0, 7); c.fill(); c.stroke(); c.restore();
  c.fillStyle = C.krem; c.beginPath(); c.arc(px, py, 7, 0, 7); c.fill();
  if (q2 <= 0) { c.strokeStyle = C.amber; c.lineWidth = 4; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(px, py); c.lineTo(qx, qy); c.stroke(); c.setLineDash([]); c.fillStyle = C.amber; c.beginPath(); c.arc(qx, qy, 12, 0, 7); c.fill();
    K.text(c, 'titik terdekat', qx + 20, qy + 40, {size: 26, weight: 800, color: C.amber}); }
  const q1 = K.muncul(t, a, 1); if (q1 > 0 && q2 <= 0) { c.save(); c.globalAlpha = q1; K.chip(c, tabrak ? 'jarak < jari-jari → TABRAKAN' : 'jarak ≥ jari-jari → aman', 960, 900, tabrak ? C.coral : C.teal, {tengah: true, size: 32}); c.restore(); }
  if (q2 > 0) { c.save(); c.globalAlpha = q2; K.arrow(c, px, py, bx + bw + r + 20, py, C.amber, 8, K.clamp(q2 * 1.3)); K.text(c, 'keluar lewat sisi terdekat', bx + bw + 60, py - 110, {size: 28, weight: 800, align: 'center', color: C.amber});
    K.chip(c, 'pusat di dalam kotak', 960, 900, C.coral, {tengah: true, size: 32}); c.restore(); }
};
DG.misi = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Misi: ambil, antar, jangan rusak', t, C.senja);
  const q2 = K.muncul(t, a, 2, .7, -.2) || K.muncul(t, a, 1);
  K.kotak(c, 160, 300, 420, 300, 'Toko', C.jingga, q2, 'Nasi Goreng Mas Yanto'); K.kotak(c, 1340, 300, 420, 300, 'Rumah', C.teal, K.out(K.seg(t, K.ks(a, 2) + 1, K.ks(a, 2) + 1.6)), 'Jl. Mawar no. 3');
  if (q2 > 0) { K.arrow(c, 600, 450, 1320, 450, C.krem, 7, K.out(K.seg(t, K.ks(a, 2) + .4, K.ks(a, 2) + 1.6))); const f = K.clamp((t - K.ks(a, 2) - .4) / 1.2); K.motorAtas(c, 640 + 640 * f, 450, 0, .8); }
  const q3 = K.muncul(t, a, 3); if (q3 > 0) { const items = [['Es kopi susu', .5, C.sky], ['Telur 1 kg', .7, C.krem], ['Martabak manis', .75, C.senja]];
    items.forEach(([n, lim, w], i) => { const q = K.clamp(q3 * 3 - i); if (q <= 0) return; const x = 260 + i * 500, y = 760; c.save(); c.globalAlpha = q; K.rrect(c, x, y, 420, 200, 20, '#221a3a', w, 3);
      K.text(c, n, x + 210, y + 50, {size: 32, weight: 800, align: 'center', color: w}); K.text(c, `batas guncangan ${String(lim).replace('.', ',')} g`, x + 210, y + 100, {size: 24, weight: 600, align: 'center', color: C.redup});
      const kond = K.muncul(t, a, 4) > 0 ? 1 - .45 * K.clamp((t - K.ks(a, 4)) / 3) * (i === 0 ? 1 : i === 1 ? .8 : .3) : 1;
      K.rrect(c, x + 40, y + 140, 340, 24, 10, 'rgba(255,255,255,.1)'); K.rrect(c, x + 40, y + 140, 340 * kond, 24, 10, kond > .6 ? C.lime : C.coral); c.restore(); }); }
};
DG.guncang = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Guncangan dan kerusakan paket', t, C.senja);
  K.rumus(c, 'g = √((wx·maju)² + (wl·samping)² + (wv·naik)²)', K.W / 2, 290, K.muncul(t, a, 0, .8, -.2) || K.out(K.seg(t, .2, 1)), C.krem, 38);
  const gx = 360, gy = 900, gw = 1200, gh = 420, q1 = K.muncul(t, a, 1);
  if (q1 > 0) { c.save(); c.globalAlpha = q1; c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(gx, gy - gh); c.lineTo(gx, gy); c.lineTo(gx + gw, gy); c.stroke();
    K.text(c, 'guncangan', gx + gw, gy + 40, {size: 28, weight: 800, align: 'right', color: C.redup}); K.text(c, 'kerusakan / detik', gx, gy - gh - 30, {size: 28, weight: 800, color: C.redup});
    const lim = gx + 380; c.strokeStyle = C.amber; c.setLineDash([12, 10]); c.beginPath(); c.moveTo(lim, gy); c.lineTo(lim, gy - gh); c.stroke(); c.setLineDash([]); K.text(c, 'batas', lim, gy + 40, {size: 28, weight: 800, align: 'center', color: C.amber});
    const pts = [[gx, gy], [lim, gy]]; for (let i = 1; i <= 40; i++) { const x = lim + (gw - 380) * i / 40, e = (x - lim) / (gw - 380); pts.push([x, gy - gh * .95 * e * e]); }
    K.path(c, pts, C.coral, 7, K.clamp(q1 * 1.3), false); K.text(c, '∝ (kelebihan)²', gx + 560, gy - 230, {size: 32, weight: 800, color: C.coral}); c.restore(); }
  const q2 = K.muncul(t, a, 2); if (q2 > 0) { c.save(); c.globalAlpha = q2; const lim = gx + 380;
    c.fillStyle = C.lime; c.beginPath(); c.arc(lim + 80, gy - 420 * .95 * (80 / 820) ** 2, 14, 0, 7); c.fill(); K.text(c, 'sedikit lewat', lim + 100, gy - 60, {size: 26, weight: 700, color: C.lime});
    c.fillStyle = C.coral; c.beginPath(); c.arc(lim + 700, gy - 420 * .95 * (700 / 820) ** 2, 14, 0, 7); c.fill(); K.text(c, 'ngebut di polisi tidur', lim + 660, gy - 360, {size: 26, weight: 700, align: 'right', color: C.coral}); c.restore(); }
};
DG.siklus = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Siklus lampu lalu lintas: 22 detik', t, C.senja);
  const x0 = 300, L = 1400, s = L / 22, bar = (y, geser, lbl, q) => { if (q <= 0) return; c.save(); c.globalAlpha = q; K.text(c, lbl, x0 - 30, y + 40, {size: 30, weight: 800, align: 'right', color: C.krem});
    for (let k = 0; k < 22; k++) { const cc = (k + geser) % 22, w = cc < 7 ? '#30d070' : cc < 10 ? '#ffb020' : '#ff3a2a'; c.fillStyle = w; c.fillRect(x0 + k * s, y, s + 1, 80); } c.restore(); };
  const q2 = K.muncul(t, a, 2, .8, -.3) || K.muncul(t, a, 1);
  bar(330, 0, 'jalan mendatar', q2);
  if (q2 > 0) { c.save(); c.globalAlpha = q2; [[0, 7, 'hijau 7'], [7, 10, 'kuning 3'], [10, 22, 'merah 12']].forEach(([p, q, l]) => K.text(c, l, x0 + (p + q) / 2 * s, 300, {size: 26, weight: 800, align: 'center', color: C.krem})); c.restore(); }
  const q3 = K.muncul(t, a, 3); bar(520, 11, 'jalan tegak', q3);
  if (q3 > 0) { c.save(); c.globalAlpha = q3; K.text(c, 'digeser 11 detik', x0 + 11 * s, 640, {size: 26, weight: 700, align: 'center', color: C.redup});
    [10, 21].forEach(k => { const pulse = .6 + .4 * Math.sin(t * 5); K.rrect(c, x0 + k * s - 6, 310, s + 12, 310, 10, null, `rgba(255,255,255,${pulse})`, 5); });
    K.chip(c, '1 detik semua merah di tiap pergantian', K.W / 2, 760, C.amber, {tengah: true, size: 30}); c.restore(); }
  // kursor waktu
  if (q2 > 0) { const tt = ((t - K.ks(a, 1)) * 2) % 22; c.fillStyle = '#fff'; c.fillRect(x0 + Math.max(0, tt) * s - 2, 300, 4, q3 > 0 ? 330 : 120); }
  K.rumus(c, "nyala(t, sumbu) → 'g' | 'y' | 'r'", K.W / 2, 930, K.muncul(t, a, 1), C.teal, 34);
};
DG.genangan = (c, t, D, a) => {
  K.bg(c); K.judul(c, 'Genangan cahaya lampu jalan', t, C.senja, 'additive blending');
  const x0 = 200, y0 = 300, w = 1520, h = 520; c.fillStyle = '#1c1e28'; c.fillRect(x0, y0, w, h);
  c.fillStyle = 'rgba(255,255,255,.25)'; for (let x = x0 + 20; x < x0 + w; x += 120) c.fillRect(x, y0 + h / 2 - 5, 60, 10);
  const q0 = K.muncul(t, a, 0, .8, -.2) || K.out(K.seg(t, .2, 1)), q1 = K.muncul(t, a, 1);
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 4; i++) { const q = K.clamp(q0 * 4 - i); if (q <= 0) continue; const lx = x0 + 190 + i * 380, ly = y0 + (i % 2 ? h - 70 : 70);
    const g = c.createRadialGradient(lx, ly, 0, lx, ly, 230); g.addColorStop(0, `rgba(255,190,110,${.55 * q})`); g.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = g; c.beginPath(); c.arc(lx, ly, 230, 0, 7); c.fill(); }
  c.restore();
  for (let i = 0; i < 4; i++) { const lx = x0 + 190 + i * 380, ly = y0 + (i % 2 ? h - 70 : 70); c.fillStyle = '#ffe2b0'; c.beginPath(); c.arc(lx, ly, 12, 0, 7); c.fill(); }
  K.rumus(c, 'warna = aspal + cahaya', 760, 940, q1, C.senja, 38);
  if (q1 > 0) { c.save(); c.globalAlpha = q1; K.chip(c, 'tanpa ratusan lampu sungguhan', 1420, 940, C.teal, {tengah: true, size: 28}); c.restore(); }
};
DG.tantangan = (c, t, D, a) => {
  K.bg(c); const r = c.createRadialGradient(1480, 900, 10, 1480, 900, 460); r.addColorStop(0, 'rgba(255,200,120,.8)'); r.addColorStop(1, 'rgba(255,120,60,0)'); c.fillStyle = r; c.fillRect(0, 0, K.W, K.H); K.siluet(c, 1010, 1, 5);
  K.judul(c, 'Tantangan untukmu', t, C.senja);
  const it = [['Tambahkan barang baru', 'dengan kepekaan guncangan sendiri (paket.js)', C.senja], ['Ubah angka di objek BK', 'lalu rasakan bedanya saat menyetir (motor.js)', C.teal], ['Pakai AI untuk mengubahnya?', 'uji hasilnya sendiri, jangan langsung percaya', C.coral]];
  it.forEach(([j, s, w], i) => { const q = i < 2 ? K.out(K.seg(t, K.ks(a, 0) + .3 + i * .8, K.ks(a, 0) + .9 + i * .8)) : K.muncul(t, a, 1); if (q <= 0) return; c.save(); c.globalAlpha = q;
    K.rrect(c, 160 + 30 * (1 - q), 240 + i * 180, 1100, 150, 20, 'rgba(20,14,40,.85)', w, 3); K.text(c, j, 210 + 30 * (1 - q), 290 + i * 180, {size: 40, weight: 800, color: w}); K.text(c, s, 210 + 30 * (1 - q), 345 + i * 180, {size: 30, weight: 500, color: C.krem}); c.restore(); });
  const q = K.muncul(t, a, 2); if (q > 0) K.text(c, 'Sampai jumpa!', 1480, 760, {size: 72, weight: 900, align: 'center', color: C.krem, alpha: q});
};
Object.assign(K.adegan, DG, {kartuBab: K.kartuBabK, catatanK: K.catatanK, cekAI: K.catatanK});
