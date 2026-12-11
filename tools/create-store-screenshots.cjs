const { spawn } = require('node:child_process');
const { setTimeout: wait } = require('node:timers/promises');
const { chromium } = require('@playwright/test');
const { oyunuAc, adimla, fareGirdisi, okAtSahte, durum } = require('../tests/yardimci');

const root = process.cwd();
const port = 8945;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', String(port), '--strictPort', '--bypass-lock'], {
  cwd: root,
  stdio: 'ignore',
});

async function serverHazir() {
  for (let deneme = 0; deneme < 80; deneme++) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/`);
      if (response.ok) return;
    } catch {}
    await wait(250);
  }
  throw new Error('Vite sunucusu başlamadı');
}

async function cek(viewport, directory) {
  const context = await browser.newContext({
    baseURL: `http://127.0.0.1:${port}`,
    viewport,
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
    locale: 'tr-TR',
  });
  const page = await context.newPage();
  await oyunuAc(page, { sahteSaat: true });
  await page.screenshot({ path: `${directory}/01-acilis.png` });

  const input = fareGirdisi(page, Math.round(viewport.width / 2), Math.round(viewport.height * 0.52));
  await input.bas();
  await adimla(page, 4000);
  await page.screenshot({ path: `${directory}/02-gerilim.png` });
  await input.birak();
  await adimla(page, 4000);

  for (let arrow = 2; arrow <= 10; arrow++) {
    await okAtSahte(page, input, arrow, { tutMs: 4000 });
  }
  await adimla(page, 2500);
  const state = await durum(page);
  if (!state.gunTamam) throw new Error(`${viewport.width}px tur sonuna ulaşmadı: ${state.rehber}`);
  await page.screenshot({ path: `${directory}/03-gun-tamam.png` });
  await context.close();
}

let browser;
serverHazir()
  .then(async () => {
    browser = await chromium.launch({ headless: true });
    await cek({ width: 430, height: 932 }, 'assets/store/screenshots/6.9');
    await cek({ width: 414, height: 896 }, 'assets/store/screenshots/6.5');
    console.log('6 ekran görüntüsü üretildi: 1290×2796 ve 1242×2688 px.');
  })
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (browser) await browser.close();
    server.kill('SIGTERM');
  });
