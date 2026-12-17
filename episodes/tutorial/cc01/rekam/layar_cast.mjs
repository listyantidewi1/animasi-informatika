// Mengubah rekaman asciicast menjadi rangkaian keadaan layar (untuk digambar di kanvas mesin video secara sinkron).
// node layar_cast.mjs rekaman.cast keluaran.json [samaran.json]
// Keluaran: { cols, rows, baris: [run...][], snap: [[t, cx, cy, kursorTampil, [id baris x rows]]], tanda: {nama: t}, masuk: [[t, teks]] }
// run = [kolomAwal, teks, fg, bg, flag]; fg/bg = -1 (bawaan) | 0..255 (palet) | "#rrggbb"; flag: 1 tebal, 2 redup, 4 miring, 8 garis bawah, 16 lebar-2.
// samaran.json: [[regex, pengganti], ...] diterapkan ke teks tiap baris (panjang pengganti dipaskan dengan spasi).
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Terminal } = require('@xterm/headless');

const [,, masukCast, keluar, berkasSamar] = process.argv;
const baris = fs.readFileSync(masukCast, 'utf8').split('\n').filter(Boolean);
const head = JSON.parse(baris[0]);
const ev = baris.slice(1).map((l) => JSON.parse(l));
const cols = head.width, rows = head.height;
const SAMAR = (berkasSamar ? JSON.parse(fs.readFileSync(berkasSamar, 'utf8')) : []).map(([a, b]) => [new RegExp(a, 'g'), b]);

const term = new Terminal({ cols, rows, allowProposedApi: true, scrollback: 0 });
const tulis = (d) => new Promise((r) => term.write(d, r));
const sel = term.buffer.active.getNullCell();

const indeksBaris = new Map(); const daftarBaris = [];
function warna(mode, isRGB, isPal, v) { if (isRGB) return '#' + v.toString(16).padStart(6, '0'); if (isPal) return v; return -1; }
function bacaBaris(y) {
  const b = term.buffer.active, line = b.getLine(b.viewportY + y);
  const sel2 = [];
  if (line) for (let x = 0; x < cols; x++) {
    const c = line.getCell(x, sel); if (!c) break;
    const w = c.getWidth(); if (w === 0) continue; // sel lanjutan karakter lebar
    let fg = warna(0, c.isFgRGB(), c.isFgPalette(), c.getFgColor()), bg = warna(0, c.isBgRGB(), c.isBgPalette(), c.getBgColor());
    if (c.isInverse()) { const t = fg; fg = bg === -1 ? -2 : bg; bg = t === -1 ? -3 : t; } // -2 = latar bawaan, -3 = teks bawaan
    const fl = (c.isBold() ? 1 : 0) | (c.isDim() ? 2 : 0) | (c.isItalic() ? 4 : 0) | (c.isUnderline() ? 8 : 0) | (w === 2 ? 16 : 0);
    sel2.push({ x, ch: c.getChars() || ' ', fg, bg, fl, w });
  }
  // samaran pada teks baris (hanya sel lebar-1)
  if (SAMAR.length) {
    const teks = sel2.map((s) => (s.w === 1 ? s.ch : '\u0000')).join('');
    let baru = teks;
    for (const [re, pg] of SAMAR) baru = baru.replace(re, (m) => (pg.length >= m.length ? pg.slice(0, m.length) : pg + ' '.repeat(m.length - pg.length)));
    if (baru !== teks) for (let i = 0; i < sel2.length; i++) if (sel2[i].w === 1) sel2[i].ch = baru[i];
  }
  // gabung jadi run
  const runs = []; let cur = null;
  for (const s of sel2) {
    if (cur && s.w === 1 && !(cur[4] & 16) && cur[2] === s.fg && cur[3] === s.bg && cur[4] === s.fl && cur[0] + cur[1].length === s.x) cur[1] += s.ch;
    else { cur = [s.x, s.ch, s.fg, s.bg, s.fl]; runs.push(cur); }
  }
  // buang run spasi polos di ujung
  while (runs.length) { const r = runs[runs.length - 1]; if (r[3] === -1 && !(r[4] & 8) && !r[1].trim()) runs.pop(); else { r[1] = r[3] === -1 ? r[1].replace(/\s+$/, '') : r[1]; break; } }
  const kunci = JSON.stringify(runs);
  let id = indeksBaris.get(kunci); if (id === undefined) { id = daftarBaris.length; daftarBaris.push(runs); indeksBaris.set(kunci, id); }
  return id;
}
function potret(t) {
  const b = term.buffer.active; const ids = []; for (let y = 0; y < rows; y++) ids.push(bacaBaris(y));
  const tersembunyi = term._core?.coreService?.isCursorHidden ?? false;
  return [Math.round(t * 1000) / 1000, b.cursorX, b.cursorY, tersembunyi ? 0 : 1, ids];
}

const snap = []; const tanda = {}; const masuk = [];
const FR = 1 / 30;
let i = 0;
snap.push(potret(0));
while (i < ev.length) {
  const t0 = ev[i][0]; let tAkhir = t0;
  // satukan event dalam satu bingkai
  while (i < ev.length && ev[i][0] - t0 < FR) {
    const [t, j, d] = ev[i];
    if (j === 'o') await tulis(d); else if (j === 'm') tanda[d] = t; else if (j === 'i') masuk.push([t, d]);
    tAkhir = t; i++;
  }
  const p = potret(tAkhir);
  const prev = snap[snap.length - 1];
  if (prev[1] !== p[1] || prev[2] !== p[2] || prev[3] !== p[3] || prev[4].some((v, k) => v !== p[4][k])) snap.push(p);
}
const durasi = ev.length ? ev[ev.length - 1][0] : 0;
fs.writeFileSync(keluar, JSON.stringify({ cols, rows, durasi, baris: daftarBaris, snap, tanda, masuk }));
console.log(`${keluar}: ${snap.length} keadaan, ${daftarBaris.length} baris unik, ${Object.keys(tanda).length} tanda, ${durasi.toFixed(1)} dtk`);
