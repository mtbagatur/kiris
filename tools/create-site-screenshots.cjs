// Site ve mağaza için sakin ekranın taze görüntüleri (430×932 @3x = 1290×2796).
// Kullanım: node tools/create-site-screenshots.cjs [çıktı klasörü]
const { spawn } = require('node:child_process');
const { setTimeout: wait } = require('node:timers/promises');
const { chromium } = require('@playwright/test');
const { oyunuAc, adimla, fareGirdisi, okAtSahte, durum } = require('../tests/yardimci');

const root = process.cwd();
const out = process.argv[2] || 'assets/store/screenshots-v2';
const port = 8946;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', String(port), '--strictPort', '--bypass-lock'], { cwd: root, stdio: 'ignore' });

async function serverHazir() {
  for (let d = 0; d < 80; d++) {
    try { if ((await fetch(`http://127.0.0.1:${port}/`)).ok) return; } catch {}
    await wait(250);
  }
  throw new Error('Vite sunucusu başlamadı');
}

let browser;
serverHazir().then(async () => {
  browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    baseURL: `http://127.0.0.1:${port}`,
    viewport: { width: 430, height: 932 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: process.env.KIRIS_DIL === 'en' ? 'en-US' : 'tr-TR',
  });
  const page = await context.newPage();
  await oyunuAc(page, { sahteSaat: true });
  await adimla(page, 3000); // açılış yazıları sönsün
  await page.screenshot({ path: `${out}/01-acilis.png` });

  const girdi = fareGirdisi(page);
  // 1. ok: nefes penceresinde çekiş
  await girdi.bas();
  await adimla(page, 3900);
  await page.screenshot({ path: `${out}/02-cekis.png` });
  await girdi.birak();
  // uçuştaki ok, taşa yaklaşırken; sonra isabet anı
  await adimla(page, 2900);
  await page.screenshot({ path: `${out}/03-ucus.png` });
  await adimla(page, 900);
  await page.screenshot({ path: `${out}/04-isabet.png` });
  for (let k = 0; k < 40; k++) { await adimla(page, 250); if ((await durum(page)).ok === '2 / 10') break; }
  for (let n = 2; n <= 10; n++) await okAtSahte(page, girdi, n, { tutMs: 4000 });
  await adimla(page, 2500);
  const d = await durum(page);
  if (!d.gunTamam) throw new Error('tur bitmedi: ' + d.rehber);
  await page.screenshot({ path: `${out}/05-gun-tamam.png` });
  await context.close();
  console.log('5 görüntü:', out);
}).catch((e) => { console.error(e); process.exitCode = 1; })
  .finally(async () => { if (browser) await browser.close(); server.kill('SIGTERM'); });
