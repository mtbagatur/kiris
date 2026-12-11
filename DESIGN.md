# Kiriş — Tasarım Notu

## Amaç ve Felsefe
5–10 dakikalık sakinleştirici ama ustalık gerektiren, kademeli zorlaşan geleneksel Türk okçuluğu deneyimi. Bağımlılık döngüsü veya kaybetme cezası yoktur; ancak yakın taştan uzak vadiye ilerledikçe ustalık isteyen **5 Kademeli Nişan Taşı Mücadelesi**, **Tam İsabet** ve **Ahenk Serisi** vardır. 10 ok sonunda tur **"Gün tamam"** ekranıyla biter.

## Kademeli Zorluk ve Okçu Ustalık Mekaniği
- **1. Kademeli Daralan Mesafe & Nefes Penceresi:**
  - *1. Siftah Taşı (360 gez, ±38 gez)* → *2. Sabır Taşı (500 gez, ±30 gez)* → *3. Sükûnet Taşı (620 gez, ±24 gez)* → *4. Odak Taşı (740 gez, ±19 gez)* → *5. Zirve Taşı (850 gez, ±15 gez)*.
  - Taş uzaklaştıkça hem hedefin kabul çemberi hem de 4.0 sn'lik altın nefes penceresi daralır (`±0.55 → ±0.45 → ±0.36 → ±0.30 → ±0.24 sn`); ayrıca **Tam isabet** (`±7 gez` tam merkez) vuruşu ★ işareti ve dörtlü tını verir.
- **2. Çekiş ve Kepaze Titremesi:** Fare ve dokunmada yay geriye sürüklenir; güç sürükleme uzaklığına bağlıdır (`%100` = 4.0 sn'lik ideal çekiş), eğim kepaze açısını verir, yayı başlangıca geri getirmek iptaldir. Klavyede yay 4.0 sn basılı tutulur; dingin zirveden sonra fazla tutmak (`>4.35 sn`) kolda yorgunluk/titreme başlatır.
- **2b. Talim:** 10 ok üç kısa göreve bölünür (oklar 1–3 tutuş, 4–6 rüzgâr, 7–10 ince nişan); zamanlayıcı ya da ek para birimi yoktur.
- **3. Vadi İrtifa Rüzgârı & Terazi:** 3. taştan itibaren rüzgâr canlanır (Poyraz/Lodos sağnakları). İlk 2 taşta terazi tam `gez` verirken, uzak taşlarda terazi rüzgâr öncesi **rüzgârsız mesafeyi** gösterir; rüzgâr payını (`+24 gez Poyraz` vb.) okçu kendisi hesaba katar.

## Dramatik Bursa ve Uludağ Görsel Dünyası
- **Mekânlar:** Bursa, Elazığ (Harput), İstanbul ve İzmir arasında `L` ile geçilir; Türkçe/İngilizce dil düğmesi vardır.
- **Bursa & Uludağ Detayları:** Kırıklı Uludağ zirveleri ve doğal sırt karı, sade şehir silüeti, Gökdere üzerinde kemerli **Irgandı Köprüsü** silüeti, vadi rüzgâr akım çizgileri ve sabah ışık huzmeleri.
- **Palet:** Derin Çivit/Charcoal (`#060a14`), Royal Blue (`#2e5ce6`), Bursa Çini Turkuazı (`#2aa198`), Kor Tangerine & Sabah Altını (`#e85d2a`, `#ffbe6b`).

## Akustik ve Teknik Yapı
- **Web Audio Soundscape:** Kayıt, örnek dosya ya da ağ isteği olmadan üretilen sesler: rüzgâr, yaprak hışırtısı, seher kuşları ve kumru, nefes ve yay gıcırtısı, kıvam tınısı, >4.35 sn kiriş gerilim uyarısı, ok vınlaması ve taş vurulunca davul + üflemeli tınısı.
- **Craft Floor:** Tek dosya (`index.html`), özel çizim SVG ikonlar, `tabular-nums`, 60 FPS, masaüstü + mobil tam uyum.
