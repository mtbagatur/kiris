// @ts-check
// Kayıt sağlamlığı: kiris_defter_v1 eksik, bozuk, eski ya da yazılamaz olsa da oyun açılır ve oynanır.
const {
  test, expect, oyunuAc, adimla, durum, kayitOku, kayitYaz, klavyeGirdisi, fareGirdisi, okAtSahte, gunuBitirSahte,
} = require('./yardimci');

/** Oyun döngüsü çalışıyor mu: kısa bir çekiş başlar, sayaç ilerler, Esc ile ok harcanmadan iner. */
async function donguCalisiyor(page) {
  const klavye = klavyeGirdisi(page);
  await klavye.bas();
  await adimla(page, 600);
  const cekis = await durum(page);
  expect(cekis.rehber).toMatch(/^Nefes alınıyor\.\.\. \(0\.[4-7] \/ 4\.0 sn\)/);
  await page.keyboard.press('Escape');
  await klavye.birak();
  await adimla(page, 100);
  const sonra = await durum(page);
  expect(sonra.rehber).toContain('Yay indirildi');
  expect(sonra.ok).toBe('1 / 10');
}

test('kayıt yokken oyun ilk gün gibi açılır ve hiçbir şey yazmaz', async ({ page }) => {
  await oyunuAc(page, { sahteSaat: true });
  const d = await durum(page);
  expect(d.ok).toBe('1 / 10');
  expect(d.sabah).toBe('Seher');
  expect(d.rehber).toContain('Yayı ger');
  await donguCalisiyor(page);
  expect(await kayitOku(page)).toBeNull();
});

const BOZUK_KAYITLAR = [
  ['yarım JSON', '{"sessions": 3, "bestGez"'],
  ['boş metin', ''],
  ['null', 'null'],
  ['dizi', '[1,2,3]'],
  ['düz metin', '"merhaba"'],
  ['sayı', '42'],
  ['eksi sabah sırası', '{"lastMorningIdx":-1}'],
  ['kesirli sabah sırası', '{"lastMorningIdx":1.5}'],
  ['dev sabah sırası', '{"lastMorningIdx":1e308}'],
  ['yanlış türler', '{"sessions":"abc","totalArrows":-5,"bestGez":1e99,"totalStones":null,"totalBull":{}}'],
  ['taş alanları yanlış türde', '{"conqueredStones":"hepsi","bullStones":[360,500]}'],
  ['taş alanları null', '{"conqueredStones":null,"bullStones":null}'],
  ['iç içe çöp', '{"sessions":{"a":[1,{"b":null}]},"conqueredStones":{"360":{"x":1},"__proto__":{"y":2}}}'],
  ['çok büyük veri', JSON.stringify({ sessions: 2, cop: 'x'.repeat(300000) })],
];

for (const [ad, veri] of BOZUK_KAYITLAR) {
  test(`bozuk kayıt (${ad}) oyunu durdurmaz`, async ({ page }) => {
    await kayitYaz(page, veri);
    await oyunuAc(page, { sahteSaat: true });
    const d = await durum(page);
    expect(d.ok).toBe('1 / 10');
    expect(d.hedef).toBe('Hedef: Siftah Taşı (360 gez)');
    expect(['Seher', 'Gökdere Sisi', 'Uludağ Karı', 'Bursa Baharı']).toContain(d.sabah);
    await donguCalisiyor(page);
  });
}

test('eski kayıt açılır, alanları korunur ve gün sonunda üstüne eklenir', async ({ page }) => {
  const eski = {
    sessions: 3,
    totalArrows: 30,
    bestGez: 512,
    totalStones: 4,
    totalBull: 1,
    lastMorningIdx: 2,
    conqueredStones: { 360: true, 500: true },
    bullStones: { 360: true },
  };
  await kayitYaz(page, JSON.stringify(eski));
  await oyunuAc(page, { sahteSaat: true });
  expect((await durum(page)).sabah).toBe('Uludağ Karı');

  const fare = fareGirdisi(page);
  const birinci = await okAtSahte(page, fare, 1);
  expect(birinci.rehber).toContain('Siftah Taşı vuruldu');
  await gunuBitirSahte(page, fare, 2);

  await expect(page.locator('#defterLeft')).toContainText('4. Gün');
  const yeni = JSON.parse(String(await kayitOku(page)));
  expect(yeni.sessions).toBe(4);
  expect(yeni.totalArrows).toBe(40);
  expect(yeni.bestGez).toBeGreaterThanOrEqual(512);
  expect(yeni.totalStones).toBeGreaterThanOrEqual(5);
  expect(yeni.totalBull).toBeGreaterThanOrEqual(1);
  expect(yeni.lastMorningIdx).toBe(2);
  expect(yeni.conqueredStones).toMatchObject({ 360: true, 500: true });
  expect(yeni.bullStones).toMatchObject({ 360: true });

  // Sayfa yenilenince kayıt aynen geri gelir
  const yazilan = await kayitOku(page);
  await page.reload();
  await expect(page.locator('#gameCanvas')).toBeVisible();
  expect(await kayitOku(page)).toBe(yazilan);
  expect((await durum(page)).sabah).toBe('Uludağ Karı');
});

test('depolama yazılamıyorsa (dolu ya da kapalı) oyun yine de oynanır ve gün biter', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = function () {
      throw new DOMException('kota doldu', 'QuotaExceededError');
    };
  });
  await oyunuAc(page, { sahteSaat: true });
  await page.keyboard.press('KeyV');
  await gunuBitirSahte(page, fareGirdisi(page));
  await expect(page.locator('#endTitle')).toHaveText('Gün tamam');
  await expect(page.locator('#defterLeft')).toContainText('1. Gün');
  expect(await kayitOku(page)).toBeNull();
});

test('depolama okunamıyorsa (erişim yasak) oyun açılır', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = function () {
      throw new DOMException('erişim yok', 'SecurityError');
    };
  });
  await oyunuAc(page, { sahteSaat: true });
  expect((await durum(page)).ok).toBe('1 / 10');
  await donguCalisiyor(page);
});
