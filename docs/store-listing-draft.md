# App Store malzemeleri — Kiriş (taslak)

## Ürün bilgisi

- Ad: **Kiriş** — müsaitlik Taha tarafından App Store Connect'te kontrol edilecek.
- Alt başlık (TR): **Sakin bir okçuluk oyunu**
- Subtitle (EN): **A Quiet Archery Game**
- Birincil kategori: **Games**
- İkincil kategori: **None / boş**
- Yaş derecelendirmesi: App Store Connect formunda aşağıdaki yanıtları gir; Apple'ın hesapladığı bölgesel derecelendirmeyi kaydet. Beklenen global sonuç, silah içeriği sıklığına göre değişebilir.
- İkon: `assets/store/kiris-icon-1024.png` (1024×1024, alfa kanalı yok); Taha son marka kontrolünü yapacak.
- Ekran görüntüleri: güncel sakin ekran `assets/store/screenshots-v2/` (1290×2796, `npm run site:screenshots`); eski kalabalık HUD `assets/store/screenshots/` altı — Playwright Chromium, 6.9″ ve 6.5″ Apple piksel boyutlarında. Bunlar simülatör/gerçek cihaz yakalaması değildir; App Store Connect'e yüklemeden önce TestFlight görünümüyle karşılaştır.

## Açıklama (Türkçe)

Uludağ eteğinde, sabah ışığıyla birlikte geleneksel Türk okçuluğunun sakin ritmini yaşa.

Bir yayı nefesinle ger, açını dokunarak ayarla ve doğru anda bırak. Her tur on ok sürer; beş nişan taşında mesafe, rüzgâr ve zamanlamayı oku. Günün sonunda atışlarını ve ilerlemeni gözden geçir.

• Tamamen çevrimdışı oynanır.
• Reklam, üyelik ve uygulama içi satın alma yoktur.
• İlerleme yalnızca bu cihazda saklanır.
• Ses ve dokunsal geri bildirim isteğe bağlıdır.
• Erişilebilirlik için hareket azaltma tercihi desteklenir.

Kiriş kısa bir meydan okuma ve doğal bir bitiş sunar; günlük seri, ödül baskısı veya çevrimiçi skor tablosu yoktur.

## Description (English)

Settle into the quiet rhythm of traditional Turkish archery at dawn beneath Uludağ.

Draw the bow with your breathing, adjust your aim by touch, and release at the right moment. Each round lasts ten arrows. Read distance, wind, and timing across five stone targets, then review your shots at the end of the day.

• Fully playable offline.
• No ads, account, or in-app purchases.
• Progress stays on this device.
• Sound and haptic feedback are optional.
• Supports the system Reduce Motion preference.

Kiriş is a focused challenge with a natural ending. There are no streaks, reward pressure, or online leaderboards.

## Anahtar kelimeler

- TR: `okçuluk,ok,nefes,Uludağ,kemankeş,yay`
- EN: `archery,arrow,breathing,focus,Turkish,bow`

Her dil için virgülle ayrılmış alanı App Store Connect karakter sınırında ayrıca kontrol et. Marka adı müsaitliği doğrulanmış değildir.

**Yerelleştirme notu:** Oyunun arayüzü şu an Türkçe (`lang="tr"`). İngilizce açıklama taslak olarak hazır; İngilizce mağaza sayfasını açmadan önce Taha arayüzün Türkçe kalmasını onaylamalı veya ayrıca İngilizce arayüz işi planlamalı. Bu görevde oyuna yeni dil özelliği eklenmedi.

## Yaş derecelendirme formu — önerilen içerik yanıtları

- Uygulama içi kontroller / yetenekler: parental controls **No**; age assurance **No**; advertising **No**; messaging/chat **No**; user-generated content **No**; unrestricted web access **No**; social features/location **No**.
- Mature themes: profanity, crude humor, horror/fear, alcohol/tobacco/drugs, dating/relationships — **None**.
- Medical/wellness: medical or treatment information **None**; oyundaki nefes zamanlaması tıbbi tavsiye veya tedavi değildir.
- Sexuality/nudity: **None**.
- Violence: realistic/prolonged graphic violence **None**; oyun insanlara veya hayvanlara zarar göstermez. Yay ve ok oyunun sürekli kullanılan silahlarıdır; “Guns or Other Weapons” sıklığını App Store formunda **Frequent** olarak işaretle ve Apple'ın hesapladığı sonucu kullan.
- Chance-based activities: gambling, simulated gambling, contests, loot boxes — **None**.
- Kids category: **seçilmesin** (ayrı çocuk ürünü/kategori uygunluk süreci yok).

Apple kaynağı: [Yaş derecelendirmesi formu](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/) ve [derecelendirme tanımları](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/).

## Görsel taslakları

- İkon: `assets/store/kiris-icon-1024.png`
- 6.9″ portre kabul edilen taslak: 1290×2796 px
- 6.5″ portre kabul edilen taslak: 1242×2688 px
- Playwright çıktıları: `assets/store/screenshots/6.9/` ve `assets/store/screenshots/6.5/`
- Kaynak ekran ve ölçek: gerçek cihaz değil, yerel Chromium emülasyonu; son gönderimden önce Taha görsel tutarlılığını onaylamalı.

## Gizlilik

- App Privacy: **Data Not Collected**.
- Gizlilik politikası URL'si: site taslağı yayımlandıktan sonra eklenecek; mevcut bağlantı boş.
- Encryption: `ITSAppUsesNonExemptEncryption = false`.
