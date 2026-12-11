// @ts-check
// Yalnız klavyeyle oyun: atış, açı, iptal, kısayollar, gün sonu odağı.
const {
  test, expect, oyunuAc, adimla, durum, kayitOku, klavyeGirdisi, okAtSahte, inisiBekleSahte, gunuBitirSahte,
} = require('./yardimci');

test.beforeEach(async ({ page }) => {
  await oyunuAc(page, { sahteSaat: true });
});

test('Boşluk ile atış: 4.0 sn tut, bırak; ilk iki taş oyunun verdiği açıyla vurulur', async ({ page }) => {
  const klavye = klavyeGirdisi(page);
  await klavye.bas();
  await adimla(page, 2000);
  expect((await durum(page)).rehber).toMatch(/^Nefes alınıyor\.\.\. \(2\.0 \/ 4\.0 sn\) • 26° açı/);
  await adimla(page, 2000);
  expect((await durum(page)).rehber).toMatch(/^★ Tam kıvamında! \(4\.0 \/ 4\.0 sn\)/);
  await klavye.birak();
  await adimla(page, 100);
  expect((await durum(page)).rehber).toMatch(/^Nefes veriliyor/);

  const birinci = await inisiBekleSahte(page, 1);
  expect(birinci.rehber).toContain('Siftah Taşı vuruldu');
  expect(birinci.tas).toBe('1 / 5 Taş');

  const ikinci = await okAtSahte(page, klavye, 2);
  expect(ikinci.rehber).toContain('Sabır Taşı vuruldu');
  expect(ikinci.tas).toBe('2 / 5 Taş');
  expect(ikinci.hedef).toBe('Hedef: Sükûnet Taşı (620 gez)');
});

test('ilk ok: sonuç rehberde ve ekran okuyucu duyurusunda', async ({ page }) => {
  const sonuc = await okAtSahte(page, klavyeGirdisi(page), 1);
  expect(sonuc.rehber).toMatch(/Siftah Taşı vuruldu \(\d+ gez • %100 uyum\)/);
  expect(sonuc.altRehber).toBe('Yeni Hedef: Sabır Taşı (500 gez • ±30 gez)');
  expect(sonuc.duyuru).toBe(`${sonuc.rehber}. ${sonuc.altRehber}`);
  expect(sonuc.ok).toBe('2 / 10');
});

test('Esc çekişi ok harcamadan indirir ve duyurur', async ({ page }) => {
  const klavye = klavyeGirdisi(page);
  await klavye.bas();
  await adimla(page, 1500);
  await page.keyboard.press('Escape');
  await adimla(page, 100);
  const d = await durum(page);
  expect(d.rehber).toBe('Yay indirildi • Hedef: Siftah Taşı (360 gez • ±38 gez)');
  expect(d.duyuru).toBe(d.rehber);
  expect(d.ok).toBe('1 / 10');
  await klavye.birak();
  await adimla(page, 300);
  expect((await durum(page)).ok).toBe('1 / 10');
});

test('0.18 saniyeden kısa basış ok harcamaz', async ({ page }) => {
  const klavye = klavyeGirdisi(page);
  await klavye.bas();
  await adimla(page, 150);
  await klavye.birak();
  await adimla(page, 500);
  const d = await durum(page);
  expect(d.rehber).toContain('Yay indirildi');
  expect(d.ok).toBe('1 / 10');
});

test('10 saniye unutulan çekiş ok harcamadan gevşer', async ({ page }) => {
  const klavye = klavyeGirdisi(page);
  await klavye.bas();
  await adimla(page, 4400);
  expect((await durum(page)).rehber).toMatch(/^Kol yoruluyor, yay titriyor! \(4\.4 sn\)/);
  await adimla(page, 5700);
  const d = await durum(page);
  expect(d.rehber).toBe('Kol dinlendirildi • Yay ok harcanmadan gevşetildi');
  expect(d.ok).toBe('1 / 10');
  await klavye.birak();
  await adimla(page, 300);
  expect((await durum(page)).ok).toBe('1 / 10');
});

test('↑/↓ kepaze açısını değiştirir ve rehberde gösterir', async ({ page }) => {
  await page.keyboard.press('ArrowUp');
  await adimla(page, 100);
  expect((await durum(page)).rehber).toBe('Açı: 27° • Hedef: Siftah Taşı (360 gez)');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await adimla(page, 100);
  expect((await durum(page)).rehber).toBe('Açı: 25° • Hedef: Siftah Taşı (360 gez)');
  for (let k = 0; k < 10; k++) await page.keyboard.press('ArrowDown');
  await adimla(page, 100);
  expect((await durum(page)).rehber).toContain('Açı: 22°');
});

test('M sesi, V sabahı değiştirir; V seçimi deftere yazılır', async ({ page }) => {
  expect((await durum(page)).ses).toBe('Ses Açık');
  await page.keyboard.press('KeyM');
  expect((await durum(page)).ses).toBe('Sessiz');
  await page.keyboard.press('KeyM');
  expect((await durum(page)).ses).toBe('Ses Açık');

  expect((await durum(page)).sabah).toBe('Seher');
  await page.keyboard.press('KeyV');
  expect((await durum(page)).sabah).toBe('Gökdere Sisi');
  expect(JSON.parse(String(await kayitOku(page))).lastMorningIdx).toBe(1);
});

test('Tab ile düğmeye gelince Boşluk düğmeyi çalıştırır, yayı germez', async ({ page }) => {
  await page.keyboard.press('Tab');
  await expect(page.locator('#locationToggleBtn')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#seasonToggleBtn')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#soundToggleBtn')).toBeFocused();
  await page.keyboard.press('Space');
  await adimla(page, 300);
  const d = await durum(page);
  expect(d.ses).toBe('Sessiz');
  expect(d.rehber).not.toMatch(/Nefes alınıyor|Yay indirildi/);
  await expect(page.locator('#soundToggleBtn')).toBeFocused();
});

test('klavyeyle başlayan nefesi fare tıklaması bırakmaz', async ({ page }) => {
  const klavye = klavyeGirdisi(page);
  await klavye.bas();
  await adimla(page, 1000);
  await page.mouse.click(640, 400);
  await adimla(page, 200);
  const d = await durum(page);
  expect(d.rehber).toMatch(/^Nefes alınıyor\.\.\. \(1\.[2-4] \/ 4\.0 sn\)/);
  expect(d.ok).toBe('1 / 10');
  await page.keyboard.press('Escape');
  await klavye.birak();
});

test('gün sonu klavyeyle: odak "Yeni Gün"de, Tab özetin içinde kalır, oklar taş seçer, Enter yeni günü başlatır', async ({ page }) => {
  const klavye = klavyeGirdisi(page);
  await gunuBitirSahte(page, klavye);
  await adimla(page, 200);
  await expect(page.locator('#restartBtn')).toBeFocused();
  await expect(page.locator('#restartBtn')).not.toHaveClass(/quiet-focus/);

  // Tab: son öğeden ilk taş düğmesine, Shift+Tab geri
  await page.keyboard.press('Tab');
  await expect(page.locator('#stoneSealsRow button').first()).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.locator('#restartBtn')).toBeFocused();

  // → ilk taşı seçer ve notta taşın hikâyesini gösterir
  await page.keyboard.press('ArrowRight');
  const ilkTas = page.locator('#stoneSealsRow button').first();
  await expect(ilkTas).toBeFocused();
  await expect(ilkTas).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#endReflection')).toContainText('Siftah Taşı (360 gez)');

  // Esc seçimi temizler, odak "Yeni Gün"e döner
  await page.keyboard.press('Escape');
  await expect(ilkTas).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#restartBtn')).toBeFocused();

  await page.keyboard.press('Enter');
  await adimla(page, 300);
  const d = await durum(page);
  expect(d.gunTamam).toBe(false);
  expect(d.ok).toBe('1 / 10');
  expect(JSON.parse(String(await kayitOku(page))).sessions).toBe(1);
});

test('son oktan hemen sonra R: hayalet gün yazılmaz, biten gün deftere bir kez işlenir', async ({ page }) => {
  const klavye = klavyeGirdisi(page);
  for (let n = 1; n <= 10; n++) await okAtSahte(page, klavye, n, { tutMs: 400 });
  // Özet 1.8 sn sonra açılacak; ondan önce R
  await adimla(page, 500);
  expect((await durum(page)).gunTamam).toBe(false);
  await page.keyboard.press('KeyR');
  await adimla(page, 3000);
  const d = await durum(page);
  expect(d.gunTamam).toBe(false);
  expect(d.ok).toBe('1 / 10');
  const kayit = JSON.parse(String(await kayitOku(page)));
  expect(kayit.sessions).toBe(1);
  expect(kayit.totalArrows).toBe(10);
});
