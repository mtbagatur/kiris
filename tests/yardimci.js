// @ts-check
// Kiriş testlerinin ortak araçları.
// Oyun durumu kapalı kapsamda durur; testler oyuna kanca eklemez, sonucu ekrandaki metinlerden okur.
const { test: base, expect } = require('@playwright/test');

const KAYIT_ANAHTARI = 'kiris_defter_v1';
const TOPLAM_OK = 10;
/** @type {WeakSet<object>} */
const sahteSaatliler = new WeakSet();
const SAHTE_BASLANGIC = new Date('2026-12-04T06:30:00+03:00').getTime();

const test = base.extend({
  // Her testte konsol hatası, sayfa hatası, başarısız istek ve dışarı giden istek toplanır; hepsi sıfır olmalı.
  sorunlar: [async ({ page, baseURL }, use) => {
    /** @type {string[]} */
    const sorunlar = [];
    page.on('console', (m) => {
      if (m.type() === 'error') sorunlar.push(`konsol: ${m.text()}`);
    });
    page.on('pageerror', (e) => sorunlar.push(`sayfa hatası: ${e.message}`));
    page.on('requestfailed', (r) => sorunlar.push(`istek başarısız: ${r.url()}`));
    page.on('response', (r) => {
      if (r.status() >= 400) sorunlar.push(`HTTP ${r.status()}: ${r.url()}`);
    });
    page.on('request', (r) => {
      const u = r.url();
      const yerel = u.startsWith(String(baseURL)) || u.startsWith('data:') || u.startsWith('blob:') || u.startsWith('about:');
      if (!yerel) sorunlar.push(`dış istek: ${u}`);
    });
    await use(sorunlar);
    expect(sorunlar, 'konsol, sayfa ya da ağ hatası olmamalı').toEqual([]);
  }, { auto: true }],
});

/**
 * Oyunu açar. sahteSaat verilirse zaman durdurulur ve yalnız adimla() ile ilerler:
 * süreye bağlı kurallar (4.0 sn, 0.18 sn, 10 sn) makine yükünden bağımsız sınanır.
 * @param {import('@playwright/test').Page} page
 * @param {{ sahteSaat?: boolean }} [secenek]
 */
async function oyunuAc(page, { sahteSaat = false } = {}) {
  // KIRIS_CPU_YAVASLAT=6 gibi bir sayı: yavaş cihazı (CI makinesi, eski telefon) bu kadar kat yavaşlatarak sınar
  const yavaslat = Number(process.env.KIRIS_CPU_YAVASLAT) || 1;
  if (yavaslat > 1) {
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: yavaslat });
  }
  if (sahteSaat) {
    sahteSaatliler.add(page);
    await page.clock.install({ time: SAHTE_BASLANGIC });
  }
  await page.goto('/index.html');
  await expect(page.locator('#gameCanvas')).toBeVisible();
  if (sahteSaat) {
    await page.clock.pauseAt(SAHTE_BASLANGIC + 60000);
    await adimla(page, 200);
  }
}

/**
 * Sahte saati ilerletir. Oyun kare başına en çok 50 ms saydığı için her 50 ms'lik adım bir karedir
 * (saniyede 20 kare çizen yavaş bir cihaz gibi).
 * @param {import('@playwright/test').Page} page
 * @param {number} ms
 */
async function adimla(page, ms) {
  const adim = Math.ceil(ms / 50);
  for (let k = 0; k < adim; k++) await page.clock.fastForward(50);
}

/** @param {import('@playwright/test').Page} page */
function durum(page) {
  return page.evaluate(() => {
    const metin = (id) => (document.getElementById(id) || { textContent: '' }).textContent || '';
    return {
      rehber: metin('guideMain'),
      altRehber: metin('guideSub'),
      hedef: metin('targetStoneText'),
      pay: metin('targetTierTag'),
      ok: metin('arrowCountText'),
      tas: metin('conqueredBadge'),
      ruzgar: metin('windText'),
      sabah: metin('seasonLabel'),
      ses: metin('soundLabel'),
      duyuru: metin('srStatus'),
      gunTamam: document.getElementById('endModal').classList.contains('visible'),
      odak: document.activeElement ? document.activeElement.id || document.activeElement.tagName : '',
    };
  });
}

/** @param {import('@playwright/test').Page} page */
function kayitOku(page) {
  return page.evaluate((anahtar) => window.localStorage.getItem(anahtar), KAYIT_ANAHTARI);
}

/**
 * Sayfa açılmadan önce kayıt verisini yazar (null: anahtar yok). Yeniden yüklemede tekrar yazmaz.
 * @param {import('@playwright/test').Page} page
 * @param {string | null} deger
 */
async function kayitYaz(page, deger) {
  await page.addInitScript(([anahtar, veri]) => {
    if (window.sessionStorage.getItem('__test_kayit')) return;
    window.sessionStorage.setItem('__test_kayit', '1');
    if (veri === null) window.localStorage.removeItem(anahtar);
    else window.localStorage.setItem(anahtar, veri);
  }, /** @type {[string, string | null]} */ ([KAYIT_ANAHTARI, deger]));
}

// --- Girdi sürücüleri: hepsi aynı arayüzü verir (bas, surukle, birak) ---
// Fare ve dokunma yayı oyuncunun elinden geriye çeker: çekiş gücü sürükleme uzaklığıyla, açı sürükleme
// eğimiyle belirlenir (4.0 sn tutmak değil). bas() yayın yanında basar ve tam çekişe (güç %100) kadar geri çeker.

const CEKIS_PX = 130; // tam çekişten (en çok 110 px) uzun

/** Kemankeşin yayının ekrandaki yeri (oyun, yalnız bu çevredeki basışı çekiş sayar). @param {import('@playwright/test').Page} page */
function yayNoktasi(page) {
  return page.evaluate(() => {
    const x = innerWidth < 600 ? Math.min(148, Math.max(100, innerWidth * 0.38)) : Math.min(134, Math.max(70, innerWidth * 0.125));
    const kisa = innerHeight < 520;
    const y = innerHeight * (kisa ? 0.735 : 0.795) - (kisa ? 26 : 40) + Math.sin(x * 0.0042) * 8 + Math.cos(x * 0.0105) * 4;
    return { x: x + 18, y: y - 52 };
  });
}

/**
 * Basışla birlikte rehber, oyunun o taş için verdiği açıyı yazar ("... • 31° açı", sonra "... • 31° nişan").
 * Önceki taştan sonra kepaze yeni açıya yaylanarak gelir; yavaş makinede bu, basıştan sonra da sürer.
 * Bu yüzden açı, art arda birkaç okumada değişmeyene (yerleşene) kadar beklenir; sonra çekiş o açıda yapılır.
 * @param {import('@playwright/test').Page} page
 */
async function verilenAci(page) {
  const oku = () => page.evaluate(() => {
    const m = /(\d+)° (?:açı|nişan)/.exec((document.getElementById('guideMain') || {}).textContent || '');
    return m ? Number(m[1]) : null;
  });
  let son = null;
  let ayni = 0;
  // Sahte saatte kareler yalnız adimla() ile ilerler; bekleme süreyi kaydırır, bu yüzden tek okuma yeter
  const denemeSayisi = sahteSaatliler.has(page) ? 1 : 400;
  for (let k = 0; k < denemeSayisi && ayni < 6; k++) {
    const a = await oku();
    ayni = a !== null && a === son ? ayni + 1 : 0;
    son = a;
    await page.waitForTimeout(40);
  }
  return son === null ? 26 : son;
}

/** Oyun basışı kabul etti mi (uçuş ve yerleşme sürerken basış yok sayılır; çekiş tutamacı görünür olur). @param {import('@playwright/test').Page} page */
function cekisBasladi(page) {
  return page.evaluate(() => !document.getElementById('pullHandle').hidden);
}

/** @param {number} aci derece @param {number} dy açı sapması (piksel): eksi = daha yatay */
function cekisHedefi(yay, aci, dy) {
  return { x: yay.x - CEKIS_PX, y: yay.y + CEKIS_PX * Math.tan((aci * Math.PI) / 180) + dy };
}

/** @param {import('@playwright/test').Page} page */
function fareGirdisi(page) {
  /** @type {{x:number,y:number}} */
  let yay = { x: 0, y: 0 };
  let aci = 26;
  return {
    bas: async () => {
      yay = await yayNoktasi(page);
      for (let deneme = 0; deneme < 80; deneme++) {
        await page.mouse.move(yay.x, yay.y);
        await page.mouse.down();
        if (await cekisBasladi(page)) break;
        await page.mouse.up();
        await page.waitForTimeout(100);
        await adimla(page, 100).catch(() => {}); // sahte saat yoksa gerçek zaman zaten akar
      }
      aci = await verilenAci(page);
      const h = cekisHedefi(yay, aci, 0);
      await page.mouse.move(h.x, h.y, { steps: 4 });
    },
    /** @param {number} dy yukarı sürükleme eksi */
    surukle: (dy) => {
      const h = cekisHedefi(yay, aci, dy);
      return page.mouse.move(h.x, h.y, { steps: 3 });
    },
    birak: () => page.mouse.up(),
  };
}

/** @param {import('@playwright/test').Page} page */
function klavyeGirdisi(page) {
  return {
    bas: () => page.keyboard.down('Space'),
    surukle: async () => {},
    birak: () => page.keyboard.up('Space'),
  };
}

/**
 * Gerçek dokunma olayları (CDP). Bağlam hasTouch ile açılmış olmalı.
 * @param {import('@playwright/test').Page} page
 */
async function dokunmaGirdisi(page) {
  const cdp = await page.context().newCDPSession(page);
  /** @type {{x:number,y:number}} */
  let yay = { x: 0, y: 0 };
  let aci = 26;
  /** @param {{x:number,y:number}} n */
  const dokun = (tip, n) => cdp.send('Input.dispatchTouchEvent', { type: tip, touchPoints: n ? [{ x: n.x, y: n.y, id: 1 }] : [] });
  return {
    bas: async () => {
      yay = await yayNoktasi(page);
      for (let deneme = 0; deneme < 80; deneme++) {
        await dokun('touchStart', yay);
        if (await cekisBasladi(page)) break;
        await dokun('touchEnd', null);
        await page.waitForTimeout(100);
        await adimla(page, 100).catch(() => {}); // sahte saat yoksa gerçek zaman zaten akar
      }
      aci = await verilenAci(page);
      await dokun('touchMove', cekisHedefi(yay, aci, 0));
    },
    /** @param {number} dy */
    surukle: (dy) => dokun('touchMove', cekisHedefi(yay, aci, dy)),
    birak: () => dokun('touchEnd', null),
  };
}

/**
 * Gerçek zamanda bir ok: basılı tut, rehber "Tam kıvamında" deyince bırak, ok yere inene kadar bekle.
 * Sabit bekleme yok; ekrandaki durum yoklanır.
 * @param {import('@playwright/test').Page} page
 * @param {{ bas: () => Promise<any>, birak: () => Promise<any> }} girdi
 * @param {number} okNo 1..10
 */
async function okAtGercek(page, girdi, okNo) {
  for (let deneme = 1; deneme <= 3; deneme++) {
    await girdi.bas();
    await page.waitForFunction(
      () => /kıvamında|Çekiş %100|yoruluyor|indirildi|dinlendirildi/.test((document.getElementById('guideMain') || {}).textContent || ''),
      null,
      { polling: 25, timeout: 20000 }
    );
    await girdi.birak();
    const d = await durum(page);
    // Makine çok yüklüyse çekiş 10 sn sınırına takılıp ok harcanmadan inebilir; o zaman yeniden denenir
    if (!/indirildi|dinlendirildi/.test(d.rehber)) break;
    if (deneme === 3) throw new Error(`${okNo}. ok üç denemede de bırakılamadı: ${d.rehber}`);
  }
  if (okNo < TOPLAM_OK) {
    await expect(page.locator('#arrowCountText')).toHaveText(`${okNo + 1} / ${TOPLAM_OK}`, { timeout: 30000 });
  } else {
    await expect(page.locator('#endModal')).toHaveClass(/visible/, { timeout: 30000 });
  }
  return durum(page);
}

/**
 * Sahte saatle bir ok: tam tutMs kadar basılı tutar, bırakır, ok yere inene kadar kareleri ilerletir.
 * @param {import('@playwright/test').Page} page
 * @param {{ bas: () => Promise<any>, surukle: (dy: number) => Promise<any>, birak: () => Promise<any> }} girdi
 * @param {number} okNo 1..10
 * @param {{ tutMs?: number, surukleDy?: number }} [secenek]
 */
async function okAtSahte(page, girdi, okNo, { tutMs = 4000, surukleDy = 0 } = {}) {
  await girdi.bas();
  if (surukleDy) await girdi.surukle(surukleDy);
  await adimla(page, tutMs);
  await girdi.birak();
  return inisiBekleSahte(page, okNo);
}

/**
 * Sahte saatte uçan ok yere inene kadar kareleri ilerletir.
 * @param {import('@playwright/test').Page} page
 * @param {number} okNo 1..10
 */
async function inisiBekleSahte(page, okNo) {
  for (let k = 0; k < 40; k++) {
    await adimla(page, 250);
    const d = await durum(page);
    const indi = okNo < TOPLAM_OK ? d.ok === `${okNo + 1} / ${TOPLAM_OK}` : !/veriliyor|Breathe out/.test(d.rehber);
    if (indi) return d;
  }
  throw new Error(`${okNo}. ok 10 sn oyun zamanında yere inmedi`);
}

/**
 * Sahte saatle günü bitirir: kalan okları kısa çekişlerle atar ve "Gün tamam" açılana kadar ilerletir.
 * @param {import('@playwright/test').Page} page
 * @param {{ bas: () => Promise<any>, surukle: (dy: number) => Promise<any>, birak: () => Promise<any> }} girdi
 * @param {number} [ilkOk]
 */
async function gunuBitirSahte(page, girdi, ilkOk = 1) {
  for (let n = ilkOk; n <= TOPLAM_OK; n++) await okAtSahte(page, girdi, n, { tutMs: 400 });
  await adimla(page, 2000);
  await expect(page.locator('#endModal')).toHaveClass(/visible/);
}

module.exports = {
  test,
  expect,
  KAYIT_ANAHTARI,
  TOPLAM_OK,
  oyunuAc,
  adimla,
  durum,
  kayitOku,
  kayitYaz,
  fareGirdisi,
  klavyeGirdisi,
  dokunmaGirdisi,
  okAtGercek,
  okAtSahte,
  inisiBekleSahte,
  gunuBitirSahte,
};
