# App Review 4.2 kontrol listesi — Kiriş

Apple, 4.2 kapsamında uygulamanın web sitesini paketlemekten fazlasını sunmasını ve kullanışlı, kalıcı bir uygulama deneyimi sağlamasını bekler. Bu liste inceleme öncesi kanıt hazırlığıdır; kabul garantisi değildir.

Kaynak: [Apple App Review Guidelines — 4.2 Minimum Functionality](https://developer.apple.com/app-store/review/guidelines/).

## Uygulanan kontroller

- [x] Oyun, HTML/CSS/JavaScript dosyaları uygulama paketine gömülü olarak açılır ve ağsız çalışır. Yalnız iki dış bağlantı vardır (gizlilik, geri bildirim); oyuncu dokununca web sitesi uygulamanın dışında açılır.
- [x] İlk açılışta sunucu, üyelik, indirme, reklam ya da ödeme gerekmez.
- [x] Gizlilik politikası bağlantısı uygulama içinde: telefon menüsü ve gün sonu ekranı (5.1.1(i)).
- [x] Tam bir oyun döngüsü vardır: 10 ok, dokunarak çekiş/açı ayarı, ses ve dokunsal geri bildirim, beş hedef ve doğal bitiş ekranı.
- [x] Oyun durumunu değiştiren gerçek dokunma girdisi ve cihaz haptikleri vardır; statik içerik ekranı değildir.
- [x] iOS durum çubuğu, güvenli alan, arka plan/ön plan ve ekranın uykuya geçmesi ele alınmıştır.
- [x] Hareket azaltma tercihi oyunun animasyonlarında korunur.
- [x] İnceleme sırasında çevrimdışı açılış ve tam turun gösterilmesi planlanmıştır.
- [x] App Review notu taslağı hazır: `store-listing-draft.md`, son bölüm.

## İnceleme öncesi elle doğrula

- [x] Uçak Modu açıkken tam 10 oklu tur (17.12.2026, derleme 20261217.001109).
- [ ] Uçak Modu açıkken soğuk başlatma.
- [ ] Sessiz düğmesi, haptik, VoiceOver/erişilebilirlik odağı ve `Reduce Motion` açıkken oynanış.
- [ ] Arka plana geçişte çekişin iptali, sesin susması ve dönüşte zaman sıçramaması.
- [ ] iPhone gerçek cihazında Dynamic Island/çentik ve yatay/dikey güvenli alan kontrolü.
- [ ] Store listing ekran görüntülerinin gerçek uygulama görünümüyle uyuşması.
- [x] Uygulama adı ve bundle ID App Store Connect kaydıyla eşleşti (12.12.2026).
- [x] Durum çubuğunda saat ve pil gece göğünde açık renk okunuyor.
- [x] Dili İngilizce olan iPhone'da oyun İngilizce açılıyor.
- [x] Gizlilik ve geri bildirim bağlantıları Safari'de açılıyor, geri dönünce oyun sürüyor. (Üçü de 17.12.2026, derleme 20261217.001109.)

## Kalan ürün riski

Capacitor, web içeriğini yerel WebView içinde çalıştırır. Yerel haptik, çevrimdışı paketleme, yaşam döngüsü ve durum çubuğu entegrasyonuna rağmen inceleyici deneyimi sınırlı bir web sarmalayıcısı olarak görebilir. Kiriş'in tam ve etkileşimli oyun döngüsü 4.2 için somut dayanak sağlar; nihai karar Apple'a aittir. Ek özellik eklemek yerine inceleme notlarında oyunun kontrolünü ve biten turu açıkça göster.
