// Rekam cuplikan game dengan waktu maya: node klip.js <bab> <keluar-tanpa-ekstensi> <skenario.json>
// skenario: {fps, durasi, w, h, awal?: detik pemanasan, kejadian: [[t, 'tekan'|'lepas'|'ketuk'|'tanda'|'js', nilai]]}
const { chromium } = require('playwright');
const fs = require('fs'), { execSync, spawn } = require('child_process');
const [bab, keluar, sken] = process.argv.slice(2);
const S = JSON.parse(fs.readFileSync(sken, 'utf8'));
const D = process.env.KLIPDIR || '/home/user/kurir-tutor/klipdir', PORT = +(process.env.KLIPPORT || 5181);
(async () => {
  execSync(`rm -rf ${D}/src ${D}/test ${D}/index.html && cp -r /home/user/kurir-tutor/bab/bab-${String(bab).padStart(2, '0')}/* ${D}/`);
  await new Promise(r => setTimeout(r, 5000));  // beri Vite waktu melihat file baru (CPU sibuk); kalau tidak, halaman dimuat ulang di tengah rekaman
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: S.w || 1280, height: S.h || 720 }, deviceScaleFactor: S.dsf || 1, hasTouch: !!S.sentuh, isMobile: !!S.sentuh });
  const err = []; pg.on('pageerror', e => err.push(e.message));
  let muat = 0; pg.on('framenavigated', f => { if (f === pg.mainFrame() && ++muat > 1) err.push('HALAMAN DIMUAT ULANG ' + muat); });
  await pg.routeWebSocket(/./, ws => { });  // matikan HMR Vite selama rekaman
  if (S.acak !== undefined) await pg.addInitScript((s) => { let x = s; Math.random = () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }; }, S.acak);
  // Jam maya harus DIHENTIKAN: clock.install() saja tetap berjalan mengikuti jam asli, sehingga waktu tangkapan layar
  // (2-4 detik per frame) ikut masuk ke fisika dan motor melaju jauh lebih cepat dari seharusnya.
  await pg.clock.install({ time: new Date('2026-12-17T10:30:00Z') });
  await pg.clock.pauseAt(new Date('2026-12-17T10:30:01Z'));
  await pg.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle' });
  await new Promise(r => setTimeout(r, 1500));
  const fps = S.fps || 15, dtms = 1000 / fps;
  for (let i = 0; i < 10; i++) await pg.clock.runFor(100);  // tekstur dan model termuat
  for (const [, jenis, v] of (S.pemanasan || [])) { if (jenis === 'tekan') await pg.keyboard.down(v); else if (jenis === 'ketuk') await pg.keyboard.press(v); }
  for (let i = 0; i < (S.awal || 0) * 10; i++) await pg.clock.runFor(100);  // pemanasan: motor sudah melaju
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', String(fps), '-i', '-',
    '-vf', S.bingkai === 'hp' ? 'fps=30,scale=-2:860:flags=lanczos,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x121829' : 'fps=30,scale=1920:1080:flags=lanczos', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', keluar + '.mp4']);
  const kej = (S.kejadian || []).slice().sort((a, b) => a[0] - b[0]); let k = 0; const tanda = [];
  const n = Math.round(S.durasi * fps), t0 = Date.now();
  for (let i = 0; i < n; i++) {
    const t = i / fps;
    while (k < kej.length && kej[k][0] <= t + 1e-6) {
      const [tt, jenis, v] = kej[k++];
      if (jenis === 'tekan') await pg.keyboard.down(v);
      else if (jenis === 'lepas') await pg.keyboard.up(v);
      else if (jenis === 'ketuk') await pg.keyboard.press(v);
      else if (jenis === 'js') await pg.evaluate(v);
      else if (jenis === 'tanda') tanda.push([t, v]);
    }
    await pg.clock.runFor(dtms);
    if (S.tiap && i % S.tiap) continue;  // pratinjau: hanya sebagian frame yang difoto
    const jpg = await pg.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(jpg)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 30 === 0) process.stdout.write(`${i}/${n} ${((Date.now() - t0) / (i + 1)).toFixed(0)}ms\n`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  fs.writeFileSync(keluar + '.json', JSON.stringify({ src: [1920, 1080], durasi: S.durasi, tanda, kamera: [], label: [], berkas: [], ketik: [], error: err }, null, 1));
  console.log('selesai', keluar, 'error:', err.length ? err.join(' | ') : 0);
  await b.close();
})();
