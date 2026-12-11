// @ts-check
// Tam tur, gerçek zamanda: aç → 10 ok → "Gün tamam" → "Yeni Gün".
const { test, expect, TOPLAM_OK, oyunuAc, durum, kayitOku, fareGirdisi, okAtGercek } = require('./yardimci');

test('tam tur: açılış, 10 ok, "Gün tamam", "Yeni Gün"', async ({ page }) => {
  await oyunuAc(page);
  await expect(page).toHaveTitle(/Kiriş/);

  const ilk = await durum(page);
  expect(ilk.ok).toBe('1 / 10');
  expect(ilk.hedef).toBe('Hedef: Siftah Taşı (360 gez)');
  expect(ilk.tas).toBe('0 / 5 Taş');
  expect(ilk.gunTamam).toBe(false);
  expect(await kayitOku(page)).toBeNull();

  const fare = fareGirdisi(page);

  // İlk iki taşta oyun açıyı kendi verir: 4.0 sn'lik nefes yeterlidir
  const birinci = await okAtGercek(page, fare, 1);
  expect(birinci.rehber).toContain('Siftah Taşı vuruldu');
  expect(birinci.tas).toBe('1 / 5 Taş');
  expect(birinci.hedef).toBe('Hedef: Sabır Taşı (500 gez)');

  const ikinci = await okAtGercek(page, fare, 2);
  expect(ikinci.rehber).toContain('Sabır Taşı vuruldu');
  expect(ikinci.tas).toBe('2 / 5 Taş');
  expect(ikinci.hedef).toBe('Hedef: Sükûnet Taşı (620 gez)');

  for (let n = 3; n <= TOPLAM_OK; n++) {
    await okAtGercek(page, fare, n);
  }

  // Gün tamam: özet açık, odak "Yeni Gün"de, gün deftere bir kez işlenmiş
  await expect(page.locator('#endTitle')).toHaveText('Gün tamam');
  await expect(page.locator('#restartBtn')).toBeFocused();
  await expect(page.locator('#statStones')).toContainText('/ 5 taş');
  await expect(page.locator('#defterLeft')).toContainText('1. Gün');
  await expect(page.locator('#stoneSealsRow button')).toHaveCount(5);

  const kayit = JSON.parse(String(await kayitOku(page)));
  expect(kayit.sessions).toBe(1);
  expect(kayit.totalArrows).toBe(10);
  expect(kayit.totalStones).toBeGreaterThanOrEqual(2);
  expect(kayit.bestGez).toBeGreaterThanOrEqual(470);
  expect(kayit.conqueredStones).toMatchObject({ 360: true, 500: true });

  // Yeni Gün: sayaçlar sıfırlanır, bir sonraki sabaha geçilir, defter aynı kalır
  const sabahOnce = (await durum(page)).sabah;
  await page.locator('#restartBtn').click();
  await expect(page.locator('#endModal')).not.toHaveClass(/visible/);
  const yeni = await durum(page);
  expect(yeni.ok).toBe('1 / 10');
  expect(yeni.tas).toBe('0 / 5 Taş');
  expect(yeni.hedef).toBe('Hedef: Siftah Taşı (360 gez)');
  expect(yeni.sabah).not.toBe(sabahOnce);
  expect(JSON.parse(String(await kayitOku(page))).sessions).toBe(1);
});
