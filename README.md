# Kiriş

Sabah vakti Uludağ eteğinde bir tepede, nefes ritmiyle oynanan kişisel, sakinleştirici ama ustalık gerektiren geleneksel Türk okçuluğu deneyimi.

Bağımlılık döngüsü, sonsuz skor, günlük ödül, reklam veya kaybetme cezası yoktur. Her oturum **10 ok** sürer; ışık Bursa seherinden gün doğumuna döner, **5 Kademeli Nişan Taşı** ile derecen belirlenir ve tur sonunda **"Gün tamam"** ekranıyla doğal olarak biter.

## Nasıl Açılır?

Herhangi bir kurulum, sunucu veya internet bağlantısı gerektirmez. Doğrudan tarayıcıda açabilirsiniz:

```bash
# Linux
xdg-open index.html

# veya tarayıcıyla doğrudan:
google-chrome index.html
firefox index.html
```

Dosya yöneticisinden `index.html` dosyasına çift tıklayarak da açabilirsiniz.

## Nasıl Oynanır?

1. **Yayı Geriye Çek:** Okçunun yayına basıp geriye (sola) sürükleyin; çekiş gücü sürükleme uzaklığıyla `%0–%100` ölçülür ve yay buna göre gerilir. Tam çekiş (`%100`) **4.0 saniyelik** ideal sakin nefese denk gelir. Sürüklemenin eğimi kepaze açısını (22°–48°) belirler. Klavyede `Boşluk` basılı tutulur, 4.0 saniyede bırakılır.
2. **Kepaze Titremesi (`>4.35 sn`):** Klavyeyle 4.0 saniyelik altın kıvam penceresinden sonra fazla tutarsanız okçunun kolu yorulmaya ve titremeye başlar. Çekişi iptal etmek için `Esc`, sağ tık ya da yayı başlangıç noktasına geri getirmek yeter.
3. **Kademeli Zorlaşan 5 Nişan Taşı Mücadelesi:**
   - **1. Siftah Taşı (360 gez • `±38 gez`):** Isınma mesafesi; terazi rüzgâr dahil tam tahmini mesafeyi gösterir.
   - **2. Sabır Taşı (500 gez • `±30 gez`):** Orta mesafe; kabul çemberi ve nefes penceresi daralır.
   - **3. Sükûnet Taşı (620 gez • `±24 gez`):** **Gökdere İrtifa Rüzgârı** başlar! Terazi artık yalnızca **rüzgârsız mesafeyi** (`Saf ~600 gez`) gösterir; sağ üstteki rüzgâr sapmasını (`+18g` Poyraz / `-22g` Lodos) ve taş tepesindeki ipek kurdeleyi okuyarak kepaze açınızı kendiniz telafi edersiniz.
   - **4. Odak Taşı (740 gez • `±19 gez`):** Değişken vadi sağnakları ve dar kabul çemberi.
   - **5. Zirve Taşı (850 gez • `±15 gez`):** En uzak ve en dar ustalık mesafesi.
4. **Tam İsabet (`±7 gez` Tam Merkez) & Ahenk Serisi:**
   - Taşın tam merkezine (`±7 gez` iç halkaya) ok kondurduğunuzda **★ Tam İsabet** işareti ve dörtlü tını kazanırsınız.
   - Art arda `%74+` sakin nefes uyumu yakaladığınızda **Ahenk Serisi (`Ahenk x2`, `x3`...)** aktifleşir ve okunuz rüzgâr savrulmasına karşı direnç kazanır.

## Kontroller

| İş | Dokunma / fare | Klavye |
|---|---|---|
| Yayı ger; bırakınca ok çıkar | Yaya bas, geriye sürükle, bırak | `Boşluk` (basılı tut) |
| Kepaze açısı (22°–48°) | Sürüklemenin eğimi | `↑` / `↓` |
| Çekişi ok harcamadan bırak | Yayı başlangıca geri getir; sağ tık | `Esc` |
| Mekân (Bursa / Elazığ / İstanbul / İzmir) | Üstteki mekân düğmesi (telefonda ☰ menüsünde) | `L` |
| Dil (Türkçe / English) | Üstteki `EN` düğmesi (telefonda ☰ menüsünde) | |
| Ses ve titreşim aç/kapat | Sağ üstteki ses düğmesi (telefonda ☰ menüsünde) | `M` |
| Sabah atmosferi (Seher / Sis / Kar / Bahar) | Sağ üstteki sabah düğmesi (telefonda ☰ menüsünde) | `V` |
| Mesafe şeridini yeniden göster | Hedef çipine dokun | |
| Gün bitince yeni gün | "Yeni Gün" | `Enter`, `Boşluk` veya `R` |
| Gün sonu haritasında gezin | Taşa ya da oka dokun | `←` / `→` taşlar, `↑` / `↓` ve `1`–`0` oklar, `Esc` temizler |

Ekran sakin kalır: üstte yalnız sayaç, rüzgâr ve hedef durur. Atış sonucu, mesafe şeridi, talim satırı ve ahenk serisi olayla belirir, birkaç saniye sonra söner.

Kısa çekiş (klavyede 0.18 saniyeden kısa, fare ve dokunmada yaklaşık 12 pikselden az) ve 10 saniyeyi aşan tutma ok harcamaz.

10 ok üç kısa talime bölünür: oklar 1–3 tutuş, 4–6 rüzgâr, 7–10 ince nişan. Gün sonu özeti tamamlanan görevleri gösterir.

## Dosyalar

- `index.html` — Tek dosyada tüm oyun (saf HTML, CSS, Canvas ve Web Audio JS).
- `DESIGN.md` — Tasarım ve mekanik notu.
- `README.md` — Açılış ve oynanış kılavuzu.
- `native-entry.js`, `vite.config.mjs`, `ios/` — Capacitor ile iOS paketi (`npm run build`, `npx cap sync ios`).
