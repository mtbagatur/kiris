// @ts-check
// Çekiş sesi yumuşak kalır: nefes ve gıcırtının gerçek kazanç değerleri çekiş boyunca örneklenir.
const { test, expect, oyunuAc, dokunmaGirdisi } = require('./yardimci');

test.use({ viewport: { width: 393, height: 852 }, hasTouch: true, isMobile: true });

/** Doğrudan bir kazanca bağlanan ses kaynaklarını toplar (rüzgâr ve yaprak süzgeçten geçer, buraya girmez). @param {import('@playwright/test').Page} page */
async function sesiDinle(page) {
  await page.addInitScript(() => {
    /** @type {{ dongu: boolean, kazanc: GainNode }[]} */
    const kaynaklar = [];
    Object.assign(window, { __kaynaklar: kaynaklar });
    const asil = /** @type {any} */ (AudioNode.prototype.connect);
    /** @type {any} */ (AudioNode.prototype).connect = function (/** @type {any} */ hedef, /** @type {any[]} */ ...geri) {
      if (this instanceof AudioBufferSourceNode && hedef instanceof GainNode) kaynaklar.push({ dongu: this.loop, kazanc: hedef });
      return asil.call(this, hedef, ...geri);
    };
  });
}

test('çekişte nefes ve gıcırtı birlikte 0,8 sınırını aşmaz', async ({ page }) => {
  await sesiDinle(page);
  await oyunuAc(page);
  const yay = await page.evaluate(() => {
    const x = innerWidth * 0.38;
    return { x: x + 18, y: innerHeight * 0.795 - 92 + Math.sin(x * 0.0042) * 8 + Math.cos(x * 0.0105) * 4 };
  });
  const cdp = await page.context().newCDPSession(page);
  const dokun = (/** @type {string} */ type, /** @type {number} */ k) => cdp.send('Input.dispatchTouchEvent', {
    type, touchPoints: [{ x: yay.x - 13 * k, y: yay.y + 6 * k, id: 1 }],
  });
  await dokun('touchStart', 0);
  await page.evaluate(() => {
    const w = /** @type {any} */ (window);
    w.__olcum = [];
    w.__zamanlayici = setInterval(() => {
      const t = (/** @type {boolean} */ dongu) => w.__kaynaklar.filter((/** @type {any} */ k) => k.dongu === dongu)
        .reduce((/** @type {number} */ a, /** @type {any} */ k) => a + k.kazanc.gain.value, 0);
      w.__olcum.push({ nefes: t(false), gicirti: t(true) });
    }, 15);
  });
  // 2,6 saniyelik yavaş çekiş: nefes sürerken gıcırtı en güçlü hâline çıkar
  for (let k = 1; k <= 8; k += 0.25) {
    await dokun('touchMove', k);
    await page.waitForTimeout(90);
  }
  const olcum = await page.evaluate(() => {
    const w = /** @type {any} */ (window);
    clearInterval(w.__zamanlayici);
    return w.__olcum;
  });
  const enCok = (/** @type {(o: any) => number} */ f) => Math.max(...olcum.map(f));
  const tepe = { nefes: enCok((o) => o.nefes), gicirti: enCok((o) => o.gicirti), toplam: enCok((o) => o.nefes + o.gicirti) };
  console.log('çekiş kazancı', JSON.stringify(tepe));
  // Alt sınırlar ölçümün gerçekten ses gördüğünü kanıtlar
  expect(tepe.nefes).toBeGreaterThan(0.2);
  expect(tepe.gicirti).toBeGreaterThan(0.15);
  expect(tepe.toplam).toBeLessThanOrEqual(0.8);
  expect(tepe.nefes).toBeLessThanOrEqual(0.4);
  expect(tepe.gicirti).toBeLessThan(0.35);
});

test('ses kapalıyken çekiş hiç ses kaynağı kurmaz', async ({ page }) => {
  await sesiDinle(page);
  await page.addInitScript(() => window.localStorage.setItem('kiris_ses_v1', '0'));
  await oyunuAc(page);
  const parmak = await dokunmaGirdisi(page);
  await parmak.bas();
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => /** @type {any} */ (window).__kaynaklar.length)).toBe(0);
  await parmak.birak();
});
