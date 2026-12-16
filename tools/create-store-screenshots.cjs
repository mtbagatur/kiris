const { spawn } = require('node:child_process');
const { setTimeout: wait } = require('node:timers/promises');
const { chromium } = require('@playwright/test');
const { oyunuAc, adimla, inisiBekleSahte, durum } = require('../tests/yardimci');

const root = process.cwd();
const port = Number(process.env.KIRIS_PORT) || 8945;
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

// Gerçek oyun: taşın mesafesine ve rüzgâra göre açı verilip yay tam çekilir, ok bırakılır.
async function okAt(page, dokun, okNo, cekiste) {
  const yay = await page.evaluate(() => {
    const x = Math.min(148, Math.max(100, innerWidth * 0.38));
    const y = innerHeight * 0.795 - 40 + Math.sin(x * 0.0042) * 8 + Math.cos(x * 0.0105) * 4;
    return { x: x + 18, y: y - 52 };
  });
  for (let deneme = 0; deneme < 40; deneme++) {
    await dokun('touchStart', yay);
    if (await page.evaluate(() => !document.getElementById('pullHandle').hidden)) break;
    await dokun('touchEnd');
    await adimla(page, 200);
  }
  const aci = await page.evaluate(() => {
    const gez = Number((/(\d+) gez/.exec(document.getElementById('targetStoneText').textContent) || [0, 360])[1]);
    const pay = Number((/[+-]\d+/.exec(document.getElementById('windDrift').textContent.replace('−', '-')) || [0])[0]);
    return 26 + ((gez - pay - 360) / 490) * 18;
  });
  for (let k = 1; k <= 10; k++) {
    await dokun('touchMove', { x: yay.x - 13 * k, y: yay.y + 13 * k * Math.tan((aci * Math.PI) / 180) });
    await adimla(page, 300);
  }
  if (cekiste) await cekiste();
  await dokun('touchEnd');
  await inisiBekleSahte(page, okNo);
}

async function cek(dil, viewport, directory) {
  const context = await browser.newContext({
    baseURL: `http://127.0.0.1:${port}`,
    viewport,
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
    locale: dil === 'tr' ? 'tr-TR' : 'en-US',
  });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  // Dynamic Island ve ana ekran çubuğu payı
  await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 59, bottom: 34, left: 0, right: 0 } });
  const dokun = (type, n) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: n ? [{ ...n, id: 1 }] : [] });
  const kaydet = (ad) => page.screenshot({ path: `${directory}/${ad}.png` });
  await oyunuAc(page, { sahteSaat: true });
  await adimla(page, 5000);
  await kaydet('01-acilis');
  for (let ok = 1; ok <= 10; ok++) {
    await okAt(page, dokun, ok, ok === 2 ? () => kaydet('02-cekis') : null);
    if (ok === 2) {
      await adimla(page, 300);
      await kaydet('03-isabet');
    }
  }
  await adimla(page, 2500);
  const state = await durum(page);
  if (!state.gunTamam) throw new Error(`${dil} tur sonuna ulaşmadı: ${state.rehber}`);
  await kaydet('04-gun-tamam');
  console.log(dil, await page.locator('#statStones').textContent());
  await context.close();
}

let browser;
serverHazir()
  .then(async () => {
    browser = await chromium.launch({ headless: true });
    for (const dil of ['tr', 'en']) {
      await cek(dil, { width: 430, height: 932 }, `assets/store/screenshots/${dil}`);
    }
    console.log('8 ekran görüntüsü üretildi: TR ve EN, 1290×2796 px.');
  })
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (browser) await browser.close();
    server.kill('SIGTERM');
  });
