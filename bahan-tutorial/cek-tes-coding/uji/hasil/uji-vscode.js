const { _electron } = require('playwright');
const fs = require('fs');
const UD = '/tmp/vsc/ud-tiga';
const buka = async (folder) => {
  const app = await _electron.launch({ executablePath: '/tmp/vsc/VSCode-linux-x64/code', args: ['--user-data-dir=' + UD, '--extensions-dir=/tmp/vsc/ext', '--disable-gpu', folder], timeout: 60000 });
  const win = await app.firstWindow(); await win.waitForTimeout(7000);
  for (let i = 0; i < 6; i++) {
    const t = await win.evaluate(() => document.body.innerText);
    if (/Continue without Signing In/.test(t)) await win.getByText('Continue without Signing In').first().click({ timeout: 3000 }).catch(()=>{});
    else if (/Make It Yours/.test(t)) await win.getByRole('button', { name: 'Get Started' }).first().click({ timeout: 3000, force: true }).catch(()=>{});
    else break;
    await win.waitForTimeout(2500);
  }
  return { app, win };
};
const halo = (f) => fs.existsSync(f + '/halo.txt') ? fs.readFileSync(f + '/halo.txt','utf8').trim().split('\n').length + ' baris' : 'tidak ada';
const shot = async (win, nama) => { await win.screenshot({ path: `/tmp/vsc/run/t-${nama}.png` }); fs.writeFileSync(`/tmp/vsc/run/t-${nama}.txt`, await win.evaluate(() => document.body.innerText)); };
const restricted = async (win) => /Restricted Mode/.test(await win.evaluate(() => document.body.innerText));
const percayai = async (win) => {
  await win.keyboard.press('Control+Shift+P'); await win.waitForTimeout(1200); await win.keyboard.type('Workspaces: Manage Workspace Trust'); await win.waitForTimeout(1500); await win.keyboard.press('Enter');
  await win.waitForTimeout(3000);
  await win.getByRole('button', { name: /^Trust$/ }).first().click({ timeout: 8000 });
  await win.waitForTimeout(6000);
};
const toast = async (win) => win.evaluate(() => [...document.querySelectorAll('.notification-toast')].map(e => e.innerText.replace(/\n+/g,' | ')));
(async () => {
  const A = '/tmp/uji31/A', B = '/tmp/uji31/B';
  fs.writeFileSync(UD + '/User/settings.json', JSON.stringify({ "workbench.startupEditor": "none", "telemetry.telemetryLevel": "off", "update.mode": "none" }));
  // 1. buka A pertama kali
  let { app, win } = await buka(A);
  await shot(win, '1-A-pertama'); console.log('1 A pertama: restricted=', await restricted(win), 'halo=', halo(A));
  await percayai(win);
  await shot(win, '2-A-trust'); console.log('2 A setelah Trust: halo=', halo(A), 'toast=', await toast(win));
  const allow = win.locator('.notification-toast .monaco-button').filter({ hasText: /^Allow$/ });
  console.log('   tombol Allow:', await allow.count());
  if (await allow.count()) { await allow.first().click(); await win.waitForTimeout(10000); }
  await shot(win, '3-A-allow'); console.log('3 A setelah Allow: halo=', halo(A));
  console.log('   settings:', fs.readFileSync(UD + '/User/settings.json','utf8'));
  await app.close();
  // 4. buka ulang A
  ({ app, win } = await buka(A)); await win.waitForTimeout(6000);
  await shot(win, '4-A-ulang'); console.log('4 A dibuka ulang: halo=', halo(A), 'toast=', await toast(win)); await app.close();
  // 5. repo baru B
  ({ app, win } = await buka(B));
  await shot(win, '5-B-pertama'); console.log('5 B pertama: restricted=', await restricted(win), 'halo=', halo(B));
  await percayai(win); await win.waitForTimeout(6000);
  await shot(win, '6-B-trust'); console.log('6 B setelah Trust: halo=', halo(B), 'toast=', await toast(win));
  await app.close();
})().catch(e => { console.error(String(e).slice(0,600)); process.exit(1); });
