// Perekam sesi terminal sungguhan (Claude Code) ke berkas asciicast v2.
// Pakai: node rekam.mjs skenario.json keluaran.cast
// Skenario: { "cols":100, "rows":30, "shell":"powershell.exe", "args":["-NoLogo"], "cwd":"D:\\belajar\\warung-bu-tini",
//             "env":{...}, "langkah":[ ... ] }
// Langkah:
//   {"tanda":"b5_1"}                     penanda untuk sinkron naskah
//   {"ketik":"claude", "enter":true}     mengetik huruf demi huruf (jeda acak 35-70 ms)
//   {"tempel":"teks panjang", "enter":true}  mengirim teks sekaligus (bracketed paste)
//   {"tombol":"shift+tab"}               esc, enter, shift+tab, atas, bawah, kiri, kanan, tab, ctrl+c, spasi, angka "1".."9"
//   {"tunggu":"idle", "diam":4000, "maks":900000}   tunggu sampai layar diam dan tidak ada tanda "esc to interrupt"
//   {"tunggu":"teks", "pola":"regex", "maks":60000}  tunggu sampai layar memuat pola
//   {"jeda":1500}                         jeda biasa
//   {"izin":"ya"|"ya-semua"|"tidak"}      kebijakan otomatis untuk dialog izin selama menunggu (bawaan: "tanya" = berhenti)
//   {"layar":"nama"}                      simpan teks layar ke berkas <keluaran>.<nama>.txt
// Semua keluaran pty dicatat dengan waktu; masukan dicatat sebagai event "i"; penanda sebagai "m".
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const pty = require('node-pty');
const { Terminal } = require('@xterm/headless');

const [,, berkasSkenario, berkasKeluar] = process.argv;
if (!berkasSkenario || !berkasKeluar) { console.error('pakai: node rekam.mjs skenario.json keluaran.cast'); process.exit(2); }
const sk = JSON.parse(fs.readFileSync(berkasSkenario, 'utf8'));
const cols = sk.cols || 100, rows = sk.rows || 30;

// Penyamaran data pribadi sebelum ditulis ke berkas (email, nama organisasi berbasis email).
const samar = (s) => {
  const t = 'kamu@contoh.id';
  s = s.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, (m) => (m.length >= t.length ? t + ' '.repeat(m.length - t.length) : t.slice(0, m.length)));
  for (const [a, b] of (sk.ganti || [])) s = s.split(a).join(b);
  return s;
};

const term = new Terminal({ cols, rows, allowProposedApi: true, scrollback: 5000 });
const t0 = Date.now();
const ev = [];
const catat = (jenis, data) => ev.push([(Date.now() - t0) / 1000, jenis, data]);
let terakhirData = Date.now();

const env0 = sk.envBersih
  ? Object.assign({ PATH: process.env.PATH, HOME: process.env.HOME, LANG: 'C.UTF-8', TERM: 'xterm-256color' }, sk.env || {})
  : Object.assign({}, process.env);
const env = env0;
// Buang variabel sesi Claude Code/API milik pengawas supaya Claude Code yang direkam berjalan sebagai sesi baru biasa.
if (sk.buangEnvClaude) for (const k of Object.keys(env)) if (/^(CLAUDE|ANTHROPIC|OTEL_|MCP_)/i.test(k)) delete env[k];
Object.assign(env, sk.env || {});
for (const k of (sk.hapusEnv || [])) delete env[k];
const p = pty.spawn(sk.shell || (process.platform === 'win32' ? 'powershell.exe' : 'bash'), sk.args || [], {
  name: 'xterm-256color', cols, rows, cwd: sk.cwd || process.cwd(), env,
});
p.onData((d) => { terakhirData = Date.now(); term.write(d); catat('o', samar(d)); });
let selesai = false;
p.onExit(({ exitCode }) => { selesai = true; console.log('[rekam] shell keluar', exitCode); });

const layarTeks = () => {
  const b = term.buffer.active; const out = [];
  for (let i = 0; i < rows; i++) { const l = b.getLine(b.viewportY + i); out.push(l ? l.translateToString(true) : ''); }
  return out.join('\n');
};
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
// Layar terkini (untuk pengawas) dan berkas kontrol: tiap baris JSON = satu langkah yang langsung dijalankan.
const berkasKontrol = `${berkasKeluar}.kontrol`;
fs.writeFileSync(berkasKontrol, '');
let barisKontrol = 0; const antreKontrol = [];
setInterval(() => {
  try { fs.writeFileSync(`${berkasKeluar}.layar.txt`, samar(layarTeks())); } catch {}
  try {
    const isi = fs.readFileSync(berkasKontrol, 'utf8').split('\n').filter((x) => x.trim());
    while (barisKontrol < isi.length) { try { antreKontrol.push(JSON.parse(isi[barisKontrol])); } catch (e) { console.log('[rekam] kontrol tidak sah:', isi[barisKontrol]); } barisKontrol++; }
  } catch {}
}, 1000);
async function jalankanKontrol() { while (antreKontrol.length) { const L = antreKontrol.shift(); console.log('[rekam] KONTROL', JSON.stringify(L)); await langkah(L); } }
const TOMBOL = { esc: '\x1b', enter: '\r', 'shift+tab': '\x1b[Z', tab: '\t', atas: '\x1b[A', bawah: '\x1b[B', kanan: '\x1b[C', kiri: '\x1b[D', 'ctrl+c': '\x03', 'ctrl+d': '\x04', spasi: ' ', backspace: '\x7f' };
const kirim = (s) => { catat('i', s); p.write(s); };

let kebijakanIzin = sk.izin || 'tanya';
const penangan = (sk.penangan || []).map((h) => Object.assign({ kali: 0, maks: 1 }, h));
// Tekan nomor pilihan yang barisnya cocok dengan regex (mis. "manually approve").
function nomorPilihan(re) {
  for (const baris of layarTeks().split('\n')) {
    if (new RegExp(re, 'i').test(baris)) { const m = baris.match(/(\d+)\.\s/); if (m) return m[1]; }
  }
  return null;
}
async function jalankanPenangan() {
  const L = layarTeks();
  for (const h of penangan) {
    if (h.kali >= h.maks) continue;
    if (!new RegExp(h.pola, 'm').test(L)) continue;
    h.kali++;
    console.log(`[rekam] penangan "${h.pola}" (${h.kali}/${h.maks})`);
    fs.writeFileSync(`${berkasKeluar}.penangan-${h.nama || h.kali}.txt`, samar(L));
    await tidur(h.jeda ?? 2500);
    if (h.pilih) { const n = nomorPilihan(h.pilih); if (n) kirim(n); else { console.log('[rekam]   pilihan tidak ketemu:', h.pilih); for (const t of [].concat(h.cadangan || [])) { kirim(TOMBOL[t] ?? t); await tidur(600); } } }
    if (h.henti) { console.log('[rekam] PENANGAN MINTA BERHENTI:', h.pola); tulis(); process.exit(3); }
    for (const t of [].concat(h.tombol || [])) { kirim(TOMBOL[t] ?? t); await tidur(500); }
    if (h.ketik) { for (const ch of h.ketik) { kirim(ch); await tidur(50); } if (h.enter) { await tidur(600); kirim('\r'); } }
    await tidur(1500);
    return true;
  }
  return false;
}
const POLA_IZIN = /Do you want to (proceed|make this edit|create|run|allow|overwrite)|Do you want to /;
const POLA_SIBUK = /esc to interrupt|esc to cancel/i;
// Layar pilihan yang menunggu jawaban (persetujuan rencana): dianggap diam supaya langkah berikut bisa memilih.
const POLA_TUNGGU_PILIHAN = /Would you like to proceed\?/;
let jumlahIzin = 0;

let izinKe = 0;
async function tanganiIzin() {
  if (await jalankanPenangan()) return true;
  const L = layarTeks();
  if (!POLA_IZIN.test(L)) return false;
  if (kebijakanIzin === 'tanya') return 'berhenti';
  jumlahIzin++;
  console.log(`[rekam] dialog izin #${jumlahIzin} -> ${kebijakanIzin}`);
  fs.writeFileSync(`${berkasKeluar}.izin${jumlahIzin}.txt`, samar(L));
  await tidur(sk.jedaIzin ?? 2500); // beri waktu dialog terlihat di video
  izinKe++;
  if (kebijakanIzin === 'ya') kirim('1');
  else if (kebijakanIzin === 'ya-lalu-semua') kirim(izinKe === 2 ? '2' : '1'); // pertama "Yes", kedua "izinkan semua edit", sisanya "Yes" (opsi 2 bisa berarti pindah ke auto mode)
  else if (kebijakanIzin === 'ya-semua') kirim('2');
  else kirim('\x1b');
  await tidur(1500);
  return true;
}

async function tungguIdle(diam = 4000, maks = 900000) {
  const mulai = Date.now();
  while (Date.now() - mulai < maks && !selesai) {
    const izin = await tanganiIzin();
    if (izin === 'berhenti') { console.log('[rekam] dialog izin muncul, kebijakan "tanya": lanjut ke langkah berikut'); return 'izin'; }
    if (antreKontrol.length) { await jalankanKontrol(); continue; }
    const L = layarTeks();
    if (Date.now() - terakhirData > diam && (!POLA_SIBUK.test(L) || POLA_TUNGGU_PILIHAN.test(L))) return 'idle';
    await tidur(250);
  }
  return 'waktu-habis';
}

async function tungguTeks(pola, maks = 60000) {
  const re = new RegExp(pola, 'm'); const mulai = Date.now();
  while (Date.now() - mulai < maks && !selesai) {
    if (re.test(layarTeks())) return true;
    await tanganiIzin();
    await tidur(200);
  }
  return false;
}

async function jalan() {
  await tidur(sk.jedaAwal ?? 2500);
  for (const [i, L] of sk.langkah.entries()) {
    if (selesai) break;
    console.log(`[rekam] ${i + 1}/${sk.langkah.length} ${JSON.stringify(L).slice(0, 90)}`);
    const r = await langkah(L);
    if (r === 'henti') break;
    await jalankanKontrol();
  }
  await tidur(1500);
  tulis();
  try { p.kill(); } catch {}
  console.log('[rekam] selesai,', ev.length, 'event,', ((Date.now() - t0) / 1000).toFixed(1), 'detik');
  process.exit(0);
}

async function langkah(L) {
    if (L.tanda) catat('m', L.tanda);
    if (L.izin) { kebijakanIzin = L.izin; izinKe = 0; }
    if (L.ketik !== undefined) {
      for (const ch of L.ketik) { kirim(ch); await tidur(35 + Math.random() * 35); }
      if (L.enter) { await tidur(L.jedaEnter ?? 600); kirim('\r'); }
    }
    if (L.tempel !== undefined) {
      kirim('\x1b[200~' + L.tempel + '\x1b[201~');
      if (L.enter) { await tidur(L.jedaEnter ?? 1200); kirim('\r'); }
    }
    if (L.tombol) { const s2 = TOMBOL[L.tombol] ?? L.tombol; kirim(s2); await tidur(L.jeda ?? 700); }
    if (L.pilih) { const n = nomorPilihan(L.pilih); if (n) { kirim(n); console.log('[rekam]   pilih', n); } else console.log('[rekam]   pilihan TIDAK ketemu:', L.pilih); await tidur(L.jeda ?? 1500); }
    if (L.tunggu === 'idle') {
      let r;
      for (;;) { r = await tungguIdle(L.diam, L.maks); if (r === 'izin' && antreKontrol.length) { await jalankanKontrol(); continue; } break; }
      console.log('[rekam]   ->', r);
      if (r !== 'idle' && L.wajib) return 'henti';
    }
    if (L.tunggu === 'teks') { const r = await tungguTeks(L.pola, L.maks); console.log('[rekam]   ->', r ? 'ketemu' : 'TIDAK ketemu'); if (!r && L.wajib) return 'henti'; }
    if (L.jeda && !L.tombol && !L.pilih) await tidur(L.jeda);
    if (L.layar) fs.writeFileSync(`${berkasKeluar}.${L.layar}.txt`, samar(layarTeks()));
    if (L.salin) salinFolder(sk.salinDari || sk.cwd || process.cwd(), path.join(path.dirname(path.resolve(berkasKeluar)), 'tahap', L.salin));
    tulis();
}

function salinFolder(dari, ke) {
  fs.mkdirSync(ke, { recursive: true });
  for (const n of fs.readdirSync(dari)) {
    if (n === '.git' || n === 'node_modules') continue;
    const a = path.join(dari, n), b = path.join(ke, n);
    if (fs.statSync(a).isDirectory()) salinFolder(a, b); else fs.copyFileSync(a, b);
  }
  console.log('[rekam]   salin ->', ke);
}

function tulis() {
  const head = { version: 2, width: cols, height: rows, timestamp: Math.floor(t0 / 1000), env: { TERM: 'xterm-256color', SHELL: path.basename(sk.shell || '') } };
  fs.writeFileSync(berkasKeluar, [JSON.stringify(head), ...ev.map((e) => JSON.stringify(e))].join('\n') + '\n');
}

process.on('SIGINT', () => { tulis(); process.exit(1); });
jalan().catch((e) => { console.error(e); tulis(); process.exit(1); });
