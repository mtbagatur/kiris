// @ts-check
// Telefonda (dokunmatik, klavyesiz) ilk kullanıcının gördükleri ve mağaza incelemesinin şart koştukları.
const fs = require('node:fs');
const path = require('node:path');
const { test, expect, oyunuAc, adimla, durum, dokunmaGirdisi, gunuBitirSahte } = require('./yardimci');

const KLAVYE_SOZU = /Klavye|Boşluk|Keys|Space|Esc|sağ tık|right-click|[↑↓]|←\/→/;
const GIZLILIK = {
  tr: 'https://kiris.tahabagatur.com/gizlilik',
  en: 'https://kiris.tahabagatur.com/en/privacy/',
};

for (const [dil, locale] of /** @type {['tr' | 'en', string][]} */ ([['tr', 'tr-TR'], ['en', 'en-US']])) {
  test.describe(`telefon (${dil})`, () => {
    test.use({ viewport: { width: 393, height: 852 }, hasTouch: true, isMobile: true, locale });

    test('rehberde klavye ipucu yok', async ({ page }) => {
      // Tuvale yazılan ipuçları DOM'da görünmez; çizilen metinler de toplanır
      await page.addInitScript(() => {
        const asil = CanvasRenderingContext2D.prototype.fillText;
        const cizilen = new Set();
        Object.assign(window, { __cizilen: cizilen });
        CanvasRenderingContext2D.prototype.fillText = function (metin, ...geri) {
          cizilen.add(String(metin));
          return asil.call(this, metin, .../** @type {[number, number]} */ (geri));
        };
      });
      await oyunuAc(page, { sahteSaat: true });
      const rehber = async () => { const d = await durum(page); return `${d.rehber} ${d.altRehber}`; };
      expect(await rehber()).not.toMatch(KLAVYE_SOZU);

      const parmak = await dokunmaGirdisi(page);
      await parmak.bas();
      await page.evaluate(() => window.dispatchEvent(new Event('blur')));
      await parmak.birak();
      expect(await rehber()).not.toMatch(KLAVYE_SOZU);

      await gunuBitirSahte(page, parmak);
      await expect(page.locator('#endDesc')).not.toContainText(/pencere|window/);
      await page.locator('#restartBtn').click();
      expect(await rehber()).not.toMatch(KLAVYE_SOZU);
      const cizilen = await page.evaluate(() => [...(/** @type {any} */ (window).__cizilen)]);
      expect(cizilen.length).toBeGreaterThan(0);
      expect(cizilen.filter((m) => KLAVYE_SOZU.test(m))).toEqual([]);
    });

    test('gizlilik bağlantısı menüde ve gün sonunda, oyunun dilinde', async ({ page }) => {
      await oyunuAc(page, { sahteSaat: true });
      await page.locator('#menuToggleBtn').click();
      await adimla(page, 400);
      await expect(page.locator('#menuPrivacyLink')).toBeVisible();
      await expect(page.locator('#menuPrivacyLink')).toHaveAttribute('href', GIZLILIK[dil]);
      await page.locator('#menuToggleBtn').click();

      await gunuBitirSahte(page, await dokunmaGirdisi(page));
      await expect(page.locator('#endPrivacyLink')).toBeVisible();
      await expect(page.locator('#endPrivacyLink')).toHaveAttribute('href', GIZLILIK[dil]);
    });
  });
}

test.describe('telefon: dokunma ve yatay ekran', () => {
  test.use({ viewport: { width: 393, height: 852 }, hasTouch: true, isMobile: true });

  test('yaydan uzağa basınca ok harcanmaz, rehber yayı gösterir', async ({ page }) => {
    await oyunuAc(page, { sahteSaat: true });
    const parmak = await dokunmaGirdisi(page);
    await parmak.bas();
    await adimla(page, 300);
    await page.evaluate(() => window.dispatchEvent(new Event('blur')));
    await parmak.birak();
    await adimla(page, 4000);
    await expect(page.locator('#hudBottom')).not.toHaveClass(/is-shown/);

    await page.touchscreen.tap(300, 420);
    await expect(page.locator('#hudBottom')).toHaveClass(/is-shown/);
    const d = await durum(page);
    expect(d.altRehber).toContain('Yaydan geriye çek');
    expect(d.ok).toBe('1 / 10');
  });

  test('açık menüyü kapatan dokunuş yayı germez', async ({ page }) => {
    await oyunuAc(page, { sahteSaat: true });
    await page.locator('#menuToggleBtn').click();
    await expect(page.locator('#hudMenu')).toHaveClass(/open/);
    const parmak = await page.context().newCDPSession(page);
    const yay = await page.evaluate(() => ({ x: 167, y: innerHeight * 0.795 - 88 }));
    await parmak.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...yay, id: 1 }] });
    await expect(page.locator('#hudMenu')).not.toHaveClass(/open/);
    await expect(page.locator('#pullHandle')).toBeHidden();
    expect(await page.evaluate(() => /** @type {HTMLElement} */ (document.getElementById('pullHandle')).hidden)).toBe(true);
    await parmak.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  });

  for (const [ad, en, boy] of /** @type {[string, number, number][]} */ ([['17 Pro', 852, 393], ['SE', 667, 375]])) {
    test(`yatay ${ad}: hedef çipi rüzgârın altında kalmaz, düğmeler ekranda`, async ({ page }) => {
      await page.setViewportSize({ width: en, height: boy });
      const cdp = await page.context().newCDPSession(page);
      const yan = boy === 393 ? 59 : 0;
      await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 0, bottom: 21, left: yan, right: yan } });
      await oyunuAc(page, { sahteSaat: true });
      // En uzun hedef adı ve rüzgâr adı
      await page.evaluate(() => {
        /** @type {HTMLElement} */ (document.getElementById('targetStoneText')).textContent = 'Hedef: Sükûnet Taşı (620 gez)';
        /** @type {HTMLElement} */ (document.getElementById('windText')).textContent = 'Doğu Hafif';
      });
      const kutu = async (/** @type {string} */ s) => {
        const k = await page.locator(s).boundingBox();
        if (!k) throw new Error(`${s} görünmüyor`);
        return k;
      };
      const cip = await kutu('#targetPill');
      const sayac = await kutu('.target-short-count');
      const ruzgar = await kutu('#windIndicator');
      expect(cip.x + cip.width).toBeLessThanOrEqual(ruzgar.x);
      expect(sayac.x + sayac.width).toBeLessThanOrEqual(cip.x + cip.width);
      for (const s of ['#rangeCanvas', '#languageToggleBtn']) {
        const k = await kutu(s);
        expect(k.x + k.width, s).toBeLessThanOrEqual(en - yan);
      }
    });
  }
});

test('iOS paketi: durum çubuğu açık yazı, iki dil de bildirilmiş', () => {
  const oku = (/** @type {string} */ d) => fs.readFileSync(path.join(__dirname, '..', d), 'utf8');
  // Capacitor'da Style.Dark "koyu zemin, açık yazı" demektir; Light gece göğünde saati görünmez yapar
  expect(oku('index.html')).toContain('StatusBar.setStyle({ style: Style.Dark })');
  expect(JSON.parse(oku('capacitor.config.json')).plugins.StatusBar.style).toBe('DARK');
  expect(oku('ios/App/App/Info.plist')).toMatch(/<key>CFBundleLocalizations<\/key>\s*<array>\s*<string>tr<\/string>\s*<string>en<\/string>/);
});
