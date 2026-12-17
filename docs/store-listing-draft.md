# App Store malzemeleri — Kiriş (taslak)

## Ürün bilgisi

- Ad: **Kiriş** — App Store Connect kaydı 12.12.2026'da bu adla açıldı.
- Alt başlık (TR): **Sakin bir okçuluk oyunu**
- Subtitle (EN): **A Quiet Archery Game** (20 karakter). "5 Minute Breathing Game" seçilmedi: 17.12 ölçümünde aralıksız atılan on ok yaklaşık 2 dakika (112–119 sn) sürdü; süre sözü verilmez.
- Birincil kategori: **Games**
- İkincil kategori: **None / boş**
- Yaş derecelendirmesi: App Store Connect formunda aşağıdaki yanıtları gir; Apple'ın hesapladığı bölgesel derecelendirmeyi kaydet. Beklenen global sonuç, silah içeriği sıklığına göre değişebilir.
- Fiyat: ücretsiz.
- Ülkeler: ilk sürümde AB dışındaki ülkeler; Çin ve Vietnam da kapalı, çünkü oralarda oyun ruhsatı gerekir ([Apple](https://developer.apple.com/help/app-store-connect/reference/app-information/app-information/)).
- Yükleme: `Mağaza` iş akışı bu metinlerin `fastlane/metadata/` altındaki kopyasını yazar. `kontrol` yalnız okur, `doldur` alanları yazar; incelemeye gönderme ayrı kutudur ve kapalı gelir.
- Digital Services Act beyanı: **This is not a trader account**.
- İkon: `assets/store/kiris-icon-1024.png` (1024×1024, alfa kanalı yok); Taha son marka kontrolünü yapacak.
- Ekran görüntüleri: `assets/store/screenshots/tr/` ve `assets/store/screenshots/en/`, dörder adet, 1290×2796 px (6.9″). Gerçek oyun, `npm run store:screenshots` ile Chromium'da üretilir; yüklemeden önce TestFlight görünümüyle karşılaştır. 6.9″ seti verilince 6.5″ istenmez.

## Açıklama (Türkçe)

Uludağ eteğinde, sabah ışığıyla birlikte geleneksel Türk okçuluğunun sakin ritmini yaşa.

Yayı geriye çekerek ger, açını sürükleyerek ayarla, nefesin durulunca bırak. Her tur on ok sürer; beş nişan taşında mesafe, rüzgâr ve zamanlamayı oku. Günün sonunda atışlarını ve ilerlemeni gözden geçir.

• Tamamen çevrimdışı oynanır.
• Reklam, üyelik ve uygulama içi satın alma yoktur.
• Arayüz Türkçe ve İngilizce.
• İlerleme yalnızca bu cihazda saklanır.
• Ses ve dokunsal geri bildirim isteğe bağlıdır.
• Erişilebilirlik için hareket azaltma tercihi desteklenir.

Kiriş kısa bir meydan okuma ve doğal bir bitiş sunar; günlük seri, ödül baskısı veya çevrimiçi skor tablosu yoktur.

## Description (English)

Settle into the quiet rhythm of traditional Turkish archery at dawn beneath Uludağ.

Pull back from the bow, set your aim as you drag, and release when your breath settles. Each round lasts ten arrows. Read distance, wind, and timing across five stone targets, then review your shots at the end of the day.

• Fully playable offline.
• No ads, account, or in-app purchases.
• Interface in Turkish and English.
• Progress stays on this device.
• Sound and haptic feedback are optional.
• Supports the system Reduce Motion preference.

Kiriş is a focused challenge with a natural ending. There are no streaks, reward pressure, or online leaderboards.

## Anahtar kelimeler

- TR: `okçuluk,ok,nefes,Uludağ,kemankeş,yay`
- EN: `archery,arrow,breathing,focus,Turkish,bow`

Her dil için virgülle ayrılmış alanı App Store Connect karakter sınırında ayrıca kontrol et.

**Yerelleştirme:** Arayüz Türkçe ve İngilizcedir; ilk açılışta cihazın dilini izler, menüden değişir. İki dil `Info.plist` içinde `CFBundleLocalizations` ile bildirilir. Mağaza sayfası iki dilde açılabilir.

## Yaş derecelendirme formu — önerilen içerik yanıtları

- Uygulama içi kontroller / yetenekler: parental controls **No**; age assurance **No**; advertising **No**; messaging/chat **No**; user-generated content **No**; unrestricted web access **No**; social features/location **No**.
- Mature themes: profanity, crude humor, horror/fear, alcohol/tobacco/drugs, dating/relationships — **None**.
- Medical/wellness: medical or treatment information **None**; oyundaki nefes zamanlaması tıbbi tavsiye veya tedavi değildir.
- Sexuality/nudity: **None**.
- Violence: realistic/prolonged graphic violence **None**; oyun insanlara veya hayvanlara zarar göstermez. Yay ve ok oyunun sürekli kullanılan silahlarıdır; “Guns or Other Weapons” sıklığını App Store formunda **Frequent** olarak işaretle ve Apple'ın hesapladığı sonucu kullan.
- Chance-based activities: gambling, simulated gambling, contests, loot boxes — **None**.
- Kids category: **seçilmesin** (ayrı çocuk ürünü/kategori uygunluk süreci yok).

Apple kaynağı: [Yaş derecelendirmesi formu](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/) ve [derecelendirme tanımları](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/).

## Görseller

- İkon: `assets/store/kiris-icon-1024.png`
- Sıra (TR ve EN): `01-acilis`, `02-cekis`, `03-isabet`, `04-gun-tamam`

## Gizlilik

- App Privacy: **Data Not Collected**.
- Gizlilik politikası URL'si (TR): https://kiris.tahabagatur.com/gizlilik
- Privacy policy URL (EN): https://kiris.tahabagatur.com/en/privacy/
- Aynı bağlantılar uygulamanın içinde de var: telefon menüsü ve gün sonu ekranı (yönerge 5.1.1(i)).
- Destek URL'si: https://kiris.tahabagatur.com/geri-bildirim · EN: https://kiris.tahabagatur.com/en/feedback/
- Dış bağlantılar yalnız gizlilik ve geri bildirimdir; oyuncu dokununca web sayfası uygulamanın dışında açılır. Oyun hiçbir veri göndermez. Geri bildirim formu web sitesine aittir ve gizlilik sayfasında anlatılır.
- Encryption: `ITSAppUsesNonExemptEncryption = false`.

## App Review notu (taslak)

Kiriş is a complete offline archery game. No account, network connection, ads, or purchases.

How to play: touch the archer's bow in the lower part of the screen, drag back (down and to the left), then release. The drag distance sets the draw and its slope sets the aim. A round is ten arrows and ends with the "Day complete" screen; continuous play takes about two minutes.

The menu (top right) changes location, morning, sound, and language, and links to the privacy policy. Privacy and feedback links open our website outside the app, only when tapped. The game itself sends no data.
