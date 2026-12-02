# Kredi, kalite ve operasyon / Operations

## Maliyet politikası
Yerel Blender, FFmpeg, mevcut yerel görsel araçları, SVG, tipografi, Remotion ve montaj Higgsfield kredisi gerektirmez; donanım, elektrik ve lisans maliyetleri olabilir. Higgsfield bulut üretimleri maliyetlidir. Resmi rehber Canvas/MCP/CLI/Supercomputer için kredi kesintisini bildirir; promosyon veya deneme istisnalarını anlık ekrandan doğrula. Web Unlimited yalnızca uygun plan/model/mod kapsamındadır. Birden çok varyant fiyatı çarpar. Harici API tüketimi ayrı faturalandırılabilir.
Hesap: tahmini kredi = görüntü + ses + video + düzenleme + upscale + tekrarlar. Video kalemi = klip başına gösterilen fiyat × varyant × deneme. Aylık rezerv önerisi %20; kullanıcı değiştirebilir. Fiyat kataloğu hardcode etme.
Örnek (varsayımsal): 100 kredi × 10 deneme = 1000; 100 × 3 + 50 referans = 350; fark 650 (%65). Tasarruf garanti değil.
Üretim kapısı: model, yüzey, süre, çözünürlük, varyant, görülen kredi bedeli, toplam üst sınır, mevcut bakiye, onay tarihi ve onaylayan. Fiyat değiştiğinde yeniden onay. Varsayılan dry-run, otomatik ücretli çağrı yok.
Düşük çözünürlük/kısa pilot, tek varyant, görüntüyü önce düzelt, sonra seçilen çekimleri upscale. Küçük revizyonu yeniden üretim yerine yerelde düzelt. İşlem hataları/iade koşullarını hesap geçmişinden doğrula. Aylık kredi devri konusunda plan koşullarını kontrol et.

## A/B test
A = aynı brief, aynı model/ayar, sadece metin ve görünüm referansı. B = aynı koşullar + Blender hareket referansı. Ayrı deneme tavanı ve rastgelelik kaydı. Ölç: harcanan net kredi, ilk kabul edilen klibe kadar deneme, insan çalışma süresi, kamera/kurgu benzerliği, karakter/ürün/geometri tutarlılığı, teknik hata. 0–2 puan her kalite boyutu; eşik önceden belirlensin. Başarılı ve başarısız üretimleri birlikte kaydet. Tek örnekten genel sonuç çıkarma.
## Kayıt formatı
project_id, shot_id, asset_id, source/license, model/version, seed (varsa), duration, fps, aspect, prompt, reference path/hash, quoted_credits, actual_credits, attempt, review_score, status, reviewer, timestamp, output hash.
## Kalite kapıları
1. Brief ve haklar: izinli referans, gizli veri yok, müşteri onayı.
2. Yerel önizleme: kamera, zaman, nesne ölçeği, kesmeler ve kompozisyon.
3. Bulut onayı: izin ve güncel fiyat.
4. AI çıktı: flicker, yüz/el, logo, renk, fizik, continuity, gerçek dışı iddia.
5. Montaj: doğru metin, ses clipping, altyazı, 9:16/16:9, erişilebilirlik.
6. Teslim: codec/çözünürlük, kaynak ve lisans bilgisi, arşiv, açık yayın onayı.
## Gizlilik
Özel repo içeriğini public depoya kopyalama. Kişisel fotoğrafı, müşteri medyasını veya private dosyayı üçüncü taraf servise göndermeden belirli dosya ve servis için açık yetki al. Token/.env, ham müşteri arşivi ve lisansı belirsiz medyayı commit etme. MCP yetkilerini iş alanıyla sınırla.
## Durum
Bu çalışma dokümantasyon ve örnek üretim planıdır. Eklenti kurulumu, yerel Blender yürütmesi, Higgsfield ücretli üretimi ve bütünleşik uygulama test edilmemiştir. Tam stüdyo arşivi ayrıca aktarılmalı; mevcut yayın kontrol listesini kapatma.
