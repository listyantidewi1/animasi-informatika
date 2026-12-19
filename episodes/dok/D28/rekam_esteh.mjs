// Rekam gameplay Es Teh Ngebut dengan waktu virtual (page.clock), 30 langkah/detik, simpan JPEG tiap 2 langkah.
// Pemain otomatis bereaksi seperti manusia (jeda acak berbenih), sekali sengaja salah, lalu diam sampai game over.
import { chromium } from 'playwright-core';
import { preview, build } from 'vite';
import fs from 'node:fs';
const [dir, out, mainDetik = '26'] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
process.chdir(dir);
await build({ logLevel: 'error' });
const server = await preview({ preview: { port: 5300 + Math.floor(Math.random() * 500) }, logLevel: 'error' });
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const page = await b.newPage({ viewport: { width: 1280, height: 720 } });
const err = []; page.on('pageerror', (e) => err.push(e.message));
await page.addInitScript(() => { let s = 2828; Math.random = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; });
await page.clock.install({ time: new Date('2026-12-19T12:00:00') });
await page.goto(server.resolvedUrls.local[0]);
await page.clock.runFor(500);
let rnd = 77; const acak = (a, z) => { rnd = (rnd * 1103515245 + 12345) & 0x7fffffff; return a + (rnd % (z - a + 1)); };
const q = () => page.evaluate(() => window.__q());
let step = 0, prev = 0, simpan = 0;
const maju = async () => { step++; const t = Math.round(step * 1000 / 30); await page.clock.runFor(t - prev); prev = t;
  if (step % 2 === 0) { await page.screenshot({ path: `${out}/${String(step).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 82 }); simpan++; } };
const MAIN = ['main', 'play'], OVER = ['selesai', 'gameover', 'over'];
for (let i = 0; i < 75; i++) await maju();            // layar judul 2,5 dtk
await page.mouse.move(640, 700);
await page.keyboard.press('Enter');
const log = [];
let rencana = null, lastLv = 0, salahDone = false, tMulai = step;
while (true) {
  await maju();
  const s = await q();
  if (s.level !== lastLv) { log.push(`langkah ${step}: level ${s.level}`); lastLv = s.level; }
  if (OVER.includes(s.mode)) { log.push(`langkah ${step}: game over skor ${s.skor}`); break; }
  if (!MAIN.includes(s.mode)) continue;
  const detik = (step - tMulai) / 30;
  if (detik > +mainDetik + 40) { log.push('batas waktu'); break; }
  if (detik > +mainDetik) {                    // fase diam: sekali salah, lalu biarkan sabar habis
    if (!salahDone && s.depan >= 0) { await page.keyboard.press(String(((s.depan + 1) % 3) + 1)); for (let i = 0; i < 8; i++) await maju(); await page.keyboard.press('Space'); salahDone = true; log.push(`langkah ${step}: sengaja salah`); }
    continue;
  }
  if (!rencana && s.depan >= 0) rencana = { pilih: step + acak(8, 16), serah: 0, d: s.depan };
  if (rencana && step === rencana.pilih) { await page.keyboard.press(String(rencana.d + 1)); rencana.serah = step + acak(6, 11); }
  if (rencana && rencana.serah && step >= rencana.serah) { await page.keyboard.press('Space'); rencana = null; for (let i = 0; i < 6; i++) await maju(); }
}
for (let i = 0; i < 105; i++) await maju();           // layar game over 3,5 dtk
const s = await q();
fs.writeFileSync(`${out}/log.txt`, log.join('\n') + `\nakhir: ${JSON.stringify(s)}\nbingkai ${simpan}\nerror: ${err.join(' | ') || 'tidak ada'}\n`);
console.log(log.slice(-4).join('\n'), '\nbingkai', simpan, 'error', err.length);
await b.close(); await server.close(); process.exit(0);
