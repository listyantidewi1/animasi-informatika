// Uji tiap bab: salin kode bab ke folder uji, muat di Chromium, tekan gas, catat error, ambil gambar
const { chromium } = require('playwright');
const fs = require('fs'), { execSync } = require('child_process');
const U = '/home/user/kurir-tutor/uji', B = '/home/user/kurir-tutor/bab';
(async () => {
  const daftar = process.argv.slice(2).map(Number);
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const n of daftar) {
    const d = `${B}/bab-${String(n).padStart(2, '0')}`;
    execSync(`rm -rf ${U}/src ${U}/test ${U}/index.html && cp -r ${d}/* ${U}/`);
    await new Promise(r => setTimeout(r, 800));
    const pg = await b.newPage({ viewport: { width: 960, height: 540 } });
    const log = []; pg.on('pageerror', e => log.push('ERR ' + e.message)); pg.on('console', m => { if (m.type() === 'error') log.push('CON ' + m.text()); });
    await pg.clock.install();
    await pg.goto('http://localhost:5180/');
    const langkah = async (det) => { for (let i = 0; i < det * 8; i++) await pg.clock.runFor(125); };
    await langkah(1); await pg.keyboard.down('KeyW'); await langkah(3); await pg.keyboard.down('KeyA'); await langkah(0.6); await pg.keyboard.up('KeyA');
    await pg.screenshot({ path: `/tmp/uji/bab${n}.jpg`, quality: 75 });
    console.log('bab', n, log.length ? log.slice(0, 5).join(' | ') : 'OK'); await pg.close();
  }
  await b.close();
})();
