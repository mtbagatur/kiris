# App Review 4.2 kontrol listesi — Kiriş

Apple, 4.2 kapsamında uygulamanın web sitesini paketlemekten fazlasını sunmasını ve kullanışlı, kalıcı bir uygulama deneyimi sağlamasını bekler. Bu liste inceleme öncesi kanıt hazırlığıdır; kabul garantisi değildir.

Kaynak: [Apple App Review Guidelines — 4.2 Minimum Functionality](https://developer.apple.com/app-store/review/guidelines/).

## Uygulanan kontroller

- [x] Oyun, HTML/CSS/JavaScript dosyaları uygulama paketine gömülü olarak açılır; ağ erişimi veya uzaktan URL yoktur.
- [x] İlk açılışta sunucu, üyelik, indirme, reklam ya da ödeme gerekmez.
- [x] Tam bir oyun döngüsü vardır: 10 ok, dokunarak çekiş/açı ayarı, ses ve dokunsal geri bildirim, beş hedef ve doğal bitiş ekranı.
- [x] Oyun durumunu değiştiren gerçek dokunma girdisi ve cihaz haptikleri vardır; statik içerik ekranı değildir.
- [x] iOS durum çubuğu, güvenli alan, arka plan/ön plan ve ekranın uykuya geçmesi ele alınmıştır.
- [x] Hareket azaltma tercihi oyunun animasyonlarında korunur.
- [x] İnceleme sırasında çevrimdışı açılış ve tam turun gösterilmesi planlanmıştır.
- [x] App Review notlarına uygulamanın ağsız çalıştığı, oyunun temel kontrolünün basılı tutma ve bırakma olduğu ve inceleme adımları eklenmelidir.

## İnceleme öncesi elle doğrula

- [ ] TestFlight kurulumundan sonra Uçak Modu açıkken soğuk başlatma ve tam 10 oklu tur.
- [ ] Sessiz düğmesi, haptik, VoiceOver/erişilebilirlik odağı ve `Reduce Motion` açıkken oynanış.
- [ ] Arka plana geçişte çekişin iptali, sesin susması ve dönüşte zaman sıçramaması.
- [ ] iPhone gerçek cihazında Dynamic Island/çentik ve yatay/dikey güvenli alan kontrolü.
- [ ] Store listing ekran görüntülerinin gerçek uygulama görünümüyle uyuşması.
- [ ] Uygulama adı müsaitliği ve bundle ID Taha tarafından App Store Connect kaydıyla eşleştirilmesi.

## Kalan ürün riski

Capacitor, web içeriğini yerel WebView içinde çalıştırır. Yerel haptik, çevrimdışı paketleme, yaşam döngüsü ve durum çubuğu entegrasyonuna rağmen inceleyici deneyimi sınırlı bir web sarmalayıcısı olarak görebilir. Kiriş'in tam ve etkileşimli oyun döngüsü 4.2 için somut dayanak sağlar; nihai karar Apple'a aittir. Ek özellik eklemek yerine inceleme notlarında oyunun kontrolünü ve biten turu açıkça göster.
