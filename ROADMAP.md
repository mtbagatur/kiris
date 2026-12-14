# Kiriş — Gece Geliştirme Yol Haritası (`ROADMAP.md`)

CSP & Kısıtlar: Tek `<script>` bloğu, inline event handler (`onclick=` vb.) yok, `eval`/`new Function` yok, harici kaynak/CDN/font yok, çevrimdışı çalışır.

---

## Sıradaki Adımlar (Öncelik Sırasıyla)

### 1. İlk 30 Saniye: Okumadan Anlaşılan Görsel Öğretici
- **Ne:** Oyuncu hiçbir metin okumadan ilk 30 saniyede "basılı tut = nefes al ve yayı ger (4 sn) / dikey kaydır = açı ver / bırak = ok çıksın" mekaniğini görsel olarak anlasın.
- **Nasıl:** İlk okta (`arrowIndex === 0` ve `IDLE` iken) kemankeşin yanında kendi kendine 4 saniyede nefes alıp veren **hayalet nefes rehberi (`drawFirst30sVisualCoach`: nabız rozeti, büyüyen hayalet nefes halkası ve zarif uçuş önizleme kavisi)** gösterilir; ilk dokunuşla sessizce kaybolur.
- **Bitti Ölçütü:** `index.html` açıldığında hiçbir yazı okunmasa bile görsel animasyon basılı tutma ve bırakma ritmini anlatır; ilk atışla kaybolur.
- **Durum:** ☑

### 2. His: Yay Gerilmesi, Bırakış, Uçuş, İsabet, Ses ve Hafif Titreşim
- **Ne:** Yay gerilmesi, kiriş bırakışı, okun uçuş fiziği, toprağa/taşa isabet anı, çok katmanlı Web Audio ve kapatılabilir hafif dokunsal titreşim (`navigator.vibrate`).
- **Nasıl:**
  - Kiriş bırakışında kemankeşin elinde ve yayda mikro geri tepme (`recoilOffset`) + kiriş tınlama salınımı (`stringVibTime`).
  - Web Audio: Rüzgâr şiddetine duyarlı vadi uğultusu, yaprak hışırtısı, vadi yankılı seher kuşları (kumru, bülbül), 4.0 sn harmonik kıvam akoru, ok vınlaması ve taş isabetinde kudüm + ney tınısı.
  - Titreşim (`haptics`): Mobil cihazlarda `navigator.vibrate` varsa 4.0 sn kıvam eşiğinde (`12ms`), ok çıkışında (`18ms`) ve taş fethinde (`[20, 45, 30]`) dokunsal geri bildirim (ses düğmesiyle birlikte açılır/kapanır).
- **Bitti Ölçütü:** Ses ve titreşim kontrolleri hatasız çalışır, `navigator.vibrate` desteklemeyen tarayıcıda hata vermez.
- **Durum:** ☑

### 3. Görsel ve `mobile-native` Kusursuzluğu
- **Ne:** Işığın seherden sabaha akışı, Bursa/Uludağ atmosfer derinliği, okunabilir arayüz, `mobile-native` kurallarına tam uyum.
- **Nasıl:**
  - `viewport` meta etiketinden `user-scalable=no` ve `maximum-scale=1.0` kaldırılıp `viewport-fit=cover` ve `<meta name="theme-color" content="#060a14">` eklendi.
  - `-webkit-tap-highlight-color: transparent`, `overscroll-behavior: none`, `100dvh` ve `env(safe-area-inset-*)` güvenli alan boşlukları uygulandı.
  - 1. oktan 10. oka ilerledikçe gökyüzü, sis, Bursa ev ışıkları, minare kandilleri ve dağ gölgeleri doğal olarak şafaktan sabah aydınlığına evrilir.
- **Bitti Ölçütü:** `390x844` (iPhone), `375x667`, `320x568` ve `1280x800` boyutlarında 0 taşma, 0 `impeccable detect` uyarısı.
- **Durum:** ☑

### 4. Çeşitlilik ama Sadelik: 4 Uludağ Sabahı & Sakin Kemankeş Defteri (`localStorage`)
- **Ne:** Farklı sabah atmosferleri (Seher, Gökdere Sisi, Keşiş Karı, Bursa Baharı), rüzgâr okuma derinliği ve `localStorage`'da tutulan bağımlılık yapmayan sakin **Kemankeş Defteri**.
- **Nasıl:**
  - **4 Sabah Atmosferi (`MORNING_MODES`):** Her yeni şafakta veya üst bardaki sabah seçicisiyle (`V` tuşu / ay-güneş butonu) değişen 4 atmosfer: *Uludağ Seheri*, *Gökdere Sisi*, *Keşiş Dağı Karı* ve *Yeşil Bursa Baharı*.
  - **Kemankeş Defteri (`localStorage`):** Günlük seri, ceza veya FOMO olmadan yalnızca bugüne kadar tamamlanan şafak sayısı, toplam uğurlanan ok, en uzak atış (`gez`) ve fethedilen nişan taşlarının sakin kaydı ("Gün tamam" ekranında `#defterSummary` satırı).
- **Bitti Ölçütü:** 4 sabah modu görsel olarak ayrışır, `localStorage` devre dışı/gizli sekmede bile hata vermeden çalışır.
- **Durum:** ☑

### 5. Sona Sakin Kapanış: "Gün tamam" ve Huzur Notu
- **Ne:** 10 ok sonunda kısa özet, vadi haritası, nefes uyumu, **"Gün tamam"** ekranı ve doğrulanmış dingin kemankeş/tefekkür notu.
- **Nasıl:** Nefes uyumu, fethedilen taşlar, Kemankeş Defteri özeti ve tarihsel kemankeş geleneğine uygun sakin kapanış cümlesi (`REFLECTIONS`).
- **Bitti Ölçütü:** 10. ok sonunda modal pürüzsüz açılır, klavye (`R` / `Enter` / `Space`) ve dokunmatikle kontrol edilir.
- **Durum:** ☑

### 6. Erişilebilirlik ve Performans
- **Ne:** Klavye ile tam kontrol (`Boşluk`, `↑`/`↓`, `Esc`, `M`, `V`, `R`), 60 FPS, düşük güçlü telefonda akıcı çizim, yüksek kontrast ve `prefers-reduced-motion` uyumu.
- **Nasıl:**
  - `audit.md` uyarınca `prefers-reduced-motion: reduce` modunda `0.01ms` sert kesme yerine hareketi kaldıran ama yumuşak opaklık/renk geçişlerini (`150ms`) koruyan erişilebilir stil.
  - Canvas döngüsünde sıfır gereksiz nesne üretimi, ARIA etiketleri (`aria-live="polite"`) ve `focus-visible` halkaları.
- **Bitti Ölçütü:** `impeccable audit` ve `impeccable detect --json` taramalarından tam not (`[]`).
- **Durum:** ☑

### 7. Sağlamlık (`break-ui` & Edge Cases)
- **Ne:** Sekme değişince (`visibilitychange` / `blur`) duraklama, ekran döndürme/yeniden boyutlandırma, çok hızlı ardışık dokunma (rapid tap), aşırı uzun basılı tutma (`>10 sn` otomatik sakin gevşeme) ve çoklu parmak (`multi-touch`) koruması.
- **Nasıl:**
  - `document.addEventListener('visibilitychange')` ve `window.addEventListener('blur')`: Sekme arka plana atıldığında aktif çekiş varsa ok harcamadan sakinlikle iptal edilir, Web Audio askıya alınır (`ctx.suspend()`), geri dönüldüğünde `dt` sıçraması sıfırlanır.
  - Çok hızlı tıklama (`<180ms`), sağ tık, çoklu dokunma ve `>10 sn` unutulmuş basılı tutmalarda yay otomatik olarak ok harcamadan gevşetilir.
- **Bitti Ölçütü:** Playwright stres testinde (hızlı 15+ tıklama, Escape iptali, ekran resize, 390px/320px dar ekran) 0 konsol hatası, 0 durum kilitlenmesi.
- **Durum:** ☑

---

## İkinci Tur İyileştirmeleri (`Impeccable Deep Craft Critique` Bulguları)

### 8. Yatay Telefon (`844x390` Landscape), Kısa Ekran (`h < 520px`) & 60 FPS DOM Optimizasyonu
- **Ne:** Yatay tutulan telefonlarda (`844x390`) üst bar, zemin yüksekliği, nefes halkası yarıçapı ve bitiş modalı hiç sıkışmadan nefes alsın; `updateWindUI` ve `renderQuiverUI` yalnızca değer değiştiğinde DOM güncellesin.
- **Nasıl:** `@media (max-height: 520px)` ve `orientation: landscape` kuralları, `-webkit-text-size-adjust: 100%`, `overscroll-behavior: contain`, `idealR` ve `getGroundY` dinamik ölçeklemesi, rüzgâr DOM önbelleği (`lastWindLabelCache`, `lastWindEastCache`).
- **Bitti Ölçütü:** `844x390` (yatay mobil), `390x844` (dikey mobil) ve `1280x800` (masaüstü) boyutlarında 0 taşma, 0 çakışma.
- **Durum:** ☑

### 9. Kemankeş Kalibrasyonu (Önceki Ok Hayalet Çentiği & Ufuk Pusulası) ve Canlı Vadi Tepkisi
- **Ne:** Oyuncu bir sonraki oku gererken önceki okunun hangi açıyla (`lastShot.aimDeg`) ve kaç `gez` mesafeye düştüğünü yay önünde **hayalet açı çentiği** olarak görsün; ekran dışındaki uzak hedef taş için sağ kenarda zarif bir **ufuk pusulası (`◎ 500g →`)** belirtsin; ok yere yakın süzülürken otlar dalgalansın (`arrowWake`).
- **Nasıl:** `state.lastShot` kaydı, `drawKemankes` içinde hayalet açı yayı (`Önceki: 26° (362g)`), sağ kenar diegetic taş göstergesi ve `grassMid` ok rüzgâr izi (`arrowWake`).
- **Bitti Ölçütü:** 2. oktan itibaren önceki açı çentiği ve uzak taş pusulası görünür, vadi okun geçişine canlı tepki verir.
- **Durum:** ☑

### 10. 4 Sabahın Akustik Kimliği & 5 Taş Mühür Şeridi
- **Ne:** 4 farklı Uludağ sabahı (*Seher, Gökdere Sisi, Keşiş Karı, Bursa Baharı*) kendine özgü akustik tona sahip olsun; "Gün tamam" ekranında ve defterde 5 nişan taşının fetih/mühür durumu (`Siftah · Sabır · Sekine · İhlas · Uludağ`) görsel şerit olarak yer alsın.
- **Nasıl:** `sound.updateAmbience` içinde sabah moduna göre filtre/kazanç uyarlaması (`windFreqMult`, `leafMult`), `#endModal` içinde 5 taş mühür rozet şeridi (`#stoneSealsRow`).
- **Bitti Ölçütü:** 4 sabahın ses profili ve 5 taş mühür şeridi hatasız çalışır, `impeccable detect` 0 uyarı verir.
- **Durum:** ☑

---

## Üçüncü Tur İyileştirmeleri (`Impeccable 3rd Pass Critique` Bulguları)

### 11. Görsel ve Fiziksel İnce Detaylar (Yatay Koç Ölçeği, Servilerden Havalanan Kuşlar, Alem Kıvılcımı)
- **Ne:** `drawFirst30sVisualCoach` kısa/yatay ekranlarda (`844x390`) dinamik `idealR` kullansın; ok uçarken servilerin yakınından geçtiğinde ağaç tepesinden 1–2 kuş havalansın (`state.startledBirds`); taş fethedildiğinde taşın aleminden gökyüzüne ışık kıvılcımı süzülsün.
- **Nasıl:** `drawFirst30sVisualCoach` içinde `idealR = clamp(Math.min(state.width, state.height) * 0.115, 40, 60)`, `tick()` içinde `FLIGHT` sırasında `cypressTrees` yakınlık kontrolü ve `startledBirds` çizimi, `landingEffects` içinde alem kıvılcımı.
- **Bitti Ölçütü:** Yatay ekranda görsel koç çemberi zeminin altına taşmaz, ok servilerin yanından geçerken kuşlar havalanır.
- **Durum:** ☑

### 12. Ses ve Nefes Derinliği (Meditatif Alış-Veriş Hava Fısıltısı)
- **Ne:** Yay gerilirken (`INHALE`) 4.0 sn boyunca yumuşak bir nefes alış hava sesi (`450 -> 680 Hz` bandpass) ve ok süzülürken (`FLIGHT`) 4.0 sn boyunca sakin bir nefes veriş hava sesi (`640 -> 310 Hz` bandpass) duyulsun.
- **Nasıl:** Mevcut `pinkBuffer` üzerinden `startBowDraw` ve `playExhale` içinde sıfır ek bellek maliyetiyle bandpass filtreli nefes zarfı.
- **Bitti Ölçütü:** Nefes alış ve veriş sesleri yumuşakça duyulur, sekme gizlendiğinde veya sessize alındığında anında susar.
- **Durum:** ☑

### 13. Etkileşimli 5 Taş Hikâyeleri (`lore`) & Vadi Haritasında Minyatür Taş Başlıkları
- **Ne:** "Gün tamam" ekranındaki 5 taş rozetine (`Siftah · Sabır · Sekine · İhlas · Uludağ`) tıklandığında/dokunulduğunda o taşın kemankeş geleneğindeki anlamı, oyuncunun o taşa en yakın atışı (`En yakın okun: 362 gez (±2g)`) ve vadi haritasında seçili taşın minyatür başlığı (`sikke, kavuk, lale, kubbe, alem`) vurgulansın.
- **Nasıl:** `STONES` içine `lore` alanı, `#stoneSealsRow` içinde `<button type="button" class="stone-seal-chip">` etkileşimi, `drawValleySummaryMap()` içinde 5 özgün minyatür taş başlığı ve seçim halkası.
- **Bitti Ölçütü:** Bitiş ekranında taş rozetlerine tıklanınca taş hikâyesi ve en yakın atış bilgisi gösterilir, haritada ilgili taş vurgulanır, `impeccable detect` 0 uyarı verir.
- **Durum:** ☑

---

## Dördüncü Tur İyileştirmeleri (`Impeccable 4th Pass Critique` Bulguları)

### 14. Oturumlar Arası Sakin Kemankeş Hafızası (Vadide "En İyi Atış" Nişanı & Kalıcı Taş İzleri)
- **Ne:** Geçmiş şafaklarda ulaşılan en uzak atış (`bestGez >= 300`) vadide ve özet haritasında zarif bir **En İyi Atış Nişanı** olarak görünsün ve aşıldığında sakin bir *"Yeni en iyi atışın!"* duyurusu çıksın; `defter.data.conqueredStones` / `muhurStones` içinde geçmiş taş fetihleri saklansın.
- **Nasıl:** `defter.data.conqueredStones`, `state.sessionStartBestGez`, `drawValleyAndForeground` ve `drawValleySummaryMap` içinde altın en iyi atış nişanı.
- **Bitti Ölçütü:** `localStorage`'da kayıtlı `bestGez` vadide çizilir, aşıldığında güncellenir.
- **Durum:** ☑

### 15. 5 Özgün Taş Başlığı Geometrisi & Kemankeş Canlı Nefes Fiziği
- **Ne:** 5 nişan taşının başlıkları (*sikke, kavuk, lale, kubbe, hilal-alem*) hem vadide hem özet haritasında birbirinden farklı özgün geometrilerle çizilsin; kemankeş nefes alırken (`INHALE`) omuz ve göğsü hafifçe yükselip nefes verirken (`FLIGHT`) insin.
- **Nasıl:** `drawStone` ve `drawValleySummaryMap` içinde 5 farklı başlık çizimi ve `drawKemankes` içinde `breathLift` fiziği.
- **Bitti Ölçütü:** 5 taş başlığı ve kemankeş nefes hareketi 60 FPS akıcılıkla çalışır.
- **Durum:** ☑

### 16. `stopExhale()` Akustik Temizliği & Bitiş Modalı Klavye Gezintisi (`ArrowLeft`/`ArrowRight`)
- **Ne:** Ok uçarken sekme gizlenirse, ses kapatılırsa veya yeni nefese geçilirse devam eden nefes veriş sesi (`exhaleNodes`) anında temizlensin; "Gün tamam" ekranında Sol/Sağ ok tuşlarıyla 5 taş rozeti arasında gezilebilsin.
- **Nasıl:** `sound.stopExhale()` metodu ve `keydown` içinde `ArrowLeft`/`ArrowRight`/`Escape` ile `.stone-seal-chip` odak/seçim geçişi.
- **Bitti Ölçütü:** Ses sızıntısı olmaz, bitiş ekranında ok tuşları 5 taşı sırayla gezer.
- **Durum:** ☑

---

## Beşinci Tur İyileştirmeleri (`Impeccable 5th Pass Critique` Bulguları)

### 17. Osmanlı Hilal-Alem Geometrisi, Dönen Şafak Huzmeleri & Ulu Cami Kubbe Yansıması
- **Ne:** 850 gez *Uludağ zirve taşının* tepesine gerçek **Osmanlı Hilal-Alem** silüeti, *İhlas Taşı* kubbesine alem çubuğu, şafak ilerledikçe güneşle dönen ışık huzmeleri (`drawGodRays`) ve **Bursa Ulu Cami** kubbeleriyle minarelerinin doğu yüzüne düşen altın şafak yansıması eklensin.
- **Nasıl:** `drawStone` içinde hilal yayları, `drawGodRays` içinde `dawn * 0.22` açı dönüşü, `drawUludagAndBursa` içinde Ulu Cami kubbe/minare doğu rim-light konturu.
- **Bitti Ölçütü:** Hilal-alem ve Ulu Cami şafak yansıması görsel olarak doğrulanır.
- **Durum:** ☑

### 18. `IDLE`/`SETTLE` Ön-Nişan Açısı Ayarı & Vadide Son Ok Mesafe Etiketi
- **Ne:** Oyuncu henüz yayı germeden (`IDLE`/`SETTLE` iken) klavyede `↑`/`↓` tuşlarıyla kepaze açısını önceden ayarlayabilsin; vadide toprağa saplanan son okun üzerinde zarif bir mesafe etiketi (`361g`, taş etiketiyle çakışmama korumalı) görünsün.
- **Nasıl:** `keydown` içinde `IDLE`/`SETTLE` durumunda `ArrowUp`/`ArrowDown` desteği ve `drawValleyAndForeground` içinde `landedArrows` son eleman etiketi.
- **Bitti Ölçütü:** `IDLE` iken `↑`/`↓` açıyı değiştirir, son saplanan okun üzerinde mesafesi yazar.
- **Durum:** ☑

### 19. "Gün tamam" Vadi Haritası (`#valleyMapCanvas`) Doğrudan Dokunma/Tıklama Seçimi
- **Ne:** Bitiş ekranındaki `#valleyMapCanvas` haritası üzerinde herhangi bir nişan taşının yakınına tıklandığında/dokunulduğunda o taş otomatik olarak seçilsin ve hikâyesi (`lore`) gösterilsin.
- **Nasıl:** `valleyMapCanvas.addEventListener('pointerdown')` ile tıklanan X koordinatına en yakın taşın (`selectModalStone`) seçilmesi.
- **Bitti Ölçütü:** Harita üzerine tıklanınca en yakın taş seçilir ve vurgulanır.
- **Durum:** ☑

---

## Altıncı Tur İyileştirmeleri (`Impeccable 6th Pass Critique` Bulguları)

### 20. 4 Sabahın Özgün Parçacık Dokusu, Dinamik Mevsim İkonu, Saplanma Tozu & Zihgir Parıltısı
- **Ne:** *Bursa Baharı*'nda dönerek süzülen iki tonlu erik/şeftali çiçeği taçyaprakları, *Keşiş Karı*'nda yumuşak haleli kar kristalleri, *Gökdere Sisi*'nde ince vadi sis şeritleri çizilsin; `#seasonToggleBtn` ikonu aktif sabaha göre değişsin; ok toprağa saplandığında sabaha özgü toz/kar/taçyaprak savrulsun; 4.0 sn altın kıvamda kemankeşin başparmağındaki **zihgir (okçu yüzüğü)** üzerinde ince bir ışık yıldızı parlasın.
- **Nasıl:** `drawAtmosphericParticles` içinde mevsime özel şekiller, `updateMorningModeIcon()` ile SVG ikon güncellemesi, `completeShot` / `drawValleyAndForeground` içinde mevsime özgü saplanma parçacıkları ve `drawKemankes` içinde `nockX` zihgir parıltısı.
- **Bitti Ölçütü:** 4 sabah modu hem ikonu hem parçacık geometrisiyle belirgin biçimde ayrışır, altın kıvamda zihgir parıltısı görünür.
- **Durum:** ☑

### 21. Önceki Ok Rüzgâr Kalibrasyon Çentiği & Vadi Özet Haritasında Altın Parabol Hiyerarşisi
- **Ne:** Önceki okun hayalet açı çentiği rüzgâr sapmasını da hatırlatsın (`Önceki: 36° (612g • Rüzgâr +18g)`); `#valleyMapCanvas` özet haritasında 10 okun uçuş izi tekdüze görünmek yerine en iyi / *Mühr-ü Kemankeş* atışı ve seçili taşa en yakın ok parlak altın/turkuaz parabol ve tepe etiketiyle (`★ 502g`) öne çıksın.
- **Nasıl:** `state.lastShot` içine `windDriftGez` ve `pureGez` kaydı, `drawKemankes` hayalet çentik metni, `drawValleySummaryMap` içinde iki katmanlı parabol hiyerarşisi.
- **Bitti Ölçütü:** 2. oktan itibaren hayalet çentikte rüzgâr sapması yazar, bitiş haritasında baş atış parabolü görsel hiyerarşiyle ayrışır.
- **Durum:** ☑

### 22. "Gün tamam" Modalı Odak Tuzağı (`Focus-Trap`), Harita ARIA Özeti & Şafak Özeti
- **Ne:** "Gün tamam" modalı açıkken `Tab`/`Shift+Tab` odağı modal dışına kaçmasın (`focus-trap`), `#valleyMapCanvas` ekran okuyucular için `role="img"` ve dinamik `aria-label` taşısın, `Enter`/`Space`/`R` ile yeni şafak akışı kusursuz çalışsın ve Kemankeş Defteri satırında aktif sabahın adı ile dengeli nefes sayısı (`4/4` kıvamlı nefesler) özetlensin.
- **Nasıl:** `keydown` içinde `Tab` döngüsü ve `Enter`/`Space` kontrolü, `#valleyMapCanvas` ARIA öznitelikleri, `showEndOfDayModal` içinde zenginleştirilmiş `#defterLeft` ve `#defterRight` özeti.
- **Bitti Ölçütü:** Modal açıkken `Tab` dışarı kaçmaz, `#valleyMapCanvas` dinamik `aria-label` alır, yeni şafak klavyeden pürüzsüz başlar.
- **Durum:** ☑

---

## Yedinci Tur İyileştirmeleri (`Impeccable 7th Pass Critique` Bulguları)

### 23. Uludağ Zirve *Alpenglow* Şafak Parıltısı, Kemerli Irgandı Köprüsü & Gökdere Yansıması
- **Ne:** Şafak ilerledikçe (`dawn > 0.25`) Uludağ'ın doğu kar sırtlarına pembe-altın *Alpenglow* şafak ışığı vursun; Irgandı Köprüsü gerçek kemer boşluğu, köprü üstü çarşı fenerleri ve altında Gökdere suyunun şafak yansımasıyla çizilsin.
- **Nasıl:** `drawUludagAndBursa` içinde kar sırtlarına `alpenglowGrad` katmanı, Irgandı Köprüsü kemer oyuğu (`arc`) ve Gökdere su yansıması çizgileri.
- **Bitti Ölçütü:** Şafak ilerledikçe Uludağ zirvesi sıcak şafak rengi alır, Irgandı Köprüsü kemeri ve Gökdere yansıması net görünür.
- **Durum:** ☑

### 24. `IDLE`/`SETTLE` Kepaze Önizleme Noktaları & Vadide Kalıcı *Mühr-ü Kemankeş* Taş Bileziği
- **Ne:** Kemankeş henüz yayı germeden (`IDLE`/`SETTLE`) `↑`/`↓` ile kepaze açısını değiştirdiğinde okun önündeki 5 kavisli nişan noktası soluk olarak açıyı ve rüzgâr eğimini göstersin; `±7 gez` *Mühr-ü Kemankeş* ile vurulan nişan taşının boynuna (`capY` altına) kalıcı altın-turkuaz çift bilezik mührü işlensin.
- **Nasıl:** `drawKemankes` içinde `IDLE`/`SETTLE` önizleme noktaları ve `drawStone` içinde `st.muhur` çift altın-turkuaz bilezik halkası.
- **Bitti Ölçütü:** `IDLE` iken `↑`/`↓` önizleme noktalarını hareket ettirir, mühürlü taşta kalıcı bilezik görünür.
- **Durum:** ☑

### 25. `#valleyMapCanvas` 10 Ok Telemetrisi İnceleme & `.defter-summary` Tipografik Hiyerarşi Düzeltmesi
- **Ne:** "Gün tamam" ekranındaki `#valleyMapCanvas` üzerinde yalnızca 5 nişan taşına değil, atılan 10 oktan herhangi birinin düştüğü noktaya tıklandığında veya üzerine gelindiğinde o okun kaçıncı ok olduğu, kepaze açısı, nefes süresi, rüzgâr sapması ve mesafesi (`1. Ok: 26° kepaze • 3.9 sn nefes (%96 uyum) • 362 gez`) alt tefekkür satırında ve harita üzerinde gösterilsin; `.defter-summary` satırında yetim kelime kırılması (`orphan wrap`) önlensin.
- **Nasıl:** `state.selectedModalShotIdx`, `valleyMapCanvas` `pointerdown`/`pointermove` ok yakalama, `drawValleySummaryMap` içinde seçili ok etiketi (`#1 • 362g`) ve `.defter-summary` `flex-wrap: wrap` + `white-space: nowrap` düzenlemesi.
- **Bitti Ölçütü:** Haritada ok noktasına tıklanınca/gelinince ok telemetrisi gösterilir, `.defter-summary` içinde yetim kelime kırılması olmaz.
- **Durum:** ☑

---

## Sekizinci Tur İyileştirmeleri (`Impeccable 8th Pass Critique` Bulguları)

### 26. Kemankeşin Belinde Canlı Azalan Tirkeş Okları & 8–10. Okta Uludağ Sırtından Doğan Sabah Güneşi
- **Ne:** Kemankeşin belindeki tirkeşte kalan ok sayısı (`TOTAL_ARROWS - state.arrowIndex`) altın/turkuaz yelek (tüy) uçlarıyla yelpaze şeklinde görünsün ve her atışla gerçekten azalıp 10. okta boşalsın; 8–10. oklarda (`dawn >= 0.7`) sabah güneşinin kursu Uludağ doğu sırtının üzerinden gerçekten yükselsin.
- **Nasıl:** `drawKemankes` içinde kalan ok sayısına göre tirkeş ok uçları çizimi ve `drawSky` içinde `sunX`/`sunY` yörüngesinin Uludağ doğu sırtı yüksekliğine göre kalibrasyonu.
- **Bitti Ölçütü:** Atış yaptıkça tirkeşteki oklar azalır, son oklarda güneş kursu dağ sırtının üzerinde görünür.
- **Durum:** ☑

### 27. Fare Tekerleği (`wheel`) ile Kepaze Açısı Ayarı & Rüzgâr Sancağı Altında Diegetic Sapma Etiketi
- **Ne:** Masaüstünde fare tekerleği (`wheel`) ile `IDLE`, `SETTLE` ve `INHALE` fazlarında kepaze açısı (`22°..48°`) zahmetsizce ayarlanabilsin; sahnedeki rüzgâr sancağının hemen altında tahmini rüzgâr sapması (`+14g →` / `← -18g`) diegetic olarak yazılsın.
- **Nasıl:** `canvas.addEventListener('wheel')` ile açı değişimi ve `drawValleyAndForeground` içinde sancak direği altında rüzgâr sapma etiketi.
- **Bitti Ölçütü:** Fare tekerleği kepaze açısını değiştirir, rüzgâr güçlü olduğunda sancak altında sapma miktarı görünür.
- **Durum:** ☑

### 28. `#valleyMapCanvas` Hover/Click Ayrımı (`pointerleave`) & `↑`/`↓` + `1..0` Klavye Ok Telemetrisi
- **Ne:** Harita üzerinde fare gezdirme (`hoveredModalShotIdx`) ile tıklama (`selectedModalShotIdx`) birbirini ezmesin ve imleç haritadan çıkınca (`pointerleave`) hover temizlensin; "Gün tamam" ekranında `ArrowUp`/`ArrowDown` veya `1..9`/`0` tuşlarıyla 10 okun telemetrisi klavyeden de incelenebilsin.
- **Nasıl:** `state.hoveredModalShotIdx`, `valleyMapCanvas.addEventListener('pointerleave')`, `selectModalShot()` fonksiyonu ve `keydown` içinde `ArrowUp`/`ArrowDown`/`Digit0..Digit9` desteği.
- **Bitti Ölçütü:** Haritada hover edilen oka tıklanınca seçim kapanmaz, `pointerleave` çalışır, bitiş ekranında `↑`/`↓` ve rakam tuşları 10 okun telemetrisini gösterir.
- **Durum:** ☑

---

## Dokuzuncu Tur İyileştirmeleri (`Impeccable 9th Pass Critique` Bulguları)

### 29. Yeşil Türbe Altın Alemi & Şafak Çini Parıltısı + Kemankeş Börk Sorgucu & Bel Kuşağı
- **Ne:** Bursa silüetindeki Yeşil Türbe'nin kubbe tepesine altın alem ve şafak ilerledikçe parlayan turkuaz-altın çini kenar ışığı eklensin; kemankeşin başındaki börk ucunda rüzgârla hafifçe dalgalanan ince tüy sorguç ve belinden sarkan kuşak ucu çizilsin.
- **Nasıl:** `drawUludagAndBursa` içinde Yeşil Türbe alemi ve çini rim-light, `drawKemankes` içinde rüzgâra duyarlı börk sorgucu ve bel kuşağı.
- **Bitti Ölçütü:** Yeşil Türbe alemi ve kemankeş sorgucu/kuşağı 60 FPS akıcılıkla çizilir (`prefers-reduced-motion` uyumlu).
- **Durum:** ☑

### 30. `IDLE`/`SETTLE` Yay Üstü Ön-Nişan Rozeti (`26°`) & Yumuşak Kepaze Ahşap Mikro-Sesi
- **Ne:** Oyuncu henüz yayı germeden (`IDLE`/`SETTLE`) `↑`/`↓` veya fare tekerleğiyle (`wheel`) kepaze açısını değiştirdiğinde yay ucunda doğrudan **`26°`** ön-nişan rozeti parlasın ve çok hafif, yumuşak bir ahşap yay tıkı (`sound.playAimTick`) duyulsun.
- **Nasıl:** `state.preAimFlashTime`, `sound.playAimTick()`, `drawKemankes` içinde yay ucu açı rozeti.
- **Bitti Ölçütü:** `IDLE` iken açı değiştirildiğinde yay üstünde derece rozeti görünür ve ses açıksa yumuşak ahşap tıkı çalar.
- **Durum:** ☑

### 31. `#valleyMapCanvas` Etkileşim İpucu/Durum Satırı & Harita Etiketi Taş Direği Çakışma Koruması
- **Ne:** Bitiş ekranındaki vadi haritasında seçili ok/taş etiketi (`#1 • 362g`) nişan taşı direğiyle çakışmasın (arkasına koyu mikro-yastık ve dikey kaydırma eklensin); haritanın sağ üst/alt köşesinde zarif bir etkileşim ipucu (`Taş veya ok seç · 1–0 / ←→`) yer alsın.
- **Nasıl:** `drawValleySummaryMap` içinde ok etiketi çakışma korumalı arka plan yastığı ve sağ üst köşe mikro ipucu.
- **Bitti Ölçütü:** Harita üzerindeki ok etiketi taş direğiyle çakışmadan net okunur, `impeccable detect` 0 uyarı verir.
- **Durum:** ☑

---

## Onuncu Tur İyileştirmeleri (`Impeccable 10th Pass Critique` Bulguları)

### 32. Tophane Saat Kulesi Külah/Sancak/Şafak Detayı & Kemankeşin Ok Uçuşunu Başla Takibi (`headTilt`)
- **Ne:** Bursa Tophane Saat Kulesi'ne sivri külah çatı, rüzgârla dalgalanan minik sancak, saat kadranı çerçevesi ve doğu yüzüne altın şafak kenar ışığı (`rim-light`) eklensin; kemankeş yayı gererken (`INHALE`) ve ok gökyüzünde süzülürken (`FLIGHT`) başı ve börk sorgucu okun yükseliş/iniş açısını doğal biçimde takip etsin (`headTilt`).
- **Nasıl:** `drawUludagAndBursa` içinde Tophane Saat Kulesi mimari detayları ve `drawKemankes` içinde `(ax, ay - 56 - breathLift)` pivotunda `headTilt` dönüşü.
- **Bitti Ölçütü:** Tophane Saat Kulesi şafak ışığı ve sancağıyla çizilir, ok uçarken kemankeşin başı oku takip eder.
- **Durum:** ☑

### 33. Rüzgâr Hızına Duyarlı Çatal Sancak Fiziği & Ön-Nişan / Nefes Halkasında Hedef Açı Çentiği (`◎`)
- **Ne:** Sahnedeki rüzgâr sancağı sakin havada hafifçe sarksın, sert Poyraz/Lodos'ta ise rüzgâr şiddetiyle orantılı frekansta çatal uçlu olarak çırpınsın; ilk iki taşta (`!targetStone.blindWind`) nefes halkası üzerinde önerilen hedef açı çentiği ve yay üstü ön-nişan rozetinde hedef açıya gelindiğinde `26° ◎` uyumu gösterilsin.
- **Nasıl:** `drawValleyAndForeground` içinde rüzgâr hızına bağlı sancak dalga frekansı ve çatal kuyruk, `drawKemankes` içinde `hintDeg` çentiği ve `26° ◎` rozet vurgusu.
- **Bitti Ölçütü:** Sancak rüzgâr şiddetine göre farklı hızda dalgalanır, hedef açıda `◎` işareti belirir.
- **Durum:** ☑

### 34. `#valleyMapCanvas` Tekil Seçim Senkronizasyonu, Dokunmatik "Temizle ×" Bölgesi & Mobil Çip Dokunma Alanı
- **Ne:** Bitiş ekranında bir ok seçildiğinde (`selectModalShot`) önceki seçili taş çipi (`selectedModalStoneIdx`) otomatik temizlensin (çift seçim kalmasın); `#valleyMapCanvas` sağ üstündeki `Seçili: ... · Temizle ×` alanına mobilde/fareyle dokunulduğunda seçim tek dokunuşla sıfırlansın; mobilde `.stone-seal-chip` dokunma yüksekliği `40px` olsun.
- **Nasıl:** `clearModalSelection()`, `selectModalShot` içinde taş seçimi sıfırlama, `valleyMapCanvas` `pointerdown` içinde sağ üst `Temizle ×` bölgesi kontrolü ve CSS mobil `min-height: 40px`.
- **Bitti Ölçütü:** Ok seçildiğinde taş çipi seçimi kalkar, sağ üst `Temizle ×` tıklaması seçimi sıfırlar.
- **Durum:** ☑

---

## On Birinci Tur İyileştirmeleri (`Impeccable 11th Pass Critique` Bulguları)

### 35. Servi Ağaçları Gövde/Boğum Zanaatı & Okun Vadi Sisini Yarma Halkası (`mistWake`)
- **Ne:** Uludağ eteklerindeki serviler (`drawCypress`) düz tek üçgen yerine ince ahşap gövdesi, katmanlı taç boğumu ve şafakla ısınan altın-zümrüt doğu kenar ışığıyla (`rim-light`) çizilsin; ok gökyüzünde süzülürken vadi sis kuşağından (`0.46*h..0.68*h`) geçtiği anda etrafında zarif bir eliptik sis yarılma halkası (`mistWake`) oluşsun.
- **Nasıl:** `drawCypress` içinde gövde ve boğum çizimi, `drawActiveArrow` içinde sis kuşağı irtifasında yarı saydam eliptik sis halkası.
- **Bitti Ölçütü:** Serviler gövde ve şafak kenar ışığıyla görünür, ok sis katmanından geçerken sis halkası belirir.
- **Durum:** ☑

### 36. Nefes Halkasında Daralan Altın Kıvam Eşik Kemeri (`4.0 ± breathWin`)
- **Ne:** Kemankeş yayı gererken (`INHALE`) ve ilk 30 sn görsel öğreticide (`drawFirst30sVisualCoach`), nefes halkasının (`idealR`) saat 12 tepe noktasında o taşın altın nefes penceresi genişliğini (`breathWin`: `±0.55 sn` → `±0.24 sn`) doğrudan gösteren bir **Altın Kıvam Eşik Kemeri** ve tam 4.0 sn mühür noktasında turkuaz/altın tepe işareti çizilsin.
- **Nasıl:** `drawKemankes` ve `drawFirst30sVisualCoach` içinde `winFrac = clamp(bWin / IDEAL_INHALE, 0.05, 0.20)` yay dilimi ve `-Math.PI / 2` tepe mühür noktası.
- **Bitti Ölçütü:** Nefes halkasının tepesinde daralan altın kıvam kemeri görünür, ilerleyen taşlarda kemerin inceldiği doğrudan okunur.
- **Durum:** ☑

### 37. `#valleyMapCanvas` Seçili Taş Kabul Bandı (`±tolerance` & `±7g` Mühür Çekirdeği)
- **Ne:** "Gün tamam" ekranındaki vadi haritasında bir nişan taşı seçildiğinde (`selectedModalStoneIdx !== null`), harita zemini üzerinde o taşın kabul bandı (`st.gez ± st.tolerance`) yarı saydam altın bölge + sınır çentikleriyle ve merkezdeki `±7 gez` *Mühr-ü Kemankeş* çekirdeği turkuaz vurguyla gösterilsin.
- **Nasıl:** `drawValleySummaryMap` içinde `isSel === true` olan taş için `xTol1..xTol2` altın kabul bandı, `±7g` turkuaz merkez şeridi ve `±38g` etiketi.
- **Bitti Ölçütü:** Haritada taş seçildiğinde kabul bandı çizilir, en yakın okun kabul sınırına mesafesi görsel olarak okunur.
- **Durum:** ☑

---

## On İkinci Tur İyileştirmeleri (`Impeccable 12th Pass Critique` Bulguları)

### 38. Mevsimsel Doğa & Mimari Zanaatı (`Keşiş Karı` Taş/Servi Kar Örtüsü & `Bursa Baharı` Vadi Çiğdemleri)
- **Ne:** *Keşiş Karı* sabahında servilerin doğu sırtına ve 5 nişan taşının başlıklarına/kaidesine ince beyaz kar birikintisi eklensin; *Bursa Baharı* sabahında vadi çimenlerinin arasında mor-altın Uludağ çiğdemleri ve mercan bahar gelincikleri açsın.
- **Nasıl:** `drawCypress` ve `drawStone` içinde `mode.id === 'kar'` kar örtüsü, `initSceneElements` ve `drawValleyAndForeground` içinde `mode.id === 'bahar'` çiğdem/gelincik tomurcukları.
- **Bitti Ölçütü:** *Keşiş Karı* ve *Bursa Baharı* sabahları yalnızca gökyüzü/parçacıkla değil, vadi ve taş dokusuyla da ayrışır.
- **Durum:** ☑

### 39. Nefes Halkasında `4.35 sn` Kor-Turuncu Yorgunluk Sınırı Çentiği & `FLIGHT` Nefes Veriş Mikro-Notu
- **Ne:** Nefes halkası (`idealR`) üzerinde saat 12 mühür noktasının hemen sağında `4.35 sn` kol titreme eşiği kor-turuncu bir uyarı çentiğiyle gösterilsin ve `4.0..4.35 sn` aşımı kor-turuncu yay olarak ilerlesin; ok süzülürken (`FLIGHT`) küçülen nefes halkasının üstünde kemankeşin kaç saniyede ve yüzde kaç nefes uyumuyla bıraktığını gösteren dingin bir mikro-not (`3.9 sn • %98`) belirtsin.
- **Nasıl:** `drawKemankes` içinde `strainAngle` kor-turuncu sınır çentiği/yayı ve `FLIGHT` fazında sönümlenen bırakış özeti rozeti.
- **Bitti Ölçütü:** `INHALE` sırasında `4.35 sn` sınırı görünür, ok uçarken bırakış süresi ve uyum yüzdesi halka üstünde okunur.
- **Durum:** ☑

### 40. `#valleyMapCanvas` Seçili Taş ile En Yakın Ok Arasında Uzamsal Fark Köprüsü (`Δg`)
- **Ne:** Bitiş ekranındaki vadi haritasında bir nişan taşı seçildiğinde (`selectedModalStoneIdx !== null`), o taşa en yakın okun düştüğü nokta ile taş ekseni arasında ince kesikli bir mesafe farkı köprüsü ve fark etiketi (`-14g` / `+2g`) çizilsin.
- **Nasıl:** `drawValleySummaryMap` içinde `state.selectedModalStoneIdx !== null && closestShotIdx !== -1` durumunda `tx..sx` kesikli köprü ve koyu yastıklı fark etiketi.
- **Bitti Ölçütü:** Haritada taş seçildiğinde en yakın ok ile taş arasındaki fark doğrudan harita üzerinde görsel köprüyle gösterilir.
- **Durum:** ☑

---

## On Üçüncü Tur İyileştirmeleri (`Impeccable 13th Pass Critique` Bulguları)

### 41. Toprağa Saplanan Ok Mikro-Titreşimi (`impactQuiver`) + `Gökdere Sisi` Kanyon Buğusu & Kandil Halesi
- **Ne:** Ok toprağa saplandığı anda (`landedArrows`) yelek ve gövdesi ilk 0.45 sn boyunca sönümlenen gerçekçi bir ahşap/yay mikro-titreşimi (`impactQuiver`) yapsın; *Gökdere Sisi* sabahında Irgandı Köprüsü'nün altındaki Gökdere yatağından yükselen lokal kanyon buğusu ve Ulu Cami/Tophane kandillerinde yumuşak ışık halesi (`halo`) çizilsin.
- **Nasıl:** `state.landedArrows` içine `landedAt: state.time` kaydı, `drawValleyAndForeground` içinde `quiver` sönümlü açı salınımı, `drawUludagAndBursa` içinde kandil/saat halesi ve Irgandı altı kanyon buğusu.
- **Bitti Ölçütü:** Ok saplandığında 0.45 sn titreşip durur, *Gökdere Sisi* sabahında Irgandı altı buğu ve kandil haleleri görünür.
- **Durum:** ☑

### 42. `blindWind` (3.–5. Taş) Terazi Hapında Mikro Rüzgâr Pusulası & Dar Ekran Sınır Koruması
- **Ne:** 3. taştan itibaren (`blindWind: true` — *Sekine, İhlas, Uludağ*) kemankeş yayı gererken (`INHALE`) terazide `Saf ~620 / 620g` bilgisinin yanında rüzgârın yönü ve kademesi (`• → Poyraz` / `• ← Lodos`) doğrudan hap içinde yer alsın (gözü sağ üst HUD'a kaçırma zorunluluğu kalksın) ve terazi hapı 390px dar ekranda sağ/sol kenardan asla taşmasın.
- **Nasıl:** `drawKemankes` içinde `blindWind` mikro rüzgâr soneki ve `pillX = clamp(...)` ekran içi sınır koruması.
- **Bitti Ölçütü:** 3.–5. taşlarda terazi hapında rüzgâr yönü yazar, 320px/390px ekranlarda terazi hapı taşmaz.
- **Durum:** ☑

### 43. `#valleyMapCanvas` Kemankeş Atış Tepesi İkonu, `160` Başlangıç Ölçeği & Dinamik Parabol Tepe Yüksekliği
- **Ne:** "Gün tamam" vadi haritasında sol baştaki atış tepesine (`startX, startY`) minyatür bir kemankeş/yay ikonu ve alt eksene `160` başlangıç mesafe işareti eklensin; kısa/yatay ekranlarda (`height: 66px`) parabol tepe noktalarının üst kenara değmemesi için `apexY` yüksekliği harita yüksekliğine (`h * 0.27`) orantılansın.
- **Nasıl:** `drawValleySummaryMap` içinde minyatür kemankeş/yay çizimi, `160` başlangıç etiketi ve `lift = Math.min(28, h * 0.27)` dinamik parabol yüksekliği.
- **Bitti Ölçütü:** Vadi haritasında sol başta kemankeş ikonu ve `160` etiketi görünür, yatay ekranda paraboller üst kenara değmez.
- **Durum:** ☑

---

## Sonra (Kapsam Dışı / İleriki Fikirler — Park Edildi)

### 03.12 denetiminden öneriler (yapılmadı, karar Taha'da)
- **Ses tercihini hatırla:** "Sessiz" seçimi sayfa yenilenince sıfırlanıyor. Kayıt verisine bir alan eklemek gerekir; 03.12 turunda kayıt şemasına dokunulmadı.
- **Dikey telefonda hedef görünürlüğü:** Nişan alırken hedef taş ekran dışında, yalnız kenar pusulası (`◎ 500g →`) görünüyor. Kamera ya da ölçek değişikliği oynanışı etkiler.
- **Rehber dilini sadeleştir:** "kepaze açısı", "Saf Terazi" gibi terimler ilk kez oynayana ağır; alt rehber kartı telefonda iki-üç satır tutuyor.
- **Gerçek cihaz turu:** iOS Safari ve orta sınıf bir Android'de dokunma, güvenli alan, uzun basış ve ses denemesi (başsız tarayıcı bunları göstermez).
- **Favicon:** Yerel sunucuda `favicon.ico` 404 veriyor. Canlı sitenin CSP'sine göre site deposunda çözülmeli.
- Çok oyunculu veya çevrimiçi sıralama tablosu (sakinlik ve dış servis yasağı nedeniyle kapsam dışı).
- Farklı yay türleri (Tirkeş yayı, Puta yayı, uzun mesafe yayı) envanter seçimi.
- Gerçek zamanlı Bursa hava durumu entegrasyonu (çevrimdışı çalışma ilkesi nedeniyle kapsam dışı).

- (13.12, Taha, acil değil) Şehirlere göre hava/detay çeşitliliği (Bursa dışı: Harput, İstanbul, İzmir); site metni de yalnız Bursa değil.
- (13.12, Taha) Konum: nefes/tefekkür/sakinleşme odaklı; "kafan doluyken rahatla". Tıbbi iddia yok.
